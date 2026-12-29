// Opciones de cada campeón (runas, hechizos, builds y habilidades), leídas de OP.GG al momento por rango, cola, servidor y rival. Lógica pura.
import {ordenar, mezcla, RARA} from './confianza.js?v=20261229e';
import {conPocion, inicios} from './catalogo.js?v=20261229e';
const API = 'https://lol-api-champion.op.gg/api/', LIN = ['top', 'jungle', 'mid', 'adc', 'support', 'none']; // none: ARAM, que no tiene líneas
/* rangos del menú: los que terminan en _plus suman ese rango y los de arriba */
export const RANGOS = [['Sumando los de arriba', {master_plus: 'Maestro o más', diamond_plus: 'Diamante o más', emerald_plus: 'Esmeralda o más', platinum_plus: 'Platino o más', gold_plus: 'Oro o más', all: 'Todos los rangos'}],
  ['Un solo rango', {challenger: 'Retador', grandmaster: 'Gran Maestro', master: 'Maestro', diamond: 'Diamante', emerald: 'Esmeralda', platinum: 'Platino', gold: 'Oro', silver: 'Plata', bronze: 'Bronce', iron: 'Hierro'}]];
export const RN = Object.assign({}, ...RANGOS.map(x => x[1]));
export const REG = {global: 'Todo el mundo', lan: 'LAN', las: 'LAS', br: 'Brasil', na: 'Norteamérica', euw: 'Europa Oeste', eune: 'Europa Este', kr: 'Corea'};
/* cuántas partidas hacen falta para fiarse de cada parte */
const MIN = {ru: 100, sp: 120, st: 60, bo: 100, co: 30, sk: 60, la: 200, cu: 1};
/* a un rango suelto con pocas partidas lo completa el grupo que lo incluye */
const SUBE = {gold: 'gold_plus', platinum: 'platinum_plus', emerald: 'emerald_plus', diamond: 'diamond_plus', master: 'master_plus', grandmaster: 'master_plus', challenger: 'master_plus'};
const suma = l => (l || []).reduce((a, x) => a + x.play, 0);
const CAMPO = {ru: 'rune_pages', sp: 'summoner_spells', st: 'starter_items', bo: 'boots', co: 'core_items', sk: 'skill_masteries', la: 'last_items', cu: 'counters'};
const basta = (d, k) => k === 'co' ? (d.core_items?.[0]?.play || 0) >= MIN.co && suma(d.core_items) >= 400 : k === 'cu' ? (d.counters || []).filter(x => x.play >= 40).length > 5 : suma(d[CAMPO[k]]) >= MIN[k];

