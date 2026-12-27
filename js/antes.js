// «Antes de jugar»: al entrar en cola, la meta y lo que más se repite. Lógica pura: recibe el diario propio y la meta guardada.
import {texto, ok} from './objetivo.js?v=20261227i';
import {repaso, suLinea, val, vale} from './progreso.js?v=20261227i';

/* L = apuntes de lo más nuevo a lo más viejo; g = meta guardada de esta cuenta o null. Null si no hay nada que recordar */
export function antes(L, g) {
  const r = L.length ? suLinea(L) : -1, z = r >= 0 ? repaso(L, '', r) : null, S = g ? L.filter(x => vale(g.k, x.r) && Number.isFinite(val(x, g.k))).slice(0, 10) : [];
  if (!g && !z) return null;
  return {meta: g ? texto(g) : '', n: S.length, ok: S.filter(x => ok(g.k, val(x, g.k), g.v)).length, z, r};
}
/* sin líneas (ARAM y otros modos) la meta no aplica: se mira la última selección, si fue hace poco */
export const sinLineas = (u, ahora = Date.now()) => !!u && ahora - u.at < 2 * 36e5 && !!u.m && u.m !== 11;
