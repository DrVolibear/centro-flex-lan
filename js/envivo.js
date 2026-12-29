// La partida que se está jugando: convierte lo que da el juego en esta PC en equipos, oro, objetivos y etiquetas. Lógica pura, sin pantalla.
import {ALL, FRONT, INIT, HOOK, DIVE, STILL, phys, mag} from './campeones.js?v=20261229d';
import {objeto} from './partidas.js?v=20261229d';
import {perfil, repartir} from './recomendar.js?v=20261229d';
import {reparto} from './adaptar.js?v=20261229d';
export const TG = {FRONT, INIT, HOOK, DIVE, STILL, phys, mag};
const POS = {TOP: 0, JUNGLE: 1, MIDDLE: 2, BOTTOM: 3, UTILITY: 4};
const plano = t => String(t || '').toLowerCase().replace(/[^a-z0-9]/g, '');
let NOM = null;
/* el juego da el nombre interno del campeón (game_character_displayname_LeeSin); pas = las pasivas de builds.json, que lo traen */
export function campeon(bruto, visible, pas) {
  if (!NOM && pas) { NOM = {}; for (const c of ALL) { NOM[plano(c)] = c; if (pas[c]) NOM[plano(pas[c][2])] = c; } }
  const m = NOM || Object.fromEntries(ALL.map(c => [plano(c), c]));
  return m[plano(String(bruto || '').split('_').pop())] || m[plano(visible)] || visible || '';
}

/* ---------- equipos ---------- */
/* x = lo que manda la app; B = builds.json. Devuelve los dos equipos ordenados por línea, con el tuyo primero */
/* LoL dice el campeón del disfraz: con Neeko aparece otro por un rato. El campeón de cada persona no cambia en la partida, así que vale el que más tiempo ha tenido.
   Q = memoria de la partida, x = lo que manda la app. Devuelve los diez, cada quien con el suyo */
