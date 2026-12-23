// La ventana que va encima del juego. La app avisa las teclas y manda la partida; aquí se decide qué se ve y dónde.
import {crear, marca, marcasDe, pintaEn, TECLA} from './tablero.js?v=20261223w';
const W = window.chrome?.webview, $ = i => document.getElementById(i), lee = () => { try { return JSON.parse(localStorage.getItem('flex-sobre')) || {}; } catch { return {}; } };
if (!W) { $('fuera').hidden = false; $('capa').hidden = true; }
const esperan = new Map(); let turno = 0, S = {pos: {}, chapas: true, ...lee()}, ver = '', tab = false, ajusta = false, mueve = null, z0 = '', m0 = '', K = 1;
const guarda = () => { try { localStorage.setItem('flex-sobre', JSON.stringify(S)); } catch {} };
const app = (op, d, ms) => new Promise((ok, no) => { const id = 's' + ++turno; esperan.set(id, ok); if (ms) setTimeout(() => { if (esperan.delete(id)) no(Error('sin respuesta')); }, ms); W.postMessage({id, op, d}); });
const T = crear({jugador: (n, t) => app('jugador', {n, t}, 60000), cambio: () => pinta()});
const PAN = {oro: ['Oro', m => T.escalera(m)], jungla: ['Jungla', m => T.jungla(marcasDe(T.x()), m)], orden: ['Orden de habilidades', m => T.pOrden(m)], build: ['Tu build', m => T.pBuild(m)]};
/* el tamaño acompaña al alto de la pantalla, para que se lea igual en 1080 y en 1440 */
const escala = () => { K = Math.max(.66, Math.min(1.3, innerHeight / 1000, innerWidth / 1450)); $('capa').style.zoom = 1; for (const e of document.querySelectorAll('.v')) e.style.zoom = K; };
const pon = pintaEn;
function lugar(k) {
  const e = $('p-' + k), r = e.getBoundingClientRect(), w = innerWidth, h = innerHeight, p = S.pos[k], o = $('p-oro').getBoundingClientRect(), d = $('p-orden').getBoundingClientRect(), b = $('p-build').getBoundingClientRect();
  // de fábrica: oro y jungla a la izquierda; habilidades y build juntas, debajo de la tabla del juego
  const fab = {oro: [w * .008, h * .05], jungla: [w * .008, h * .05 + o.height + 8], orden: [(w - d.width - b.width - 8) / 2, h * .68], build: [(w - d.width - b.width - 8) / 2 + d.width + 8, h * .68]}[k], q = p ? [p[0] * w, p[1] * h] : fab;
  const x = Math.max(0, Math.min(w - r.width, q[0])), y = Math.max(0, Math.min(h - r.height, q[1])); e.style.left = x / K + 'px'; e.style.top = y / K + 'px';
}
function pinta() {
  if (!W) return; const hay = T.hay(), v = $('ven'), pan = hay && tab && !ver && !ajusta;
  v.hidden = !hay || !ver || ajusta;
  if (!v.hidden) { pon(v, T.cabeza(ver, true) + T.cuerpo(ver, marcasDe(T.x())) + (ver === 'o' ? `<div class="aj"><button type="button" id="aMapa">Acomodar el minimapa</button><button type="button" id="aChapas">${S.chapas ? 'Ocultar' : 'Mostrar'} los tiempos del minimapa</button><button type="button" id="aLugar">Devolver los paneles a su lugar</button></div>` : '')); v.style.width = ver === 'o' ? '880px' : ''; }
  for (const k in PAN) { const e = $('p-' + k); e.hidden = !pan; if (pan && !(mueve && mueve.k === k)) pon(e, PAN[k][1](`<div class="mg" data-mueve="${k}">${PAN[k][0]}${k === 'jungla' ? '<small>reaparece en</small>' : ''}</div>`)); }
  if (pan && !mueve) for (const k in PAN) lugar(k);
  $('mapa').hidden = !hay || !ajusta; if (hay && ajusta) marco();
  zonas(); chapas();
}
/* la app recorta su ventana a estas zonas: fuera de ellas se ve y se toca el juego */
function zonas() {
  const p = devicePixelRatio || 1, l = []; for (const e of document.querySelectorAll('.v:not([hidden]),#mapa:not([hidden])>*')) { const r = e.getBoundingClientRect(); if (r.width && r.height) { const i = Math.floor(r.left * p), s = Math.floor(r.top * p); l.push([i, s, Math.ceil(r.right * p) - i, Math.ceil(r.bottom * p) - s]); } }
  const s = JSON.stringify(l); if (s !== z0) { z0 = s; W.postMessage({op: 'zonas', d: l}); }
}

