// Números de un perfil: últimas partidas, estadísticas de la cuenta y de cada campeón. Lógica pura: recibe partidas ya leídas.
// Riot empareja por nivel, así que quien tuvo enfrente en su misma línea es la medida de su rango.
const media = l => l.length ? l.reduce((a, x) => a + x, 0) / l.length : 0, kda = y => (y.k + y.a) / Math.max(1, y.d);
export const MINIMO = 5;
const cabe = x => !x.r && x.d >= 300;
/* sus partidas completas, con quien tuvo enfrente. lin: 0 a 4 para quedarse con una sola línea */
export const suyas = (X, lin = -1, p = 'Y') => X.filter(cabe).map(x => { const nos = x.de(p), y = nos?.p.find(z => z.p === p), riv = nos === x.nos ? x.riv : x.nos; return y && {x, y, nos, riv, w: nos.w, m: x.d / 60, e: y.r >= 0 ? riv.p.find(z => z.r === y.r) : null}; }).filter(o => o && (lin < 0 || o.y.r === lin));
export const cuenta = O => { const s = k => O.reduce((a, o) => a + o.y[k], 0), w = O.filter(o => o.w).length; return {n: O.length, w, l: O.length - w, pct: O.length ? Math.round(w / O.length * 100) : 0, k: s('k'), d: s('d'), a: s('a'), cm: media(O.map(o => o.y.cm))}; };

/* cada fila: qué se compara en una partida, lo suyo y lo del rival. menos: gana quien tiene menos. sin: línea a la que no se le mide */
const GRUPOS = [
  ['Recursos', [
    {k: 'cs', n: 'CS', f: o => [o.y.cs, o.e.cs], sin: 4}, {k: 'oro', n: 'Oro', f: o => [o.y.g, o.e.g]}, {k: 'nivel', n: 'Nivel', f: o => [o.y.nv, o.e.nv]}]],
  ['Combate', [
    {k: 'kp', n: 'Participación en bajas', f: o => [o.y.kp, o.e.kp]}, {k: 'kda', n: 'KDA', f: o => [kda(o.y), kda(o.e)]}, {k: 'dano', n: 'Daño a campeones', f: o => [o.y.dm, o.e.dm]}, {k: 'muertes', n: 'Morir menos', f: o => [o.y.d, o.e.d], menos: 1}]],
  ['Objetivos', [
    {k: 'dragones', n: 'Dragones', f: o => [o.nos.d, o.riv.d]}, {k: 'larvas', n: 'Larvas y Heraldo', f: o => [o.nos.l + o.nos.h * 3, o.riv.l + o.riv.h * 3]}, {k: 'baron', n: 'Barón', f: o => [o.nos.b, o.riv.b]}, {k: 'torres', n: 'Torres', f: o => [o.nos.t, o.riv.t]}], 1],
  ['Visión', [
    {k: 'wards', n: 'Centinelas puestos', f: o => [o.y.wa, o.e.wa]}, {k: 'control', n: 'Centinelas de control', f: o => [o.y.cw, o.e.cw]}, {k: 'limpia', n: 'Centinelas limpiados', f: o => o.y.wk === undefined || o.y.wk === '' ? null : [+o.y.wk, +o.e.wk]}]]
];
/* en cuántas partidas le gana a su rival de línea (0 a 100); un empate cuenta la mitad y si nadie hizo nada no cuenta */
export function duelos(O) {
  const g = O.filter(o => o.e);
  const l = GRUPOS.map(([n, F, eq]) => {
    const f = F.map(q => { const v = g.filter(o => o.y.r !== q.sin).map(q.f).filter(z => z && z[0] + z[1] > 0); if (v.length < MINIMO) return null; const gana = v.reduce((s, [a, b]) => s + (a === b ? .5 : a > b === !q.menos ? 1 : 0), 0); return {k: q.k, n: q.n, v: Math.round(gana / v.length * 100), t: v.length}; }).filter(Boolean);
    return f.length && {n, eq: !!eq, f, v: Math.round(media(f.map(x => x.v)))};
  }).filter(Boolean);
  return {n: g.length, l};
}
/* qué parte de lo que hace su equipo es suya, y la de quien tuvo enfrente en el suyo */
export function partes(O) {
  const g = O.filter(o => o.e), de = (y, T, k) => { const s = T.p.reduce((a, z) => a + z[k], 0); return s ? y[k] / s * 100 : 0; }; if (g.length < MINIMO) return [];
  return [['Daño a campeones', 'dm'], ['Daño recibido', 'tk'], ['Oro', 'g'], ['Bajas', 'k']].map(([n, k]) => ({n, a: media(g.map(o => de(o.y, o.nos, k))), b: media(g.map(o => de(o.e, o.riv, k)))}));
}
/* lo que cambia cuando gana y cuando pierde */
export function cambia(O) {
  const G = O.filter(o => o.w), P = O.filter(o => !o.w); if (G.length < 3 || P.length < 3) return [];
  const sop = O.filter(o => o.y.r === 4).length * 2 > O.length;
  return [['Muertes', o => o.y.d, 1], ['Participación', o => o.y.kp, 0, '%'], ['Daño por minuto', o => o.y.dm / o.m, 0], sop ? ['Centinelas', o => o.y.wa, 1] : ['CS por minuto', o => o.y.cm, 1]].map(([n, f, d, u = '']) => ({n, g: media(G.map(f)), p: media(P.map(f)), d, u}));
}
/* cómo le va según lo que dura la partida */
export const duran = O => [['Menos de 25 min', 0, 1500], ['De 25 a 32 min', 1500, 1920], ['Más de 32 min', 1920, 1e9]].map(([n, a, b]) => { const l = O.filter(o => o.x.d >= a && o.x.d < b), w = l.filter(o => o.w).length; return {n, w, l: l.length - w, pct: l.length ? Math.round(w / l.length * 100) : null}; });
export function campeones(O) {
  const C = {}; for (const o of O) { const c = C[o.y.c] ??= {c: o.y.c, w: 0, l: 0, k: 0, d: 0, a: 0, cm: 0, dm: 0, r: [0, 0, 0, 0, 0]}; c[o.w ? 'w' : 'l']++; for (const k of ['k', 'd', 'a', 'cm']) c[k] += o.y[k]; c.dm += o.y.dm / o.m; if (o.y.r >= 0) c.r[o.y.r]++; }
  return Object.values(C).map(c => ({...c, n: c.w + c.l, cm: c.cm / (c.w + c.l), dm: c.dm / (c.w + c.l)})).sort((a, b) => b.n - a.n || b.w - a.w);
}
/* contra qué campeones de su línea gana y pierde; hace falta haberlos visto dos veces */
export function rivales(O) {
  const C = {}; for (const o of O) if (o.e) { const c = C[o.e.c] ??= {c: o.e.c, w: 0, l: 0}; c[o.w ? 'w' : 'l']++; }
  const l = Object.values(C).filter(c => c.w + c.l > 1);
  return {bien: l.filter(c => c.w > c.l).sort((a, b) => b.w - b.l - a.w + a.l || b.w - a.w).slice(0, 4), mal: l.filter(c => c.l > c.w).sort((a, b) => b.l - b.w - a.l + a.w || b.l - a.l).slice(0, 4)};
}
/* con cuántos campeones se reparte. Los cortes son nuestros, para 20 partidas o más */
export const reparto = n => n <= 6 ? 0 : n <= 14 ? 1 : 2;