export function quienes(Q, x) {
  const t = x.t || 0; if (Q.t !== undefined && t < Q.t - 5) for (const k in Q) delete Q[k]; Q.t = t; Q.de ??= {};
  return (x.j || []).map(p => { const V = Q.de[p.n ? p.n + '#' + p.t : p.eq + p.pos] ??= {}, v = V[p.raw || p.c] ??= {n: 0, c: p.c, raw: p.raw}; v.n++; const m = Object.values(V).reduce((a, b) => b.n > a.n ? b : a); return m.raw === p.raw && m.c === p.c ? p : {...p, c: m.c, raw: m.raw}; });
}
export const deArena = x => x?.mapa === 30 || /^CHERRY/i.test(x?.modo || '');
export function ordenar(x, B, share = () => 0) {
  const grieta = x.mapa === 11 || x.modo === 'CLASSIC', j = (x.j || []).map((p, i) => ({...p, i, c: campeon(p.raw, p.c, B?.pas), r: POS[p.pos] ?? -1, id: p.t ? p.n + '#' + p.t : '', yo: !!x.yo && (p.n + '#' + p.t === x.yo || p.n === x.yo), oro: valor(p.it, B?.obj)}));
  const yo = j.find(p => p.yo), mio = yo?.eq || 'ORDER', lado = eq => {
    const l = j.filter(p => p.eq === eq); if (!grieta) return l.map((p, i) => ({...p, r: i, lin: false}));
    // sin líneas del juego (partidas personalizadas), cada quien va a la suya más probable
    if (l.length <= 5 && new Set(l.map(p => p.r)).size !== l.length || l.some(p => p.r < 0)) { let a = ['', '', '', '', '']; for (const p of l.slice(0, 5)) a = repartir(a, p.c, share); l.forEach(p => { p.r = a.indexOf(p.c); }); }
    return l.sort((a, b) => a.r - b.r).map(p => ({...p, lin: true}));
  };
  /* Arena: seis equipos de tres. Si LoL no separa bien los equipos, solo se da por tuya tu propia fila */
  if (deArena(x)) { const l = j.map((p, i) => ({...p, r: i, lin: false})), m = l.filter(p => p.eq === mio), nos = !yo ? [] : m.length < 4 ? m : l.filter(p => p.yo), riv = l.filter(p => !nos.includes(p)); return {grieta: false, clasica: false, arena: true, azul: true, nos, riv, yo: nos.find(p => p.yo) || null, t: x.t || 0}; }
  const nos = lado(mio), riv = lado(mio === 'ORDER' ? 'CHAOS' : 'ORDER');
  return {grieta, clasica: normal(x) && grieta, azul: mio === 'ORDER', nos, riv, yo: nos.find(p => p.yo) || null, t: x.t || 0};
}
/* la Grieta de siempre; la Herramienta de práctica tiene los mismos tiempos */
export const normal = x => x.modo === 'CLASSIC' || x.modo === 'PRACTICETOOL' && x.mapa === 11;
/* lo que cuestan los objetos que lleva encima: es lo único del oro que el juego enseña de los diez */
export const valor = (it, O) => (it || []).reduce((a, [i, n]) => a + (O?.[i]?.[1] || 0) * (n || 1), 0);
export function oro(E) {
  const s = l => l.reduce((a, p) => a + p.oro, 0), a = s(E.nos), b = s(E.riv);
  return {a, b, d: a - b, filas: parejas(E)};
}
/* quién va contra quién: por línea y, si no coinciden (en práctica el juego no manda los roles), en orden. Nadie se queda sin fila: [nuestro o null, rival o null, línea o -1] */
export function parejas(E) {
  if (!E.grieta) return [...Array(Math.max(E.nos.length, E.riv.length)).keys()].map(i => [E.nos[i] || null, E.riv[i] || null, -1]);
  const F = [], ya = new Set(); for (let r = 0; r < 5; r++) { const a = E.nos.find(p => p.r === r), b = E.riv.find(p => p.r === r); if (a && b) { F.push([a, b, r]); ya.add(a).add(b); } }
  const A = E.nos.filter(p => !ya.has(p)), B = E.riv.filter(p => !ya.has(p)); for (let i = 0; i < Math.max(A.length, B.length); i++) F.push([A[i] || null, B[i] || null, -1]);
  const l = f => f[2] >= 0 ? f[2] : f[0]?.r ?? f[1].r; return F.sort((x, y) => l(x) - l(y));
}
/* el juego da los CS de 10 en 10, y así se enseñan. Solo para el ritmo por minuto se supone que entre un cambio y otro siguen al mismo paso: si no, bajaría y saltaría sin motivo. Nunca pasa de 9 más. M = memoria de la partida */
const PASIVO = 2.04;
export function cuentaCS(M, p, t) {
  const k = p.eq + p.i, n = p.cs || 0; let q = M[k]; if (!q || n !== q.n) q = M[k] = {n, t: q || t < 30 ? t : 0};
  return !n ? 0 : q.t ? Math.min(n + 9, n * t / q.t) : n + 4.5;
}
/* LoL no cuenta lo que un rival farmea sin que lo vean, sobre todo en la jungla, y después no lo corrige. Se nota porque sus objetos valen mucho más de lo que explican esos CS:
   lo que lleva encima, menos el oro que llega solo y el de bajas y asistencias. Un CS da unos 20 de oro; con más de 34 por cada uno, faltan. Medido en una partida entera: solo salta con quien de verdad le faltaban. Una vez que falta, falta hasta el final: por eso se recuerda durante la partida, porque se nota justo después de que compra y en otros ratos no */
