// Qué tan seguro es un porcentaje de victorias según cuántas partidas tiene. Lógica pura: n = partidas, w = ganadas.
const Z = 1.96;
/* lo que gana como mínimo, con 95% de confianza (límite inferior de Wilson), de 0 a 100: 8 de 10 vale menos que 560 de 1000 */
export function seguro(w, n) {
  if (!(n > 0)) return 0; const p = Math.min(1, w / n), z = Z * Z / n;
  return (p + z / 2 - Z * Math.sqrt(Math.max(0, p * (1 - p)) / n + z / n / 4)) / (1 + z) * 100;
}
/* a gana más que b y la diferencia no es casualidad. a y b: [n, w] */
export function claro([a, x], [b, y]) {
  if (!a || !b) return false; const p = x / a, q = y / b;
  return p - q > Z * Math.sqrt(p * (1 - p) / a + q * (1 - q) / b);
}
/* de mejor a peor por lo que gana como mínimo. Lo que casi nadie usa (min) va después; bono: puntos que suma el rival.
   Si la primera empata con otra que se usa bastante más, manda la más usada */
export function ordenar(l, n, w, min = 0, bono = () => 0) {
  const raro = x => n(x) < min ? 1 : 0, r = l.map(x => ({x, r: raro(x), b: bono(x), s: seguro(w(x), n(x))})).sort((a, c) => a.r - c.r || c.s + c.b - a.s - a.b);
  if (r.length > 1 && !r[0].r) {
    const t = r[0], i = r.findIndex((y, k) => k && !y.r && t.b - y.b < .5 && n(y.x) > n(t.x) * 1.5 && !claro([n(t.x), w(t.x)], [n(y.x), w(y.x)]) && !r.some((q, j) => j && j !== k && !q.r && t.b - q.b < .5 && n(q.x) > n(y.x) && !claro([n(t.x), w(t.x)], [n(q.x), w(q.x)])));
    if (i > 0) r.unshift(...r.splice(i, 1));
  }
  return r.map(y => y.x);
}
/* una página de runas que usa menos de esto, frente a la más usada, no se recomienda: suele ser de quien solo juega ese campeón */
export const RARA = .05;
/* la etiqueta de una opción frente a las demás. e: la elegida, l: todas, cada una [n, w] */
export function fe(e, l) {
  if (!e || !e[0]) return null; if (e[0] < 150) return ['po', 'Pocas partidas', 'Tiene menos de 150 partidas: el porcentaje todavía puede cambiar mucho.'];
  const o = l.filter(y => y !== e && y[0] >= 150); if (!o.length) return null;
  if (o.some(y => claro(y, e))) return ['ot', 'Otra gana más', 'Hay otra opción que gana más, y la diferencia no es casualidad.'];
  return o.every(y => claro(e, y)) ? ['si', 'Segura', 'Gana más que las demás y tiene partidas de sobra para asegurarlo.'] : ['pa', 'Pareja', 'Empata con otra opción: la diferencia es tan pequeña que puede ser casualidad.'];
}

/* ---------- el cruce exacto sumado a lo general ---------- */
/* cuántas partidas «pesa» lo general: con menos que eso en el cruce manda lo general, con más manda el cruce */
const PESO = 600, tot = l => l.reduce((a, x) => [a[0] + x.play, a[1] + x.win], [0, 0]);
const idR = x => [x.id, x.primary_page_id, x.secondary_page_id].join(), idV = x => [x.primary_rune_ids, x.secondary_rune_ids, x.stat_mod_ids].join('/'), idL = x => (x.ids || []).join();
/* v = las partidas contra ese rival, g = todas. Las partidas quedan las generales y las victorias se mueven según lo que diga el cruce */
function suma(v, g, id, hondo) {
  if (!g?.length) return v || []; if (!v?.length) return g; const [vn, vw] = tot(v), [gn, gw] = tot(g), pg = gw / gn, base = (vw + 300 * pg) / (vn + 300) - pg, V = new Map(v.map(x => [id(x), x]));
  const mez = (x, y) => { const p = x.win / x.play + base, q = Math.max(.02, Math.min(.98, ((y?.win || 0) + PESO * p) / ((y?.play || 0) + PESO))); return Math.round(q * x.play); };
  const r = g.filter(x => x.play).map(x => { const y = V.get(id(x)); V.delete(id(x)); const s = {...x, win: mez(x, y)}; if (hondo && x.builds) { const B = new Map((y?.builds || []).map(z => [idV(z), z])); s.builds = x.builds.map(z => z.play ? {...z, win: mez(z, B.get(idV(z)))} : z); } return s; });
  // lo que solo aparece en el cruce entra si tiene partidas
  for (const y of V.values()) if (y.play >= 30) r.push({...y, win: Math.round((y.win + PESO * (pg + base)) / (y.play + PESO) * y.play)});
  return r;
}
export function mezcla(v, g) {
  if (!v) return g; const r = {...v, counters: g.counters};
  r.rune_pages = suma(v.rune_pages, g.rune_pages, idR, true); for (const k of ['summoner_spells', 'starter_items', 'boots', 'core_items', 'last_items', 'skill_masteries']) r[k] = suma(v[k], g[k], idL);
  r.cruce = {ru: tot(v.rune_pages || [])[0], co: tot(v.core_items || [])[0]}; return r;
}

