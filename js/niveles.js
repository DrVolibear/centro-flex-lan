// El aviso al subir de nivel: qué habilidad subir, y dónde está su botón. Cada estilo tiene el suyo, y la R de los niveles 6, 11 y 16 trae más.
import {BOT, CLARA, COMETA, LETRA, MONEDA, NEG, NEG2, ORO, ROJ, ROJ2, SUAVE, TEX, TIT, TONO, ajusta, azar, brocha, cabe, caja, cuadros, cuadrosR, curva, engrane, ensoDe, estrella, flor3, fondo, foto, gema, gotas, hexa, inclinado, letra, letras, lineal, mide, mojada, oroR, petalo3, pincel, pon, rebota, rombo, ruido, sale, sitioN, sprite, suave, texto, tramo} from './lienzo.js?v=20261227n';

/* b = {x, y, p}: centro de los cuatro botones de LoL, y lo que hay de uno a otro. z = tamaño. Todo en puntos de la pantalla. esp: es la R de 6, 11 o 16 */
export async function nivel({e = 'C', fa = 1, z, b, ...o}) { await letras(e); z = Math.min(z, 1380 / 640); return ({A: nivelA, B: nivelB, T: nivelT, R: nivelR}[e] || nivelC)({fa, z, b, ...o}); }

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
  const SEG = 1.7, k = 'QWER'.indexOf(q), u = Math.max(2, Math.round(4 * z)), {w, cx} = sitioN(b, z, 480), m = b.p * .9, base = 244 * z, h = base + m + 24 * z, fx = cx + (k - 1.5) * b.p, by = base + m / 2 + 4 * z, y = 130 * z, X = [-150, -50, 50, 150].map(v => cx + v * z), px = X[k], im = await foto(img), F = s => `400 ${s}px "Jersey 15",monospace`, f2 = ajusta(s => `600 ${s}px ${TEX}`, 16 * z, nom || '', 380 * z), [, c1, c2, c3] = TONO[k];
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
    X.forEach((x, i) => { const n0 = .13 + i * .035; if (t < n0 || i === k && t > .84) return; const e = 4.2 * z, s = 13 * e, C = TONO[i], pisa = t < .8 && en >= 0 && SAL[en] === i && t - tS[en] < .06, nace = t < n0 + .035, dy = (pisa ? 4 : 0) * z, luz = pisa || nace; if (i === k && t > .78) { /* apretón */ sprite(g, BOT.slice(3), x - s / 2, y - s / 2 + 5 * e, e, {1: C[0], 2: '#fff', 3: '#fff', 4: C[2]}); return; } sprite(g, BOT, x - s / 2, y - s / 2 + dy, e, {1: C[0], 2: luz ? '#fff' : C[1], 3: luz ? '#fff' : C[2], 4: C[3]}); if (!nace) texto(g, F(34 * z), 'QWER'[i], x + z, y + 9 * z + dy, '#0b0d22'); });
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
    if (t > .86) { const T = 'Sube ' + q, f = F(50 * z), g0 = new OffscreenCanvas(1, 1).getContext('2d'); g0.font = f; const tot = g0.measureText(T).width; g.save(); g.font = f; g.textAlign = 'left'; [...T].forEach((c, i) => { const q0 = t - .86 - i * .035; if (q0 < 0 || c === ' ') return; const dy = [-9, -6, 6, -3, 0][Math.min(4, Math.floor(q0 / .034))] * z, x = cx - tot / 2 + g0.measureText(T.slice(0, i)).width, col = fin || q0 > .55 ? '#ffe04a' : ['#fff', '#ffe04a', '#ff5c86', '#46d3ff'][(Math.floor(q0 / .06) + i) % 4]; g.fillStyle = '#0b0d22'; for (const [a, d] of [[-3, 0], [3, 0], [0, -3], [0, 3], [3, 3], [5, 5]]) g.fillText(c, x + a * z, 42 * z + dy + d * z); g.fillStyle = col; g.fillText(c, x, 42 * z + dy); }); g.restore(); if (t > 1.06) texto(g, `600 ${f2}px ${TEX}`, nom || '', cx, 64 * z, '#fff', 6 * z, '#0b0d22'); }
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
  const A = azar(77), COL = ['#ffe04a', '#ff5c86', '#46d3ff', '#7dff78', '#fff'], u = v => Math.round(v / (2 * z)) * 2 * z, V = Array.from({length: 46}, (_, i) => ({x: cx + (A() - .5) * (w + 40 * z), y: -(44 + A() * 90) * z, v: (150 + A() * 150) * z, i: 1.22 + A() * .3, c: COL[i % 5], t: (5 + Math.floor(A() * 3) * 2) * z})), T = '¡Power up!', f = `400 ${46 * z}px ${TIT.R}`;
  return {mx: 28 * z, ma: 46 * z, seg: 2.25, capa(g, s, fin) {
    g.imageSmoothingEnabled = false;
    if (s > 1.22) { const q = s - 1.22, c = fin || q > .8 ? '#ffe04a' : COL[Math.floor(q / .07) % 5]; marcoP(g, px, y, (q < .05 ? 150 : q < .1 ? 132 : 124) * z, c, 6);
      for (const [vx, i] of [[-120, 0], [-38, .05], [44, .1], [128, .15]]) { const k = q - i; if (k <= 0 || k > .86) continue; const X = px + vx * k * z, Y = y - 50 * z + (-330 * k + 520 * k * k) * z, e = 3 * z, gi = Math.floor(k / .06) % 4; g.save(); g.translate(u(X), 0); g.scale([1, .6, .2, .6][gi], 1); sprite(g, MONEDA, -4 * e, u(Y) - 4 * e, e, {1: '#0b0d22', 2: '#ffc928', 3: '#fff3a8', 4: '#c47f0a', 5: '#e09a12'}); g.restore(); }
      if (!fin) for (const p of V) { const k = s - p.i; if (k <= 0) continue; const Y = p.y + p.v * k + 110 * z * k * k; if (Y > h || s > 2.12 && (p.x / z | 0) % 2) continue; const X = u(p.x + Math.sin(k * 9 + p.x) * 7 * z), a = Math.floor(k / .08) % 2; g.fillStyle = '#0b0d22'; g.fillRect(X - 1.5 * z, u(Y) - 1.5 * z, p.t + 3 * z, p.t * (a ? .5 : 1) + 3 * z); g.fillStyle = p.c; g.fillRect(X, u(Y), p.t, p.t * (a ? .5 : 1)); }
      g.font = f; g.textAlign = 'left'; const an = g.measureText(T).width; [...T].forEach((c, i) => { const k = q - i * .028; if (k < 0 || c === ' ') return; const dy = [14, 6, -8, -4, 0][Math.min(4, Math.floor(k / .034))] * z, X = cx - an / 2 + g.measureText(T.slice(0, i)).width, col = fin || q > .8 ? '#ff5c86' : COL[(Math.floor(q / .07) + i) % 5]; g.fillStyle = '#0b0d22'; for (const [a, b] of [[-3, 0], [3, 0], [0, -3], [0, 3], [3, 3], [5, 5]]) g.fillText(c, X + a * z, -8 * z + dy + b * z); g.fillStyle = col; g.fillText(c, X, -8 * z + dy); }); }
  }};
}