export function faltanCS(M, p, t) {
  const k = 'f' + p.eq + p.i; if (M[k]) return true; if (t < 420 || p.cs === undefined || p.lin && p.r > 3) return false;
  const g = (p.oro || 0) - (500 + (t - 65) * PASIVO + (p.k || 0) * 300 + (p.a || 0) * 150); return M[k] = g > 600 && g / (p.cs + 5) > 34;
}
/* a quién le faltan CS en esta partida, por si el panel se abre o se recarga a la mitad. k = qué partida es, t = hasta qué segundo iba: si el reloj retrocede, es otra. Solo campeones, sin nombres */
const leeF = (k, t) => { try { const g = JSON.parse(localStorage.getItem('flex-falta')); return g && g.k === k && Array.isArray(g.l) && t >= g.t - 60 ? g.l : []; } catch { return []; } };
export function marcaFalta(M, L, k, t) {
  const ya = leeF(k, t), l = L.filter(p => { if (ya.includes(p.eq + p.c)) M['f' + p.eq + p.i] = true; return p.falta = faltanCS(M, p, t); }).map(p => p.eq + p.c);
  if (l.some(c => !ya.includes(c))) try { localStorage.setItem('flex-falta', JSON.stringify({k, t: Math.round(t), l})); } catch {}
}
/* LoL tarda en decir los CS de un rival que no se ve. Segundos desde el último cambio, si ya son demasiados: 10 CS tardan menos de dos minutos y medio en cualquier línea. 0 = al día, o no se sabe */
export const sinDato = (M, p, t) => { const q = M[p.eq + p.i], h = q?.si ? t - Math.max(q.t, 90) : 0; return h > 150 ? h : 0; };
/* CS por minuto; antes de los dos minutos todavía no dice nada */
export const porMin = (p, t) => p && !p.falta && t >= 120 && p.cs !== undefined ? (p.ce ?? p.cs) / (t / 60) : null;
/* CS por minuto que se lleva en cada rango: top, jungla, mid y ADC. Promedio de 972 clasificatorias de LAN de 15 minutos o más, según OP.GG, 23 de diciembre de 2026 */
export const CSR = {IRON: [5.5, 5.7, 5.1, 5.2], BRONZE: [6.0, 6.0, 5.1, 5.7], SILVER: [6.0, 6.1, 5.9, 6.4], GOLD: [6.2, 6.1, 6.0, 6.4], PLATINUM: [6.5, 6.5, 6.3, 6.8], EMERALD: [6.8, 6.8, 6.7, 7.2], DIAMOND: [6.9, 7.0, 6.8, 7.6], MASTER: [7.2, 7.1, 7.2, 7.8], GRANDMASTER: [7.5, 7.3, 7.4, 8.0]};
/* esos promedios son de partidas enteras (28 minutos), y el primer minuto no hay súbditos: temprano la meta tiene que ser más baja */
export const metaYa = (v, t) => t >= 1680 ? v : Math.max(0, v * 28 / 27 * (t - 60) / t);
export function metaCS(p, f, cola, el, t = 1680) {
  const pf = f?.pf, g = pf && (cola === 440 ? pf.flex || pf.solo : pf.solo || pf.flex), k0 = el || g?.k, k = k0 === 'CHALLENGER' ? 'GRANDMASTER' : k0, r = (p.hz || []).some(q => /Smite/i.test(q)) ? 1 : p.r, v = CSR[k]?.[r];
  return v ? {v: metaYa(v, t), fin: v, n: RCS[k], k, mio: !el} : null;
}
/* cómo vas tú: contra tu rival y contra lo tuyo de siempre. Con menos de 5 partidas de este campeón se mira tu línea en tus últimas partidas; nunca se mezclan líneas */
export function ritmo(E, f, cola, el) {
  const p = E.yo; if (!p) return null; const riv = parejas(E).find(q => q[0] === p)?.[1] || null, K = E.nos.reduce((a, q) => a + (q.k || 0), 0), c = (f?.pf?.ch || []).find(y => y.c === p.c && y.n >= 5 && y.min);
  const L = E.grieta && !c ? (f?.ul || []).filter(g => g.r === p.r && g.min >= 15) : [], m = L.reduce((a, g) => a + g.min, 0), s = c ? c.cs / c.min : L.length > 2 ? L.reduce((a, g) => a + g.cs, 0) / m : null;
  return {p, riv, me: E.clasica ? metaCS(p, f, cola, el, E.t) : null, m: porMin(p, E.t), mr: riv?.hace ? (riv.cs || 0) / ((E.t - riv.hace) / 60) : porMin(riv, E.t), mio: s && E.clasica ? metaYa(s, E.t) : s, conEl: !!c, kp: K ? Math.min(100, Math.round(((p.k || 0) + (p.a || 0)) / K * 100)) : null, vi: p.vi};
}
/* mientras carga la partida LoL ya dice «nivel 1, sin habilidades», con el reloj quieto. Empezó cuando LoL lo anuncia (d.ini, desde la app 6.0) y el reloj avanza */
export function empezo() { let u = null, si = false; return d => { if (!d) { u = null; return si = false; } const t = d.t || 0; if (!si) si = t > 60 || d.ini !== false && u !== null && t >= 1 && t > u; u = t; return si; }; }
/* puntos de habilidad que ya se gastaron. Elise, Jayce, Karma y Nidalee empiezan con la R puesta, y esa no cuenta */
const RGRATIS = ['Elise', 'Jayce', 'Karma', 'Nidalee'];
export function gastados(x, p) { const h = x.hab || {}, n = p.nv || x.nivel || 1, v = ['Q', 'W', 'E', 'R'].map(k => h[k]); if (v.some(y => y === undefined)) return n; const s = v.reduce((a, y) => a + y, 0) - (RGRATIS.includes(p.c) && h.R > 0 ? 1 : 0); return Math.max(0, Math.min(18, s)); }
/* cuál toca subir: el primer punto del orden que todavía no se ha puesto, aunque la persona se haya salido del plan. ya = casillas puestas; hay = le queda un punto por gastar */
export function toca(x, p, nivs) {
  const h = {...x.hab}, ya = nivs.map(() => false), n = gastados(x, p); if (['Q', 'W', 'E', 'R'].some(k => h[k] === undefined)) return {v: n, q: nivs[n] || '', ya: nivs.map((_, v) => v < n), hay: false};
  if (RGRATIS.includes(p.c) && h.R > 0) h.R--; let v = -1; nivs.forEach((q, i) => { if (h[q] > 0) { h[q]--; ya[i] = true; } else if (v < 0) v = i; });
  return {v, q: nivs[v] || '', ya, hay: v >= 0 && (p.nv || x.nivel || 1) > n && !(nivs[v] === 'R' && (p.nv || 1) < 6)};
}