const guarda = new Map();
export const clave = p => [p.reg, p.cola, p.c, p.r, p.k, p.vs || 0].join('/');
async function bajar(reg, cola, c, r, k, vs) {
  const u = API + `${reg}/champions/${cola}/${c}/${LIN[r]}?tier=${k}` + (vs ? '&target_champion=' + vs : '');
  for (let n = 0; ; n++) try {
    const x = await fetch(u, {signal: AbortSignal.timeout(9000), referrerPolicy: 'no-referrer', credentials: 'omit'});
    if (!x.ok) throw Error(x.status);
    const j = await x.json(); if (!j?.data?.rune_pages) throw Error('formato'); return j.data;
  } catch (e) { if (n) throw e; }
}
/* lo pedido y, si a una parte le faltan partidas, esa parte se toma de un grupo más grande y se avisa en «de» */
async function leer(p) {
  // contra un rival se leen las dos cosas: el cruce y lo general; el cruce mueve los números según cuántas partidas tenga
  const [cr, ge] = await Promise.all([bajar(p.reg, p.cola, p.c, p.r, p.k, p.vs).catch(e => { if (!p.vs) throw e; return null; }), p.vs ? bajar(p.reg, p.cola, p.c, p.r, p.k).catch(() => null) : null]);
  if (!cr && !ge) throw Error('sin datos'); const d = p.vs && ge ? mezcla(cr, ge) : cr, de = {}, P = Object.keys(CAMPO), falta = () => P.filter(k => !basta(de[k]?.d || d, k));
  const pasos = p.cola === 'aram' ? [] : [p.cola === 'flex' && [p.reg, 'ranked', p.k, 'SoloQ'], p.reg !== 'global' && ['global', 'ranked', p.k, 'todo el mundo'], SUBE[p.k] && ['global', 'ranked', SUBE[p.k], RN[SUBE[p.k]]], p.k !== 'all' && ['global', 'ranked', 'all', RN.all]].filter(Boolean);
  const hecho = new Set([[p.reg, p.cola, p.k, 0].join()]);
  for (const [reg, cola, k, t] of pasos) {
    if (!falta().length) break;
    const id = [reg, cola, k, 0].join(); if (hecho.has(id)) continue; hecho.add(id);
    const e = await bajar(reg, cola, p.c, p.r, k).catch(() => null); if (!e) continue;
    for (const q of falta()) if (basta(e, q) || suma(e[CAMPO[q]]) > suma((de[q]?.d || d)[CAMPO[q]])) de[q] = {d: e, t};
  }
  const v = (k, piso) => porVictorias((de[k]?.d || d)[CAMPO[k]] || [], x => x.play, x => x.win, piso), uso = k => (de[k]?.d || d)[CAMPO[k]] || [], s = d.summary?.positions?.find(x => x.name === LIN[p.r].toUpperCase())?.stats || (p.cola === 'aram' ? d.summary?.average_stats : null);
  return {cruce: d.cruce || null, de: Object.fromEntries(Object.entries(de).map(([k, x]) => [k, x.t])), n: s?.play || 0, w: s ? s.win_rate * 100 : 0, uso: s ? s.pick_rate * 100 : 0, ban: s ? s.ban_rate * 100 : 0, du: (d.game_lengths || []).map(x => [x.game_length, x.rate * 100]), puesto: s?.tier_data?.rank || 0, tam: d.trends?.total_position_rank || 0,
    ru: v('ru', RARA).map(x => { const l = x.builds.map(y => [y.primary_page_id, y.primary_rune_ids, y.secondary_page_id, y.secondary_rune_ids, y.stat_mod_ids, y.play, y.win]);
      return {a: x.primary_page_id, b: x.secondary_page_id, n: x.play, w: x.win, v: l, m: l.indexOf(porVictorias(l.filter((y, i) => !i || y[5] >= 50), y => y[5], y => y[6], .08)[0])}; }).filter(x => x.v.length),
    sp: v('sp', .15).slice(0, 5).map(x => [x.ids, x.play, x.win]), st: inicios(uso('st').map(x => [x.ids, x.play, x.win])), bo: v('bo', .1).map(x => [x.ids, x.play, x.win]), co: uso('co').map(x => [x.ids, x.play, x.win]), la: v('la', .02).map(x => [x.ids[0], x.play, x.win]), lo: uso('la').map(x => [x.ids[0], x.play, x.win]),
    sk: v('sk', .1).filter(x => x.builds?.[0]?.order?.length).map(x => ({mx: x.ids.join(''), n: x.play, w: x.win, o: [x.builds[0].order.join(''), x.builds[0].play, x.builds[0].win]})), cu: uso('cu').map(x => [x.champion_id, x.play, x.win])};
}
/* lo que ya se leyó se devuelve al instante; si no, se pide y «al» avisa cuando llega. null: en camino; false: no se pudo */
export function opciones(p, al) {
  const id = clave(p), g = guarda.get(id); if (g) { if (!('v' in g) && al) g.al.add(al); return g.v ?? null; }
  const x = {al: new Set(al ? [al] : [])}; guarda.set(id, x); if (guarda.size > 80) guarda.delete(guarda.keys().next().value);
  leer(p).then(v => x.v = v, () => { x.v = false; setTimeout(() => guarda.delete(id), 20000); }).then(() => x.al.forEach(f => f()));
  return null;
}
/* si OP.GG no responde: lo que haya en la copia diaria, juntando las runas y builds de todos los rangos guardados */
export function deCopia(S, x) {
  const unicos = (f, id) => { const m = new Map(); for (const y of [x, ...S]) { const v = f(y); if (v && !m.has(id(v))) m.set(id(v), v); } return [...m.values()]; }, l = k => unicos(y => y[k], v => v[0].join());
  return {de: {}, n: x.n, w: x.w, uso: 0, ban: 0, puesto: 0, tam: 0, copia: true, ru: unicos(y => y.ru, v => v[1][0] + '/' + v[2]).map(v => ({a: v[0], b: v[2], n: v[5], w: v[6], v: [v]})), sp: l('sp'), st: inicios(l('st')), bo: l('bo'), co: l('co'), la: [],
    sk: unicos(y => y.sk && {mx: y.mx, n: y.sk[1], w: y.sk[2], o: y.sk}, v => v.mx), cu: []};
}

