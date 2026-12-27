// Nombres e íconos de objetos, runas y hechizos, sacados de los datos públicos de Riot (Data Dragon). Lógica pura: la usan la página y herramientas/leer-builds.mjs.
const limpiar = t => t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
/* nombre, oro, marcas y receta de cada objeto de la Grieta que se puede comprar, más los que usen las builds.
   Marcas: a armadura, m resistencia mágica, g corta curaciones, p penetración, l letalidad, v vida, f daño físico, h poder, c crítico, s velocidad de ataque, b botas. Al final, si aplica: [armadura, resistencia mágica, vida, oro al venderlo] */
export function catalogo(D, usados = new Set()) {
  const mal = [], obj = {}, corta = i => /Heridas Graves/i.test(limpiar(D[i]?.description || '')) || (D[i]?.from || []).some(corta);
  for (const [i, x] of Object.entries(D)) if (x.maps?.['11'] && x.gold.purchasable && x.gold.total && +i < 10000 && !x.requiredChampion && !x.requiredAlly) usados.add(+i);
  for (const i of [...usados]) (D[i]?.from || []).forEach(f => usados.add(+f));
  for (const i of usados) { const x = D[i]; if (!x) { mal.push('objeto ' + i); continue; } const s = x.stats || {}, t = [], des = limpiar(x.description);
    if (s.FlatArmorMod) t.push('a'); if (s.FlatSpellBlockMod) t.push('m'); if (corta(i)) t.push('g'); if (/% de Penetración/i.test(des)) t.push('p'); if (/\d de Letalidad/i.test(des)) t.push('l'); if (s.FlatHPPoolMod) t.push('v'); if (s.FlatPhysicalDamageMod) t.push('f'); if (s.FlatMagicDamageMod) t.push('h'); if (s.FlatCritChanceMod) t.push('c'); if (s.PercentAttackSpeedMod) t.push('s'); if (x.tags.includes('Boots')) t.push('b');
    obj[i] = [x.name, x.gold.total, t.join(''), (x.from || []).map(Number)]; const e = [s.FlatArmorMod || 0, s.FlatSpellBlockMod || 0, s.FlatHPPoolMod || 0, x.gold.sell || 0]; if (e[0] || e[1] || e[2] || x.gold.total >= 2000) obj[i].push(e); }
  return {obj, mal};
}
/* run: nombre, ícono y qué hace; arb: las filas de cada árbol */
export function runasDe(runas) {
  const run = {}; runas.forEach(p => { run[p.id] = [p.name, p.icon]; p.slots.forEach(s => s.runes.forEach(x => run[x.id] = [x.name, x.icon, limpiar(x.shortDesc).slice(0, 170)])); });
  return {run, arb: Object.fromEntries(runas.map(p => [p.id, p.slots.map(s => s.runes.map(x => x.id))]))};
}
export const hechizosDe = D => Object.fromEntries(Object.values(D).map(x => [x.key, [x.name, x.image.full]]));
/* la mascota de jungla cuesta 450 y se empieza con 500: lo que sobra es una Poción de Vida. OP.GG a veces solo anota la mascota */
const MASCOTA = [1101, 1102, 1103];
export const conPocion = l => l?.some(i => MASCOTA.includes(i)) && !l.some(i => i === 2003 || i === 2031) ? [...l, 2003] : l;
/* [[ids, partidas, ganadas]] con la poción puesta; las que quedan iguales se suman */
export const inicios = L => { const m = new Map(); for (const y of L) { const i = conPocion(y[0]), k = [...i].sort().join(), a = m.get(k); if (a) { a[1] += y[1]; a[2] += y[2]; } else m.set(k, [i, y[1], y[2]]); } return [...m.values()]; };
