// Quinteto: actualización de la app. (c) 2026 DrVolibear. Todos los derechos reservados.
// Mira en la página si hay una versión más nueva, la baja y la deja lista; entra la próxima vez que se abre, o al tocar «Reiniciar».
//  - Solo acepta archivos que vienen firmados con la llave del autor. Aunque alguien cambiara la página, sin esa firma no se instala nada.
//  - No baja nada ni se reinicia durante una selección o una partida. Sola, solo se reinicia si está escondida junto al reloj y LoL está cerrado.
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows.Forms;

namespace CentroDeFlex {
  using Mapa = Dictionary<string, object>;

  static class Nueva {
    public const string Version = "4.5"; // un solo punto y una sola cifra detrás: 4.9 y luego 5.0
    const string Llave = "@LLAVE@", Vieja = ".anterior", Baja = ".nueva";
    const int Tope = 8 << 20;
    static readonly HashSet<string> Permitidos = new HashSet<string> { "Quinteto.exe", "Microsoft.Web.WebView2.Core.dll", "Microsoft.Web.WebView2.WinForms.dll", "WebView2Loader.dll", "LEEME.txt" };
    static string Carpeta { get { return Path.GetDirectoryName(Application.ExecutablePath); } }

    /* lo que quedó de la versión anterior se borra al abrir la nueva */
    public static void Limpiar() { foreach (var n in Permitidos) foreach (var f in new[] { Vieja, Baja }) try { File.Delete(Path.Combine(Carpeta, n + f)); } catch { } }

    public static bool Mayor(string a, string b) { System.Version x, y; return System.Version.TryParse(a, out x) && System.Version.TryParse(b, out y) && x > y; }
    static string Huella(byte[] b) { using (var s = SHA256.Create()) return string.Concat(s.ComputeHash(b).Select(x => x.ToString("x2"))); }
    static bool Firmado(string texto, string firma) {
      try { using (var r = new RSACryptoServiceProvider()) { r.PersistKeyInCsp = false; r.FromXmlString(Encoding.UTF8.GetString(Convert.FromBase64String(Llave))); return r.VerifyData(Encoding.UTF8.GetBytes(texto), "SHA256", Convert.FromBase64String(firma)); } } catch { return false; }
    }
    static async Task<byte[]> Traer(HttpClient h, string u) { var b = await h.GetByteArrayAsync(u + "?t=" + DateTime.UtcNow.Ticks); if (b.Length > Tope) throw new IOException("muy grande"); return b; }

    /* la versión que quedó lista, o vacío si no hay nada nuevo. Lanza un error si no se pudo */
    public static async Task<string> Buscar(string pagina) {
      ServicePointManager.SecurityProtocol |= SecurityProtocolType.Tls12;
      using (var h = new HttpClient { Timeout = TimeSpan.FromSeconds(60), MaxResponseContentBufferSize = Tope }) {
        var m = new JavaScriptSerializer().DeserializeObject(Encoding.UTF8.GetString(await Traer(h, pagina + "app/entrega/version.json"))) as Mapa;
        string v = (string)m["v"], lista = (string)m["lista"], firma = (string)m["firma"];
        if (!Mayor(v, Version)) return "";
        // lo firmado incluye la versión y la huella de cada archivo: una línea «versión» y una «huella nombre» por archivo
        var l = lista.Split('\n'); if (!Firmado(lista, firma) || l[0] != v) throw new CryptographicException("firma");
        var nuevos = new List<KeyValuePair<string, byte[]>>();
        foreach (var x in l.Skip(1)) {
          var p = x.Split(new[] { ' ' }, 2); if (p.Length != 2 || !Regex.IsMatch(p[0], "^[0-9a-f]{64}$") || !Permitidos.Contains(p[1])) throw new CryptographicException("lista");
          string aqui = Path.Combine(Carpeta, p[1]); if (File.Exists(aqui) && Huella(File.ReadAllBytes(aqui)) == p[0]) continue;
          var b = await Traer(h, pagina + "app/entrega/" + p[1]); if (Huella(b) != p[0]) throw new CryptographicException("huella"); nuevos.Add(new KeyValuePair<string, byte[]>(p[1], b));
        }
        Poner(nuevos); return v;
      }
    }
    /* Windows deja cambiarle el nombre a un programa abierto: el viejo se aparta y el nuevo toma su lugar. Si algo falla, todo vuelve a como estaba */
    static void Poner(List<KeyValuePair<string, byte[]>> nuevos) {
      foreach (var n in nuevos) File.WriteAllBytes(Path.Combine(Carpeta, n.Key + Baja), n.Value);
      var hechos = new List<string>();
      try {
        foreach (var n in nuevos) {
          string a = Path.Combine(Carpeta, n.Key), v = a + Vieja; if (File.Exists(v)) File.Delete(v);
          if (File.Exists(a)) File.Move(a, v); hechos.Add(a); File.Move(a + Baja, a);
        }
      } catch {
        foreach (var a in hechos) try { if (File.Exists(a + Vieja)) { if (File.Exists(a)) File.Delete(a); File.Move(a + Vieja, a); } } catch { }
        foreach (var n in nuevos) try { File.Delete(Path.Combine(Carpeta, n.Key + Baja)); } catch { }
        throw;
      }
    }
  }
}
