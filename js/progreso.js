// ¿Está mejorando? Compara sus últimas partidas con las de antes, en la misma línea. También recuerda qué error se repite con cada campeón.
// El diario guarda en este dispositivo solo los números propios de cada partida, sin nombres: así la comparación sigue creciendo aunque Riot ya no muestre las partidas viejas.
import {TIPO, plano} from './objetivo.js?v=20261227u';
import {mira} from './informe.js?v=20261227u';
import {de, mil, ESTILO} from './analisis.js?v=20261227u';
import {DIVE} from './campeones.js?v=20261227u';
import {amenazas} from './adaptar.js?v=20261227u';

/* NV: los números que se guardan en v. Los que llegaron después van aparte, en n, para que un diario viejo siga sirviendo */
const KS = Object.keys(TIPO), NV = 12, TOPE = 120, media = l => l.reduce((a, x) => a + x, 0) / l.length, vari = l => { const m = media(l); return l.reduce((a, x) => a + (x - m) ** 2, 0) / Math.max(1, l.length - 1); };
/* cómo era el equipo rival, en letras: tanques, asesinos y gente que salta encima, control y daño de lejos. No se guarda qué campeones eran */
const SALTAN = [...new Set([...ESTILO.A.c, ...DIVE])];
export const tipoRival = l => { const n = q => l.filter(c => q.includes(c)).length; return (n(ESTILO.T.c) >= 2 ? 'T' : '') + (n(SALTAN) >= 2 ? 'A' : '') + (amenazas(l).control.length >= 3 ? 'C' : '') + (n(ESTILO.P.c) >= 2 ? 'P' : ''); };
/* oro del equipo contra el rival al minuto 15 */
const oro15 = o => { const f = o.t?.m[15]; if (!f || o.i < 0) return null; const s = b => f.slice(b, b + 5).reduce((a, x) => a + x[0], 0), b = o.i < 5 ? 0 : 5; return Math.round(s(b) - s(5 - b)); };
/* una partida en números: hora, línea, si ganó, cola, campeón, errores y lo que mide cada meta (null: no se sabe) */
export function apunte(o) {
  const v = mira(o.x); if (!v || !o.e) return null;
  return {i: o.x.id, d: o.x.d, r: o.y.r, w: o.w ? 1 : 0, q: o.x.q, c: o.y.c, f: v.ids, k: [o.y.k, o.y.d, o.y.a], s: o.y.s || null, g: oro15(o), e: tipoRival(o.riv.p.map(z => z.c)), v: KS.map(k => { const z = TIPO[k].va(o); return Number.isFinite(z) ? Math.round(z * 100) / 100 : null; })};
}
/* lo nuevo se suma a lo guardado. Un número que ya se sabía no se pierde si esta vez falta el minuto a minuto */
export function junta(viejo, nuevo) {
  const M = new Map(viejo.map(x => [x.i, x])); for (const n of nuevo) { const a = M.get(n.i); M.set(n.i, a ? {...n, s: n.s ?? a.s ?? null, g: n.g ?? a.g ?? null, v: n.v.map((z, k) => z ?? a.v[k] ?? null)} : n); }
  return [...M.values()].sort((a, b) => b.i - a.i).slice(0, TOPE);
}
const llaveD = j => 'quinteto-diario-' + j.reg + '-' + plano(j.n + '#' + j.t);
const bien = x => x && Number.isFinite(x.i) && x.r >= 0 && x.r < 5 && typeof x.c === 'string' && Array.isArray(x.f) && Array.isArray(x.v) && x.v.length === NV;
const abreV = ({n, ...x}) => ({...x, v: [...x.v, ...KS.slice(NV).map((_, i) => Array.isArray(n) && Number.isFinite(n[i]) ? n[i] : null)]}), cierraV = x => ({...x, v: x.v.slice(0, NV), n: x.v.slice(NV)});
export const diario = j => { try { const l = JSON.parse(localStorage.getItem(llaveD(j))); return Array.isArray(l) ? l.filter(bien).map(abreV) : []; } catch { return []; } };
export function apunta(j, F) { const a = diario(j), l = junta(a, F.map(apunte).filter(Boolean)); try { const t = JSON.stringify(l.map(cierraV)); if (l.length && t !== JSON.stringify(a.map(cierraV))) localStorage.setItem(llaveD(j), t); } catch {} return l; }
export const olvidaD = j => { try { localStorage.removeItem(llaveD(j)); localStorage.removeItem('flex-vas'); } catch {} };

