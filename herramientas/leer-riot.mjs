// Lee las partidas del equipo en la API oficial de Riot y las suma a datos/partidas.json.
// La clave llega por la variable RIOT_API_KEY (en GitHub: Settings > Secrets > Actions). Nunca se escribe ni se muestra.
// Salida 0 = leído; 2 = no hay clave o Riot no la acepta (quien llama puede usar OP.GG).
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {CUENTAS, ponCuentas, recortar, abrir, misma, esEquipo} from '../js/partidas.js';
import {trae, cuentas as deLaBase} from '../js/plantel.js';
import {COLA, convertir, tiempo, ordenar, girar} from '../js/riot.js';

const BASE = process.env.RIOT_BASE || 'https://americas.api.riotgames.com', TOPE_PEDIDOS = 380, POR_VENTANA = +process.env.RIOT_VENTANA || 60; // el límite es 100 cada 2 minutos y se comparte con el servidor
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
  { const l = await trae(); if (l) ponCuentas(deLaBase(l)); }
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
  // antes todas las normales se guardaban juntas: se pregunta de a pocas cuáles fueron de reclutamiento
  for (const g of Object.values(G).filter(g => g.q === 'NORMAL' && g.m && !g.qn).slice(0, 15)) await intenta(g.m, async () => { g.q = COLA[(await pedir('/lol/match/v5/matches/' + g.m)).info.queueId] || g.q; g.qn = 1; });
  const R = recortar(G), queda = new Set(Object.values(R).map(g => g.m)); for (const g of Object.values(G)) if (g.m && !queda.has(g.m)) vistos.add(g.m);
  const v = [...vistos].filter(i => ids.has(i)); // las que ya no salen en ninguna lista no hacen falta
  writeFileSync(destino, '{"v":1,"at":' + Date.now() + ',"de":"riot","fin":1,"colas":' + JSON.stringify(colas) + ',"vistos":' + JSON.stringify(v) + ',"g":{\n' + Object.keys(R).sort((a, b) => b - a).map(k => `"${k}":${JSON.stringify(R[k])}`).join(',\n') + '\n}}\n');
  console.log(`Riot: ${nuevas} partidas nuevas, ${completas} con minuto a minuto, ${Object.keys(R).length} guardadas, ${cuentas} de ${CUENTAS.length} cuentas, ${pedidos} consultas`); if (fallas.length) console.log('Avisos:\n' + [...new Set(fallas)].slice(0, 12).join('\n'));
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) try { await todo(); } catch (e) { console.error('No se cambió nada: ' + e.message); process.exitCode = e instanceof SinClave ? 2 : 1; }
