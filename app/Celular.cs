// Quinteto, app para Windows. (c) 2026 DrVolibear. Todos los derechos reservados.
// Lo que se puede hacer en LoL desde el celular: aceptar la partida, elegir, banear, cambiar de turno, de línea, de campeón o de aspecto y escribir a los amigos.
//  - Cada orden es un toque de la persona en su celular. Aquí no hay nada automático: la app nunca acepta, elige ni escribe por su cuenta.
//  - Solo existen las órdenes de esta lista. El celular no puede pedir otra dirección del cliente ni otra cosa de esta PC.
//  - Los mensajes solo van a personas que ya están en la lista de amigos. No se guardan ni aquí ni en el registro.
using System;
using System.Collections.Generic;
using System.Linq;

namespace CentroDeFlex {
  using Mapa = Dictionary<string, object>;

  static class Celular {
    static readonly object uno = new object(); static readonly Queue<DateTime> escritos = new Queue<DateTime>();
    static bool Bien(Lol.Resp r) { return r.cod >= 200 && r.cod < 300; }
    static Mapa Si(bool ok, string si = "ok", string no = "error") { return Lol.Est(ok ? si : no); }

    public static Mapa Pide(Mapa d) {
      var que = Lol.T(d, "que"); var c = Lol.Cliente(); if (c == null) return Lol.Est("sin-cliente"); long n = Lol.N(Lol.V(d, "c"));
      switch (que) {
        case "ver": return Ver(c);
        case "aceptar": case "rechazar": return Contestar(c, que == "aceptar");
        case "marcar": case "fijar": lock (uno) return Elegir(c, Lol.T(d, "t"), n, que == "fijar");
        case "cambiar": return n > 0 ? Si(Bien(Lol.Pedir(c, "POST", "/lol-champ-select/v1/session/bench/swap/" + n))) : Lol.Est("error");
        case "cambio": lock (uno) return Cambio(c, Lol.T(d, "t"), n, Lol.T(d, "h"));
        case "relanzar": return Si(Bien(Lol.Pedir(c, "POST", "/lol-champ-select/v1/session/my-selection/reroll")));
        case "lista": return Lista(c, Lol.T(d, "t"));
        case "aspectos": return Aspectos(c);
        case "aspecto": return Aspecto(c, n);
        case "amigos": return Amigos(c);
        case "chat": return Chat(c, Lol.T(d, "id"));
        case "escribe": lock (uno) return Escribe(c, Lol.T(d, "id"), Lol.T(d, "x"));
        default: return Lol.Est("error");
      }
    }

