// Servidor del historial (Cloudflare Workers). Le pregunta a Riot por las partidas nuevas del equipo cuando alguien abre la página.
// La clave vive solo aquí, en el secreto RIOT_API_KEY. Solo consulta las cuentas de CUENTAS y no guarda nombres de los demás jugadores.
// Este archivo no se despliega: herramientas/armar-servidor.mjs lo une con js/ en worker.js.
const SITIO = 'https://drvolibear.github.io', PUBLICADO = 'https://raw.githubusercontent.com/DrVolibear/centro-flex-lan/datos/partidas.json';
const ESPERA = 45e3, RONDA = 10 * 6e4, LOTE = 12; // entre consultas a Riot, vuelta sin visitas y partidas por vuelta
const dormir = ms => new Promise(s => setTimeout(s, ms)), nombre = c => NOMBRES[String(c).toLowerCase()] || c;
class Riot extends Error { constructor(st, seg, dice = '') { super('Riot HTTP ' + st + (dice && ': ' + dice)); this.st = st; this.seg = seg; } }

/* una sola copia para todos: por eso muchas visitas a la vez hacen una sola consulta */
export class Historial {
  constructor(estado, env) {
    this.s = estado.storage; this.env = env; this.va = null;
    estado.blockConcurrencyWhile(async () => { this.e = {rev: 0, ult: 0, bloq: 0, aviso: '', quien: {}, g: {}, vistos: [], cola: [], tl: [], base: 0, rk: {}, pp: [], pl: [], cta: {}, ...await this.s.get('e')}; if (this.e.aviso === 'clave') this.e.bloq = this.e.ult = 0; }); // al cambiar la clave se prueba enseguida
  }
  guardar() { return this.s.put('e', this.e); }
  async pedir(ruta, casa = 'americas') {
    const r = await fetch((this.env.RIOT_BASE || `https://${casa}.api.riotgames.com`) + ruta, {headers: {'X-Riot-Token': (this.env.RIOT_API_KEY || '').trim()}, signal: AbortSignal.timeout(15e3)});
    if (r.ok) return r.json();
    const dice = await r.text().then(t => { try { return JSON.parse(t).status.message; } catch { return /cloudflare|<html/i.test(t) ? 'página de bloqueo' : ''; } }, () => '');
    throw new Riot(r.status, +r.headers.get('retry-after') || 0, String(dice || '').replace(/RGAPI\S*/g, '').slice(0, 60));
  }
  /* corre f y anota por qué falló; solo estos errores detienen la vuelta */
  async cuidar(f) {
    try { await f(); this.e.aviso = this.e.causa = ''; } catch (x) {
      this.e.causa = (/^RGAPI-[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(this.env.RIOT_API_KEY.trim()) ? '' : 'La clave no tiene la forma completa. ') + (x.st ? x.message : 'sin respuesta');
      if (x.st === 401 || x.st === 403) { this.e.aviso = 'clave'; this.e.bloq = Date.now() + 5 * 6e4; }
      else if (x.st === 429) { this.e.aviso = 'limite'; this.e.bloq = Date.now() + Math.min(600, x.seg || 60) * 1000; }
      else { this.e.aviso = 'riot'; this.e.bloq = Date.now() + 2e4; }
      console.log('vuelta detenida: ' + x.message);
    }
    this.e.ult = Date.now(); await this.guardar();
  }
  async leer() {
    if (!(this.env.RIOT_API_KEY || '').trim()) { this.e.aviso = 'clave'; this.e.causa = 'no hay clave'; return; }
    await this.cuidar(async () => {
      const e = this.e;
      // lo ya publicado no se vuelve a pedir
      if (!e.base) try { const j = await (await fetch(this.env.PUBLICADO || PUBLICADO, {signal: AbortSignal.timeout(8e3)})).json(); e.vistos = [...new Set([...e.vistos, ...Object.values(j.g).map(g => g.m).filter(Boolean), ...(j.vistos || [])])]; e.base = 1; } catch (x) { console.log('sin publicado: ' + x.message); }
      for (const [p, n, t] of CUENTAS) if (!e.quien[n + '#' + t]) try { e.quien[n + '#' + t] = [(await this.pedir(`/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(n)}/${encodeURIComponent(t)}`)).puuid, p]; } catch (x) { if (x.st !== 404) throw x; console.log('cuenta no encontrada'); }
      const ids = new Set();
      for (const [k, [u]] of Object.entries(e.quien)) try { for (const i of await this.pedir(`/lol/match/v5/matches/by-puuid/${u}/ids?start=0&count=20`)) ids.add(i); } catch (x) { if (x.st !== 400) throw x; delete e.quien[k]; } // 400: con otra clave cambian los identificadores
      const ya = new Set([...e.vistos, ...e.cola, ...Object.values(e.g).map(g => g.m)]);
      e.cola = [...e.cola, ...[...ids].filter(i => !ya.has(i))].sort((a, b) => b.split('_')[1] - a.split('_')[1]).slice(0, 150);
      await this.partidas();
      await this.rangos();
    });
  }
  /* el rango de cada cuenta, para saber cuántos PL dio cada partida; si falla, el historial sigue igual */
  async rangos() {
    const e = this.e;
    try {
      await Promise.all(Object.entries(e.quien).map(async ([k, [u, p]]) => { const l = await this.pedir('/lol/league/v4/entries/by-puuid/' + u, 'la1'); anotar(e, k, p, l, Date.now()); }));
      e.plMal = ''; e.pld ??= Date.now();
    } catch (x) { if (x.st === 429) throw x; e.plMal = x.st ? x.message : 'sin respuesta'; console.log('rangos: ' + x.message); }
    if (this.unirPL()) e.rev++;
  }
  unirPL() {
    const e = this.e, l = Object.entries(e.g).flatMap(([at, g]) => g.r || !e.cta[at] ? [] : e.cta[at].map(([k, w]) => ({at: +at, q: g.q, k, w})));
    return unir(e, l, Date.now());
  }
  async partidas() {
    const e = this.e, P = Object.fromEntries(Object.values(e.quien)), lote = e.cola.slice(0, LOTE); let falla = null, nuevas = 0;
    for (let i = 0; i < lote.length && !falla; i += 4) await Promise.all(lote.slice(i, i + 4).map(async id => {
      try {
        const m = await this.pedir('/lol/match/v5/matches/' + id), fuera = () => { e.cola = e.cola.filter(x => x !== id); };
        if (m.info?.participants?.length !== 10) { e.vistos.push(id); return fuera(); }
        const [at, g] = convertir(m, P, nombre); e.g[at] = g; nuevas++; fuera();
        e.cta[at] = Object.entries(e.quien).map(([k, [u]]) => [k, m.info.participants.find(x => x.puuid === u)]).filter(x => x[1]).map(([k, x]) => [k, x.win ? 1 : 0]);
        if (esEquipo(abrir(at, g))) e.tl.push({id, at, n: 0, l: m.info.participants.map((x, n) => [x.teamId, x.teamPosition, x.participantId || n + 1])});
      } catch (x) { if (x.st === 404 || !x.st && x.name !== 'TimeoutError' && !(x instanceof TypeError)) { e.vistos.push(id); e.cola = e.cola.filter(y => y !== id); console.log(id + ': ' + x.message); } else falla = x; }
    }));
    if (nuevas) { const R = recortar(e.g); for (const [at, g] of Object.entries(e.g)) if (!R[at]) e.vistos.push(g.m); e.g = R; for (const at of Object.keys(e.cta)) if (!R[at]) delete e.cta[at]; this.unirPL(); e.rev++; }
    e.vistos = [...new Set(e.vistos)].sort((a, b) => b.split('_')[1] - a.split('_')[1]).slice(0, 600);
    if (falla) throw falla;
  }
  /* minuto a minuto de una partida; el intento se anota antes, por si es demasiado pesada y se corta */
  async minutos() {
    const e = this.e, t = e.tl[0]; if (++t.n > 3 || !e.g[t.at]) { e.tl.shift(); return this.guardar(); }
    await this.guardar();
    await this.cuidar(async () => {
      try { Object.assign(e.g[t.at], tiempo(await this.pedir(`/lol/match/v5/matches/${t.id}/timeline`), {info: {participants: t.l.map(([teamId, teamPosition, participantId]) => ({teamId, teamPosition, participantId}))}})); e.rev++; } catch (x) { if (x.st !== 404) throw x; }
      e.tl = e.tl.filter(x => x !== t);
    });
  }
  async programar() { const e = this.e, p = e.cola.length || e.tl.length; await this.s.setAlarm(Math.max(Date.now() + (p ? 1500 : RONDA), p ? e.bloq + 500 : 0)); }
  turno(f) { return this.va ??= f().finally(async () => { this.va = null; await this.programar(); }); }
  async alarm() {
    if (Date.now() < this.e.bloq) return this.programar();
    await this.turno(() => this.e.tl.length ? this.minutos() : this.e.cola.length ? this.cuidar(() => this.partidas()) : this.leer());
  }
  async fetch(req) {
    const t = Date.now();
    if (this.va || t - this.e.ult > ESPERA && t > this.e.bloq) await Promise.race([this.va || this.turno(() => this.leer()), dormir(9000)]).catch(x => console.log(x.message));
    const e = this.e, igual = new URL(req.url).searchParams.get('rev') === String(e.rev);
    return Response.json({v: 1, de: 'riot', rev: e.rev, at: e.ult, aviso: e.aviso, causa: e.causa || '', faltan: e.cola.length, ...(igual ? {igual: 1} : {g: e.g, pl: e.pl, pld: e.pld || 0}), plMal: e.plMal || ''});
  }
}
export default {
  async fetch(req, env) {
    const h = {'access-control-allow-origin': env.SITIO || SITIO, vary: 'origin', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff'}, u = new URL(req.url);
    if (u.pathname.startsWith('/q/')) return puertaQ(req, env, h);
    if (req.method !== 'GET') return new Response(null, {status: 405, headers: h});
    if (u.pathname === '/') return new Response('Historial de Centro de Flex LAN: funcionando.', {headers: h});
    if (u.pathname !== '/partidas') return new Response(null, {status: 404, headers: h});
    try { const r = await env.HISTORIAL.get(env.HISTORIAL.idFromName('equipo')).fetch(req); return new Response(r.body, {status: r.status, headers: {...h, 'content-type': 'application/json; charset=utf-8'}}); }
    catch (x) { console.log(x.message); return Response.json({v: 1, aviso: 'servidor'}, {status: 503, headers: h}); }
  },
};
