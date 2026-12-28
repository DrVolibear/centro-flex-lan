// ¿Te sirvió practicar? La persona marca que hizo el ejercicio de su meta y, diez partidas después, se compara ese número con el de antes.
// Se guarda solo en este dispositivo: qué se practicó y cuándo. Sin nombres.
import {TIPO, plano} from './objetivo.js?v=20261228a';
import {cotejo, MIDE, vale, MINP} from './progreso.js?v=20261228a';

export const FALTAN = 10; const TOPE = 20, DIA = 864e5;
/* si el número no cambió, se propone otro ejercicio para lo mismo. j: el que va en la jungla */
const OTRO = {
  mu: {e: 'En las próximas tres partidas, si ya moriste tres veces, avanza solo cuando tengas a un compañero cerca.'},
  tem: {e: 'Hasta el minuto 6, no pases de la mitad de tu línea si no sabes dónde está su jungla.', j: 'Antes de entrar al río, busca a su jungla en el mapa. Si no sabes dónde está, haz otro campamento primero.'},
  sola: {e: 'Antes de empujar una línea lateral, pon un centinela en el camino por donde te pueden llegar. Sin centinela, no empujes.'},
  obj: {e: 'Cuando falten 90 segundos para el dragón, no empieces ninguna pelea. Entra al río solo con alguien a tu lado.'},
  c10: {e: 'En las próximas tres partidas, hasta el minuto 10 piensa solo en el último golpe. No busques bajas.', j: 'Antes de cada partida, decide en qué lado empiezas y en cuál terminas la primera vuelta. Cúmplelo aunque te pidan ayuda.'},
  cs: {e: 'Anota tus CS en los minutos 10, 20 y 30 de tres partidas. Busca en cuál de los tres tramos dejas de farmear.'},
  cst: {e: 'Cuando caiga una torre, ve a la línea que quedó sin nadie y limpia hasta la mitad del mapa. No pases de ahí.', j: 'Desde el minuto 15, no camines dos veces seguidas por el mapa sin limpiar un campamento en medio.'},
  oro: {e: 'Antes de pelear con tu rival, limpia la oleada. Si la pelea sale mal, pierdes mucho menos.', j: 'Si un gank no sale en cinco segundos, déjalo y vuelve a tus campamentos.'},
  kp: {e: 'Cada vez que limpies una oleada, mira el mapa y decide dónde será la próxima pelea antes de moverte.', j: 'Cada vez que limpies un campamento, mira las tres líneas y decide a cuál vas antes de moverte.'},
  vi: {e: 'Al salir de la base, decide dónde irá tu próximo centinela y ponlo antes de llegar a tu línea.'},
  ctl: {e: 'Aparta 75 de oro en cada vuelta a base, aunque el objeto grande tenga que esperar.'},
  dan: {e: 'Mira en la repetición una pelea que perdieron y cuenta los segundos que estuviste con vida sin pegar.'},
  med: {e: 'Desde el minuto 14, después de cada oleada elige: volver a base o ir con tu equipo. No te quedes en medio del mapa.'},
  pos: {e: 'En las próximas tres partidas, cuenta dos segundos antes de entrar a cada pelea. Si nadie de tu equipo está más cerca del rival que tú, retrocede.'},
  est: {e: 'Mira el reloj del dragón cada vez que vuelvas a base. Si falta un minuto y medio o menos, sal hacia el río y no hacia tu línea.'}
};
const lista = (k, r) => [TIPO[k], OTRO[k]].filter(Boolean).map(x => r === 1 && x.j || x.e);
const llave = j => 'quinteto-practica-' + j.reg + '-' + plano(j.n + '#' + j.t), bien = x => x && TIPO[x.k] && Number.isFinite(x.at) && x.r >= 0 && x.r < 5;
export const practicas = j => { try { const l = JSON.parse(localStorage.getItem(llave(j))); return Array.isArray(l) ? l.filter(bien) : []; } catch { return []; } };
const pon = (j, l) => { try { if (l.length) localStorage.setItem(llave(j), JSON.stringify(l.slice(0, TOPE))); else localStorage.removeItem(llave(j)); return true; } catch { return false; } };
export const olvidaP = j => { pon(j, []); };

/* p = {k, r, at}; L = el diario. Antes: hasta 20 partidas de esa línea. Después: las diez primeras, y ahí el resultado queda fijo aunque se siga jugando */
export function mide(p, L) {
  const l = L.filter(x => x.r === p.r).sort((a, b) => b.i - a.i), an = l.filter(x => x.i <= p.at).slice(0, 20), de = l.filter(x => x.i > p.at).slice(-FALTAN);
  if (an.length < MINP) return {fin: 0, pocas: 1, faltan: FALTAN - de.length}; if (de.length < FALTAN) return {fin: 0, faltan: FALTAN - de.length};
  const c = cotejo(de, an, p.k, p.r), hasta = de[0].i; return c ? {fin: 1, hasta, va: c.va, claro: c.claro, ahora: c.ahora, antes: c.antes, n: MIDE[p.k].n, w: [de, an].map(q => Math.round(q.filter(x => x.w).length / q.length * 100))} : {fin: 1, hasta, nada: 1};
}
/* lo que se enseña junto a la meta k en la línea r: el ejercicio que toca, si está practicando y el último resultado. Cada vez que uno no cambió nada, sigue el otro */
export function toca(P, L, k, r, ahora = Date.now()) {
  if (!TIPO[k] || !vale(k, r)) return null; const mias = P.filter(p => p.k === k && p.r === r).sort((a, b) => b.at - a.at).map(p => ({p, m: mide(p, L)})), E = lista(k, r);
  const sin = mias.filter(x => x.m.fin && !x.m.nada && x.m.va <= 0).length, u = mias[0], otra = P.filter(p => p.k !== k || p.r !== r).sort((a, b) => b.at - a.at).map(p => ({p, m: mide(p, L)})).find(x => x.m.fin && !x.m.nada && ahora - x.m.hasta < 7 * DIA);
  return {e: E[sin % E.length], cambia: sin > 0 && !!u?.m.fin && u.m.va <= 0 && E.length > 1, va: u && !u.m.fin ? u : null, fin: u?.m.fin ? u : null, otra: otra || null};
}
/* marcar o quitar la marca. Una marca sin terminar por meta y línea: tocar dos veces no la repite */
export function marca(j, k, r, L, ahora = Date.now()) { const P = practicas(j); if (P.some(p => p.k === k && p.r === r && !mide(p, L).fin)) return false; return pon(j, [{k, r, at: ahora}, ...P]); }
export function quita(j, k, r, L) { const P = practicas(j), i = P.findIndex(p => p.k === k && p.r === r && !mide(p, L).fin); if (i < 0) return false; P.splice(i, 1); return pon(j, P); }
