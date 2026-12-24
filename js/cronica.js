// El review de equipo contado sin gráficas: marcador, línea por línea y los momentos que decidieron la partida.
import {pic, LI} from './campeones.js?v=20261224q';
import {arte} from './portada.js?v=20261224q';
import {de, mil} from './analisis.js?v=20261224q';
const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const LIN = ['Top', 'Jungla', 'Mid', 'ADC', 'Soporte'], yy = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + (/^h?i/i.test(l.at(-1)) ? ' e ' : ' y ') + l.at(-1);
const PESO = {e: 3500, b: 3000, i: 1200, h: 900, d: 700, g: 400, t: 350};
const COSA = {e: ['el dragón anciano', 'dragones ancianos'], b: ['el Barón', 'Barones'], i: ['un inhibidor', 'inhibidores'], h: ['el Heraldo', 'Heraldos'], d: ['un dragón', 'dragones'], g: ['las larvas', 'larvas'], t: ['una torre', 'torres']};
const cosas = l => { const g = {}; l.forEach(e => g[e.t] = (g[e.t] || 0) + 1); return yy(Object.keys(COSA).filter(k => g[k]).map(k => g[k] > 1 && k !== 'g' ? g[k] + ' ' + COSA[k][1] : COSA[k][0])); };

/* junta lo que pasó seguido (hasta tres minutos) y se queda con lo que más movió la partida */
export function momentos(x, clave, k = 5) {
  const c = x.c, n = c.length - 1; if (n < 5 || !x.ev.length) return [];
  const den = e => clave && e.m >= clave.i && e.m < clave.j, G = []; for (const e of x.ev.filter(e => !den(e)).sort((a, b) => a.m - b.m)) { const g = G.at(-1); if (g && e.m - g.j <= 1 && e.m - g.i < 3 && !(clave && g.i < clave.i && e.m >= clave.j)) { g.ev.push(e); g.j = e.m; } else G.push({i: e.m, j: e.m, ev: [e]}); }
  /* el tramo decisivo es el mismo que se cuenta arriba, con sus mismos números */
  const D = clave && x.ev.filter(den); if (D?.length) G.push({i: clave.i, j: clave.j, ev: D, gira: true});
  for (const g of G) {
    const ks = g.ev.filter(e => e.t === 'k'), ob = us => g.ev.filter(e => e.us === us && COSA[e.t]);
    g.a = ks.filter(e => e.us).length; g.b = ks.length - g.a; g.oa = ob(true); g.ob = ob(false); g.fin = c[Math.min(n, g.gira ? g.j : g.j + 1)]; g.v = g.fin - c[Math.min(n, g.i)];
    g.peso = Math.abs(g.v) + ks.length * 150 + [...g.oa, ...g.ob].reduce((s, e) => s + PESO[e.t], 0);
    g.caen = us => { const m = {}; ks.filter(e => e.us === us).forEach(e => m[e.v] = (m[e.v] || 0) + 1); return Object.entries(m).filter(([i]) => +i >= 0).map(([i, z]) => ({c: (+i < 5 ? x.A[i] : x.B[i - 5])?.c, z})).filter(q => q.c).sort((a, b) => b.z - a.z); };
  }
  return G.filter(g => g.gira || g.a + g.b > 1 || g.oa.length || g.ob.length).sort((a, b) => !!b.gira - !!a.gira || b.peso - a.peso).slice(0, k).sort((a, b) => a.i - b.i);
}
const titulo = g => {
  const u = cosas(g.oa), r = cosas(g.ob), p = g.a + g.b < 2 ? '' : !g.b ? `Mataron ${g.a} sin morir` : !g.a ? `Murieron ${g.b} sin matar a nadie` : `Mataron ${g.a} y murieron ${g.b}`;
  if (!p) return u ? 'Tomaron ' + u + (r ? '. El rival, ' + r : '') : 'El rival tomó ' + r;
  return p + ((u ? '. Tomaron ' + u : '') + (r ? '. El rival tomó ' + r : ''));
};
const estado = v => Math.abs(v) < 1000 ? 'Quedaron parejos' : `Quedaron ${mil(Math.abs(v))} ${v > 0 ? 'arriba' : 'abajo'}`;

/* los totales de los dos equipos, siempre a la vista */
export function marcador(x) {
  const [o, q] = x.o, s = (l, k) => l.reduce((a, y) => a + y[k], 0), ka = s(x.A, 'k'), kb = s(x.B, 'k'), ga = x.g[0] || s(x.A, 'g'), gb = x.g[1] || s(x.B, 'g'), en = v => de(v / 1000) + ' mil', cara = l => l.map(y => pic(y.c, 38)).join('');
  return `<div class="mrc ${x.w ? 'g' : 'p'}"><div class="mrk"><div class="mka"><b>${ka}</b><span>${cara(x.A)}</span></div><p><b>${x.w ? 'Victoria' : 'Derrota'}</b><small>${Math.round(x.mn)} minutos</small></p><div class="mkr"><b>${kb}</b><span>${cara(x.B)}</span></div></div>`
    + `<dl>${[['Oro', ga, gb, en], ['Torres', o.t, q.t], ['Dragones', o.d, q.d], ['Barones', o.b, q.b]].filter(z => z[1] >= 0 && z[2] >= 0 && (z[0] !== 'Oro' || z[1] * z[2])).map(([t, a, b, f = String]) => `<div><dt>${t}</dt><dd><b class="${a > b ? 'us' : ''}">${f(a)}</b><i></i><b class="${b > a ? 'ri' : ''}">${f(b)}</b></dd></div>`).join('')}</dl></div>`;
}

