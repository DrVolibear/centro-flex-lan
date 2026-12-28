// El control de LoL en el celular (celular.html). Enseña lo que pasa en el LoL de la PC y manda lo que la persona toca. No guarda mensajes ni nombres: solo la llave de este celular.
import {ALL, pic} from './campeones.js?v=20261227y';
import {NUM} from './lol.js?v=20261227y';
import {tubo, azar} from './tunel.js?v=20261227y';
import {SERVIDOR} from './config.js?v=20261227y';
import {marca as usoP} from './uso.js?v=20261227y';
import * as TI from './timbre.js?v=20261227y';
const $ = i => document.getElementById(i), esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';'), G = 'quinteto-mando', DD = 'https://ddragon.leagueoflegends.com/cdn/';
const guarda = v => { try { v ? localStorage.setItem(G, JSON.stringify(v)) : localStorage.removeItem(G); } catch {} }, nom = c => ALL[NUM.indexOf(+c)] || '', plano = t => t.normalize('NFD').replace(/[^a-z0-9]/gi, '').toLowerCase();
let g = null, T = null, red = 'no', pc = false, R = '', E = null, X = null, fin = 0, tab = 'p', q = '', marca = 0, ocup = '', aviso = '', LI = {}, SK = null, AM = null, CH = null, chat = '', borr = '', listo = false; const P = azar(12), esperan = new Map(); let num = 0, id = 0;
/* el aviso con la pantalla apagada. avS: el de este celular; avP: pasos para iPhone a la vista */
let avS = null, avP = false, avO = false, avK = null, siT = 0;

/* ---------- conexión ---------- */
const cod = location.hash.slice(1).split('.'); if (cod.length === 4 && cod[3] === 'i' && /^[a-z0-9]{20}$/.test(cod[0]) && /^[A-Za-z0-9]{40}$/.test(cod[1]) && /^[\w-]{43}$/.test(cod[2])) { g = {s: cod[0], t: cod[1], K: cod[2]}; guarda(g); } // iPhone: el ícono de inicio no comparte nada con Safari, así que trae su llave
else if (cod.length === 3 && /^[a-z0-9]{20}$/.test(cod[0]) && /^[A-Za-z0-9]{20,40}$/.test(cod[1]) && /^[\w-]{43}$/.test(cod[2])) { g = {s: cod[0], c: cod[1], K: cod[2]}; history.replaceState(null, '', location.pathname + location.search); }
else try { g = JSON.parse(localStorage.getItem(G)); } catch {}
function abre() {
  if (!g?.s || !g.K || !(g.t || g.c)) { g = null; return pinta(); }
  T = tubo({base: SERVIDOR, sala: g.s, ficha: () => g.t ? 'tel.' + g.t : 'cod.' + g.c, K: g.K, yo: 'tel', recibe: async m => {
    if (m.k === 'estado') { const s = E?.sel?.id; R = m.r; E = m.e; X = m.x; fin = E.queda > 0 ? Date.now() + E.queda : 0; if (E.sel?.id !== s) { LI = {}; SK = null; marca = 0; q = ''; } if (E.sel) marca = E.sel.turno ? E.sel.marca : E.sel.quiere || 0; if (SK && SK.de !== E.sel?.c) SK = null; suena(); if (siT && hayPartida()) { const v = Date.now() - siT < 15e3; siT = 0; if (v) haz('aceptar', {}, {tarde: 'Esa partida ya no está.'}); } if (!hayPartida() && !E.sel?.turno) TI.limpia(); pinta(); }
    else if (m.k === 'resp' && m.p === P) { const f = esperan.get(m.id); esperan.delete(m.id); f?.(m.r); }
  }, aviso: j => { if (j.ev === 'timbre') { avK?.(j.k); avK = null; } if (j.ev === 'llave') { g = {s: g.s, K: g.K, t: j.k}; guarda(g); } if (j.ev === 'pc') { pc = j.on; if (pc) { T.manda({k: 'hola'}); cuenta(); } else { E = X = null; suena(); } pinta(); } },
  cambio: e => { red = e; if (e === 'fuera') { TI.apaga(); avS = null; } if (e !== 'si') { pc = false; E = X = null; suena(); } if (e === 'fuera') { guarda(null); g = null; } pinta(); }});
}
const orden = (op, d = {}) => new Promise((ok, no) => { const i = ++id; esperan.set(i, ok); setTimeout(() => { if (esperan.delete(i)) no(Error('tarde')); }, 14e3); T.manda({k: 'orden', p: P, r: R, n: ++num, id: i, op, d}).then(x => { if (!x) { esperan.delete(i); no(Error('red')); } }); });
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

