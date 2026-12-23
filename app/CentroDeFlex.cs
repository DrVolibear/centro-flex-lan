// Centro de Flex LAN, app para Windows. (c) 2026 DrVolibear. Todos los derechos reservados.
// Muestra la página en su propia ventana y la conecta con el cliente de League of Legends de esta misma PC.
//  - Lee la selección de campeones (picks, baneos y turnos).
//  - Cuando tocan «Poner en LoL», o al fijar campeón si encendieron el modo automático, escribe una página de runas, los hechizos y una lista de objetos.
//  - Viene al frente al empezar una selección (se puede apagar) y nota cuándo termina la partida.
//  - No elige, no banea, no acepta partidas y no toca el juego. Los nombres y la clave del cliente no salen de esta PC.
// Se arma con app/armar.ps1, con el compilador que ya trae Windows (C# 5).
using System;
using System.Collections;
using System.Collections.Generic;
using System.Drawing;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Net.Security;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

[assembly: AssemblyTitle("Centro de Flex LAN")]
[assembly: AssemblyProduct("Centro de Flex LAN")]
[assembly: AssemblyCompany("DrVolibear")]
[assembly: AssemblyCopyright("© 2026 DrVolibear. Todos los derechos reservados.")]
[assembly: AssemblyVersion("2.0.0.0")]
[assembly: AssemblyFileVersion("2.0.0.0")]

namespace CentroDeFlex {
  using Mapa = Dictionary<string, object>;

