// El control de LoL en el celular (celular.html). Enseña lo que pasa en el LoL de la PC y manda lo que la persona toca. No guarda mensajes ni nombres: solo la llave de este celular.
import {ALL, pic} from './campeones.js?v=20261228c';
import {NUM} from './lol.js?v=20261228c';
import {tubo, azar} from './tunel.js?v=20261228c';
import {SERVIDOR} from './config.js?v=20261228c';
import {marca as usoP} from './uso.js?v=20261228c';
import {arte, interno} from './portada.js?v=20261228c';
import * as TI from './timbre.js?v=20261228c';
import {reflejo, PUEDE} from './espejo.js?v=20261228c';
const $ = i => document.getElementById(i), esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';'), G = 'quinteto-mando', DD = 'https://ddragon.leagueoflegends.com/cdn/';
const guarda = v => { try { v ? localStorage.setItem(G, JSON.stringify(v)) : localStorage.removeItem(G); } catch {} }, nom = c => ALL[NUM.indexOf(+c)] || '', plano = t => t.normalize('NFD').replace(/[^a-z0-9]/gi, '').toLowerCase();
let bus = 0, g = null, T = null, red = 'no', pc = false, R = '', E = null, X = null, fin = 0, tab = 'p', q = '', marca = 0, ocup = '', aviso = '', LI = {}, SK = null, AM = null, CH = null, chat = '', borr = '', listo = false; const P = azar(12), esperan = new Map(); let num = 0, id = 0;
/* el aviso con la pantalla apagada. avS: el de este celular; avP: pasos para iPhone a la vista */
let avS = null, avP = false, avO = false, avK = null, siT = 0;
/* la selección: ver, la parte a la vista (d Draft, e Elegir, b Build, q Equipo, k Aspecto); eT, cuándo llegó lo último de la PC; vistos, los cambios que ya sonaron */
let ver = 'd', eT = 0, espT = 0, holaT = 0, vistos = new Set();
const RF = reflejo({toca: tocaD, listo: () => { tinte(); pinta(); }}), hola = () => { holaT = Date.now(); return T?.manda({k: 'hola', z: PUEDE}); };

/* ---------- conexión ---------- */
const cod = location.hash.slice(1).split('.'); if (cod.length === 4 && cod[3] === 'i' && /^[a-z0-9]{20}$/.test(cod[0]) && /^[A-Za-z0-9]{40}$/.test(cod[1]) && /^[\w-]{43}$/.test(cod[2])) { g = {s: cod[0], t: cod[1], K: cod[2]}; guarda(g); } // iPhone: el ícono de inicio no comparte nada con Safari, así que trae su llave
else if (cod.length === 3 && /^[a-z0-9]{20}$/.test(cod[0]) && /^[A-Za-z0-9]{20,40}$/.test(cod[1]) && /^[\w-]{43}$/.test(cod[2])) { g = {s: cod[0], c: cod[1], K: cod[2]}; history.replaceState(null, '', location.pathname + location.search); }
else try { g = JSON.parse(localStorage.getItem(G)); } catch {}
function abre() {
  if (!g?.s || !g.K || !(g.t || g.c)) { g = null; return pinta(); }
  T = tubo({base: SERVIDOR, sala: g.s, ficha: () => g.t ? 'tel.' + g.t : 'cod.' + g.c, K: g.K, yo: 'tel', recibe: async m => {
    if (m.k === 'estado') { const s = E?.sel?.id, fj = E?.sel?.fijo; R = m.r; E = m.e; X = m.x; eT = Date.now(); fin = E.queda > 0 ? Date.now() + E.queda : 0; bus = E.lleva >= 0 ? Date.now() - E.lleva : 0; if (X?.mi?.c) mios(X.mi.c); if (E.sel?.id !== s) { LI = {}; SK = null; marca = 0; q = ''; ver = E.sel?.fijo || E.sel?.aram && !E.sel.cartas?.length ? 'b' : 'd'; vistos.clear(); if (!E.sel) RF.olvida(); } else if (E.sel?.fijo && !fj && ver !== 'q') { if (ver !== 'b') scrollTo(0, 0); ver = 'b'; } if (E.sel) if (ocup !== 'marcar') marca = marcaL(); piden(); if (E.sel && PUEDE && m.z !== RF.va()) { clearTimeout(espT); espT = setTimeout(() => { if (E?.sel && pc && m.z > RF.va() && Date.now() - holaT > 2500) hola(); }, 1200); } if (SK && SK.de !== E.sel?.c) SK = null; suena(); if (siT && hayPartida()) { const v = Date.now() - siT < 15e3; siT = 0; if (v) haz('aceptar', {}, {tarde: 'Esa partida ya no está.'}); } if (!hayPartida() && !E.sel?.turno) TI.limpia(); pinta(); }
    else if (m.k === 'esp') { if (!await RF.recibe(m) && m.i === m.de - 1 && Date.now() - holaT > 1500) hola(); }
    else if (m.k === 'resp' && m.p === P) { const f = esperan.get(m.id); esperan.delete(m.id); f?.(m.r); }
  }, aviso: j => { if (j.ev === 'timbre') { avK?.(j.k); avK = null; } if (j.ev === 'llave') { g = {s: g.s, K: g.K, t: j.k}; guarda(g); } if (j.ev === 'pc') { pc = j.on; if (pc) { hola(); cuenta(); } else { E = X = null; suena(); } pinta(); } },
  cambio: e => { red = e; if (e === 'fuera') { TI.apaga(); avS = null; } if (e !== 'si') { pc = false; E = X = null; suena(); } if (e === 'fuera') { guarda(null); g = null; } pinta(); }});
}
const orden = (op, d = {}) => new Promise((ok, no) => { const i = ++id; esperan.set(i, ok); setTimeout(() => { if (esperan.delete(i)) no(Error('tarde')); }, ['poner', 'escribe', 'chat', 'amigos'].includes(op) ? 14e3 : 6e3); T.manda({k: 'orden', p: P, r: R, n: ++num, id: i, op, d}).then(x => { if (!x) { esperan.delete(i); no(Error('red')); } }); });
/* si la PC se queda callada en plena selección, la conexión está muerta aunque parezca viva: se abre otra. La app manda algo cada tres segundos desde la 6.1 */
setInterval(() => { if (E?.sel?.eq && pc && !document.hidden && Date.now() - eT > 1e4) { eT = Date.now(); T?.renueva(); } }, 2e3);
document.addEventListener('visibilitychange', () => { if (document.hidden || !pc || red !== 'si') return; const de = eT; hola(); setTimeout(() => { if (eT === de && !document.hidden && red === 'si' && pc) T?.renueva(); }, 2500); });
/* le dice a la PC si este celular quiere el aviso y si ya está viendo esta página */
const cuenta = () => { if (avS && pc) T?.manda({k: 'av', s: avS, ve: !document.hidden}); };
async function prende() {
  if (avO) return; if (TI.puede() === 'inicio') { avP = true; history.replaceState(null, '', location.pathname + '#' + [g.s, g.t, g.K, 'i'].join('.')); return pinta(); } avO = true; pinta();
  try { if (await Notification.requestPermission() === 'granted') { const k = await new Promise((ok, no) => { avK = ok; setTimeout(() => no(Error('tarde')), 8e3); T?.pide({op: 'timbre'}); }); if (!k) throw Error('sin clave'); avS = await TI.prende(k); cuenta(); di('Listo. Ya puedes apagar la pantalla.'); } }
  catch (x) { console.error('aviso', x); di('Este celular no dejó poner el aviso. Prueba otra vez.'); } avO = false; pantalla(); pinta();
}
const avB = () => { const p = TI.puede(); return avP && p === 'inicio' ? '<div class="avp"><h2>En iPhone va en tu pantalla de inicio</h2><ol><li>Toca Compartir, el cuadro con una flecha hacia arriba.</li><li>Elige «Agregar a inicio».</li><li>Abre Quinteto desde ese ícono y toca otra vez este botón.</li></ol></div>'
  : p === 'no' ? '' : p === 'negado' ? '<p>Para avisarte con la pantalla apagada, permite las notificaciones de quinteto.app en los ajustes del navegador.</p>'
  : avS ? '<div class="avb"><button type="button" data-h="avprueba">Probar con la pantalla apagada</button><button type="button" data-h="avno">Quitar el aviso</button></div>' : '<button type="button" class="main" data-h="avsi"' + (avO ? ' disabled' : '') + '>' + (avO ? 'Un momento…' : 'Avisarme con la pantalla apagada') + '</button>'; };
