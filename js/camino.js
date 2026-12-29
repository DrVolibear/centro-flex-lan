// «Tu camino»: un error a la vez, por línea. Elige el que más cuesta, lo sigue partida por partida y pasa al siguiente al cumplirlo en 7 de 10. Lógica pura, salvo guardar en este dispositivo.
import {TIPO, ok, plano, grandes, primera, media2, donde} from './objetivo.js?v=20261228k';
import {val, vale, suLinea, MIDE} from './progreso.js?v=20261228k';
import {muertes, temprana, sola, antesObj, girar, LINEA} from './mejorar.js?v=20261228k';
import {de, mil} from './analisis.js?v=20261228k';
import {NOR} from './roles.js?v=20261228k';

export const META = 7, DE = 10, MINC = 5;
const media = l => l.length ? l.reduce((a, x) => a + x, 0) / l.length : 0, cu = (n, a, b) => n + ' ' + (n === 1 ? a : b), reloj = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'), may = t => t[0].toUpperCase() + t.slice(1);

/* cada paso: de qué parte del juego es, cómo se llama y qué hacer en la próxima partida (j: en jungla, s: de soporte) */
export const PASO = {
  cs: {g: 'farm', n: 'Farmear más', h: 'Entre una pelea y otra, limpia la oleada más cercana antes de volver a base.', j: 'Después de cada gank, salga bien o mal, limpia el campamento más cercano.'},
  c10: {g: 'farm', n: 'Farmear mejor los primeros 10 minutos', h: 'Hasta el minuto 10, primero el último golpe y después el golpe al rival.', j: 'Hasta el minuto 10, no dejes ningún campamento con vida por esperar un gank.'},
  cst: {g: 'farm', n: 'Seguir farmeando después del 15', h: 'Desde el minuto 15, si nadie pelea, ve a la oleada más cercana a tu equipo.', j: 'Desde el minuto 15, no cruces el mapa dos veces seguidas sin limpiar algo en medio.'},
  mu: {g: 'mu', n: 'Morir menos', h: 'Antes de avanzar, cuenta a cuántos rivales ves en el mapa. Si faltan tres, retrocede.'},
  tem: {g: 'mu', n: 'Morir menos en la fase de líneas', h: 'Con menos de media vida, vuelve a base aunque pierdas esa oleada.', j: 'Antes de entrar al río, busca a su jungla. Si no sabes dónde está, limpia otro campamento.'},
  med: {g: 'mu', n: 'Morir menos del minuto 14 al 25', h: 'Del 14 al 25, no pases del río sin alguien a tu lado.'},
  pos: {g: 'pos', n: 'Ponerte mejor en las peleas', h: 'No seas la primera persona en entrar. Espera a que tu equipo esté a un paso.', s: 'Quédate un paso detrás de quien inicia y no camines por delante de tu equipo.'},
  sola: {g: 'pos', n: 'No morir a solas', h: 'Si faltan dos rivales en el mapa, no empujes una línea lateral más allá de la mitad.', s: 'No vayas a solas a poner visión si faltan rivales en el mapa: camina con tu jungla.'},
  obj: {g: 'obj', n: 'Llegar con vida a los objetivos', h: 'Un minuto antes del dragón o del Barón, vuelve a base, compra y camina con tu equipo.'},
  est: {g: 'obj', n: 'Estar en los objetivos', h: 'Un minuto antes de cada dragón o Barón, empuja tu oleada y camina hacia allá.', j: 'Un minuto antes de cada dragón o Barón, termina tu campamento y ve hacia allá, aunque nadie te llame.'},
  vi: {g: 'vis', n: 'Poner más visión', h: 'Usa el amuleto cada vez que se carga: con dos guardados, ya perdiste uno.', s: 'Vacía tu objeto de soporte antes de volver a base y deja la visión un minuto antes de cada objetivo.'},
  ctl: {g: 'vis', n: 'Comprar centinelas de control', h: 'En cada vuelta a base, compra uno si no tienes otro puesto. Cuesta 75 de oro.', s: 'Ten siempre uno puesto y otro en la bolsa. Al volver a base, lo primero es reponerlo.'},
  kp: {g: 'pel', n: 'Llegar a las peleas', h: 'Con la oleada empujada, camina hacia tu equipo antes de que empiece la pelea.', j: 'Al terminar cada campamento, mira las tres líneas. Si una puede pelear, ve antes de que empiece.', s: 'Con tu ADC a salvo en la torre, acompaña a tu jungla o a tu mid.'}
};
export const AREA = {farm: 'Farmeo', mu: 'Muertes', pos: 'Posición', obj: 'Objetivos', vis: 'Visión', pel: 'Peleas'};
export const haz = (k, r) => (r === 1 && PASO[k].j) || (r === 4 && PASO[k].s) || PASO[k].h;

