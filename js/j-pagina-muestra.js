// Generado por herramientas/armar-junto.mjs. No editar: los cambios van en los archivos sueltos de js/.
export default $m => {
/*» lienzo.js */
$m.lienzo = (() => { // Las herramientas con las que se dibuja lo que va suelto encima del juego: letras, degradados, marcos, píxeles y pinceles. Los avisos y los niveles se arman con esto en laminas.js y niveles.js.
const LETRA = '"Segoe UI Variable Display","Segoe UI",Arial,sans-serif', ORO = '#f0cd83', CLARA = '#ffe9b8', SUAVE = '#cfc8f5';
/* los estilos: C Constelación, A Hextech, B Competitivo, T Tinta y R Arcade. fa (0 a 1) aclara solo el fondo: las letras quedan igual, y con poco fondo llevan sombra */
const TIT = {A: '"Palatino Linotype",Palatino,Georgia,serif', B: 'Bahnschrift,"Arial Narrow",Arial,sans-serif', T: '"Shippori Mincho",Georgia,serif', R: '"Quinteto 8",Consolas,monospace'}, TEX = '"Segoe UI",Arial,sans-serif';
/* Arcade lee con Jersey, también de píxeles: es chica para su medida, así que va agrandada */
const texR = tam => `400 ${tam * 1.24}px "Jersey 15",${TEX}`;
const letra = (g, e, peso, tam, tit) => { g.font = e === 'R' && !tit ? texR(tam) : `${peso} ${tam}px ${tit ? TIT[e] : TEX}`; g.fontStretch = tit && e === 'B' ? 'condensed' : 'normal'; }, mide = (e, peso, tam, tit, t) => { const g = new OffscreenCanvas(1, 1).getContext('2d'); letra(g, e, peso, tam, tit); return g.measureText(t).width; }, cabeE = (e, peso, tam, tit, t, tope) => { let q = tam; while (q > 8 && mide(e, peso, q, tit, t) > tope) q -= .5; return q; };
const sombra = (g, fa, z) => { if (fa < .8) { g.shadowColor = '#000'; g.shadowBlur = 5 * z; g.shadowOffsetY = z; } }, sinS = g => { g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0; };
/* letra con sombra: se pinta dos veces para que el borde quede firme sobre cualquier fondo */
const pon = (g, fa, z, t, x, y) => { sombra(g, fa, z); g.fillText(t, x, y); if (fa < .8) g.fillText(t, x, y); sinS(g); };
const lineal = (g, x0, y0, x1, y1, a, b) => { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q; };
const inclinado = (g, x, y, w, h, d) => { g.beginPath(); g.moveTo(x + d, y); g.lineTo(x + w, y); g.lineTo(x + w - d, y + h); g.lineTo(x, y + h); g.closePath(); };
/* marco de Hextech: borde dorado doble y las cuatro esquinas */
const marcoA = (g, x, y, w, h, z, fa) => { g.save(); g.globalAlpha *= fa; g.fillStyle = lineal(g, x, y, x, y + h, '#143f3e', '#041314'); g.fillRect(x, y, w, h); g.restore(); g.strokeStyle = '#b08d4a'; g.lineWidth = 2 * z; g.strokeRect(x, y, w, h); g.strokeStyle = 'rgba(91,74,39,.9)'; g.lineWidth = z; g.strokeRect(x + 4 * z, y + 4 * z, w - 8 * z, h - 8 * z); g.fillStyle = '#e8cf8d'; for (const [a, b, i, j] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(a + 10 * z * i, b); g.lineTo(a, b + 10 * z * j); g.closePath(); g.fill(); } };
/* la imagen de un aviso: si viene de una tira se dibuja más chica, porque es una silueta */
const pieza = async ico => { const im = await foto(ico?.u), tira = !!im && ico.x !== undefined; return {im: tira ? await createImageBitmap(im, ico.x * im.height, 0, im.height, im.height) : im, tira}; };
const fotos = new Map();
const foto = u => { if (!u) return Promise.resolve(null); if (!fotos.has(u)) fotos.set(u, fetch(u).then(r => r.ok ? r.blob() : Promise.reject()).then(createImageBitmap).catch(() => { fotos.delete(u); return null; })); return fotos.get(u); };
const b64 = b => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result.slice(f.result.indexOf(',') + 1)); f.onerror = no; f.readAsDataURL(b); });
const tramo = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))), sale = v => 1 - (1 - v) ** 3, rebota = v => v <= 0 ? 0 : v >= 1 ? 1 : 1 + 2.4 * (v - 1) ** 3 + 1.4 * (v - 1) ** 2;
const rombo = (g, x, y, r) => { g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.closePath(); };
const estrella = (g, x, y, r) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, q = i % 2 ? r * .32 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); };
const gema = (g, img, x, y, r) => { g.save(); g.shadowColor = 'rgba(240,205,131,.85)'; g.shadowBlur = r * .5; g.fillStyle = ORO; rombo(g, x, y, r); g.fill(); g.restore(); g.save(); rombo(g, x, y, r * .91); g.clip(); g.fillStyle = '#160f45'; g.fillRect(x - r, y - r, r * 2, r * 2); if (img) g.drawImage(img, x - r * .91, y - r * .91, r * 1.82, r * 1.82); g.restore(); };
const pildora = (g, x, y, w, h) => { g.beginPath(); g.roundRect(x, y, w, h, h / 2); };
/* un degradado por escalones, sin el grano que pone el navegador: así cada cuadro pesa mucho menos. de(x, y) devuelve [r, g, b, a] */
const fondo = (w, h, de) => { w = Math.ceil(w); h = Math.ceil(h); const c = new OffscreenCanvas(w, h), g = c.getContext('2d'), d = g.createImageData(w, h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) d.data.set(de(x / w, y / h), i); g.putImageData(d, 0, 0); return c; };
const mezcla = (a, b, v, al = 255) => { v = Math.round(Math.max(0, Math.min(1, v)) * 20) / 20; return [0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * v)).concat(al); };
/* pinta(g, t) con t de 0 a 1. Devuelve los cuadros en PNG, y en ms cada cuánto cambian.
   El reloj de la app avanza de 15,6 en 15,6 milisegundos: si se le piden 33 tarda 47. Con 31 va a 32 cuadros por segundo de verdad y queda junto con el sonido; los dibujos muy grandes van a 21 para no llenar la memoria */
async function cuadros(w, h, seg, anima, pinta) {
  w = Math.ceil(w); h = Math.ceil(h); const pesa = w * h * 4 * seg * 32 > 9e7, n = anima ? Math.min(90, Math.round(seg * (pesa ? 21.33 : 32))) : 0, c = new OffscreenCanvas(w, h), g = c.getContext('2d'), l = []; l.ms = pesa ? 46 : 31;
  for (let i = n ? 1 : 0; i <= n; i++) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, w, h); g.save(); pinta(g, n ? i / n : 1); g.restore(); l.push(c.convertToBlob({type: 'image/png'}).then(b64)); }
  return Object.assign(await Promise.all(l), {ms: l.ms});
}
const medir = (f, t) => { const g = new OffscreenCanvas(1, 1).getContext('2d'); g.font = f; return g.measureText(t).width; };
const cabe = (peso, tam, t, tope) => { let s = tam; while (s > 8 && medir(`${peso} ${s}px ${LETRA}`, t) > tope) s -= .5; return s; };

/* las letras de Tinta y Arcade se traen antes de dibujar; si no llegan, se dibuja con las de la computadora */
const TIPOS = {T: [['Shippori Mincho', 'shippori-800.woff2', '800']], R: [['Quinteto 8', 'quinteto-8.woff', '400'], ['Jersey 15', 'jersey-15.woff2', '400']]}, traen = {};
const letras = e => { const q = TIPOS[e]; if (!q) return Promise.resolve(); return traen[e] ||= Promise.all(q.map(([n, u, w]) => new FontFace(n, `url(${new URL(`../letras/${u}`, import.meta.url)})`, {weight: w}).load().then(f => { document.fonts.add(f); }))).catch(() => { traen[e] = null; }); };
/* la R de los niveles 6, 11 y 16: la misma animación con margen alrededor (mx a los lados, ma arriba), más tiempo, y capas encima. R.s: segundos desde el principio */
const cuadrosR = (w, h, seg, anima, pinta, R) => !R ? cuadros(w, h, seg, anima, pinta) : cuadros(w + R.mx * 2, h + R.ma + (R.ab || 0), R.seg, anima, (g, p) => { R.s = p * R.seg; g.translate(R.mx, R.ma); g.save(); pinta(g, Math.max(0, Math.min(1, (R.s - (R.tras || 0)) / seg))); g.restore(); g.save(); R.capa(g, R.s, p === 1); g.restore(); });
const azar = s => () => (s = s * 16807 % 2147483647) / 2147483647;
const texto = (g, f, t, x, y, col, som = 0, sc = '#000') => { g.save(); g.font = f; g.textAlign = 'center'; if (som) { g.shadowColor = sc; g.shadowBlur = som; g.fillStyle = col; g.fillText(t, x, y); } g.fillStyle = col; g.fillText(t, x, y); g.restore(); };
const ajusta = (f, tam, t, tope) => { const g = new OffscreenCanvas(1, 1).getContext('2d'); let q = tam; do { g.font = f(q); if (g.measureText(t).width <= tope) break; q -= .5; } while (q > 8); return q; };
const sitioN = (b, z, ancho) => { const w = Math.max(ancho * z, b.p * 4 + 80 * z); return {w, cx: w / 2}; };

/* ---- Hextech ---- */
const hexa = (g, x, y, r) => { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); };
const oroR = (g, x, y, r) => { const q = g.createLinearGradient(x - r, y - r, x + r, y + r); [[0, '#fff3c9'], [.28, '#a87b34'], [.52, '#f0d088'], [.76, '#7a5420'], [1, '#f3dc9d']].forEach(([a, c]) => q.addColorStop(a, c)); return q; };
const engrane = (g, x, y, r, giro) => { g.save(); g.translate(x, y); g.rotate(giro); g.beginPath(); const n = 12; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n, d = Math.PI / n; for (const [k, q] of [[-.62, .87], [-.4, 1], [.4, 1], [.62, .87]]) g.lineTo(Math.cos(a + d * k) * r * q, Math.sin(a + d * k) * r * q); } g.closePath(); g.fillStyle = oroR(g, 0, 0, r); g.fill(); g.lineWidth = r * .03; g.strokeStyle = '#2c1c08'; g.stroke(); g.restore(); };

/* ---- Tinta ---- */
/* pincel de verdad: muchas cerdas, unas se quedan sin tinta antes que otras. pts: puntos seguidos; v: hasta dónde va */
const pincel = (g, pts, w, col, sem, v = 1, seco = .5, punta = 0) => { if (v <= 0) return; const a = azar(sem), n = Math.max(7, Math.round(w / 1.7)), N = pts.length - 1; g.save(); g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round';
  for (let i = 0; i < n; i++) { const o = (i / (n - 1) - .5) * w, bo = Math.abs(i / (n - 1) - .5) * 2, ini = a() * .05 * (.3 + bo), fin = 1 - a() * a() * seco * (.35 + bo), f = 3 + a() * 5, ph = a() * 6, gr = w / n * (1.6 + a() * 1.3), hasta = Math.min(fin, v), roto = a() < seco * .55 ? .45 + a() * .45 : 2, hueco = .02 + a() * .07; g.lineWidth = gr; g.beginPath(); let abre = 0;
    for (let j = Math.ceil(ini * N); j <= hasta * N; j++) { const t = j / N, p = pts[j], q = pts[Math.min(N, j + 1)], r = pts[Math.max(0, j - 1)], dx = q[0] - r[0], dy = q[1] - r[1], L = Math.hypot(dx, dy) || 1, pr = (.72 + .28 * Math.sin(Math.PI * Math.min(1, t * 1.25 + .12))) * (punta ? 1 - t * punta : 1), d = o * pr + Math.sin(t * f * 6 + ph) * Math.min(w * .018, .9); if (t > roto && t < roto + hueco) { abre = 0; continue; } const X = p[0] - dy / L * d, Y = p[1] + dx / L * d; abre ? g.lineTo(X, Y) : g.moveTo(X, Y); abre = 1; } g.stroke(); } g.restore(); };