/* ---------- dibujo ---------- */
const pon = (e, h) => { if (e.__h !== h) { e.__h = h; e.innerHTML = h; } }, img = (u, s, n = '') => '<img src="' + esc(u) + '" width="' + s + '" height="' + s + '" alt="' + esc(n) + '">';
const LIN = {S: 's', A: 'a', B: 'b'}, letra = t => t ? '<i class="le ' + (t === 'S+' ? 'sp' : LIN[t] || '') + '">' + esc(t) + '</i>' : '';
const carta = (c, t) => { const n = nom(c); return n ? '<button type="button" class="ca" data-c="' + c + '" aria-pressed="' + (+marca === +c) + '">' + pic(n, 60) + letra(t) + '<span>' + esc(n) + '</span></button>' : ''; };
const nada = (t, x, b = '') => '<div class="nada"><h1>' + t + '</h1><p>' + x + '</p>' + b + '</div>';
function pinta() {
  $('red').textContent = !g ? 'Sin conectar' : red === 'otra' ? 'Abierto en otra pestaña' : red !== 'si' ? 'Conectando…' : !pc ? 'Tu PC no está conectada' : 'Conectado a tu PC'; $('red').className = pc && red === 'si' ? 'si' : '';
  const v = $('v'), lol = pc && E && E.estado === 'ok'; $('tabs').hidden = !lol; for (const b of $('tabs').children) b.setAttribute('aria-pressed', b.dataset.tab === tab);
  if (!hayPartida()) $('lis').hidden = true; else pintaLis();
  if (!g) return pon(v, nada('Conecta este celular', 'En tu PC abre Quinteto, entra a Cuenta y toca «LoL desde tu celular». Sale un código: léelo con la cámara de este teléfono.') + '<p class="pie">El código sirve una sola vez. Si ya lo usaste o venció, pide otro en la PC.</p>');
  if (red === 'otra') return pon(v, nada('El control está abierto en otra pestaña', 'Usa esa, o sigue en esta.', '<button type="button" class="main" data-h="aqui">Usar esta</button>'));
  if (red !== 'si') return pon(v, nada('Conectando…', 'Si tarda, revisa el internet de este celular.')); if (!pc) return pon(v, nada('Abre Quinteto en tu PC', 'Tiene que estar abierta para que esto funcione. Se conecta sola.', '<button type="button" data-h="olvida">Desconectar este celular</button>'));
  if (!E) return pon(v, nada('Leyendo LoL…', '')); if (E.estado !== 'ok') return pon(v, nada('LoL está cerrado', 'Ábrelo en tu PC y entra a tu cuenta.'));
  if (tab === 'a') return chat ? pintaChat() : pintaAm(); if (E.sel) return pintaSel(v);
  const f = E.f, prueba = avB() + (avS ? '' : '<button type="button" data-h="prueba">Probar el sonido</button>');
  pon(v, f === 'InProgress' || f === 'GameStart' || f === 'Reconnect' ? nada('Tu partida ya empezó', 'Hora de volver a la PC.') : f === 'Matchmaking' || f === 'ReadyCheck' ? '<div class="nada busca"><svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 6L114 60 60 114 6 60Z"/></svg><h1>' + (f === 'ReadyCheck' ? E.yo === 'Accepted' ? 'Aceptaste. Faltan los demás' : E.yo === 'Declined' ? 'Rechazaste la partida' : 'Partida encontrada' : 'Buscando partida') + '</h1><p>' + (avS ? 'Puedes apagar la pantalla: te llega una notificación.' : 'Deja esta página abierta. Cuando aparezca, suena, vibra y sale el botón para aceptar.') + '</p>' + prueba + '</div>'
    : nada(f === 'Lobby' ? 'Estás en la sala' : 'Todo listo', avS ? 'Cuando LoL encuentre partida te llega una notificación, aunque la pantalla esté apagada.' : 'Cuando LoL encuentre partida, aquí sale el botón para aceptarla. Deja esta página abierta y sube el volumen.', prueba));
}
function pintaLis() { const e = $('lis'); e.hidden = false; pon(e, '<h1 id="lisT">Partida encontrada</h1><button type="button" class="acepta" data-h="acepta"' + (ocup ? ' disabled' : '') + '><svg viewBox="0 0 200 200" aria-hidden="true"><path class="f" d="M100 6L194 100 100 194 6 100Z"/><path class="t" id="lisA" pathLength="100" d="M100 6L194 100 100 194 6 100Z"/></svg><b>' + (ocup === 'aceptar' ? 'Aceptando…' : 'Aceptar') + '</b><span id="lisS"></span></button><button type="button" data-h="rechaza"' + (ocup ? ' disabled' : '') + '>Rechazar</button>'); reloj(); }
function reloj() { const s = Math.max(0, (fin - Date.now()) / 1000), a = $('lisA'), b = $('lisS'), c = $('selS'); if (a) a.style.strokeDasharray = Math.min(100, s / 12 * 100) + ' 100'; if (b) b.textContent = s > 0 ? Math.ceil(s) + ' s' : ''; if (c) { c.textContent = fin ? Math.ceil(s) : ''; c.className = s < 8 ? 'ya' : ''; } }
setInterval(reloj, 250);