/* niveles de cada paso, del más fácil al último. El último es lo que cumple más o menos la mitad de quienes juegan esa línea en Maestro o más */
const NIV = [
  {cs: [5, 5.5, 6, 6.5, 7], c10: [50, 55, 60, 65, 70], cst: [4.5, 5, 5.5, 6, 6.5], vi: [8, 10], ctl: [1], est: [30, 40, 50]},
  {cs: [5, 5.5, 6, 6.5, 7], cst: [5, 5.5, 6, 6.5, 7], kp: [40, 45, 50, 55], ctl: [1, 2], est: [50, 65, 75]},
  {cs: [5, 5.5, 6, 6.5, 7], c10: [50, 55, 60, 65, 70], cst: [4.5, 5, 5.5, 6, 6.5], kp: [40, 45, 50], vi: [8, 10], ctl: [1], est: [30, 40, 50]},
  {cs: [5, 5.5, 6, 6.5, 7, 7.5, 8], c10: [50, 55, 60, 65, 70, 75], cst: [5, 5.5, 6, 6.5, 7, 7.5], kp: [40, 45, 50], vi: [8, 10], ctl: [1], est: [30, 40, 50]},
  {vi: [15, 20, 25, 30, 35], ctl: [2, 4, 6, 8, 10], kp: [45, 50, 55, 60], est: [40, 50, 60]}
].map(x => ({...x, mu: [7, 6, 5], tem: [2, 1], med: [2, 1], pos: [2, 1], sola: [1, 0], obj: [0]}));
/* cuánto pesa cada cosa en cada línea: lo que más cambia al subir de rango y lo que esa línea tiene a su cargo */
const PESO = [
  {cs: 1, c10: .9, cst: .9, mu: .9, tem: 1, med: .9, pos: .9, sola: .9, obj: .7, est: .5, vi: .4, ctl: .6},
  {cs: 1, cst: .8, kp: 1, mu: .9, tem: .8, med: .9, pos: .9, sola: .7, obj: 1, est: 1.1, ctl: .9},
  {cs: 1, c10: .9, cst: .9, mu: .9, tem: .9, med: .9, pos: .9, sola: .8, obj: .8, est: .6, kp: .6, vi: .4, ctl: .5},
  {cs: 1.2, c10: 1, cst: 1.1, mu: .9, tem: .9, med: .95, pos: 1, sola: .9, obj: .8, est: .6, kp: .5, vi: .3, ctl: .4},
  {vi: 1.2, ctl: 1, kp: 1, est: 1, mu: .8, tem: .7, med: .8, pos: .9, sola: .7, obj: .9}
];
/* cuántos de cada 100 jugadores lo cumplen: [Hierro a Oro, Platino y Esmeralda, Maestro o más]. 14.210 jugadores de 1.421 clasificatorias de LAN de 15 minutos o más, según OP.GG */
const REF = [
  {cs: {5: [71, 91, 97], 5.5: [57, 82, 93], 6: [43, 72, 85], 6.5: [30, 54, 75], 7: [20, 39, 60]}, mu: {7: [54, 62, 77], 6: [43, 49, 67], 5: [34, 38, 55]}, ctl: {1: [30, 41, 53]}, vi: {8: [74, 75, 77], 10: [56, 55, 53]}},
  {cs: {5: [79, 92, 98], 5.5: [64, 84, 95], 6: [47, 67, 88], 6.5: [29, 50, 75], 7: [18, 33, 59]}, mu: {7: [52, 61, 77], 6: [42, 50, 66], 5: [32, 39, 55]}, kp: {40: [65, 72, 86], 45: [53, 60, 76], 50: [40, 49, 67], 55: [28, 35, 53]}, ctl: {1: [40, 61, 72], 2: [25, 42, 54]}},
  {cs: {5: [66, 89, 98], 5.5: [51, 79, 93], 6: [37, 67, 87], 6.5: [24, 55, 77], 7: [14, 37, 63]}, mu: {7: [50, 59, 74], 6: [41, 48, 63], 5: [32, 38, 51]}, kp: {40: [64, 61, 72], 45: [48, 45, 59], 50: [34, 32, 48]}, ctl: {1: [35, 53, 55]}, vi: {8: [75, 77, 68], 10: [60, 60, 46]}},
  {cs: {5: [74, 97, 100], 5.5: [61, 93, 99], 6: [45, 83, 97], 6.5: [31, 72, 91], 7: [19, 50, 81], 7.5: [10, 31, 68], 8: [6, 20, 51]}, mu: {7: [51, 53, 71], 6: [40, 42, 59], 5: [30, 32, 48]}, kp: {40: [67, 74, 75], 45: [52, 61, 63], 50: [39, 49, 54]}, ctl: {1: [36, 47, 48]}, vi: {8: [76, 79, 71], 10: [58, 59, 45]}},
  {mu: {7: [51, 60, 71], 6: [41, 47, 61], 5: [30, 35, 50]}, kp: {45: [61, 76, 84], 50: [49, 63, 76], 55: [34, 48, 63], 60: [21, 34, 49]}, ctl: {2: [72, 91, 94], 4: [55, 77, 87], 6: [39, 57, 77], 8: [25, 39, 64], 10: [14, 26, 50]}, vi: {15: [84, 91, 95], 20: [68, 80, 87], 25: [51, 65, 76], 30: [35, 48, 61], 35: [25, 32, 47]}}
];
export const ref = (k, v, r) => REF[r]?.[k]?.[v] || null;

