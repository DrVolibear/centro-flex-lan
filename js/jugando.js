// Quién del equipo está jugando ahora mismo. Lógica pura: recibe lo que contesta el servidor y arma la tarjeta.
import {COLAVIVA} from './maestria.js?v=20261225f';
const esc = t => String(t ?? '').replace(/[&<>"']/g, m => '&#' + m.charCodeAt(0) + ';');
const y = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' y ' + l.at(-1);
/* quienes comparten partida van juntos. l = [{n: nombre, c: número del campeón, q: cola, ini: inicio, g: partida, e: equipo}] */
export function grupos(l, ahora = Date.now()) {
  const G = new Map(); for (const x of l) if (!x.ini || ahora - x.ini < 54e5) { const k = x.g || x.n; G.has(k) ? G.get(k).push(x) : G.set(k, [x]); }
  return [...G.values()].sort((a, b) => b.length - a.length);
}
export const jugandoH = (l, pic, ahora = Date.now()) => grupos(l, ahora).map(g => {
  const x = g[0], m = x.ini ? Math.floor((ahora - x.ini) / 6e4) : -1;
  return '<div class="jug"><span class="jgc">' + g.map(z => pic(z.c, 38)).join('') + '</span><p><b>' + esc(y([...new Set(g.map(z => z.n))])) + '</b> ' + (new Set(g.map(z => z.n)).size > 1 ? 'están jugando juntos' : 'está jugando') + '<small>' + (COLAVIVA[x.q] || 'Otro modo') + (m < 0 ? ', cargando' : ', minuto ' + m) + '</small></p></div>';
}).join('');
