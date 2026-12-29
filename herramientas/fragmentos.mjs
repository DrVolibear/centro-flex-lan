// Qué tan bien le queda cada estadística de los yunques a un campeón, según las estadísticas de los objetos que compra en ese modo. Lo usan leer-arena.mjs y leer-caos.mjs.
import {KF} from '../js/fragmentos.js';
const LEE = [['ad', /^de Daño de Ataque/], ['ap', /^de Poder de Habilidad/], ['as', /^% de Velocidad de Ataque/], ['ah', /^de Aceleración de Habilidad/], ['hp', /^de Vida$/], ['ar', /^de Armadura/], ['mr', /^de Resistencia Mágica/], ['cr', /^% de Probabilidad de Golpe Crítico/], ['le', /^de Letalidad/], ['mp', /^de Penetración de Magia/], ['pm', /^% (de )?Penetración de Magia/], ['pa', /^% de Penetración de Armadura/], ['ms', /^% de Velocidad de Movimiento/], ['om', /^% de (Omnivampirismo|Robo de Vida)/], ['te', /^% de Tenacidad/], ['he', /^% de poder de curaciones/i], ['cd', /^% de Daño de Golpe Crítico/]];
/* cuánto oro vale un punto de cada una: así se pueden comparar entre sí */
const ORO = {ad: 35, ap: 20, as: 25, ah: 40, hp: 2.67, ar: 20, mr: 20, cr: 40, le: 40, mp: 40, pm: 45, pa: 40, ms: 45, om: 40, te: 15, he: 55, cd: 30};
export function stats(d) {
  const r = {}; for (const m of (/<stats>([\s\S]*?)<\/stats>/.exec(d || '')?.[1] || '').split(/<br\s*\/?>/)) { const t = m.replace(/<[^>]*>/g, '').trim(), q = /^([\d.,]+)\s*(.*)$/.exec(t); if (!q) continue; const k = LEE.find(x => x[1].test(q[2]))?.[0]; if (k) r[k] = (r[k] || 0) + parseFloat(q[1].replace(',', '.')); } return r;
}
const CORTE = [.3, .19, .11, .055, .02];
/* co: sus grupos de objetos, de mejor a peor; la: otros que compra. D: los objetos de Data Dragon. Devuelve una cifra por opción, 0 = S+ y 5 = D */
export function fragmentos(co, la, D) {
  const P = {}, pon = (i, w) => { if (D[i]) P[i] = Math.max(P[i] || 0, w); }; co.slice(0, 3).forEach((l, n) => l.forEach(i => pon(i, 1 - n * .25))); la.slice(0, 6).forEach(i => pon(i, .6));
  const s = {}; let tot = 0; for (const i in P) for (const [k, v] of Object.entries(stats(D[i].description))) { const g = v * ORO[k] * P[i]; s[k] = (s[k] || 0) + g; tot += g; } if (!tot) return '';
  const q = k => (s[k] || 0) / tot, ad = q('ad'), ap = q('ap'), cr = q('cr'), as = q('as'), ah = q('ah') * 1.1 + .035, ar = q('ar') * 1.3 + .03, mr = q('mr') * 1.3 + .03, hp = q('hp') + .045;
  const v = {ad, ap, as, ah, hp, ar, mr, cr, le: q('le') * 1.5 + (ad > .2 ? .04 : 0), mp: (q('mp') + q('pm')) * 1.5 + ap * .3, ms: q('ms') + .04, om: q('om') * 1.5 + .03, te: q('te') * 1.5 + .021, he: q('he') * 1.5, h1: (as + ah) * .65, h2: Math.max(ad, ap) * .7, h3: (ar + mr) * .65, pa: q('pa') * 1.5 + ad * .3, cd: cr >= .08 ? cr * 1.1 : 0};
  return KF.map(k => { const i = CORTE.findIndex(c => v[k] >= c); return i < 0 ? 5 : i; }).join('');
}
