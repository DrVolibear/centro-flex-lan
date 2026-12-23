// Calcula cuánto pesa cada estadística en la nota de OP.GG, por línea, y escribe js/pesos.js.
// OP.GG no publica su fórmula: esto es una estimación por mínimos cuadrados con las notas de datos/partidas.json.
// Uso: node herramientas/calcular-pesos.mjs
import {readFileSync, writeFileSync} from 'node:fs';
import {abrir} from '../js/partidas.js';
import {CLAVES, medir} from '../js/notas.js';

const G = JSON.parse(readFileSync('datos/partidas.json')).g, F = [];
for (const [at, g] of Object.entries(G)) {
  const x = abrir(at, g);
  if (x.r || x.d < 900 || x.q === 'ARAM' || x.q === 'CAOS') continue;
  for (const [e, o] of [[x.nos, x.riv], [x.riv, x.nos]]) for (const y of e.p) {
    const v = o.p.find(z => z.r === y.r);
    if (v && y.s && y.r >= 0) F.push({at, r: y.r, s: y.s, f: medir(y, {w: e.w, mn: x.d / 60, dm: e.p.reduce((s, z) => s + z.dm, 0), dg: y.g - v.g})});
  }
}
const resolver = (X, Y) => {
  const n = X[0].length, A = Array.from({length: n}, (_, i) => Array.from({length: n + 1}, (_, j) => j < n ? X.reduce((s, x) => s + x[i] * x[j], 0) + (i === j && i ? .5 : 0) : X.reduce((s, x, q) => s + x[i] * Y[q], 0)));
  for (let i = 0; i < n; i++) {
    let p = i; for (let j = i; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j;
    [A[i], A[p]] = [A[p], A[i]];
    for (let j = 0; j < n; j++) if (j !== i) { const f = A[j][i] / A[i][i]; for (let q = i; q <= n; q++) A[j][q] -= f * A[i][q]; }
  }
  return A.map((a, i) => a[n] / a[i]);
};
const ajustar = f => resolver(f.map(y => [1, ...CLAVES.map(k => y.f[k])]), f.map(y => y.s));
const media = (f, g) => f.reduce((s, y) => s + g(y), 0) / f.length;
// qué tan cerca queda en partidas que no usó para calcular
const ids = [...new Set(F.map(y => y.at))], h = Object.fromEntries(ids.map((a, i) => [a, i % 5])); let n = 0, cerca = 0, err = 0;
for (let q = 0; q < 5; q++) for (let r = 0; r < 5; r++) {
  const b = ajustar(F.filter(y => y.r === r && h[y.at] !== q));
  for (const y of F.filter(y => y.r === r && h[y.at] === q)) { const e = Math.abs(Math.max(0, Math.min(10, b[0] + CLAVES.reduce((s, k, i) => s + b[i + 1] * y.f[k], 0))) - y.s); n++; err += e; if (e <= 1) cerca++; }
}
const red = v => +v.toFixed(3), L = [0, 1, 2, 3, 4].map(r => { const f = F.filter(y => y.r === r), b = ajustar(f); return {s: red(media(f, y => y.s)), b: Object.fromEntries(CLAVES.map((k, i) => [k, red(b[i + 1])])), m: Object.fromEntries(CLAVES.map(k => [k, red(media(f, y => y.f[k]))]))}; });
writeFileSync('js/pesos.js', '// Generado por herramientas/calcular-pesos.mjs\nexport const PESOS = ' + JSON.stringify({n: F.length, cerca: Math.round(cerca / n * 100), l: L}) + ';\n');
console.log(F.length, 'notas; a menos de 1 punto:', Math.round(cerca / n * 100) + '%; error medio', (err / n).toFixed(2));
