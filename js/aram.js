// ARAM y ARAM: Caos en Builds: la lista de campeones con su tier y, en Caos, los aumentos y objetos que lee herramientas/leer-caos.mjs cada día.
import {leerVivo} from './partidas.js?v=20261228e';
const LETRA = ['S+', 'S', 'A', 'B', 'C', 'D'], letra = t => LETRA[Math.max(0, Math.min(5, t ?? 5))];
const viaje = {}, hecho = {};
const caos = () => viaje.datos ||= leerVivo('caos.json', j => Object.keys(j?.c || {}).length > 100 && !!j.au && !!j.c['14']?.ta).catch(e => { viaje.datos = null; throw e; });
/* la lista de ARAM de OP.GG, al momento: tier, puesto, victorias, uso y partidas de cada campeón */
export function listaAram(j) {
  return Object.fromEntries(j.data.filter(x => x.average_stats?.play).map(({id, average_stats: a}) => [id, {t: letra(a.tier), n: a.rank, w: a.win_rate * 100, p: a.pick_rate * 100, j: a.play, d: a.tier_data?.rank_prev_patch ? a.tier_data.rank_prev_patch - a.rank : 0}]));
}
async function leer(m) {
  if (m === 'caos') { const j = await caos(); return {ch: Object.fromEntries(Object.entries(j.c).map(([i, x]) => [i, {...x, t: letra(x.t)}])), au: j.au, no: j.no || {}, obj: j.obj || {}, at: j.at, p: j.p}; }
  const [r, k] = await Promise.all([fetch('https://lol-api-champion.op.gg/api/global/champions/aram?tier=all', {signal: AbortSignal.timeout(12000), referrerPolicy: 'no-referrer', credentials: 'omit'}), caos().catch(() => null)]);
  if (!r.ok) throw Error(r.status); const ch = listaAram(await r.json()); if (Object.keys(ch).length < 100) throw Error('incompleto');
  return {ch, au: {}, obj: k?.obj || {}, at: Date.now()};
}
/* undefined: en camino («al» avisa); false: no se pudo */
export function modo(m, al) {
  if (m in hecho) return hecho[m];
  viaje[m] ||= leer(m).then(v => hecho[m] = v, () => hecho[m] = false).then(() => { viaje[m] = null; }); viaje[m].then(al); return undefined;
}
export const otraVez = m => { delete hecho[m]; };
export const RAREZA = {1: 'Plata', 4: 'Oro', 8: 'Prismático'};
