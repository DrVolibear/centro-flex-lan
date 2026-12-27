// Los estilos de Quinteto. Uso: node herramientas/armar-temas.mjs
// 1) En las hojas de la página, cada azul marino de fondo, borde o texto suave pasa a ser una variable con su mismo valor: sin estilo elegido todo se ve igual.
//    Las esquinas redondeadas también: --re es 1 y los estilos de esquina recta la ponen en 0.
// 2) Con esas variables escribe css/temas.css: los mismos colores, llevados a cada estilo. Los colores que son datos (equipo azul y rojo, bien y mal) no se tocan.
import fs from 'node:fs';
const HOJAS = ['estilo', 'perfiles', 'draft'].map(f => 'css/' + f + '.css');
const DATO = new Set(['3987e5', '2a6fc9', '36609a', '2f4a78', '6fb1ff', '7db8ff', '8fc3ff', 'a9d0ff', '8fd0ff', '10234d', '102a5c', '02040c']);
const ORO = new Set(['e3bd6a', 'f6dfa4', '57492a', '8a7238', 'a57a2c', '6b5a30', '3a2f14']);
const lin = c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4, sal = c => c <= .0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - .055;
const aLCH = h => { const [r, g, b] = [0, 2, 4].map(i => lin(parseInt(h.slice(i, i + 2), 16) / 255)), l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b), A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, B = .0259040371 * l + .7827717662 * m - .808675766 * s; return [.2104542553 * l + .793617785 * m - .0040720468 * s, Math.hypot(A, B), (Math.atan2(B, A) * 180 / Math.PI + 360) % 360]; };
const aHex = (L, C, H) => { for (; ; C *= .94) { const a = C * Math.cos(H * Math.PI / 180), b = C * Math.sin(H * Math.PI / 180), l = (L + .3963377774 * a + .2158037573 * b) ** 3, m = (L - .1055613458 * a - .0638541728 * b) ** 3, s = (L - .0894841775 * a - 1.291485548 * b) ** 3, q = [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s]; if (C < .002 || q.every(x => x > -.0005 && x < 1.0005)) return q.map(x => Math.round(Math.max(0, Math.min(1, sal(Math.max(0, x)))) * 255).toString(16).padStart(2, '0')).join(''); } };
/* cómo se lleva cada color a cada estilo. viva = los morados de acento */
const TEMA = {
  C: ([L, C, H], viva) => viva ? [L, C, H] : L > .6 ? [L, C * 1.25, 288] : [L * 1.03, C * 1.3, 284],
  A: ([L, C, H], viva) => viva ? [L, Math.min(C, .1), 187] : L > .6 ? [L, C * .5, 178] : L > .42 ? [L, .075, 84] : [L, C * .5, 196],
  R: ([L, C, H], viva) => viva ? [L > .6 ? L : Math.max(L, .62), .19, 12] : L > .6 ? [L + .02, C * .8, 280] : [L * 1.02, C * 1.05, 277],
  B: ([L, C, H], viva, oro) => oro ? [L > .7 ? Math.max(L, .9) : L, L > .7 ? .17 : C, 101] : viva ? [L, C * .95, 262] : L > .6 ? [L + .02, C * .3, 262] : [L * .97, C * .16, 265],
};
const suyo = h => { if (DATO.has(h)) return false; if (ORO.has(h)) return true; const [, C, H] = aLCH(h); return C > .012 && H >= 235 && H <= 320; };
const vars = new Set();
for (const f of HOJAS) {
  let s = fs.readFileSync(f, 'utf8'); const i = f.endsWith('estilo.css') ? s.indexOf('}') + 1 : 0, raiz = s.slice(0, i).replace(/;--x[^}]*/, '');
  s = s.slice(i).replace(/#([0-9a-fA-F]{6})([0-9a-fA-F]{2})?\b/g, (t, h, a = '') => suyo(h.toLowerCase()) ? `var(--x${(h + a).toLowerCase()})` : t);
  s = s.replace(/border-radius:((?:\d+(?:px)?)(?: \d+(?:px)?)*)(?=[;}])/g, (t, v) => { const l = v.split(' '); return l.every(x => parseInt(x) <= 12) && l.some(x => parseInt(x) > 0) ? 'border-radius:' + l.map(x => parseInt(x) ? `calc(${x}*var(--re,1))` : x).join(' ') : t; });
  for (const m of s.matchAll(/var\(--x([0-9a-f]{6,8})\)/g)) vars.add(m[1]); fs.writeFileSync(f, raiz + s);
}
const L = [...vars].sort(), e = fs.readFileSync(HOJAS[0], 'utf8'), k = e.indexOf('}'); fs.writeFileSync(HOJAS[0], e.slice(0, k) + ';' + L.map(h => `--x${h}:#${h}`).join(';') + e.slice(k));
const base = Object.fromEntries([...e.slice(0, k).matchAll(/--([a-z]\w*):#([0-9a-f]{6})/g)].filter(m => m[1][0] !== 'x').map(m => [m[1], m[2]]));
const a = (t, h) => { const c = aLCH(h.slice(0, 6)), viva = c[1] > .12 && c[0] > .42, oro = ORO.has(h.slice(0, 6)); return '#' + (oro && t !== 'B' ? h.slice(0, 6) : aHex(...TEMA[t](c, viva, oro))) + h.slice(6); };
const MIO = {C: {bg: '#0b0a26', deep: '#100d33', card: '#191446', card2: '#211955', line: '#3a3178', ink: '#f7f3ff', soft: '#bdb6e6', gold: '#f0cd83', gold2: '#ffe9b8'}, A: {bg: '#031011', deep: '#051a1b', card: '#08211f', card2: '#0d2c2b', line: '#23464a', ink: '#f2ead3', soft: '#b3c6c1', gold: '#d9b25f', gold2: '#f3dd9c', vio: '#5fd0c4', dark: '#041314'}, B: {bg: '#0c0e12', deep: '#111418', card: '#171a20', card2: '#1d2127', line: '#343942', ink: '#ffffff', soft: '#bcc2cc', gold: '#ffe14d', gold2: '#fff0a0', vio: '#5b8dff', dark: '#0c0e12'}, R: {bg: '#0b0d22', deep: '#0f122b', card: '#141838', card2: '#1c2150', line: '#4a53a0', ink: '#ffffff', soft: '#c4c9ee', gold: '#ffe04a', gold2: '#fff3a6', vio: '#ff6f92', dark: '#0b0d22'}};
const mano = fs.readFileSync('css/temas-base.css', 'utf8');
fs.writeFileSync('css/temas.css', '/* Los estilos de Quinteto entero: C Constelación, A Hextech, B Competitivo, R Arcade. Lo escribe herramientas/armar-temas.mjs; las formas de cada estilo están en temas-base.css */\n' + ['C', 'A', 'B', 'R'].map(t => `html[data-tema=${t}]{` + [...Object.entries({...base, ...MIO[t]}).map(([n, v]) => MIO[t][n] ? `--${n}:${v}` : '').filter(Boolean), ...L.map(h => `--x${h}:${a(t, h)}`)].join(';') + '}').join('\n') + '\n' + mano);
console.log(L.length, 'colores,', fs.statSync('css/temas.css').size, 'bytes');
