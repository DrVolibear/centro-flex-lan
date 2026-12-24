// Cómo encaja un campeón con cada compañero y contra cada rival, siempre con su motivo. Lógica pura, salvo la lectura de parejas en OP.GG.
const API = 'https://lol-api-champion.op.gg/api/global/champions/ranked/', LIN = ['top', 'jungle', 'mid', 'adc', 'support'], POS = ['TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT'];
const L = t => t.split('|');
const TANQUES = L("Kog'Maw|Vayne|Fiora|Gwen|Trundle|Cassiopeia|Brand|Lillia|Bel'Veth|Master Yi|Varus");
export const PROTEGE = L('Lulu|Janna|Milio|Braum|Thresh|Alistar|Poppy|Taric|Renata Glasc|Tahm Kench|Shen|Karma|Morgana');
const CORTA = L('Janna|Gragas|Poppy|Milio|Xayah|Morgana|Anivia|Vex|Cassiopeia|Taliyah');
const LEVANTA = L("Malphite|Gragas|Alistar|Rakan|Nautilus|Wukong|Zac|Ornn|Jarvan IV|Vi|Cho'Gath|Janna|Gnar|Poppy|Sion|Rell|K'Sante|Orianna");
const ARMADURA = L('Malphite|Rammus|Shen|Jax'), MAGICA = L('Galio|Kassadin|Dr. Mundo');
const PAREJAS = {'Rakan|Xayah': 'Sus habilidades se potencian entre sí', 'Lucian|Nami': 'Nami potencia los dos disparos de Lucian', 'Braum|Lucian': 'Lucian activa rápido la pasiva de Braum', "Kog'Maw|Lulu": "Lulu protege y acelera a Kog'Maw", 'Master Yi|Taric': 'Taric vuelve invulnerable a Yi mientras pelea'};
const de = (n, d = 0) => n.toFixed(d).replace('.', ','), mil = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
export const NIVEL = v => v >= 2.5 ? ['Muy bien', 'mb'] : v >= .8 ? ['Bien', 'mb'] : v > -.8 ? ['Parejo', ''] : v > -2.5 ? ['Cuesta', 'mm'] : ['Mal', 'mm'];

