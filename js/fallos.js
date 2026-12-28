// Avisos de fallos propios: si algo se rompe en la página, llega al servidor de Quinteto qué fue, en qué archivo y con qué versión.
// Sin cuenta, sin nombres y sin dirección IP. Lo escrito entre comillas se borra, por si trae algo de la persona.
import {SERVIDOR} from './config.js?v=20261228a';
const V = import.meta.url.match(/v=(\w+)/)?.[1] || '', dentro = location.pathname.includes('overlay'), local = /^(localhost|127\.)/.test(location.hostname);
/* sin internet, pedidos cortados y bloqueos del navegador no son fallos de la página */
const COMUN = /failed to fetch|load failed|networkerror|network request|importing a module|dynamically imported|resizeobserver|script error|the operation was aborted|signal timed out|the play\(\) request|not allowed by the user|document is not focused/i;
export const limpia = t => String(t ?? '').replace(/"[^"]*"|«[^»]*»|“[^”]*”|`[^`]*`/g, '"…"').replace(/'(?![\w$.]{1,40}')[^']*'/g, "'…'").replace(/\S+#[\p{L}\p{N}]{2,5}/gu, '…').replace(/https?:\/\/\S+/g, 'enlace').replace(/\s+/g, ' ').trim().slice(0, 200);
/* solo los archivos propios: js/app.js:12:30 */
export const lugares = s => [...String(s || '').matchAll(/\/(js\/[\w-]+\.js)(?:\?[^:\s)]*)?:(\d+):(\d+)/g)].slice(0, 3).map(m => m[1] + ':' + m[2] + ':' + m[3]);
export const nave = () => { const u = navigator.userAgent, n = u.match(/(Edg|Firefox|Chrome|Version)\/(\d+)/), s = /Android/.test(u) ? 'Android' : /iPhone|iPad/.test(u) ? 'iPhone' : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : 'otro'; return (n ? {Edg: 'Edge', Version: 'Safari'}[n[1]] || n[1] : 'otro') + ' ' + (n?.[2] || '') + ', ' + s; };
let van = 0;
export function informa(e, donde) {
  try {
    if (van >= 3 || local && !localStorage['quinteto-prueba']) return false; const m = limpia((e?.name && e.name !== 'Error' ? e.name + ': ' : '') + (e?.message ?? e)), p = lugares(e?.stack); if (!p.length && donde) p.push(...lugares(donde));
    if (!m || !p.length || e?.name === 'AbortError' || e?.name === 'TimeoutError' || COMUN.test(m)) return false;
    /* el mismo, una vez al día por dispositivo */
    const hoy = new Date().toISOString().slice(0, 10), k = m.slice(0, 60) + p[0]; let y = {}; try { y = JSON.parse(localStorage['quinteto-fallo'] || '{}'); } catch { } if (y.d !== hoy) y = {d: hoy, l: []}; if (y.l.includes(k)) return false; y.l.push(k); try { localStorage['quinteto-fallo'] = JSON.stringify(y); } catch { }
    van++; fetch(SERVIDOR + '/q/fallo', {method: 'POST', headers: {'content-type': 'application/json'}, keepalive: true, body: JSON.stringify({m, p, v: V, a: new URLSearchParams(location.search).get('app') || '', w: dentro ? 'juego' : (location.hash.match(/^#([a-z]+)/)?.[1] || 'portada'), n: nave()})}).catch(() => {}); return true;
  } catch { return false; }
}
addEventListener('error', e => { if (e instanceof ErrorEvent) informa(e.error || e.message, e.filename + ':' + e.lineno + ':' + e.colno); });
addEventListener('unhandledrejection', e => informa(e.reason));