let dT = 0; const di = t => { const e = $('dice'); e.textContent = t; e.hidden = !t; clearTimeout(dT); dT = setTimeout(() => e.hidden = true, 5e3); };
/* una orden a la vez por botón; dice con palabras lo que LoL contestó */
async function haz(op, d, MAL, bien) { if (ocup) return null; ocup = op; pinta(); let r = null; try { r = await orden(op, d); } catch (x) { r = {estado: x.message === 'red' ? 'red' : 'tarde2'}; } ocup = ''; const e = r?.estado; if (e === 'ok') bien?.(r); else di({red: 'Se cortó la conexión. Prueba otra vez.', tarde2: 'La PC no contestó. Revisa si se hizo antes de repetir.', 'sin-cliente': 'LoL está cerrado en la PC.', despacio: 'Vas muy rápido. Espera unos segundos.', ...MAL}[e] || 'LoL no lo aceptó. Prueba otra vez.'); pinta(); return r; }

/* ---------- aviso de partida encontrada ---------- */
let ac = null, tono = 0, luz = null; const pita = () => { if (ac?.state !== 'running') return; const t = ac.currentTime; [[660, 0], [880, .16], [1175, .32]].forEach(([f, d]) => { const o = ac.createOscillator(), v = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; v.gain.setValueAtTime(0, t + d); v.gain.linearRampToValueAtTime(.5, t + d + .02); v.gain.exponentialRampToValueAtTime(.001, t + d + .3); o.connect(v).connect(ac.destination); o.start(t + d); o.stop(t + d + .32); }); };
const vibra = l => { try { navigator.vibrate?.(l); } catch {} };
const hayPartida = () => E?.f === 'ReadyCheck' && E.va === 'InProgress' && E.yo === 'None';
function suena() { const si = hayPartida(); if (si && !tono) { const f = () => { pita(); vibra([350, 150, 350]); }; f(); tono = setInterval(f, 1500); } else if (!si && tono) { clearInterval(tono); tono = 0; vibra(0); } pantalla(); }
/* la pantalla no se apaga mientras busca partida o elige: si se apaga, el celular corta la conexión */
async function pantalla() { const si = !document.hidden && (avS ? ['ReadyCheck', 'ChampSelect'] : ['Lobby', 'Matchmaking', 'ReadyCheck', 'ChampSelect']).includes(E?.f); try { if (si && !luz) { luz = await navigator.wakeLock?.request('screen') || null; luz?.addEventListener('release', () => luz = null); } else if (!si && luz) { await luz.release(); luz = null; } } catch {} }
document.addEventListener('visibilitychange', () => { pantalla(); cuenta(); if (!document.hidden) mira(); });
const mira = async () => { siT = await TI.tocado() || siT; if (siT && hayPartida()) { siT = 0; haz('aceptar', {}, {tarde: 'Esa partida ya no está.'}); } }; navigator.serviceWorker?.addEventListener('message', e => { if (e.data === 'toco') mira(); });
 addEventListener('pointerdown', () => { try { ac ??= new AudioContext(); ac.resume(); } catch {} });