    /* en qué va LoL. «queda» son los milisegundos del turno: cambia siempre, así que va aparte para no avisar por eso */
    public static Mapa Ver(string[] c = null) {
      c = c ?? Lol.Cliente(); if (c == null) return Lol.Est("sin-cliente");
      var g = Lol.Pedir(c, "GET", "/lol-gameflow/v1/gameflow-phase"); if (g.cod == 0) return Lol.Est("sin-cliente");
      var s = Lol.Est("ok"); var f = Bien(g) ? g.j as string ?? "" : ""; s["f"] = f;
      if (f == "ReadyCheck") {
        var r = Lol.Pedir(c, "GET", "/lol-matchmaking/v1/ready-check");
        if (Bien(r)) { double t = 0; try { t = Convert.ToDouble(Lol.V(r.j, "timer") ?? 0); } catch { } s["yo"] = Lol.T(r.j, "playerResponse"); s["va"] = Lol.T(r.j, "state"); s["queda"] = (long)Math.Max(0, 12000 - t * 1000); }
      }
      if (f == "ChampSelect") {
        var r = Lol.Pedir(c, "GET", "/lol-champ-select/v1/session"); if (!Bien(r)) return s; var x = r.j; long yo = Lol.N(Lol.V(x, "localPlayerCellId"));
        var acc = Acciones(x, yo); var a = Turno(acc); var t = Lol.V(x, "timer"); var mio = Lol.L(Lol.V(x, "myTeam")).FirstOrDefault(m => Lol.N(Lol.V(m, "cellId")) == yo);
        var pk = acc.LastOrDefault(q => Lol.T(q, "type") == "pick"); var fase = Lol.T(t, "phase"); bool fin = fase == "FINALIZATION" || fase == "GAME_STARTING" || (pk == null ? Lol.N(Lol.V(mio, "championId")) > 0 : Lol.B(pk, "completed"));
        var todas = Lol.L(Lol.V(x, "actions")).SelectMany(Lol.L).ToList(); Func<object, string, bool> tocaA = (m, k) => todas.Any(q => Lol.T(q, "type") == k && Lol.N(Lol.V(q, "actorCellId")) == Lol.N(Lol.V(m, "cellId")) && Lol.B(q, "isInProgress") && !Lol.B(q, "completed"));
        Func<object, bool> listo = m => fase == "FINALIZATION" || fase == "GAME_STARTING" || todas.Any(q => Lol.T(q, "type") == "pick" && Lol.N(Lol.V(q, "actorCellId")) == Lol.N(Lol.V(m, "cellId")) && Lol.B(q, "completed"));
        // el equipo en el orden en que elige. El nombre solo va si LoL ya lo enseña en la selección
        Func<object, object> uno1 = m => { var v = Lol.T(m, "nameVisibilityType").ToUpperInvariant(); return new Mapa { { "i", Lol.N(Lol.V(m, "cellId")) }, { "r", Lol.T(m, "assignedPosition").ToLowerInvariant() }, { "c", Lol.N(Lol.V(m, "championId")) }, { "q", Lol.N(Lol.V(m, "championPickIntent")) }, { "l", listo(m) }, { "b", tocaA(m, "ban") }, { "p", tocaA(m, "pick") }, { "n", v == "VISIBLE" || v == "UNHIDDEN" ? Lol.T(m, "gameName") : "" }, { "yo", Lol.N(Lol.V(m, "cellId")) == yo } }; };
        bool banca = Lol.B(x, "benchEnabled"); var cartas = new long[0];
        if (Lol.B(x, "allowSubsetChampionPicks") && !fin) { var q = Lol.Pedir(c, "GET", "/lol-champ-select/v1/subset-champion-list"); if (Bien(q) && !(q.j is string)) cartas = Lol.L(q.j).Select(Lol.N).Where(z => z > 0).Take(10).ToArray(); }
        s["queda"] = Lol.N(Lol.V(t, "adjustedTimeLeftInPhase")); s["sel"] = new Mapa {
          { "id", Lol.T(x, "gameId") }, { "fase", fase }, { "turno", a == null ? "" : Lol.T(a, "type") }, { "marca", a == null ? 0 : Lol.N(Lol.V(a, "championId")) }, { "fijo", fin }, { "r", Lol.T(mio, "assignedPosition").ToLowerInvariant() },
          { "c", Lol.N(Lol.V(mio, "championId")) }, { "quiere", Lol.N(Lol.V(mio, "championPickIntent")) }, { "sk", Lol.N(Lol.V(mio, "selectedSkinId")) }, { "h", new[] { Lol.N(Lol.V(mio, "spell1Id")), Lol.N(Lol.V(mio, "spell2Id")) } },
          { "banca", banca ? Lol.L(Lol.V(x, "benchChampions")).Select(q => Lol.N(Lol.V(q, "championId"))).Where(q => q > 0).ToArray() : new long[0] }, { "aram", banca }, { "cartas", cartas }, { "dados", Lol.B(x, "allowRerolling") ? Lol.N(Lol.V(x, "rerollsRemaining")) : 0 },
          { "eq", Lol.L(Lol.V(x, "myTeam")).OrderBy(m => Lol.N(Lol.V(m, "cellId"))).Select(uno1).ToArray() }, { "riv", Lol.L(Lol.V(x, "theirTeam")).OrderBy(m => Lol.N(Lol.V(m, "cellId"))).Select(m => (object)new Mapa { { "c", Lol.N(Lol.V(m, "championId")) }, { "r", Lol.T(m, "assignedPosition").ToLowerInvariant() } }).ToArray() },
          { "cam", CAMBIOS.SelectMany(k => Lol.L(Lol.V(x, k.Value[0])).Where(q => { var e = Lol.T(q, "state"); return e == "AVAILABLE" || e == "SENT" || e == "RECEIVED"; }).Select(q => (object)new Mapa { { "t", k.Key }, { "id", Lol.N(Lol.V(q, "id")) }, { "i", Lol.N(Lol.V(q, "cellId")) }, { "e", Lol.T(q, "state") } })).ToArray() } };
      }
      return s;
    }
    static List<object> Acciones(object x, long yo) { return Lol.L(Lol.V(x, "actions")).SelectMany(Lol.L).Where(a => Lol.N(Lol.V(a, "actorCellId")) == yo).ToList(); }
    static object Turno(List<object> l) { return l.FirstOrDefault(a => Lol.B(a, "isInProgress") && !Lol.B(a, "completed")); }

