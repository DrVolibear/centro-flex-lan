// Tutorial de la primera vez: abre cada pestaña y explica qué hace. Se puede saltar, y se repite desde «Cuenta».
// Va en español o en inglés según el navegador, para que también lo siga quien revisa la página desde Riot.
import {PC} from './lol.js?v=20261229b';
import {HAY,LISTA} from './bajar.js?v=20261229b';
const K = 'quinteto-tour', lee = () => { try { return localStorage.getItem(K); } catch { return '1'; } }, pon = v => { try { localStorage.setItem(K, v); } catch {} };
const $ = i => document.getElementById(i), sec = () => location.hash.slice(1).split('/')[0], ancho = () => innerWidth > 700;
/* [pestaña, título y texto en español, título y texto en inglés, qué se señala] */
const APP = PC
  ? ['Dentro del juego', 'Alt + I: los diez jugadores. Alt + O: tu build. Alt + P: oro y objetivos. Con Tab salen los paneles. LoL tiene que estar en modo «Sin bordes». Todo se cambia o se apaga en Cuenta.', 'Inside the game', 'Alt + I: all ten players. Alt + O: your build. Alt + P: gold and objectives. Tab shows the panels. LoL must run in Borderless mode. Everything can be changed or turned off in Cuenta.']
  : ['La app de Windows', 'Lee tu selección de campeón, pone tus runas y objetos cuando tocas el botón y muestra avisos dentro de la partida. '+(LISTA?'Se actualiza sola.':'La descarga vuelve pronto.'), 'The Windows app', 'It reads your champion select, sets your runes and items when you press the button, and shows tips during the match. '+(LISTA?'It updates itself.':'The download will be back soon.')];
