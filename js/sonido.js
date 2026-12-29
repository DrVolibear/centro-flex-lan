// Los sonidos de LoL en el celular: la música de la cola y de la selección, y el aviso de partida encontrada.
// Los manda la app desde el LoL instalado en la PC de la persona, cifrados, y se quedan en este celular. Quinteto no tiene ni publica ningún sonido de Riot. Si no llegan, suena el aviso propio.
const K = 'quinteto-mando-son', CAJA = 'quinteto-lol-sonidos';
/* ---------- qué toca en cada momento (sin tocar nada: se puede probar solo) ---------- */
const MODOS = {sr: {cola: 'cola-sr', hay: 'hay-sr', sel: ['cs-ban', 'cs-pick', 'cs-fin']}, ha: {cola: 'cola-ha', hay: 'hay-ha', sel: ['cs-ha']}, arena: {cola: 'cola-arena', hay: 'hay-sr', sel: ['cs-ciega']}}, COMUN = ['hay', 'acepta', 'busca', 'turno', 'turno-ban', 'fija'];
/* q: la cola de la sala. s: la selección, que no dice de qué cola es */
export const modo = (q, s) => s?.aram || [450, 2400, 100, 920].includes(q) ? 'ha' : [1700, 1710, 1750].includes(q) || s?.eq?.length === 3 && !s.riv?.length ? 'arena' : 'sr';
export function pista(E, m) {
  const M = MODOS[m]; if (E?.f === 'Matchmaking') return M.cola; if (E?.f !== 'ChampSelect' || !E.sel) return ''; if (M.sel.length < 2) return M.sel[0];
  const s = E.sel; return s.fase === 'FINALIZATION' || s.fase === 'GAME_STARTING' ? 'cs-fin' : s.fase === 'PLANNING' || (s.eq || []).every(x => !x.l && !x.p) ? 'cs-ban' : 'cs-pick';
}
const espera = E => E?.f === 'ReadyCheck' && E.va === 'InProgress' && E.yo === 'None';
/* lo que acaba de pasar entre lo último que se vio (a) y ahora (b). Al abrir la página a medias no suena nada atrasado, salvo la partida que espera respuesta */
export function golpes(a, b, m) {
  const r = []; if (espera(b) && !espera(a)) r.push('hay', MODOS[m].hay); if (!a || !b) return r;
  if (b.f === 'Matchmaking' && a.f === 'Lobby') r.push('busca'); if (b.f === 'ReadyCheck' && b.yo === 'Accepted' && a.yo !== 'Accepted') r.push('acepta');
  const x = b.sel, y = a.sel; if (x && x.turno && !x.fijo && (x.turno !== y?.turno || x.id !== y?.id)) r.push(x.turno === 'ban' ? 'turno-ban' : 'turno'); if (x?.fijo && y && !y.fijo && x.id === y.id && !x.aram) r.push('fija'); return r;
}
/* lo que hay que tener, por orden: primero los avisos, después la música de lo que se juega */
export const lista = (m, musica) => { const M = MODOS[m]; return [...COMUN, M.hay, ...(musica ? [M.cola, ...M.sel] : [])]; };

/* ---------- ajustes ---------- */
export const A = {e: 1, m: 1, v: .6}; try { const x = JSON.parse(localStorage.getItem(K)); for (const k of ['e', 'm']) if (x?.[k] === 0) A[k] = 0; if (x?.v >= 0 && x.v <= 1) A.v = x.v; } catch {}
export function ajusta(k, v) { A[k] = v; try { localStorage.setItem(K, JSON.stringify(A)); } catch {} if (k === 'v') { if (gm) gm.gain.setTargetAtTime(alto(), ac.currentTime, .05); if (ge) ge.gain.value = A.v * 1.4; } toca(); baja(); }
/* la música va por debajo de los avisos. La de la cola viene más baja que la de la selección, así que se sube un poco para que se oigan parejo */
const alto = () => A.v * (/^cola/.test(suena) ? .9 : .42);

