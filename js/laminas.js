// Lo que se dibuja suelto encima del juego: el aviso de nivel, los avisos cortos y la tarjeta de CS. Desde la app 5.0.
// Aquí se dibuja cada cuadro y la app solo los va mostrando: así la animación no le cuesta nada al juego, y el diseño se cambia desde la página.
const LETRA = '"Segoe UI Variable Display","Segoe UI",Arial,sans-serif', FPS = 30, ORO = '#f0cd83', CLARA = '#ffe9b8', SUAVE = '#cfc8f5';
/* los otros dos estilos: A Hextech y B Competitivo. Sin estilo es C, Constelación. fa (0 a 1) aclara solo el fondo: las letras quedan igual, y con poco fondo llevan sombra */
const TIT = {A: '"Palatino Linotype",Palatino,Georgia,serif', B: 'Bahnschrift,"Arial Narrow",Arial,sans-serif'}, TEX = '"Segoe UI",Arial,sans-serif';
const letra = (g, e, peso, tam, tit) => { g.font = `${peso} ${tam}px ${tit ? TIT[e] : TEX}`; g.fontStretch = tit && e === 'B' ? 'condensed' : 'normal'; }, mide = (e, peso, tam, tit, t) => { const g = new OffscreenCanvas(1, 1).getContext('2d'); letra(g, e, peso, tam, tit); return g.measureText(t).width; }, cabeE = (e, peso, tam, tit, t, tope) => { let q = tam; while (q > 8 && mide(e, peso, q, tit, t) > tope) q -= .5; return q; };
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
/* pinta(g, t) con t de 0 a 1. Devuelve los cuadros en PNG */
async function cuadros(w, h, seg, anima, pinta) {
  w = Math.ceil(w); h = Math.ceil(h); const n = anima ? Math.round(seg * FPS) : 0, c = new OffscreenCanvas(w, h), g = c.getContext('2d'), l = [];
  for (let i = n ? 1 : 0; i <= n; i++) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, w, h); g.save(); pinta(g, n ? i / n : 1); g.restore(); l.push(await b64(await c.convertToBlob({type: 'image/png'}))); }
  return l;
}
const medir = (f, t) => { const g = new OffscreenCanvas(1, 1).getContext('2d'); g.font = f; return g.measureText(t).width; };
const cabe = (peso, tam, t, tope) => { let s = tam; while (s > 8 && medir(`${peso} ${s}px ${LETRA}`, t) > tope) s -= .5; return s; };

/* al subir de nivel. b = {x, y, p}: centro de los cuatro botones de LoL, y lo que hay de uno a otro. z = tamaño. Todo en puntos de la pantalla.
   Las cuatro estrellas son Q, W, E y R; de la que toca baja una línea fina hasta el botón */
