// Lee builds de OP.GG (servicio público para asistentes: https://mcp-api.op.gg/mcp) y escribe datos/builds.json.
// Uso, desde la carpeta del sitio:  node herramientas/leer-builds.mjs
// Cubre cada campeón en cada línea del tier list guardado en datos/datos.json. Tarda unos minutos.
import fs from 'node:fs';
const LIN = ['top', 'jungle', 'mid', 'adc', 'support'], SAL = 'datos/builds.json', DD = 'https://ddragon.leagueoflegends.com/';
const esp = ms => new Promise(r => setTimeout(r, ms)), I = '{ids[],pick_rate,play,win}';
const CAMPOS = ['summoner_spells.' + I, 'runes.{primary_page_id,primary_rune_ids[],secondary_page_id,secondary_rune_ids[],stat_mod_ids[],play,win,pick_rate}', 'starter_items.' + I, 'boots.' + I, 'core_items.' + I,
  'fourth_items[].' + I, 'fifth_items[].' + I, 'sixth_items[].' + I, 'skills.{order[],play,win,pick_rate}', 'skill_masteries.{ids[],play,win,pick_rate}',
  'strong_counters[].{champion_name,my_win_rate,play}', 'weak_counters[].{champion_name,my_win_rate,play}', 'summary.average_stats.{win_rate,pick_rate,play}', 'damage_type', 'trends.win.{version}'].map(x => 'data.' + x);

