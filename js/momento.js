// «Tu mejor momento»: la pelea en que más pesó una persona en una partida, y qué hizo bien ahí. Lógica pura: sale del minuto a minuto de Riot, sin suponer nada que no esté en él.
import {en, lado, girar} from './mejorar.js?v=20261227m';
const OBJ = {b: ['el Barón', 4], e: ['el Dragón Anciano', 4.5], d: ['un dragón', 2.5], h: ['el Heraldo', 2], g: ['larvas del Vacío', 1]}, NU = ['', 'Una', 'Dos', 'Tres', 'Cuatro', 'Cinco'], num = n => NU[n] || String(n);
const y = l => l.length < 2 ? l[0] || '' : l.slice(0, -1).join(', ') + (/^h?i(?!e)/i.test(l.at(-1)) ? ' e ' : ' y ') + l.at(-1), mil = n => Math.round(n).toLocaleString('es', {useGrouping: 'always'});
/* una pelea: bajas seguidas, con menos de 15 segundos entre una y otra, en la misma zona del mapa */
export function peleas(K) {
  const P = []; for (const k of [...K].sort((a, b) => a[0] - b[0])) { const p = P.findLast(p => p.some(z => k[0] - z[0] <= 15 && Math.hypot(k[4] - z[4], k[5] - z[5]) <= 30)); if (p) p.push(k); else P.push([k]); }
  return P;
}
/* lo que siguió: el objetivo, la torre o el final, solo si llegó enseguida y fue de su equipo */
function despues(o, fin, l) {
  const c = [], v = o.t.o.filter(z => z[2] === l && z[0] >= fin && z[0] - fin <= 75).map(z => ({t: OBJ[z[1]][0], p: OBJ[z[1]][1], s: z[0] - fin})); c.push(...v);
  for (const [k, t, p] of [['ih', 'un inhibidor', 3], ['t', 'una torre', 1.5]]) { const z = (o.t[k] || []).find(z => z[1] === l && z[0] >= fin && z[0] - fin <= 60); if (z) c.push({t, p, s: z[0] - fin}); }
  if (o.w && o.x.d - fin >= 0 && o.x.d - fin <= 75) c.push({t: '', p: 2, s: o.x.d - fin, fin: 1});
  return c.sort((a, b) => b.p - a.p)[0] || null;
}
/* o = una fila de filas(...) con su minuto a minuto. [tuyo|de otra persona] se resuelve con voz() */
export function momento(o) {
  if (!o?.t?.k || o.i < 0) return null; const i = o.i, l = lado(i), mis = q => q[1] === i, ayu = q => q[1] !== i && q[1] >= 0 && lado(q[1]) === l && q[3].includes(i), de = k => o.riv.p[k[2] % 5]?.c || '';
  let M = null; for (const p of peleas(o.t.k)) {
    const a = p.filter(mis), b = p.filter(ayu); if (!a.length && !b.length) continue;
    const cae = p.some(k => k[2] === i), suyos = p.filter(k => lado(k[2]) === l).length, ellos = p.length - suyos, solo = a.filter(k => !k[3].length).length, d = despues(o, p.at(-1)[0], l);
    const pts = a.length * 3 + solo + b.length * 1.3 + [0, 0, 1, 3, 6, 10][Math.min(5, a.length)] + (cae ? -1.5 : 1) + (ellos - suyos) * .7 + (d?.p || 0) * (ellos >= suyos ? 1 : .4); if (!M || pts > M.pts) M = {pts, p, a, b, cae, suyos, ellos, solo, d: d && ellos >= suyos ? d : null};
  }
  if (!M || M.pts < 5) return linea(o);
  const {p, a, b, cae, suyos, ellos, solo, d} = M, na = a.length, nb = b.length, s0 = [...a, ...b].reduce((m, k) => Math.min(m, k[0]), 1e9), [mx, my] = [4, 5].map(q => [...a, ...b].reduce((m, k) => m + k[q], 0) / (na + nb)), [x, yy] = girar(mx, my, i);
  const t = (na > 1 || na && nb > 1 ? num(na) + (na > 1 ? ' bajas' : ' baja') + (nb ? ' y ' + num(nb).toLowerCase() + (nb > 1 ? ' asistencias' : ' asistencia') : '') + ' en una pelea' : na ? '[Mataste|Mató] a ' + de(a[0]) + (solo ? ' sin ayuda' : '') : nb > 1 ? '[Ayudaste|Ayudó] en ' + num(nb).toLowerCase() + ' bajas seguidas' : '[Ayudaste|Ayudó] a matar a ' + de(b[0])) + (d ? d.fin ? ' y ganaron la partida' : ', y después ' + d.t : '');
  const L = []; if (na > 1 || na && nb > 1) L.push('[Mataste|Mató] a ' + y([...new Set(a.map(de))])); if (na && nb) L.push('[Ayudaste|Ayudó] a matar a ' + y([...new Set(b.map(de))])); else if (nb > 1) L.push('Cayeron ' + y([...new Set(b.map(de))]));
  if (ellos > 1) L.push(suyos ? 'Cayeron ' + ellos + ' rivales y ' + suyos + ' de [tu|su] equipo' : 'Nadie de [tu|su] equipo murió');
  if (d) L.push(d.fin ? 'La partida terminó ' + cuando(d.s) : '[Tu|Su] equipo ' + (/torre|inhib/.test(d.t) ? 'tumbó ' : 'tomó ') + d.t + ' ' + cuando(d.s));
  const c = d ? d.fin ? 'Con rivales fuera de juego, lo mejor es ir a terminar. Y así fue.' : 'Primero la pelea y enseguida algo que se queda: así se hace la ventaja.' : na && solo === na && !cae ? '[Elegiste|Eligió] bien cuándo pelear: sin ayuda y sin morir.' : cae ? 'Aun cayendo, el cambio salió a favor.' : na > 1 ? '[Pegaste|Pegó] sin morir: una pelea vale más si [sales|sale] con vida.' : '[Llegaste|Llegó] a tiempo a la pelea y [saliste|salió] con vida.';
  return {k: 'p', s: s0, x, y: yy, t, l: L, c, mata: a.map(k => ({c: de(k), s: k[0]})), ayuda: b.map(k => ({c: de(k), s: k[0]})), pts: M.pts, ob: !!d && !d.fin, so: na > 0 && solo === na, ap: nb > na};
}
const cuando = s => s < 8 ? 'enseguida' : s < 60 ? s + ' segundos después' : 'un minuto después';
/* sin una pelea que contar: la ventaja que sacó en su línea, si fue clara */
function linea(o) {
  for (const c of [15, 10]) { const g = en(o, c, 0), q = o.y.r === 4 ? null : en(o, c, 2), a = g ? g[0] - g[1] : 0, b = q ? q[0] - q[1] : 0; if (a >= 600 || b >= 15 && a >= 0) return {k: 'l', s: c * 60, t: a >= 600 ? '+' + mil(a) + ' de oro sobre [tu|su] rival al minuto ' + c : b + ' CS más que [tu|su] rival al minuto ' + c, l: [a >= 600 && b >= 8 ? 'También [llevabas|llevaba] ' + b + ' CS más' : ''].filter(Boolean), c: 'Salir con ventaja de la línea hace más fácil todo lo que sigue.', mata: [], ayuda: [], pts: 0}; }
  return null;
}
/* qué tienen en común las mejores peleas de la semana. El segundo número es cada cuánto pasa normalmente (104 mejores peleas de partidas reales): solo se dice cuando salir así por casualidad sería raro */
const cerca = (x, y) => q => Math.hypot(q.x - x, q.y - y) <= 22, COMUN = [
  [cerca(68, 32), .25, 'cerca del dragón', 'Un minuto antes de que salga, empuja tu línea y ve hacia allá.'], [cerca(32, 68), .2, 'cerca del Barón', 'Pon visión ahí y llega con tu equipo antes que ellos.'],
  [q => q.x + q.y > 112, .35, 'en el lado rival del mapa', 'Te va bien atacando. Entra con visión y con tu equipo cerca.'], [q => q.x + q.y < 88, .27, 'en [tu|su] lado del mapa', 'Te va bien cuando ellos entran. Espera ahí y pelea cuando se pasen.'],
  [q => q.s < 840, .13, 'antes del minuto 14', 'Usa esa ventaja enseguida para tomar una torre o un dragón.'], [q => q.s >= 1500, .45, 'después del minuto 25', 'Al final pesas mucho. Llega ahí con buen farmeo y sin regalar muertes.'],
  [q => q.so, .09, 'sin ayuda de nadie', 'Se te da el uno contra uno. Búscalo cuando veas a los demás en el mapa.'], [q => q.ap, .37, 'ayudando más que matando', 'Pesas más acompañando. Quédate cerca de quien hace el daño en tu equipo.'],
  [q => q.ob, .57, 'seguidas de una torre o un objetivo', 'Sigue así: primero la pelea y enseguida lo que se queda.']];
const azar = (n, v, p) => { let s = 0; for (let k = v; k <= n; k++) { let c = 1; for (let j = 0; j < k; j++) c = c * (n - j) / (j + 1); s += c * p ** k * (1 - p) ** (n - k); } return s; };
/* F = filas de la semana con su minuto a minuto. l: hasta ocho peleas, de mejor a peor; si: cuáles cumplen lo que se repite */
export function comun(F) {
  const l = F.map(o => ({o, q: momento(o)})).filter(z => z.q?.k === 'p').map(z => ({...z.q, id: z.o.x.id, ch: z.o.y.c})).sort((a, b) => b.pts - a.pts).slice(0, 8), n = l.length; if (n < 3) return null;
  const m = COMUN.map(([f, p, t, c]) => ({v: l.filter(f).length, f, t, c, p})).filter(z => z.v >= 3).map(z => ({...z, z: azar(n, z.v, z.p)})).filter(z => z.z <= .02).sort((a, b) => a.z - b.z)[0];
  return {n, l: l.map(q => ({...q, si: !!m?.f(q)})), v: m?.v || 0, t: m?.t || '', c: m?.c || ''};
}
