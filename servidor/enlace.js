/* ---------- control de LoL desde el celular ---------- */
// Une la app de una PC con los celulares que esa persona conectó. Solo pasa mensajes de un lado al otro: van cifrados con una clave que viaja en el código QR y nunca llega aquí, así que el servidor no puede leerlos ni inventar una orden.
// Guarda la huella de la llave de la PC, la de cada celular (tres como máximo) y la fecha del último uso. A los 30 días sin usarse se borra todo.
// El aviso con la pantalla apagada: la PC manda el mensaje ya cifrado para el celular y aquí solo se firma y se entrega a quien lleva las notificaciones de ese teléfono. La dirección no se guarda.
const TIMBRES = /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.push\.apple\.com|[a-z0-9-]+\.notify\.windows\.com)$/, b64u = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), de64u = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt());
const CEL = {tel: 3, avisos: 12, codigo: 3e5, dias: 30, largo: 262144, ritmo: 80};
export class Enlace {
  constructor(estado, env) { this.env = env || {}; this.av = [0, 0]; this.si = [0, 0]; this.esp = new Map(); this.e = estado; this.s = estado.storage; this.v = new Map(); try { estado.setWebSocketAutoResponse(new WebSocketRequestResponsePair('p', 'P')); } catch {} }
  vivos(l, menos) { return this.e.getWebSockets(l).filter(w => w !== menos && w.readyState === 1); }
  di(l, x, menos) { const t = JSON.stringify(x); for (const w of this.vivos(l, menos)) try { w.send(t); } catch {} }
  avisa(menos) { this.di('pc', {ev: 'tel', n: this.vivos('tel', menos).length}, menos); this.di('tel', {ev: 'pc', on: this.vivos('pc', menos).length > 0}, menos); }
  async fetch(req) {
    const ruta = new URL(req.url).pathname, t = Date.now();
    if (ruta === '/nueva') { await this.s.put('d', {h: (await req.json()).h, tel: [], cod: null, at: t}); await this.s.setAlarm(t + CEL.dias * DIA); return Response.json({ok: 1}); }
    // tocó el aviso de partida encontrada: se le pasa a la PC el permiso de un solo uso que ella misma puso en el aviso cifrado. Solo la PC sabe si vale, y es ella la que acepta
    if (ruta === '/si') {
      if (t - this.si[0] > 6e4) this.si = [t, 0]; if (++this.si[1] > CEL.avisos) return Response.json({estado: 'despacio'}); if (!this.vivos('pc').length) return Response.json({estado: 'sin-pc'});
      const {v} = await req.json(), i = alAzar(12), r = new Promise(f => { this.esp.set(i, f); setTimeout(() => f('sin-pc'), 5e3); }); this.di('pc', {ev: 'si', v, i}); const e = await r; this.esp.delete(i); return Response.json({estado: e});
    }
    if (ruta === '/fuera') { await this.fuera(); return Response.json({ok: 1}); }
    // primero las huellas: desde que se lee lo guardado hasta que se escribe no se espera nada más, o un código serviría dos veces
    const [tipo, k = ''] = (req.headers.get('x-ficha') || '').split('.'), h = await huella(k), llave = alAzar(40), hl = await huella(llave), d = await this.s.get('d'), par = new WebSocketPair(), [a, b] = [par[0], par[1]];
    const sale = () => new Response(null, {status: 101, webSocket: a, headers: {'sec-websocket-protocol': 'quinteto'}}); let lado = '', da = '', mia = h;
    if (d && k.length >= 20) {
      if (tipo === 'pc' && h === d.h) lado = 'pc';
      else if (tipo === 'tel' && d.tel.includes(h)) lado = 'tel';
      else if (tipo === 'cod' && d.cod && d.cod.h === h && t - d.cod.at < CEL.codigo) { lado = 'tel'; da = llave; mia = hl; d.tel = [...d.tel, hl].slice(-CEL.tel); d.cod = null; }
    }
    if (!lado) { b.accept(); b.close(4004, 'fuera'); return sale(); }
    if (da || t - d.at > DIA) { d.at = t; await this.s.put('d', d); }
    this.e.acceptWebSocket(b, [lado]); b.serializeAttachment({l: lado, h: mia});
    // la PC es una sola; los celulares que ya no están en la lista, y las conexiones viejas del mismo, se cierran
    for (const w of this.vivos(lado, b)) { const x = w.deserializeAttachment(); if (lado === 'pc' || x.h === mia || !d.tel.includes(x.h)) w.close(lado === 'pc' || x.h === mia ? 4001 : 4004, 'otra'); }
    if (da) b.send(JSON.stringify({ev: 'llave', k: da}));
    this.avisa(); return sale();
  }
  async webSocketMessage(w, m) {
    const x = w.deserializeAttachment(), t = Date.now(), v = this.v.get(w) || [t, 0]; if (t - v[0] > 1e4) { v[0] = t; v[1] = 0; } this.v.set(w, v);
    if (++v[1] > CEL.ritmo || (m.length ?? m.byteLength) > CEL.largo) return w.close(4008, 'despacio');
    if (typeof m !== 'string') { for (const o of this.vivos(x.l === 'pc' ? 'tel' : 'pc')) try { o.send(m); } catch {} return; }
    let j; try { j = JSON.parse(m); } catch { return; }
    if (x.l === 'tel') { if (j?.op === 'timbre') w.send(JSON.stringify({ev: 'timbre', k: (await this.firma()).k})); return; }
    if (j?.op === 'aviso') { const cod = await this.entrega(j).catch(e => { console.log('aviso: ' + e.message); return 0; }); try { w.send(JSON.stringify({ev: 'aviso', u: String(j.u).slice(0, 1000), cod})); } catch {} return; }
    if (x.l === 'pc' && j?.op === 'si') return this.esp.get(j.i)?.(['ok', 'tarde'].includes(j.e) ? j.e : 'error');
    // aceptar un código nuevo durante cinco minutos
    if (x.l !== 'pc' || j?.op !== 'codigo' || !/^[a-f0-9]{64}$/.test(j.h)) return;
    const d = await this.s.get('d'); if (!d) return; d.cod = {h: j.h, at: t}; await this.s.put('d', d); w.send(JSON.stringify({ev: 'codigo'}));
  }
  /* la clave con que esta sala firma sus avisos. Se hace la primera vez que un celular la pide y se borra con la sala */
  async firma() {
    let f = await this.s.get('f'); if (!f) { const p = await crypto.subtle.generateKey({name: 'ECDSA', namedCurve: 'P-256'}, true, ['sign', 'verify']), n = {k: b64u(await crypto.subtle.exportKey('raw', p.publicKey)), j: await crypto.subtle.exportKey('jwk', p.privateKey)}; f = await this.s.get('f'); if (!f && await this.s.get('d')) await this.s.put('f', f = n); }
    return f || {k: ''};
  }
  async entrega(j) {
    const t = Date.now(); if (t - this.av[0] > 6e4) this.av = [t, 0]; if (++this.av[1] > CEL.avisos) return 429;
    let u; try { u = new URL(j.u); } catch { return 400; } if (u.origin !== this.env.TIMBRE && (u.protocol !== 'https:' || u.port || u.username || u.password || !TIMBRES.test(u.hostname))) return 400;
    if (typeof j.b !== 'string' || !/^[\w-]{140,1200}$/.test(j.b)) return 400; const f = await this.firma(); if (!f.j) return 0;
    const te = x => new TextEncoder().encode(x), c = b64u(te('{"typ":"JWT","alg":"ES256"}')) + '.' + b64u(te(JSON.stringify({aud: u.origin, exp: Math.floor(t / 1e3) + 3600, sub: 'https://quinteto.app'})));
    const s = await crypto.subtle.sign({name: 'ECDSA', hash: 'SHA-256'}, await crypto.subtle.importKey('jwk', f.j, {name: 'ECDSA', namedCurve: 'P-256'}, false, ['sign']), te(c));
    const r = await fetch(u.href, {method: 'POST', redirect: 'manual', signal: AbortSignal.timeout(8e3), headers: {authorization: 'vapid t=' + c + '.' + b64u(s) + ', k=' + f.k, 'content-type': 'application/octet-stream', 'content-encoding': 'aes128gcm', ttl: String(Math.min(30, Math.max(5, j.ttl | 0))), urgency: 'high'}, body: de64u(j.b)});
    return r.status;
  }
  webSocketClose(w, c) { this.v.delete(w); try { w.close(c === 1005 || c === 1006 ? 1000 : c); } catch {} this.avisa(w); }
  webSocketError(w) { this.v.delete(w); this.avisa(w); }
  async fuera() { for (const w of this.vivos()) w.close(4004, 'fuera'); await this.s.deleteAlarm(); await this.s.deleteAll(); }
  async alarm() { const d = await this.s.get('d'), t = Date.now(); if (d && (t - d.at < CEL.dias * DIA || this.vivos().length)) return this.s.setAlarm(Math.max(t + DIA, d.at + CEL.dias * DIA)); await this.fuera(); }
}
/* la puerta: solo conexiones de la página publicada. La ficha viaja en el protocolo y no en la dirección, para que no quede en ningún registro */
async function puertaCel(req, env, sala) {
  const o = req.headers.get('origin'), [p, ficha = ''] = (req.headers.get('sec-websocket-protocol') || '').split(',').map(x => x.trim());
  if (req.headers.get('upgrade') !== 'websocket') return new Response(null, {status: 426}); if (o !== env.SITIO && !SITIOS.includes(o) || p !== 'quinteto' || !/^(pc|tel|cod)\.[A-Za-z0-9]{20,60}$/.test(ficha)) return new Response(null, {status: 403});
  try { return await env.ENLACE.get(env.ENLACE.idFromName(sala)).fetch(new Request('https://e/ws', {headers: {upgrade: 'websocket', 'x-ficha': ficha}})); } catch (x) { console.log('enlace: ' + x.message); return new Response(null, {status: 503}); }
}
async function siCel(req, env, sala, h) {
  if (req.method !== 'POST') return new Response(null, {status: 405, headers: h}); if (![env.SITIO, ...SITIOS].includes(req.headers.get('origin'))) return new Response(null, {status: 403, headers: h});
  const v = (await req.text()).slice(0, 80); if (!/^[A-Za-z0-9]{40}$/.test(v)) return new Response(null, {status: 400, headers: h});
  try { const r = await env.ENLACE.get(env.ENLACE.idFromName(sala)).fetch(new Request('https://e/si', {method: 'POST', body: JSON.stringify({v})})); return new Response(r.body, {headers: {...h, 'content-type': 'application/json'}}); } catch (x) { console.log('enlace: ' + x.message); return new Response(null, {status: 503, headers: h}); }
}
