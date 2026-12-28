// Pasa las partidas de la API de Riot al formato de js/partidas.js. Lógica pura: la usan herramientas/leer-riot.mjs y el servidor.
import {calcular} from './notas.js?v=20261228g';
const LIN = {TOP: 0, JUNGLE: 1, MIDDLE: 2, BOTTOM: 3, UTILITY: 4};
export const COLA = {420: 'SOLORANKED', 440: 'FLEXRANKED', 400: 'RECLUTA', 430: 'NORMAL', 480: 'NORMAL', 490: 'NORMAL', 450: 'ARAM', 2400: 'CAOS', 2401: 'CAOS', 2403: 'CAOS', 2405: 'CAOS', 2410: 'CAOS', 2450: 'CAOS', 3240: 'CAOS', 3270: 'CAOS', 3280: 'CAOS', 710: 'RANKED'};
const lados = i => [...i.participants].map((x, n) => ({x, n: x.participantId || n + 1})).sort((a, b) => a.x.teamId - b.x.teamId || (LIN[a.x.teamPosition] ?? 9) - (LIN[b.x.teamPosition] ?? 9));

/* una partida de Riot en el formato de js/partidas.js. quien = {puuid: letra}; nombre = id interno del campeón -> nombre; de los demás no se guarda nada personal */
export function convertir(m, quien, nombre, colas = {}) {
  const i = m.info, l = lados(i); if (l.length !== 10 || !i.gameCreation) throw Error('partida incompleta');
  // la hora que se guarda es la del final, como en OP.GG: creación más duración
  const d = Math.round(i.gameEndTimestamp ? i.gameDuration : i.gameDuration / 1000), at = (Math.floor(i.gameCreation / 1000) + d) * 1000, T = [l.slice(0, 5), l.slice(5)];
  const r = i.participants.some(x => x.gameEndedInEarlySurrender) ? 1 : 0, suma = (e, k) => e.reduce((s, {x}) => s + (+x[k] || 0), 0);
  const eq = T.map(e => { const t = i.teams.find(t => t.teamId === e[0].x.teamId) || {}, o = k => t.objectives?.[k]?.kills || 0; return {win: !!t.win, t: [t.win ? 1 : 0, o('baron'), o('dragon'), o('riftHerald'), o('horde'), o('tower'), o('inhibitor'), suma(e, 'goldEarned')].join(',')}; });
  // el espacio de la misión de línea: en el tirador son sus botas; en los demás, una marca que no es objeto
  const f = l.map(({x}, n) => ({p: quien[x.puuid] || '', c: nombre(x.championName), r: LIN[x.teamPosition] ?? '', k: x.kills, d: x.deaths, a: x.assists, cs: (x.totalMinionsKilled || 0) + (x.neutralMinionsKilled || 0), g: x.goldEarned, dm: x.totalDamageDealtToChampions, tk: x.totalDamageTaken, cw: x.visionWardsBoughtInGame || 0, wa: x.wardsPlaced || 0, wk: x.wardsKilled || 0, nv: x.champLevel, it: [0, 1, 2, 3, 4, 5].map(q => x['item' + q]).concat(x.teamPosition === 'BOTTOM' && x.roleBoundItem || 0).filter((v, q, a) => v && a.indexOf(v) === q || v && q < 6), e: n < 5 ? 0 : 1}));
  // la nota es un cálculo nuestro: Riot no da ninguna
  const linea = f.every(y => y.r !== '') && [0, 1].every(e => new Set(f.filter(y => y.e === e).map(y => y.r)).size === 5);
  if (linea && !r && d >= 300) for (const y of f) { const mio = f.filter(z => z.e === y.e), ri = f.find(z => z.e !== y.e && z.r === y.r); y.s = calcular({...y, kp: Math.round((y.k + y.a) / Math.max(1, mio.reduce((s, z) => s + z.k, 0)) * 100)}, {w: eq[y.e].win, mn: d / 60, dm: mio.reduce((s, z) => s + z.dm, 0), dg: y.g - ri.g}); }
  [...f].filter(y => y.s).sort((a, b) => b.s - a.s).forEach((y, n) => y.pos = n + 1);
  return [at, {m: m.metadata.matchId, q: colas[i.queueId] || COLA[i.queueId] || 'OTRA', d, r, nc: 1, o: eq.map(e => e.t), p: f.map(y => [y.p, y.c, y.r, y.k + '/' + y.d + '/' + y.a, y.cs, y.g, y.dm, y.tk, y.cw, y.wa, y.s || 0, y.pos || 0, y.nv, y.it.join('+')].join('|')), wk: f.map(y => y.wk).join()}];
}
/* oro por minuto (primer equipo menos segundo) y sucesos "minuto,tipo,quién,víctima" */
export function tiempo(t, m) {
  const l = lados(m.info), pos = {}; l.forEach(({n}, i) => pos[n] = i); const equipo = l[0].x.teamId, ev = [];
  const c = t.info.frames.map(f => Object.entries(f.participantFrames || {}).reduce((s, [n, x]) => s + (pos[n] < 5 ? 1 : -1) * (x.totalGold || 0), 0));
  const MON = {BARON_NASHOR: 'b', RIFTHERALD: 'h', HORDE: 'g', DRAGON: 'd'};
  for (const e of t.info.frames.flatMap(f => f.events || [])) {
    const min = Math.floor(e.timestamp / 6e4), q = (id, lado) => pos[id] ?? lado;
    if (e.type === 'CHAMPION_KILL' && pos[e.victimId] !== undefined) ev.push([min, 'k', q(e.killerId, '?'), pos[e.victimId]]);
    else if (e.type === 'ELITE_MONSTER_KILL' && MON[e.monsterType]) ev.push([min, e.monsterSubType === 'ELDER_DRAGON' ? 'e' : MON[e.monsterType], q(e.killerId, e.killerTeamId === equipo ? 'a' : 'b'), '']);
    else if (e.type === 'BUILDING_KILL') ev.push([min, e.buildingType === 'INHIBITOR_BUILDING' ? 'i' : 't', q(e.killerId, e.teamId === equipo ? 'b' : 'a'), '']);
  }
  return {c: c.join(), ev: ev.map(x => x.join()).join(';')};
}

