// Counters del campeón que eligió el rival: quién le gana en su línea. Lógica pura.
// Ordena por lo que se gana casi seguro, no por el porcentaje a secas: así un cruce con pocas partidas no pasa por delante de uno muy jugado.
const MIN = 150, PARTE = .005;
const seguro = (w, n) => w - 128 * Math.sqrt(.25 / n);
/* cu: cruces de OP.GG del rival [número, partidas, ganadas por el rival] (null si vienen en camino, false si fallaron); g: respaldo de la tier list, [{c, w, n}] con w del counter;
   nom(número): nombre; libre(c): si todavía se puede elegir; suyos: los campeones que ya juega quien va en esa línea.
   Devuelve null mientras se busca, o hasta tres {c, w, mio}; w falta si no hay partidas suficientes para dar un porcentaje */
export function contras({cu, g = [], nom, libre, suyos = []}) {
  if (cu === null) return null;
  const mio = c => suyos.includes(c);
  if (!cu || !cu.length) return g.filter(x => libre(x.c) && !(x.w <= 50)).slice(0, 3).map(x => ({c: x.c, w: x.n >= MIN ? x.w : undefined, mio: mio(x.c)}));
  const total = cu.reduce((a, q) => a + q[1], 0), l = cu.map(([i, n, v]) => ({c: nom(i), n, w: 100 - v / n * 100}))
    .filter(x => x.c && x.n >= Math.max(MIN, total * PARTE) && seguro(x.w, x.n) > 50 && libre(x.c)).sort((a, b) => seguro(b.w, b.n) - seguro(a.w, a.n));
  const t = l.slice(0, 3);
  // si ninguno de los tres lo juega quien va en esa línea, el mejor de los suyos ocupa el último lugar
  if (!t.some(x => mio(x.c))) { const m = l.find(x => mio(x.c)); if (m) t[Math.min(2, t.length)] = m; }
  return t.sort((a, b) => b.w - a.w).map(x => ({c: x.c, w: x.w, mio: mio(x.c)}));
}
