// Tres lecturas para practicar: qué pasa después de dos derrotas seguidas, una sola cosa por corregir y la visión contra lo normal. Lógica pura.
const cu = (n, a, b) => n + ' ' + (n === 1 ? a : b), pc = (w, n) => Math.round(w / n * 100), HORA = 36e5;

/* l = [{at, d, w}]: clasificatorias de una persona (at en milisegundos, d en segundos). Cada quien se mide solo contra sí mismo:
   baja solo es true cuando, con partidas suficientes, gana claramente menos después de dos derrotas seguidas. Más de hora y media sin jugar ya es otra sesión */
export function racha(l) {
  const s = {n: 0, w: 0}, r = {n: 0, w: 0}; let k = 0, fin = 0;
  for (const g of [...l].sort((a, b) => a.at - b.at)) { if (g.at - fin > 1.5 * HORA) k = 0; const q = k >= 2 ? s : r; q.n++; q.w += g.w ? 1 : 0; k = g.w ? 0 : k + 1; fin = g.at + g.d * 1000; }
  const n = s.n + r.n, p = n ? (s.w + r.w) / n : 0, dif = s.n && r.n ? r.w / r.n - s.w / s.n : 0, z = p > 0 && p < 1 && s.n && r.n ? dif / Math.sqrt(p * (1 - p) * (1 / s.n + 1 / r.n)) : 0;
  return {k, fin, s, r, baja: s.n >= 8 && r.n >= 15 && dif >= .15 && z >= 1.64, igual: s.n >= 5 && r.n >= 10 && dif <= .05};
}
/* lo que se dice al terminar: solo con dos derrotas o más encima y solo lo que dicen sus propios números */
export function descanso(q, ahora) {
  if (q.k < 2 || ahora - q.fin > 1.5 * HORA) return null;
  const va = 'Van ' + q.k + ' derrotas seguidas';
  if (q.baja) return {para: true, t: va + ': conviene parar aquí', c: 'Cuando sigues después de dos derrotas ganas el ' + pc(q.s.w, q.s.n) + '% (' + q.s.w + ' de ' + q.s.n + '). El resto del tiempo, el ' + pc(q.r.w, q.r.n) + '%.'};
  return q.igual ? {para: false, t: va, c: 'En tus partidas, seguir no te ha ido peor: ganaste ' + q.s.w + ' de las ' + q.s.n + ' que jugaste después de dos derrotas.'} : null;
}

/* una sola cosa: de lo que falló en esta partida, lo que más se repite en las últimas. ahora = pasos de esta; ult = [[ids], …] de las últimas, con esta incluida */
export function unaCosa(ahora, ult) {
  const cuenta = id => ult.filter(l => l.includes(id)).length, g = ahora.filter(x => x.peso).map(x => ({...x, n: cuenta(x.id)})).sort((a, b) => b.n - a.n || b.peso - a.peso);
  return g[0] ? {...g[0], de: ult.length} : ahora[0] ? {...ahora[0], n: 0, de: ult.length} : null;
}
export const ids = pasos => pasos.filter(x => x.peso).map(x => x.id);

