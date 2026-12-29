// Tier list por cola, rango y servidor: números en vivo de OP.GG y letras de U.GG (o calculadas a su manera), y la mezcla que usan las recomendaciones de los equipos. Lógica pura, salvo la lectura.
import {ALL} from './campeones.js?v=20261229e';
import {NUM} from './lol.js?v=20261229e';
import {leerVivo} from './partidas.js?v=20261229e';
import {UGG} from './ugg.js?v=20261229e';
const API = 'https://lol-api-champion.op.gg/api/', POS = ['TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT'], LETRA = ['S+', 'S', 'A', 'B', 'C', 'D'];
const slug = c => c.toLowerCase().replace(/[^a-z]/g, ''), nom = n => ALL[NUM.indexOf(n)];
/* Riot cuenta los parches desde 2009 y los publica con el año: 16.24 es el 26.24 */
export const parche = v => { const [a, b] = String(v || '').split('.'); return a ? (+a + 10) + '.' + b : ''; };
/* cada fila: campeón, tier, puesto, cambio de puesto desde el parche anterior, victorias, uso, baneo, partidas y quién le gana */
export function tabla(j) {
  const L = [[], [], [], [], []];
  for (const x of j.data || []) {
    const c = nom(x.id); if (!c) continue;
    for (const p of x.positions || []) {
      const r = POS.indexOf(p.name), s = p.stats, d = s?.tier_data; if (r < 0 || !s?.play || !d?.rank) continue;
      L[r].push({c, t: LETRA[Math.max(0, Math.min(5, d.tier ?? 5))], k: d.rank, d: d.rank_prev_patch ? d.rank_prev_patch - d.rank : 0, w: s.win_rate * 100, p: s.pick_rate * 100, b: s.ban_rate * 100, n: s.play, a: s.kda || 0,
        q: (p.counters || []).filter(y => y.play && y.win / y.play < .5).map(y => nom(y.champion_id)).filter(Boolean).map(slug)});
    }
  }
  L.forEach(l => l.sort((a, b) => a.k - b.k));
  return {p: parche(j.meta?.version), at: Date.parse(j.meta?.analyzed_at) || Date.now(), n: Math.round(L.flat().reduce((a, x) => a + x.n, 0) / 10), L};
}
/* La letra y el puesto. En la vista de U.GG (SoloQ, Esmeralda o más, todo el mundo, su mismo parche) son sus letras. En las demás se calculan:
   cuánto gana el campeón frente al promedio de su línea, multiplicado por cuánto se juega, y se reparten en la misma proporción que U.GG.
   Comprobado con sus 263 campeones del parche 26.24: 61% da la misma letra y 97% queda a una como mucho (con las letras de OP.GG eran 22% y 68%).
   Con pocas partidas el porcentaje baila: se apoya en el de Esmeralda o más, como si fueran APOYO partidas extra. Los porcentajes que se ven no cambian. */
const CORTE = [.12, .32, .64, .80, .87, 1], APOYO = 5000;
const medio = l => l.reduce((a, x) => a + x.w * x.n, 0) / Math.max(1, l.reduce((a, x) => a + x.n, 0));
export function letras(v, base, ugg) {
  const U = ugg && UGG.p === v.p ? UGG.L : null;
  return {...v, de: U ? 'ugg' : 'calc', L: v.L.map((l, r) => {
    const m = medio(l), b = base?.L[r], mb = b && medio(b), B = b && Object.fromEntries(b.map(x => [x.c, x.w - mb]));
    const o = l.map(x => { const e = B?.[x.c], g = x.w - m; return {x, s: ((e === undefined ? g : (g * x.n + e * APOYO) / (x.n + APOYO)) + .25) * (x.p + .3)}; }).sort((a, z) => z.s - a.s)
      .map(({x}, i) => ({x, t: U?.[r][x.c] || LETRA[CORTE.findIndex(c => (i + .5) / l.length <= c)]}));
    o.sort((a, z) => LETRA.indexOf(a.t) - LETRA.indexOf(z.t)); // el orden de cada letra se conserva
    /* el cambio de puesto es el de OP.GG: si no cabe en este puesto, no se muestra */
    return o.map(({x, t}, i) => ({...x, t, k: i + 1, d: i + 1 + x.d >= 1 && i + 1 + x.d <= l.length ? x.d : 0}));
  })};
}
/* cuánto puede moverse un porcentaje por la suerte, con 95% de confianza */
export const margen = (w, n) => 1.96 * Math.sqrt(Math.max(1, w * (100 - w)) / Math.max(1, n));
/* para equipos de cinco mandan los números de Flex; donde hay pocas partidas se usan los de SoloQ */
export const POCAS = 600;
export function mezcla(flex, solo) {
  if (!flex || !solo) return flex || solo || null;
  return {...flex, L: flex.L.map((l, r) => { const si = l.filter(x => x.n >= POCAS), ya = new Set(si.map(x => x.c)); return [...si, ...solo.L[r].filter(x => !ya.has(x.c)).map(x => ({...x, sq: 1}))]; })};
}
const hecho = {}, viaje = {}, HORAS = 6 * 36e5, llave = id => 'quinteto-tier2/' + id;
const guardado = id => { try { const x = JSON.parse(localStorage.getItem(llave(id))); return x?.v?.L?.length === 5 ? x : null; } catch { return null; } };
async function bajar(cola, k, reg) {
  for (let n = 0; ; n++) try {
    const r = await fetch(`${API}${reg}/champions/${cola}?tier=${k}`, {signal: AbortSignal.timeout(12000), referrerPolicy: 'no-referrer', credentials: 'omit'}); if (!r.ok) throw Error(r.status);
    const v = tabla(await r.json()); if (v.L.some(l => l.length < 5)) throw Error('incompleto'); return v;
  } catch (e) { if (n) throw e; }
}
const esBase = (k, reg) => k === 'emerald_plus' && reg === 'global';
function leer(cola, k, reg) { const id = [reg, cola, k].join('/');
  return viaje[id] ||= Promise.all([bajar(cola, k, reg), esBase(k, reg) ? null : hecho['global/' + cola + '/emerald_plus'] || leer(cola, 'emerald_plus', 'global').catch(() => null)])
    .then(([v, b]) => hecho[id] = letras(v, b, cola === 'ranked' && esBase(k, reg))).finally(() => { viaje[id] = null; }); }
