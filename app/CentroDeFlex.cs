// Quinteto, app para Windows. (c) 2026 DrVolibear. Todos los derechos reservados.
// Muestra la página en su propia ventana y la conecta con el cliente de League of Legends de esta misma PC.
//  - Lee la selección de campeones (picks, baneos y turnos).
//  - Cuando tocan «Poner en LoL», o al fijar campeón si encendieron el modo automático, escribe una página de runas, los hechizos y una lista de objetos.
//  - Viene al frente al empezar una selección (se puede apagar) y nota cuándo termina la partida.
//  - Si lo encienden en los ajustes: queda junto al reloj, se abre sola con LoL, se queda encima o cambia el tamaño del texto.
//  - Se pone al día sola con lo que publica la página, si viene firmado (app/Nueva.cs).
//  - Anota en esta PC cuándo y por qué se cerró (app/Registro.cs).
//  - No elige, no banea, no acepta partidas y no toca el juego. «Ver esta muerte» abre la repetición en LoL (app/Repeticion.cs). Durante la partida muestra una ventana encima (app/Partida.cs). Los nombres y la clave del cliente no salen de esta PC.
// Se arma con app/armar.ps1, con el compilador que ya trae Windows (C# 5).
using System;
using System.Collections;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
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

[assembly: AssemblyTitle("Quinteto")]
[assembly: AssemblyProduct("Quinteto")]
[assembly: AssemblyCompany("DrVolibear")]
[assembly: AssemblyCopyright("© 2026 DrVolibear. Todos los derechos reservados.")]
[assembly: AssemblyVersion("7.0.0.0")]
[assembly: AssemblyFileVersion("7.0.0.0")]

namespace CentroDeFlex {
  using Mapa = Dictionary<string, object>;