/* centinelas puestos y centinelas de control comprados cada 30 minutos: top, jungla, mid, ADC y soporte. Lo normal (mediana; en control, promedio) de 992 clasificatorias de LAN de 15 minutos o más, según OP.GG, 24 de diciembre de 2026 */
export const VISR = {
  IRON: {p: [8.8, 8.2, 9.3, 9.4, 18.7], c: [0.2, 0.4, 0.5, 0.3, 2.4]},
  BRONZE: {p: [9.8, 9.1, 8.7, 10.9, 23.0], c: [0.4, 0.8, 0.4, 1.0, 3.3]},
  SILVER: {p: [10.8, 9.8, 10.2, 10.6, 23.7], c: [0.8, 1.3, 0.7, 0.5, 4.2]},
  GOLD: {p: [10.0, 7.6, 11.0, 10.0, 24.1], c: [0.8, 1.5, 1.1, 1.1, 6.3]},
  PLATINUM: {p: [10.2, 7.2, 10.5, 10.4, 28.4], c: [0.9, 2.1, 1.3, 1.2, 6.8]},
  EMERALD: {p: [10.4, 7.7, 10.3, 9.9, 28.8], c: [1.0, 2.2, 1.6, 1.2, 6.6]},
  DIAMOND: {p: [10.8, 4.5, 9.9, 10.0, 29.4], c: [0.8, 1.9, 0.9, 1.0, 8.4]},
  MASTER: {p: [10.7, 4.8, 10.4, 9.9, 35.0], c: [1.0, 2.4, 1.4, 1.1, 10.3]},
  GRANDMASTER: {p: [10.8, 5.0, 10.2, 10.1, 36.6], c: [1.2, 2.6, 1.4, 1.2, 11.3]}
};
const ORDEN = Object.keys(VISR), KR = t => { const k = String(t || '').split(' ')[0].toUpperCase(); return k === 'CHALLENGER' ? 'GRANDMASTER' : k; };
/* O = sus partidas de una línea (resumen.js suyas). rango: «Emerald 4» o vacío */
export function vision(O, r, rango) {
  const g = O.filter(o => o.y.r === r && o.m >= 15); if (g.length < 5) return null;
  const m = g.reduce((a, o) => a + o.m, 0), h = g.filter(o => o.e), mh = h.reduce((a, o) => a + o.m, 0), por = (l, f, min) => min ? l.reduce((a, o) => a + (f(o) || 0), 0) / min * 30 : null;
  const k = KR(rango), T = VISR[k] ? k : null, i = ORDEN.indexOf(k), sube = r === 4 && T && ORDEN.slice(i + 1).find(q => VISR[q].p[4] >= VISR[T].p[4] * 1.08) || null;
  return {n: g.length, r, k: T, p: {yo: por(g, o => o.y.wa, m), el: por(h, o => o.e.wa, mh), nor: T ? VISR[T].p[r] : null}, c: {yo: por(g, o => o.y.cw, m), el: por(h, o => o.e.cw, mh), nor: T ? VISR[T].c[r] : null}, sube: sube && {k: sube, v: VISR[sube].p[4]}};
}
/* los textos llevan «[tuyo|de otra persona]», como en mejorar.js. Qué quiere decir: una frase y qué hacer. En jungla se cambia el amuleto por el lente, así que ahí manda el centinela de control */
export function juzga(v) {
  const jg = v.r === 1, q = jg ? v.c : v.p, base = q.nor ?? q.el; if (!base) return null; const falta = base - q.yo, x = q.yo / base, N = Math.max(1, Math.round(falta)), cosa = jg ? ['centinela de control', 'centinelas de control'] : ['centinela', 'centinelas'];
  if (x < .8 && falta >= (jg ? .7 : 1.5)) return {v: -1, t: '[Te|Le] ' + (N === 1 ? 'falta ' : 'faltan ') + cu(N, ...cosa) + ' cada 30 minutos', c: jg ? 'Compra uno en cada vuelta a base y ponlo en el próximo objetivo.' : v.r === 4 ? 'Vacía tu objeto de soporte antes de volver a base y deja la visión un minuto antes de cada objetivo.' : 'Usa el amuleto cada vez que se carga: con dos guardados ya estás perdiendo uno.'};
  if (x >= 1.15) return {v: 1, t: jg ? 'Compra[s|] más centinelas de control que lo normal' : 'Pone[s|] más visión que lo normal', c: jg ? 'Ahora importa que estén puestos un minuto antes de cada objetivo.' : v.sube && q.yo < v.sube.v ? '' : 'Ya no hace falta más: ahora importa que esté puesta un minuto antes de cada objetivo.'};
  return {v: 0, t: jg ? 'Compra[s|] los centinelas de control normales en jungla' : 'Pone[s|] la visión normal de [tu|su] línea', c: jg ? 'Ahora importa dónde: en la entrada del próximo objetivo.' : v.r === 4 ? '' : 'Ahora importa cuándo: un minuto antes de cada dragón.'};
}
