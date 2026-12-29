/* ---------- Quinteto: cuentas, perfiles y equipos (versión de prueba cerrada) ---------- */
// Se entra con el Riot ID de alguien de CUENTAS, con la invitación de un equipo o con un enlace de la beta. No hay contraseñas: cada cuenta tiene una llave que se guarda como huella.
const REGIONES = {la1: 'americas', la2: 'americas', na1: 'americas', br1: 'americas', euw1: 'europe', eun1: 'europe', tr1: 'europe', ru: 'europe', me1: 'europe', kr: 'asia', jp1: 'asia', oc1: 'sea', sg2: 'sea', tw2: 'sea', vn2: 'sea'};
const COLASQ = {todas: [''], solo: [420], flex: [440], recluta: [400], cinco: [710], aram: [450], caos: [2400]};
const TOPES = {cuentas: 25, equipos: 25, miembros: 10, drafts: 40, bans: 20, pases: 5, propias: 4}, FRESCO = 90e3, DIA = 864e5;
// Un Riot ID del equipo de la casa lo puede escribir cualquiera, porque la lista es pública: manejar los enlaces de la beta pide además una sesión de confianza, que es la abierta antes de esta fecha o la que se suma desde una de ellas
const CONFIANZA = Date.parse('2026-12-28T06:00:00Z'), fiable = c => !!c.ok || c.at < CONFIANZA;
const FALLOS = {distintos: 60, dia: 200, dias: 14};
// lo que la gente reporta: por persona al día, entre todos al día, guardados en total, largo del texto, peso de la captura, días tras cerrarlo y días como máximo
const REPORTES = {dia: 5, todos: 60, guardados: 300, texto: 600, foto: 36e4, cerrado: 30, dias: 180}, LARGO = 8000, LARGOS = {reporte: 38e4, respaldo: 38e4};
// cuántos dispositivos abrieron cada pantalla cada día. Nada que diga de quién: ni cuenta, ni nombre, ni IP
const USO = {dias: 60, dia: 3000, hora: 12, l: new Set('portada perfil review progreso buscar equipos equipo cuenta draft vivo builds tier inicio jugadores partida celular mando'.split(' '))};
// el respaldo lo baja quien cuida la página. No lleva partidas (se vuelven a leer de Riot), reportes ni la clave de Riot, y las llaves van como huella. Vale 30 días
const RESPALDO = {dias: 30, l: ['c:', 'e:', 'i:', 'p:', 'j:'], k: /^(c:[a-z0-9]{6,12}|e:[a-z0-9]{8}|[ip]:[a-z0-9]{12}|j:[a-z0-9]{2,4}:[\w-]{20,100})$/};
const NOMBRES_MAX = 60000, NOMBRES_DIAS = 30, TROZO = 1500;
const CUPO = {regional: 55, plataforma: 25}; // consultas a Riot cada 2 minutos; el resto queda para el historial de la página del equipo
class Aviso extends Error { constructor(c, st = 400, mas = {}) { super(c); this.st = st; this.mas = mas; } }
const alAzar = (n, abc = 'abcdefghjkmnpqrstuvwxyz23456789') => [...crypto.getRandomValues(new Uint8Array(n))].map(x => abc[x % abc.length]).join('');
const huella = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(x => x.toString(16).padStart(2, '0')).join('');
const plano = t => t.normalize('NFD').replace(/[\p{M}\s]/gu, '').toLowerCase();
const recto = (t, n) => typeof t === 'string' ? t.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\s+/g, ' ').trim().slice(0, n) : '';
const CAMPEONES = new Set(Object.values(NOMBRES)), campeon = c => CAMPEONES.has(c) ? c : '', cinco = (l, f) => Array.from({length: 5}, (_, i) => f(Array.isArray(l) ? l[i] : ''));
/* Nombre#Etiqueta en dos partes; la etiqueta puede faltar */
function riotID(t) { const [n, e = '', ...m] = recto(t, 40).split('#').map(x => x.trim()); if (m.length || n.length < 3 || n.length > 16 || !/^[\p{L}\p{N} ]{3,5}$/u.test(e)) throw new Aviso('riotid'); return [n, e]; }

/* cuánto se parece un nombre a lo escrito: 5 igual, 4 empieza así, 3 empieza así una palabra pegada a la etiqueta, 2 lo contiene, 1 tiene una letra distinta */
const parecido = (c, q) => { const n = c.split('#')[0]; if (c === q || n === q) return 5; if (c.startsWith(q)) return 4; if (q.length < 2) return 0; if (n.endsWith(q)) return 3; if (c.includes(q)) return 2; return q.length > 3 && !q.includes('#') && unaLetra(n.slice(0, q.length + 1), q) ? 1 : 0; };
const unaLetra = (a, b) => { for (const x of [a, a.slice(0, -1), a.slice(0, -2)]) { if (Math.abs(x.length - b.length) > 1) continue; let i = 0; while (i < x.length && i < b.length && x[i] === b[i]) i++; const [p, q] = x.length > b.length ? [i + 1, i] : x.length < b.length ? [i, i + 1] : [i + 1, i + 1]; if (x.slice(p) === b.slice(q) || x.length === b.length && x[i] === b[i + 1] && x[i + 1] === b[i] && x.slice(i + 2) === b.slice(i + 2)) return true; } return false; };
const apunta = (I, j) => { const c = j.reg + '|' + plano(j.n + '#' + j.t), q = j.rg?.SOLORANKED ? 'S' : j.rg?.FLEXRANKED ? 'F' : '', r = j.rg?.SOLORANKED || j.rg?.FLEXRANKED; I.set(c, {d: [j.n, j.t, j.ic ?? null, j.nv || 0, j.at], r: r ? r[0] + '|' + r[1] + '|' + q : ''}); };

/* fuera lo que venga entre comillas y los Riot ID: un mensaje de fallo no debe traer nada de nadie */
const sinDatos = t => recto(t, 400).replace(/"[^"]*"|«[^»]*»|“[^”]*”|`[^`]*`/g, '"…"').replace(/'(?![\w$.]{1,40}')[^']*'/g, "'…'").replace(/\S+#[\p{L}\p{N}]{2,5}/gu, '…').replace(/https?:\/\/\S+/g, 'enlace').slice(0, 200);
/* dos reportes hablan de lo mismo si son del mismo tipo y comparten casi todas sus palabras. Se comparan las seis primeras letras: «congela» y «congelada» cuentan igual. Si nombran campeones distintos, no son el mismo caso */
const VACIAS = new Set('para pero como cuando donde este esta estan esto esos esas ese eso una unos unas que con por los las del sale salen hace hacer tengo tiene tienen muy mas quinteto pagina siempre veces algo todo toda todos desde hasta sobre'.split(' '));
const claves = t => new Set((t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().match(/[a-z0-9]{3,}/g) || []).filter(x => !VACIAS.has(x)).map(x => x.slice(0, 6)));
const nombra = t => new Set((t.toLowerCase().match(/[a-z'’]{3,}/g) || []).map(x => x.replace(/['’]/g, '')).filter(x => Object.hasOwn(NOMBRES, x)));
const mismoCaso = (a, b) => { const A = claves(a), B = claves(b), X = nombra(a), Y = nombra(b); if (X.size && Y.size && ![...X].some(x => Y.has(x))) return false; const n = [...A].filter(x => B.has(x)).length; return a.toLowerCase() === b.toLowerCase() || n >= 3 && n / Math.min(A.size, B.size) >= .6 && n / (A.size + B.size - n) >= .34; };
const FOTO = /^data:image\/(?:webp;base64,UklGR|jpeg;base64,\/9j\/)[A-Za-z0-9+/]+={0,2}$/;
const persona = u => u.slice(u.indexOf(':') + 1); // la cuenta de Riot, sin la región con que se escribió
const deCasa = (reg, n, e) => reg === 'la1' && CUENTAS.some(([, a, b]) => (a + '#' + b).toLowerCase() === (n + '#' + e).toLowerCase());

/* los pasos de «Tu camino»: en qué va cada línea (R) y lo ya superado (S). Solo claves cortas y números, con tope */
const pasos = c => { if (!c || typeof c !== 'object' || !Number.isFinite(c.t)) return null; const n = x => Number.isFinite(x) ? Math.round(x * 100) / 100 : 0, par = l => Array.isArray(l) ? [n(l[0]), n(l[1])] : [0, 0], K = /^[a-z0-9]{2,4}$/, R = {}, linea = r => Number.isInteger(+r) && +r >= 0 && +r < 5;
  for (const [r, x] of Object.entries(c.R || {}).slice(0, 5)) if (linea(r) && x && K.test(x.k)) R[+r] = {k: x.k, v: n(x.v), at: n(x.at), b: par(x.b), ...(x.de === 'tuya' || x.de === 'vuelve' ? {de: x.de} : {})};
  return {t: n(c.t), R, S: (Array.isArray(c.S) ? c.S : []).slice(0, 40).filter(x => x && K.test(x.k) && linea(x.r)).map(x => ({r: +x.r, k: x.k, v: n(x.v), fin: n(x.fin), a: par(x.a), d: par(x.d)}))}; };
