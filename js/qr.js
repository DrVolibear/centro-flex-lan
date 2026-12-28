// Dibuja un código QR (versiones 1 a 10, corrección L, modo bytes) sin pedirle nada a nadie: el enlace del celular no sale de esta PC.
const EX = [], LO = []; for (let i = 0, x = 1; i < 255; i++) { EX[i] = x; LO[x] = i; x <<= 1; if (x > 255) x ^= 285; }
const mul = (a, b) => a && b ? EX[(LO[a] + LO[b]) % 255] : 0;
const control = (d, n) => { let g = [1]; for (let i = 0; i < n; i++) { const h = Array(g.length + 1).fill(0); g.forEach((c, j) => { h[j] ^= c; h[j + 1] ^= mul(c, EX[i]); }); g = h; } const r = [...d, ...Array(n).fill(0)]; for (let i = 0; i < d.length; i++) { const c = r[i]; if (c) g.forEach((q, j) => r[i + j] ^= mul(q, c)); } return r.slice(d.length); };
// por versión: letras de control de cada bloque y cuántos datos lleva cada bloque
const V = [0, [7, [19]], [10, [34]], [15, [55]], [20, [80]], [26, [108]], [18, [68, 68]], [20, [78, 78]], [24, [97, 97]], [30, [116, 116]], [18, [68, 68, 69, 69]]];
const CEN = [0, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
const MAS = [(y, x) => (y + x) % 2, y => y % 2, (y, x) => x % 3, (y, x) => (y + x) % 3, (y, x) => ((y >> 1) + (x / 3 | 0)) % 2, (y, x) => y * x % 2 + y * x % 3, (y, x) => (y * x % 2 + y * x % 3) % 2, (y, x) => ((y + x) % 2 + y * x % 3) % 2];
const resto = (v, n, g) => { let r = v << n; for (let i = 31 - Math.clz32(r | 1); i >= n; i--) if (r >> i & 1) r ^= g << (i - n); return v << n | r; };
export function qr(texto) {
  const by = [...new TextEncoder().encode(texto)], v = V.findIndex((x, i) => i && x[1].reduce((a, b) => a + b) * 8 >= 4 + (i > 9 ? 16 : 8) + by.length * 8); if (v < 1) throw Error('texto largo');
  const [ec, blo] = V[v], tot = blo.reduce((a, b) => a + b), bin = (n, l) => n.toString(2).padStart(l, '0'); let b = '0100' + bin(by.length, v > 9 ? 16 : 8) + by.map(x => bin(x, 8)).join(''); b += '0'.repeat(Math.min(4, tot * 8 - b.length)); while (b.length % 8) b += '0';
  const d = b.match(/.{8}/g).map(x => parseInt(x, 2)); for (let i = 0; d.length < tot; i++) d.push(i % 2 ? 17 : 236);
  let p = 0; const D = blo.map(n => d.slice(p, p += n)), E = D.map(x => control(x, ec)), sale = []; for (let i = 0; i < Math.max(...blo); i++) for (const x of D) if (i < x.length) sale.push(x[i]); for (let i = 0; i < ec; i++) for (const x of E) sale.push(x[i]);
  const bits = sale.map(x => bin(x, 8)).join(''), N = 17 + 4 * v, F = Array.from({length: N}, () => Array(N).fill(null));
  for (const [y, x] of [[0, 0], [0, N - 7], [N - 7, 0]]) for (let i = -1; i < 8; i++) for (let j = -1; j < 8; j++) if (F[y + i]?.[x + j] !== undefined) F[y + i][x + j] = i >= 0 && i < 7 && j >= 0 && j < 7 && (i === 0 || i === 6 || j === 0 || j === 6 || i > 1 && i < 5 && j > 1 && j < 5) ? 1 : 0;
  for (const y of CEN[v]) for (const x of CEN[v]) if (F[y][x] === null) for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) F[y + i][x + j] = Math.max(Math.abs(i), Math.abs(j)) === 1 ? 0 : 1;
  for (let i = 8; i < N - 8; i++) { F[6][i] = i % 2 ? 0 : 1; F[i][6] = i % 2 ? 0 : 1; }
  if (v > 6) { const f = resto(v, 12, 0x1f25); for (let i = 0; i < 18; i++) { const y = i / 3 | 0, x = N - 11 + i % 3; F[y][x] = F[x][y] = f >> i & 1; } }
  const forma = (G, m) => { const f = resto(1 << 3 | m, 10, 0x537) ^ 0x5412, q = i => f >> i & 1; for (let i = 0; i < 6; i++) G[i][8] = q(i); G[7][8] = q(6); G[8][8] = q(7); G[8][7] = q(8); for (let i = 9; i < 15; i++) G[8][14 - i] = q(i); for (let i = 0; i < 8; i++) G[8][N - 1 - i] = q(i); for (let i = 8; i < 15; i++) G[N - 15 + i][8] = q(i); G[N - 8][8] = 1; };
  forma(F, 0); const orden = []; for (let c = N - 1, up = 1; c > 0; c -= 2, up ^= 1) { if (c === 6) c--; for (let i = 0; i < N; i++) { const y = up ? N - 1 - i : i; for (const x of [c, c - 1]) if (F[y][x] === null) orden.push([y, x]); } }
  const pena = G => { let p = 0; for (const g of [G, G[0].map((_, i) => G.map(r => r[i]))]) for (const r of g) { const s = r.join(''); for (const k of s.match(/0{5,}|1{5,}/g) || []) p += k.length - 2; for (let i = 0; i < N - 10; i++) if (['10111010000', '00001011101'].includes(s.slice(i, i + 11))) p += 40; } for (let y = 0; y < N - 1; y++) for (let x = 0; x < N - 1; x++) if (G[y][x] === G[y][x + 1] && G[y][x] === G[y + 1][x] && G[y][x] === G[y + 1][x + 1]) p += 3; return p + Math.floor(Math.abs(G.flat().filter(Boolean).length * 100 / N / N - 50) / 5) * 10; };
  let mejor; for (let m = 0; m < 8; m++) { const G = F.map(r => [...r]); orden.forEach(([y, x], i) => G[y][x] = +(bits[i] || 0) ^ (MAS[m](y, x) === 0 ? 1 : 0)); forma(G, m); const p = pena(G); if (!mejor || p < mejor.p) mejor = {p, G}; } return mejor.G;
}
/* con borde claro de cuatro cuadros, que las cámaras necesitan */
export const qrSvg = t => { const G = qr(t), n = G.length + 8; return '<svg viewBox="0 0 ' + n + ' ' + n + '" role="img" aria-label="Código QR para el celular" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h' + n + 'v' + n + 'H0z"/><path fill="#060a1b" d="' + G.map((r, y) => r.map((c, x) => c ? 'M' + (x + 4) + ' ' + (y + 4) + 'h1v1h-1z' : '').join('')).join('') + '"/></svg>'; };
