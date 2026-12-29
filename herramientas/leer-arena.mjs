// Lee Arena en los datos públicos de OP.GG y escribe datos/arena.json: tier, compañeros, aumentos, objetos, prismáticos y habilidades de cada campeón.
// Riot no permite enseñar porcentajes de victorias de aumentos ni de objetos de Arena: aquí solo se guarda el orden y una letra. Los números se usan para calcular y se descartan.
// Uso, desde la carpeta del sitio:  node herramientas/leer-arena.mjs   (con --prueba lee solo seis campeones y no guarda)
import fs from 'node:fs';
import {catalogo} from '../js/catalogo.js';
import {fragmentos} from './fragmentos.mjs';
const SAL = 'datos/arena.json', API = 'https://lol-api-champion.op.gg/api/global/champions/arena', DD = 'https://ddragon.leagueoflegends.com/', CD = 'https://raw.communitydragon.org/latest/', prueba = process.argv.includes('--prueba');
const esp = ms => new Promise(r => setTimeout(r, ms));
async function bajar(u) {
  for (let n = 0; ; n++) try { const r = await fetch(u, {signal: AbortSignal.timeout(30000), headers: {'user-agent': 'Mozilla/5.0 (compatible; lector diario)'}}); if (!r.ok) throw Object.assign(Error('HTTP ' + r.status), {seg: r.status === 429 ? Math.min(60, +r.headers.get('retry-after') || 15) : 0}); return await r.json(); }
  catch (e) { if (n > 3) throw e; await esp(e.seg ? (e.seg + n * 10) * 1000 : 1500 * (n + 1)); }
}
const limpio = t => (t || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
/* lo que hace cada aumento, con sus números. Si falta alguno, se quita esa frase: nunca se inventa */
export function texto(a) {
  const v = a.dataValues || {}, num = (n, m) => { const l = v[Object.keys(v).find(k => k.toLowerCase() === n.toLowerCase())], x = Array.isArray(l) ? l[1] ?? l[0] : l; if (typeof x !== 'number') return null; const y = Math.round(x * (m || 1) * 100) / 100; return String(y).replace('.', ','); };
  const t = limpio((a.desc || '').replace(/([^\s.:!?,;>])((?:\s|<\/?(?!br)\w[^>]*>)*)(?:<br\s*\/?>\s*)+(?=(?:<[^>]*>)*[A-ZÁÉÍÓÚ¡])/g, '$1$2. ')).replace(/%i:\w+%/g, '').replace(/(tus|sus|los) \{\{\s*Item_Keyword_OnHit\s*\}\}/gi, '$1 efectos al impactar').replace(/\{\{\s*Item_Keyword_OnHit\s*\}\}/gi, 'al impactar').replace(/@spell([1-4])KeyBind@/gi, (_, n) => 'QWER'[n - 1]).replace(/@spell\.\w+:/g, '@').replace(/@([\w:.]+?)(?:\*(-?[\d.]+))?@/g, (_, n, m) => num(n, +m || 0) ?? '\u0000');
  const l = t.split(/(?<=[.!])\s+/).filter(f => !/[\u0000@{}]/.test(f)); let s = ''; for (const f of l) { if (s && s.length + f.length > 300) break; s += (s ? ' ' : '') + f; } return s.replace(/\s+([.,])/g, '$1').trim();
}
/* de mejor a peor por el puesto en que terminan sus partidas. Con pocas partidas manda el promedio del campeón (peso), para que la suerte no suba a nadie */
export const juicio = (x, base, peso = 250) => base - (x.total_place + base * peso) / (x.play + peso);
/* qué parte se lleva cada letra: S+ el 7 % más alto, S hasta el 25 %, A hasta el 50 %, B hasta el 75 %, C hasta el 90 % y D el resto */
const PARTE = [.07, .25, .5, .75, .9];
export const cortes = l => { const o = [...l].sort((a, b) => b - a); return PARTE.map(p => o[Math.floor(o.length * p)] ?? 0); };
export const letra = (d, C) => { const i = C.findIndex(c => d > c); return i < 0 ? 5 : i; };
const min = (l, n) => (l || []).filter(x => x.play >= n), orden = (l, b, p) => l.map(x => [x, juicio(x, b, p)]).sort((a, c) => c[1] - a[1]).map(x => x[0]), ids = l => l.map(q => q.ids);
/* v(aumento, base): cuánto mejora frente a los de su mismo tipo, porque LoL siempre ofrece tres iguales */
export function campeon(d, x, au, v, C) {
  const s = d.summary.average_stats, b = s.total_place / s.play, ta = [[], [], [], [], [], []];
  const A = d.augment_group.flatMap(g => g.augments).filter(q => au[q.id] && q.play >= 60).map(q => [q.id, v(q, b)]).sort((p, q) => q[1] - p[1]); for (const [i, n] of A) ta[letra(n, C)].push(i);
  const m = [...d.skill_masteries].sort((p, q) => q.play - p.play)[0];
  return {t: x.tier, n: x.rank, ta, sp: [], mx: m?.ids?.filter(k => k !== 'R').slice(0, 3).join('') || '', sk: m?.builds?.[0]?.order?.join('') || '', st: [], bo: ids(min(d.boots, 40).sort((p, q) => q.play - p.play).slice(0, 3)).flat(), co: ids(orden(min(d.core_items, 40), b, 120).slice(0, 15)), pr: ids(orden(min(d.prism_items, 60), b, 150).slice(0, 6)).flat(), la: ids(min(d.last_items, 80).sort((p, q) => q.play - p.play)).flat()};
}
/* tres builds como mucho y ninguna repetida: sin las botas, varias quedaban iguales o dentro de otra */
export const distintas = l => l.reduce((r, a) => r.length > 2 || r.some(b => a.every(i => b.includes(i)) || b.every(i => a.includes(i))) ? r : [...r, a], []);
async function todo() {
  const B = JSON.parse(fs.readFileSync('datos/builds.json', 'utf8')), L = await bajar(API), l = L.data.filter(x => x.average_stats?.play > 300 && x.id < 10000).map(x => ({id: x.id, ...x.average_stats})), W = Object.fromEntries(l.map(x => [x.id, x]));
  const J = await Promise.all(['es_mx', 'es_ar', 'es_es', 'default', 'pt_br', 'fr_fr', 'de_de', 'it_it'].map(k => bajar(CD + 'plugins/rcp-be-lol-game-data/global/' + k + '/v1/cherry-augments.json'))), tx = Object.fromEntries((await bajar(CD + 'cdragon/arena/es_mx.json')).augments.map(a => [a.id, a]));
  const TIPO = {kSilver: 1, kGold: 4, kPrismatic: 8}, foto = p => (p || '').replace('/lol-game-data/assets/', '').toLowerCase(), info = Object.fromEntries(J[0].map(a => [a.id, a])), D = {}, mal = [], pend = prueba ? l.filter(x => [14, 84, 86, 103, 222, 16].includes(x.id)) : [...l], total = pend.length;
  await Promise.all([0, 1, 2].map(async () => { while (pend.length) { const x = pend.shift(); try { D[x.id] = (await bajar(API + '/' + x.id)).data; } catch (e) { mal.push(x.id + ': ' + e.message.slice(0, 80)); } } }));
  /* todos los aumentos que salen de verdad: los que OP.GG vio jugar. Su letra general junta a todos los campeones */
  const uso = {}; for (const d of Object.values(D)) { const s = d.summary.average_stats, b = s.total_place / s.play; for (const g of d.augment_group) for (const a of g.augments) { const u = uso[a.id] ||= {r: g.rarity, p: 0, s: 0}; u.p += a.play; u.s += a.play * juicio(a, b, 0); } }
  const au = {}; for (const [i, u] of Object.entries(uso)) { const a = info[i]; if (!a?.nameTRA) { mal.push('aumento ' + i + ' sin nombre'); continue; } au[i] = [limpio(a.nameTRA), foto(a.augmentLargeIconPath), u.r, tx[i] ? texto(tx[i]) : '', 5]; }
  const tipo = {}; for (const [i, u] of Object.entries(uso)) { const t = tipo[u.r] ||= [0, 0]; t[0] += u.s; t[1] += u.p; } const med = r => tipo[r][0] / tipo[r][1], gen = i => (uso[i].s - med(uso[i].r) * uso[i].p) / (uso[i].p + 1500), CG = cortes(Object.keys(au).map(gen)); for (const i in au) au[i][4] = letra(gen(i), CG);
  const v = (q, b) => juicio(q, b) - med(uso[q.id].r) * q.play / (q.play + 250), C = cortes(Object.values(D).flatMap(d => { const s = d.summary.average_stats; return d.augment_group.flatMap(g => g.augments).filter(q => au[q.id] && q.play >= 60).map(q => v(q, s.total_place / s.play)); }));
  const c = {}; for (const [i, d] of Object.entries(D)) try { const x = campeon(d, W[i], au, v, C), yo = W[i], m = q => q.total_place / q.play;
    /* con quién le va mejor: la pareja contra lo que se esperaría de los dos por separado */
    x.si = min(d.synergies, 60).filter(q => W[q.champion_id]).map(q => [q.champion_id, ((m(yo) + m(W[q.champion_id])) / 2 - m(q)) * q.play / (q.play + 300)]).filter(q => q[1] > .02).sort((p, q) => q[1] - p[1]).slice(0, 12).map(q => q[0]);
    if (x.ta.flat().length < 20 || !x.co.length || x.mx.length !== 3) throw Error('faltan partes: ' + JSON.stringify([x.ta.flat().length, x.co.length, x.mx])); c[i] = x; } catch (e) { mal.push(i + ': ' + e.message.slice(0, 90)); }
  // si alguno no se pudo leer, se queda lo que ya había de él
  if (!prueba) try { const v = JSON.parse(fs.readFileSync(SAL, 'utf8')); for (const x of l) if (!c[x.id] && v.c[x.id]) { c[x.id] = {...v.c[x.id], t: x.tier, n: x.rank}; for (const i of v.c[x.id].ta.flat()) au[i] ??= v.au[i]; } } catch {}
  /* los objetos de Arena llevan su propio número y su propio precio */
  const I = await bajar(`${DD}cdn/${(await bajar(DD + 'api/versions.json'))[0]}/data/es_MX/item.json`), us = new Set(Object.values(c).flatMap(x => [...x.bo, ...x.co.flat(), ...x.pr, ...x.la])); for (const [i, x] of Object.entries(I.data)) if (x.maps?.['30'] && x.gold.purchasable && x.gold.total >= 2000) us.add(+i);
  const cat = catalogo(I.data, new Set([...us])), obj = Object.fromEntries(Object.entries(cat.obj).filter(([i]) => us.has(+i) && !B.obj[i]).map(([i, x]) => [i, [x[0], x[1], x[2].replace('g', ''), []]]));
  const O = {...B.obj, ...obj}, nor = i => O[i] && !O[i][2].includes('b') && !(i >= 220000 && i < 220100) && !(i >= 440000 && i < 450000); for (const x of Object.values(c)) { x.la = x.la.filter(nor).slice(0, 10); x.pr = x.pr.filter(i => O[i]); x.bo = x.bo.filter(i => O[i]); x.co = distintas(x.co.map(l => l.filter(nor)).filter(l => l.length > 1)); x.fr = fragmentos(x.co, x.la, I.data); }
  const no = {}, mas = {}; for (const j of J) for (const a of j) { const n = limpio(a.nameTRA); if (!n) continue; if (au[a.id]) { if (n !== au[a.id][0] && !no[a.id]?.includes(n)) (no[a.id] ??= []).push(n); } else if (TIPO[a.rarity] && tx[a.id] && !/^ARAM/i.test(a.augmentNameId || '') && !mas[a.id]?.includes(n)) (mas[a.id] ??= [TIPO[a.rarity]]).push(n); }
  /* la foto: la de OP.GG o, si no la tiene, la de los archivos de LoL */
  const fo = Object.values(au); await Promise.all([0, 1, 2, 3, 4, 5].map(async () => { while (fo.length) { const a = fo.pop(), f = 'augment/' + a[1].split('/').pop(); try { if ((await fetch('https://opgg-static.akamaized.net/meta/images/lol/latest/' + f, {method: 'HEAD', signal: AbortSignal.timeout(9000)})).ok) a[1] = f; } catch {} } }));
  const txt = JSON.stringify({p: L.meta.version, at: Date.now(), au, no, mas, c, obj}), n = Object.keys(c).length, rep = [0, 0, 0, 0, 0, 0], g = [0, 0, 0, 0, 0, 0]; for (const x of Object.values(c)) x.ta.forEach((q, i) => rep[i] += q.length); for (const a of Object.values(au)) g[a[4]]++;
  console.log('arena ' + n + ' de ' + total + ', aumentos ' + Object.keys(au).length + ' y ' + Object.keys(mas).length + ' sin letra, sin texto ' + Object.values(au).filter(a => !a[3]).length + ', objetos ' + Object.keys(obj).length + ', ' + Math.round(txt.length / 1024) + ' KB. Letras: con campeón ' + rep.join(' ') + ', generales ' + g.join(' ')); if (mal.length) console.log('Con problemas: ' + mal.length + '\n' + mal.slice(0, 12).join('\n'));
  if (prueba) { for (const [i, x] of Object.entries(c)) console.log(i, JSON.stringify(x).slice(0, 700)); console.log(Object.values(au).slice(0, 12).map(a => JSON.stringify(a)).join('\n')); return; }
  if (n < total * .9) { console.log('NO se guardó: faltan demasiados.'); process.exitCode = 1; return; }
  fs.writeFileSync(SAL, txt);
}
if (process.argv[1]?.endsWith('leer-arena.mjs')) await todo();