/* un elogio o un regaño, siempre con su número de verdad */
const FRASES = {
  cs: ['Los súbditos ya piden una orden de alejamiento.', 'Hay súbditos que siguen esperando a que alguien pase por ellos.'],
  oro: ['La tienda debería darle descuento de cliente frecuente.', 'El rival compra primero y encima deja propina.'],
  nivel: ['Llega antes que nadie a todo, menos a dormir.', 'La experiencia estaba ahí, al ladito de los súbditos.'],
  kp: ['Donde hay pelea, ahí está.', 'Cinco contra cinco, dicen. A veces parecía cuatro contra cinco.'],
  kda: ['Ese marcador se puede enseñar en la mesa familiar.', 'Mejor no abrir el marcador delante de visitas.'],
  dano: ['El enemigo todavía siente los golpes.', 'Hubo abrazos con más daño.'],
  muertes: ['La pantalla gris casi no le conoce la cara.', 'La pantalla gris ya le guarda el sitio.'],
  dragones: ['Los dragones deberían pagarle renta al equipo.', 'Los dragones mandan saludos: hace rato que nadie los visita.'],
  larvas: ['Ni una larva duerme tranquila.', 'Las larvas cenaron en paz.'],
  baron: ['El Barón ya reconoce sus pasos.', 'El Barón manda decir que la puerta sigue abierta.'],
  torres: ['Buen futuro en demoliciones.', 'Las torres rivales van a cumplir años.'],
  wards: ['Con tanta luz, el mapa parece feria.', 'El mapa, a oscuras. Ni en Navidad ponen tan pocas luces.'],
  control: ['El río es suyo y hay escrituras.', 'Los centinelas de control cuestan 75. Valen la pena, de verdad.'],
  limpia: ['No deja un centinela enemigo con vida.', 'Los centinelas enemigos se jubilaron tranquilos.']
};
export function frase(D, buena, i = 0) {
  const l = D.l.flatMap(g => g.f).filter(x => buena ? x.v >= 50 : x.v < 50).sort((a, b) => buena ? b.v - a.v : a.v - b.v).slice(0, 5); if (!l.length) return '';
  const x = l[i % l.length]; return {k: x.k, n: x.n, v: x.v, t: FRASES[x.k][buena ? 0 : 1]};
}