/* ---------- elegir ---------- */
/* L = apuntes del diario (js/progreso.js). Solo cuentan las de 15 minutos o más en esa línea */
export const deR = (L, r) => L.filter(x => x.r === r && x.d >= 900);
const sale = (l, k, v) => { const z = l.map(x => [val(x, k), x.w]).filter(q => Number.isFinite(q[0])), si = z.filter(q => ok(k, q[0], v)); return {n: z.length, ok: si.length, w: si.filter(q => q[1]).length, l: z.filter(q => !ok(k, q[0], v) && q[1]).length}; };
/* cómo termina cuando lo cumple y cuando no: [ganadas, perdidas] */
export const cambia = (l, k, v) => { const q = sale(l, k, v); return {si: [q.w, q.ok - q.w], no: [q.l, q.n - q.ok - q.l]}; };
/* RV[k] = lo que hicieron sus rivales de línea en las mismas partidas; S = pasos superados. Devuelve los pasos posibles, del que más cuesta al que menos */
export function opciones(L, r, S = [], RV = {}) {
  const l = deR(L, r).slice(0, 20), ult = S.filter(x => x.r === r).at(-1), R = [];
  for (const k in PESO[r]) {
    if (!vale(k, r)) continue; const pas = Math.max(-1, ...S.filter(x => x.r === r && x.k === k).map(x => NIV[r][k].indexOf(x.v))); let v = null, q = null; for (const n of NIV[r][k].slice(pas + 1)) { q = sale(l, k, n); if (q.n < MINC) break; if (q.ok / q.n < .7) { v = n; break; } } if (v === null) continue;
    const p = (q.ok + 1) / (q.n + 2), a = ref(k, v, r), z = (RV[k] || []).filter(Number.isFinite), base = a ? a[2] / 100 : (z.filter(x => ok(k, x, v)).length + 2.75) / (z.length + 5), no = q.n - q.ok, wl = q.ok >= 3 && no >= 3 ? q.w / q.ok - q.l / no : 0;
    const igual = ult && PASO[ult.k]?.g === PASO[k].g ? .75 : 1;
    R.push({k, v, n: q.n, ok: q.ok, peso: PESO[r][k] * (Math.max(0, base - p) + .4 * Math.max(0, wl) * (1 - p) + .02) * igual});
  }
  return R.sort((a, b) => b.peso - a.peso);
}
const rivales = (F, r) => { const RV = {}; for (const o of F) if (o.e && o.y.r === r && o.m >= 15) { const z = {...o, y: o.e, e: o.y, i: o.j, j: o.i, nos: o.riv, riv: o.nos, w: !o.w}; for (const k in PESO[r]) { const x = TIPO[k].va(z); if (Number.isFinite(x)) (RV[k] ??= []).push(x); } } return RV; };
export const elige = (L, F, r, S) => opciones(L, r, S, rivales(F, r))[0] || null;

/* siempre posterior al anterior, aunque el reloj de otro dispositivo vaya adelantado */
const luego = (E, ahora) => Math.max(ahora, (E?.t || 0) + 1);

