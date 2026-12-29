// Draft en vivo: qué se está jugando y, en ARAM, ARAM: Caos y Arena, lo que hay a mano (el tuyo, las cartas y la banca) del más fuerte al menos. Lógica pura.
import {COLAVIVA} from './maestria.js?v=20261229a';
const CAOS = 'ARAM: Caos';
/* '' es la Grieta; 'aram', 'caos' y 'arena' no tienen líneas */
export const modoDe = j => j && (j.mapa === 30 || COLAVIVA[j.cola] === 'Arena') ? 'arena' : !j || !(j.banca || j.mapa === 12) ? '' : COLAVIVA[j.cola] === CAOS ? 'caos' : 'aram';
/* el nombre de lo que se juega, para decirlo en pantalla */
export function colaDe(j) {
  if (!j) return ''; const q = +j.cola || 0; if (j.propia || !q || q >= 3100 && q < 3200) return 'Personalizada';
  return COLAVIVA[q] || (modoDe(j) ? 'ARAM' : q === 480 ? 'Partida rápida' : j.mapa && j.mapa !== 11 ? 'Otro modo' : 'Grieta del Invocador');
}
/* lo que mandó LoL: {yo, eq: los otros cuatro, mano: [[campeón, de dónde]]} */
export function deLol(j, nombre) {
  const yo = nombre(j.mio?.c || 0), eq = (j.nos || []).map(x => nombre(x.c)).filter(Boolean), i = eq.indexOf(yo); if (i >= 0) eq.splice(i, 1);
  const vis = new Set(), mano = []; for (const [l, d] of [[[j.mio?.c || 0], 'yo'], [j.cartas || [], 'carta'], [j.banco || [], 'banca']]) for (const n of l) { const c = nombre(n); if (c && !vis.has(c)) { vis.add(c); mano.push([c, d]); } }
  return {yo, eq, mano};
}
const MIL = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' millones' : Math.round(n / 1e3) + ' mil';
/* lo que le falta al equipo, cuando ya se ven al menos cuatro */
export function falta(l, T) { if (l.length < 4) return {}; return {fr: !l.some(c => T.FRONT.includes(c)), mag: !l.some(T.mag), fis: !l.some(T.phys)}; }
/* mano: [[campeón, de dónde]]; ch(c): {t, n, w} del modo; ma(c): puntos de maestría. Con el otro equipo de la mano se mira qué aporta cada uno */
export function orden(mano, eq, ch, ma, T) {
  const f = falta([...eq, '-'].slice(0, 4).filter(c => c !== '-'), T);
  return mano.map(([c, d]) => { const x = ch(c), pro = [], p = ma(c) || 0; if (f.fr && T.FRONT.includes(c)) pro.push('Aguanta al frente: al equipo le falta'); if (f.mag && T.mag(c)) pro.push('Pega mágico: al equipo le falta'); if (f.fis && T.phys(c)) pro.push('Pega físico: al equipo le falta'); if (p >= 2e4) pro.push('Lo conoces: ' + MIL(p) + ' puntos de maestría'); return {c, d, x, pro}; }).sort((a, b) => (a.x?.n || 999) - (b.x?.n || 999));
}
/* en Arena no hay cartas ni banca: se proponen los que mejor quedan con lo que ya eligió tu equipo. eq: los otros dos; ch(c): {t, n, si} con si = nombres con quien mejor le va; fuera: baneados y ya elegidos */
export function paraArena(todos, eq, ch, ma, fuera, T, k = 8) {
  const tot = todos.length, v = todos.filter(c => ch(c)?.t && !eq.includes(c) && !fuera.has(c)).map(c => {
    const x = ch(c), p = ma(c) || 0, co = eq.filter(e => x.si.includes(e) || ch(e)?.si.includes(c)), pro = []; let n = 1 - x.n / tot + co.length * .22 + Math.min(.25, p / 4e5);
    if (co.length) pro.push('Combina con ' + co.join(' y ')); if (eq.length > 1 && T.FRONT.includes(c) && !eq.some(e => T.FRONT.includes(e))) { n += .12; pro.push('Aguanta al frente: al equipo le falta'); } if (p >= 2e4) pro.push('Lo conoces: ' + MIL(p) + ' puntos de maestría'); return {c, x, pro, n}; });
  return v.sort((a, b) => b.n - a.n).slice(0, k);
}
/* la frase de arriba: compara lo tuyo con lo más fuerte que hay a mano */
export function frase(l, yo) {
  const a = l.find(x => x.x); if (!a) return '';
  if (!yo) return 'Lo más fuerte a mano: ' + a.c + '.'; if (a.c === yo) return l.length > 1 ? yo + ' es lo más fuerte que tienes a mano.' : 'Vas con ' + yo + '.';
  return 'Lo más fuerte a mano: ' + a.c + '. Tú tienes ' + yo + '.';
}
