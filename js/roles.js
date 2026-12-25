// Qué mejorar en cada línea: lo que de verdad cambia al subir de rango, comparado con la persona, su rival y su rango. Lógica pura.
// Medido en 1.421 clasificatorias de LAN de 15 minutos o más (más de 100 por rango, de Hierro a Gran Maestro), según OP.GG, 24 de diciembre de 2026.
export const MUESTRA = '1.421 clasificatorias de LAN', RAN = ['IRON', 'BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'EMERALD', 'DIAMOND', 'MASTER', 'GRANDMASTER'];
/* promedios de Hierro a Gran Maestro y Retador. cs: CS por minuto; mu: muertes, wa: centinelas puestos y cw: de control, cada 30 minutos; kp: % de las bajas del equipo; pd: % del daño del equipo */
export const NOR = [
  {cs: [5.4, 5.5, 5.9, 6.2, 6.6, 6.6, 7.0, 7.1, 7.3], mu: [6.6, 6.5, 6.7, 6.8, 6.2, 6.6, 6.2, 6.1, 5.4], cw: [.2, .5, .7, .7, .7, 1.0, 1.0, 1.0, 1.2], wa: [8.5, 9.8, 9.8, 9.9, 10.0, 10.2, 10.0, 10.2, 10.8]},
  {cs: [5.5, 5.8, 6.2, 6.1, 6.4, 6.6, 6.8, 7.2, 7.3], kp: [43.5, 43.3, 48.1, 47.3, 48.4, 48.0, 52.7, 53.3, 55.7], mu: [7.1, 6.6, 6.5, 7.0, 6.4, 6.4, 6.0, 5.8, 5.5], cw: [.6, .5, 1.4, 1.3, 1.7, 1.9, 2.3, 2.3, 2.6], wa: [8.4, 8.4, 8.2, 8.0, 7.1, 5.9, 6.4, 6.0, 5.8]},
  {cs: [4.9, 5.4, 5.7, 5.9, 6.2, 6.8, 6.8, 7.2, 7.3], mu: [7.0, 7.1, 6.8, 7.2, 6.7, 6.4, 6.2, 5.9, 5.9], kp: [43.6, 42.8, 45.3, 42.2, 43.3, 42.6, 44.5, 46.0, 48.5], cw: [.4, .6, .7, 1.0, 1.1, 1.2, 1.4, 1.4, 1.4], wa: [9.5, 10.1, 10.8, 10.7, 10.7, 10.3, 11.0, 10.4, 10.0]},
  {cs: [5.1, 5.6, 6.0, 6.4, 6.8, 7.2, 7.3, 7.8, 8.0], pd: [20.7, 21.3, 21.4, 22.9, 23.1, 23.9, 24.5, 24.5, 24.5], mu: [7.1, 7.3, 6.8, 7.2, 7.2, 6.8, 6.5, 6.4, 6.1], kp: [44.5, 45.1, 46.3, 47.5, 47.8, 49.4, 49.3, 49.9, 50.6], cw: [.5, .6, .9, .9, .9, 1.0, 1.0, 1.1, 1.3], wa: [9.1, 9.4, 10.0, 10.3, 10.4, 9.9, 9.7, 9.8, 10.2]},
  {wa: [21.8, 22.5, 25.3, 26.8, 27.7, 30.9, 33.7, 35.2, 38.0], cw: [3.2, 3.6, 4.8, 5.8, 6.6, 7.4, 9.2, 9.9, 11.3], kp: [45.8, 48.0, 50.3, 51.0, 52.3, 55.0, 56.8, 57.6, 59.2], mu: [6.9, 7.1, 6.7, 7.3, 7.1, 6.5, 6.8, 6.2, 6.0]}
];
/* cuánto manda cada número en cada línea, según lo que cambia entre rangos y entre ganar y perder. 0 = se enseña pero no se juzga: en jungla el amuleto se cambia por el lente */
const PESO = [{cs: 1, mu: .9, cw: .5, wa: .3}, {cs: 1, kp: .8, mu: .9, cw: .8, wa: 0}, {cs: 1, mu: .9, kp: .5, cw: .45, wa: .25}, {cs: 1.1, pd: .7, mu: .9, kp: .5, cw: .35, wa: .2}, {wa: 1.1, cw: 1, kp: .9, mu: .8}];
/* diferencia desde la que importa. En soporte la visión se cuenta en otra escala */
const UMB = {cs: .4, mu: .8, kp: 4, pd: 2, wa: 1.5, cw: .7}, umb = (k, r) => r === 4 && k === 'wa' ? 4 : r === 4 && k === 'cw' ? 1.5 : UMB[k];
export const NOM = {cs: 'CS por minuto', mu: 'Muertes', kp: 'Participación en bajas', pd: 'Tu parte del daño', wa: 'Centinelas puestos', cw: 'Centinelas de control'}, UNI = {kp: '%', pd: '%'};
/* los textos llevan «[tuyo|de otra persona]», como en mejorar.js */
const FALTA = {cs: '[Te|Le] falta farmear', mu: 'Muere[s|] de más', kp: 'Llega[s|] a pocas peleas', pd: 'Hace[s|] poco daño para la línea', wa: 'Pone[s|] pocos centinelas', cw: 'Compra[s|] pocos centinelas de control'};
const BIEN = {cs: 'el farmeo', mu: 'morir poco', kp: 'estar en las peleas', pd: 'el daño', wa: 'los centinelas', cw: 'los centinelas de control'};
export const QUE = [
  {cs: 'Empuja la oleada antes de volver a base y no la sueltes por una pelea que no ganas: en top, el farmeo pesa más que ir a todas las peleas.', mu: 'Si avanzas sin ver al jungla rival, quien pierde eres tú. Pon visión en el río y quédate de tu lado hasta verlo.', cw: 'Compra uno en cada vuelta a base y ponlo en el río: así ves venir al jungla rival.', wa: 'Usa el amuleto cada vez que se carga: con dos guardados ya estás perdiendo uno.'},
  {cs: 'Entre un gank y otro, limpia siempre el campamento más cercano. Si nadie pelea, estás limpiando.', kp: 'Al terminar cada campamento mira el mapa: si una línea puede pelear, ve hacia allá antes de que empiece.', mu: 'No entres a su jungla ni a un gank sin saber dónde está el otro jungla. Una muerte tuya les regala el objetivo.', cw: 'Compra uno en cada vuelta a base y ponlo en el próximo objetivo.', wa: ''},
  {cs: 'Empuja tu oleada antes de moverte. Después del minuto 15, toma la de mid y la oleada lateral más cercana.', mu: 'Juega del lado donde tienes visión. Si falta el jungla rival, retrocede a tu torre.', kp: 'Con la oleada empujada, camina hacia el río y llega antes que el mid rival.', cw: 'Compra uno al volver a base y ponlo en una entrada del río.', wa: 'Usa el amuleto cada vez que se carga, de un lado y del otro de tu línea.'},
  {cs: 'Es lo que más separa a los rangos en ADC. Después de la línea, si nadie pelea, ve a la oleada más cercana con tu equipo a la vista.', pd: 'Pega desde que empieza la pelea a quien tengas más cerca. Esperar el blanco perfecto es daño que no haces.', mu: 'Deja que otra persona vaya al frente y nunca empujes a solas una línea lateral sin ver a tres rivales.', kp: 'Cuando caiga la primera torre de bot, muévete a mid con tu equipo.', cw: 'Compra uno cuando te sobren 75 de oro: ayuda a que tu soporte no cuide solo la línea.', wa: 'Usa el amuleto cada vez que se carga, sobre todo antes del dragón.'},
  {wa: 'Vacía tu objeto de soporte antes de volver a base y deja la visión un minuto antes de cada objetivo.', cw: 'Ten siempre uno puesto y otro en la bolsa. Al volver a base, lo primero es reponerlo.', kp: 'Con tu ADC a salvo en la torre o en base, acompaña a tu jungla o a tu mid.', mu: 'No vayas a solas a poner visión si faltan rivales en el mapa: camina con tu jungla.'}
];
const KR = t => { const k = String(t || '').split(' ')[0].toUpperCase(); return k === 'CHALLENGER' ? 'GRANDMASTER' : k; };
const dano = o => { const t = l => l.reduce((a, y) => a + (y.dm || 0), 0); return [o.nos, o.riv].map((e, i) => { const y = i ? o.e : o.y, s = t(e.p); return y && s ? y.dm / s * 100 : NaN; }); };
const SACA = {cs: o => [o.y.cs, o.e?.cs], mu: o => [o.y.d, o.e?.d], wa: o => [o.y.wa, o.e?.wa], cw: o => [o.y.cw, o.e?.cw], kp: o => [o.y.kp, o.e?.kp], pd: dano};
/* O = sus partidas (resumen.js suyas); r = la línea; rango: «Emerald 4» o vacío. Con menos de cinco partidas en esa línea no se juzga: queda la guía de su rango */
export function rol(O, r, rango) {
  const g = O.filter(o => o.y.r === r && o.m >= 15), n = g.length, i = RAN.indexOf(KR(rango)), hay = n >= 5, U = n ? Math.max(1, Math.sqrt(10 / n)) : 1;
  const L = Object.keys(PESO[r]).map(k => {
    const s = k === 'mu' ? -1 : 1, f = q => { const v = g.map(o => [SACA[k](o)[q], o.m]).filter(x => Number.isFinite(x[0])); if (v.length < 5) return null; return k === 'kp' || k === 'pd' ? v.reduce((a, x) => a + x[0], 0) / v.length : v.reduce((a, x) => a + x[0], 0) / v.reduce((a, x) => a + x[1], 0) * (k === 'cs' ? 1 : 30); };
    const yo = f(0), el = f(1), T = NOR[r][k], nor = i < 0 ? null : T[i], base = nor ?? el, u = umb(k, r) * U, falta = yo === null || base === null ? 0 : (base - yo) * s, p = PESO[r][k];
    /* el próximo rango en el que ya se nota la diferencia con lo suyo; si está por debajo de lo normal, con lo de su rango */
    const de = i < 0 ? 0 : yo !== null && (yo - T[i]) * s > 0 ? yo : T[i], j = i < 0 ? -1 : T.findIndex((v, q) => q > i && (v - de) * s >= umb(k, r) * .5);
    return {k, yo, el, nor, v: yo === null || !p ? 0 : falta >= u ? -1 : falta <= -u ? 1 : 0, pesa: falta / u * p, meta: j < 0 ? null : {r: RAN[j], v: T[j]}, sube: (T[8] - T[0]) * s / umb(k, r) * p};
  });
  const peor = L.filter(x => x.v < 0).sort((a, b) => b.pesa - a.pesa)[0] || null, bien = L.filter(x => x.v > 0).sort((a, b) => a.pesa - b.pesa), clave = [...L].sort((a, b) => b.sube - a.sube)[0];
  /* sin nada por debajo, toca lo que falta para el rango que sigue */
  const sigue = peor ? null : L.filter(x => x.meta && PESO[r][x.k] >= .45 && x.yo !== null).sort((a, b) => PESO[r][b.k] - PESO[r][a.k])[0] || null;
  return {n, r, hay, k: i < 0 ? null : RAN[i], L, peor, sigue, clave, t: !hay ? '' : peor ? FALTA[peor.k] : bien[0] ? 'Lo mejor en esta línea: ' + BIEN[bien[0].k] : 'Va[s|] parejo en todo'};
}