/* ---------- avanzar ---------- */
/* de sus partidas desde que empezó el paso: las últimas diez en que se pudo medir, de la más vieja a la más nueva */
export const cuenta = (L, r, x) => { const l = deR(L, r).filter(z => z.i > x.at && Number.isFinite(val(z, x.k))).sort((a, b) => a.i - b.i).map(z => ({i: z.i, c: z.c, x: val(z, x.k), si: ok(x.k, val(z, x.k), x.v)})), u = l.slice(-DE); return {l: u, n: l.length, ok: u.filter(z => z.si).length}; };
const nuevo = (L, F, r, S, at, de) => { const A = L.filter(z => z.i <= at), q = elige(A, F.filter(o => o.x.id <= at), r, S); return q && {k: q.k, v: q.v, at, b: [q.ok, q.n], ...(de ? {de} : {})}; };
/* E = {t, R: {línea: paso}, S: [superados]}. Recorre las partidas nuevas y pasa de paso cada vez que se cumple 7 de 10. La primera vez usa las últimas diez para ver si ya superó uno */
export function avanza(E, L, F, r, ahora = Date.now()) {
  const l = deR(L, r).sort((a, b) => a.i - b.i), S = [...(E?.S || [])], R = {...(E?.R || {})}; if (l.length < MINC) return {E: E || null, cambio: false}; let x = R[r], cambio = false;
  if (x && !(PASO[x.k] && vale(x.k, r))) x = null;
  if (!x) { x = nuevo(L, F, r, S, l[l.length >= 20 && !S.some(z => z.r === r) ? l.length - DE - 1 : l.length - 1].i); if (!x) { if (R[r]) { delete R[r]; cambio = true; } return {E: cambio ? {t: luego(E, ahora), R, S} : E || null, cambio}; } cambio = true; }
  for (let n = 0; n < 12 && x; n++) {
    const g = l.filter(z => z.i > x.at && Number.isFinite(val(z, x.k))); let fin = -1;
    for (let i = META - 1; i < g.length; i++) { const u = g.slice(Math.max(0, i + 1 - DE), i + 1); if (u.filter(z => ok(x.k, val(z, x.k), x.v)).length >= META) { fin = i; S.push({r, k: x.k, v: x.v, fin: g[i].i, a: x.b, d: [u.filter(z => ok(x.k, val(z, x.k), x.v)).length, u.length]}); break; } }
    if (fin < 0) break; cambio = true; x = nuevo(L, F, r, S, g[fin].i);
  }
  if (x) R[r] = x; else delete R[r]; return {E: cambio ? {t: luego(E, ahora), R, S: S.slice(-40)} : E, cambio};
}
/* un paso superado que volvió a fallar: en sus últimas diez lo cumplió tres veces o menos */
export function vuelve(E, L, r) {
  const h = new Set(); for (const s of [...(E?.S || [])].reverse()) { if (s.r !== r || h.has(s.k)) continue; h.add(s.k); if (E.R?.[r]?.k === s.k) continue; const q = cuenta(L, r, {k: s.k, v: s.v, at: s.fin}); if (q.l.length >= 8 && q.ok <= 3) return {...s, ok: q.ok, n: q.l.length}; } return null;
}
/* volver a trabajar un paso viejo. El que estaba en curso se elige otra vez cuando este termine */
export const regresa = (E, r, s, at, ahora = Date.now()) => ({t: luego(E, ahora), S: E.S, R: {...E.R, [r]: {k: s.k, v: s.v, at, b: [s.ok, s.n], de: 'vuelve'}}});

/* ---------- guardar ---------- */
const llave = j => 'quinteto-camino-' + j.reg + '-' + plano(j.n + '#' + j.t), sirve = c => !!c && Number.isFinite(c.t) && !!c.R && Array.isArray(c.S);
export const guardado = j => { try { const c = JSON.parse(localStorage.getItem(llave(j))); return sirve(c) ? c : null; } catch { return null; } };
export const guardaC = (j, c) => { try { localStorage.setItem(llave(j), JSON.stringify(c)); } catch {} };
export const olvidaCam = j => { try { localStorage.removeItem(llave(j)); } catch {} };
/* el de este dispositivo o el de la cuenta: manda el que cambió de último */
export const junta = (a, b) => !sirve(b) ? a : !a || b.t > a.t ? b : a;
/* número del paso en el que va, contando los superados en esa línea */
export const numero = (E, r) => (E?.S || []).filter(x => x.r === r).length + 1;

