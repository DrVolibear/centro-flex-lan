// Guarda en datos/tier.json la copia del tier list de OP.GG (Flex, SoloQ y ARAM). La página lo lee en vivo; esta copia solo se usa si OP.GG no responde.
// Uso, desde la carpeta del sitio:  node herramientas/leer-tier.mjs
import fs from 'node:fs';
globalThis.window ??= {}; // estos módulos son de la página
const {tabla} = await import('../js/tier.js'), {listaAram} = await import('../js/aram.js');
const API = 'https://lol-api-champion.op.gg/api/global/champions/', n2 = x => Math.round(x * 100) / 100;
async function pedir(u) { for (let n = 0; ; n++) try { const r = await fetch(API + u, {signal: AbortSignal.timeout(20000)}); if (!r.ok) throw Error('HTTP ' + r.status); return await r.json(); } catch (e) { if (n > 1) throw e; await new Promise(s => setTimeout(s, 2000)); } }
const corta = v => ({...v, L: v.L.map(l => l.map(x => ({...x, w: n2(x.w), p: n2(x.p), b: n2(x.b)})))});
const [flex, solo, aram] = await Promise.all(['flex?tier=emerald_plus', 'ranked?tier=emerald_plus', 'aram?tier=all'].map(pedir)), v = {at: Date.now(), flex: corta(tabla(flex)), solo: corta(tabla(solo)), aram: listaAram(aram)};
for (const x of Object.values(v.aram)) { x.w = n2(x.w); x.p = n2(x.p); }
if ([v.flex, v.solo].some(t => t.L.some(l => l.length < 25)) || Object.keys(v.aram).length < 100) { console.error('NO se guardó: vino incompleto.'); process.exit(1); }
fs.writeFileSync('datos/tier.json', JSON.stringify(v)); console.log('tier.json: parche ' + v.solo.p + ', ' + v.solo.L.map(l => l.length).join('/') + ' en SoloQ, ' + v.flex.L.map(l => l.length).join('/') + ' en Flex, ' + Object.keys(v.aram).length + ' en ARAM, ' + Math.round(fs.statSync('datos/tier.json').size / 1024) + ' KB');
