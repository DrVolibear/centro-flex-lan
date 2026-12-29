// El control de LoL en el celular (celular.html). Enseña lo que pasa en el LoL de la PC y manda lo que la persona toca. No guarda mensajes ni nombres: solo la llave de este celular.
import {ALL, pic} from './campeones.js?v=20261229c';
import {NUM} from './lol.js?v=20261229c';
import {tubo, azar} from './tunel.js?v=20261229c';
import {SERVIDOR} from './config.js?v=20261229c';
import {marca as usoP} from './uso.js?v=20261229c';
import {arte, interno} from './portada.js?v=20261229c';
import * as TI from './timbre.js?v=20261229c';
import {reflejo, PUEDE} from './espejo.js?v=20261229c';
import * as SO from './sonido.js?v=20261229c';
const $ = i => document.getElementById(i), esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';'), G = 'quinteto-mando', DD = 'https://ddragon.leagueoflegends.com/cdn/';
const guarda = v => { try { v ? localStorage.setItem(G, JSON.stringify(v)) : localStorage.removeItem(G); } catch {} }, nom = c => ALL[NUM.indexOf(+c)] || '', plano = t => t.normalize('NFD').replace(/[^a-z0-9]/gi, '').toLowerCase();
let bus = 0, g = null, T = null, red = 'no', pc = false, R = '', E = null, X = null, fin = 0, tab = 'p', q = '', marca = 0, ocup = '', aviso = '', LI = {}, SK = null, AM = null, CH = null, chat = '', borr = '', listo = false; const P = azar(12), esperan = new Map(); let num = 0, id = 0;
/* el aviso con la pantalla apagada. avS: el de este celular; avP: pasos para iPhone a la vista */
let avS = null, avP = false, avO = false, avK = null, siT = 0;
/* la selección: ver, la parte a la vista (d Draft, e Elegir, b Build, q Equipo, k Aspecto); eT, cuándo llegó lo último de la PC; vistos, los cambios que ya sonaron */
let ver = 'd', eT = 0, espT = 0, holaT = 0, vistos = new Set();
/* la sala: MD, los modos abiertos; eli, si está escogiendo modo; invi, si está invitando; LP, las líneas recién tocadas; pF, cuándo acaba la espera que pone LoL; vC, hasta dónde leyó el chat */
let MD = null, mdT = 0, eli = false, invi = false, LP = null, sigL = null, pF = 0, vC = {id: 0, o: 0};
const RF = reflejo({toca: tocaD, listo: () => { tinte(); pinta(); }}), hola = () => { holaT = Date.now(); return T?.manda({k: 'hola', z: PUEDE}); };

/* ---------- conexión ---------- */
const cod = location.hash.slice(1).split('.'); if (cod.length === 4 && cod[3] === 'i' && /^[a-z0-9]{20}$/.test(cod[0]) && /^[A-Za-z0-9]{40}$/.test(cod[1]) && /^[\w-]{43}$/.test(cod[2])) { g = {s: cod[0], t: cod[1], K: cod[2]}; guarda(g); } // iPhone: el ícono de inicio no comparte nada con Safari, así que trae su llave
else if (cod.length === 3 && /^[a-z0-9]{20}$/.test(cod[0]) && /^[A-Za-z0-9]{20,40}$/.test(cod[1]) && /^[\w-]{43}$/.test(cod[2])) { g = {s: cod[0], c: cod[1], K: cod[2]}; history.replaceState(null, '', location.pathname + location.search); }
else try { g = JSON.parse(localStorage.getItem(G)); } catch {}
function abre() {
  if (!g?.s || !g.K || !(g.t || g.c)) { g = null; return pinta(); }
  T = tubo({base: SERVIDOR, sala: g.s, ficha: () => g.t ? 'tel.' + g.t : 'cod.' + g.c, K: g.K, yo: 'tel', recibe: async m => {
    if (m.k === 'estado') { const s = E?.sel?.id, fj = E?.sel?.fijo; R = m.r; E = m.e; X = m.x; eT = Date.now(); fin = E.queda > 0 ? Date.now() + E.queda : 0; bus = E.lleva >= 0 ? Date.now() - E.lleva : 0; pF = E.pena?.queda > 0 ? Date.now() + E.pena.queda : 0; if (ocup !== 'lineas') LP = null; if (E.f !== 'Lobby') eli = invi = false; if (tab === 'c' && (!E.ch || E.sel && E.sel.id !== s)) { tab = 'p'; $('v').dataset.s = ''; } leido(); if (X?.mi?.c) mios(X.mi.c); if (E.sel?.id !== s) { LI = {}; SK = null; marca = 0; q = ''; ver = E.sel?.aram ? 'e' : E.sel?.fijo ? 'b' : 'd'; vistos.clear(); if (!E.sel) RF.olvida(); } else if (E.sel?.fijo && !fj && E.sel.aram) { if (ver === 'e') scrollTo(0, 0); } /* en ARAM, al bloquear es cuando se puede cambiar por los de la banca: la pantalla se queda ahí */
    else if (E.sel?.fijo && !fj && ver !== 'q') { if (ver !== 'b') scrollTo(0, 0); ver = 'b'; } if (E.sel) if (ocup !== 'marcar') marca = marcaL(); piden(); if (E.sel && PUEDE && m.z !== RF.va()) { clearTimeout(espT); espT = setTimeout(() => { if (E?.sel && pc && m.z > RF.va() && Date.now() - holaT > 2500) hola(); }, 1200); } if (SK && SK.de !== E.sel?.c) SK = null; suena(); nota(); /* un toque vale para una sola partida: lo primero que diga la PC lo usa o lo borra */ if (siT) { const v = hayPartida() && Date.now() - siT < 15e3; siT = 0; if (v) haz('aceptar', {}, {tarde: 'Esa partida ya no está.'}); } if (!hayPartida() && !E.sel?.turno) TI.limpia(); pinta(); }
    else if (m.k === 'esp') { if (!await RF.recibe(m) && m.i === m.de - 1 && Date.now() - holaT > 1500) hola(); }
    else if (m.k === 'resp' && m.p === P) { const f = esperan.get(m.id); esperan.delete(m.id); f?.(m.r); }
  }, aviso: j => { if (j.ev === 'timbre') { avK?.(j.k); avK = null; } if (j.ev === 'llave') { g = {s: g.s, K: g.K, t: j.k}; guarda(g); } if (j.ev === 'pc') { pc = j.on; if (pc) { hola(); cuenta(); } else { E = X = null; suena(); nota(); } pinta(); } },
  cambio: e => { red = e; if (e === 'fuera') { TI.apaga(); avS = null; } if (e !== 'si') { pc = false; E = X = null; suena(); nota(); } if (e === 'fuera') { guarda(null); g = null; } pinta(); }});
}
const orden = (op, d = {}) => new Promise((ok, no) => { const i = ++id; esperan.set(i, ok); setTimeout(() => { if (esperan.delete(i)) no(Error('tarde')); }, ['poner', 'escribe', 'chat', 'amigos', 'modo', 'modos', 'buscar', 'otra', 'invita', 'sonido'].includes(op) ? 14e3 : 6e3); T.manda({k: 'orden', p: P, r: R, n: ++num, id: i, op, d}).then(x => { if (!x) { esperan.delete(i); no(Error('red')); } }); });
/* si la PC se queda callada en plena selección, la conexión está muerta aunque parezca viva: se abre otra. La app manda algo cada tres segundos desde la 6.1 */
setInterval(() => { if (E?.sel?.eq && pc && !document.hidden && Date.now() - eT > 1e4) { eT = Date.now(); T?.renueva(); } }, 2e3);
document.addEventListener('visibilitychange', () => { if (document.hidden || !pc || red !== 'si') return; const de = eT; hola(); setTimeout(() => { if (eT === de && !document.hidden && red === 'si' && pc) T?.renueva(); }, 2500); });
/* le dice a la PC si este celular quiere el aviso y si ya está viendo esta página */
const cuenta = () => { if (avS && pc) T?.manda({k: 'av', s: avS, ve: !document.hidden}); }; setInterval(() => { if (!document.hidden) cuenta(); }, 25e3);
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
/* aceptar no espera a otra orden: la partida se va en segundos. Si justo se cortó, se acepta en cuanto vuelva la conexión */
const YA = o => o === 'aceptar' || o === 'rechazar';
async function haz(op, d, MAL, bien) { if (ocup && (!YA(op) || YA(ocup))) return null; ocup = op; pinta(); let r = null; try { r = await orden(op, d); } catch (x) { r = {estado: x.message === 'red' ? 'red' : 'tarde2'}; } if (ocup === op) ocup = ''; const e = r?.estado; if (e === 'ok') bien?.(r); else if (op === 'aceptar' && e === 'red') { siT = Date.now(); T?.renueva(); di('Reconectando para aceptar…'); } else di({red: 'Se cortó la conexión. Prueba otra vez.', tarde2: 'La PC no contestó. Revisa si se hizo antes de repetir.', 'sin-cliente': 'LoL está cerrado en la PC.', despacio: 'Vas muy rápido. Espera unos segundos.', ...MAL}[e] || 'LoL no lo aceptó. Prueba otra vez.'); pinta(); return r; }