/* ---------- minimapa ---------- */
/* el juego guarda el tamaño del minimapa en su configuración, pero no en puntos: esto es un estimado que se puede acomodar a mano */
function cuadro() {
  const g = T.x()?.cfg || {}, h = innerHeight, w = innerWidth, k = [w, h, g.mm, g.flip].join(); if (S.mapa?.k === k) { const [x, y, l] = S.mapa.r; return [x * w, y * h, l * h]; }
  const l = h * (.105 + .085 * (g.mm || 1)), m = h * .008; return [g.flip ? m : w - l - m, h - l - m, l];
}
const ponCuadro = r => { const g = T.x()?.cfg || {}, w = innerWidth, h = innerHeight; S.mapa = {k: [w, h, g.mm, g.flip].join(), r: [r[0] / w, r[1] / h, r[2] / h]}; };
function chapas() {
  const l = T.hay() && S.chapas ? T.chapas(marcasDe(T.x())) : [], [x, y, s] = cuadro(), p = devicePixelRatio || 1, d = {f: Math.round(Math.max(11, s * .05) * p), l: l.map(c => [Math.round((x + c[0] * s) * p), Math.round((y + c[1] * s) * p), c[2], c[3], c[4]])}, t = JSON.stringify(d);
  if (t !== m0) { m0 = t; W.postMessage({op: 'chapas', d}); }
}
function marco() {
  const [x, y, s] = cuadro(), q = (l, t, w, h, k = '') => `<b class="${k}" data-mapa="${k ? 't' : 'm'}" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px"></b>`, a = x > innerWidth / 2;
  const h = q(x, y, s, 5) + q(x, y + s - 5, s, 5) + q(x, y, 5, s) + q(x + s - 5, y, 5, s) + q(a ? x : x + s - 26, y, 26, 26, 'g') + `<p style="left:${a ? x - 372 : x + s + 14}px;top:${Math.max(8, y)}px"><span>Arrastra el borde hasta que cubra el minimapa. La esquina clara cambia el tamaño.</span><button type="button" id="mListo">Listo</button></p>`;
  const e = $('mapa'); if (mueve && e.childElementCount) { const t = document.createElement('div'); t.innerHTML = h; [...e.children].forEach((n, i) => n.style.cssText = t.children[i].style.cssText); } else e.innerHTML = h;
}

/* ---------- mover ---------- */
addEventListener('pointerdown', e => {
  const m = e.target.closest('[data-mueve]'), q = e.target.closest('[data-mapa]'); if (!m && !q) return; e.preventDefault(); e.target.setPointerCapture(e.pointerId);
  if (m) { const r = $('p-' + m.dataset.mueve).getBoundingClientRect(); mueve = {k: m.dataset.mueve, dx: e.clientX - r.left, dy: e.clientY - r.top}; } else mueve = {map: q.dataset.mapa, x: e.clientX, y: e.clientY, r: cuadro()};
});
addEventListener('pointermove', e => {
  if (!mueve) return;
  if (mueve.k) { S.pos[mueve.k] = [(e.clientX - mueve.dx) / innerWidth, (e.clientY - mueve.dy) / innerHeight]; lugar(mueve.k); zonas(); return; }
  const [x, y, s] = mueve.r, dx = e.clientX - mueve.x, dy = e.clientY - mueve.y; if (mueve.map === 'm') ponCuadro([x + dx, y + dy, s]); else { const a = x > innerWidth / 2, n = Math.max(120, s - (a ? dx + dy : dy - dx) / 2); ponCuadro([a ? x + s - n : x, y + s - n, n]); }
  marco(); zonas(); chapas();
});
const suelta = () => { if (!mueve) return; if (mueve.k) { const r = $('p-' + mueve.k).getBoundingClientRect(); S.pos[mueve.k] = [r.left / innerWidth, r.top / innerHeight]; } mueve = null; guarda(); pinta(); };
addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta);
addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if ('pest' in b.dataset) ver = b.dataset.pest; else if (b.dataset.camp) marca(T.x(), b.dataset.camp);
  else if (b.id === 'aMapa') ajusta = true; else if (b.id === 'mListo') { ponCuadro(cuadro()); ajusta = false; guarda(); } else if (b.id === 'aChapas') { S.chapas = !S.chapas; guarda(); } else if (b.id === 'aLugar') { S.pos = {}; guarda(); ver = ''; }
  pinta();
});
addEventListener('resize', () => { escala(); pinta(); });
addEventListener('storage', e => { if (e.key === 'flex-marcas') pinta(); });
const tecla = k => { ajusta = false; ver = ver === k ? '' : k; pinta(); };
addEventListener('keydown', e => { const k = e.altKey && TECLA[e.code]; if (k) { e.preventDefault(); tecla(k); } });
W?.addEventListener('message', e => {
  const {id, r, ev, d} = e.data || {}; if (id) { const f = esperan.get(id); if (f) { esperan.delete(id); f(r); } return; }
  if (ev === 'partida') { T.pon(d); if (!d) { ver = ''; tab = ajusta = false; mueve = null; } pinta(); }
  else if (ev === 'tab') { tab = !!d; if (!tab && mueve?.k) suelta(); pinta(); }
  else if (ev === 'tecla') tecla(d);
});
if (W) { escala(); W.postMessage({op: 'lista'}); }
