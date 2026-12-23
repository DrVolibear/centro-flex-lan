// Metas por jugador y cómo van semana a semana. Lógica pura.
import {META, de} from './analisis.js?v=20261223y';
const media = l => l.length ? l.reduce((a, x) => a + x, 0) / l.length : 0, entre = (v, a, b) => Math.max(a, Math.min(b, v));
/* de cada tipo: qué se mide en una partida, si se cumplió y los valores que se pueden elegir */
export const TIPOS = {
  mu: {n: 'Morir menos', t: v => `${v} muertes o menos por partida`, f: y => y.d, ok: (x, v) => x <= v, pr: x => `${de(x)} muertes por partida`, op: [2, 3, 4, 5, 6, 7, 8]},
  cs: {n: 'Farmear más', t: v => `${de(v, v % 1 ? 1 : 0)} CS por minuto o más`, f: y => y.cm, ok: (x, v) => x >= v - .05, pr: x => `${de(x)} CS por minuto`, op: [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9]},
  kp: {n: 'Estar en las peleas', t: v => `Estar en el ${v}% de las bajas o más`, f: y => y.kp, ok: (x, v) => x >= v, pr: x => `estuvo en el ${de(x, 0)}% de las bajas`, op: [35, 40, 45, 50, 55, 60, 65, 70, 75]},
  vi: {n: 'Poner visión', t: v => `${v} centinelas o más por partida`, f: y => y.wa, ok: (x, v) => x >= v, pr: x => `${de(x, 0)} centinelas por partida`, op: [6, 8, 10, 12, 15, 18, 20, 25, 30, 35, 40, 45]}
};
export const valida = m => !!m && !!TIPOS[m[0]] && TIPOS[m[0]].op.includes(m[1]);
const COLAS = ['FLEXRANKED', 'RANKED', 'SOLORANKED'];
/* sus clasificatorias completas, de la más nueva a la más vieja: x es la partida, y lo que hizo */
export const suyas = (PX, p) => PX.filter(x => !x.r && x.d >= 300 && COLAS.includes(x.q)).map(x => ({x, y: x.de(p)?.p.find(z => z.p === p)})).filter(o => o.y && o.y.r >= 0).sort((a, b) => b.x.id - a.x.id);
/* el lunes a las 0:00 de esa semana, en la hora de esta PC */
export function lunes(t) { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return +d; }
const cerca = (v, op) => op.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a);
/* la meta sugerida sale de lo jugado antes de esta semana, para que no se mueva mientras la cumplen */
export function sugerida(l, ahora = Date.now()) {
  const antes = l.filter(o => o.x.id < lunes(ahora)), g = (antes.length >= 5 ? antes : l).slice(0, 20); if (g.length < 3) return null;
  const d = media(g.map(o => o.y.d)), sin = g.filter(o => o.y.r !== 4), sop = sin.length < g.length / 2;
  if (d >= 5.5) return ['mu', entre(Math.round(d) - 1, 4, 8)];
  if (sop) return ['vi', cerca(media(g.filter(o => o.y.r === 4).map(o => o.y.wa)) * 1.1, TIPOS.vi.op)];
  const cs = media(sin.map(o => o.y.cm)), tope = media(sin.map(o => META[o.y.r]));
  if (cs < tope - .4) return ['cs', cerca(Math.min(tope, cs + .5), TIPOS.cs.op)];
  return ['kp', cerca(Math.min(70, media(g.map(o => o.y.kp)) + 5), TIPOS.kp.op)];
}
/* el CS no cuenta cuando jugó de soporte */
const cuenta = (m, y) => m[0] !== 'cs' || y.r !== 4;
export const cumple = (m, y) => cuenta(m, y) ? TIPOS[m[0]].ok(TIPOS[m[0]].f(y), m[1]) : null;
/* las últimas n semanas, desde la primera con partidas: cuántas cumplió y su promedio */
export function semanas(l, m, ahora = Date.now(), n = 6) {
  const T = TIPOS[m[0]], g = l.filter(o => cuenta(m, o.y)), r = []; let i = lunes(ahora);
  for (let k = 0; k < n; k++) { const fin = lunes(i + 8 * 864e5), q = g.filter(o => o.x.id >= i && o.x.id < fin); r.push({ini: i, n: q.length, ok: q.filter(o => T.ok(T.f(o.y), m[1])).length, pr: q.length ? T.pr(media(q.map(o => T.f(o.y)))) : ''}); i = lunes(i - 3 * 864e5); }
  while (r.length > 1 && !r.at(-1).n) r.pop();
  return r;
}
