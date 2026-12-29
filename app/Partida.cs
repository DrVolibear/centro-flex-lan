// Quinteto, app para Windows. (c) 2026 DrVolibear. Todos los derechos reservados.
// La partida en curso y la ventana que va encima del juego.
//  - Lee solo lo que el juego publica en esta misma PC (Live Client Data API de Riot). No lee la memoria del juego ni manda teclas ni clics. Los nombres de los aumentos de ARAM: Caos los lee de la pantalla (Lector.cs).
//  - Las partidas públicas de los diez se piden a OP.GG desde esta PC. Quedan en memoria mientras dura la partida y se borran al terminar: no se escriben en disco ni pasan por el servidor de Quinteto.
//  - La ventana va encima, recortada a lo que muestra: fuera de sus paneles se ve y se toca el juego.
using System;
using System.Collections;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace CentroDeFlex {
  using Mapa = Dictionary<string, object>;

  static class Win {
    [StructLayout(LayoutKind.Sequential)] public struct Rec { public int x, y, a, b; }
    [StructLayout(LayoutKind.Sequential)] public struct Pun { public int x, y; }
    [StructLayout(LayoutKind.Sequential, Pack = 1)] public struct Mezcla { public byte op, f, alfa, forma; }
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern IntPtr FindWindow(string clase, string titulo);
    [DllImport("user32.dll")] public static extern bool IsWindow(IntPtr v);
    [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr v);
    [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] public static extern bool GetClientRect(IntPtr v, out Rec r);
    [DllImport("user32.dll")] public static extern bool ClientToScreen(IntPtr v, ref Pun p);
    [DllImport("user32.dll")] public static extern short GetAsyncKeyState(int k);
    [DllImport("user32.dll")] public static extern bool RegisterHotKey(IntPtr v, int id, uint mod, uint k);
    [DllImport("user32.dll")] public static extern bool UnregisterHotKey(IntPtr v, int id);
    [DllImport("user32.dll")] public static extern IntPtr GetDC(IntPtr v);
    [DllImport("user32.dll")] public static extern int ReleaseDC(IntPtr v, IntPtr d);
    [DllImport("gdi32.dll")] public static extern IntPtr CreateCompatibleDC(IntPtr d);
    [DllImport("gdi32.dll")] public static extern bool DeleteDC(IntPtr d);
    [DllImport("gdi32.dll")] public static extern IntPtr SelectObject(IntPtr d, IntPtr o);
    [DllImport("gdi32.dll")] public static extern bool DeleteObject(IntPtr o);
    [DllImport("user32.dll")] public static extern bool UpdateLayeredWindow(IntPtr v, IntPtr d, ref Pun donde, ref Pun tam, IntPtr de, ref Pun desde, int color, ref Mezcla m, int f);
    [DllImport("user32.dll")] public static extern int GetWindowLong(IntPtr v, int i);
    [DllImport("user32.dll")] public static extern int SetWindowLong(IntPtr v, int i, int n);
    [DllImport("user32.dll")] public static extern bool SetLayeredWindowAttributes(IntPtr v, uint color, byte alfa, uint que);
    public static int[] Fingidas; // solo en pruebas: teclas que se fingen, para no tocar el teclado de verdad
    public static int Estado(int k) { return Fingidas != null ? Fingidas[k & 255] : GetAsyncKeyState(k); }
    public static bool Baja(int k) { return (Estado(k) & 0x8000) != 0; }
    /* la ventana del juego (no la del cliente) */
    public static IntPtr Juego() { var t = Programa.Prueba("FLEX_VENTANA"); return t != null ? FindWindow(null, t) : FindWindow("RiotWindowClass", null); }
  }

  /* lo que el juego y OP.GG dicen de la partida; todo en memoria */
  class Partida {
    static readonly HttpClient local = new HttpClient(new HttpClientHandler { UseProxy = false, AllowAutoRedirect = false, UseCookies = false }) { Timeout = TimeSpan.FromSeconds(3) };
    static readonly HttpClient opgg = new HttpClient(new HttpClientHandler { UseCookies = false }) { Timeout = TimeSpan.FromSeconds(20) };
    static readonly SemaphoreSlim turno = new SemaphoreSlim(10);
    static readonly Dictionary<string, string> Region = new Dictionary<string, string> { { "LA1", "LAN" }, { "LA2", "LAS" }, { "NA", "NA" }, { "BR", "BR" }, { "EUW", "EUW" }, { "EUNE", "EUNE" }, { "KR", "KR" }, { "JP", "JP" }, { "OC1", "OCE" }, { "OCE", "OCE" }, { "TR", "TR" }, { "RU", "RU" }, { "ME1", "ME" }, { "SG2", "SEA" }, { "SG", "SEA" }, { "TW2", "TW" }, { "TW", "TW" }, { "VN2", "VN" }, { "VN", "VN" } };
    readonly Dictionary<string, Task<string>> pedidos = new Dictionary<string, Task<string>>(); readonly HashSet<string> estan = new HashSet<string>(), sel = new HashSet<string>();
    string region = ""; long cola; bool sabe; int intentos; Mapa cfg;

    public Partida() { try { ServicePointManager.FindServicePoint(new Uri("https://mcp-api.op.gg")).ConnectionLimit = 10; } catch { } }

    /* null = todavía no empieza o ya terminó */
    public Mapa Leer() {
      object j; try { using (var r = local.GetAsync((Programa.Prueba("FLEX_JUEGO") ?? "https://127.0.0.1:2999") + "/liveclientdata/allgamedata").GetAwaiter().GetResult()) { if (!r.IsSuccessStatusCode) return null; j = Lol.Js().DeserializeObject(r.Content.ReadAsStringAsync().GetAwaiter().GetResult()); } } catch { return null; }
      var todos = Lol.L(Lol.V(j, "allPlayers")).ToList(); var g = Lol.V(j, "gameData"); if (todos.Count == 0 || g == null) return null;
      if (!sabe && intentos++ < 30) Contexto();
      var yo = Lol.V(j, "activePlayer"); if (Lol.V(yo, "error") != null) return null; // es una repetición o se está mirando a otro: no hay partida propia
      var id = Lol.T(yo, "riotId"); if (id == "" && Lol.T(yo, "riotIdGameName") != "") id = Lol.T(yo, "riotIdGameName") + "#" + Lol.T(yo, "riotIdTagLine"); if (id == "") id = Lol.T(yo, "summonerName");
      var hab = new Mapa(); foreach (var k in new[] { "Q", "W", "E", "R" }) hab[k] = Lol.N(Lol.V(Lol.V(Lol.V(yo, "abilities"), k), "abilityLevel"));
      // la vida y el maná propios, de 0 a 1: LoL ya los enseña abajo en la pantalla. mn queda en -1 si ese campeón no usa maná
      var cs = Lol.V(yo, "championStats"); double vm = Seg(Lol.V(cs, "maxHealth")), mm = Seg(Lol.V(cs, "resourceMax")); double vd = vm > 0 ? Math.Round(Seg(Lol.V(cs, "currentHealth")) / vm, 3) : -1, mn = mm > 0 && Lol.T(cs, "resourceType").ToUpperInvariant() == "MANA" ? Math.Round(Seg(Lol.V(cs, "resourceValue")) / mm, 3) : -1;
      var js = todos.Select(p => (object)Fila(p)).ToArray();
      lock (pedidos) { estan.Clear(); foreach (Mapa p in js) if ((string)p["t"] != "") estan.Add(p["n"] + "#" + p["t"]); }
      return new Mapa { { "t", Seg(Lol.V(g, "gameTime")) }, { "modo", Lol.T(g, "gameMode") }, { "mapa", Lol.N(Lol.V(g, "mapNumber")) }, { "cola", cola }, { "yo", id }, { "nivel", Lol.N(Lol.V(yo, "level")) }, { "oro", Seg(Lol.V(yo, "currentGold")) }, { "hab", hab }, { "vd", vd }, { "mn", mn }, { "j", js }, { "ev", Eventos(j) }, { "ini", Lol.L(Lol.V(Lol.V(j, "events"), "Events")).Any(e => Lol.T(e, "EventName") == "GameStart") }, { "cfg", cfg ?? new Mapa() } };
    }
    static double Seg(object v) { try { return Math.Round(Convert.ToDouble(v ?? 0), 1); } catch { return 0; } }
    static Mapa Fila(object p) {
      var n = Lol.T(p, "riotIdGameName"); var t = Lol.T(p, "riotIdTagLine"); if (n == "") { var s = (Lol.T(p, "riotId") != "" ? Lol.T(p, "riotId") : Lol.T(p, "summonerName")).Split('#'); n = s[0]; if (s.Length > 1) t = s[1]; }
      var sp = Lol.V(p, "summonerSpells"); var ru = Lol.V(p, "runes"); var m = Lol.V(p, "scores");
      return new Mapa { { "n", n }, { "t", t }, { "c", Lol.T(p, "championName") }, { "raw", Lol.T(p, "rawChampionName") }, { "eq", Lol.T(p, "team") }, { "pos", Lol.T(p, "position") }, { "nv", Lol.N(Lol.V(p, "level")) }, { "bot", Lol.B(p, "isBot") }, { "mu", Lol.B(p, "isDead") },
        { "it", Lol.L(Lol.V(p, "items")).Select(i => (object)new[] { Lol.N(Lol.V(i, "itemID")), Math.Max(1, Lol.N(Lol.V(i, "count"))) }).ToArray() },
        { "hz", new[] { Lol.T(Lol.V(sp, "summonerSpellOne"), "rawDisplayName"), Lol.T(Lol.V(sp, "summonerSpellTwo"), "rawDisplayName") } },
        { "ru", new[] { Lol.N(Lol.V(Lol.V(ru, "keystone"), "id")), Lol.N(Lol.V(Lol.V(ru, "primaryRuneTree"), "id")), Lol.N(Lol.V(Lol.V(ru, "secondaryRuneTree"), "id")) } },
        { "k", Lol.N(Lol.V(m, "kills")) }, { "d", Lol.N(Lol.V(m, "deaths")) }, { "a", Lol.N(Lol.V(m, "assists")) }, { "cs", Lol.N(Lol.V(m, "creepScore")) }, { "vi", Seg(Lol.V(m, "wardScore")) }, { "rt", Seg(Lol.V(p, "respawnTimer")) } };
    }
    static readonly string[] Sirven = { "DragonKill", "BaronKill", "HeraldKill", "HordeKill", "GameEnd" }, Recientes = { "InhibKilled", "TurretKilled", "ChampionKill" };
    /* de inhibidores, torres y bajas solo hacen falta los últimos cinco minutos: lo que tarda en volver un inhibidor */
    static object[] Eventos(object j) {
      double ya = Seg(Lol.V(Lol.V(j, "gameData"), "gameTime")); var l = new List<object>();
      foreach (var e in Lol.L(Lol.V(Lol.V(j, "events"), "Events"))) {
        var n = Lol.T(e, "EventName"); var t = Seg(Lol.V(e, "EventTime")); bool re = Recientes.Contains(n); if (!re && !Sirven.Contains(n) || re && ya - t > 300) continue;
        var m = new Mapa { { "n", n }, { "t", t }, { "k", Lol.T(e, "KillerName") }, { "as", Lol.L(Lol.V(e, "Assisters")).Select(a => Convert.ToString(a)).ToArray() } };
        if (n == "DragonKill") m["dr"] = Lol.T(e, "DragonType"); else if (n == "ChampionKill") m["v"] = Lol.T(e, "VictimName"); else if (n == "InhibKilled") m["q"] = Lol.T(e, "InhibKilled"); else if (n == "TurretKilled") m["q"] = Lol.T(e, "TurretKilled"); else if (n == "GameEnd") m["r"] = Lol.T(e, "Result");
        l.Add(m);
      }
      return l.ToArray();
    }
    /* región, cola y tamaño del minimapa: se leen una vez por partida */
    void Contexto() {
      if (cfg == null) cfg = Config(); var c = Lol.Cliente(); if (c == null) return;
      var r = Lol.T(Lol.Pedir(c, "GET", "/riotclient/region-locale").j, "region").ToUpperInvariant(); string q; region = Region.TryGetValue(r, out q) ? q : "";
      cola = Lol.N(Lol.V(Lol.V(Lol.V(Lol.Pedir(c, "GET", "/lol-gameflow/v1/session").j, "gameData"), "queue"), "id")); sabe = r != "";
    }
    static Mapa Config() {
      var m = new Mapa(); var de = new Dictionary<string, string> { { "Width", "w" }, { "Height", "h" }, { "MinimapScale", "mm" }, { "GlobalScale", "gs" }, { "FlipMiniMap", "flip" }, { "WindowMode", "modo" } };
      foreach (var f in Lol.Carpetas()) try {
        foreach (var l in File.ReadAllLines(Path.Combine(f, "Config", "game.cfg"))) { var p = l.Split('='); string k; double v; if (p.Length == 2 && de.TryGetValue(p[0].Trim(), out k) && !m.ContainsKey(k) && double.TryParse(p[1].Trim(), System.Globalization.NumberStyles.Float, System.Globalization.CultureInfo.InvariantCulture, out v)) m[k] = v; }
        if (m.Count > 0) break;
      } catch { }
      return m;
    }

    /* de las partidas, solo lo que se usa: pesa ocho veces menos que pedirlas enteras */
    static readonly string[] CamposM = { "data.game_history[].{created_at,game_map,game_length_second}", "data.game_history[].participants[].{champion_name,position}", "data.game_history[].participants[].summoner.{game_name,tagline}", "data.game_history[].participants[].stats.{result,minion_kill,neutral_minion_kill}" };
    static readonly string[] CamposP = { "data.summoner.{game_name,tagline,level}", "data.summoner.league_stats[].{game_type,win,lose,is_hot_streak}", "data.summoner.league_stats[].tier_info.{tier,division,lp}", "data.summoner.ranked_most_champions.{game_type,play}", "data.summoner.ranked_most_champions.my_champion_stats[].{champion_name,lose,play,win,game_second}", "data.summoner.ranked_most_champions.my_champion_stats[].basic.{kill,death,assist,cs,damage_participation,kill_participation,vision_score}", "data.summoner.ranked_most_champions.my_champion_stats[].extend.{solo_kill,epic_monster_steal_no_smite,object_steal}" };
    /* compañeros y rivales que LoL enseña en la selección abierta. Fuera de ella no queda ninguno */
    public void Seleccion(Mapa d) {
      var l = d != null && (d["estado"] as string) == "seleccion" ? Lol.L(Lol.V(d, "riv")).Concat(Lol.L(Lol.V(d, "nos"))).Where(p => Lol.T(p, "n") != "" && Lol.T(p, "t") != "").Select(p => Lol.T(p, "n") + "#" + Lol.T(p, "t")).Concat(Lol.L(Lol.V(d, "grupo")).Select(p => Lol.T(p, "n")).Where(n => n.IndexOf('#') > 0)).Distinct().ToArray() : new string[0];
      lock (pedidos) {
        foreach (var id in sel.Where(q => !l.Contains(q) && !estan.Contains(q)).ToArray()) { pedidos.Remove(id + "|p"); pedidos.Remove(id + "|m"); }
        sel.Clear(); sel.UnionWith(l);
      }
    }
    static string RegionDe(string[] c) { string q; return c != null && Region.TryGetValue(Lol.T(Lol.Pedir(c, "GET", "/riotclient/region-locale").j, "region").ToUpperInvariant(), out q) ? q : ""; }
    /* solo contesta por quienes están en esta partida, o a la vista en la selección */
    /* que: "p" = rango y campeones, "m" = últimas partidas, vacío = las dos juntas, como lo piden las páginas de antes */
    public async Task<Mapa> Jugador(string n, string t, string que) {
      var id = n + "#" + t; Task<string> a = null, b = null; if (que == "r") return await Rangos(id, n, t);
      lock (pedidos) { if (!estan.Contains(id) && !sel.Contains(id)) return Lol.Est("nohay"); if (que != "m") a = Pide(id, "|p", n, t); if (que != "p") b = Pide(id, "|m", n, t); }
      string p = a == null ? "" : await a, m = b == null ? "" : await b;
      if (p == null || que == "m" && m == null) return Lol.Est("error"); if (p.Length < 600 && p.IndexOf("not found", StringComparison.OrdinalIgnoreCase) >= 0) return Lol.Est("nohay");
      var r = Lol.Est("ok"); if (a != null) r["p"] = p; if (b != null) r["m"] = m ?? ""; return r;
    }
    /* que: "r" = su rango en SoloQ, Flex y 5 contra 5, el mismo que enseña su perfil dentro de LoL. Solo de quien está en esta partida con el nombre a la vista; se olvida al terminar */
    static readonly Dictionary<string, string> Colas3 = new Dictionary<string, string> { { "RANKED_SOLO_5x5", "s" }, { "RANKED_FLEX_SR", "f" }, { "RANKED_PREMADE_5x5", "c" } };
    readonly Dictionary<string, Task<Mapa>> rangos = new Dictionary<string, Task<Mapa>>();
    Task<Mapa> Rangos(string id, string n, string t) {
      lock (pedidos) {
        if (!estan.Contains(id)) return Task.FromResult(Lol.Est("nohay")); Task<Mapa> q;
        if (rangos.TryGetValue(id, out q) && !(q.IsCompleted && (q.IsFaulted || Lol.T(q.Result, "estado") == "error"))) return q;
        return rangos[id] = Task.Run(() => {
          var c = Lol.Cliente(); if (c == null) return Lol.Est("error");
          var a = Lol.Pedir(c, "GET", "/lol-summoner/v1/alias/lookup?gameName=" + Uri.EscapeDataString(n) + "&tagLine=" + Uri.EscapeDataString(t)); if (a.cod != 200) return Lol.Est("error");
          var de = Lol.T(a.j, "puuid"); if (de == "") return Lol.Est("nohay");
          var m = Lol.V(Lol.Pedir(c, "GET", "/lol-ranked/v1/ranked-stats/" + Uri.EscapeDataString(de)).j, "queueMap"); if (m == null) return Lol.Est("error");
          var g = new Mapa(); foreach (var k in Colas3) { var f = Lol.V(m, k.Key); if (f == null) continue; var r = Lol.T(f, "tier").ToUpperInvariant(); if (r == "NONE" || r == "NA" || r == "UNRANKED") r = ""; var d = Lol.T(f, "division"); g[k.Value] = new object[] { r, d == "NA" ? "" : d, Lol.N(Lol.V(f, "leaguePoints")) }; }
          var s = Lol.Est("ok"); s["rg"] = g; return s;
        });
      }
    }
    /* cada dato se pide una sola vez por partida; si falló, se puede volver a pedir */
    Task<string> Pide(string id, string que, string n, string t) {
      Task<string> q; if (pedidos.TryGetValue(id + que, out q) && !(q.IsCompleted && (q.IsFaulted || q.Result == null))) return q; var de = region;
      return pedidos[id + que] = Task.Run(() => {
        var g = de != "" ? de : RegionDe(Lol.Cliente()); if (g == "") return Task.FromResult<string>(null); var con = new Mapa { { "game_name", n }, { "tag_line", t }, { "region", g }, { "desired_output_fields", que == "|p" ? CamposP : CamposM } };
        if (que == "|m") con["limit"] = 20; return Pregunta(que == "|p" ? "lol_get_summoner_profile" : "lol_list_summoner_matches", con);
      });
    }
    static async Task<string> Pregunta(string que, Mapa con) {
      await turno.WaitAsync();
      try {
        using (var q = new HttpRequestMessage(HttpMethod.Post, Programa.Prueba("FLEX_OPGG") ?? "https://mcp-api.op.gg/mcp")) {
          q.Headers.TryAddWithoutValidation("Accept", "application/json, text/event-stream");
          q.Content = new StringContent(Lol.Js().Serialize(new Mapa { { "jsonrpc", "2.0" }, { "id", 1 }, { "method", "tools/call" }, { "params", new Mapa { { "name", que }, { "arguments", con } } } }), Encoding.UTF8, "application/json");
          using (var r = await opgg.SendAsync(q)) return r.IsSuccessStatusCode ? await r.Content.ReadAsStringAsync() : null;
        }
      } catch { return null; } finally { turno.Release(); }
    }
    public void Olvidar() { lock (pedidos) { pedidos.Clear(); rangos.Clear(); estan.Clear(); } region = ""; cola = 0; sabe = false; intentos = 0; cfg = null; }
  }

  /* sigue la partida mientras dure: busca la ventana del juego, lee los datos cada segundo y mueve la ventana de encima */
  class EnJuego {
    readonly Partida datos = new Partida(); readonly Action<string> avisa; readonly Func<bool> encima; readonly Func<string, bool> propia; readonly string url; public CoreWebView2Environment Amb;
    readonly System.Windows.Forms.Timer rapido = new System.Windows.Forms.Timer { Interval = 30 }; IntPtr v; Sobre sobre; bool leyendo; DateTime prox; int fallos; string ultima;
    public EnJuego(string pagina, Func<string, bool> esPropia, Action<string> aLaPagina, Func<bool> conVentana) { url = pagina + "overlay.html?app=" + Nueva.Version; propia = esPropia; avisa = aLaPagina; encima = conVentana; rapido.Tick += delegate { Paso(); }; }
    /* el juego está al frente y cubre esa ventana entera */
    public bool Tapa(Rectangle r) { Win.Rec c; var p = new Win.Pun(); return v != IntPtr.Zero && (Win.GetForegroundWindow() == v || Programa.Prueba("FLEX_VENTANA") != null) && !Win.IsIconic(v) && Win.GetClientRect(v, out c) && Win.ClientToScreen(v, ref p) && new Rectangle(p.x - 9, p.y - 9, c.a + 18, c.b + 18).Contains(r); }
    public bool Hay { get { return v != IntPtr.Zero; } } public IntPtr Ventana { get { return v; } } public bool Abismo { get; private set; }
    public void Seleccion(Mapa d) { datos.Seleccion(d); }
    public Task<Mapa> Jugador(object d) { return datos.Jugador(Lol.T(d, "n"), Lol.T(d, "t"), Lol.T(d, "que")); }
    /* se llama cada 2 segundos: fuera de una partida no hace nada más */
    public void Buscar() { if (v != IntPtr.Zero) return; v = Win.Juego(); if (v != IntPtr.Zero) { fallos = 0; prox = DateTime.MinValue; rapido.Start(); } }
    void Paso() {
      if (!Win.IsWindow(v)) { Fin(); return; }
      if (ultima != null && encima() && Amb != null) { if (sobre == null) sobre = new Sobre(Amb, url, propia, this, () => ultima); sobre.Paso(v); } else if (sobre != null) Quitar();
      if (!leyendo && DateTime.UtcNow >= prox) Lee();
    }
    async void Lee() {
      leyendo = true; prox = DateTime.UtcNow.AddSeconds(1); var de = v;
      try {
        var m = await Task.Run(() => datos.Leer()); if (v != de) return;
        // el juego deja de contestar al terminar; un fallo suelto no cierra nada
        if (m == null) { if (ultima != null && ++fallos >= 6) { ultima = null; Manda("null"); datos.Olvidar(); } return; }
        fallos = 0; Abismo = Lol.N(m["mapa"]) == 12 || Lol.N(m["mapa"]) == 30; ultima = Lol.Js().Serialize(m); Manda(ultima);
      } catch { } finally { leyendo = false; }
    }
    void Manda(string d) { var t = "{\"ev\":\"partida\",\"d\":" + d + "}"; avisa(t); if (sobre != null) sobre.Manda(t); }
    void Quitar() { var s = sobre; sobre = null; if (s != null) { s.Cerrar(); } }
    public void Fin() { rapido.Stop(); v = IntPtr.Zero; if (ultima != null) { ultima = null; Manda("null"); } datos.Olvidar(); Quitar(); }
  }

  /* la ventana de encima: sin borde, no toma el teclado y se recorta a sus paneles */
  class Sobre : Form {
    static readonly bool prueba = Programa.Prueba("FLEX_VENTANA") != null; static readonly string[] Letra = { "j", "b", "o", "m" }; static readonly int N = Letra.Length;
    readonly WebView2 web = new WebView2(); readonly Chapas chapas = new Chapas(); readonly Dictionary<string, Lamina> laminas = new Dictionary<string, Lamina> { { "cs", new Lamina("CS") }, { "nivel", new Lamina("habilidad") }, { "vision", new Lamina("visión") }, { "aviso", new Lamina("aviso") } }; readonly int[] Teclas = { 0x49, 0x4F, 0x50, 0x4D }; System.Media.SoundPlayer suena; readonly EnJuego dueno; readonly Func<string> ultima; readonly Func<string, bool> propia;
    bool lista, tab, puestas, hayZonas; readonly bool[] mia = new bool[N], abajo = new bool[N], usa = { true, true, true, false }; Rectangle donde; readonly DateTime[] vez = new DateTime[N]; bool pasa;
    protected override CreateParams CreateParams { get { var c = base.CreateParams; c.ExStyle |= 0x08000000 | 0x80000 | 0x200000 | 0x80 | 8; return c; } } // no se activa, no sale en la barra de tareas, siempre encima, y sin fondo propio: lo que la página deja transparente deja ver el juego
    protected override void OnPaintBackground(PaintEventArgs e) { }
    protected override bool ShowWithoutActivation { get { return true; } }

    public Sobre(CoreWebView2Environment amb, string url, Func<string, bool> esPropia, EnJuego de, Func<string> datos) {
      if (prueba) Win.Fingidas = new int[256];
      dueno = de; ultima = datos; propia = esPropia; Text = "Quinteto en el juego"; AutoScaleMode = AutoScaleMode.None; FormBorderStyle = FormBorderStyle.None; ShowInTaskbar = false; StartPosition = FormStartPosition.Manual; BackColor = Color.FromArgb(7, 11, 26);
      web.DefaultBackgroundColor = Color.Transparent; Controls.Add(web); Abrir(amb, url);
    }
    async void Abrir(CoreWebView2Environment amb, string url) {
      try {
        var h = Handle; var h2 = web.Handle; Win.SetLayeredWindowAttributes(h, 0, 255, 2); await web.EnsureCoreWebView2Async(amb); var c = web.CoreWebView2; var a = c.Settings;
        a.AreDevToolsEnabled = false; a.IsStatusBarEnabled = false; a.AreDefaultContextMenusEnabled = false; a.IsZoomControlEnabled = false; a.AreBrowserAcceleratorKeysEnabled = false;
        c.NavigationStarting += (s, e) => { if (!propia(e.Uri)) e.Cancel = true; }; c.NewWindowRequested += (s, e) => { e.Handled = true; }; c.WebMessageReceived += Mensaje;
        c.ProcessFailed += (s, e) => { if (e.ProcessFailedKind == CoreWebView2ProcessFailedKind.RenderProcessExited) c.Reload(); };
        c.Navigate(url);
      } catch { }
    }
    public void Manda(string t) { try { if (lista && !IsDisposed) web.CoreWebView2.PostWebMessageAsJson(t); } catch { } }
    async void Mensaje(object s, CoreWebView2WebMessageReceivedEventArgs e) {
      if (!propia(e.Source)) return;
      try {
        var m = Lol.Js().DeserializeObject(e.WebMessageAsJson) as Mapa; if (m == null) return; var op = Lol.T(m, "op"); var d = Lol.V(m, "d");
        if (op == "lista") { lista = true; Manda("{\"ev\":\"partida\",\"d\":" + (ultima() ?? "null") + "}"); }
        else if (op == "zonas") Zonas(d);
        else if (op == "claro") { var b = (byte)Math.Max(77, Math.Min(255, Lol.N(d) * 255 / 100)); Win.SetLayeredWindowAttributes(Handle, 0, b, 2); chapas.Claro = b; foreach (var l in laminas.Values) l.Claro = b; }
        else if (op == "fondo") chapas.Fondo = (float)Math.Max(0, Math.Min(1, Lol.N(d) / 100)); // desde la 5.2 la página aclara solo los fondos; aquí falta el de los tiempos del minimapa
        else if (op == "pasa") { bool si = d as bool? == true; if (si != pasa) { pasa = si; int n = Win.GetWindowLong(Handle, -20); Win.SetWindowLong(Handle, -20, si ? n | 0x20 : n & ~0x20); } }
        else if (op == "teclas") { var q = Lol.L(d).Select(k => Convert.ToString(k)).ToArray(); Atajos(false); for (int i = 0; i < N; i++) usa[i] = q.Contains(Letra[i]); }
        else if (op == "atajos") { Atajos(false); for (int i = 0; i < N; i++) { int k = (int)Lol.N(Lol.V(d, Letra[i])); usa[i] = k >= 0x41 && k <= 0x5A; if (usa[i]) Teclas[i] = k; } }
        else if (op == "lamina") { Lamina l; if (laminas.TryGetValue(Lol.T(d, "id"), out l)) l.Pon(d as Mapa); }
        else if (op == "suena") Suena(Convert.ToString(d));
        else if (op == "chapas") chapas.Pon((int)Lol.N(Lol.V(d, "f")), Lol.L(Lol.V(d, "l")).Select(x => Lol.L(x).ToArray()).Where(x => x.Length == 5).ToList());
        else if (op == "lee") { // los nombres de los aumentos de ARAM: Caos y Arena. Solo en esos dos mapas y con el juego al frente: así nunca se mira otra ventana
          object[] l = null; var q = donde; if (dueno.Abismo && Win.GetForegroundWindow() == dueno.Ventana && !Win.IsIconic(dueno.Ventana)) l = await Lector.Leer(q, null);
          if (!IsDisposed) Manda(Lol.Js().Serialize(new Mapa { { "id", Lol.V(m, "id") }, { "r", new Mapa { { "w", q.Width }, { "l", l }, { "m", l == null ? null : new object[] { Cursor.Position.X - q.X, Cursor.Position.Y - q.Y } } } } }));
        }
        else if (op == "jugador") { var r = await dueno.Jugador(d); if (!IsDisposed) Manda(Lol.Js().Serialize(new Mapa { { "id", Lol.V(m, "id") }, { "r", r } })); }
      } catch { }
    }
    /* un sonido corto que manda la página, solo si lo encendieron */
    void Suena(string t) { if (t.Length > 200000) return; var a = suena; suena = new System.Media.SoundPlayer(new MemoryStream(Convert.FromBase64String(t))); suena.Play(); if (a != null) a.Dispose(); }
    void Zonas(object d) {
      var g = new Region(new Rectangle(0, 0, 0, 0)); hayZonas = false;
      foreach (var z in Lol.L(d)) { var q = Lol.L(z).Select(n => (int)Lol.N(n)).ToArray(); if (q.Length == 4 && q[2] > 0 && q[3] > 0) { g.Union(new Rectangle(q[0], q[1], q[2], q[3])); hayZonas = true; } }
      var antes = Region; Region = g; if (antes != null) antes.Dispose();
    }
    /* 33 veces por segundo mientras hay partida */
    public void Paso(IntPtr juego) {
      var f = Win.GetForegroundWindow(); bool mio = f == Handle, al = !Win.IsIconic(juego) && (f == juego || mio || prueba) && !(f == juego && Rendimiento.Completa() || Programa.Prueba("FLEX_COMPLETA") != null); // en pantalla completa no se ve nada encima: no se abre ninguna ventana, y quedan los sonidos
      if (al) { Win.Rec r; var p = new Win.Pun(); if (Win.GetClientRect(juego, out r) && Win.ClientToScreen(juego, ref p) && r.a > 0) { var q = new Rectangle(p.x, p.y, r.a, r.b); if (q != donde) { donde = q; Bounds = q; web.Bounds = new Rectangle(0, 0, q.Width, q.Height); } } }
      if (mio && !Win.Baja(1)) Nativo.SetForegroundWindow(juego); // un clic en un panel no debe dejar al juego sin teclado
      Atajos(al); Tab(al && Win.Baja(9) && !Win.Baja(18));
      bool ver = al && lista && hayZonas; if (Visible != ver) Visible = ver;
      chapas.Ver(al && lista, donde.Location); foreach (var l in laminas.Values) l.Ver(al && lista, donde.Location);
    }
    void Tab(bool si) { if (si != tab) { tab = si; Manda("{\"ev\":\"tab\",\"d\":" + (si ? "true" : "false") + "}"); } }
    /* Alt + I, O y P (o las letras que elijan) se reservan con el juego al frente, pero LoL puede no dejar pasar ese aviso: por eso siempre se leen también directo, igual que Tab. La que llegue primero vale */
    void Atajos(bool si) {
      if (si != puestas) { puestas = si; for (int i = 0; i < N; i++) { if (si) mia[i] = usa[i] && !prueba && Win.RegisterHotKey(Handle, i + 1, 0x4001, (uint)Teclas[i]); else if (mia[i]) { Win.UnregisterHotKey(Handle, i + 1); mia[i] = false; } abajo[i] = true; Win.Estado(Teclas[i]); } if (si) return; } // lo que se escribió fuera del juego no cuenta
      if (!si) return; bool alt = Win.Baja(18);
      for (int i = 0; i < N; i++) { int n = Win.Estado(Teclas[i]); bool b = (n & 0x8000) != 0; if (usa[i] && alt && !abajo[i] && (b || (n & 1) != 0)) Tecla(i); abajo[i] = b; }
    }
    void Tecla(int i) { var ya = DateTime.UtcNow; if ((ya - vez[i]).TotalMilliseconds < 250) return; vez[i] = ya; Manda("{\"ev\":\"tecla\",\"d\":\"" + Letra[i] + "\"}"); }
    protected override void WndProc(ref Message m) {
      if (m.Msg == 0x0312) { int i = (int)m.WParam - 1; if (i >= 0 && i < N) Tecla(i); return; }
      if (m.Msg == 0x0021) { m.Result = (IntPtr)3; return; } // clic sin activar la ventana
      if (prueba && m.Msg == 0x8001) { Win.Fingidas[(int)m.WParam & 255] = (int)m.LParam; return; }
      base.WndProc(ref m);
    }
    public void Cerrar() { Atajos(false); foreach (var c in new Form[] { chapas }.Concat(laminas.Values)) { c.Close(); c.Dispose(); } Close(); Dispose(); }
  }

  /* lo que se dibuja suelto encima del juego. Es una ventana chica por pieza y solo se vuelve a dibujar cuando cambia, para no quitarle cuadros al juego. Los clics pasan de largo */
  abstract class Capa : Form {
    protected bool cambio; Point origen; byte claro = 255; public byte Claro { get { return claro; } set { claro = value; cambio = true; } }
    protected override CreateParams CreateParams { get { var c = base.CreateParams; c.ExStyle |= 0x08000000 | 0x80000 | 0x80 | 0x20 | 8; return c; } }
    protected override bool ShowWithoutActivation { get { return true; } }
    protected Capa(string nombre) { Text = nombre; AutoScaleMode = AutoScaleMode.None; FormBorderStyle = FormBorderStyle.None; ShowInTaskbar = false; StartPosition = FormStartPosition.Manual; }
    protected abstract bool Hay { get; } protected abstract void Pinta();
    public void Ver(bool si, Point de) { si = si && Hay; if (si && (cambio || de != origen)) { origen = de; cambio = false; Pinta(); } if (Visible != si) { Visible = si; if (si) Pinta(); } }
    protected static Color Tinta(object c) { try { return ColorTranslator.FromHtml(Convert.ToString(c)); } catch { return Color.White; } }
    protected static StringFormat Al(StringAlignment a) { return new StringFormat(StringFormat.GenericTypographic) { Alignment = a, LineAlignment = StringAlignment.Center, FormatFlags = StringFormatFlags.NoWrap | StringFormatFlags.NoClip }; }
    /* caja: lugar dentro del juego */
    protected void Dibuja(Rectangle caja, Action<Graphics> hace) {
      using (var b = new Bitmap(caja.Width + 1, caja.Height + 1, PixelFormat.Format32bppPArgb)) {
        using (var g = Graphics.FromImage(b)) { g.SmoothingMode = SmoothingMode.AntiAlias; g.TextRenderingHint = System.Drawing.Text.TextRenderingHint.AntiAliasGridFit; hace(g); }
        Muestra(b, caja.X, caja.Y, 1);
      }
    }
    /* la imagen con su transparencia, en ese lugar del juego */
    protected void Muestra(Bitmap b, int x, int y, float fuerza) {
        IntPtr pan = Win.GetDC(IntPtr.Zero), d = Win.CreateCompatibleDC(pan), h = b.GetHbitmap(Color.FromArgb(0)), v = Win.SelectObject(d, h);
        try { var p = new Win.Pun { x = origen.X + x, y = origen.Y + y }; var t = new Win.Pun { x = b.Width, y = b.Height }; var o = new Win.Pun(); var m = new Win.Mezcla { alfa = (byte)(claro * fuerza), forma = 1 }; Win.UpdateLayeredWindow(Handle, pan, ref p, ref t, d, ref o, 0, ref m, 2); }
        finally { Win.SelectObject(d, v); Win.DeleteObject(h); Win.DeleteDC(d); Win.ReleaseDC(IntPtr.Zero, pan); }
    }
  }

  /* los tiempos sobre el minimapa */
  class Chapas : Capa {
    List<object[]> l = new List<object[]>(); int tam = 12; float fondo = 1; public float Fondo { set { fondo = value; cambio = true; } }
    public Chapas() : base("Quinteto, tiempos") { }
    public void Pon(int f, List<object[]> q) { tam = Math.Max(9, Math.Min(40, f)); l = q; cambio = true; }
    protected override bool Hay { get { return l.Count > 0; } }
    protected override void Pinta() {
      using (var fu = new Font("Segoe UI", tam, FontStyle.Bold, GraphicsUnit.Pixel)) {
        var r = new List<Rectangle>(); using (var b0 = new Bitmap(1, 1)) using (var g0 = Graphics.FromImage(b0)) foreach (var c in l) { var s = g0.MeasureString(Convert.ToString(c[2]), fu, 400, StringFormat.GenericTypographic); int an = (int)s.Width + tam * 2 / 3, al = tam * 5 / 4; r.Add(new Rectangle((int)Lol.N(c[0]) - an / 2, (int)Lol.N(c[1]) - al / 2, an, al)); }
        var caja = r.Aggregate(Rectangle.Union); if (caja.Width > 4000 || caja.Height > 4000) return;
        Dibuja(caja, g => { using (var fo = Al(StringAlignment.Center)) for (int i = 0; i < l.Count; i++) { var q = r[i]; q.Offset(-caja.X, -caja.Y); using (var f1 = new SolidBrush(Color.FromArgb((int)(235 * fondo), Tinta(l[i][3])))) g.FillRectangle(f1, q); var tin = Tinta(l[i][4]);
          if (fondo < .75f) { if (tin.GetBrightness() < .45f) tin = Tinta(l[i][3]); using (var f3 = new SolidBrush(Color.FromArgb(220, 5, 8, 20))) foreach (var s in new[] { new Point(-1, 0), new Point(1, 0), new Point(0, -1), new Point(0, 1) }) { var q2 = q; q2.Offset(s); g.DrawString(Convert.ToString(l[i][2]), fu, f3, q2, fo); } } // con poco fondo, la letra lleva borde para que se lea
          using (var f2 = new SolidBrush(tin)) g.DrawString(Convert.ToString(l[i][2]), fu, f2, q, fo); } });
      }
    }
  }

  /* un dibujo suelto que manda la página ya hecho, cuadro por cuadro: aviso de nivel, avisos cortos y tarjeta de CS. Se muestra una vez y se queda en el último cuadro; al quitarlo se desvanece */
  class Lamina : Capa {
    readonly System.Windows.Forms.Timer reloj = new System.Windows.Forms.Timer(); List<Bitmap> q = new List<Bitmap>(); int i, x, y, turno; float fuerza = 1; bool sale;
    public Lamina(string nombre) : base("Quinteto, " + nombre) { reloj.Tick += delegate { Sigue(); }; }
    public async void Pon(Mapa d) {
      int este = ++turno; var l = Lol.L(Lol.V(d, "q")).Select(c => Convert.ToString(c)).Take(90).ToList(); int ms = (int)Lol.N(Lol.V(d, "ms")), nx = (int)Lol.N(Lol.V(d, "x")), ny = (int)Lol.N(Lol.V(d, "y"));
      if (l.Count == 0) { if (q.Count == 0) return; sale = true; reloj.Interval = 33; reloj.Start(); return; }
      List<Bitmap> n; try { n = await Task.Run(() => l.Select(Lee).ToList()); } catch { return; }
      if (este != turno || IsDisposed) { n.ForEach(b => b.Dispose()); return; }
      reloj.Stop(); Suelta(); q = n; x = nx; y = ny; i = 0; fuerza = 1; sale = false; cambio = true; if (q.Count > 1) { reloj.Interval = Math.Max(15, Math.Min(200, ms)); reloj.Start(); }
    }
    static Bitmap Lee(string t) { using (var m = new MemoryStream(Convert.FromBase64String(t))) using (var a = new Bitmap(m)) { if (a.Width > 1600 || a.Height > 1200) throw new InvalidDataException(); return a.Clone(new Rectangle(0, 0, a.Width, a.Height), PixelFormat.Format32bppPArgb); } }
    void Sigue() {
      if (sale) { fuerza -= .2f; if (fuerza <= 0) { reloj.Stop(); Suelta(); sale = false; fuerza = 1; if (Visible) Visible = false; return; } }
      else if (i < q.Count - 1) { i++; if (i == q.Count - 1) reloj.Stop(); } else { reloj.Stop(); return; }
      cambio = true; if (Visible) { cambio = false; Pinta(); }
    }
    void Suelta() { foreach (var b in q) b.Dispose(); q = new List<Bitmap>(); i = 0; }
    protected override bool Hay { get { return q.Count > 0; } }
    protected override void Pinta() { if (q.Count > 0) Muestra(q[i], x, y, fuerza); }
    protected override void Dispose(bool si) { if (si) { turno++; reloj.Dispose(); Suelta(); } base.Dispose(si); }
  }
}