export class Quinteto {
  constructor(estado, env) { this.s = estado.storage; this.env = env; this.va = {}; this.uso = {}; this.alto = {}; this.puerta = {}; this.viva = {}; }
  /* ---------- Riot ---------- */
  async pedir(casa, ruta) {
    const t = Date.now(), tipo = REGIONES[casa] ? 'plataforma' : 'regional', u = this.uso[casa] = (this.uso[casa] || []).filter(x => t - x < 12e4);
    if (this.alto[casa] > t) throw new Aviso('espera', 429, {seg: Math.ceil((this.alto[casa] - t) / 1000)});
    if (u.length >= CUPO[tipo]) throw new Aviso('espera', 429, {seg: Math.ceil((u[0] + 12e4 - t) / 1000)});
    u.push(t); let r; const base = this.env.RIOT_BASE || `https://${casa}.api.riotgames.com`;
    try { r = await fetch(base + ruta, {headers: {'X-Riot-Token': (this.env.RIOT_API_KEY || '').trim()}, signal: AbortSignal.timeout(12e3)}); } catch { throw new Aviso('riot', 502); }
    if (r.ok) return r.json();
    await r.text().catch(() => ''); if (r.status === 404) throw new Aviso('noexiste', 404);
    if (r.status === 429) { const seg = Math.min(120, +r.headers.get('retry-after') || 20); this.alto[casa] = t + seg * 1000; throw new Aviso('espera', 429, {seg}); }
    console.log('quinteto: Riot HTTP ' + r.status); throw new Aviso(r.status === 401 || r.status === 403 ? 'clave' : 'riot', 502);
  }
  /* de Nombre#Etiqueta a su ficha, que es región:cuenta porque Riot encuentra la cuenta aunque la región no sea la suya; la búsqueda se recuerda un día */
  async quien(reg, id) {
    if (!Object.hasOwn(REGIONES, reg)) throw new Aviso('region');
    const [n, t] = riotID(id), k = 'r:' + reg + '|' + (n + '#' + t).toLowerCase(), ya = await this.s.get(k); if (ya && Date.now() - ya[1] < DIA) return ya[0];
    const casa = REGIONES[reg] === 'sea' ? 'asia' : REGIONES[reg], a = await this.pedir(casa, `/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(n)}/${encodeURIComponent(t)}`);
    const u = reg + ':' + a.puuid, j = await this.s.get('j:' + u) || {ids: {}, est: {rk: {}, pp: [], pl: []}, hl: []}; j.reg = reg; j.n = a.gameName || n; j.t = a.tagLine || t;
    await this.s.put({['j:' + u]: j, [k]: [u, Date.now()]}); return u;
  }
  /* en qué región juega un Riot ID: primero lo que ya se conoce y, si no está o sale en varias, se le pregunta a Riot una sola vez al día */
  async donde({id}) {
    const [n, t] = riotID(id), k = plano(n + '#' + t), I = await this.nombres(), R = Object.keys(REGIONES).filter(r => I.has(r + '|' + k)); if (R.length === 1) return {reg: R[0]};
    const c = 'w:' + (n + '#' + t).toLowerCase(), ya = await this.s.get(c); if (ya && Date.now() - ya[1] < DIA) return {reg: ya[0]};
    const a = await this.pedir('americas', `/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(n)}/${encodeURIComponent(t)}`), x = await this.pedir('americas', '/riot/account/v1/region/by-game/lol/by-puuid/' + a.puuid);
    const reg = String(x.region || '').toLowerCase(); if (!Object.hasOwn(REGIONES, reg)) throw new Aviso('noexiste', 404); await this.s.put(c, [reg, Date.now()]); return {reg};
  }
  /* rango, nivel, lista de partidas y las que falten. Lo ya leído no se vuelve a pedir */
  leer(u, cola, n = 20) { const k = u + cola + n; return this.va[k] ??= this.leer1(u, cola, n).finally(() => delete this.va[k]); }
  async leer1(u, cola, cant) {
    let j = await this.s.get('j:' + u); if (!j) throw new Aviso('noexiste', 404);
    const t = Date.now(), reg = REGIONES[j.reg], pu = u.split(':')[1]; let aviso = null; const falla = x => { if (!(x instanceof Aviso)) throw x; if (!j.at && x.message !== 'espera') throw x; aviso ??= {c: x.message, seg: x.mas.seg || 0}; };
    const lis = j.ids[cola];
    if (!lis || t - lis.at > FRESCO || (lis.n || 20) < cant) try {
      const [ent, inv, mae, ...ids] = await Promise.all([t - (j.at || 0) > FRESCO ? this.pedir(j.reg, '/lol/league/v4/entries/by-puuid/' + pu) : null, t - (j.inv || 0) > DIA ? this.pedir(j.reg, '/lol/summoner/v4/summoners/by-puuid/' + pu).catch(() => null) : null, t - (j.mat || 0) > DIA ? this.pedir(j.reg, '/lol/champion-mastery/v4/champion-masteries/by-puuid/' + pu).catch(() => 0) : null, ...COLASQ[cola].map(q => this.pedir(reg, `/lol/match/v5/matches/by-puuid/${pu}/ids?start=0&count=${cant}${q ? '&queue=' + q : ''}`))]);
      j = await this.s.get('j:' + u) || j; // otra lectura pudo guardar mientras tanto
      if (inv) { j.ic = inv.profileIconId; j.nv = inv.summonerLevel; j.inv = t; }
      if (mae) { j.ma = maestrias(mae); j.mat = t; } else if (mae === 0) j.mat = t - DIA + 36e5; // si falla, se prueba en una hora
      if (ent) { anotar(j.est, 'y', 'Y', ent, t); j.rg = {}; for (const x of ent) { const q = COLAPL[x.queueType], r = q && j.est.rk.y?.[q]; if (r) { j.rg[q] = [r.tx, x.leaguePoints, x.wins, x.losses]; const h = j.hl.filter(y => y[1] === q).at(-1); if (!h || h[2] !== r.v) j.hl.push([t, q, r.v, r.tx, x.leaguePoints]); } } j.hl = j.hl.slice(-240); j.at = t; }
      j.ids[cola] = {at: t, l: [...new Set(ids.flat())].sort((a, b) => b.split('_')[1] - a.split('_')[1]).slice(0, cant), n: cant};
      await this.s.put('j:' + u, j); if (j.nv) this.nom?.then(I => apunta(I, j), () => {});
    } catch (x) { falla(x); }
    const l = (j.ids[cola]?.l || []).slice(0, cant), hay = l.length ? await this.s.get(l.map(i => 'm:' + i)) : new Map(), faltan = l.filter(i => !hay.has('m:' + i)), lote = faltan.slice(0, 10);
    for (let i = 0; i < lote.length && !aviso; i += 5) await Promise.all(lote.slice(i, i + 5).map(async id => { try { const m = await this.pedir(reg, '/lol/match/v5/matches/' + id), g = this.guardable(m); await this.s.put({['m:' + id]: g, ...this.conocidos(j.reg, m)}); hay.set('m:' + id, g); } catch (x) { if (x.message === 'noexiste') { const g = {x: 1, at: t}; await this.s.put('m:' + id, g); hay.set('m:' + id, g); } else falla(x); } }));
    const M = l.map(i => hay.get('m:' + i)).filter(m => m && !m.x && m.u.includes(pu));
    if (cola === 'caos') for (const i of l) { const m = hay.get('m:' + i); if (m?.g && m.g.q === 'ARAM') { m.g.q = 'CAOS'; await this.s.put('m:' + i, m); } } // las leídas antes de separar los dos ARAM
    if (j.est.pp.length) { const L = M.filter(m => !m.g.r).map(m => { const i = m.u.indexOf(pu); return {at: m.at, q: m.g.q, k: 'y', w: m.g.o[i < 5 ? 0 : 1][0] === '1' ? 1 : 0}; }), n = await this.s.get('j:' + u); if (n) { unir(n.est, L, t); await this.s.put('j:' + u, n); j = n; } }
    const cual = new Map(l.map(i => [hay.get('m:' + i), i])); return {j: this.ficha(j), ma: j.ma || [], g: M.map(m => ({at: m.at, m: cual.get(m), yo: m.u.indexOf(pu), ...(m.pv ? {pv: 1} : {}), ...this.publica(m)})), ic: await this.iconos(j.reg, pu, M, !aviso), faltan: l.filter(i => !hay.has('m:' + i)).length, aviso};
  }
  /* la partida que está jugando ahora, o nada. No se guarda: queda en memoria menos de un minuto para que varias visitas no pregunten lo mismo */
  async vivo(u) {
    const t = Date.now(), pu = u.split(':')[1]; for (const k of Object.keys(this.viva)) if (t - this.viva[k].at > 45e3) delete this.viva[k];
    return (this.viva[u] ??= {at: t, v: this.pedir(u.split(':')[0], '/lol/spectator/v5/active-games/by-summoner/' + pu).then(j => ({v: partidaViva(j, pu)}), x => { if (x.message === 'noexiste') return {v: null}; delete this.viva[u]; throw x; })}).v;
  }
  /* minuto a minuto de sus últimas partidas con líneas, para decir qué mejorar: una consulta más a Riot por partida, y se guarda una sola vez para los diez. Ocho por visita; la página vuelve a pedir lo que falte */
  minutos(u, cola, n) { const k = 't' + u + cola + n; return this.va[k] ??= this.minutos1(u, cola, n).finally(() => delete this.va[k]); }
  async minutos1(u, cola, cant) {
    const j = await this.s.get('j:' + u), t = Date.now(); if (!j) throw new Aviso('noexiste', 404); const l = (j.ids[cola]?.l || []).slice(0, cant); let aviso = null; if (!l.length) return {t: {}, faltan: 0, de: 0, aviso};
    const M = await this.s.get(l.map(i => 'm:' + i)), sirve = l.filter(i => { const m = M.get('m:' + i); return m && !m.x && !m.g.r && m.g.d >= 300 && m.g.p.every(p => p.split('|')[2] !== ''); }).slice(0, 40);
    const H = sirve.length ? await this.s.get(sirve.map(i => 't:' + i)) : new Map(); for (const [k, v] of H) if (v.x && t - v.x > DIA) H.delete(k); // sin datos: se prueba otra vez al día siguiente
    // las leídas antes de guardar el detalle de cada minuto se piden otra vez, solo las más nuevas y después de las que faltan
    const faltan = sirve.filter(i => !H.has('t:' + i)), sinD = i => { const v = H.get('t:' + i); return !!v && !v.x && !v.d && !v.nd; }, lote = [...faltan, ...sirve.slice(0, 20).filter(sinD)].slice(0, 8);
    for (let i = 0; i < lote.length && !aviso; i += 4) await Promise.all(lote.slice(i, i + 4).map(async id => { const r = await this.linea(id, M.get('m:' + id), j.reg, H.has('t:' + id) ? H.get('t:' + id) : undefined); if (r.v) H.set('t:' + id, r.v); else aviso ??= r.aviso; }));
    const r = {}; for (const i of sirve) { const v = H.get('t:' + i); if (v && !v.x) { const {at, c: _, ih, nd, d, ...y} = v, m = M.get('m:' + i), a = d ? m.u.indexOf(u.split(':')[1]) : -1; r[at] = y; if (a >= 0) { const li = k => m.g.p[k].split('|')[2], b = [0, 1, 2, 3, 4].map(k => k + (a < 5 ? 5 : 0)).find(k => li(k) === li(a)); y.d = {[a]: d[a], ...(b === undefined ? {} : {[b]: d[b]})}; } } }
    return {t: r, sin: [...H.values()].filter(v => v.x).length, de: sirve.length, faltan: sirve.filter(i => !H.has('t:' + i)).length, mas: sirve.slice(0, 20).filter(sinD).length, aviso};
  }
  /* pide a Riot el minuto a minuto de una partida y lo guarda. Si Riot no lo tiene, queda anotado y se prueba otro día */
  async linea(id, m, reg, tenia) {
    const t = Date.now(); let d; try { d = await this.pedir(REGIONES[reg], `/lol/match/v5/matches/${id}/timeline`); } catch (x) { if (x.message !== 'noexiste') return {aviso: {c: x instanceof Aviso ? x.message : 'riot', seg: x.mas?.seg || 0}}; d = null; }
    try { d = d ? fondo(d, m.u) : {x: t}; } catch (x) { console.log(id + ' sin minuto a minuto: ' + x.message); d = {x: t}; } if (tenia && d.x) { if (!tenia.m) return {v: d}; const v = {...tenia, nd: 1}; await this.s.put('t:' + id, v); return {v}; }
    const v = {at: m.at, ...d}; await this.s.put('t:' + id, v); return {v};
  }
  /* el review de una partida, minuto a minuto. Con equipo: una que jugaron juntos. Sin equipo: una del perfil que se está viendo. Se pide a Riot solo la que se abre, y una vez */
  async review(c, {eq, m, reg, id: de}) {
    const e = eq ? await this.mio(c, eq) : null, id = recto(m, 24); if (!/^[A-Z0-9]{2,5}_\d+$/.test(id)) throw new Aviso('datos');
    let us; if (e) { const {uno, C} = await this.gente(e); us = uno.map(i => C.get('c:' + i).u); } else us = [de ? await this.quien(reg, de) : c.u];
    const x = await this.s.get('m:' + id), hay = x && !x.x && !(x.pv && de && persona(us[0]) !== persona(c.u)) ? us.filter(u => x.u.includes(u.split(':')[1])) : []; if (hay.length < (e ? 2 : 1)) throw new Aviso('noexiste', 404);
    return this.va['r' + id] ??= (async () => { let v = await this.s.get('t:' + id), aviso = null; if (!v || (v.x ? Date.now() - v.x > DIA : !v.c)) { const r = await this.linea(id, x, hay[0].split(':')[0], !!v && !v.x); v = r.v; aviso = r.aviso || null; } return v?.c ? {t: {c: v.c, k: v.k.map(y => y.slice(0, 3)), o: v.o, t: v.t, ih: v.ih}} : {t: null, aviso}; })().finally(() => delete this.va['r' + id]);
  }
  /* ícono de con quién juega seguido: sale de lo ya leído y, si falta, se le pregunta a Riot (seis por visita) */
  async iconos(reg, pu, M, pide) {
    const V = {}; for (const m of M) { const i = m.u.indexOf(pu); if (i < 0) continue; const b = i < 5 ? 0 : 5; for (let k = b; k < b + 5; k++) { const [n, e] = m.n[k] || []; if (k !== i && n && e) (V[n + '#' + e] ??= {n, e, u: m.u[k], v: 0}).v++; } }
    const L = Object.entries(V).filter(([, x]) => x.v > 1).sort((a, b) => b[1].v - a[1].v).slice(0, 40), cl = x => 'n:' + reg + '|' + plano(x.n + '#' + x.e); if (!L.length) return {};
    const I = await this.nombres(), r = {}, falta = [];
    for (const [k, x] of L) { const h = I.get(cl(x).slice(2))?.d; if (h && h[2] !== null) r[k] = h[2]; else if (x.u) falta.push([k, x]); }
    await Promise.all(falta.slice(0, pide ? 6 : 0).map(async ([k, x]) => { try { const s = await this.pedir(reg, '/lol/summoner/v4/summoners/by-puuid/' + x.u); r[k] = s.profileIconId; const d = [x.n, x.e, s.profileIconId, s.summonerLevel || 0, Date.now()], q = cl(x).slice(2); I.set(q, {d, r: I.get(q)?.r || ''}); await this.s.put(cl(x), d); } catch {} }));
    return r;
  }
  /* índice para sugerir mientras se escribe: los jugadores que salieron en partidas ya leídas, por región */
  conocidos(reg, m) {
    const r = {}, t = Date.now(); for (const x of m.info?.participants || []) { const n = recto(x.riotIdGameName || '', 16), e = recto(x.riotIdTagline || '', 5); if (n && e) r['n:' + reg + '|' + plano(n + '#' + e)] = [n, e, x.profileIcon ?? null, x.summonerLevel || 0, t]; }
    this.nom?.then(I => { for (const k in r) I.set(k.slice(2), {d: r[k], r: I.get(k.slice(2))?.r || ''}); }, () => {}); return r;
  }
  async sugerir({reg, q}) {
    if (reg && !Object.hasOwn(REGIONES, reg)) throw new Aviso('region'); const k = plano(recto(q, 40)); if (!k) return {l: []};
    if (!await this.s.get('indice')) { // una sola vez: los nombres de lo que ya estaba guardado
      await this.s.put('indice', 1); const n = {}, t = Date.now();
      for (const [i, m] of await this.s.list({prefix: 'm:', limit: 400})) if (!m.x) m.n.forEach(([a, b], k) => { if (a && b) n['n:' + i.slice(2).split('_')[0].toLowerCase() + '|' + plano(a + '#' + b)] = [a, b, null, 0, t, m.u[k]]; });
      const E = Object.entries(n); for (let i = 0; i < E.length; i += 120) await this.s.put(Object.fromEntries(E.slice(i, i + 120)));
    }
    const l = []; for (const [c, x] of await this.nombres()) { const i = c.indexOf('|'), r = c.slice(0, i), v = reg && r !== reg ? 0 : parecido(c.slice(i + 1), k); if (v) l.push([v, r, x]); }
    const sale = l.sort((a, b) => b[0] - a[0] || !!b[2].r - !!a[2].r || b[2].d[3] - a[2].d[3]).slice(0, 8);
    await Promise.all(sale.filter(([, , {d}]) => d[2] === null && d[5]).slice(0, 4).map(async ([, r, {d: x}]) => { try { const s = await this.pedir(r, '/lol/summoner/v4/summoners/by-puuid/' + x[5]); x[2] = s.profileIconId; x[3] = s.summonerLevel || 0; await this.s.put('n:' + r + '|' + plano(x[0] + '#' + x[1]), x); } catch {} }));
    return {l: sale.map(([, r, x]) => [...x.d.slice(0, 4), r, x.r || ''])};
  }
  /* los nombres conocidos quedan en memoria mientras el servidor está despierto: así se busca en cualquier parte del nombre sin releer todo en cada letra. El rango sale de los perfiles que alguien ya abrió */
  // Guardados van en trozos de muchos nombres (N:), que rehace la limpieza diaria: leerlos cuesta unas pocas filas y no una por nombre. Lo nuevo del día va suelto (n:) y manda sobre los trozos
  async nombres() {
    return this.nom ??= (async () => {
      const I = new Map(), pon = (c, d) => I.set(c, {d, r: I.get(c)?.r || ''});
      for (const l of (await this.s.list({prefix: 'N:'})).values()) for (const [c, ...d] of l) pon(c, d);
      for (let ini; ;) { const l = await this.s.list({prefix: 'n:', limit: 1000, ...(ini ? {startAfter: ini} : {})}); for (const [k, x] of l) { ini = k; pon(k.slice(2), x); } if (l.size < 1000) break; }
      for (let ini; ;) { const l = await this.s.list({prefix: 'j:', limit: 100, ...(ini ? {startAfter: ini} : {})}); for (const [k, j] of l) { ini = k; if (j.n && j.t && j.nv) apunta(I, j); } if (l.size < 100) break; }
      return I;
    })().catch(x => { this.nom = null; throw x; });
  }
  async anota({l}) { for (const m of l || []) await this.s.put(this.conocidos('la1', {info: {participants: m}})); return {ok: 1}; }
  ficha(j) { return {n: j.n, t: j.t, reg: j.reg, ic: j.ic ?? null, nv: j.nv || 0, rg: j.rg || {}, at: j.at || 0, hl: j.hl, pl: j.est.pl.slice(0, 80)}; }
  /* la partida en el formato de js/partidas.js, más lo que un perfil muestra de cada uno: nombre, hechizos, runas, mejor racha de bajas y primera sangre */
  guardable(m) {
    try {
      const P = m.info.participants, [at, g] = convertir(m, Object.fromEntries(P.map((x, i) => [x.puuid, String(i)])), nombre), o = g.p.map(x => +x.split('|')[0]);
      g.p = g.p.map(x => x.slice(x.indexOf('|')));
      return {at, g, ...(m.info.queueId === 0 || m.info.gameType === 'CUSTOM_GAME' ? {pv: 1} : {}), u: o.map(i => P[i].puuid), n: o.map(i => { const x = P[i], e = x.perks?.styles || []; return [recto(x.riotIdGameName || x.summonerName || '', 16), recto(x.riotIdTagline || '', 5), x.summoner1Id || 0, x.summoner2Id || 0, e[0]?.selections?.[0]?.perk || 0, e[1]?.style || 0, x.largestMultiKill || 0, x.firstBloodKill ? 1 : 0]; })};
    } catch { return {x: 1, at: Date.now()}; }
  }
  publica(m) { const {m: _, ...g} = m.g; return {g, n: m.n}; }
  /* ---------- cuentas ---------- */
  async yo(token) {
    const [id, sec] = String(token || '').split('.'); if (!/^[a-z0-9]{10}$/.test(id) || !sec) throw new Aviso('entrar', 401);
    const h = await huella(sec), c = await this.s.get('c:' + id); if (!c || c.h !== h) throw new Aviso('entrar', 401); return c; // la huella va primero: después de leer la cuenta no se espera nada, o dos pedidos a la vez se pisarían
  }
  enFila(f) { const r = (this.fila || Promise.resolve()).then(f); this.fila = r.catch(() => {}); return r; }
  async cuantos(p) { return (await this.s.list({prefix: p, limit: 200})).size; }
  async entrar({reg, id, inv}, ip, llave) {
    const t = Date.now(), v = this.puerta[ip] = (this.puerta[ip] || []).filter(x => t - x < 36e5); if (v.length >= 15) throw new Aviso('despacio', 429); v.push(t);
    if (!Object.hasOwn(REGIONES, reg)) throw new Aviso('region');
    await alDiaPlantel(this.env); const [n, e] = riotID(id), pa = inv ? await this.pase(inv) : null, eq = inv && !pa ? await this.porCodigo(inv) : null;
    // quien ya entró puede sumar sus otras cuentas de LoL: no hace falta otra invitación ni gastan lugar, hasta TOPES.propias por persona
    const con = llave && !pa && !eq ? await this.yo(llave).catch(() => null) : null;
    if (!eq && !pa && !con && !deCasa(reg, n, e)) throw new Aviso('cerrada', 403);
    const u = await this.quien(reg, id), lugar = () => con ? this.propia(con.de || con.u, u) : this.cabe(pa, u); await lugar(); const sec = alAzar(32), c = {id: alAzar(10), h: await huella(sec), u, at: t, eq: [], me: null};
    // de uno en uno y mirando otra vez el lugar: mientras Riot contesta pudo entrar alguien más
    await this.enFila(async () => { const ya = await lugar(); if (ya?.de) c.de = ya.de; if (con && fiable(con)) c.ok = 1; if (ya?.pa) c.pa = ya.pa; else if (pa && !ya) c.pa = pa.cod; if (eq) await this.sumar(await this.porCodigo(inv), c); else await this.s.put('c:' + c.id, c); }); await this.programar();
    return {llave: c.id + '.' + sec, cuenta: await this.cuenta(c)};
  }
  /* la otra cuenta de alguien que ya entró: si ese Riot ID ya estaba dentro, sigue como estaba */
  async propia(de, u) {
    const C = [...(await this.s.list({prefix: 'c:'})).values()], ya = C.filter(c => persona(c.u) === persona(u)); if (ya.length) return ya.find(c => c.pa) || ya[0];
    if (new Set(C.filter(c => persona(c.de || c.u) === persona(de)).map(c => persona(c.u))).size >= TOPES.propias) throw new Aviso('propias'); return {de};
  }
  /* ---------- la mudanza a quinteto.app ---------- */
  // guarda diez minutos la clave con que viaja cifrado lo de una persona, y la entrega una sola vez. No sabe de quién es ni qué lleva
  async muda(op, d, ip) {
    const t = Date.now(), v = this.puerta['m' + ip] = (this.puerta['m' + ip] || []).filter(x => t - x < 36e5); if (v.length >= 60) throw new Aviso('despacio', 429); v.push(t);
    if (op === 'mudado') { const q = 'u:' + (/^[a-z0-9]{20}$/.test(d.c) ? d.c : ''), x = await this.s.get(q); if (x) await this.s.delete(q); if (!x || t - x.at > 6e5) throw new Aviso('noexiste', 404); return {k: x.k}; }
    if (typeof d.k !== 'string' || !/^[\w-]{43}$/.test(d.k)) throw new Aviso('datos'); const L = [...await this.s.list({prefix: 'u:', limit: 300})], viejas = L.filter(([, x]) => t - x.at > 6e5).map(([k]) => k);
    for (let i = 0; i < viejas.length; i += 120) await this.s.delete(viejas.slice(i, i + 120)); if (L.length - viejas.length >= 200) throw new Aviso('cupo'); const c = alAzar(20); await this.s.put('u:' + c, {k: d.k, at: t}); await this.programar(); return {c};
  }
  /* ---------- enlaces de la beta ---------- */
  // cada enlace aparta sus lugares: nadie más los ocupa. Lo que cuenta es el Riot ID, no el dispositivo: la misma cuenta de LoL ocupa un solo lugar aunque entre en muchos. Si sale de todos, su lugar vuelve
  async pase(k) { k = recto(k, 20).toLowerCase(); return /^[a-z0-9]{12}$/.test(k) && await this.s.get('p:' + k) || null; }
  async lugares() { const C = [...(await this.s.list({prefix: 'c:'})).values()], gente = f => new Set(C.filter(f).map(c => persona(c.de || c.u))).size, cu = gente(() => true), l = [...(await this.s.list({prefix: 'p:', limit: 50})).values()].sort((a, b) => a.at - b.at).map(p => ({cod: p.cod, nom: p.nom, n: p.n, u: gente(c => c.pa === p.cod)})); return {cu, ap: C.length, tope: TOPES.cuentas, libres: Math.max(0, TOPES.cuentas - cu - l.reduce((a, p) => a + Math.max(0, p.n - p.u), 0)), l}; }
  /* quien ya está dentro con ese Riot ID entra sin gastar lugar: devuelve su cuenta */
  async cabe(pa, u) { if (u) { const ya = [...(await this.s.list({prefix: 'c:'})).values()].filter(c => persona(c.u) === persona(u)); if (ya.length) return ya.find(c => c.pa) || ya[0]; } const x = await this.lugares(), y = pa && x.l.find(p => p.cod === pa.cod); if (pa && !y) throw new Aviso('invitacion', 404); if (y && y.u >= y.n) throw new Aviso('usado'); if (x.cu >= x.tope || !y && !x.libres) throw new Aviso('cupo'); }
  async pases(c, {nuevo, borra}) {
    const j = await this.s.get('j:' + c.u); await alDiaPlantel(this.env); if (!j || !deCasa(j.reg, j.n, j.t)) throw new Aviso('dueno', 403); if (!fiable(c)) throw new Aviso('confianza', 403);
    if (borra) { await this.s.delete('p:' + recto(borra, 12)); await this.borrado(['p:' + recto(borra, 12)]); }
    if (nuevo) await this.enFila(async () => { const nom = recto(nuevo.nom, 24), n = nuevo.n, x = await this.lugares(); if (nom.length < 3) throw new Aviso('nombre'); if (!Number.isInteger(n) || n < 1 || n > TOPES.cuentas) throw new Aviso('datos'); if (x.l.length >= TOPES.pases) throw new Aviso('muchos'); if (n > x.libres) throw new Aviso('cupo'); const cod = alAzar(12); await this.s.put('p:' + cod, {cod, nom, n, at: Date.now()}); });
    return this.lugares();
  }
  async cuenta(c) {
    const j = await this.s.get('j:' + c.u), E = c.eq.length ? await this.s.get(c.eq.map(i => 'e:' + i)) : new Map();
    return {id: c.id, me: c.me, cam: c.cam || null, av: await this.arreglados(c), j: j && this.ficha(j), eq: await Promise.all([...E.values()].map(async e => ({id: e.id, nom: e.nom, n: (await this.gente(e)).uno.length})))};
  }
  /* el enlace entre la PC de esta sesión y sus celulares: uno por sesión, y al pedir otro el anterior deja de servir. La clave que cifra los mensajes la hace la PC y no pasa por aquí */
  async celular(c, {quita}) {
    const E = this.env.ENLACE, va = (s, r, b = {}) => E.get(E.idFromName(s)).fetch(new Request('https://e/' + r, {method: 'POST', body: JSON.stringify(b)})), hoy = Math.floor(Date.now() / DIA), n = c.cen?.[0] === hoy ? c.cen[1] : 0;
    if (!quita && n >= 15) throw new Aviso('despacio', 429); const viejo = c.cel, s = alAzar(20), k = alAzar(40); if (quita) delete c.cel; else { c.cel = s; c.cen = [hoy, n + 1]; } await this.s.put('c:' + c.id, c);
    if (viejo) await va(viejo, 'fuera'); if (quita) return {ok: 1}; await va(s, 'nueva', {h: await huella(k)}); return {s, k};
  }
  async borrarme(c) {
    if (c.cel) await this.celular(c, {quita: 1}).catch(() => {});
    for (const i of [...c.eq]) await this.salir(c, i, c.id); await this.s.delete('c:' + c.id); await this.borrado(['c:' + c.id]);
    // con la última sesión de esa persona se van también sus reportes y sus capturas
    if (![...(await this.s.list({prefix: 'c:'})).values()].some(x => persona(x.u) === persona(c.u))) await this.quitaR((await this.casos()).filter(x => persona(x.u) === persona(c.u)));
    return {ok: 1};
  }
  /* ---------- equipos ---------- */
  async porCodigo(k) { k = recto(k, 20).toLowerCase(); const i = /^[a-z0-9]{12}$/.test(k) && await this.s.get('i:' + k), e = i && await this.s.get('e:' + i); if (!e) throw new Aviso('invitacion', 404); return e; }
  async mio(c, id) { const e = c.eq.includes(id) && await this.s.get('e:' + id); if (!e || !e.mi.includes(c.id)) throw new Aviso('equipo', 404); return e; }
  dueno(c, e) { if (e.due !== c.id) throw new Aviso('dueno', 403); }
  /* cada dispositivo de un miembro apunta a la primera cuenta de esa persona: en el equipo sale una sola vez */
  async gente(e) { const C = await this.s.get(e.mi.slice(0, 120).map(i => 'c:' + i)), p = new Map(), g = new Map(); for (const i of e.mi) { const c = C.get('c:' + i); if (!c) continue; const k = persona(c.u); if (!p.has(k)) p.set(k, i); g.set(i, p.get(k)); } return {g, C, uno: [...p.values()]}; }
  async sumar(e, c) { if (!e.mi.includes(c.id)) { const {uno, C} = await this.gente(e); if (e.mi.length >= 100 || uno.length >= TOPES.miembros && !uno.some(i => persona(C.get('c:' + i).u) === persona(c.u))) throw new Aviso('lleno'); e.mi.push(c.id); } if (!c.eq.includes(e.id)) { if (c.eq.length >= 5) throw new Aviso('muchos'); c.eq.push(e.id); } await this.s.put({['e:' + e.id]: e, ['c:' + c.id]: c}); }
  async crear(c, {nom}) {
    nom = recto(nom, 24); if (nom.length < 3) throw new Aviso('nombre'); if (c.eq.length >= 5) throw new Aviso('muchos'); if (await this.cuantos('e:') >= TOPES.equipos) throw new Aviso('cupo');
    const e = {id: alAzar(8), nom, cod: alAzar(12), due: c.id, mi: [], dr: {}, ba: [], at: Date.now()}; await this.s.put('i:' + e.cod, e.id); await this.sumar(e, c); return this.ver(c, e);
  }
  async salir(c, id, quien) {
    const e = await this.mio(c, id), {g} = await this.gente(e); if (g.has(quien) && g.get(quien) === g.get(c.id)) quien = c.id; if (quien !== c.id) this.dueno(c, e); if (!e.mi.includes(quien)) throw new Aviso('equipo', 404);
    const fuera = quien === c.id ? [quien] : e.mi.filter(i => i === quien || g.has(quien) && g.get(i) === g.get(quien)); // quien sale, sale de este dispositivo; a quien sacan, de todos
    for (const i of fuera) { const o = i === c.id ? c : await this.s.get('c:' + i); if (o) { o.eq = o.eq.filter(x => x !== id); await this.s.put('c:' + i, o); } }
    e.mi = e.mi.filter(x => !fuera.includes(x)); const otro = x => fuera.includes(x) ? e.mi.find(i => g.get(i) === g.get(x)) || '' : x; for (const d of Object.values(e.dr)) d.qu = d.qu.map(otro);
    if (!e.mi.length) { await this.s.delete(['e:' + id, 'i:' + e.cod]); await this.borrado(['e:' + id, 'i:' + e.cod]); return null; } e.due = otro(e.due) || e.mi[0]; await this.s.put('e:' + id, e); return e;
  }
  /* miembros con lo que jugaron, drafts, baneos y las partidas en que coincidieron dos o más del mismo lado */
  async ver(c, e) {
    const {g, C, uno} = await this.gente(e), mi = uno.map(i => C.get('c:' + i)), J = await this.s.get(mi.map(x => 'j:' + x.u)), ids = new Set();
    for (const j of J.values()) for (const l of Object.values(j.ids)) l.l.forEach(i => ids.add('m:' + i));
    const M = new Map(), K = [...ids]; for (let i = 0; i < K.length; i += 120) for (const [k, v] of await this.s.get(K.slice(i, i + 120))) if (!v.x) M.set(k, v);
    const rec = {}, us = mi.map(x => x.u.split(':')[1]), jun = [];
    for (const [km, m] of M) {
      const f = m.u.map(u => us.indexOf(u)); if (m.g.r) continue;
      f.forEach((k, i) => { if (k < 0 || m.g.q === 'ARAM' || m.g.q === 'CAOS' || m.g.q === 'OTRA') return; const [, ch, r, kda] = m.g.p[i].split('|'); if (r === '') return; const [a, d, s] = kda.split('/').map(Number), y = (rec[mi[k].id] ??= {})[ch + '|' + r] ??= [0, 0, 0, 0, 0]; y[m.g.o[i < 5 ? 0 : 1][0] === '1' ? 0 : 1]++; y[2] += a; y[3] += d; y[4] += s; });
      const lado = [f.slice(0, 5), f.slice(5)].map(l => l.filter(k => k >= 0).length); if (Math.max(...lado) >= 2) jun.push({at: m.at, m: km.slice(2), ...this.publica(m), qu: f.map((k, i) => k < 0 || (i < 5) !== (lado[0] >= lado[1]) ? '' : mi[k].id)});
    }
    return {id: e.id, nom: e.nom, cod: e.cod, due: g.get(e.due) || e.due, yo: g.get(c.id), man: e.due === c.id, mi: mi.map(x => { const j = J.get('j:' + x.u); return {id: x.id, j: j && this.ficha({...j, hl: [], est: {pl: []}}), rec: rec[x.id] || {}, ma: (j?.ma || []).slice(0, 60)}; }), dr: Object.values(e.dr).map(d => ({...d, qu: d.qu.map(q => g.get(q) || q)})).sort((a, b) => b.at - a.at), ba: e.ba, jun: jun.sort((a, b) => b.at - a.at).slice(0, 20)};
  }
  async draft(c, {eq, d}) {
    const e = await this.mio(c, eq); if (!d || typeof d !== 'object') throw new Aviso('datos'); const nu = !Object.hasOwn(e.dr, String(d.id)), id = nu ? alAzar(8) : d.id;
    if (d.borrar) { if (!nu) delete e.dr[id]; } else {
      if (nu && Object.keys(e.dr).length >= TOPES.drafts) throw new Aviso('muchos'); const x = {id, nom: recto(d.nom, 40) || 'Draft', pk: cinco(d.pk, campeon), qu: cinco(d.qu, q => e.mi.includes(q) ? q : ''), en: cinco(d.en, campeon), nt: recto(d.nt, 300), at: Date.now(), por: c.id};
      const l = [...x.pk, ...x.en].filter(Boolean); if (!l.length || new Set(l).size !== l.length) throw new Aviso('datos'); e.dr[id] = x; }
    await this.s.put('e:' + e.id, e); return {dr: Object.values(e.dr).sort((a, b) => b.at - a.at), id};
  }
  async bans(c, {eq, ba}) { const e = await this.mio(c, eq); if (!Array.isArray(ba)) throw new Aviso('datos'); const vis = new Set(); e.ba = ba.slice(0, TOPES.bans).map(x => ({c: campeon(x?.c), w: recto(x?.w, 100)})).filter(x => x.c && !vis.has(x.c) && vis.add(x.c)); await this.s.put('e:' + e.id, e); return {ba: e.ba}; }
  /* ---------- fallos de la página ---------- */
  // qué se rompió, dónde y cuántas veces. Sin cuenta, sin nombres y sin dirección IP: la IP solo se cuenta un rato en memoria, para que nadie llene la lista
  async fallo(d, ip) {
    const t = Date.now(), k = 'f' + ip, v = this.puerta[k] = (this.puerta[k] || []).filter(x => t - x < 36e5); if (v.length >= 10) return {ok: 0}; v.push(t);
    const m = sinDatos(d.m), p = (Array.isArray(d.p) ? d.p : []).filter(x => /^(js\/[\w-]{1,30}\.js:\d{1,6}:\d{1,6}|servidor)$/.test(x)).slice(0, 3); if (!m || !p.length) return {ok: 0};
    const hoy = Math.floor(t / DIA); if (this.fd?.[0] !== hoy) this.fd = [hoy, 0]; if (this.fd[1]++ >= FALLOS.dia) return {ok: 0};
    const f = (await huella(m + p[0])).slice(0, 16), ya = await this.s.get('f:' + f); if (!ya && await this.cuantos('f:') >= FALLOS.distintos) return {ok: 0};
    const uno = (x, re) => typeof x === 'string' && re.test(x) ? x : ''; await this.s.put('f:' + f, {f, m, p, n: (ya?.n || 0) + 1, de: ya?.de || t, at: t, v: uno(d.v, /^\w{1,12}$/), a: uno(d.a, /^[\d.]{1,6}$/), w: uno(d.w, /^[a-z]{1,12}$/), nv: uno(d.n, /^[A-Za-z]{2,10} \d{0,4}, [A-Za-z]{2,10}$/)});
    await this.programar(); return {ok: 1};
  }
  async usa(d, ip) {
    const t = Date.now(), k = 's' + ip, v = this.puerta[k] = (this.puerta[k] || []).filter(x => t - x < 36e5); if (v.length >= USO.hora) return {ok: 0}; v.push(t);
    const l = [...new Set(Array.isArray(d.l) ? d.l.slice(0, 20) : [])].filter(x => USO.l.has(x)), dia = 's:' + new Date(t - 216e5).toISOString().slice(0, 10); if (!l.length) return {ok: 0};
    const x = await this.s.get(dia) || {n: 0, a: 0, c: 0, t: 0, w: {}}; if (x.t >= USO.dia) return {ok: 0}; x.t++; if (d.u === 1) { x.n++; if (d.a === 1) x.a++; if (d.c === 1) x.c++; } for (const w of l) x.w[w] = (x.w[w] || 0) + 1;
    await this.s.put(dia, x); await this.programar(); return {ok: 1};
  }
  async usos(c) { if (!await this.cuida(c)) throw new Aviso('dueno', 403); return {l: [...await this.s.list({prefix: 's:', limit: 100})].map(([k, {t, ...x}]) => ({d: k.slice(2), ...x}))}; }
  /* baja: un trozo de la copia, y desde dónde seguir. sube: devuelve solo lo que falta. Lo que ya existe no se toca y lo que alguien borró no vuelve */
  async respaldo(c, d) {
    if (!await this.cuida(c)) throw new Aviso('dueno', 403); const t = Date.now();
    if (!d.sube) {
      let p = Math.max(0, RESPALDO.l.indexOf(d.p)), ini = typeof d.ini === 'string' && RESPALDO.k.test(d.ini) ? d.ini : ''; const prefix = RESPALDO.l[p], l = [...await this.s.list({prefix, limit: 100, ...(ini ? {startAfter: ini} : {})})];
      const sig = l.length === 100 ? {p: prefix, ini: l.at(-1)[0]} : p + 1 < RESPALDO.l.length ? {p: RESPALDO.l[p + 1], ini: ''} : null; return {l: l.map(([k, v]) => { if (k[1] === ':' && k[0] === 'c') { const {cel, cen, ...x} = v; return [k, x]; } return [k, v]; }), sig, at: t};
    }
    if (!(t - d.at < RESPALDO.dias * DIA) || d.at > t) throw new Aviso('viejo'); return this.enFila(async () => {
      let n = 0, ya = 0, no = 0; for (const [k, v] of (Array.isArray(d.sube) ? d.sube : []).slice(0, 120)) {
        if (typeof k !== 'string' || !RESPALDO.k.test(k) || (k[0] === 'i' ? !/^[a-z0-9]{8}$/.test(v) : !v || typeof v !== 'object' || Array.isArray(v)) || /^[ce]/.test(k) && v.id !== k.slice(2) || k[0] === 'c' && !/^[a-f0-9]{64}$/.test(v.h)) { no++; continue; }
        if (await this.s.get(k) !== undefined) { ya++; continue; } if (await this.s.get('x:' + k)) { no++; continue; } await this.s.put(k, v); n++;
        // un equipo que vuelve se enlaza otra vez con quienes siguen teniendo cuenta
        if (k[0] === 'e') for (const i of Array.isArray(v.mi) ? v.mi : []) { const o = await this.s.get('c:' + i); if (o && !o.eq.includes(v.id)) { o.eq.push(v.id); await this.s.put('c:' + i, o); } }
      } return {n, ya, no};
    });
  }
  async borrado(l) { const t = Date.now(); await this.s.put(Object.fromEntries(l.map(k => ['x:' + k, t]))); }
  async cuida(c) { const j = await this.s.get('j:' + c.u); await alDiaPlantel(this.env); return !!j && fiable(c) && j.reg === 'la1' && CUENTAS.some(([l, a, b]) => l === 'T' && plano(a + '#' + b) === plano(j.n + '#' + j.t)); }
  /* solo los ve quien cuida la página */
  async fallos(c, {borra}) {
    if (!await this.cuida(c)) throw new Aviso('dueno', 403); if (borra === 'todos') await this.s.delete([...(await this.s.list({prefix: 'f:', limit: 120})).keys()]); else if (/^[a-f0-9]{16}$/.test(borra)) await this.s.delete('f:' + borra);
    return {l: [...(await this.s.list({prefix: 'f:', limit: 120})).values()].sort((a, b) => b.at - a.at), re: (await this.casos()).filter(x => x.e === 'n' && x.g === x.id).map(x => x.at)};
  }
  /* ---------- reportes de la gente ---------- */
  // k: el reporte; K: su captura, aparte para que la lista no pese. Los que hablan de lo mismo comparten «g», y el estado es de todo el grupo
  async casos() { return [...(await this.s.list({prefix: 'k:', limit: 1000})).values()].sort((a, b) => a.at - b.at); }
  async quitaR(l) { const K = l.flatMap(x => ['k:' + x.id, 'K:' + x.id]); for (let i = 0; i < K.length; i += 120) await this.s.delete(K.slice(i, i + 120)); }
  async guardaR(l) { for (let i = 0; i < l.length; i += 120) await this.s.put(Object.fromEntries(l.slice(i, i + 120).map(x => ['k:' + x.id, x]))); }
  /* lo que esta persona reportó y ya quedó, mientras no lo haya visto */
  async arreglados(c) { return (await this.casos()).filter(x => persona(x.u) === persona(c.u) && x.e === 'l' && !x.vi).map(x => ({id: x.id, x: x.x.slice(0, 120), r: x.r})); }
  reporte(c, d) {
    return this.enFila(async () => {
      const t = Date.now(), x = recto(d.x, REPORTES.texto), L = await this.casos(), hoy = L.filter(y => t - y.at < DIA), uno = (v, re) => typeof v === 'string' && re.test(v) ? v : '';
      if (!/^(falla|dato|idea)$/.test(d.k) || d.foto && !(typeof d.foto === 'string' && d.foto.length <= REPORTES.foto && FOTO.test(d.foto))) throw new Aviso('datos'); if (x.length < 10) throw new Aviso('corto');
      if (hoy.filter(y => persona(y.u) === persona(c.u)).length >= REPORTES.dia) throw new Aviso('reportes', 429); if (hoy.length >= REPORTES.todos || L.length >= REPORTES.guardados) throw new Aviso('reportesT', 429);
      const id = alAzar(10), igual = L.find(y => y.e !== 'l' && y.k === d.k && mismoCaso(y.x, x));
      const y = {id, g: igual?.g || id, k: d.k, x, c: campeon(d.c), w: uno(d.w, /^[a-z]{1,12}$/), v: uno(d.v, /^\w{1,12}$/), a: uno(d.a, /^[\d.]{1,6}$/), nv: uno(d.n, /^[A-Za-z]{2,10} \d{0,4}, [A-Za-z]{2,10}$/), fp: uno(d.fp, /^[a-z\d ,]{1,90}$/), f: d.foto ? 1 : 0, u: c.u, at: t, e: igual?.e || 'n', ea: t, r: ''};
      await this.s.put({['k:' + id]: y, ...(d.foto ? {['K:' + id]: d.foto} : {})}); await this.programar(); return {ok: 1, id};
    });
  }
  /* los míos, para ver en qué van. Con «visto» deja de avisar los que ya quedaron */
  async misR(c, {visto}) {
    const l = (await this.casos()).filter(x => persona(x.u) === persona(c.u)); if (visto) { const n = l.filter(x => x.e === 'l' && !x.vi); n.forEach(x => x.vi = 1); await this.guardaR(n); }
    return {l: l.reverse().map(({id, k, x, w, e, r, at, f}) => ({id, k, x, w, e, r, at, f}))};
  }
  /* la captura la ve quien la mandó y quien cuida la página */
  async foto(c, {id}) { const x = await this.s.get('k:' + recto(id, 10)); if (!x || persona(x.u) !== persona(c.u) && !await this.cuida(c)) throw new Aviso('noexiste', 404); return {foto: await this.s.get('K:' + x.id) || ''}; }
  /* la lista completa: solo para quien cuida la página */
  todosR(c, d) {
    return this.enFila(async () => {
      if (!await this.cuida(c)) throw new Aviso('dueno', 403); const t = Date.now(), L = await this.casos(), x = L.find(y => y.id === d.id), G = x ? L.filter(y => y.g === x.g) : [];
      if (d.id && !x) throw new Aviso('noexiste', 404);
      if (x && /^[nel]$/.test(d.e)) { const r = d.e === 'l' ? recto(d.r, 200) : ''; for (const y of G) { if (y.e !== d.e || y.r !== r) { y.ea = t; delete y.vi; } y.e = d.e; y.r = r; } await this.guardaR(G); }
      if (x && d.junta) { const o = L.find(y => y.id === d.junta); if (!o || o.g === x.g) throw new Aviso('datos'); for (const y of G) { y.g = o.g; if (y.e !== o.e || y.r !== o.r) { y.ea = t; delete y.vi; } y.e = o.e; y.r = o.r; } await this.guardaR(G); }
      if (x && d.separa && G.length > 1) { const queda = G.filter(y => y !== x); if (x.g === x.id) { queda.forEach(y => y.g = queda[0].id); await this.guardaR(queda); } x.g = x.id; await this.guardaR([x]); }
      if (x && d.borra) await this.quitaR(G); const F = d.borra ? L.filter(y => !G.includes(y)) : L, J = new Map(); for (const u of new Set(F.map(y => y.u))) { const j = await this.s.get('j:' + u); if (j) J.set(u, j.n + '#' + j.t); }
      return {l: F.map(({u, vi, ...y}) => ({...y, q: J.get(u) || '', p: persona(u).slice(0, 8)}))};
    });
  }
  /* ---------- pedidos ---------- */
  async hacer(op, d, req) {
    if (op === 'fallo') return this.fallo(d, req.headers.get('x-ip') || '');
    if (op === 'usa') return this.usa(d, req.headers.get('x-ip') || '');
    if (op === 'anota' && req.headers.get('x-dentro')) return this.anota(d); // solo lo llama el historial, desde el mismo servidor
    if (op === 'entrar') return this.entrar(d, req.headers.get('x-ip') || '', req.headers.get('x-llave'));
    if (op === 'muda' || op === 'mudado') return this.muda(op, d, req.headers.get('x-ip') || '');
    if (op === 'invitacion') { const ip = 'i' + req.headers.get('x-ip'), t = Date.now(), v = this.puerta[ip] = (this.puerta[ip] || []).filter(x => t - x < 36e5); if (v.length >= 60) throw new Aviso('despacio', 429); v.push(t); const pa = await this.pase(d.inv); if (pa) { let lleno = 0; try { await this.cabe(pa); } catch { lleno = 1; } return {nom: pa.nom, pase: 1, lleno}; } const e = await this.porCodigo(d.inv); return {nom: e.nom, n: (await this.gente(e)).uno.length}; }
    const c = await this.yo(req.headers.get('x-llave'));
    if (op === 'yo') return this.cuenta(c);
    if (op === 'sugerir') return this.sugerir(d);
    if (op === 'donde') return this.donde(d);
    if (op === 'borrarme') return this.borrarme(c);
    if (op === 'celular') return this.celular(c, d);
    if (op === 'pases') return this.pases(c, d);
    if (op === 'fallos') return this.fallos(c, d);
    if (op === 'usos') return this.usos(c);
    if (op === 'respaldo') return this.respaldo(c, d);
    if (op === 'reporte') return this.reporte(c, d);
    if (op === 'reportes') return this.misR(c, d);
    if (op === 'casos') return this.todosR(c, d);
    if (op === 'foto') return this.foto(c, d);
    if (op === 'perfil' || op === 'minutos' || op === 'vivo') { const cola = Object.hasOwn(COLASQ, d.cola) ? d.cola : 'todas'; let u = c.u; if (d.cuenta) { const o = await this.s.get('c:' + recto(d.cuenta, 10)); if (!o || !o.eq.some(x => c.eq.includes(x))) throw new Aviso('noexiste', 404); u = o.u; } else if (d.id) u = await this.quien(d.reg, d.id); if (op === 'vivo') return this.vivo(u); const r = await this[op === 'perfil' ? 'leer' : 'minutos'](u, cola, [20, 40, 60].includes(d.n) ? d.n : 20); return op === 'perfil' && persona(u) !== persona(c.u) ? {...r, g: r.g.filter(m => !m.pv)} : r; } // las personalizadas solo las ve quien las jugó: Riot pide permiso para enseñarlas a otros
    if (op === 'camino') { c.cam = pasos(d.cam); await this.s.put('c:' + c.id, c); return {cam: c.cam}; }
    if (op === 'meta') { c.me = Array.isArray(d.me) && /^(mu|cs|kp|vi)$/.test(d.me[0]) && Number.isFinite(d.me[1]) ? [d.me[0], d.me[1]] : null; await this.s.put('c:' + c.id, c); return {me: c.me}; }
    if (op === 'crear') return this.crear(c, d);
    if (op === 'unirse') { const e = await this.porCodigo(d.inv); await this.sumar(e, c); return this.ver(c, e); }
    if (op === 'equipo') return this.ver(c, await this.mio(c, d.eq));
    if (op === 'review') return this.review(c, d);
    if (op === 'salir') { const e = await this.salir(c, d.eq, recto(d.quien, 10) || c.id); return e && e.mi.includes(c.id) ? this.ver(c, e) : {ok: 1}; }
    if (op === 'codigo') { const e = await this.mio(c, d.eq); this.dueno(c, e); await this.s.delete('i:' + e.cod); await this.borrado(['i:' + e.cod]); e.cod = alAzar(12); await this.s.put({['i:' + e.cod]: e.id, ['e:' + e.id]: e}); return {cod: e.cod}; }
    if (op === 'vivos') { const e = await this.mio(c, d.eq), l = await Promise.all((await this.gente(e)).uno.map(async id => { const m = await this.s.get('c:' + id); try { const v = m && (await this.vivo(m.u)).v, x = v?.p.find(z => z.yo); return x ? {id, c: x.c, q: v.q, ini: v.ini, g: v.g} : null; } catch { return null; } })); return {l: l.filter(Boolean)}; }
    if (op === 'nombre') { const e = await this.mio(c, d.eq), n = recto(d.nom, 24); this.dueno(c, e); if (n.length < 3) throw new Aviso('nombre'); e.nom = n; await this.s.put('e:' + e.id, e); return {nom: n}; }
    if (op === 'draft') return this.draft(c, d);
    if (op === 'bans') return this.bans(c, d);
    throw new Aviso('noexiste', 404);
  }
  async fetch(req) {
    try {
      const t = await req.text(); if (t.length > (LARGOS[new URL(req.url).pathname.slice(3)] || LARGO) && !req.headers.get('x-dentro')) throw new Aviso('datos', 413); let d; try { d = JSON.parse(t || '{}'); } catch { throw new Aviso('datos'); }
      return Response.json(await this.hacer(new URL(req.url).pathname.slice(3), d && typeof d === 'object' ? d : {}, req));
    } catch (x) { if (!(x instanceof Aviso)) { console.log('quinteto: ' + (x.stack || x.message)); await this.fallo({m: new URL(req.url).pathname.slice(3, 20) + ': ' + x.message, p: ['servidor']}, 'servidor').catch(() => {}); } return Response.json({error: x instanceof Aviso ? x.message : 'servidor', ...x.mas}, {status: x instanceof Aviso ? x.st : 500}); }
  }
  /* limpieza diaria: partidas de más de 45 días y jugadores buscados que no tienen cuenta y nadie ha visto en una semana */
  /* junta los nombres sueltos con los trozos: fuera los de hace más de un mes y, si aun así son demasiados, los más viejos */
  async juntar(t) {
    const I = new Map(), sueltos = [], T = await this.s.list({prefix: 'N:'}); for (const l of T.values()) for (const [c, ...d] of l) I.set(c, d);
    for (let ini; ;) { const l = await this.s.list({prefix: 'n:', limit: 1000, ...(ini ? {startAfter: ini} : {})}); for (const [k, x] of l) { ini = k; sueltos.push(k); I.set(k.slice(2), x); } if (l.size < 1000) break; }
    const L = [...I].filter(([, d]) => t - d[4] < NOMBRES_DIAS * DIA).sort((a, b) => b[1][4] - a[1][4]).slice(0, NOMBRES_MAX), sale = new Set(T.keys());
    for (let i = 0; i < L.length; i += TROZO) { const k = 'N:' + String(i / TROZO).padStart(4, '0'); sale.delete(k); await this.s.put(k, L.slice(i, i + TROZO).map(([c, d]) => [c, ...d])); }
    return [...sale, ...sueltos]; // esto ya sobra: se borra después de haber guardado los trozos
  }
  async programar() { if (!await this.s.getAlarm()) await this.s.setAlarm(Date.now() + DIA); }
  async alarm() {
    const t = Date.now(), con = new Set([...(await this.s.list({prefix: 'c:'})).values()].map(c => c.u)), fuera = []; this.puerta = {};
    for (const [k, j] of await this.s.list({prefix: 'j:'})) if (!con.has(k.slice(2)) && t - Math.max(0, ...Object.values(j.ids).map(x => x.at)) > 7 * DIA) fuera.push(k);
    for (const [k, x] of await this.s.list({prefix: 'u:'})) if (t - x.at > 6e5) fuera.push(k);
    for (const prefix of ['r:', 'w:']) for (const [k, r] of await this.s.list({prefix})) if (t - r[1] > 7 * DIA) fuera.push(k);
    for (const [k, x] of await this.s.list({prefix: 'f:'})) if (t - x.at > FALLOS.dias * DIA) fuera.push(k);
    for (const k of (await this.s.list({prefix: 's:'})).keys()) if (t - Date.parse(k.slice(2)) > USO.dias * DIA) fuera.push(k);
    for (const [k, x] of await this.s.list({prefix: 'x:'})) if (t - x > (RESPALDO.dias + 2) * DIA) fuera.push(k);
    for (const x of await this.casos()) if (x.e === 'l' ? t - x.ea > REPORTES.cerrado * DIA : t - x.at > REPORTES.dias * DIA) fuera.push('k:' + x.id, 'K:' + x.id);
    fuera.push(...await this.juntar(t));
    for (const prefix of ['m:', 't:']) for (let ini; ;) { const l = await this.s.list({prefix, limit: 400, ...(ini ? {startAfter: ini} : {})}); for (const [k, m] of l) { ini = k; if (t - m.at > 45 * DIA) fuera.push(k); } if (l.size < 400) break; }
    for (let i = 0; i < fuera.length; i += 120) await this.s.delete(fuera.slice(i, i + 120)); this.nom = null;
    await this.s.setAlarm(t + DIA);
  }
}
/* la puerta: solo desde la página publicada, con POST y tamaño corto */
async function puertaQ(req, env, h) {
  const H = {...h, 'access-control-allow-headers': 'content-type,x-llave', 'access-control-allow-methods': 'POST', 'access-control-max-age': '86400'};
  if (req.method === 'OPTIONS') return new Response(null, {status: 204, headers: H});
  if (req.method !== 'POST') return new Response(null, {status: 405, headers: H});
  if (+req.headers.get('content-length') > (LARGOS[new URL(req.url).pathname.slice(3)] || LARGO)) return Response.json({error: 'datos'}, {status: 413, headers: H});
  try {
    const r = await env.QUINTETO.get(env.QUINTETO.idFromName('prueba')).fetch(new Request('https://q' + new URL(req.url).pathname, {method: 'POST', body: await req.text(), headers: {'x-ip': req.headers.get('cf-connecting-ip') || '', 'x-llave': req.headers.get('x-llave') || ''}}));
    return new Response(r.body, {status: r.status, headers: {...H, 'content-type': 'application/json; charset=utf-8'}});
  } catch (x) { console.log(x.message); return Response.json({error: 'servidor'}, {status: 503, headers: H}); }
}