/* n: nombre; min: cambio desde el que se nota; g: de cada grupo sale uno, para no decir lo mismo dos veces */
export const MIDE = {
  mu: {n: 'Muertes por partida', g: 'mu', min: .8}, tem: {n: 'Muertes antes del minuto 14', g: 'tem', min: .5}, sola: {n: 'Muertes a solas', g: 'sola', min: .5}, obj: {n: 'Muertes justo antes de un objetivo', g: 'obj', min: .35},
  c10: {n: 'CS al minuto 10', g: 'cs', min: 5, d: 0}, cs: {n: 'CS por minuto', g: 'cs', min: .4}, cst: {n: 'CS por minuto desde el 15', g: 'cs', min: .5}, oro: {n: 'Oro contra tu rival al minuto 15', g: 'oro', min: 350, d: 0, sg: 1},
  kp: {n: 'Participación en las bajas', g: 'kp', min: 6, d: 0, u: '%'}, vi: {n: 'Centinelas puestos', g: 'vi', min: 1.5}, ctl: {n: 'Centinelas de control', g: 'ctl', min: .5}, dan: {n: 'Daño por minuto', g: 'dan', min: 70, d: 0},
  med: {n: 'Muertes del minuto 14 al 25', g: 'mu', min: .6}, pos: {n: 'Veces que caes primero', g: 'sola', min: .5}, est: {n: 'Presencia en dragones, Heraldos y Barones', g: 'obj', min: 15, d: 0, u: '%'}
};
/* en jungla el amuleto se cambia por el lente, y de soporte no se farmea ni se mide el daño */
export const vale = (k, r) => !(k === 'vi' && r === 1) && !(r === 4 && /^(c10|cs|cst|dan)$/.test(k));
export const num = (k, x) => { const m = MIDE[k], t = m.d === 0 ? mil(Math.abs(x)) : de(Math.abs(x)); return (m.sg ? x < -.5 ? '\u2212' : x > .5 ? '+' : '' : '') + t + (m.u || ''); };
export const MINP = 7;
/* un solo número: a = las partidas de ahora, b = las de antes. null: no aplica o faltan datos */
export function cotejo(A, B, k, r) {
  const i = KS.indexOf(k), m = MIDE[k]; if (!vale(k, r)) return null; const s = TIPO[k].menos ? -1 : 1, si = l => l.filter(x => x.v[i] !== null), a = si(A), b = si(B); if (a.length < MINP || b.length < MINP) return null;
  const T = [...a, ...b], G = T.filter(x => x.w).map(x => x.v[i]), P = T.filter(x => !x.w).map(x => x.v[i]), ef = G.length > 2 && P.length > 2 ? media(G) - media(P) : 0, aj = l => l.map(x => x.v[i] - (x.w ? ef : 0));
  const x = media(a.map(q => q.v[i])), y = media(b.map(q => q.v[i])), p = aj(a), q = aj(b), d = (media(p) - media(q)) * s, e = Math.sqrt(vari(p) / p.length + vari(q) / q.length), t = e ? d / e : d ? Math.sign(d) * 9 : 0, cr = (x - y) * s;
  const va = Math.abs(t) >= 1.9 && Math.abs(cr) >= m.min && Math.abs(d) >= m.min * .6 && Math.sign(cr) === Math.sign(d) ? Math.sign(d) : 0;
  return {k, x, y, g: m.g, n: m.n, ahora: num(k, x), antes: num(k, y), va, claro: Math.abs(t) >= 2.8, t: Math.abs(t), e: TIPO[k].e};
}
/* L = apuntes de una misma línea, de lo más nuevo a lo más viejo. Compara las últimas (hasta 10) con las anteriores (hasta 20).
   Ganar mejora casi todos los números: ese efecto se descuenta antes de decidir, para no confundir una buena racha con jugar mejor.
   claro: probado barajando partidas reales, sale por pura suerte muy pocas veces; lo demás se dice como «por confirmar» */
