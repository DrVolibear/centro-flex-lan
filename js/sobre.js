// La ventana que va encima del juego. La app avisa las teclas y manda la partida; aquí se decide qué se ve y dónde.
import './fallos.js?v=20261229b';
import {crear, pintaEn} from './tablero.js?v=20261229b';
import {leeS, guardaS, modoP, ponModo, estado, cambia, teclas, cual, suenaS, sonN, sonA, estilo, TRANS, guardaT} from './sobreop.js?v=20261229b';
import {revisa} from './avisos.js?v=20261229b';
import {pic} from './campeones.js?v=20261229b';
import {modo} from './aram.js?v=20261229b';
import {NOMF, letrasF} from './fragmentos.js?v=20261229b';
import {nombres, cartas, letras, toca, tocaA, tocaY, ritmo, sigue, sueltos, LET, CLA} from './aumentos.js?v=20261229b';
import {empezo} from './envivo.js?v=20261229b';
import {nivel, aviso, tarjeta, vision, sonido, prepara} from './laminas.js?v=20261229b';
const W = window.chrome?.webview, $ = i => document.getElementById(i), AV = +new URLSearchParams(location.search).get('app') || 4.1, ANCHO = {j: 1420, b: 1420, o: 1262, a: 1330};
if (!W) { $('fuera').hidden = false; $('capa').hidden = true; } else if (AV >= TRANS) document.documentElement.classList.add('tr');
/* pos y tam: lugar y tamaño de cada panel; claro: opacidad del fondo en % (antes de la 5.2, de todo); tema: el estilo; z: tamaño de todo; meta: rango para la meta de CS; cs y sub: centro de la tarjeta de CS y del aviso de habilidad. Lo demás, en sobreop.js */
const esperan = new Map(); let turno = 0, E = 'C', FA = 1, S = leeS(), ver = '', tab = false, ajusta = false, mini = false, mueve = null, z0 = '', K = 1;
/* qué se ve se elige en «Ajustes de la app», que es otra ventana: se vuelve a leer al cambiar y al abrir algo */
let k0 = '', c0 = null, p0 = null; const relee = () => { if (mueve) return; S = leeS(); if (S.no['v' + ver]) ver = '';
  E = estilo(S); FA = AV >= TRANS ? S.claro / 100 : 1; const c = document.body.classList; c.remove('sA', 'sB', 'sC', 'sT', 'sR'); c.add('s' + E); c.toggle('fijas', S.anim === 'x'); c.toggle('lee', FA < .8); document.body.style.setProperty('--fa', FA);
  const T0 = teclas(S), on = Object.keys(T0).filter(q => !S.no['v' + q] && (q !== 'm' || AV >= 5)), k = AV < 4.2 ? on.join('') : on.map(q => q + T0[q]).join(); if (W && k !== k0) { k0 = k; W.postMessage(AV < 4.2 ? {op: 'teclas', d: on} : {op: 'atajos', d: Object.fromEntries(on.map(q => [q, T0[q].charCodeAt()]))}); }
  if (W && S.claro !== c0) { c0 = S.claro; W.postMessage(AV >= TRANS ? {op: 'fondo', d: c0} : {op: 'claro', d: Math.max(30, c0)}); } escala(); };
