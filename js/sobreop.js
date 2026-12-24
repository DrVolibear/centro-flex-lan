// Las opciones de la ventana dentro del juego. Se eligen en «Ajustes de la app» o en la pestaña Ajustes de la propia ventana, y se guardan en esta PC.
import {RCS} from './envivo.js?v=20261224n';
export {RCS};
export const TABS = [['j', 'Jugadores'], ['b', 'Mi build'], ['o', 'Oro y objetivos']], LINEAS = ['Top', 'Jungla', 'Mid', 'ADC'];
/* [clave, nombre, qué es, tipo]: tecla = con su atajo; panel = oculto, con Tab o siempre; si = encendido o apagado */
export const SOB = [['vj', 'Jugadores', '', 'tecla'], ['vb', 'Mi build', '', 'tecla'], ['vo', 'Oro y objetivos', '', 'tecla'],
  ['cs', 'CS por minuto', 'La tarjeta con tu meta', 'panel'], ['una', 'Meta de la partida', 'Al empezar, cuando cambia y con Tab', 'panel'], ['ritmo', 'Tu partida', 'CS contra tu rival, KDA y visión', 'panel'], ['oro', 'Oro de cada jugador', '', 'panel'], ['obj', 'Objetivos', 'Dragón, Barón e inhibidores', 'panel'], ['orden', 'Orden de habilidades', '', 'panel'], ['build', 'Tu build', 'Con sus piezas', 'panel'],
  ['mapa', 'Tiempos en el minimapa', 'Dragón, Barón, inhibidores y torres del nexo', 'si'], ['nivel', 'Aviso de habilidad', 'Al subir de nivel, cuál toca', 'si']];
export const leeS = () => { let q; try { q = JSON.parse(localStorage.getItem('flex-sobre')); } catch {} q ||= {}; return {claro: 100, z: 1, letra: 1, ...q, pos: q.pos || {}, no: q.no || {}, fijo: q.fijo || {}, tam: q.tam || {}, tec: q.tec || {}, lin: q.lin || {}}; };
export const guardaS = q => { try { localStorage.setItem('flex-sobre', JSON.stringify(q)); } catch {} };
/* '' oculto, 't' con Tab, 's' siempre. La tarjeta de CS sale siempre si no se dice otra cosa */
export const estado = (q, k) => k === 'mapa' ? q.chapas === false ? '' : 's' : q.no[k] ? '' : k === 'cs' ? q.cst || 's' : /^v|nivel/.test(k) || q.fijo[k] ? 's' : 't';
export function cambia(q, k, v) {
  if (k === 'mapa') q.chapas = !!v; else if (SOB.some(y => y[0] === k)) { if (v) delete q.no[k]; else q.no[k] = 1; if (k === 'cs') { if (v) q.cst = v; } else if (v === 's') q.fijo[k] = 1; else delete q.fijo[k]; }
  else if (/^lin\d$/.test(k)) { if (v) delete q.lin[k[3]]; else q.lin[k[3]] = 1; } else if (/^tec[jbo]$/.test(k)) q.tec[k[3]] = v; else q[k] = v;
  return q;
}
/* Alt + una letra. Las que LoL ya usa con Alt no se ofrecen */
/* LoL entrega los CS de 10 en 10. 'x': solo ese dato, sin calcular lo de en medio */
export const CSE = [['', 'De 1 en 1'], ['x', 'De 10 en 10']];
export const VALE = /^Key[ACG-PSTU-Z]$/, teclas = q => ({j: q.tec?.j || 'I', b: q.tec?.b || 'O', o: q.tec?.o || 'P'});
export const cual = (q, e) => { if (!e.altKey || e.ctrlKey) return ''; const T = teclas(q); return Object.keys(T).find(k => e.code === 'Key' + T[k] && !q.no['v' + k]) || ''; };
export const CLAROS = [40, 55, 70, 85, 100], TAMS = [[.8, '80%'], [.9, '90%'], [1, '100%'], [1.15, '115%'], [1.3, '130%']], LETRAS = [[1, 'Normal'], [1.25, 'Grande'], [1.5, 'Enorme']], ABRE = [['', 'Nada'], ...TABS], VERP = [['', 'Oculto'], ['t', 'Con Tab'], ['s', 'Siempre']];