// la respuesta llega como "class X: campos" y luego X(valores en ese orden)
export function leer(t) {
  const K = {}; for (const m of t.matchAll(/^class (\w+): (.+)$/gm)) K[m[1]] = m[2].trim().split(',');
  let i = t.search(/^\w+\(/m); if (i < 0) throw Error(t.slice(0, 160));
  const val = () => {
    while (/\s/.test(t[i])) i++;
    if (t[i] === '"') { let j = i + 1; while (t[j] !== '"') j += t[j] === '\\' ? 2 : 1; const v = JSON.parse(t.slice(i, j + 1)); i = j + 1; return v; }
    if (t[i] === '[') { i++; return lista(']'); }
    const m = /^[\w.+-]+/.exec(t.slice(i, i + 80)); if (!m) throw Error('formato en ' + t.slice(i, i + 40)); i += m[0].length;
    if (t[i] === '(') { i++; const a = lista(')'), k = K[m[0]] || []; return Object.fromEntries(a.map((v, n) => [k[n], v])); }
    return /^(null|None)$/.test(m[0]) ? null : /^(true|false)$/i.test(m[0]) ? /^t/i.test(m[0]) : Number(m[0]);
  };
  const lista = f => { const a = []; for (;;) { while (/[\s,]/.test(t[i])) i++; if (t[i] === f) { i++; return a; } a.push(val()); } };
  return val().data;
}
async function pedir(champion, position, tier, game_mode = 'ranked') {
  for (let n = 0; ; n++) try {
    const r = await fetch('https://mcp-api.op.gg/mcp', {method: 'POST', signal: AbortSignal.timeout(30000), headers: {'content-type': 'application/json', accept: 'application/json, text/event-stream'},
      body: JSON.stringify({jsonrpc: '2.0', id: 1, method: 'tools/call', params: {name: 'lol_get_champion_analysis', arguments: {game_mode, champion, position, tier, lang: 'en_US', desired_output_fields: CAMPOS}}})});
    const t = await r.text(); if (!r.ok) throw Error('HTTP ' + r.status);
    const j = JSON.parse(t.slice(t.indexOf('{'))); return leer(j.result.content[0].text);
  } catch (e) { if (n > 2) throw e; await esp(1500 * (n + 1)); }
}
const it = x => x?.ids?.length ? [x.ids, x.play, x.win] : null;
const corto = (d, k) => ({k, n: d.summary.average_stats.play, w: +(d.summary.average_stats.win_rate * 100).toFixed(1), sp: it(d.summoner_spells), st: it(d.starter_items), bo: it(d.boots), co: it(d.core_items),
  i4: (d.fourth_items || []).map(it), i5: (d.fifth_items || []).map(it), i6: (d.sixth_items || []).map(it),
  ru: d.runes && [d.runes.primary_page_id, d.runes.primary_rune_ids, d.runes.secondary_page_id, d.runes.secondary_rune_ids, d.runes.stat_mod_ids, d.runes.play, d.runes.win],
  sk: d.skills && [d.skills.order.join(''), d.skills.play, d.skills.win], mx: (d.skill_masteries?.ids || []).join(''), d: d.damage_type,
  si: (d.strong_counters || []).map(c => [c.champion_name, Math.round(c.my_win_rate * 100), c.play]), no: (d.weak_counters || []).map(c => [c.champion_name, Math.round(c.my_win_rate * 100), c.play])});
// cuántas partidas hacen falta para fiarse de una build
const basta = d => d.core_items?.play >= 60 && d.runes?.play >= 100 && d.skills?.order?.length >= 11;

const limpiar = t => t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
/* nombre, oro, marcas y receta de cada objeto de la Grieta que se puede comprar, más los que usen las builds.
   Marcas: a armadura, m resistencia mágica, g corta curaciones, p penetración, l letalidad, v vida, f daño físico, h poder, c crítico, s velocidad de ataque, b botas */
export function catalogo(D, usados = new Set()) {
  const mal = [], obj = {}, corta = i => /Heridas Graves/i.test(limpiar(D[i]?.description || '')) || (D[i]?.from || []).some(corta);
  for (const [i, x] of Object.entries(D)) if (x.maps?.['11'] && x.gold.purchasable && x.gold.total && +i < 10000 && !x.requiredChampion && !x.requiredAlly) usados.add(+i);
  for (const i of [...usados]) (D[i]?.from || []).forEach(f => usados.add(+f));
  for (const i of usados) { const x = D[i]; if (!x) { mal.push('objeto ' + i); continue; } const s = x.stats || {}, t = [], des = limpiar(x.description);
    if (s.FlatArmorMod) t.push('a'); if (s.FlatSpellBlockMod) t.push('m'); if (corta(i)) t.push('g'); if (/% de Penetración/i.test(des)) t.push('p'); if (/\d de Letalidad/i.test(des)) t.push('l'); if (s.FlatHPPoolMod) t.push('v'); if (s.FlatPhysicalDamageMod) t.push('f'); if (s.FlatMagicDamageMod) t.push('h'); if (s.FlatCritChanceMod) t.push('c'); if (s.PercentAttackSpeedMod) t.push('s'); if (x.tags.includes('Boots')) t.push('b');
    obj[i] = [x.name, x.gold.total, t.join(''), (x.from || []).map(Number)]; }
  return {obj, mal};
}
// solo rehace el catálogo de objetos de la copia guardada:  node herramientas/leer-builds.mjs --objetos
async function soloObjetos() {
  const j = JSON.parse(fs.readFileSync(SAL, 'utf8')), D = (await (await fetch(`${DD}cdn/${j.v}/data/es_MX/item.json`)).json()).data, antes = Object.keys(j.obj).length;
  j.obj = catalogo(D, new Set(Object.keys(j.obj).map(Number))).obj; fs.writeFileSync(SAL, JSON.stringify(j)); console.log('objetos: ' + antes + ' -> ' + Object.keys(j.obj).length);
}
async function todo() {
  const tier = JSON.parse(fs.readFileSync('datos/datos.json', 'utf8')).tier.actual, dd = async p => (await fetch(DD + p)).json();
  const v = (await dd('api/versions.json'))[0], [ch, items, runas, hech] = await Promise.all(['championFull', 'item', 'runesReforged', 'summoner'].map(x => dd(`cdn/${v}/data/es_MX/${x}.json`)));
  const C = Object.values((await dd(`cdn/${v}/data/en_US/champion.json`)).data), pend = [];
  tier.r && Object.entries(tier.r).forEach(([r, t]) => t.split('|').forEach(x => pend.push([+r, x.split('/')[0]])));
  const b = [{}, {}, {}, {}, {}], mal = []; let parche = '', hechos = 0; const total = pend.length;
  const uno = async ([r, c]) => { try {
    const key = c.toUpperCase().replace(/ & /g, '_').replace(/[^A-Z]+/g, '_').replace(/_$/, ''), gen = await pedir(key, LIN[r], 'emerald_plus'); parche ||= gen.trends?.win?.version || gen.trends?.win?.[0]?.version || '';
    let alto = null; for (const k of ['master_plus', 'diamond_plus']) { const d = await pedir(key, LIN[r], k); if (basta(d)) { alto = corto(d, k); break; } }
    const g = corto(gen, 'emerald_plus'), l = alto ? [alto, g] : [g];
    if (!basta(gen)) { const t = await pedir(key, LIN[r], 'all'); if (t.core_items?.play > (gen.core_items?.play || 0)) l.splice(alto ? 1 : 0, 1, corto(t, 'all')); }
    if (!l[0].co || !l[0].ru) throw Error('sin build');
    // los demás rangos, para elegir en el menú: solo los que tienen partidas suficientes
    for (const k of ['diamond_plus', 'platinum_plus', 'gold_plus', 'all']) if (!l.some(x => x.k === k)) { const d = await pedir(key, LIN[r], k).catch(() => null); if (d && basta(d)) l.push(corto(d, k)); }
    // Flex: de runas y habilidades hay de sobra; si de objetos hay pocas partidas, se usan los de SoloQ y se avisa (pr)
    const f = await pedir(key, LIN[r], 'all', 'flex').catch(() => null);
    if (f?.runes?.play >= 100 && f.skills?.order?.length >= 11) { const x = corto(f, 'flex'), o = l.find(y => y.k === 'all') || g; if (!(x.co?.[1] >= 60)) for (const q of ['co', 'i4', 'i5', 'i6', 'bo', 'pr']) x[q] = q === 'pr' ? o.k : o[q]; if (x.co) l.push(x); }
    b[r][c] = l;
  } catch (e) { mal.push(LIN[r] + ' ' + c + ': ' + e.message.slice(0, 80)); } if (++hechos % 50 === 0) console.log(hechos + '/' + total); };
  await Promise.all([0, 1, 2, 3].map(async () => { while (pend.length) await uno(pend.shift()); }));
  // orden de habilidades que falte: el del mismo campeón en otra lectura o línea
  for (const x of b) for (const [c, l] of Object.entries(x)) for (const y of l) if (!y.sk || y.mx.length < 3) { const o = [...l, ...b.flatMap(z => z[c] || [])].find(z => z.sk && z.mx.length > 2); if (o) { y.sk = o.sk; y.mx = o.mx; } }
  const usados = new Set(), todos = b.flatMap(x => Object.values(x)).flat(); todos.forEach(x => [x.st, x.bo, x.co, ...x.i4, ...x.i5, ...x.i6].forEach(y => y?.[0].forEach(i => usados.add(i))));
  const {obj, mal: sinDatos} = catalogo(items.data, usados), limpio = limpiar; mal.push(...sinDatos);
  const run = {}; runas.forEach(p => { run[p.id] = [p.name, p.icon]; p.slots.forEach(s => s.runes.forEach(x => run[x.id] = [x.name, x.icon, limpio(x.shortDesc).slice(0, 170)])); });
  const hz = {}; Object.values(hech.data).forEach(x => hz[x.key] = [x.name, x.image.full]);
  // hab: Q, W, E y R; pas: pasiva y nombre interno del campeón; arb: las filas de cada árbol de runas
  const hab = {}, pas = {}, arb = Object.fromEntries(runas.map(p => [p.id, p.slots.map(s => s.runes.map(x => x.id))]));
  Object.values(ch.data).forEach(x => { const n = C.find(y => y.id === x.id)?.name; if (n) { hab[n] = x.spells.map(y => [y.name, y.image.full]); pas[n] = [x.passive.name, x.passive.image.full, x.id]; } });
  const n = b.reduce((a, x) => a + Object.keys(x).length, 0);
  console.log('builds ' + n + ' de ' + total + ', parche ' + parche + ', Data Dragon ' + v); if (mal.length) console.log('Con problemas: ' + mal.length + '\n' + mal.slice(0, 20).join('\n'));
  // si falló demasiado, se queda el archivo anterior
  if (n < total * .9) { console.log('NO se guardó: faltan demasiadas.'); process.exitCode = 1; return; }
  const txt = JSON.stringify({v, p: tier.p, op: parche, at: Date.now(), b, obj, run, hz, hab, pas, arb}); fs.writeFileSync(SAL, txt); console.log(SAL + ': ' + Math.round(txt.length / 1024) + ' KB');
}
if (process.argv[1]?.endsWith('leer-builds.mjs')) await (process.argv.includes('--objetos') ? soloObjetos() : todo());