const guarda = () => guardaS(S);
const app = (op, d, ms) => new Promise((ok, no) => { const id = 's' + ++turno; esperan.set(id, ok); if (ms) setTimeout(() => { if (esperan.delete(id)) no(Error('sin respuesta')); }, ms); W.postMessage({id, op, d}); });
const T = crear({jugador: (n, t, que) => app('jugador', {n, t, que}, 60000), partes: () => AV >= 5.5, rangos: () => AV >= 6.6, cambio: () => pinta()});
let pz = null; // la pieza abierta en «Tu build»: null cerrado, 0 la que sigue
const PAN = {oro: ['Oro', m => T.escalera(m)], obj: ['Objetivos', m => T.objs(m)], mis: ['Misiones', m => T.pMision(m)], tus: ['Tus aumentos', m => T.pAum(m)], orden: ['Orden de habilidades', m => T.pOrden(m)], build: ['Tu build', m => T.pBuild(m, pz)], ritmo: ['Tu partida', m => T.pRitmo(m, true)], una: ['Meta de la partida', m => T.pMeta(m)], mu: [() => S.modo === 'arena' ? 'En la tienda' : S.modo ? 'Al morir' : 'Mientras vuelves', m => T.pMuerte(m)], fin: ['Cierre de partida', m => T.pFin(m)]}, SOLOS = {mu: () => !T.termino() && !(S.modo === 'arena' && AUL.length && !S.fijo.mu) && (T.muerto() || !!S.fijo.mu), fin: () => !!T.termino()};
/* el tamaño acompaña al alto de la pantalla, para que se lea igual en 1080 y en 1440 */
const escala = () => { K = Math.max(.66, Math.min(1.3, innerHeight / 1000, innerWidth / 1450)); $('capa').style.zoom = 1; for (const e of document.querySelectorAll('.v')) agranda(e, mide(e.id.replace('p-', ''))); };
let AJ = 1, sinO = false, cl0 = ''; // cuánto se achican los paneles para no pisarse, y si «Orden de habilidades» deja su lugar a las piezas de la build
const anchoV = () => ver === 'j' && S.modo !== 'arena' ? S.arte ? 1560 : 1710 : ANCHO[ver] || 1420; // los tres rangos van a un costado de cada jugador, o en su carta
const mide = k => { const q = K * S.z * (S.tam[k] || (k === 'ven' || SOLOS[k] ? 1 : AJ)); return k === 'ven' ? Math.min(q, (innerWidth - 16) / anchoV(), (innerHeight - 40) / (ver === 'a' ? 810 : 640)) : q; };
const pon = pintaEn;
/* el tamaño de un panel, con un mínimo de 11 píxeles reales para sus letras chicas aunque se haya encogido */
const agranda = (e, z) => { e.style.zoom = z; e.style.setProperty('--mn', z < 1 ? Math.round(1100 / z) / 100 + 'px' : '0px'); };
function lugar(k) {
  const e = $('p-' + k), r = e.getBoundingClientRect(), w = innerWidth, h = innerHeight, p = S.pos[k], o = $('p-oro').getBoundingClientRect(), d = $('p-orden').getBoundingClientRect(), b = $('p-build').getBoundingClientRect();
  const iz = Math.max(o.width ? w * .008 + o.width + 8 : 0, (w - d.width - b.width - 8) / 2);
  // que ninguno de los dos llegue a los botones de habilidades de LoL
  const abajo = Math.min(h * .68, h * .86 - Math.max(d.height, b.height));
  // de fábrica: oro y objetivos a la izquierda; tu partida a la derecha; habilidades y build juntas, debajo de la tabla del juego
  const fab = {oro: [w * .008, h * .05], obj: [w * .008, h * .05 + o.height + 8], orden: [iz, abajo], build: [iz + d.width + 8, abajo], ritmo: [w * .992 - r.width, h * .15], mis: [w * .992 - r.width, h * .15 + (t0 => t0.width ? t0.height + 8 : 0)($('p-ritmo').getBoundingClientRect())], una: [(w - r.width) / 2, h * .012], tus: [w * .992 - r.width, h * .15], mu: [w * .992 - r.width, h * .15], fin: [(w - r.width) / 2, h * .16]}[k], q = p ? [p[0] * w, p[1] * h] : fab;
  // «Mientras vuelves» y «Tu partida» comparten lugar de fábrica: si salen juntos, va debajo, o al lado si no cabe
  if (k === 'mu' && !p) { for (const n of ['p-ritmo', 'p-mis', 'p-tus']) { const t = $(n).getBoundingClientRect(); if (t.width && t.right > q[0] && t.left < q[0] + r.width && t.top < q[1] + r.height && t.bottom > q[1]) { if (t.bottom + 8 + r.height < h * .74) q[1] = t.bottom + 8; else q[0] = t.left - r.width - 8; } } }
  const x = Math.max(0, Math.min(w - r.width, q[0])), y = Math.max(0, Math.min(h - r.height, q[1])); const z = mide(k); e.style.left = x / z + 'px'; e.style.top = y / z + 'px';
}
/* los paneles que siguen en su lugar de fábrica no se pisan: primero cede el orden de habilidades si están abiertas las piezas, y si no alcanza se achican todos un poco */
function pisan() {
  const l = Object.keys(PAN).filter(k => !SOLOS[k] && !S.pos[k] && !$('p-' + k).hidden).map(k => $('p-' + k).getBoundingClientRect());
  return l.some((a, i) => l.some((b, j) => j > i && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1));
}
function acomoda(sale) {
  const pone = () => { for (const k in PAN) if (sale(k)) { agranda($('p-' + k), mide(k)); lugar(k); } }, cl = [Object.keys(PAN).filter(sale), pz === null, S.z, JSON.stringify([S.pos, S.tam]), innerWidth, innerHeight].join();
  if (cl !== cl0) { cl0 = cl; AJ = 1; sinO = false; $('p-orden').hidden = !sale('orden'); } pone();
  if (pz !== null && !sinO && !S.pos.orden && !$('p-build').hidden && !$('p-orden').hidden && pisan()) { sinO = $('p-orden').hidden = true; pone(); }
  for (let i = 0; i < 9 && pisan(); i++) { AJ *= .95; pone(); }
}
const esq = k => `<i class="tz" data-tam="${k}" title="Arrastra para cambiar el tamaño"></i>`;
function pinta() {
  if (!W) return; if (ver && T.hay() && T.termino()) ver = ''; const hay = T.hay(), v = $('ven'), libre = hay && !ver && !ajusta, sale = k => k === 'mu' && ajusta ? hay && !!estado(S, k) && !T.termino() : SOLOS[k] ? hay && !ajusta && !mini && (!ver || k === 'fin') && !!estado(S, k) && SOLOS[k]() : libre && !mini && !T.termino() && (k !== 'una' || T.meta()) && (k !== 'mis' || T.conMis()) && (k !== 'tus' || !!T.conA()) && (q => q === 's' || q && (tab || k === 'una' && T.avisa()))(estado(S, k));
  v.hidden = !hay || !ver || ajusta; if (v.hidden || ver !== 'a') cierraM();
  if (!v.hidden) { pon(v, T.cabeza(ver, true) + T.cuerpo(ver, AV) + esq('ven')); v.style.width = anchoV() + 'px'; let z = mide('ven'); agranda(v, z); /* si con todo lo que trae no cabe de alto, se achica lo justo */ for (let i = 0; i < 4; i++) { const b = v.getBoundingClientRect(), sobra = b.bottom - innerHeight + 8; if (sobra <= 0 || b.height < 200) break; agranda(v, z *= Math.max(.8, (b.height - sobra) / b.height)); } }
  for (const k in PAN) { const e = $('p-' + k); e.hidden = !sale(k) || k === 'orden' && sinO; e.classList.toggle('quieto', !tab && !ajusta); if (!e.hidden && !(mueve && mueve.k === k)) pon(e, PAN[k][1](`<div class="mg" data-mueve="${k}"><span>${PAN[k][0].call ? PAN[k][0]() : PAN[k][0]}</span>${k === 'fin' ? '' : `<button type="button" data-fija="${k}" aria-pressed="${!!S.fijo[k]}">${S.fijo[k] ? 'Fijo' : 'Fijar'}</button>`}</div>${esq(k)}`)); }
  if (hay && !ajusta && !mueve) acomoda(sale); else if (ajusta && !mueve && !$('p-mu').hidden) { agranda($('p-mu'), mide('mu')); lugar('mu'); }
  pintaAu(); const ps = libre && !tab; if (ps !== p0) { p0 = ps; W.postMessage({op: 'pasa', d: ps}); } // sin Tab, los clics pasan de largo al juego
  $('mapa').hidden = !hay || !ajusta; if (hay && ajusta) marco();
  zonas(); chapas();
}
/* ---------- ARAM: Caos: la letra de cada aumento con tu campeón, sobre las cartas que LoL enseña ---------- */
/* LoL no dice cuáles ofrece: la app mira el centro de la pantalla solo cuando toca elegir, y aquí se reconocen los nombres */
const NF = nombres(...NOMF); let NM = null, NMde = null, MC = {}, AUL = [], auR = 0, auY = false;
function pintaAu() {
  const ch = T.hay() && T.conA(), p = devicePixelRatio || 1, hay = AUL.length && ch && !ver && !ajusta && !tab && estado(S, 'caos');
  for (let i = 0; i < 3; i++) { const e = $('au' + i), a = hay && AUL[i]; e.hidden = !a; if (!a) continue; const s = a.paso / p, h = Math.max(30, s * .135), t = LET[a.t]; e.className = 'v au t' + CLA[a.t] + (a.g ? ' ge' : ''); e.style.cssText = `--h:${h}px;left:${a.x / p}px;top:${a.y / p + s * .752}px`; e.setAttribute('aria-label', a.fr ? 'Estadística ' + (t ? 'de letra ' + t : 'que no depende del campeón') : t ? 'Aumento de letra ' + t + (a.g ? ' en general' : '') : 'Aumento sin datos'); const c = T.E().yo.c, k = c + (t || '?') + (a.g ? 'g' : '') + (a.fr ? 'f' : ''); if (e.dataset.k !== k) { e.dataset.k = k; e.innerHTML = a.g ? `<b>${t}</b><small>en general</small>` : `${pic(c, 40)}<b>${t || (a.fr ? 'Depende' : 'Sin datos')}</b>`; } }
}
/* si hay tres cartas y no se reconocen dos, anota sus títulos en esta PC, solo eso, para poder arreglarlo después */
let nAu = ''; function notaAu(C, l, w) { if (C.length > 1) return; const s = sueltos(l, w), k = s?.join('|'); if (!s || k === nAu) return; nAu = k; try { const v = JSON.parse(localStorage.getItem('flex-au-dudas')) || []; localStorage.setItem('flex-au-dudas', JSON.stringify([...v, {t: Math.round(T.x()?.t || 0), s: s.map(q => q.slice(0, 40))}].slice(-9))); } catch {} }
async function miraAu() {
  auR = 0; const ch = T.hay() && !T.termino() && (estado(S, 'caos') || estado(S, 'tus')) && T.conA(), x = T.x(), yo = T.E()?.yo, va = ch && [(T.modA() === 'arena' ? tocaA : toca)(MC, x, yo), tocaY(MC, x, yo)].some(Boolean); if (ch) { T.ponAu(MC.el ||= [], null, MC.van); modo(T.modA(), () => {}); } if (!va) { if (AUL.length) { AUL = []; pintaAu(); zonas(); } if (!T.hay()) { MC = {}; T.ponAu(null); } return; }
  if (tab || ver || ajusta) { auR = setTimeout(miraAu, 500); return; } // el marcador y las ventanas tapan las cartas: no se lee
  const M = modo(T.modA(), () => {}), m = M && M.ch[ch]; if (m && !auY) { auY = true; try { if (NMde !== M) { NM = nombres(M.au, M.no, M.mas); NMde = M; } const r = await app('lee', null, 4000), l = Array.isArray(r?.l) ? r.l : null; if (l) { const C = cartas(l, NM, r.w), Z = letras(C, m.ta, M.todo), n = MC.el?.length, Y = C.length ? [] : letrasF(cartas(l, NF, r.w, 1), m.fr); if (Y.length) MC.yh = Math.max(MC.yh ?? 0, (x.t || 0) + 8); else notaAu(C, l, r.w); sigue(MC, C, Z, r.m, (yo.k || 0) + (yo.a || 0)); if (n !== MC.el.length) T.ponAu(MC.el, M.todo, MC.van); if (n !== MC.el.length) pinta(); if (C.length || Y.length || !MC.vio) { AUL = Y.length ? Y : Z; pintaAu(); zonas(); } } } catch {} auY = false; }
  if (!auR) auR = setTimeout(miraAu, ritmo(MC, x, yo));
}
/* la app recorta su ventana a estas zonas: fuera de ellas se ve y se toca el juego */
function zonas() {
  const p = devicePixelRatio || 1, l = []; for (const e of document.querySelectorAll('.v:not([hidden]),#mapa:not([hidden])>*')) { const r = e.getBoundingClientRect(); if (r.width && r.height) { const o = E === 'T' && e.classList.contains('v') ? 20 * (e.currentCSSZoom || 1) : 0, i = Math.max(0, Math.floor((r.left - o) * p)), s = Math.max(0, Math.floor((r.top - o) * p)); l.push([i, s, Math.ceil((r.right + o) * p) - i, Math.ceil((r.bottom + o) * p) - s]); } } // el papel de Tinta sobresale de su panel
  const s = JSON.stringify(l); if (s !== z0) { z0 = s; W.postMessage({op: 'zonas', d: l}); }
}