/* ---------- builds distintas ---------- */
/* de qué va un objeto: h poder, l letalidad, c crítico, s velocidad de ataque, f daño físico, t aguante */
export function clase(t) { return t.includes('h') ? 'h' : t.includes('l') ? 'l' : t.includes('c') ? 'c' : t.includes('f') ? 'f' : t.includes('s') ? 's' : /[amv]/.test(t) ? 't' : 'u'; }
/* nombre de la build según lo que compra */
export function estilo(ids, O) {
  const T = ids.map(i => O[i]?.[2] || ''), n = f => T.filter(f).length, m = ids.length / 2, k = T.map(clase), q = c => k.filter(x => x === c).length;
  if (q('t') > m) return 'Tanque';
  if (q('h') && !q('c') && ids.filter(i => O[i] && O[i][1] <= 2500).length > m && !n(t => t.includes('f'))) return 'Utilidad';
  if (q('h') + q('t') === ids.length && n(t => t.includes('f')) < m) return q('t') ? 'AP resistente' : 'AP';
  if (n(t => t.includes('l')) >= m) return 'Letalidad';
  if (n(t => t.includes('c')) >= m) return n(t => t.includes('s')) === ids.length ? 'Al impacto' : 'Crítico';
  if (n(t => t.includes('s')) >= m) return 'Al impacto';
  if (n(t => /[amv]/.test(t)) >= m) return 'Peleador';
  return q('h') ? 'Mixta' : 'Daño físico';
}
/* primero lo que gana más como mínimo; lo que casi nadie usa va después */
export function porVictorias(l, n, w, piso = .03) {
  const max = Math.max(...l.map(n), 1), min = Math.max(max * piso, Math.min(100, max * .15));
  return ordenar(l, n, w, min);
}
/* las rutas que empiezan con los mismos dos objetos grandes son la misma build con otro tercero */
export function rutas(co, O, orden = 'gana') {
  const G = [], grande = i => (O[i]?.[1] || 0) >= 1500, tot = co.reduce((a, x) => a + x[1], 0) || 1;
  for (const x of co) {
    if (x[0].some(i => !O[i])) continue;
    const g = x[0].filter(grande); if (g.length < 2) continue;
    const id = g.slice(0, 2).sort((a, b) => a - b).join('-'), y = G.find(z => z.id === id), v = {ids: x[0], fin: g.slice(2), n: x[1], w: x[2]};
    if (y) { y.n += v.n; y.w += v.w; const o = y.v.find(z => z.fin.join() === v.fin.join()); if (o) { o.n += v.n; o.w += v.w; } else y.v.push(v); }
    else G.push({id, v: [v], n: v.n, w: v.w, gr: g});
  }
  const max = Math.max(...G.map(g => g.n), 0), l = G.filter(g => g.n >= Math.max(max > 400 ? 20 : 5, max * .01));
  l.forEach(g => { g.est = estilo(g.gr, O); g.pct = g.n / tot * 100; });
  l.sort((a, b) => b.n - a.n); if (orden === 'gana') l.splice(0, l.length, ...porVictorias(l, g => g.n, g => g.w));
  // que las primeras no sean todas del mismo estilo: si hay otro, siempre sale
  const r = l.slice(0, 6), vis = new Set(r.map(g => g.est)); for (const g of l.slice(6)) if (!vis.has(g.est) && r.length < 8) { vis.add(g.est); r.push(g); }
  // el nombre es el estilo; si se repite, con el objeto (o los dos) que la distingue
  const ya = {}, nom = new Set(); r.forEach(g => { g.v.sort((a, b) => b.n - a.n); const o = ya[g.est] ||= [], x = g.gr.find(i => !o.includes(i)); g.con = !o.length ? [] : x && !nom.has(g.est + x) ? [x] : g.gr.slice(0, 2); nom.add(g.est + g.con[0]); o.push(...g.gr); });
  return r;
}
/* el lugar de cada build según el análisis, sin importar en qué orden se enseñe: 0 es la recomendada, 1 y 2 las que siguen y 9 el resto.
   Con pocas partidas no se puede decir que sea la segunda ni la tercera */
