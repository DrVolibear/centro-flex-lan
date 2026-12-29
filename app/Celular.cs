// Quinteto, app para Windows. (c) 2026 DrVolibear. Todos los derechos reservados.
// Lo que se puede hacer en LoL desde el celular: elegir el modo de juego, invitar amigos, buscar o cancelar, aceptar la partida, elegir, banear, cambiar de turno, de línea, de campeón o de aspecto y escribir a los amigos, a la sala y al equipo.
//  - Cada orden es un toque de la persona en su celular. Aquí no hay nada automático: la app nunca acepta, elige ni escribe por su cuenta.
//  - Solo existen las órdenes de esta lista. El celular no puede pedir otra dirección del cliente ni otra cosa de esta PC.
//  - Los mensajes y las invitaciones solo van a personas que ya están en la lista de amigos, a la sala donde está la persona o a su equipo en la selección. No se guardan ni aquí ni en el registro.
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
        case "escribe": lock (uno) return Lol.T(d, "id") == "sala" ? EscribeSala(c, Lol.T(d, "x")) : Escribe(c, Lol.T(d, "id"), Lol.T(d, "x"));
        case "modos": { var l = Modos(c); if (l == null) return Lol.Est("error"); var s = Lol.Est("ok"); s["l"] = l.ToArray(); return s; }
        case "modo": lock (uno) return Modo(c, n);
        case "lineas": lock (uno) return Lineas(c, Lol.T(d, "t"), Lol.T(d, "h"));
        case "invita": lock (uno) return Invita(c, Lol.T(d, "id"));
        case "buscar": lock (uno) return Buscar(c);
        case "cancelar": lock (uno) return Fase(c) != "Matchmaking" ? Lol.Est("tarde") : Si(Bien(Lol.Pedir(c, "DELETE", "/lol-lobby/v2/lobby/matchmaking/search")), "ok", "no");
        case "salir": lock (uno) return Fase(c) != "Lobby" ? Lol.Est("tarde") : Si(Bien(Lol.Pedir(c, "DELETE", "/lol-lobby/v2/lobby")), "ok", "no");
        case "otra": lock (uno) return !TERMINO.Contains(Fase(c)) ? Lol.Est("tarde") : Si(Bien(Lol.Pedir(c, "POST", "/lol-lobby/v2/play-again")), "ok", "no");
        case "sonido": return Sonidos.Pide(c, Lol.T(d, "id"), n);
        default: return Lol.Est("error");
      }
    }

    /* en qué va LoL. «queda» son los milisegundos del turno: cambia siempre, así que va aparte para no avisar por eso */
    public static Mapa Ver(string[] c = null) {
      c = c ?? Lol.Cliente(); if (c == null) return Lol.Est("sin-cliente");
      var g = Lol.Pedir(c, "GET", "/lol-gameflow/v1/gameflow-phase"); if (g.cod == 0) return Lol.Est("sin-cliente");
      var s = Lol.Est("ok"); var f = Bien(g) ? g.j as string ?? "" : ""; s["f"] = f; s["k"] = 4; // k: lo que sabe hacer esta versión. 2 = modos, cola y chats; 3 = invitar; 4 = sonidos de LoL
      object sala = null; if (f == "Lobby" || f == "Matchmaking" || f == "ReadyCheck") { var y = Lol.Pedir(c, "GET", "/lol-lobby/v2/lobby"); if (Bien(y)) { sala = y.j; s["sala"] = Sala(c, sala); } if (f != "ReadyCheck") Cola(c, f, sala, s); s["ch"] = ChatDe(c, false, sala); }
      else lock (fijos) fijos.Clear();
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
        if (Lol.B(x, "allowSubsetChampionPicks") && !fin) { var q = Lol.Pedir(c, "GET", "/lol-lobby-team-builder/champ-select/v1/subset-champion-list"); if (Bien(q) && !(q.j is string)) cartas = Lol.L(q.j).Select(Lol.N).Where(z => z > 0).Take(10).ToArray(); }
        s["queda"] = Lol.N(Lol.V(t, "adjustedTimeLeftInPhase")); s["sel"] = new Mapa {
          { "id", Lol.T(x, "gameId") }, { "fase", fase }, { "turno", a == null ? "" : Lol.T(a, "type") }, { "marca", a == null ? 0 : Lol.N(Lol.V(a, "championId")) }, { "fijo", fin }, { "r", Lol.T(mio, "assignedPosition").ToLowerInvariant() },
          { "c", Lol.N(Lol.V(mio, "championId")) }, { "quiere", Lol.N(Lol.V(mio, "championPickIntent")) }, { "sk", Lol.N(Lol.V(mio, "selectedSkinId")) }, { "h", new[] { Lol.N(Lol.V(mio, "spell1Id")), Lol.N(Lol.V(mio, "spell2Id")) } },
          { "banca", banca ? Lol.L(Lol.V(x, "benchChampions")).Select(q => Lol.N(Lol.V(q, "championId"))).Where(q => q > 0).ToArray() : new long[0] }, { "aram", banca }, { "cartas", cartas }, { "dados", Lol.B(x, "allowRerolling") ? Lol.N(Lol.V(x, "rerollsRemaining")) : 0 },
          { "eq", Lol.L(Lol.V(x, "myTeam")).OrderBy(m => Lol.N(Lol.V(m, "cellId"))).Select(uno1).ToArray() }, { "riv", Lol.L(Lol.V(x, "theirTeam")).OrderBy(m => Lol.N(Lol.V(m, "cellId"))).Select(m => (object)new Mapa { { "c", Lol.N(Lol.V(m, "championId")) }, { "r", Lol.T(m, "assignedPosition").ToLowerInvariant() } }).ToArray() },
          { "cam", CAMBIOS.SelectMany(k => Lol.L(Lol.V(x, k.Value[0])).Where(q => { var e = Lol.T(q, "state"); return e == "AVAILABLE" || e == "SENT" || e == "RECEIVED"; }).Select(q => (object)new Mapa { { "t", k.Key }, { "id", Lol.N(Lol.V(q, "id")) }, { "i", Lol.N(Lol.V(q, "cellId")) }, { "e", Lol.T(q, "state") } })).ToArray() } };
        s["ch"] = ChatDe(c, true, x);
      }
      return s;
    }

    /* ---------- la sala y la cola ---------- */
    static readonly string[] TERMINO = { "WaitingForStats", "PreEndOfGame", "EndOfGame" };
    static string Fase(string[] c) { var g = Lol.Pedir(c, "GET", "/lol-gameflow/v1/gameflow-phase"); return Bien(g) ? g.j as string ?? "" : ""; }
    /* los modos que LoL tiene abiertos ahora mismo. TFT no: Quinteto no lo cubre. Cambian poco, así que se leen cada cinco minutos */
    static List<object> modos; static DateTime modosT; static string modosC = "";
    static List<object> Modos(string[] c) {
      lock (fijos) if (modos != null && modosC == c[1] && (DateTime.UtcNow - modosT).TotalMinutes < 5) return modos;
      var r = Lol.Pedir(c, "GET", "/lol-game-queues/v1/queues"); if (!Bien(r)) return null;
      var l = Lol.L(r.j).Where(q => Lol.T(q, "category") == "PvP" && Lol.T(q, "queueAvailability") == "Available" && Lol.B(q, "isVisible") && Lol.B(q, "isEnabled") && !Lol.B(q, "isCustom") && Lol.T(q, "gameMode") != "TFT" && Lol.N(Lol.V(q, "id")) > 0)
        .Select(q => (object)new Mapa { { "q", Lol.N(Lol.V(q, "id")) }, { "n", Lol.T(q, "description") != "" ? Lol.T(q, "description") : Lol.T(q, "name") }, { "m", Lol.N(Lol.V(q, "maximumParticipantListSize")) }, { "niv", Lol.N(Lol.V(q, "minLevel")) }, { "pos", Lol.B(q, "showPositionSelector") } }).Take(20).ToList();
      lock (fijos) { modos = l; modosT = DateTime.UtcNow; modosC = c[1]; } return l;
    }
    static readonly Dictionary<string, string> nombres = new Dictionary<string, string>();
    static string Nombre(string[] c, string puuid) {
      if (puuid.Length < 20 || !puuid.All(ch => char.IsLetterOrDigit(ch) || ch == '-' || ch == '_')) return ""; string n; lock (nombres) if (nombres.TryGetValue(puuid, out n)) return n;
      var r = Lol.Pedir(c, "GET", "/lol-summoner/v2/summoners/puuid/" + puuid); if (!Bien(r)) return ""; n = Lol.T(r.j, "gameName"); lock (nombres) { if (nombres.Count > 60) nombres.Clear(); if (n != "") nombres[puuid] = n; } return n;
    }
    static string Linea(object m, string k) { var v = Lol.T(m, k).ToLowerInvariant(); return v == "unselected" ? "" : v; }
    /* quiénes están en la sala: son la persona y quienes entraron con ella, así que LoL enseña sus nombres */
    static Mapa Sala(string[] c, object x) {
      var g = Lol.V(x, "gameConfig"); var yo = Lol.V(x, "localMember"); var mi = Lol.T(yo, "puuid");
      return new Mapa { { "q", Lol.N(Lol.V(g, "queueId")) }, { "perso", Lol.B(g, "isCustom") }, { "max", Lol.N(Lol.V(g, "maxLobbySize")) }, { "pos", Lol.B(g, "showPositionSelector") }, { "lid", Lol.B(yo, "isLeader") }, { "a", Linea(yo, "firstPositionPreference") }, { "b", Linea(yo, "secondPositionPreference") }, { "va", Lol.B(x, "canStartActivity") }, { "inv", PuedeInv(yo) }, { "ip", Invitados(c) },
        { "m", Lol.L(Lol.V(x, "members")).Take(18).Select(m => (object)new Mapa { { "n", Nombre(c, Lol.T(m, "puuid")) }, { "id", IdDe(m, "puuid", "summonerId") }, { "a", Linea(m, "firstPositionPreference") }, { "b", Linea(m, "secondPositionPreference") }, { "lid", Lol.B(m, "isLeader") }, { "yo", Lol.T(m, "puuid") == mi } }).ToArray() },
        // Partida casual: los dos campeones que LoL ya tiene guardados
        { "sl", Lol.L(Lol.V(yo, "playerSlots")).Where(z => Lol.N(Lol.V(z, "championId")) > 0).Take(3).Select(z => (object)new Mapa { { "c", Lol.N(Lol.V(z, "championId")) }, { "r", Linea(z, "positionPreference") } }).ToArray() } };
    }
    /* un momento fijo a partir de los segundos que da LoL. Si LoL repite el mismo número o se mueve un poco, el momento no cambia: así el celular cuenta parejo y no se avisa por nada */
    static readonly Dictionary<string, double[]> fijos = new Dictionary<string, double[]>();
    static long Momento(string k, double seg, int va) {
      double f = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() + va * seg * 1000; double[] v; lock (fijos) { if (fijos.TryGetValue(k, out v) && (v[0] == seg || Math.Abs(v[1] - f) < 2500)) { v[0] = seg; return (long)v[1]; } fijos[k] = new[] { seg, f }; } return (long)f;
    }
    static double D(object o, string k) { try { return Convert.ToDouble(Lol.V(o, k) ?? 0); } catch { return 0; } }
    static string faseC = "";
    /* cuánto lleva buscando, y si LoL hace esperar a alguien: cola de baja prioridad o castigo por salirse de una selección */
    static void Cola(string[] c, string f, object sala, Mapa s) {
      lock (fijos) if (faseC != f) { faseC = f; fijos.Clear(); }
      if (f == "Matchmaking") { var b = Lol.Pedir(c, "GET", "/lol-matchmaking/v1/search"); if (Bien(b)) s["cola"] = new Mapa { { "de", Momento("cola", D(b.j, "timeInQueue"), -1) }, { "est", (long)Math.Round(D(b.j, "estimatedQueueTime") / 5) * 5 } }; }
      var r = Lol.Pedir(c, "GET", "/lol-lobby/v2/lobby/matchmaking/search-state"); if (!Bien(r)) return;
      var ms = Lol.L(Lol.V(sala, "members")).ToList(); var mi = Lol.N(Lol.V(Lol.V(sala, "localMember"), "summonerId"));
      Func<IEnumerable<long>, Mapa> quien = l => { var q = l.Where(z => z > 0).Distinct().ToList(); return new Mapa { { "yo", q.Contains(mi) }, { "n", ms.Where(m => { var z = Lol.N(Lol.V(m, "summonerId")); return z != mi && q.Contains(z); }).Select(m => Nombre(c, Lol.T(m, "puuid"))).Where(z => z != "").ToArray() } }; };
      var lp = Lol.V(r.j, "lowPriorityData"); double falta = D(lp, "penaltyTimeRemaining"), total = D(lp, "penaltyTime");
      if (falta > 0) { var b = quien(Lol.L(Lol.V(lp, "penalizedSummonerIds")).Select(Lol.N)); b["t"] = "baja"; b["total"] = (long)Math.Round(total); if (f == "Matchmaking") b["fin"] = Momento("baja", falta, 1); else b["total"] = (long)Math.Round(Math.Max(total, falta)); s["pena"] = b; return; }
      var er = Lol.L(Lol.V(r.j, "errors")).Where(z => z != null).ToList(); var e = er.OrderByDescending(z => D(z, "penaltyTimeRemaining")).FirstOrDefault(); if (e == null) return;
      falta = D(e, "penaltyTimeRemaining"); var p = quien(er.Select(z => Lol.N(Lol.V(z, "penalizedSummonerId")))); p["t"] = falta > 0 ? "espera" : "no"; p["por"] = Lol.T(e, "errorType"); if (falta > 0) p["fin"] = Momento("espera", falta, 1); s["pena"] = p;
    }
    static Mapa Modo(string[] c, long q) {
      var f = Fase(c); if (f != "None" && f != "Lobby" && !TERMINO.Contains(f)) return Lol.Est("tarde"); var l = Modos(c); var m = l == null ? null : l.FirstOrDefault(z => Lol.N(Lol.V(z, "q")) == q); if (m == null) return Lol.Est("cerrado");
      if (f == "Lobby") { var y = Lol.Pedir(c, "GET", "/lol-lobby/v2/lobby"); if (Bien(y)) {
        if (Lol.N(Lol.V(Lol.V(y.j, "gameConfig"), "queueId")) == q) return Lol.Est("ok"); if (!Lol.B(Lol.V(y.j, "localMember"), "isLeader")) return Lol.Est("lider");
        if (Lol.L(Lol.V(y.j, "members")).Count() > Lol.N(Lol.V(m, "m"))) return Lol.Est("muchos"); } }
      var r = Lol.Pedir(c, "POST", "/lol-lobby/v2/lobby", new Mapa { { "queueId", q } }); return Si(Bien(r), "ok", "no");
    }
    static readonly string[] LINEAS = { "TOP", "JUNGLE", "MIDDLE", "BOTTOM", "UTILITY", "FILL" };
    static Mapa Lineas(string[] c, string a, string b) {
      a = (a ?? "").ToUpperInvariant(); b = (b ?? "").ToUpperInvariant(); if (!LINEAS.Contains(a) || b != "" && !LINEAS.Contains(b) || a == b) return Lol.Est("error"); if (a == "FILL" || b == "") b = "UNSELECTED"; if (Fase(c) != "Lobby") return Lol.Est("tarde");
      var m = new Mapa { { "firstPreference", a }, { "secondPreference", b } }; if (Bien(Lol.Pedir(c, "PUT", "/lol-lobby/v2/lobby/members/localMember/position-preferences", m))) return Lol.Est("ok");
      return Si(Bien(Lol.Pedir(c, "PUT", "/lol-lobby/v1/lobby/members/localMember/position-preferences", m)), "ok", "no");
    }
    /* ---------- invitar ---------- */
    /* de quién es cada invitación y cada lugar de la sala, por su dirección en la lista de amigos. Solo en memoria */
    static readonly Dictionary<string, string> amigoDe = new Dictionary<string, string>();
    static string IdDe(object o, string p, string s) { string id; lock (amigoDe) return amigoDe.TryGetValue("p" + Lol.T(o, p), out id) || amigoDe.TryGetValue("s" + Lol.N(Lol.V(o, s)), out id) ? id : ""; }
    static bool PuedeInv(object yo) { return Lol.B(yo, "allowedInviteOthers") || Lol.B(yo, "isLeader"); }
    /* las invitaciones de esta sala: la última de cada persona, y cómo va */
    static object[] Invitados(string[] c) {
      var r = Lol.Pedir(c, "GET", "/lol-lobby/v2/lobby/invitations"); if (!Bien(r) || r.j is string) return new object[0];
      return Lol.L(r.j).OrderBy(x => D(x, "timestamp")).GroupBy(x => Lol.T(x, "toPuuid") != "" ? Lol.T(x, "toPuuid") : Lol.T(x, "toSummonerId")).Select(g => g.Last()).Take(30)
        .Select(x => { var n = Nombre(c, Lol.T(x, "toPuuid")); return (object)new Mapa { { "id", IdDe(x, "toPuuid", "toSummonerId") }, { "n", n != "" ? n : Lol.T(x, "toSummonerName") }, { "e", Lol.T(x, "state") } }; }).ToArray();
    }
    /* con LoL abierto en la PC: desde el celular o en otro juego de Riot no puede entrar a la sala */
    static bool EnLol(object x) { var e = Lol.T(x, "availability"); var p = Lol.T(x, "product"); return (e == "chat" || e == "away" || e == "dnd") && (p == "" || p == "league_of_legends"); }
    static readonly Queue<DateTime> invitados = new Queue<DateTime>();
    /* una persona por toque, solo de la lista de amigos, y diez cada treinta segundos como mucho */
    static Mapa Invita(string[] c, string id) {
      if (Fase(c) != "Lobby") return Lol.Est("tarde"); var y = Lol.Pedir(c, "GET", "/lol-lobby/v2/lobby"); if (!Bien(y)) return Lol.Est("tarde"); if (!PuedeInv(Lol.V(y.j, "localMember"))) return Lol.Est("permiso");
      var l = DeLista(c); var a = l == null ? null : l.FirstOrDefault(x => Lol.T(x, "id") == id); if (a == null) return Lol.Est("no"); if (!EnLol(a)) return Lol.Est("fuera"); var ms = Lol.L(Lol.V(y.j, "members")).ToList(); var max = Lol.N(Lol.V(Lol.V(y.j, "gameConfig"), "maxLobbySize"));
      if (ms.Any(m => IdDe(m, "puuid", "summonerId") == id)) return Lol.Est("ya"); if (max > 0 && ms.Count >= max) return Lol.Est("lleno"); if (Invitados(c).Any(x => Lol.T(x, "id") == id && Lol.T(x, "e") == "Pending")) return Lol.Est("ok");
      while (invitados.Count > 0 && (DateTime.UtcNow - invitados.Peek()).TotalSeconds > 30) invitados.Dequeue(); if (invitados.Count >= 10) return Lol.Est("despacio"); invitados.Enqueue(DateTime.UtcNow);
      var r = Lol.Pedir(c, "POST", "/lol-lobby/v2/lobby/invitations", new object[] { new Mapa { { "toSummonerId", Lol.N(Lol.V(a, "summonerId")) }, { "toPuuid", Lol.T(a, "puuid") } } });
      return Si(Bien(r) && !(r.j is string) && !Lol.L(r.j).Any(x => Lol.T(x, "state") == "Error"), "ok", "no");
    }
    static Mapa Buscar(string[] c) {
      if (Fase(c) != "Lobby") return Lol.Est("tarde"); var y = Lol.Pedir(c, "GET", "/lol-lobby/v2/lobby"); if (!Bien(y)) return Lol.Est("tarde"); var yo = Lol.V(y.j, "localMember"); if (Lol.B(Lol.V(y.j, "gameConfig"), "isCustom")) return Lol.Est("perso"); if (!Lol.B(yo, "isLeader")) return Lol.Est("lider");
      if (Lol.B(Lol.V(y.j, "gameConfig"), "showPositionSelector") && (Linea(yo, "firstPositionPreference") == "" || Linea(yo, "firstPositionPreference") != "fill" && Linea(yo, "secondPositionPreference") == "")) return Lol.Est("lineas");
      return Si(Bien(Lol.Pedir(c, "POST", "/lol-lobby/v2/lobby/matchmaking/search")), "ok", "no"); // si LoL no deja, el porqué sale en «pena»
    }

    /* ---------- el chat de la sala y el de la selección ---------- */
    static string yoK = "", yoId = "";
    static string Yo(string[] c) { if (yoK != c[1] || yoId == "") { yoId = Lol.T(Lol.Pedir(c, "GET", "/lol-chat/v1/me").j, "id"); yoK = c[1]; } return yoId; }
    /* LoL tiene una sala de chat antes de la partida y otra en la selección. Se reconocen por su dirección o por su tipo */
    static string SalaDe(string[] c, bool sel) {
      var r = Lol.Pedir(c, "GET", "/lol-chat/v1/conversations"); if (!Bien(r)) return "";
      return Lol.L(r.j).Where(x => Lol.T(x, "id").Contains(sel ? "champ-select" : "pre-game") || Lol.T(x, "type") == (sel ? "championSelect" : "customGame")).Select(x => Lol.T(x, "id")).FirstOrDefault() ?? "";
    }
    /* quién escribió: LoL manda el puuid y deja en 0 el número de invocador, que solo viene en versiones viejas */
    static bool Igual(object m, string a, object q, string b) { var x = Lol.T(m, a); return x != "" && x != "0" && x == Lol.T(q, b); }
    /* x: la sala o la selección. En la selección el nombre solo va si LoL lo enseña; si no, va la casilla, y el celular dice «Tu jungla» */
    static Mapa ChatDe(string[] c, bool sel, object x) {
      var id = SalaDe(c, sel); if (id == "") return null; var r = Lol.Pedir(c, "GET", "/lol-chat/v1/conversations/" + Uri.EscapeDataString(id) + "/messages"); var yo = Yo(c);
      var ms = Lol.L(Lol.V(x, sel ? "myTeam" : "members")).ToList(); long miC = sel ? Lol.N(Lol.V(x, "localPlayerCellId")) : -1; var miP = Lol.T(Lol.V(x, "localMember"), "puuid");
      var l = (Bien(r) ? Lol.L(r.j).ToList() : new List<object>()).Where(m => { var t = Lol.T(m, "type"); return (t == "groupchat" || t == "chat") && Lol.T(m, "body") != ""; }).Select(m => {
        var de = ms.FirstOrDefault(q => Igual(m, "fromPuuid", q, "puuid") || Igual(m, "fromObfuscatedPuuid", q, "obfuscatedPuuid") || Igual(m, "fromSummonerId", q, "summonerId") || Igual(m, "fromObfuscatedSummonerId", q, "obfuscatedSummonerId"));
        bool mio = yo != "" && Lol.T(m, "fromId") == yo || de != null && (sel ? Lol.N(Lol.V(de, "cellId")) == miC : Lol.T(de, "puuid") == miP); var v = Lol.T(de, "nameVisibilityType").ToUpperInvariant(); var t = Lol.T(m, "body");
        return (object)new Mapa { { "yo", mio }, { "x", t.Length > 600 ? t.Substring(0, 600) : t }, { "i", sel && de != null ? Lol.N(Lol.V(de, "cellId")) : -1 }, { "n", mio ? "" : !sel ? Nombre(c, Lol.T(m, "fromPuuid") != "" ? Lol.T(m, "fromPuuid") : Lol.T(de, "puuid")) : de == null ? "" : v == "VISIBLE" || v == "UNHIDDEN" ? Lol.T(de, "gameName") : "" } }; }).ToList();
      return new Mapa { { "t", sel ? "sel" : "sala" }, { "id", (uint)id.GetHashCode() }, { "o", l.Count(m => !Lol.B(m, "yo")) }, { "l", l.Skip(Math.Max(0, l.Count - 30)).ToArray() } };
    }
    static Mapa EscribeSala(string[] c, string x) {
      x = (x ?? "").Trim(); if (x == "" || x.Length > 500) return Lol.Est("error"); if (!Turnos()) return Lol.Est("despacio"); var f = Fase(c); bool sel = f == "ChampSelect"; if (!sel && f != "Lobby" && f != "Matchmaking" && f != "ReadyCheck") return Lol.Est("tarde");
      var id = SalaDe(c, sel); if (id == "") return Lol.Est("no"); escritos.Enqueue(DateTime.UtcNow); var ruta = "/lol-chat/v1/conversations/" + Uri.EscapeDataString(id) + "/messages"; var r = Lol.Pedir(c, "POST", ruta, new Mapa { { "body", x }, { "type", "groupchat" } });
      if (r.cod >= 400 && r.cod < 500) r = Lol.Pedir(c, "POST", ruta, new Mapa { { "body", x }, { "type", "chat" } }); return Si(Bien(r), "ok", "no");
    }
    /* ocho mensajes cada veinte segundos, como mucho */
    static bool Turnos() { while (escritos.Count > 0 && (DateTime.UtcNow - escritos.Peek()).TotalSeconds > 20) escritos.Dequeue(); return escritos.Count < 8; }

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
      var r = Lol.Pedir(c, "GET", SESION); if (!Bien(r)) return Lol.Est("tarde");
      var l = Acciones(r.j, Lol.N(Lol.V(r.j, "localPlayerCellId"))); var a = Turno(l);
      if (a != null && Lol.T(a, "type") != tipo) a = null;
      // un segundo toque cuando ya quedó hecho no es un fallo
      if (a == null && fija && l.Any(q => Lol.T(q, "type") == tipo && Hecha(q, camp))) return Lol.Est("ok");
      if (a == null && (fija || tipo == "ban")) return Lol.Est("tarde");
      if (a == null) a = l.FirstOrDefault(q => Lol.T(q, "type") == "pick" && !Lol.B(q, "completed")); if (a == null) return Lol.Est("tarde");
      long id = Lol.N(Lol.V(a, "id")); var ruta = SESION + "/actions/" + id;
      if (Lol.N(Lol.V(a, "championId")) != camp) {
        var m = Lol.Pedir(c, "PATCH", ruta, new Mapa { { "championId", camp } }); if (!Bien(m)) return Porque(c, tipo, camp, id, "marcar", m);
        // LoL contesta antes de cambiar su estado: bloquear sin esperar bloquearía lo que había marcado antes
        if (fija && !Espera(c, id, q => Lol.N(Lol.V(q, "championId")) == camp)) return Porque(c, tipo, camp, id, "marcar, no cambió", m);
      }
      if (!fija) return Lol.Est("ok");
      var y = Lol.Pedir(c, "POST", ruta + "/complete");
      // vale lo que quede en LoL, no lo que conteste: tarda un momento en reflejarlo
      return Espera(c, id, q => Hecha(q, camp), Bien(y) ? 3000 : 600) ? Lol.Est("ok") : Porque(c, tipo, camp, id, "fijar", y);
    }
    const string SESION = "/lol-champ-select/v1/session";
    static bool Hecha(object a, long camp) { return Lol.B(a, "completed") && Lol.N(Lol.V(a, "championId")) == camp; }
    static object Accion(object s, long id) { return Lol.L(Lol.V(s, "actions")).SelectMany(Lol.L).FirstOrDefault(q => Lol.N(Lol.V(q, "id")) == id); }
    static bool Espera(string[] c, long id, Func<object, bool> va, int ms = 1500) {
      for (var fin = DateTime.UtcNow.AddMilliseconds(ms); ; ) {
        var r = Lol.Pedir(c, "GET", SESION); if (Bien(r) && va(Accion(r.j, id))) return true;
        if (r.cod == 404 || DateTime.UtcNow > fin) return false; System.Threading.Thread.Sleep(70);
      }
    }
    /* por qué no se pudo, según lo que enseña LoL. En la PC queda anotado lo que contestó, sin nombres */
    static Mapa Porque(string[] c, string tipo, long camp, long id, string paso, Lol.Resp x) {
      var t = Lol.T(x.j, "message"); Registro.Di("celular: " + tipo + ", " + paso + ", campeón " + camp + ", LoL contestó " + x.cod + (t == "" ? "" : " " + t.Substring(0, Math.Min(160, t.Length))));
      var r = Lol.Pedir(c, "GET", SESION); if (!Bien(r)) return Lol.Est("tarde"); var todas = Lol.L(Lol.V(r.j, "actions")).SelectMany(Lol.L).ToList();
      var a = Accion(r.j, id); if (a == null || Lol.B(a, "completed")) return Lol.Est("tarde");
      if (todas.Any(q => Lol.T(q, "type") == "ban" && Hecha(q, camp)) || Lol.L(Lol.V(Lol.V(r.j, "bans"), "myTeamBans")).Concat(Lol.L(Lol.V(Lol.V(r.j, "bans"), "theirTeamBans"))).Any(q => Lol.N(q) == camp)) return Lol.Est("baneado");
      if (todas.Any(q => Lol.T(q, "type") == "pick" && Hecha(q, camp))) return Lol.Est("elegido");
      if (tipo == "ban" && Lol.B(r.j, "disallowBanningTeammateHoveredChampions") && Lol.L(Lol.V(r.j, "myTeam")).Any(m => Lol.N(Lol.V(m, "championPickIntent")) == camp)) return Lol.Est("lo-quieren");
      if (tipo == "pick") { var p = Lol.Pedir(c, "GET", "/lol-champ-select/v1/pickable-champion-ids"); if (Bien(p) && Lol.L(p.j).Any() && !Lol.L(p.j).Any(q => Lol.N(q) == camp)) return Lol.Est("no-tienes"); }
      return Lol.Est("no");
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

    static List<object> DeLista(string[] c) {
      var r = Lol.Pedir(c, "GET", "/lol-chat/v1/friends"); if (!Bien(r)) return null; var l = Lol.L(r.j).Where(x => Lol.T(x, "id") != "").ToList();
      lock (amigoDe) { amigoDe.Clear(); foreach (var x in l) { var p = Lol.T(x, "puuid"); var n = Lol.N(Lol.V(x, "summonerId")); if (p != "") amigoDe["p" + p] = Lol.T(x, "id"); if (n > 0) amigoDe["s" + n] = Lol.T(x, "id"); } } return l;
    }
    static Mapa Amigos(string[] c) {
      var l = DeLista(c); if (l == null) return Lol.Est("error"); var sin = new Dictionary<string, long>();
      foreach (var v in Lol.L(Lol.Pedir(c, "GET", "/lol-chat/v1/conversations").j)) sin[Lol.T(v, "id")] = Lol.N(Lol.V(v, "unreadMessageCount"));
      Func<string, int> ord = q => q == "chat" ? 0 : q == "dnd" ? 1 : q == "away" ? 2 : q == "mobile" ? 3 : 4;
      var s = Lol.Est("ok"); s["l"] = l.Select(x => { long k; sin.TryGetValue(Lol.T(x, "id"), out k); var n = Lol.T(x, "gameName"); return new Mapa { { "id", Lol.T(x, "id") }, { "n", n != "" ? n : Lol.T(x, "name") }, { "e", Lol.T(x, "availability") }, { "s", k }, { "inv", EnLol(x) }, { "g", Lol.T(Lol.V(x, "lol"), "gameStatus") } }; })
        .OrderByDescending(x => (long)x["s"] > 0).ThenBy(x => ord((string)x["e"])).ThenBy(x => (string)x["n"], StringComparer.CurrentCultureIgnoreCase).Take(300).ToArray(); return s;
    }
    static Mapa Chat(string[] c, string id) {
      var l = DeLista(c); if (l == null || !l.Any(x => Lol.T(x, "id") == id)) return Lol.Est("no"); var yo = Lol.T(Lol.Pedir(c, "GET", "/lol-chat/v1/me").j, "id");
      var r = Lol.Pedir(c, "GET", "/lol-chat/v1/conversations/" + Uri.EscapeDataString(id) + "/messages"); var s = Lol.Est("ok");
      var m = Bien(r) ? Lol.L(r.j).Where(x => Lol.T(x, "type") == "chat").ToList() : new List<object>();
      s["l"] = m.Skip(Math.Max(0, m.Count - 40)).Select(x => { var t = Lol.T(x, "body"); return (object)new Mapa { { "yo", Lol.T(x, "fromId") == yo }, { "x", t.Length > 600 ? t.Substring(0, 600) : t }, { "t", Lol.T(x, "timestamp") } }; }).ToArray(); return s;
    }
    static Mapa Escribe(string[] c, string id, string x) {
      x = (x ?? "").Trim(); if (x == "" || x.Length > 500) return Lol.Est("error"); if (!Turnos()) return Lol.Est("despacio");
      var l = DeLista(c); if (l == null || !l.Any(y => Lol.T(y, "id") == id)) return Lol.Est("no"); escritos.Enqueue(DateTime.UtcNow);
      var ruta = "/lol-chat/v1/conversations/" + Uri.EscapeDataString(id) + "/messages"; var m = new Mapa { { "body", x }, { "type", "chat" } }; var r = Lol.Pedir(c, "POST", ruta, m);
      if (r.cod == 404 || r.cod == 400) { Lol.Pedir(c, "POST", "/lol-chat/v1/conversations", new Mapa { { "id", id }, { "type", "chat" } }); r = Lol.Pedir(c, "POST", ruta, m); } // todavía no había conversación abierta
      return Si(Bien(r), "ok", "no");
    }
  }
}