/* parejas de un campeón en su línea: las diez más jugadas con cada rol, en todos los rangos (por rango hay muy pocas partidas) */
const guarda = new Map();
export function parejas(num, r, al) {
  const id = num + '/' + r, g = guarda.get(id); if (g) { if (!('v' in g) && al) g.al.add(al); return g.v ?? null; }
  const x = {al: new Set(al ? [al] : [])}; guarda.set(id, x);
  const baja = async n => { try { const q = await fetch(API + num + '/' + LIN[r] + '/synergies?tier=all', {signal: AbortSignal.timeout(9000), referrerPolicy: 'no-referrer', credentials: 'omit'}); if (!q.ok) throw Error(q.status); return (await q.json()).data; } catch (e) { if (n) return baja(n - 1); throw e; } };
  baja(1).then(d => { const l = d.map(y => ({c: y.synergy_champion_id, r: POS.indexOf(y.synergy_position), n: y.play, w: y.win})).filter(y => y.r >= 0 && y.n > 0), n = l.reduce((a, y) => a + y.n, 0); x.v = {l, m: n ? l.reduce((a, y) => a + y.w, 0) / n : .5}; }, () => { x.v = false; setTimeout(() => guarda.delete(id), 30000); }).then(() => x.al.forEach(f => f()));
  return null;
}
/* cuánto ganan juntos por encima de lo que se espera de los dos, en puntos; con pocas partidas pesa menos */
export function dato(na, ra, nb, rb, A, B) {
  const y = A && A.l.find(q => q.c === nb && q.r === rb) || B && B.l.find(q => q.c === na && q.r === ra); if (!y || y.n < 100) return null;
  const esp = (A ? A.m : .5) + (B ? B.m : .5) - .5; return {v: (y.w - y.n * esp) / (y.n + 400) * 100, p: y.w / y.n * 100, n: y.n};
}
const orden = m => m.sort((a, b) => Math.abs(b.v) - Math.abs(a.v)), junta = m => ({v: m.reduce((a, b) => a + b.v, 0), t: orden(m).slice(0, 2).map(b => b.t)});
/* a y b: {c, r, num}; A y B: sus parejas leídas; eq: [ganadas, perdidas] de ustedes con esa pareja; T: etiquetas de campeones */
export function sinergia(a, b, A, B, eq, T) {
  const m = [], si = (v, t) => m.push({v, t}), d = dato(a.num, a.r, b.num, b.r, A, B), k = [a.c, b.c].sort().join('|');
  if (d) si(d.v, `Juntos ganan ${de(d.p)}% en ${mil(d.n)} partidas` + (Math.abs(d.v) >= .8 ? d.v > 0 ? ', más de lo normal' : ', menos de lo normal' : ''));
  if (eq && eq[0] + eq[1] > 1) si(((eq[0] + 3) / (eq[0] + eq[1] + 6) - .5) * 12, `Ustedes van ${eq[0]}-${eq[1]} con esta pareja`);
  if (PAREJAS[k]) si(1.6, PAREJAS[k]);
  for (const [x, y] of [[a, b], [b, a]]) {
    if (PAREJAS[k]) break;
    if (y.c === 'Yasuo' && LEVANTA.includes(x.c)) si(1.8, `${x.c} levanta y Yasuo puede usar su definitiva`);
    else if (PROTEGE.includes(x.c) && T.STILL.includes(y.c)) si(1.3, `${x.c} protege a ${y.c}, que no tiene escape`);
    else if (T.HOOK.includes(x.c) && T.DIVE.includes(y.c)) si(1, `Si ${x.c} agarra a alguien, ${y.c} llega a rematar`);
    else if (T.INIT.includes(x.c) && T.DIVE.includes(y.c) && !T.INIT.includes(y.c)) si(1, `${x.c} inicia y ${y.c} entra detrás`);
    else if (T.FRONT.includes(x.c) && T.STILL.includes(y.c)) si(.8, `${x.c} le hace frente a ${y.c}`);
  }
  if (a.r + b.r === 7 && a.r > 2 && b.r > 2 && T.STILL.includes(a.c) && T.STILL.includes(b.c)) si(-1.5, 'Ninguno de los dos tiene escape en la línea de bot');
  return {...junta(m), n: d?.n || 0, sin: !m.length};
}
/* con quién le va mejor de ese rol; libre dice si todavía se puede elegir */
export function mejores(a, r, A, nom, libre) {
  if (!A) return []; return A.l.filter(y => y.r === r && y.n >= 200).map(y => ({c: nom(y.c), v: (y.w - y.n * A.m) / (y.n + 400), p: y.w / y.n * 100})).filter(y => y.c && y.v > 0 && libre(y.c)).sort((x, y) => y.v - x.v).slice(0, 2);
}
/* a contra el rival e. duelo: {w: %, n} de la línea, mio: {w, l} del jugador contra ese campeón, solo si van a la misma línea */
export function contra(a, e, duelo, mio, nombre, T) {
  const m = [], si = (v, t) => m.push({v, t}), linea = a.r === e.r, x = linea ? .6 : 1;
  if (duelo) si((duelo.w - 50) * duelo.n / (duelo.n + 150), `En línea gana ${de(duelo.w)}% de ${mil(duelo.n)} partidas`);
  if (mio) si(((mio.w + 3) / (mio.w + mio.l + 6) - .5) * 12, `${nombre} va ${mio.w}-${mio.l} contra ${e.c} en SoloQ`);
  if (T.STILL.includes(a.c)) { if (T.HOOK.includes(e.c)) si(-1.6 * x, `No tiene escape contra el gancho de ${e.c}`); else if (T.DIVE.includes(e.c)) si(-1.6 * x, `${e.c} le salta encima y no tiene escape`); }
  if (T.STILL.includes(e.c)) { if (T.HOOK.includes(a.c)) si(1.4 * x, `Su gancho agarra a ${e.c}, que no tiene escape`); else if (T.DIVE.includes(a.c)) si(1.4 * x, `Llega fácil a ${e.c}, que no tiene escape`); }
  if (PROTEGE.includes(a.c) && T.DIVE.includes(e.c)) si(1.3 * x, `Protege a los suyos de ${e.c}`);
  else if (CORTA.includes(a.c) && T.INIT.includes(e.c)) si(1 * x, `Frena la entrada de ${e.c}`);
  if (PROTEGE.includes(e.c) && T.DIVE.includes(a.c)) si(-1 * x, `${e.c} protege de sus entradas`);
  else if (CORTA.includes(e.c) && T.INIT.includes(a.c)) si(-1 * x, `${e.c} frena su entrada`);
  if (TANQUES.includes(a.c) && T.FRONT.includes(e.c)) si(1.3 * x, `Derrite a ${e.c}`);
  if (TANQUES.includes(e.c) && T.FRONT.includes(a.c)) si(-1.3 * x, `${e.c} lo derrite`);
  if (ARMADURA.includes(a.c) && T.phys(e.c)) si(1 * x, `Aguanta bien el daño físico de ${e.c}`);
  if (MAGICA.includes(a.c) && T.mag(e.c)) si(1 * x, `Aguanta bien el daño mágico de ${e.c}`);
  return {...junta(m), sin: !m.length};
}