const curva = (P, n = 70) => { const l = []; for (let i = 0; i <= n; i++) { const u = i / n * (P.length - 1), j = Math.min(P.length - 2, Math.floor(u)), t = u - j, a = P[Math.max(0, j - 1)], b = P[j], c = P[j + 1], d = P[Math.min(P.length - 1, j + 2)]; l.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3))); } return l; };
const flor = (g, x, y, r, giro = 0, claro = '#ffc4bd', osc = '#ef7f7c') => { if (r <= 0) return; g.save(); g.translate(x, y); g.rotate(giro); for (let i = 0; i < 5; i++) { g.save(); g.rotate(i * Math.PI * 2 / 5); const q = g.createLinearGradient(0, 0, 0, -r); q.addColorStop(0, osc); q.addColorStop(.6, claro); g.fillStyle = q; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-r * .72, -r * .35, -r * .5, -r * 1.05, -r * .1, -r * .96); g.lineTo(0, -r * .82); g.lineTo(r * .1, -r * .96); g.bezierCurveTo(r * .5, -r * 1.05, r * .72, -r * .35, 0, 0); g.fill(); g.restore(); } g.fillStyle = '#cf3a22'; g.strokeStyle = '#a4240f'; g.lineWidth = r * .06; for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5 - Math.PI / 2 + .6; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * r * .36, Math.sin(a) * r * .36); g.stroke(); g.beginPath(); g.arc(Math.cos(a) * r * .38, Math.sin(a) * r * .38, r * .07, 0, 7); g.fill(); } g.beginPath(); g.arc(0, 0, r * .13, 0, 7); g.fill(); g.restore(); };
const suave = v => v <= 0 ? 0 : v >= 1 ? 1 : v * v * (3 - 2 * v);
const ruido = sem => { const r = azar(sem), T = Float32Array.from({length: 1024}, r), q = (i, j) => { let h = Math.imul(i, 374761393) + Math.imul(j, 668265263); h = Math.imul(h ^ h >>> 13, 1274126177); return T[(h ^ h >>> 16) & 1023]; }; return (x, y, P = 0, Q = 0) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), m = (n, p) => p ? (n % p + p) % p : n, i0 = m(i, P), i1 = m(i + 1, P), j0 = m(j, Q), j1 = m(j + 1, Q), s = q(i0, j0), t = q(i0, j1); return (s + (q(i1, j0) - s) * u) * (1 - v) + (t + (q(i1, j1) - t) * u) * v; }; };
/* una pasada de brocha. u: avance de 0 a 1. v: a lo ancho de 0 a 1. N: cerdas. s0, s1: qué tan seca empieza y termina */
const brocha = (R, u, v, N, s0, s1, punta = .16, largo = 8, arranque = .03) => { if (u < 0 || u > 1 || v < 0 || v > 1) return 0; const b = R(v * N, u * largo * .4) * .62 + R(v * N * 2.4 + 40, u * largo) * .38, d = s0 + (s1 - s0) * u ** 2.4, fin = 1 - punta * R(v * N * .7 + 9, 1.5), ini = arranque * R(v * N * .5 + 70, 2.5), o = Math.min(v, 1 - v), ca = .02 + .055 * R(u * largo, v > .5 ? 3.5 : 7.5) + .03 * R(u * largo * 4, v > .5 ? 13.5 : 17.5); return suave((b - d) / .15 + .5) * suave((fin - u) / .025) * suave((u - ini) / .012) * suave((o - ca) / .02); };
/* capa que se va mojando: cada punto guarda cuánta tinta lleva y en qué momento le toca */
const mojada = (w, h, de) => { w = Math.ceil(w); h = Math.ceil(h); const A = new Uint8Array(w * h), T = new Float32Array(w * h), C = new Uint8Array(w * h * 3), c = new OffscreenCanvas(w, h), g = c.getContext('2d'), d = g.createImageData(w, h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const [a, t, col] = de(x + .5, y + .5); A[i] = Math.round(a * 17) * 15; T[i] = t; C.set(col, i * 3); } let ya = -1; return (g2, v, x = 0, y = 0) => { if (v <= 0) return; if (v !== ya) { for (let i = 0, j = 0; i < A.length; i++, j += 4) { const q = v >= 1 ? 1 : suave((v * 1.08 - T[i]) / .06); d.data[j] = C[i * 3]; d.data[j + 1] = C[i * 3 + 1]; d.data[j + 2] = C[i * 3 + 2]; d.data[j + 3] = A[i] * q; } g.putImageData(d, 0, 0); ya = v; } g2.drawImage(c, x, y); }; };
/* aro de pincel (ensō): sale cargado de tinta y termina seco. forma 2 es círculo; más, se va haciendo cuadro */
const ensoDe = (R, S, r, an, de, col, col2, {N = 22, vu = .955, seco = .66, forma = 2} = {}) => (x, y) => { const X = x - S / 2, Y = y - S / 2, a = Math.atan2(Y, X), u = ((a - de) / (2 * Math.PI) % 1 + 1) % 1 / vu, rr = forma === 2 ? Math.hypot(X, Y) : (Math.abs(X) ** forma + Math.abs(Y) ** forma) ** (1 / forma); if (u > 1) return [0, 2, col]; const W = an * (1.12 - .42 * u) * (.86 + .28 * R(u * 7, 5.5)), v = (rr - r * (1 + .035 * (R(u * 5, 2.5) - .5))) / W + .5, k = brocha(R, u, v, N, -.15, seco, .2, 16, .02); return [k, u, R(v * N, u * 5) > .62 ? col2 : col]; };
const gotas = (g, x, y, r, n, sem, col, v = 1, abre = 6.28, hacia = 0) => { const a = azar(sem); g.fillStyle = col; for (let i = 0; i < n; i++) { const an = hacia + (a() - .5) * abre, d = r * (1 + a() ** 2 * 1.1), t = r * (.025 + a() ** 3 * .1), q = sale(v), X = x + Math.cos(an) * d * (.55 + .45 * q), Y = y + Math.sin(an) * d * (.55 + .45 * q); g.save(); g.translate(X, Y); g.rotate(an); g.beginPath(); g.ellipse(0, 0, t * (1.2 + a() * 1.1) * q, t * q, 0, 0, 7); g.fill(); g.restore(); } };
/* flor de cerezo a la acuarela: cada pétalo se abre por su cuenta */
const flor3 = (g, x, y, r, giro = 0, v = 1) => { if (v <= 0 || r <= 0) return; g.save(); g.translate(x, y); g.rotate(giro - (1 - Math.min(1, v)) * .9); for (let i = 0; i < 5; i++) { const s = rebota(tramo(v, i * .07, .62 + i * .07)); if (s <= 0) continue; const R = r * s; g.save(); g.rotate(i * Math.PI * 2 / 5); const q = g.createRadialGradient(0, 0, R * .08, 0, 0, R); q.addColorStop(0, '#e2596a'); q.addColorStop(.38, '#f7a3a4'); q.addColorStop(.78, '#ffdcd6'); q.addColorStop(1, '#fff1ea'); g.fillStyle = q; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-R * .78, -R * .3, -R * .56, -R * 1.06, -R * .12, -R * .98); g.lineTo(0, -R * .82); g.lineTo(R * .12, -R * .98); g.bezierCurveTo(R * .56, -R * 1.06, R * .78, -R * .3, 0, 0); g.fill(); g.strokeStyle = 'rgba(190,52,60,.38)'; g.lineWidth = r * .045; g.beginPath(); g.moveTo(0, -R * .12); g.lineTo(0, -R * .5); g.moveTo(0, -R * .1); g.lineTo(-R * .16, -R * .44); g.moveTo(0, -R * .1); g.lineTo(R * .16, -R * .44); g.stroke(); g.restore(); } if (v > .6) { g.strokeStyle = '#a4240f'; g.lineWidth = r * .055; for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7 + .3, L = r * (i % 2 ? .3 : .4); g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * L, Math.sin(a) * L); g.stroke(); g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(Math.cos(a) * L, Math.sin(a) * L, r * .07, 0, 7); g.fill(); } g.fillStyle = '#b92c16'; g.beginPath(); g.arc(0, 0, r * .12, 0, 7); g.fill(); } g.restore(); };
const petalo3 = (g, x, y, r, a, vu = 1) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(1, .45 + .55 * Math.abs(vu)); const q = g.createLinearGradient(0, r, 0, -r); q.addColorStop(0, '#ee8088'); q.addColorStop(1, '#ffe3dc'); g.fillStyle = q; g.beginPath(); g.moveTo(0, r); g.bezierCurveTo(-r * .95, r * .1, -r * .55, -r, -r * .1, -r * .86); g.lineTo(0, -r * .66); g.lineTo(r * .1, -r * .86); g.bezierCurveTo(r * .55, -r, r * .95, r * .1, 0, r); g.fill(); g.restore(); };
const NEG = [12, 16, 17], NEG2 = [27, 36, 38], ROJ = [216, 60, 34], ROJ2 = [240, 92, 58];

/* ---- Arcade ---- */
const BOT = ['...1111111...', '..122222221..', '.12233333221.', '1223333333221', '1233333333321', '1233333333321', '1233333333321', '1233333333321', '1223333333221', '1422333332241', '.14422222441.', '..144444441..', '...1111111...'];
const MONEDA = ['..1111..', '.133221.', '13322221', '13244221', '13244221', '12222251', '.122551.', '..1111..'], GEMA = ['...11...', '..1331..', '.133221.', '13322221', '12222251', '.122251.', '..1251..', '...11...'];
const sprite = (g, S, x, y, u, C) => S.forEach((f, j) => [...f].forEach((c, i) => { if (C[c]) { g.fillStyle = C[c]; g.fillRect(x + i * u, y + j * u, u + .4, u + .4); } }));
const caja = (g, x, y, w, h, u, col, rel) => { g.fillStyle = col; g.fillRect(x + 2 * u, y, w - 4 * u, h); g.fillRect(x, y + 2 * u, w, h - 4 * u); g.fillRect(x + u, y + u, w - 2 * u, h - 2 * u); if (rel) { g.fillStyle = rel; g.fillRect(x + 2 * u, y + u, w - 4 * u, h - 2 * u); g.fillRect(x + u, y + 2 * u, w - 2 * u, h - 4 * u); } };
const TONO = [['#0b0d22', '#1c8fd6', '#46d3ff', '#0e5a94'], ['#0b0d22', '#d99a12', '#ffe04a', '#8f5f06'], ['#0b0d22', '#33b53a', '#7dff78', '#1a6d24'], ['#0b0d22', '#cf2456', '#ff5c86', '#861138']];
const COMETA = ['..11111..', '.1223321.', '122333321', '123333331', '123333331', '122333321', '.1223321.', '..11111..'];
return {BOT, CLARA, COMETA, GEMA, LETRA, MONEDA, NEG, NEG2, ORO, ROJ, ROJ2, SUAVE, TEX, TIT, TONO, ajusta, azar, b64, brocha, cabe, cabeE, caja, cuadros, cuadrosR, curva, engrane, ensoDe, estrella, flor, flor3, fondo, foto, fotos, gema, gotas, hexa, inclinado, letra, letras, lineal, marcoA, medir, mezcla, mide, mojada, oroR, petalo3, pieza, pildora, pincel, pon, rebota, rombo, ruido, sale, sinS, sitioN, sombra, sprite, suave, texR, texto, tramo}; })();
/*» niveles.js */
$m.niveles = (() => { // El aviso al subir de nivel: qué habilidad subir, y dónde está su botón. Cada estilo tiene el suyo, y la R de los niveles 6, 11 y 16 trae más.
const {BOT, CLARA, COMETA, LETRA, MONEDA, NEG, NEG2, ORO, ROJ, ROJ2, SUAVE, TEX, TIT, TONO, ajusta, azar, brocha, cabe, caja, cuadros, cuadrosR, curva, engrane, ensoDe, estrella, flor3, fondo, foto, gema, gotas, hexa, inclinado, letra, letras, lineal, mide, mojada, oroR, petalo3, pincel, pon, rebota, rombo, ruido, sale, sitioN, sprite, suave, texR, texto, tramo} = $m.lienzo;

/* b = {x, y, p}: centro de los cuatro botones de LoL, y lo que hay de uno a otro. z = tamaño. Todo en puntos de la pantalla. esp: es la R de 6, 11 o 16 */
async function nivel({e = 'C', fa = 1, z, b, ...o}) { await letras(e); z = Math.min(z, 1380 / 640); return ({A: nivelA, B: nivelB, T: nivelT, R: nivelR}[e] || nivelC)({fa, z, b, ...o}); }

/* ---- Constelación: las cuatro estrellas son Q, W, E y R; de la que toca baja una línea fina hasta el botón ---- */
async function nivelC({q, nom, img, b, z, anima, fa, esp}) {
  const k = 'QWER'.indexOf(q), bx = (k - 1.5) * b.p, w = Math.max(440 * z, b.p * 4 + 60 * z), h = 232 * z, cx = w / 2, P = [[-150, 128], [-50, 100], [50, 100], [150, 128]].map(([x, y]) => [cx + x * z, y * z]), [px, py] = P[k], fx = cx + bx, fy = h - 9 * z, im = await foto(img), T = 'Sube ' + q;
  const f1 = 28 * z, f2 = cabe(600, 16 * z, nom || '', 400 * z), largo = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), tot = largo.reduce((a, v) => a + v, 0);
  const bru = fondo(w, 184 * z, (x, y) => { const r = Math.hypot(x * 2 - 1, y * 2 - 1), a = r < .6 ? .94 - .22 * r / .6 : r < 1 ? .72 * (1 - r) / .4 : 0; return [20, 13, 62, Math.round(a * 28) / 28 * 255]; });
  const R = esp ? superC(px, py, fx, fy, z) : null, l = await cuadrosR(w, h, 1.1, anima, (g, t) => {
    g.globalAlpha = tramo(t, 0, .2) * fa; g.drawImage(bru, 0, 0); g.globalAlpha = 1;
    // la constelación se traza de Q a R
    let queda = sale(tramo(t, .02, .42)) * tot; g.strokeStyle = 'rgba(240,205,131,.75)'; g.lineWidth = 1.6 * z; g.beginPath(); g.moveTo(...P[0]); for (let i = 0; i < 3 && queda > 0; i++) { const v = Math.min(1, queda / largo[i]); g.lineTo(P[i][0] + (P[i + 1][0] - P[i][0]) * v, P[i][1] + (P[i + 1][1] - P[i][1]) * v); queda -= largo[i]; } g.stroke();
    P.forEach((p, i) => { if (i === k) return; const v = rebota(tramo(t, .05 + i * .08, .25 + i * .08)); if (v <= 0) return; g.save(); g.fillStyle = '#fff'; g.shadowColor = '#cfc4ff'; g.shadowBlur = 10 * z; estrella(g, p[0], p[1], 11 * z * v); g.restore(); g.globalAlpha = Math.min(1, v); g.fillStyle = '#b9b4e2'; g.font = `700 ${16 * z}px ${LETRA}`; g.textAlign = 'center'; g.fillText('QWER'[i], p[0], p[1] + 29 * z); g.globalAlpha = 1; });
    // la línea baja de la estrella al botón
    const v = sale(tramo(t, .52, .78)); if (v > 0) { const y0 = py + 40 * z, x1 = px + (fx - px) * v, y1 = y0 + (fy - y0) * v, gr = g.createLinearGradient(px, y0, fx, fy); gr.addColorStop(0, 'rgba(240,205,131,.35)'); gr.addColorStop(1, CLARA); g.save(); g.strokeStyle = gr; g.lineWidth = 2 * z; g.lineCap = 'round'; g.shadowColor = ORO; g.shadowBlur = 8 * z; g.beginPath(); g.moveTo(px, y0); g.lineTo(x1, y1); g.stroke(); g.restore(); }
    const e = rebota(tramo(t, .74, .94)); if (e > 0) { g.save(); g.fillStyle = '#fff'; g.shadowColor = ORO; g.shadowBlur = 12 * z; estrella(g, fx, fy, 8.5 * z * e); g.restore(); }
    // chispas y la habilidad
    const s = tramo(t, .34, .95); if (s > 0 && s < 1) { g.fillStyle = CLARA; g.globalAlpha = 1 - s; for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4 + .39, d = (34 + sale(s) * 58) * z; rombo(g, px + Math.cos(an) * d, py + Math.sin(an) * d, 5.5 * z * (1 - s * .8)); g.fill(); } g.globalAlpha = 1; }
    const o = rebota(tramo(t, .22, .55)); if (o > 0) gema(g, im, px, py, 43 * z * o);
    const x = sale(tramo(t, .32, .6)); if (x > 0) { g.globalAlpha = x; g.textAlign = 'center'; g.shadowColor = '#0b0a2a'; g.shadowBlur = 8 * z; g.fillStyle = CLARA; g.font = `700 ${f1}px ${LETRA}`; g.fillText(T, cx, 27 * z); g.fillStyle = SUAVE; g.font = `600 ${f2}px ${LETRA}`; g.fillText(nom || '', cx, 47 * z); g.shadowBlur = 0; g.globalAlpha = 1; }
  }, R);
  return {x: Math.round(b.x - w / 2 - (R?.mx || 0)), y: Math.round(b.y - b.p / 2 - h - (R?.ma || 0)), ms: l.ms, q: l};
}