    /* los tres cambios que LoL deja pedir en la selección: cómo se llama su lista en la sesión y cómo se llama su orden */
    static readonly Dictionary<string, string[]> CAMBIOS = new Dictionary<string, string[]> { { "turno", new[] { "pickOrderSwaps", "pick-order-swaps" } }, { "linea", new[] { "positionSwaps", "position-swaps" } }, { "campeon", new[] { "trades", "champion-swaps" } } };
    /* pedir, aceptar, rechazar o cancelar. Solo si LoL tiene ese cambio en ese estado ahora mismo: así un toque atrasado no contesta otro */
    static Mapa Cambio(string[] c, string tipo, long id, string que) {
      string[] k; string pide = que == "pedir" ? "AVAILABLE" : que == "aceptar" || que == "rechazar" ? "RECEIVED" : que == "cancelar" ? "SENT" : ""; if (!CAMBIOS.TryGetValue(tipo ?? "", out k) || pide == "") return Lol.Est("error");
      var r = Lol.Pedir(c, "GET", "/lol-champ-select/v1/session"); if (!Bien(r)) return Lol.Est("tarde"); var y = Lol.L(Lol.V(r.j, k[0])).FirstOrDefault(q => Lol.N(Lol.V(q, "id")) == id); if (y == null || Lol.T(y, "state") != pide) return Lol.Est("tarde");
      return Si(Bien(Lol.Pedir(c, "POST", "/lol-champ-select/v1/session/" + k[1] + "/" + id + "/" + (que == "pedir" ? "request" : que == "aceptar" ? "accept" : que == "rechazar" ? "decline" : "cancel"))), "ok", "no");
    }

    static Mapa Contestar(string[] c, bool si) {
      var r = Lol.Pedir(c, "GET", "/lol-matchmaking/v1/ready-check"); if (!Bien(r) || Lol.T(r.j, "state") != "InProgress") return Lol.Est("tarde");
      return Si(Bien(Lol.Pedir(c, "POST", "/lol-matchmaking/v1/ready-check/" + (si ? "accept" : "decline"))));
    }
    /* el celular dice si quiere banear o elegir: si el turno cambió mientras tocaba, no se hace nada. Antes del turno solo se puede mostrar lo que se quiere jugar */
    static Mapa Elegir(string[] c, string tipo, long camp, bool fija) {
      if (camp <= 0 || tipo != "ban" && tipo != "pick") return Lol.Est("error");
      var r = Lol.Pedir(c, "GET", "/lol-champ-select/v1/session"); if (!Bien(r)) return Lol.Est("tarde");
      var l = Acciones(r.j, Lol.N(Lol.V(r.j, "localPlayerCellId"))); var a = Turno(l);
      if (a != null && Lol.T(a, "type") != tipo) a = null; if (a == null && (fija || tipo == "ban")) return Lol.Est("tarde");
      if (a == null) a = l.FirstOrDefault(q => Lol.T(q, "type") == "pick" && !Lol.B(q, "completed")); if (a == null) return Lol.Est("tarde");
      long id = Lol.N(Lol.V(a, "id")); var ruta = "/lol-champ-select/v1/session/actions/" + id;
      if (Lol.N(Lol.V(a, "championId")) != camp && !Bien(Lol.Pedir(c, "PATCH", ruta, new Mapa { { "championId", camp } }))) return Lol.Est("no");
      if (!fija) return Lol.Est("ok");
      if (!Bien(Lol.Pedir(c, "POST", ruta + "/complete"))) return Lol.Est("no");
      // se comprueba que LoL lo dejó fijo con ese campeón
      var y = Lol.Pedir(c, "GET", "/lol-champ-select/v1/session"); if (!Bien(y)) return Lol.Est("ok");
      return Si(Lol.L(Lol.V(y.j, "actions")).SelectMany(Lol.L).Any(q => Lol.N(Lol.V(q, "id")) == id && Lol.B(q, "completed") && Lol.N(Lol.V(q, "championId")) == camp), "ok", "no");
    }
    static Mapa Lista(string[] c, string tipo) {
      var r = Lol.Pedir(c, "GET", "/lol-champ-select/v1/" + (tipo == "ban" ? "bannable" : "pickable") + "-champion-ids"); if (!Bien(r)) return Lol.Est("error");
      var s = Lol.Est("ok"); s["l"] = Lol.L(r.j).Select(Lol.N).Where(n => n > 0).Take(400).ToArray(); return s;
    }
    /* solo los aspectos que la persona tiene, con sus chromas */
    static Mapa Aspectos(string[] c) {
      var r = Lol.Pedir(c, "GET", "/lol-champ-select/v1/skin-carousel-skins"); if (!Bien(r)) return Lol.Est("error"); Func<object, bool> tiene = x => Lol.B(x, "unlocked") && !Lol.B(x, "disabled");
      var s = Lol.Est("ok"); s["l"] = Lol.L(r.j).Where(tiene).Take(120).Select(x => (object)new Mapa { { "id", Lol.N(Lol.V(x, "id")) }, { "c", Lol.N(Lol.V(x, "championId")) }, { "n", Lol.T(x, "name") },
        { "ch", Lol.L(Lol.V(x, "childSkins")).Where(tiene).Where(y => Lol.N(Lol.V(y, "id")) != Lol.N(Lol.V(x, "id"))).Take(30).Select(y => (object)new Mapa { { "id", Lol.N(Lol.V(y, "id")) }, { "col", Lol.L(Lol.V(y, "colors")).Select(q => Convert.ToString(q)).Take(2).ToArray() } }).ToArray() } }).ToArray(); return s;
    }
    static Mapa Aspecto(string[] c, long id) {
      var l = Aspectos(c); if (Lol.T(l, "estado") != "ok" || !Lol.L(Lol.V(l, "l")).Any(x => Lol.N(Lol.V(x, "id")) == id || Lol.L(Lol.V(x, "ch")).Any(y => Lol.N(Lol.V(y, "id")) == id))) return Lol.Est("no");
      return Si(Bien(Lol.Pedir(c, "PATCH", "/lol-champ-select/v1/session/my-selection", new Mapa { { "selectedSkinId", id } })), "ok", "no");
    }