/* ---------- minimapa ---------- */
/* el juego guarda el tamaño del minimapa en su configuración, pero no en puntos: esto es un estimado que se puede acomodar a mano */
function cuadro() {
  const g = T.x()?.cfg || {}, h = innerHeight, w = innerWidth, k = [w, h, g.mm, g.flip].join(); if (S.mapa?.k === k) { const [x, y, l] = S.mapa.r; return [x * w, y * h, l * h]; }
  const l = h * (.105 + .085 * (g.mm || 1)), m = h * .008; return [g.flip ? m : w - l - m, h - l - m, l];
}
const ponCuadro = r => { const g = T.x()?.cfg || {}, w = innerWidth, h = innerHeight; S.mapa = {k: [w, h, g.mm, g.flip].join(), r: [r[0] / w, r[1] / h, r[2] / h]}; };
/* el centro de la tarjeta de CS (arriba a la derecha, debajo de los números del juego) y el del aviso de habilidad (encima de la barra de habilidades) */
const sitio = () => { const q = S.cs || [1 - 110 * K / innerWidth, .095]; return [q[0] * innerWidth, q[1] * innerHeight]; }, sitioS = () => { const q = S.sub || [.5, .83]; return [q[0] * innerWidth, q[1] * innerHeight]; };
const yaVa = empezo(); let corre = false, abreYa = false; // nada sale encima del juego mientras carga
const manda0 = {}, manda = (op, d) => { const t = JSON.stringify(d); if (t !== manda0[op]) { manda0[op] = t; W.postMessage({op, d}); } };
/* anota una vez por partida si la tarjeta de CS llegó a salir; si no, el último motivo. Antes del minuto 2 todavía no toca */
let TJ = ''; const porQ = () => { const y = T.E()?.yo; return y?.lin ? y.r > 3 ? 'p' : S.lin[y.r] ? 'l' + y.r : '' : ''; };
function apunta(si, por) { const t = T.x()?.t || 0; if (TJ === 'si' || !T.E()?.grieta || !si && (t < 130 || !por)) return; const q = si ? 'si' : por; if (q === TJ) return; TJ = q; guardaT(si ? {si: Math.floor(t / 60)} : {por}); }
/* esto lo dibuja la app aparte, muy liviano: así el juego no carga con una página encima todo el tiempo */
function chapas() {
  const viva = T.hay() && corre && !ajusta && !T.termino(), hay = viva && !mini, l = hay && S.chapas !== false ? T.chapas() : [], [x, y, s] = cuadro(), p = devicePixelRatio || 1, n = v => Math.round(v * p), d = {f: n(Math.max(11, s * .05) * (S.letra || 1)), l: l.map(c => [n(x + c[0] * s), n(y + c[1] * s), c[2], c[3], c[4]])};
  const e = estado(S, 'cs'), c = hay && (e === 's' || e && tab) ? (c => c?.t && AV < 5 ? null : c)(T.contador()) : null, q = viva && estado(S, 'nivel') && !((tab || ver) && AV >= 5) ? T.sube() : '', [a, b] = sitio(), [f, g] = sitioS(), z = K * S.z;
  if (AV < 4.2) { if (c) d.l.push([n(a), n(b), c.m + (c.v ? ' / ' + c.v : '') + ' CS/min', '#0b1230', '#f6dfa4']); if (q) d.l.push([n(f), n(g), 'Sube ' + q, '#e3bd6a', '#0b1026']); }
  else if (AV >= 5) {
    const zp = z * p; lamina('cs', c && [c.t, c.m, c.v, c.n, c.k, Math.round(c.w * 60), a, b, zp, E, FA].join(), () => tarjeta({d: c, c: [a * p, b * p], z: zp, e: E, fa: FA}).then(d => (apunta(1), d), x => { apunta(0, 'f'); throw x; })); if (viva && !c) apunta(0, mini ? 'm' : !e ? 'o' : porQ() || (e === 't' ? 't' : ''));
    const h = barra(), h5 = {x: h.x * p, y: h.y * p, p: h.p * p}; const kn = q + T.E()?.yo?.nv, nuevo = kn !== nivYa, mueveN = nuevo && S.anim !== 'x', hazN = (q, esp, anima) => nivel({q, ...T.habil(q), b: h5, z: zp, anima, e: E, fa: FA, esp}), claveN = (q, esp) => [q, esp, h.x, h.y, h.p, zp, E, FA, T.habil(q).img].join();
    if (lamina('nivel', q && [q, h.x, h.y, h.p, zp, E, FA].join(), () => { const esp = T.granR(q), k = claveN(q, esp), l = lista; if (!mueveN || l.k !== k) return hazN(q, esp, mueveN); lista = {k: ''}; return l.p; }, d => { /* una vez por nivel, aunque el dibujo se rehaga; también la primera, al empezar */ if (nivS !== kn) { nivS = kn; suena(sonN(S, T.granR(q)), 0, 'n', abre(d)); } }) && q) { nivYa = kn; nivT = Date.now(); }
    // la del próximo nivel se dibuja con calma mientras tanto: al subir sale al momento, con su sonido
    if (viva && !q && !ver && !tab && S.anim !== 'x' && estado(S, 'nivel') && Date.now() - nivT > 4000) { const x = T.proxima(), k = x && T.habil(x.q).img ? claveN(x.q, x.esp) : ''; if (k && lista.k !== k) { const l = lista = {k, p: hazN(x.q, x.esp, true)}; l.p.catch(() => { if (lista === l) lista = {k: ''}; }); } } else if (!viva) lista = {k: ''};
    if (AV >= 5.1) { const v = estado(S, 'pv'), u = hay && (v === 's' || v && tab) ? T.vision(S.chapas !== false, Math.max(11, s * .05) / (s * .05) * (S.letra || 1)) : [], g = [n(x), n(y), n(s)]; lamina('vision', u.length && [...u.map(q => q.id + q.f), ...g, E].join(), () => vision({l: u, x: g[0], y: g[1], s: g[2], e: E})); }
    avisos(viva);
  } else { manda('tarjeta', c && {x: n(a), y: n(b), h: n(50 * z), ...c, w: Math.round(c.w * 100)}); manda('sube', q && {x: n(f), y: n(g), h: n(46 * z), q}); }
  manda('chapas', d);
}
/* cada lámina es una ventanita que la app muestra encima del juego. Solo se dibuja otra vez si cambió algo */
const abre = d => Math.round(d.q.reduce((a, t) => a + t.length, 0) * 28e-6); // lo que tarda la app en abrir los cuadros, en milisegundos: el sonido espera lo mismo
const lam = {}, lamina = (id, clave, hace, ok) => { clave ||= ''; if ((lam[id] || '') === clave) return false; lam[id] = clave; if (!clave) W.postMessage({op: 'lamina', d: {id}}); else hace().then(d => { if (lam[id] !== clave) return; W.postMessage({op: 'lamina', d: {id, ...d}}); ok?.(d); /* al terminar, la app se queda solo con el último cuadro: los demás ocupaban memoria */ if (d.q.length > 1) { const u = {id, x: d.x, y: d.y, ms: 0, q: [d.q.at(-1)]}; setTimeout(() => { if (lam[id] === clave) W.postMessage({op: 'lamina', d: u}); }, d.q.length * (d.ms * 1.04) + abre(d) + 500); } }, () => { if (lam[id] === clave) lam[id] = ''; }); return true; };
if (W && AV >= 5) setTimeout(() => prepara([sonN(S), sonN(S, true)]), 2500); // las grabaciones, antes de la primera partida
const suena = (k, bajo, llave = k, espera = 0) => { if (!k || !suenaS(S, llave) || AV < 5) return; const t = Date.now(); sonido(sonA(S, k), S.vol, bajo).then(d => setTimeout(() => W.postMessage({op: 'suena', d}), Math.max(0, espera - (Date.now() - t)))); };
/* los cuatro botones para subir habilidades: su centro y cuánto hay de uno a otro. LoL no dice dónde están; se calcula con el tamaño de su interfaz y se puede acomodar a mano */
const claveB = () => { const g = T.x()?.cfg || {}; return [innerWidth, innerHeight, g.gs].join(); };
function barra() { const w = innerWidth, h = innerHeight; if (S.hud?.k === claveB()) { const [x, y, p] = S.hud.r; return {x: x * w, y: y * h, p: p * h}; } const f = 1 + .5 * (T.x()?.cfg?.gs ?? .5); return {x: w / 2 - .0604 * h * f, y: h - .092 * h * f, p: .0415 * h * f}; }
/* los avisos esperan su turno: dos a la vez como mucho, cada uno en su puesto, y con unos segundos entre uno y otro */
let nivYa = '', nivS = '', nivT = 0, lista = {k: ''};
let MA = {}, cola = [], nA = 0, entro = 0, pu = [null, null], libre = [0, 0]; /* de fábrica van pegados arriba, lejos de tu campeón; si ahí está el panel de tu meta, justo debajo */
const sitioA = () => { if (S.avi) return [S.avi[0] * innerWidth, S.avi[1] * innerHeight]; const r = $('p-una').getBoundingClientRect(), z = K * S.z, arriba = r.height && r.top < innerHeight * .1 && r.left < innerWidth * .62 && r.right > innerWidth * .38 ? r.bottom + 4 : innerHeight * .015; return [innerWidth / 2, arriba + 42 * z]; };
function avisos(viva) {
  const d = viva && T.paraAvisos(); if (!d) { cola = []; if (pu[0] || pu[1]) { pu = [null, null]; lamina('aviso', ''); } if (!T.hay()) MA = {}; return; }
  if (MA.u !== d.t) { cola.push(...revisa(MA, d, k => !!estado(S, k))); MA.u = d.t; } const ya = Date.now();
  cola = cola.filter(a => a.hasta > d.t).sort((a, b) => a.hasta - b.hasta); const i = pu.findIndex((a, i) => !a && ya >= libre[i]); if (i < 0 || ya - entro < 1500 || !cola.length || ver) return; /* con una ventana abierta, esperan; y sus sonidos no se pisan */ const a = cola.shift(); saca(a, T.imagen(a), i); suena(a.so, a.bajo, a.so, 120);
}
/* se dibujan juntos en la misma lámina: solo se mueve el que entra o el que se va; el otro se queda quieto en su puesto */
const pinA = () => { const p = devicePixelRatio || 1, c = sitioA(), l = pu.map(a => a && {...a, nuevo: a.va === 0}), k = pu.map(a => a ? a.n + ':' + a.va : '').join(); if (!l.some(a => a && !a.sale)) { pu = [null, null]; lamina('aviso', ''); return; } for (const a of pu) if (a) a.va = 1; pu = pu.map(a => a?.sale ? null : a);
  lamina('aviso', 'a' + k, () => aviso({l, c: [c[0] * p, c[1] * p], z: K * S.z * p, anima: S.anim !== 'x', e: E, fa: FA, abajo: c[1] > innerHeight * .6})); };
