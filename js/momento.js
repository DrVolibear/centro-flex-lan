// «Tu mejor momento»: la pelea en que más pesó una persona en una partida, y qué hizo bien ahí. Lógica pura: sale del minuto a minuto de Riot, sin suponer nada que no esté en él.
import {en, lado, girar, muertes, sola, antesObj} from './mejorar.js?v=20261227x';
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
/* los objetivos que tomó el rival y quién de su equipo acababa de morir (45 segundos o menos). Las larvas seguidas cuentan como una sola vez. l: [{t, s, yo: segundos desde su muerte, n: cuántos cayeron, c: quién si fue solo uno, tr: a cambio tumbaron una torre}], v: en cuántos hubo una muerte antes */
export function perdidos(o) {
  if (!o?.t?.o || !o.t.k || o.i < 0) return null; const l = lado(o.i), L = []; for (const [s, k, e] of [...o.t.o].sort((a, b) => a[0] - b[0])) {
    if (e === l || !OBJ[k]) continue; if (k === 'g' && L.some(z => z.k === 'g' && s - z.u <= 90)) { L.findLast(z => z.k === 'g').u = s; continue; }
    const m = o.t.k.filter(q => lado(q[2]) === l && q[0] <= s && s - q[0] <= 45), mia = m.filter(q => q[2] === o.i).at(-1), q = [...new Set(m.map(q => q[2]))];
    L.push({k, s, u: s, t: {b: 'Barón', e: 'Dragón Anciano', d: 'Dragón', h: 'Heraldo', g: 'Larvas'}[k], yo: mia ? s - mia[0] : null, n: q.length, c: q.length === 1 ? o.nos.p[q[0] % 5]?.c || '' : '', tr: (o.t.t || []).some(z => z[1] === l && Math.abs(z[0] - s) <= 60)});
  }
  return L.length ? {l: L, v: L.filter(z => z.n).length} : null;
}
/* qué ganó su equipo mientras duró cada buff de Barón o de Dragón Anciano. El oro se cuenta desde el minuto antes, así que incluye lo que da el propio Barón */
const DURA = {b: 180, e: 150}, cu = (n, a, b, f) => (n === 1 ? f ? 'una' : 'un' : n) + ' ' + (n === 1 ? a : b);
export function buffs(o) {
  if (!o?.t?.o || !o.t.k || o.i < 0) return null; const l = lado(o.i), C = String(o.t.c ?? '').split(',').map(Number), L = [];
  for (const [s, k, e] of [...o.t.o].sort((a, b) => a[0] - b[0])) {
    if (e !== l || !DURA[k]) continue; const f = s + DURA[k], en = z => z[1] === l && z[0] >= s && z[0] <= f, tr = (o.t.t || []).filter(en).length, ih = (o.t.ih || []).filter(en).length, dr = o.t.o.filter(z => z[2] === l && z[1] !== k && /[de]/.test(z[1]) && z[0] > s && z[0] <= f).length, fin = !!o.w && o.x.d <= f + 20;
    const m0 = Math.floor(s / 60), m1 = Math.min(C.length - 1, Math.ceil(f / 60)), oro = C.length > m0 && m1 > m0 ? (C[m1] - C[m0]) * (l ? -1 : 1) : 0, ca = o.t.k.filter(q => lado(q[2]) === l && q[0] > s && q[0] <= f), caen = new Set(ca.map(q => q[2])).size;
    const q = [tr && cu(tr, 'torre', 'torres', 1), ih && cu(ih, 'inhibidor', 'inhibidores'), dr && 'un dragón'].filter(Boolean), nota = fin || ih || tr >= 2 ? 'b' : tr || dr ? '' : 'm';
    L.push({s, k, t: k === 'b' ? 'Barón' : 'Dragón Anciano', q, oro: Math.round(oro / 100) * 100, caen, fin, nota, x: nota === 'm' ? caen >= 2 ? 'Murieron ' + caen + ' de [tu|su] equipo con el buff puesto. Primero volver a base juntos, después empujar.' : 'Con el buff, los súbditos pegan mucho más: agrúpense y empujen una línea juntos.' : ''});
  }
  return L.length ? L : null;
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
/* lo mismo con las muertes de la semana. Lo normal sale de 725 muertes en 120 partidas reales. Las de una misma partida se parecen entre sí, así que cada una cuenta menos que una suelta (entre 1,6) */
const CAE = [
  [cerca(68, 32), .23, 'cerca del dragón', 'Antes de entrar ahí, pon un centinela y espera a tu equipo.'], [cerca(32, 68), .19, 'cerca del Barón', 'No entres a revisar sin tu equipo. Pon un centinela desde lejos.'],
  [q => Math.abs(q.x + q.y - 100) <= 12, .45, 'en el río', 'Cruza después de empujar tu línea, o cuando veas a su jungla en el mapa.'], [q => q.x + q.y > 112, .23, 'en el lado rival del mapa', 'Antes de avanzar, cuenta cuántos rivales ves. Si faltan dos, vuelve.'],
  [q => q.x + q.y < 88, .33, 'en [tu|su] lado del mapa', 'Te van a buscar ahí. Si faltan rivales, juega junto a una torre.'], [q => q.s < 840, .28, 'antes del minuto 14', 'En línea, si no ves a su jungla, juega cerca de tu torre.'],
  [q => q.s >= 1500, .3, 'después del minuto 25', 'Al final se tarda mucho en volver. Muévete siempre con tu equipo.'], [q => q.so, .09, 'a solas, sin que hubiera pelea', 'Después del minuto 14, no vayas a una línea lejana si no ves a los rivales.'],
  [q => q.ob, .12, 'justo antes de que el rival tomara un objetivo', 'Un minuto antes de un dragón o del Barón, evita pelear: llega con vida.'], [q => q.ju, .56, 'con su jungla en la jugada', 'Pon un centinela por donde entra y fíjate dónde apareció la última vez.'],
  [q => q.tr, .43, 'contra tres rivales o más', 'Espera a que tu equipo llegue primero y entra después.']];
/* l: cada muerte; si: cuáles cumplen lo que se repite; ej: la partida donde más pasó */
export function caidas(F) {
  const G = F.filter(o => o.t && o.i >= 0), l = G.flatMap(o => muertes(o, o.i).map(k => { const [x, y] = girar(k[4], k[5], o.i), A = [k[1], ...k[3]].filter(z => z >= 0); return {x, y, s: k[0], id: o.x.id, ch: o.y.c, so: sola(o, k), ob: antesObj(o, k, o.i), ju: A.some(z => o.riv.p[z % 5]?.r === 1), tr: A.length >= 3}; })), n = l.length; if (n < 6 || G.length < 3) return null;
  const e = z => Math.round(z / 1.6), m = CAE.map(([f, p, t, c]) => { const a = l.filter(f); return {f, p, t, c, v: a.length, j: new Set(a.map(q => q.id)).size}; }).filter(z => z.j >= 3 && z.v * 2 >= n && z.v / n >= z.p + .15).map(z => ({...z, z: azar(e(n), e(z.v), z.p)})).filter(z => z.z <= .02).sort((a, b) => a.z - b.z)[0];
  const J = {}; for (const q of l) if (!m || m.f(q)) (J[q.id] ??= {id: q.id, ch: q.ch, n: 0}).n++; return {n, l: l.map(q => ({...q, si: !!m?.f(q)})), v: m?.v || 0, t: m?.t || '', c: m?.c || '', ej: Object.values(J).sort((a, b) => b.n - a.n || b.id - a.id)[0]};
}
