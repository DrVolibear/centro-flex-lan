// Los sonidos de los avisos. Los de GRAB son grabaciones libres (CC0) mezcladas, en son/ (de dónde sale cada una: son/FUENTES.md). Si una no carga, suena la versión hecha aquí con ondas y ruido. Ninguno sale de LoL.
import {SON8, hace8} from './sonidos8.js?v=20261227u';
const R = 32000, TAU = Math.PI * 2;
/* valor en el momento p (de 0 a 1) de una lista de puntos repartidos por igual */
const en = (l, p) => { if (!Array.isArray(l)) return l; const x = Math.min(.9999, Math.max(0, p)) * (l.length - 1), i = x | 0; return l[i] + (l[i + 1] - l[i]) * (x - i); };
/* ruido siempre igual para el mismo sonido */
const dado = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 2147483648 - 1; };
/* una capa: a empieza, d dura, g fuerza, o onda (seno, sierra o ruido), f tono, at subida en segundos, k qué tan rápido se apaga, forma: dibuja la fuerza,
   tem [veces por segundo, cuánto] tiembla, ron ronquido, fi [[tipo, tono, estrechez, fuerza]] filtros a la vez: b banda, l graves, h agudos, sat aprieta */
function capa(v, z, {a = 0, d, g = 1, o = 'seno', f = 440, at = .004, k = 0, forma, tem, ron = 0, fi, sat = 0}) {
  const n = Math.round(d * R), i0 = Math.round(a * R), m = fi ? fi.map(() => [0, 0]) : null; let fa = 0, rl = 0;
  for (let i = 0; i < n && i0 + i < v.length; i++) {
    const t = i / R, p = i / n, r = o === 'ruido' || ron ? z() : 0; if (ron) rl += (r - rl) * .004;
    const h = en(f, p) * (1 + (ron ? rl * ron * 4 : 0)); fa += h / R; if (fa > 1) fa -= fa | 0;
    let y = o === 'ruido' ? r : o === 'sierra' ? 2 * fa - 1 : Math.sin(TAU * fa);
    if (fi) { let s = 0; for (let j = 0; j < fi.length; j++) { const [q, c, e, w = 1] = fi[j], u = m[j], G = Math.tan(Math.PI * Math.min(.46, en(c, p) / R)), K = 1 / e, D = 1 / (1 + G * (G + K)), v3 = y - u[1], v1 = D * (u[0] + G * v3), v2 = u[1] + G * v1; u[0] = 2 * v1 - u[0]; u[1] = 2 * v2 - u[1]; s += w * (q === 'b' ? v1 * K : q === 'l' ? v2 : y - K * v1 - v2); } y = s; }
    if (sat) y = Math.tanh(y * sat); if (tem) y *= 1 - tem[1] * (.5 + .5 * Math.sin(TAU * tem[0] * t)); if (ron) y *= 1 + rl * ron * 12;
    v[i0 + i] += y * g * Math.min(1, t / at) * Math.min(1, (d - t) / .03) * (k ? Math.exp(-t * k) : 1) * (forma ? en(forma, p) : 1);
  }
}
/* metal chico: una moneda. Sus tonos no son notas, por eso suena a metal */
const moneda = (v, z, a, f, g = 1, k = 9) => { for (const [m, w, q] of [[1, 1, 1], [1.51, .7, 1.3], [2.13, .55, 1.8], [2.87, .3, 2.6]]) capa(v, z, {a, d: .55, f: f * m, g: g * w, k: k * q, at: .001}); capa(v, z, {a, d: .02, o: 'ruido', g: g * .9, k: 160, at: .0005, fi: [['h', 5000, .8]]}); };
const golpe = (v, z, a, f, g = 1, d = .4) => { capa(v, z, {a, d, f: [f * 2.6, f * 1.15, f, f * .9], g: g * .65, k: 7, at: .002}); capa(v, z, {a, d: .13, o: 'ruido', g: g * 1.5, k: 26, at: .001, fi: [['b', 420, 1.3, 1.3], ['b', 1150, 1.5, .55]]}); capa(v, z, {a, d: .14, f: [f * 7, f * 3.4, f * 3], g: g * .5, k: 24, at: .001}); };
const campana = (v, z, a, f, g = 1, d = .9, k = 4.5) => { for (const [m, w, q] of [[1, 1, 1], [2.01, .45, 1.6], [3.02, .2, 2.4], [5.4, .1, 4]]) capa(v, z, {a, d, f: f * m, g: g * w, k: k * q}); };
/* una garganta: cuerdas ásperas y aire, con la boca que se abre y se cierra */
const rugido = (v, z, a, d, f, boca, g = 1, forma = [0, .8, 1, .9, .6, 0]) => {
  const B = q => boca.map(x => x * q);
  capa(v, z, {a, d, o: 'sierra', f, g, ron: .7, forma, sat: 3, at: .03, tem: [31, .5], fi: [['b', B(1), 3.5, 2.6], ['b', B(2.3), 5, 1.9], ['b', B(4.2), 6, 1], ['l', 200, .8, .35]]});
  capa(v, z, {a, d, o: 'sierra', f: f.map(x => x * .507), g: g * .6, ron: 1.4, forma, sat: 2, at: .03, fi: [['b', B(.8), 2.5, 1.5]]});
  capa(v, z, {a, d, o: 'ruido', g: g * .3, forma, at: .04, tem: [27, .6], fi: [['b', B(1.6), 2.4, 1], ['b', B(4.4), 3, .5]]});
};
const aleteo = (v, z, a, g = 1) => capa(v, z, {a, d: .26, o: 'ruido', g, forma: [0, 1, .35, 0], at: .02, fi: [['b', [260, 680, 200], 2.2, 2], ['l', 230, .9, .8]]});
/* [cuánto dura, cómo se hace, cuánto eco] */
const SON = {
  // ya te alcanza: caen monedas en la bolsa y tintinea la última
  ao: [1.05, (v, z) => { moneda(v, z, 0, 2350, .7, 14); moneda(v, z, .085, 2790, .75, 13); moneda(v, z, .15, 2210, .6, 15); moneda(v, z, .235, 3130, 1, 6); capa(v, z, {a: .02, d: .22, o: 'ruido', g: .25, k: 14, fi: [['b', 1500, 1.2]]}); }, .1],
  // tus CS: espadazo al súbdito y su moneda
  ac: [.75, (v, z) => { capa(v, z, {d: .13, o: 'ruido', g: .55, forma: [0, .5, 1, .1], fi: [['b', [900, 3800, 1700], 1.6, 1.2]]}); golpe(v, z, .11, 140, 1.1, .2); capa(v, z, {a: .11, d: .06, o: 'ruido', g: .9, k: 45, fi: [['b', 1300, 1]]}); moneda(v, z, .21, 2640, .55, 10); }, .06],
  // dragón: dos aletazos y un rugido
  dr: [1.75, (v, z) => { aleteo(v, z, 0, 1.3); aleteo(v, z, .27, 1.5); rugido(v, z, .5, 1.2, [105, 150, 142, 118, 84], [330, 620, 700, 540, 300], 1); }, .3],
  // Dragón Anciano: retumba, ruge más grave y largo, y queda el fuego
  an: [2.05, (v, z) => { golpe(v, z, 0, 48, .9, .9); rugido(v, z, .16, 1.75, [70, 104, 110, 98, 80, 56], [260, 480, 610, 560, 420, 230], 1.1, [0, .7, 1, 1, .8, .4, 0]); capa(v, z, {a: .3, d: 1.7, o: 'ruido', g: .32, forma: [0, .5, 1, .8, .3, 0], fi: [['b', [500, 1100, 800, 500], .9, .9]]}); for (let i = 0; i < 26; i++) capa(v, z, {a: .7 + i * .049 + z() * .02, d: .02, o: 'ruido', g: .5 + z() * .3, k: 150, at: .0005, fi: [['b', 2600 + z() * 1300, 2, 2]]}); }, .35],
  // larvas: patitas que corren y chillidos de bicho
  la: [1.15, (v, z) => { for (let i = 0; i < 17; i++) capa(v, z, {a: .01 + i * .058 + z() * .011, d: .022, o: 'ruido', g: .75 + z() * .25, k: 130, at: .0006, fi: [['b', 2100 + z() * 700, 4, 2.4]]}); for (const [a, f, d, g] of [[.12, 1050, .17, .5], [.4, 1320, .15, .5], [.64, 1180, .36, .75]]) capa(v, z, {a, d, o: 'sierra', f: [f, f * 1.5, f * 1.25, f * .8], g, forma: [0, 1, .8, 0], tem: [62, .8], fi: [['b', [f * 1.6, f * 2.4, f * 1.5], 3, 1.5]]}); }, .12],
  // Heraldo: embiste. Pasos que aceleran y el choque contra la torre
  he: [1.7, (v, z) => { for (const [a, g] of [[0, .65], [.27, .75], [.49, .85], [.66, .95], [.79, 1]]) golpe(v, z, a, 66, g, .22); capa(v, z, {a: .3, d: .64, o: 'sierra', f: [58, 74, 120], g: .5, ron: 1, forma: [0, .4, 1, .3], sat: 2, fi: [['b', [240, 380, 760], 2, 1.4]]}); golpe(v, z, .94, 50, 1.9, .7); capa(v, z, {a: .94, d: .6, o: 'ruido', g: 1.3, k: 7, at: .001, fi: [['l', [3200, 900, 400], .8, 1]]}); for (let i = 0; i < 9; i++) capa(v, z, {a: 1.05 + i * .058 + z() * .02, d: .05, o: 'ruido', g: .6 - i * .05, k: 60, at: .001, fi: [['b', 700 + z() * 380, 3, 2]]}); }, .25],
  // Barón: tiembla el suelo, sale el gusano y escupe ácido
  ba: [2.1, (v, z) => { capa(v, z, {d: 1, o: 'ruido', g: 1.5, forma: [0, .6, 1, .3], tem: [13, .6], fi: [['l', [110, 220, 150], 1.2, 1.5]]}); rugido(v, z, .3, 1.35, [48, 62, 88, 80, 46], [190, 300, 470, 400, 200], 1.25); capa(v, z, {a: .5, d: 1, f: [310, 420, 350, 210], g: .28, forma: [0, 1, .7, 0], tem: [19, .7], ron: .8}); capa(v, z, {a: 1.35, d: .7, o: 'ruido', g: .6, forma: [0, 1, .5, .2, 0], fi: [['h', [3600, 5200, 4200], .8, .7]]}); }, .28],
  // punto de alma: un soplo que sube, voces y cristales
  as: [1.9, (v, z) => { capa(v, z, {d: .8, o: 'ruido', g: .55, forma: [0, .4, 1, 0], fi: [['b', [350, 900, 2600], 2.5, 1.5]]}); for (const [f, g] of [[220, .5], [277.2, .4], [329.6, .4], [440, .3]]) for (const q of [.996, 1.005]) capa(v, z, {a: .3, d: 1.5, o: 'sierra', f: f * q, g: g * .6, forma: [0, .7, 1, .7, 0], at: .1, fi: [['b', 700, 5, 1.4], ['b', 1150, 7, .9], ['b', 2700, 8, .3]]}); [1318.5, 1760, 2217.5, 2637].forEach((f, i) => campana(v, z, .62 + i * .1, f, .22, .9, 4)); }, .4],
  // inhibidor o torre del nexo: el cristal se carga, encaja y brilla
  ai: [1.45, (v, z) => { for (const [m, g] of [[1, .8], [1.5, .45], [2.01, .35]]) capa(v, z, {d: .8, o: 'sierra', f: [92 * m, 130 * m, 330 * m], g: g * .6, forma: [.05, .4, 1, .7], tem: [23, .4], fi: [['l', [300, 900, 3200], 1.6, 1]]}); golpe(v, z, .8, 95, 1.2, .3); capa(v, z, {a: .8, d: .05, o: 'ruido', g: .9, k: 60, at: .0005, fi: [['b', 2300, 2, 1.6]]}); campana(v, z, .81, 1244.5, .5, .62, 5); campana(v, z, .81, 1864.7, .3, .62, 6); }, .22],
  // centinelas: se clava en el suelo y se enciende el ojo
  av: [1.15, (v, z) => { capa(v, z, {d: .16, o: 'ruido', g: .5, forma: [0, .4, 1, 0], fi: [['b', [700, 1500, 2600], 1.8, 1]]}); golpe(v, z, .15, 118, 1.2, .2); capa(v, z, {a: .15, d: .05, f: 610, g: .6, k: 50}); capa(v, z, {a: .3, d: .8, f: [590, 1174.7, 1174.7, 1174.7, 1174.7, 1174.7], g: .5, k: 3.6, at: .02, tem: [9, .5]}); capa(v, z, {a: .34, d: .75, f: 1762, g: .22, k: 4, at: .02, tem: [9, .5]}); }, .28],
  // volver a base: el remolino que sube, y llegas
  ab: [1.7, (v, z) => { capa(v, z, {d: 1.2, o: 'ruido', g: .8, forma: [0, .35, .7, 1, 0], tem: [7, .55], fi: [['b', [420, 760, 1500, 3400], 4, 1.8]]}); [392, 523.3, 659.3, 784, 1046.5].forEach((f, i) => capa(v, z, {a: .12 + i * .2, d: .5, f: [f, f * 1.015, f], g: .2 + i * .035, k: 4, at: .04})); golpe(v, z, 1.16, 110, .4, .25); campana(v, z, 1.16, 1046.5, .45, .54, 6); capa(v, z, {a: 1.16, d: .35, o: 'ruido', g: .5, k: 11, fi: [['b', [4200, 1500], 1, 1]]}); }, .25],
  // rival muy fuerte: dos tambores de guerra y una espada que se desenvaina
  ar: [1.5, (v, z) => { golpe(v, z, 0, 74, 1.4, .34); golpe(v, z, .27, 74, 1.6, .5); capa(v, z, {a: .5, d: .3, o: 'ruido', g: .8, forma: [0, .5, 1, .5], fi: [['b', [2600, 4300, 7800], 5, 2]]}); for (const [f, g, k] of [[2093, .3, 5], [3170, .42, 5], [4710, .34, 6], [6330, .24, 7], [8240, .14, 9]]) capa(v, z, {a: .72, d: .74, f: [f * .985, f, f], g, k, at: .012, tem: [11, .25]}); }, .2],
  // subir de nivel: sube y destella
  n: [1.15, (v, z) => { [523.3, 659.3, 784].forEach((f, i) => { campana(v, z, i * .085, f, .5, .35, 8); capa(v, z, {a: i * .085, d: .3, o: 'sierra', f, g: .16, k: 7, fi: [['l', 2600, .8]]}); }); for (const f of [1046.5, 1318.5, 1568]) campana(v, z, .27, f, .34, .85, 4.5); capa(v, z, {a: .2, d: .5, o: 'ruido', g: .22, forma: [0, 1, .4, 0], fi: [['h', [4000, 8000], .8, 1]]}); }, .25]};
