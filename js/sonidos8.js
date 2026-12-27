// Los avisos del estilo Arcade, como los haría una máquina de 8 bits: dos ondas cuadradas, una triangular y ruido. Se arman aquí, sin grabaciones. Melodías propias.
/* una voz. f: tono, lista de notas que se van tocando (paso = segundos por nota) o [de, a] con liso = 1; w: ancho de la onda cuadrada (.125, .25, .5), 't' triangular o 'r' ruido; k: qué tan rápido se apaga; vib: [veces por segundo, cuánto] */
function voz(v, R, {a = 0, d, f, paso = .06, liso = 0, w = .5, g = 1, k = 0, vib, at = .002}) {
  const n = Math.round(d * R), i0 = Math.round(a * R); let fa = 0, reg = 0x4A35, rn = 1; f = [f].flat();
  for (let i = 0; i < n && i0 + i < v.length; i++) {
    const t = i / R, p = i / n, q = liso ? p * (f.length - 1) : Math.min(f.length - 1, t / paso | 0), j = q | 0; let h = liso ? f[j] + ((f[j + 1] ?? f[j]) - f[j]) * (Math.floor((q - j) * 24) / 24) : f[j];
    if (vib) h *= 1 + vib[1] * (Math.sin(t * vib[0] * 6.283) > 0 ? 1 : -1); if (!h) { fa = 0; continue; }
    fa += h / R; if (fa >= 1) { fa -= fa | 0; if (w === 'r') { const b = (reg ^ reg >> 1) & 1; reg = reg >> 1 | b << 14; rn = reg & 1 ? 1 : -1; } }
    const y = w === 'r' ? rn : w === 't' ? Math.round((fa < .5 ? 4 * fa - 1 : 3 - 4 * fa) * 7.5) / 7.5 : fa < w ? 1 : -1;
    /* la fuerza baja por escalones, como en esas máquinas */
    const e = Math.ceil((k ? Math.exp(-t * k) : 1) * 15) / 15; v[i0 + i] += y * g * e * Math.min(1, t / at) * Math.min(1, (d - t) / .012);
  }
}
const bum = (V, a, g = 1, d = .5, f = 5200) => { V({a, d, w: 'r', f: [f, f * .5, f * .2, f * .08], liso: 1, g, k: 5 / d * .9}); V({a, d: d * .6, w: 't', f: [150, 60, 38], liso: 1, g: g * 1.1, k: 6}); };
const paso = (V, a, g = 1) => { V({a, d: .11, w: 't', f: [190, 70, 45], liso: 1, g: g * 1.2, k: 10}); V({a, d: .05, w: 'r', f: 1800, g: g * .45, k: 30}); };
/* rugido de jefe: ruido grave a tirones y una onda que baja temblando */
const ruge = (V, a, d, f, g = 1) => { V({a, d, w: 'r', f: [f * 14, f * 22, f * 16, f * 7], liso: 1, g: g * .7, vib: [27, .35], k: 1.2}); V({a, d, w: .25, f: [f, f * 1.5, f * 1.25, f * .6], liso: 1, g: g * .5, vib: [21, .09], k: 1}); V({a, d, w: 't', f: [f * .5, f * .75, f * .6, f * .3], liso: 1, g: g * .8, k: .8}); };
/* [cuánto dura, cómo se hace] */
export const SON8 = {
  // ya te alcanza: tres monedas, la última brilla
  ao: [.75, V => { V({d: .06, f: 784, g: .5}); V({a: .07, d: .06, f: 1174.7, g: .5}); V({a: .14, d: .55, f: 1568, w: .25, g: .6, k: 6}); V({a: .17, d: .5, f: 2349.3, w: .125, g: .3, k: 8}); }],
  // tus CS: golpe y punto
  ac: [.42, V => { V({d: .07, w: 'r', f: [6000, 1500], liso: 1, g: .7, k: 25}); V({d: .08, f: [620, 210], liso: 1, g: .5, k: 12}); V({a: .1, d: .3, f: [987.8, 1318.5, 1975.5], paso: .045, w: .25, g: .5, k: 8}); }],
  // dragón: dos aletazos y ruge
  dr: [1.35, V => { for (const a of [0, .2]) V({a, d: .15, w: 'r', f: [900, 3200, 700], liso: 1, g: .7, k: 7}); ruge(V, .42, .85, 130); }],
  // Dragón Anciano: tambor, fanfarria oscura y un rugido más largo
  an: [2.05, V => { bum(V, 0, .8, .45); V({a: .12, d: .6, f: [164.8, 196, 233.1, 329.6], paso: .15, w: .5, g: .4}); V({a: .12, d: .6, f: [82.4, 82.4, 116.5, 82.4], paso: .15, w: 't', g: .9}); ruge(V, .74, 1.25, 88, 1.1); }],
  // larvas: bichitos que corren
  la: [.95, V => { [1320, 1760, 1480, 1980, 1660, 2220, 1480, 1980].forEach((f, i) => V({a: i * .075, d: .05, f: [f, f * 1.35], liso: 1, w: .125, g: .5, k: 9})); V({a: .64, d: .28, f: [1200, 2100, 1500, 900], liso: 1, w: .25, g: .5, vib: [38, .08], k: 4}); for (let i = 0; i < 10; i++) V({a: i * .06, d: .02, w: 'r', f: 9000, g: .3, k: 60}); }],
  // Heraldo: pasos que aceleran y la embestida
  he: [1.55, V => { [0, .24, .43, .57, .67, .75].forEach((a, i) => paso(V, a, .7 + i * .07)); V({a: .3, d: .55, f: [90, 130, 300], liso: 1, w: .25, g: .35}); bum(V, .87, 1.3, .65); V({a: .87, d: .3, f: [420, 90], liso: 1, g: .45, k: 6}); }],
  // Barón: alarma de jefe final y rugido hondo
  ba: [2.1, V => { V({d: .72, f: [233.1, 329.6, 233.1, 329.6, 233.1, 329.6], paso: .12, w: .25, g: .5}); V({d: .72, f: [58.3, 82.4], paso: .36, w: 't', g: 1}); ruge(V, .74, 1.15, 66, 1.2); bum(V, 1.45, .7, .6, 3400); }],
  // punto de alma: sube como al ganar un poder
  as: [1.5, V => { const n = [220, 277.2, 329.6, 440, 554.4, 659.3, 880, 1108.7, 1318.5, 1760]; V({d: .75, f: n, paso: .072, w: .5, g: .45}); V({a: .036, d: .75, f: n.map(x => x * 1.5), paso: .072, w: .125, g: .25}); V({a: .76, d: .7, f: [1760, 2217.5, 2637, 2217.5], paso: .045, w: .25, g: .4, k: 3.5}); V({a: .76, d: .7, f: 220, w: 't', g: .8, k: 3}); }],
  // inhibidor o torre del nexo: se carga y encaja
  ai: [1.2, V => { V({d: .55, f: [110, 180, 340, 720], liso: 1, w: .25, g: .45, vib: [24, .05]}); V({d: .55, f: [55, 90, 170, 360], liso: 1, w: 't', g: .8}); bum(V, .57, .45, .2); V({a: .6, d: .16, f: 1244.5, g: .45, k: 5}); V({a: .74, d: .44, f: 932.3, g: .5, k: 5}); }],
  // centinelas: se clava y el radar hace pip, pip
  av: [.95, V => { V({d: .13, f: [1500, 320], liso: 1, w: .25, g: .5}); paso(V, .13, .7); V({a: .3, d: .2, f: 1174.7, w: .5, g: .45, k: 9}); V({a: .52, d: .4, f: 1174.7, w: .5, g: .32, k: 7}); V({a: .52, d: .4, f: 1762, w: .125, g: .18, k: 7}); }],
  // volver a base: el teletransporte
  ab: [1.25, V => { const n = []; for (let i = 0; i < 8; i++) for (const m of [1, 1.25, 1.5]) n.push(196 * Math.pow(2, i / 5) * m); V({d: .8, f: n, paso: .033, w: .25, g: .42}); V({d: .8, w: 'r', f: [700, 1800, 5200], liso: 1, g: .18}); V({a: .82, d: .4, f: 1046.5, g: .45, k: 6}); V({a: .82, d: .4, f: 523.3, w: 't', g: .8, k: 5}); }],
  // rival muy fuerte: sirena de peligro
  ar: [1.15, V => { for (const a of [0, .34, .68]) { V({a, d: .15, f: 698.5, w: .5, g: .5}); V({a: a + .15, d: .15, f: 493.9, w: .5, g: .5}); paso(V, a, .9); } V({a: .98, d: .14, f: 349.2, w: .25, g: .4, k: 8}); }]
};
export const hace8 = (k, v, R) => SON8[k][1](q => voz(v, R, q));
