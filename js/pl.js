// PL que da o quita cada partida. Riot no los publica: se compara el rango de antes y de después. Lógica pura: la usan la página y el servidor.
const TIER = ['IRON', 'BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'EMERALD', 'DIAMOND', 'MASTER', 'GRANDMASTER', 'CHALLENGER'], DIV = {IV: 0, III: 1, II: 2, I: 3};
export const COLAPL = {RANKED_SOLO_5x5: 'SOLORANKED', RANKED_FLEX_SR: 'FLEXRANKED', RANKED_PREMADE_5x5: 'RANKED', RANKED_TEAM_5x5: 'RANKED'};
const MIN = 6e4, ESPERA_PL = 6 * 60 * MIN;
/* todo el camino de Hierro 4 a Retador en una sola cuenta; de Maestro en adelante no hay divisiones */
export const escala = (t, d, lp) => { const i = TIER.indexOf(t); return i < 0 ? null : (i >= 7 ? 2800 : i * 400 + (DIV[d] ?? 0) * 100) + lp; };
const rango = (t, d) => t[0] + t.slice(1).toLowerCase() + (TIER.indexOf(t) >= 7 ? '' : ' ' + (4 - (DIV[d] ?? 0)));
/* guarda el rango de una cuenta; si jugó desde la última vez, anota cuánto cambió. est = {rk: {cuenta: {cola: [...]}}, pp: pendientes, pl: listas} */
export function anotar(est, cuenta, p, entradas, t) {
  const rk = est.rk[cuenta] ??= {};
  for (const x of entradas || []) {
    const q = COLAPL[x.queueType], v = q && escala(x.tier, x.rank, x.leaguePoints); if (v === null || v === undefined) continue;
    const n = x.wins + x.losses, a = rk[q], tx = rango(x.tier, x.rank);
    if (a && n > a.n) est.pp.push({k: cuenta, p, q, t0: a.c, t1: t, n: n - a.n, w: x.wins - a.w, d: v - a.v, tx, lp: x.leaguePoints});
    rk[q] = {n, w: x.wins, v, c: a && a.n === n ? a.c : t, tx, lp: x.leaguePoints};
  }
}
/* une cada cambio con su partida: las jugadas desde el cambio anterior, aunque Riot tarde en actualizar el rango. jugadas = [{at, q, k: cuenta, w}] sin remakes. Lo que no cuadra no se muestra */
export function unir(est, jugadas, t) {
  let hubo = false; const queda = [];
  for (const e of est.pp) {
    const l = jugadas.filter(g => g.k === e.k && g.q === e.q && !est.pl.some(y => y[0] === g.at && y[1] === e.p) && g.at > e.t0 - 6 * MIN && g.at <= e.t1 + MIN);
    if (l.length < e.n) { if (t - e.t1 < ESPERA_PL) queda.push(e); continue; }
    if (l.length > e.n || l.filter(g => g.w).length !== e.w || e.n === e.w && e.d < 0 || !e.w && e.d > 0) continue;
    for (const g of l) est.pl.push([g.at, e.p, e.q, e.d, e.tx, e.lp, e.n]); hubo = true;
  }
  est.pp = queda; est.pl = est.pl.sort((a, b) => b[0] - a[0]).slice(0, 400); return hubo;
}
/* para la página: el cambio de esa persona en esa partida (OP.GG y Riot no le ponen la misma hora exacta). Manda la lectura de esa sola partida.
   Con n > 1 el número es el total de varias seguidas, no el de esta: ult dice cuál es la última, la única donde se enseña */
export function plDe(lista, x, p) {
  const c = lista.filter(y => y[1] === p && y[2] === x.q && Math.abs(y[0] - x.id) < 12 * MIN).sort((a, b) => (a[6] > 1) - (b[6] > 1) || Math.abs(a[0] - x.id) - Math.abs(b[0] - x.id))[0];
  return c ? {d: c[3], tx: c[4], lp: c[5], n: c[6], ult: c[6] < 2 || !lista.some(y => y[0] > c[0] && y[0] - c[0] < 7 * 864e5 && [1, 2, 3, 4, 5, 6].every(i => y[i] === c[i]))} : null;
}
/* «Emerald 4» y sus PL, en la misma cuenta que escala() */
export const valor = (tx, lp) => { const [t, d] = String(tx).split(' '); return escala(t.toUpperCase(), Object.keys(DIV)[4 - d], lp); };
/* los puntos de la gráfica: lo que se guardó al abrir el perfil más cómo quedó en cada partida suya. X = sus partidas; así no se mezclan dos cuentas de la misma persona */
export function camino(hl, lista, X) {
  const l = [...hl]; for (const x of X) { const c = lista.find(y => y[6] === 1 && y[2] === x.q && Math.abs(y[0] - x.id) < 12 * MIN), v = c && valor(c[4], c[5]); if (Number.isFinite(v)) l.push([x.id + x.d * 1000 + MIN, x.q, v, c[4], c[5]]); }
  const u = {}; return l.sort((a, b) => a[0] - b[0]).filter(h => u[h[1]] === h[2] ? false : (u[h[1]] = h[2], true));
}
