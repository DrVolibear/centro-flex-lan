// El lado de la PC del control desde el celular (app 6.0). Hace el código QR, recibe las órdenes de los celulares que la persona conectó y le pasa a la app solo las que están en la lista.
// Nada es automático: sin un toque en el celular no se acepta, no se elige y no se escribe nada.
import {celular, AV} from './lol.js?v=20261229d';
import {tubo, clave, azar, huella} from './tunel.js?v=20261229d';
import {qrSvg} from './qr.js?v=20261229d';
import {sella, vale} from './timbre.js?v=20261229d';
import {SERVIDOR} from './config.js?v=20261229d';
import {espejo, PUEDE} from './espejo.js?v=20261229d';
/* extra: lo que Quinteto agrega (recomendados y build). pon: poner la build en LoL. pide: pedidos al servidor. cambio: para el botón de arriba */
export const H = {extra: () => null, pon: async () => null, pide: null, copia: () => {}, cambio: () => {}, draft: () => {}};
export const HAY = AV >= 6;
const G = 'quinteto-celular', $ = i => document.getElementById(i), esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const lee = () => { try { const x = JSON.parse(localStorage.getItem(G)); return x?.s && x.k && x.K ? x : null; } catch { return null; } };
let g = lee(), T = null, red = 'no', n = 0, R = '', E = {estado: 'sin-cliente'}, eT = 0, ult = '', cod = null, codT = 0, msg = '', oc = false; const van = new Map();
export const conectados = () => red === 'si' ? n : 0, puesto = () => !!g;

/* ---------- el Draft en el celular ---------- */
/* un celular dice en su saludo si puede enseñarlo. Se manda solo durante la selección */
let quiere = false; const ES = espejo({manda: x => fila(() => T?.manda(x)), sigue: () => PUEDE && quiere && n > 0 && !!E.sel, abre: () => H.draft()});
/* los mensajes salen uno tras otro: dos a la vez podían llegar cruzados, y el celular se quedaba con el viejo */
let cola = Promise.resolve(); const fila = f => cola = cola.then(f, f).catch(x => { console.error('celular', x); return false; });

