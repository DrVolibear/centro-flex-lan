// De dónde salen los puntos de cada nota. Puro, sin tocar la página.
import {PESOS} from './pesos.js?v=20261222r';
export const CLAVES = ['w', 'k', 'a', 'kp', 'd', 'dm', 'g'];
const ROL = ['un top', 'un jungla', 'un mid', 'un ADC', 'un soporte'], de = (n, d = 1) => Number(n).toFixed(d).replace('.', ','), mil = n => Math.round(n).toLocaleString('es', {useGrouping: 'always'});
/* y = jugador con k, d, a, kp (en %), dm; t = {w, mn: minutos, dm: daño del equipo, dg: oro sobre su rival} */
export const medir = (y, t) => ({w: +!!t.w, k: y.k / t.mn * 10, a: y.a / t.mn * 10, kp: y.kp / 100, d: y.d / t.mn * 10, dm: y.dm / Math.max(1, t.dm) * 5, g: t.dg / t.mn / 100});
/* redondea a décimas sin que la suma deje de dar el total */
export function cuadrar(filas, total) {
  const d = filas.map(f => Math.floor(f.v * 10 + 1e-9)), falta = Math.round(total * 10) - d.reduce((s, v) => s + v, 0), orden = filas.map((f, i) => [f.v * 10 - d[i], i]).sort((a, b) => b[0] - a[0]);
  for (let i = 0; i < falta; i++) d[orden[i % orden.length][1]]++;
  return filas.map((f, i) => ({...f, v: d[i] / 10}));
}
/* la nota de OP.GG en partes: lo normal en su línea, lo que cada dato suma o resta y lo que estos datos no explican */
export function desglose(y, t) {
  const L = PESOS.l[y.r]; if (!L || !y.s || !t.mn) return null;
  const f = medir(y, t), p = k => L.b[k] * (f[k] - L.m[k]), x = t.mn / 10, nor = k => de(L.m[k] * x, 0), pc = v => Math.round(v * 20) + '%', q = ROL[y.r];
  const filas = [
    {n: 'Punto de partida', t: `La nota normal de ${q}`, v: Math.round(L.s * 10) / 10, base: 1},
    {n: t.w ? 'Victoria' : 'Derrota', t: t.w ? 'Ganar sube la nota de todo el equipo' : 'Perder baja la nota de todo el equipo', v: p('w')},
    {n: 'Bajas y asistencias', t: `${y.k} y ${y.a}, en el ${Math.round(y.kp)}% de las bajas. Lo normal en ${de(t.mn, 0)} minutos: ${nor('k')} y ${nor('a')}, en el ${Math.round(L.m.kp * 100)}%`, v: p('k') + p('a') + p('kp')},
    {n: 'Muertes', t: `Murió ${y.d === 1 ? '1 vez' : y.d + ' veces'}. Lo normal: ${nor('d')}`, v: p('d')},
    {n: 'Daño', t: `Hizo el ${pc(f.dm)} del daño del equipo. Lo normal: ${pc(L.m.dm)}`, v: p('dm')},
    {n: 'Oro', t: Math.abs(t.dg) < 100 ? 'Igual que su rival de línea' : `${mil(Math.abs(t.dg))} ${t.dg > 0 ? 'más' : 'menos'} que su rival de línea`, v: p('g')}];
  const resto = y.s - filas.reduce((s, a) => s + a.v, 0);
  if (!t.nc) return cuadrar([...filas, {n: 'Lo demás', t: 'Lo que OP.GG cuenta y estos datos no explican', v: resto}], y.s);
  return cuadrar(Math.abs(resto) > .15 ? [...filas, {n: 'Tope', t: 'La nota va de 0 a 10', v: resto}] : filas, y.s);
}
/* la misma suma, para partidas que no traen nota de OP.GG */
export function calcular(y, t) {
  const L = PESOS.l[y.r]; if (!L || !t.mn) return 0;
  const f = medir(y, t); return Math.round(Math.max(.1, Math.min(10, CLAVES.reduce((s, k) => s + L.b[k] * (f[k] - L.m[k]), L.s))) * 100) / 100;
}
export const PRUEBA = {n: PESOS.n, cerca: PESOS.cerca};