export function compara(L, r) {
  if (L.length < MINP * 2) return {falta: MINP * 2 - L.length, n: L.length}; const k0 = Math.min(10, L.length >> 1), A = L.slice(0, k0), B = L.slice(k0, k0 + 20), R = [];
  for (const k of KS) { const c = cotejo(A, B, k, r); if (c) R.push(c); }
  const uno = l => { const h = new Set(); return l.sort((x, y) => y.t - x.t).filter(x => !h.has(x.g) && h.add(x.g)); }, mejor = uno(R.filter(x => x.va > 0)), peor = uno(R.filter(x => x.va < 0)), ya = new Set([...mejor, ...peor].map(x => x.g));
  return {a: A.length, b: B.length, wa: A.filter(x => x.w).length, wb: B.filter(x => x.w).length, mejor, peor, igual: uno(R.filter(x => !x.va)).filter(x => !ya.has(x.g)), n: L.length};
}
/* la línea que más juega entre lo reciente */
export const suLinea = L => { const n = [0, 0, 0, 0, 0]; L.slice(0, 30).forEach(x => n[x.r]++); return n.indexOf(Math.max(...n)); };

/* ---------- antes de jugar ---------- */
/* [cuándo pasa en una partida, qué se dice, qué hacer]. Lo más costoso va primero: gana los empates */
export const val = (x, k) => x.v[KS.indexOf(k)], una = (x, k, n) => { const z = val(x, k); return z === null ? null : z >= n; };
const CUIDA = [
  ['tem', x => una(x, 'tem', 2), 'mueres dos veces o más antes del minuto 14', 'Con menos de media vida, vuelve a base aunque pierdas la oleada.', 'Tus primeras muertes suelen llegar limpiando o yendo a un gank: mira dónde está su jungla antes de entrar al río.'],
  ['obj', x => una(x, 'obj', 1), 'mueres justo antes de un dragón o del Barón', 'Un minuto antes, vuelve a base y camina con tu equipo.'],
  ['sola', x => una(x, 'sola', 2), 'mueres a solas dos veces o más', 'Si faltan dos rivales en el mapa, no pases del río.'],
  ['mue', x => x.f.includes('mue'), 'mueres seis veces o más', 'Antes de avanzar, cuenta cuántos rivales se ven en el mapa.'],
  ['cs', x => x.r === 4 ? null : x.f.includes('cs'), 'dejas farmeo en el mapa', 'Después de cada pelea, limpia lo más cercano antes de volver a base.'],
  ['oro', x => x.f.includes('oro'), 'te quedas atrás en oro', 'Cuando tu rival vuelva a base, pégale a la torre.'],
  ['kp', x => x.r === 0 || x.r === 4 ? null : x.f.includes('kp'), 'llegas tarde a las peleas', 'Empuja tu oleada y muévete antes de que empiece.'],
  ['ctl', x => x.r === 4 ? null : x.f.includes('ctl'), 'juegas casi sin centinelas de control', 'Compra uno en cada vuelta a base.'],
  ['vis', x => x.r === 4 ? x.f.includes('vis') : null, 'pones menos visión que el soporte rival', 'Un minuto antes de cada dragón, deja dos centinelas en su entrada.']
];
const mas = L => CUIDA.map(([k, f, t, c, j], i) => { const l = L.map(f).filter(z => z !== null), n = l.filter(Boolean).length; return {k, t, c, j, n, de: l.length, i}; }).filter(z => z.de >= 4 && z.n >= 3 && z.n / z.de >= .5).sort((a, b) => b.n / b.de - a.n / a.de || a.i - b.i)[0];
/* lo que más se repite con ese campeón en esa línea; con menos de cuatro partidas, lo que más se repite en la línea. {t, s, de} o null */
export function repaso(L, c, r) {
  const l = L.filter(x => x.r === r), m = l.filter(x => x.c === c).slice(0, 12), solo = m.length >= 4, z = mas(solo ? m : l.slice(0, 15)); if (!z) return null;
  return {k: z.k, camp: solo, t: z.t, n: z.n, de: z.de, s: r === 1 && z.j || z.c};
}