/* ---------- piezas de un objeto ---------- */
/* it = lo que lleva encima [[id, cantidad]]. Cada pieza: {i, ya, falta (oro que falta, descontando lo que ya tiene), h: piezas} */
export function piezas(i, it, O) {
  const hay = new Map(); for (const [k, n] of it || []) hay.set(k, (hay.get(k) || 0) + (n || 1));
  const nodo = k => { if (hay.get(k) > 0) { hay.set(k, hay.get(k) - 1); return {i: k, ya: true, falta: 0, h: []}; } const h = (O[k]?.[3] || []).map(nodo), p = O[k]?.[1] || 0; return {i: k, ya: false, h, falta: Math.max(0, p - h.reduce((a, y) => a + (O[y.i]?.[1] || 0), 0)) + h.reduce((a, y) => a + y.falta, 0)}; };
  return nodo(i);
}
/* lo más completo que alcanza con el oro que tiene */
export function alcanza(n, oro) { const l = []; (function ve(y) { if (y.ya) return; if (y.falta <= oro) { l.push(y); return; } y.h.forEach(ve); })(n); return l.sort((a, b) => b.falta - a.falta)[0] || null; }

/* todo lo que se puede comprar de una vez hacia los objetos de la build, en orden y sin pasar de seis casillas. En ARAM solo se compra al morir, así que importa cada moneda. it = lo que lleva */
export function compra(van, it, O, oro) {
  const l = []; let m = (it || []).map(y => [y[0], y[1] || 1]), g = oro;
  for (const i of van) while (l.length < 4) {
    const n = piezas(i, m, O), a = n.ya ? null : alcanza(n, g); if (!a) break; const quedan = k => m.filter(y => O[y[0]]?.[1] > 0).length - k; let usa = 0; (function cuenta(y) { if (y.ya) usa++; else y.h.forEach(cuenta); })(a); if (quedan(usa) >= 6) return {l, resta: Math.max(0, Math.floor(g))}; g -= a.falta; l.push(a.i); (function quita(y) { if (y.ya) { const q = m.find(z => z[0] === y.i); if (q && !--q[1]) m = m.filter(z => z !== q); } else y.h.forEach(quita); })(a); m.push([a.i, 1]); if (a.i === i) break;
  }
  return {l, resta: Math.max(0, Math.floor(g))};
}