export async function nivel({q, nom, img, b, z, anima, e = 'C', fa = 1}) {
  if (e === 'A') return nivelA({q, nom, b, z, anima, fa}); if (e === 'B') return nivelB({q, nom, img, b, z, anima, fa});
  const k = 'QWER'.indexOf(q), bx = (k - 1.5) * b.p, w = Math.max(440 * z, b.p * 4 + 60 * z), h = 232 * z, cx = w / 2, P = [[-150, 128], [-50, 100], [50, 100], [150, 128]].map(([x, y]) => [cx + x * z, y * z]), [px, py] = P[k], fx = cx + bx, fy = h - 9 * z, im = await foto(img), T = 'Sube ' + q;
  const f1 = 28 * z, f2 = cabe(600, 16 * z, nom || '', 400 * z), largo = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), tot = largo.reduce((a, v) => a + v, 0);
  const bru = fondo(w, 184 * z, (x, y) => { const r = Math.hypot(x * 2 - 1, y * 2 - 1), a = r < .6 ? .94 - .22 * r / .6 : r < 1 ? .72 * (1 - r) / .4 : 0; return [20, 13, 62, Math.round(a * 28) / 28 * 255]; });
  const l = await cuadros(w, h, 1.1, anima, (g, t) => {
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
  });
  return {x: Math.round(b.x - w / 2), y: Math.round(b.y - b.p / 2 - h), ms: Math.round(1000 / FPS), q: l};
}
/* Hextech: un marco de oro cae sobre el botón exacto, con una flecha encima */
async function nivelA({q, nom, b, z, anima, fa}) {
  const k = 'QWER'.indexOf(q), T = 'Sube ' + q, m = b.p * .8, f2 = cabeE('A', 600, 16 * z, 0, nom || '', 360 * z), w = Math.max(400 * z, b.p * 4 + 60 * z), arr = 118 * z, h = arr + m + 26 * z, cx = w / 2, fx = cx + (k - 1.5) * b.p, y0 = arr + 6 * z, cy = y0 + m / 2, tw = Math.max(mide('A', 600, 29 * z, 1, T), mide('A', 600, f2, 0, nom || '')) + 56 * z, tx = Math.max(2 * z, Math.min(w - tw - 2 * z, fx - tw / 2));
  const l = await cuadros(w, h, 1, anima, (g, t) => {
    const a = tramo(t, .05, .3), ab = sale(a); if (a > 0) { g.save(); g.beginPath(); g.rect(fx - (fx - tx + 4 * z) * ab, 0, (tw + 8 * z) * ab, 74 * z); g.clip(); marcoA(g, tx, 3 * z, tw, 66 * z, z, fa); g.textAlign = 'center'; const c = tx + tw / 2; letra(g, 'A', 600, 29 * z, 1); g.fillStyle = '#f3dd9c'; pon(g, fa, z, T, c, 34 * z); letra(g, 'A', 600, f2, 0); g.fillStyle = '#dfe9e3'; pon(g, fa, z, nom || '', c, 56 * z); g.restore(); }
    const v = tramo(t, .3, .62); if (v > 0) { g.save(); g.globalAlpha = v; const s = 1 + (1 - sale(v)) * 1.3, r = m / 2 * s; g.shadowColor = '#ffe08a'; g.shadowBlur = 16 * z; g.lineWidth = 4 * z; g.strokeStyle = lineal(g, fx - r, cy - r, fx + r, cy + r, '#fff8dc', '#c79a3f'); g.strokeRect(fx - r, cy - r, r * 2, r * 2); g.shadowBlur = 0; g.fillStyle = 'rgba(255,226,140,.26)'; g.fillRect(fx - r, cy - r, r * 2, r * 2); g.restore(); }
    const o = tramo(t, .6, 1); if (o > 0 && o < 1) { const r = m / 2 * (1 + sale(o) * .5); g.save(); g.globalAlpha = 1 - o; g.lineWidth = 3 * z; g.strokeStyle = '#ffeeb4'; g.strokeRect(fx - r, cy - r, r * 2, r * 2); g.restore(); }
    const d = rebota(tramo(t, .42, .8)); if (d > 0) { const y = y0 - 10 * z - (1 - d) * 26 * z; g.save(); g.globalAlpha = Math.min(1, d); g.shadowColor = '#000'; g.shadowBlur = 5 * z; g.beginPath(); for (const [i, j] of [[-8, -32], [8, -32], [8, -17], [19, -17], [0, 0], [-19, -17], [-8, -17]]) g.lineTo(fx + i * z, y + j * z); g.closePath(); g.fillStyle = lineal(g, fx, y - 32 * z, fx, y, '#fff3c4', '#c8963a'); g.fill(); g.shadowBlur = 0; g.lineWidth = 1.2 * z; g.strokeStyle = '#4a3512'; g.stroke(); g.restore(); }
  });
  return {x: Math.round(b.x - w / 2), y: Math.round(b.y - m / 2 - y0), ms: Math.round(1000 / FPS), q: l};
}
/* Competitivo: una franja con la habilidad, y una flecha amarilla hacia su botón */
async function nivelB({q, nom, img, b, z, anima, fa}) {
  const k = 'QWER'.indexOf(q), T = 'Sube ' + q, im = await foto(img), an = Math.max(mide('B', 700, 40 * z, 1, T), mide('B', 600, 16 * z, 0, nom || '')) + 190 * z, w = Math.max(an + 8 * z, b.p * 4 + 60 * z), al = 88 * z, h = al + 34 * z, cx = w / 2, fx = cx + (k - 1.5) * b.p, x = cx - an / 2, d = 20 * z;
  const l = await cuadros(w, h, .8, anima, (g, t) => {
    const v = sale(tramo(t, 0, .4)); g.save(); g.beginPath(); g.rect(x, 0, an * v, al); g.clip(); g.save(); g.globalAlpha = fa; g.fillStyle = '#0c0e12'; inclinado(g, x, 0, an, al, d); g.fill(); g.restore();
    g.save(); inclinado(g, x, 0, 124 * z, al, d); g.clip(); g.fillStyle = '#ffe14d'; g.fillRect(x, 0, 124 * z, al); if (im) { const s = (1 + (1 - sale(tramo(t, .1, .6))) * .6) * 124 * z; g.drawImage(im, x + 62 * z - s / 2, al / 2 - s / 2, s, s); } g.restore();
    g.fillStyle = '#ffe14d'; inclinado(g, x + 116 * z, 0, 28 * z, al, d); g.fill(); g.textAlign = 'left'; letra(g, 'B', 700, 40 * z, 1); g.fillStyle = '#fff'; pon(g, fa, z, T, x + 152 * z, 46 * z); letra(g, 'B', 600, 16 * z, 0); g.fillStyle = '#d5dae2'; pon(g, fa, z, nom || '', x + 150 * z, 70 * z); g.restore();
    const o = tramo(t, .45, .9); if (o > 0 && o < 1) { g.save(); inclinado(g, x, 0, an, al, d); g.clip(); const y = x + an * 1.3 * o - 60 * z; g.fillStyle = 'rgba(255,255,255,.5)'; inclinado(g, y, 0, 46 * z, al, d); g.fill(); g.restore(); }
    const f = rebota(tramo(t, .4, .8)); if (f > 0) { const y = h - 3 * z - (1 - f) * 14 * z; g.save(); g.globalAlpha = Math.min(1, f); g.shadowColor = '#000'; g.shadowBlur = 5 * z; g.fillStyle = '#ffe14d'; g.beginPath(); g.moveTo(fx - 16 * z, y - 21 * z); g.lineTo(fx + 16 * z, y - 21 * z); g.lineTo(fx, y); g.closePath(); g.fill(); g.restore(); }
  });
  return {x: Math.round(b.x - w / 2), y: Math.round(b.y - b.p / 2 - h), ms: Math.round(1000 / FPS), q: l};
}
/* aviso corto: c = su centro. ico = {u, x, n}: imagen y, si viene de una tira, qué cuadro es */
export async function aviso({t, s, ico, c, z, anima, e: est = 'C', fa = 1}) {
  if (est !== 'C') return avisoE({t, s, ico, c, z, anima, e: est, fa});
  const f1 = 21 * z, f2 = 15.5 * z, m = Math.max(medir(`700 ${f1}px ${LETRA}`, t), medir(`500 ${f2}px ${LETRA}`, s)), al = 66 * z, izq = 88 * z, an = izq + m + 32 * z, ma = 16 * z, w = an + ma * 2, h = al + ma * 2, im = await foto(ico?.u), tira = im && ico.x !== undefined ? await createImageBitmap(im, ico.x * im.height, 0, im.height, im.height) : im;
  const fo = fondo(an, al, (x, y) => mezcla([51, 38, 127], [15, 12, 53], x * .85 + y * .15));
  const l = await cuadros(w, h, .4, anima, (g, v) => {
    const e = .72 + .28 * rebota(v), a = tramo(v, 0, .45); g.globalAlpha = a; g.translate(w / 2, h / 2); g.scale(e, e); g.translate(-w / 2, -h / 2);
    g.save(); g.globalAlpha = a * fa; g.shadowColor = 'rgba(120,90,230,.75)'; g.shadowBlur = 14 * z; g.fillStyle = '#1f1758'; pildora(g, ma, ma, an, al); if (fa === 1) g.fill(); g.restore(); g.save(); g.globalAlpha = a * fa; pildora(g, ma, ma, an, al); g.clip(); g.drawImage(fo, ma, ma); g.restore(); g.strokeStyle = ORO; g.lineWidth = 1.2 * z; pildora(g, ma, ma, an, al); g.stroke();
    if (tira && ico.x !== undefined) { const r = 36 * z, x = ma + 44 * z, y = h / 2; g.save(); g.fillStyle = ORO; g.shadowColor = ORO; g.shadowBlur = 12 * z; rombo(g, x, y, r); g.fill(); g.restore(); g.fillStyle = '#1b1452'; rombo(g, x, y, r * .91); g.fill(); g.drawImage(tira, x - 18 * z, y - 18 * z, 36 * z, 36 * z); } else gema(g, tira, ma + 44 * z, h / 2, 36 * z);
    g.textAlign = 'left'; g.fillStyle = CLARA; g.font = `700 ${f1}px ${LETRA}`; pon(g, fa, z, t, ma + izq, ma + 29 * z); g.fillStyle = '#f7f3ff'; g.font = `500 ${f2}px ${LETRA}`; pon(g, fa, z, s, ma + izq, ma + 50 * z);
  });
  return {x: Math.round(c[0] - w / 2), y: Math.round(c[1] - h / 2), ms: Math.round(1000 / FPS), q: l};
}
async function avisoE({t, s, ico, c, z, anima, e, fa}) {
  const A = e === 'A', f1 = (A ? 23 : 28) * z, m = Math.max(mide(e, 700, f1, 1, t), mide(e, 600, 15.5 * z, 0, s)), al = 66 * z, izq = (A ? 80 : 104) * z, an = izq + m + (A ? 26 : 36) * z, ma = 6 * z, w = an + ma * 2, h = al + ma * 2, {im, tira} = await pieza(ico), d = 18 * z;
  const l = await cuadros(w, h, .4, anima, (g, v) => {
    const q = sale(v), y = ma; g.beginPath(); if (A) g.rect(w / 2 - w / 2 * q, 0, w * q, h); else g.rect(0, 0, w * q, h); g.clip();
    if (A) { marcoA(g, ma, y, an, al, z, fa); const x = ma + 13 * z, r = 44 * z; g.fillStyle = '#041314'; g.fillRect(x, y + 11 * z, r, r); if (im) g.drawImage(im, x + (tira ? 5 * z : 0), y + (tira ? 16 : 11) * z, r - (tira ? 10 * z : 0), r - (tira ? 10 * z : 0)); g.strokeStyle = '#d9b25f'; g.lineWidth = 2 * z; g.strokeRect(x, y + 11 * z, r, r); }
    else { g.save(); g.globalAlpha = fa; g.fillStyle = '#0c0e12'; inclinado(g, ma, y, an, al, d); g.fill(); g.restore(); g.fillStyle = tira ? '#1f5bff' : '#ffe14d'; inclinado(g, ma, y, 92 * z, al, d); g.fill(); if (im) g.drawImage(im, ma + 23 * z, y + 10 * z, 46 * z, 46 * z); }
    g.textAlign = 'left'; letra(g, e, 700, f1, 1); g.fillStyle = A ? '#f3dd9c' : '#fff'; pon(g, fa, z, t, ma + izq, y + 30 * z); letra(g, e, 600, 15.5 * z, 0); g.fillStyle = A ? '#e8efe9' : '#d5dae2'; pon(g, fa, z, s, ma + izq, y + 51 * z);
  });
  return {x: Math.round(c[0] - w / 2), y: Math.round(c[1] - h / 2), ms: Math.round(1000 / FPS), q: l};
}
/* tarjeta de CS: d = {m, v, n, k, w} */
async function tarjetaE({d, c, z, e, fa}) {
  const A = e === 'A', h = 50 * z, f1 = (A ? 29 : 36) * z, f2 = (A ? 17 : 21) * z, f3 = 12.5 * z, a1 = mide(e, 700, f1, 1, d.m), t2 = d.v ? '/ ' + d.v : '', a2 = t2 ? mide(e, 700, f2, 1, t2) : 0, a3 = Math.max(mide(e, 600, f3, 0, 'CS/min'), mide(e, 600, f3, 0, d.n)), x1 = 15 * z, x2 = x1 + a1 + 6 * z, x3 = x2 + a2 + (t2 ? 12 : 4) * z, w = x3 + a3 + 18 * z, col = {b: A ? '#4fd6a8' : '#2be08d', m: A ? '#ff8a80' : '#ff7684', n: '#ffd58a'}[d.k] || '#fff';
  const l = await cuadros(w + 4 * z, h + 4 * z, 0, false, g => {
    g.translate(2 * z, 2 * z); if (A) marcoA(g, 0, 0, w, h, z, fa); else { g.save(); g.globalAlpha = fa; g.fillStyle = '#0c0e12'; g.fillRect(0, 0, w, h); g.restore(); g.fillStyle = col; g.fillRect(w - 6 * z, 0, 6 * z, h); }
    if (d.v) { const bw = w - x1 - 15 * z, by = h - 9 * z; g.fillStyle = A ? '#020a0a' : '#3d434c'; g.fillRect(x1, by, bw, 3 * z); g.fillStyle = col; g.fillRect(x1, by, bw * d.w, 3 * z); }
    const y = (d.v ? 32 : 36) * z; letra(g, e, 700, f1, 1); g.fillStyle = col; pon(g, fa, z, d.m, x1, y); if (t2) { letra(g, e, 700, f2, 1); g.fillStyle = A ? '#f3dd9c' : '#fff'; pon(g, fa, z, t2, x2, y); } letra(g, e, 600, f3, 0); g.fillStyle = A ? '#b3c6c1' : '#bcc2cc'; pon(g, fa, z, 'CS/min', x3, y - 13 * z); g.fillStyle = '#fff'; pon(g, fa, z, d.n, x3, y + 2 * z);
  });
  return {x: Math.round(c[0] - w / 2 - 2 * z), y: Math.round(c[1] - h / 2 - 2 * z), ms: 0, q: l};
}
export async function tarjeta({d, c, z, e = 'C', fa = 1}) {
  if (e !== 'C') return tarjetaE({d, c, z, e, fa});
  const h = 50 * z, f1 = 27 * z, f2 = 16 * z, f3 = 12.5 * z, F = (p, s) => `${p} ${s}px ${LETRA}`, a1 = medir(F(700, f1), d.m), t2 = d.v ? '/ ' + d.v : '', a2 = t2 ? medir(F(700, f2), t2) : 0, a3 = Math.max(medir(F(600, f3), 'CS/min'), medir(F(600, f3), d.n)), x1 = 22 * z, x2 = x1 + a1 + 6 * z, x3 = x2 + a2 + (t2 ? 13 : 5) * z, w = x3 + a3 + 22 * z, col = {b: '#5fe6c0', m: '#ff9db0', n: '#ffd58a'}[d.k] || '#f7f3ff';
  const fo = fondo(w, h, (x, y) => mezcla([43, 32, 112], [15, 12, 53], x * .8 + y * .2, 245));
  const l = await cuadros(w + 2, h + 2, 0, false, g => {
    g.translate(1, 1); g.save(); g.globalAlpha = fa; pildora(g, 0, 0, w, h); g.clip(); g.drawImage(fo, 0, 0); g.restore(); pildora(g, 0, 0, w, h); g.strokeStyle = ORO; g.lineWidth = 1.2 * z; g.stroke();
    if (d.v) { const b0 = x1, bw = w - x1 * 2, by = h - 8 * z; g.fillStyle = '#38306e'; g.fillRect(b0, by, bw, 2.5 * z); g.fillStyle = col; g.fillRect(b0, by, bw * d.w, 2.5 * z); g.fillStyle = '#fff'; rombo(g, b0 + bw * d.w, by + 1.2 * z, 4 * z); g.fill(); }
    const y = d.v ? 30 * z : 34 * z; g.fillStyle = col; g.font = F(700, f1); pon(g, fa, z, d.m, x1, y); if (t2) { g.fillStyle = ORO; g.font = F(700, f2); pon(g, fa, z, t2, x2, y); } g.font = F(600, f3); g.fillStyle = '#b9b4e2'; pon(g, fa, z, 'CS/min', x3, y - 12 * z); g.fillStyle = '#f7f3ff'; pon(g, fa, z, d.n, x3, y + 3 * z);
  });
  return {x: Math.round(c[0] - w / 2), y: Math.round(c[1] - h / 2), ms: 0, q: l};
}

