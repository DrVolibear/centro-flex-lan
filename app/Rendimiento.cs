// Quinteto. (c) 2026 DrVolibear. Todos los derechos reservados.
// Cuida los FPS: lee el promedio que LoL ya anota al terminar cada partida y lo compara con Quinteto abierta y cerrada. Si con ella bajan mucho, enciende sola el modo liviano.
// Solo lee tres renglones de esos registros (FPS, modo de pantalla y nada más). No guarda nombres ni partidas y no se envía a ningún lado.
using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.RegularExpressions;

namespace CentroDeFlex {
  using Mapa = Dictionary<string, object>;
  static class Rendimiento {
    const string Liviana = "modo liviano"; const int Minimo = 2; // partidas de cada lado para poder comparar
    class Rato { public DateTime de, a; public bool liv; }
    class Una { public DateTime de, a; public double fps; public string modo; }
    [DllImport("shell32.dll")] static extern int SHQueryUserNotificationState(out int e);

    static int diez = -1;
    /* Windows 10 o anterior: el 11 empieza en la compilación 22000 */
    public static bool Diez { get {
      if (diez < 0) { int n = 0; try { var v = Programa.Prueba("FLEX_WIN"); if (v == null) using (var k = Microsoft.Win32.Registry.LocalMachine.OpenSubKey(@"SOFTWARE\Microsoft\Windows NT\CurrentVersion")) v = Convert.ToString(k.GetValue("CurrentBuildNumber")); int.TryParse(v, out n); } catch { } diez = n > 0 && n < 22000 ? 1 : 0; }
      return diez == 1;
    } }
    public static void Anota() { Registro.Di(Liviana); }

    /* LoL en pantalla completa de verdad: ahí Windows no deja ver ninguna ventana encima */
    static DateTime vista; static bool completa;
    public static bool Completa() {
      if (Programa.Prueba("FLEX_COMPLETA") != null) return true; if ((DateTime.UtcNow - vista).TotalMilliseconds < 700) return completa; vista = DateTime.UtcNow;
      int e; try { completa = SHQueryUserNotificationState(out e) == 0 && e == 3; } catch { completa = false; } return completa;
    }

