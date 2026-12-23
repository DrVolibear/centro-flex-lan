// Comparar los números de un jugador con los de su rango. Lógica pura.
// Riot empareja las clasificatorias por nivel: los rivales de su misma línea son la muestra de su rango.
const COLAS = ['SOLORANKED', 'FLEXRANKED', 'RANKED'], media = l => l.reduce((a, x) => a + x, 0) / l.length;
export const MINIMO = 5;
/* n: nombre; f: qué se mide por partida; mas: si más es mejor; d: decimales; sop: si también vale para soportes */
const FILAS = [
  {n: 'CS por minuto', f: (y, m) => y.cs / m, mas: 1, d: 1, sin: 4},
  {n: 'Oro por minuto', f: (y, m) => y.g / m, mas: 1, d: 0},
  {n: 'Daño por minuto', f: (y, m) => y.dm / m, mas: 1, d: 0},
  {n: 'Muertes por partida', f: y => y.d, mas: 0, d: 1},
  {n: 'Bajas en que participa', f: y => y.kp, mas: 1, d: 0, u: '%'},
  {n: 'Centinelas por partida', f: y => y.wa, mas: 1, d: 1}
];
export function contraRango(X, p) {
  const g = X.filter(x => !x.r && x.d >= 300 && COLAS.includes(x.q)).map(x => { const nos = x.de(p), y = nos?.p.find(z => z.p === p), riv = nos === x.nos ? x.riv : x.nos, e = y && y.r >= 0 && riv.p.find(z => z.r === y.r); return e && {y, e, m: x.d / 60}; }).filter(Boolean);
  if (g.length < MINIMO) return {n: g.length, l: []};
  const l = FILAS.map(({n, f, mas, d, sin, u = ''}) => {
    const q = g.filter(o => o.y.r !== sin); if (q.length < MINIMO) return null;
    const a = media(q.map(o => f(o.y, o.m))), b = media(q.map(o => f(o.e, o.m))), dif = b ? (a - b) / b * 100 : 0, mejor = mas ? dif : -dif;
    return {n, a, b, d, u, dif, mejor: Math.abs(dif) < 4 ? 0 : Math.sign(mejor), v: mejor};
  }).filter(Boolean);
  return {n: g.length, l};
}
