// Lo que la persona anota de sus propias partidas («¿Qué harías distinto?») y lo que se repitió en sus muertes de los últimos 7 días. Todo queda en este dispositivo, sin nombres.
import {plano} from './objetivo.js?v=20261228d';
/* [clave, el botón, cómo se le recuerda]; la última no pide cambiar nada */
export const OPC = [['map', 'Mirar el mapa antes de avanzar', 'mirar el mapa antes de avanzar'], ['equ', 'Esperar a mi equipo', 'esperar a tu equipo'], ['per', 'No perseguir tanto', 'no perseguir tanto'], ['bas', 'Volver a base antes', 'volver a base antes'], ['obj', 'Llegar antes al objetivo', 'llegar antes al objetivo'], ['no', 'Nada, valió la pena', '']];
const DIA = 864e5, K = (que, j) => 'quinteto-' + que + '-' + j.reg + '-' + plano(j.n + '#' + j.t), lee = k => { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === 'object' ? v : {}; } catch { return {}; } }, pon = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
/* i = cuándo fue la partida: sirve de clave y para contar por semana */
export const notas = (j, i) => (q => Array.isArray(q) ? q.filter(k => OPC.some(o => o[0] === k)) : [])(lee(K('notas', j))[i]);
export function anotaN(j, i, k) {
  const T = lee(K('notas', j)), a = notas(j, i), l = a.includes(k) ? a.filter(z => z !== k) : k === 'no' ? ['no'] : [...a.filter(z => z !== 'no'), k];
  if (l.length) T[i] = l; else delete T[i]; pon(K('notas', j), Object.fromEntries(Object.entries(T).sort((a, b) => b[0] - a[0]).slice(0, 80))); return l;
}
/* lo que más anotó entre dos fechas, desde dos partidas: {t, n} o null */
export function masN(j, a, b) {
  const n = {}; for (const [i, l] of Object.entries(lee(K('notas', j)))) if (+i >= a && +i < b && Array.isArray(l)) for (const k of l) n[k] = (n[k] || 0) + 1;
  const m = OPC.filter(o => o[2] && n[o[0]] > 1).sort((x, y) => n[y[0]] - n[x[0]])[0]; return m ? {t: m[2], n: n[m[0]]} : null;
}
/* q = lo que dio caidas() (js/momento.js) con las partidas de los últimos 7 días, o null */
export const dejaC = (j, q, ahora = Date.now()) => pon(K('semana', j), q?.t ? {at: ahora, v: q.v, n: q.n, t: q.t, c: q.c} : {at: ahora});
export const leeC = (j, ahora = Date.now()) => { const q = lee(K('semana', j)); return q.t && q.v > 0 && ahora - q.at < 2 * DIA ? q : null; };
export const olvidaA = j => { try { for (const q of ['notas', 'semana']) localStorage.removeItem(K(q, j)); } catch {} };
export const SEMANA = 7 * DIA;
