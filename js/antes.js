// «Antes de jugar»: al entrar en cola, la meta y lo que más se repite. Lógica pura: recibe el diario propio y la meta guardada.
import {texto, ok} from './objetivo.js?v=20261228b';
import {PASO, haz} from './camino.js?v=20261228b';
import {repaso, suLinea, val, vale} from './progreso.js?v=20261228b';

/* L = apuntes de lo más nuevo a lo más viejo; g = meta guardada de esta cuenta o null; s = lo que se repite en sus muertes de los últimos 7 días y nt = lo que más anotó (js/apuntes.js); p = lo que dice descanso() (js/practica.js): solo cuenta si sus partidas muestran que conviene parar. Null si no hay nada que recordar */
export function antes(L, g, p = null, s = null, nt = null) {
  const r = L.length ? suLinea(L) : -1, z = r >= 0 ? repaso(L, '', r) : null, cam = g?.de === 'camino', S = g ? L.filter(x => (!cam || x.r === g.r && x.i > g.at && x.d >= 900) && vale(g.k, x.r) && Number.isFinite(val(x, g.k))).slice(0, 10) : [];
  const para = p?.para ? p : null; if (!g && !z && !para && !s && !nt) return null;
  return {meta: g ? texto(g) : '', paso: cam && PASO[g.k] ? {n: g.n, t: PASO[g.k].n, h: haz(g.k, g.r)} : null, n: S.length, ok: S.filter(x => ok(g.k, val(x, g.k), g.v)).length, z, r, para, s, nt};
}
/* sin líneas (ARAM y otros modos) la meta no aplica: se mira la última selección, si fue hace poco */
export const sinLineas = (u, ahora = Date.now()) => !!u && ahora - u.at < 2 * 36e5 && !!u.m && u.m !== 11;