    static List<object> DeLista(string[] c) { var r = Lol.Pedir(c, "GET", "/lol-chat/v1/friends"); return Bien(r) ? Lol.L(r.j).Where(x => Lol.T(x, "id") != "").ToList() : null; }
    static Mapa Amigos(string[] c) {
      var l = DeLista(c); if (l == null) return Lol.Est("error"); var sin = new Dictionary<string, long>();
      foreach (var v in Lol.L(Lol.Pedir(c, "GET", "/lol-chat/v1/conversations").j)) sin[Lol.T(v, "id")] = Lol.N(Lol.V(v, "unreadMessageCount"));
      Func<string, int> ord = q => q == "chat" ? 0 : q == "dnd" ? 1 : q == "away" ? 2 : q == "mobile" ? 3 : 4;
      var s = Lol.Est("ok"); s["l"] = l.Select(x => { long k; sin.TryGetValue(Lol.T(x, "id"), out k); var n = Lol.T(x, "gameName"); return new Mapa { { "id", Lol.T(x, "id") }, { "n", n != "" ? n : Lol.T(x, "name") }, { "e", Lol.T(x, "availability") }, { "s", k } }; })
        .OrderByDescending(x => (long)x["s"] > 0).ThenBy(x => ord((string)x["e"])).ThenBy(x => (string)x["n"], StringComparer.CurrentCultureIgnoreCase).Take(300).ToArray(); return s;
    }
    static Mapa Chat(string[] c, string id) {
      var l = DeLista(c); if (l == null || !l.Any(x => Lol.T(x, "id") == id)) return Lol.Est("no"); var yo = Lol.T(Lol.Pedir(c, "GET", "/lol-chat/v1/me").j, "id");
      var r = Lol.Pedir(c, "GET", "/lol-chat/v1/conversations/" + Uri.EscapeDataString(id) + "/messages"); var s = Lol.Est("ok");
      var m = Bien(r) ? Lol.L(r.j).Where(x => Lol.T(x, "type") == "chat").ToList() : new List<object>();
      s["l"] = m.Skip(Math.Max(0, m.Count - 40)).Select(x => { var t = Lol.T(x, "body"); return (object)new Mapa { { "yo", Lol.T(x, "fromId") == yo }, { "x", t.Length > 600 ? t.Substring(0, 600) : t }, { "t", Lol.T(x, "timestamp") } }; }).ToArray(); return s;
    }
    static Mapa Escribe(string[] c, string id, string x) {
      x = (x ?? "").Trim(); if (x == "" || x.Length > 500) return Lol.Est("error"); while (escritos.Count > 0 && (DateTime.UtcNow - escritos.Peek()).TotalSeconds > 20) escritos.Dequeue(); if (escritos.Count >= 8) return Lol.Est("despacio");
      var l = DeLista(c); if (l == null || !l.Any(y => Lol.T(y, "id") == id)) return Lol.Est("no"); escritos.Enqueue(DateTime.UtcNow);
      var ruta = "/lol-chat/v1/conversations/" + Uri.EscapeDataString(id) + "/messages"; var m = new Mapa { { "body", x }, { "type", "chat" } }; var r = Lol.Pedir(c, "POST", ruta, m);
      if (r.cod == 404 || r.cod == 400) { Lol.Pedir(c, "POST", "/lol-chat/v1/conversations", new Mapa { { "id", id }, { "type", "chat" } }); r = Lol.Pedir(c, "POST", ruta, m); } // todavía no había conversación abierta
      return Si(Bien(r), "ok", "no");
    }
  }
}