/* un cuarto con algo de eco, para que no suene seco */
function eco(v, w) {
  const s = new Float32Array(v.length); for (const [d, g] of [[1187, .74], [1423, .72], [1777, .69]]) { const c = new Float32Array(d); let p = 0, lp = 0; for (let i = 0; i < v.length; i++) { const y = c[p]; lp += (y - lp) * .45; c[p] = v[i] + lp * g; if (++p === d) p = 0; s[i] += y / 3; } }
  for (let i = 0; i < v.length; i++) v[i] += s[i] * w;
}
/* todos igual de fuertes al oído: se mide el tramo más fuerte sin contar los graves, que casi no se oyen en parlantes chicos */
function fuerza(v) { const L = R * .15 | 0, q = new Float32Array(v.length); let x = 0, y = 0, s = 0, m = 0; for (let i = 0; i < v.length; i++) { y = .955 * (y + v[i] - x); x = v[i]; q[i] = (y * y) + v[i] * v[i] * .08; s += q[i]; if (i >= L) s -= q[i - L]; if (s > m) m = s; } return Math.sqrt(m / L) || .001; }
/* subir de nivel tiene uno por estilo, y otro más grande para la R (n + estilo + r). Si no cargan, suena el de siempre */
const NIV = [...'CABTR'].flatMap(e => ['n' + e, 'n' + e + 'r']); for (const k of NIV) SON[k] = SON.n;
/* los avisos del estilo Arcade: el mismo aviso con R al final */
for (const k in SON8) SON[k + 'R'] = [SON8[k][0], v => hace8(k, v, R), 0];
const BASE = 'ao ar dr an la he ba as ai av ab ac n'.split(' '), GRAB = [...BASE, ...NIV], VER = 1, hechos = new Map(), cintas = new Map();
/* una grabación, lista en muestras. Si falla se intenta otra vez la próxima */
const cinta = k => { if (!GRAB.includes(k) || typeof OfflineAudioContext === 'undefined') return Promise.resolve(null); if (!cintas.has(k)) cintas.set(k, fetch(new URL(`../son/${k}.mp3?v=${VER}`, import.meta.url)).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => new OfflineAudioContext(1, 1, R).decodeAudioData(b)).then(a => a.getChannelData(0).slice(0, R * 2.3)).catch(() => { cintas.delete(k); return null; })); return cintas.get(k); };
/* las trae antes de que hagan falta, para que el aviso y su sonido salgan juntos. mas: los de subir de nivel del estilo que se usa */
export const prepara = (mas = []) => Promise.all([...BASE, ...mas].map(cinta));
/* k: qué sonido; vol: 1 bajo, 2 medio, 3 alto; bajo: la mitad de fuerte, para el primer aviso. Devuelve una promesa con un WAV en base64; cada uno se arma una sola vez */
export async function sonido(k, vol = 2, bajo = 0) {
  if (!SON[k]) k = 'n'; const id = k + vol + (bajo ? 'b' : ''); if (hechos.has(id)) return hechos.get(id);
  const c = await cinta(k), [d, arma, w] = SON[k], n = c ? c.length : Math.round(R * (d + .1)), v = c ? c.slice() : new Float32Array(n), b = new DataView(new ArrayBuffer(44 + n * 2)), s = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt()));
  if (!c) { arma(v, dado([...k].reduce((a, c) => a * 31 + c.charCodeAt() | 0, 7))); eco(v, w); } const g = [0, .034, .066, .125][vol] * (bajo ? .55 : 1) / fuerza(v), fin = .12 * R;
  s(0, 'RIFF'); b.setUint32(4, 36 + n * 2, true); s(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, R, true); b.setUint32(28, R * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); s(36, 'data'); b.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) b.setInt16(44 + i * 2, Math.tanh(v[i] * g / .9) * .9 * Math.min(1, (n - i) / fin) * 32767, true);
  const u = new Uint8Array(b.buffer); let t = ''; for (let i = 0; i < u.length; i += 8192) t += String.fromCharCode(...u.subarray(i, i + 8192)); t = btoa(t); if (c || !GRAB.includes(k)) hechos.set(id, t); return t;
}
