// Quinteto vive en quinteto.app. Quien todavía entra por la dirección de GitHub pasa a la nueva con su cuenta, sus ajustes y su lugar en el equipo.
// Lo guardado viaja cifrado en el propio enlace, que se borra al llegar. El servidor solo guarda la clave de ese viaje: diez minutos y para un solo uso.
import {SERVIDOR} from './config.js?v=20261227h';
const ANTES = 'https://drvolibear.github.io', AHORA = 'https://quinteto.app', TOPE = 60000, DB = 'firebaseLocalStorageDb', T = 'firebaseLocalStorage';
const b64 = b => { let s = ''; for (const x of b) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const de64 = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const pide = async (op, d) => { const r = await fetch(SERVIDOR + '/q/' + op, {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify(d), signal: AbortSignal.timeout(9000)}); if (!r.ok) throw Error(op + ' ' + r.status); return r.json(); };
const abre = (n, crea) => new Promise((si, no) => { const q = indexedDB.open(DB, 1); q.onupgradeneeded = () => q.result.createObjectStore(T, {keyPath: 'fbase_key'}); q.onerror = no; q.onsuccess = () => { const d = q.result, w = d.transaction(T, crea ? 'readwrite' : 'readonly'), a = w.objectStore(T).getAll(); a.onsuccess = () => { if (crea && !a.result.length) n.forEach(x => w.objectStore(T).put(x)); }; w.onerror = no; w.oncomplete = () => { d.close(); si(a.result); }; }; });
/* lo que tiene sentido llevar: todo menos las copias grandes, que se vuelven a leer solas */
function guardado() {
  const l = {}; let n = 0;
  for (const k of Object.keys(localStorage).filter(k => /^(flex|quinteto)-/.test(k) && !/^(flex-(servidor|ver|v)|quinteto-(tier2.*|mudanza))$/.test(k)).sort((a, b) => localStorage[a].length - localStorage[b].length)) { const v = localStorage[k]; if (n + k.length + v.length > TOPE) break; n += k.length + v.length; l[k] = v; }
  return l;
}
export async function lleva() {
  await fetch(AHORA + '/riot.txt', {mode: 'no-cors', cache: 'no-store', signal: AbortSignal.timeout(6000)}); // si la nueva no abre aquí, se queda en esta
  const l = guardado(); let f = []; try { f = await abre([], true); } catch {}
  if (!l['quinteto-llave'] && !l['flex-yo'] && !f.length) return location.replace(AHORA + '/' + location.hash);
  const k = crypto.getRandomValues(new Uint8Array(32)), iv = crypto.getRandomValues(new Uint8Array(12)), ll = await crypto.subtle.importKey('raw', k, 'AES-GCM', false, ['encrypt']);
  const x = new Uint8Array(await crypto.subtle.encrypt({name: 'AES-GCM', iv}, ll, new TextEncoder().encode(JSON.stringify({l, f, h: location.hash})))), {c} = await pide('muda', {k: b64(k)});
  location.replace(AHORA + '/#mudanza/' + c + '/' + b64(iv) + b64(x));
}
async function recibe(c, t) {
  history.replaceState(null, '', location.pathname);
  if (!document.referrer.startsWith(ANTES + '/')) return; // un enlace de otra parte no puede poner una cuenta aquí
  const {k} = await pide('mudado', {c}), ll = await crypto.subtle.importKey('raw', de64(k), 'AES-GCM', false, ['decrypt']);
  const {l, f, h} = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name: 'AES-GCM', iv: de64(t.slice(0, 16))}, ll, de64(t.slice(16)))));
  if (!localStorage['quinteto-mudanza']) {
    const ya = localStorage['quinteto-llave'];
    for (const [q, v] of Object.entries(l)) if (/^(flex|quinteto)-/.test(q) && (!ya || localStorage[q] === undefined)) localStorage[q] = v;
    if (f.length) try { await abre(f, true); } catch {}
    localStorage['quinteto-mudanza'] = '1';
  }
  if (/^#[^<>"]*$/.test(h)) history.replaceState(null, '', location.pathname + h); location.reload();
}
const cartel = t => { const e = document.createElement('div'); e.className = 'mudz'; e.setAttribute('role', 'status'); e.innerHTML = t; document.body.append(e); return e; };
if (location.origin === ANTES && window.top === window.self && !window.chrome?.webview && !new URLSearchParams(location.search).has('app')) {
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone === true) { // instalada en el celular: esa copia no puede cambiar de dirección sola
    const e = cartel('<div><b>Quinteto se mudó a quinteto.app</b><p>Ábrela ahí, con tu cuenta puesta, e instálala otra vez. Después borra esta copia.</p><button type="button" class="main">Abrir quinteto.app</button></div>'); e.classList.add('abajo');
    e.querySelector('button').onclick = async v => { v.target.disabled = true; try { await lleva(); } catch { location.href = AHORA + '/'; } };
  } else { const e = cartel('<div><b>Quinteto ahora está en quinteto.app</b><p>Pasando tu cuenta y tus ajustes…</p></div>'); lleva().catch(x => { console.warn('mudanza', x); e.remove(); }); }
}
const m = location.origin === AHORA && location.hash.match(/^#mudanza\/([a-z0-9]{20})\/([\w-]{40,})$/);
if (m) { const e = cartel('<div><b>Ya estás en quinteto.app</b><p>Poniendo tu cuenta y tus ajustes…</p></div>'); recibe(m[1], m[2]).catch(x => console.warn('mudanza', x)).finally(() => setTimeout(() => e.remove(), 400)); }