/* undefined: en camino («al» avisa cuando llega); false: no se pudo, y a los 30 segundos se puede volver a pedir */
export function tier(cola, k, reg, al) {
  const id = [reg, cola, k].join('/'); if (id in hecho) return hecho[id];
  leer(cola, k, reg).catch(() => { hecho[id] = false; setTimeout(() => delete hecho[id], 3e4); }).then(al); return undefined;
}
/* una sola lista para todo: la cola, el rango y el servidor que la persona eligió en Tier list o en Builds */
export const eleccion = () => { const l = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, k = l('flex-rango'), g = l('flex-servidor'), ok = x => typeof x === 'string' && /^[a-z_]+$/.test(x);
  return {cola: l('flex-cola') === 'flex' || k === 'flex' ? 'flex' : 'ranked', k: ok(k) && k !== 'flex' ? k : 'emerald_plus', reg: ok(g) ? g : 'global'}; };
/* la letra siempre es la de esa lista. De «base» salen los campeones que ahí no aparecen y los números de los que tienen muy pocas partidas */
export function elegida(v, base) {
  if (!v || !base) return v || base || null;
  return {...v, L: v.L.map((l, r) => { const B = Object.fromEntries(base.L[r].map(x => [x.c, x])), ya = new Set(l.map(x => x.c));
    return [...l.map(x => x.n < POCAS && B[x.c]?.n > x.n ? {...B[x.c], t: x.t, k: x.k, d: x.d} : x), ...base.L[r].filter(x => !ya.has(x.c))]; })};
}
export async function deElegida() { const e = eleccion(), b = deEquipo(), v = new Promise(ok => { const x = tier(e.cola, e.k, e.reg, () => ok(tier(e.cola, e.k, e.reg))); if (x !== undefined) ok(x); });
  const [t, q] = await Promise.all([b, v]); return elegida(q || (e.cola === 'flex' ? null : t.solo), t.mix); }
/* la última copia guardada del tier list de OP.GG (Flex, SoloQ y ARAM), por si no responde: la renueva cada día herramientas/leer-tier.mjs */
let cop = null;
export const copia = () => cop ||= leerVivo('tier.json', j => j?.flex?.L?.length === 5 && j.solo?.L?.length === 5).then(j => ({...j, flex: letras(j.flex), solo: letras(j.solo, null, true)})).catch(e => { cop = null; throw e; });
/* lo que usan los equipos: Esmeralda o más, todo el mundo. Se guarda seis horas para que la página abra con los números ya puestos */
export async function deEquipo() {
  const uno = async cola => { const id = 'global/' + cola + '/emerald_plus', g = guardado(id); if (g && Date.now() - g.t < HORAS) return hecho[id] = g.v;
    try { const v = await leer(cola, 'emerald_plus', 'global'); try { localStorage.setItem(llave(id), JSON.stringify({t: Date.now(), v})); } catch {} return v; } catch (e) { if (g) return g.v; throw e; } };
  const [flex, solo] = await Promise.all([uno('flex').catch(() => null), uno('ranked').catch(() => null)]);
  if (!flex && !solo) { const c = await copia(); return {solo: c.solo, mix: mezcla(c.flex, c.solo), copia: c.at}; }
  return {solo: solo || flex, mix: mezcla(flex, solo), sinFlex: !flex};
}