/* los puntos para centinelas sobre el minimapa, que mide s y empieza en x, y. Estrella dorada: Luxfeérica. Rombo claro: buen punto de control */
export async function vision({l, x, y, s, e = 'C'}) {
  const [cf, cc, cs] = {A: ['#ffdf8c', '#a5fff0', '#5fe0d0'], B: ['#ffe14d', '#ffffff', '#ffffff']}[e] || ['#ffdc86', '#f1ecff', '#b9a8ff'], u = s / 100, q = await cuadros(s, s, 0, false, g => {
    g.lineJoin = 'round';
    for (const p of l) {
      const a = p.x * s, b = p.y * s; g.save(); g.shadowColor = p.f ? ORO : cs; g.shadowBlur = 2.4 * u;
      if (p.f) { g.beginPath(); for (let i = 0; i < 8; i++) { const n = i * Math.PI / 4 - Math.PI / 2, r = (i % 2 ? 1.7 : 4.2) * u; g.lineTo(a + Math.cos(n) * r, b + Math.sin(n) * r); } g.closePath(); } else rombo(g, a, b, 2.5 * u);
      g.strokeStyle = '#0b0a2a'; g.lineWidth = 1.5 * u; g.stroke(); g.fillStyle = p.f ? cf : cc; g.fill(); g.restore();
    }
  });
  return {x, y, ms: 0, q};
}