const saca = (a, ico, i = 0) => { const n = ++nA; entro = Date.now(); pu[i] = {t: a.t, s: a.s, ico, n, va: 0}; pinA(); setTimeout(() => { if (pu[i]?.n !== n) return; pu[i].sale = true; libre[i] = Date.now() + 4000; pinA(); }, a.dura || 3000); };
/* la muestra de Ajustes: el estilo que se toca se ve y se oye al momento, sin salir de ahí */
let nM = 0; const cierraM = () => { nM++; $('mst').hidden = true; };
async function ensena(k) {
  const n = ++nM, m = $('mst'), r = $('ven').getBoundingClientRect(), w = Math.min(r.width - 40, 760 * K); if (!r.width) return; m.style.cssText = `left:${r.left + (r.width - w) / 2}px;top:${r.top + Math.max(60 * K, (r.height - w * 330 / 640) / 2)}px;width:${w}px`; m.hidden = false; m.className = 'v s' + E; zonas();
  const {muestra} = await import('./muestra.js?v=20261229b'); if (n !== nM) return; await muestra(m, {e: E, k, fa: FA, anima: S.anim !== 'x', hab: T.habil, suena: () => k === 'a' ? suena('dr') : suena(sonN(S, k === 'R'), 0, 'n')}); if (n === nM) { m.hidden = true; zonas(); }
}
const em = (k, [x, y], t, w, h) => t ? `<em data-mapa="${k}" style="left:${x - w * K * S.z / 2}px;top:${y - h * K * S.z / 2}px;width:${w * K * S.z}px;height:${h * K * S.z}px">${t}</em>` : '';
/* la fila de botones de LoL: se arrastra encima de los suyos y se estira desde la esquina */
const botones = () => { if (!estado(S, 'nivel')) return ''; const {x, y, p} = barra(), l = x - p * 2, t = y - p / 2; return `<em data-mapa="h" class="fb" style="left:${l}px;top:${t}px;width:${p * 4}px;height:${p}px">${[...'QWER'].map(q => `<span>${q}</span>`).join('')}</em><b class="g" data-mapa="e" style="left:${l + p * 4}px;top:${t + p - 9}px;width:18px;height:18px"></b>`; };
function marco() {
  const [x, y, s] = cuadro(), q = (l, t, w, h, k = '') => `<b class="${k}" data-mapa="${k ? 't' : 'm'}" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px"></b>`, a = x > innerWidth / 2;
  const h = q(x, y, s, 5) + q(x, y + s - 5, s, 5) + q(x, y, 5, s) + q(x + s - 5, y, 5, s) + q(a ? x : x + s - 26, y, 26, 26, 'g') + `<p style="left:${a ? x - 372 : x + s + 14}px;top:${Math.max(8, y)}px"><span>Arrastra el borde hasta que cubra el minimapa. La esquina clara cambia el tamaño. ${AV < 5 ? 'Las dos tarjetas también se arrastran.' : 'La fila Q W E R va encima de los botones con los que subes habilidades en LoL. Lo demás también se arrastra.'}</span><button type="button" id="mListo">Listo</button></p>` + em('c', sitio(), estado(S, 'cs') && 'Tarjeta de CS', 150, 50) + (AV < 5 ? em('s', sitioS(), estado(S, 'nivel') && 'Sube Q', 104, 46) : em('a', sitioA(), 'Avisos', 330, 66) + botones());
  const e = $('mapa'); if (mueve && e.childElementCount) { const t = document.createElement('div'); t.innerHTML = h; [...e.children].forEach((n, i) => n.style.cssText = t.children[i].style.cssText); } else e.innerHTML = h;
}

