// La partida que se está jugando: convierte lo que da el juego en esta PC en equipos, oro, objetivos y etiquetas. Lógica pura, sin pantalla.
import {ALL, FRONT, INIT, HOOK, DIVE, STILL, phys, mag} from './campeones.js?v=20261223x';
import {objeto} from './partidas.js?v=20261223x';
import {perfil, repartir} from './recomendar.js?v=20261223x';
import {reparto} from './adaptar.js?v=20261223x';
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
export function ordenar(x, B, share = () => 0) {
  const grieta = x.mapa === 11 || x.modo === 'CLASSIC', j = (x.j || []).map((p, i) => ({...p, i, c: campeon(p.raw, p.c, B?.pas), r: POS[p.pos] ?? -1, id: p.t ? p.n + '#' + p.t : '', yo: !!x.yo && (p.n + '#' + p.t === x.yo || p.n === x.yo), oro: valor(p.it, B?.obj)}));
  const yo = j.find(p => p.yo), mio = yo?.eq || 'ORDER', lado = eq => {
    const l = j.filter(p => p.eq === eq); if (!grieta) return l.map((p, i) => ({...p, r: i, lin: false}));
    // sin líneas del juego (partidas personalizadas), cada quien va a la suya más probable
    if (l.length <= 5 && new Set(l.map(p => p.r)).size !== l.length || l.some(p => p.r < 0)) { let a = ['', '', '', '', '']; for (const p of l.slice(0, 5)) a = repartir(a, p.c, share); l.forEach(p => { p.r = a.indexOf(p.c); }); }
    return l.sort((a, b) => a.r - b.r).map(p => ({...p, lin: true}));
  };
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
/* el juego da los CS de 10 en 10. Cuando la decena cambia, ese es el número justo; entre un cambio y otro se sigue al mismo paso, sin pasar de 9 más. M = memoria de la partida */
export function cuentaCS(M, p, t) {
  const k = p.eq + p.i, n = p.cs || 0, m = M[k]; if (!m) M[k] = {n, t: t < 30 ? t : 0}; else if (n !== m.n) M[k] = {n, t};
  const q = M[k]; return !n ? 0 : q.t ? Math.min(n + 9, n * t / q.t) : n + 4.5;
}
/* CS por minuto; antes de los dos minutos todavía no dice nada */
export const porMin = (p, t) => p && t >= 120 && p.cs !== undefined ? (p.ce ?? p.cs) / (t / 60) : null;
/* cómo vas tú: contra tu rival y contra lo tuyo de siempre, que sale de tus partidas públicas */
/* CS por minuto que se lleva en cada rango: top, jungla, mid y ADC. Promedio de 377 clasificatorias de LAN según OP.GG, 23 de diciembre de 2026 */
export const CSR = {IRON: [5.3, 5.6, 5.1, 5.3], BRONZE: [5.5, 5.7, 5.2, 5.5], SILVER: [6.1, 6.1, 5.9, 6.2], GOLD: [6.4, 6.3, 5.9, 6.7], PLATINUM: [6.6, 6.7, 6.5, 6.9], EMERALD: [6.6, 6.9, 6.5, 6.9], DIAMOND: [7.0, 7.0, 7.0, 7.2], MASTER: [7.1, 7.3, 7.2, 7.7]};
/* la meta sale del rango que elija la persona o, si no eligió, del suyo. El soporte no lleva meta de CS */
export function metaCS(p, f, cola, el) {
  const pf = f?.pf, g = pf && (cola === 440 ? pf.flex || pf.solo : pf.solo || pf.flex), k0 = el || g?.k, k = /GRAND|CHALL/.test(k0) ? 'MASTER' : k0, r = (p.hz || []).some(q => /Smite/i.test(q)) ? 1 : p.r, v = CSR[k]?.[r];
  return v ? {v, n: TI[k], mio: !el} : null;
}
export function ritmo(E, f, cola, el) {
  const p = E.yo; if (!p) return null; const riv = parejas(E).find(q => q[0] === p)?.[1] || null, K = E.nos.reduce((a, q) => a + (q.k || 0), 0), l = f?.pf?.ch || [], c = l.find(y => y.c === p.c && y.n >= 5), g = c || promedio(l);
  return {p, riv, me: E.clasica ? metaCS(p, f, cola, el) : null, m: porMin(p, E.t), mr: porMin(riv, E.t), mio: g && g.n >= 5 && g.min ? g.cs / g.min : null, conEl: !!c, kp: K ? Math.min(100, Math.round(((p.k || 0) + (p.a || 0)) / K * 100)) : null, vi: p.vi};
}
/* puntos de habilidad que ya se gastaron. Elise, Jayce, Karma y Nidalee empiezan con la R puesta, y esa no cuenta */
const RGRATIS = ['Elise', 'Jayce', 'Karma', 'Nidalee'];
export function gastados(x, p) { const h = x.hab || {}, n = p.nv || x.nivel || 1, v = ['Q', 'W', 'E', 'R'].map(k => h[k]); if (v.some(y => y === undefined)) return n; const s = v.reduce((a, y) => a + y, 0) - (RGRATIS.includes(p.c) && h.R > 0 ? 1 : 0); return Math.max(0, Math.min(18, s)); }

/* ---------- objetivos y campamentos ---------- */
export const CAMPOS = [['azul', 'Azul', 300, 55, .262, .468], ['lobos', 'Lobos', 135, 55, .262, .565], ['sapo', 'Sapo', 135, 67, .145, .435], ['picos', 'Picuchillos', 135, 55, .47, .63], ['rojo', 'Rojo', 300, 55, .525, .73], ['krugs', 'Krugs', 135, 67, .565, .82]];
/* de qué equipo es quien mató: el juego da solo el nombre */
const equipoDe = (x, e) => { const q = n => (x.j || []).find(p => p.n === n || p.n + '#' + p.t === n)?.eq; return q(e.k) || (e.as || []).map(q).find(Boolean) || ''; };
/* faltan: segundos para que salga; 0 = ya está; null = no vuelve o no se sabe */
export function objetivos(x) {
  if (!normal(x)) return null;
  const t = x.t || 0, ev = x.ev || [], ult = l => l.length ? l.at(-1).t : null, f = v => v === null ? null : Math.max(0, v - t);
  const D = ev.filter(e => e.n === 'DragonKill'), n = {ORDER: 0, CHAOS: 0, '': 0}; let anc = false, sale = 300;
  for (const e of D) { const eq = equipoDe(x, e); if (/elder/i.test(e.dr || '')) { anc = true; sale = e.t + 360; continue; } n[eq]++; anc = n.ORDER > 3 || n.CHAOS > 3; sale = e.t + (anc ? 360 : 300); }
  const bar = ult(ev.filter(e => e.n === 'BaronKill')), her = ult(ev.filter(e => e.n === 'HeraldKill')), lar = ev.filter(e => e.n === 'HordeKill').length;
  return {dragon: {n: anc ? 'Dragón Anciano' : 'Dragón', en: f(sale)}, baron: {n: 'Barón', en: f(bar === null ? 1200 : bar + 360)},
    larvas: {n: 'Larvas', en: lar >= 3 || t >= 885 ? null : f(480)}, heraldo: {n: 'Heraldo', en: her !== null || t >= 1185 ? null : f(900)}, drag: n};
}
/* lo que toca en la fosa de arriba: larvas, después heraldo y después barón */
export const arriba = o => !o ? null : o.larvas.en > 0 ? o.larvas : o.heraldo.en !== null && o.larvas.en === null ? o.heraldo : o.larvas.en === 0 ? o.larvas : o.baron;
/* marcas = {"o-azul": segundo en que la persona lo marcó}. Riot no da los campamentos: antes de salir se cuenta el tiempo fijo y después, solo lo marcado */
export function campamentos(x, marcas = {}) {
  if (!normal(x)) return [];
  return ['o', 'c'].flatMap(eq => CAMPOS.map(([k, n, vuelve, primero, px, py]) => {
    const id = eq + '-' + k, m = marcas[id], t = x.t || 0, en = t < primero ? primero - t : m !== undefined && m <= t + 1 && m + vuelve > t ? m + vuelve - t : null;
    return {id, k, n, eq, en, marcado: t >= primero && en !== null, x: eq === 'o' ? px : 1 - px, y: eq === 'o' ? py : 1 - py};
  }));
}
export const reloj = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

/* ---------- cada jugador, con sus partidas públicas en OP.GG ---------- */
export const TI = {IRON: 'Hierro', BRONZE: 'Bronce', SILVER: 'Plata', GOLD: 'Oro', PLATINUM: 'Platino', EMERALD: 'Esmeralda', DIAMOND: 'Diamante', MASTER: 'Maestro', GRANDMASTER: 'Gran Maestro', CHALLENGER: 'Retador'};
const LIN = {TOP: 0, JUNGLE: 1, MID: 2, ADC: 3, SUPPORT: 4}, n0 = v => +v || 0;
export function leerPerfil(t) {
  const s = objeto(t).data.summoner, L = s.league_stats || [], liga = k => { const q = L.find(y => y.game_type === k), i = q?.tier_info; return i?.tier ? {t: TI[i.tier] || i.tier, k: i.tier, d: /MASTER|CHALL/.test(i.tier) ? '' : i.division, lp: n0(i.lp), w: n0(q.win), l: n0(q.lose)} : null; };
  return {solo: liga('SOLORANKED'), flex: liga('FLEXRANKED'), ch: (s.ranked_most_champions?.my_champion_stats || []).map(m => { const b = m.basic || {}, e = m.extend || {}, n = n0(m.play) || 1; return {c: m.champion_name, n: n0(m.play), w: n0(m.win), l: n0(m.lose), min: n0(m.game_second) / 60 / n, k: n0(b.kill) / n, d: n0(b.death) / n, a: n0(b.assist) / n, cs: n0(b.cs) / n, kp: n0(b.kill_participation) / n, dm: n0(b.damage_participation) / n, vi: n0(b.vision_score) / n, solo: n0(e.solo_kill) / n, robo: n0(e.epic_monster_steal_no_smite) + n0(e.object_steal)}; })};
}
export function leerUltimas(t, nombre, tag) {
  const G = objeto(t).data.game_history || [], q = plano2(nombre + '#' + tag);
  return G.map(g => { const p = (g.participants || []).find(y => plano2(y.summoner?.game_name + '#' + y.summoner?.tagline) === q); return p && /^(WIN|LOSE)$/.test(p.stats?.result) ? {at: Date.parse(g.created_at), w: p.stats.result === 'WIN', c: p.champion_name, r: g.game_map === 'SUMMONERS_RIFT' ? LIN[p.position] ?? -1 : -1} : null; }).filter(Boolean);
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
