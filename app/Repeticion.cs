// Quinteto. (c) 2026 DrVolibear. Todos los derechos reservados.
// «Ver esta muerte»: abre en LoL la repetición de una partida propia y salta unos segundos antes de ese momento.
//  - La baja y la abre el cliente de LoL, igual que con su propio botón. Para saltar se usa la dirección de repeticiones que Riot documenta para programas (Replay API).
//  - Esa función viene apagada: con permiso de la persona se cambia un solo renglón de game.cfg (EnableReplayApi), y antes se guarda una copia.
//  - Nunca hace nada con una partida, una cola o una selección en marcha.
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;

namespace CentroDeFlex {
  using Mapa = Dictionary<string, object>;

  static class Repeticion {
    const int Antes = 20; // segundos antes de la muerte
    static readonly object uno = new object(); static string partida = "", fase = "", abierta = ""; static int momento, vez, bajadas; static DateTime desde;
    static readonly HttpClient juego = new HttpClient(new HttpClientHandler { UseProxy = false, AllowAutoRedirect = false, UseCookies = false }) { Timeout = TimeSpan.FromSeconds(5) };
    static readonly string[] Ocupado = { "Matchmaking", "ReadyCheck", "ChampSelect", "GameStart", "InProgress", "Reconnect", "CheckedIntoTournament" };
    static readonly Dictionary<string, string[]> Region = new Dictionary<string, string[]> { { "NA1", new[] { "NA" } }, { "BR1", new[] { "BR" } }, { "EUW1", new[] { "EUW" } }, { "EUN1", new[] { "EUNE" } }, { "JP1", new[] { "JP" } }, { "TR1", new[] { "TR" } }, { "OC1", new[] { "OCE" } }, { "ME1", new[] { "ME" } }, { "SG2", new[] { "SG" } }, { "TW2", new[] { "TW" } }, { "VN2", new[] { "VN" } } };
    static bool Bien(Lol.Resp r) { return r.cod >= 200 && r.cod < 300; }
    static object Boton { get { return new Mapa { { "componentType", "replay-button_match-history" } }; } }

    /* d: m = «LA1_123», s = segundo de la muerte, ok = dio permiso para encender la función, sigue = solo pregunta cómo va */
    public static Mapa Pide(Mapa d) {
      var x = Regex.Match(Lol.T(d, "m"), @"^([A-Z0-9]{2,5})_(\d{6,14})$"); long s = Lol.N(Lol.V(d, "s")); if (!x.Success || s < 0 || s > 14400) return Lol.Est("error");
      lock (uno) {
        string id = x.Groups[2].Value; if (!Lol.B(d, "sigue") || partida != id) { partida = id; momento = (int)s; fase = ""; vez++; bajadas = 0; desde = DateTime.UtcNow; }
        if (fase != "") return Lol.Est(fase);
        var r = Paso(id, x.Groups[1].Value, Lol.B(d, "ok")); var e = Lol.T(r, "estado"); if (e != "bajando" && e != "abriendo") Registro.Di("repetición: " + e); return r;
      }
    }
    static Mapa Paso(string id, string plat, bool permiso) {
      var c = Lol.Cliente(); if (c == null) return Lol.Est("sin-cliente");
      var q = Lol.Pedir(c, "GET", "/lol-replays/v1/configuration"); if (!Bien(q)) return Lol.Est(q.cod == 0 ? "sin-cliente" : "error");
      if (Lol.B(q.j, "isPlayingReplay")) { if (abierta != id) return Lol.Est("otra"); Salta(); return Lol.Est(fase); }
      if (Lol.B(q.j, "isPlayingGame") || Ocupado.Contains(Lol.Pedir(c, "GET", "/lol-gameflow/v1/gameflow-phase").j as string ?? "")) return Lol.Est("jugando");
      if (Lol.B(q.j, "isPatching")) return Lol.Est("parche"); if (!Lol.B(q.j, "isReplaysEnabled")) return Lol.Est("noesta");
      // el número de partida solo vale dentro de su región
      var reg = Lol.T(Lol.Pedir(c, "GET", "/riotclient/region-locale").j, "region").ToUpperInvariant(); string[] val; if (reg != plat && !(Region.TryGetValue(plat, out val) && val.Contains(reg))) return Lol.Est("region");
      var f = Encendida(permiso); if (f != "ok") return Lol.Est(f);
      var ruta = "/lol-replays/v1/metadata/" + id; var m = Lol.Pedir(c, "GET", ruta);
      if (m.cod == 404) {
        var g = Lol.Pedir(c, "GET", "/lol-match-history/v1/games/" + id); if (!Bien(g)) return Lol.Est("noesta");
        Lol.Pedir(c, "POST", "/lol-replays/v2/metadata/" + id + "/create", new Mapa { { "gameVersion", Lol.T(g.j, "gameVersion") }, { "gameType", Lol.T(g.j, "gameType") }, { "queueId", Lol.N(Lol.V(g.j, "queueId")) }, { "gameEnd", Lol.N(Lol.V(g.j, "gameCreation")) + Lol.N(Lol.V(g.j, "gameDuration")) * 1000 } });
        m = Lol.Pedir(c, "GET", ruta);
      }
      if (!Bien(m)) return Lol.Est("noesta"); var e = Lol.T(m.j, "state"); if (e != "watch" && (DateTime.UtcNow - desde).TotalMinutes > 5) return Lol.Est("error");
      switch (e) {
        case "watch":
          if (!Bien(Lol.Pedir(c, "POST", "/lol-replays/v1/rofls/" + id + "/watch", Boton))) return Lol.Est("error");
          abierta = id; Salta(); return Lol.Est(fase);
        case "download": case "retryDownload":
          if (bajadas >= 3) return Lol.Est("error"); bajadas++; Lol.Pedir(c, "POST", "/lol-replays/v1/rofls/" + id + "/download", Boton); return Va(m.j);
        case "checking": case "found": case "downloading": return Va(m.j);
        case "incompatible": return Lol.Est("vieja");
        case "missingOrExpired": case "lost": case "unsupported": return Lol.Est("noesta");
        case "maxLimitReached": return Lol.Est("limite");
        default: return Lol.Est("error");
      }
    }
    static Mapa Va(object m) { var r = Lol.Est("bajando"); r["p"] = Math.Max(0, Math.Min(100, Lol.N(Lol.V(m, "downloadProgress")))); return r; }