/* ---- Hextech: riel de oro con cuatro engastes; el que toca es un cristal montado en su engranaje, y la energía baja hasta el botón ---- */
async function nivelA({q, nom, img, b, z, anima, fa, esp}) {
  const k = 'QWER'.indexOf(q), {w, cx} = sitioN(b, z, 470), m = b.p * .86, base = 226 * z, h = base + m + 22 * z, fx = cx + (k - 1.5) * b.p, by = base + m / 2 + 4 * z, y = 122 * z, X = [-153, -51, 51, 153].map(v => cx + v * z), px = X[k], im = await foto(img), F = s => `600 ${s}px ${TIT.A}`, f2 = ajusta(s => `600 ${s}px ${TEX}`, 16 * z, nom || '', 380 * z);
  const bru = fondo(w, 196 * z, (a, c) => { const r = Math.hypot(a * 2 - 1, c * 2 - 1), o = r < .55 ? .9 : r < 1 ? .9 * (1 - r) / .45 : 0; return [3, 22, 25, Math.round(o * 28) / 28 * 255]; });
  const cod = 192 * z, ruta = [[px, y + 50 * z], [px, cod - 12 * z], [px + Math.sign(fx - px) * Math.min(12 * z, Math.abs(fx - px)), cod], [fx - Math.sign(fx - px) * Math.min(12 * z, Math.abs(fx - px)), cod], [fx, cod + 12 * z], [fx, by - m / 2 - 3 * z]], tr = ruta.slice(1).map((p, i) => Math.hypot(p[0] - ruta[i][0], p[1] - ruta[i][1])), tot = tr.reduce((a, v) => a + v, 0);
  const cano = (g, v) => { let s = tot * v; g.beginPath(); g.moveTo(...ruta[0]); for (let i = 0; i < tr.length && s > 0; i++) { const u = Math.min(1, s / (tr[i] || 1)); g.lineTo(ruta[i][0] + (ruta[i + 1][0] - ruta[i][0]) * u, ruta[i][1] + (ruta[i + 1][1] - ruta[i][1]) * u); s -= tr[i]; } };
  const R = esp ? superA(px, y, fx, by, m, z) : null, l = await cuadrosR(w, h, 1.1, anima, (g, t) => {
    g.lineJoin = 'round'; g.globalAlpha = tramo(t, 0, .2) * fa; g.drawImage(bru, 0, 8 * z); g.globalAlpha = 1;
    /* riel */
    const r = sale(tramo(t, .02, .3)); if (r > 0) { const a = 176 * z * r; g.fillStyle = '#1a1005'; g.fillRect(cx - a, y - 7 * z, a * 2, 14 * z); g.fillStyle = lineal(g, 0, y - 6 * z, 0, y + 6 * z, '#f7e2a4', '#7a5420'); g.fillRect(cx - a, y - 5.5 * z, a * 2, 11 * z); g.fillStyle = '#062b2e'; g.fillRect(cx - a + 4 * z, y - 2 * z, a * 2 - 8 * z, 4 * z); g.fillStyle = oroR(g, cx, y, 176 * z); for (const s of [-1, 1]) { rombo(g, cx + s * a, y, 12 * z); g.fill(); g.lineWidth = z; g.strokeStyle = '#2c1c08'; g.stroke(); } }
    X.forEach((x, i) => { if (i === k) return; const v = rebota(tramo(t, .1 + i * .05, .34 + i * .05)); if (v <= 0) return; hexa(g, x, y, 25 * z * v); g.fillStyle = oroR(g, x, y, 25 * z); g.fill(); g.lineWidth = 1.4 * z; g.strokeStyle = '#2c1c08'; g.stroke(); hexa(g, x, y, 19.5 * z * v); g.fillStyle = lineal(g, x, y - 20 * z, x, y + 20 * z, '#11555a', '#04191b'); g.fill(); if (v > .6) texto(g, F(18 * z), 'QWER'[i], x, y + 6.2 * z, '#e6d3a0'); });
    /* conducto y energía */
    const c = sale(tramo(t, .5, .74)); if (c > 0) { g.save(); g.lineCap = 'butt'; cano(g, c); g.lineWidth = 9 * z; g.strokeStyle = '#1a1005'; g.stroke(); g.lineWidth = 6.5 * z; g.strokeStyle = '#d0a552'; g.stroke(); g.lineWidth = 3 * z; g.strokeStyle = '#c9fffb'; g.shadowColor = '#35d8d0'; g.shadowBlur = 9 * z; g.stroke(); g.stroke(); g.restore(); }
    /* marco del botón de LoL */
    const d = tramo(t, .68, .92); if (d > 0) { const s = m / 2 * (1 + (1 - sale(d)) * .7); g.save(); g.globalAlpha = d; g.shadowColor = '#35d8d0'; g.shadowBlur = 16 * z; g.lineWidth = 6 * z; g.strokeStyle = '#1a1005'; g.strokeRect(fx - s, by - s, s * 2, s * 2); g.shadowBlur = 0; g.lineWidth = 4 * z; g.strokeStyle = oroR(g, fx, by, s); g.strokeRect(fx - s, by - s, s * 2, s * 2); g.fillStyle = 'rgba(90,240,230,.1)'; g.fillRect(fx - s, by - s, s * 2, s * 2); g.fillStyle = '#c9fffb'; for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { rombo(g, fx + i * s, by + j * s, 6 * z); g.fill(); } g.restore(); }
    R?.medio(g, R.s);
    /* cristal */
    const o = rebota(tramo(t, .24, .56)); if (o > 0) { g.save(); g.shadowColor = '#35d8d0'; g.shadowBlur = 20 * z; g.fillStyle = '#0a6f78'; g.beginPath(); g.arc(px, y, 56 * z * o, 0, 7); g.fill(); g.restore(); engrane(g, px, y, 63 * z * o, (1 - sale(tramo(t, .24, .7))) * 1.6 + .13); g.save(); g.shadowColor = '#021012'; g.shadowBlur = 8 * z; hexa(g, px, y, 51 * z * o); g.fillStyle = '#2c1c08'; g.fill(); g.restore(); hexa(g, px, y, 50 * z * o); g.fillStyle = oroR(g, px, y, 50 * z); g.fill(); hexa(g, px, y, 45 * z * o); g.fillStyle = '#041314'; g.fill(); g.save(); hexa(g, px, y, 43 * z * o); g.clip(); const s = 43 * z * o; if (im) g.drawImage(im, px - s, y - s, s * 2, s * 2); /* faceta de luz */ g.fillStyle = 'rgba(210,255,252,.2)'; g.beginPath(); g.moveTo(px - s, y - s * .5); g.lineTo(px, y - s); g.lineTo(px + s * .4, y - s * .78); g.lineTo(px - s, y + s * .1); g.fill(); g.restore(); g.lineWidth = 1.6 * z; g.strokeStyle = '#8ff5ee'; hexa(g, px, y, 43 * z * o); g.stroke(); }
    const e = tramo(t, .5, .95); if (e > 0 && e < 1) { g.save(); g.globalAlpha = 1 - e; g.lineWidth = 3 * z; g.strokeStyle = '#b9fffa'; hexa(g, px, y, (54 + 34 * sale(e)) * z); g.stroke(); g.restore(); }
    const x = sale(tramo(t, .3, .58)); if (x > 0) { g.globalAlpha = x; texto(g, F(31 * z), 'Sube ' + q, cx, 29 * z, '#fff0c8', 8 * z, '#021012'); texto(g, `600 ${f2}px ${TEX}`, nom || '', cx, 49 * z, '#dff3ef', 6 * z, '#021012'); g.globalAlpha = 1; }
  }, R);
  return {x: Math.round(b.x - cx - (R?.mx || 0)), y: Math.round(b.y - by - (R?.ma || 0)), ms: l.ms, q: l};
}

/* ---- Competitivo: una franja con la habilidad, y una flecha amarilla hacia su botón ---- */
async function nivelB({q, nom, img, b, z, anima, fa, esp}) {
  const k = 'QWER'.indexOf(q), T = 'Sube ' + q, im = await foto(img), an = Math.max(mide('B', 700, 40 * z, 1, T), mide('B', 600, 16 * z, 0, nom || '')) + 190 * z, w = Math.max(an + 8 * z, b.p * 4 + 60 * z), al = 88 * z, h = al + 34 * z, cx = w / 2, fx = cx + (k - 1.5) * b.p, x = cx - an / 2, d = 20 * z;
  const R = esp ? superB(x, an, al, d, w, fx, h, z) : null, l = await cuadrosR(w, h, .8, anima, (g, t) => {
    const v = sale(tramo(t, 0, .4)); g.save(); g.beginPath(); g.rect(x, 0, an * v, al); g.clip(); g.save(); g.globalAlpha = fa; g.fillStyle = '#0c0e12'; inclinado(g, x, 0, an, al, d); g.fill(); g.restore();
    g.save(); inclinado(g, x, 0, 124 * z, al, d); g.clip(); g.fillStyle = '#ffe14d'; g.fillRect(x, 0, 124 * z, al); if (im) { const s = (1 + (1 - sale(tramo(t, .1, .6))) * .6) * 124 * z; g.drawImage(im, x + 62 * z - s / 2, al / 2 - s / 2, s, s); } g.restore();
    g.fillStyle = '#ffe14d'; inclinado(g, x + 116 * z, 0, 28 * z, al, d); g.fill(); g.textAlign = 'left'; letra(g, 'B', 700, 40 * z, 1); g.fillStyle = '#fff'; pon(g, fa, z, T, x + 152 * z, 46 * z); letra(g, 'B', 600, 16 * z, 0); g.fillStyle = '#d5dae2'; pon(g, fa, z, nom || '', x + 150 * z, 70 * z); g.restore();
    const o = tramo(t, .45, .9); if (o > 0 && o < 1) { g.save(); inclinado(g, x, 0, an, al, d); g.clip(); const y = x + an * 1.3 * o - 60 * z; g.fillStyle = 'rgba(255,255,255,.5)'; inclinado(g, y, 0, 46 * z, al, d); g.fill(); g.restore(); }
    const f = rebota(tramo(t, .4, .8)); if (f > 0) { const y = h - 3 * z - (1 - f) * 14 * z; g.save(); g.globalAlpha = Math.min(1, f); g.shadowColor = '#000'; g.shadowBlur = 5 * z; g.fillStyle = '#ffe14d'; g.beginPath(); g.moveTo(fx - 16 * z, y - 21 * z); g.lineTo(fx + 16 * z, y - 21 * z); g.lineTo(fx, y); g.closePath(); g.fill(); g.restore(); }
  }, R);
  return {x: Math.round(b.x - w / 2 - (R?.mx || 0)), y: Math.round(b.y - b.p / 2 - h - (R?.ma || 0)), ms: l.ms, q: l};
}

