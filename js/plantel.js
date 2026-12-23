// El plantel del equipo: quiénes juegan, sus roles y sus cuentas de LoL. Se guarda en la base compartida como pools/plantel. Lógica pura: la usan la página y el servidor.
const limpia = (t, n) => String(t ?? '').replace(/[<>&"'`|\\#\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
export const TOPES_P = {min: 5, max: 10, cuentas: 4, total: 14};
export const DE_FABRICA = [['W', 'Weedman', [0], ['WeedmanCR#4545']], ['T', 'THE C A N C E R', [1, 2, 4], ['THE C A N C E R#seak', 'Duck Chuzz#PATOS']], ['K', 'Kervö', [2, 4], ['FL Kervö#FEAR']], ['I', 'Îtry', [3], ['FL Îtry#FEAR']], ['R', 'Ruî', [4], ['Ruî#sago']], ['M', 'Maximus', [1, 2, 0], ['Maximus#2304']]].map(([p, n, r, c]) => ({p, n, r, c, on: true}));
export const mismaC = (a, b) => a.toLowerCase().replace(/\s/g, '') === b.toLowerCase().replace(/\s/g, '');
/* «Nombre#ETIQUETA» limpio, o vacío si no tiene esa forma */
export function cuentaDe(t) { const s = String(t ?? '').normalize('NFC').split('#'); if (s.length !== 2) return ''; const n = limpia(s[0], 16), e = limpia(s[1], 5).replace(/\s/g, ''); return n.length >= 3 && e.length >= 2 ? n + '#' + e : ''; }
/* de la base a la lista; null si no sirve, para seguir con la que ya había */
export function lee(c) {
  if (!Array.isArray(c)) return null; const l = [], ya = [];
  for (const t of c.slice(0, 40)) {
    if (typeof t !== 'string' || t.length > 200) continue; const [p, on, n, r, ...cs] = t.split('|');
    if (!/^[A-Z]$/.test(p) || p === 'J' || l.some(x => x.p === p)) continue;
    const c = cs.map(cuentaDe).filter((x, i, m) => x && !ya.some(y => mismaC(x, y)) && m.findIndex(y => y && mismaC(x, y)) === i).slice(0, TOPES_P.cuentas); ya.push(...c);
    l.push({p, n: limpia(n, 20) || 'Jugador ' + p, r: [...new Set([...(r || '')].map(Number))].filter(x => x >= 0 && x < 5), c, on: on === '1'});
  }
  const a = l.filter(x => x.on).length; return a >= TOPES_P.min && a <= TOPES_P.max ? l : null;
}
export const escribe = l => l.map(x => [x.p, x.on ? 1 : 0, limpia(x.n, 20), x.r.join(''), ...x.c].join('|'));
export const letra = l => { const u = new Set([...l.map(x => x.p), 'J', ...DE_FABRICA.map(x => x.p)]); return [...'ABCDEFGHLNOPQSUVXYZ'].find(x => !u.has(x)) || ''; };
/* qué falta para poder guardar; vacío si está bien */
export function falta(l) {
  const a = l.filter(x => x.on), cs = a.flatMap(x => x.c.map(c => [c, x.n]));
  if (a.length < TOPES_P.min) return 'Hacen falta al menos ' + TOPES_P.min + ' jugadores.'; if (a.length > TOPES_P.max) return 'Caben hasta ' + TOPES_P.max + ' jugadores.';
  const s = a.find(x => !limpia(x.n, 20)); if (s) return 'Falta el nombre de un jugador.'; const r = a.find(x => !x.r.length); if (r) return 'Falta elegir la línea de ' + r.n + '.';
  const c = a.find(x => !x.c.length); if (c) return 'Falta la cuenta de LoL de ' + c.n + '.'; if (cs.length > TOPES_P.total) return 'Caben hasta ' + TOPES_P.total + ' cuentas en total.';
  for (let i = 0; i < cs.length; i++) { const d = cs.slice(0, i).find(y => mismaC(y[0], cs[i][0])); if (d) return 'La cuenta ' + cs[i][0] + ' está dos veces: con ' + d[1] + ' y con ' + cs[i][1] + '.'; }
  return '';
}
/* todas las cuentas que se leen, también las de quien ya no juega: así sus partidas viejas conservan el nombre */
export const cuentas = l => l.filter(x => x.on).flatMap(x => x.c.map(c => [x.p, ...c.split('#')]));
const BASE = 'https://firestore.googleapis.com/v1/projects/centro-flex-lan/databases/(default)/documents/pools/plantel';
/* lo que hay en la base, desde el servidor o las herramientas; sin nada guardado, el de fábrica. null: no se pudo leer */
export async function trae(url = BASE) {
  try { const r = await fetch(url, {signal: AbortSignal.timeout(5000)}); if (r.status === 404) return DE_FABRICA; if (!r.ok) return null; const j = await r.json(); return lee((j.fields?.c?.arrayValue?.values || []).map(x => x.stringValue)) || DE_FABRICA; } catch { return null; }
}
/* los campeones de clasificatoria de una cuenta según OP.GG: [campeón, ganadas, perdidas, bajas, muertes, asistencias, súbditos, segundos] */
export function perfilOP(t) {
  const c = [...t.matchAll(/MyChampionStat\((\d+),(\d+),(\d+),(\d+),Basic\((\d+),(\d+),(\d+),(\d+)\),\\?"((?:[^"\\]|\\(?!"))*)\\?"\)/g)].map(([, , w, l, s, k, d, a, cs, n]) => [n, +w, +l, +k, +d, +a, +cs, +s]);
  const r = t.match(/LeagueStat\(\\?"SOLORANKED\\?",TierInfo\(\\?"(\w+)\\?",(\d|null),(\d+)\),(\d+),(\d+)\)/); return {c, r: r ? [r[1][0] + r[1].slice(1).toLowerCase() + ' ' + r[2], +r[3], +r[4], +r[5]] : null};
}
export const pidePerfil = (n, t) => ['lol_get_summoner_profile', {game_name: n, tag_line: t, region: 'LAN', desired_output_fields: ['data.summoner.ranked_most_champions.game_type', 'data.summoner.ranked_most_champions.my_champion_stats[].{champion_name,lose,play,win,game_second}', 'data.summoner.ranked_most_champions.my_champion_stats[].basic.{kill,death,assist,cs}', 'data.summoner.league_stats[].{game_type,win,lose}', 'data.summoner.league_stats[].tier_info.{tier,division,lp}']}];