/* ---------- el puente ---------- */
export function arranca() {
  if (!HAY || !g || T) return; R = azar(16); van.clear();
  T = tubo({base: SERVIDOR, sala: g.s, ficha: () => 'pc.' + g.k, K: g.K, yo: 'pc', recibe, aviso, cambio: e => { red = e; if (e !== 'si') n = 0; ES.mira(); if (e === 'fuera') { suelta(); msg = 'Ese enlace ya no existe. Conecta tu celular otra vez.'; } if (e === 'otra') msg = 'El control está abierto en otra ventana de Quinteto.'; mira(); pinta(); }});
}
function suelta() { T?.fin(); T = null; g = null; n = 0; red = 'no'; cod = null; clearInterval(codT); try { localStorage.removeItem(G); } catch {} mira(); }
/* con un celular mirando, la app avisa cada cambio de LoL; sin celulares no se pregunta nada */
/* desde cuándo busca partida. Solo se sabe si se vio empezar: si no, no se dice */
let fA = null, bus = 0; const busca = f => { if (f === fA) return; bus = f === 'Matchmaking' ? fA === 'ReadyCheck' ? bus : fA === null ? 0 : Date.now() : f === 'ReadyCheck' ? bus : 0; fA = f; };
/* sin celular mirando, lo cuenta lo que la página ya lee de LoL: así no se pierde si el celular se va y vuelve */
export const sinCel = j => { if (mirando || !j) return; const f = j.estado === 'cliente' ? j.flujo : j.estado === 'seleccion' ? 'ChampSelect' : j.estado === 'sin-cliente' ? 'None' : ''; if (f) busca(f); };
let mirando = false; function mira() { const si = n > 0 || red === 'si' && !!g?.av?.length; if (si === mirando) return; mirando = si; celular({que: 'mira', si}).catch(() => { mirando = !si; }); if (si) trae(); }
function aviso(j) {
  if (j.ev === 'tel') { if (j.n < n) viendo.clear(); if (j.n > n) { ult = ''; if (cod) { cod = null; clearInterval(codT); msg = 'Listo, tu celular quedó conectado.'; } } n = j.n; mira(); ES.mira(); pinta(); }
  if (j.ev === 'codigo' && cod) { cod.ya = true; pinta(); }
  if (j.ev === 'si') acepta(j);
  if (j.ev === 'aviso' && [400, 403, 404, 410].includes(j.cod)) avisos(l => l.filter(x => x.e !== j.u)); // ese celular quitó el permiso
}
/* ---------- el aviso con la pantalla apagada ---------- */
/* av: los celulares que lo pidieron, tres como máximo. viendo: los que tienen el control a la vista, que ya suenan solos */
/* vista: cada celular repite que está a la vista. Uno que se apagó de golpe no alcanza a decirlo, y sin esto se quedaba sin aviso */
const viendo = new Map(), vista1 = e => Date.now() - (viendo.get(e) || 0) < 4e4; let avU = '', pase = null;
function avisos(f) { if (!g) return; g.av = f(g.av || []).slice(-3); try { localStorage.setItem(G, JSON.stringify(g)); } catch {} mira(); }
async function toca(k, ttl, l, mas) { for (const s of l) try { T?.pide({op: 'aviso', u: s.e, b: await sella(s, {k, ...mas}), ttl}); } catch (x) { console.error('aviso', x); } }
function timbra() {
  const s = E.sel, k = E.f === 'ReadyCheck' && E.va === 'InProgress' && E.yo === 'None' ? 'partida' : E.f === 'ChampSelect' && s && ['ban', 'pick'].includes(s.turno) && !s.fijo ? s.turno : '', u = k && k + (k === 'partida' ? '' : s.id); if (!k) { if (E.f !== 'ChampSelect') avU = ''; return; }
  if (u === avU) return; avU = u; const p = k === 'partida'; if (p) pase = {v: azar(40), at: Date.now()};
  toca(k, p ? 10 : 20, (g?.av || []).filter(x => !vista1(x.e)), p && {o: SERVIDOR + '/cel/' + g.s + '/si', v: pase.v});
}
/* tocar ese aviso acepta sin esperar a que cargue la página: la partida se va en segundos. El permiso viaja cifrado dentro del aviso y sirve solo para esa partida */
async function acepta({v, i}) {
  let e = 'tarde'; if (pase && v === pase.v && Date.now() - pase.at < 15e3) e = (await (pase.r ??= celular({que: 'aceptar'}).catch(() => null)))?.estado || 'error'; /* si el celular repite porque no le llegó la respuesta, recibe la misma */
  T?.pide({op: 'si', i, e}); if (e === 'ok') trae();
}
const trae = () => celular({que: 'ver'}).then(llega, () => {});
export function llega(d) { if (!d) return; E = d; eT = Date.now(); if (d.f) busca(d.f); T?.late(); timbra(); manda(true); ES.mira(); }
/* la build tarda en llegar: se manda otra vez solo si cambió */
export const repasa = () => { if (n > 0) manda(false); };
async function manda(fuerza) {
  if (!n || !T) return; let x = null; try { x = H.extra(E); } catch (e) { console.error('celular', e); } const {queda = 0, ...e} = E, c = JSON.stringify([e, x]), ya = Date.now(), pena = e.pena?.fin ? {...e.pena, queda: Math.max(0, e.pena.fin - ya)} : e.pena, de = e.cola?.de || bus; if (!fuerza && c === ult) return; ult = c;
  await fila(() => T?.manda({k: 'estado', r: R, z: ES.van(), e: {...e, pena, queda: Math.max(0, queda - (ya - eT)), lleva: de ? ya - de : -1}, x}));
}
const LOL = {aceptar: [], rechazar: [], marcar: ['t', 'c'], fijar: ['t', 'c'], cambiar: ['c'], cambio: ['t', 'c', 'h'], relanzar: [], lista: ['t'], aspectos: [], aspecto: ['c'], amigos: [], chat: ['id'], escribe: ['id', 'x'], modos: [], modo: ['c'], lineas: ['t', 'h'], invita: ['id'], sonido: ['id', 'c'], buscar: [], cancelar: [], salir: [], otra: []}, MUEVE = ['modo', 'lineas', 'invita', 'buscar', 'cancelar', 'salir', 'otra', 'escribe', 'aceptar', 'rechazar', 'marcar', 'fijar', 'cambiar', 'cambio', 'relanzar', 'aspecto'];
/* cada celular numera sus órdenes y repite la marca R de esta sesión: una orden grabada antes no sirve para nada */
async function recibe(m) {
  if (m?.k === 'hola') { ult = ''; if (m.z) quiere = true; ES.mira(); if (m.z) ES.todo(); return E.estado === 'sin-cliente' ? trae() : manda(true); }
  if (m?.k === 'av') { const e = String(m.s?.e || ''); if (m.quita) { viendo.delete(e); return avisos(l => l.filter(x => x.e !== e)); } if (!vale(m.s)) return; m.ve ? viendo.set(e, Date.now()) : viendo.delete(e); if (!g?.av?.some(x => x.e === e && x.p === m.s.p)) avisos(l => [...l.filter(x => x.e !== e), {e, p: m.s.p, a: m.s.a}]); return; }
  if (m?.k !== 'orden' || typeof m.p !== 'string' || m.p.length > 20) return; const di = r => fila(() => T?.manda({k: 'resp', p: m.p, id: m.id, r}));
  if (m.r !== R || !(m.n > (van.get(m.p) || 0))) return manda(true); if (van.size > 40) van.clear(); van.set(m.p, m.n);
  const d = m.d && typeof m.d === 'object' ? m.d : {};
  hace(m.op, d).then(async r => { await di(r); if (MUEVE.includes(m.op)) await trae(); if (m.op === 'poner') manda(true); }, () => di({estado: 'error'}));
}
async function hace(op, d) {
  if (op === 'poner') return await H.pon(['runas', 'hechizos', 'objetos'].includes(d.que) ? d.que : 'todo') || {estado: 'error'};
  if (op === 'toca') return ES.toca(d);
  if (op === 'timbre') { const s = g?.av?.find(x => x.e === d.e); if (!s) return {estado: 'error'}; setTimeout(() => toca('prueba', 30, [s]), 6e3); return {estado: 'ok'}; }
  if (!Object.hasOwn(LOL, op)) return {estado: 'error'}; const q = {que: op}; for (const k of LOL[op]) if (['string', 'number'].includes(typeof d[k])) q[k] = d[k]; return celular(q);
}