export function lugares(G, R) {
  const max = Math.max(...R.map(g => g.n), 1), min = Math.max(max * .03, Math.min(100, max * .15));
  return G.map(g => { const i = R.findIndex(r => r.id === g.id); return {...g, lug: !i ? 0 : i > 0 && i < 3 && R[i].n >= min ? i : 9}; });
}
/* runas clave que no van con cada estilo de build; se usa solo para no mezclar una página de daño mágico con una compra de tanque, o al revés */
const EXPLOTA = [8229, 8214, 8112, 8128, 8369, 9923], AGUANTE = [8437, 8439, 8465];
const NOVA = {Tanque: EXPLOTA, AP: [8437, 8439, 8008, 8005], Letalidad: AGUANTE, 'Crítico': [8439, 8465, 8229], 'Al impacto': [8439, 8465, 8229, 8214], Peleador: [8439, 8465, 8229, 8214]};
/* la primera página que va con la build y que se juega de verdad; si no hay otra, se queda la que estaba.
   Al quitar las que no van, se vuelve a mirar quién gana entre las que quedan: si empatan, manda la que tiene muchas más partidas */
export function paginaDe(ru, g, G, gana = true) {
  const no = NOVA[g?.est]; if (!no) return 0;
  // con segundo árbol de Valor, una runa de daño sigue siendo página de tanque; en quien se juega de las dos formas, esa no es la de AP
  const mixto = G.some(x => x.est === 'Tanque'), va = x => { const k = x.v[0][1][0]; return g.est === 'Tanque' ? !no.includes(k) || x.b === 8400 : !no.includes(k) && !(g.est === 'AP' && mixto && x.b === 8400); };
  const min = Math.max(50, Math.max(...ru.map(x => x.n), 0) * RARA), i = ru.findIndex((x, i) => va(x) && (!i || x.n >= min));
  if (!gana || i < 1) return Math.max(0, i);
  return ru.indexOf(ordenar(ru.filter(x => va(x) && x.n >= min), x => x.n, x => x.w, min, x => x.pt || 0)[0]);
}
/* las opciones con la página de esa build de primera; la favorita guardada no se toca */
export function conRuna(o, g, G, f, gana = true) {
  if (!o?.ru.length || !g || f?.ru && (g.fav || !f.g)) return o;
  const i = paginaDe(o.ru, g, G, gana); return i ? {...o, ru: alFrente(o.ru, i)} : o;
}
/* cuánto pega un objeto con el estilo de la ruta elegida, para completar los últimos espacios sin mezclar */
export function afin(ids, O) {
  const g = ids.filter(i => (O[i]?.[1] || 0) >= 1500), c = {}; g.forEach(i => { const k = clase(O[i][2]); c[k] = (c[k] || 0) + 1 / g.length; });
  return i => { const k = clase(O[i]?.[2] || ''); return .45 * (c[k] || 0) - (c[k] ? 0 : k === 't' || k === 'u' ? .05 : .25); };
}
/* lo mismo, con lo más jugado primero */
export const usadas = o => { const n = x => x.n ?? x[1], f = l => [...l].sort((a, b) => n(b) - n(a)); return {...o, ru: f(o.ru).map(x => ({...x, m: 0})), sp: f(o.sp), bo: f(o.bo), sk: f(o.sk)}; };
/* de la copia guardada, la que toca según la cola y el rango del menú */
const DE = {all: /^(all|silver|bronze|iron)$/, gold_plus: /^gold/, platinum_plus: /^plat/, emerald_plus: /^emer/, diamond_plus: /^diam/, master_plus: /^(master|grand|chall)/};
export const copiaDe = (S, cola, k) => S.find(y => cola === 'flex' && y.k === 'flex') || S.find(y => DE[y.k]?.test(k)) || S.find(y => y.k !== 'flex') || S[0];
/* un juego de datos como los de la copia diaria, con lo que eligieron */
export function juego(o, e, base, G) {
  const g = G.find(x => x.id === e.g) || G[0], v = g?.v[e.v] || g?.v[0], p = o.ru[e.ru] || o.ru[0], sk = o.sk[e.sk] || o.sk[0];
  const ult = o.la.filter(x => x[1] >= 20).slice(0, 20).map(x => [[x[0]], x[1], x[2]]);
  return {...base, ad: o.ad, sp: e.hz?.length === 2 ? [e.hz, 0, 0] : o.sp[e.sp] || o.sp[0] || base.sp, st: o.st[e.st] || o.st[0] || base.st, bo: o.bo[e.bo] || o.bo[0] || base.bo, co: v ? [v.ids, v.n, v.w] : base.co, ru: p ? p.v[e.rv ?? p.m ?? 0] || p.v[0] : base.ru, sk: sk ? sk.o : base.sk, mx: sk ? sk.mx : base.mx, ult, g, v};
}

