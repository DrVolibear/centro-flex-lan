// Lee las composiciones de TFT en el servicio público de OP.GG para asistentes (https://mcp-api.op.gg/mcp), con nombres en español de Data Dragon (Riot), y escribe datos/tft.json.
// Uso, desde la carpeta del sitio:  node herramientas/leer-tft.mjs   (una sola consulta a OP.GG)
import fs from 'node:fs';
const SAL = 'datos/tft.json', DD = 'https://ddragon.leagueoflegends.com/', esp = ms => new Promise(r => setTimeout(r, ms));
async function pedir(u, o) { for (let n = 0; ; n++) try { const r = await fetch(u, {...o, signal: AbortSignal.timeout(30000)}); if (!r.ok) throw Error('HTTP ' + r.status); return await r.text(); } catch (e) { if (n > 2) throw e; await esp(2000 * (n + 1)); } }
const dd = async p => JSON.parse(await pedir(DD + p)), v = (await dd('api/versions.json'))[0];
const [C, O, R] = await Promise.all(['tft-champion', 'tft-item', 'tft-trait'].map(async f => (await dd(`cdn/${v}/data/es_MX/${f}.json`)).data));
const t = await pedir('https://mcp-api.op.gg/mcp', {method: 'POST', headers: {'content-type': 'application/json', accept: 'application/json, text/event-stream'},
  body: JSON.stringify({jsonrpc: '2.0', id: 1, method: 'tools/call', params: {name: 'tft_list_meta_decks', arguments: {lang: 'es_MX'}}})});
const j = JSON.parse(JSON.parse(t.slice(t.indexOf('{'))).result.content[0].text), por = x => Math.round(x * 1000) / 10;
const cam = {}, obj = {}, ras = {}, faltan = new Set();
const usa = (de, a, k, f) => { if (de[k]) a[k] ||= f(de[k]); else faltan.add(k); return k; };
// l: composiciones; t: nivel, n: nombre, m: puesto medio, a: top 4 %, w: victorias %, p: elección %, c: partidas, u: [campeón, estrellas, objetos, es clave], r: rasgos con cuántos campeones
const l = j.data.map(d => { const s = d.stat.label; return {t: d.stat.opTier, n: Object.values(d.name)[0], m: s.avgPlacement, a: por(s.top4Rate), w: por(s.winRate), p: por(s.pickRate), c: s.compsCount,
  u: d.units.map(u => [usa(C, cam, u.key, x => [x.name, x.cost, x.image.icon || x.image.full]), u.tier, (u.items || []).map(i => usa(O, obj, i, x => [x.name, x.image.full])), u.isCore ? 1 : 0]),
  r: Object.entries(d.traits).map(([k, n]) => [usa(R, ras, k, x => [x.name, x.image.full]), n])}; });
const m = j.metadata || {};
console.log(l.length + ' composiciones, ' + Object.keys(cam).length + ' campeones, ' + Object.keys(obj).length + ' objetos, ' + Object.keys(ras).length + ' rasgos; datos ' + JSON.stringify(m).slice(0, 300));
if (faltan.size) console.log('Sin nombre oficial: ' + faltan.size + ' ' + [...faltan].slice(0, 12).join(', '));
if (l.length < 8 || l.some(x => !x.t || !(x.m > 0) || x.u.length < 3) || faltan.size > 12) { console.error('NO se guardó: vino incompleto.'); process.exit(1); }
fs.writeFileSync(SAL, JSON.stringify({v, at: Date.now(), rango: m.lobbyRank || '', parche: m.patch || m.version || '', cam, obj, ras, l})); console.log(SAL + ': ' + Math.round(fs.statSync(SAL).size / 1024) + ' KB');