/* ---------- objetivos ---------- */
/* de qué equipo es quien mató: el juego da solo el nombre */
export const equipoDe = (x, e) => { const q = n => (x.j || []).find(p => p.n === n || p.n + '#' + p.t === n)?.eq; return q(e.k) || (e.as || []).map(q).find(Boolean) || ''; };
/* faltan: segundos para que salga; 0 = ya está; null = no vuelve o no se sabe */
export function objetivos(x) {
  if (!normal(x)) return null;
  const t = x.t || 0, ev = x.ev || [], ult = l => l.length ? l.at(-1).t : null, f = v => v === null ? null : Math.max(0, v - t);
  const D = ev.filter(e => e.n === 'DragonKill'), n = {ORDER: 0, CHAOS: 0, '': 0}, cual = {ORDER: [], CHAOS: [], '': []}; let anc = false, sale = 300;
  for (const e of D) { const eq = equipoDe(x, e); if (/elder/i.test(e.dr || '')) { anc = true; sale = e.t + 360; continue; } n[eq]++; cual[eq].push(e.dr || ''); anc = n.ORDER > 3 || n.CHAOS > 3; sale = e.t + (anc ? 360 : 300); }
  const bar = ult(ev.filter(e => e.n === 'BaronKill')), her = ult(ev.filter(e => e.n === 'HeraldKill')), lar = ev.filter(e => e.n === 'HordeKill').length;
  return {dragon: {n: anc ? 'Dragón Anciano' : 'Dragón', en: f(sale)}, baron: {n: 'Barón', en: f(bar === null ? 1200 : bar + 360)},
    larvas: {n: 'Larvas', en: lar >= 3 || t >= 885 ? null : f(480)}, heraldo: {n: 'Heraldo', en: her !== null || t >= 1185 ? null : f(900)}, drag: n, cual};
}
/* lo que toca en la fosa de arriba: larvas, después heraldo y después barón */
export const arriba = o => !o ? null : o.larvas.en > 0 ? o.larvas : o.heraldo.en !== null && o.larvas.en === null ? o.heraldo : o.larvas.en === 0 ? o.larvas : o.baron;
/* lo que lleva cada equipo: Barón 3 minutos y Dragón Anciano 2:30. Se pierde al morir: van = cuántos siguen con vida desde entonces (0: ya nadie lo lleva, y se dice) */
export function mejoras(x, muertos = {}) {
  if (!normal(x)) return []; const t = x.t || 0, ev = x.ev || [], es = (p, n) => p.n === n || p.n + '#' + p.t === n, sabe = ev.some(e => e.n === 'ChampionKill') || (x.j || []).some(p => p.mu !== undefined);
  return [['BaronKill', 'Barón', 180, 'ba'], ['DragonKill', 'Dragón Anciano', 150, 'dr']].flatMap(([n, nom, dura, k]) => { const e = ev.filter(e => e.n === n && (n === 'BaronKill' || /elder/i.test(e.dr || ''))).at(-1); if (!e || t - e.t >= dura) return []; const eq = equipoDe(x, e); if (!eq) return [{n: nom, eq, en: e.t + dura - t, van: null, k}];
    const quien = !sabe ? [] : (x.j || []).filter(p => p.eq === eq && !p.mu && !(muertos[n + e.t] || []).includes(p.n + p.raw) && !ev.some(m => m.n === 'ChampionKill' && m.t >= e.t && es(p, m.v))).map(p => p.n + p.raw); return [{n: nom, eq, en: e.t + dura - t, van: sabe ? quien.length : null, quien, k}]; });
}
/* quién estaba muerto cuando cayó el Barón o el Anciano: hay que anotarlo en ese momento */
export function anota(M, x) { for (const e of x.ev || []) if ((e.n === 'BaronKill' || e.n === 'DragonKill') && x.t - e.t < 5) M[e.n + e.t] ??= (x.j || []).filter(p => p.mu).map(p => p.n + p.raw); }
/* inhibidores (5 minutos) y torres del nexo (3 minutos) que van a volver. l = línea: L arriba, C medio, R abajo */
const LUGAR = {ORDER: {L: [.076, .76], C: [.216, .785], R: [.233, .917]}, CHAOS: {L: [.76, .081], C: [.783, .216], R: [.918, .24]}}, TORRE = {ORDER: [[.118, .847], [.147, .879]], CHAOS: [[.851, .121], [.881, .152]]};
/* LoL los llama de dos maneras: «Barracks_T2_L1» y «Turret_T1_C_02_A», o «Inhib_TOrder_L0_P1_…» y «Turret_TChaos_L1_P4_…», donde L0 es bot, L1 mid y L2 top, y P4 y P5 son las del nexo. Comprobado con las 28 piezas del mapa en los archivos de LoL: en el lado azul P4 es la de abajo y en el rojo, la de arriba */
function edificio(q) {
  const m = /T(1|2|Order|Chaos)_(?:L(\d)_P(\d)|([LCR]))/i.exec(q || ''); if (!m) return null;
  const az = /1|order/i.test(m[1]), nx = m[2] ? m[2] === '1' && (az ? {4: 2, 5: 1} : {4: 1, 5: 2})[m[3]] : +(/_C_0?([12])(_|$)/.exec(q)?.[1] || 0);
  return {eq: az ? 'ORDER' : 'CHAOS', ln: m[2] ? 'RCL'[m[2]] : m[4].toUpperCase(), nx: nx || 0};
}
export function vuelven(x) {
  if (!normal(x)) return []; const t = x.t || 0, l = new Map();
  for (const e of x.ev || []) {
    const m = edificio(e.q); if (!m?.ln) continue; const {eq, ln, nx} = m;
    if (e.n === 'InhibKilled') l.set(eq + ln, {n: 'Inhibidor de ' + {L: 'top', C: 'mid', R: 'bot'}[ln], eq, en: e.t + 300 - t, p: LUGAR[eq][ln]});
    else if (e.n === 'TurretKilled' && nx) l.set(eq + 'T' + nx, {n: 'Torre del nexo', eq, en: e.t + 180 - t, p: TORRE[eq][nx - 1]});
  }
  return [...l.values()].filter(q => q.en > 0).sort((a, b) => a.en - b.en);
}
export const reloj = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

