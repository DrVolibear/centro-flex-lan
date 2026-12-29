// «Reportar o sugerir»: la gente cuenta qué falla, qué dato está mal o qué le gustaría, y ve en qué va. Quien cuida la página tiene la lista completa en #cuenta/reportes.
// perfiles.js le presta la cuenta y los pedidos al servidor (R). El servidor comprueba todo otra vez.
import {ALL} from './campeones.js?v=20261229e';
import {AV} from './lol.js?v=20261229e';
import {nave} from './fallos.js?v=20261229e';
import {resumen} from './rendimiento.js?v=20261229e';
export const R = {pide: null, yo: () => null, llave: () => null, cuida: () => false, di: () => {}, copia: () => {}, cambio: () => {}};
const V = import.meta.url.match(/v=(\w+)/)?.[1] || '', $ = i => document.getElementById(i), esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';'), cu = (n, a, b) => n + ' ' + (n === 1 ? a : b);
const hace = t => { const m = Math.max(1, Math.round((Date.now() - t) / 6e4)); return m < 60 ? 'hace ' + m + ' min' : m < 1440 ? 'hace ' + Math.round(m / 60) + ' h' : 'hace ' + cu(Math.round(m / 1440), 'día', 'días'); };
const TIPOS = {falla: ['Algo falla', 'Qué estabas haciendo y qué salió mal'], dato: ['Un dato está mal', 'Qué dato, de qué campeón o partida, y qué debería decir'], idea: ['Tengo una idea', 'Qué te gustaría y para qué te serviría']}, TIP1 = {falla: 'Falla', dato: 'Dato mal', idea: 'Idea'};
const ESTADO = {n: 'Nuevo', e: 'En eso', l: 'Listo'}, PLURAL = {n: 'Nuevos', e: 'En eso', l: 'Listos'};
const LUGAR = {juego: 'Dentro de la partida', vivo: 'Draft', builds: 'Builds', tier: 'Tier list', perfil: 'Perfil o historial', review: 'Review', progreso: 'Mi progreso', equipos: 'Equipos', cuenta: 'Cuenta y ajustes', app: 'La app de Windows', otra: 'Otra parte'};
/* en qué pantalla está, para no preguntarlo */
const donde = h => { const [a, b, c] = h.replace(/^#/, '').split('/'); if (a === 'yo' || a === 'perfil') { const s = h.match(/\/(review|informe)/)?.[1]; return s === 'review' ? 'review' : s ? 'progreso' : 'perfil'; } return {draft: 'vivo', vivo: 'vivo', partida: 'vivo', builds: 'builds', tier: 'tier', historial: 'perfil', review: 'review', buscar: 'perfil', partidas: 'progreso', equipos: 'equipos', equipo: 'equipos', inicio: 'equipos', jugadores: 'equipos', cuenta: 'cuenta'}[a] || 'otra'; };
const norm = t => t.normalize('NFD').replace(/[^a-z0-9]/gi, '').toLowerCase(), campeonDe = h => { const m = h.match(/^#builds\/[a-z]+\/([a-z0-9]+)/); return m && ALL.find(c => norm(c) === m[1]) || ''; };
let ult = '', B = null, van = false; // B: lo que se está escribiendo; se queda si se cierra sin enviar
const nota = () => { if (!/^#cuenta/.test(location.hash)) ult = location.hash; }; nota(); addEventListener('hashchange', nota);
const datosDe = () => 'página ' + V + (AV ? ', app ' + AV : '') + ', ' + nave().replace(',', ' en').replace(' en ', ' en ');

/* ---------- el cuadro ---------- */
function caja() { let d = $('tkd'); if (!d) { d = document.createElement('dialog'); d.id = 'tkd'; d.setAttribute('aria-labelledby', 'tkt'); document.body.append(d); } return d; }
export function abre() {
  const d = caja(), h = /^#cuenta/.test(location.hash) ? ult : location.hash;
  if (!R.llave()) d.innerHTML = '<h3 id="tkt">Reportar o sugerir</h3><p class="note">Entra primero con tu Riot ID. Así te podemos avisar cuando quede arreglado.</p><div class="row tkf"><button type="button" class="main" data-rtk="entra">Entrar</button><button type="button" data-rtk="cierra">Cerrar</button></div>';
  else { if (!B || !B.x && !B.foto) B = {k: B?.k || 'falla', x: '', w: h ? donde(h) : 'otra', c: campeonDe(h), foto: ''}; pinta(); }
  if (!d.open) d.showModal(); $('tkx')?.focus();
}
function pinta(msg = '') {
  const [, pista] = TIPOS[B.k]; caja().innerHTML = '<h3 id="tkt">Reportar o sugerir</h3><form id="tkF"><div class="seg tks" role="group" aria-label="Qué es">' + Object.entries(TIPOS).map(([k, [n]]) => '<button type="button" id="tk-' + k + '" data-rtk="tipo" data-v="' + k + '" aria-pressed="' + (B.k === k) + '">' + n + '</button>').join('') + '</div>'
    + '<label for="tkx">Cuéntanos</label><textarea id="tkx" rows="4" maxlength="600" minlength="10" required placeholder="' + pista + '">' + esc(B.x) + '</textarea>'
    + '<label for="tkw">Dónde</label><select id="tkw">' + Object.entries(LUGAR).map(([k, n]) => '<option value="' + k + '"' + (B.w === k ? ' selected' : '') + '>' + n + '</option>').join('') + '</select>'
    + '<div class="tkp">' + (B.foto ? '<img src="' + B.foto + '" alt="Tu captura"><button type="button" data-rtk="sinfoto">Quitar captura</button>' : '<button type="button" id="tkc" data-rtk="foto">Agregar captura</button><span class="note">' + (matchMedia('(pointer:fine)').matches ? 'O pégala con Ctrl + V.' : 'Es opcional.') + '</span>') + '<input type="file" id="tki" accept="image/*" hidden></div>'
    + '<p class="note tkn">También se envía: tu Riot ID, ' + esc(datosDe()) + (B.k === 'falla' && AV >= 7 ? ', tus FPS promedio en LoL' : '') + (B.c ? ', ' + esc(B.c) + ' <button type="button" class="tkq" data-rtk="sincamp" aria-label="No enviar ' + esc(B.c) + '">Quitar</button>' : '') + '. Lo lee solo quien hace Quinteto.' + (B.foto ? ' Revisa que en la captura no salga nada privado.' : '') + '</p>'
    + '<p id="tkm" class="tkm" role="alert">' + esc(msg) + '</p><div class="row tkf"><button class="main" id="tke"' + (van ? ' disabled' : '') + '>' + (van ? 'Enviando…' : 'Enviar') + '</button><button type="button" data-rtk="cierra">Cancelar</button></div></form>';
}
const lee = () => { if ($('tkx')) { B.x = $('tkx').value; B.w = $('tkw').value; } };
async function manda() {
  if (van) return; lee(); if (B.x.trim().length < 10) { pinta('Cuéntalo con un poco más de detalle.'); $('tkx').focus(); return; } van = true; pinta();
  try { await R.pide('reporte', {k: B.k, x: B.x, w: B.w, c: B.c, foto: B.foto || undefined, v: V, a: AV ? String(AV) : '', n: nave(), fp: B.k === 'falla' ? await resumen() : ''}); B = null; MIS = null; caja().innerHTML = '<h3 id="tkt" tabindex="-1">Enviado</h3><p>Gracias. Cuando quede listo te avisamos aquí mismo.</p><div class="row tkf"><button type="button" class="main" data-rtk="cierra">Entendido</button><button type="button" data-rtk="mios">Ver mis reportes</button></div>'; $('tkt').focus(); if ($('tkM')) mios(); }
  catch (x) { van = false; if (caja().open) pinta(x.t || 'No se pudo enviar. Prueba otra vez.'); else R.di(x.t || 'No se pudo enviar tu reporte.'); } finally { van = false; }
}
/* la captura se achica aquí hasta que quepa: nunca sale del dispositivo la original */
async function foto(f) {
  if (!f || !/^image\//.test(f.type)) return; lee(); let b; try { b = await createImageBitmap(f); } catch { return pinta('Esa imagen no se pudo abrir. Prueba con otra.'); }
  const c = document.createElement('canvas'); let r = '';
  for (const [lado, q] of [[1600, .8], [1600, .6], [1280, .6], [1000, .55], [800, .5]]) { const e = Math.min(1, lado / Math.max(b.width, b.height)); c.width = Math.max(1, Math.round(b.width * e)); c.height = Math.max(1, Math.round(b.height * e)); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); r = c.toDataURL('image/webp', q); if (!r.startsWith('data:image/webp')) r = c.toDataURL('image/jpeg', q); if (r.length <= 34e4) break; }
  b.close?.(); if (!B) return; if (r.length > 34e4) return pinta('Esa imagen es muy pesada. Prueba con un recorte.'); lee(); B.foto = r; pinta(); $('tke').focus();
}

/* ---------- lo que reportó esta persona ---------- */
let MIS = null, misE = '';
export const tarjeta = () => '<section class="card" id="tkM"></section>' + (R.cuida() ? '<section class="card" id="tkT"></section>' : '');
function pintaM() {
  const e = $('tkM'); if (!e) return; e.innerHTML = '<h2 class="h0">Reportar o sugerir</h2><p class="note">¿Algo falla, un dato está mal o tienes una idea? Escríbelo aquí y mira en qué va.</p><div class="row" style="margin-top:14px"><button type="button" class="main" data-tic>Reportar o sugerir</button></div>'
    + (misE ? '<p class="note">' + esc(misE) + '</p>' : MIS?.length ? '<ul class="bpas tkl">' + MIS.slice(0, 8).map(x => '<li><span><b>' + esc(x.x) + '</b><small>' + TIP1[x.k] + ', ' + hace(x.at) + '</small>' + (x.r ? '<small class="tkr">Respuesta: ' + esc(x.r) + '</small>' : '') + '</span>' + marca(x.e) + '</li>').join('') + '</ul>' : '');
}
const marca = e => '<i class="tke ' + e + '">' + ESTADO[e] + '</i>';
export async function mios() { pintaM(); if (R.cuida()) pintaR(); try { MIS = (await R.pide('reportes', {visto: 1})).l; misE = ''; quitaAviso(); } catch (x) { misE = x.t || 'No se pudo leer tu lista.'; } pintaM(); if (R.cuida()) casos(); }

/* ---------- «ya quedó lo que reportaste» ---------- */
const quitaAviso = () => { $('tkA')?.remove(); };
export function avisa(av) {
  if (!av?.length || $('tkA') || $('tkM')) return; const e = document.createElement('div'), [a] = av; e.id = 'tkA'; e.className = 'card'; e.setAttribute('role', 'status');
  e.innerHTML = '<p><b>' + (av.length > 1 ? 'Ya quedaron ' + av.length + ' cosas que reportaste.' : 'Ya quedó lo que reportaste.') + '</b> ' + (av.length > 1 ? '' : '«' + esc(a.x) + '».' + (a.r ? ' ' + esc(a.r) : '')) + '</p><button type="button" class="main" data-rtk="veo">' + (av.length > 1 ? 'Ver cuáles' : 'Ver mis reportes') + '</button><button type="button" data-rtk="leido">Entendido</button>';
  $('apn')?.after(e);
}

/* ---------- la lista de quien cuida la página ---------- */
let T = null, tE = '', ver = 'n', cierra = '', junta = '', FO = {}, abT = new Set();
const grupos = () => { const m = new Map(); for (const x of T || []) (m.get(x.g) || m.set(x.g, []).get(x.g)).push(x); return [...m.values()].map(l => ({l, a: l[0], e: l[0].e, p: new Set(l.map(x => x.p)).size, at: Math.max(...l.map(x => x.at))})).sort((a, b) => b.p - a.p || b.at - a.at); };
const cuantos = G => ({n: G.filter(g => g.e === 'n').length, e: G.filter(g => g.e === 'e').length, l: G.filter(g => g.e === 'l').length});
function pintaR() { const e = $('tkT'); if (!e) return; const c = T && cuantos(grupos()); e.innerHTML = '<h2 class="h0">Reportes de la gente</h2><p class="note">' + (tE ? esc(tE) : !c ? 'Leyendo…' : c.n + c.e ? (c.n ? cu(c.n, 'nuevo', 'nuevos') : 'Ninguno nuevo') + (c.e ? ' y ' + c.e + ' en eso' : '') + '. Solo los ves tú.' : 'No hay ninguno pendiente. Solo los ves tú.') + '</p>' + (tE ? '' : '<div class="row" style="margin-top:14px"><a class="btn' + (c?.n ? ' main' : '') + '" href="#cuenta/reportes">Abrir la lista</a></div>'); }
async function casos(d = {}) { try { T = (await R.pide('casos', d)).l; tE = ''; R.cambio(grupos().filter(g => g.e === 'n')); } catch (x) { if (T && x.message !== 'dueno') { R.di(x.t || 'No se pudo guardar.'); return; } tE = x.message === 'dueno' ? 'Ábrelos en el dispositivo donde ya tenías tu cuenta de antes.' : x.t || 'No se pudo leer la lista.'; } pintaR(); pintaT(); }
const linea = x => [LUGAR[x.w] || '', x.c, x.a && 'app ' + x.a, x.v && 'página ' + x.v, x.nv && x.nv.replace(',', ' en'), x.fp && 'FPS: ' + x.fp].filter(Boolean).join(', ');
const texto = g => g.l.map(x => TIP1[x.k] + ': ' + x.x + ' | ' + linea(x) + ' | ' + new Date(x.at).toISOString().slice(0, 16) + (x.f ? ' | con captura' : '')).join('\n');
const uno = (x, sep) => '<p class="tkx">' + esc(x.x) + '</p><p class="tkd">' + esc(x.q || 'Cuenta borrada') + ', ' + hace(x.at) + (linea(x) ? '. ' + esc(linea(x)) : '') + '</p>' + (x.f ? FO[x.id] ? '<img class="tkfo" src="' + esc(FO[x.id]) + '" alt="Captura de ' + esc(x.q) + '">' : '<button type="button" data-rtk="ver" data-v="' + x.id + '">Ver captura</button>' : '') + (sep ? '<button type="button" data-rtk="separa" data-v="' + x.id + '">Es otra cosa, separar</button>' : '');
function pintaT() {
  const v = $('tkL'); if (!v) return; if (tE) { v.innerHTML = '<p class="note">' + esc(tE) + '</p>'; return; } if (!T) { v.innerHTML = '<p class="note">Leyendo…</p>'; return; }
  const G = grupos(), c = cuantos(G), L = G.filter(g => g.e === ver), otros = a => G.filter(g => g.e !== 'l' && g.a.g !== a.g);
  v.innerHTML = '<div class="row tkh"><div class="seg" role="group" aria-label="Cuáles ver">' + Object.keys(PLURAL).map(k => '<button type="button" id="tkv-' + k + '" data-rtk="cual" data-v="' + k + '" aria-pressed="' + (ver === k) + '">' + PLURAL[k] + ' <span>' + c[k] + '</span></button>').join('') + '</div>' + (L.length && ver !== 'l' ? '<button type="button" data-rtk="copiat">Copiar todos</button>' : '') + '</div>'
    + (L.length ? '<div class="tkg">' + L.map(g => { const a = g.a, i = a.id, o = otros(a); return '<article class="card" id="tkc-' + i + '"><div class="tkc"><b>' + TIP1[a.k] + '</b>' + (g.p > 1 ? '<span class="tkn2">Les pasa a ' + g.p + '</span>' : '') + '</div>' + uno(a, false)
      + (g.l.length > 1 ? '<details' + (abT.has(a.g) ? ' open' : '') + ' data-tkg="' + a.g + '"><summary>' + (g.l.length === 2 ? 'Ver el otro reporte' : 'Ver los otros ' + (g.l.length - 1)) + '</summary>' + g.l.slice(1).map(x => '<div>' + uno(x, true) + '</div>').join('') + '</details>' : '') + (a.r ? '<p class="tkd">Respuesta: ' + esc(a.r) + '</p>' : '')
      + (cierra === i ? '<form data-tkr="' + i + '"><label for="tkR">Qué les decimos (opcional)</label><input id="tkR" maxlength="200" autocomplete="off" placeholder="Por ejemplo: arreglado en la 6.0"><div class="row"><button class="main">Marcar listo y avisar</button><button type="button" data-rtk="nocierra">Cancelar</button></div></form>'
        : junta === i ? '<form data-tkj="' + i + '"><label for="tkJ">Es lo mismo que</label><select id="tkJ">' + o.map(z => '<option value="' + z.a.id + '">' + esc(z.a.x.slice(0, 70)) + '</option>').join('') + '</select><div class="row"><button class="main">Juntar</button><button type="button" data-rtk="nojunta">Cancelar</button></div></form>'
        : '<div class="row tka">' + (g.e === 'n' ? '<button type="button" class="main" data-rtk="est" data-e="e" data-v="' + i + '">Me pongo con esto</button>' : '') + (g.e !== 'l' ? '<button type="button"' + (g.e === 'e' ? ' class="main"' : '') + ' data-rtk="listo" data-v="' + i + '">Listo</button>' : '') + (g.e !== 'n' ? '<button type="button" data-rtk="est" data-e="' + (g.e === 'l' ? 'e' : 'n') + '" data-v="' + i + '">' + (g.e === 'l' ? 'Volver a abrir' : 'Dejar para después') + '</button>' : '') + (o.length && g.e !== 'l' ? '<button type="button" data-rtk="junta" data-v="' + i + '">Juntar con otro</button>' : '') + '<button type="button" data-rtk="copia" data-v="' + i + '">Copiar</button><button type="button" class="pel" data-rtk="borra" data-v="' + i + '">Borrar</button></div>') + '</article>'; }).join('') + '</div>'
      : '<p class="note tkz">' + {n: 'No hay reportes nuevos.', e: 'No hay ninguno en eso. Los que marques con «Me pongo con esto» salen aquí.', l: 'Aquí quedan los que marques como listos, durante 30 días.'}[ver] + '</p>');
}
export function lista() { $('v').innerHTML = '<h1 class="t">Reportes de la gente</h1><p class="lead">Primero lo que le pasa a más personas. Al marcar uno como listo, se le avisa a quien lo mandó.</p><div id="tkL"></div><p style="margin-top:22px"><a class="btn" href="#cuenta">Volver a Cuenta</a></p>'; if (!R.cuida()) tE = 'Esta lista solo la ve quien hace Quinteto.'; pintaT(); if (R.cuida()) { tE = ''; pintaT(); casos(); } }

/* ---------- toques ---------- */
const vuelveA = i => $(i)?.focus({preventScroll: true});
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-tic],[data-rtk]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); if (b.dataset.tic !== undefined) return abre(); const {rtk: tk, v} = b.dataset;
  if (tk === 'cierra') { if (B) lee(); caja().close(); } else if (tk === 'entra') { caja().close(); location.hash = 'cuenta'; } else if (tk === 'mios' || tk === 'veo') { if ($('tkd')?.open) caja().close(); quitaAviso(); if (location.hash === '#cuenta') $('tkM')?.scrollIntoView({block: 'center'}); else { irA = 1; location.hash = 'cuenta'; } }
  else if (tk === 'leido') { quitaAviso(); R.pide('reportes', {visto: 1}).catch(() => {}); }
  else if (tk === 'tipo') { lee(); B.k = v; pinta(); vuelveA('tk-' + v); } else if (tk === 'foto') $('tki').click(); else if (tk === 'sinfoto') { lee(); B.foto = ''; pinta(); vuelveA('tkc'); } else if (tk === 'sincamp') { lee(); B.c = ''; pinta(); vuelveA('tke'); }
  else if (tk === 'cual') { ver = v; cierra = junta = ''; pintaT(); vuelveA('tkv-' + v); }
  else if (tk === 'ver') { b.disabled = true; b.textContent = 'Abriendo…'; try { const f = (await R.pide('foto', {id: v})).foto; if (!/^data:image\/(webp|jpeg);base64,[A-Za-z0-9+/=]+$/.test(f)) throw 0; FO[v] = f; } catch (x) { R.di(x?.t || 'La captura no se pudo abrir.'); } pintaT(); }
  else if (tk === 'est') { b.disabled = true; await casos({id: v, e: b.dataset.e}); R.di(b.dataset.e === 'e' ? 'Queda en «En eso».' : 'Vuelve a «Nuevos».'); }
  else if (tk === 'listo') { cierra = v; junta = ''; pintaT(); $('tkR')?.focus(); } else if (tk === 'nocierra' || tk === 'nojunta') { cierra = junta = ''; pintaT(); }
  else if (tk === 'junta') { junta = v; cierra = ''; pintaT(); $('tkJ')?.focus(); } else if (tk === 'separa') { b.disabled = true; await casos({id: v, separa: 1}); R.di('Separado.'); }
  else if (tk === 'borra') { if (confirm('¿Borrar este reporte? No se puede deshacer y no se le avisa a nadie.')) await casos({id: v, borra: 1}); }
  else if (tk === 'copia' || tk === 'copiat') { const G = grupos().filter(g => tk === 'copia' ? g.a.id === v : g.e === ver); try { await R.copia(G.map(texto).join('\n\n')); R.di('Copiado.'); } catch (x) { R.di(x.t || 'No se pudo copiar.'); } }
});
let irA = 0;
export const baja = () => { if (irA) { irA = 0; $('tkM')?.scrollIntoView({block: 'center'}); } };
document.addEventListener('submit', async e => { const f = e.target; if (f.id === 'tkF') { e.preventDefault(); manda(); } else if (f.dataset.tkr) { e.preventDefault(); const r = $('tkR').value; cierra = ''; await casos({id: f.dataset.tkr, e: 'l', r}); R.di('Listo. Les avisamos.'); } else if (f.dataset.tkj) { e.preventDefault(); junta = ''; const o = $('tkJ').value; await casos({id: f.dataset.tkj, junta: o}); R.di('Juntados.'); } });
document.addEventListener('change', e => { if (e.target.id === 'tki') foto(e.target.files[0]); });
document.addEventListener('paste', e => { if (!$('tkd')?.open || !B) return; const f = [...e.clipboardData?.files || []].find(x => /^image\//.test(x.type)); if (f) { e.preventDefault(); foto(f); } });
document.addEventListener('toggle', e => { const g = e.target.dataset?.tkg; if (g) e.target.open ? abT.add(g) : abT.delete(g); }, true);
document.addEventListener('cancel', e => { if (e.target.id === 'tkd' && B) lee(); }, true);