export const PARADAS = [
  ['', 'Conoce Quinteto', 'Te abro cada pestaña y te cuento para qué sirve. Es cerca de un minuto y puedes salir cuando quieras.', 'Meet Quinteto', 'I will open each tab and tell you what it is for. It takes about a minute and you can leave at any time.'],
  ['yo', 'Perfil', 'Tu rango, tus PL, tus campeones y tus partidas. En Review ves qué falló y qué salió bien en cada partida, y en Mi progreso, si estás mejorando y qué se repite. Se llena al entrar con tu Riot ID, sin contraseña.', 'Perfil (Profile)', 'Your rank, LP, champions and matches. Review shows what went wrong and right in each match, and Mi progreso shows whether you are improving and what keeps repeating. It fills in once you enter your Riot ID, no password.'],
  ['vivo', 'Draft', 'Durante la selección te sugiere campeón, explica por qué y prepara tu build. Con la app se llena solo; aquí agregas los campeones a mano. Prueba «Ver un ejemplo».', 'Draft', 'During champion select it suggests a champion, explains why and prepares your build. The app fills it in; here you add champions by hand. Try “Ver un ejemplo” (see an example).'],
  ['inicio', 'Equipos', 'Crea tu equipo y copia la invitación para tus amigos: draft, baneos y el review de lo que jueguen juntos. Solo lo ven sus miembros, y es opcional.', 'Equipos (Teams)', 'Create your team and copy the invite for your friends: drafts, bans and a review of the matches you play together. Only its members see it, and it is optional.'],
  ['buscar', 'Buscar', 'El perfil de cualquier jugador, de cualquier región, con su Riot ID.', 'Buscar (Search)', 'Any player’s profile, from any region, by Riot ID.', '#busb'],
  ['builds', 'Builds', 'Elige campeón y línea: runas, hechizos, objetos en orden y habilidades. Con la app se ponen en LoL con un botón.', 'Builds', 'Pick a champion and a lane: runes, spells, items in order and skills. With the app you send them to LoL with one button.'],
  ['tier', 'Tier list', 'Qué campeones están más fuertes en este parche, por línea y por cola. También ARAM, ARAM: Caos y Arena.', 'Tier list', 'The strongest champions this patch, by lane and queue. ARAM, ARAM: Mayhem and Arena too.'],
  ['cuenta', 'Cuenta', 'Cambia el tema y los ajustes. Con tu enlace privado entras en otro dispositivo sin crear otra cuenta. Aquí también puedes repetir este tutorial.', 'Cuenta (Account)', 'Change the theme and settings. Your private link signs you in on another device without a new account. You can also replay this tour here.'],
  ['', ...APP, '#bajb']
];
const T = {es: ['Empezar', 'Ahora no', 'Atrás', 'Siguiente', 'Cerrar el tutorial', 'Ver mi perfil', 'Entrar con mi Riot ID', 'Descargar la app', 'English', 'Tutorial', ' de '], en: ['Start', 'Not now', 'Back', 'Next', 'Close the tour', 'See my profile', 'Enter with my Riot ID', 'Download the app', 'Español', 'Tour', ' of ']};
let e = null, i = 0, len = /^es/i.test(navigator.language || 'es') ? 'es' : 'en', C = {ocupado: () => false, dentro: () => false}, reloj = 0;
const marca = q => { document.querySelectorAll('.tuy').forEach(x => x.classList.remove('tuy')); if (q) q.classList.add('tuy'); };
/* mientras el tutorial está por abrirse, la guía de tres pasos espera: si no, aparecía un segundo y toda la página saltaba al quitarse */
const espera = v => document.documentElement.toggleAttribute('data-tour', v);
function senal(p) { const n = p[0] && document.querySelector('#nav a[href="#' + p[0] + '"]'), v = x => x && !x.hidden && x.offsetParent !== null; return v(n) ? n : p[5] && v(document.querySelector(p[5])) ? document.querySelector(p[5]) : null; }
function pinta(foco = true) {
  const p = PARADAS[i], t = T[len], fin = i === PARADAS.length - 1, k = len === 'es' ? 1 : 3, svg = p[0] && document.querySelector('#nav a[href="#' + p[0] + '"] svg');
  e.lang = len; e.setAttribute('aria-label', t[9]);
  e.innerHTML = '<div class="tu0"><p class="tup"><span aria-hidden="true">' + PARADAS.slice(1).map((_, j) => '<i class="' + (j + 1 === i ? 'a' : j + 1 < i ? 'h' : '') + '"></i>').join('') + '</span><small>' + (i ? i + t[10] + (PARADAS.length - 1) : '') + '</small></p><button type="button" class="chi" data-tl>' + t[8] + '</button><button type="button" class="tux" data-tx aria-label="' + t[4] + '">×</button></div>'
    + '<h2 tabindex="-1">' + (svg ? svg.outerHTML : '') + p[k] + '</h2><p>' + p[k + 1] + '</p><div class="row">'
    + (i ? '<button type="button" data-tn="-1">' + t[2] + '</button>' : '<button type="button" data-tx>' + t[1] + '</button>') + (fin && HAY ? '<button type="button" data-baja>' + t[7] + '</button>' : '')
    + (fin ? '<button type="button" class="main" data-tf>' + t[C.dentro() ? 5 : 6] + '</button>' : '<button type="button" class="main" data-tn="1">' + t[i ? 3 : 0] + '</button>') + '</div>';
  const s = senal(p); marca(s); if (foco) e.querySelector('h2').focus({preventScroll: true});
}
function ve(n) { i = Math.max(0, Math.min(PARADAS.length - 1, n)); const h = PARADAS[i][0]; pinta(); if (h && sec() !== h) location.replace('#' + h); }
export function cierra(vista = true) { if (!e) return; if (vista) pon('1'); clearInterval(reloj); marca(null); e.remove(); e = null; }
export function empieza() {
  if (e) return; e = document.createElement('section'); e.id = 'tuto'; e.className = 'card'; e.setAttribute('role', 'dialog'); i = 0; document.body.append(e); pinta();
  // si empieza una selección o una partida, el tutorial se quita y queda pendiente
  reloj = setInterval(() => { if (C.ocupado()) cierra(false); }, 1000);
}
/* se llama al cambiar de pestaña. Quien ya usaba la página no lo ve solo; a una invitación o un enlace compartido no se le encima nada */
export function sigueRuta(c) {
  C = c; const s = sec(); if (lee() === null) pon(c.conocida ? '1' : '0');
  if (e) { if (c.ocupado()) return cierra(false); const n = PARADAS.findIndex(p => p[0] && p[0] === s); if (n > 0 && n !== i && PARADAS[i][0]) { i = n; pinta(false); } return; }
  if (lee() === '0' && ['portada', 'yo', 'inicio', 'equipo'].includes(s) && !c.ocupado()) { espera(true); setTimeout(() => { if (!e && lee() === '0' && sec() === s && !C.ocupado() && !document.querySelector('dialog[open]')) empieza(); espera(false); }, 900); }
}
document.addEventListener('click', x => {
  const b = x.target.closest('button'); if (!b) return; if ('tour' in b.dataset) { empieza(); return; } if (!e || !e.contains(b)) return; const d = b.dataset;
  if ('tx' in d) cierra(); else if ('tl' in d) { len = len === 'es' ? 'en' : 'es'; pinta(); } else if ('tf' in d) { cierra(); location.hash = '#yo'; } else if (d.tn) ve(i + +d.tn);
});
document.addEventListener('keydown', x => { if (x.key === 'Escape' && e && !document.querySelector('dialog[open]')) cierra(); });
addEventListener('resize', () => { if (e) marca(senal(PARADAS[i])); });
