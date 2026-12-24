// Quinteto, app para Windows. (c) 2026 DrVolibear. Todos los derechos reservados.
// La partida en curso y la ventana que va encima del juego.
//  - Lee solo lo que el juego publica en esta misma PC (Live Client Data API de Riot). No lee la memoria del juego ni manda teclas ni clics.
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
    static readonly SemaphoreSlim turno = new SemaphoreSlim(6);
    static readonly Dictionary<string, string> Region = new Dictionary<string, string> { { "LA1", "LAN" }, { "LA2", "LAS" }, { "NA", "NA" }, { "BR", "BR" }, { "EUW", "EUW" }, { "EUNE", "EUNE" }, { "KR", "KR" }, { "JP", "JP" }, { "OC1", "OCE" }, { "OCE", "OCE" }, { "TR", "TR" }, { "RU", "RU" }, { "ME1", "ME" }, { "SG2", "SEA" }, { "SG", "SEA" }, { "TW2", "TW" }, { "TW", "TW" }, { "VN2", "VN" }, { "VN", "VN" } };
    readonly Dictionary<string, Task<Mapa>> pedidos = new Dictionary<string, Task<Mapa>>(); readonly HashSet<string> estan = new HashSet<string>();
    string region = ""; long cola; bool sabe; int intentos; Mapa cfg;

    public Partida() { try { ServicePointManager.FindServicePoint(new Uri("https://mcp-api.op.gg")).ConnectionLimit = 6; } catch { } }

    /* null = todavía no empieza o ya terminó */
    public Mapa Leer() {
      object j; try { using (var r = local.GetAsync((Programa.Prueba("FLEX_JUEGO") ?? "https://127.0.0.1:2999") + "/liveclientdata/allgamedata").GetAwaiter().GetResult()) { if (!r.IsSuccessStatusCode) return null; j = Lol.Js().DeserializeObject(r.Content.ReadAsStringAsync().GetAwaiter().GetResult()); } } catch { return null; }
      var todos = Lol.L(Lol.V(j, "allPlayers")).ToList(); var g = Lol.V(j, "gameData"); if (todos.Count == 0 || g == null) return null;
      if (!sabe && intentos++ < 30) Contexto();
      var yo = Lol.V(j, "activePlayer"); var id = Lol.T(yo, "riotId"); if (id == "" && Lol.T(yo, "riotIdGameName") != "") id = Lol.T(yo, "riotIdGameName") + "#" + Lol.T(yo, "riotIdTagLine"); if (id == "") id = Lol.T(yo, "summonerName");
      var hab = new Mapa(); foreach (var k in new[] { "Q", "W", "E", "R" }) hab[k] = Lol.N(Lol.V(Lol.V(Lol.V(yo, "abilities"), k), "abilityLevel"));
      var js = todos.Select(p => (object)Fila(p)).ToArray();
      lock (pedidos) { estan.Clear(); foreach (Mapa p in js) if ((string)p["t"] != "") estan.Add(p["n"] + "#" + p["t"]); }
      return new Mapa { { "t", Seg(Lol.V(g, "gameTime")) }, { "modo", Lol.T(g, "gameMode") }, { "mapa", Lol.N(Lol.V(g, "mapNumber")) }, { "cola", cola }, { "yo", id }, { "nivel", Lol.N(Lol.V(yo, "level")) }, { "oro", Seg(Lol.V(yo, "currentGold")) }, { "hab", hab }, { "j", js }, { "ev", Eventos(j) }, { "cfg", cfg ?? new Mapa() } };
    }
    static double Seg(object v) { try { return Math.Round(Convert.ToDouble(v ?? 0), 1); } catch { return 0; } }
    static Mapa Fila(object p) {
      var n = Lol.T(p, "riotIdGameName"); var t = Lol.T(p, "riotIdTagLine"); if (n == "") { var s = (Lol.T(p, "riotId") != "" ? Lol.T(p, "riotId") : Lol.T(p, "summonerName")).Split('#'); n = s[0]; if (s.Length > 1) t = s[1]; }
      var sp = Lol.V(p, "summonerSpells"); var ru = Lol.V(p, "runes"); var m = Lol.V(p, "scores");
      return new Mapa { { "n", n }, { "t", t }, { "c", Lol.T(p, "championName") }, { "raw", Lol.T(p, "rawChampionName") }, { "eq", Lol.T(p, "team") }, { "pos", Lol.T(p, "position") }, { "nv", Lol.N(Lol.V(p, "level")) }, { "bot", Lol.B(p, "isBot") }, { "mu", Lol.B(p, "isDead") },
        { "it", Lol.L(Lol.V(p, "items")).Select(i => (object)new[] { Lol.N(Lol.V(i, "itemID")), Math.Max(1, Lol.N(Lol.V(i, "count"))) }).ToArray() },
        { "hz", new[] { Lol.T(Lol.V(sp, "summonerSpellOne"), "rawDisplayName"), Lol.T(Lol.V(sp, "summonerSpellTwo"), "rawDisplayName") } },
        { "ru", new[] { Lol.N(Lol.V(Lol.V(ru, "keystone"), "id")), Lol.N(Lol.V(Lol.V(ru, "primaryRuneTree"), "id")), Lol.N(Lol.V(Lol.V(ru, "secondaryRuneTree"), "id")) } },
        { "k", Lol.N(Lol.V(m, "kills")) }, { "d", Lol.N(Lol.V(m, "deaths")) }, { "a", Lol.N(Lol.V(m, "assists")) }, { "cs", Lol.N(Lol.V(m, "creepScore")) }, { "vi", Seg(Lol.V(m, "wardScore")) } };
    }
    static readonly string[] Sirven = { "DragonKill", "BaronKill", "HeraldKill", "HordeKill" }, Recientes = { "InhibKilled", "TurretKilled", "ChampionKill" };
    /* de inhibidores, torres y bajas solo hacen falta los últimos cinco minutos: lo que tarda en volver un inhibidor */
    static object[] Eventos(object j) {
      double ya = Seg(Lol.V(Lol.V(j, "gameData"), "gameTime")); var l = new List<object>();
      foreach (var e in Lol.L(Lol.V(Lol.V(j, "events"), "Events"))) {
        var n = Lol.T(e, "EventName"); var t = Seg(Lol.V(e, "EventTime")); bool re = Recientes.Contains(n); if (!re && !Sirven.Contains(n) || re && ya - t > 300) continue;
        var m = new Mapa { { "n", n }, { "t", t }, { "k", Lol.T(e, "KillerName") }, { "as", Lol.L(Lol.V(e, "Assisters")).Select(a => Convert.ToString(a)).ToArray() } };
        if (n == "DragonKill") m["dr"] = Lol.T(e, "DragonType"); else if (n == "ChampionKill") m["v"] = Lol.T(e, "VictimName"); else if (n == "InhibKilled") m["q"] = Lol.T(e, "InhibKilled"); else if (n == "TurretKilled") m["q"] = Lol.T(e, "TurretKilled");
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

    static readonly string[] CamposP = { "data.summoner.{game_name,tagline,level}", "data.summoner.league_stats[].{game_type,win,lose,is_hot_streak}", "data.summoner.league_stats[].tier_info.{tier,division,lp}", "data.summoner.ranked_most_champions.game_type", "data.summoner.ranked_most_champions.my_champion_stats[].{champion_name,lose,play,win,game_second}", "data.summoner.ranked_most_champions.my_champion_stats[].basic.{kill,death,assist,cs,damage_participation,kill_participation,vision_score}", "data.summoner.ranked_most_champions.my_champion_stats[].extend.{solo_kill,epic_monster_steal_no_smite,object_steal}" };
    /* solo contesta por quienes están en esta partida */
    public Task<Mapa> Jugador(string n, string t) {
      var id = n + "#" + t; lock (pedidos) {
        if (!estan.Contains(id)) return Task.FromResult(Lol.Est("nohay")); Task<Mapa> q;
        if (pedidos.TryGetValue(id, out q) && !(q.IsCompleted && (q.IsFaulted || (string)q.Result["estado"] == "error"))) return q;
        var de = region; return pedidos[id] = Task.Run(() => Buscar(n, t, de));
      }
    }
    static async Task<Mapa> Buscar(string n, string t, string de) {
      if (de == "") return Lol.Est("error");
      var a = Pregunta("lol_get_summoner_profile", new Mapa { { "game_name", n }, { "tag_line", t }, { "region", de }, { "desired_output_fields", CamposP } });
      var b = Pregunta("lol_list_summoner_matches", new Mapa { { "game_name", n }, { "tag_line", t }, { "region", de }, { "limit", 20 }, { "desired_output_fields", new[] { "data.game_history" } } });
      var p = await a; var m = await b; if (p == null) return Lol.Est("error"); if (p.IndexOf("not found", StringComparison.OrdinalIgnoreCase) >= 0 && p.Length < 600) return Lol.Est("nohay");
      var r = Lol.Est("ok"); r["p"] = p; r["m"] = m ?? ""; return r;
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
    public void Olvidar() { lock (pedidos) { pedidos.Clear(); estan.Clear(); } region = ""; cola = 0; sabe = false; intentos = 0; cfg = null; }
  }

  /* sigue la partida mientras dure: busca la ventana del juego, lee los datos cada segundo y mueve la ventana de encima */
  class EnJuego {
    readonly Partida datos = new Partida(); readonly Action<string> avisa; readonly Func<bool> encima; readonly Func<string, bool> propia; readonly string url; public CoreWebView2Environment Amb;
    readonly System.Windows.Forms.Timer rapido = new System.Windows.Forms.Timer { Interval = 30 }; IntPtr v; Sobre sobre; bool leyendo; DateTime prox; int fallos; string ultima;
    public EnJuego(string pagina, Func<string, bool> esPropia, Action<string> aLaPagina, Func<bool> conVentana) { url = pagina + "overlay.html?app=" + Nueva.Version; propia = esPropia; avisa = aLaPagina; encima = conVentana; rapido.Tick += delegate { Paso(); }; }
    public bool Hay { get { return v != IntPtr.Zero; } }
    public Task<Mapa> Jugador(object d) { return datos.Jugador(Lol.T(d, "n"), Lol.T(d, "t")); }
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
        fallos = 0; ultima = Lol.Js().Serialize(m); Manda(ultima);
      } catch { } finally { leyendo = false; }
    }
    void Manda(string d) { var t = "{\"ev\":\"partida\",\"d\":" + d + "}"; avisa(t); if (sobre != null) sobre.Manda(t); }
    void Quitar() { var s = sobre; sobre = null; if (s != null) { s.Cerrar(); } }
    public void Fin() { rapido.Stop(); v = IntPtr.Zero; if (ultima != null) { ultima = null; Manda("null"); } datos.Olvidar(); Quitar(); }
  }

  /* la ventana de encima: sin borde, no toma el teclado y se recorta a sus paneles */
  class Sobre : Form {
    static readonly bool prueba = Programa.Prueba("FLEX_VENTANA") != null; static readonly string[] Letra = { "j", "b", "o" };
    readonly WebView2 web = new WebView2(); readonly Chapas chapas = new Chapas(); readonly Tarjeta tarjeta = new Tarjeta(); readonly Subir subir = new Subir(); readonly int[] Teclas = { 0x49, 0x4F, 0x50 }; readonly EnJuego dueno; readonly Func<string> ultima; readonly Func<string, bool> propia;
    bool lista, tab, puestas, hayZonas; readonly bool[] mia = new bool[3], abajo = new bool[3], usa = { true, true, true }; Rectangle donde; readonly DateTime[] vez = new DateTime[3]; bool pasa;
    protected override CreateParams CreateParams { get { var c = base.CreateParams; c.ExStyle |= 0x08000000 | 0x80000 | 0x80 | 8; return c; } } // no se activa, no sale en la barra de tareas, siempre encima, y por capas para poder aclararla
    protected override bool ShowWithoutActivation { get { return true; } }

    public Sobre(CoreWebView2Environment amb, string url, Func<string, bool> esPropia, EnJuego de, Func<string> datos) {
      if (prueba) Win.Fingidas = new int[256];
      dueno = de; ultima = datos; propia = esPropia; Text = "Quinteto en el juego"; AutoScaleMode = AutoScaleMode.None; FormBorderStyle = FormBorderStyle.None; ShowInTaskbar = false; StartPosition = FormStartPosition.Manual; BackColor = Color.FromArgb(7, 11, 26);
      web.DefaultBackgroundColor = BackColor; Controls.Add(web); Abrir(amb, url);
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
        else if (op == "claro") { var b = (byte)Math.Max(77, Math.Min(255, Lol.N(d) * 255 / 100)); Win.SetLayeredWindowAttributes(Handle, 0, b, 2); chapas.Claro = tarjeta.Claro = subir.Claro = b; }
        else if (op == "pasa") { bool si = d as bool? == true; if (si != pasa) { pasa = si; int n = Win.GetWindowLong(Handle, -20); Win.SetWindowLong(Handle, -20, si ? n | 0x20 : n & ~0x20); } }
        else if (op == "teclas") { var q = Lol.L(d).Select(k => Convert.ToString(k)).ToArray(); Atajos(false); for (int i = 0; i < 3; i++) usa[i] = q.Contains(Letra[i]); }
        else if (op == "atajos") { Atajos(false); for (int i = 0; i < 3; i++) { int k = (int)Lol.N(Lol.V(d, Letra[i])); usa[i] = k >= 0x41 && k <= 0x5A; if (usa[i]) Teclas[i] = k; } }
        else if (op == "tarjeta") tarjeta.Pon(d as Mapa); else if (op == "sube") subir.Pon(d as Mapa);
        else if (op == "chapas") chapas.Pon((int)Lol.N(Lol.V(d, "f")), Lol.L(Lol.V(d, "l")).Select(x => Lol.L(x).ToArray()).Where(x => x.Length == 5).ToList());
        else if (op == "jugador") { var r = await dueno.Jugador(d); if (!IsDisposed) Manda(Lol.Js().Serialize(new Mapa { { "id", Lol.V(m, "id") }, { "r", r } })); }
      } catch { }
    }
    void Zonas(object d) {
      var g = new Region(new Rectangle(0, 0, 0, 0)); hayZonas = false;
      foreach (var z in Lol.L(d)) { var q = Lol.L(z).Select(n => (int)Lol.N(n)).ToArray(); if (q.Length == 4 && q[2] > 0 && q[3] > 0) { g.Union(new Rectangle(q[0], q[1], q[2], q[3])); hayZonas = true; } }
      var antes = Region; Region = g; if (antes != null) antes.Dispose();
    }
    /* 33 veces por segundo mientras hay partida */
    public void Paso(IntPtr juego) {
      var f = Win.GetForegroundWindow(); bool mio = f == Handle, al = !Win.IsIconic(juego) && (f == juego || mio || prueba);
      if (al) { Win.Rec r; var p = new Win.Pun(); if (Win.GetClientRect(juego, out r) && Win.ClientToScreen(juego, ref p) && r.a > 0) { var q = new Rectangle(p.x, p.y, r.a, r.b); if (q != donde) { donde = q; Bounds = q; web.Bounds = new Rectangle(0, 0, q.Width, q.Height); } } }
      if (mio && !Win.Baja(1)) Nativo.SetForegroundWindow(juego); // un clic en un panel no debe dejar al juego sin teclado
      Atajos(al); Tab(al && Win.Baja(9) && !Win.Baja(18));
      bool ver = al && lista && hayZonas; if (Visible != ver) Visible = ver;
      chapas.Ver(al && lista, donde.Location); tarjeta.Ver(al && lista, donde.Location); subir.Ver(al && lista, donde.Location);
    }
    void Tab(bool si) { if (si != tab) { tab = si; Manda("{\"ev\":\"tab\",\"d\":" + (si ? "true" : "false") + "}"); } }
    /* Alt + I, O y P (o las letras que elijan) se reservan con el juego al frente, pero LoL puede no dejar pasar ese aviso: por eso siempre se leen también directo, igual que Tab. La que llegue primero vale */
    void Atajos(bool si) {
      if (si != puestas) { puestas = si; for (int i = 0; i < 3; i++) { if (si) mia[i] = usa[i] && !prueba && Win.RegisterHotKey(Handle, i + 1, 0x4001, (uint)Teclas[i]); else if (mia[i]) { Win.UnregisterHotKey(Handle, i + 1); mia[i] = false; } abajo[i] = true; Win.Estado(Teclas[i]); } if (si) return; } // lo que se escribió fuera del juego no cuenta
      if (!si) return; bool alt = Win.Baja(18);
      for (int i = 0; i < 3; i++) { int n = Win.Estado(Teclas[i]); bool b = (n & 0x8000) != 0; if (usa[i] && alt && !abajo[i] && (b || (n & 1) != 0)) Tecla(i); abajo[i] = b; }
    }
    void Tecla(int i) { var ya = DateTime.UtcNow; if ((ya - vez[i]).TotalMilliseconds < 250) return; vez[i] = ya; Manda("{\"ev\":\"tecla\",\"d\":\"" + Letra[i] + "\"}"); }
    protected override void WndProc(ref Message m) {
      if (m.Msg == 0x0312) { int i = (int)m.WParam - 1; if (i >= 0 && i < 3) Tecla(i); return; }
      if (m.Msg == 0x0021) { m.Result = (IntPtr)3; return; } // clic sin activar la ventana
      if (prueba && m.Msg == 0x8001) { Win.Fingidas[(int)m.WParam & 255] = (int)m.LParam; return; }
      base.WndProc(ref m);
    }
    public void Cerrar() { Atajos(false); foreach (var c in new Form[] { chapas, tarjeta, subir }) { c.Close(); c.Dispose(); } Close(); Dispose(); }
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
    protected static PointF[] Rombo(float x, float y, float r) { return new[] { new PointF(x, y - r), new PointF(x + r, y), new PointF(x, y + r), new PointF(x - r, y) }; }
    /* caja: lugar dentro del juego */
    protected void Dibuja(Rectangle caja, Action<Graphics> hace) {
      using (var b = new Bitmap(caja.Width + 1, caja.Height + 1, PixelFormat.Format32bppPArgb)) {
        using (var g = Graphics.FromImage(b)) { g.SmoothingMode = SmoothingMode.AntiAlias; g.TextRenderingHint = System.Drawing.Text.TextRenderingHint.AntiAliasGridFit; hace(g); }
        IntPtr pan = Win.GetDC(IntPtr.Zero), d = Win.CreateCompatibleDC(pan), h = b.GetHbitmap(Color.FromArgb(0)), v = Win.SelectObject(d, h);
        try { var p = new Win.Pun { x = origen.X + caja.X, y = origen.Y + caja.Y }; var t = new Win.Pun { x = b.Width, y = b.Height }; var o = new Win.Pun(); var m = new Win.Mezcla { alfa = claro, forma = 1 }; Win.UpdateLayeredWindow(Handle, pan, ref p, ref t, d, ref o, 0, ref m, 2); }
        finally { Win.SelectObject(d, v); Win.DeleteObject(h); Win.DeleteDC(d); Win.ReleaseDC(IntPtr.Zero, pan); }
      }
    }
  }

  /* los tiempos sobre el minimapa */
  class Chapas : Capa {
    List<object[]> l = new List<object[]>(); int tam = 12;
    public Chapas() : base("Quinteto, tiempos") { }
    public void Pon(int f, List<object[]> q) { tam = Math.Max(9, Math.Min(40, f)); l = q; cambio = true; }
    protected override bool Hay { get { return l.Count > 0; } }
    protected override void Pinta() {
      using (var fu = new Font("Segoe UI", tam, FontStyle.Bold, GraphicsUnit.Pixel)) {
        var r = new List<Rectangle>(); using (var b0 = new Bitmap(1, 1)) using (var g0 = Graphics.FromImage(b0)) foreach (var c in l) { var s = g0.MeasureString(Convert.ToString(c[2]), fu, 400, StringFormat.GenericTypographic); int an = (int)s.Width + tam * 2 / 3, al = tam * 5 / 4; r.Add(new Rectangle((int)Lol.N(c[0]) - an / 2, (int)Lol.N(c[1]) - al / 2, an, al)); }
        var caja = r.Aggregate(Rectangle.Union); if (caja.Width > 4000 || caja.Height > 4000) return;
        Dibuja(caja, g => { using (var fo = Al(StringAlignment.Center)) for (int i = 0; i < l.Count; i++) { var q = r[i]; q.Offset(-caja.X, -caja.Y); using (var f1 = new SolidBrush(Color.FromArgb(235, Tinta(l[i][3])))) g.FillRectangle(f1, q); using (var f2 = new SolidBrush(Tinta(l[i][4]))) g.DrawString(Convert.ToString(l[i][2]), fu, f2, q, fo); } });
      }
    }
  }

  /* CS por minuto: lo que llevas, la meta de tu rango a esta altura y cuánto te falta */
  class Tarjeta : Capa {
    Mapa d;
    public Tarjeta() : base("Quinteto, CS") { }
    public void Pon(Mapa q) { d = q; cambio = true; }
    protected override bool Hay { get { return d != null; } }
    protected override void Pinta() {
      float h = Math.Max(26, Math.Min(140, Lol.N(d["h"]))); string m = Lol.T(d, "m"), v = Lol.T(d, "v"), n = Lol.T(d, "n"), k = Lol.T(d, "k"); var c = Tinta(k == "b" ? "#4fe0b0" : k == "m" ? "#ff8f9b" : k == "n" ? "#ffd58a" : "#f6f3ea");
      using (var f1 = new Font("Segoe UI", h * .54f, FontStyle.Bold, GraphicsUnit.Pixel)) using (var f2 = new Font("Segoe UI", h * .32f, FontStyle.Bold, GraphicsUnit.Pixel)) using (var f3 = new Font("Segoe UI", h * .235f, FontStyle.Bold, GraphicsUnit.Pixel)) {
        float a1, a2, a3; using (var b0 = new Bitmap(1, 1)) using (var g0 = Graphics.FromImage(b0)) { a1 = g0.MeasureString(m, f1, 900, StringFormat.GenericTypographic).Width; a2 = v == "" ? 0 : g0.MeasureString("/ " + v, f2, 900, StringFormat.GenericTypographic).Width; a3 = Math.Max(g0.MeasureString("CS/min", f3, 900, StringFormat.GenericTypographic).Width, g0.MeasureString(n, f3, 900, StringFormat.GenericTypographic).Width); }
        float x1 = h * .24f, x2 = x1 + a1 + h * .1f, x3 = x2 + a2 + (v == "" ? h * .08f : h * .22f), an = x3 + a3 + h * .24f, al = h, me = h * .46f, ba = Math.Max(2, h * .07f);
        var caja = new Rectangle((int)(Lol.N(d["x"]) - an / 2), (int)(Lol.N(d["y"]) - al / 2), (int)an, (int)al); int w = (int)Math.Max(0, Math.Min(100, Lol.N(d["w"])));
        Dibuja(caja, g => {
          using (var fo = new LinearGradientBrush(new RectangleF(0, 0, an, al), Color.FromArgb(236, 34, 26, 74), Color.FromArgb(236, 9, 14, 36), 0f)) g.FillRectangle(fo, 0, 0, an, al);
          using (var bo = new Pen(Color.FromArgb(150, 227, 189, 106), 1)) g.DrawRectangle(bo, 0, 0, caja.Width - 1, caja.Height - 1);
          using (var iz = Al(StringAlignment.Near)) using (var t1 = new SolidBrush(c)) using (var t2 = new SolidBrush(Tinta("#e3bd6a"))) using (var t3 = new SolidBrush(Tinta("#aeb8d6"))) using (var t4 = new SolidBrush(Tinta("#f6f3ea"))) {
            g.DrawString(m, f1, t1, new RectangleF(x1, 0, a1 + 9, me * 2), iz); if (v != "") g.DrawString("/ " + v, f2, t2, new RectangleF(x2, h * .06f, a2 + 9, me * 2), iz);
            g.DrawString("CS/min", f3, t3, new RectangleF(x3, h * .1f, a3 + 9, h * .36f), iz); g.DrawString(n, f3, t4, new RectangleF(x3, h * .43f, a3 + 9, h * .36f), iz);
          }
          if (v != "") using (var f = new SolidBrush(Color.FromArgb(255, 38, 49, 94))) using (var l = new SolidBrush(c)) { g.FillRectangle(f, 1, al - ba - 1, caja.Width - 2, ba); g.FillRectangle(l, 1, al - ba - 1, (caja.Width - 2) * w / 100f, ba); }
        });
      }
    }
  }

  /* al subir de nivel: la habilidad que toca */
  class Subir : Capa {
    Mapa d;
    public Subir() : base("Quinteto, habilidad") { }
    public void Pon(Mapa q) { d = q; cambio = true; }
    protected override bool Hay { get { return d != null; } }
    protected override void Pinta() {
      float h = Math.Max(26, Math.Min(140, Lol.N(d["h"]))); var q = Lol.T(d, "q"); var c = Tinta(q == "R" ? "#a98bff" : "#e3bd6a");
      using (var f1 = new Font("Segoe UI", h * .42f, FontStyle.Bold, GraphicsUnit.Pixel)) using (var f2 = new Font("Segoe UI", h * .31f, FontStyle.Bold, GraphicsUnit.Pixel)) {
        float a; using (var b0 = new Bitmap(1, 1)) using (var g0 = Graphics.FromImage(b0)) a = g0.MeasureString("Sube", f2, 900, StringFormat.GenericTypographic).Width;
        float al = h, izq = a + h * .28f, an = izq + h; var caja = new Rectangle((int)(Lol.N(d["x"]) - an / 2), (int)(Lol.N(d["y"]) - al / 2), (int)an, (int)al);
        Dibuja(caja, g => {
          using (var fo = new SolidBrush(Color.FromArgb(236, 11, 18, 48))) g.FillRectangle(fo, 0, h * .24f, izq + h * .3f, h * .52f);
          using (var t = new SolidBrush(Tinta("#f6f3ea"))) using (var iz = Al(StringAlignment.Near)) g.DrawString("Sube", f2, t, new RectangleF(h * .16f, 0, a + 9, al), iz);
          using (var f = new SolidBrush(Color.FromArgb(255, 11, 16, 38))) g.FillPolygon(f, Rombo(izq + h / 2, h / 2, h * .5f)); using (var f = new SolidBrush(c)) g.FillPolygon(f, Rombo(izq + h / 2, h / 2, h * .43f));
          using (var t = new SolidBrush(Tinta("#0b1026"))) using (var ce = Al(StringAlignment.Center)) g.DrawString(q, f1, t, new RectangleF(izq, 0, h, al), ce);
        });
      }
    }
  }
}
