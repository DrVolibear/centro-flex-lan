// Quinteto: lee en pantalla los nombres de los tres aumentos de ARAM: Caos. (c) 2026 DrVolibear. Todos los derechos reservados.
//  - LoL no dice cuáles aumentos ofrece. Aquí se mira el centro de la ventana del juego, igual que una captura de pantalla, y el lector de texto de Windows saca las palabras.
//  - Solo en el Abismo y en Arena, con el juego al frente y cuando toca elegir. La imagen vive en memoria un instante: no se guarda ni sale de esta PC. No lee la memoria del juego ni manda teclas ni clics.
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using System.Threading;
using System.Threading.Tasks;
using AsyncStatus = Windows.Foundation.AsyncStatus;
using Windows.Graphics.Imaging;
using Windows.Media.Ocr;
using Windows.Storage.Streams;

namespace CentroDeFlex {
  static class Lector {
    static int ocupado; static OcrEngine motor; const int Ancho = 1700;
    /* la parte del juego donde salen las tres cartas. El chat y el minimapa quedan fuera */
    public static Rectangle Zona(Size j) { int an = Math.Min(j.Width, (int)(j.Height * 2.1)); return new Rectangle((j.Width - an) / 2, (int)(j.Height * .14), an, (int)(j.Height * .56)); }
    /* cada palabra con su lugar dentro del juego: texto, x, y, ancho y alto. Nulo si no se pudo o si todavía está con la lectura anterior */
    public static async Task<object[]> Leer(Rectangle juego, string foto) {
      if (juego.Width < 640 || juego.Height < 480 || Interlocked.Exchange(ref ocupado, 1) == 1) return null;
      try { return await Task.Run(() => Hacer(juego, foto)); } catch { return null; } finally { Interlocked.Exchange(ref ocupado, 0); }
    }
    [MethodImpl(MethodImplOptions.NoInlining)]
    static object[] Hacer(Rectangle juego, string foto) {
      if (motor == null) motor = OcrEngine.TryCreateFromUserProfileLanguages(); if (motor == null) foreach (var l in OcrEngine.AvailableRecognizerLanguages) if (motor == null) motor = OcrEngine.TryCreateFromLanguage(l); if (motor == null) return null;
      var z = Zona(juego.Size); double k = Math.Min(1.0, (double)Ancho / z.Width); int an = (int)(z.Width * k), al = (int)(z.Height * k); byte[] px;
      using (var b = new Bitmap(z.Width, z.Height, PixelFormat.Format32bppRgb)) {
        using (var g = Graphics.FromImage(b)) { if (foto == null) g.CopyFromScreen(juego.X + z.X, juego.Y + z.Y, 0, 0, z.Size, CopyPixelOperation.SourceCopy); else using (var f = new Bitmap(foto)) g.DrawImage(f, new Rectangle(0, 0, z.Width, z.Height), z, GraphicsUnit.Pixel); }
        using (var c = new Bitmap(an, al, PixelFormat.Format32bppRgb)) {
          using (var g = Graphics.FromImage(c)) { g.InterpolationMode = InterpolationMode.HighQualityBilinear; g.DrawImage(b, new Rectangle(0, 0, an, al)); }
          var d = c.LockBits(new Rectangle(0, 0, an, al), ImageLockMode.ReadOnly, PixelFormat.Format32bppRgb); px = new byte[an * al * 4]; try { for (int y = 0; y < al; y++) Marshal.Copy(d.Scan0 + y * d.Stride, px, y * an * 4, an * 4); } finally { c.UnlockBits(d); }
        }
      }
      var s = new List<object>();
      IBuffer bu; using (var w = new DataWriter()) { w.WriteBytes(px); bu = w.DetachBuffer(); }
      using (var m = SoftwareBitmap.CreateCopyFromBuffer(bu, BitmapPixelFormat.Bgra8, an, al, BitmapAlphaMode.Ignore)) {
        var o = motor.RecognizeAsync(m); for (int i = 0; i < 400 && o.Status == AsyncStatus.Started; i++) Thread.Sleep(5); if (o.Status != AsyncStatus.Completed) { o.Cancel(); return null; }
        foreach (var l in o.GetResults().Lines) foreach (var w in l.Words) { var r = w.BoundingRect; s.Add(new object[] { w.Text, Math.Round(z.X + r.X / k), Math.Round(z.Y + r.Y / k), Math.Round(r.Width / k), Math.Round(r.Height / k) }); }
      }
      return s.ToArray();
    }
  }
}
