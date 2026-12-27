// Cambio de turno en la selección: cuándo conviene que alguien de tu equipo elija antes que tú. Lógica pura: usa solo lo que LoL ya enseña.
/* cuántos rivales faltan por elegir después de cada puesto, según quién empieza: 1-2-2-2-2-1 */
const FALTAN = {1: [5, 3, 3, 1, 1], 2: [4, 4, 2, 2, 0]};
const COLAS = [400, 420, 440]; // reclutamiento, SoloQ y Flex; en torneos y personalizadas LoL no deja cambiar
/* quién empieza: 1 tu equipo, 2 el rival, 0 no se sabe. Se nota con la primera elección, y se guarda */
export const empieza = (nos, riv, antes = 0) => { if (antes) return antes; const a = nos.filter(x => x.listo).length, b = riv.filter(x => x.c > 0).length; return a && !b ? 1 : b && !a ? 2 : 0; };
/* el orden del equipo se cree solo si las elecciones van en ese orden: quienes ya eligieron, después a quien le toca, después el resto */
export function cuadra(nos, turno) { let f = 0; for (const x of nos) { const n = x.listo ? 0 : turno.includes(x.r) ? 1 : 2; if (n < f && !(n === 0 && f === 1)) return false; f = Math.max(f, n); } return true; }
const rivales = (i, k, lado) => lado ? FALTAN[lado][i] - FALTAN[lado][k] : Math.min(FALTAN[1][i] - FALTAN[1][k], FALTAN[2][i] - FALTAN[2][k]);
/* j: la selección; yo: tu línea (0 a 4); lin(r): línea de LoL a número; en: rivales por línea ('' si falta); lado: quién empieza
   Devuelve {r: línea con quien cambiar, n: cuántos rivales más vas a ver, sale: su rival ya salió} o null */
export function cambio({j, yo, lin, en, lado = 0}) {
  const nos = j?.nos || []; if (!COLAS.includes(+j?.cola) || j.propia || j.fase === 'final' || nos.length !== 5 || yo < 0 || en[yo]) return null;
  const l = nos.map(x => ({r: lin(x.r), listo: !!x.listo})), i = l.findIndex(x => x.r === yo); if (new Set(l.map(x => x.r)).size !== 5 || l.some(x => x.r < 0) || i < 0 || l[i].listo) return null;
  if (!cuadra(nos, j.turno || [])) return null;
  // primero quien ya vio a su rival, que no pierde nada; después, con quien ves a más rivales, y al final jungla o soporte
  const o = l.map((x, k) => ({r: x.r, listo: x.listo, k, n: k > i ? rivales(i, k, lado) : 0, sale: !!en[x.r]})).filter(x => x.k > i && !x.listo && x.n >= 2).sort((a, b) => b.sale - a.sale || b.n - a.n || (b.r === 4 || b.r === 1) - (a.r === 4 || a.r === 1) || b.k - a.k)[0];
  return o ? {r: o.r, n: o.n, sale: o.sale} : null;
}