const quien = () => { const t = E.sel.turno === 'ban' ? 'ban' : 'pick', l = LI[t]; if (!l) { LI[t] = 0; orden('lista', {t}).then(r => { if (r?.estado === 'ok') { LI[t] = r.l; pinta(); } else throw 0; }).catch(() => setTimeout(() => { LI[t] = undefined; }, 3e3)); } return l || []; };
function pintaSel(v) {
  const s = E.sel, ban = s.turno === 'ban', B = X?.b, c = s.c, n = nom(c), ya = s.fijo || s.aram; if (v.dataset.s !== 'sel' || !$('sel')) { v.__h = ''; pon(v, '<div id="sel"><div class="cab" id="sc"></div><div id="sm"></div><div id="sg"></div><div id="sb"></div></div>'); v.dataset.s = 'sel'; }
  pon($('sc'), '<h1>' + (ban ? 'Te toca banear' : s.turno === 'pick' ? 'Te toca elegir' : ya ? n ? 'Vas con ' + esc(n) : 'Selección de campeones' : 'Enseña lo que quieres jugar') + '</h1><b id="selS"></b>'); reloj();
  if (!ya) {
    const l = quien(), sg = (ban ? X?.ban : X?.sug)?.filter(x => !l.length || l.includes(x[0])) || [];
    if (!$('bus')) pon($('sm'), '<input id="bus" type="search" placeholder="Buscar campeón" aria-label="Buscar campeón" autocomplete="off" value="' + esc(q) + '">');
    const f = plano(q), t = l.filter(x => !f || plano(nom(x)).includes(f)).sort((a, b) => nom(a).localeCompare(nom(b)));
    pon($('sg'), (sg.length && !f ? '<h2>' + (ban ? 'Los más fuertes de ' + esc(X.lin || 'tu línea') : 'Recomendados para ' + esc(X.lin || 'tu línea')) + '</h2><div class="gr">' + sg.map(x => carta(...x)).join('') + '</div><h2>Todos</h2>' : '') + (l.length ? t.length ? '<div class="gr">' + t.map(x => carta(x)).join('') + '</div>' : '<p>Ninguno disponible se llama así.</p>' : '<p>Leyendo los campeones…</p>'));
    pon($('sb'), marca && nom(marca) ? '<div class="fijo">' + (s.turno ? '<button type="button" class="main' + (ban ? ' ban' : '') + '" data-h="fija"' + (ocup ? ' disabled' : '') + '>' + (ocup === 'fijar' ? 'Un momento…' : (ban ? 'Banear a ' : 'Bloquear a ') + esc(nom(marca))) + '</button>' : '<p>Tu equipo ve que quieres ' + esc(nom(marca)) + '. El botón para bloquear sale en tu turno.</p>') + '</div>' : '');
    return;
  }
  pon($('sm'), s.aram && s.banca.length ? '<h2>Cambiar por uno de la banca</h2><div class="gr">' + s.banca.map(x => carta(x)).join('') + '</div>' : '');
  const pu = X?.pu || {}, est = (k, t) => { const e = pu[k]; return '<button type="button" class="pz" data-p="' + k + '"' + (ocup || !B ? ' disabled' : '') + '><b>' + t + '</b><small class="' + (e === 'ok' ? 'si' : '') + '">' + (e === 'ok' ? 'Listo en LoL' : e === 'lleno' ? 'Sin espacio' : 'Tocar para poner') + '</small></button>'; };
  if (SK === null && c) { SK = {de: c, l: null}; orden('aspectos').then(r => { if (r?.estado === 'ok' && SK?.de === c) { SK.l = r.l.filter(x => x.c === c); pinta(); } }).catch(() => {}); } const sk = SK?.l || [], act = sk.find(x => x.id === s.sk || x.ch.some(y => y.id === s.sk));
  pon($('sg'), (c ? '<section><h2>Build</h2>' + (B ? '<div class="bu">' + (B.ru.length ? '<p>' + B.ru.map((u, i) => img(DD + 'img/' + u, i ? 30 : 44)).join('') + '</p>' : '') + '<p>' + B.hz.map(u => img(DD + X.v + '/img/spell/' + u, 36)).join('') + '</p><p>' + B.it.map(i => img(DD + X.v + '/img/item/' + i + '.png', 36)).join('') + '</p></div><button type="button" class="main" data-p="todo"' + (ocup ? ' disabled' : '') + '>' + (ocup === 'poner' ? 'Poniéndola…' : 'Poner todo en LoL') + '</button><div class="pzs">' + (B.ru.length ? est('runas', 'Runas') : '') + est('hechizos', 'Hechizos') + est('objetos', 'Objetos') + '</div>' : '<p>Buscando la mejor build de ' + esc(n) + '…</p>') + '</section>' : '')
    + (sk.length > 1 ? '<section><h2>Aspecto</h2><div class="sks">' + sk.map(x => '<button type="button" data-k="' + x.id + '" aria-pressed="' + (act?.id === x.id) + '"><img src="' + DD + 'img/champion/loading/' + esc(X?.dk || '') + '_' + x.id % 1000 + '.jpg" alt="" loading="lazy"><span>' + esc(x.n) + '</span></button>').join('') + '</div>' + (act?.ch.length ? '<div class="chs" role="group" aria-label="Colores">' + [{id: act.id, col: []}, ...act.ch].map((y, i) => '<button type="button" data-k="' + y.id + '" aria-pressed="' + (s.sk === y.id) + '" aria-label="' + (i ? 'Color ' + i : 'Color original') + '" style="--a:' + col(y.col[0]) + ';--b:' + col(y.col[1] || y.col[0]) + '"></button>').join('') + '</div>' : '') + '</section>' : '')); pon($('sb'), '');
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
  else if (d.h === 'aqui') { T?.fin(); red = 'no'; abre(); pinta(); } else if (d.h === 'avsi') prende();
  else if (d.h === 'avprueba') { const r = await haz('timbre', {e: avS.e}, {error: 'La PC no tiene este celular. Quita el aviso y ponlo otra vez.'}); if (r?.estado === 'ok') di('Apaga la pantalla ahora. Te llega en unos segundos.'); }
  else if (d.h === 'avno') { const s = avS; avS = null; T?.manda({k: 'av', s, quita: 1}); TI.apaga(); pantalla(); pinta(); }
  else if (d.h === 'olvida') { TI.apaga(); avS = null; T?.fin(); T = null; guarda(null); g = null; pinta(); }
  else if (d.h === 'atras') { chat = ''; CH = null; $('v').dataset.s = ''; traeAm(); pinta(); }
  else if (d.h === 'fija' && s) haz('fijar', {t: s.turno, c: marca}, {tarde: 'Tu turno ya pasó.', no: 'LoL no lo dejó: puede que ya esté elegido o baneado.'}, () => { q = ''; if ($('bus')) $('bus').value = ''; });
  else if (d.c && s) { if (s.aram) return haz('cambiar', {c: +d.c}, {error: 'Ya lo tomó otra persona.'}); marca = +d.c; vibra(15); haz('marcar', {t: s.turno || 'pick', c: marca}, {tarde: 'Tu turno ya pasó.', no: 'LoL no lo dejó: puede que ya esté elegido o baneado.'}); }
  else if (d.p) { const r = await haz('poner', {que: d.p}, {}, () => {}); if (r?.estado === 'ok') { const m = ['runas', 'hechizos', 'objetos'].filter(k => r[k] && r[k] !== 'ok'); di(m.length ? LLENO[r.runas] || 'LoL no aceptó: ' + m.join(' y ') + '.' : d.p === 'todo' ? 'Build puesta en LoL.' : 'Listo en LoL.'); } }
  else if (d.k) haz('aspecto', {c: +d.k}, {no: 'LoL no dejó cambiar el aspecto.'}); else if (d.a) { chat = d.a; CH = null; traeCh(); pinta(); }
});
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.style.visibility = 'hidden'; }, true);
document.addEventListener('input', e => { if (e.target.id === 'bus') { q = e.target.value; pinta(); } });
document.addEventListener('submit', async e => { e.preventDefault(); const i = $('cx'), x = i.value.trim(), de = chat; if (!x || ocup) return; const r = await haz('escribe', {id: de, x}, {no: 'LoL no envió el mensaje. Prueba otra vez.'}); if (r?.estado === 'ok') { if ($('cx')) $('cx').value = ''; traeCh(); } });
pinta(); mira(); TI.hay().then(s => { avS = s; cuenta(); pinta(); }); abre(); usoP('mando');
