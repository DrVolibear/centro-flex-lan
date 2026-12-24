// Gráficas del informe del equipo. Lógica pura: reciben partidas ya leídas y devuelven HTML.
import {mil, sg} from './analisis.js?v=20261224q';
const media = l => l.reduce((a, x) => a + x, 0) / l.length;
/* ventaja de oro promedio en cada minuto, por separado al ganar y al perder; un minuto cuenta si llegaron a él al menos tres partidas */
export function curvas(X) {
  const una = w => { const g = X.filter(x => x.w === w && x.c.length > 15), l = []; for (let m = 0; m < 45; m++) { const v = g.filter(x => x.c.length > m).map(x => x.c[m]); if (v.length < 3) break; l.push(media(v)); } return {n: g.length, l}; };
  return {w: una(true), l: una(false)};
}
export function oroPromedio(X) {
  const {w, l} = curvas(X); if (w.l.length < 10 || l.l.length < 10) return '';
  const n = Math.max(w.l.length, l.l.length) - 1, hi = Math.max(...w.l.concat(l.l).map(Math.abs)), mx = Math.ceil(hi / 2500) * 2500, X0 = i => +(i / n * 1000).toFixed(1), Y = v => +(100 - v / mx * 94).toFixed(1), d = a => 'M' + a.map((v, i) => X0(i) + ' ' + Y(v)).join('L');
  const fin = (a, c, t) => '<span class="gfn ' + c + '" style="left:' + (a.length - 1) / n * 100 + '%;top:' + Y(a.at(-1)) / 2 + '%"><i></i>' + t + '</span>';
  return '<figure class="card gfo" data-w="' + w.l.map(Math.round).join() + '" data-l="' + l.l.map(Math.round).join() + '"><figcaption><h3>Ventaja de oro, minuto a minuto</h3><p class="note">Promedio de ' + w.n + ' victorias y ' + l.n + ' derrotas.</p></figcaption>'
    + '<div class="gfp" tabindex="0" role="img" aria-label="Al minuto 15 van ' + sg(w.l[Math.min(15, w.l.length - 1)]) + ' de oro cuando ganan y ' + sg(l.l[Math.min(15, l.l.length - 1)]) + ' cuando pierden"><svg viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path class="ze" d="M0 100H1000"/><path class="gw" d="' + d(w.l) + '"/><path class="gl" d="' + d(l.l) + '"/></svg>'
    + '<span class="ya" style="top:0">+' + mil(mx) + '</span><span class="ya" style="top:calc(50% - 20px)">0</span><span class="ya" style="bottom:0">−' + mil(mx) + '</span>' + fin(w.l, 'w', 'Victorias') + fin(l.l, 'l', 'Derrotas') + '<i class="gfx" hidden></i><p class="gft" hidden></p></div>'
    + '<div class="gfe">' + Array.from({length: Math.floor(n / 5) + 1}, (_, i) => '<span style="left:' + i * 5 / n * 100 + '%">' + i * 5 + '</span>').join('') + '</div></figure>';
}
/* una columna por partida: cuánto oro llevaban al 15 y cómo terminó. Así se ven las que soltaron y las que remontaron */
export function alQuince(X, fecha) {
  const g = X.filter(x => x.c.length > 15).slice(0, 24).reverse(); if (g.length < 5) return '';
  const mx = Math.max(1000, ...g.map(x => Math.abs(x.c[15]))), sol = g.filter(x => !x.w && x.c[15] > 0).length, rem = g.filter(x => x.w && x.c[15] < 0).length;
  return '<figure class="card gfq"><figcaption><h3>Cómo iban al minuto 15 y cómo terminó</h3><p class="gfl"><span class="w"><i></i>Victoria</span><span class="l"><i></i>Derrota</span></p></figcaption><div class="gfb">'
    + g.map(x => { const v = x.c[15], h = Math.max(2, Math.abs(v) / mx * 100), t = fecha(x.id) + ': ' + sg(v) + ' de oro al 15, ' + (x.w ? 'victoria' : 'derrota'); return '<a href="#review/' + x.id + '" class="' + (x.w ? 'w' : 'l') + '" title="' + t + '" aria-label="' + t + '"><span><i style="height:' + (v > 0 ? h : 0) + '%"></i></span><span><i style="height:' + (v > 0 ? 0 : h) + '%"></i></span></a>'; }).join('')
    + '</div><p class="note">Arriba de la línea iban ganando. ' + (sol ? sol === 1 ? 'Soltaron 1.' : 'Soltaron ' + sol + '.' : 'No soltaron ninguna.') + (rem ? ' Remontaron ' + rem + '.' : '') + ' Toquen una columna para ver su review.</p></figure>';
}
/* barras hacia los dos lados: oro por minuto contra su rival directo */
export function oroJugadores(J, P) {
  const mx = Math.max(30, ...J.map(j => Math.abs(j.gm)));
  return '<ul class="gfj">' + [...J].sort((a, b) => b.gm - a.gm).map(j => '<li><b>' + P[j.p] + '</b><span class="gfd"><i class="' + (j.gm >= 0 ? 'w' : 'l') + '" style="' + (j.gm >= 0 ? 'left:50%' : 'right:50%') + ';width:' + Math.abs(j.gm) / mx * 50 + '%"></i></span><span class="' + (j.gm > 10 ? 'up' : j.gm < -10 ? 'dn' : '') + '">' + sg(j.gm) + '</span><small>' + j.sub + '</small></li>').join('') + '</ul>';
}
export const leeMinuto = (fig, f) => { const [w, l] = ['w', 'l'].map(k => fig.dataset[k].split(',').map(Number)), n = Math.max(w.length, l.length) - 1, m = Math.max(0, Math.min(n, Math.round(f * n))); return {m, x: m / n * 100, t: 'Minuto ' + m + (w[m] === undefined ? '' : '<br><b>' + sg(w[m]) + '</b> al ganar') + (l[m] === undefined ? '' : '<br><b>' + sg(l[m]) + '</b> al perder')}; };
