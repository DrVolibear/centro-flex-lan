// ARAM, ARAM: Caos y Arena en Builds: la lista de campeones con su tier y, en Caos y Arena, los aumentos y objetos que leen cada día herramientas/leer-caos.mjs y leer-arena.mjs.
import {leerVivo} from './partidas.js?v=20261228j';
const LETRA = ['S+', 'S', 'A', 'B', 'C', 'D'], letra = t => LETRA[Math.max(0, Math.min(5, t ?? 5))];
/* los modos sin líneas, con su nombre; en los dos últimos hay aumentos */
export const NOMM = {aram: 'ARAM', caos: 'ARAM: Caos', arena: 'Arena'}, conAum = m => m === 'caos' || m === 'arena';
/* la foto de un aumento: en Caos solo viene el archivo; en Arena, la carpeta también */
export const fotoA = f => (/^assets\//.test(f || '') ? 'https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/' : 'https://opgg-static.akamaized.net/meta/images/lol/latest/' + (/\//.test(f || '') ? '' : 'aram-augment/')) + (f || '');
const viaje = {}, hecho = {};
const caos = () => viaje.datos ||= leerVivo('caos.json', j => Object.keys(j?.c || {}).length > 100 && !!j.au && !!j.c['14']?.ta).catch(e => { viaje.datos = null; throw e; });
/* la lista de ARAM de OP.GG, al momento: tier, puesto, victorias, uso y partidas de cada campeón */
export function listaAram(j) {
  return Object.fromEntries(j.data.filter(x => x.average_stats?.play).map(({id, average_stats: a}) => [id, {t: letra(a.tier), n: a.rank, w: a.win_rate * 100, p: a.pick_rate * 100, j: a.play, d: a.tier_data?.rank_prev_patch ? a.tier_data.rank_prev_patch - a.rank : 0}]));
}
const arena = () => leerVivo('arena.json', j => Object.keys(j?.c || {}).length > 100 && !!j.au && !!j.c['14']?.ta);
async function leer(m) {
  if (conAum(m)) { const j = await (m === 'arena' ? arena() : caos()); return {ch: Object.fromEntries(Object.entries(j.c).map(([i, x]) => [i, {...x, t: letra(x.t)}])), au: j.au, no: j.no || {}, mas: j.mas || {}, todo: {...Object.fromEntries(Object.entries(j.mas || {}).map(([i, [r, n]]) => [i, [n, '', r, '']])), ...j.au}, obj: j.obj || {}, at: j.at, p: j.p, m}; }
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
