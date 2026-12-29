// Servidor del historial (Cloudflare Workers). Le pregunta a Riot por las partidas nuevas del equipo cuando alguien abre la página.
// La clave vive solo aquí, en el secreto RIOT_API_KEY. Solo consulta las cuentas de CUENTAS. Los nombres de los demás en las partidas recientes se quedan aquí: nunca se publican en el repositorio.
// Este archivo no se despliega: herramientas/armar-servidor.mjs lo une con js/ en worker.js.
const SITIO = 'https://drvolibear.github.io', SITIOS = [SITIO, 'https://quinteto.app'], DATOS = 'https://raw.githubusercontent.com/DrVolibear/centro-flex-lan/datos/', PUBLICADO = DATOS + 'partidas.json';
const ESPERA = 45e3, RONDA = 10 * 6e4, LOTE = 12; // entre consultas a Riot, vuelta sin visitas y partidas por vuelta
const dormir = ms => new Promise(s => setTimeout(s, ms)), nombre = c => NOMBRES[String(c).toLowerCase()] || c;
class Riot extends Error { constructor(st, seg, dice = '') { super('Riot HTTP ' + st + (dice && ': ' + dice)); this.st = st; this.seg = seg; } }

/* lo que se ve de cada uno en la partida: campeón, K/D/A, nombre, etiqueta, hechizos, runas, racha de bajas y primera sangre */
const quienes = (m, at, d) => ({at, d, x: m.info.participants.map(x => { const e = x.perks?.styles || []; return [nombre(x.championName), [x.kills, x.deaths, x.assists].join('/'), recto(x.riotIdGameName || '', 16), recto(x.riotIdTagline || '', 5), x.summoner1Id || 0, x.summoner2Id || 0, e[0]?.selections?.[0]?.perk || 0, e[1]?.style || 0, x.largestMultiKill || 0, x.firstBloodKill ? 1 : 0]; })});
/* las cuentas del equipo salen de la base compartida, donde el equipo las edita; si no responde, se sigue con las que había */
let plAt = 0;
async function alDiaPlantel(env) { if (Date.now() - plAt < 6e4) return; const l = await trae(env.PLANTEL); if (l) { ponCuentas(cuentas(l)); plAt = Date.now(); } }
const FABRICA = new Set(DE_FABRICA.flatMap(x => x.c));
/* una sola copia para todos: por eso muchas visitas a la vez hacen una sola consulta */
export class Historial {
  constructor(estado, env) {
    this.s = estado.storage; this.env = env; this.va = null;
    estado.blockConcurrencyWhile(async () => { this.e = {rev: 0, ult: 0, bloq: 0, aviso: '', quien: {}, g: {}, vistos: [], cola: [], tl: [], base: 0, rk: {}, pp: [], pl: [], cta: {}, nx: {}, nq: [], cam: {}, no: {}, ma: {}, sp: null, ...await this.s.get('e')}; if (this.e.aviso === 'clave') this.e.bloq = this.e.ult = 0; }); // al cambiar la clave se prueba enseguida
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
      await alDiaPlantel(this.env); const hay = new Map(CUENTAS.map(([p, n, t]) => [n + '#' + t, p]));
      if (plAt) { for (const k of Object.keys(e.quien)) if (!hay.has(k)) { delete e.quien[k]; e.rev++; } else e.quien[k][1] = hay.get(k); for (const m of [e.no, e.cam, e.ma]) for (const k of Object.keys(m)) if (!hay.has(k)) delete m[k]; }
      for (const [p, n, t] of CUENTAS) if (!e.quien[n + '#' + t] && !(Date.now() - e.no[n + '#' + t] < 36e5)) try { e.quien[n + '#' + t] = [(await this.pedir(`/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(n)}/${encodeURIComponent(t)}`)).puuid, p]; delete e.no[n + '#' + t]; e.rev++; } catch (x) { if (x.st !== 404) throw x; e.no[n + '#' + t] = Date.now(); e.rev++; console.log('cuenta no encontrada'); }
      const ids = new Set();
      for (const [k, [u]] of Object.entries(e.quien)) try { for (const i of await this.pedir(`/lol/match/v5/matches/by-puuid/${u}/ids?start=0&count=20`)) ids.add(i); } catch (x) { if (x.st !== 400) throw x; delete e.quien[k]; } // 400: con otra clave cambian los identificadores
      const ya = new Set([...e.vistos, ...e.cola, ...Object.values(e.g).map(g => g.m)]);
      e.nq = [...ids].filter(i => !e.nx[i]).sort((a, b) => b.split('_')[1] - a.split('_')[1]);
      e.cola = [...e.cola, ...[...ids].filter(i => !ya.has(i))].sort((a, b) => b.split('_')[1] - a.split('_')[1]).slice(0, 150);
      await this.partidas();
      await this.rangos(); await this.campeones(); await this.maestria(); await this.caos();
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
  /* las cuentas que agregó el equipo no están en la lectura diaria: sus campeones de clasificatoria se le piden a OP.GG una vez al día, de a una por vuelta */
  async campeones() {
    const e = this.e, k = Object.keys(e.quien).find(k => !FABRICA.has(k) && !(Date.now() - (e.cam[k]?.at || 0) < (e.cam[k]?.c ? 864e5 : 18e5))); if (!k) return;
    try {
      const [name, args] = pidePerfil(...k.split('#')), r = await fetch(this.env.OPGG || 'https://mcp-api.op.gg/mcp', {method: 'POST', signal: AbortSignal.timeout(12e3), headers: {'content-type': 'application/json', accept: 'application/json, text/event-stream'}, body: JSON.stringify({jsonrpc: '2.0', id: 1, method: 'tools/call', params: {name, arguments: args}})});
      if (!r.ok) throw Error('HTTP ' + r.status); const x = perfilOP(await r.text()); e.cam[k] = {at: Date.now(), ...x}; e.rev++;
    } catch (x) { e.cam[k] = {...e.cam[k], at: Date.now() - (e.cam[k]?.c ? 864e5 - 18e5 : 0)}; console.log('campeones: ' + x.message); }
  }
  /* maestría de cada cuenta del equipo: una vez al día, de a dos por vuelta. De paso, una vez al día, si la clave deja ver partidas en vivo (404: sí deja, pero no está jugando) */
  async maestria() {
    const e = this.e, t = Date.now(), Q = Object.entries(e.quien);
    for (const [k, [u]] of Q.filter(([k]) => !(t - (e.ma[k]?.at || 0) < 864e5)).slice(0, 2)) try { const l = maestrias(await this.pedir('/lol/champion-mastery/v4/champion-masteries/by-puuid/' + u, 'la1')).slice(0, 80); if (JSON.stringify(l) !== JSON.stringify(e.ma[k]?.l)) e.rev++; e.ma[k] = {at: t, l}; e.maMal = ''; }
      catch (x) { if (x.st === 429) return; e.ma[k] = {...e.ma[k], at: t - 864e5 + 18e5}; e.maMal = x.st ? x.message : 'sin respuesta'; console.log('maestría: ' + x.message); }
    if (Q.length && !(t - (e.sp?.[0] || 0) < 864e5)) try { await this.pedir('/lol/spectator/v5/active-games/by-summoner/' + Q[0][1][0], 'la1'); e.sp = [t, 'sí']; } catch (x) { if (x.st !== 429) e.sp = [t, x.st === 404 ? 'sí' : x.st ? x.message : 'sin respuesta']; }
  }
  /* cuáles cuentas del equipo están en partida ahora. No se guarda: queda en memoria un minuto y medio para todas las visitas */
  async vivos() {
    const e = this.e, l = [], t = Date.now(); let mal = 0;
    await Promise.all(Object.entries(e.quien).map(async ([k, [u, p]]) => { try { const v = partidaViva(await this.pedir('/lol/spectator/v5/active-games/by-summoner/' + u, 'la1'), u), x = v?.p.find(z => z.yo); if (x) l.push({k, p, c: x.c, q: v.q, ini: v.ini, g: v.g}); } catch (x) { if (x.st !== 404) mal++; } }));
    return {v: 1, at: t, l, mal};
  }
  /* una vez por semana: si Riot entrega las partidas de ARAM: Caos y si vienen con sus aumentos. Se pregunta por el equipo y, de control, por quienes salieron en su último ARAM. Va en pasos de pocas consultas, uno por vuelta, por el tope de Cloudflare. Solo se guardan cantidades, nada de quién juega */
  async caos() {
    const e = this.e, t = Date.now(), C = e.cp?.v === 3 ? e.cp : null, mios = Object.values(e.quien).map(x => x[0]); if (!mios.length || C?.fin && t - C.at < 7 * 864e5 || C?.sig > t) return;
    const c = !C || C.fin ? {v: 3, paso: 0, n: 0, aram: 0} : C, ids = (u, q, n) => this.pedir(`/lol/match/v5/matches/by-puuid/${u}/ids?queue=${q}&start=0&count=${n}`), ult = l => [...l].sort((a, b) => b.split('_')[1] - a.split('_')[1])[0], ver = i => this.pedir('/lol/match/v5/matches/' + i), otros = async () => (await ver(c.ar)).metadata.participants.filter(u => !mios.includes(u)), acaba = () => { delete c.ar; delete c.ca; delete c.sig; c.fin = 1; c.at = t; };
    e.cp = c;
    try {
      if (c.paso === 0) { const l = new Set(); for (const u of mios) for (const i of await ids(u, 2400, 100)) l.add(i); c.n = l.size; if (l.size) c.ca = ult(l); c.paso = l.size ? 4 : 1; }
      else if (c.paso === 1) { const l = new Set(); for (const u of mios) for (const i of await ids(u, 450, 100)) l.add(i); c.aram = l.size; if (l.size) { c.ar = ult(l); c.paso = 2; } else acaba(); }
      else if (c.paso === 2) { const o = (await otros()).slice(0, 9), l = new Set(); c.otros = o.length; c.con = 0; for (const u of o) { const x = await ids(u, 2400, 20); c.con += +!!x.length; x.forEach(i => l.add(i)); } if (l.size) { c.ca = ult(l); c.paso = 4; } else c.paso = 3; }
      else if (c.paso === 3) { const o = (await otros()).slice(0, 2), l = new Set(); for (const q of [2401, 2403, 2405, 2450, 3240, 3270, 3280]) for (const u of o) for (const i of await ids(u, q, 5)) { l.add(i); (c.cola ||= {})[q] = (c.cola[q] || 0) + 1; } if (l.size) { c.ca = ult(l); c.paso = 4; } else acaba(); }
      else { const {info: i} = await ver(c.ca), A = i.participants.map(x => Object.keys(x).filter(k => /^playerAugment\d+$/.test(k)).map(k => x[k]).filter(Boolean)); Object.assign(c, {q: i.queueId, modo: i.gameMode, ver: i.gameVersion, dia: i.gameCreation, j: i.participants.length, au: A.filter(x => x.length).length, ej: A.flat().slice(0, 12)}); acaba(); }
      delete c.mal;
    } catch (x) { if (x.st === 429) throw x; c.sig = t + 6e5; c.mal = String(x.message).slice(0, 80); console.log('caos: ' + x.message); }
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
        const [at, g] = convertir(m, P, nombre); e.g[at] = g; e.nx[id] = quienes(m, at, g.d); this.avisa(m); nuevas++; fuera();
        e.cta[at] = Object.entries(e.quien).map(([k, [u]]) => [k, m.info.participants.find(x => x.puuid === u)]).filter(x => x[1]).map(([k, x]) => [k, x.win ? 1 : 0]);
        if (esEquipo(abrir(at, g))) e.tl.push({id, at, n: 0, l: m.info.participants.map((x, n) => [x.teamId, x.teamPosition, x.participantId || n + 1])});
      } catch (x) { if (x.st === 404 || !x.st && x.name !== 'TimeoutError' && !(x instanceof TypeError)) { e.vistos.push(id); e.cola = e.cola.filter(y => y !== id); console.log(id + ': ' + x.message); } else falla = x; }
    }));
    if (nuevas) { const R = recortar(e.g); for (const [at, g] of Object.entries(e.g)) if (!R[at]) e.vistos.push(g.m); e.g = R; for (const at of Object.keys(e.cta)) if (!R[at]) delete e.cta[at]; this.unirPL(); e.rev++; }
    e.vistos = [...new Set(e.vistos)].sort((a, b) => b.split('_')[1] - a.split('_')[1]).slice(0, 600);
    if (falla) throw falla;
  }
  /* los jugadores de cada partida leída se pueden sugerir al buscar */
  avisa(m) { const Q = this.env.QUINTETO; if (Q) Q.get(Q.idFromName('prueba')).fetch(new Request('https://q/q/anota', {method: 'POST', headers: {'x-dentro': '1'}, body: JSON.stringify({l: [m.info.participants.map(({riotIdGameName, riotIdTagline, profileIcon, summonerLevel}) => ({riotIdGameName, riotIdTagline, profileIcon, summonerLevel}))]})})).catch(x => console.log('sugerencias: ' + x.message)); }
  /* nombres, hechizos y runas de las partidas recientes leídas antes de que se guardaran; de a poco para no gastar el límite de la clave */
  async nombres() {
    const e = this.e, lote = e.nq.filter(i => !e.nx[i]).slice(0, 3); let n = 0;
    try { await Promise.all(lote.map(async id => { try { const m = await this.pedir('/lol/match/v5/matches/' + id); e.nx[id] = m.info?.participants?.length === 10 ? (this.avisa(m), quienes(m, ...(([at, g]) => [at, g.d])(convertir(m, {}, nombre)))) : {at: 0, d: 0, x: []}; n++; } catch (x) { if (x.st === 429 || !x.st) throw x; e.nx[id] = {at: 0, d: 0, x: []}; } })); }
    catch (x) { e.bloq = Date.now() + Math.min(600, x.seg || 60) * 1000; console.log('nombres: ' + x.message); }
    e.nq = e.nq.filter(i => !e.nx[i]); e.nx = Object.fromEntries(Object.entries(e.nx).sort((a, b) => b[0].split('_')[1] - a[0].split('_')[1]).slice(0, 260)); if (n) e.rev++; await this.guardar();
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
  async programar() { const e = this.e, p = e.cola.length || e.tl.length; const q = !p && e.nq.length; await this.s.setAlarm(Math.max(Date.now() + (p ? 1500 : q ? 15e3 : RONDA), p || q ? e.bloq + 500 : 0)); }
  turno(f) { return this.va ??= f().finally(async () => { this.va = null; await this.programar(); }); }
  async alarm() {
    if (Date.now() < this.e.bloq) return this.programar();
    await this.turno(() => this.e.tl.length ? this.minutos() : this.e.cola.length ? this.cuidar(() => this.partidas()) : this.e.nq.length && Date.now() - this.e.ult < RONDA ? this.nombres() : this.leer());
  }
  async fetch(req) {
    const t = Date.now();
    if (new URL(req.url).pathname === '/vivos') { if (!(t - (this.vv?.at || 0) < 9e4)) this.vv = {at: t, r: t < this.e.bloq ? Promise.resolve({v: 1, at: t, l: [], mal: 1}) : this.vivos()}; return Response.json(await this.vv.r); }
    if (this.va || t - this.e.ult > ESPERA && t > this.e.bloq) await Promise.race([this.va || this.turno(() => this.leer()), dormir(9000)]).catch(x => console.log(x.message));
    const e = this.e, igual = new URL(req.url).searchParams.get('rev') === String(e.rev);
    return Response.json({v: 1, de: 'riot', rev: e.rev, at: e.ult, aviso: e.aviso, causa: e.causa || '', faltan: e.cola.length, ...(igual ? {igual: 1} : {g: e.g, pl: e.pl, pld: e.pld || 0, nx: Object.values(e.nx).filter(x => x.at), cam: e.cam, ma: Object.fromEntries(Object.entries(e.ma).filter(([, x]) => x.l).map(([k, x]) => [k, x.l])), ct: {si: Object.keys(e.quien), no: Object.keys(e.no)}}), plMal: e.plMal || '', maMal: e.maMal || '', enVivo: e.sp?.[1] || '', caos: e.cp ? {...e.cp, ar: undefined, ca: undefined} : null});
  }
}
export default {
  async fetch(req, env) {
    const h = {'access-control-allow-origin': env.SITIO || (SITIOS.includes(req.headers.get('origin')) ? req.headers.get('origin') : SITIO), vary: 'origin', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff'}, u = new URL(req.url);
    if (u.pathname.startsWith('/q/')) return puertaQ(req, env, h);
    const cel = u.pathname.match(/^\/cel\/([a-z0-9]{20})$/); if (cel) return puertaCel(req, env, cel[1]);
    const si = u.pathname.match(/^\/cel\/([a-z0-9]{20})\/si$/); if (si) return siCel(req, env, si[1], h);
    if (req.method !== 'GET') return new Response(null, {status: 405, headers: h});
    if (u.pathname === '/') return new Response('Servidor de Quinteto: funcionando. Versión 20261229c.', {headers: h});
    // los datos de cada día, por quinteto.app: nadie los baja de GitHub. Si el robot no contesta, la página usa su copia
    const dia = u.pathname.match(/^\/vivo\/((?:partidas|builds|caos|arena|tier|tft)\.json)$/);
    if (dia) try { const r = await fetch(DATOS + dia[1], {cf: {cacheTtl: 300, cacheEverything: true}, signal: AbortSignal.timeout(9e3)}); if (!r.ok) throw Error('datos HTTP ' + r.status); const et = (r.headers.get('etag') || '').replace(/^W\//, ''), c = {...h, 'cache-control': 'public, max-age=300', ...(et && {etag: 'W/' + et})}; if (et && (req.headers.get('if-none-match') || '').includes(et)) { r.body?.cancel(); return new Response(null, {status: 304, headers: c}); } /* si no cambió, no se manda otra vez */ return new Response(r.body, {headers: {...c, 'content-type': 'application/json; charset=utf-8'}}); } catch (x) { console.log(x.message); return new Response(null, {status: 502, headers: h}); }
    if (u.pathname !== '/partidas' && u.pathname !== '/vivos') return new Response(null, {status: 404, headers: h});
    try { const r = await env.HISTORIAL.get(env.HISTORIAL.idFromName('equipo')).fetch(req); return new Response(r.body, {status: r.status, headers: {...h, 'content-type': 'application/json; charset=utf-8'}}); }
    catch (x) { console.log(x.message); return Response.json({v: 1, aviso: 'servidor'}, {status: 503, headers: h}); }
  },
};
