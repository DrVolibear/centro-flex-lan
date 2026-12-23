// Generado por herramientas/armar-servidor.mjs. No editar: los cambios van en servidor/fuente.js y js/.
const {PESOS} = (() => {
// Generado por herramientas/calcular-pesos.mjs
const PESOS = {"n":1981,"cerca":87,"l":[{"s":4.634,"b":{"w":0.581,"k":0.484,"a":0.341,"kp":0.963,"d":-0.677,"dm":0.959,"g":0.172},"m":{"w":0.503,"k":1.98,"a":1.734,"kp":0.363,"d":1.995,"dm":1.15,"g":0.01}},{"s":5.546,"b":{"w":0.441,"k":0.474,"a":0.477,"kp":0.934,"d":-0.994,"dm":0.83,"g":0.167},"m":{"w":0.501,"k":2.421,"a":2.651,"kp":0.503,"d":1.959,"dm":0.972,"g":0.003}},{"s":5.075,"b":{"w":0.635,"k":0.514,"a":0.394,"kp":0.932,"d":-0.756,"dm":1.039,"g":0.112},"m":{"w":0.504,"k":2.391,"a":2.159,"kp":0.446,"d":2.115,"dm":1.16,"g":0.009}},{"s":5.423,"b":{"w":0.49,"k":0.513,"a":0.428,"kp":0.73,"d":-0.829,"dm":0.847,"g":0.129},"m":{"w":0.501,"k":2.595,"a":2.245,"kp":0.478,"d":2.093,"dm":1.162,"g":0.009}},{"s":5.24,"b":{"w":0.518,"k":0.383,"a":0.499,"kp":1.022,"d":-0.944,"dm":1.123,"g":0.321},"m":{"w":0.503,"k":0.798,"a":4.582,"kp":0.527,"d":1.978,"dm":0.56,"g":0.006}}]};

return {PESOS};
})();
const {CLAVES, medir, cuadrar, desglose, calcular, PRUEBA} = (() => {
// De dónde salen los puntos de cada nota. Puro, sin tocar la página.

const CLAVES = ['w', 'k', 'a', 'kp', 'd', 'dm', 'g'];
const ROL = ['un top', 'un jungla', 'un mid', 'un ADC', 'un soporte'], de = (n, d = 1) => Number(n).toFixed(d).replace('.', ','), mil = n => Math.round(n).toLocaleString('es', {useGrouping: 'always'});
/* y = jugador con k, d, a, kp (en %), dm; t = {w, mn: minutos, dm: daño del equipo, dg: oro sobre su rival} */
const medir = (y, t) => ({w: +!!t.w, k: y.k / t.mn * 10, a: y.a / t.mn * 10, kp: y.kp / 100, d: y.d / t.mn * 10, dm: y.dm / Math.max(1, t.dm) * 5, g: t.dg / t.mn / 100});
/* redondea a décimas sin que la suma deje de dar el total */
function cuadrar(filas, total) {
  const d = filas.map(f => Math.floor(f.v * 10 + 1e-9)), falta = Math.round(total * 10) - d.reduce((s, v) => s + v, 0), orden = filas.map((f, i) => [f.v * 10 - d[i], i]).sort((a, b) => b[0] - a[0]);
  for (let i = 0; i < falta; i++) d[orden[i % orden.length][1]]++;
  return filas.map((f, i) => ({...f, v: d[i] / 10}));
}
/* la nota de OP.GG en partes: lo normal en su línea, lo que cada dato suma o resta y lo que estos datos no explican */
function desglose(y, t) {
  const L = PESOS.l[y.r]; if (!L || !y.s || !t.mn) return null;
  const f = medir(y, t), p = k => L.b[k] * (f[k] - L.m[k]), x = t.mn / 10, nor = k => de(L.m[k] * x, 0), pc = v => Math.round(v * 20) + '%', q = ROL[y.r];
  const filas = [
    {n: 'Punto de partida', t: `La nota normal de ${q}`, v: Math.round(L.s * 10) / 10, base: 1},
    {n: t.w ? 'Victoria' : 'Derrota', t: t.w ? 'Ganar sube la nota de todo el equipo' : 'Perder baja la nota de todo el equipo', v: p('w')},
    {n: 'Bajas y asistencias', t: `${y.k} y ${y.a}, en el ${Math.round(y.kp)}% de las bajas. Lo normal en ${de(t.mn, 0)} minutos: ${nor('k')} y ${nor('a')}, en el ${Math.round(L.m.kp * 100)}%`, v: p('k') + p('a') + p('kp')},
    {n: 'Muertes', t: `Murió ${y.d === 1 ? '1 vez' : y.d + ' veces'}. Lo normal: ${nor('d')}`, v: p('d')},
    {n: 'Daño', t: `Hizo el ${pc(f.dm)} del daño del equipo. Lo normal: ${pc(L.m.dm)}`, v: p('dm')},
    {n: 'Oro', t: Math.abs(t.dg) < 100 ? 'Igual que su rival de línea' : `${mil(Math.abs(t.dg))} ${t.dg > 0 ? 'más' : 'menos'} que su rival de línea`, v: p('g')}];
  const resto = y.s - filas.reduce((s, a) => s + a.v, 0);
  if (!t.nc) return cuadrar([...filas, {n: 'Lo demás', t: 'Lo que OP.GG cuenta y estos datos no explican', v: resto}], y.s);
  return cuadrar(Math.abs(resto) > .15 ? [...filas, {n: 'Tope', t: 'La nota va de 0 a 10', v: resto}] : filas, y.s);
}
/* la misma suma, para partidas que no traen nota de OP.GG */
function calcular(y, t) {
  const L = PESOS.l[y.r]; if (!L || !t.mn) return 0;
  const f = medir(y, t); return Math.round(Math.max(.1, Math.min(10, CLAVES.reduce((s, k) => s + L.b[k] * (f[k] - L.m[k]), L.s))) * 100) / 100;
}
const PRUEBA = {n: PESOS.n, cerca: PESOS.cerca};

return {CLAVES, medir, cuadrar, desglose, calcular, PRUEBA};
})();
const {VIVO, leerVivo, CUENTAS, TOPE, cuantas, pideLista, pideDetalle, texto, objeto, indice, partida, misma, abrir, esEquipo, aDetalle, recortar} = (() => {
// Historial de partidas de OP.GG. Lógica pura: la usan la página y herramientas/leer-partidas.mjs.
// rama «datos» del repositorio: la renueva sola la tarea .github/workflows/datos.yml
const VIVO = 'https://raw.githubusercontent.com/DrVolibear/centro-flex-lan/datos/';
async function leerVivo(archivo, sirve) {
  try { const r = await fetch(VIVO + archivo, {cache: 'no-cache', signal: AbortSignal.timeout(8000)}); if (!r.ok) throw Error(r.status); const j = await r.json(); if (!sirve(j)) throw Error('incompleto'); return j; }
  catch { const r = await fetch('datos/' + archivo, {cache: 'no-cache', signal: AbortSignal.timeout(20000)}); if (!r.ok) throw Error(r.status); return r.json(); }
}
const CUENTAS = [['W', 'WeedmanCR', '4545'], ['T', 'THE C A N C E R', 'seak'], ['T', 'Duck Chuzz', 'PATOS'], ['K', 'FL Kervö', 'FEAR'], ['I', 'FL Îtry', 'FEAR'], ['R', 'Ruî', 'sago'], ['M', 'Maximus', '2304']];
const TOPE = 40; // partidas que se guardan por jugador
const QUIEN = Object.fromEntries(CUENTAS.map(([p, n, t]) => [n + '#' + t, p]));
const CAMPOS = ['data.game_detail.{created_at,game_length_second,game_type,id}', 'data.game_detail.teams[].key',
  'data.game_detail.teams[].game_stat.{baron_kill,dragon_kill,gold_earned,horde_kill,inhibitor_kill,is_win,rift_herald_kill,tower_kill}',
  'data.game_detail.teams[].participants[].{champion_name,position,items[]}', 'data.game_detail.teams[].participants[].summoner.{game_name,tagline}',
  'data.game_detail.teams[].participants[].stats.{assist,champion_level,death,gold_earned,kill,minion_kill,neutral_minion_kill,op_score,op_score_rank,result,total_damage_dealt_to_champions,total_damage_taken,vision_wards_bought_in_game,ward_place}'];
// OP.GG repite la misma respuesta un buen rato si se pide igual: el límite cambia cada 5 minutos para ver lo recién jugado
const cuantas = (t = Date.now()) => 15 + Math.floor(t / 3e5) % 6;
const pideLista = (n, t) => ['lol_list_summoner_matches', {game_name: n, tag_line: t, region: 'LAN', limit: cuantas(), desired_output_fields: ['data.game_history']}];
const pideDetalle = (id, at) => ['lol_get_summoner_game_detail', {region: 'LAN', game_id: id, created_at: new Date(at).toISOString().replace('.000', ''), desired_output_fields: CAMPOS}];

/* OP.GG responde con texto del tipo Clase("a",1,[…]) y, arriba, los campos de cada clase */
function texto(crudo) { const j = JSON.parse(crudo.replace(/^[^{]*?data: /, '')); if (j.error || j.result?.isError) throw Error('OP.GG: ' + (j.error?.message || j.result?.content?.[0]?.text || '').slice(0, 120)); return j.result.content[0].text; }
function objeto(t) {
  const corte = t.search(/\n\s*\n/), K = {}; for (const m of t.slice(0, corte).matchAll(/^class (\w+): (.*)$/gm)) K[m[1]] = m[2].split(',');
  const s = t.slice(corte).trim(); let i = 0; const nada = () => { while (/\s/.test(s[i])) i++; };
  const lista = fin => { const r = []; for (nada(); s[i] !== fin; nada()) { if (i >= s.length) throw Error('texto cortado'); r.push(valor()); nada(); if (s[i] === ',') i++; } i++; return r; };
  function valor() {
    nada(); const c = s[i];
    if (c === '"' || c === "'") { let j = i + 1, r = ''; while (s[j] !== c) { if (j >= s.length) throw Error('texto cortado'); if (s[j] === '\\') { j++; if (s[j] === 'u') { r += String.fromCharCode(parseInt(s.substr(j + 1, 4), 16)); j += 5; continue; } r += {n: '\n', t: '\t'}[s[j]] ?? s[j]; j++; } else r += s[j++]; } i = j + 1; return r; }
    if (c === '[') { i++; return lista(']'); }
    const m = /^[\w.+-]+/.exec(s.slice(i, i + 80)); if (!m) throw Error('texto inesperado'); i += m[0].length;
    if (s[i] === '(') { i++; const v = lista(')'), k = K[m[0]]; if (!k) throw Error('clase ' + m[0]); return Object.fromEntries(k.map((x, n) => [x, v[n] ?? null])); }
    return {null: null, None: null, true: true, True: true, false: false, False: false}[m[0]] ?? (isNaN(m[0]) ? null : +m[0]);
  }
  return valor();
}
const indice = t => (objeto(t).data.game_history || []).map(g => ({id: g.id, at: Date.parse(g.created_at), q: g.game_type}));

const LIN = {TOP: 0, JUNGLE: 1, MID: 2, MIDDLE: 2, ADC: 3, BOTTOM: 3, SUPPORT: 4, UTILITY: 4}, n0 = x => +x || 0;
/* una partida: o = "ganó,barón,dragón,heraldo,larvas,torres,inhibidores,oro" por equipo;
   p = 10 filas "jugador|campeón|línea|K/D/A|cs|oro|daño|recibido|control|centinelas|nota|puesto|nivel|objetos". De los desconocidos no se guarda el nombre. */
function partida(t) {
  const g = objeto(t).data.game_detail, T = g.teams, at = Date.parse(g.created_at);
  if (!at || T?.length !== 2) throw Error('partida incompleta');
  const orden = T.map(e => ({e, p: [...e.participants].sort((a, b) => (LIN[a.position] ?? 9) - (LIN[b.position] ?? 9))}));
  return [at, {i: g.id, q: g.game_type, d: n0(g.game_length_second), r: T.some(e => e.participants.some(x => !/^(WIN|LOSE)$/.test(x.stats.result))) ? 1 : 0,
    o: orden.map(({e: {game_stat: s}}) => [s.is_win ? 1 : 0, ...[s.baron_kill, s.dragon_kill, s.rift_herald_kill, s.horde_kill, s.tower_kill, s.inhibitor_kill, s.gold_earned].map(n0)].join(',')),
    p: orden.flatMap(({p}) => p.map(x => { const s = x.stats; return [QUIEN[x.summoner.game_name + '#' + x.summoner.tagline] || '', x.champion_name, LIN[x.position] ?? '', [s.kill, s.death, s.assist].map(n0).join('/'), n0(s.minion_kill) + n0(s.neutral_minion_kill), n0(s.gold_earned), n0(s.total_damage_dealt_to_champions), n0(s.total_damage_taken), n0(s.vision_wards_bought_in_game), n0(s.ward_place), n0(s.op_score), n0(s.op_score_rank), n0(s.champion_level), (x.items || []).filter(Boolean).join('+')].join('|'); }))}];
}
/* minuto a minuto visto desde nuestro equipo (n = 1 si somos el segundo) */
const giro = (g, n) => !g.c ? {c: '', ev: ''} : !n ? {c: g.c, ev: g.ev || ''} : {c: g.c.split(',').map(v => -v || 0).join(), ev: (g.ev || '').split(';').filter(Boolean).map(e => { const [m, t, q, v] = e.split(','), f = x => /\d/.test(x) ? (+x + 5) % 10 : {a: 'b', b: 'a'}[x] || x; return [m, t, f(q), v === '' ? '' : f(v)].join(); }).join(';')};
/* la misma partida leída de dos lugares: OP.GG y Riot no le ponen la misma hora exacta */
const misma = ([a, g], [b, h]) => Math.abs(a - b) < 15 * 6e4 && Math.abs(g.d - h.d) <= 5 && (l => l(g) === l(h))(x => x.p.map(y => { const z = y.split('|'); return z[1] + z[3]; }).sort().join());
function abrir(at, g) {
  const eq = [0, 5].map((k, n) => { const [w, b, d, h, l, t, i, oro] = g.o[n].split(',').map(Number); return {w: !!w, b, d, h, l, t, i, oro, p: g.p.slice(k, k + 5).map(x => { const [p, c, r, kda, cs, o, dm, tk, cw, wa, s, pos, nv, it] = x.split('|'), [a, m, z] = kda.split('/').map(Number); return {p, c, r: r === '' ? -1 : +r, k: a, d: m, a: z, cs: +cs, g: +o, dm: +dm, tk: +tk, cw: +cw, wa: +wa, s: +s, pos: +pos, nv: +nv, it: (it || '').split('+').filter(Boolean).map(Number)}; })}; });
  if (g.wk) { const w = g.wk.split(','); eq.forEach((e, k) => e.p.forEach((x, i) => x.wk = w[k * 5 + i] ?? '')); }
  eq.forEach(e => { e.k = e.p.reduce((s, x) => s + x.k, 0); e.p.forEach(x => { x.kp = e.k ? Math.round((x.k + x.a) / e.k * 100) : 0; x.cm = g.d ? x.cs / (g.d / 60) : 0; }); });
  const n = eq.map(e => e.p.filter(x => x.p).length), s = n[1] > n[0] ? 1 : 0;
  return {id: +at, q: g.q, d: g.d, r: !!g.r, nc: !!g.nc, ...giro(g, s), nos: eq[s], riv: eq[1 - s], n: n[s], quien: [...new Set(eq.flatMap(e => e.p.map(x => x.p)).filter(Boolean))], de: p => eq.find(e => e.p.some(x => x.p === p))};
}
/* para el review: mismo formato que "detalle", con minuto a minuto y centinelas limpiados solo si vino de Riot */
const esEquipo = x => x.n >= 3 && !x.r && (x.q === 'FLEXRANKED' || x.q === 'RANKED') && x.nos.p.every((y, i) => y.r === i) && x.riv.p.every((y, i) => y.r === i);
function aDetalle(x) {
  const f = e => { const as = Math.min(...e.p.map(y => y.pos || 99)); return e.p.map(y => [e === x.nos ? y.p : '', y.c, y.s.toFixed(1), y.pos === 1 ? 1 : !e.w && y.pos === as ? 'A' : y.pos, y.k + '/' + y.d + '/' + y.a, y.kp, y.dm, y.tk, y.cw, y.wa, y.wk ?? '', y.cs, y.g].join('|')); };
  return {t: x.d, w: x.nos.w, o: [x.nos, x.riv].map(e => [e.b, e.d, e.h, e.l, e.t, e.i].join(',')), g: [x.nos.oro, x.riv.oro], a: f(x.nos), b: f(x.riv), c: x.c, ev: x.ev, rap: x.c ? 0 : 1, nc: x.nc ? 1 : 0};
}
/* deja las últimas TOPE de cada jugador */
function recortar(G) {
  const c = {}, r = {}; for (const at of Object.keys(G).sort((a, b) => b - a)) { const q = [...new Set(G[at].p.map(x => x.split('|')[0]).filter(Boolean))]; if (q.some(p => (c[p] = (c[p] || 0) + 1) <= TOPE)) r[at] = G[at]; } return r;
}

return {VIVO, leerVivo, CUENTAS, TOPE, cuantas, pideLista, pideDetalle, texto, objeto, indice, partida, misma, abrir, esEquipo, aDetalle, recortar};
})();
const {COLA, convertir, tiempo, ordenar, girar} = (() => {
// Pasa las partidas de la API de Riot al formato de js/partidas.js. Lógica pura: la usan herramientas/leer-riot.mjs y el servidor.

const LIN = {TOP: 0, JUNGLE: 1, MIDDLE: 2, BOTTOM: 3, UTILITY: 4};
const COLA = {420: 'SOLORANKED', 440: 'FLEXRANKED', 400: 'NORMAL', 430: 'NORMAL', 480: 'NORMAL', 490: 'NORMAL', 450: 'ARAM', 2400: 'ARAM', 710: 'RANKED'};
const lados = i => [...i.participants].map((x, n) => ({x, n: x.participantId || n + 1})).sort((a, b) => a.x.teamId - b.x.teamId || (LIN[a.x.teamPosition] ?? 9) - (LIN[b.x.teamPosition] ?? 9));

/* una partida de Riot en el formato de js/partidas.js. quien = {puuid: letra}; nombre = id interno del campeón -> nombre; de los demás no se guarda nada personal */
function convertir(m, quien, nombre, colas = {}) {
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
function tiempo(t, m) {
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

/* OP.GG puede tener los equipos o las líneas en otro orden: se emparejan por campeón y línea */
const mapa = (g, h) => { const k = x => x.split('|'), H = h.p.map(k); return g.p.map((x, i) => { const a = k(x), j = H.findIndex(b => b[1] === a[1] && b[3] === a[3]); return j < 0 ? i : j; }); };
const ordenar = (g, h, l) => { const r = []; mapa(g, h).forEach((j, i) => r[j] = l[i]); return r; };
function girar(t, g, h) {
  const mp = mapa(g, h), al = mp[0] >= 5, q = x => /\d/.test(x) ? mp[x] : al ? {a: 'b', b: 'a'}[x] || x : x;
  return {c: al ? t.c.split(',').map(v => -v || 0).join() : t.c, ev: t.ev.split(';').filter(Boolean).map(e => { const [m, k, a, b] = e.split(','); return [m, k, q(a), b === '' ? '' : q(b)].join(); }).join(';')};
}

return {COLA, convertir, tiempo, ordenar, girar};
})();
const {escala, anotar, unir, plDe} = (() => {
// PL que da o quita cada partida. Riot no los publica: se compara el rango de antes y de después. Lógica pura: la usan la página y el servidor.
const TIER = ['IRON', 'BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'EMERALD', 'DIAMOND', 'MASTER', 'GRANDMASTER', 'CHALLENGER'], DIV = {IV: 0, III: 1, II: 2, I: 3};
const COLAPL = {RANKED_SOLO_5x5: 'SOLORANKED', RANKED_FLEX_SR: 'FLEXRANKED', RANKED_PREMADE_5x5: 'RANKED', RANKED_TEAM_5x5: 'RANKED'};
const MIN = 6e4, ESPERA_PL = 6 * 60 * MIN;
/* todo el camino de Hierro 4 a Retador en una sola cuenta; de Maestro en adelante no hay divisiones */
const escala = (t, d, lp) => { const i = TIER.indexOf(t); return i < 0 ? null : (i >= 7 ? 2800 : i * 400 + (DIV[d] ?? 0) * 100) + lp; };
const rango = (t, d) => t[0] + t.slice(1).toLowerCase() + (TIER.indexOf(t) >= 7 ? '' : ' ' + (4 - (DIV[d] ?? 0)));
/* guarda el rango de una cuenta; si jugó desde la última vez, anota cuánto cambió. est = {rk: {cuenta: {cola: [...]}}, pp: pendientes, pl: listas} */
function anotar(est, cuenta, p, entradas, t) {
  const rk = est.rk[cuenta] ??= {};
  for (const x of entradas || []) {
    const q = COLAPL[x.queueType], v = q && escala(x.tier, x.rank, x.leaguePoints); if (v === null || v === undefined) continue;
    const n = x.wins + x.losses, a = rk[q], tx = rango(x.tier, x.rank);
    if (a && n > a.n) est.pp.push({k: cuenta, p, q, t0: a.c, t1: t, n: n - a.n, w: x.wins - a.w, d: v - a.v, tx, lp: x.leaguePoints});
    rk[q] = {n, w: x.wins, v, c: a && a.n === n ? a.c : t, tx, lp: x.leaguePoints};
  }
}
/* une cada cambio con su partida: las jugadas desde el cambio anterior, aunque Riot tarde en actualizar el rango. jugadas = [{at, q, k: cuenta, w}] sin remakes. Lo que no cuadra no se muestra */
function unir(est, jugadas, t) {
  let hubo = false; const queda = [];
  for (const e of est.pp) {
    const l = jugadas.filter(g => g.k === e.k && g.q === e.q && !est.pl.some(y => y[0] === g.at && y[1] === e.p) && g.at > e.t0 - 6 * MIN && g.at <= e.t1 + MIN);
    if (l.length < e.n) { if (t - e.t1 < ESPERA_PL) queda.push(e); continue; }
    if (l.length > e.n || l.filter(g => g.w).length !== e.w || e.n === e.w && e.d < 0 || !e.w && e.d > 0) continue;
    for (const g of l) est.pl.push([g.at, e.p, e.q, e.d, e.tx, e.lp, e.n]); hubo = true;
  }
  est.pp = queda; est.pl = est.pl.sort((a, b) => b[0] - a[0]).slice(0, 400); return hubo;
}
/* para la página: el cambio de esa persona en esa partida (OP.GG y Riot no le ponen la misma hora exacta) */
function plDe(lista, x, p) {
  const c = lista.filter(y => y[1] === p && y[2] === x.q && Math.abs(y[0] - x.id) < 12 * MIN).sort((a, b) => Math.abs(a[0] - x.id) - Math.abs(b[0] - x.id))[0];
  return c ? {d: c[3], tx: c[4], lp: c[5], n: c[6]} : null;
}

return {escala, anotar, unir, plDe};
})();
const NOMBRES = {"aatrox":"Aatrox","ahri":"Ahri","akali":"Akali","akshan":"Akshan","alistar":"Alistar","ambessa":"Ambessa","amumu":"Amumu","anivia":"Anivia","annie":"Annie","aphelios":"Aphelios","ashe":"Ashe","aurelionsol":"Aurelion Sol","aurora":"Aurora","azir":"Azir","bard":"Bard","belveth":"Bel'Veth","blitzcrank":"Blitzcrank","brand":"Brand","braum":"Braum","briar":"Briar","caitlyn":"Caitlyn","camille":"Camille","cassiopeia":"Cassiopeia","chogath":"Cho'Gath","corki":"Corki","darius":"Darius","diana":"Diana","draven":"Draven","drmundo":"Dr. Mundo","ekko":"Ekko","elise":"Elise","evelynn":"Evelynn","ezreal":"Ezreal","fiddlesticks":"Fiddlesticks","fiora":"Fiora","fizz":"Fizz","galio":"Galio","gangplank":"Gangplank","garen":"Garen","gnar":"Gnar","gragas":"Gragas","graves":"Graves","gwen":"Gwen","hecarim":"Hecarim","heimerdinger":"Heimerdinger","hwei":"Hwei","illaoi":"Illaoi","irelia":"Irelia","ivern":"Ivern","janna":"Janna","jarvaniv":"Jarvan IV","jax":"Jax","jayce":"Jayce","jhin":"Jhin","jinx":"Jinx","kaisa":"Kai'Sa","kalista":"Kalista","karma":"Karma","karthus":"Karthus","kassadin":"Kassadin","katarina":"Katarina","kayle":"Kayle","kayn":"Kayn","kennen":"Kennen","khazix":"Kha'Zix","kindred":"Kindred","kled":"Kled","kogmaw":"Kog'Maw","ksante":"K'Sante","leblanc":"LeBlanc","leesin":"Lee Sin","leona":"Leona","lillia":"Lillia","lissandra":"Lissandra","locke":"Locke","lucian":"Lucian","lulu":"Lulu","lux":"Lux","malphite":"Malphite","malzahar":"Malzahar","maokai":"Maokai","masteryi":"Master Yi","mel":"Mel","milio":"Milio","missfortune":"Miss Fortune","monkeyking":"Wukong","mordekaiser":"Mordekaiser","morgana":"Morgana","naafiri":"Naafiri","nami":"Nami","nasus":"Nasus","nautilus":"Nautilus","neeko":"Neeko","nidalee":"Nidalee","nilah":"Nilah","nocturne":"Nocturne","nunu":"Nunu & Willump","olaf":"Olaf","orianna":"Orianna","ornn":"Ornn","pantheon":"Pantheon","poppy":"Poppy","pyke":"Pyke","qiyana":"Qiyana","quinn":"Quinn","rakan":"Rakan","rammus":"Rammus","reksai":"Rek'Sai","rell":"Rell","renata":"Renata Glasc","renekton":"Renekton","rengar":"Rengar","riven":"Riven","rumble":"Rumble","ryze":"Ryze","samira":"Samira","sejuani":"Sejuani","senna":"Senna","seraphine":"Seraphine","sett":"Sett","shaco":"Shaco","shen":"Shen","shyvana":"Shyvana","singed":"Singed","sion":"Sion","sivir":"Sivir","skarner":"Skarner","smolder":"Smolder","sona":"Sona","soraka":"Soraka","swain":"Swain","sylas":"Sylas","syndra":"Syndra","tahmkench":"Tahm Kench","taliyah":"Taliyah","talon":"Talon","taric":"Taric","teemo":"Teemo","thresh":"Thresh","tristana":"Tristana","trundle":"Trundle","tryndamere":"Tryndamere","twistedfate":"Twisted Fate","twitch":"Twitch","udyr":"Udyr","urgot":"Urgot","varus":"Varus","vayne":"Vayne","veigar":"Veigar","velkoz":"Vel'Koz","vex":"Vex","vi":"Vi","viego":"Viego","viktor":"Viktor","vladimir":"Vladimir","volibear":"Volibear","warwick":"Warwick","xayah":"Xayah","xerath":"Xerath","xinzhao":"Xin Zhao","yasuo":"Yasuo","yone":"Yone","yorick":"Yorick","yunara":"Yunara","yuumi":"Yuumi","zaahen":"Zaahen","zac":"Zac","zed":"Zed","zeri":"Zeri","ziggs":"Ziggs","zilean":"Zilean","zoe":"Zoe","zyra":"Zyra"};
// Servidor del historial (Cloudflare Workers). Le pregunta a Riot por las partidas nuevas del equipo cuando alguien abre la página.
// La clave vive solo aquí, en el secreto RIOT_API_KEY. Solo consulta las cuentas de CUENTAS y no guarda nombres de los demás jugadores.
// Este archivo no se despliega: herramientas/armar-servidor.mjs lo une con js/ en worker.js.
const SITIO = 'https://drvolibear.github.io', PUBLICADO = 'https://raw.githubusercontent.com/DrVolibear/centro-flex-lan/datos/partidas.json';
const ESPERA = 45e3, RONDA = 10 * 6e4, LOTE = 12; // entre consultas a Riot, vuelta sin visitas y partidas por vuelta
const dormir = ms => new Promise(s => setTimeout(s, ms)), nombre = c => NOMBRES[String(c).toLowerCase()] || c;
class Riot extends Error { constructor(st, seg, dice = '') { super('Riot HTTP ' + st + (dice && ': ' + dice)); this.st = st; this.seg = seg; } }

/* una sola copia para todos: por eso muchas visitas a la vez hacen una sola consulta */
export class Historial {
  constructor(estado, env) {
    this.s = estado.storage; this.env = env; this.va = null;
    estado.blockConcurrencyWhile(async () => { this.e = {rev: 0, ult: 0, bloq: 0, aviso: '', quien: {}, g: {}, vistos: [], cola: [], tl: [], base: 0, rk: {}, pp: [], pl: [], cta: {}, ...await this.s.get('e')}; if (this.e.aviso === 'clave') this.e.bloq = this.e.ult = 0; }); // al cambiar la clave se prueba enseguida
  }
  guardar() { return this.s.put('e', this.e); }
  async pedir(ruta, casa = 'americas') {
    const r = await fetch((this.env.RIOT_BASE || `https://${casa}.api.riotgames.com`) + ruta, {headers: {'X-Riot-Token': (this.env.RIOT_API_KEY || '').trim()}, signal: AbortSignal.timeout(15e3)});
    if (r.ok) return r.json();
    const dice = await r.text().then(t => { try { return JSON.parse(t).status.message; } catch { return /cloudflare|<html/i.test(t) ? 'página de bloqueo' : ''; } }, () => '');
    throw new Riot(r.status, +r.headers.get('retry-after') || 0, String(dice || '').replace(/RGAPI\S*/g, '').slice(0, 60));
  }
  /* corre f y anota por qué falló; solo estos errores detienen la vuelta */
  async cuidar(f) {
    try { await f(); this.e.aviso = this.e.causa = ''; } catch (x) {
      this.e.causa = (/^RGAPI-[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(this.env.RIOT_API_KEY.trim()) ? '' : 'La clave no tiene la forma completa. ') + (x.st ? x.message : 'sin respuesta');
      if (x.st === 401 || x.st === 403) { this.e.aviso = 'clave'; this.e.bloq = Date.now() + 5 * 6e4; }
      else if (x.st === 429) { this.e.aviso = 'limite'; this.e.bloq = Date.now() + Math.min(600, x.seg || 60) * 1000; }
      else { this.e.aviso = 'riot'; this.e.bloq = Date.now() + 2e4; }
      console.log('vuelta detenida: ' + x.message);
    }
    this.e.ult = Date.now(); await this.guardar();
  }
  async leer() {
    if (!(this.env.RIOT_API_KEY || '').trim()) { this.e.aviso = 'clave'; this.e.causa = 'no hay clave'; return; }
    await this.cuidar(async () => {
      const e = this.e;
      // lo ya publicado no se vuelve a pedir
      if (!e.base) try { const j = await (await fetch(this.env.PUBLICADO || PUBLICADO, {signal: AbortSignal.timeout(8e3)})).json(); e.vistos = [...new Set([...e.vistos, ...Object.values(j.g).map(g => g.m).filter(Boolean), ...(j.vistos || [])])]; e.base = 1; } catch (x) { console.log('sin publicado: ' + x.message); }
      for (const [p, n, t] of CUENTAS) if (!e.quien[n + '#' + t]) try { e.quien[n + '#' + t] = [(await this.pedir(`/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(n)}/${encodeURIComponent(t)}`)).puuid, p]; } catch (x) { if (x.st !== 404) throw x; console.log('cuenta no encontrada'); }
      const ids = new Set();
      for (const [k, [u]] of Object.entries(e.quien)) try { for (const i of await this.pedir(`/lol/match/v5/matches/by-puuid/${u}/ids?start=0&count=20`)) ids.add(i); } catch (x) { if (x.st !== 400) throw x; delete e.quien[k]; } // 400: con otra clave cambian los identificadores
      const ya = new Set([...e.vistos, ...e.cola, ...Object.values(e.g).map(g => g.m)]);
      e.cola = [...e.cola, ...[...ids].filter(i => !ya.has(i))].sort((a, b) => b.split('_')[1] - a.split('_')[1]).slice(0, 150);
      await this.partidas();
      await this.rangos();
    });
  }
  /* el rango de cada cuenta, para saber cuántos PL dio cada partida; si falla, el historial sigue igual */
  async rangos() {
    const e = this.e;
    try {
      await Promise.all(Object.entries(e.quien).map(async ([k, [u, p]]) => { const l = await this.pedir('/lol/league/v4/entries/by-puuid/' + u, 'la1'); anotar(e, k, p, l, Date.now()); }));
      e.plMal = ''; e.pld ??= Date.now();
    } catch (x) { if (x.st === 429) throw x; e.plMal = x.st ? x.message : 'sin respuesta'; console.log('rangos: ' + x.message); }
    if (this.unirPL()) e.rev++;
  }
  unirPL() {
    const e = this.e, l = Object.entries(e.g).flatMap(([at, g]) => g.r || !e.cta[at] ? [] : e.cta[at].map(([k, w]) => ({at: +at, q: g.q, k, w})));
    return unir(e, l, Date.now());
  }
  async partidas() {
    const e = this.e, P = Object.fromEntries(Object.values(e.quien)), lote = e.cola.slice(0, LOTE); let falla = null, nuevas = 0;
    for (let i = 0; i < lote.length && !falla; i += 4) await Promise.all(lote.slice(i, i + 4).map(async id => {
      try {
        const m = await this.pedir('/lol/match/v5/matches/' + id), fuera = () => { e.cola = e.cola.filter(x => x !== id); };
        if (m.info?.participants?.length !== 10) { e.vistos.push(id); return fuera(); }
        const [at, g] = convertir(m, P, nombre); e.g[at] = g; nuevas++; fuera();
        e.cta[at] = Object.entries(e.quien).map(([k, [u]]) => [k, m.info.participants.find(x => x.puuid === u)]).filter(x => x[1]).map(([k, x]) => [k, x.win ? 1 : 0]);
        if (esEquipo(abrir(at, g))) e.tl.push({id, at, n: 0, l: m.info.participants.map((x, n) => [x.teamId, x.teamPosition, x.participantId || n + 1])});
      } catch (x) { if (x.st === 404 || !x.st && x.name !== 'TimeoutError' && !(x instanceof TypeError)) { e.vistos.push(id); e.cola = e.cola.filter(y => y !== id); console.log(id + ': ' + x.message); } else falla = x; }
    }));
    if (nuevas) { const R = recortar(e.g); for (const [at, g] of Object.entries(e.g)) if (!R[at]) e.vistos.push(g.m); e.g = R; for (const at of Object.keys(e.cta)) if (!R[at]) delete e.cta[at]; this.unirPL(); e.rev++; }
    e.vistos = [...new Set(e.vistos)].sort((a, b) => b.split('_')[1] - a.split('_')[1]).slice(0, 600);
    if (falla) throw falla;
  }
  /* minuto a minuto de una partida; el intento se anota antes, por si es demasiado pesada y se corta */
  async minutos() {
    const e = this.e, t = e.tl[0]; if (++t.n > 3 || !e.g[t.at]) { e.tl.shift(); return this.guardar(); }
    await this.guardar();
    await this.cuidar(async () => {
      try { Object.assign(e.g[t.at], tiempo(await this.pedir(`/lol/match/v5/matches/${t.id}/timeline`), {info: {participants: t.l.map(([teamId, teamPosition, participantId]) => ({teamId, teamPosition, participantId}))}})); e.rev++; } catch (x) { if (x.st !== 404) throw x; }
      e.tl = e.tl.filter(x => x !== t);
    });
  }
  async programar() { const e = this.e, p = e.cola.length || e.tl.length; await this.s.setAlarm(Math.max(Date.now() + (p ? 1500 : RONDA), p ? e.bloq + 500 : 0)); }
  turno(f) { return this.va ??= f().finally(async () => { this.va = null; await this.programar(); }); }
  async alarm() {
    if (Date.now() < this.e.bloq) return this.programar();
    await this.turno(() => this.e.tl.length ? this.minutos() : this.e.cola.length ? this.cuidar(() => this.partidas()) : this.leer());
  }
  async fetch(req) {
    const t = Date.now();
    if (this.va || t - this.e.ult > ESPERA && t > this.e.bloq) await Promise.race([this.va || this.turno(() => this.leer()), dormir(9000)]).catch(x => console.log(x.message));
    const e = this.e, igual = new URL(req.url).searchParams.get('rev') === String(e.rev);
    return Response.json({v: 1, de: 'riot', rev: e.rev, at: e.ult, aviso: e.aviso, causa: e.causa || '', faltan: e.cola.length, ...(igual ? {igual: 1} : {g: e.g, pl: e.pl, pld: e.pld || 0}), plMal: e.plMal || ''});
  }
}
export default {
  async fetch(req, env) {
    const h = {'access-control-allow-origin': env.SITIO || SITIO, vary: 'origin', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff'}, u = new URL(req.url);
    if (req.method !== 'GET') return new Response(null, {status: 405, headers: h});
    if (u.pathname === '/') return new Response('Historial de Centro de Flex LAN: funcionando.', {headers: h});
    if (u.pathname !== '/partidas') return new Response(null, {status: 404, headers: h});
    try { const r = await env.HISTORIAL.get(env.HISTORIAL.idFromName('equipo')).fetch(req); return new Response(r.body, {status: r.status, headers: {...h, 'content-type': 'application/json; charset=utf-8'}}); }
    catch (x) { console.log(x.message); return Response.json({v: 1, aviso: 'servidor'}, {status: 503, headers: h}); }
  },
};
