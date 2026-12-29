// Cuida los FPS: el modo liviano y la pantalla completa de LoL, en la app de Windows. app.js le presta los ajustes (F).
// Los FPS salen del registro que LoL deja en la PC al terminar cada partida; no se envían, salvo que la persona reporte una falla.
import {AV, rinde, pantalla, ajustes} from './lol.js?v=20261229e';
export const F = {aj: () => null, ya: () => {}, barra: () => {}, cierra: () => {}, ocupada: () => false, lee: () => null, guarda: () => {}};
const HAY = AV >= 7, $ = i => document.getElementById(i);
let R = null, M = null, msg = '', van = false;
const NOPAN = {jugando: 'Hay una partida en marcha. Cámbialo al terminar.', 'sin-lol': 'Abre LoL primero.'};
/* con dos partidas o más de un lado ya dice algo */
const lado = (k, t) => R?.[k]?.[0] >= 2 ? '<b>' + R[k][1] + '</b> ' + t : '';
const fps = () => { const l = [lado('sin', 'con Quinteto cerrada'), lado('con', 'con Quinteto abierta'), lado('liv', 'en modo liviano')].filter(Boolean); return l.length ? '<p class="note">Tus FPS en LoL: ' + l.join(', ') + '.</p>' : ''; };
export const tarjeta = () => {
  if (!HAY) return ''; const a = F.aj(), si = !!a?.liviano, falta = a && a.liviano !== a.livUsa;
  return '<label class="sw"><span><b>Modo liviano</b><small>Quinteto no usa la tarjeta gráfica: queda toda para LoL. ' + (a?.livSola ? 'Se encendió solo porque con Quinteto abierta te bajaban los FPS' : a?.diez ? 'En Windows 10 viene encendido' : 'Enciéndelo si te bajan los FPS') + '</small></span><input type="checkbox" role="switch" id="aj-liviano" data-aj="liviano"' + (si ? ' checked' : '') + (a ? '' : ' disabled') + '></label>'
    + (falta ? '<div class="row"><button type="button" class="main" id="rnY" data-rn="ya">Abrir otra vez para aplicarlo</button></div>' : '') + fps()
    + (M === null ? '' : '<div class="sw"><span><b>Pantalla de LoL</b><small>' + (M === 0 ? 'En pantalla completa, LoL no deja ver las ventanas de Quinteto encima' : 'Sin bordes se ve igual y deja ver las ventanas de Quinteto') + '</small></span><div class="seg" role="group" aria-label="Pantalla de LoL">' + [[0, 'Completa'], [2, 'Sin bordes']].map(([v, n]) => '<button type="button" id="rn-' + v + '" data-rn="' + v + '" aria-pressed="' + (M === v) + '"' + (van ? ' disabled' : '') + '>' + n + '</button>').join('') + '</div></div>')
    + (msg ? '<p class="note" role="status">' + msg + '</p>' : '');
};
export async function lee() { if (!HAY) return; const [a, b] = await Promise.all([rinde().catch(() => null), pantalla().catch(() => null)]); R = a?.estado === 'ok' ? a : R; M = b?.estado === 'ok' ? b.modo : null; F.ya(); }
async function pon(v) {
  if (van) return false; van = true; msg = ''; F.ya(); let r = null; try { r = await pantalla({v}); } catch {} van = false;
  if (r?.estado === 'ok') { M = r.modo; msg = 'Listo. Se nota en tu próxima partida.'; } else msg = NOPAN[r?.estado] || 'No se pudo cambiar. Hazlo en LoL: Opciones, Video, Modo de ventana.'; F.ya(); return r?.estado === 'ok';
}
export const toca = async b => { const k = b.dataset.rn; if (k === 'ya') { msg = await F.reinicia() ? '' : 'Hay una partida en marcha. Se aplica al abrirla otra vez.'; F.ya(); return; } await pon(+k); $('rn-' + k)?.focus({preventScroll: true}); };
/* una sola vez, si juega en pantalla completa y tiene encendidas las ventanas dentro del juego */
let mira = 0, puesta = false;
export const enBarra = () => puesta;
export async function avisa() {
  if (!HAY || puesta || F.ocupada() || F.lee('flex-completa', 0) || Date.now() - mira < 45e3) return; mira = Date.now(); let r = null; try { r = await pantalla(); } catch {}
  if (r?.estado !== 'ok' || r.modo !== 0 || F.ocupada()) return; let a = F.aj(); if (!a) try { a = await ajustes({}); } catch {} if (!a?.sobre || F.ocupada()) return;
  puesta = true; F.barra('<b>LoL está en pantalla completa.</b> Así no se ven las ventanas de Quinteto dentro de la partida. «Sin bordes» se ve igual y sí las deja ver.', 'Poner «Sin bordes»');
}
export const deja = () => { puesta = false; F.guarda('flex-completa', 1); F.cierra(); };
export async function acepta() { F.barra('<b>Cambiando la pantalla de LoL…</b>', ''); const si = await pon(2); F.barra(si ? '<b>Listo.</b> En tu próxima partida ya se ven. Si te bajan los FPS, vuelve a pantalla completa en Cuenta.' : '<b>No se pudo cambiar.</b> ' + msg, ''); if (si) F.guarda('flex-completa', 1); }
/* para un reporte de falla: solo números */
export async function resumen() { if (!HAY) return ''; try { const r = await rinde(), g = k => k + ' ' + (r[k]?.[1] || 0) + 'x' + (r[k]?.[0] || 0); return [r.diez ? 'win10' : 'win11', r.usa ? 'liviano' : 'normal', (r.modo || 'nada').toLowerCase(), g('sin'), g('con'), g('liv')].join(', '); } catch { return ''; } }