/* ---------- favorita: lo que cada quien guardó de un campeón ---------- */
const iguales = (a, b) => (a || []).join() === (b || []).join(), alFrente = (l, i, nuevo) => i < 0 ? [nuevo, ...l] : [l[i], ...l.slice(0, i), ...l.slice(i + 1)];
const mismaRuna = (a, b) => !!a && !!b && a[0] === b[0] && a[2] === b[2] && iguales(a[1], b[1]) && iguales(a[3], b[3]) && iguales(a[4], b[4]), parIgual = (a, b) => iguales([...(a || [])].sort(), [...(b || [])].sort());
/* lo elegido, en pequeño, para guardarlo */
export const paraGuardar = x => ({ru: x.ru?.slice(0, 5) || null, sp: x.sp?.[0] || null, st: x.st?.[0] || null, bo: x.bo?.[0] || null, sk: x.sk ? [x.mx, x.sk[0]] : null, g: x.g ? [x.g.id, x.g.gr] : null, co: x.co?.[0] || null});
export const esFavorita = (x, f) => !!f && (!f.ru || mismaRuna(x.ru, f.ru)) && (!f.sp || parIgual(x.sp?.[0], f.sp)) && (!f.bo || iguales(x.bo?.[0], f.bo)) && (!f.st || iguales(conPocion(x.st?.[0]), conPocion(f.st))) && (!f.co || iguales(x.co?.[0], f.co)) && (!f.sk || f.sk[0] === x.mx);
/* pone la favorita de primera; si con esos filtros nadie la jugó, sale igual, sin porcentaje (0 partidas) */
export function conFavorita(o, f) {
  if (!f || !o) return o; const r = {...o};
  if (f.ru) {
    const [a, A, b] = f.ru, i = o.ru.findIndex(x => x.a === a && x.b === b && x.v[0][1][0] === A[0]), x = o.ru[i], nueva = [...f.ru, 0, 0]; let y = {a, b, n: 0, w: 0, v: [nueva], m: 0};
    if (x) { const k = x.v.findIndex(v => mismaRuna(v, f.ru)); y = {...x, v: k < 0 ? [...x.v, nueva] : x.v, m: k < 0 ? x.v.length : k}; }
    r.ru = [y, ...o.ru.filter((_, k) => k !== i)];
  }
  if (f.sp) r.sp = alFrente(o.sp, o.sp.findIndex(x => parIgual(x[0], f.sp)), [f.sp, 0, 0]);
  for (const k of ['st', 'bo']) if (f[k]) r[k] = alFrente(o[k], o[k].findIndex(x => iguales(x[0], f[k])), [f[k], 0, 0]);
  if (f.sk) r.sk = alFrente(o.sk, o.sk.findIndex(x => x.mx === f.sk[0]), {mx: f.sk[0], n: 0, w: 0, o: [f.sk[1], 0, 0]});
  return r;
}
export function rutaFavorita(G, f, O) {
  if (!f?.g || !f.co || f.co.some(i => !O[i])) return G;
  const i = G.findIndex(g => g.id === f.g[0]), g = G[i], fin = f.co.filter(k => (O[k]?.[1] || 0) >= 1500).slice(2), v = {ids: f.co, fin, n: 0, w: 0};
  const y = g ? {...g, fav: 1, v: alFrente(g.v, g.v.findIndex(z => iguales(z.fin, fin)), v)} : {id: f.g[0], gr: f.g[1], v: [v], n: 0, w: 0, pct: 0, est: estilo(f.g[1], O), con: [], fav: 1};
  return [y, ...G.filter((_, k) => k !== i)];
}