/* los sonidos se hacen aquí mismo, nota por nota: no salen de LoL ni de ningún otro lado. Cada nota: [tono, cuándo empieza, cuánto dura, voz, fuerza]
   s = suave, c = campana, u = cuerno, z = zumbido */
const NOTAS = {
  n: [[659.3, 0, .5, 's'], [987.8, .09, .5, 's']], ao: [[784, 0, .45, 's'], [1174.7, .07, .5, 's']],
  dr: [[146.8, 0, .4, 'u'], [220, .22, .4, 'u'], [293.7, .44, .85, 'u']],
  la: [[330, 0, .1, 'z'], [392, .12, .1, 'z'], [330, .24, .1, 'z'], [494, .36, .3, 'z']],
  he: [[196, 0, .8, 'c'], [196, .42, .8, 'c'], [293.7, .84, .8, 'c'], [146.8, .84, .8, 'u', .5]],
  ba: [[110, 0, .75, 'u'], [116.5, 0, .75, 'u', .7], [98, .6, 1, 'u'], [73.4, .6, 1, 'u'], [196, .6, .9, 'u', .4]],
  an: [[146.8, 0, 1.5, 'u'], [220, .16, 1.35, 'u', .8], [293.7, .32, 1.2, 'u', .8], [587.3, .5, 1.1, 'c', .7], [880, .7, .9, 'c', .6]],
  as: [[523.3, 0, .7, 'c'], [659.3, .13, .7, 'c'], [784, .26, .7, 'c'], [1046.5, .39, .95, 'c']],
  ai: [[261.6, 0, .22, 'u'], [392, .18, .5, 'u']], av: [[1318.5, 0, .5, 's'], [1318.5, .3, .5, 's', .45], [1318.5, .6, .5, 's', .2]],
  ab: [[587.3, 0, .5, 'c'], [440, .16, .5, 'c'], [293.7, .32, .8, 'c']], ar: [[466.2, 0, .13, 'u'], [466.2, .17, .13, 'u'], [622.3, .34, .5, 'u']], ac: [[880, 0, .3, 's'], [880, .16, .35, 's']]};
