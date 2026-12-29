// Lo que se dibuja suelto encima del juego: los avisos cortos, la tarjeta de CS y los puntos de visión. El de subir de nivel está en niveles.js.
// Aquí se dibuja cada cuadro y la app solo los va mostrando: así la animación no le cuesta nada al juego, y el diseño se cambia desde la página.
import {CLARA, GEMA, LETRA, MONEDA, NEG, NEG2, ORO, azar, brocha, caja, cuadros, estrella, flor, fondo, foto, gema, gotas, hexa, inclinado, letra, letras, lineal, medir, mezcla, mide, mojada, oroR, pieza, pildora, pon, rebota, rombo, ruido, sale, sprite, suave, tramo} from './lienzo.js?v=20261229c';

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
export async function aviso({l, c, z, anima, e = 'C', fa = 1, abajo = false}) {
  await letras(e); const P = await Promise.all(l.map(a => a && (PIEZA[e] || PIEZA.C)({...a, z, fa}))), hay = P.filter(Boolean), paso = (hay[0].al + 9 * z) * (abajo ? -1 : 1), R = P.map((p, i) => p && {p, n: l[i].nuevo, f: l[i].sale, x: -p.w / 2, y: i * paso - p.h / 2}), Q = R.filter(Boolean);
  const x0 = Math.min(...Q.map(q => q.x)), y0 = Math.min(...Q.map(q => q.y)), w = Math.max(...Q.map(q => q.x + q.p.w)) - x0, h = Math.max(...Q.map(q => q.y + q.p.h)) - y0, seg = Math.max(...Q.map(q => q.n ? q.p.seg : q.f ? .2 : 0));
  const f = await cuadros(w, h, seg, anima && seg > 0, (g, v) => { for (const q of Q) { g.save(); g.translate(q.x - x0, q.y - y0); if (q.f) { if (!q.c) { q.c = new OffscreenCanvas(Math.ceil(q.p.w), Math.ceil(q.p.h)); q.p.pinta(q.c.getContext('2d'), 1); } g.globalAlpha = Math.max(0, 1 - v * seg / .2); g.drawImage(q.c, 0, 0); } else q.p.pinta(g, q.n ? Math.min(1, v * seg / q.p.seg) : 1); g.restore(); } });
  return {x: Math.round(c[0] + x0), y: Math.round(c[1] + y0), ms: f.ms, q: f};
}

/* ---------- tarjeta de CS ---------- d = {m, v, n, k, w}: lo tuyo, la meta, cuántos llevas, bien o mal, y cuánto de la meta */
const TJ = {
  C: {f: [27, 16], x: 22, fin: 22, y: [30, 34], b: '#5fe6c0', m: '#ff9db0', t2: ORO, t3: '#b9b4e2'}, A: {f: [30, 18], x: 17, fin: 19, y: [32, 36], b: '#4fd6a8', m: '#ff8a80', t2: '#f3dd9c', t3: '#b3c6c1'}, B: {f: [36, 21], x: 21, fin: 16, y: [32, 36], b: '#2be08d', m: '#ff7684', t2: '#fff', t3: '#bcc2cc'},
  T: {f: [29, 18], x: 24, fin: 30, y: [32, 36], b: '#a9dc94', m: '#ff9c86', t2: '#f0c07c', t3: '#c9c6b8'}, R: {f: [23, 13], x: 18, fin: 18, y: [32, 37], b: '#6dff6a', m: '#ff6f92', t2: '#ffe04a', t3: '#b9c0ee'}};
