// Dónde conviene poner centinelas: pocos puntos fijos del mapa según la línea, el lado, el minuto y el objetivo que viene. Lógica pura.
// Nunca usa dónde está el rival ni qué centinelas hay puestos: es un mapa de estudio que se conoce antes de jugar.
import {objetivos, arriba} from './envivo.js?v=20261229e';
/* en unidades del juego. f: Luxfeérica (4: solo cuando el mapa ya cambió con los dragones). Las doce salen de los archivos públicos del mapa de LoL */
const P = {rb: [11531, 3854, 1], rt: [3345, 11379, 1], wb: [10059, 6066, 1], wt: [4914, 8548, 1], ga: [4972, 3095, 1], gb: [2901, 5082, 1], ra: [9824, 11830, 1], rc: [11822, 9900, 1], kb: [9270, 2148, 4], kr: [5295, 13022, 4], tb: [2337, 9714, 4], tr: [12963, 5903, 4],
  mb: [8300, 6450], mt: [6550, 8450], db: [8750, 3520], bb: [6120, 11460], eb: [10450, 3150], et: [4350, 11800], ja: [4750, 6800], jb: [6400, 4600], qa: [10120, 8180], qb: [8470, 10380]};
/* el mapa es el mismo girado: lo que sirve al lado azul en un punto le sirve al rojo en su pareja */
const PAR = {rb: 'rt', wb: 'wt', ga: 'ra', gb: 'rc', kb: 'kr', tb: 'tr', mb: 'mt', db: 'bb', eb: 'et', ja: 'qa', jb: 'qb'}, GIRA = {...PAR, ...Object.fromEntries(Object.entries(PAR).map(([a, b]) => [b, a]))};
const L = t => t.split(' '), PRONTO = [L('rt tb wt'), L('wt wb rt rb'), L('wt wb mt mb'), L('rb eb wb'), L('rb eb wb db')], TARDE = [L('rt tb wt gb'), L('wt wb ja jb ga gb'), L('wt wb ja jb ga gb'), L('rb eb wb kb'), L('wt wb ja jb ga gb')];
const DRAGON = L('rb wb mb db eb'), FOSA = L('rt wt mt bb tb'), OTRA = [3, 1, 2, 0, 0], de = (T, r, azul) => azul ? T[r] : (r === 4 ? T[4] : T[OTRA[r]]).map(k => GIRA[k]);
/* el soporte rojo juega abajo, igual que el azul: su lista de abajo sale de la del que va arriba en el otro lado */
const lista = (T, r, azul) => !azul && r === 4 && T === PRONTO ? L('rb tr wb db') : de(T, r, azul);
/* t: segundos; r: línea (0 a 4); azul: lado; o: objetivos(). Devuelve [{id, x, y, f}] con x, y de 0 a 1 en el minimapa */
export function puntos({t, r, azul, o}, tope = 6) {
  if (!o || !(r >= 0 && r < 5)) return []; const pronto = t < 840, up = arriba(o), va = q => q && q.en !== null && q.en !== undefined && q.en <= 90;
  const d = va(o.dragon) && !(pronto && r === 0), u = va(up) && !(pronto && r === 3), mio = lista(pronto ? PRONTO : TARDE, r, azul), dr = azul ? DRAGON : FOSA.map(k => GIRA[k]), fo = azul ? FOSA : DRAGON.map(k => GIRA[k]);
  const l = d && u ? L('rb wb db rt wt bb') : d ? [...dr.slice(0, 5), ...mio] : u ? [...fo.slice(0, 5), ...mio] : mio, ya = o.drag.ORDER + o.drag.CHAOS >= 2;
  return [...new Set(l)].slice(0, tope).map(id => { const [x, y, f] = P[id]; return {id, x: x / 14870, y: 1 - y / 14980, f: f === 1 || f === 4 && ya ? 1 : 0}; });
}
/* E: lo que da ordenar(); x: la partida. chapas: los tiempos que ya están sobre el minimapa, para no taparlos */
export const deVivo = (E, x, chapas = [], letra = 1) => !E?.grieta || !E.yo ? [] : puntos({t: x.t || 0, r: E.yo.r, azul: E.yo.e !== 'CHAOS', o: objetivos(x)}).filter(p => !chapas.some(c => Math.abs(c[0] - p.x) < (String(c[2]).length > 5 ? .14 : .068) * letra + .018 && Math.abs(c[1] - p.y) < .031 * letra + .018));
export const TODOS = P;