/* ---------- mover ---------- */
addEventListener('pointerdown', e => {
  const m = e.target.closest('[data-mueve]'), q = e.target.closest('[data-mapa]'), z = e.target.closest('[data-tam]'); if (!m && !q && !z || e.target.closest('button')) return; e.preventDefault(); e.target.setPointerCapture(e.pointerId);
  if (z) { const k = z.dataset.tam, r = $(k === 'ven' ? k : 'p-' + k).getBoundingClientRect(); mueve = {tam: k, x0: k === 'ven' ? r.left + r.width / 2 : r.left, d: Math.max(20, e.clientX - (k === 'ven' ? r.left + r.width / 2 : r.left)), t: S.tam[k] || 1}; return; }
  if (m) { const r = $('p-' + m.dataset.mueve).getBoundingClientRect(); mueve = {k: m.dataset.mueve, dx: e.clientX - r.left, dy: e.clientY - r.top}; } else mueve = {map: q.dataset.mapa, x: e.clientX, y: e.clientY, r: cuadro(), h: barra(), c: q.dataset.mapa === 's' ? sitioS() : q.dataset.mapa === 'a' ? sitioA() : sitio()};
});
addEventListener('pointermove', e => {
  if (!mueve) return;
  if (mueve.tam) { const k = mueve.tam; S.tam[k] = Math.round(Math.max(.55, Math.min(2, mueve.t * (e.clientX - mueve.x0) / mueve.d)) * 100) / 100; agranda($(k === 'ven' ? k : 'p-' + k), mide(k)); if (k !== 'ven') lugar(k); zonas(); return; }
  if (mueve.k) { S.pos[mueve.k] = [(e.clientX - mueve.dx) / innerWidth, (e.clientY - mueve.dy) / innerHeight]; lugar(mueve.k); zonas(); return; }
  const [x, y, s] = mueve.r, dx = e.clientX - mueve.x, dy = e.clientY - mueve.y; if (mueve.map === 'h' || mueve.map === 'e') { const b = mueve.h, p = mueve.map === 'h' ? b.p : Math.max(18, b.p + dx / 4), iz = b.x - b.p * 2, ar = b.y - b.p / 2, X = mueve.map === 'h' ? b.x + dx : iz + p * 2, Y = mueve.map === 'h' ? b.y + dy : ar + p / 2; S.hud = {k: claveB(), r: [X / innerWidth, Y / innerHeight, p / innerHeight]}; } else if (/^[csa]$/.test(mueve.map)) S[{c: 'cs', s: 'sub', a: 'avi'}[mueve.map]] = [Math.max(.03, Math.min(.97, (mueve.c[0] + dx) / innerWidth)), Math.max(.02, Math.min(.98, (mueve.c[1] + dy) / innerHeight))]; else if (mueve.map === 'm') ponCuadro([x + dx, y + dy, s]); else { const a = x > innerWidth / 2, n = Math.max(120, s - (a ? dx + dy : dy - dx) / 2); ponCuadro([a ? x + s - n : x, y + s - n, n]); }
  marco(); zonas(); chapas();
});
const suelta = () => { if (!mueve) return; if (mueve.k) { const r = $('p-' + mueve.k).getBoundingClientRect(); S.pos[mueve.k] = [r.left / innerWidth, r.top / innerHeight]; } mueve = null; guarda(); pinta(); };
addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta);
addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.ver) { ensena(b.dataset.ver); return; }
  if (b.dataset.aum) { const [r, i] = b.dataset.aum.split(',').map(Number), e = MC.el?.[r]; if (e) e.i = e.i === i ? 0 : i; } else if (b.dataset.cam) T.cambio1(b.dataset.cam); else if ('pest' in b.dataset) { ver = b.dataset.pest; pasa(); } else if (b.dataset.fija) { const k = b.dataset.fija; cambia(S, k, S.fijo[k] ? 't' : 's'); guarda(); } else if ('pieza' in b.dataset) pz = b.dataset.pieza === '' ? null : pz === +b.dataset.pieza && pz ? 0 : +b.dataset.pieza;
  else if (b.dataset.op) { const k = b.dataset.op, v = b.dataset.v; cambia(S, k, /^lin/.test(k) ? !v : /^(z|letra|vol|cada)$/.test(k) ? +v : v); guarda(); relee(); if (k === 'son' && v || k === 'vol') suena('dr'); if (k === 'nson') suena(sonN(S), 0, 'n'); if (k === 'temaE' && AV >= 5) { pinta(); ensena('Q'); return; } }
  else if (b.id === 'aMapa') ajusta = true; else if (b.id === 'mListo') { ponCuadro(cuadro()); ajusta = false; guarda(); } else if (b.id === 'aLugar') { S.pos = {}; S.tam = {}; S.z = 1; delete S.avi; if (!S.modo) { delete S.cs; delete S.sub; delete S.hud; } guarda(); escala(); }
  pinta();
});
$('mst').addEventListener('click', () => { cierraM(); zonas(); });
addEventListener('input', e => { if (e.target.dataset.op !== 'claro') return; cambia(S, 'claro', +e.target.value); guarda(); relee(); pinta(); });
addEventListener('resize', () => { escala(); pinta(); });
addEventListener('storage', e => { if (/^flex-sobre/.test(e.key) || e.key === 'flex-obj' || e.key === 'flex-cambio' || e.key === 'flex-puesta') { relee(); pinta(); } else if (e.key === 'flex-pest' && ver && e.newValue && !S.no['v' + e.newValue]) { ver = e.newValue; pinta(); } });
const tecla = k => { relee(); if (k === 'm') { if (S.no.vm || !T.hay()) return; mini = !mini; if (mini) { ver = ''; ajusta = false; } pinta(); const Q = 'Alt + ' + teclas(S).m; saca(mini ? {t: 'Modo mínimo', s: 'Solo quedan los avisos. ' + Q + ' para volver'} : {t: 'Todo a la vista', s: Q + ' para esconderlo'}, {u: 'img/icono-192.png'}); return; } if (S.no['v' + k]) return; ajusta = false; ver = ver === k ? '' : k; pasa(); pinta(); };
/* la pestaña abierta va junta con «En partida» de la app */
const pasa = () => { if (ver && ver !== 'a') try { localStorage.setItem('flex-pest', ver); } catch {} };
addEventListener('keydown', e => { const k = cual(S, e); if (k) { e.preventDefault(); tecla(k); } });
W?.addEventListener('message', e => {
  const {id, r, ev, d} = e.data || {}; if (id) { const f = esperan.get(id); if (f) { esperan.delete(id); f(r); } return; }
  if (ev === 'partida') { const nueva = d && !T.hay(); corre = yaVa(d); if (d && ponModo(modoP(d))) relee(); T.pon(d); if (AV >= 6 && !auR && !auY) miraAu(); if (nueva) { nivYa = nivS = ''; pz = null; mini = false; MA = {}; cola = []; TJ = ''; abreYa = S.abre && d.t < 90 && !S.no['v' + S.abre]; if (abreYa && !S.modo) { ver = S.abre; abreYa = false; } } /* en Caos lo primero son las cartas: la ventana espera a que elijas */
    if (abreYa && d) { if (MC.van || !T.conA() && d.t > 15) { if (d.t < 150 && !ver && !ajusta) ver = S.abre; abreYa = false; } else if (d.t > 150) abreYa = false; } if (!d) { ver = ''; tab = ajusta = false; mueve = null; } pinta(); }
  else if (ev === 'tab') { relee(); tab = !!d; if (!tab && (mueve?.k || mueve?.tam && mueve.tam !== 'ven')) suelta(); pinta(); }
  else if (ev === 'tecla') tecla(d);
});
if (W) { escala(); W.postMessage({op: 'lista'}); relee(); }
