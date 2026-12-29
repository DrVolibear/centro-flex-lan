// Lee ARAM: Caos en las páginas públicas de OP.GG (su API no publica este modo) y escribe datos/caos.json: tier, aumentos, hechizos, habilidades y objetos.
// Uso, desde la carpeta del sitio:  node herramientas/leer-caos.mjs   (con --prueba lee solo cinco campeones y no guarda)
import fs from 'node:fs';
import {catalogo} from '../js/catalogo.js';
import {fragmentos} from './fragmentos.mjs';
const SAL = 'datos/caos.json', WEB = 'https://op.gg/', RUTA = '/lol/modes/aram-mayhem', DD = 'https://ddragon.leagueoflegends.com/', prueba = process.argv.includes('--prueba');
const esp = ms => new Promise(r => setTimeout(r, ms)), num = u => +/\/item\/(\d+)\.png/.exec(u)?.[1] || 0;
async function bajar(u) {
  for (let n = 0; ; n++) try { const r = await fetch(u, {signal: AbortSignal.timeout(30000), headers: {'user-agent': 'Mozilla/5.0 (compatible; lector diario)'}}); if (!r.ok) throw Object.assign(Error('HTTP ' + r.status), {seg: r.status === 429 ? Math.min(60, +r.headers.get('retry-after') || 15) : 0}); return await r.text(); }
  catch (e) { if (n > 3) throw e; await esp(e.seg ? (e.seg + n * 10) * 1000 : 2000 * (n + 1)); }
}
/* los datos que la página trae para dibujarse */
const datos = h => { let t = ''; for (const m of h.matchAll(/self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g)) t += JSON.parse(m[1]); return t; };
function trozo(t, i) { let d = 0, s = false; for (let k = i; k < t.length; k++) { const c = t[k]; if (s) { if (c === '\\') k++; else if (c === '"') s = false; } else if (c === '"') s = true; else if (c === '[' || c === '{') d++; else if ((c === ']' || c === '}') && !--d) return JSON.parse(t.slice(i, k + 1)); } throw Error('trozo'); }
const limpio = t => (t || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
// a veces OP.GG pone «?» donde va un número: se quita esa frase o, si es la única, solo el hueco
export const sinHuecos = d => { const l = d.split(/(?<=[.!])\s+/), ok = l.filter(x => !x.includes('?') || x.includes('¿')); return (ok.length ? ok.join(' ') : d.replace(/\?\s(de\s)?/g, '')).replace(/\s+([.,])/g, '$1').trim(); };
export function lista(h) {
  const t = datos(h), a = t.indexOf('"champions":[{"key"'), b = t.search(/"data":\[\{"id":\d+,"tier":/); if (a < 0 || b < 0) throw Error('la lista cambió de formato');
  return {ch: trozo(t, a + 12), au: trozo(t, b + 7)};
}
/* todos los aumentos de un campeón con el tier que les da OP.GG: una lista por tier, de S+ a D, y al final los que casi nadie ha usado. Su «performance» no se guarda: Riot no permite publicar porcentajes de victorias de aumentos */
export function aumentos(h) {
  const t = datos(h), i = t.search(/"data":\[\{"id":\d+,"tier":\d,"performance"/); if (i < 0) throw Error('los aumentos cambiaron de formato');
  const r = [[], [], [], [], [], [], []]; for (const a of trozo(t, i + 7)) r[a.popular > 0 ? Math.max(0, Math.min(5, a.tier ?? 5)) : 6].push(a.id); return r;
}
/* cada tabla de la página de un campeón: su título y, por fila, las imágenes en orden */
export function campeon(h) {
  h = h.replace(/<script[\s\S]*?<\/script>/g, ''); const tablas = {}, fotos = x => [...x.matchAll(/<img[^>]*?\ssrc="([^"]+)"/g)].map(m => decodeURIComponent(m[1].replace(/&amp;/g, '&')));
  for (const m of h.matchAll(/<table[\s\S]*?<\/table>/g)) { const n = limpio(/<caption[^>]*>([\s\S]*?)<\/caption>/.exec(m[0])?.[1]), th = limpio(/<th[^>]*>([\s\S]*?)<\/th>/.exec(m[0])?.[1]), f = [...(/<tbody[\s\S]*<\/tbody>/.exec(m[0])?.[0] || '').matchAll(/<tr[\s\S]*?<\/tr>/g)].map(x => x[0]); (tablas[th || n] ||= []).push(...f); }
  const ob = k => (tablas[k] || []).map(f => fotos(f).map(num).filter(Boolean)).filter(l => l.length), sk = tablas['Skill order']?.[0] || '', le = [...sk.matchAll(/<strong[^>]*>([QWER])<\/strong>/g)].map(m => m[1]).join('');
  return {au: [...h.matchAll(/<li[^>]*>(?:(?!<\/li>)[\s\S])*?aram-augment\/([\w-]+\.png)/g)].map(m => m[1]), sp: (tablas['Summoner spells'] || []).map(f => fotos(f).map(u => /\/spell\/(\w+)\.png/.exec(u)?.[1]).filter(Boolean)).filter(l => l.length === 2), mx: le.slice(0, 3), sk: le.slice(3), st: ob('Starter items'), bo: ob('Boots'), co: ob('Core builds')};
}
async function todo() {
  const B = JSON.parse(fs.readFileSync('datos/builds.json', 'utf8')), L = lista(await bajar(WEB + 'es-419' + RUTA)), png = u => (u || '').split('/').pop().split('?')[0], porFoto = {}, au = {}, c = {}, mal = [];
  for (const a of L.au) { if (!a.largeIcon || !a.name) continue; porFoto[png(a.largeIcon)] ??= a.id; au[a.id] = [a.name, png(a.largeIcon), a.rarity, sinHuecos(limpio(a.desc || a.tooltip)).slice(0, 260), a.tier]; }
  const hz = Object.fromEntries(Object.entries(B.hz).map(([k, x]) => [x[1].replace('.png', ''), +k])), pend = prueba ? L.ch.filter(x => /^(garen|teemo|jinx|sion|leesin)$/.test(x.key)) : [...L.ch], total = pend.length;
  const uno = async x => { try {
    const [hb, ha] = await Promise.all(['/build', '/augments'].map(p => bajar(WEB + 'en' + RUTA + '/' + x.key + p))), d = campeon(hb), T = aumentos(ha).map(l => l.filter(i => au[i] && [1, 4, 8].includes(au[i][2]))), a = d.au.map(f => porFoto[f]).filter(Boolean); if (a.length < 3 || T.slice(0, 5).flat().length < 30) throw Error('faltan partes: ' + JSON.stringify([a.length, d.co.length, d.mx]));
    c[x.id] = {t: x.tier, n: x.rank, au: [...new Set(a)], ta: T, sp: d.sp.map(l => l.map(s => hz[s])).filter(l => l.every(Boolean)), mx: d.mx.length === 3 ? d.mx : '', sk: d.mx.length === 3 ? d.sk : '', st: d.st, bo: d.bo.map(l => l[0]), co: d.co};
  } catch (e) { mal.push(x.key + ': ' + e.message.slice(0, 90)); } };
  await Promise.all([0, 1].map(async () => { while (pend.length) await uno(pend.shift()); }));
  // si alguno no se pudo leer, se queda lo que ya había de él
  try { const v = JSON.parse(fs.readFileSync(SAL, 'utf8')).c; for (const x of L.ch) if (!c[x.id] && v[x.id] && !prueba) c[x.id] = {...v[x.id], t: x.tier, n: x.rank}; } catch {}
  // objetos que solo existen en el Abismo: van aparte y sin la marca «corta curaciones», para que nunca se propongan en la Grieta
  const D = (await (await fetch(`${DD}cdn/${B.v}/data/es_MX/item.json`)).json()).data, us = new Set(Object.values(c).flatMap(x => [...x.st, x.bo, ...x.co].flat()));
  for (const x of Object.values(c)) x.fr = fragmentos(x.co, [], D); // qué estadística de los yunques le sirve más
  for (const [i, x] of Object.entries(D)) if (x.maps?.['12'] && x.gold.purchasable && x.gold.total && +i < 10000) us.add(+i);
  const obj = Object.fromEntries(Object.entries(catalogo(D, us).obj).filter(([i]) => !B.obj[i]).map(([i, x]) => [i, [x[0], x[1], x[2].replace('g', ''), x[3]]]));
  // los nombres de los aumentos en otros idiomas del juego, para reconocerlos dentro de la partida. Si no contesta, se quedan los de antes
  // mas: los que LoL ya tiene para este modo y OP.GG todavía no enseña. Sin letra, pero con nombre: así se reconocen las cartas aunque sean nuevos
  const no = {}, mas = {}, TIPO = {kSilver: 1, kGold: 4, kPrismatic: 8}; try { for (const id of ['es_mx', 'es_ar', 'es_es', 'en_us', 'pt_br', 'fr_fr', 'de_de', 'it_it']) for (const a of JSON.parse(await bajar('https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/' + (id === 'en_us' ? 'default' : id) + '/v1/cherry-augments.json'))) { const n = limpio(a.nameTRA); if (au[a.id] && n && n !== au[a.id][0] && !no[a.id]?.includes(n)) (no[a.id] ??= []).push(n); else if (!au[a.id] && n && TIPO[a.rarity] && (/^ARAM/i.test(a.augmentNameId || '') || /kiwi/i.test(a.augmentSmallIconPath || '')) && !mas[a.id]?.includes(n)) (mas[a.id] ??= [TIPO[a.rarity]]).push(n); } } catch (e) { console.log('Sin nombres en otros idiomas: ' + e.message); try { const v = JSON.parse(fs.readFileSync(SAL, 'utf8')); Object.assign(no, v.no); Object.assign(mas, v.mas); } catch {} }
  const p = L.ch[0].image_url.match(/lol\/([\d.]+)\//)?.[1] || '', txt = JSON.stringify({p, at: Date.now(), au, no, mas, c, obj}), n = Object.keys(c).length;
  console.log('caos ' + n + ' de ' + total + ', aumentos ' + Object.keys(au).length + ' y ' + Object.keys(mas).length + ' sin letra, objetos propios ' + Object.keys(obj).length + ', ' + Math.round(txt.length / 1024) + ' KB'); if (mal.length) console.log('Con problemas: ' + mal.length + '\n' + mal.slice(0, 12).join('\n'));
  if (prueba) { console.log(JSON.stringify(c, null, 0).slice(0, 2500)); console.log(Object.values(au).slice(0, 6), Object.entries(obj).slice(0, 12).map(x => x[0] + ' ' + x[1][0]).join(', ')); return; }
  if (n < total * .9) { console.log('NO se guardó: faltan demasiados.'); process.exitCode = 1; return; }
  fs.writeFileSync(SAL, txt);
}
if (process.argv[1]?.endsWith('leer-caos.mjs')) await todo();
