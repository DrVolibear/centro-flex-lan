// Quinteto, app para Windows. (c) 2026 DrVolibear. Todos los derechos reservados.
// Los sonidos de LoL para el celular: la música de la cola y de la selección, y el aviso de partida encontrada.
//  - Salen del LoL instalado en esta misma PC y van, cifrados, solo al celular que la persona conectó. Quinteto no incluye ni publica ningún sonido de Riot.
//  - Solo se leen los de esta lista. Los archivos de LoL se abren para leer: no se cambia nada.
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;

namespace CentroDeFlex {
  using Mapa = Dictionary<string, object>;

  static class Sonidos {
    const string G = "content/src/leagueclient/gamemodeassets/", S = "sounds/"; const int PARTE = 120000, TOPE = 9000000;
    /* nombre: de qué parte de LoL sale ("": lo entrega el cliente) y cuál es */
    static readonly Dictionary<string, string[]> LISTA = new Dictionary<string, string[]> {
      { "hay", new[] { "rcp-fe-lol-static-assets", S + "sfx-readycheck-intro.ogg" } }, { "acepta", new[] { "rcp-fe-lol-static-assets", S + "sfx-readycheck-accept-button-click.ogg" } },
      { "busca", new[] { "rcp-fe-lol-parties", "sfx-lobby-button-find-match-click.ogg" } },
      { "turno", new[] { "rcp-fe-lol-champ-select", S + "sfx-cs-draft-notif-yourpick.ogg" } }, { "turno-ban", new[] { "rcp-fe-lol-champ-select", S + "sfx-cs-draft-notif-yourban.ogg" } }, { "fija", new[] { "rcp-fe-lol-champ-select", S + "sfx-cs-lockin-button-click.ogg" } },
      { "cs-ban", new[] { "rcp-fe-lol-champ-select", S + "music-cs-draft-ban-base-layer-01.ogg" } }, { "cs-pick", new[] { "rcp-fe-lol-champ-select", S + "music-cs-draft-pick-base-layer-01.ogg" } }, { "cs-fin", new[] { "rcp-fe-lol-champ-select", S + "music-cs-draft-finalization-01.ogg" } },
      { "hay-sr", new[] { "", G + "classic_sru/sound/sfx-readycheck-sr-portal.ogg" } }, { "hay-ha", new[] { "", G + "aram/sound/sfx-readycheck-ha-portal.ogg" } },
      { "cola-sr", new[] { "", G + "classic_sru/sound/music-inqueue-loop-summonersrift.ogg" } }, { "cola-ha", new[] { "", G + "aram/sound/music-inqueue-loop-howlingabyss.ogg" } }, { "cola-arena", new[] { "", G + "cherry/sound/music-inqueue-loop-cherry.ogg" } },
      { "cs-ha", new[] { "", G + "aram/sound/music-cs-allrandom-howlingabyss.ogg" } }, { "cs-ciega", new[] { "", G + "shared/sound/music-cs-blindpick-default.ogg" } } };
    static readonly object uno = new object(); static string cual = ""; static byte[] datos; static DateTime cuando;

    /* va por partes: una sola sería demasiado grande para el camino. La última leída se guarda dos minutos para no abrir el archivo en cada parte */
    public static Mapa Pide(string[] c, string id, long p) {
      string[] r; if (!LISTA.TryGetValue(id, out r)) return Lol.Est("error"); byte[] b;
      lock (uno) { if (cual != id || datos == null || (DateTime.UtcNow - cuando).TotalMinutes > 2) { datos = null; cual = id; var l = r[0] == "" ? Lol.Bajar(c, "/lol-game-data/assets/" + r[1], TOPE) : Lee(r[0], r[1]); if (l != null && l.Length > 100 && l[0] == 'O' && l[1] == 'g' && l[2] == 'g' && l[3] == 'S') datos = l; } cuando = DateTime.UtcNow; b = datos; }
      if (b == null) return Lol.Est("no"); int n = (b.Length + PARTE - 1) / PARTE; if (p < 0 || p >= n) return Lol.Est("error"); int de = (int)p * PARTE; if (p == n - 1) lock (uno) if (cual == id) datos = null;
      var s = Lol.Est("ok"); s["n"] = n; s["b"] = Convert.ToBase64String(b, de, Math.Min(PARTE, b.Length - de)); return s;
    }
    /* los archivos de LoL (.wad): una lista de huellas con el lugar de cada pieza. Los sonidos van sin comprimir (tipo 0) */
    static byte[] Lee(string plugin, string nombre) {
      ulong h = Huella(Encoding.UTF8.GetBytes("plugins/" + plugin + "/global/default/" + nombre));
      foreach (var carpeta in Lol.Carpetas()) try {
        var a = Path.Combine(carpeta, "Plugins", plugin, "assets.wad"); if (!File.Exists(a)) continue;
        using (var f = new FileStream(a, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete)) using (var q = new BinaryReader(f)) {
          var c = q.ReadBytes(272); if (c.Length < 272 || c[0] != 'R' || c[1] != 'W' || c[2] != 3) continue; int n = BitConverter.ToInt32(c, 268); if (n < 1 || n > 500000) continue; var t = q.ReadBytes(n * 32); if (t.Length < n * 32) continue;
          for (int i = 0; i < n; i++) if (BitConverter.ToUInt64(t, i * 32) == h) { long de = BitConverter.ToUInt32(t, i * 32 + 8), largo = BitConverter.ToUInt32(t, i * 32 + 12); if ((t[i * 32 + 20] & 15) != 0 || largo > TOPE || de + largo > f.Length) return null; f.Position = de; return q.ReadBytes((int)largo); }
        }
      } catch { }
      return null;
    }
    /* xxHash64, la cuenta con que LoL nombra sus piezas */
    const ulong P1 = 11400714785074694791, P2 = 14029467366897019727, P3 = 1609587929392839161, P4 = 9650029242287828579, P5 = 2870177450012600261;
    static ulong Gira(ulong x, int r) { return (x << r) | (x >> (64 - r)); }
    static ulong Vuelta(ulong a, ulong v) { return unchecked(Gira(a + v * P2, 31) * P1); }
    internal static ulong Huella(byte[] b) { unchecked {
      int n = b.Length, i = 0; ulong h;
      if (n >= 32) {
        var v = new[] { P1 + P2, P2, 0UL, 0UL - P1 }; for (; i <= n - 32; ) for (int k = 0; k < 4; k++, i += 8) v[k] = Vuelta(v[k], BitConverter.ToUInt64(b, i));
        h = Gira(v[0], 1) + Gira(v[1], 7) + Gira(v[2], 12) + Gira(v[3], 18); foreach (var x in v) h = (h ^ Vuelta(0, x)) * P1 + P4;
      } else h = P5;
      h += (ulong)n; for (; i + 8 <= n; i += 8) h = Gira(h ^ Vuelta(0, BitConverter.ToUInt64(b, i)), 27) * P1 + P4;
      if (i + 4 <= n) { h = Gira(h ^ BitConverter.ToUInt32(b, i) * P1, 23) * P2 + P3; i += 4; } for (; i < n; i++) h = Gira(h ^ b[i] * P5, 11) * P1;
      h ^= h >> 33; h *= P2; h ^= h >> 29; h *= P3; return h ^ (h >> 32);
    } }
  }
}
