// La mejora del objeto de soporte: cuál de las cinco conviene y por qué. Lógica pura.
// Manda lo que ese campeón compra y gana en partidas reales; lo que pasa en la partida solo decide entre las que van parejas.
import {ordenar} from './confianza.js?v=20261228g';
import {AMENAZAS} from './adaptar.js?v=20261228g';
export const INICIAL = 3865, LISTO = 3867, CAMINO = [3865, 3866], MEJORAS = [3869, 3870, 3871, 3876, 3877];
/* qué hace cada una, según LoL, y cuándo pensar en ella */
export const HACE = {3869: 'recibes menos daño al entrar', 3870: 'tus curaciones y escudos protegen y hacen pegar más', 3871: 'tus habilidades hacen más daño', 3876: 'al frenar a alguien, corren más tú y un aliado', 3877: 'a quien golpeas le duele más todo'};
export const CUANDO = {3869: 'Si te enfocan al entrar', 3870: 'Si tu equipo pega con básicos', 3871: 'Si falta daño', 3876: 'Para alcanzar o escapar', 3877: 'Contra quienes aguantan mucho'};
const CUIDA = 'Janna|Karma|Lulu|Milio|Nami|Renata Glasc|Seraphine|Sona|Soraka|Yuumi|Taric|Ivern|Lux|Senna'.split('|');
const une = l => l.length > 1 ? l.slice(0, -1).join(', ') + (/^h?i(?!e)/i.test(l.at(-1)) ? ' e ' : ' y ') + l.at(-1) : l[0] || '', pl = (l, a, b) => l.length > 1 ? b : a;
/* sin partidas leídas: por lo que es el campeón. T = los grupos de campeones */
const porTipo = (c, T) => CUIDA.includes(c) && c !== 'Lux' && c !== 'Senna' ? [3870, 3876] : T.FRONT.includes(c) ? [3869, 3876] : T.phys(c) ? [3877, 3869] : [3871, 3876];
/* puntos que suma la partida a cada una, con su motivo. nos = tus aliados [{c, k, d}], riv = [{c, k, d}], va(p) = va fuerte */
function pesos({c, nos, riv, T, va}) {
  const W = {}, si = (i, v, t) => { if (!W[i]) W[i] = [0, '']; W[i][0] += v; if (!W[i][1]) W[i][1] = t; };
  const entran = riv.filter(p => T.DIVE.includes(p.c) || AMENAZAS.explota.includes(p.c)).sort((a, b) => va(b) - va(a)), duros = riv.filter(p => T.FRONT.includes(p.c)), n = l => une(l.slice(0, 2).map(p => p.c));
  const pegan = nos.filter(p => p.c !== c && AMENAZAS.basicos.includes(p.c)).sort((a, b) => va(b) - va(a)), bien = pegan.filter(va), fe = entran.filter(va);
  if (fe.length || entran.length > 1) { const l = fe.length ? fe : entran; si(3869, .5 * entran.length + fe.length, 'aguantas mejor contra ' + n(l)); si(3876, .3 * entran.length + .5 * fe.length, 'ayuda a escapar de ' + n(l)); }
  if (pegan.length && CUIDA.includes(c)) si(3870, .6 * pegan.length + bien.length, 'protege a ' + n(bien.length ? bien : pegan) + ' y hace que ' + pl(bien.length ? bien : pegan, 'pegue', 'peguen') + ' más');
  if (duros.length > 1) si(3877, .8 * duros.length, n(duros) + ' ' + 'reciben más daño de tu equipo');
  if (nos.length > 3 && nos.filter(p => T.mag(p.c)).length < 2 && T.mag(c)) si(3871, 1.2, 'tu equipo casi no tiene daño mágico');
  return W;
}
/* d = {la: [[id, partidas, ganadas]], c: tu campeón, nos, riv, T, va(p)}. Devuelve hasta dos: {i, pc: % de victorias o 0, n, por} */
export function mejoras(d) {
  const l = (d.la || []).filter(y => MEJORAS.includes(+y[0])).map(y => [+y[0], y[1], y[2]]), tot = l.reduce((a, y) => a + y[1], 0), va = d.va || (() => false), W = pesos({...d, nos: d.nos || [], riv: d.riv || [], va}), b = i => Math.min(2.5, W[i]?.[0] || 0);
  const r = tot < 60 ? porTipo(d.c, d.T).map(i => [i, 0, 0]).sort((x, y) => b(y[0]) - b(x[0]) > 1 ? 1 : 0) : (() => { const max = Math.max(...l.map(y => y[1])), min = Math.max(30, max * .1); return ordenar(l.filter(y => y[1] >= min), y => y[1], y => y[2], min, y => b(y[0])); })();
  return r.slice(0, 2).map(([i, n, w]) => ({i, n, pc: n >= 100 ? Math.round(w / n * 100) : 0, por: W[i]?.[1] || HACE[i], hay: !!W[i]}));
}
/* en qué punto va: 'va' (todavía no se puede), 'ya' (se cambia gratis en la tienda), 'fin' (ya la eligió) o '' (no lleva objeto de soporte) */
export const punto = it => { const t = i => it.some(y => +y[0] === i); return MEJORAS.some(t) ? 'fin' : t(LISTO) ? 'ya' : CAMINO.some(t) ? 'va' : ''; };
/* el que lleva y ya da centinelas */
export const conCentinelas = it => it.map(y => +y[0]).find(i => i === 3866 || i === LISTO || MEJORAS.includes(i)) || 0;
/* lo que se compra al empezar: OP.GG no cuenta el objeto de soporte */
export const inicioS = (l, r) => r === 4 && l && !l.some(i => i === INICIAL) ? [INICIAL, ...l] : l;