    /* un registro que LoL puede tener abierto */
    static string Lee(string f) { using (var s = new FileStream(f, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete)) using (var t = new StreamReader(s, Encoding.UTF8)) return t.ReadToEnd(); }
    static bool Hora(string t, string forma, out DateTime h) { return DateTime.TryParseExact(t, forma, CultureInfo.InvariantCulture, DateTimeStyles.None, out h); }
    static List<Una> Partidas() {
      var l = new List<Una>();
      foreach (var c in Lol.Carpetas()) try {
        var d = Path.Combine(c, "Logs", "GameLogs"); if (!Directory.Exists(d)) continue;
        foreach (var q in new DirectoryInfo(d).GetDirectories().OrderByDescending(x => x.Name, StringComparer.Ordinal).Take(30)) try {
          DateTime de; if (q.Name.Length < 19 || !Hora(q.Name.Substring(0, 19), "yyyy-MM-dd'T'HH-mm-ss", out de)) continue;
          var f = q.GetFiles("*r3dlog.txt").FirstOrDefault(); if (f == null || f.Length > 30000000) continue; var t = Lee(f.FullName);
          var m = Regex.Match(t, @"Average FPS:\s+([\d.]+)"); double n; if (!m.Success || !double.TryParse(m.Groups[1].Value, NumberStyles.Float, CultureInfo.InvariantCulture, out n) || n < 1) continue;
          if ((f.LastWriteTime - de).TotalMinutes < 4) continue; // una partida que casi no se jugó no dice nada
          l.Add(new Una { de = de, a = f.LastWriteTime, fps = n, modo = Regex.Match(t, @"PresentMode: (\w+)").Groups[1].Value });
        } catch { }
        if (l.Count > 0) break;
      } catch { }
      return l;
    }
    /* cuándo estuvo abierta Quinteto, según su propio registro. desde: antes de esa hora no se sabe */
    static List<Rato> Ratos(out DateTime desde) {
      var l = new List<Rato>(); desde = DateTime.MaxValue; Rato r = null; string[] t; try { t = Lee(Registro.Nota).Split('\n'); } catch { return l; }
      if (t.Length < 150) desde = DateTime.MinValue; // el registro se recorta al crecer; con pocos renglones está completo desde el primer día
      foreach (var x in t) {
        var p = x.Trim('\uFEFF', '\r').Split(new[] { " | " }, 4, StringSplitOptions.None); DateTime h, u; if (p.Length < 4 || !Hora(p[0], "yyyy-MM-dd HH:mm:ss", out h)) continue; if (desde == DateTime.MaxValue) desde = h;
        const string corte = "última señal "; int i = p[3].IndexOf(corte, StringComparison.Ordinal);
        if (i >= 0) { if (r != null && p[3].Length >= i + corte.Length + 19 && Hora(p[3].Substring(i + corte.Length, 19), "yyyy-MM-dd HH:mm:ss", out u)) { r.a = u; r = null; } }
        else if (p[3].StartsWith("abre", StringComparison.Ordinal) && !p[3].StartsWith("abrieron", StringComparison.Ordinal)) { if (r != null) r.a = h; l.Add(r = new Rato { de = h, a = DateTime.MaxValue }); }
        else if (p[3] == Liviana) { if (r != null) r.liv = true; }
        else if (p[3].StartsWith("fin", StringComparison.Ordinal)) { if (r != null) r.a = h; r = null; }
      }
      return l;
    }
    static double Medio(List<double> l) { if (l.Count == 0) return 0; var q = l.OrderBy(x => x).ToList(); int n = q.Count / 2; return q.Count % 2 == 1 ? q[n] : (q[n - 1] + q[n]) / 2; }
    /* sin = Quinteto cerrada, con = abierta, liv = abierta en modo liviano. Las partidas a medias no cuentan */
    static Dictionary<string, List<double>> Grupos(List<Una> l) {
      DateTime desde; var r = Ratos(out desde); var g = new Dictionary<string, List<double>> { { "sin", new List<double>() }, { "con", new List<double>() }, { "liv", new List<double>() } };
      foreach (var x in l) {
        double todo = (x.a - x.de).TotalSeconds; Func<bool, double> junto = v => r.Where(q => q.liv == v).Sum(q => Math.Max(0, ((q.a < x.a ? q.a : x.a) - (q.de > x.de ? q.de : x.de)).TotalSeconds)) / todo; double a = junto(false), b = junto(true);
        if (a + b < .1) { if (x.de > desde) g["sin"].Add(x.fps); } else if (a > .8) g["con"].Add(x.fps); else if (b > .8) g["liv"].Add(x.fps);
      }
      return g;
    }
    static double[] ultima = { 0, 0 };
    /* si con Quinteto abierta LoL va a menos de dos tercios que con ella cerrada, conviene el modo liviano */
    public static bool Conviene() {
      try { var g = Grupos(Partidas()); if (g["sin"].Count < Minimo || g["con"].Count < Minimo) return false; double a = Medio(g["sin"]), b = Medio(g["con"]); if (b >= a * .66) return false; Registro.Di("con Quinteto abierta LoL baja de " + (int)a + " a " + (int)b + " FPS: se enciende el modo liviano"); return true; } catch { return false; }
    }
    public static Mapa Ver() {
      var m = Lol.Est("ok"); var l = Partidas(); var g = Grupos(l); foreach (var k in g) m[k.Key] = new object[] { k.Value.Count, Math.Round(Medio(k.Value)) };
      m["modo"] = l.Count > 0 ? l[0].modo : ""; m["diez"] = Diez; return m;
    }

    /* el modo de pantalla de LoL: 0 completa, 1 en ventana, 2 sin bordes. Solo lo cambia un toque de la persona, por la misma puerta que usa el cliente de LoL */
    const string Ruta = "/lol-game-settings/v1/";
    public static Mapa Pantalla(object d) {
      var c = Lol.Cliente(); if (c == null) return Lol.Est("sin-lol"); var v = Lol.V(d, "v");
      if (v != null) {
        long n = Lol.N(v); if (n != 0 && n != 2) return Lol.Est("error"); var fase = Convert.ToString(Lol.Pedir(c, "GET", "/lol-gameflow/v1/gameflow-phase").j);
        if (fase == "InProgress" || fase == "GameStart" || fase == "Reconnect") return Lol.Est("jugando");
        var r = Lol.Pedir(c, "PATCH", Ruta + "game-settings", new Mapa { { "General", new Mapa { { "WindowMode", n } } } }); if (r.cod < 200 || r.cod > 299) return Lol.Est(r.cod == 0 ? "sin-lol" : "error"); Lol.Pedir(c, "POST", Ruta + "save");
      }
      var g = Lol.Pedir(c, "GET", Ruta + "game-settings"); var q = Lol.V(Lol.V(g.j, "General"), "WindowMode"); if (g.cod != 200 || q == null) return Lol.Est(g.cod == 0 ? "sin-lol" : "error");
      if (v != null && Lol.N(q) != Lol.N(v)) return Lol.Est("error"); var m = Lol.Est("ok"); m["modo"] = Lol.N(q); return m;
    }
  }
}