/* ---------- cada jugador, con sus partidas públicas en OP.GG ---------- */
export const TI = {IRON: 'Hierro', BRONZE: 'Bronce', SILVER: 'Plata', GOLD: 'Oro', PLATINUM: 'Platino', EMERALD: 'Esmeralda', DIAMOND: 'Diamante', MASTER: 'Maestro', GRANDMASTER: 'Gran Maestro', CHALLENGER: 'Retador'};
/* los rangos que se pueden elegir como meta */
export const RCS = {...TI, GRANDMASTER: 'Gran Maestro o Retador'}; delete RCS.CHALLENGER;
const LIN = {TOP: 0, JUNGLE: 1, MID: 2, ADC: 3, SUPPORT: 4}, n0 = v => +v || 0;
export function leerPerfil(t) {
  const s = objeto(t).data.summoner, L = s.league_stats || [], liga = k => { const q = L.find(y => y.game_type === k), i = q?.tier_info; return i?.tier ? {t: TI[i.tier] || i.tier, k: i.tier, d: /MASTER|CHALL/.test(i.tier) ? '' : i.division, lp: n0(i.lp), w: n0(q.win), l: n0(q.lose)} : null; };
  // qc: ganadas y perdidas de la temporada en cada cola (s SoloQ, f Flex, c 5 contra 5). tot: las que junta OP.GG en «ch», que no separa las colas
  const gp = k => { const q = L.find(y => y.game_type === k); return [n0(q?.win), n0(q?.lose)]; };
  return {solo: liga('SOLORANKED'), flex: liga('FLEXRANKED'), cinco: liga('RANKED5S'), qc: {s: gp('SOLORANKED'), f: gp('FLEXRANKED'), c: gp('RANKED5S')}, tot: n0(s.ranked_most_champions?.play), ch: (s.ranked_most_champions?.my_champion_stats || []).map(m => { const b = m.basic || {}, e = m.extend || {}, n = n0(m.play) || 1; return {c: m.champion_name, n: n0(m.play), w: n0(m.win), l: n0(m.lose), min: n0(m.game_second) / 60 / n, k: n0(b.kill) / n, d: n0(b.death) / n, a: n0(b.assist) / n, cs: n0(b.cs) / n, kp: n0(b.kill_participation) / n, dm: n0(b.damage_participation) / n, vi: n0(b.vision_score) / n, solo: n0(e.solo_kill) / n, robo: n0(e.epic_monster_steal_no_smite) + n0(e.object_steal)}; })};
}
/* la única cola que jugó esta temporada: ahí lo de cada campeón es de esa cola. Vacío si jugó varias o no se sabe (las de colocación solo se notan en el total) */
export const unaCola = pf => { const l = Object.entries(pf?.qc || {}).filter(([, [w, p]]) => w + p > 0); return l.length === 1 && pf.tot && pf.tot <= l[0][1][0] + l[0][1][1] ? l[0][0] : ''; };
export function leerUltimas(t, nombre, tag) {
  const G = objeto(t).data.game_history || [], q = plano2(nombre + '#' + tag);
  return G.map(g => { const p = (g.participants || []).find(y => plano2(y.summoner?.game_name + '#' + y.summoner?.tagline) === q); return p && /^(WIN|LOSE)$/.test(p.stats?.result) ? {at: Date.parse(g.created_at), w: p.stats.result === 'WIN', c: p.champion_name, cs: n0(p.stats.minion_kill) + n0(p.stats.neutral_minion_kill), min: n0(g.game_length_second) / 60, r: g.game_map === 'SUMMONERS_RIFT' ? LIN[p.position] ?? -1 : -1} : null; }).filter(Boolean);
}
const plano2 = t => String(t).normalize('NFC').toLowerCase().replace(/\s/g, '');
/* junta lo de sus campeones para tener una idea cuando juega poco el de hoy */
const promedio = l => { const n = l.reduce((a, y) => a + y.n, 0); if (!n) return null; const o = {n}; for (const k of ['min', 'k', 'd', 'a', 'cs', 'kp', 'dm', 'vi', 'solo']) o[k] = l.reduce((a, y) => a + y[k] * y.n, 0) / n; o.robo = l.reduce((a, y) => a + y.robo, 0); return o; };
/* p = jugador de «ordenar»; f = {pf, ul}. Etiquetas: b bueno, m malo, n dato, r rol */
export function ficha(p, f, cola) {
  const {pf, ul = []} = f || {}, ch = pf?.ch.find(y => y.c === p.c), liga = pf ? cola === 440 ? pf.flex || pf.solo : pf.solo || pf.flex : null, tot = pf?.ch.reduce((a, y) => a + y.n, 0) || 0;
  const o = {ch, liga, ul: ul.slice(0, 10).map(g => g.w), rec: ul.length ? [ul.filter(g => g.w).length, ul.filter(g => !g.w).length] : null, et: []}, dato = [], b = [], m = [];
  if (p.yo) dato.push(['Tú', 'r']);
  if (pf) {
    const max = Math.max(...pf.ch.map(y => y.n), 0), con = ul.filter(g => g.r >= 0), aqui = con.filter(g => g.r === p.r).length;
    if (ch && ch.n >= 15 && ch.n === max) dato.push(['Su principal', 'r']); else if (!ch || ch.n < 5) dato.push(['Lo juega poco', 'n']);
    if (p.lin && con.length >= 8 && aqui / con.length < .1) dato.push(['No es su línea', 'n']);
  }
  let r = 0; while (r < ul.length && ul[r].w === ul[0].w) r++;
  if (r >= 3) dato.push(ul[0].w ? ['Racha de ' + r + ' victorias', 'b'] : [r + ' derrotas seguidas', 'm']);
  // con menos de 8 partidas de este campeón se mira cómo juega en general
  const s = ch?.n >= 8 ? ch : promedio(pf?.ch || []);
  if (s && s.n >= 8) {
    const mn = s.min || 28, m30 = s.d / mn * 30, cs = s.cs / mn, vi = s.vi / mn, sop = p.r === 4 && p.lin, jg = p.r === 1 && p.lin, si = (l, c, t, v) => { if (c) l.push([t, v]); };
    si(b, m30 < 4.4, 'Muere poco', 4.4 - m30); si(m, m30 > 6.6, 'Muere mucho', m30 - 6.6);
    if (!sop) { si(b, s.dm > (jg ? .24 : .265), 'Mucho daño', (s.dm - .24) * 20); si(m, s.dm < (jg ? .15 : .175) && !FRONT.includes(p.c), 'Poco daño', (.19 - s.dm) * 20);
      si(b, cs > (jg ? 6 : 7.4), 'Buen farmeo', (cs - 6) / 1.5); si(m, cs < (jg ? 4.7 : 5.9), 'Farmea poco', (6 - cs) / 1.5); }
    si(b, vi > (sop ? 2 : jg ? 1 : .85), 'Mucha visión', vi / (sop ? 2 : 1)); si(m, vi < (sop ? 1.35 : jg ? .6 : .48), 'Poca visión', .9);
    si(b, s.kp > .58, 'En casi todas las peleas', (s.kp - .5) * 9); si(m, s.kp < (p.r === 0 ? .34 : .41), 'Pelea poco con su equipo', 1);
    si(b, s.solo >= .9 && !sop, 'Mata solo', s.solo); si(b, jg && s.robo >= 2 && s.robo / s.n > .04, 'Roba objetivos', 1.2);
  }
  const f2 = (l, k) => l.sort((x, y) => y[1] - x[1]).slice(0, 2).map(y => [y[0], k]);
  o.et = [...dato.slice(0, 2), ...f2(b, 'b'), ...f2(m, 'm')].slice(0, 5); return o;
}