  static class Programa {
    public const string Reinicio = "--reinicio", Pagina = "https://quinteto.app/", Antes = "https://drvolibear.github.io/";
    public static readonly uint Mostrar = Nativo.RegisterWindowMessage("CentroDeFlexLAN.Mostrar");
    [STAThread] static void Main(string[] args) {
      bool primera; string marca = "CentroDeFlexLAN" + (Prueba("FLEX_PERFIL") ?? "").GetHashCode();
      var m = new Mutex(true, marca, out primera);
      // al reiniciarse para cambiar de versión, espera a que la anterior termine de cerrarse
      if (!primera && args.Contains(Reinicio)) try { primera = m.WaitOne(15000); } catch (AbandonedMutexException) { primera = true; }
      using (m) {
        if (!primera) { Registro.Di("abrieron otra copia; se trae al frente la que ya estaba"); Nativo.PostMessage((IntPtr)0xffff, Mostrar, IntPtr.Zero, IntPtr.Zero); return; }   // ya está abierta: se trae al frente
        Nueva.Limpiar(); Application.EnableVisualStyles(); Application.SetCompatibleTextRenderingDefault(false);
        Registro.Abre(args); var v = new Ventana(args.Contains(Ajustes.Callada));
        Application.Run(v);
        Registro.Fin(v.IsDisposed); m.ReleaseMutex();
      }
    }
    public static string Carpeta { get { return Prueba("FLEX_PERFIL") ?? Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Centro de Flex LAN", "app"); } }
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

  /* lo que la persona cambia en «Ajustes de la app»; solo la ventana dentro del juego viene encendida */
  class Ajustes {
    public const string Callada = "--con-lol"; const string Clave = @"Software\Microsoft\Windows\CurrentVersion\Run", Nombre = "Quinteto";
    readonly string nota; public bool Encima, ConLol, Sobre = true, LivSola; public int Zoom = 100, Liv = -1; // Liv: 1 y 0 si lo eligieron, -1 de fábrica
    /* modo liviano: Quinteto no usa la tarjeta gráfica. De fábrica, encendido en Windows 10 */
    public bool Liviano { get { return Liv == 1 || Liv < 0 && Rendimiento.Diez; } }
    public Ajustes(string carpeta) {
      nota = Path.Combine(carpeta, "ajustes.txt");
      try { foreach (var l in File.ReadAllLines(nota)) { var p = l.Split('='); if (p.Length != 2) continue; int z; if (p[0] == "encima") Encima = p[1] == "1"; else if (p[0] == "conlol") ConLol = p[1] == "1"; else if (p[0] == "sobre") Sobre = p[1] == "1"; else if (p[0] == "liviano") Liv = p[1] == "1" ? 1 : 0; else if (p[0] == "livsola") LivSola = p[1] == "1"; else if (p[0] == "zoom" && int.TryParse(p[1], out z)) Zoom = Medida(z); } } catch { }
      if (ConLol) ConWindows(true); // si movieron la carpeta, se corrige la dirección
    }
    public static int Medida(int z) { return Math.Max(70, Math.Min(150, z)); }
    public void Guardar() { try { Directory.CreateDirectory(Path.GetDirectoryName(nota)); File.WriteAllLines(nota, new[] { "encima=" + (Encima ? 1 : 0), "conlol=" + (ConLol ? 1 : 0), "zoom=" + Zoom, "sobre=" + (Sobre ? 1 : 0) }.Concat(Liv < 0 ? new string[0] : new[] { "liviano=" + Liv, "livsola=" + (LivSola ? 1 : 0) })); } catch { } }
    // solo toca su propio renglón en los programas que Windows abre al iniciar
    public static bool ConWindows(bool si) {
      if (Programa.Prueba("FLEX_PERFIL") != null) return true;
      try { using (var k = Microsoft.Win32.Registry.CurrentUser.CreateSubKey(Clave)) { if (si) k.SetValue(Nombre, "\"" + Application.ExecutablePath + "\" " + Callada); else k.DeleteValue(Nombre, false); } return true; } catch { return false; }
    }
  }

  /* pantalla de inicio y de avisos: los cinco rombos se van encendiendo mientras carga */
  class Espera : Panel {
    static readonly PointF[] Lugar = { new PointF(150, 62), new PointF(56, 134), new PointF(244, 134), new PointF(92, 228), new PointF(208, 228) };
    static readonly Color[] Tono = { Color.FromArgb(227, 189, 106), Color.FromArgb(111, 177, 255), Color.FromArgb(111, 177, 255), Color.FromArgb(169, 139, 255), Color.FromArgb(169, 139, 255) };
    public readonly Button Boton = new Button(); readonly System.Windows.Forms.Timer pulso = new System.Windows.Forms.Timer { Interval = 130 };
    string titulo = "Quinteto", texto = ""; bool cargando = true; int paso;
    public Espera() {
      DoubleBuffered = true; ResizeRedraw = true; Dock = DockStyle.Fill; BackColor = Color.FromArgb(6, 10, 27); AccessibleRole = AccessibleRole.StatusBar;
      Boton.FlatStyle = FlatStyle.Flat; Boton.FlatAppearance.BorderSize = 0; Boton.BackColor = Color.FromArgb(227, 189, 106); Boton.ForeColor = Color.FromArgb(11, 16, 38); Boton.Font = new Font("Segoe UI", 11f, FontStyle.Bold); Boton.AutoSize = true; Boton.Padding = new Padding(14, 6, 14, 6); Boton.Visible = false; Controls.Add(Boton);
      pulso.Tick += delegate { paso++; Invalidate(); }; VisibleChanged += delegate { pulso.Enabled = Visible && cargando; };
    }
    public void Di(string t, string x, bool carga, string boton) {
      titulo = t; texto = x; cargando = carga; AccessibleName = t + ". " + x; Boton.Text = boton ?? ""; Boton.Visible = boton != null; pulso.Enabled = Visible && carga; Invalidate();
    }
    protected override void OnPaint(PaintEventArgs e) {
      var g = e.Graphics; float k = g.DpiX / 96f, u = 0.62f * k, cx = Width / 2f, y0 = Math.Max(16 * k, Height / 2f - 200 * k); g.SmoothingMode = SmoothingMode.AntiAlias;
      for (int i = 0; i < 5; i++) {
        float x = cx + (Lugar[i].X - 150) * u, y = y0 + Lugar[i].Y * u; bool on = !cargando || paso % 8 > i;
        var p = new[] { new PointF(x, y - 56 * u), new PointF(x + 46 * u, y), new PointF(x, y + 56 * u), new PointF(x - 46 * u, y) };
        using (var b = new SolidBrush(Color.FromArgb(cargando ? on ? 90 : 18 : 40, Tono[i]))) g.FillPolygon(b, p); using (var l = new Pen(Color.FromArgb(on ? 255 : 120, Tono[i]), 2 * k)) g.DrawPolygon(l, p);
      }
      float y1 = y0 + 200 * k, an = Math.Min(Width - 40 * k, 560 * k); g.TextRenderingHint = System.Drawing.Text.TextRenderingHint.ClearTypeGridFit;
      using (var f = new StringFormat { Alignment = StringAlignment.Center }) using (var g1 = new Font("Segoe UI", 20f, FontStyle.Bold)) using (var g2 = new Font("Segoe UI", 11.5f)) using (var b1 = new SolidBrush(Color.FromArgb(246, 243, 234))) using (var b2 = new SolidBrush(Color.FromArgb(174, 184, 214))) {
        var h1 = g.MeasureString(titulo, g1, (int)an, f).Height; g.DrawString(titulo, g1, b1, new RectangleF(cx - an / 2, y1, an, h1 + 4), f);
        var h2 = g.MeasureString(texto, g2, (int)an, f).Height; g.DrawString(texto, g2, b2, new RectangleF(cx - an / 2, y1 + h1 + 6 * k, an, h2 + 4), f);
        var q = new Point((Width - Boton.Width) / 2, (int)(y1 + h1 + h2 + 26 * k)); if (Boton.Visible && Boton.Location != q) Boton.Location = q;
      }
    }
  }

  class Ventana : Form {
    static readonly Color Fondo = Color.FromArgb(6, 10, 27);
    readonly WebView2 web = new WebView2();
    readonly Espera espera = new Espera();
    readonly NotifyIcon junto = new NotifyIcon();
    readonly Ajustes aj;
    readonly Lol lol = new Lol(); readonly EnJuego juego;
    readonly string perfil, pagina, antes; readonly Uri origen; string motivo = "";
    bool enSeleccion, frente, mirando, escondida, callada, salir, habia, lista, aviseJunto; string visto = "", nueva = ""; bool buscando; DateTime otraVez = DateTime.UtcNow.AddSeconds(20); int tardo, faltan; Action alTocar;
    readonly System.Windows.Forms.Timer reloj = new System.Windows.Forms.Timer { Interval = 2000 }, cuenta = new System.Windows.Forms.Timer { Interval = 1000 };

    public Ventana(bool conLol) {
      perfil = Programa.Carpeta;
      pagina = Programa.Prueba("FLEX_PAGINA") ?? Programa.Pagina; origen = new Uri(pagina); antes = Programa.Prueba("FLEX_ANTES") ?? (pagina == Programa.Pagina ? Programa.Antes : null);
      Text = "Quinteto"; BackColor = Fondo; MinimumSize = new Size(420, 560); ClientSize = new Size(1320, 880); StartPosition = FormStartPosition.CenterScreen;
      AutoScaleMode = AutoScaleMode.Dpi;
      try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); using (var s = Assembly.GetExecutingAssembly().GetManifestResourceStream("icono.ico")) if (s != null) Icon = new Icon(s, 256, 256); } catch { }
      Recordar(); aj = new Ajustes(perfil); juego = new EnJuego(pagina, Propia, t => { try { if (!IsDisposed && web.CoreWebView2 != null) web.CoreWebView2.PostWebMessageAsJson(t); } catch { } }, () => aj.Sobre); TopMost = aj.Encima; escondida = conLol && aj.ConLol && !lol.Abierto; habia = lol.Abierto;
      web.Dock = DockStyle.Fill; web.DefaultBackgroundColor = Fondo; Controls.Add(web);
      espera.Di("Quinteto", "Abriendo…", true, null); espera.Boton.Click += delegate { if (alTocar != null) alTocar(); }; Controls.Add(espera); espera.BringToFront();
      var menu = new ContextMenuStrip(); menu.Items.Add("Abrir Quinteto", null, delegate { Mostrarse(); }); menu.Items.Add("Salir", null, delegate { salir = true; Close(); });
      junto.Icon = Icon; junto.Text = "Quinteto"; junto.ContextMenuStrip = menu; junto.MouseClick += (s, e) => { if (e.Button == MouseButtons.Left) Mostrarse(); }; junto.Visible = aj.ConLol;
      Load += delegate { Abrir(); }; Task.Delay(8000).ContinueWith(x => { if (nueva == "" && !buscando) Nueva.Limpiar(); }); reloj.Tick += delegate { Registro.Vive(enSeleccion ? "en selección" : Ocupada ? "en partida" : escondida ? "escondida" : ""); Mirar(); }; cuenta.Tick += delegate { Contar(); }; celular.Tick += delegate { MirarC(); };
      FormClosing += (s, e) => {
        Registro.Cierra(e.CloseReason, salir, aj.ConLol && !salir && e.CloseReason == CloseReason.UserClosing); Guardar(); if (aj.ConLol && !salir && e.CloseReason == CloseReason.UserClosing) { e.Cancel = true; escondida = true; habia = lol.Abierto; Hide(); if (!aviseJunto) { aviseJunto = true; junto.ShowBalloonTip(5000, "Quinteto sigue abierta", "Vuelve sola cuando abran LoL. Para cerrarla del todo, usen el ícono junto al reloj.", ToolTipIcon.None); } return; }
        reloj.Stop(); cuenta.Stop(); celular.Stop(); juego.Fin(); junto.Visible = false;
      };
      if (escondida) { var h = Handle; reloj.Start(); }
    }
    // si Windows la abrió al iniciar, espera sin mostrarse hasta que abran LoL
    protected override void SetVisibleCore(bool v) { base.SetVisibleCore(v && !escondida); }
    protected override bool ShowWithoutActivation { get { return callada; } }
    void Mostrarse() { escondida = false; Show(); if (WindowState == FormWindowState.Minimized) WindowState = FormWindowState.Normal; Activate(); Nativo.SetForegroundWindow(Handle); }
    void SinQuitarTeclado() { escondida = false; callada = true; Show(); callada = false; }
    protected override void OnHandleCreated(EventArgs e) { base.OnHandleCreated(e); int si = 1; try { Nativo.DwmSetWindowAttribute(Handle, 20, ref si, 4); int c = 0x1b0a06; Nativo.DwmSetWindowAttribute(Handle, 35, ref c, 4); } catch { } }
    protected override void WndProc(ref Message m) {
      Registro.Mensaje(ref m); if (m.Msg == (int)Programa.Mostrar && m.Msg != 0) { Mostrarse(); }
      base.WndProc(ref m);
    }
    /* avisos: con reintento solo, o con un botón que hace algo distinto */
    void Mal(string t, string x, bool reintenta, string boton, Action hace) {
      lista = false; faltan = reintenta ? 10 : 0; malT = t; malX = x; malB = boton; alTocar = hace; espera.Visible = true; espera.BringToFront(); Pinta(); if (reintenta) cuenta.Start(); else cuenta.Stop();
    }
    string malT, malX, malB;
    void Pinta() { espera.Di(malT, malX + (faltan > 0 ? "\nSe vuelve a intentar en " + faltan + " s." : ""), false, malB); }
    void Otra() { cuenta.Stop(); faltan = 0; tardo = 0; alTocar = null; espera.Di("Quinteto", "Conectando…", true, null); if (web.CoreWebView2 != null) { web.CoreWebView2.Navigate(Inicio()); cuenta.Start(); } else Abrir(); }
    void Contar() {
      if (faltan > 0) { if (--faltan == 0) Otra(); else Pinta(); return; }
      if (lista) { cuenta.Stop(); return; } if (++tardo == 8) espera.Di("Quinteto", "Está tardando más de lo normal. Revisen que tengan internet.", true, null);
    }
    string Inicio() { return pagina + "?app=" + Nueva.Version + "#" + (lol.Abierto ? "vivo" : ""); }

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
        if (aj.Liv < 0 && !Rendimiento.Diez && await Task.Run(() => Rendimiento.Conviene())) { aj.Liv = 1; aj.LivSola = true; aj.Guardar(); }
        enLiviano = aj.Liviano; if (enLiviano) Rendimiento.Anota();
        // al reiniciarse, lo de la vez anterior puede tardar en soltar su carpeta, y con otras opciones no abriría
        for (int i = 0; i < 40 && File.Exists(Path.Combine(perfil, "EBWebView", "lockfile")); i++) await Task.Delay(250); if (IsDisposed) return;
        var o = new CoreWebView2EnvironmentOptions((Programa.Prueba("FLEX_ARGS") + (enLiviano ? " --disable-gpu" : "")).Trim(), "es");
        var amb = await CoreWebView2Environment.CreateAsync(null, perfil, o);
        await web.EnsureCoreWebView2Async(amb); juego.Amb = amb;
      } catch (WebView2RuntimeNotFoundException) { Mal("Falta un componente de Windows", "Se llama «Microsoft Edge WebView2» y es gratis. Instálenlo desde la página de Microsoft y abran Quinteto otra vez.", false, "Ir a la página de Microsoft", () => Fuera("https://developer.microsoft.com/microsoft-edge/webview2/")); return; }
      catch (Exception x) { Mal("No se pudo abrir la ventana", x.Message, false, "Reintentar", Otra); return; }
      var c = web.CoreWebView2; var a = c.Settings;
      a.AreDevToolsEnabled = false; a.IsStatusBarEnabled = false; a.AreBrowserAcceleratorKeysEnabled = true; a.IsPasswordAutosaveEnabled = false; a.IsGeneralAutofillEnabled = false;
      await Mudar(c); if (IsDisposed) return;
      c.WebMessageReceived += Mensaje;
      // la app solo muestra su página: cualquier otro enlace se abre en el navegador de siempre
      c.NavigationStarting += (s, e) => { if (!Propia(e.Uri)) { e.Cancel = true; Fuera(e.Uri); } };
      c.NewWindowRequested += (s, e) => { e.Handled = true; if (Propia(e.Uri)) c.Navigate(e.Uri); else Fuera(e.Uri); };
      c.NavigationCompleted += (s, e) => { if (e.IsSuccess) { motivo = ""; lista = true; cuenta.Stop(); web.ZoomFactor = aj.Zoom / 100.0; espera.Visible = false; } else if (e.WebErrorStatus != CoreWebView2WebErrorStatus.OperationCanceled) { var q = e.WebErrorStatus.ToString(); if (q != motivo) { motivo = q; Registro.Di("no cargó " + origen.Host + ": " + q); } Mal("Sin conexión", "No se pudo llegar a " + origen.Host + ". Revisen su internet.\nMotivo: " + q + ".", true, "Reintentar ahora", Otra); } };
      web.ZoomFactorChanged += delegate { int z = Ajustes.Medida((int)Math.Round(web.ZoomFactor * 100)); if (lista && z != aj.Zoom) { aj.Zoom = z; aj.Guardar(); } };
      c.ProcessFailed += (s, e) => { Registro.Di("falló la parte web: " + e.ProcessFailedKind); if (e.ProcessFailedKind == CoreWebView2ProcessFailedKind.BrowserProcessExited) Mal("La ventana dejó de responder", "Cierren Quinteto y ábranla otra vez.", false, "Cerrar", () => { salir = true; Close(); }); else if (e.ProcessFailedKind == CoreWebView2ProcessFailedKind.RenderProcessExited) c.Reload(); };
      c.Navigate(Inicio()); reloj.Start(); cuenta.Start();
    }
    /* Hasta la 5.6 la app abría la dirección de GitHub. Lo que cada persona tenía guardado ahí (su cuenta, sus ajustes y su equipo) pasa una sola vez a la dirección nueva.
       No hace falta internet ni sale de esta PC: las dos hojas de la mudanza las contesta la app, y el navegador cree que son de cada dirección */
    const string Hoja = "mudanza-de-quinteto", Lee = "(async()=>{const l={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);l[k]=localStorage.getItem(k)}let f=[];try{const n='firebaseLocalStorageDb',t='firebaseLocalStorage';if((await indexedDB.databases()).some(x=>x.name===n))f=await new Promise((si,no)=>{const q=indexedDB.open(n);q.onerror=no;q.onsuccess=()=>{const d=q.result;if(!d.objectStoreNames.contains(t)){d.close();return si([])}const r=d.transaction(t).objectStore(t).getAll();r.onerror=no;r.onsuccess=()=>{d.close();si(r.result)}}})}catch(e){}chrome.webview.postMessage({l,f})})()",
      Pone = "(async x=>{const ya=localStorage.getItem('quinteto-llave');let n=0;for(const k in x.l)if(!ya||localStorage.getItem(k)===null)try{localStorage.setItem(k,x.l[k]);n++}catch(e){}try{const t='firebaseLocalStorage';if(x.f.length)await new Promise((si,no)=>{const q=indexedDB.open('firebaseLocalStorageDb',1);q.onupgradeneeded=()=>q.result.createObjectStore(t,{keyPath:'fbase_key'});q.onerror=no;q.onsuccess=()=>{const d=q.result,w=d.transaction(t,'readwrite'),s=w.objectStore(t),c=s.count();c.onsuccess=()=>{if(!c.result)x.f.forEach(y=>s.put(y))};w.onerror=no;w.oncomplete=()=>{d.close();si()}}})}catch(e){}chrome.webview.postMessage({n})})(";
    async Task Mudar(CoreWebView2 c) {
      string nota = Path.Combine(perfil, "mudanza.txt"); int va = 0; if (antes == null) return;
      try { var t = File.ReadAllText(nota); if (t == "listo") return; int.TryParse(t, out va); } catch { }
      if (va >= 3) return; string dice = "listo";
      try {
        var trae = await EnHoja(c, antes + Hoja, Lee); var deja = trae == null ? null : await EnHoja(c, new Uri(origen, "/" + Hoja).AbsoluteUri, Pone + trae.Replace("<", "\\u003c") + ")");
        if (deja == null) dice = (va + 1).ToString(); Registro.Di("mudanza a " + origen.Host + ": " + (deja ?? "no se pudo, intento " + dice));
      } catch (Exception x) { dice = (va + 1).ToString(); Registro.Di("mudanza: " + x.Message); }
      try { File.WriteAllText(nota, dice); } catch { }
    }
    /* abre una hoja en blanco como si fuera de esa dirección, corre el programa y devuelve lo que contesta; vacío si en 8 segundos no contestó */
    async Task<string> EnHoja(CoreWebView2 c, string u, string js) {
      var fin = new TaskCompletionSource<string>(); var b = Encoding.UTF8.GetBytes("<!doctype html><meta charset=utf-8><title>Quinteto</title><script>" + js + "</script>");
      EventHandler<CoreWebView2WebResourceRequestedEventArgs> da = (s, e) => { if (e.Request.Uri == u) e.Response = juego.Amb.CreateWebResourceResponse(new MemoryStream(b), 200, "OK", "Content-Type: text/html; charset=utf-8\r\nCache-Control: no-store"); };
      EventHandler<CoreWebView2WebMessageReceivedEventArgs> oye = (s, e) => { if (e.Source == u) fin.TrySetResult(e.WebMessageAsJson); };
      c.AddWebResourceRequestedFilter(u, CoreWebView2WebResourceContext.All); c.WebResourceRequested += da; c.WebMessageReceived += oye;
      try { c.Navigate(u); return await Task.WhenAny(fin.Task, Task.Delay(8000)) == fin.Task ? fin.Task.Result : null; }
      finally { c.WebResourceRequested -= da; c.WebMessageReceived -= oye; c.RemoveWebResourceRequestedFilter(u, CoreWebView2WebResourceContext.All); }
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
        if ((op as string) == "draft") { r = await Task.Run(() => lol.Draft()); juego.Seleccion(r as Mapa); Avisar(r as Mapa); }
        else if ((op as string) == "poner") r = await Task.Run(() => lol.Poner(d as Mapa));
        else if ((op as string) == "paginas") r = await Task.Run(() => lol.Paginas());
        else if ((op as string) == "listas") r = await Task.Run(() => lol.Listas(d as Mapa));
        else if ((op as string) == "quien") r = await Task.Run(() => lol.Quien());
        else if ((op as string) == "repeticion") r = await Task.Run(() => Repeticion.Pide(d as Mapa));
        else if ((op as string) == "celular") { var q = d as Mapa; if (Lol.T(q, "que") == "mira") { conCel = Lol.B(q, "si"); vistoC = ""; celular.Enabled = conCel; r = Lol.Est("ok"); } else r = await Task.Run(() => Celular.Pide(q)); }
        else if ((op as string) == "jugador") r = await juego.Jugador(d);
        else if ((op as string) == "rinde") { var q = await Task.Run(() => Rendimiento.Ver()); q["usa"] = enLiviano; r = q; }
        else if ((op as string) == "pantalla") r = await Task.Run(() => Rendimiento.Pantalla(d));
        else if ((op as string) == "ajustes") r = Cambiar(d as Mapa);
        else if ((op as string) == "parpadea") { Parpadear(); r = new Mapa { { "v", 1 }, { "estado", "ok" } }; }
        else if ((op as string) == "actualiza") { otraVez = DateTime.MinValue; r = new Mapa { { "v", 1 }, { "estado", await Actualizar() }, { "nueva", nueva } }; }
        else if ((op as string) == "reinicia") { bool hay = nueva != "" || aj.Liviano != enLiviano; if (hay && !Ocupada) BeginInvoke((Action)Reiniciar); r = new Mapa { { "v", 1 }, { "estado", !hay ? "nada" : Ocupada ? "jugando" : "ok" } }; }
        else return;
      } catch { r = new Mapa { { "v", 1 }, { "estado", "error" } }; }
      try { if (!IsDisposed && web.CoreWebView2 != null) web.CoreWebView2.PostWebMessageAsJson(new JavaScriptSerializer().Serialize(new Mapa { { "id", id }, { "r", r } })); } catch { }
    }
    /* mientras el juego la tapa, la página no se redibuja: nadie la ve y así LoL se queda con todo. Al volver a ella, se pone al día en el momento */
    bool enLiviano, tapada; protected override void OnActivated(EventArgs e) { base.OnActivated(e); Tapa(false); }
    void Tapar() { Tapa(juego.Hay && !aj.Encima && ActiveForm != this && juego.Tapa(Bounds)); }
    void Tapa(bool si) { if (si == tapada) return; tapada = si; try { if (web.CoreWebView2 != null) web.CoreWebView2.PostWebMessageAsJson("{\"ev\":\"tapada\",\"d\":" + (si ? "true" : "false") + "}"); } catch { } }
    bool Ocupada { get { return enSeleccion || juego.Hay; } }
    /* busca una versión nueva al abrir y cada diez minutos (sin internet, cada dos), nunca en medio de una partida */
    async Task<string> Actualizar() {
      if (nueva != "") return "lista"; if (buscando || Ocupada || DateTime.UtcNow < otraVez) return "espera"; buscando = true; otraVez = DateTime.UtcNow.AddMinutes(10);
      try { nueva = await Task.Run(() => Nueva.Buscar(pagina)); if (nueva == "") return "al-dia"; if (!IsDisposed && web.CoreWebView2 != null) web.CoreWebView2.PostWebMessageAsJson("{\"ev\":\"nueva\",\"d\":\"" + nueva + "\"}"); return "lista"; }
      catch { otraVez = DateTime.UtcNow.AddMinutes(2); return "error"; } finally { buscando = false; }
    }
    void Reiniciar() { try { System.Diagnostics.Process.Start(Application.ExecutablePath, Programa.Reinicio + (escondida ? " " + Ajustes.Callada : "")); salir = true; Close(); } catch { } }
    /* solo cambia lo que viene en el pedido y contesta cómo quedó todo */
    Mapa Cambiar(Mapa d) {
      object v; d = d ?? new Mapa(); bool bien = true;
      if (d.TryGetValue("frente", out v)) frente = v as bool? == true;
      if (d.TryGetValue("encima", out v)) TopMost = aj.Encima = v as bool? == true;
      if (d.TryGetValue("conLol", out v)) { bool si = v as bool? == true; bien = Ajustes.ConWindows(si); if (bien) junto.Visible = aj.ConLol = si; }
      if (d.TryGetValue("sobre", out v)) aj.Sobre = v as bool? == true;
      if (d.TryGetValue("liviano", out v)) { aj.Liv = v as bool? == true ? 1 : 0; aj.LivSola = false; }
      if (d.TryGetValue("zoom", out v)) { try { aj.Zoom = Ajustes.Medida(Convert.ToInt32(v)); web.ZoomFactor = aj.Zoom / 100.0; } catch { } }
      if (d.Keys.Any(k => k != "frente")) aj.Guardar();
      return new Mapa { { "v", 1 }, { "estado", bien ? "ok" : "error" }, { "encima", aj.Encima }, { "conLol", aj.ConLol }, { "zoom", aj.Zoom }, { "sobre", aj.Sobre }, { "liviano", aj.Liviano }, { "livUsa", enLiviano }, { "livSola", aj.LivSola }, { "diez", Rendimiento.Diez }, { "version", Nueva.Version }, { "nueva", nueva } };
    }
    /* mira el cliente cada 2 segundos y avisa a la página si algo cambió: así funciona también tapada o minimizada */
    async void Mirar() {
      if (escondida) { bool hay = lol.Abierto; if (hay && !habia) { habia = hay; SinQuitarTeclado(); } else habia = hay; }
      if (IsDisposed || web.CoreWebView2 == null) return; juego.Buscar(); Tapar(); if (nueva != "" && escondida && !salir && !Ocupada && !lol.Abierto) { Reiniciar(); return; } // guardada junto al reloj y con LoL cerrado: entra sola
      if (DateTime.UtcNow >= otraVez) { var sola = Actualizar(); } if (mirando) return; mirando = true;
      try {
        var r = await Task.Run(() => lol.Draft()); if (IsDisposed) return; juego.Seleccion(r); Avisar(r);
        var t = new JavaScriptSerializer().Serialize(r); if (t != visto) { visto = t; web.CoreWebView2.PostWebMessageAsJson("{\"ev\":\"cambio\"}"); }
      } catch { } finally { mirando = false; }
    }
    /* con un celular conectado se mira LoL cada segundo y se avisa a la página solo si algo cambió. Lo lleva la app porque una página tapada se atrasa */
    bool conCel, mirandoC; string vistoC = ""; readonly System.Windows.Forms.Timer celular = new System.Windows.Forms.Timer { Interval = 1000 };
    async void MirarC() {
      if (mirandoC || !conCel || IsDisposed || web.CoreWebView2 == null) return; mirandoC = true;
      try {
        var r = await Task.Run(() => Celular.Ver()); if (IsDisposed || !conCel) return; object q; long queda = r.TryGetValue("queda", out q) ? Lol.N(q) : 0; r.Remove("queda"); var js = new JavaScriptSerializer(); var t = js.Serialize(r);
        // el reloj del turno solo cuenta como cambio si se movió más de lo que pasó
        long fin = queda > 0 ? DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + queda : 0; // durante la selección se repite cada tres segundos, y fuera de ella cada quince: si un mensaje se pierde en el camino, el celular se pone al día solo
        bool rato = (DateTime.UtcNow - dichoC).TotalSeconds >= (r.ContainsKey("sel") ? 3 : 15); if (t == vistoC && Math.Abs(fin - finC) < 1800 && !rato) return; vistoC = t; finC = fin; dichoC = DateTime.UtcNow; r["queda"] = queda;
        web.CoreWebView2.PostWebMessageAsJson(js.Serialize(new Mapa { { "ev", "celular" }, { "d", r } }));
      } catch { } finally { mirandoC = false; }
    }
    long finC; DateTime dichoC;
    void Parpadear() { if (ActiveForm == this) return; var a = new Nativo.Aviso { v = Handle, f = 2 | 12, n = 6 }; a.t = (uint)Marshal.SizeOf(a); Nativo.FlashWindowEx(ref a); }
    // queda encima de las demás ventanas sin quitarle el teclado a la que estén usando
    void AlFrente() {
      if (ActiveForm == this) return; if (escondida) SinQuitarTeclado(); if (WindowState == FormWindowState.Minimized) Nativo.ShowWindow(Handle, 4); if (TopMost) return;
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
    internal class Resp { public int cod; public object j; }
    const string Marca = "Flex: ", Lista = "Quinteto "; // la página de runas y las listas de objetos
    /* las listas de objetos se llamaban «Flex: Sion Jungla» hasta la 5.2: se siguen reconociendo como de la app */
    static bool Suya(object x) { var t = T(x, "title"); return t.StartsWith(Lista, StringComparison.Ordinal) || t.StartsWith(Marca, StringComparison.Ordinal); }
    static readonly HttpClient http = Crear();
    readonly string sello = DateTimeOffset.UtcNow.ToUnixTimeSeconds().ToString(); int vuelta; bool dentro; long mapa; readonly object uno = new object();
    static long[] runasPuestas = new long[0], hechizosPuestos = new long[0]; // lo último que puso la app, para respetar lo que cambien a mano

    static HttpClient Crear() {
      ServicePointManager.SecurityProtocol |= SecurityProtocolType.Tls12;
      // el cliente usa un certificado propio de Riot: solo se acepta para esta misma PC
      ServicePointManager.ServerCertificateValidationCallback = (o, c, h, err) => { var q = o as HttpWebRequest; return err == SslPolicyErrors.None || q != null && q.RequestUri.Host == "127.0.0.1"; };
      return new HttpClient(new HttpClientHandler { UseProxy = false, AllowAutoRedirect = false, UseCookies = false }) { Timeout = TimeSpan.FromSeconds(4) };
    }
    // dónde está instalado LoL
    internal static List<string> Carpetas() {
      var l = new List<string>(); var prueba = Programa.Prueba("FLEX_LOL"); if (prueba != null) { l.Add(prueba); return l; }
      try { var y = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.CommonApplicationData), @"Riot Games\Metadata\league_of_legends.live\league_of_legends.live.product_settings.yaml");
        var m = Regex.Match(File.ReadAllText(y), "product_install_full_path:\\s*\"([^\"]+)\""); if (m.Success) l.Add(m.Groups[1].Value); } catch { }
      l.Add(@"C:\Riot Games\League of Legends"); return l;
    }
    internal static string[] Cliente() {
      var prueba = Programa.Prueba("FLEX_LOCKFILE"); var l = prueba != null ? new List<string> { prueba } : Carpetas().Select(f => Path.Combine(f, "lockfile")).ToList();
      foreach (var r in l) try {
        using (var f = new FileStream(r, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete)) using (var t = new StreamReader(f)) { var p = t.ReadToEnd().Trim().Split(':'); int n; if (p.Length >= 5 && int.TryParse(p[2], out n)) return new[] { p[2], p[3] }; }
      } catch { }
      return null;
    }
    public bool Abierto { get { return Cliente() != null; } }
    internal static Resp Pedir(string[] c, string metodo, string ruta, object cuerpo = null) {
      try {
        using (var q = new HttpRequestMessage(new HttpMethod(metodo), "https://127.0.0.1:" + c[0] + ruta)) {
          q.Headers.TryAddWithoutValidation("Authorization", "Basic " + Convert.ToBase64String(Encoding.UTF8.GetBytes("riot:" + c[1])));
          q.Headers.TryAddWithoutValidation("Accept", "application/json");
          if (cuerpo != null) q.Content = new StringContent(Js().Serialize(cuerpo), Encoding.UTF8, "application/json");
          using (var r = http.SendAsync(q).GetAwaiter().GetResult()) { var t = r.Content.ReadAsStringAsync().GetAwaiter().GetResult(); object j = null; try { if (t.Length > 0) j = Js().DeserializeObject(t); } catch { } return new Resp { cod = (int)r.StatusCode, j = j }; }
        }
      } catch { return new Resp(); }
    }
    /* un archivo que el cliente de LoL entrega tal cual */
    internal static byte[] Bajar(string[] c, string ruta, int tope) {
      try {
        using (var q = new HttpRequestMessage(HttpMethod.Get, "https://127.0.0.1:" + c[0] + ruta)) {
          q.Headers.TryAddWithoutValidation("Authorization", "Basic " + Convert.ToBase64String(Encoding.UTF8.GetBytes("riot:" + c[1])));
          using (var r = http.SendAsync(q).GetAwaiter().GetResult()) { if (!r.IsSuccessStatusCode || (r.Content.Headers.ContentLength ?? 0) > tope) return null; var b = r.Content.ReadAsByteArrayAsync().GetAwaiter().GetResult(); return b.Length > tope ? null : b; }
        }
      } catch { return null; }
    }
    internal static JavaScriptSerializer Js() { return new JavaScriptSerializer { MaxJsonLength = int.MaxValue, RecursionLimit = 200 }; }
    internal static object V(object m, string k) { var d = m as Mapa; object v; return d != null && d.TryGetValue(k, out v) ? v : null; }
    internal static string T(object m, string k) { return Convert.ToString(V(m, k) ?? ""); }
    internal static long N(object v) { try { return Convert.ToInt64(v ?? 0); } catch { return 0; } }
    internal static bool B(object m, string k) { return V(m, k) as bool? == true; }
    internal static IEnumerable<object> L(object v) { var a = v as IEnumerable; return a == null || v is string || v is Mapa ? Enumerable.Empty<object>() : a.Cast<object>(); }
    static bool Bien(Resp r) { return r.cod >= 200 && r.cod < 300; }
    internal static Mapa Est(string e) { return new Mapa { { "v", 1 }, { "estado", e } }; }

    public Mapa Draft() { lock (uno) return Leer(); }
    Mapa Leer() {
      var c = Cliente(); if (c == null) { dentro = false; return Est("sin-cliente"); }
      var r = Pedir(c, "GET", "/lol-champ-select/v1/session");
      if (r.cod != 200 || r.j == null) {
        dentro = false; if (r.cod == 0) return Est("sin-cliente");
        var fuera = Est("cliente"); var g = Pedir(c, "GET", "/lol-gameflow/v1/gameflow-phase"); fuera["flujo"] = Bien(g) ? g.j as string ?? "" : ""; return fuera;
      }
      if (!dentro) { dentro = true; vuelta++; mapa = cola = 0; grupo = null; intento = 0; nomR.Clear(); notas.Clear(); }
      if (mapa == 0) { var f = Pedir(c, "GET", "/lol-gameflow/v1/session").j; mapa = N(V(V(f, "map"), "id")); if (mapa == 0) mapa = N(V(V(V(f, "gameData"), "queue"), "mapId")); cola = N(V(V(V(f, "gameData"), "queue"), "id")); }
      if (grupo == null && intento++ < 6) grupo = Grupo(c);
      var x = r.j; var acc = L(V(x, "actions")).SelectMany(L).ToList();
      var listos = acc.Where(a => T(a, "type") == "pick" && B(a, "completed")).Select(a => N(V(a, "actorCellId"))).ToList();
      var turno = acc.Where(a => B(a, "isInProgress") && !B(a, "completed")).ToList(); var fase = T(V(x, "timer"), "phase"); bool fin = fase == "FINALIZATION" || fase == "GAME_STARTING";
      var mios = L(V(x, "myTeam")).ToList(); var celdas = turno.Where(a => T(a, "type") == "pick").Select(a => N(V(a, "actorCellId"))).ToList(); long yo = N(V(x, "localPlayerCellId"));
      Func<object, string> pos = j => T(j, "assignedPosition").ToLowerInvariant();
      Func<object, object> fila = j => new Mapa { { "r", pos(j) }, { "c", N(V(j, "championId")) }, { "listo", fin || listos.Contains(N(V(j, "cellId"))) } };
      var b = V(x, "bans"); var bans = L(V(b, "myTeamBans")).Concat(L(V(b, "theirTeamBans"))).Concat(acc.Where(a => T(a, "type") == "ban" && B(a, "completed")).Select(a => V(a, "championId"))).Select(N).Where(n => n > 0).Distinct().ToArray();
      // ARAM: la banca del equipo y, en Caos, las cartas propias para escoger. Es lo mismo que LoL ya enseña en la selección
      var banco = L(V(x, "benchChampions")).Select(j => N(V(j, "championId"))).Where(n => n > 0).ToArray(); var cartas = new long[0];
      if (B(x, "allowSubsetChampionPicks") || B(x, "benchEnabled")) { var q = Pedir(c, "GET", "/lol-lobby-team-builder/champ-select/v1/subset-champion-list"); if (Bien(q) && !(q.j is string)) cartas = L(q.j).Select(N).Where(n => n > 0).Take(10).ToArray(); }
      return new Mapa { { "v", 1 }, { "estado", "seleccion" }, { "id", sello + "-" + vuelta + "-" + T(x, "gameId") }, { "fase", fin ? "final" : turno.Any(a => T(a, "type") == "ban") ? "baneos" : "picks" },
        { "yo", mios.Where(j => N(V(j, "cellId")) == yo).Select(pos).FirstOrDefault() ?? "" }, { "turno", mios.Where(j => celdas.Contains(N(V(j, "cellId")))).Select(pos).ToArray() },
        { "mio", mios.Where(j => N(V(j, "cellId")) == yo).Select(fila).FirstOrDefault() }, { "mapa", mapa }, { "cola", cola }, { "grupo", grupo == null ? null : grupo.Select(g => (object)new Mapa { { "n", g[1] }, { "r", mios.Where(j => T(j, "puuid") == g[0]).Select(pos).FirstOrDefault() ?? "" }, { "yo", g[2] == "1" } }).ToArray() }, { "banca", B(x, "benchEnabled") }, { "banco", banco }, { "cartas", cartas }, { "propia", B(x, "isCustomGame") }, { "nos", Nombres(c, mios, fila, "compañeros", yo) }, { "riv", Nombres(c, L(V(x, "theirTeam")), fila, "rivales", -1) }, { "bans", bans } };
    }

    /* quiénes están en la selección. LoL enseña a los compañeros en normales y Flex, y en algunas colas también a los rivales. Solo esos: si LoL marca el nombre como oculto (SoloQ), o no dice nada, no se pasa ni se busca.
       Los nombres van a la página de esta PC y no se guardan. En el registro queda solo cuántos venían a la vista */
    readonly Dictionary<string, string[]> nomR = new Dictionary<string, string[]>(); readonly Dictionary<string, string> notas = new Dictionary<string, string>();
    object[] Nombres(string[] c, IEnumerable<object> lado, Func<object, object> fila, string cual, long yo) {
      var l = new List<object>(); var marcas = new List<string>(); int con = 0;
      foreach (var j in lado) {
        var f = (Mapa)fila(j); l.Add(f); if (yo >= 0 && N(V(j, "cellId")) == yo) f["yo"] = true; var m = T(j, "nameVisibilityType").ToUpperInvariant(); marcas.Add(m == "" ? "SIN MARCA" : m); if (m != "VISIBLE" && m != "UNHIDDEN") continue;
        string n = T(j, "gameName"), t = T(j, "tagLine"), p = T(j, "puuid");
        if ((n == "" || t == "") && p.Length > 20 && p.All(ch => char.IsLetterOrDigit(ch) || ch == '-' || ch == '_')) {
          string[] q; if (!nomR.TryGetValue(p, out q)) { var r = Pedir(c, "GET", "/lol-summoner/v2/summoners/puuid/" + p); if (Bien(r)) nomR[p] = q = new[] { T(r.j, "gameName"), T(r.j, "tagLine") }; }
          if (q != null) { n = q[0]; t = q[1]; }
        }
        if (n == "" || t == "") continue; f["n"] = n; f["t"] = t; con++;
      }
      var nota = "selección, cola " + cola + ": " + cual + " " + string.Join(", ", marcas.GroupBy(m => m).Select(g => g.Count() + " " + g.Key)) + "; con nombre " + con;
      string antes; if (l.Count > 0 && (!notas.TryGetValue(cual, out antes) || antes != nota)) { notas[cual] = nota; Registro.Di(nota); }
      return l.ToArray();
    }

    /* con quién se buscó la partida: solo las personas del propio grupo, que LoL ya enseña en la sala. Esto no sale de esta PC */
    long cola; int intento; List<string[]> grupo;
    static List<string[]> Grupo(string[] c) {
      var s = Pedir(c, "GET", "/lol-lobby/v2/lobby"); if (!Bien(s)) return null; var yo = T(V(s.j, "localMember"), "puuid"); var l = new List<string[]>();
      foreach (var p in L(V(s.j, "members")).Select(m => T(m, "puuid")).Where(p => p.Length > 0 && p.All(ch => char.IsLetterOrDigit(ch) || ch == '-' || ch == '_')).Distinct().Take(5)) { var r = Pedir(c, "GET", "/lol-summoner/v2/summoners/puuid/" + p); if (!Bien(r)) return null; l.Add(new[] { p, T(r.j, "gameName") + "#" + T(r.j, "tagLine"), p == yo ? "1" : "" }); }
      return l.Count > 0 ? l : null;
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
      if (V(d, "hechizos") != null) s["hechizos"] = Hechizos(c, L(V(d, "hechizos")).Select(N).ToArray(), N(V(d, "auto")) == 2, B(d, "fijo"));
      if (V(d, "bloques") != null) { int hay; s["objetos"] = Objetos(c, N(V(d, "campeon")), nombre, L(V(d, "bloques")).ToList(), out hay); s["listas"] = hay; }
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
    static string Hechizos(string[] c, long[] h, bool repaso, bool fijo) {
      if (h.Length != 2) return "error"; var x = Pedir(c, "GET", "/lol-champ-select/v1/session"); if (x.cod == 404) return "fuera"; if (!Bien(x)) return "error";
      // h[0] va en D y h[1] en F. Con «fijo» manda lo que la persona eligió; si no eligió, Destello se queda en la tecla donde lo tenga
      long yo = N(V(x.j, "localPlayerCellId")); var j = L(V(x.j, "myTeam")).FirstOrDefault(m => N(V(m, "cellId")) == yo); long d = N(V(j, "spell1Id")), f = N(V(j, "spell2Id"));
      if (repaso && !new[] { d, f }.OrderBy(n => n).SequenceEqual(hechizosPuestos)) return "suya";
      if (!fijo && (f == 4 && h[0] == 4 || d == 4 && h[1] == 4 || f != 4 && d != 4 && (f == h[0] || d == h[1]))) h = new[] { h[1], h[0] };
      if (!Bien(Pedir(c, "PATCH", "/lol-champ-select/v1/session/my-selection", new Mapa { { "spell1Id", h[0] }, { "spell2Id", h[1] } }))) return "error";
      hechizosPuestos = h.OrderBy(n => n).ToArray(); return "ok";
    }
    /* cuando las listas no caben, LoL a veces contesta que no y a veces corta la conexión sin decir nada (cerca de 65.000 letras). Es por espacio solo si es mucho lo que se mandó y LoL sigue contestando */
    static bool NoCabe(Resp w, Resp g, Mapa todo, int listas) {
      int pesa = Encoding.UTF8.GetByteCount(Js().Serialize(todo)); Registro.Di("LoL no guardó las listas de objetos: respuesta " + w.cod + ", " + listas + " listas, " + pesa + " letras");
      return pesa >= 60000 && (w.cod != 0 || Bien(g));
    }
    /* contar, borrar todas o devolver las listas de objetos. Solo borra cuando la persona lo confirma en la página, con el número que vio, y después de guardar una copia en esta PC */
    static readonly object unoListas = new object();
    static string[] Copias(long sid) { try { return Directory.GetFiles(Programa.Carpeta, "listas-objetos-" + sid + "-*.json").OrderBy(x => x, StringComparer.Ordinal).ToArray(); } catch { return new string[0]; } }
    static List<object> DeCopia(string f) { try { return L(V(Js().DeserializeObject(File.ReadAllText(f, Encoding.UTF8)), "itemSets")).ToList(); } catch { return new List<object>(); } }
    /* la que se devuelve: la más nueva que tenga listas hechas por la persona; las que solo tienen de la app no la tapan */
    static List<object> ParaDevolver(long sid) { var cop = Copias(sid); List<object> ult = null; foreach (var f in cop.Reverse()) { var v = DeCopia(f); if (v.Count == 0) continue; if (v.Any(x => !Suya(x))) return v; ult = ult ?? v; } return ult ?? new List<object>(); }
    public Mapa Listas(Mapa d) { lock (unoListas) return ListasYa(d); }
    static Mapa ListasYa(Mapa d) {
      var que = T(d, "que"); var c = Cliente(); if (c == null) return Est("sin-cliente");
      var y = Pedir(c, "GET", "/lol-summoner/v1/current-summoner"); long sid = N(V(y.j, "summonerId")), aid = N(V(y.j, "accountId")); if (!Bien(y) || sid == 0) return Est(y.cod == 0 ? "sin-cliente" : "error");
      var ruta = "/lol-item-sets/v1/item-sets/" + sid + "/sets"; var r = Pedir(c, "GET", ruta); var todo = r.j as Mapa; if (!Bien(r) || !(V(todo, "itemSets") is IEnumerable)) return Est("error");
      var l = L(V(todo, "itemSets")).ToList(); var s = Est("ok"); s["n"] = l.Count; s["mias"] = l.Count(x => Suya(x)); s["copia"] = ParaDevolver(sid).Count;
      if (que == "ver") return s; List<object> q;
      if (que == "borrar") {
        if (l.Count == 0) return s; if (N(V(d, "n")) != l.Count) { s["estado"] = "cambio"; return s; }
        // primero la copia, y se comprueba que se puede leer; sin copia no se borra nada
        try { Directory.CreateDirectory(Programa.Carpeta); var f = Path.Combine(Programa.Carpeta, "listas-objetos-" + sid + "-" + DateTime.Now.ToString("yyyyMMddHHmmssfff") + ".json"); File.WriteAllText(f, Js().Serialize(todo), new UTF8Encoding(false)); if (DeCopia(f).Count != l.Count) return Est("sin-copia"); }
        catch { return Est("sin-copia"); }
        q = new List<object>();
      } else if (que == "devolver") {
        var v = ParaDevolver(sid); if (v.Count == 0) return Est("sin-copia"); var tiene = new HashSet<string>(v.Select(x => T(x, "uid")));
        q = l.Where(x => !tiene.Contains(T(x, "uid"))).Concat(v).ToList();
      } else return Est("error");
      if (!todo.ContainsKey("accountId")) todo["accountId"] = aid; var ya = System.Diagnostics.Stopwatch.StartNew();
      for (;;) {
        todo["itemSets"] = q.ToArray(); todo["timestamp"] = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(); var w = Pedir(c, "PUT", ruta, todo);
        var g = Pedir(c, "GET", ruta); int hay = Bien(g) && V(g.j, "itemSets") is IEnumerable ? L(V(g.j, "itemSets")).Count() : -1;
        if (Bien(w) && hay == q.Count) { s["antes"] = l.Count; s["n"] = q.Count; s["mias"] = q.Count(x => Suya(x)); s["copia"] = ParaDevolver(sid).Count; Registro.Di("listas de objetos: " + que + ", había " + l.Count + " y quedaron " + q.Count); return s; }
        // al devolver, si no cabe, se dejan fuera las de la app: esas se vuelven a crear solas
        int i = que == "devolver" && (NoCabe(w, g, todo, q.Count) || w.cod != 0) && ya.Elapsed.TotalSeconds < 12 ? q.FindLastIndex(x => Suya(x)) : -1; if (i < 0) return Est("error"); q.RemoveAt(i);
      }
    }
    /* la lista de objetos se agrega a las que ya tenga la persona; solo se cambia la propia de ese campeón */
    static string Objetos(string[] c, long campeon, string nombre, List<object> bl, out int hay) {
      hay = 0;
      var y = Pedir(c, "GET", "/lol-summoner/v1/current-summoner"); long sid = N(V(y.j, "summonerId")), aid = N(V(y.j, "accountId")); if (!Bien(y) || sid == 0 || campeon <= 0) return "error";
      var ruta = "/lol-item-sets/v1/item-sets/" + sid + "/sets"; var r = Pedir(c, "GET", ruta); if (!Bien(r) || !(V(r.j, "itemSets") is IEnumerable)) return "error"; // sin leer lo que hay no se escribe: podría borrarlo
      var titulo = Lista + nombre; var todo = (Mapa)r.j;
      var l = L(V(todo, "itemSets")).Where(x => !(Suya(x) && L(V(x, "associatedChampions")).Select(N).Contains(campeon))).ToList(); int antes = l.Count;
      var bloques = bl.Select(b => (object)new Mapa { { "type", T(b, "t") }, { "hideIfSummonerSpell", "" }, { "showIfSummonerSpell", "" }, { "items", L(V(b, "i")).Select(N).GroupBy(n => n).Select(g => (object)new Mapa { { "id", g.Key.ToString() }, { "count", g.Count() } }).ToArray() } }).ToArray();
      var uid = Guid.NewGuid().ToString(); var reloj = System.Diagnostics.Stopwatch.StartNew(); int quitadas = 0;
      l.Insert(0, new Mapa { { "title", titulo }, { "type", "custom" }, { "map", "any" }, { "mode", "any" }, { "associatedChampions", new[] { campeon } }, { "associatedMaps", new[] { 11, 12, 30 } }, { "blocks", bloques }, { "preferredItemSlots", new object[0] }, { "sortrank", 0 }, { "startedFrom", "blank" }, { "uid", uid } });
      if (!todo.ContainsKey("accountId")) todo["accountId"] = aid; hay = antes;
      // LoL guarda todas las listas juntas y tiene un tope de espacio: si no cabe, se van quitando las más viejas de la app; las de la persona nunca
      for (;;) {
        todo["itemSets"] = l.ToArray(); todo["timestamp"] = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(); var w = Pedir(c, "PUT", ruta, todo);
        var g = Pedir(c, "GET", ruta); var ya = L(V(g.j, "itemSets")).ToList(); // si cortó la conexión pero sí la guardó, se reconoce por su número
        if (ya.Count == l.Count && ya.Any(x => Bien(w) ? T(x, "title") == titulo : T(x, "uid") == uid)) { if (quitadas > 0) Registro.Di("listas de objetos: se quitaron " + quitadas + " viejas de la app para hacer espacio"); return "ok"; }
        if (!NoCabe(w, g, todo, l.Count) || reloj.Elapsed.TotalSeconds > 12) return "error";
        int vieja = l.FindLastIndex(x => Suya(x)); if (vieja <= 0) return "lleno"; l.RemoveAt(vieja); quitadas++;
      }
    }
  }
}
