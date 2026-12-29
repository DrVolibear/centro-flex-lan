// Maestría de campeones y partida en vivo (Champion-Mastery y Spectator de Riot). Lógica pura; la usan el servidor y la página.
/* [número del campeón, nivel, puntos], de más a menos puntos */
export const maestrias = l => (Array.isArray(l) ? l : []).filter(x => x.championPoints > 0).sort((a, b) => b.championPoints - a.championPoints).slice(0, 180).map(x => [x.championId, x.championLevel || 0, x.championPoints]);
/* la partida de ahora: cola, mapa, inicio y los diez. Riot no da el identificador de quien esconde su nombre: aquí tampoco se muestra */
export function partidaViva(j, pu) {
  const P = j?.participants || []; if (!P.length || !P.some(x => x.puuid === pu)) return null;
  const nom = x => { const [n = '', e = ''] = x.puuid && !x.bot ? String(x.riotId || '').split('#') : []; return n && e ? [n.slice(0, 16), e.slice(0, 5)] : ['', '']; };
  return {g: j.gameId || 0, q: j.gameQueueConfigId || 0, mapa: j.mapId || 0, ini: j.gameStartTime || 0, p: P.map(x => ({c: x.championId, e: x.teamId === 200 ? 1 : 0, n: nom(x), h: [x.spell1Id || 0, x.spell2Id || 0], ru: [x.perks?.perkIds?.[0] || 0, x.perks?.perkSubStyle || 0], ...(x.puuid === pu ? {yo: 1} : {})}))};
}
/* Riot no dice la línea de cada uno: se deduce de dónde se juega cada campeón y de quién lleva Aplastar (11). parte(campeón, línea) va de 0 a 1 */
export function lineasDe(l, parte) {
  if (l.length !== 5) return l.map((_, i) => i);
  let best = null; const go = (i, a, v) => { if (i === 5) { if (!best || v > best.v) best = {v, a}; return; } for (let r = 0; r < 5; r++) if (!a.includes(r)) go(i + 1, [...a, r], v + Math.log(parte(l[i].c, r) + .01) + (r === 1 ? l[i].h.includes(11) ? 4 : -4 : 0)); };
  go(0, [], 0); return best.a;
}
export const COLAVIVA = {420: 'SoloQ', 440: 'Flex', 400: 'Reclutamiento', 490: 'Normal', 710: '5 contra 5', 450: 'ARAM', 2400: 'ARAM: Caos', 2401: 'ARAM: Caos', 2403: 'ARAM: Caos', 2405: 'ARAM: Caos', 2410: 'ARAM: Caos', 2450: 'ARAM: Caos', 3240: 'ARAM: Caos', 3270: 'ARAM: Caos', 3280: 'ARAM: Caos', 700: 'Clash', 1700: 'Arena', 1710: 'Arena', 1750: 'Arena'};
export const puntos = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' millones' : n >= 1000 ? Math.round(n / 1000) + ' mil' : String(n);