export async function tarjeta({d, c, z, e = 'C', fa = 1}) {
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
export async function vision({l, x, y, s, e = 'C'}) {
  const u = s / 100, q = await cuadros(s, s, 0, false, g => { g.lineJoin = 'round'; for (const p of l) { const a = p.x * s, b = p.y * s; g.save();
    if (e === 'C') { g.shadowColor = p.f ? ORO : '#b9a8ff'; g.shadowBlur = 2.4 * u; if (p.f) { g.beginPath(); for (let i = 0; i < 8; i++) { const n = i * Math.PI / 4 - Math.PI / 2, r = (i % 2 ? 1.7 : 4.2) * u; g.lineTo(a + Math.cos(n) * r, b + Math.sin(n) * r); } g.closePath(); } else rombo(g, a, b, 2.5 * u); g.strokeStyle = '#0b0a2a'; g.lineWidth = 1.5 * u; g.stroke(); g.fillStyle = p.f ? '#ffdc86' : '#f1ecff'; g.fill(); }
    else if (e === 'A') { /* cristal en oro / engaste vacío */ const r = (p.f ? 5 : 3.5) * u; g.shadowColor = p.f ? '#35d8d0' : '#000'; g.shadowBlur = 3 * u; hexa(g, a, b, r + .7 * u); g.fillStyle = '#1a1005'; g.fill(); g.shadowBlur = 0; hexa(g, a, b, r); g.fillStyle = oroR(g, a, b, r); g.fill(); hexa(g, a, b, r * .66); g.fillStyle = p.f ? '#23c9c2' : '#062b2e'; g.fill(); if (p.f) { g.fillStyle = '#d6fffc'; g.beginPath(); g.moveTo(a - r * .57, b - r * .33); g.lineTo(a, b - r * .66); g.lineTo(a, b); g.closePath(); g.fill(); } }
    else if (e === 'B') { if (p.f) { /* alfiler de transmisión, la punta en el lugar */ const r = 4 * u, c = b - 6.2 * u; g.beginPath(); g.arc(a, c, r, Math.PI * .82, Math.PI * 2.18); g.lineTo(a, b); g.closePath(); g.lineWidth = 1.6 * u; g.strokeStyle = '#0a0c10'; g.stroke(); g.fillStyle = '#ffe14d'; g.fill(); g.beginPath(); g.arc(a, c, r * .42, 0, 7); g.fillStyle = '#0a0c10'; g.fill(); } else { inclinado(g, a - 3.4 * u, b - 2.6 * u, 6.8 * u, 5.2 * u, 1.8 * u); g.lineWidth = 1.6 * u; g.strokeStyle = '#0a0c10'; g.stroke(); g.fillStyle = '#fff'; g.fill(); } }
    else if (e === 'T') { if (p.f) { g.shadowColor = '#0d1112'; g.shadowBlur = 2 * u; g.beginPath(); g.arc(a, b, 5.4 * u, 0, 7); g.fillStyle = 'rgba(13,17,18,.75)'; g.fill(); g.shadowBlur = 0; flor(g, a, b, 5.6 * u, p.x * 6, '#ffd3cd', '#f28a86'); } else { g.shadowColor = '#0d1112'; g.shadowBlur = 1.6 * u; for (const [c, w] of [['#0d1112', 2.6], ['#f4ecd8', 1.4]]) { g.beginPath(); g.arc(a, b, 2.9 * u, -.9, 4.7); g.lineCap = 'round'; g.lineWidth = w * u; g.strokeStyle = c; g.stroke(); } g.beginPath(); g.arc(a, b, .95 * u, 0, 7); g.fillStyle = '#e2553a'; g.fill(); } }
    else { const v = Math.max(1, Math.round((p.f ? 1.25 : .85) * u)), S = p.f ? MONEDA : GEMA; sprite(g, S, Math.round(a - 4 * v), Math.round(b - 4 * v), v, p.f ? {1: '#0b0d22', 2: '#ffc928', 3: '#fff3a8', 4: '#c47f0a', 5: '#e09a12'} : {1: '#0b0d22', 2: '#2bd0ff', 3: '#d8f8ff', 5: '#0e7fb8'}); }
    g.restore(); } });
  return {x, y, ms: 0, q};
}
export {nivel} from './niveles.js?v=20261229c';
export {sonido, prepara} from './sonidos.js?v=20261229c';