  static class Programa {
    public const string Pagina = "https://drvolibear.github.io/centro-flex-lan/";
    public static readonly uint Mostrar = Nativo.RegisterWindowMessage("CentroDeFlexLAN.Mostrar");
    [STAThread] static void Main() {
      bool primera; string marca = "CentroDeFlexLAN" + (Prueba("FLEX_PERFIL") ?? "").GetHashCode();
      using (new Mutex(true, marca, out primera)) {
        if (!primera) { Nativo.PostMessage((IntPtr)0xffff, Mostrar, IntPtr.Zero, IntPtr.Zero); return; }   // ya está abierta: se trae al frente
        Application.EnableVisualStyles(); Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new Ventana());
      }
    }
    // variables solo para pruebas
    public static string Prueba(string n) { var v = Environment.GetEnvironmentVariable(n); return string.IsNullOrEmpty(v) ? null : v; }
  }

  static class Nativo {
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern uint RegisterWindowMessage(string n);
    [DllImport("user32.dll")] public static extern bool PostMessage(IntPtr v, uint m, IntPtr a, IntPtr b);
    [DllImport("user32.dll")] public static extern bool SetProcessDpiAwarenessContext(IntPtr v);
    [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr v);
    [DllImport("dwmapi.dll")] public static extern int DwmSetWindowAttribute(IntPtr v, int a, ref int x, int t);
    [StructLayout(LayoutKind.Sequential)] public struct Aviso { public uint t; public IntPtr v; public uint f; public uint n; public uint ms; }
    [DllImport("user32.dll")] public static extern bool FlashWindowEx(ref Aviso a);
    [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr v, int c);
    [DllImport("user32.dll")] public static extern bool SetWindowPos(IntPtr v, IntPtr tras, int x, int y, int an, int al, uint f);
  }

  class Ventana : Form {
    static readonly Color Fondo = Color.FromArgb(6, 10, 27);
    readonly WebView2 web = new WebView2();
    readonly Panel falla = new Panel();
    readonly Label dice = new Label();
    readonly Lol lol = new Lol();
    readonly string perfil, pagina; readonly Uri origen;
    bool enSeleccion, frente, mirando; string visto = "";
    readonly System.Windows.Forms.Timer reloj = new System.Windows.Forms.Timer { Interval = 2000 };

    public Ventana() {
      perfil = Programa.Prueba("FLEX_PERFIL") ?? Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Centro de Flex LAN", "app");
      pagina = Programa.Prueba("FLEX_PAGINA") ?? Programa.Pagina; origen = new Uri(pagina);
      Text = "Centro de Flex LAN"; BackColor = Fondo; MinimumSize = new Size(420, 560); ClientSize = new Size(1320, 880); StartPosition = FormStartPosition.CenterScreen;
      AutoScaleMode = AutoScaleMode.Dpi;
      try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); using (var s = Assembly.GetExecutingAssembly().GetManifestResourceStream("icono.ico")) if (s != null) Icon = new Icon(s, 256, 256); } catch { }
      Recordar();
      web.Dock = DockStyle.Fill; web.DefaultBackgroundColor = Fondo; Controls.Add(web);
      dice.ForeColor = Color.FromArgb(246, 243, 234); dice.Font = new Font("Segoe UI", 13f); dice.TextAlign = ContentAlignment.MiddleCenter; dice.Size = new Size(560, 110);
      var b = new Button { Text = "Reintentar", Size = new Size(150, 44), FlatStyle = FlatStyle.Flat, BackColor = Color.FromArgb(227, 189, 106), ForeColor = Color.FromArgb(11, 16, 38), Font = new Font("Segoe UI", 11f, FontStyle.Bold) };
      b.FlatAppearance.BorderSize = 0; b.Click += delegate { falla.Visible = false; web.Visible = true; if (web.CoreWebView2 != null) web.CoreWebView2.Navigate(pagina); else Abrir(); };
      falla.Dock = DockStyle.Fill; falla.BackColor = Fondo; falla.Visible = false; falla.Controls.Add(dice); falla.Controls.Add(b); Controls.Add(falla);
      falla.Resize += delegate { dice.Location = new Point((falla.Width - dice.Width) / 2, falla.Height / 2 - 110); b.Location = new Point((falla.Width - b.Width) / 2, falla.Height / 2 + 16); };
      Load += delegate { Abrir(); }; FormClosing += delegate { reloj.Stop(); Guardar(); }; reloj.Tick += delegate { Mirar(); };
    }
    protected override void OnHandleCreated(EventArgs e) { base.OnHandleCreated(e); int si = 1; try { Nativo.DwmSetWindowAttribute(Handle, 20, ref si, 4); int c = 0x1b0a06; Nativo.DwmSetWindowAttribute(Handle, 35, ref c, 4); } catch { } }
    protected override void WndProc(ref Message m) {
      if (m.Msg == (int)Programa.Mostrar && m.Msg != 0) { if (WindowState == FormWindowState.Minimized) WindowState = FormWindowState.Normal; Show(); Activate(); Nativo.SetForegroundWindow(Handle); }
      base.WndProc(ref m);
    }
    void Mal(string t) { dice.Text = t; web.Visible = false; falla.Visible = true; falla.BringToFront(); }

    /* tamaño y lugar de la ventana de una vez a otra */
    string Nota { get { return Path.Combine(perfil, "ventana.txt"); } }
    void Recordar() {
      try {
        var v = File.ReadAllText(Nota).Split(',').Select(int.Parse).ToArray(); var r = new Rectangle(v[0], v[1], v[2], v[3]);
        if (v[2] < 400 || v[3] < 400 || !Screen.AllScreens.Any(s => { var q = Rectangle.Intersect(s.WorkingArea, r); return q.Width > 200 && q.Height > 200; })) return;
        StartPosition = FormStartPosition.Manual; Bounds = r; if (v[4] == 1) WindowState = FormWindowState.Maximized;
      } catch { }
    }
    void Guardar() { try { var r = WindowState == FormWindowState.Normal ? Bounds : RestoreBounds; Directory.CreateDirectory(perfil); File.WriteAllText(Nota, string.Join(",", new[] { r.X, r.Y, r.Width, r.Height, WindowState == FormWindowState.Maximized ? 1 : 0 })); } catch { } }

    async void Abrir() {
      try {
        var o = new CoreWebView2EnvironmentOptions(Programa.Prueba("FLEX_ARGS"), "es");
        var amb = await CoreWebView2Environment.CreateAsync(null, perfil, o);
        await web.EnsureCoreWebView2Async(amb);
      } catch (WebView2RuntimeNotFoundException) { Mal("Falta un componente de Windows: «Microsoft Edge WebView2».\nInstálenlo desde la página de Microsoft y abran la app otra vez."); return; }
      catch (Exception x) { Mal("La app no pudo abrir su ventana.\n" + x.Message); return; }
      var c = web.CoreWebView2; var a = c.Settings;
      a.AreDevToolsEnabled = false; a.IsStatusBarEnabled = false; a.AreBrowserAcceleratorKeysEnabled = true; a.IsPasswordAutosaveEnabled = false; a.IsGeneralAutofillEnabled = false;
      c.WebMessageReceived += Mensaje;
      // la app solo muestra su página: cualquier otro enlace se abre en el navegador de siempre
      c.NavigationStarting += (s, e) => { if (!Propia(e.Uri)) { e.Cancel = true; Fuera(e.Uri); } };
      c.NewWindowRequested += (s, e) => { e.Handled = true; if (Propia(e.Uri)) c.Navigate(e.Uri); else Fuera(e.Uri); };
      c.NavigationCompleted += (s, e) => { if (!e.IsSuccess && e.WebErrorStatus != CoreWebView2WebErrorStatus.OperationCanceled) Mal("No se pudo cargar Centro de Flex LAN.\nRevisen su internet y toquen «Reintentar»."); };
      c.ProcessFailed += (s, e) => { if (e.ProcessFailedKind == CoreWebView2ProcessFailedKind.BrowserProcessExited) Mal("La ventana se cerró por dentro. Cierren la app y ábranla otra vez."); else if (e.ProcessFailedKind == CoreWebView2ProcessFailedKind.RenderProcessExited) c.Reload(); };
      c.Navigate(pagina + "?app=2#" + (lol.Abierto ? "vivo" : "inicio")); reloj.Start();
    }
    bool Propia(string u) { Uri x; return Uri.TryCreate(u, UriKind.Absolute, out x) && x.Scheme == origen.Scheme && x.Authority == origen.Authority && x.AbsolutePath.StartsWith(origen.AbsolutePath, StringComparison.Ordinal); }
    static void Fuera(string u) { Uri x; if (Uri.TryCreate(u, UriKind.Absolute, out x) && (x.Scheme == "https" || x.Scheme == "http")) try { System.Diagnostics.Process.Start(x.AbsoluteUri); } catch { } }

    /* pedidos de la página: {id, op, d} -> {id, r} */
    async void Mensaje(object s, CoreWebView2WebMessageReceivedEventArgs e) {
      if (!Propia(e.Source)) return;
      object id = null; object r;
      try {
        var js = new JavaScriptSerializer { MaxJsonLength = 1 << 20 }; var m = js.DeserializeObject(e.WebMessageAsJson) as Mapa; if (m == null) return;
        object op, d; m.TryGetValue("id", out id); m.TryGetValue("op", out op); m.TryGetValue("d", out d);
        if ((op as string) == "draft") { r = await Task.Run(() => lol.Draft()); Avisar(r as Mapa); }
        else if ((op as string) == "poner") r = await Task.Run(() => lol.Poner(d as Mapa));
        else if ((op as string) == "paginas") r = await Task.Run(() => lol.Paginas());
        else if ((op as string) == "quien") r = await Task.Run(() => lol.Quien());
        else if ((op as string) == "ajustes") { var aj = d as Mapa; object fr; frente = aj != null && aj.TryGetValue("frente", out fr) && fr as bool? == true; r = new Mapa { { "v", 1 }, { "estado", "ok" } }; }
        else if ((op as string) == "parpadea") { Parpadear(); r = new Mapa { { "v", 1 }, { "estado", "ok" } }; }
        else return;
      } catch { r = new Mapa { { "v", 1 }, { "estado", "error" } }; }
      try { if (!IsDisposed && web.CoreWebView2 != null) web.CoreWebView2.PostWebMessageAsJson(new JavaScriptSerializer().Serialize(new Mapa { { "id", id }, { "r", r } })); } catch { }
    }
    /* mira el cliente cada 2 segundos y avisa a la página si algo cambió: así funciona también tapada o minimizada */
    async void Mirar() {
      if (mirando || IsDisposed || web.CoreWebView2 == null) return; mirando = true;
      try {
        var r = await Task.Run(() => lol.Draft()); if (IsDisposed) return; Avisar(r);
        var t = new JavaScriptSerializer().Serialize(r); if (t != visto) { visto = t; web.CoreWebView2.PostWebMessageAsJson("{\"ev\":\"cambio\"}"); }
      } catch { } finally { mirando = false; }
    }
    void Parpadear() { if (ActiveForm == this) return; var a = new Nativo.Aviso { v = Handle, f = 2 | 12, n = 6 }; a.t = (uint)Marshal.SizeOf(a); Nativo.FlashWindowEx(ref a); }
    // queda encima de las demás ventanas sin quitarle el teclado a la que estén usando
    void AlFrente() {
      if (ActiveForm == this) return; if (WindowState == FormWindowState.Minimized) Nativo.ShowWindow(Handle, 4);
      Nativo.SetWindowPos(Handle, (IntPtr)(-1), 0, 0, 0, 0, 1 | 2 | 16 | 64); Nativo.SetWindowPos(Handle, (IntPtr)(-2), 0, 0, 0, 0, 1 | 2 | 16 | 64);
    }
    // al empezar una selección viene al frente (en ARAM y si lo apagaron, no) y parpadea en la barra de tareas
    void Avisar(Mapa r) {
      bool ya = r != null && (r["estado"] as string) == "seleccion";
      if (ya && !enSeleccion) { if (frente && !(r["banca"] as bool? == true)) AlFrente(); Parpadear(); }
      enSeleccion = ya;
    }
  }

  /* el cliente de LoL, por la dirección local que él mismo abre */
  class Lol {
    class Resp { public int cod; public object j; }
    const string Marca = "Flex: ";
    static readonly HttpClient http = Crear();
    readonly string sello = DateTimeOffset.UtcNow.ToUnixTimeSeconds().ToString(); int vuelta; bool dentro; long mapa; readonly object uno = new object();
    static long[] runasPuestas = new long[0], hechizosPuestos = new long[0]; // lo último que puso la app, para respetar lo que cambien a mano

    static HttpClient Crear() {
      ServicePointManager.SecurityProtocol |= SecurityProtocolType.Tls12;
      // el cliente usa un certificado propio de Riot: solo se acepta para esta misma PC
      ServicePointManager.ServerCertificateValidationCallback = (o, c, h, err) => { var q = o as HttpWebRequest; return err == SslPolicyErrors.None || q != null && q.RequestUri.Host == "127.0.0.1"; };
      return new HttpClient(new HttpClientHandler { UseProxy = false, AllowAutoRedirect = false, UseCookies = false }) { Timeout = TimeSpan.FromSeconds(4) };
    }
    static string[] Cliente() {
      var l = new List<string>(); var prueba = Programa.Prueba("FLEX_LOCKFILE");
      if (prueba != null) l.Add(prueba); else {
        try { var y = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.CommonApplicationData), @"Riot Games\Metadata\league_of_legends.live\league_of_legends.live.product_settings.yaml");
          var m = Regex.Match(File.ReadAllText(y), "product_install_full_path:\\s*\"([^\"]+)\""); if (m.Success) l.Add(Path.Combine(m.Groups[1].Value, "lockfile")); } catch { }
        l.Add(@"C:\Riot Games\League of Legends\lockfile");
      }
      foreach (var r in l) try {
        using (var f = new FileStream(r, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete)) using (var t = new StreamReader(f)) { var p = t.ReadToEnd().Trim().Split(':'); int n; if (p.Length >= 5 && int.TryParse(p[2], out n)) return new[] { p[2], p[3] }; }
      } catch { }
      return null;
    }
    public bool Abierto { get { return Cliente() != null; } }
    static Resp Pedir(string[] c, string metodo, string ruta, object cuerpo = null) {
      try {
        using (var q = new HttpRequestMessage(new HttpMethod(metodo), "https://127.0.0.1:" + c[0] + ruta)) {
          q.Headers.TryAddWithoutValidation("Authorization", "Basic " + Convert.ToBase64String(Encoding.UTF8.GetBytes("riot:" + c[1])));
          q.Headers.TryAddWithoutValidation("Accept", "application/json");
          if (cuerpo != null) q.Content = new StringContent(Js().Serialize(cuerpo), Encoding.UTF8, "application/json");
          using (var r = http.SendAsync(q).GetAwaiter().GetResult()) { var t = r.Content.ReadAsStringAsync().GetAwaiter().GetResult(); object j = null; try { if (t.Length > 0) j = Js().DeserializeObject(t); } catch { } return new Resp { cod = (int)r.StatusCode, j = j }; }
        }
      } catch { return new Resp(); }
    }
    static JavaScriptSerializer Js() { return new JavaScriptSerializer { MaxJsonLength = int.MaxValue, RecursionLimit = 200 }; }
    static object V(object m, string k) { var d = m as Mapa; object v; return d != null && d.TryGetValue(k, out v) ? v : null; }
    static string T(object m, string k) { return Convert.ToString(V(m, k) ?? ""); }
    static long N(object v) { try { return Convert.ToInt64(v ?? 0); } catch { return 0; } }
    static bool B(object m, string k) { return V(m, k) as bool? == true; }
    static IEnumerable<object> L(object v) { var a = v as IEnumerable; return a == null || v is string || v is Mapa ? Enumerable.Empty<object>() : a.Cast<object>(); }
    static bool Bien(Resp r) { return r.cod >= 200 && r.cod < 300; }
    static Mapa Est(string e) { return new Mapa { { "v", 1 }, { "estado", e } }; }

    public Mapa Draft() { lock (uno) return Leer(); }
    Mapa Leer() {
      var c = Cliente(); if (c == null) { dentro = false; return Est("sin-cliente"); }
      var r = Pedir(c, "GET", "/lol-champ-select/v1/session");
      if (r.cod != 200 || r.j == null) {
        dentro = false; if (r.cod == 0) return Est("sin-cliente");
        var fuera = Est("cliente"); var g = Pedir(c, "GET", "/lol-gameflow/v1/gameflow-phase"); fuera["flujo"] = Bien(g) ? g.j as string ?? "" : ""; return fuera;
      }
      if (!dentro) { dentro = true; vuelta++; mapa = 0; }
      if (mapa == 0) { var f = Pedir(c, "GET", "/lol-gameflow/v1/session").j; mapa = N(V(V(f, "map"), "id")); if (mapa == 0) mapa = N(V(V(V(f, "gameData"), "queue"), "mapId")); }
      var x = r.j; var acc = L(V(x, "actions")).SelectMany(L).ToList();
      var listos = acc.Where(a => T(a, "type") == "pick" && B(a, "completed")).Select(a => N(V(a, "actorCellId"))).ToList();
      var turno = acc.Where(a => B(a, "isInProgress") && !B(a, "completed")).ToList(); var fase = T(V(x, "timer"), "phase"); bool fin = fase == "FINALIZATION" || fase == "GAME_STARTING";
      var mios = L(V(x, "myTeam")).ToList(); var celdas = turno.Where(a => T(a, "type") == "pick").Select(a => N(V(a, "actorCellId"))).ToList(); long yo = N(V(x, "localPlayerCellId"));
      Func<object, string> pos = j => T(j, "assignedPosition").ToLowerInvariant();
      Func<object, object> fila = j => new Mapa { { "r", pos(j) }, { "c", N(V(j, "championId")) }, { "listo", fin || listos.Contains(N(V(j, "cellId"))) } };
      var b = V(x, "bans"); var bans = L(V(b, "myTeamBans")).Concat(L(V(b, "theirTeamBans"))).Concat(acc.Where(a => T(a, "type") == "ban" && B(a, "completed")).Select(a => V(a, "championId"))).Select(N).Where(n => n > 0).Distinct().ToArray();
      return new Mapa { { "v", 1 }, { "estado", "seleccion" }, { "id", sello + "-" + vuelta + "-" + T(x, "gameId") }, { "fase", fin ? "final" : turno.Any(a => T(a, "type") == "ban") ? "baneos" : "picks" },
        { "yo", mios.Where(j => N(V(j, "cellId")) == yo).Select(pos).FirstOrDefault() ?? "" }, { "turno", mios.Where(j => celdas.Contains(N(V(j, "cellId")))).Select(pos).ToArray() },
        { "mio", mios.Where(j => N(V(j, "cellId")) == yo).Select(fila).FirstOrDefault() }, { "mapa", mapa }, { "banca", B(x, "benchEnabled") }, { "nos", mios.Select(fila).ToArray() }, { "riv", L(V(x, "theirTeam")).Select(fila).ToArray() }, { "bans", bans } };
    }

    /* la cuenta que está abierta: la página la usa para saber quién del equipo es, y no sale de esta PC */
    public Mapa Quien() {
      var c = Cliente(); if (c == null) return Est("sin-cliente"); var r = Pedir(c, "GET", "/lol-summoner/v1/current-summoner"); if (!Bien(r)) return Est("error");
      var s = Est("ok"); s["cuenta"] = T(r.j, "gameName") + "#" + T(r.j, "tagLine"); return s;
    }
    static bool Libre(string[] c, List<object> suyas) { var inv = Pedir(c, "GET", "/lol-perks/v1/inventory"); long caben = N(V(inv.j, "ownedPageCount")); var cabe = V(inv.j, "canAddCustomPage") as bool?; return !(Bien(inv) && suyas.Count > 0 && (cabe.HasValue ? !cabe.Value : caben > 0 && suyas.Count >= caben)); }
    /* si hay lugar para la página de la app o cuál habría que reemplazar; solo lee */
    public Mapa Paginas() {
      var c = Cliente(); if (c == null) return Est("sin-cliente"); var r = Pedir(c, "GET", "/lol-perks/v1/pages"); if (!Bien(r)) return Est(r.cod == 0 ? "sin-cliente" : "error");
      var l = L(r.j).Where(x => B(x, "isDeletable")).ToList(); var s = Est("ok"); s["mia"] = l.Any(x => T(x, "name").StartsWith(Marca, StringComparison.Ordinal)); s["libre"] = Libre(c, l);
      s["pag"] = l.Select(x => (object)new Mapa { { "id", N(V(x, "id")) }, { "n", T(x, "name") } }).ToArray(); return s;
    }

    public Mapa Poner(Mapa d) {
      if (d == null) return Est("error"); var c = Cliente(); if (c == null) return Est("sin-cliente");
      if (Pedir(c, "GET", "/lol-summoner/v1/current-summoner").cod == 0) return Est("sin-cliente");
      var s = Est("ok"); var nombre = T(d, "nombre"); if (nombre.Length > 30) nombre = nombre.Substring(0, 30);
      if (V(d, "runas") != null) Runas(c, V(d, "runas"), nombre, N(V(d, "reemplazar")), N(V(d, "autoR")) == 2, s);
      if (V(d, "hechizos") != null) s["hechizos"] = Hechizos(c, L(V(d, "hechizos")).Select(N).ToArray(), N(V(d, "auto")) == 2);
      if (V(d, "bloques") != null) s["objetos"] = Objetos(c, N(V(d, "campeon")), nombre, L(V(d, "bloques")).ToList());
      return s;
    }
    /* una sola página de runas propia, que se va cambiando; las de la persona no se tocan sin preguntar */
    static void Runas(string[] c, object ru, string nombre, long cual, bool repaso, Mapa s) {
      s["runas"] = "error"; var p = L(V(ru, "p")).Select(N).ToArray(); if (p.Length != 9) return;
      var r = Pedir(c, "GET", "/lol-perks/v1/pages"); if (!Bien(r)) return;
      var pag = L(r.j).ToList(); var suyas = pag.Where(x => B(x, "isDeletable")).ToList(); var mia = suyas.FirstOrDefault(x => T(x, "name").StartsWith(Marca, StringComparison.Ordinal));
      // al repasar, si cambiaron la página en LoL, se queda la suya
      if (repaso) { var act = pag.FirstOrDefault(x => B(x, "current")); if (act == null || !T(act, "name").StartsWith(Marca, StringComparison.Ordinal) || !L(V(act, "selectedPerkIds")).Select(N).OrderBy(n => n).SequenceEqual(runasPuestas)) { s["runas"] = "suya"; return; } }
      if (mia == null && cual > 0) mia = suyas.FirstOrDefault(x => N(V(x, "id")) == cual);
      var q = new Mapa { { "name", Marca + nombre }, { "primaryStyleId", N(V(ru, "a")) }, { "subStyleId", N(V(ru, "b")) }, { "selectedPerkIds", p }, { "current", true } };
      if (mia == null) {
        if (!Libre(c, suyas)) { var a = suyas.FirstOrDefault(x => B(x, "current")) ?? suyas[0]; s["runas"] = "lleno"; s["cual"] = new Mapa { { "id", N(V(a, "id")) }, { "n", T(a, "name") } }; return; }
        r = Pedir(c, "POST", "/lol-perks/v1/pages", q); if (!Bien(r)) return;
      } else {
        // se cambia en su sitio, así nunca queda la persona sin página si algo falla
        var id = N(V(mia, "id")); q["id"] = id; r = Pedir(c, "PUT", "/lol-perks/v1/pages/" + id, q);
        if (Bien(r)) Pedir(c, "PUT", "/lol-perks/v1/currentpage", id);
        else if (r.cod >= 400 && r.cod < 500) { q.Remove("id"); if (!Bien(Pedir(c, "DELETE", "/lol-perks/v1/pages/" + id)) || !Bien(Pedir(c, "POST", "/lol-perks/v1/pages", q))) return; } // versiones de LoL que no dejan cambiarla
        else return;
      }
      // se comprueba que LoL la guardó tal cual
      var ya = L(Pedir(c, "GET", "/lol-perks/v1/pages").j).FirstOrDefault(x => T(x, "name") == Marca + nombre);
      if (ya != null && L(V(ya, "selectedPerkIds")).Select(N).OrderBy(n => n).SequenceEqual(p.OrderBy(n => n))) { runasPuestas = p.OrderBy(n => n).ToArray(); s["runas"] = "ok"; s["pagina"] = Marca + nombre; }
    }
    static string Hechizos(string[] c, long[] h, bool repaso) {
      if (h.Length != 2) return "error"; var x = Pedir(c, "GET", "/lol-champ-select/v1/session"); if (x.cod == 404) return "fuera"; if (!Bien(x)) return "error";
      // Destello se queda en la tecla donde cada quien lo usa
      long yo = N(V(x.j, "localPlayerCellId")); var j = L(V(x.j, "myTeam")).FirstOrDefault(m => N(V(m, "cellId")) == yo); long d = N(V(j, "spell1Id")), f = N(V(j, "spell2Id"));
      if (repaso && !new[] { d, f }.OrderBy(n => n).SequenceEqual(hechizosPuestos)) return "suya";
      if (f == 4 && h[0] == 4 || d == 4 && h[1] == 4 || f != 4 && d != 4 && (f == h[0] || d == h[1])) h = new[] { h[1], h[0] };
      if (!Bien(Pedir(c, "PATCH", "/lol-champ-select/v1/session/my-selection", new Mapa { { "spell1Id", h[0] }, { "spell2Id", h[1] } }))) return "error";
      hechizosPuestos = h.OrderBy(n => n).ToArray(); return "ok";
    }
    /* la lista de objetos se agrega a las que ya tenga la persona; solo se cambia la propia de ese campeón */
    static string Objetos(string[] c, long campeon, string nombre, List<object> bl) {
      var y = Pedir(c, "GET", "/lol-summoner/v1/current-summoner"); long sid = N(V(y.j, "summonerId")), aid = N(V(y.j, "accountId")); if (!Bien(y) || sid == 0 || campeon <= 0) return "error";
      var ruta = "/lol-item-sets/v1/item-sets/" + sid + "/sets"; var r = Pedir(c, "GET", ruta); if (!Bien(r) || !(V(r.j, "itemSets") is IEnumerable)) return "error"; // sin leer lo que hay no se escribe: podría borrarlo
      var titulo = Marca + nombre; var todo = (Mapa)r.j;
      var l = L(V(todo, "itemSets")).Where(x => !(T(x, "title").StartsWith(Marca, StringComparison.Ordinal) && L(V(x, "associatedChampions")).Select(N).Contains(campeon))).ToList(); int antes = l.Count;
      var bloques = bl.Select(b => (object)new Mapa { { "type", T(b, "t") }, { "hideIfSummonerSpell", "" }, { "showIfSummonerSpell", "" }, { "items", L(V(b, "i")).Select(N).GroupBy(n => n).Select(g => (object)new Mapa { { "id", g.Key.ToString() }, { "count", g.Count() } }).ToArray() } }).ToArray();
      l.Insert(0, new Mapa { { "title", titulo }, { "type", "custom" }, { "map", "any" }, { "mode", "any" }, { "associatedChampions", new[] { campeon } }, { "associatedMaps", new[] { 11 } }, { "blocks", bloques }, { "preferredItemSlots", new object[0] }, { "sortrank", 0 }, { "startedFrom", "blank" }, { "uid", Guid.NewGuid().ToString() } });
      todo["itemSets"] = l.ToArray(); if (!todo.ContainsKey("accountId")) todo["accountId"] = aid; todo["timestamp"] = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
      if (!Bien(Pedir(c, "PUT", ruta, todo))) return "error";
      var ya = L(V(Pedir(c, "GET", ruta).j, "itemSets")).ToList(); return ya.Count == antes + 1 && ya.Any(x => T(x, "title") == titulo) ? "ok" : "error";
    }
  }
}