/* ---- Tinta: un brochazo negro cruza, la rama crece y florece, el pincel rojo encierra tu habilidad, baja y pinta un aro en el botón ---- */
async function nivelT({q, nom, img, b, z, anima, fa, esp}) {
  const k = 'QWER'.indexOf(q), {w, cx} = sitioN(b, z, 520), m = b.p * .86, base = 236 * z, h = base + m + 24 * z, fx = cx + (k - 1.5) * b.p, by = base + m / 2 + 4 * z, P = [[-164, 142], [-60, 121], [48, 132], [150, 112]].map(([x, y]) => [cx + x * z, y * z]), [px, py] = P[k], im = await foto(img), F = s => `800 ${s}px "Shippori Mincho",serif`, tx = cx + [34, 92, -92, -44][k] * z, f2 = ajusta(s => `600 ${s}px ${TEX}`, 16 * z, nom || '', [330, 214, 214, esp ? 236 : 330][k] * z);
  const RU = ruido(29), x0 = 6 * z, L = w - 12 * z, alto = 172 * z, S = 154 * z, bot = m * 1.62;
  const papel = mojada(w, 206 * z, (x, y) => { const u = (x - x0) / L, c = (100 + 7 * Math.sin(u * 3.4 + .4)) * z, v = (y - c) / alto + .5, a = brocha(RU, u, v, 46, -.12, .63, .13, 9, .035); return [a * .95, u * .9 + RU(v * 40, 8.5) * .1, RU(v * 46, u * 3.6) > .64 ? NEG2 : NEG]; });
  const enso = mojada(S, S, ensoDe(ruido(83), S, 52 * z, 19 * z, -2.35, ROJ, ROJ2)), sombraE = mojada(S, S, ensoDe(ruido(83), S, 52 * z, 25 * z, -2.35, NEG, NEG, {seco: .5}));
  const marco = mojada(bot, bot, ensoDe(ruido(51), bot, m * .6, 10.5 * z, -Math.PI / 2 + .12, ROJ, ROJ2, {N: 13, forma: 5, vu: .97, seco: .58})), marcoN = mojada(bot, bot, ensoDe(ruido(51), bot, m * .6, 15.5 * z, -Math.PI / 2 + .12, NEG, NEG, {N: 13, forma: 5, vu: .97, seco: .4}));
  /* la habilidad aparece como tinta que se abre en el agua */
  const D = Math.ceil(92 * z), N2 = ruido(7), ico = new OffscreenCanvas(D, D), gi = ico.getContext('2d'), nace = new Float32Array(D * D); let dat = null; if (im) { gi.save(); gi.beginPath(); gi.arc(D / 2, D / 2, D / 2 - .5, 0, 7); gi.clip(); gi.drawImage(im, 0, 0, D, D); gi.restore(); dat = gi.getImageData(0, 0, D, D); for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) nace[y * D + x] = Math.hypot(x / D - .5, y / D - .5) * 1.5 + .3 * N2(x / D * 9, y / D * 9) + .14 * N2(x / D * 26, y / D * 26); } const alfa = dat && Uint8Array.from({length: D * D}, (_, i) => dat.data[i * 4 + 3]);
  const rama = curva([[cx - 236 * z, 160 * z], P[0], P[1], P[2], P[3], [cx + 232 * z, 92 * z]], 120), hacia = fx - px, baja = curva([[px + 4 * z, py + 58 * z], [px + hacia * .22 + 9 * z, py + 58 * z + (base - py - 58 * z) * .42], [fx + 3 * z, by - m * .6 - 2 * z]], 40);
  const HIJ = [[.2, -1, 25], [.46, 1, 23], [.58, -1, 27], [.9, 1, 20]].filter(([u]) => Math.abs(rama[Math.round(u * 120)][0] - px) > 88 * z), A = azar(31), PET = Array.from({length: 11}, (_, i) => ({x: px + (A() - .62) * 150 * z, y: py - (10 + A() * 40) * z, a: A() * 6, r: (4.4 + A() * 2.6) * z, d: i * .028, X: fx + (i < 6 ? (A() - .5) * 176 : (A() - .35) * 250) * z, Y: i < 6 ? by - m * .5 - (4 + A() * 34) * z : (168 + A() * 40) * z, g: 2 + A() * 5}));
  const R = esp ? superT(px, py, z) : null, l = await cuadrosR(w, h, 1.5, anima, (g, t) => {
    g.save(); g.globalAlpha = fa; papel(g, sale(tramo(t, 0, .24)) * .55 + tramo(t, 0, .24) * .45); if (t > .16) { gotas(g, cx + 206 * z, 92 * z, 34 * z, 10, 8, '#0c1011', tramo(t, .16, .3), 1.5, -.1); gotas(g, cx - 236 * z, 150 * z, 26 * z, 5, 15, '#0c1011', tramo(t, .1, .26), 2, 2.6); } g.restore();
    R?.medio(g, R.s);
    const r = sale(tramo(t, .1, .4)); pincel(g, rama, 11 * z, '#5d4f3e', 17, r, .2, .6); pincel(g, rama.map(([x, y]) => [x, y - 1.6 * z]), 5.5 * z, '#c9b491', 18, r, .45, .6);
    HIJ.forEach(([u, s, Lg], i) => { if (r < u) return; const p = rama[Math.round(u * 120)], e = [p[0] + Lg * z, p[1] + s * Lg * 1.05 * z]; pincel(g, curva([p, [p[0] + Lg * .5 * z, p[1] + s * Lg * .4 * z], e], 14), 4.4 * z, '#a8957a', 60 + i, tramo(r, u, u + .22), .2, .6); flor3(g, ...e, 8 * z, i * 1.3, tramo(t, .36 + i * .03, .6 + i * .03)); });
    P.forEach((p, i) => { if (i === k) return; const v = tramo(t, .18 + i * .05, .46 + i * .05); if (v <= 0) return; flor3(g, p[0], p[1], 20 * z, i * .55 + .2, v); g.globalAlpha = tramo(v, .3, .8); texto(g, F(20 * z), 'QWER'[i], p[0], p[1] + 41 * z, '#fff3dc', 5 * z, '#0c1011'); g.globalAlpha = 1; });
    /* el pincel rojo baja y encierra el botón */
    const v = suave(tramo(t, .58, .74)); pincel(g, baja, 17 * z, '#0c1011', 23, v, .08, .35); pincel(g, baja, 11 * z, '#d83c22', 23, v, .3, .35);
    const e = tramo(t, .7, .9), eb = bot / 2; if (e > 0) { marcoN(g, e, fx - eb, by - eb); marco(g, e, fx - eb, by - eb); gotas(g, fx, by, m * .74, 8, 44, '#d83c22', tramo(t, .82, .94), 6.28); }
    /* tu habilidad y su aro */
    const o = tramo(t, .28, .54); if (o > 0) { g.save(); g.globalAlpha = Math.min(1, o * 4); g.fillStyle = '#0c1011'; g.beginPath(); g.arc(px, py, 47 * z * rebota(Math.min(1, o * 1.6)), 0, 7); g.fill(); g.restore(); if (dat) { for (let i = 0; i < nace.length; i++) dat.data[i * 4 + 3] = alfa[i] * (o >= 1 ? 1 : suave((o * 1.3 - nace[i]) / .1)); gi.putImageData(dat, 0, 0); g.drawImage(ico, px - D / 2, py - D / 2); } }
    const an = suave(tramo(t, .32, .6)); sombraE(g, an, px - S / 2, py - S / 2); enso(g, an, px - S / 2, py - S / 2); if (t > .5) gotas(g, px, py, 60 * z, 7, 71, '#d83c22', tramo(t, .52, .66), 1.5, k < 2 ? -2.3 : -1.2);
    flor3(g, px + 43 * z, py - 39 * z, 17 * z, .3, tramo(t, .56, .8)); flor3(g, px + 60 * z, py - 15 * z, 10.5 * z, 1, tramo(t, .62, .86));
    /* el viento se lleva los pétalos hacia el botón */
    PET.forEach(p => { const c = tramo(t, .5 + p.d, .88 + p.d * .4); if (c <= 0) return; const s = suave(c), x = p.x + (p.X - p.x) * s + Math.sin(s * Math.PI) * 46 * z, y = p.y + (p.Y - p.y) * s - Math.sin(s * Math.PI) * 26 * z; g.globalAlpha = Math.min(1, c * 5) * .96; petalo3(g, x, y, p.r, p.a + s * p.g, Math.cos(s * p.g * 1.6 + p.a)); g.globalAlpha = 1; });
    /* las letras se escriben de izquierda a derecha */
    const x = tramo(t, .26, .5); if (x > 0) { const an = 150 * z; g.save(); g.beginPath(); g.rect(tx - an * 1.15, 0, an * 2.3 * suave(x), 84 * z); g.clip(); texto(g, F(37 * z), 'Sube ' + q, tx, 56 * z, '#fff3dc', 5 * z, '#0c1011'); texto(g, `600 ${f2}px ${TEX}`, nom || '', tx, 76 * z, '#efe5d0', 5 * z, '#0c1011'); g.restore(); }
  }, R);
  return {x: Math.round(b.x - cx - (R?.mx || 0)), y: Math.round(b.y - by - (R?.ma || 0)), ms: l.ms, q: l};
}

/* ---- Arcade: se enciende la pantalla, el cursor salta de botón en botón, frena en el que toca, revienta en píxeles y un cometa sale hacia el botón de LoL ---- */
async function nivelR({q, nom, img, b, z, anima, fa, esp}) {
  const SEG = 1.7, k = 'QWER'.indexOf(q), u = Math.max(2, Math.round(4 * z)), {w, cx} = sitioN(b, z, 480), m = b.p * .9, base = 244 * z, h = base + m + 24 * z, fx = cx + (k - 1.5) * b.p, by = base + m / 2 + 4 * z, y = 130 * z, X = [-150, -50, 50, 150].map(v => cx + v * z), px = X[k], im = await foto(img), F = s => `400 ${s}px ${TIT.R}`, f2 = ajusta(texR, 17 * z, nom || '', 380 * z), [, c1, c2, c3] = TONO[k];
  /* el dibujo aparece de 3 cuadros gordos a 26 finos */
  const pix = Object.fromEntries([3, 6, 12, 26].map(n => { const c = new OffscreenCanvas(n, n), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; if (im) g.drawImage(im, 0, 0, n, n); return [n, c]; }));
  const cod = 206 * z, D = []; { const pa = 15 * z; for (let s = y + 62 * z; s < cod - 4 * z; s += pa) D.push([px, s]); const n = Math.max(1, Math.round(Math.abs(fx - px) / pa)); for (let i = 0; i <= n; i++) D.push([px + (fx - px) * i / n, cod]); }
  /* saltos del cursor: una vuelta entera y frena en la suya */
  const SAL = Array.from({length: 5 + k}, (_, i) => i % 4), tS = SAL.map((_, i) => .28 + .47 * (i / (SAL.length - 1)) ** 1.55), A = azar(9), trozos = Array.from({length: 26}, (_, i) => { const a = -Math.PI * (.04 + .92 * A()), f = 130 + A() * 210; return [Math.cos(a) * f, Math.sin(a) * f, ['#ffe04a', '#fff', c2, c1, '#ff5c86'][i % 5], 5 + Math.floor(A() * 3) * 2]; }), cuadra = v => Math.round(v / (u / 2)) * (u / 2);
  const marcoP = (g, X0, Y0, s, col, gr = 5) => { const L = Math.max(12 * z, s * .3), G = gr * z; for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) for (const [c, e] of [['#0b0d22', 2 * z], [col, 0]]) { g.fillStyle = c; const a = X0 + i * s / 2, d = Y0 + j * s / 2; g.fillRect(Math.min(a, a - i * L) - e, d - G / 2 - e, L + 2 * e, G + 2 * e); g.fillRect(a - G / 2 - e, Math.min(d, d - j * L) - e, G + 2 * e, L + 2 * e); } };
  const X2 = esp ? superR(px, y, cx, w, h, z, marcoP) : null, l = await cuadrosR(w, h, SEG, anima, (g, p) => {
    const t = p * SEG, fin = p === 1, en = tS.filter(v => v <= t).length - 1, cae = t > 1.22 && t < 1.32 ? [3, -3, 2, 0][Math.floor((t - 1.22) / .033)] * z : 0; g.imageSmoothingEnabled = false; g.translate(0, cae || 0);
    /* la pantalla se enciende como un tubo viejo: raya, y se abre */
    const an = 430 * z * Math.min(1, t / .07), al = t < .07 ? 5 * z : t < .1 ? 26 * z : t < .13 ? 92 * z : 78 * z; g.save(); g.globalAlpha = t < .13 ? 1 : fa; if (t < .1) { g.fillStyle = '#e9fdff'; g.fillRect(cx - an / 2, y - al / 2, an, al); } else caja(g, cx - an / 2, y - al / 2, an, al, u, '#ffe04a', t < .13 ? '#3a4390' : '#141838'); g.restore();
    if (t >= .13) { g.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 9; i++) g.fillRect(cx - 209 * z, y - 33 * z + i * 8 * z, 418 * z, 2 * z); if (t < .8) { /* barrido */ g.fillStyle = 'rgba(180,230,255,.12)'; g.fillRect(cx - 209 * z, y - 33 * z + (t * 3 % 1) * 56 * z, 418 * z, 10 * z); } }
    /* botones: se hunden cuando pasa el cursor */
    X.forEach((x, i) => { const n0 = .13 + i * .035; if (t < n0 || i === k && t > .84) return; const e = 4.2 * z, s = 13 * e, C = TONO[i], pisa = t < .8 && en >= 0 && SAL[en] === i && t - tS[en] < .06, nace = t < n0 + .035, dy = (pisa ? 4 : 0) * z, luz = pisa || nace; if (i === k && t > .78) { /* apretón */ sprite(g, BOT.slice(3), x - s / 2, y - s / 2 + 5 * e, e, {1: C[0], 2: '#fff', 3: '#fff', 4: C[2]}); return; } sprite(g, BOT, x - s / 2, y - s / 2 + dy, e, {1: C[0], 2: luz ? '#fff' : C[1], 3: luz ? '#fff' : C[2], 4: C[3]}); if (!nace) texto(g, F(24 * z), 'QWER'[i], x + 1.5 * z, y + 9 * z + dy, '#0b0d22'); });
    if (en >= 0 && t < .84) marcoP(g, X[SAL[en]], y, (t - tS[en] < .035 ? 78 : 68) * z, '#fff', 5);
    /* camino de puntos: el cometa los va dejando */
    const co = tramo(t, 1.02, 1.22), n = Math.round(co * D.length); for (let i = 0; i < n; i++) { const [x, s] = D[i], nu = !fin && t < 1.3 && n - i < 4; g.fillStyle = '#0b0d22'; g.fillRect(x - 5 * z, s - 5 * z, 10 * z, 10 * z); g.fillStyle = nu ? '#fff' : '#ffe04a'; g.fillRect(x - 3 * z, s - 3 * z, 6 * z, 6 * z); }
    if (co > 0 && co < 1) { const [x, s] = D[Math.min(D.length - 1, n)], e = 3 * z; sprite(g, COMETA, x - 4.5 * e, s - 4 * e, e, {1: '#0b0d22', 2: '#ff9a2e', 3: '#fff6b8'}); }
    /* llega: estallido, marco y flecha */
    if (t > 1.22) { const q0 = t - 1.22, sa = q0 < .04 ? 1.8 : q0 < .08 ? 1.35 : q0 < .12 ? .92 : 1, ti = !fin && q0 < .36 && Math.floor(q0 / .06) % 2; if (q0 < .04) { g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(fx - m / 2, by - m / 2, m, m); } marcoP(g, fx, by, m * sa, ti ? '#fff' : '#7dff78'); if (q0 < .3) { const r = m * (.55 + Math.floor(q0 / .05) * .1); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + .2, tz = (8 - Math.floor(q0 / .08) * 2) * z; g.fillStyle = i % 3 ? '#ffe04a' : '#7dff78'; g.fillRect(cuadra(fx + Math.cos(a) * r) - tz / 2, cuadra(by + Math.sin(a) * r) - tz / 2, tz, tz); } }
      const e = 4 * z, s = fin ? 0 : [0, 3, 6, 3][Math.floor(q0 * 12) % 4] * z, R = ['1111111', '1222221', '.12221.', '..121..', '...1...']; sprite(g, R, fx - 3.5 * e, by - m / 2 - 25 * z - s, e, {1: '#0b0d22', 2: '#ffe04a'}); }
    /* el bloque revienta hacia afuera y el dibujo se enfoca */
    if (t > .84) { const q0 = t - .84, i = Math.min(7, Math.floor(q0 / .034)), d = [64, 132, 122, 98, 108, 102, 104, 104][i] * z, s = [0, 16, 24, 20, 10, 2, 4, 0][i] * z, x0 = px - d / 2, y0 = y - d / 2 - s, cu = q0 < .1 ? 3 : q0 < .18 ? 6 : q0 < .27 ? 12 : 26; caja(g, x0, y0, d, d, u, '#0b0d22'); caja(g, x0 + u, y0 + u, d - 2 * u, d - 2 * u, u, i < 2 ? '#fff' : c1, i < 2 ? '#fff' : c2); g.fillStyle = c3; g.fillRect(x0 + 3 * u, y0 + d - 3.2 * u, d - 6 * u, 1.2 * u); g.fillStyle = '#0b0d22'; g.fillRect(x0 + 3 * u, y0 + 3 * u, d - 6 * u, d - 6.6 * u); g.drawImage(pix[cu], x0 + 3.6 * u, y0 + 3.6 * u, d - 7.2 * u, d - 7.8 * u);
      /* brillo que cruza */ const br = tramo(t, 1.3, 1.5); if (br > 0 && br < 1) { g.fillStyle = 'rgba(255,255,255,.55)'; const a = x0 + 3.6 * u, L = d - 7.2 * u, al = d - 7.8 * u; for (let j = 0; j < 12; j++) { const X0 = a + cuadra(L * (br * 1.5 - .25) - j * al / 24); if (X0 >= a && X0 + 2 * u <= a + L) g.fillRect(X0, y0 + 3.6 * u + j * al / 12, 2 * u, al / 12 + .5); } }
      /* pedazos con peso */ if (q0 < .62) for (const [vx, vy, col, tz] of trozos) { const x = px + vx * q0 * z * 1.25, s2 = y + (vy * q0 * 1.25 + 520 * q0 * q0) * z, e = Math.max(2, tz - Math.floor(q0 * 8)) * z; if (s2 > h) continue; g.fillStyle = '#0b0d22'; g.fillRect(cuadra(x) - e / 2 - 1.5 * z, cuadra(s2) - e / 2 - 1.5 * z, e + 3 * z, e + 3 * z); g.fillStyle = col; g.fillRect(cuadra(x) - e / 2, cuadra(s2) - e / 2, e, e); } }
    /* letrero: cae letra por letra y cambia de color */
    if (t > .86) { const T = 'Sube ' + q, f = F(32 * z), g0 = new OffscreenCanvas(1, 1).getContext('2d'); g0.font = f; const tot = g0.measureText(T).width; g.save(); g.font = f; g.textAlign = 'left'; [...T].forEach((c, i) => { const q0 = t - .86 - i * .035; if (q0 < 0 || c === ' ') return; const dy = [-9, -6, 6, -3, 0][Math.min(4, Math.floor(q0 / .034))] * z, x = cx - tot / 2 + g0.measureText(T.slice(0, i)).width, col = fin || q0 > .55 ? '#ffe04a' : ['#fff', '#ffe04a', '#ff5c86', '#46d3ff'][(Math.floor(q0 / .06) + i) % 4]; g.fillStyle = '#0b0d22'; for (const [a, d] of [[-3, 0], [3, 0], [0, -3], [0, 3], [3, 3], [5, 5]]) g.fillText(c, x + a * z, 42 * z + dy + d * z); g.fillStyle = col; g.fillText(c, x, 42 * z + dy); }); g.restore(); if (t > 1.06) texto(g, texR(f2), nom || '', cx, 64 * z, '#fff', 6 * z, '#0b0d22'); }
  }, X2);
  return {x: Math.round(b.x - cx - (X2?.mx || 0)), y: Math.round(b.y - by - (X2?.ma || 0)), ms: l.ms, q: l};
}