/* cinco duelos: cada quien contra su rival y quién sacó más oro */
const flecha = (iz, n) => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">${Array.from({length: n}, (_, k) => `<path d="M${iz ? 17 - k * 8 : 3 + k * 8} 2l${iz ? -7 : 7} 8 ${iz ? 7 : -7} 8" fill="none" stroke="currentColor" stroke-width="3"/>`).join('')}</svg>`;
export function duelos(x, jug) {
  const lado = (y, nm, k) => `<div class="du ${k}"><img src="${arte(y.c, 'tiles')}" alt="" loading="lazy" decoding="async" onerror="this.remove()"><span><b>${esc(nm || y.c)}</b><small>${nm ? esc(y.c) + ', ' : ''}${y.k}/${y.d}/${y.a}</small></span>${y.s ? `<em title="Nota">${de(y.s)}${y.pos === '1' ? '<small>MVP</small>' : ''}</em>` : ''}</div>`;
  const g = jug.filter(y => y.dg >= 300).length, p = jug.filter(y => y.dg <= -300).length;
  return `<section class="card due"><h3>${g === p ? 'Las líneas quedaron repartidas' : g > p ? `Ganaron ${g} de las 5 líneas` : `El rival ganó ${p} de las 5 líneas`}</h3><p class="note">Al centro, cuánto oro de más sacó quien ganó la línea.</p><ol>${jug.map((y, r) => { const v = y.dg, k = v >= 300 ? 'a' : v <= -300 ? 'r' : '', n = Math.abs(v) >= 1500 ? 2 : k ? 1 : 0; return `<li>${lado(y, y.nm, 'a')}<div class="dm ${k}"><i class="fa">${k === 'a' ? flecha(1, n) : ''}</i><p><b>${mil(Math.abs(v))}</b></p><i class="fr">${k === 'r' ? flecha(0, n) : ''}</i><small>${LI[r] || ''}${LIN[r]}</small></div>${lado(x.B[r], '', 'r')}</li>`; }).join('')}</ol></section>`;
}

/* quién iba arriba, en una sola franja, y debajo lo que cambió la partida */
function franja(x, L) {
  const c = x.c, n = c.length - 1, T = [], e = v => v >= 1000 ? 'us' : v <= -1000 ? 'ri' : 'pa';
  for (let i = 1; i <= n; i++) { const k = e(c[i]); if (T.at(-1)?.k === k) { T.at(-1).j = i; } else T.push({k, i: i - 1, j: i}); }
  for (let i = 1; i < T.length - 1; i++) if (T[i].j - T[i].i < 2 && T[i - 1].k === T[i + 1].k) { T[i - 1].j = T[i + 1].j; T.splice(i--, 2); } // un minuto suelto no cuenta como cambio
  const N = {us: 'Ustedes arriba', ri: 'Rival arriba', pa: 'Parejos'};
  return `<div class="frj" role="img" aria-label="${T.map(t => `${N[t.k]} del minuto ${t.i} al ${t.j}`).join('. ')}"><div>${T.map(t => `<span class="${t.k}" style="flex:${t.j - t.i}">${(t.j - t.i) / n > .2 ? N[t.k] : ''}</span>`).join('')}</div>${L.map(g => `<i class="${g.gira ? 'gi' : ''}" style="left:${Math.min(98, (g.i + g.j + 1) / 2 / n * 100)}%"></i>`).join('')}<p><small>Minuto 0</small><small>${n}</small></p></div>`;
}
export function cronica(x, clave) {
  const L = momentos(x, clave); if (!L.length) return '';
  const cae = (l, k, t) => l.length ? `<span class="ca ${k}"><small>${t}</small>${l.map(q => `<i>${pic(q.c, 30)}${q.z > 1 ? `<b>${q.z}</b>` : ''}</i>`).join('')}</span>` : '';
  return `<section class="card cro"><h3>La partida en ${L.length === 1 ? 'un momento' : L.length + ' momentos'}</h3>${franja(x, L)}<ol>${L.map(g => { const k = Math.abs(g.v) < 300 ? '' : g.v > 0 ? 'a' : 'r'; return `<li class="${k}${g.gira ? ' gi' : ''}"><p class="mi"><b>${g.i === g.j ? g.i : g.i + '-' + g.j}</b><small>min</small></p><div>${g.gira ? `<strong>${x.w ? 'Aquí la ganaron' : 'Aquí se perdió'}</strong>` : ''}<h4>${titulo(g)}</h4><p class="cas">${cae(g.caen(true), 'r', 'Cayeron del rival')}${cae(g.caen(false), 'a', 'Cayeron de ustedes')}</p></div><p class="va"><b>${g.v > 0 ? '+' : g.v < 0 ? '−' : ''}${mil(Math.abs(g.v))}</b><small>de oro</small><small>${estado(g.fin)}</small></p></li>`; }).join('')}</ol></section>`;
}
/* la cara de quien nombra una frase del resumen */
export const deQuien = (t, jug) => { const y = jug.filter(j => j.nm && t.includes(j.nm)).sort((a, b) => t.indexOf(a.nm) - t.indexOf(b.nm))[0]; return y ? `<img src="${arte(y.c, 'tiles')}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : ''; };
