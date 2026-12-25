// Quinteto: instalador para Windows. (c) 2026 DrVolibear. Todos los derechos reservados.
// Deja la app en la carpeta de programas de la persona, sin pedir permisos de administrador, y crea sus accesos.
//  - Los archivos van dentro de este mismo programa: no baja nada. Después, la app se actualiza sola con lo que viene firmado (Nueva.cs).
//  - Con «--quitar» borra solo lo que puso: los archivos por su nombre, sus accesos y su renglón en Windows. La cuenta y los ajustes se quedan.
using System;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Runtime.InteropServices.ComTypes;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: AssemblyTitle("Instalador de Quinteto")]
[assembly: AssemblyProduct("Quinteto")]
[assembly: AssemblyCompany("DrVolibear")]
[assembly: AssemblyCopyright("© 2026 DrVolibear. Todos los derechos reservados.")]
[assembly: AssemblyVersion("1.0.0.0")]
[assembly: AssemblyFileVersion("1.0.0.0")]

namespace InstaladorQuinteto {
  static class Programa {
    [STAThread] static void Main(string[] args) {
      Application.EnableVisualStyles(); Application.SetCompatibleTextRenderingDefault(false);
      bool quitar = args.Contains("--quitar");
      // un programa no puede borrarse a sí mismo: para quitarlo trabaja desde una copia en la carpeta temporal
      if (quitar && Lugar.Dentro(Application.ExecutablePath)) {
        var t = Path.Combine(Path.GetTempPath(), "Quitar-Quinteto-" + Guid.NewGuid().ToString("N") + ".exe");
        try { File.Copy(Application.ExecutablePath, t); Process.Start(new ProcessStartInfo(t, "--quitar") { UseShellExecute = false }); return; } catch { }
      }
      Application.Run(new Ventana(quitar));
    }
  }

  static class Lugar {
    // QUINTETO_PRUEBA es solo para pruebas: manda todo a esa carpeta y a una llave aparte
    static readonly string prueba = Environment.GetEnvironmentVariable("QUINTETO_PRUEBA");
    static string De(Environment.SpecialFolder f, string n) { return string.IsNullOrEmpty(prueba) ? Environment.GetFolderPath(f) : Path.Combine(prueba, n); }
    public static readonly string Carpeta = Path.Combine(De(Environment.SpecialFolder.LocalApplicationData, "Local"), "Programs", "Quinteto");
    public static readonly string App = Path.Combine(Carpeta, "Quinteto.exe"), Quita = Path.Combine(Carpeta, "Desinstalar.exe");
    static readonly string Escritorio = Path.Combine(De(Environment.SpecialFolder.DesktopDirectory, "Escritorio"), "Quinteto.lnk"), Menu = Path.Combine(De(Environment.SpecialFolder.Programs, "Menu"), "Quinteto.lnk");
    static readonly string Llave = string.IsNullOrEmpty(prueba) ? @"Software\Microsoft\Windows\CurrentVersion\Uninstall\Quinteto" : @"Software\QuintetoPrueba";
    const string AlIniciar = @"Software\Microsoft\Windows\CurrentVersion\Run";
    static readonly string[] Archivos = { "Quinteto.exe", "Microsoft.Web.WebView2.Core.dll", "Microsoft.Web.WebView2.WinForms.dll", "WebView2Loader.dll", "LEEME.txt" };