/* ======== la R de 6, 11 y 16: lo que cada estilo agrega ======== */
/* Constelación: la estrella estalla. Destello, dos anillos, rayos y estrellas que salen volando; al final queda una corona */
function superC(px, py, fx, fy, z) {
  const A = azar(23), V = Array.from({length: 18}, (_, i) => ({a: i * Math.PI / 9 + (A() - .5) * .22, d: (62 + A() * 62) * z, r: (5 + A() * 6) * z, i: .5 + A() * .16, c: ['#fff', ORO, '#cfc4ff'][i % 3]}));
  return {mx: 88 * z, ma: 40 * z, ab: 48 * z, seg: 2.1, capa(g, s, fin) {
    g.lineCap = 'round';
    const f = tramo(s, .44, .94); if (f > 0 && f < 1) { const r = (50 + 120 * sale(f)) * z, q = g.createRadialGradient(px, py, 0, px, py, r); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.3, 'rgba(255,233,184,.85)'); q.addColorStop(.62, 'rgba(150,112,255,.4)'); q.addColorStop(1, 'rgba(150,112,255,0)'); g.save(); g.globalAlpha = (1 - f) ** 1.3; g.fillStyle = q; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); g.restore(); }
    for (const [de, col, an] of [[.48, CLARA, 5], [.66, '#a893ff', 3.5]]) { const o = tramo(s, de, de + .7); if (o > 0 && o < 1) { g.save(); g.globalAlpha = 1 - o; g.strokeStyle = col; g.lineWidth = an * z * (1 - o * .6); g.beginPath(); g.arc(px, py, (46 + 98 * sale(o)) * z, 0, 7); g.stroke(); g.restore(); } }
    const y = tramo(s, .46, 1.25); if (y > 0 && y < 1) { g.save(); g.translate(px, py); g.rotate(.12 + y * .22); g.globalAlpha = 1 - y; for (let i = 0; i < 12; i++) { const L = (i % 2 ? 66 : 104) * z * sale(tramo(y, 0, .55)); g.rotate(Math.PI / 6); g.fillStyle = i % 2 ? '#cfc4ff' : CLARA; g.beginPath(); g.moveTo(48 * z, -4 * z); g.lineTo((48 * z) + L, 0); g.lineTo(48 * z, 4 * z); g.fill(); } g.restore(); }
    for (const p of V) { const c = tramo(s, p.i, p.i + 1.15); if (c <= 0 || c >= 1) continue; const d0 = 46 * z, d = d0 + p.d * sale(c), t = Math.max(d0, d - 40 * z * (1 - c)), cae = 34 * z * c * c, X = px + Math.cos(p.a) * d, Y = py + Math.sin(p.a) * d + cae; g.save(); g.globalAlpha = Math.min(1, (1 - c) * 2); g.strokeStyle = p.c; g.lineWidth = 2 * z * (1 - c); g.beginPath(); g.moveTo(px + Math.cos(p.a) * t, py + Math.sin(p.a) * t + cae * .6); g.lineTo(X, Y); g.stroke(); g.fillStyle = p.c; g.shadowColor = ORO; g.shadowBlur = 8 * z; estrella(g, X, Y, p.r * (1 - c * .5) * (.8 + .3 * Math.sin(s * 22 + p.a * 5))); g.restore(); }
    /* corona: ocho estrellitas que se quedan */ for (let i = 0; i < 8; i++) { const v = rebota(tramo(s, .95 + i * .045, 1.2 + i * .045)); if (v <= 0) continue; const a = i * Math.PI / 4 + Math.PI / 8, r = 57 * z; g.save(); g.fillStyle = i % 2 ? '#fff' : CLARA; g.shadowColor = ORO; g.shadowBlur = 7 * z; estrella(g, px + Math.cos(a) * r, py + Math.sin(a) * r, 7 * z * v * (fin ? 1 : 1 + .25 * Math.sin(s * 14 + i))); g.restore(); }
    /* el botón también responde */ const o = tramo(s, .92, 1.5); if (o > 0 && o < 1) { g.save(); g.globalAlpha = 1 - o; g.strokeStyle = CLARA; g.lineWidth = 3 * z; g.beginPath(); g.arc(fx, fy - 2 * z, (8 + 36 * sale(o)) * z, Math.PI * 1.02, Math.PI * 1.98); g.stroke(); g.restore(); }
  }};
}
/* Hextech: un segundo engranaje gira al revés, saltan esquirlas, sube un rayo de luz y el botón cierra con doble marco */
function superA(px, y, fx, by, m, z) {
  const A = azar(41), V = Array.from({length: 12}, (_, i) => ({a: i * Math.PI / 6 + (A() - .5) * .3, d: (80 + A() * 80) * z, r: (6 + A() * 7) * z, g: (A() - .5) * 9}));
  return {mx: 46 * z, ma: 34 * z, seg: 2.1,
    medio(g, s) { const v = rebota(tramo(s, .5, .92)); if (v <= 0) return; g.save(); g.shadowColor = '#35d8d0'; g.shadowBlur = 16 * z; engrane(g, px, y, 86 * z * v, -(1 - sale(tramo(s, .5, 1.5))) * 2.4 + .1); g.shadowBlur = 0; g.fillStyle = '#062b2e'; g.beginPath(); g.arc(px, y, 71 * z * v, 0, 7); g.fill(); g.lineWidth = 2 * z; g.strokeStyle = '#35d8d0'; g.stroke(); g.restore(); },
    capa(g, s) {
      const f = tramo(s, .5, .9); if (f > 0 && f < 1) { g.save(); g.globalAlpha = (1 - f) * .9; const q = g.createRadialGradient(px, y, 0, px, y, 110 * z); q.addColorStop(0, '#f2fffe'); q.addColorStop(.45, 'rgba(120,250,240,.7)'); q.addColorStop(1, 'rgba(53,216,208,0)'); g.fillStyle = q; g.beginPath(); g.arc(px, y, 110 * z, 0, 7); g.fill(); g.restore(); }
      for (const p of V) { const c = tramo(s, .55, 1.45); if (c <= 0 || c >= 1) continue; const d = 60 * z + p.d * sale(c); g.save(); g.globalAlpha = Math.min(1, (1 - c) * 1.8); g.translate(px + Math.cos(p.a) * d, y + Math.sin(p.a) * d + 60 * z * c * c); g.rotate(p.a + p.g * c); g.fillStyle = '#c9fffb'; g.strokeStyle = '#0a6f78'; g.lineWidth = z; g.beginPath(); g.moveTo(-p.r * .5, -p.r); g.lineTo(p.r * .6, -p.r * .3); g.lineTo(p.r * .1, p.r); g.closePath(); g.fill(); g.stroke(); g.restore(); }
      /* rayo: del botón hacia arriba */ const r = tramo(s, .98, 1.75); if (r > 0 && r < 1) { const an = m * (.3 + .62 * sale(tramo(r, 0, .25))) * (1 - tramo(r, .45, 1) * .7), al = sale(tramo(r, 0, .3)) * (by + 30 * z), q = g.createLinearGradient(fx - an / 2, 0, fx + an / 2, 0); [[0, 'rgba(53,216,208,0)'], [.25, 'rgba(120,250,240,.55)'], [.5, 'rgba(255,255,255,.95)'], [.75, 'rgba(120,250,240,.55)'], [1, 'rgba(53,216,208,0)']].forEach(([a, c]) => q.addColorStop(a, c)); g.save(); g.fillStyle = q; for (let i = 0, n = 26, p = al / n; i < n; i++) { g.globalAlpha = (1 - r) ** .8 * .8 * Math.min(1, (i + .5) / 11); g.fillRect(fx - an / 2, by - al + i * p, an, p); } g.restore(); }
      /* segundo marco: encaja por fuera */ const d = tramo(s, 1, 1.2); if (d > 0) { const q = m / 2 + (7 + (1 - sale(d)) * 34) * z; g.save(); g.globalAlpha = d; g.lineWidth = 4.5 * z; g.strokeStyle = '#1a1005'; g.strokeRect(fx - q, by - q, q * 2, q * 2); g.lineWidth = 2.5 * z; g.strokeStyle = oroR(g, fx, by, q); g.strokeRect(fx - q, by - q, q * 2, q * 2); g.fillStyle = '#c9fffb'; for (const [i, j] of [[0, -1], [-1, 0], [1, 0]]) { rombo(g, fx + i * q, by + j * q, 5 * z); g.fill(); } g.restore(); }
    }};
}
/* Competitivo: una placa amarilla con la R enorme cruza la pantalla, se va, y deja la franja con su línea */
function superB(x, an, al, d, w, fx, h, z) {
  const x0 = x - 30 * z, L = an + 60 * z, y0 = -34 * z, H = al + 44 * z;
  return {mx: 40 * z, ma: 40 * z, seg: 1.9, tras: .5, capa(g, s) {
    const lin = sale(tramo(s, 1.02, 1.28)); if (lin > 0) { g.save(); inclinado(g, x, 0, an, al, d); g.clip(); g.fillStyle = '#ffe14d'; g.fillRect(x, al - 6 * z, an * lin, 6 * z); g.restore(); }
    const en = sale(tramo(s, 0, .2)), va = tramo(s, .46, .74) ** 2; if (va < 1) { g.save(); inclinado(g, x0, y0, L, H, 28 * z); g.clip(); const ini = x0 + (L + 40 * z) * va; for (const [q, c] of [[0, '#fff'], [16, '#1f5bff'], [32, '#ffe14d']]) { const a = ini + q * z * (va > 0 ? 1 : 0), b = x0 + (L + 60 * z) * en - (32 - q) * z * (en < 1 ? 1 : 0); if (b > a) { inclinado(g, a - 28 * z, y0, b - a + 56 * z, H, 28 * z); g.fillStyle = c; g.fill(); } }
      const t = tramo(s, .1, .26); if (t > 0) { const e = 1 + (1 - sale(t)) * 1.1 - .04 * tramo(s, .26, .46), X = x0 + L / 2 + va * L; g.globalAlpha = t; g.save(); g.translate(X, y0 + H / 2); g.scale(e, e); letra(g, 'B', 700, 158 * z, 1); g.textAlign = 'center'; g.fillStyle = '#0a0c10'; g.fillText('R', 0, 56 * z); g.restore(); g.fillStyle = 'rgba(10,12,16,.16)'; for (let i = -3; i < 4; i++) { if (!i) continue; inclinado(g, X + i * 74 * z - 14 * z, y0, 40 * z, H, 28 * z); g.fill(); } }
      g.restore(); }
    const o = tramo(s, 1.05, 1.5); if (o > 0 && o < 1) { g.save(); g.globalAlpha = 1 - o; g.strokeStyle = '#ffe14d'; g.lineWidth = 4 * z; const q = 18 * z * (1 + sale(o)); g.beginPath(); g.moveTo(fx - q, h - 24 * z - q * .2); g.lineTo(fx + q, h - 24 * z - q * .2); g.stroke(); g.restore(); }
  }};
}
/* Tinta: un segundo aro, crema y más grande, y la rama entera se deshoja */
function superT(px, py, z) {
  const S = 196 * z, CR = [244, 236, 216], aro = mojada(S, S, ensoDe(ruido(37), S, 77 * z, 15 * z, 1.1, CR, [255, 249, 235], {N: 18, seco: .72})), A = azar(57), V = Array.from({length: 40}, (_, i) => ({a: A() * 6.28, d: (70 + A() * 130) * z, r: (4.6 + A() * 4.6) * z, i: .72 + A() * .34, g: 3 + A() * 7, v: (30 + A() * 60) * z, l: A() * 6}));
  return {mx: 58 * z, ma: 34 * z, seg: 2.25,
    medio(g, s) { aro(g, suave(tramo(s, .62, 1.12)), px - S / 2, py - S / 2); },
    capa(g, s, fin) {
      gotas(g, px, py, 44 * z, 16, 19, '#d83c22', tramo(s, .74, .96), 6.28);
      const f = tramo(s, .7, 1.05); if (f > 0 && f < 1) { g.save(); g.globalAlpha = (1 - f) * .8; const r = (54 + 70 * sale(f)) * z, q = g.createRadialGradient(px, py, 20 * z, px, py, r); q.addColorStop(0, 'rgba(255,226,220,.95)'); q.addColorStop(1, 'rgba(255,170,160,0)'); g.fillStyle = q; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); g.restore(); }
      if (!fin) for (const p of V) { const c = tramo(s, p.i, p.i + 1.2); if (c <= 0 || c >= 1) continue; const d = 30 * z + p.d * sale(c), X = px + Math.cos(p.a) * d - 46 * z * c * c + Math.sin(c * 7 + p.l) * 8 * z, Y = py + Math.sin(p.a) * d * .72 + p.v * c * c; g.globalAlpha = Math.min(1, c * 9, (1 - c) * 3.4); petalo3(g, X, Y, p.r, p.a + c * p.g, Math.cos(c * p.g * 1.5 + p.l)); }
      g.globalAlpha = 1;
    }};
}
/* Arcade: «¡Power up!», el marco parpadea de colores, saltan monedas y cae confeti */
function superR(px, y, cx, w, h, z, marcoP) {
  const A = azar(77), COL = ['#ffe04a', '#ff5c86', '#46d3ff', '#7dff78', '#fff'], u = v => Math.round(v / (2 * z)) * 2 * z, V = Array.from({length: 46}, (_, i) => ({x: cx + (A() - .5) * (w + 40 * z), y: -(44 + A() * 90) * z, v: (150 + A() * 150) * z, i: 1.22 + A() * .3, c: COL[i % 5], t: (5 + Math.floor(A() * 3) * 2) * z})), T = '¡Power up!', f = `400 ${30 * z}px ${TIT.R}`;
  return {mx: 28 * z, ma: 46 * z, seg: 2.25, capa(g, s, fin) {
    g.imageSmoothingEnabled = false;
    if (s > 1.22) { const q = s - 1.22, c = fin || q > .8 ? '#ffe04a' : COL[Math.floor(q / .07) % 5]; marcoP(g, px, y, (q < .05 ? 150 : q < .1 ? 132 : 124) * z, c, 6);
      for (const [vx, i] of [[-120, 0], [-38, .05], [44, .1], [128, .15]]) { const k = q - i; if (k <= 0 || k > .86) continue; const X = px + vx * k * z, Y = y - 50 * z + (-330 * k + 520 * k * k) * z, e = 3 * z, gi = Math.floor(k / .06) % 4; g.save(); g.translate(u(X), 0); g.scale([1, .6, .2, .6][gi], 1); sprite(g, MONEDA, -4 * e, u(Y) - 4 * e, e, {1: '#0b0d22', 2: '#ffc928', 3: '#fff3a8', 4: '#c47f0a', 5: '#e09a12'}); g.restore(); }
      if (!fin) for (const p of V) { const k = s - p.i; if (k <= 0) continue; const Y = p.y + p.v * k + 110 * z * k * k; if (Y > h || s > 2.12 && (p.x / z | 0) % 2) continue; const X = u(p.x + Math.sin(k * 9 + p.x) * 7 * z), a = Math.floor(k / .08) % 2; g.fillStyle = '#0b0d22'; g.fillRect(X - 1.5 * z, u(Y) - 1.5 * z, p.t + 3 * z, p.t * (a ? .5 : 1) + 3 * z); g.fillStyle = p.c; g.fillRect(X, u(Y), p.t, p.t * (a ? .5 : 1)); }
      g.font = f; g.textAlign = 'left'; const an = g.measureText(T).width; [...T].forEach((c, i) => { const k = q - i * .028; if (k < 0 || c === ' ') return; const dy = [14, 6, -8, -4, 0][Math.min(4, Math.floor(k / .034))] * z, X = cx - an / 2 + g.measureText(T.slice(0, i)).width, col = fin || q > .8 ? '#ff5c86' : COL[(Math.floor(q / .07) + i) % 5]; g.fillStyle = '#0b0d22'; for (const [a, b] of [[-3, 0], [3, 0], [0, -3], [0, 3], [3, 3], [5, 5]]) g.fillText(c, X + a * z, -8 * z + dy + b * z); g.fillStyle = col; g.fillText(c, X, -8 * z + dy); }); }
  }};
}
return {nivel}; })();
/*» laminas.js */
$m.laminas = (() => { // Lo que se dibuja suelto encima del juego: los avisos cortos, la tarjeta de CS y los puntos de visión. El de subir de nivel está en niveles.js.
// Aquí se dibuja cada cuadro y la app solo los va mostrando: así la animación no le cuesta nada al juego, y el diseño se cambia desde la página.
const {CLARA, GEMA, LETRA, MONEDA, NEG, NEG2, ORO, azar, brocha, caja, cuadros, estrella, flor, fondo, foto, gema, gotas, hexa, inclinado, letra, letras, lineal, medir, mezcla, mide, mojada, oroR, pieza, pildora, pon, rebota, rombo, ruido, sale, sprite, suave, tramo} = $m.lienzo;

const TXT = 15.5, propia = u => new URL('../' + u, import.meta.url).href;
/* ---------- avisos ----------
   Cada estilo arma su pieza: w y h con su margen, al alto del cuerpo, y pinta(g, v) con v de 0 (entra) a 1 (quieto). ico = {u, x}: imagen y, si viene de una tira, qué cuadro es */
const PIEZA = {
  /* Constelación: un trazo dorado dibuja el borde, la gema se enciende y pasa un destello */
  async C({t, s, ico, z, fa}) {
    const f1 = 21 * z, f2 = TXT * z, m = Math.max(medir(`700 ${f1}px ${LETRA}`, t), medir(`500 ${f2}px ${LETRA}`, s)), al = 66 * z, izq = 88 * z, an = izq + m + 32 * z, ma = 16 * z, w = an + ma * 2, h = al + ma * 2, {im, tira} = await pieza(ico), fo = fondo(an, al, (x, y) => mezcla([74, 54, 168], [13, 10, 50], Math.hypot(x * .95, y * .55) * 1.15)), largo = 2 * (an - al) + Math.PI * al;
    return {w, h, al, seg: .55, pinta(g, v) {
      const a = tramo(v, .1, .5), e = .86 + .14 * rebota(tramo(v, 0, .55)); g.translate(w / 2, h / 2); g.scale(e, e); g.translate(-w / 2, -h / 2);
      g.save(); g.globalAlpha = a * fa; g.shadowColor = 'rgba(150,112,255,.8)'; g.shadowBlur = 15 * z; g.fillStyle = '#1f1758'; pildora(g, ma, ma, an, al); if (fa === 1) g.fill(); g.restore(); g.save(); g.globalAlpha = a * fa; pildora(g, ma, ma, an, al); g.clip(); g.drawImage(fo, ma, ma); g.restore();
      g.save(); const b = sale(tramo(v, 0, .7)); if (b < 1) { g.shadowColor = ORO; g.shadowBlur = 9 * z; g.setLineDash([largo * b, largo]); } g.strokeStyle = b < 1 ? CLARA : ORO; g.lineWidth = 1.6 * z; pildora(g, ma, ma, an, al); g.stroke(); g.restore();
      const r = 36 * z * rebota(tramo(v, .2, .7)), x = ma + 44 * z, y = h / 2; if (r > 0) { if (tira) { g.save(); g.fillStyle = ORO; g.shadowColor = ORO; g.shadowBlur = 12 * z; rombo(g, x, y, r); g.fill(); g.restore(); g.fillStyle = '#1b1452'; rombo(g, x, y, r * .91); g.fill(); g.drawImage(im, x - r / 2, y - r / 2, r, r); } else gema(g, im, x, y, r); }
      g.globalAlpha = tramo(v, .35, .75); g.textAlign = 'left'; g.fillStyle = CLARA; g.font = `700 ${f1}px ${LETRA}`; pon(g, fa, z, t, ma + izq, ma + 29 * z); g.fillStyle = '#f7f3ff'; g.font = `500 ${f2}px ${LETRA}`; pon(g, fa, z, s, ma + izq, ma + 50 * z);
      const d = tramo(v, .45, 1); if (d > 0 && d < 1) { g.globalAlpha = Math.sin(d * Math.PI); g.fillStyle = '#fff'; g.shadowColor = ORO; g.shadowBlur = 8 * z; estrella(g, ma + al / 2 + (an - al) * d, ma, 8 * z); }
    }};
  },
  /* Hextech: las dos mitades del marco llegan de los lados y encajan */
  async A({t, s, ico, z, fa}) {
    const f1 = 23 * z, m = Math.max(mide('A', 700, f1, 1, t), mide('A', 600, TXT * z, 0, s)), al = 68 * z, izq = 86 * z, an = izq + m + 28 * z, ma = 12 * z, sep = 40 * z, w = an + (ma + sep) * 2, h = al + ma * 2, {im, tira} = await pieza(ico), x0 = ma + sep, y0 = ma, cx = x0 + izq * .5 + 1 * z, cy = y0 + al / 2;
    const cuerpo = g => { placaA(g, x0, y0, an, al, z, fa); hexa(g, cx, cy, 30 * z); g.fillStyle = oroR(g, cx, cy, 30 * z); g.fill(); hexa(g, cx, cy, 26.5 * z); g.fillStyle = '#062b2e'; g.fill(); if (im) { g.save(); hexa(g, cx, cy, 26.5 * z); g.clip(); const r = (tira ? 17 : 27) * z; g.drawImage(im, cx - r, cy - r, r * 2, r * 2); g.restore(); } g.textAlign = 'left'; letra(g, 'A', 700, f1, 1); g.fillStyle = '#fff0c8'; pon(g, fa, z, t, x0 + izq, y0 + 31 * z); letra(g, 'A', 600, TXT * z, 0); g.fillStyle = '#e8efe9'; pon(g, fa, z, s, x0 + izq, y0 + 52 * z); };
    return {w, h, al, seg: .5, pinta(g, v) {
      const c = tramo(v, 0, .5), d = sep * (1 - c * c), md = w / 2; if (d > 0) { g.globalAlpha = Math.min(1, c * 3); for (const i of [-1, 1]) { g.save(); g.translate(i * d, 0); g.beginPath(); g.rect(i < 0 ? 0 : md, 0, md, h); g.clip(); cuerpo(g); g.restore(); } } else { const k = v < .62 ? 1.5 * z : 0; g.translate(0, k); cuerpo(g); }
      const l = tramo(v, .5, 1); if (l > 0 && l < 1) { g.globalAlpha = 1 - l; g.save(); g.shadowColor = '#35d8d0'; g.shadowBlur = 12 * z; g.fillStyle = '#c9fffb'; const r = (3 + 9 * sale(l)) * z; for (const y of [y0, y0 + al]) { rombo(g, md - sale(l) * an * .42, y, r * .6); g.fill(); rombo(g, md + sale(l) * an * .42, y, r * .6); g.fill(); rombo(g, md, y, r); g.fill(); } g.restore(); }
    }};
  },
  /* Competitivo: entra el bloque amarillo, tira de la franja negra y cierra con su línea */
  async B({t, s, ico, z, fa}) {
    const f1 = 28 * z, m = Math.max(mide('B', 700, f1, 1, t), mide('B', 600, TXT * z, 0, s)), al = 66 * z, izq = 104 * z, an = izq + m + 36 * z, ma = 6 * z, w = an + ma * 2, h = al + ma * 2, {im, tira} = await pieza(ico), d = 18 * z, y = ma;
    return {w, h, al, seg: .45, pinta(g, v) {
      const q = sale(tramo(v, .12, .7)), bl = sale(tramo(v, 0, .35)), x0 = ma - (1 - bl) * 100 * z;
      g.save(); inclinado(g, ma, y, an, al, d); g.clip(); g.beginPath(); g.rect(0, 0, ma + an * q, h); g.clip(); g.globalAlpha = fa; g.fillStyle = '#0a0c10'; g.fillRect(0, 0, w, h); g.globalAlpha = 1; g.translate((1 - q) * -26 * z, 0); g.textAlign = 'left'; letra(g, 'B', 700, f1, 1); g.fillStyle = '#fff'; pon(g, fa, z, t, ma + izq, y + 30 * z); letra(g, 'B', 600, TXT * z, 0); g.fillStyle = '#d5dae2'; pon(g, fa, z, s, ma + izq, y + 51 * z); g.restore();
      g.save(); inclinado(g, ma, y, an, al, d); g.clip(); g.fillStyle = '#ffe14d'; g.fillRect(ma, y + al - 4 * z, an * sale(tramo(v, .45, 1)), 4 * z); g.fillStyle = tira ? '#1f5bff' : '#ffe14d'; inclinado(g, x0, y, 92 * z, al, d); g.fill(); if (im) { const r = 46 * z * (1 + .35 * (1 - sale(tramo(v, .2, .7)))); g.drawImage(im, x0 + 46 * z - r / 2, y + al / 2 - r / 2, r, r); } const o = tramo(v, .4, 1); if (o > 0 && o < 1) { g.fillStyle = 'rgba(255,255,255,.4)'; inclinado(g, ma + an * 1.25 * o - 40 * z, y, 34 * z, al, d); g.fill(); } g.restore();
    }};
  },
  /* Tinta: un brochazo cruza el papel, cae el sello rojo y asoma la rama */
  async T({t, s, ico, z, fa}) {
    const f1 = 24 * z, m = Math.max(mide('T', 800, f1, 1, t), mide('T', 600, TXT * z, 0, s)), al = 72 * z, izq = 92 * z, an = izq + m + 104 * z, ma = 10 * z, w = an + ma * 2, h = al + ma * 2, {im, tira} = await pieza(ico), ra = await foto(propia('img/tinta/cerezo.webp')), RU = ruido(61), hb = al + 14 * z, sx = ma + 47 * z, sy = h / 2, A = azar(17);
    const br = mojada(w, h, (x, y) => { const u = (x - ma * .4) / (w - ma * .8), q = (y - h / 2 - 2 * z * Math.sin(u * 4)) / hb + .5, a = brocha(RU, u, q, 26, -.2, .5, .11, 7 * w / (420 * z), .02); return [a * .96, u * .92 + RU(q * 30, 8.5) * .08, RU(q * 28, u * 4) > .66 ? NEG2 : NEG]; }), BO = Array.from({length: 26}, (_, i) => { const l = i / 26 * 4, k = l % 1 * 2 - 1, r = 1 + (A() - .5) * .1; return [[k, -1], [1, k], [-k, 1], [-1, -k]][l | 0].map(q => q * r); });
    return {w, h, al, seg: .65, pinta(g, v) {
      g.save(); g.globalAlpha = fa; br(g, sale(tramo(v, 0, .55)) * .5 + tramo(v, 0, .55) * .5); g.restore();
      const c = tramo(v, .42, .62); if (c > 0) { const e = (1 + (1 - c) ** 2 * .9) * (v > .62 && v < .74 ? .95 : 1), r = 29 * z; g.save(); g.globalAlpha = Math.min(1, c * 2); g.translate(sx, sy); g.rotate(-.06); g.scale(e, e); const q = g.createLinearGradient(-r, -r, r, r); q.addColorStop(0, '#e2492e'); q.addColorStop(1, '#bd2c17'); g.fillStyle = q; g.beginPath(); BO.forEach(([x, y]) => g.lineTo(x * r, y * r)); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,232,214,.55)'; g.lineWidth = 1.2 * z; g.strokeRect(-r + 4 * z, -r + 4 * z, r * 2 - 8 * z, r * 2 - 8 * z); if (im) { const k = (tira ? 17 : 21) * z; g.drawImage(im, -k, -k, k * 2, k * 2); } g.restore(); if (v > .6 && v < 1) gotas(g, sx, sy, 34 * z, 6, 27, '#d83c22', tramo(v, .6, .9), 6.28); }
      const x = tramo(v, .2, .62); if (x > 0) { g.save(); g.beginPath(); g.rect(0, 0, ma + izq + (m + 8 * z) * suave(x), h); g.clip(); g.textAlign = 'left'; letra(g, 'T', 800, f1, 1); g.fillStyle = '#fbeed2'; pon(g, fa, z, t, ma + izq, ma + 33 * z); letra(g, 'T', 600, TXT * z, 0); g.fillStyle = '#efe5d0'; pon(g, fa, z, s, ma + izq, ma + 55 * z); g.restore(); }
      const f = tramo(v, .5, 1); if (f > 0 && ra) { const aw = 112 * z, ah = aw * ra.height / ra.width; g.save(); g.beginPath(); g.rect(w - aw * suave(f), 0, aw, h); g.clip(); g.drawImage(ra, w - aw, 1 * z, aw, ah); g.restore(); }
    }};
  },
  /* Arcade: la caja se abre a saltos y el título se escribe letra por letra */
  async R({t, s, ico, z, fa}) {
    const f1 = Math.max(13, Math.min(18, 430 / t.length)) * z, m = Math.max(mide('R', 400, f1, 1, t), mide('R', 600, TXT * z, 0, s)), al = 72 * z, izq = 84 * z, an = izq + m + 26 * z, ma = 6 * z, w = an + ma * 2, h = al + ma * 2, {im, tira} = await pieza(ico), u = Math.max(2, Math.round(3 * z)), x = ma + 18 * z, r = 50 * z, y = ma + (al - r) / 2;
    return {w, h, al, seg: .6, pinta(g, v) {
      const fin = v === 1, i = fin ? 9 : Math.floor(v * 18), a = [[.5, .08], [1, .08], [1, .4], [1, 1.06]][i] || [1, 1], cw = an * a[0], ch = al * Math.min(1, a[1]), luz = i < 4, bo = luz || i === 5 ? '#fff' : '#ffe04a';
      g.save(); g.globalAlpha = luz ? 1 : fa; g.fillStyle = luz ? '#3a4390' : '#141838'; const X = ma + (an - cw) / 2, Y = ma + (al - ch) / 2; if (ch > 6 * u) caja(g, X + u, Y + u, cw - 2 * u, ch - 2 * u, u, g.fillStyle); g.restore(); if (ch > 6 * u) bordeR(g, X, Y, cw, ch, u, bo); else { g.fillStyle = '#fff'; g.fillRect(X, Y, cw, ch); } if (i < 4) return;
      g.fillStyle = 'rgba(255,255,255,.045)'; for (let k = 0; k < 8; k++) g.fillRect(ma + 2 * u, ma + 8 * z + k * 8 * z, an - 4 * u, 2 * z);
      const q = i === 4 ? 1.3 : i === 5 ? .9 : 1; g.imageSmoothingEnabled = !(i < 6); g.fillStyle = '#ff4f7b'; const e = r * q / 2, X2 = x + r / 2, Y2 = y + r / 2; g.fillRect(X2 - e, Y2 - e, e * 2, e * 2); g.fillStyle = '#0b0d22'; g.fillRect(X2 - e + u, Y2 - e + u, e * 2 - 2 * u, e * 2 - 2 * u); if (im) { const k = (tira ? .33 : .5) * r * q - (tira ? 0 : u); g.drawImage(im, X2 - k, Y2 - k, k * 2, k * 2); } g.imageSmoothingEnabled = true;
      const n = fin ? t.length : Math.ceil(t.length * tramo(v, .25, .8)), T = t.slice(0, n); g.textAlign = 'left'; letra(g, 'R', 400, f1, 1); g.fillStyle = '#0b0d22'; g.fillText(T, ma + izq + 2.5 * z, ma + 34.5 * z); g.fillStyle = '#ffe04a'; pon(g, fa, z, T, ma + izq, ma + 32 * z); if (!fin && n < t.length) { g.fillStyle = '#fff'; g.fillRect(ma + izq + g.measureText(T).width + 2 * z, ma + 32 * z - f1 * .875, f1 * .75, f1 * .875); } if (v > .55) { letra(g, 'R', 600, TXT * z, 0); g.fillStyle = '#fff'; pon(g, fa, z, s, ma + izq, ma + 55 * z); }
    }};
  }
};
/* placa de Hextech: brillo turquesa arriba y marco de oro grueso */
function placaA(g, x, y, w, h, z, fa) {
  g.save(); g.globalAlpha *= fa; g.fillStyle = lineal(g, 0, y, 0, y + h, '#0c3335', '#031011'); g.fillRect(x, y, w, h); g.beginPath(); g.rect(x, y, w, h); g.clip(); const q = g.createRadialGradient(x + w * .2, y, 0, x + w * .2, y, w * .55); q.addColorStop(0, 'rgba(38,170,170,.6)'); q.addColorStop(1, 'rgba(38,170,170,0)'); g.fillStyle = q; g.fillRect(x, y, w, h); g.restore();
  g.lineWidth = 5 * z; g.strokeStyle = '#1a1005'; g.strokeRect(x, y, w, h); const o = g.createLinearGradient(x, y, x + w, y + h); [[0, '#fff0bf'], [.25, '#8a6428'], [.5, '#e8c877'], [.72, '#6e4c1c'], [1, '#f3dc9d']].forEach(([a, c]) => o.addColorStop(a, c)); g.lineWidth = 3 * z; g.strokeStyle = o; g.strokeRect(x, y, w, h); g.fillStyle = '#c9fffb'; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { rombo(g, x + i * w, y + j * h, 4.5 * z); g.fill(); }
}
/* borde de píxeles, con las esquinas en escalera */
function bordeR(g, x, y, w, h, u, col) { g.fillStyle = col; for (const [a, b, c, d] of [[2, 0, -4, 0], [2, -1, -4, 1]]) g.fillRect(x + a * u, b ? y + h - u : y, w + c * u, u); g.fillRect(x, y + 2 * u, u, h - 4 * u); g.fillRect(x + w - u, y + 2 * u, u, h - 4 * u); for (const X of [x + u, x + w - 2 * u]) for (const Y of [y + u, y + h - 2 * u]) g.fillRect(X, Y, u, u); }

/* l: uno o dos avisos, cada uno en su puesto (null si ese puesto está vacío). Solo los que traen nuevo entran con animación, y los que traen sale se desvanecen. c: centro del primero; el segundo va debajo, o encima si abajo es true */
async function aviso({l, c, z, anima, e = 'C', fa = 1, abajo = false}) {
  await letras(e); const P = await Promise.all(l.map(a => a && (PIEZA[e] || PIEZA.C)({...a, z, fa}))), hay = P.filter(Boolean), paso = (hay[0].al + 9 * z) * (abajo ? -1 : 1), R = P.map((p, i) => p && {p, n: l[i].nuevo, f: l[i].sale, x: -p.w / 2, y: i * paso - p.h / 2}), Q = R.filter(Boolean);
  const x0 = Math.min(...Q.map(q => q.x)), y0 = Math.min(...Q.map(q => q.y)), w = Math.max(...Q.map(q => q.x + q.p.w)) - x0, h = Math.max(...Q.map(q => q.y + q.p.h)) - y0, seg = Math.max(...Q.map(q => q.n ? q.p.seg : q.f ? .2 : 0));
  const f = await cuadros(w, h, seg, anima && seg > 0, (g, v) => { for (const q of Q) { g.save(); g.translate(q.x - x0, q.y - y0); if (q.f) { if (!q.c) { q.c = new OffscreenCanvas(Math.ceil(q.p.w), Math.ceil(q.p.h)); q.p.pinta(q.c.getContext('2d'), 1); } g.globalAlpha = Math.max(0, 1 - v * seg / .2); g.drawImage(q.c, 0, 0); } else q.p.pinta(g, q.n ? Math.min(1, v * seg / q.p.seg) : 1); g.restore(); } });
  return {x: Math.round(c[0] + x0), y: Math.round(c[1] + y0), ms: f.ms, q: f};
}

/* ---------- tarjeta de CS ---------- d = {m, v, n, k, w}: lo tuyo, la meta, cuántos llevas, bien o mal, y cuánto de la meta */
const TJ = {
  C: {f: [27, 16], x: 22, fin: 22, y: [30, 34], b: '#5fe6c0', m: '#ff9db0', t2: ORO, t3: '#b9b4e2'}, A: {f: [30, 18], x: 17, fin: 19, y: [32, 36], b: '#4fd6a8', m: '#ff8a80', t2: '#f3dd9c', t3: '#b3c6c1'}, B: {f: [36, 21], x: 21, fin: 16, y: [32, 36], b: '#2be08d', m: '#ff7684', t2: '#fff', t3: '#bcc2cc'},
  T: {f: [29, 18], x: 24, fin: 30, y: [32, 36], b: '#a9dc94', m: '#ff9c86', t2: '#f0c07c', t3: '#c9c6b8'}, R: {f: [23, 13], x: 18, fin: 18, y: [32, 37], b: '#6dff6a', m: '#ff6f92', t2: '#ffe04a', t3: '#b9c0ee'}};
async function tarjeta({d, c, z, e = 'C', fa = 1}) {
  await letras(e); const q = TJ[e] || TJ.C, Cc = !TJ[e] || e === 'C', T = e === 'T', R = e === 'R', h = (R ? 56 : T ? 58 : 50) * z, dy = (R ? 2 : T ? 3 : 0) * z, F = (g, i) => { if (Cc) g.font = `${i < 2 ? 700 : 600} ${(i < 2 ? q.f[i] : 12.5) * z}px ${LETRA}`; else letra(g, e, i > 1 ? 600 : T ? 800 : R ? 400 : 700, (i < 2 ? q.f[i] : 12.5) * z, i < 2); }, g0 = new OffscreenCanvas(1, 1).getContext('2d'), an = (i, t) => { F(g0, i); return g0.measureText(t).width; };
  const a1 = an(0, d.m), t2 = d.v ? '/ ' + d.v : '', a2 = t2 ? an(1, t2) : 0, a3 = Math.max(an(2, d.t || 'CS/min'), an(2, d.n)), x1 = q.x * z, x2 = x1 + a1 + 6 * z, x3 = x2 + a2 + (t2 ? 12 : 4) * z, w = x3 + a3 + q.fin * z, col = {b: q.b, m: q.m, n: '#ffd58a'}[d.k] || '#fff', ma = (Cc || T ? 9 : 4) * z, u = Math.max(2, Math.round(2.6 * z));
  const fo = Cc && fondo(w, h, (x, y) => mezcla([84, 62, 184], [13, 10, 50], Math.hypot(x * .95, y * .5) * 1.15, 245)), RU = T && ruido(47), br = T && mojada(w + ma * 2, h + ma * 2, (x, y) => { const U = x / (w + ma * 2), V = (y - ma - h / 2) / (h + 10 * z) + .5; return [brocha(RU, U, V, 20, -.2, .42, .1, 5, .03) * .96, 0, RU(V * 24, U * 4) > .66 ? NEG2 : NEG]; }), RB = T && ruido(13), bw = w - x1 - q.fin * z, pb = T && mojada(bw, 9 * z, (x, y) => [brocha(RB, x / bw, y / (9 * z), 6, -.2, .3, .06, 9, .02), 0, [255, 255, 255]]);
  const l = await cuadros(w + ma * 2, h + ma * 2, 0, false, g => {
    if (T) { g.save(); g.globalAlpha = fa; br(g, 1); g.restore(); } g.translate(ma, ma);
    if (Cc) { g.save(); g.globalAlpha = fa; if (fa === 1) { g.save(); g.shadowColor = 'rgba(150,112,255,.75)'; g.shadowBlur = 8 * z; g.fillStyle = '#1f1758'; pildora(g, 0, 0, w, h); g.fill(); g.restore(); } pildora(g, 0, 0, w, h); g.clip(); g.drawImage(fo, 0, 0); g.restore(); pildora(g, 0, 0, w, h); g.strokeStyle = ORO; g.lineWidth = 1.5 * z; g.stroke(); }
    else if (e === 'A') placaA(g, 0, 0, w, h, z * .85, fa); else if (e === 'B') { g.save(); g.globalAlpha = fa; g.fillStyle = '#0a0c10'; g.fillRect(0, 0, w, h); g.restore(); g.fillStyle = col; g.fillRect(0, 0, 7 * z, h); }
    else if (R) { g.save(); g.globalAlpha = fa; caja(g, u, u, w - 2 * u, h - 2 * u, u, '#141838'); g.restore(); bordeR(g, 0, 0, w, h, u, col === '#fff' ? '#ffe04a' : col); }
    if (d.v) { const p = Math.max(0, Math.min(1, d.w)), by = h - (R ? 14 : T ? 14 : 9) * z, bh = (R ? 6 : T ? 9 : 3) * z, b0 = {C: '#38306e', A: '#020a0a', B: '#3d434c', T: '#39474a', R: '#2b3160'}[e] || '#38306e';
      if (T) { const cp = new OffscreenCanvas(Math.ceil(bw), Math.ceil(bh)), k = cp.getContext('2d'); pb(k, 1); k.globalCompositeOperation = 'source-in'; k.fillStyle = b0; k.fillRect(0, 0, bw, bh); k.globalCompositeOperation = 'source-atop'; k.fillStyle = col; k.fillRect(0, 0, bw * p, bh); g.drawImage(cp, x1, by); }
      else if (R) { const n = 14, s = bw / n; for (let i = 0; i < n; i++) { g.fillStyle = i < Math.round(p * n) ? col : b0; g.fillRect(x1 + i * s, by, s - 2 * z, bh); } }
      else { g.fillStyle = b0; g.fillRect(x1, by, bw, bh); g.fillStyle = col; g.fillRect(x1, by, bw * p, bh); if (Cc) { g.fillStyle = '#fff'; rombo(g, x1 + bw * p, by + 1.5 * z, 4 * z); g.fill(); } } }
    const y = q.y[d.v ? 0 : 1] * z + dy; F(g, 0); if (R) { g.fillStyle = '#0b0d22'; g.fillText(d.m, x1 + 2.5 * z, y + 2.5 * z); } g.fillStyle = col; pon(g, fa, z, d.m, x1, y); if (t2) { F(g, 1); g.fillStyle = q.t2; pon(g, fa, z, t2, x2, y); } F(g, 2); g.fillStyle = q.t3; pon(g, fa, z, d.t || 'CS/min', x3, y - 13 * z); g.fillStyle = '#fff'; pon(g, fa, z, d.n, x3, y + 2 * z);
  });
  return {x: Math.round(c[0] - w / 2 - ma), y: Math.round(c[1] - h / 2 - ma), ms: 0, q: l};
}

/* ---------- los puntos para centinelas sobre el minimapa, que mide s y empieza en x, y ----------
   Cada estilo tiene su marca. Grande: Luxfeérica. Chica: buen punto de control */
async function vision({l, x, y, s, e = 'C'}) {
  const u = s / 100, q = await cuadros(s, s, 0, false, g => { g.lineJoin = 'round'; for (const p of l) { const a = p.x * s, b = p.y * s; g.save();
    if (e === 'C') { g.shadowColor = p.f ? ORO : '#b9a8ff'; g.shadowBlur = 2.4 * u; if (p.f) { g.beginPath(); for (let i = 0; i < 8; i++) { const n = i * Math.PI / 4 - Math.PI / 2, r = (i % 2 ? 1.7 : 4.2) * u; g.lineTo(a + Math.cos(n) * r, b + Math.sin(n) * r); } g.closePath(); } else rombo(g, a, b, 2.5 * u); g.strokeStyle = '#0b0a2a'; g.lineWidth = 1.5 * u; g.stroke(); g.fillStyle = p.f ? '#ffdc86' : '#f1ecff'; g.fill(); }
    else if (e === 'A') { /* cristal en oro / engaste vacío */ const r = (p.f ? 5 : 3.5) * u; g.shadowColor = p.f ? '#35d8d0' : '#000'; g.shadowBlur = 3 * u; hexa(g, a, b, r + .7 * u); g.fillStyle = '#1a1005'; g.fill(); g.shadowBlur = 0; hexa(g, a, b, r); g.fillStyle = oroR(g, a, b, r); g.fill(); hexa(g, a, b, r * .66); g.fillStyle = p.f ? '#23c9c2' : '#062b2e'; g.fill(); if (p.f) { g.fillStyle = '#d6fffc'; g.beginPath(); g.moveTo(a - r * .57, b - r * .33); g.lineTo(a, b - r * .66); g.lineTo(a, b); g.closePath(); g.fill(); } }
    else if (e === 'B') { if (p.f) { /* alfiler de transmisión, la punta en el lugar */ const r = 4 * u, c = b - 6.2 * u; g.beginPath(); g.arc(a, c, r, Math.PI * .82, Math.PI * 2.18); g.lineTo(a, b); g.closePath(); g.lineWidth = 1.6 * u; g.strokeStyle = '#0a0c10'; g.stroke(); g.fillStyle = '#ffe14d'; g.fill(); g.beginPath(); g.arc(a, c, r * .42, 0, 7); g.fillStyle = '#0a0c10'; g.fill(); } else { inclinado(g, a - 3.4 * u, b - 2.6 * u, 6.8 * u, 5.2 * u, 1.8 * u); g.lineWidth = 1.6 * u; g.strokeStyle = '#0a0c10'; g.stroke(); g.fillStyle = '#fff'; g.fill(); } }
    else if (e === 'T') { if (p.f) { g.shadowColor = '#0d1112'; g.shadowBlur = 2 * u; g.beginPath(); g.arc(a, b, 5.4 * u, 0, 7); g.fillStyle = 'rgba(13,17,18,.75)'; g.fill(); g.shadowBlur = 0; flor(g, a, b, 5.6 * u, p.x * 6, '#ffd3cd', '#f28a86'); } else { g.shadowColor = '#0d1112'; g.shadowBlur = 1.6 * u; for (const [c, w] of [['#0d1112', 2.6], ['#f4ecd8', 1.4]]) { g.beginPath(); g.arc(a, b, 2.9 * u, -.9, 4.7); g.lineCap = 'round'; g.lineWidth = w * u; g.strokeStyle = c; g.stroke(); } g.beginPath(); g.arc(a, b, .95 * u, 0, 7); g.fillStyle = '#e2553a'; g.fill(); } }
    else { const v = Math.max(1, Math.round((p.f ? 1.25 : .85) * u)), S = p.f ? MONEDA : GEMA; sprite(g, S, Math.round(a - 4 * v), Math.round(b - 4 * v), v, p.f ? {1: '#0b0d22', 2: '#ffc928', 3: '#fff3a8', 4: '#c47f0a', 5: '#e09a12'} : {1: '#0b0d22', 2: '#2bd0ff', 3: '#d8f8ff', 5: '#0e7fb8'}); }
    g.restore(); } });
  return {x, y, ms: 0, q};
}
return {aviso, nivel: $m.niveles.nivel, prepara: $m.sonidos.prepara, sonido: $m.sonidos.sonido, tarjeta, vision}; })();
/*» muestra.js */
$m.muestra = (() => { // La muestra de un estilo: la animación de subir de nivel y un aviso, tal como salen en la partida, con su sonido. Se usa en Ajustes de la página y en Ajustes de la ventana del juego.
const {nivel, aviso} = $m.laminas;
const {foto} = $m.lienzo;
const AN = 640, AL = 330, VER = {Q: 'Sube la Q', R: 'Sube la R', a: 'Aviso del dragón'};
let turno = 0;
const para = () => { turno++; };
/* un pedazo de terreno y los botones de LoL, para ver la animación en su sitio */
function suelo(g, s, im) {
  g.fillStyle = '#1d3a30'; g.fillRect(0, 0, AN * s, AL * s); for (const [x, y, r, c] of [[90, 60, 190, '#24483a'], [560, 250, 230, '#17302a'], [330, 40, 150, '#2b5140'], [600, 30, 120, '#1f4a55'], [70, 300, 150, '#4a4636']]) { const q = g.createRadialGradient(x * s, y * s, 0, x * s, y * s, r * s); q.addColorStop(0, c); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(0, 0, AN * s, AL * s); }
  g.fillStyle = '#0b1115'; g.fillRect(204 * s, 276 * s, 232 * s, 54 * s); g.strokeStyle = '#6d5a33'; g.lineWidth = 1.5 * s; g.strokeRect(204 * s, 276 * s, 232 * s, 60 * s);
  im.forEach((m, i) => { const x = (239 + i * 54 - 23) * s, y = 282 * s, l = 46 * s; g.fillStyle = '#1c2730'; g.fillRect(x, y, l, l); if (m) { g.globalAlpha = .75; g.drawImage(m, x, y, l, l); g.globalAlpha = 1; } });
  g.font = `800 ${24 * s}px "Segoe UI",Arial,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; im.forEach((_, i) => { const x = (239 + i * 54) * s, y = 254 * s; g.fillStyle = '#c9973c'; g.fillRect(x - 15 * s, y - 15 * s, 30 * s, 30 * s); g.fillStyle = '#2b1c06'; g.fillText('+', x, y); }); g.textBaseline = 'alphabetic';
}
/* e: estilo; k: 'Q', 'R' (la grande) o 'a' (aviso); hab(q): {nom, img}; suena(): su sonido, junto con el primer cuadro. Termina cuando ya se vio completa */
async function muestra(caja, {e, k, fa = 1, anima = true, hab, suena}) {
  const n = ++turno, c = caja.querySelector('canvas'), s = Math.max(.6, Math.min(2, (caja.clientWidth || AN) * devicePixelRatio / AN)); c.width = AN * s; c.height = AL * s; c.setAttribute('role', 'img'); c.setAttribute('aria-label', VER[k]);
  const im = await Promise.all([...'QWER'].map(q => foto(hab(q).img))), f = new OffscreenCanvas(c.width, c.height), g = c.getContext('2d'); suelo(f.getContext('2d'), s, im); if (n !== turno) return false; g.drawImage(f, 0, 0);
  const d = await (k === 'a' ? aviso({l: [{t: 'El Dragón sale en 0:30', s: 'Pongan visión en el río', ico: {u: new URL('../img/objetivos.webp', import.meta.url).href, x: 0}, nuevo: true}], c: [AN * s / 2, 62 * s], z: 1.05 * s, anima, e, fa}) : nivel({q: k, ...hab(k), b: {x: 320 * s, y: 254 * s, p: 54 * s}, z: (e === 'R' && k === 'R' ? .72 : .84) * s, anima, e, fa, esp: k === 'R'}));
  const l = await Promise.all(d.q.map(async t => createImageBitmap(await (await fetch('data:image/png;base64,' + t)).blob()))); if (n !== turno) return false; suena?.();
  await new Promise(ok => { const t0 = performance.now(); let y = -1; const paso = () => { if (n !== turno) return ok(); const i = Math.min(l.length - 1, (performance.now() - t0) / (d.ms || 31) | 0); if (i !== y) { y = i; g.drawImage(f, 0, 0); g.drawImage(l[i], d.x, d.y); } if (i < l.length - 1) requestAnimationFrame(paso); else setTimeout(ok, 1500); }; paso(); });
  l.forEach(b => b.close()); return n === turno;
}
return {muestra, para}; })();
return $m.muestra;
};
