// Dos lecturas para practicar: qué pasa después de dos derrotas seguidas y una sola cosa por corregir. Lo de cada línea está en roles.js. Lógica pura.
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
  const va = 'Llevas ' + q.k + ' clasificatorias perdidas seguidas';
  if (q.baja) return {para: true, t: va + ': conviene parar aquí', c: 'Cuando sigues después de dos derrotas ganas el ' + pc(q.s.w, q.s.n) + '% (' + q.s.w + ' de ' + q.s.n + '). El resto del tiempo, el ' + pc(q.r.w, q.r.n) + '%.'};
  return q.igual ? {para: false, t: va, c: 'En tus partidas, seguir no te ha ido peor: ganaste ' + q.s.w + ' de las ' + q.s.n + ' que jugaste después de dos derrotas.'} : null;
}

/* las clasificatorias del diario propio (js/progreso.js). Los apuntes viejos no traen la duración: se cuenta media hora */
const RANK = ['SOLORANKED', 'FLEXRANKED', 'RANKED'];
export const deDiario = L => L.filter(x => RANK.includes(x.q)).map(x => ({at: x.i, d: x.d || 1800, w: x.w}));
/* lo mismo para el informe: también dice cuándo todavía no se sabe. Null si nunca siguió después de dos derrotas */
export function pausa(q) {
  if (!q.s.n) return null; const s = [q.s.w, q.s.n, q.s.n ? pc(q.s.w, q.s.n) : 0], r = [q.r.w, q.r.n, q.r.n ? pc(q.r.w, q.r.n) : 0], falta = Math.max(0, 8 - q.s.n, 15 - q.r.n);
  return {s, r, k: q.baja ? 'para' : falta ? 'falta' : q.igual ? 'igual' : 'duda', t: q.baja ? 'Después de dos derrotas seguidas, te conviene parar.' : falta ? 'Todavía son pocas partidas para saberlo.' : q.igual ? 'Seguir después de dos derrotas no te ha ido peor.' : 'La diferencia todavía puede ser casualidad.'};
}

/* una sola cosa: de lo que falló en esta partida, lo que más se repite en las últimas. ahora = pasos de esta; ult = [[ids], …] de las últimas, con esta incluida */
export function unaCosa(ahora, ult) {
  const cuenta = id => ult.filter(l => l.includes(id)).length, g = ahora.filter(x => x.peso).map(x => ({...x, n: cuenta(x.id)})).sort((a, b) => b.n - a.n || b.peso - a.peso);
  return g[0] ? {...g[0], de: ult.length} : ahora[0] ? {...ahora[0], n: 0, de: ult.length} : null;
}
export const ids = pasos => pasos.filter(x => x.peso).map(x => x.id);
