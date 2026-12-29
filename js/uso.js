// Qué pantallas se usan, sin saber quién: una vez al día por pantalla y por dispositivo se manda su nombre, y nada más. Sin cuenta, sin Riot ID y sin guardar la IP.
// También lo que ve quien cuida la página: ese resumen y el respaldo de cuentas y equipos.
import {SERVIDOR} from './config.js?v=20261229c';
const G = 'quinteto-uso', app = new URLSearchParams(location.search).has('app'), local = /^(localhost|127\.)/.test(location.hostname), hoy = () => new Date(Date.now() - 216e5).toISOString().slice(0, 10), esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const lee = () => { try { return JSON.parse(localStorage[G] || '{}'); } catch { return {}; } };
export function pantalla(h) { const [a, , c = ''] = h.replace(/^#/, '').split('/'); return /\/review/.test(h) && /^#?(yo|perfil)/.test(h) ? 'review' : /\/informe|\/progreso/.test(h) ? 'progreso' : /^#cuenta\/celular/.test(h) ? 'celular' : {'': 'inicio', yo: 'perfil', pf: 'perfil', unirse: 'portada', beta: 'portada', llave: 'perfil'}[a] || a; }
let falta = [], T = 0;
export function marca(w = pantalla(location.hash)) {
  if (local && !localStorage['quinteto-prueba'] || navigator.globalPrivacyControl) return; const d = hoy(); let y = lee(); if (y.d !== d) y = {d, l: []}; if (y.l.includes(w)) return; y.l.push(w); falta.push(w); try { localStorage[G] = JSON.stringify(y); } catch { return; }
  clearTimeout(T); T = setTimeout(manda, 20e3);
}
function manda() { clearTimeout(T); if (!falta.length) return; const y = lee(), u = y.u ? 0 : 1; if (u) try { localStorage[G] = JSON.stringify({...y, u: 1}); } catch {} const l = falta; falta = []; fetch(SERVIDOR + '/q/usa', {method: 'POST', headers: {'content-type': 'application/json'}, keepalive: true, body: JSON.stringify({l, u, a: app ? 1 : 0, c: !app && matchMedia('(max-width:700px)').matches ? 1 : 0})}).catch(() => {}); }
document.addEventListener('visibilitychange', () => { if (document.hidden) manda(); }); addEventListener('pagehide', manda);

/* ---------- solo para quien cuida la página ---------- */
const NOM = {portada: 'Portada', perfil: 'Perfil', review: 'Review', progreso: 'Progreso', buscar: 'Buscar jugador', equipos: 'Lista de equipos', equipo: 'Un equipo', cuenta: 'Cuenta', draft: 'Preparar draft', vivo: 'Draft', builds: 'Builds', tier: 'Tier list', inicio: 'Inicio del equipo', jugadores: 'Jugadores', partida: 'Ejemplo de partida', celular: 'Conectar celular', mando: 'Control en el celular'}, cu = (n, a, b) => n + ' ' + (n === 1 ? a : b);
export async function resumen(e, r, pide, di) {
  if (r) r.innerHTML = '<h2 class="h0">Respaldo de cuentas y equipos</h2><p class="note">Un archivo con las cuentas, los equipos, sus drafts, baneos y metas. Trae nombres de personas: guárdalo en un lugar tuyo y no lo compartas. Sirve 30 días; borra los más viejos.</p><div class="row" style="margin-top:14px"><button type="button" class="main" data-resp="baja">Descargar respaldo</button><button type="button" data-resp="sube">Devolver lo que falte</button></div><p class="note" id="respM" role="status"></p><input type="file" id="respF" accept="application/json,.json" hidden>';
  if (r) r.onclick = ev => { const k = ev.target.dataset?.resp; if (k === 'baja') baja(ev.target, pide); else if (k === 'sube') r.querySelector('#respF').click(); };
  if (r) r.querySelector('#respF').onchange = ev => { const f = ev.target.files[0]; ev.target.value = ''; if (f) sube(f, pide); };
  if (!e) return; const cab = '<h2 class="h0">Qué pantallas se usan</h2>'; e.innerHTML = cab + '<p class="note">Leyendo…</p>'; let l; try { l = (await pide('usos')).l; } catch (x) { e.innerHTML = cab + '<p class="note">' + (x.message === 'dueno' ? 'Ábrelo en el dispositivo donde ya tenías tu cuenta de antes.' : esc(x.t || 'No se pudo leer.')) + '</p>'; return; }
  const S = l.slice(-7), s = k => S.reduce((a, x) => a + (x[k] || 0), 0), W = {}; for (const x of S) for (const k in x.w) W[k] = (W[k] || 0) + x.w[k]; const o = Object.entries(W).sort((a, b) => b[1] - a[1]), m = o[0]?.[1] || 1, no = Object.keys(NOM).filter(k => !W[k]);
  e.innerHTML = cab + (o.length ? '<p class="note">' + (S.length > 1 ? 'Los últimos ' + S.length + ' días con visitas: ' : 'Hasta ahora, un día: ') + cu(+(s('n') / S.length).toFixed(1), 'dispositivo', 'dispositivos').replace('.', ',') + ' por día. De cada 10, ' + Math.round(s('a') / Math.max(1, s('n')) * 10) + ' con la app y ' + Math.round(s('c') / Math.max(1, s('n')) * 10) + ' con el celular. No dice quién.</p><ul class="usl">' + o.map(([k, n]) => '<li><span>' + (NOM[k] || esc(k)) + '</span><i style="--w:' + Math.round(n / m * 100) + '%"></i><b>' + n + '</b></li>').join('') + '</ul>' + (no.length ? '<p class="note">Nadie abrió: ' + no.map(k => NOM[k].toLowerCase()).join(', ') + '.</p>' : '') : '<p class="note">Todavía no hay visitas contadas. Cuenta desde esta versión: cuántos dispositivos abren cada pantalla en un día, sin decir quién.</p>');
}
const dice = t => { const m = document.getElementById('respM'); if (m) m.textContent = t; };
async function baja(b, pide) {
  b.disabled = true; dice('Preparando el archivo…'); try {
    let s = {p: 'c:', ini: ''}, l = [], at = 0; for (let i = 0; s && i < 200; i++) { const x = await pide('respaldo', s); l.push(...x.l); at ||= x.at; s = x.sig; } if (s) throw Error();
    const u = URL.createObjectURL(new Blob([JSON.stringify({quinteto: 1, at, l})], {type: 'application/json'})), a = document.createElement('a'); a.href = u; a.download = 'Quinteto-respaldo-' + hoy() + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 6e4);
    const n = k => l.filter(x => x[0].startsWith(k)).length; dice('Listo: ' + cu(n('c:'), 'sesión', 'sesiones') + ' y ' + cu(n('e:'), 'equipo', 'equipos') + '. Quedó en tus descargas.');
  } catch (x) { dice(x.message === 'dueno' ? 'Ábrelo en el dispositivo donde ya tenías tu cuenta de antes.' : x.t || 'No se pudo. Prueba otra vez.'); } b.disabled = false;
}
async function sube(f, pide) {
  let j; try { j = JSON.parse(await f.text()); } catch {} if (j?.quinteto !== 1 || !Array.isArray(j.l)) return dice('Ese archivo no es un respaldo de Quinteto.');
  if (!confirm('Se agregan solo las cuentas y equipos que falten. Lo que existe ahora no cambia. ¿Seguir?')) return; dice('Devolviendo lo que falta…');
  let n = 0, i = 0; try { while (i < j.l.length) { const t = []; let p = 0; while (i < j.l.length && t.length < 100) { const k = JSON.stringify(j.l[i]).length; if (t.length && p + k > 3e5) break; p += k; t.push(j.l[i++]); } n += (await pide('respaldo', {sube: t, at: j.at})).n; } dice(n ? 'Listo: volvieron ' + n + ' datos que faltaban.' : 'No faltaba nada.'); } catch (x) { dice(x.message === 'viejo' ? 'Ese respaldo tiene más de 30 días y ya no se puede usar.' : x.t || 'Se cortó a la mitad. Puedes repetirlo sin problema.'); }
}
