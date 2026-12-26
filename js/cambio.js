// Cambiar un objeto de tu build a media partida, solo cuando la persona lo acepta. Vale para esa partida y se puede deshacer.
import {choca} from './builds.js?v=20261226e';
/* l = tus objetos en orden, i = el que entra. Queda como lo siguiente que compras; si ya empezaste a pagar el que sigue, o es el primero de tu build, va justo después de ese.
   Si ya era parte de tu build solo se adelanta; si no, sale uno que todavía no tienes: el que no se puede llevar junto, el que decía la opción (por) o el último.
   Devuelve {l, sale, tras} o null si no hay nada que cambiar */
export function entra(l, i, {por = 0, tengo, empezado}) {
  const sig = l.find(j => !tengo(j)); if (!sig || tengo(i)) return null;
  const libre = j => l.includes(j) && !tengo(j) && !(j === sig && empezado(j)); let sale = 0;
  if (!l.includes(i)) { const c = l.filter(j => choca(i, [j])); if (c.length > 1 || c[0] && !libre(c[0])) return null; sale = c[0] || (libre(por) ? por : [...l].reverse().find(libre)); if (!sale) return null; }
  const n = l.filter(j => j !== i && j !== sale), p = n.findIndex(j => !tengo(j)), tras = p >= 0 && n[p] === sig && (p === 0 || empezado(sig)) ? sig : 0; n.splice(p < 0 ? n.length : p + (tras ? 1 : 0), 0, i);
  return n.join() === l.join() ? null : {l: n, sale, tras};
}
/* lo aceptado en esta partida. k = qué partida es, t = hasta qué segundo iba: si el reloj retrocede, es otra */
const vacio = (k, t) => ({k, t, c: [], no: []}), lee = () => { try { return JSON.parse(localStorage.getItem('flex-cambio')); } catch { return null; } };
export const huella = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.charCodeAt()) >>> 0; return h.toString(36); };
export function cambiosDe(k, t) { const g = lee(); return g && g.k === k && Array.isArray(g.c) && Array.isArray(g.no) && t >= g.t - 60 ? g : vacio(k, t); }
export const guardaC = g => { try { localStorage.setItem('flex-cambio', JSON.stringify(g)); } catch {} };