/* lo que un perfil necesita del minuto a minuto, para los diez jugadores en el orden u (los mismos de la partida guardada):
   m = {minuto: [[oro, experiencia, CS] de cada uno]}, k = [segundo, quién (-1: torre o monstruo), víctima, [quién ayudó], x, y], o = [segundo, monstruo, lado que lo mató, [quién participó]], t = [segundo, lado que tumbó la torre], ih = igual con los inhibidores, c = oro de cada minuto, primer equipo menos segundo. x, y: de 0 a 100 del mapa.
   d = el detalle de cada uno, un carácter por minuto en base 36: c = CS que sumó en ese minuto, g = oro sin gastar en cientos, p = dónde estaba (dos caracteres: x, y de 0 a 35); w = segundo de cada centinela que puso (negativo si es de control) y b = segundo de cada vuelta a base en la que compró */
export const CORTES = [5, 10, 15, 20, 25, 30, 35];
export function fondo(t, u) {
  const F = t.info.frames, quien = t.info.participants?.length ? t.info.participants : t.metadata.participants.map((puuid, i) => ({puuid, participantId: i + 1})), pos = {}; for (const x of quien) pos[x.participantId] = u.indexOf(x.puuid);
  if (Object.values(pos).filter(i => i >= 0).length !== 10) throw Error('minuto a minuto de otra partida');
  const m = {}, k = [], o = [], tr = [], ih = [], q = id => pos[id] ?? -1, pc = (v, tope) => Math.max(0, Math.min(100, Math.round((v || 0) / tope * 100)));
  for (const c of CORTES) { const f = F.find(f => Math.abs(f.timestamp - c * 6e4) < 5e3); if (!f?.participantFrames) continue; const l = Array(10).fill(null); for (const [id, x] of Object.entries(f.participantFrames)) if (q(id) >= 0) l[q(id)] = [x.totalGold || 0, x.xp || 0, (x.minionsKilled || 0) + (x.jungleMinionsKilled || 0)]; if (l.every(Boolean)) m[c] = l; }
  const MON = {BARON_NASHOR: 'b', RIFTHERALD: 'h', HORDE: 'g', DRAGON: 'd'};
  for (const e of F.flatMap(f => f.events || [])) {
    const s = Math.round(e.timestamp / 1000);
    if (e.type === 'CHAMPION_KILL' && q(e.victimId) >= 0) k.push([s, q(e.killerId), q(e.victimId), (e.assistingParticipantIds || []).map(q).filter(i => i >= 0), pc(e.position?.x, 14870), pc(e.position?.y, 14980)]);
    else if (e.type === 'ELITE_MONSTER_KILL' && MON[e.monsterType]) o.push([s, e.monsterSubType === 'ELDER_DRAGON' ? 'e' : MON[e.monsterType], e.killerTeamId === 200 ? 1 : 0, [...new Set([e.killerId, ...(e.assistingParticipantIds || [])].map(q).filter(i => i >= 0))]]);
    else if (e.type === 'BUILDING_KILL') (e.buildingType === 'INHIBITOR_BUILDING' ? ih : tr).push([s, e.teamId === 200 ? 0 : 1]);
  }
  const c = F.map(f => Object.entries(f.participantFrames || {}).reduce((s, [id, x]) => s + (q(id) < 0 ? 0 : q(id) < 5 ? 1 : -1) * (x.totalGold || 0), 0)).join();
  return {m, k, o, t: tr, ih, c, d: porMinuto(F, q)};
}