/* ---------- cómo juega, por tramos ---------- */
export const TRAMO = [['Inicio', 0, LINEA], ['Medio', LINEA, 1500], ['Final', 1500, 1e9]];
const csEn = (o, i, s) => { const m = Math.min(35, Math.floor(s / 60)), y = i === o.i ? o.y : o.e; return s >= o.x.d ? y?.cs : o.t.m[m]?.[i]?.[2]; };
/* de cada tramo: muertes suyas y del rival, CS por minuto de los dos, y muertes al ganar y al perder */
export function etapas(F, r) {
  const G = F.filter(o => o.t && o.e && o.j >= 0 && o.y.r === r && o.m >= 15), T = TRAMO.map(([n, a, b], e) => {
    const l = G.filter(o => o.m * 60 >= a + 300), mu = i => l.map(o => muertes(o, o[i]).filter(k => k[0] >= a && k[0] < b).length), y = mu('i'), z = mu('j'), G1 = y.filter((_, q) => l[q].w), P1 = y.filter((_, q) => !l[q].w);
    const cs = r === 4 ? [] : l.map(o => { const s0 = e ? e === 1 ? 900 : 1500 : 0, s1 = e === 0 ? 900 : e === 1 ? Math.min(1500, o.x.d) : o.x.d, f = i => (csEn(o, i, s1) - (s0 ? csEn(o, i, s0) : 0)) / Math.max(1, (s1 - s0) / 60); return s1 - s0 < 180 ? null : [f(o.i), f(o.j)]; }).filter(q => q && q.every(Number.isFinite));
    return {n, k: e, de: l.length, mu: media(y), rv: media(z), g: G1.length >= 3 ? media(G1) : null, p: P1.length >= 3 ? media(P1) : null, cs: cs.length >= 3 ? [media(cs.map(q => q[0])), media(cs.map(q => q[1]))] : null};
  }).filter(x => x.de >= 3);
  /* donde más cambian sus derrotas: sale solo si la diferencia se nota */
  const c = T.filter(x => x.g !== null && x.p !== null && x.p - x.g >= .7).sort((a, b) => (b.p - b.g) - (a.p - a.g))[0]; if (c) c.dec = 1;
  for (const x of T) { const m = x.mu - x.rv, f = x.cs ? x.cs[0] - x.cs[1] : 0; x.s = m >= .4 || f <= -.7 || x.dec && x.mu >= 1.5 ? 'm' : m <= -.2 && f > -.3 || f >= .5 && m < .2 ? 'b' : '';
    x.t = f <= -.7 && f / -.7 >= m / .4 ? de(x.cs[0]) + ' CS por minuto. Rival: ' + de(x.cs[1]) : cu(de(x.mu), 'muerte', 'muertes').replace('1,0 muertes', '1 muerte') + '. Rival: ' + de(x.rv); }
  return {n: G.length, l: T};
}
/* las seis partes del juego: lo suyo y con qué se compara. Maestro sale de partidas reales; lo que no es público se compara con sus rivales de línea */
export function partes(L, F, r) {
  const l = deR(L, r).slice(0, 20), RV = rivales(F, r), m = (k, por30) => { const z = l.filter(x => Number.isFinite(val(x, k))); return z.length < MINC ? null : por30 ? z.reduce((a, x) => a + val(x, k), 0) / z.reduce((a, x) => a + x.d / 60, 0) * 30 : media(z.map(x => val(x, k))); };
  const Q = [['farm', 'cs', 'cs', 0, .4, 'CS por minuto'], ['mu', 'mu', 'mu', 1, .8, 'muertes cada 30 minutos'], ['pos', 'pos', null, 0, .4, 'veces que caes primero'], ['vis', r === 4 ? 'vi' : 'ctl', r === 4 ? 'wa' : 'cw', 1, r === 4 ? 4 : .5, r === 4 ? 'centinelas cada 30 minutos' : 'de control cada 30 minutos'], ['obj', 'est', null, 0, 10, 'de los objetivos'], ['pel', 'kp', 'kp', 0, 5, 'de las bajas']];
  return Q.filter(q => vale(q[1], r) && !(q[0] === 'pel' && r === 0)).map(([g, k, n, p, u, t]) => { const yo = m(k, p), z = RV[k] || [], a = n ? NOR[r][n]?.[7] ?? null : z.length >= MINC ? media(z) : null; if (yo === null || a === null) return null; const d = (yo - a) * (TIPO[k].menos ? -1 : 1), f = x => (MIDE[k].u ? Math.round(x) : de(x)) + (MIDE[k].u || ''); return {g, n: AREA[g], yo: f(yo), t, a: f(a), con: n ? 'Maestro' : 'tu rival', s: d >= -u * .35 ? 'b' : d <= -u ? 'm' : ''}; }).filter(Boolean);
}