/* ---------- runas pieza por pieza ---------- */
/* cuánto gana cada runa menor comparada con las de su misma fila, siempre con la misma runa clave y el mismo árbol, y dentro de la misma página */
const fila = (arb, t, i) => arb?.[t]?.findIndex((f, k) => k && f.includes(i)) ?? -1;
function paginas(ru, v, lado) { return ru.filter(x => x.v[0]?.[1][0] === v[1][0] && x.a === v[0] && (!lado || x.b === v[2])); }
const lleva = (q, lado, i) => q[lado ? 3 : 1].includes(i), junta = (P, lado, i) => P.reduce((a, x) => { for (const q of x.v) if (lleva(q, lado, i)) { a[0] += q[5]; a[1] += q[6]; } return a; }, [0, 0]);
/* se comparan muchas runas a la vez y alguna sale mejor por suerte: por eso aquí se pide 99% de confianza y 500 partidas */
const ZR = 2.58;
/* b le gana a a: se compara página por página y se promedia, para no premiar a una runa por venir en una página mejor */
function mejor(P, lado, a, b) {
  let s = 0, d = 0, e = 0, m = 0; for (const x of P) { const [n, w] = junta([x], lado, a), [k, y] = junta([x], lado, b); if (n < 20 || k < 20) continue; const h = n * k / (n + k), p = w / n, q = y / k; s += h; d += h * (q - p); e += h * h * (p * (1 - p) / n + q * (1 - q) / k); m += k; }
  return s && m >= 500 && d / s >= .01 && d > ZR * Math.sqrt(e) ? d / s * 100 : 0;
}
export function piezaRuna(ru, v, arb, lado, i) {
  const P = paginas(ru, v, lado), f = fila(arb, v[lado ? 2 : 0], i); if (f < 1) return null; const [n, w] = junta(P, lado, i); let o = null;
  for (const j of arb[v[lado ? 2 : 0]][f]) if (j !== i && !lleva(v, lado, j)) { const g = mejor(P, lado, i, j); if (g > (o?.g || 0)) o = {i: j, g}; }
  return {n, w, o};
}
/* cambia hasta dos runas menores de cada página por la de su fila que gana más, solo si la diferencia es clara */
export function pulir(ru, arb) {
  if (!arb) return ru;
  return ru.map(x => {
    let v = x.v[x.m ?? 0], hechos = []; if (!v || !v[5]) return x;
    for (let k = 0; k < 2; k++) {
      let c = null; for (const lado of [0, 1]) for (const i of lado ? v[3] : v[1].slice(1)) { const q = piezaRuna(ru, v, arb, lado, i)?.o; if (q && !hechos.some(h => h[0] === q.i) && q.g > (c?.g || 0)) c = {lado, i, j: q.i, g: q.g}; }
      if (!c) break; const s = l => l.map(i => i === c.i ? c.j : i); v = c.lado ? [v[0], v[1], v[2], s(v[3]), v[4], v[5], v[6]] : [v[0], s(v[1]), v[2], v[3], v[4], v[5], v[6]]; hechos.push([c.i, c.j, c.g]);
    }
    if (!hechos.length) return x; const id = q => [q[1], [...q[3]].sort(), q[4]].join('/'), ya = x.v.findIndex(q => id(q) === id(v)); if (ya >= 0) return {...x, m: ya, pul: hechos};
    return {...x, v: [...x.v, v], m: x.v.length, pul: hechos};
  });
}