const c36 = v => Math.max(0, Math.min(35, Math.round(v || 0))).toString(36);
function porMinuto(F, q) {
  const D = Array.from({length: 10}, () => ({c: '', g: '', p: '', w: [], b: []})), an = Array(10).fill(0);
  F.forEach((f, n) => { if (!f.participantFrames || n && f.timestamp - F[n - 1].timestamp < 3e4) return; for (const [id, x] of Object.entries(f.participantFrames)) { const i = q(id); if (i < 0) continue; const cs = (x.minionsKilled || 0) + (x.jungleMinionsKilled || 0), d = D[i]; if (n) d.c += c36(cs - an[i]); an[i] = cs; d.g += c36(Math.floor((x.currentGold || 0) / 100)); d.p += c36((x.position?.x || 0) / 14870 * 35) + c36((x.position?.y || 0) / 14980 * 35); } });
  for (const e of F.flatMap(f => f.events || [])) {
    const s = Math.round(e.timestamp / 1000);
    if (e.type === 'WARD_PLACED' && q(e.creatorId) >= 0 && e.wardType !== 'UNDEFINED') D[q(e.creatorId)].w.push(e.wardType === 'CONTROL_WARD' ? -s : s);
    else if (e.type === 'ITEM_PURCHASED' && q(e.participantId) >= 0) { const b = D[q(e.participantId)].b; if (!b.length || s - b.at(-1) > 60) b.push(s); }
  }
  return D;
}

/* OP.GG puede tener los equipos o las líneas en otro orden: se emparejan por campeón y línea */
const mapa = (g, h) => { const k = x => x.split('|'), H = h.p.map(k); return g.p.map((x, i) => { const a = k(x), j = H.findIndex(b => b[1] === a[1] && b[3] === a[3]); return j < 0 ? i : j; }); };
export const ordenar = (g, h, l) => { const r = []; mapa(g, h).forEach((j, i) => r[j] = l[i]); return r; };
export function girar(t, g, h) {
  const mp = mapa(g, h), al = mp[0] >= 5, q = x => /\d/.test(x) ? mp[x] : al ? {a: 'b', b: 'a'}[x] || x : x;
  return {c: al ? t.c.split(',').map(v => -v || 0).join() : t.c, ev: t.ev.split(';').filter(Boolean).map(e => { const [m, k, a, b] = e.split(','); return [m, k, q(a), b === '' ? '' : q(b)].join(); }).join(';')};
}