    /* el renglón de game.cfg. Se lee y se escribe byte por byte igual, y solo cambia ese */
    static string Encendida(bool permiso) {
      var raiz = Lol.Carpetas().FirstOrDefault(f => File.Exists(Path.Combine(f, "Config", "game.cfg"))); if (raiz == null) return "error";
      string a = Path.Combine(raiz, "Config", "game.cfg"); var L1 = Encoding.GetEncoding(28591);
      try {
        var t = File.ReadAllText(a, L1); var y = Regex.Match(t, @"(?im)^([ \t]*EnableReplayApi[ \t]*=[ \t]*)(\d+)"); if (y.Success && y.Groups[2].Value == "1") return "ok"; if (!permiso) return "permiso";
        if ((File.GetAttributes(a) & FileAttributes.ReadOnly) != 0) return "solo-lectura";
        string n; var g = Regex.Match(t, @"(?im)^[ \t]*\[General\][ \t]*(\r?\n)");
        if (y.Success) n = t.Substring(0, y.Groups[2].Index) + "1" + t.Substring(y.Groups[2].Index + y.Groups[2].Length);
        else if (g.Success) n = t.Insert(g.Index + g.Length, "EnableReplayApi=1" + g.Groups[1].Value);
        else n = t + (t.Length == 0 || t.EndsWith("\n") ? "" : "\r\n") + "[General]\r\nEnableReplayApi=1\r\n";
        Directory.CreateDirectory(Programa.Carpeta); File.Copy(a, Path.Combine(Programa.Carpeta, "game.cfg.antes"), true);
        var nuevo = a + ".quinteto"; File.WriteAllText(nuevo, n, L1); File.Replace(nuevo, a, null); Registro.Di("repetición: se encendió EnableReplayApi en game.cfg"); return "ok";
      } catch (UnauthorizedAccessException) { return "solo-lectura"; } catch (IOException) { return "error"; }
    }

    /* espera a que la repetición cargue y la lleva al momento. Trabaja aparte: la página va preguntando */
    static void Salta() {
      fase = "abriendo"; int v = vez, a = Math.Max(0, momento - Antes); string id = partida;
      Task.Run(() => {
        string fin = "lenta"; var t0 = DateTime.UtcNow; int pedidos = 0; DateTime ultimo = DateTime.MinValue; bool vista = false;
        while ((DateTime.UtcNow - t0).TotalSeconds < 180) {
          Thread.Sleep(1000); lock (uno) if (v != vez) return;
          var j = Juego("GET", "/replay/playback", null); double largo = D(j, "length"), va = D(j, "time");
          if (j == null || largo <= 0) {
            var c = Lol.Cliente(); if (c == null) { fin = "sin-cliente"; break; }
            // si ya se había abierto y LoL dice que no, la cerraron
            var q = Lol.Pedir(c, "GET", "/lol-replays/v1/configuration"); bool hay = Lol.B(q.j, "isPlayingReplay"); if (hay) vista = true; else if (Bien(q) && (vista || (DateTime.UtcNow - t0).TotalSeconds > 60)) { fin = "cerrada"; break; }
            continue;
          }
          vista = true; if (Lol.B(j, "seeking")) continue; int meta = (int)Math.Min(a, Math.Max(0, largo - 5));
          if (pedidos > 0 && va >= meta - 6 && va <= meta + 45) { fin = "listo"; break; }
          if ((DateTime.UtcNow - ultimo).TotalSeconds < 8) continue; if (pedidos++ >= 5) { fin = "error"; break; }
          ultimo = DateTime.UtcNow; Juego("POST", "/replay/playback", new Mapa { { "time", (double)meta }, { "paused", false }, { "speed", 1.0 } });
        }
        lock (uno) { if (v == vez) fase = fin; } Registro.Di("repetición: " + fin + " tras " + (int)(DateTime.UtcNow - t0).TotalSeconds + " s y " + pedidos + " saltos");
      });
    }
    static double D(object m, string k) { try { return Convert.ToDouble(Lol.V(m, k) ?? 0); } catch { return 0; } }
    static object Juego(string metodo, string ruta, object cuerpo) {
      try {
        using (var q = new HttpRequestMessage(new HttpMethod(metodo), (Programa.Prueba("FLEX_JUEGO") ?? "https://127.0.0.1:2999") + ruta)) {
          if (cuerpo != null) q.Content = new StringContent(Lol.Js().Serialize(cuerpo), Encoding.UTF8, "application/json");
          using (var r = juego.SendAsync(q).GetAwaiter().GetResult()) return r.IsSuccessStatusCode ? Lol.Js().DeserializeObject(r.Content.ReadAsStringAsync().GetAwaiter().GetResult()) : null;
        }
      } catch { return null; }
    }
  }
}
