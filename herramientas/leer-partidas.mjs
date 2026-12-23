// Lee las últimas partidas de las cuentas del equipo en el servicio público de OP.GG y las suma a datos/partidas.json.
// Uso: node herramientas/leer-partidas.mjs [archivo con más ids: [[id, fecha en ms], …]]
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {CUENTAS, ponCuentas, pideLista, pideDetalle, texto, indice, partida, recortar, misma} from '../js/partidas.js';
import {trae, cuentas as deLaBase} from '../js/plantel.js';
const destino = fileURLToPath(new URL('../datos/partidas.json', import.meta.url)), G = existsSync(destino) ? JSON.parse(readFileSync(destino, 'utf8')).g : {}, fallas = []; let mas = {};
// PREVIAS: otro archivo igual con partidas ya leídas (lo usa la tarea de GitHub), para no pedirlas de nuevo
if (process.env.PREVIAS && existsSync(process.env.PREVIAS)) try { const j = JSON.parse(readFileSync(process.env.PREVIAS, 'utf8')); Object.assign(G, j.g); if (j.fin) mas = {fin: 1, colas: j.colas, vistos: j.vistos}; } catch (e) { fallas.push('previas: ' + e.message); }
async function pedir([name, args]) {
  for (let n = 0; ; n++) try {
    const r = await fetch('https://mcp-api.op.gg/mcp', {method: 'POST', signal: AbortSignal.timeout(25e3), headers: {'content-type': 'application/json', accept: 'application/json, text/event-stream'}, body: JSON.stringify({jsonrpc: '2.0', id: 1, method: 'tools/call', params: {name, arguments: args}})});
    if (!r.ok) throw Error('HTTP ' + r.status); return texto(await r.text());
  } catch (e) { if (n > 1) throw e; await new Promise(s => setTimeout(s, 1500 * (n + 1))); }
}
async function varios(l, f, a = 6) { const c = [...l]; await Promise.all(Array.from({length: a}, async () => { for (let x; x = c.shift();) await f(x); })); }
{ const l = await trae(); if (l) ponCuentas(deLaBase(l)); }
const faltan = new Map(process.argv[2] ? JSON.parse(readFileSync(process.argv[2], 'utf8')).map(([i, at]) => [at, i]) : []); let cuentas = 0;
await varios(CUENTAS, async ([, n, t]) => { try { for (const x of indice(await pedir(pideLista(n, t)))) faltan.set(x.at, x.id); cuentas++; } catch (e) { fallas.push(n + ': ' + e.message); } });
if (!cuentas) { console.error('No se cambió nada: OP.GG no respondió.\n' + fallas.join('\n')); process.exit(1); }
let nuevas = 0;
await varios([...faltan].filter(([at]) => !G[at]), async ([at, id]) => { try { const [a, g] = partida(await pedir(pideDetalle(id, at))); if (a !== at) throw Error('no coincide la fecha'); if (Object.entries(G).some(x => misma(x, [a, g]))) return; G[a] = g; nuevas++; } catch (e) { fallas.push(new Date(at).toISOString() + ': ' + e.message); } });
const R = recortar(G);
writeFileSync(destino, '{"v":1,"at":' + Date.now() + Object.entries(mas).map(([k, v]) => `,"${k}":${JSON.stringify(v)}`).join('') + ',"g":{\n' + Object.keys(R).sort((a, b) => b - a).map(k => `"${k}":${JSON.stringify(R[k])}`).join(',\n') + '\n}}\n');
console.log(`${nuevas} partidas nuevas, ${Object.keys(R).length} guardadas, ${cuentas} de ${CUENTAS.length} cuentas`); if (fallas.length) console.log('Fallas:\n' + fallas.slice(0, 12).join('\n'));