const ARMO = {s: [[1, 1]], c: [[1, 1], [2.76, .32], [5.4, .12]], u: [[1, 1], [2, .6], [3, .42], [4, .26], [5, .15], [6, .08]], z: [[1, 1], [2, .5], [3, .5], [5, .3]]};
/* k: qué sonido; vol: 1 bajo, 2 medio, 3 alto; bajo: la mitad de fuerte, para el primer aviso. Devuelve un WAV en base64 */
export function sonido(k, vol = 2, bajo = 0) {
  const R = 22050, N = NOTAS[k] || NOTAS.n, n = Math.round(R * Math.min(1.8, Math.max(...N.map(q => q[1] + q[2])) + .05)), v = new Float32Array(n), b = new DataView(new ArrayBuffer(44 + n * 2)), s = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt()));
  for (const [f, de, du, voz, fu = 1] of N) for (let i = Math.floor(de * R), i0 = i; i < Math.min(n, (de + du) * R); i++) {
    const t = (i - i0) / R, sube = voz === 'u' ? .045 : .006, en = Math.min(1, t / sube) * Math.min(1, (du - t) / .05) * (voz === 'u' ? Math.exp(-t * 1.6 / du) : voz === 'z' ? 1 : Math.exp(-t * (voz === 'c' ? 4.5 : 8)));
    let y = 0; for (const [m, a] of ARMO[voz]) y += a * Math.sin(2 * Math.PI * f * m * t) * (voz === 'c' ? Math.exp(-t * (m - 1) * 2) : 1); v[i] += y * en * fu * (voz === 'z' ? .6 + .4 * Math.sin(2 * Math.PI * 38 * t) : 1);
  }
  const mas = v.reduce((a, y) => Math.max(a, Math.abs(y)), .001), g = [0, .09, .18, .34][vol] * (bajo ? .55 : 1) / mas;
  s(0, 'RIFF'); b.setUint32(4, 36 + n * 2, true); s(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, R, true); b.setUint32(28, R * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); s(36, 'data'); b.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) b.setInt16(44 + i * 2, v[i] * g * 32767, true);
  const u = new Uint8Array(b.buffer); let t = ''; for (let i = 0; i < u.length; i += 8192) t += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(t);
}
