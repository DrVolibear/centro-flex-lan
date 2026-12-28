// El aviso que llega al celular con la pantalla apagada. La PC lo cifra para ese celular (RFC 8291), el servidor se lo entrega a Google, Apple, Mozilla o Microsoft, y ninguno de ellos puede leerlo.
const aT = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), deT = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt()), te = t => new TextEncoder().encode(t);
const junta = (...l) => { const s = new Uint8Array(l.reduce((a, x) => a + x.length, 0)); let i = 0; for (const x of l) { s.set(x, i); i += x.length; } return s; }, EC = {name: 'ECDH', namedCurve: 'P-256'};
const saca = async (sal, ikm, info, n) => new Uint8Array(await crypto.subtle.deriveBits({name: 'HKDF', hash: 'SHA-256', salt: sal, info}, await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), n * 8));

/* ---------- en la PC ---------- */
/* s: {e: dirección, p: clave del celular, a: secreto}. fijo es solo para la prueba con el ejemplo de la norma */
export async function sella(s, x, fijo) {
  const mio = fijo?.par || await crypto.subtle.generateKey(EC, true, ['deriveBits']), sal = fijo?.sal || crypto.getRandomValues(new Uint8Array(16)), p = deT(s.p), yo = new Uint8Array(await crypto.subtle.exportKey('raw', mio.publicKey));
  const nos = new Uint8Array(await crypto.subtle.deriveBits({name: 'ECDH', public: await crypto.subtle.importKey('raw', p, EC, false, [])}, mio.privateKey, 256)), ikm = await saca(deT(s.a), nos, junta(te('WebPush: info\0'), p, yo), 32);
  const k = await crypto.subtle.importKey('raw', await saca(sal, ikm, te('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']), iv = await saca(sal, ikm, te('Content-Encoding: nonce\0'), 12);
  return aT(junta(sal, new Uint8Array([0, 0, 16, 0, 65]), yo, new Uint8Array(await crypto.subtle.encrypt({name: 'AES-GCM', iv}, k, junta(te(typeof x === 'string' ? x : JSON.stringify(x)), new Uint8Array([2]))))));
}
export const vale = s => !!s && typeof s.e === 'string' && /^https:\/\/[^\s]{10,900}$/.test(s.e) && /^[\w-]{87}$/.test(s.p) && /^[\w-]{22}$/.test(s.a);

/* ---------- en el celular ---------- */
const IOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1, puesta = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const de = s => { const j = s.toJSON(); return {e: s.endpoint, p: j.keys?.p256dh, a: j.keys?.auth}; };
/* 'no': este navegador no puede. 'inicio': iPhone, falta ponerlo en la pantalla de inicio */
export const puede = () => IOS() && !puesta() ? 'inicio' : 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window ? Notification.permission === 'denied' ? 'negado' : 'si' : 'no';
const reg = async () => { await navigator.serviceWorker.register('sw.js'); return navigator.serviceWorker.ready; };
export async function hay() { try { if (puede() !== 'si' || Notification.permission !== 'granted') return null; const s = await (await reg()).pushManager.getSubscription(); return s ? de(s) : null; } catch { return null; } }
/* k: la clave pública de esta sala. Si el celular tenía el aviso de otra sala, se cambia */
export async function prende(k) {
  const r = await reg(), v = await r.pushManager.getSubscription(), b = v?.options?.applicationServerKey; if (v && b && aT(b) === k) return de(v); if (v) await v.unsubscribe();
  return de(await r.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: deT(k)}));
}
export async function apaga() { try { const r = await navigator.serviceWorker?.getRegistration(), s = await r?.pushManager?.getSubscription(); await s?.unsubscribe(); } catch {} }
export async function limpia() { try { const r = await navigator.serviceWorker?.getRegistration(); for (const n of await r?.getNotifications({tag: 'quinteto-lol'}) || []) n.close(); } catch {} }
/* tocó «Aceptar» en la notificación: lo escribe sw.js, y vale quince segundos */
export async function tocado() { try { const c = await caches.open('quinteto-aviso'), r = await c.match('si'); if (!r) return 0; await c.delete('si'); const t = +await r.text(); return Date.now() - t < 15e3 ? t : 0; } catch { return 0; } }
