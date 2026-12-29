// Quinteto. (c) 2026 DrVolibear. Todos los derechos reservados.
// Anota cuándo se abre y por qué se cierra la app, para encontrar cierres que nadie pidió.
// Queda en esta PC, en %LOCALAPPDATA%\Centro de Flex LAN\app\cierres.txt: hora, versión y motivo, y cuántos rivales enseña LoL en la selección. No guarda nombres ni partidas y no se envía a ningún lado.
using System;
using System.IO;
using System.Linq;
using System.Runtime.InteropServices;
using System.Text;
using System.Windows.Forms;

namespace CentroDeFlex {
  static class Registro {
    [DllImport("user32.dll")] static extern bool InSendMessage();
    const int Tope = 300; static readonly object llave = new object(); static bool pedido, fin; static string hace = "", ultimo = ""; static int iguales; static DateTime senal;
    internal static string Nota { get { return Path.Combine(Programa.Carpeta, "cierres.txt"); } }
    public static void Di(string t) {
      lock (llave) try {
        // el mismo fallo repetido no llena el archivo
        if (t == ultimo) { if (++iguales > 3) return; } else { ultimo = t; iguales = 0; }
        Directory.CreateDirectory(Programa.Carpeta);
        File.AppendAllText(Nota, DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss") + " | " + Nueva.Version + " | " + System.Diagnostics.Process.GetCurrentProcess().Id + " | " + t.Replace("\r", "").Replace("\n", " / ") + "\r\n", Encoding.UTF8);
      } catch { }
    }
    public static void Abre(string[] args) {
      // si la vez anterior no llegó a despedirse, la fecha del archivo dice hasta cuándo siguió viva
      try {
        if (File.Exists(Nota)) {
          var l = File.ReadAllLines(Nota); var u = l.LastOrDefault(x => x.Contains(" | abre") || x.Contains(" | fin")); var h = File.GetLastWriteTime(Nota);
          if (l.Length > Tope) File.WriteAllLines(Nota, l.Skip(l.Length - Tope / 2), Encoding.UTF8);
          if (u != null && u.Contains(" | abre")) Di("la vez anterior se cortó de golpe; última señal " + h.ToString("yyyy-MM-dd HH:mm:ss"));
        }
      } catch { }
      Di("abre" + (args.Length > 0 ? " con " + string.Join(" ", args) : ""));
      // un fallo dentro de la ventana se anota y la app sigue, en vez del aviso de Windows con «Salir»
      Application.SetUnhandledExceptionMode(UnhandledExceptionMode.CatchException); Application.ThreadException += (s, e) => Falla(e.Exception, false);
      AppDomain.CurrentDomain.UnhandledException += (s, e) => Falla(e.ExceptionObject as Exception, true);
      Application.ApplicationExit += delegate { if (!pedido) Di("la app recibió la orden de salir" + Donde()); };
      AppDomain.CurrentDomain.ProcessExit += delegate { if (!fin) { fin = true; Di("fin: el programa terminó sin cerrar la ventana" + Donde()); } };
    }
    static string Donde() { return (hace == "" ? "" : ", " + hace) + ". Desde: " + Environment.StackTrace; }
    public static void Falla(Exception x, bool grave) { Di((grave ? "fallo que cierra la app: " : "fallo dentro de la ventana, sigue abierta: ") + x); }
    // cada 2 segundos sabe qué estaba pasando; cada 30 renueva la fecha del archivo
    public static void Vive(string que) { hace = que; if ((DateTime.UtcNow - senal).TotalSeconds < 30) return; senal = DateTime.UtcNow; try { File.SetLastWriteTime(Nota, DateTime.Now); } catch { } }
    public static void Mensaje(ref Message m) {
      if (m.Msg == 0x112 && ((long)m.WParam & 0xfff0) == 0xf060) Di("cierre pedido con la X, Alt+F4 o la barra de tareas");
      else if (m.Msg == 0x10) Di("la ventana recibió la orden de cerrarse" + (InSendMessage() ? " de otro programa" : ""));
      else if (m.Msg == 0x16 && m.WParam != IntPtr.Zero) Di("Windows cierra la sesión");
      else if (m.Msg == 0x02 && !pedido) Di("la ventana se destruyó sin pasar por el cierre" + Donde());
    }
    public static void Cierra(CloseReason r, bool salir, bool esconde) {
      if (esconde) { Di("se esconde junto al reloj"); return; }
      pedido = true; Di("se cierra: " + r + (salir ? ", desde la app" : "") + (hace == "" ? "" : ", " + hace));
    }
    public static void Fin(bool cerrada) { fin = true; Di("fin" + (pedido ? " normal" : ": terminó sin cerrar la ventana (ventana " + (cerrada ? "cerrada" : "todavía abierta") + ")" + (hace == "" ? "" : ", " + hace))); }
  }
}
