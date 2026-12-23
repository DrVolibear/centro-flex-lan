// La ventana que va encima del juego. La app avisa las teclas y manda la partida; aquí se decide qué se ve y dónde.
import {crear, marca, marcasDe, pintaEn, TECLA} from './tablero.js?v=20261223y';
const W = window.chrome?.webview, $ = i => document.getElementById(i), lee = () => { try { return JSON.parse(localStorage.getItem('flex-sobre')) || {}; } catch { return {}; } };
if (!W) { $('fuera').hidden = false; $('capa').hidden = true; }
/* pos y tam: lugar y tamaño de cada panel; no: lo que no se ve; fijo: lo que se queda sin Tab; claro: opacidad en %; z: tamaño de todo; meta: rango para la meta de CS */
const todo = () => { const q = lee(); return {chapas: true, claro: 100, z: 1, ...q, pos: q.pos || {}, no: q.no || {}, fijo: q.fijo || {}, tam: q.tam || {}}; };
const esperan = new Map(); let turno = 0, S = todo(), ver = '', tab = false, ajusta = false, mueve = null, z0 = '', m0 = '', K = 1;
/* qué se ve se elige en «Ajustes de la app», que es otra ventana: se vuelve a leer al cambiar y al abrir algo */
let k0 = '', c0 = 0, p0 = null; const relee = () => { if (mueve) return; S = todo(); if (S.no['v' + ver]) ver = ''; const k = Object.values(TECLA).filter(q => !S.no['v' + q]).join(''); if (W && k !== k0) { k0 = k; W.postMessage({op: 'teclas', d: [...k]}); } if (W && S.claro !== c0) { c0 = S.claro; W.postMessage({op: 'claro', d: c0}); } escala(); };
const guarda = () => { try { localStorage.setItem('flex-sobre', JSON.stringify(S)); } catch {} };
const app = (op, d, ms) => new Promise((ok, no) => { const id = 's' + ++turno; esperan.set(id, ok); if (ms) setTimeout(() => { if (esperan.delete(id)) no(Error('sin respuesta')); }, ms); W.postMessage({id, op, d}); });
const T = crear({jugador: (n, t) => app('jugador', {n, t}, 60000), cambio: () => pinta()});
const PAN = {oro: ['Oro', m => T.escalera(m)], jungla: ['Jungla', m => T.jungla(marcasDe(T.x()), m)], orden: ['Orden de habilidades', m => T.pOrden(m)], build: ['Tu build', m => T.pBuild(m)], ritmo: ['Tu partida', m => T.pRitmo(m)]};
/* el tamaño acompaña al alto de la pantalla, para que se lea igual en 1080 y en 1440 */
const escala = () => { K = Math.max(.66, Math.min(1.3, innerHeight / 1000, innerWidth / 1450)); $('capa').style.zoom = 1; for (const e of document.querySelectorAll('.v')) e.style.zoom = mide(e.id.replace('p-', '')); };
const mide = k => { const q = K * S.z * (S.tam[k] || 1); return k === 'ven' ? Math.min(q, (innerWidth - 16) / (ver === 'o' ? 880 : 1420), (innerHeight - 40) / 640) : q; };
const pon = pintaEn;
function lugar(k) {
  const e = $('p-' + k), r = e.getBoundingClientRect(), w = innerWidth, h = innerHeight, p = S.pos[k], o = $('p-oro').getBoundingClientRect(), d = $('p-orden').getBoundingClientRect(), b = $('p-build').getBoundingClientRect();
  // de fábrica: oro y jungla a la izquierda; tu partida a la derecha; habilidades y build juntas, debajo de la tabla del juego
  const fab = {oro: [w * .008, h * .05], jungla: [w * .008, h * .05 + o.height + 8], orden: [(w - d.width - b.width - 8) / 2, h * .68], build: [(w - d.width - b.width - 8) / 2 + d.width + 8, h * .68], ritmo: [w * .992 - r.width, h * .15]}[k], q = p ? [p[0] * w, p[1] * h] : fab;
  const x = Math.max(0, Math.min(w - r.width, q[0])), y = Math.max(0, Math.min(h - r.height, q[1])); const z = mide(k); e.style.left = x / z + 'px'; e.style.top = y / z + 'px';
}
const esq = k => `<i class="tz" data-tam="${k}" title="Arrastra para cambiar el tamaño"></i>`;
function pinta() {
  if (!W) return; const hay = T.hay(), v = $('ven'), libre = hay && !ver && !ajusta, sale = k => libre && !S.no[k] && (tab || S.fijo[k]);
  v.hidden = !hay || !ver || ajusta;
  if (!v.hidden) { pon(v, T.cabeza(ver, true, S.no) + T.cuerpo(ver, marcasDe(T.x())) + esq('ven') + (ver === 'o' ? `<div class="aj"><button type="button" id="aMapa">Acomodar el minimapa y el contador</button><button type="button" id="aChapas">${S.chapas ? 'Ocultar' : 'Mostrar'} los tiempos del minimapa</button><button type="button" id="aLugar">Devolver todo a su lugar y tamaño</button></div>` : '')); v.style.width = ver === 'o' ? '880px' : ''; v.style.zoom = mide('ven'); }
  for (const k in PAN) { const e = $('p-' + k); e.hidden = !sale(k); e.classList.toggle('quieto', !tab); if (!e.hidden && !(mueve && mueve.k === k)) pon(e, PAN[k][1](`<div class="mg" data-mueve="${k}">${PAN[k][0]}${k === 'jungla' ? '<small>reaparece en</small>' : ''}<button type="button" data-fija="${k}" aria-pressed="${!!S.fijo[k]}">${S.fijo[k] ? 'Fijo' : 'Fijar'}</button></div>${esq(k)}`)); }
  if (libre && !mueve) for (const k in PAN) if (sale(k)) lugar(k);
  const ps = libre && !tab; if (ps !== p0) { p0 = ps; W.postMessage({op: 'pasa', d: ps}); } // sin Tab, los clics pasan de largo al juego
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
/* el centro del contador de CS: arriba a la derecha, debajo de los números del juego */
const sitio = () => { const q = S.cs || [1 - 110 * K / innerWidth, .088]; return [q[0] * innerWidth, q[1] * innerHeight]; };
function chapas() {
  const l = T.hay() && S.chapas ? T.chapas(marcasDe(T.x())) : [], [x, y, s] = cuadro(), p = devicePixelRatio || 1, d = {f: Math.round(Math.max(11, s * .05) * p), l: l.map(c => [Math.round((x + c[0] * s) * p), Math.round((y + c[1] * s) * p), c[2], c[3], c[4]])};
  const n = T.hay() && !S.no.cs && !ajusta ? T.contador() : ''; if (n) { const [a, b] = sitio(); d.l.push([Math.round(a * p), Math.round(b * p), n, '#0b1230', '#f6dfa4']); }
  const t = JSON.stringify(d);
  if (t !== m0) { m0 = t; W.postMessage({op: 'chapas', d}); }
}
function marco() {
  const [x, y, s] = cuadro(), q = (l, t, w, h, k = '') => `<b class="${k}" data-mapa="${k ? 't' : 'm'}" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px"></b>`, a = x > innerWidth / 2;
  const h = q(x, y, s, 5) + q(x, y + s - 5, s, 5) + q(x, y, 5, s) + q(x + s - 5, y, 5, s) + q(a ? x : x + s - 26, y, 26, 26, 'g') + `<p style="left:${a ? x - 372 : x + s + 14}px;top:${Math.max(8, y)}px"><span>Arrastra el borde hasta que cubra el minimapa. La esquina clara cambia el tamaño. El contador de CS también se arrastra.</span><button type="button" id="mListo">Listo</button></p>` + (S.no.cs ? '' : `<em data-mapa="c" style="left:${sitio()[0] - 95}px;top:${sitio()[1] - 17}px">6,3 CS/min  meta 7,1</em>`);
  const e = $('mapa'); if (mueve && e.childElementCount) { const t = document.createElement('div'); t.innerHTML = h; [...e.children].forEach((n, i) => n.style.cssText = t.children[i].style.cssText); } else e.innerHTML = h;
}

/* ---------- mover ---------- */
addEventListener('pointerdown', e => {
  const m = e.target.closest('[data-mueve]'), q = e.target.closest('[data-mapa]'), z = e.target.closest('[data-tam]'); if (!m && !q && !z || e.target.closest('button')) return; e.preventDefault(); e.target.setPointerCapture(e.pointerId);
  if (z) { const k = z.dataset.tam, r = $(k === 'ven' ? k : 'p-' + k).getBoundingClientRect(); mueve = {tam: k, x0: k === 'ven' ? r.left + r.width / 2 : r.left, d: Math.max(20, e.clientX - (k === 'ven' ? r.left + r.width / 2 : r.left)), t: S.tam[k] || 1}; return; }
  if (m) { const r = $('p-' + m.dataset.mueve).getBoundingClientRect(); mueve = {k: m.dataset.mueve, dx: e.clientX - r.left, dy: e.clientY - r.top}; } else mueve = {map: q.dataset.mapa, x: e.clientX, y: e.clientY, r: cuadro(), c: sitio()};
});
addEventListener('pointermove', e => {
  if (!mueve) return;
  if (mueve.tam) { const k = mueve.tam; S.tam[k] = Math.round(Math.max(.55, Math.min(2, mueve.t * (e.clientX - mueve.x0) / mueve.d)) * 100) / 100; $(k === 'ven' ? k : 'p-' + k).style.zoom = mide(k); if (k !== 'ven') lugar(k); zonas(); return; }
  if (mueve.k) { S.pos[mueve.k] = [(e.clientX - mueve.dx) / innerWidth, (e.clientY - mueve.dy) / innerHeight]; lugar(mueve.k); zonas(); return; }
  const [x, y, s] = mueve.r, dx = e.clientX - mueve.x, dy = e.clientY - mueve.y; if (mueve.map === 'c') S.cs = [Math.max(.03, Math.min(.97, (mueve.c[0] + dx) / innerWidth)), Math.max(.02, Math.min(.98, (mueve.c[1] + dy) / innerHeight))]; else if (mueve.map === 'm') ponCuadro([x + dx, y + dy, s]); else { const a = x > innerWidth / 2, n = Math.max(120, s - (a ? dx + dy : dy - dx) / 2); ponCuadro([a ? x + s - n : x, y + s - n, n]); }
  marco(); zonas(); chapas();
});
const suelta = () => { if (!mueve) return; if (mueve.k) { const r = $('p-' + mueve.k).getBoundingClientRect(); S.pos[mueve.k] = [r.left / innerWidth, r.top / innerHeight]; } mueve = null; guarda(); pinta(); };
addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta);
addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if ('pest' in b.dataset) { ver = b.dataset.pest; pasa(); } else if (b.dataset.fija) { const k = b.dataset.fija; if (S.fijo[k]) delete S.fijo[k]; else S.fijo[k] = 1; guarda(); } else if (b.dataset.camp) marca(T.x(), b.dataset.camp);
  else if (b.id === 'aMapa') ajusta = true; else if (b.id === 'mListo') { ponCuadro(cuadro()); ajusta = false; guarda(); } else if (b.id === 'aChapas') { S.chapas = !S.chapas; guarda(); } else if (b.id === 'aLugar') { S.pos = {}; S.tam = {}; S.z = 1; delete S.cs; guarda(); escala(); ver = ''; }
  pinta();
});
addEventListener('resize', () => { escala(); pinta(); });
addEventListener('storage', e => { if (e.key === 'flex-marcas') pinta(); else if (e.key === 'flex-sobre') { relee(); pinta(); } else if (e.key === 'flex-pest' && ver && e.newValue && !S.no['v' + e.newValue]) { ver = e.newValue; pinta(); } });
const tecla = k => { relee(); if (S.no['v' + k]) return; ajusta = false; ver = ver === k ? '' : k; pasa(); pinta(); };
/* la pestaña abierta va junta con «En partida» de la app */
const pasa = () => { if (ver) try { localStorage.setItem('flex-pest', ver); } catch {} };
addEventListener('keydown', e => { const k = e.altKey && TECLA[e.code]; if (k) { e.preventDefault(); tecla(k); } });
W?.addEventListener('message', e => {
  const {id, r, ev, d} = e.data || {}; if (id) { const f = esperan.get(id); if (f) { esperan.delete(id); f(r); } return; }
  if (ev === 'partida') { T.pon(d); if (!d) { ver = ''; tab = ajusta = false; mueve = null; } pinta(); }
  else if (ev === 'tab') { relee(); tab = !!d; if (!tab && (mueve?.k || mueve?.tam && mueve.tam !== 'ven')) suelta(); pinta(); }
  else if (ev === 'tecla') tecla(d);
});
if (W) { escala(); W.postMessage({op: 'lista'}); relee(); }