/* los colores del tema que tiene Quinteto en la PC también visten el celular; se guardan para la próxima vez */
const TONO = ['--bg', '--card', '--line', '--ink', '--soft', '--gold', '--gold2', '--vio', '--blue', '--red', '--x1a2450', '--x141c44', '--x56639c'], TK = 'quinteto-mando-tono'; let tonoS = '';
function viste(o) { for (const k of TONO) if (/^#[0-9a-f]{3,8}$/i.test(o?.[k] || '')) document.documentElement.style.setProperty(k, o[k]); const m = document.querySelector('meta[name=theme-color]'); if (o?.['--bg']) m.content = o['--bg']; }
function tinte() { const d = RF.doc(); if (!d?.styleSheets.length) return; const c = d.defaultView.getComputedStyle(d.documentElement), o = Object.fromEntries(TONO.map(k => [k, c.getPropertyValue(k).trim()])), t = JSON.stringify(o); if (!o['--bg'] || t === tonoS) return; tonoS = t; viste(o); try { localStorage.setItem(TK, t); } catch {} }
try { viste(JSON.parse(localStorage.getItem(TK))); } catch {}
/* ---------- dibujo ---------- */
const pon = (e, h) => { if (e.__h !== h) { e.__h = h; e.innerHTML = h; } }, img = (u, s, n = '') => '<img src="' + esc(u) + '" width="' + s + '" height="' + s + '" alt="' + esc(n) + '">';
const LIN = {S: 's', A: 'a', B: 'b'}, letra = t => t ? '<i class="le ' + (t === 'S+' ? 'sp' : LIN[t] || '') + '">' + esc(t) + '</i>' : '';
const carta = (c, t) => { const n = nom(c); return n ? '<button type="button" class="ca" data-c="' + c + '" aria-pressed="' + (+marca === +c) + '">' + pic(n, 72) + letra(t) + '<span>' + esc(n) + '</span></button>' : ''; };
/* las cinco estrellas de Quinteto, una por jugador. va: se encienden de a una mientras busca */
const ESTR = [[100, 22], [176, 78], [148, 168], [52, 168], [24, 78]], cielo = (va = '') => '<svg class="cie ' + va + '" viewBox="0 0 200 200" aria-hidden="true"><path class="li" d="M100 22L148 168 24 78H176L52 168Z"/><path class="bo" d="M100 22L176 78 148 168H52L24 78Z"/>' + ESTR.map(([x, y], i) => '<path class="es" style="--i:' + i + '" d="M' + x + ' ' + (y - 13) + 'L' + (x + 13) + ' ' + y + ' ' + x + ' ' + (y + 13) + ' ' + (x - 13) + ' ' + y + 'Z"/>').join('') + '</svg>';
/* ---------- la espera: tus campeones detrás y la insignia de cinco gemas delante ---------- */
/* arte: los más jugados, que manda la PC; la primera vez, uno por línea. Se recuerdan solo los nombres de los campeones */
const AK = 'quinteto-mando-arte', DE5 = ['Ahri', 'Aatrox', 'Jinx', 'Lee Sin', 'Thresh'], limpia = l => (Array.isArray(l) ? l : []).filter(c => ALL.includes(c)).slice(0, 4); let AR = [], aI = 0, aT = 0;
try { AR = limpia(JSON.parse(localStorage.getItem(AK))); } catch {}
function mios(l) { l = limpia(l); if (!l.length || l.join() === AR.join()) return; const era = AR[aI]; AR = l; aI = Math.max(0, l.indexOf(era)); try { localStorage.setItem(AK, JSON.stringify(l)); } catch {} }
const deArte = () => AR.length ? AR : DE5;
/* dos capas que se turnan: la nueva se enciende cuando su imagen ya llegó, así nunca queda un hueco */
let puesta = '', cual = 0; function fondo(si) {
  document.body.classList.toggle('esc', si); if (!si) return; const L = deArte(), c = L[aI % L.length]; if (c === puesta) return; puesta = c;
  const u = arte(c, 'centered'), i = new Image(); i.onload = () => { if (puesta !== c) return; const f = $('fo').children; cual ^= 1; f[cual].style.backgroundImage = 'url(' + u + ')'; f[cual].className = 'si'; f[cual ^ 1].className = ''; document.documentElement.style.setProperty('--arte', 'url(' + u + ')'); }; i.src = u;
}
/* solo cambia de campeón mientras busca, y sin moverse para quien pidió menos movimiento */
setInterval(() => { if (E?.f !== 'Matchmaking' || document.hidden || !document.body.classList.contains('esc') || Date.now() - aT < 9e3 || matchMedia('(prefers-reduced-motion:reduce)').matches) return; aT = Date.now(); aI = (aI + 1) % deArte().length; fondo(true); }, 1e3);
const GE = [[120, 30], [205.6, 92.2], [172.9, 192.8], [67.1, 192.8], [34.4, 92.2]], PEN = 'M120 30L205.6 92.2 172.9 192.8H67.1L34.4 92.2Z', gema = (x, y, i, r = 19) => { const q = (a, b, c, d, k) => '<path class="g' + k + '" d="M' + x + ' ' + y + 'L' + (x + a) + ' ' + (y + b) + ' ' + (x + c) + ' ' + (y + d) + 'Z"/>'; return '<g class="ge" style="--i:' + i + '"><path class="ga" d="M' + x + ' ' + (y - r - 4) + 'L' + (x + r + 4) + ' ' + y + ' ' + x + ' ' + (y + r + 4) + ' ' + (x - r - 4) + ' ' + y + 'Z"/><g class="gl">' + q(-r, 0, 0, -r, 1) + q(0, -r, r, 0, 2) + q(-r, 0, 0, r, 3) + q(0, r, r, 0, 4) + '</g></g>'; };
/* m: listo (todas encendidas), busca (se encienden por turnos), hay (son el reloj: se apagan una por una) */
const insignia = (m, dentro = '') => '<div class="ins ' + m + '"><svg viewBox="0 0 240 240" aria-hidden="true"><path class="pf" d="' + PEN + '"/><path class="pl" d="M120 30L172.9 192.8 34.4 92.2H205.6L67.1 192.8Z"/><path class="pb" d="' + PEN + '"/><path class="pt" pathLength="100" d="' + PEN + '"/>' + (m === 'busca' ? '<path class="pc" pathLength="100" d="' + PEN + '"/>' : '') + GE.map(([x, y], i) => gema(x, y, i)).join('') + (dentro ? '' : '<g class="cr"><path d="M120 88L143 121H97Z"/><path d="M120 158L143 125H97Z"/></g>') + '</svg>' + dentro + '</div>';
const metaH = () => { const p = X?.mi?.p; return p ? '<div class="met"><h2>Para esta partida: ' + esc(p[0][0].toLowerCase() + p[0].slice(1)) + '</h2>' + (p[1] ? '<p>' + esc(p[1]) + '</p>' : '') + '</div>' : ''; };
const escena = (m, t, x, b = '', mas = '') => '<div class="esce">' + insignia(m, m === 'busca' && bus ? '<b id="busS" role="timer" aria-label="Tiempo buscando"></b>' : '') + '<h1>' + t + '</h1><p>' + x + '</p>' + mas + (b ? '<div class="ac">' + b + '</div>' : '') + '</div>';
const nada = (t, x, b = '', va = '') => '<div class="nada">' + cielo(va) + '<h1>' + t + '</h1><p>' + x + '</p>' + (b ? '<div class="ac">' + b + '</div>' : '') + '</div>';
function pinta() {
  $('red').textContent = !g ? 'Sin conectar' : red === 'otra' ? 'Abierto en otra pestaña' : red !== 'si' ? 'Conectando…' : !pc ? 'Tu PC no está conectada' : E?.sel ? faseT(E.sel) : 'Conectado a tu PC'; document.body.classList.toggle('sel', !!(pc && E?.sel && tab === 'p')); $('red').className = pc && red === 'si' ? 'si' : '';
  const v = $('v'), lol = pc && E && E.estado === 'ok'; $('tabs').hidden = !lol; for (const b of $('tabs').children) b.setAttribute('aria-pressed', b.dataset.tab === tab);
  if (!hayPartida()) $('lis').hidden = true; else pintaLis();
  fondo(!!(pc && E?.estado === 'ok' && !E.sel && tab === 'p'));
  if (!g) return pon(v, nada('Conecta este celular', 'En tu PC abre Quinteto, entra a Cuenta y toca «LoL desde tu celular». Sale un código: léelo con la cámara de este teléfono.') + '<p class="pie">El código sirve una sola vez. Si ya lo usaste o venció, pide otro en la PC.</p>');
  if (red === 'otra') return pon(v, nada('El control está abierto en otra pestaña', 'Usa esa, o sigue en esta.', '<button type="button" class="main" data-h="aqui">Usar esta</button>'));
  if (red !== 'si') return pon(v, nada('Conectando…', 'Si tarda, revisa el internet de este celular.')); if (!pc) return pon(v, nada('Abre Quinteto en tu PC', 'Tiene que estar abierta para que esto funcione. Se conecta sola.', '<button type="button" data-h="olvida">Desconectar este celular</button>'));
  if (!E) return pon(v, nada('Leyendo LoL…', '')); if (E.estado !== 'ok') return pon(v, nada('LoL está cerrado', 'Ábrelo en tu PC y entra a tu cuenta.'));
  if (tab === 'a') return chat ? pintaChat() : pintaAm(); if (E.sel) return pintaSel(v);
  const f = E.f, prueba = avB() + (avS ? '' : '<button type="button" data-h="prueba">Probar el sonido</button>');
  const como = avS ? 'Puedes apagar la pantalla: te llega una notificación.' : 'Deja esta página abierta. Suena, vibra y sale el botón para aceptar.';
  pon(v, f === 'InProgress' || f === 'GameStart' || f === 'Reconnect' ? escena('listo', 'Tu partida ya empezó', 'Hora de volver a la PC.')
    : f === 'ReadyCheck' ? escena('listo', E.yo === 'Declined' ? 'Rechazaste la partida' : E.yo === 'Accepted' ? 'Aceptaste' : 'Partida encontrada', E.yo === 'Declined' ? 'Para jugar, vuelve a buscar partida desde la PC.' : 'Faltan los demás. Si alguien no acepta, la búsqueda sigue sola.', '', E.yo === 'Accepted' ? metaH() : '')
    : f === 'Matchmaking' ? escena('busca', 'Buscando partida', como, avB(), metaH())
    : escena('listo', f === 'Lobby' ? 'Estás en la sala' : 'Todo listo', avS ? 'Cuando LoL encuentre partida te llega una notificación, aunque la pantalla esté apagada.' : 'Cuando LoL encuentre partida, aquí sale el botón para aceptarla.', prueba)); reloj();
}
/* el botón va abajo, donde llega el pulgar; arriba, tu campeón y el reloj de cinco gemas */
function pintaLis() { const e = $('lis'); e.hidden = false; fondo(true); pon(e, '<span class="ray" aria-hidden="true"></span>' + insignia('hay', '<b id="lisS" role="timer" aria-label="Segundos para aceptar"></b>') + '<h1 id="lisT">Partida encontrada</h1><div class="ac"><span class="bri"><button type="button" class="acepta" data-h="acepta"' + (ocup ? ' disabled' : '') + '>' + (ocup === 'aceptar' ? 'Aceptando…' : 'Aceptar') + '</button></span><button type="button" class="rec" data-h="rechaza"' + (ocup ? ' disabled' : '') + '>Rechazar</button></div>'); reloj(); }
let rjK = '', rjT = 0;
function reloj() { const s = Math.max(0, (fin - Date.now()) / 1000), b = $('lisS'), c = $('selS'), q = $('rjA'), z = $('busS');
  if (b) { const p = Math.min(100, s / 12 * 100), e = b.parentNode; b.textContent = s > 0 ? Math.ceil(s) : ''; e.querySelector('.pt').style.strokeDasharray = p + ' 100'; e.querySelectorAll('.ge').forEach((x, i) => x.classList.toggle('no', p <= i * 20)); e.classList.toggle('ya', s < 4); }
  if (z && bus) { const t = Math.max(0, Math.floor((Date.now() - bus) / 1000)); z.textContent = Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }
  $('rj').hidden = !E?.sel || !pc || !fin; c.textContent = Math.ceil(s); $('rj').className = s < 8 ? 'ya' : ''; const k = E?.sel ? E.sel.id + E.sel.fase + E.sel.turno : ''; if (k !== rjK || s > rjT + 1) { rjK = k; rjT = s; } q.style.strokeDasharray = Math.min(100, s / (rjT || 1) * 100) + ' 100'; }
setInterval(reloj, 250);

let LK = '';
const quien = () => {
  const s = E.sel, t = s.turno === 'ban' ? 'ban' : 'pick', k = t + [...s.eq || [], ...s.riv || []].map(x => x.c), pide = () => orden('lista', {t}).then(r => { if (r?.estado !== 'ok') throw 0; LI[t] = r.l; pinta(); });
  if (!LI[t] && LI[t] !== 0) { LI[t] = 0; LK = k; pide().catch(() => setTimeout(() => { LI[t] = undefined; pinta(); }, 3e3)); } else if (LI[t] && LK !== k) { LK = k; pide().catch(() => {}); } return LI[t] || [];
};
/* ---------- cambios con el equipo: de orden de selección, de línea y de campeón ---------- */
const LN = {top: 'Top', jungle: 'Jungla', middle: 'Mid', bottom: 'ADC', utility: 'Soporte'}, NR = ['top', 'jungle', 'middle', 'bottom', 'utility'], CT = {turno: 'orden de selección', linea: 'línea', campeon: 'campeón'};
const deQ = i => E.sel.eq?.find(x => x.i === i), nomQ = x => !x ? 'Tu compañero' : x.n || (LN[x.r] ? 'Tu ' + LN[x.r].toLowerCase().replace('adc', 'ADC') : nom(x.c) ? 'Quien lleva ' + nom(x.c) : 'Tu compañero'), puesto = x => E.sel.eq.indexOf(x) + 1 + '.º';
/* qué ganas o pierdes con el cambio, con lo que ya enseña LoL */
const trato = c => { const o = deQ(c.i), yo = E.sel.eq?.find(x => x.yo); return !o || !yo ? '' : c.t === 'turno' ? 'Elegirías ' + puesto(o) + ' en vez de ' + puesto(yo) : c.t === 'linea' ? 'Irías a ' + (LN[o.r] || 'su línea') + ' en vez de ' + (LN[yo.r] || 'la tuya') : 'Jugarías ' + (nom(o.c) || 'su campeón') + ' en vez de ' + (nom(yo.c) || 'el tuyo'); };
function piden() { const l = (E.sel?.cam || []).filter(c => c.e === 'RECEIVED').map(c => c.t + c.id); if (l.some(x => !vistos.has(x))) { pita(); vibra([200, 100, 200]); } vistos = new Set(l); }
const bC = (c, h, t, m = '') => '<button type="button"' + (m ? ' class="main"' : '') + ' data-ct="' + c.t + '" data-ci="' + c.id + '" data-ch="' + h + '"' + (ocup ? ' disabled' : '') + '>' + t + '</button>';
const pideH = s => (s.cam || []).filter(c => c.e !== 'AVAILABLE').sort((a, b) => (b.e === 'RECEIVED') - (a.e === 'RECEIVED')).map(c => { const o = deQ(c.i), re = c.e === 'RECEIVED'; return '<div class="pid' + (re ? ' re' : '') + '" role="' + (re ? 'alert' : 'status') + '"><h2>' + (re ? esc(nomQ(o)) + ' quiere cambiar de ' + CT[c.t] + ' contigo' : 'Pediste cambio de ' + CT[c.t] + '. Falta que acepten') + '</h2><p>' + esc(trato(c)) + '</p><div>' + (re ? bC(c, 'aceptar', 'Aceptar', 1) + bC(c, 'rechazar', 'Rechazar') : bC(c, 'cancelar', 'Cancelar')) + '</div></div>'; }).join('');
const equipoH = s => '<ol class="eq">' + s.eq.map((x, i) => { const c = x.c || x.q, l = (s.cam || []).filter(k => k.i === x.i && k.e === 'AVAILABLE'); return '<li' + ' class="' + (x.yo ? 'yo' : '') + (nom(c) ? ' ar' : '') + (x.l ? '' : ' q') + '"' + (nom(c) ? ' style="--u:url(' + esc(arte(nom(c), 'centered')) + ')"' : '') + '><i>' + (i + 1) + '</i>' + (nom(c) ? '<span class="ep' + (x.l ? '' : ' q') + '">' + pic(nom(c), 48) + '</span>' : '<span class="ep va"></span>') + '<div><b>' + esc(x.yo ? 'Tú' : x.n || nom(x.c) || LN[x.r] || 'Compañero') + '</b><small>' + [LN[x.r], x.b ? 'baneando' : x.p ? 'eligiendo' : x.l ? nom(x.c) : nom(c) ? 'quiere ' + nom(c) : 'sin elegir'].filter(Boolean).map(esc).join(', ') + '</small></div>' + (l.length ? '<p>' + l.map(k => bC(k, 'pedir', k.t === 'turno' ? 'Cambiar orden' : 'Cambiar ' + CT[k.t])).join('') + '</p>' : '') + '</li>'; }).join('') + '</ol><p class="pie">Van en el orden en que eligen. ' + ((s.cam || []).some(k => k.e === 'AVAILABLE') ? 'Tu compañero tiene que aceptar en su LoL.' : 'Los botones para cambiar salen cuando LoL los permite.') + '</p>';
/* un toque en la copia del Draft. Tocar un campeón de tu línea lo marca en LoL; lo demás se toca en la PC */
function tocaD(z, b, v) {
  const d = b.dataset, s = E?.sel; if (!s || ocup && ocup !== 'marcar') return;
  if (d.pk || d.vb) { const c = NUM[ALL.indexOf(d.c || d.vb)], ban = s.turno === 'ban'; if (d.vb ? !ban : ban) return di(ban ? 'Ahora te toca banear.' : 'Se banea en tu turno.'); if (s.fijo) return di('Ya bloqueaste campeón.'); if (d.pk && s.r && NR[+d.pk] !== s.r) return di('Ese es para otra línea. Toca la tuya para ver tus opciones.'); if (c) marcaC(c); return; }
  b.style.opacity = '.5'; const f = () => { b.style.opacity = ''; }; haz('toca', v === undefined ? {z} : {z, v}, {viejo: 'El Draft cambió. Toca otra vez.', tarde: 'La selección ya terminó.'}).then(f, f);
}
/* se puede tocar otro campeón sin esperar la respuesta del anterior: vale el último. Si LoL no lo acepta, vuelve a lo que tiene LoL */
let sigueM = 0; const marcaL = () => E?.sel ? E.sel.turno ? E.sel.marca : E.sel.quiere || 0 : 0;
async function marcaC(c) { marca = c; vibra(15); if (ocup === 'marcar') { sigueM = c; return pinta(); } const r = await haz('marcar', {t: E.sel.turno || 'pick', c}, {tarde: 'Tu turno ya pasó.', no: 'LoL no lo dejó: puede que ya esté elegido o baneado.'}), s = sigueM; sigueM = 0; if (s && s !== c && E?.sel && !E.sel.fijo) return marcaC(s); if (r?.estado !== 'ok') { marca = marcaL(); pinta(); } }
const faseT = s => s.turno === 'ban' ? 'Te toca banear' : s.turno === 'pick' ? 'Te toca elegir' : s.fijo ? 'Campeón listo' : 'Espera tu turno';
/* arriba, el campeón a lo grande, con el aspecto puesto, y los diez de la partida en rombos */
function portadaH(s, ya, ban, me) {
  const c = ya ? s.c : marca || s.c, n = nom(c), sk = ya && s.sk && Math.floor(s.sk / 1000) === c ? SK?.l?.find(x => x.id === s.sk || x.ch.some(y => y.id === s.sk))?.id ?? (SK?.l ? c * 1000 : s.sk) : c * 1000, u = n && 'https://ddragon.leagueoflegends.com/cdn/img/champion/centered/' + interno(n) + '_' + sk % 1000 + '.jpg';
  const ro = (x, r) => { const k = x.c || x.q || 0; return '<i class="' + (r ? 'r' : 'a') + (x.yo ? ' yo' : '') + (x.b || x.p ? ' tu' : '') + (!x.c || !r && !x.l ? ' q' : '') + '">' + (nom(k) ? pic(nom(k), 34) : '') + '</i>'; };
  return '<div class="he' + (ban ? ' ban' : '') + (n ? '' : ' va') + '">' + (n ? '<span class="hi" style="background-image:url(' + esc(u) + ')"></span>' : cielo('to')) + '<h1>' + esc(n || LN[s.r] || 'Selección') + '</h1><p>' + [n ? LN[s.r] : '', me && !s.aram && !ya ? (n && LN[s.r] ? 'eliges ' : 'Eliges ') + puesto(me) : '', n && ya ? sk % 1000 ? SK?.l?.find(x => x.id === sk)?.n : '' : ''].filter(Boolean).map(esc).join(', ') + '</p></div>'
    + (me ? '<button type="button" class="tira" data-v="q" aria-label="Ver tu equipo"><span>' + s.eq.map(x => ro(x)).join('') + '</span>' + (s.riv?.length && (!s.aram || s.riv.some(x => x.c)) ? '<span>' + s.riv.map(x => ro(x, 1)).join('') + '</span>' : '') + '</button>' : '');
}
function pintaSel(v) {
  const s = E.sel, ban = s.turno === 'ban', B = X?.b, c = s.c, n = nom(c), ca = s.cartas || [], ya = s.fijo || s.aram && !ca.length, me = s.eq?.find(x => x.yo); if (ya) traeSK(c);
  if (v.dataset.s !== 'sel' || !$('sel')) { v.__h = ''; pon(v, '<div id="sel"><div class="cab" id="sc"></div><div id="sr"></div><div id="st" role="group" aria-label="Partes del Draft"></div><div id="sm"></div><div id="sg"></div><div id="se" hidden></div><div id="sb"></div></div>'); v.dataset.s = 'sel'; }
  pon($('sc'), portadaH(s, ya, ban, me)); reloj(); pon($('sr'), pideH(s));
  const L = [['d', 'Draft'], ...ya && !s.aram ? [] : [['e', s.aram && ya ? 'Banca' : 'Elegir']], ...c ? [['b', 'Build']] : [], ...me ? [['q', 'Equipo']] : [], ...c && ya ? [['k', 'Aspecto']] : []]; if (!L.some(x => x[0] === ver)) ver = ya && c ? 'b' : 'd';
  pon($('st'), L.map(([k, t]) => '<button type="button" data-v="' + k + '" aria-pressed="' + (ver === k) + '">' + t + '</button>').join(''));
  /* la copia del Draft y de la build */
  const esp = (ver === 'd' || ver === 'b') && RF.hay(); if (esp) RF.en($('se'), ver); const vac = esp && ver === 'b' && RF.trae('#vbox')?.hidden !== false && !RF.trae('#arb')?.childElementCount; $('se').hidden = !esp || vac;
  if (ver !== 'e' || ya) pon($('sm'), '');
  if (ver === 'e' && !ya) {
    const l = ca.length ? ca : quien(), sg = ca.length ? [] : (ban ? X?.ban : X?.sug)?.filter(x => !l.length || l.includes(x[0])) || [];
    if (ca.length) pon($('sm'), ''); else if (!$('bus')) pon($('sm'), '<input id="bus" type="search" placeholder="Buscar campeón" aria-label="Buscar campeón" autocomplete="off" value="' + esc(q) + '">');
    const f = ca.length ? '' : plano(q), t = l.filter(x => !f || plano(nom(x)).includes(f)).sort((a, b) => nom(a).localeCompare(nom(b)));
    pon($('sg'), (ca.length ? '<h2>Los que te salieron</h2>' : sg.length && !f ? '<h2>' + (ban ? 'Los más fuertes de ' + esc(X.lin || 'tu línea') : 'Recomendados para ' + esc(X.lin || 'tu línea')) + '</h2><div class="gr">' + sg.map(x => carta(...x)).join('') + '</div><h2>Todos</h2>' : '') + (l.length ? t.length ? '<div class="gr">' + t.map(x => carta(x)).join('') + '</div>' : '<p>Ninguno disponible se llama así.</p>' : '<p>Leyendo los campeones…</p>'));
  } else if (ver === 'e') pon($('sg'), (s.banca.length ? '<h2>Cambiar por uno de la banca</h2><div class="gr">' + s.banca.map(x => carta(x)).join('') + '</div>' : '<p>La banca está vacía por ahora.</p>') + (s.dados > 0 ? '<button type="button" class="dado" data-h="dado"' + (ocup ? ' disabled' : '') + '>Relanzar (te ' + (s.dados === 1 ? 'queda 1' : 'quedan ' + s.dados) + ')</button>' : ''));
  else if (ver === 'q') pon($('sg'), equipoH(s));
  else if (ver === 'k') pintaAsp(s, c);
  else if (ver === 'd') pon($('sg'), esp ? '' : '<p>' + (PUEDE ? 'Trayendo el Draft de tu PC…' : 'Este navegador es muy viejo para enseñar el Draft. Actualízalo, o usa «Elegir» y «Build».') + '</p>');
  else pon($('sg'), esp && !vac ? '' : buildH(B, c, n));
  const m = !ya && marca && nom(marca); pon($('sb'), ya || !m && (!s.turno || ver === 'e') ? '' : '<div class="fijo">' + (!m ? '<button type="button" class="main fij' + (ban ? ' ban' : '') + '" data-v="e">' + (ban ? 'Elegir a quién banear' : 'Elegir campeón') + '</button>' : s.turno ? '<button type="button" class="main' + (ban ? ' ban' : '') + ' fij" data-h="fija"' + (ocup ? ' disabled' : '') + '>' + (ocup === 'fijar' ? 'Un momento…' : (ban ? 'Banear a ' : 'Bloquear a ') + esc(m)) + '</button>' : '<p>Tu equipo ve que quieres ' + esc(m) + '. El botón para bloquear sale en tu turno.</p>') + '</div>');
}
/* sin la copia de la PC, por lo menos la build que pondría */
function buildH(B, c, n) {
  const pu = X?.pu || {}, est = (k, t) => { const e = pu[k]; return '<button type="button" class="pz" data-p="' + k + '"' + (ocup || !B ? ' disabled' : '') + '><b>' + t + '</b><small class="' + (e === 'ok' ? 'si' : '') + '">' + (e === 'ok' ? 'Listo en LoL' : e === 'lleno' ? 'Sin espacio' : 'Tocar para poner') + '</small></button>'; };
  return '<section>' + (B ? '<div class="bu">' + (B.ru.length ? '<p>' + B.ru.map((u, i) => img(DD + 'img/' + u, i ? 30 : 44)).join('') + '</p>' : '') + '<p>' + B.hz.map(u => img(DD + X.v + '/img/spell/' + u, 36)).join('') + '</p><p>' + B.it.map(i => img(DD + X.v + '/img/item/' + i + '.png', 36)).join('') + '</p></div><button type="button" class="main" data-p="todo"' + (ocup ? ' disabled' : '') + '>' + (ocup === 'poner' ? 'Poniéndola…' : 'Poner todo en LoL') + '</button><div class="pzs">' + (B.ru.length ? est('runas', 'Runas') : '') + est('hechizos', 'Hechizos') + est('objetos', 'Objetos') + '</div>' : '<p>Buscando la mejor build de ' + esc(n) + '…</p>') + '</section>';
}
function traeSK(c) { if (SK === null && c) { SK = {de: c, l: null}; orden('aspectos').then(r => { if (r?.estado !== 'ok') throw 0; if (SK?.de === c) { SK.l = r.l.filter(x => x.c === c); pinta(); } }).catch(() => setTimeout(() => { if (SK && !SK.l) SK = null; }, 3e3)); } }
function pintaAsp(s, c) {
  traeSK(c); const sk = SK?.l || [], act = sk.find(x => x.id === s.sk || x.ch.some(y => y.id === s.sk));
  pon($('sg'), !SK?.l ? '<p>Leyendo tus aspectos…</p>' : sk.length < 2 ? '<p>Con este campeón solo tienes el aspecto original.</p>' : '<section><div class="sks">' + sk.map(x => '<button type="button" data-k="' + x.id + '" aria-pressed="' + (act?.id === x.id) + '"><img src="' + DD + 'img/champion/loading/' + esc(X?.dk || '') + '_' + x.id % 1000 + '.jpg" alt="" loading="lazy"><span>' + esc(x.n) + '</span></button>').join('') + '</div>' + (act?.ch.length ? '<div class="chs" role="group" aria-label="Colores">' + [{id: act.id, col: []}, ...act.ch].map((y, i) => '<button type="button" data-k="' + y.id + '" aria-pressed="' + (s.sk === y.id) + '" aria-label="' + (i ? 'Color ' + i : 'Color original') + '" style="--a:' + col(y.col[0]) + ';--b:' + col(y.col[1] || y.col[0]) + '"></button>').join('') + '</div>' : '') + '</section>');
}
const col = x => /^#[0-9a-f]{6}$/i.test(x || '') ? x : '#aeb8d6';

/* ---------- amigos ---------- */
const EST = {chat: 'En línea', dnd: 'Ocupado', away: 'Ausente', mobile: 'En el celular'}; let amT = 0;
const traeAm = async () => { try { const r = await orden('amigos'); if (r?.estado === 'ok') AM = r.l; } catch {} if (tab === 'a' && !chat) pinta(); }, traeCh = async () => { const de = chat; try { const r = await orden('chat', {id: de}); if (r?.estado === 'ok' && chat === de) { CH = r.l; pinta(); } } catch {} };
setInterval(() => { if (tab !== 'a' || document.hidden || !pc || E?.estado !== 'ok') return; if (chat) traeCh(); else if (++amT % 4 === 0) traeAm(); }, 3e3);
function pintaAm() { const v = $('v'); v.dataset.s = ''; if (!AM) return pon(v, nada('Leyendo tu lista de amigos…', '')); const l = AM.filter(x => x.e !== 'offline' || x.s), o = AM.length - l.length; pon(v, '<div class="cab"><h1>Amigos</h1></div>' + (l.length ? '<ul class="am">' + l.map(x => '<li><button type="button" data-a="' + esc(x.id) + '"><b>' + esc(x.n) + '</b><small class="' + esc(x.e) + '">' + (EST[x.e] || 'Desconectado') + '</small>' + (x.s ? '<i>' + (x.s === 1 ? '1 nuevo' : x.s + ' nuevos') + '</i>' : '') + '</button></li>').join('') + '</ul>' : '<p>No hay nadie conectado ahora.</p>') + (o ? '<p class="pie">' + (o === 1 ? 'Otro está desconectado.' : 'Otros ' + o + ' están desconectados.') + '</p>' : '')); }
function pintaChat() {
  const v = $('v'), a = AM?.find(x => x.id === chat); if (v.dataset.s !== chat || !$('cl')) { v.__h = ''; pon(v, '<div class="cab"><button type="button" data-h="atras" aria-label="Volver a Amigos">‹</button><h1>' + esc(a?.n || 'Mensajes') + '</h1></div><div id="cl" aria-live="polite"></div><form id="cf"><input id="cx" maxlength="500" placeholder="Escribe un mensaje" aria-label="Mensaje" autocomplete="off" enterkeyhint="send"><button class="main">Enviar</button></form>'); v.dataset.s = chat; }
  const e = $('cl'), h = !CH ? '<p>Leyendo…</p>' : CH.length ? CH.map(m => '<p class="' + (m.yo ? 'yo' : '') + '">' + esc(m.x) + '</p>').join('') : '<p class="vac">Todavía no hay mensajes de esta sesión de LoL.</p>'; if (e.__h !== h) { pon(e, h); e.scrollTop = e.scrollHeight; } $('cf').lastChild.disabled = !!ocup;
}

/* ---------- toques ---------- */
const LLENO = {lleno: 'LoL no tiene espacio para otra página de runas. Borra una en la PC.'};
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, s = E?.sel;
  if (d.tab) { tab = d.tab; chat = ''; $('v').dataset.s = ''; if (tab === 'a') traeAm(); pinta(); scrollTo(0, 0); }
  else if (d.h === 'acepta') haz('aceptar', {}, {tarde: 'Esa partida ya no está.'}); else if (d.h === 'rechaza') haz('rechazar', {}, {tarde: 'Esa partida ya no está.'});
  else if (d.h === 'prueba') { pita(); vibra([350, 150, 350]); di(ac?.state === 'running' ? 'Así va a sonar.' : 'Este navegador no deja sonar. Mira la pantalla.'); }
  else if (d.v) { ver = d.v; pinta(); const y = $('st').getBoundingClientRect().top; if (y < 60) scrollBy(0, y - 60); }
  else if (d.ct && s) haz('cambio', {t: d.ct, c: +d.ci, h: d.ch}, {tarde: 'Ese cambio ya no está disponible.', no: 'LoL no dejó hacer el cambio.'}, () => di({pedir: 'Pedido. Falta que acepte.', aceptar: 'Listo, cambiaron.', rechazar: 'Rechazado.', cancelar: 'Cancelado.'}[d.ch]));
  else if (d.h === 'dado') haz('relanzar', {});
  else if (d.h === 'aqui') { T?.fin(); red = 'no'; abre(); pinta(); } else if (d.h === 'avsi') prende();
  else if (d.h === 'avprueba') { const r = await haz('timbre', {e: avS.e}, {error: 'La PC no tiene este celular. Quita el aviso y ponlo otra vez.'}); if (r?.estado === 'ok') di('Apaga la pantalla ahora. Te llega en unos segundos.'); }
  else if (d.h === 'avno') { const s = avS; avS = null; T?.manda({k: 'av', s, quita: 1}); TI.apaga(); pantalla(); pinta(); }
  else if (d.h === 'olvida') { TI.apaga(); avS = null; T?.fin(); T = null; guarda(null); g = null; pinta(); }
  else if (d.h === 'atras') { chat = ''; CH = null; $('v').dataset.s = ''; traeAm(); pinta(); }
  else if (d.h === 'fija' && s) haz('fijar', {t: s.turno, c: marca}, {tarde: 'Tu turno ya pasó.', no: 'LoL no lo dejó: puede que ya esté elegido o baneado.'}, () => { q = ''; if ($('bus')) $('bus').value = ''; });
  else if (d.c && s) { if (s.aram && !s.cartas?.length) return haz('cambiar', {c: +d.c}, {error: 'Ya lo tomó otra persona.'}); marcaC(+d.c); }
  else if (d.p) { const r = await haz('poner', {que: d.p}, {}, () => {}); if (r?.estado === 'ok') { const m = ['runas', 'hechizos', 'objetos'].filter(k => r[k] && r[k] !== 'ok'); di(m.length ? LLENO[r.runas] || 'LoL no aceptó: ' + m.join(' y ') + '.' : d.p === 'todo' ? 'Build puesta en LoL.' : 'Listo en LoL.'); } }
  else if (d.k) haz('aspecto', {c: +d.k}, {no: 'LoL no dejó cambiar el aspecto.'}); else if (d.a) { chat = d.a; CH = null; traeCh(); pinta(); }
});
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.style.visibility = 'hidden'; }, true);
document.addEventListener('input', e => { if (e.target.id === 'bus') { q = e.target.value; pinta(); } });
document.addEventListener('submit', async e => { e.preventDefault(); const i = $('cx'), x = i.value.trim(), de = chat; if (!x || ocup) return; const r = await haz('escribe', {id: de, x}, {no: 'LoL no envió el mensaje. Prueba otra vez.'}); if (r?.estado === 'ok') { if ($('cx')) $('cx').value = ''; traeCh(); } });
pinta(); mira(); TI.hay().then(s => { avS = s; cuenta(); pinta(); }); abre(); usoP('mando');
