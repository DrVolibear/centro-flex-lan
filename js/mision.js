// La misión de cada línea: cuánto lleva cada quien de tu equipo. Lógica pura.
// LoL no entrega ese número: se calcula con sus reglas (súbditos, bajas, torres, objetivos y tiempo) y lo que se ve en la tabla. Solo tu equipo: del rival no se calcula nada.
// Medido con 71 partidas de la 16.24 (142 jugadores por línea): el momento de completarla falla 0,9 minutos de media en top, 1,2 en mid y 0,7 en ADC. En la jungla coincide con cuándo desaparece la mascota.
import {INICIAL} from './soporte.js?v=20261229d';
/* tot = puntos para completarla; cs, ba = por súbdito y por baja o asistencia; s = por segundo desde 1:05, ya con el tiempo que se pasa fuera de la línea */
const REG = [{tot: 1200, cs: 2, ba: 15, s: 1.35, ln: 'L', nl: 2}, {tot: 35}, {tot: 1350, cs: 2, ba: 25, s: 1.3, ln: 'C', nl: 1}, {tot: 1350, cs: 3, ba: 15, s: 1.3, ln: 'R', nl: 0}];
export const PREMIO = ['600 de experiencia y tu nivel máximo sube a 20', 'tu mascota crece del todo y mejora tu Castigo', 'puedes mejorar tus botas una vez más', '300 de oro y tus botas pasan a su propia casilla', 'tu mejora de soporte es gratis y el centinela de control baja a 40 de oro'];
export const COMO = ['Súbditos, bajas, placas, torres y monstruos épicos. En tu línea sumas mucho más rápido.', 'Cada campamento y cada objetivo suman.', 'Súbditos, bajas, placas, torres y monstruos épicos. En tu línea sumas mucho más rápido.', 'Súbditos, bajas, placas, torres y monstruos épicos. En tu línea sumas mucho más rápido.', 'Golpea a campeones y torres, o remata súbditos con tu objeto.'];
const MASCOTA = [1101, 1102, 1103, 1105, 1106, 1107];
export const BOTA3 = [3168, 3170, 3171, 3173, 3174, 3175, 3176], EPICO = /^(Dragon|Baron|Herald|Horde)Kill$/;
export const puntos = (p, r, t, ev) => {
  const q = REG[r], es = n => p.n === n || p.n + '#' + p.t === n, mio = ev.filter(e => es(e.k) || (e.as || []).some(es)), ep = mio.filter(e => EPICO.test(e.n)).length, cs = p.ce ?? p.cs ?? 0;
  // jungla: un bocado por campamento (4 CS) y por objetivo, y uno guardado cada minuto que se gasta con el siguiente campamento
  if (r === 1) return cs / 4 + ep + Math.min(cs / 4, Math.max(0, t - 90) / 60);
  return cs * q.cs + ((p.k || 0) + (p.a || 0)) * q.ba + ep * 30 + mio.filter(e => e.n === 'TurretKilled' && new RegExp('_T[12]_' + q.ln + '_|_T(Order|Chaos)_L' + q.nl + '_', 'i').test(e.q || '')).length * 50 + Math.max(0, t - 65) * q.s + 44 * Math.min(1, t / 720);
};
/* M = memoria de la partida; nos = tu equipo por línea; bota(i) = si ese objeto son botas. Cada quien: {r, c, yo, pc, si: confirmada por sus objetos, ya: por cálculo ya la tiene de sobra, mit: soporte, 1 o 2, falta: minutos que le quedan, lis: por cálculo, con margen, ya debería tenerla, van y tot: puntos que lleva y su meta} */
export function misiones(M, nos, x, bota = () => false) {
  const t = x.t || 0; if (M.t !== undefined && t < M.t - 5) for (const k in M) delete M[k]; M.t = t; M.si ??= {}; M.vio ??= {};
  return nos.filter(p => p.lin && p.r >= 0 && p.r < 5).map(p => {
    const k = p.r + p.c, it = (p.it || []).map(i => i[0]), o = {r: p.r, c: p.c, yo: !!p.yo, pc: 0, si: false, ya: false, mit: 0, falta: null, lis: false, van: null, tot: REG[p.r]?.tot || 0};
    if (p.r === 4) { const s = it.find(i => i >= INICIAL && i <= 3877 && i !== 3868); if (s > 3866) M.si[k] = 1; else o.mit = s ? s - INICIAL + 1 : 0; o.si = !!M.si[k]; o.pc = o.si ? 100 : o.mit ? o.mit * 50 - 25 : 0; return o; }
    const v = puntos(p, p.r, t, x.ev || []), q = v / REG[p.r].tot;
    if (p.r === 1) { if (it.some(i => MASCOTA.includes(i))) M.vio[k] = 1; else if (M.vio[k] || q > .8) M.si[k] = 1; }
    if (p.r === 2 && it.some(i => BOTA3.includes(i))) M.si[k] = 1;
    if (p.r === 3 && q > .8) { if (it.some(bota)) M.vio[k] = 1; else if (M.vio[k]) M.si[k] = 1; }
    o.si = !!M.si[k]; o.ya = !o.si && p.r !== 1 && q >= 1.3; o.lis = !o.si && q >= 1.1; o.pc = o.si || o.ya ? 100 : Math.min(97, Math.floor(q * 100));
    if (!o.si && !o.ya) o.van = p.r === 1 ? Math.min(34, Math.floor(v)) : Math.floor(Math.min(v, o.tot * .97) / 10) * 10;
    if (!o.si && !o.ya && t > 180) { const f = (1 - q) * (t - 65) / 60 / Math.max(.05, q); o.falta = f > 20 ? null : Math.max(0, f); }
    return o;
  });
}