    public static bool Dentro(string f) { return string.Equals(Path.GetDirectoryName(Path.GetFullPath(f)), Carpeta, StringComparison.OrdinalIgnoreCase); }
    public static bool Abierta() {
      foreach (var p in Process.GetProcessesByName("Quinteto")) using (p) { if (string.IsNullOrEmpty(prueba)) return true; try { if (Dentro(p.MainModule.FileName)) return true; } catch { } }
      return false;
    }
    public static void Poner(bool escritorio) {
      Directory.CreateDirectory(Carpeta);
      using (var s = Assembly.GetExecutingAssembly().GetManifestResourceStream("archivos.zip")) using (var z = new ZipArchive(s, ZipArchiveMode.Read))
        foreach (var n in Archivos) using (var de = z.GetEntry(n).Open()) using (var a = new FileStream(Path.Combine(Carpeta, n), FileMode.Create, FileAccess.Write)) de.CopyTo(a);
      if (!Dentro(Application.ExecutablePath)) File.Copy(Application.ExecutablePath, Quita, true);
      Acceso.Crear(Menu, App, Carpeta); if (escritorio) Acceso.Crear(Escritorio, App, Carpeta);
      using (var k = Registry.CurrentUser.CreateSubKey(Llave)) {
        k.SetValue("DisplayName", "Quinteto"); k.SetValue("Publisher", "DrVolibear"); k.SetValue("DisplayIcon", App); k.SetValue("InstallLocation", Carpeta); k.SetValue("URLInfoAbout", "https://quinteto.app/");
        k.SetValue("UninstallString", "\"" + Quita + "\" --quitar"); k.SetValue("NoModify", 1); k.SetValue("NoRepair", 1);
        k.SetValue("EstimatedSize", (int)(Directory.GetFiles(Carpeta).Sum(f => new FileInfo(f).Length) / 1024));
      }
    }
    public static void Quitar() {
      foreach (var n in Archivos) foreach (var f in new[] { "", ".anterior", ".nueva" }) Borrar(Path.Combine(Carpeta, n + f));
      Borrar(Quita);
      foreach (var a in new[] { Escritorio, Menu }) if (File.Exists(a) && string.Equals(Acceso.Destino(a), App, StringComparison.OrdinalIgnoreCase)) Borrar(a);
      if (string.IsNullOrEmpty(prueba)) using (var k = Registry.CurrentUser.OpenSubKey(AlIniciar, true)) { var v = k == null ? null : k.GetValue("Quinteto") as string; if (v != null && v.IndexOf(App, StringComparison.OrdinalIgnoreCase) >= 0) k.DeleteValue("Quinteto", false); }
      if (Directory.Exists(Carpeta) && !Directory.EnumerateFileSystemEntries(Carpeta).Any()) Directory.Delete(Carpeta);
      Registry.CurrentUser.DeleteSubKey(Llave, false);
    }
    // el programa que abrió esta copia puede tardar un momento en cerrarse
    static void Borrar(string f) { for (int i = 0; ; i++) try { File.Delete(f); return; } catch (DirectoryNotFoundException) { return; } catch { if (i == 20) throw; Thread.Sleep(150); } }
  }

  static class Acceso {
    [ComImport, Guid("00021401-0000-0000-C000-000000000046")] class Enlace { }
    [ComImport, InterfaceType(ComInterfaceType.InterfaceIsIUnknown), Guid("000214F9-0000-0000-C000-000000000046")] interface IShellLinkW {
      void GetPath([Out, MarshalAs(UnmanagedType.LPWStr)] StringBuilder f, int n, IntPtr d, uint m); void GetIDList(out IntPtr p); void SetIDList(IntPtr p);
      void GetDescription([Out, MarshalAs(UnmanagedType.LPWStr)] StringBuilder s, int n); void SetDescription([MarshalAs(UnmanagedType.LPWStr)] string s);
      void GetWorkingDirectory([Out, MarshalAs(UnmanagedType.LPWStr)] StringBuilder s, int n); void SetWorkingDirectory([MarshalAs(UnmanagedType.LPWStr)] string s);
      void GetArguments([Out, MarshalAs(UnmanagedType.LPWStr)] StringBuilder s, int n); void SetArguments([MarshalAs(UnmanagedType.LPWStr)] string s);
      void GetHotkey(out short h); void SetHotkey(short h); void GetShowCmd(out int c); void SetShowCmd(int c);
      void GetIconLocation([Out, MarshalAs(UnmanagedType.LPWStr)] StringBuilder s, int n, out int i); void SetIconLocation([MarshalAs(UnmanagedType.LPWStr)] string s, int i);
      void SetRelativePath([MarshalAs(UnmanagedType.LPWStr)] string s, uint r); void Resolve(IntPtr v, uint f); void SetPath([MarshalAs(UnmanagedType.LPWStr)] string s);
    }
    public static void Crear(string donde, string app, string carpeta) {
      Directory.CreateDirectory(Path.GetDirectoryName(donde)); var l = (IShellLinkW)new Enlace(); l.SetPath(app); l.SetWorkingDirectory(carpeta); l.SetIconLocation(app, 0); l.SetDescription("Quinteto"); ((IPersistFile)l).Save(donde, true);
    }
    public static string Destino(string f) { try { var l = (IShellLinkW)new Enlace(); ((IPersistFile)l).Load(f, 0); var s = new StringBuilder(1024); l.GetPath(s, s.Capacity, IntPtr.Zero, 0); return s.ToString(); } catch { return ""; } }
  }

