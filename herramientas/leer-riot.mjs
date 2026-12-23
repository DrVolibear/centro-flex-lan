// Lee las partidas del equipo en la API oficial de Riot y las suma a datos/partidas.json.
// La clave llega por la variable RIOT_API_KEY (en GitHub: Settings > Secrets > Actions). Nunca se escribe ni se muestra.
// Salida 0 = leído; 2 = no hay clave o Riot no la acepta (quien llama puede usar OP.GG).
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {CUENTAS, recortar, abrir, misma, esEquipo} from '../js/partidas.js';
import {calcular} from '../js/notas.js';

const LIN = {TOP: 0, JUNGLE: 1, MIDDLE: 2, BOTTOM: 3, UTILITY: 4}, COLA = {420: 'SOLORANKED', 440: 'FLEXRANKED', 400: 'NORMAL', 430: 'NORMAL', 480: 'NORMAL', 490: 'NORMAL', 450: 'ARAM', 2400: 'ARAM'};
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

const BASE = process.env.RIOT_BASE || 'https://americas.api.riotgames.com', TOPE_PEDIDOS = 380, POR_VENTANA = +process.env.RIOT_VENTANA || 95; // el límite es 100 cada 2 minutos
class SinClave extends Error {}
const horas = []; let pedidos = 0;
async function pedir(ruta) {
  for (let n = 0; ; n++) {
    if (pedidos >= TOPE_PEDIDOS) throw Error('tope de consultas de esta vuelta');
    while (horas.length && Date.now() - horas[0] > 121e3) horas.shift();
    if (horas.length >= POR_VENTANA) { await new Promise(s => setTimeout(s, 121e3 - (Date.now() - horas[0]) + 50)); continue; }
    horas.push(Date.now()); pedidos++; await new Promise(s => setTimeout(s, 60));
    let r; try { r = await fetch(BASE + ruta, {headers: {'X-Riot-Token': process.env.RIOT_API_KEY.trim()}, signal: AbortSignal.timeout(20e3)}); } catch (e) { if (n > 2) throw Error('sin respuesta'); await new Promise(s => setTimeout(s, 2000)); continue; }
    if (r.ok) return r.json();
    if (r.status === 401 || r.status === 403) throw new SinClave('Riot no acepta la clave (HTTP ' + r.status + ')');
    if ((r.status !== 429 && r.status < 500) || n > 3) throw Error('HTTP ' + r.status);
    await new Promise(s => setTimeout(s, (Math.min(120, +r.headers.get('retry-after') || 3 * (n + 1))) * 1000));
  }
}
async function todo() {
  if (!process.env.RIOT_API_KEY?.trim()) throw new SinClave('Falta la clave RIOT_API_KEY');
  const destino = fileURLToPath(new URL('../datos/partidas.json', import.meta.url)), lee = f => existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {}, base = lee(destino), G = base.g || {}, fallas = [];
  let prev = {}; if (process.env.PREVIAS) try { prev = lee(process.env.PREVIAS); } catch (e) { fallas.push('previas: ' + e.message); }
  // la primera lectura guardó la hora de inicio y repitió partidas: esas se descartan y se leen otra vez
  if (prev.de === 'riot' && !prev.fin) { prev.g = Object.fromEntries(Object.entries(prev.g).filter(([, g]) => !g.nc)); prev.vistos = []; }
  Object.assign(G, {...G, ...prev.g});
  const vistos = new Set([...(base.vistos || []), ...(prev.vistos || [])]), colas = {...base.colas, ...prev.colas}, pas = JSON.parse(readFileSync(new URL('../datos/builds.json', import.meta.url), 'utf8')).pas, N = Object.fromEntries(Object.entries(pas).map(([n, x]) => [x[2].toLowerCase(), n]));
  const nombre = c => { const n = N[String(c).toLowerCase()]; if (!n) fallas.push('campeón nuevo: ' + c); return n || c; };
  const quien = {}, ids = new Set(), intenta = async (que, f) => { try { return await f(); } catch (e) { if (e instanceof SinClave) throw e; fallas.push(que + ': ' + e.message); } }; let cuentas = 0;
  for (const [p, n, t] of CUENTAS) await intenta(n, async () => { const a = await pedir(`/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(n)}/${encodeURIComponent(t)}`); quien[a.puuid] = p; for (const x of await pedir(`/lol/match/v5/matches/by-puuid/${a.puuid}/ids?start=0&count=30`)) ids.add(x); cuentas++; });
  if (!cuentas) throw Error('Riot no respondió por ninguna cuenta');
  const ya = new Set(Object.values(G).map(g => g.m).filter(Boolean)), faltan = [...ids].filter(i => !ya.has(i) && !vistos.has(i)).sort((a, b) => b.split('_')[1] - a.split('_')[1]); let nuevas = 0, completas = 0;
  for (const id of faltan) await intenta(id, async () => {
    const m = await pedir('/lol/match/v5/matches/' + id); if (m.info?.participants?.length !== 10) { vistos.add(id); return; }
    let [at, g] = convertir(m, quien, nombre, colas); const otra = Object.keys(G).find(k => misma([k, G[k]], [at, g]));
    // la misma partida ya leída de OP.GG: se conserva con su nota y se le suma lo que falta
    if (otra) { if (g.q === 'OTRA' && COLA[m.info.queueId] === undefined && G[otra].q === 'RANKED') colas[m.info.queueId] = 'RANKED'; Object.assign(G[otra], {m: id, wk: ordenar(g, G[otra], g.wk.split(',')).join()}); } else { if (g.q === 'OTRA') fallas.push('cola sin nombre: ' + m.info.queueId); G[at] = g; nuevas++; }
    const k = otra || at, x = abrir(k, G[k]);
    if (esEquipo(x)) await intenta(id + ' minuto a minuto', async () => { const t = tiempo(await pedir('/lol/match/v5/matches/' + id + '/timeline'), m); Object.assign(G[k], otra ? girar(t, g, G[otra]) : t); completas++; });
  });
  const R = recortar(G), queda = new Set(Object.values(R).map(g => g.m)); for (const g of Object.values(G)) if (g.m && !queda.has(g.m)) vistos.add(g.m);
  const v = [...vistos].filter(i => ids.has(i)); // las que ya no salen en ninguna lista no hacen falta
  writeFileSync(destino, '{"v":1,"at":' + Date.now() + ',"de":"riot","fin":1,"colas":' + JSON.stringify(colas) + ',"vistos":' + JSON.stringify(v) + ',"g":{\n' + Object.keys(R).sort((a, b) => b - a).map(k => `"${k}":${JSON.stringify(R[k])}`).join(',\n') + '\n}}\n');
  console.log(`Riot: ${nuevas} partidas nuevas, ${completas} con minuto a minuto, ${Object.keys(R).length} guardadas, ${cuentas} de ${CUENTAS.length} cuentas, ${pedidos} consultas`); if (fallas.length) console.log('Avisos:\n' + [...new Set(fallas)].slice(0, 12).join('\n'));
}
/* OP.GG puede tener los equipos o las líneas en otro orden: se emparejan por campeón y línea */
const mapa = (g, h) => { const k = x => x.split('|'), H = h.p.map(k); return g.p.map((x, i) => { const a = k(x), j = H.findIndex(b => b[1] === a[1] && b[3] === a[3]); return j < 0 ? i : j; }); };
export const ordenar = (g, h, l) => { const r = []; mapa(g, h).forEach((j, i) => r[j] = l[i]); return r; };
export function girar(t, g, h) {
  const mp = mapa(g, h), al = mp[0] >= 5, q = x => /\d/.test(x) ? mp[x] : al ? {a: 'b', b: 'a'}[x] || x : x;
  return {c: al ? t.c.split(',').map(v => -v || 0).join() : t.c, ev: t.ev.split(';').filter(Boolean).map(e => { const [m, k, a, b] = e.split(','); return [m, k, q(a), b === '' ? '' : q(b)].join(); }).join(';')};
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) try { await todo(); } catch (e) { console.error('No se cambió nada: ' + e.message); process.exitCode = e instanceof SinClave ? 2 : 1; }