/* ---------- aviso de partida encontrada ---------- */
let ac = null, tono = 0, luz = null; const pita = () => { if (ac?.state !== 'running') return; const t = ac.currentTime; [[660, 0], [880, .16], [1175, .32]].forEach(([f, d]) => { const o = ac.createOscillator(), v = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; v.gain.setValueAtTime(0, t + d); v.gain.linearRampToValueAtTime(.5, t + d + .02); v.gain.exponentialRampToValueAtTime(.001, t + d + .3); o.connect(v).connect(ac.destination); o.start(t + d); o.stop(t + d + .32); }); };
const vibra = l => { try { navigator.vibrate?.(l); } catch {} };
const hayPartida = () => E?.f === 'ReadyCheck' && E.va === 'InProgress' && E.yo === 'None';
/* vibra hasta que se conteste. Suena como en LoL si sus sonidos ya están en este celular; si no, el aviso de Quinteto. Con los avisos en silencio, solo vibra */
function suena() { const si = hayPartida(); if (si && !tono) { let i = 0, lol = false; const f = async () => { vibra([350, 150, 350]); if (!SO.A.e) return; if (i++ % 4 === 0) lol = await SO.golpe('hay'); if (!lol && tono) pita(); }; tono = setInterval(f, 1500); f(); } else if (!si && tono) { clearInterval(tono); tono = 0; vibra(0); SO.calla(); } pantalla(); }
let qU = 0; function nota() { if (E?.sala?.q) qU = E.sala.q; for (const n of SO.mira(E, qU)) if (n !== 'hay') SO.golpe(n); }
/* el panel de sonido: se abre desde arriba, en cualquier pantalla */
let sonO = false; const sonI = () => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-5v16l-5-5H3z"/>' + (SO.A.e || SO.A.m ? '<path class="on" d="M15.5 8.5a5 5 0 010 7M18 5.5a9 9 0 010 13"/>' : '<path class="on" d="M16 9l6 6M22 9l-6 6"/>') + '</svg>';
const sonT = () => { const p = SO.P; return p.mal === 'ogg' ? 'Este navegador no puede tocar los sonidos de LoL. Al encontrar partida suena el aviso de Quinteto.' : !pc || !E ? 'Llegan de tu LoL cuando la PC está conectada.' : p.mal === 'vieja' ? 'Para oír los sonidos de LoL, actualiza Quinteto en tu PC a la 6.4. Mientras, suena el aviso de Quinteto.' : !(SO.A.e || SO.A.m) ? 'En silencio. Al encontrar partida, solo vibra.' : p.van < p.de ? 'Trayendo los sonidos de tu LoL: van ' + p.van + ' de ' + p.de + '. Es una sola vez, y conviene hacerlo con wifi.' : 'Son los de tu propio LoL. Ya están guardados en este celular.'; };
function pintaSon() { const b = $('son'), e = $('sonp'); b.hidden = !g; pon(b, sonI()); b.setAttribute('aria-expanded', sonO); e.hidden = !sonO || !g; if (e.hidden) return; const sw = (k, t, x) => '<button type="button" class="sw" role="switch" data-son="' + k + '" aria-checked="' + !!SO.A[k] + '"><span><b>' + t + '</b><small>' + x + '</small></span><i aria-hidden="true"></i></button>'; if (!$('sonv')) e.innerHTML = '<div id="sons"></div><label id="sonl">Volumen<input id="sonv" type="range" min="0" max="100" value="' + Math.round(SO.A.v * 100) + '"></label><p id="sonx" role="status"></p><button type="button" data-h="prueba">Probar</button>'; pon($('sons'), sw('m', 'Música', 'En la cola y en la selección') + sw('e', 'Avisos', 'Partida encontrada, tu turno y al bloquear')); $('sonx').textContent = sonT(); }
SO.arranca({pide: d => orden('sonido', d), avisa: () => pintaSon()}); document.addEventListener('input', e => { if (e.target.id === 'sonv') SO.ajusta('v', e.target.value / 100); });
document.addEventListener('click', e => { const s = e.target.closest?.('[data-son]'); if (s) { SO.ajusta(s.dataset.son, SO.A[s.dataset.son] ? 0 : 1); if (!SO.A.e) SO.calla(); return pintaSon(); } if (e.target.closest?.('#son')) { sonO = !sonO; return pintaSon(); } if (sonO && !e.target.closest?.('#sonp')) { sonO = false; pintaSon(); } });
/* la pantalla no se apaga mientras busca partida o elige: si se apaga, el celular corta la conexión */
async function pantalla() { const si = !document.hidden && (avS ? ['ReadyCheck', 'ChampSelect'] : ['Lobby', 'Matchmaking', 'ReadyCheck', 'ChampSelect']).includes(E?.f); try { if (si && !luz) { luz = await navigator.wakeLock?.request('screen') || null; luz?.addEventListener('release', () => luz = null); } else if (!si && luz) { await luz.release(); luz = null; } } catch {} }
document.addEventListener('visibilitychange', () => { pantalla(); cuenta(); if (!document.hidden) { mira(); leido(); pinta(); } });
const mira = async () => { siT = await TI.tocado() || siT; if (siT && hayPartida()) { siT = 0; haz('aceptar', {}, {tarde: 'Esa partida ya no está.'}); } }; navigator.serviceWorker?.addEventListener('message', e => { if (e.data === 'toco') mira(); });
 for (const t of ['pointerdown', 'pointerup']) addEventListener(t, () => { try { ac ??= new AudioContext(); ac.resume(); } catch {} SO.despierta(); });