  class Ventana : Form {
    static readonly PointF[] Rombo = { new PointF(150, 62), new PointF(56, 134), new PointF(244, 134), new PointF(92, 228), new PointF(208, 228) };
    static readonly Color[] Tono = { Color.FromArgb(227, 189, 106), Color.FromArgb(111, 177, 255), Color.FromArgb(111, 177, 255), Color.FromArgb(169, 139, 255), Color.FromArgb(169, 139, 255) };
    readonly Button boton = new Button(); readonly CheckBox acceso = new CheckBox(); readonly System.Windows.Forms.Timer pulso = new System.Windows.Forms.Timer { Interval = 130 };
    readonly bool quitar; string titulo, texto; bool trabaja; int paso; Action toca;
    float k;

    public Ventana(bool q) {
      quitar = q; using (var g = CreateGraphics()) k = g.DpiX / 96f;
      Text = q ? "Quitar Quinteto" : "Instalar Quinteto"; BackColor = Color.FromArgb(6, 10, 27); ForeColor = Color.FromArgb(246, 243, 234); DoubleBuffered = true;
      FormBorderStyle = FormBorderStyle.FixedSingle; MaximizeBox = false; StartPosition = FormStartPosition.CenterScreen; ClientSize = new Size((int)(480 * k), (int)(500 * k));
      try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { }
      acceso.Text = "Poner un acceso en el Escritorio"; acceso.Checked = true; acceso.AutoSize = true; acceso.Font = new Font("Segoe UI", 10.5f); acceso.Visible = !q; acceso.BackColor = BackColor; Controls.Add(acceso);
      boton.FlatStyle = FlatStyle.Flat; boton.FlatAppearance.BorderSize = 0; boton.BackColor = Color.FromArgb(227, 189, 106); boton.ForeColor = Color.FromArgb(11, 16, 38); boton.Font = new Font("Segoe UI", 12f, FontStyle.Bold); boton.AutoSize = true; boton.Padding = new Padding((int)(18 * k), (int)(6 * k), (int)(18 * k), (int)(6 * k)); Controls.Add(boton);
      boton.Click += delegate { if (toca != null) toca(); }; AcceptButton = boton; pulso.Tick += delegate { paso++; Invalidate(); };
      if (q) Di("Quitar Quinteto", "Se borran el programa y sus accesos. Tu cuenta y tus ajustes se quedan en esta PC por si vuelves.", "Quitar", Hacer);
      else Di("Quinteto para Windows", "Se instala en tu cuenta de Windows, sin permisos de administrador. Después se actualiza sola.", "Instalar", Hacer);
    }
    void Di(string t, string x, string b, Action a) { titulo = t; texto = x; toca = a; trabaja = b == null; boton.Visible = b != null; boton.Text = b ?? ""; pulso.Enabled = trabaja; AccessibleName = t; AccessibleDescription = x; Acomodar(); Invalidate(); if (b != null) boton.Focus(); }
    void Acomodar() { boton.Location = new Point((ClientSize.Width - boton.PreferredSize.Width) / 2, (int)(412 * k)); acceso.Location = new Point((ClientSize.Width - acceso.PreferredSize.Width) / 2, (int)(366 * k)); }
    protected override void OnShown(EventArgs e) { base.OnShown(e); Acomodar(); Activate(); }
    protected override void OnFormClosing(FormClosingEventArgs e) { if (trabaja && e.CloseReason == CloseReason.UserClosing) e.Cancel = true; base.OnFormClosing(e); }

