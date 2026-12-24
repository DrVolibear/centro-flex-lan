// «En partida»: lo mismo que se ve dentro del juego, en la página de la app, para tenerlo en otro monitor.
import {crear, marca, marcasDe, olvida, pintaEn, TECLA} from './tablero.js?v=20261223z';
const $ = i => document.getElementById(i);
let T = null, t = 'j', ej = 0, ejT = 0, van = false, o = {jugador: async () => ({estado: 'error'}), av: 0, entra: () => {}, sale: () => {}};
const tab = () => T ||= crear({jugador: (n, g) => ej ? import('./ejemplo.js?v=20261223z').then(m => m.jugador(n)) : o.jugador(n, g), cambio: pinta});
export const conPartida = q => { Object.assign(o, q); }, enJuego = () => van;
/* va en su propia caja (shadow DOM) para que los estilos de la página no la toquen y se vea igual que dentro del juego */
let caja = null; const lugar = () => { if (!caja) { const r = $('pvi').attachShadow({mode: 'open'}); r.innerHTML = '<link rel="stylesheet" href="css/partida.css?v=20261223z"><div class="pt"></div>'; caja = r.lastChild; r.addEventListener('click', toca); } return caja; };
/* la pestaña va junta con la ventana de dentro del juego: la que se cambie aquí cambia allá, y al revés */
const pasa = () => { if (van) try { localStorage.setItem('flex-pest', t); } catch {} };
const viendo = () => !$('v-partida').hidden;
export function pinta() {
  if (!viendo()) return; const hay = van || ej, e = $('pvi'); $('pvn').hidden = !!hay; e.hidden = !hay; $('pvx').hidden = !ej;
  if (hay) pintaEn(lugar(), tab().hay() ? tab().cabeza(t) + tab().cuerpo(t, marcasDe(tab().x())) : '<p class="nt gr">Leyendo la partida…</p>');
  else { $('pvt').textContent = o.av >= 4 ? 'Ahora no estás en una partida' : 'Tu partida, en vivo'; $('pvl').textContent = o.av >= 4 ? 'Cuando empiece, esta parte se abre sola. Déjala en tu otro monitor: tiene los diez jugadores, tu build y el oro.' : o.av ? 'Pide la versión nueva de la app de Windows. Con ella se abre sola al empezar la partida.' : 'Funciona con la app de Windows: los diez jugadores, tu build y el oro mientras juegas.'; }
}
/* d = lo que manda la app cada segundo; null = terminó */
export function llega(d) {
  if (d) { if (ej) fuera(); const nueva = !van; van = true; tab().pon(d); if (nueva) { t = 'j'; o.entra(); } }
  else if (van) { van = false; tab().pon(null); olvida(); o.sale(); }
  pinta();
}
function fuera() { clearInterval(ejT); ej = 0; tab().pon(null); olvida(); }
async function ejemplo() { const m = await import('./ejemplo.js?v=20261223z'); if (van) return; ej = Date.now(); t = 'j'; const p = () => { tab().pon(m.partida((Date.now() - ej) / 1000)); pinta(); }; p(); clearInterval(ejT); ejT = setInterval(p, 1000); }
export function deja() { if (ej) fuera(); }
function toca(e) { const b = e.target.closest?.('button'); if (!b) return; if (b.dataset.pest) { t = b.dataset.pest; pasa(); } else if (b.dataset.camp) marca(tab().x(), b.dataset.camp); pinta(); }
$('pve').addEventListener('click', ejemplo); $('pvs').addEventListener('click', () => { fuera(); pinta(); });
addEventListener('keydown', e => { const k = e.altKey && !e.ctrlKey && TECLA[e.code]; if (!k || !(van || ej)) return; e.preventDefault(); t = k; pasa(); if (!viendo()) location.hash = '#partida'; pinta(); });
addEventListener('storage', e => { if (e.key === 'flex-marcas') pinta(); else if (e.key === 'flex-pest' && van && /^[jbo]$/.test(e.newValue)) { t = e.newValue; pinta(); } });