/* ---------- una partida ---------- */
const CON = ['', 'contra uno', 'contra dos', 'contra tres', 'contra cuatro', 'contra cinco'], MON = {d: 'el dragón', e: 'el Dragón Anciano', b: 'el Barón', h: 'el Heraldo'}, l5 = i => i < 5 ? 0 : 1;
const zona = (x, y, i) => { const [a, b] = girar(x, y, i), s = a + b; return Math.abs(s - 100) <= 10 ? 'cerca del río' : s > 100 ? 'en su lado del mapa' : 'en tu lado del mapa'; };
const oroEn = (o, s) => { const g = o.t?.d?.[o.i]?.g, m = Math.floor(s / 60); return g && g[m] !== undefined ? parseInt(g[m], 36) * 100 : null; };
/* lo que costó una muerte: lo que el rival tomó en el minuto siguiente y la ventaja de oro que sacó en unos dos minutos. Es lo que pasó después, no todo es por esa muerte: en pantalla se dice */
const VALOR = {b: 1500, e: 1500, d: 700, h: 500, g: 250}, une = l => l.join(', ').replace(/, ([^,]*)$/, ' y $1');
export function costo(o, k) {
  if (!o.t) return null; const l = l5(o.i), s = k[0], cae = L => (L || []).filter(z => z[z.length > 2 ? 2 : 1] !== l && z[0] >= s && z[0] - s <= 60), ob = cae(o.t.o).map(z => z[1]).filter(z => VALOR[z]), tr = cae(o.t.t).length, ih = cae(o.t.ih).length, la = ob.filter(z => z === 'g').length;
  const C = String(o.t.c ?? '').split(',').map(Number), m = Math.floor(s / 60), d = (C[m] - C[Math.min(C.length - 1, m + 2)]) * (l ? -1 : 1), oro = d >= 500 ? Math.round(d / 100) * 100 : 0;
  const q = [...new Set(ob.filter(z => z !== 'g'))].map(z => MON[z]).concat(la ? cu(la, 'larva', 'larvas').replace(/^1 /, 'una ') : [], tr ? cu(tr, 'torre', 'torres').replace(/^1 /, 'una ') : [], ih ? cu(ih, 'inhibidor', 'inhibidores').replace(/^1 /, 'un ') : [], oro ? 'unos ' + mil(oro) + ' de oro' : []);
  return q.length ? {s, t: une(q), peso: oro + ob.reduce((a, z) => a + VALOR[z], 0) + ih * 500, ob: ob.some(z => z !== 'g')} : null;
}
/* de una lista ya ordenada, las primeras n que no sean de la misma pelea: el mismo dragón no se cuenta dos veces */
const aparte = (l, n) => l.reduce((a, k) => a.length < n && !a.some(q => Math.abs(q.s - k.s) <= 60) ? [...a, k] : a, []);
/* las muertes que más costaron de una partida, de la peor a la menos mala */
export const costos = (o, n = 3) => aparte(muertes(o, o.i).map(k => costo(o, k)).filter(Boolean).sort((a, b) => b.peso - a.peso), n);
/* lo que pasó en una muerte: dónde, contra cuántos y qué costó. Nunca dice si había visión: Riot no lo entrega */
function muerte(o, k) {
  const i = o.i, n = k[1] < 0 ? 0 : 1 + k[3].filter(a => l5(a) !== l5(i)).length, c = costo(o, k), oro = oroEn(o, k[0]), pri = primera(o, k, i);
  return {s: k[0], t: 'Moriste ' + zona(k[4], k[5], i) + (n ? ', ' + CON[Math.min(5, n)] : ', sin que te matara un rival'), x: [c ? 'Les costó ' + c.t + '.' : '', pri && !c ? 'Caíste primero y tu equipo no se llevó a nadie a cambio.' : '', oro >= 1000 ? 'Tenías unos ' + mil(oro) + ' de oro sin gastar.' : ''].filter(Boolean).join(' '), oro, peso: c?.peso || 0, rep: 1};
}
const FILTRO = {mu: () => true, tem: temprana, med: media2, sola: (o, k) => sola(o, k), pos: primera, obj: antesObj}, suma = (c, a, b) => [...c.slice(a, b)].reduce((s, z) => s + parseInt(z, 36), 0);
/* el rato más largo sin poner un centinela, desde el minuto 3 */
function hueco(o) { const w = [180, ...o.t.d[o.i].w.map(Math.abs).filter(s => s > 180), o.x.d]; let m = [0, 0]; for (let i = 1; i < w.length; i++) if (w[i] - w[i - 1] > m[1] - m[0]) m = [w[i - 1], w[i]]; return m; }
/* x = el paso; o = una fila con su minuto a minuto. {si, q: lo que hizo, l: en qué minutos se fue, bien: lo que sí hizo} o null si no se puede medir */
export function mira(o, x) {
  const v = TIPO[x.k].va(o); if (!Number.isFinite(v) || o.m < 15) return null; const si = ok(x.k, v, x.v), l = [], i = o.i, D = o.t?.d?.[i], E = o.t?.d?.[o.j], fin = Math.floor(o.x.d / 60);
  if (o.t && !si) {
    if (FILTRO[x.k]) {
      const K = muertes(o, i).filter(k => FILTRO[x.k](o, k, i)).map(k => muerte(o, k)), P = aparte([...K].sort((a, b) => b.peso + (b.oro >= 1000 ? 300 : 0) - a.peso - (a.oro >= 1000 ? 300 : 0)), 2).sort((a, b) => a.s - b.s); l.push(...P);
      const c = P.find(k => k.oro >= 1000), a = c && oroEn(o, c.s - 60); if (c && a >= 1000 && c.s > 120) l.push({s: c.s - 60, t: 'El momento de cambiarlo', x: 'Un minuto antes de esa muerte ya tenías unos ' + mil(a) + ' de oro. Era hora de volver a base.', cl: 1});
    } else if (PASO[x.k].g === 'farm' && D) {
      const a0 = x.k === 'cst' ? 15 : 3, b0 = x.k === 'c10' ? 10 : Math.min(D.c.length, fin); let m = null; for (let a = a0; a + 5 <= b0; a++) { const y = suma(D.c, a, a + 5); if (!m || y < m[1]) m = [a, y]; }
      if (m) { const [a, y] = m, z = E ? suma(E.c, a, a + 5) : null, d = muertes(o, i).filter(k => k[0] >= a * 60 - 30 && k[0] < (a + 5) * 60).length; l.push({s: a * 60, t: 'Del ' + a + ' al ' + (a + 5) + ' sumaste ' + y + ' CS', x: (z !== null ? 'Tu rival, ' + z + '. ' + (z - y >= 8 ? 'Esa diferencia vale unos ' + mil(Math.round((z - y) * 20 / 50) * 50) + ' de oro. ' : '') : '') + (d ? 'En ese rato moriste ' + (d === 1 ? 'una vez' : d + ' veces') + ', y cada muerte te cuesta una o dos oleadas.' : 'Fue tu rato más flojo de la partida.')}); }
    } else if (x.k === 'est') { const G = grandes(o) || []; G.filter(g => !g.yo).slice(0, 3).forEach(g => { const p = donde(o, g.s), m = muertes(o, i).some(k => g.s - k[0] >= 0 && g.s - k[0] <= 45); l.push({s: g.s, t: (g.mio ? 'Tu equipo' : 'El rival') + ' tomó ' + MON[g.m] + ' sin ti', x: m ? 'Acababas de morir.' : p ? 'Estabas ' + zona(p[0], p[1], i) + ', lejos de ahí.' : ''}); }); }
    else if (PASO[x.k].g === 'vis' && D) {
      if (x.k === 'ctl') l.push({s: 0, t: 'Compraste ' + cu(v, 'centinela de control', 'centinelas de control'), x: 'Volviste a base a comprar ' + (D.b.length > 1 ? D.b.length - 1 + (D.b.length === 2 ? ' vez' : ' veces') + ': en cada una cabía otro.' : 'muy poco.')});
      else if ((h => h[1] - h[0] >= 150)(hueco(o))) { const [a, b] = hueco(o), ob = o.t.o.filter(z => MON[z[1]] && z[2] !== l5(i) && z[0] > a && z[0] <= b).length; l.push({s: a, t: 'Del ' + reloj(a) + ' al ' + reloj(b) + ' no pusiste ningún centinela', x: ob ? 'En ese rato el rival tomó ' + cu(ob, 'objetivo', 'objetivos') + '.' : 'Fue tu rato más largo sin poner uno.'}); }
    } else if (x.k === 'kp') { const K = o.t.k.filter(k => l5(k[2]) !== l5(i)), no = K.filter(k => k[1] !== i && !k[3].includes(i)), q = TRAMO.map(([n, a, b]) => ({n, a, f: no.filter(k => k[0] >= a && k[0] < b).length, t: K.filter(k => k[0] >= a && k[0] < b).length})).sort((a, b) => b.f - a.f)[0]; if (q?.f) l.push({s: q.a, t: 'Faltaste a ' + q.f + ' de ' + cu(q.t, 'baja', 'bajas') + (q.a ? q.a < 1500 ? ' del 14 al 25' : ' desde el 25' : ' antes del 14'), x: 'Es donde más peleas te perdiste.'}); }
  }
  return {si, v, q: TIPO[x.k].q(v), l, bien: bien(o, x.k)};
}
/* algo bueno y cierto de la partida, que no sea el mismo paso */
function bien(o, no) {
  if (!o.t) return ''; const i = o.i, r = o.y.r, G = grandes(o), M = muertes(o, i), f = o.t.m[15], Q = [
    ['est', () => { const y = G?.filter(g => g.yo && g.mio).length; return y >= 2 && y === G.filter(g => g.mio).length ? 'Estuviste en ' + (y === 2 ? 'los dos' : 'los ' + y) + ' objetivos grandes que tomó tu equipo.' : ''; }],
    ['tem', () => o.m >= 15 && !M.some(k => temprana(o, k)) ? 'No moriste ni una vez antes del minuto 14.' : ''],
    ['cs', () => r !== 4 && f && o.j >= 0 && f[i][2] - f[o.j][2] >= 10 ? 'Al minuto 15 llevabas ' + (f[i][2] - f[o.j][2]) + ' CS más que tu rival.' : ''],
    ['obj', () => o.t.o.filter(z => MON[z[1]] && z[2] !== l5(i)).length >= 2 && !M.some(k => antesObj(o, k, i)) ? 'Ninguna de tus muertes le abrió un objetivo al rival.' : ''],
    ['kp', () => o.y.kp >= 60 ? 'Estuviste en el ' + Math.round(o.y.kp) + '% de las bajas de tu equipo.' : ''],
    ['pos', () => M.length && !M.some(k => primera(o, k, i)) ? 'Nunca caíste primero sin que tu equipo se llevara a alguien.' : ''],
    ['ctl', () => o.y.cw >= (r === 4 ? 6 : 2) ? 'Pusiste ' + o.y.cw + ' centinelas de control.' : '']];
  for (const [k, q] of Q) if (k !== no) { const t = q(); if (t) return t; } return '';
}
/* los tres tramos de una sola partida */
export function tramos(o) {
  if (!o.t || !o.e || o.j < 0) return []; const D = o.t.d, r = o.y.r;
  return TRAMO.filter(([, a]) => o.x.d >= a + 180).map(([n, a, b], e) => {
    const mu = i => muertes(o, i).filter(k => k[0] >= a && k[0] < b).length, y = mu(o.i), z = mu(o.j), m0 = [0, 14, 25][e], m1 = Math.min([14, 25, 99][e], Math.floor(o.x.d / 60)), f = r !== 4 && D?.[o.i] && D[o.j] ? [suma(D[o.i].c, m0, m1), suma(D[o.j].c, m0, m1)] : null, d = f ? f[0] - f[1] : 0, u = (m1 - m0) * .8;
    const p = [[(y - z) * 1.2 + (y >= 3 ? 1 : 0), y ? cu(y, 'muerte', 'muertes') + (z !== y ? '. Tu rival, ' + z : '') : 'Sin muertes'], ...(f ? [[-d / u, Math.abs(d) < 5 ? 'Mismo CS que tu rival' : Math.abs(d) + ' CS ' + (d > 0 ? 'más' : 'menos') + ' que tu rival']] : [])], s = p.reduce((x, q) => x + q[0], 0);
    return {n, k: e, s: s >= 1.3 ? 'm' : s <= -.8 || !y && s <= 0 ? 'b' : '', t: [...p].sort((x, q) => Math.abs(q[0]) - Math.abs(x[0]))[0][1]};
  });
}
/* lo que se dice en una frase del paso: contra quién se compara y por qué se eligió */
export function porque(x, L, r) {
  const a = ref(x.k, x.v, r), [n, t] = x.b || [0, 0], p = q => q >= 95 ? 'casi todos' : Math.round(q / 10) + ' de cada 10';
  return (t ? 'Antes de empezar lo cumplías en ' + n + ' de ' + t + ' partidas. ' : '') + (a ? 'En Maestro o más lo cumplen ' + p(a[2]) + '; de Hierro a Oro, ' + p(a[0]) + '.' : 'Riot no publica este dato por rango, así que se compara con tus rivales de línea.');
}
export {suLinea, reloj, may};