/* los colores del tema que tiene Quinteto en la PC también visten el celular; se guardan para la próxima vez */
const TONO = ['--bg', '--card', '--line', '--ink', '--soft', '--gold', '--gold2', '--vio', '--blue', '--red', '--x1a2450', '--x141c44', '--x56639c'], TK = 'quinteto-mando-tono'; let tonoS = '';
function viste(o) { for (const k of TONO) if (/^#[0-9a-f]{3,8}$/i.test(o?.[k] || '')) document.documentElement.style.setProperty(k, o[k]); const m = document.querySelector('meta[name=theme-color]'); if (o?.['--bg']) m.content = o['--bg']; }
function tinte() { const d = RF.doc(); if (!d?.styleSheets.length) return; const c = d.defaultView.getComputedStyle(d.documentElement), o = Object.fromEntries(TONO.map(k => [k, c.getPropertyValue(k).trim()])), t = JSON.stringify(o); if (!o['--bg'] || t === tonoS) return; tonoS = t; viste(o); try { localStorage.setItem(TK, t); } catch {} }
try { viste(JSON.parse(localStorage.getItem(TK))); } catch {}
/* ---------- dibujo ---------- */
const pon = (e, h) => { if (e.__h !== h) { e.__h = h; e.innerHTML = h; } }, img = (u, s, n = '') => '<img src="' + esc(u) + '" width="' + s + '" height="' + s + '" alt="' + esc(n) + '">';
const LIN = {S: 's', A: 'a', B: 'b'}, letra = t => t ? '<i class="le ' + (t === 'S+' ? 'sp' : LIN[t] || '') + '">' + esc(t) + '</i>' : '';
const ORL = ['S+', 'S', 'A', 'B', 'C', 'D'], porLe = l => [...l].sort((a, b) => ORL.indexOf(X?.le?.[a] || 'D') - ORL.indexOf(X?.le?.[b] || 'D'));
const carta = (c, t, m = marca) => { const n = nom(c); return n ? '<button type="button" class="ca" data-c="' + c + '" aria-pressed="' + (+m === +c) + '">' + pic(n, 72) + letra(t) + '<span>' + esc(n) + '</span></button>' : ''; };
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
const escena = (m, t, x, b = '', mas = '', dentro = '') => '<div class="esce">' + insignia(m, dentro ? dentro : m === 'busca' && bus ? '<b id="busS" role="timer" aria-label="Tiempo buscando"></b>' : '') + '<h1>' + t + '</h1><p>' + x + '</p>' + mas + (b ? '<div class="ac">' + b + '</div>' : '') + '</div>';
const nada = (t, x, b = '', va = '') => '<div class="nada">' + cielo(va) + '<h1>' + t + '</h1><p>' + x + '</p>' + (b ? '<div class="ac">' + b + '</div>' : '') + '</div>';
function pinta() {
  $('red').textContent = !g ? 'Sin conectar' : red === 'otra' ? 'Abierto en otra pestaña' : red !== 'si' ? 'Conectando…' : !pc ? 'Tu PC no está conectada' : E?.sel ? faseT(E.sel) : 'Conectado a tu PC'; document.body.classList.toggle('sel', !!(pc && E?.sel && tab === 'p')); $('red').className = pc && red === 'si' ? 'si' : '';
  const v = $('v'), lol = pc && E && E.estado === 'ok'; $('tabs').hidden = !lol; for (const b of $('tabs').children) b.setAttribute('aria-pressed', b.dataset.tab === tab); $('tabs').children[1].hidden = !E?.ch; $('tcT').textContent = E?.sel ? 'Equipo' : 'Sala'; const nu = nuevos(); $('tcN').hidden = !nu; $('tcN').textContent = nu > 9 ? '9+' : nu; $('tcN').title = nu + (nu === 1 ? ' mensaje nuevo' : ' mensajes nuevos');
  if (!hayPartida()) $('lis').hidden = true; else pintaLis();
  pintaSon(); fondo(!!(pc && E?.estado === 'ok' && !E.sel && tab === 'p' && !enModos() && !invi));
  if (!g) return pon(v, nada('Conecta este celular', 'En tu PC abre Quinteto, entra a Cuenta y toca «LoL desde tu celular». Sale un código: léelo con la cámara de este teléfono.') + '<p class="pie">El código sirve una sola vez. Si ya lo usaste o venció, pide otro en la PC.</p>');
  if (red === 'otra') return pon(v, nada('El control está abierto en otra pestaña', 'Usa esa, o sigue en esta.', '<button type="button" class="main" data-h="aqui">Usar esta</button>'));
  if (red !== 'si') return pon(v, nada('Conectando…', 'Si tarda, revisa el internet de este celular.')); if (!pc) return pon(v, nada('Abre Quinteto en tu PC', 'Tiene que estar abierta para que esto funcione. Se conecta sola.', '<button type="button" data-h="olvida">Desconectar este celular</button>'));
  if (!E) return pon(v, nada('Leyendo LoL…', '')); if (E.estado !== 'ok') return pon(v, nada('LoL está cerrado', 'Ábrelo en tu PC y entra a tu cuenta.'));
  if (tab === 'c' && E.ch) return pintaCS(v); if (tab === 'a') return chat ? pintaChat() : pintaAm(); if (v.dataset.s === 'cs') v.dataset.s = ''; if (E.sel) return pintaSel(v);
  if (E.k >= 2 && (SUELTO.includes(E.f) || E.f === 'Lobby' && E.sala)) return pintaCola(v);
  const f = E.f, prueba = avB() + (avS ? '' : '<button type="button" data-h="prueba">Probar el sonido</button>');
  const como = avS ? 'Puedes apagar la pantalla: te llega una notificación.' : 'Deja esta página abierta. Suena, vibra y sale el botón para aceptar.';
  pon(v, f === 'InProgress' || f === 'GameStart' || f === 'Reconnect' ? escena('listo', 'Tu partida ya empezó', 'Hora de volver a la PC.')
    : f === 'ReadyCheck' ? escena('listo', E.yo === 'Declined' ? 'Rechazaste la partida' : E.yo === 'Accepted' ? 'Aceptaste' : 'Partida encontrada', E.yo === 'Declined' ? 'Para jugar, vuelve a buscar partida.' : 'Faltan los demás. Si alguien no acepta, la búsqueda sigue sola.', '', E.yo === 'Accepted' ? metaH() : '')
    : f === 'Matchmaking' ? pF && E.pena?.t === 'baja' ? escena('busca', 'Cola de baja prioridad', penaT(E.pena), cancB, '', '<b id="penS" role="timer" aria-label="Tiempo que falta"></b>') : escena('busca', 'Buscando partida', modoT() + como, cancB + avB().replace(' class="main"', ''), metaH())
    : escena('listo', f === 'Lobby' ? 'Estás en la sala' : 'Todo listo', (avS ? 'Cuando LoL encuentre partida te llega una notificación, aunque la pantalla esté apagada.' : 'Cuando LoL encuentre partida, aquí sale el botón para aceptarla.') + (E.k >= 2 ? '' : ' Para buscar partida y escoger el modo desde aquí, actualiza Quinteto en tu PC.'), prueba)); reloj();
}
/* el botón va abajo, donde llega el pulgar; arriba, tu campeón y el reloj de cinco gemas */
function pintaLis() { const e = $('lis'); e.hidden = false; fondo(true); pon(e, '<span class="ray" aria-hidden="true"></span>' + insignia('hay', '<b id="lisS" role="timer" aria-label="Segundos para aceptar"></b>') + '<h1 id="lisT">Partida encontrada</h1><div class="ac"><span class="bri"><button type="button" class="acepta" data-h="acepta"' + (YA(ocup) ? ' disabled' : '') + '>' + (ocup === 'aceptar' ? 'Aceptando…' : 'Aceptar') + '</button></span><button type="button" class="rec" data-h="rechaza"' + (YA(ocup) ? ' disabled' : '') + '>Rechazar</button></div>'); reloj(); }
let rjK = '', rjT = 0;
function reloj() { const s = Math.max(0, (fin - Date.now()) / 1000), b = $('lisS'), c = $('selS'), q = $('rjA'), z = $('busS');
  if (b) { const p = Math.min(100, s / 12 * 100), e = b.parentNode; b.textContent = s > 0 ? Math.ceil(s) : ''; e.querySelector('.pt').style.strokeDasharray = p + ' 100'; e.querySelectorAll('.ge').forEach((x, i) => x.classList.toggle('no', p <= i * 20)); e.classList.toggle('ya', s < 4); }
  if (z && bus) z.textContent = mmss((Date.now() - bus) / 1000); const pe = $('penS'); if (pe) pe.textContent = mmss(Math.ceil((pF - Date.now()) / 1000));
  $('rj').hidden = !E?.sel || !pc || !fin; c.textContent = Math.ceil(s); $('rj').className = s < 8 ? 'ya' : ''; const k = E?.sel ? E.sel.id + E.sel.fase + E.sel.turno : ''; if (k !== rjK || s > rjT + 1) { rjK = k; rjT = s; } q.style.strokeDasharray = Math.min(100, s / (rjT || 1) * 100) + ' 100'; }
setInterval(reloj, 250); addEventListener('scroll', () => document.body.classList.toggle('baj', scrollY > 16), {passive: true});

/* ---------- modos, sala y cola ---------- */
const mmss = t => { t = Math.max(0, Math.floor(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }, junta = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' y ' + l.at(-1);
/* fuera de sala y de partida: se escoge modo. SUELTO incluye el final de una partida */
const FINAL = ['WaitingForStats', 'PreEndOfGame', 'EndOfGame'], SUELTO = ['None', ...FINAL], enModos = () => E?.k >= 2 && (SUELTO.includes(E.f) || E.f === 'Lobby' && eli);
/* nombre, explicación, campeón de la foto y grupo. Los que no están aquí salen con el nombre que les pone LoL */
const MODO = {420: ['SoloQ', 'Sube de rango, solo o en dúo', 'Yasuo', 0], 440: ['Flex', 'Sube de rango con tu equipo', 'Garen', 0], 710: ['Clasificatorias de 5', 'Los cinco del mismo equipo', 'Azir', 0], 400: ['Reclutamiento', 'Normal, con baneos y líneas', 'Ahri', 1], 480: ['Partida casual', 'Más corta y sin baneos', 'Teemo', 1], 450: ['ARAM', 'Un carril, campeones al azar', 'Braum', 2], 2400: ['ARAM: Caos', 'ARAM con aumentos', 'Jinx', 2], 1750: ['', 'Combates por rondas', 'Sett', 2]}, GRU = ['Clasificatorias', 'Normales', 'Otros modos'];
const nomM = q => MODO[q]?.[0] || MD?.find?.(x => x.q === q)?.n || (q === 1750 ? 'Arena' : 'Tu sala'), modoT = () => { const e = E.cola?.est; return esc([E.sala ? nomM(E.sala.q) : '', e > 0 ? 'LoL calcula ' + mmss(e) : ''].filter(Boolean).join('. ')) + (E.sala || e > 0 ? '. ' : ''); };
function traeM() { if (MD === 0 || MD && Date.now() - mdT < 3e5) return; const era = MD; MD = MD || 0; mdT = Date.now(); orden('modos').then(r => { if (r?.estado !== 'ok') throw 0; MD = r.l; pinta(); }).catch(() => { MD = era; mdT = 0; if (!era) setTimeout(pinta, 3e3); }); }
const cancB = '<button type="button" class="canc" data-h="cancela">Cancelar búsqueda</button>';
/* lo mismo que avisa LoL: a quién hace esperar, por qué y cuánto */
const QUEPASA = [[/SIZE/, 'no se puede con esta cantidad de personas'], [/LEVEL/, 'a alguien de la sala le falta nivel'], [/DIVISION|MMR|TIER|RANK/, 'los rangos de la sala no lo permiten'], [/CHAMPION/, 'a alguien de la sala le faltan campeones'], [/DISABLED|UNAVAILABLE/, 'ese modo está cerrado ahora']];
const penaT = p => { const q = [...p.yo ? ['ti'] : [], ...p.n || []].map(esc), a = q.length === 1 && p.yo ? 'te hace' : q.length ? 'hace' : 'los hace', b = q.length === 1 && p.yo ? '' : q.length ? ' a ' + junta(q) : ''; return p.t === 'baja' ? 'LoL ' + a + ' esperar' + b + ' antes de buscar, por salir de partidas o quedarse ausente. ' + (pF ? 'Cuando el reloj llegue a cero, la búsqueda empieza sola. Si cancelas, la espera vuelve a empezar.' : 'Son ' + mmss(p.total) + ' cada vez que buscas.') : p.t === 'espera' ? 'LoL ' + a + ' esperar' + b + (/DODG/.test(p.por) ? ', por salir de una selección.' : ', por una penalización.') : 'Motivo: ' + (QUEPASA.find(x => x[0].test(p.por))?.[1] || 'LoL no lo explica. Míralo en la PC') + '.'; };
const penaH = p => !p || p.t === 'espera' && !pF ? '' : '<div class="pen" role="status">' + (p.t === 'espera' ? '<b id="penS" role="timer" aria-label="Tiempo que falta"></b>' : '') + '<div><h2>' + (p.t === 'baja' ? 'Cola de baja prioridad' : p.t === 'espera' ? 'Todavía no se puede buscar' : 'LoL no deja buscar') + '</h2><p>' + penaT(p) + '</p></div></div>';
const LINS = ['top', 'jungle', 'middle', 'bottom', 'utility', 'fill'], nL = r => r === 'fill' ? 'Cualquiera' : LN[r] || '';
const lineasL = () => LP || [E.sala.a, E.sala.b].filter(Boolean), listaL = l => l[0] === 'fill' || l.length === 2;
/* se tocan en orden: la primera es la que más quieres. Tocar una puesta la quita */
function tocaL(r) { let l = [...lineasL()]; if (l.includes(r)) l = l.filter(x => x !== r); else if (l[0] === 'fill') l = [r, 'fill']; else if (l.length < 2) l.push(r); else l[1] = r; if (l[0] === 'fill') l = ['fill']; ponL(l); }
async function ponL(l) { LP = l; pinta(); if (!l.length) return; if (ocup === 'lineas') { sigL = l; return; } const r = await haz('lineas', {t: l[0], h: l[1] || ''}, {tarde: 'Ya no estás en la sala.', no: 'LoL no dejó cambiar tus líneas.'}), s = sigL; sigL = null; if (s) return ponL(s); if (r?.estado !== 'ok') { LP = null; pinta(); } }
function pintaCola(v) {
  const s = E.sala; traeM();
  if (enModos()) return pon(v, '<div class="cab"><h1>¿Qué quieres jugar?</h1>' + (eli ? '<button type="button" data-h="noeli" aria-label="Volver a la sala">‹</button>' : '') + '</div>' + (FINAL.includes(E.f) ? '<button type="button" class="main otra" data-h="otra"' + (ocup ? ' disabled' : '') + '>Volver a la sala</button>' : '') + (!MD ? '<p>Leyendo los modos abiertos…</p>' : GRU.map((g, i) => { const l = MD.filter(x => (MODO[x.q]?.[3] ?? 2) === i); return l.length ? '<h2>' + g + '</h2><div class="mos">' + l.map(x => { const m = MODO[x.q] || ['', '', 'Ryze']; return '<button type="button" data-q="' + x.q + '"' + (s?.q === x.q ? ' aria-current="true"' : '') + (ocup ? ' disabled' : '') + ' style="--u:url(' + esc(arte(m[2])) + ')"><b>' + esc(m[0] || x.n) + '</b><small>' + (ocup === 'modo' && queM === x.q ? 'Abriendo…' : esc(m[1])) + '</small></button>'; }).join('') + '</div>' : ''; }).join('')) + '<div class="ac2">' + avB().replace(' class="main"', '') + '</div>');
  if (invi) return pintaInv(v, s);
  const l = lineasL(), falta = s.pos && !listaL(l), p = E.pena, no = p?.t === 'espera' && pF, solo = s.m.length < 2;
  pon(v, '<div class="sa"><div class="sat"><div><h1>' + esc(s.perso ? 'Partida personalizada' : nomM(s.q)) + '</h1><p>' + (solo ? 'Solo tú en la sala.' : 'Son ' + s.m.length + ' en la sala.') + '</p></div>' + (s.lid || solo ? '<button type="button" data-h="eli">Cambiar modo</button>' : '') + '</div>'
    + penaH(p) + (solo ? '' : '<ul class="gen">' + s.m.map(m => '<li class="' + (m.yo ? 'yo' : '') + '"><b>' + esc(m.yo ? 'Tú' : m.n || 'Invitado') + '</b><small>' + (s.pos ? m.a ? [m.a, m.b].filter(Boolean).map((r, i) => i && r === 'fill' ? 'cualquiera' : nL(r)).join(' o ') : 'Sin línea' : '') + '</small>' + (m.lid ? '<i>Lleva la sala</i>' : '') + '</li>').join('') + '</ul>')
    + (libres(s) ? enviadas(s).map(x => '<p class="env"><b>' + esc(x.n || 'Tu amigo') + '</b><small>Invitación enviada</small></p>').join('') + '<button type="button" class="invb" data-h="invi"><b>Invitar amigos</b><small>' + (libres(s) === 1 ? 'Queda 1 lugar' : 'Quedan ' + libres(s) + ' lugares') + '</small></button>' : '')
    + (s.pos ? '<h2 id="lnT">' + (l.length && !falta ? 'Tus líneas' : l.length ? 'Falta tu segunda línea' : 'Elige dos líneas') + '</h2><div class="lns" role="group" aria-labelledby="lnT">' + LINS.map(r => { const i = l.indexOf(r); return '<button type="button" data-ln="' + r + '" aria-pressed="' + (i >= 0) + '">' + nL(r) + (i >= 0 ? '<i>' + (i + 1) + '.ª</i>' : '') + '</button>'; }).join('') + '</div>' : '')
    + (s.q === 480 ? '<h2>Tus campeones</h2>' + (s.sl.length ? '<div class="cas">' + s.sl.map(x => '<span>' + pic(nom(x.c), 44) + '<b>' + esc(nom(x.c)) + '</b><small>' + nL(x.r) + '</small></span>').join('') + '</div><p class="pie">LoL guarda los últimos que pusiste. Se cambian en la PC.</p>' : '<p>En este modo se eligen antes de buscar, en la PC.</p>') : '')
    + '<div class="ac2">' + avB().replace(' class="main"', '') + '<button type="button" class="sinb" data-h="salir"' + (ocup ? ' disabled' : '') + '>Salir de la sala</button></div>'
    + '<div class="fijo">' + (s.perso ? '<p>Esta partida se empieza desde la PC.</p>' : s.lid ? '<button type="button" class="main fij" data-h="busca"' + (ocup || falta || no ? ' disabled' : '') + '>' + (ocup === 'buscar' ? 'Un momento…' : falta ? 'Primero elige tus líneas' : 'Buscar partida') + '</button>' : '<p>Solo ' + esc(s.m.find(m => m.lid)?.n || 'quien creó la sala') + ' puede buscar partida.</p>') + '</div></div>'); reloj();
}
let queM = 0;
/* ---------- invitar amigos ---------- */
/* env: los recién invitados, mientras LoL lo confirma */
const env = new Map(), libres = s => E.k >= 3 && s.inv && !s.perso ? Math.max(0, s.max - s.m.length) : 0, enviadas = s => (s.ip || []).filter(x => x.e === 'Pending' && !s.m.some(m => m.id && m.id === x.id));
const JUEGO = [[/^inGame|^tutorial/, 'En partida'], [/^championSelect|^teamSelect/, 'Eligiendo campeón'], [/^inQueue/, 'Buscando partida'], [/^hosting/, 'En una sala'], [/^spectating/, 'Viendo una partida']], esta = x => (x.e === 'dnd' || x.e === 'chat') && JUEGO.find(j => j[0].test(x.g || ''))?.[1] || EST[x.e] || 'Desconectado';
function pintaInv(v, s) {
  const l = (AM || []).filter(x => x.inv), hay = libres(s), fuera = (AM || []).length - l.length;
  pon(v, '<div class="cab"><button type="button" data-h="noinvi" aria-label="Volver a la sala">‹</button><h1>Invitar amigos</h1></div><p>' + esc(nomM(s.q)) + '. ' + (hay ? hay === 1 ? 'Queda 1 lugar.' : 'Quedan ' + hay + ' lugares.' : s.inv ? 'La sala está llena.' : 'Solo quien lleva la sala puede invitar.') + '</p>'
    + (!AM ? '<p>Leyendo tu lista de amigos…</p>' : l.length ? '<ul class="inv">' + l.map(x => { const d = s.m.some(m => m.id === x.id), i = s.ip?.find(y => y.id === x.id)?.e, p = !d && (i === 'Pending' || Date.now() - (env.get(x.id) || 0) < 4e3);
      return '<li><div><b>' + esc(x.n) + '</b><small class="' + esc(x.e) + '">' + (i === 'Declined' && !p && !d ? 'Rechazó la invitación' : esta(x)) + '</small></div>' + (d ? '<i>En la sala</i>' : p ? '<i>Invitado</i>' : hay ? '<button type="button" data-inv="' + esc(x.id) + '"' + (ocup ? ' disabled' : '') + ' aria-label="Invitar a ' + esc(x.n) + '">' + (ocup === 'invita' && aQ === x.id ? 'Un momento…' : i === 'Declined' ? 'Otra vez' : 'Invitar') + '</button>' : '') + '</li>'; }).join('') + '</ul>' : '<p>Ninguno de tus amigos tiene LoL abierto en la PC ahora.</p>')
    + (AM && fuera ? '<p class="pie">Solo salen los que tienen LoL abierto en la PC.</p>' : ''));
}
let aQ = '';
/* ---------- el chat de la sala y el del equipo ---------- */
const nuevos = () => E?.ch ? Math.max(0, E.ch.o - (vC.id === E.ch.id ? vC.o : 0)) : 0; function leido() { if (tab === 'c' && E?.ch && !document.hidden) vC = {id: E.ch.id, o: E.ch.o}; }
function pintaCS(v) {
  const c = E.ch, s = E.sel, k = 'cs'; if (v.dataset.s !== k || !$('cl')) { v.__h = ''; pon(v, '<div class="cab"><h1 id="csT"></h1></div><div id="csV"></div><div id="cl" aria-live="polite"></div><form id="cf"><input id="cx" maxlength="500" placeholder="Escribe un mensaje" aria-label="Mensaje" autocomplete="off" enterkeyhint="send"><button class="main">Enviar</button></form>'); v.dataset.s = k; }
  pon($('csT'), s ? 'Chat de tu equipo' : 'Chat de la sala'); pon($('csV'), s?.turno && !s.fijo ? '<button type="button" class="main tur" data-tab="p">' + faseT(s) + '. Ir al Draft</button>' : '');
  let de = ''; const e = $('cl'), abajo = e.scrollHeight - e.scrollTop - e.clientHeight < 60, h = c.l.length ? c.l.map(m => { const q = m.yo ? '' : m.n || (s ? nomQ(deQ(m.i)) : 'Tu compañero'), b = q && q !== de ? '<b>' + esc(q) + '</b>' : ''; de = q; return '<p class="' + (m.yo ? 'yo' : '') + '">' + b + esc(m.x) + '</p>'; }).join('') : '<p class="vac">' + (s ? 'Todavía nadie escribió.' : E.sala?.m.length > 1 ? 'Todavía nadie escribió en la sala.' : 'Estás a solas en la sala. Cuando entre alguien, le escribes aquí.') + '</p>';
  if (e.__h !== h) { const era = e.__h; pon(e, h); if (abajo || !era) e.scrollTop = e.scrollHeight; } $('cf').lastChild.disabled = !!ocup;
}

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
  if (d.arc && s.aram) { const c = NUM[ALL.indexOf(d.arc)]; if (c && c !== s.c && (s.cartas?.includes(c) || s.banca.includes(c))) return tomaC(c); }
  if (d.pk || d.vb) { const c = NUM[ALL.indexOf(d.c || d.vb)], ban = s.turno === 'ban'; if (d.vb ? !ban : ban) return di(ban ? 'Ahora te toca banear.' : 'Se banea en tu turno.'); if (s.fijo) return di('Ya bloqueaste campeón. Para cambiarlo, pídeselo a un compañero en «Equipo».'); if (d.pk && s.r && NR[+d.pk] !== s.r) return di('Ese es para otra línea. Toca la tuya para ver tus opciones.'); if (c) marcaC(c); return; }
  b.style.opacity = '.5'; const f = () => { b.style.opacity = ''; }; haz('toca', v === undefined ? {z} : {z, v}, {viejo: 'El Draft cambió. Toca otra vez.', tarde: 'La selección ya terminó.'}).then(f, f);
}
/* se puede tocar otro campeón sin esperar la respuesta del anterior: vale el último. Si LoL no lo acepta, vuelve a lo que tiene LoL */
const NOP = {baneado: 'Ese campeón ya está baneado.', elegido: 'Ese campeón ya lo eligió otra persona.', 'lo-quieren': 'Un compañero quiere jugar ese campeón y LoL no deja banearlo.', 'no-tienes': 'LoL no te deja usar ese campeón: puede que no lo tengas en esta cuenta.', no: 'LoL no lo dejó. Prueba otra vez o hazlo en la PC.'};
let sigueM = 0; const marcaL = () => E?.sel ? E.sel.turno ? E.sel.marca : E.sel.quiere || 0 : 0;
async function marcaC(c) { marca = c; vibra(15); if (ocup === 'marcar') { sigueM = c; return pinta(); } const r = await haz('marcar', {t: E.sel.turno || 'pick', c}, {tarde: 'Tu turno ya pasó.', ...NOP}), s = sigueM; sigueM = 0; if (s && s !== c && E?.sel && !E.sel.fijo) return marcaC(s); if (r?.estado !== 'ok') { marca = marcaL(); pinta(); } }
/* ARAM: antes de bloquear se marca una de las cartas; después se cambia por uno de la banca, las veces que se quiera mientras quede tiempo */
function tomaC(c) { const s = E.sel; if (s.cartas?.length && !s.fijo) { if (s.cartas.includes(c)) marcaC(c); else di('Primero elige una de tus cartas. Después puedes cambiarla por uno de la banca.'); return; } vibra(15); toma = c; haz('cambiar', {c}, {error: 'No se pudo: puede que ya lo tomara otra persona.'}, () => di('Ahora llevas a ' + nom(c) + '.')).finally(() => { toma = 0; pinta(); }); }
let toma = 0; const faseT = s => s.turno === 'ban' ? 'Te toca banear' : s.turno === 'pick' ? 'Te toca elegir' : s.fijo ? 'Campeón listo' : 'Espera tu turno';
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
  const L = [['d', 'Draft'], ...ya && !s.aram ? [] : [['e', s.aram && ya ? 'Cambiar' : 'Elegir']], ...c ? [['b', 'Build']] : [], ...me ? [['q', 'Equipo']] : [], ...c && ya ? [['k', 'Aspecto']] : []]; if (!L.some(x => x[0] === ver)) ver = ya && c ? 'b' : 'd';
  pon($('st'), L.map(([k, t]) => '<button type="button" data-v="' + k + '" aria-pressed="' + (ver === k) + '">' + t + '</button>').join(''));
  /* la copia del Draft y de la build */
  const esp = (ver === 'd' || ver === 'b') && RF.hay(); if (esp) RF.en($('se'), ver); const vac = esp && ver === 'b' && RF.trae('#vbox')?.hidden !== false && !RF.trae('#arb')?.childElementCount; $('se').hidden = !esp || vac;
  if (ver !== 'e' || ya) pon($('sm'), '');
  if (ver === 'e' && !ya) {
    const l = ca.length ? ca : quien(), sg = ca.length ? [] : (ban ? X?.ban : X?.sug)?.filter(x => !l.length || l.includes(x[0])) || [];
    if (ca.length) pon($('sm'), ''); else if (!$('bus')) pon($('sm'), '<input id="bus" type="search" placeholder="Buscar campeón" aria-label="Buscar campeón" autocomplete="off" value="' + esc(q) + '">');
    const f = ca.length ? '' : plano(q), t = l.filter(x => !f || plano(nom(x)).includes(f)).sort((a, b) => nom(a).localeCompare(nom(b)));
    pon($('sg'), (ca.length ? '<h2>Los que te salieron</h2>' : sg.length && !f ? '<h2>' + (ban ? 'Los más fuertes de ' + esc(X.lin || 'tu línea') : 'Recomendados para ' + esc(X.lin || 'tu línea')) + '</h2><div class="gr">' + sg.map(x => carta(...x)).join('') + '</div><h2>Todos</h2>' : '') + (l.length ? t.length ? '<div class="gr">' + t.map(x => carta(x, s.aram && X?.le?.[x])).join('') + '</div>' : '<p>Ninguno disponible se llama así.</p>' : '<p>Leyendo los campeones…</p>'));
  } else if (ver === 'e') pon($('sg'), (!c ? '<p>LoL todavía no da los campeones. Salen aquí solos.</p>' : s.banca.length ? '<h2>Cambia a ' + esc(n) + ' por otro</h2><p>Toca uno de la banca y es tuyo. Puedes cambiar otra vez mientras quede tiempo.</p><div class="gr">' + porLe(s.banca).map(x => carta(x, X?.le?.[x], toma)).join('') + '</div>' : '<p>Ya tienes a ' + esc(n) + '. Cuando alguien deje un campeón en la banca, sale aquí para que lo tomes.</p>') + (s.dados > 0 ? '<button type="button" class="dado" data-h="dado"' + (ocup ? ' disabled' : '') + '>Relanzar (te ' + (s.dados === 1 ? 'queda 1' : 'quedan ' + s.dados) + ')</button>' : ''));
  else if (ver === 'q') pon($('sg'), equipoH(s));
  else if (ver === 'k') pintaAsp(s, c);
  else if (ver === 'd') pon($('sg'), esp ? '' : '<p>' + (PUEDE ? 'Trayendo el Draft de tu PC…' : 'Este navegador es muy viejo para enseñar el Draft. Actualízalo, o usa «Elegir» y «Build».') + '</p>');
  else pon($('sg'), esp && !vac ? '' : buildH(B, c, n));
  /* siempre se puede escoger otro, también si el campeón se marcó en la PC: «Bloquear» nunca sale solo */
  const m = !ya && marca && nom(marca), el = ver !== 'e', otro = t => '<button type="button" class="' + (m ? 'otr' : 'main fij' + (ban ? ' ban' : '')) + '" data-v="e">' + t + '</button>';
  pon($('sb'), ya || !m && !el ? '' : '<div class="fijo' + (m && el ? ' dos' : '') + '">' + (!m ? otro(ban ? 'Elegir a quién banear' : 'Elegir campeón') : (el ? otro('Elegir otro') : '') + (s.turno ? '<button type="button" class="main' + (ban ? ' ban' : '') + ' fij" data-h="fija"' + (ocup ? ' disabled' : '') + '>' + (ocup === 'fijar' ? 'Un momento…' : (ban ? 'Banear a ' : 'Bloquear a ') + esc(m)) + '</button>' : '<p>Tu equipo ve que quieres ' + esc(m) + '. El botón para bloquear sale en tu turno.</p>')) + '</div>');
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
const traeAm = async () => { try { const r = await orden('amigos'); if (r?.estado === 'ok') AM = r.l; } catch {} if (tab === 'a' && !chat || invi) pinta(); }, traeCh = async () => { const de = chat; try { const r = await orden('chat', {id: de}); if (r?.estado === 'ok' && chat === de) { CH = r.l; pinta(); } } catch {} };
setInterval(() => { if (tab !== 'a' && !(invi && tab === 'p') || document.hidden || !pc || E?.estado !== 'ok') return; if (chat && tab === 'a') traeCh(); else if (++amT % 4 === 0) traeAm(); }, 3e3);
function pintaAm() { const v = $('v'); v.dataset.s = ''; if (!AM) return pon(v, nada('Leyendo tu lista de amigos…', '')); const l = AM.filter(x => x.e !== 'offline' || x.s), o = AM.length - l.length; pon(v, '<div class="cab"><h1>Amigos</h1></div>' + (l.length ? '<ul class="am">' + l.map(x => '<li><button type="button" data-a="' + esc(x.id) + '"><b>' + esc(x.n) + '</b><small class="' + esc(x.e) + '">' + esta(x) + '</small>' + (x.s ? '<i>' + (x.s === 1 ? '1 nuevo' : x.s + ' nuevos') + '</i>' : '') + '</button></li>').join('') + '</ul>' : '<p>No hay nadie conectado ahora.</p>') + (o ? '<p class="pie">' + (o === 1 ? 'Otro está desconectado.' : 'Otros ' + o + ' están desconectados.') + '</p>' : '')); }
function pintaChat() {
  const v = $('v'), a = AM?.find(x => x.id === chat); if (v.dataset.s !== chat || !$('cl')) { v.__h = ''; pon(v, '<div class="cab"><button type="button" data-h="atras" aria-label="Volver a Amigos">‹</button><h1>' + esc(a?.n || 'Mensajes') + '</h1></div><div id="cl" aria-live="polite"></div><form id="cf"><input id="cx" maxlength="500" placeholder="Escribe un mensaje" aria-label="Mensaje" autocomplete="off" enterkeyhint="send"><button class="main">Enviar</button></form>'); v.dataset.s = chat; }
  const e = $('cl'), h = !CH ? '<p>Leyendo…</p>' : CH.length ? CH.map(m => '<p class="' + (m.yo ? 'yo' : '') + '">' + esc(m.x) + '</p>').join('') : '<p class="vac">Todavía no hay mensajes de esta sesión de LoL.</p>'; if (e.__h !== h) { pon(e, h); e.scrollTop = e.scrollHeight; } $('cf').lastChild.disabled = !!ocup;
}

/* ---------- toques ---------- */
const LLENO = {lleno: 'LoL no tiene espacio para otra página de runas. Borra una en la PC.'};
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, s = E?.sel;
  if (d.tab) { tab = d.tab; leido(); chat = ''; $('v').dataset.s = ''; if (tab === 'a') traeAm(); pinta(); scrollTo(0, 0); }
  else if (d.h === 'acepta') haz('aceptar', {}, {tarde: 'Esa partida ya no está.'}); else if (d.h === 'rechaza') haz('rechazar', {}, {tarde: 'Esa partida ya no está.'});
  else if (d.h === 'prueba') { SO.calla(); const l = SO.A.e && await SO.golpe('hay'); if (!l && SO.A.e) pita(); vibra([350, 150, 350]); di(!SO.A.e ? 'Los avisos están en silencio: solo vibra.' : ac?.state === 'running' ? 'Así va a sonar.' : 'Este navegador no deja sonar. Mira la pantalla.'); }
  else if (d.v) { ver = d.v; pinta(); const y = $('st').getBoundingClientRect().top; if (y < 60) scrollBy(0, y - 60); }
  else if (d.ct && s) haz('cambio', {t: d.ct, c: +d.ci, h: d.ch}, {tarde: 'Ese cambio ya no está disponible.', no: 'LoL no dejó hacer el cambio.'}, () => di({pedir: 'Pedido. Falta que acepte.', aceptar: 'Listo, cambiaron.', rechazar: 'Rechazado.', cancelar: 'Cancelado.'}[d.ch]));
  else if (d.q) { queM = +d.q; if (E?.sala?.q === queM) { eli = false; return pinta(); } haz('modo', {c: queM}, {lider: 'Solo quien creó la sala cambia el modo.', muchos: 'Son demasiados para ese modo.', cerrado: 'Ese modo acaba de cerrar.', tarde: 'Ahora no se puede cambiar de modo.', no: 'LoL no dejó abrir ese modo. Puede que falte nivel o rango.'}, () => { eli = false; scrollTo(0, 0); }); }
  else if (d.ln) tocaL(d.ln); else if (d.h === 'eli') { eli = true; pinta(); scrollTo(0, 0); } else if (d.h === 'noeli') { eli = false; pinta(); scrollTo(0, 0); }
  else if (d.h === 'invi') { invi = true; traeAm(); pinta(); scrollTo(0, 0); } else if (d.h === 'noinvi') { invi = false; pinta(); scrollTo(0, 0); }
  else if (d.inv) { const i = aQ = d.inv; haz('invita', {id: i}, {tarde: 'Ya no estás en la sala.', permiso: 'Solo quien lleva la sala puede invitar.', lleno: 'La sala está llena.', ya: 'Ya está en la sala.', fuera: 'Ya no tiene LoL abierto en la PC.', no: 'LoL no envió la invitación. Prueba otra vez.'}, () => { env.set(i, Date.now()); setTimeout(pinta, 4200); }); }
  else if (d.h === 'busca') haz('buscar', {}, {lider: 'Solo quien creó la sala puede buscar.', lineas: 'Elige tus líneas primero.', tarde: 'Ya no estás en la sala.', no: 'LoL no dejó buscar. Si da un motivo, sale en esta pantalla.'}, () => scrollTo(0, 0));
  else if (d.h === 'cancela') haz('cancelar', {}, {tarde: 'La búsqueda ya había terminado.'}); else if (d.h === 'salir') haz('salir', {}, {tarde: 'Ya no estás en la sala.'}); else if (d.h === 'otra') haz('otra', {}, {tarde: 'Ya no estás en esa partida.', no: 'LoL todavía no deja volver a la sala. Prueba en unos segundos.'}, () => scrollTo(0, 0));
  else if (d.h === 'dado') haz('relanzar', {});
  else if (d.h === 'aqui') { T?.fin(); red = 'no'; abre(); pinta(); } else if (d.h === 'avsi') prende();
  else if (d.h === 'avprueba') { const r = await haz('timbre', {e: avS.e}, {error: 'La PC no tiene este celular. Quita el aviso y ponlo otra vez.'}); if (r?.estado === 'ok') di('Apaga la pantalla ahora. Te llega en unos segundos.'); }
  else if (d.h === 'avno') { const s = avS; avS = null; T?.manda({k: 'av', s, quita: 1}); TI.apaga(); pantalla(); pinta(); }
  else if (d.h === 'olvida') { TI.apaga(); SO.olvida(); avS = null; T?.fin(); T = null; guarda(null); g = null; pinta(); }
  else if (d.h === 'atras') { chat = ''; CH = null; $('v').dataset.s = ''; traeAm(); pinta(); }
  else if (d.h === 'fija' && s) haz('fijar', {t: s.turno, c: marca}, {tarde: 'Tu turno ya pasó.', ...NOP}, () => { q = ''; if ($('bus')) $('bus').value = ''; });
  else if (d.c && s) s.aram ? tomaC(+d.c) : marcaC(+d.c);
  else if (d.p) { const r = await haz('poner', {que: d.p}, {}, () => {}); if (r?.estado === 'ok') { const m = ['runas', 'hechizos', 'objetos'].filter(k => r[k] && r[k] !== 'ok'); di(m.length ? LLENO[r.runas] || 'LoL no aceptó: ' + m.join(' y ') + '.' : (d.p === 'todo' ? 'Build puesta en LoL.' : 'Listo en LoL.') + (r.cambio ? ' No quedaba espacio, así que reemplazó tu página «' + r.cambio + '».' : '')); } }
  else if (d.k) haz('aspecto', {c: +d.k}, {no: 'LoL no dejó cambiar el aspecto.'}); else if (d.a) { chat = d.a; CH = null; traeCh(); pinta(); }
});
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.style.visibility = 'hidden'; }, true);
document.addEventListener('input', e => { if (e.target.id === 'bus') { q = e.target.value; pinta(); } });
document.addEventListener('submit', async e => { e.preventDefault(); const i = $('cx'), x = i.value.trim(), de = tab === 'c' ? 'sala' : chat; if (!x || ocup) return; const r = await haz('escribe', {id: de, x}, {no: 'LoL no envió el mensaje. Prueba otra vez.'}); if (r?.estado === 'ok') { if ($('cx')) $('cx').value = ''; if (chat) traeCh(); } });
pinta(); mira(); TI.hay().then(s => { avS = s; cuenta(); pinta(); }); abre(); usoP('mando');
