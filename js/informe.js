// El review y el informe de una sola persona: qué se repite en sus partidas, qué le sale bien y sus mejores marcas. Lógica pura: recibe partidas ya leídas.
import {leer, revisar, META, de, mil} from './analisis.js?v=20261227p';
import {aDetalle} from './partidas.js?v=20261227p';
import {ids} from './practica.js?v=20261227p';

/* solo las partidas completas y con las cinco líneas se pueden revisar; en ARAM no hay rival directo */
export const conLineas = x => !x.r && x.d >= 300 && [x.nos, x.riv].every(e => e.p.length === 5 && e.p.every((y, i) => y.r === i));
const YA = new WeakMap();
/* una partida, vista desde quien la jugó */
export function mira(x) {
  let v = YA.get(x); if (v) return v; const i = x.nos.p.findIndex(z => z.p === 'Y'); if (i < 0 || !conLineas(x)) return null;
  const X = leer(x.id, aDetalle(x)), y = revisar(X, {Y: 'Y'}).jug[i]; v = {x, y, w: !!x.nos.w, mn: X.mn, ids: ids(y.todos), otros: [...X.A, ...X.B].filter(z => z.c !== y.c)}; YA.set(x, v); return v;
}
/* [nombre, a qué partidas se les puede pedir, qué se midió, cómo corregirlo] */
const FALLOS = {
  mue: ['Morir de más', () => true, 'Seis muertes o más', 'Antes de avanzar, cuenta cuántos rivales se ven en el mapa. Si faltan dos, quédate de tu lado.'],
  cs: ['Dejar farmeo en el mapa', v => META[v.y.r] > 0, 'Lejos de la meta de CS de tu línea', 'Después de cada pelea, limpia la oleada o el campamento más cercano antes de volver a base.'],
  ctl: ['Jugar sin centinelas de control', v => v.y.r !== 4 && v.mn > 20, 'Uno o ninguno en toda la partida', 'Compra uno en cada vuelta a base. Cuesta 75 de oro y avisa por dónde llega el rival.'],
  vis: ['Poca visión', v => v.y.r === 4, 'Bastante menos que el soporte rival', 'Un minuto antes de cada dragón, deja dos centinelas en su entrada.'],
  kp: ['Llegar tarde a las peleas', v => v.y.r !== 0 && v.y.r !== 4, 'En menos del 40% de las bajas', 'Si ves una pelea cerca, empuja tu oleada y muévete antes de que empiece.'],
  oro: ['Quedarte atrás en oro', () => true, 'Con 1.500 de oro menos que tu rival, aun farmeando y muriendo normal', 'Cuando tu rival vuelva a base, pégale a la torre.']
};
const ACIERTOS = [
  ['Mueres poco', v => v.y.d <= 3, 'Tres muertes o menos'], ['Le sacas oro a tu rival', v => v.y.dg >= 1500, '1.500 de oro o más por encima'],
  ['Estás en las peleas', v => v.y.kp >= 65, 'En el 65% de las bajas o más'], ['Farmeas bien', v => META[v.y.r] > 0 && v.y.cm >= META[v.y.r] + .5, 'Por encima de la meta de tu línea'],
  ['Pegas más que tu rival', v => v.y.r !== 4 && v.y.dm >= v.y.e.dm * 1.35, 'Al menos un 35% más de daño'], ['Ganas la visión', v => v.y.r === 4 && v.y.wa + v.y.wk >= (v.y.e.wa + v.y.e.wk) * 1.15, 'Más que el soporte rival'],
  ['Pesas en las peleas', v => (v.y.k + v.y.a) / Math.max(1, v.y.d) >= 4, 'KDA de 4 o más']
];
const marca = l => [l.filter(v => v.w).length, l.filter(v => !v.w).length];
/* con doce partidas o más: en cuántas pasó en la mitad más nueva y en cuántas en la de antes */
const antes = l => { if (l.length < 12) return {}; const k = Math.min(10, l.length >> 1), a = l.slice(0, k), b = l.slice(k, k * 2), n = q => q.filter(Boolean).length; return {hoy: [n(a), k], ayer: [n(b), k]}; };
/* lo que falla en al menos dos partidas y en tres de cada diez. con / sin: cómo termina cuando pasa y cuando no */
export function repite(V, k = 4) {
  return Object.entries(FALLOS).map(([id, [t, vale, q, c]]) => { const l = V.filter(vale), si = l.filter(v => v.ids.includes(id)), no = l.filter(v => !v.ids.includes(id)); return {id, t, q, c, n: si.length, de: l.length, con: marca(si), sin: marca(no), ej: si[0]?.x, ...antes(l.map(v => v.ids.includes(id)))}; })
    .filter(f => f.de >= 3 && f.n >= 2 && f.n / f.de >= .3).sort((a, b) => b.n / b.de - a.n / a.de || b.n - a.n).slice(0, k);
}
export const aciertos = (V, k = 3) => ACIERTOS.map(([t, f, q]) => ({t, q, n: V.filter(f).length, de: V.length})).filter(a => a.de >= 3 && a.n >= 2 && a.n / a.de >= .3).sort((a, b) => b.n - a.n).slice(0, k);
/* sus mejores marcas de lo leído. Una marca en cero no se presume */
export function marcas(V) {
  const kda = y => (y.k + y.a) / Math.max(1, y.d);
  return [['Mejor KDA', v => kda(v.y), v => v.y.k + '/' + v.y.d + '/' + v.y.a], ['Más daño a campeones', v => v.y.dm, v => mil(v.y.dm)], ['Más bajas', v => v.y.k, v => String(v.y.k)], ['Más CS por minuto', v => v.y.r === 4 ? 0 : v.y.cm, v => de(v.y.cm)], ['Más oro sobre tu rival', v => v.y.dg, v => '+' + mil(v.y.dg)], ['Más asistencias', v => v.y.a, v => String(v.y.a)]]
    .map(([t, f, m]) => { const v = V.reduce((a, b) => !a || f(b) > f(a) ? b : a, null); return v && f(v) > 0 ? {t, v: m(v), x: v.x, c: v.y.c} : null; }).filter(Boolean);
}
