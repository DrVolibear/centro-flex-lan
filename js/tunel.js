// El puente entre la app de la PC y el celular. Todo lo que pasa va cifrado con una clave (K) que la PC hace y que viaja solo dentro del código QR: el servidor une los dos lados, pero no puede leer ni inventar nada.
const aT = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), deT = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt());
const ABC = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const clave = () => aT(crypto.getRandomValues(new Uint8Array(32))), azar = n => { let s = ''; while (s.length < n) for (const x of crypto.getRandomValues(new Uint8Array(n))) if (x < 224 && s.length < n) s += ABC[x % 56]; return s; };
export const huella = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(x => x.toString(16).padStart(2, '0')).join('');
/* cada lado firma con su nombre: un mensaje de la PC no se puede devolver como si fuera del celular */
export async function cifra(K, yo) {
  const k = await crypto.subtle.importKey('raw', deT(K), 'AES-GCM', false, ['encrypt', 'decrypt']), de = l => new TextEncoder().encode('quinteto-' + l), otro = yo === 'pc' ? 'tel' : 'pc';
  return {cierra: async x => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({name: 'AES-GCM', iv, additionalData: de(yo)}, k, new TextEncoder().encode(JSON.stringify(x)))), t = new Uint8Array(12 + c.length); t.set(iv); t.set(c, 12); return t; },
    abre: async b => { b = new Uint8Array(b); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name: 'AES-GCM', iv: b.slice(0, 12), additionalData: de(otro)}, k, b.slice(12)))); }};
}
/* la conexión, que se vuelve a abrir sola. cambio('si' | 'no' | 'fuera' | 'otra'): fuera = ese enlace ya no existe; otra = se abrió en otro lado */
export function tubo({base, sala, ficha, K, yo, recibe, aviso, cambio}) {
  let w = null, de = 0, va = 0, t = 0, pulso = 0, vivo = 0, fin = false, C = null, fila = Promise.resolve(); const espera = [500, 1500, 4000, 8000, 15000];
  const cierra = () => { clearInterval(pulso); clearTimeout(t); if (w) { w.onclose = w.onmessage = w.onopen = null; try { w.close(); } catch {} w = null; } };
  const abre = async () => {
    cierra(); if (fin) return; de = Date.now(); C ??= await cifra(K, yo); if (fin || w) return; let x; try { x = w = new WebSocket(base.replace(/^http/, 'ws') + '/cel/' + sala, ['quinteto', ficha()]); } catch { return luego(); } x.binaryType = 'arraybuffer';
    x.onopen = () => { va = 0; vivo = Date.now(); pulso = setInterval(() => { if (Date.now() - vivo > 45e3) return abre(); try { x.send('p'); } catch {} }, 2e4); cambio('si'); };
    x.onmessage = e => { vivo = Date.now(); if (e.data === 'P') return; if (typeof e.data === 'string') { let j; try { j = JSON.parse(e.data); } catch { return; } return aviso(j); } fila = fila.then(async () => { let j; try { j = await C.abre(e.data); } catch { return; } await recibe(j); }).catch(x => console.error('enlace', x)); };
    x.onclose = e => { clearInterval(pulso); w = null; if (e.code === 4004 || e.code === 4001) { fin = true; return cambio(e.code === 4004 ? 'fuera' : 'otra'); } cambio('no'); luego(); };
  };
  const luego = () => { clearTimeout(t); if (!fin) t = setTimeout(abre, espera[Math.min(va++, 4)]); }, ya = () => { if (!fin && !document.hidden && (!w || w.readyState > 1 || Date.now() - vivo > 3e4)) { va = 0; abre(); } };
  addEventListener('online', ya); document.addEventListener('visibilitychange', ya); abre();
  return {manda: async x => { if (w?.readyState !== 1) return false; const b = await C.cierra(x); if (w?.readyState !== 1) return false; w.send(b); return true; }, pide: x => { if (w?.readyState === 1) w.send(JSON.stringify(x)); }, late: () => { if (w?.readyState === 1 && Date.now() - vivo > 2e4) try { w.send('p'); } catch {} }, renueva: () => { va = 0; if (!fin && !(w?.readyState === 0 && Date.now() - de < 6e3)) abre(); }, abierto: () => w?.readyState === 1, fin: () => { fin = true; cierra(); removeEventListener('online', ya); document.removeEventListener('visibilitychange', ya); }};
}