/* ---------- guardarlos ---------- */
export const P = {van: 0, de: 0, mal: ''}; let pide = null, avisa = () => {}, oy = false; const tengo = new Map(), malos = new Set(), dir = t => new Request('https://sonido.local/' + t);
const caja = () => caches.open(CAJA); async function dame(n) { if (tengo.has(n)) return tengo.get(n); let b = null; try { const r = await (await caja()).match(dir(n)); if (r) b = await r.blob(); } catch {} if (b?.size) tengo.set(n, b); return b?.size ? b : null; }
const puedeOgg = () => { try { return !!document.createElement('audio').canPlayType('audio/ogg; codecs="vorbis"'); } catch { return false; } };
let mod = 'sr', est = null, activo = false, lento = false;
const duerme = ms => new Promise(f => setTimeout(f, ms));
/* de uno en uno y por partes, sin correr: en la selección primero va el Draft */
export async function baja() {
  if (oy || !activo || !pide || P.mal === 'ogg' || !(A.e || A.m)) return; oy = true;
  try { for (;;) {
    const L = lista(mod, A.m).filter(n => !malos.has(n)), falta = []; for (const n of L) if (!await dame(n)) falta.push(n); P.de = L.length; P.van = L.length - falta.length; avisa(); if (!falta.length || !activo) break;
    const n = falta[0], tr = []; let de = 1, fallos = 0;
    for (let i = 0; i < de && activo; ) { let r = null; try { r = await pide({id: n, c: i}); } catch {} if (r?.estado === 'ok' && typeof r.b === 'string') { de = r.n; tr.push(Uint8Array.from(atob(r.b), c => c.charCodeAt())); i++; await duerme(lento ? 900 : 260); } else if (r?.estado === 'no' || r?.estado === 'error') { malos.add(n); break; } else if (++fallos > 3) { activo = false; break; } else await duerme(3e3); }
    if (tr.length !== de) continue; const b = new Blob(tr, {type: 'audio/ogg'}); tengo.set(n, b); try { await (await caja()).put(dir(n), new Response(b)); } catch {} toca();
  } } finally { oy = false; avisa(); }
}

/* ---------- que suenen ---------- */
let ac = null, gm = null, ge = null, au = null, suena = '', cambia = 0, url = '', van = []; const hechos = new Map();
/* los navegadores solo dejan sonar después de un toque. En iPhone, además, el reproductor de la música tiene que arrancar dentro de ese toque */
export function despierta() {
  try {
    if (!ac) { ac = new AudioContext(); gm = ac.createGain(); gm.gain.value = 0; gm.connect(ac.destination); ge = ac.createGain(); ge.gain.value = A.v * 1.4; ge.connect(ac.destination); au = new Audio(URL.createObjectURL(mudo())); au.loop = true; ac.createMediaElementSource(au).connect(gm); au.play().then(() => { if (!suena) au.pause(); }, () => {}); }
    ac.resume(); if (suena && au.paused && !document.hidden) au.play().catch(() => {}); else toca();
  } catch (x) { console.error('sonido', x); }
}
function mudo() { const b = new Uint8Array(44 + 800), v = new DataView(b.buffer), t = (i, s) => [...s].forEach((c, k) => b[i + k] = c.charCodeAt()); t(0, 'RIFF'); v.setUint32(4, 836, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); t(36, 'data'); v.setUint32(40, 800, true); b.fill(128, 44); return new Blob([b], {type: 'audio/wav'}); }
export const vivo = () => ac?.state === 'running';
/* un aviso. Devuelve si pudo: si no, quien llama usa el sonido propio */
export async function golpe(n) {
  if (!A.e || !vivo()) return false; try { let b = hechos.get(n); if (!b) { const x = await dame(n); if (!x) return false; b = await ac.decodeAudioData(await x.arrayBuffer()); hechos.set(n, b); } const s = ac.createBufferSource(); s.buffer = b; s.connect(ge); s.start(); van.push(s); s.onended = () => { van = van.filter(y => y !== s); }; return true; } catch (x) { console.error('sonido', n, x); return false; }
}
export const calla = () => { for (const s of van) try { s.stop(); } catch {} van = []; };
/* la música que toca ahora. Baja la que sonaba, cambia y sube la nueva */
export async function toca() {
  const n = A.m && activo && !document.hidden ? pista(est, mod) : ''; if (!ac || n === suena) return; const b = n ? await dame(n) : null, q = b ? n : ''; if (q === suena) return; suena = q; const mia = ++cambia, t = ac.currentTime;
  gm.gain.cancelScheduledValues(t); gm.gain.setTargetAtTime(0, t, .18); await duerme(au.paused ? 0 : 600); if (mia !== cambia) return; if (!q) { au.pause(); return; }
  const era = url; url = URL.createObjectURL(b); au.src = url; au.loop = q !== 'cs-fin'; if (era) URL.revokeObjectURL(era); try { await au.play(); } catch { return; } if (mia === cambia) gm.gain.setTargetAtTime(alto(), ac.currentTime, .5);
}
/* cada noticia de LoL. E: null si no hay conexión. Devuelve los avisos que tocan */
export function mira(E, q) {
  const antes = est, sabe = E?.k >= 4; est = E; if (E) { if (E.f !== 'None') { const m = modo(q, E.sel); mod = m; } lento = E.f === 'ChampSelect'; } P.mal = !puedeOgg() ? 'ogg' : E && !sabe ? 'vieja' : ''; const si = sabe && E.estado === 'ok' && P.mal !== 'ogg', nace = si && !activo; activo = si; toca(); if (nace || si && !oy) baja(); return golpes(antes, E, mod);
}
export function arranca(o) { pide = o.pide; avisa = o.avisa; document.addEventListener('visibilitychange', () => { toca(); if (!document.hidden) baja(); }); }
export const olvida = async () => { tengo.clear(); hechos.clear(); try { await caches.delete(CAJA); } catch {} };