/* ---------- la pantalla «Tu celular» ---------- */
const casa = () => location.hostname === 'quinteto.app' ? 'https://quinteto.app/celular' : new URL('celular.html', location.href.split(/[?#]/)[0]).href;
async function nuevoCod() { if (!T || red !== 'si') return; const c = azar(24); cod = {u: casa() + '#' + g.s + '.' + c + '.' + g.K, at: Date.now(), ya: false}; T.pide({op: 'codigo', h: await huella(c)}); clearInterval(codT); codT = setInterval(() => { if (!cod) return clearInterval(codT); if (Date.now() - cod.at > 29e4) { cod = null; msg = 'El código venció. Pide otro.'; clearInterval(codT); pinta(); } }, 5e3); pinta(); }
async function crea() {
  if (oc) return; oc = true; msg = 'Preparando el código…'; pinta();
  try { if (!g) { const {s, k} = await H.pide('celular'); g = {s, k, K: clave()}; try { localStorage.setItem(G, JSON.stringify(g)); } catch {} } arranca(); for (let i = 0; i < 40 && red !== 'si' && g; i++) await new Promise(f => setTimeout(f, 200)); if (red !== 'si') throw Error(); msg = ''; await nuevoCod(); }
  catch (x) { msg = x.t || 'No se pudo conectar. Revisa tu internet y prueba otra vez.'; } oc = false; pinta();
}
async function quita() { if (oc) return; oc = true; const era = g; suelta(); msg = 'Listo. Ningún celular puede controlar tu LoL.'; pinta(); try { await H.pide('celular', {quita: 1}); } catch { if (era) { g = era; try { localStorage.setItem(G, JSON.stringify(g)); } catch {} arranca(); } msg = 'No se pudo quitar. Revisa tu internet y prueba otra vez.'; } oc = false; pinta(); }
const PASOS = [['Elegir el modo y buscar partida', 'SoloQ, Flex, reclutamiento, casual, ARAM o Arena. También cancelas la búsqueda'], ['Invitar amigos a tu sala', 'Ves quién está en línea, a quién invitaste y quién ya entró'], ['Aceptar la partida', 'Te avisa aunque la pantalla esté apagada'], ['Ver el mismo Draft', 'Tus opciones, el rival, y todas las runas y builds'], ['Banear y elegir', 'Con los recomendados de tu línea y buscador'], ['Cambiar el orden de selección, la línea o el campeón', 'Lo pides, lo aceptas o lo rechazas'], ['Cambiar el aspecto', 'Solo salen los que tienes'], ['Escribir por el chat', 'A tu sala, a tu equipo en la selección y a tus amigos']];
const lista = () => '<ul class="cel-l">' + PASOS.map(([a, b]) => '<li><b>' + a + '</b><span>' + b + '</span></li>').join('') + '</ul>';
export function vista(donde) { if (donde) donde.innerHTML = '<div id="celv" class="celv"></div>'; pinta(); }
function pinta() {
  H.cambio(); const e = $('celv'); if (!e) return; let tel = null; try { tel = JSON.parse(localStorage.getItem('quinteto-mando')); } catch {}
  const h = '<h1 class="t">LoL desde tu celular</h1><p class="lead">Busca partida, elige campeón y escribe a tu equipo sin estar frente a la PC. Quinteto queda abierta en la PC y tú tocas.</p>';
  if (!HAY) { e.innerHTML = h + (tel?.t ? '<p class="row"><a class="btn main" href="celular.html">Abrir el control</a></p>' : '<p class="note">Se conecta desde la app de Windows, con la versión 6.0 o más nueva: Cuenta, «LoL desde tu celular».</p>') + lista(); return; }
  e.innerHTML = h + '<div class="cel2"><section class="card cel-q">' + (cod ? '<div class="qrs' + (cod.ya ? '' : ' va') + '">' + qrSvg(cod.u) + '</div><h2 class="h0">Apunta la cámara del celular aquí</h2><p class="note">El código sirve una vez y vence en 5 minutos. Es como una llave de tu LoL: no lo enseñes ni lo mandes a nadie.</p><div class="row"><button type="button" data-ctl="copia">Copiar el enlace</button><button type="button" data-ctl="no">Cancelar</button></div>'
    : g ? '<p class="celn ' + (n ? 'si' : '') + '"><b>' + (red !== 'si' ? 'Conectando…' : n ? n === 1 ? 'Hay un celular conectado' : 'Hay ' + n + ' celulares conectados' : 'Tu celular no tiene el control abierto') + '</b></p><p class="note">' + (n ? 'Lo que toques ahí pasa en este LoL.' : 'Ábrelo en el teléfono: quinteto.app/celular') + '</p><div class="row"><button type="button" class="main" data-ctl="crea"' + (oc ? ' disabled' : '') + '>Conectar otro celular</button><button type="button" data-ctl="quita"' + (oc ? ' disabled' : '') + '>Quitar todos</button></div>'
    : '<h2 class="h0">Conecta tu celular</h2><p class="note">Sale un código en esta pantalla y lo lees con la cámara. Después, en el celular, toca «Avisarme con la pantalla apagada».</p><div class="row"><button type="button" class="main" data-ctl="crea"' + (oc ? ' disabled' : '') + '>Mostrar el código</button></div>')
    + '<p class="note cel-m" role="status">' + esc(msg) + '</p></section><section>' + lista() + '<p class="note">Cada cosa pasa solo si tú la tocas. Los mensajes van cifrados de tu PC a tu celular: el servidor de Quinteto no puede leerlos y no guarda ninguno.</p></section></div>';
}
document.addEventListener('click', e => { const b = e.target.closest?.('[data-ctl]'); if (!b || b.disabled) return; const k = b.dataset.ctl; if (k === 'crea') crea(); else if (k === 'quita') quita(); else if (k === 'no') { cod = null; msg = ''; pinta(); } else if (k === 'copia' && cod) H.copia(cod.u, 'Enlace copiado. Ábrelo solo en tu celular.'); });