/* ---------- los dos equipos ---------- */
/* du(c) = victorias por duración de OP.GG [[0,%],[25,%],[30,%],[35,%],[40,%]] */
export function equipo(l, du) {
  const c = ['', '', '', '', '']; l.forEach((p, i) => { c[p.lin ? p.r : i] = p.c; });
  const p = perfil(c, TG), {f, m} = reparto(p), D = l.map(j => du(j.c)).filter(d => d?.length > 3), v = q => { const x = D.flatMap(d => d.filter(y => q(y[0])).map(y => y[1])); return x.length >= D.length && D.length > 2 ? x.reduce((a, y) => a + y, 0) / x.length : null; };
  const o = {ini: v(t => t < 25), med: v(t => t >= 25 && t < 35), fin: v(t => t >= 35), frente: p.frente.length, control: new Set([...p.inicio, ...p.control]).size, magia: f + m ? Math.round(m / (f + m) * 100) : 50, p, et: []}, e = o.et;
  if (o.ini !== null) { const d = o.fin - o.ini; if (d < -1) e.push(['Gana temprano', 'b']); else if (d > 1) e.push(['Fuerte al final', 'b']); }
  if (o.frente > 1) e.push(['Aguanta al frente', 'b']); else if (!o.frente) e.push(['Nadie al frente', 'm']);
  if (o.control > 3) e.push(['Mucho control', 'b']); else if (o.control < 2) e.push(['Poco control', 'm']);
  if (p.casiFis || o.magia < 21) e.push(['Casi todo físico', 'm']); else if (p.casiMag || o.magia > 79) e.push(['Casi todo mágico', 'm']); else if (o.magia >= 35 && o.magia <= 65) e.push(['Daño mixto', 'b']);
  if (p.salto.length > 1) e.push(['Entra a la línea de atrás', 'b']); if (p.molesta.length > 2) e.push(['Pega de lejos', 'b']);
  o.et = [...e.filter(y => y[1] === 'b').slice(0, 3), ...e.filter(y => y[1] === 'm').slice(0, 2)]; return o;
}
/* «A favor», «Parejo» o «Difícil» en la línea, con las partidas de OP.GG detrás */
export const cruce = q => !q || q[1] < 60 ? null : (w => ({w, n: q[1], t: w >= 51.5 ? 'A favor' : w <= 48.5 ? 'Difícil' : 'Parejo', k: w >= 51.5 ? 'b' : w <= 48.5 ? 'm' : 'n'}))(q[2] / q[1] * 100);
