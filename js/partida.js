// «En partida»: lo mismo que se ve dentro del juego, en la página de la app, para tenerlo en otro monitor.
import {crear, pintaEn} from './tablero.js?v=20261229e';
import {leeS, guardaS, cambia, cual, enPagina, ponModo, modoP} from './sobreop.js?v=20261229e';
const $ = i => document.getElementById(i);
let T = null, t = 'j', ej = 0, ejT = 0, van = false, o = {jugador: async () => ({estado: 'error'}), av: 0, entra: () => {}, sale: () => {}};
const tab = () => T ||= crear({partes: () => o.av >= 5.5, rangos: () => !!ej || o.av >= 6.6, cabe: () => (caja?.clientWidth || 0) >= 1380, jugador: (n, g, que) => ej ? import('./ejemplo.js?v=20261229e').then(m => m.jugador(n, g, que)) : o.jugador(n, g, que), cambio: pinta});
export const conPartida = q => { Object.assign(o, q); }, enJuego = () => van;
/* va en su propia caja (shadow DOM) para que los estilos de la página no la toquen y se vea igual que dentro del juego */
let caja = null; const lugar = () => { if (!caja) { const r = $('pvi').attachShadow({mode: 'open'}); r.innerHTML = '<link rel="stylesheet" href="css/partida.css?v=20261229e"><div class="pt"></div>'; caja = r.lastChild; r.addEventListener('click', toca); } viste(); return caja; };
/* con un estilo puesto en Quinteto, esta parte también lo lleva */
const viste = () => { const e = enPagina(leeS()), r = caja.getRootNode(); if (r.host.dataset.e === e) return; r.host.dataset.e = e; if (e && !r.querySelector('[data-es]')) r.firstChild.insertAdjacentHTML('afterend', ['constelacion', 'hextech', 'transmision', 'arcade', 'piezas'].map(k => '<link data-es rel="stylesheet" href="css/' + k + '.css?v=20261229e">').join('')); r.querySelectorAll('[data-es]').forEach(l => { l.disabled = !e; }); let d = caja.parentNode; if (d === r) { d = document.createElement('div'); caja.before(d); d.append(caja); } d.className = e ? 's' + e : ''; };
/* la pestaña va junta con la ventana de dentro del juego: la que se cambie aquí cambia allá, y al revés */
const pasa = () => { if (van) try { localStorage.setItem('flex-pest', t); } catch {} };
const viendo = () => !$('v-partida').hidden;
/* mientras el juego tapa la ventana no se redibuja: así LoL se queda con toda la PC */
let tapa = false;
export const tapada = si => { tapa = !!si; if (!tapa) pinta(); };
export function pinta() {
  if (tapa || !viendo()) return; const hay = van || ej, e = $('pvi'); $('pvn').hidden = !!hay; e.hidden = !hay; $('pvx').hidden = !ej;
  if (hay) pintaEn(lugar(), tab().hay() ? tab().cabeza(t) + tab().cuerpo(t) : '<p class="nt gr">Leyendo la partida…</p>');
  else { $('pvt').textContent = o.av >= 4 ? 'Ahora no estás en una partida' : 'Tu partida, en vivo'; $('pvl').textContent = o.av >= 4 ? 'Cuando empiece, esta parte se abre sola. Déjala en tu otro monitor: tiene los diez jugadores, tu build y el oro.' : o.av ? 'Pide la versión nueva de la app de Windows. Con ella se abre sola al empezar la partida.' : 'Funciona con la app de Windows: los diez jugadores, tu build y el oro mientras juegas.'; }
}
/* d = lo que manda la app cada segundo; null = terminó */
export function llega(d) {
  if (d) { if (ej) fuera(); const nueva = !van; van = true; ponModo(modoP(d)); tab().pon(d); if (nueva) { t = 'j'; o.entra(); } }
  else if (van) { van = false; tab().pon(null); o.sale(); }
  pinta();
}
function fuera() { clearInterval(ejT); ej = 0; tab().pon(null); }
async function ejemplo() { const m = await import('./ejemplo.js?v=20261229e'); if (van) return; ej = Date.now(); ponModo(''); t = 'j'; const p = () => { tab().pon(m.partida((Date.now() - ej) / 1000)); pinta(); }; p(); clearInterval(ejT); ejT = setInterval(p, 1000); }
export function deja() { if (ej) fuera(); }
function toca(e) { const b = e.target.closest?.('button'); if (!b) return; if (b.dataset.cam) tab().cambio1(b.dataset.cam); if (b.dataset.op === 'arte') guardaS(cambia(leeS(), 'arte', b.dataset.v)); if (b.dataset.pest) { t = b.dataset.pest; pasa(); } pinta(); }
$('pve').addEventListener('click', ejemplo); $('pvs').addEventListener('click', () => { fuera(); pinta(); });
addEventListener('keydown', e => { const k = van || ej ? cual({...leeS(), no: {}}, e) : ''; if (!k || !(van || ej)) return; e.preventDefault(); t = k; pasa(); if (!viendo()) location.hash = '#partida'; pinta(); });
addEventListener('storage', e => { if (/^flex-sobre/.test(e.key) || e.key === 'flex-cambio' || e.key === 'flex-puesta') pinta(); else if (e.key === 'flex-pest' && van && /^[jbo]$/.test(e.newValue)) { t = e.newValue; pinta(); } });