    async void Hacer() {
      if (Lugar.Abierta()) { Di("Quinteto está abierto", "Ciérralo para seguir. Si no ves su ventana, haz clic derecho en su ícono junto al reloj y elige «Salir».", "Ya lo cerré", Hacer); return; }
      acceso.Visible = false; bool esc = acceso.Checked; Di(quitar ? "Quitando…" : "Instalando…", "Un momento.", null, null); string mal = null;
      await Task.WhenAll(Task.Run(() => { try { if (quitar) Lugar.Quitar(); else Lugar.Poner(esc); } catch (Exception x) { mal = x.Message; } }), Task.Delay(900));
      if (mal != null) Di(quitar ? "No se pudo quitar todo" : "No se pudo instalar", mal, "Probar otra vez", Hacer);
      else if (quitar) Di("Listo", "Quinteto ya no está en esta PC.", "Cerrar", Close);
      else Di("Quinteto ya está instalado", "Ábrelo desde el Escritorio o el menú Inicio. Lo nuevo le llega solo.".Replace("el Escritorio o ", esc ? "el Escritorio o " : ""), "Abrir Quinteto", () => { try { Process.Start(new ProcessStartInfo(Lugar.App) { WorkingDirectory = Lugar.Carpeta }); Close(); } catch (Exception x) { Di("No se pudo abrir", x.Message, "Cerrar", Close); } });
    }
    protected override void OnPaint(PaintEventArgs e) {
      var g = e.Graphics; float u = 0.62f * k, cx = ClientSize.Width / 2f, y0 = 24 * k; g.SmoothingMode = SmoothingMode.AntiAlias;
      for (int i = 0; i < 5; i++) {
        float x = cx + (Rombo[i].X - 150) * u, y = y0 + Rombo[i].Y * u; bool on = !trabaja || paso % 8 > i; var p = new[] { new PointF(x, y - 56 * u), new PointF(x + 46 * u, y), new PointF(x, y + 56 * u), new PointF(x - 46 * u, y) };
        using (var b = new SolidBrush(Color.FromArgb(on ? 70 : 18, Tono[i]))) g.FillPolygon(b, p); using (var l = new Pen(Color.FromArgb(on ? 255 : 120, Tono[i]), 2 * k)) g.DrawPolygon(l, p);
      }
      float an = ClientSize.Width - 64 * k; g.TextRenderingHint = System.Drawing.Text.TextRenderingHint.ClearTypeGridFit;
      using (var f = new StringFormat { Alignment = StringAlignment.Center }) using (var g1 = new Font("Segoe UI", 19f, FontStyle.Bold)) using (var g2 = new Font("Segoe UI", 11f)) using (var b1 = new SolidBrush(ForeColor)) using (var b2 = new SolidBrush(Color.FromArgb(174, 184, 214))) {
        float y1 = 222 * k, h1 = g.MeasureString(titulo, g1, (int)an, f).Height; g.DrawString(titulo, g1, b1, new RectangleF(cx - an / 2, y1, an, h1 + 4), f);
        g.DrawString(texto, g2, b2, new RectangleF(cx - an / 2, y1 + h1 + 8 * k, an, 90 * k), f);
      }
    }
  }
}
