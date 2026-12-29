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
const {VIVO, pide1, leerVivo, CUENTAS, TOPE, ponCuentas, dueno, cuantas, pideLista, pideDetalle, texto, objeto, indice, partida, alReview, misma, abrir, esEquipo, aDetalle, recortar} = (() => {
// Historial de partidas de OP.GG. Lógica pura: la usan la página y herramientas/leer-partidas.mjs.
// los renueva sola la tarea .github/workflows/datos.yml. En quinteto.app los entrega su propio servidor
const VIVO = globalThis.location?.hostname === 'quinteto.app' ? '/vivo/' : 'https://raw.githubusercontent.com/DrVolibear/centro-flex-lan/datos/';
/* index.html pide algunos datos antes de que llegue el programa; aquí se usa esa respuesta, una sola vez. Si falló, se pide como siempre */
const pide1 = (u, op) => { const P = globalThis.__pre, p = P?.[u]; if (!p) return fetch(u, op); delete P[u]; return p.catch(() => fetch(u, op)); };
async function leerVivo(archivo, sirve) {
  try { const r = await pide1(VIVO + archivo, {cache: 'no-cache', signal: AbortSignal.timeout(8000)}); if (!r.ok) throw Error(r.status); const j = await r.json(); if (!sirve(j)) throw Error('incompleto'); return j; }
  catch { const r = await fetch('datos/' + archivo, {cache: 'no-cache', signal: AbortSignal.timeout(20000)}); if (!r.ok) throw Error(r.status); return r.json(); }
}
const CUENTAS = [['W', 'WeedmanCR', '4545'], ['T', 'THE C A N C E R', 'seak'], ['T', 'Duck Chuzz', 'PATOS'], ['K', 'FL Kervö', 'FEAR'], ['I', 'FL Îtry', 'FEAR'], ['R', 'Ruî', 'sago'], ['M', 'Maximus', '2304']];
const TOPE = 40; // partidas que se guardan por jugador
const QUIEN = {};
/* cambia las cuentas que se leen; las letras de antes se conservan para las partidas viejas */
const ponCuentas = l => { CUENTAS.splice(0, CUENTAS.length, ...l); for (const [p, n, t] of l) QUIEN[n + '#' + t] = p; };
ponCuentas([...CUENTAS]);
const dueno = (n, t) => QUIEN[n + '#' + t] || '';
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
/* lo que guarda el servidor de los equipos (fondo, en js/riot.js) en el formato del review: oro por minuto y sucesos */
const alReview = t => ({c: t.c, ev: [...t.k.map(([s, q, v]) => [s, 'k', q < 0 ? '?' : q, v]), ...t.o.map(([s, q, l]) => [s, q, l ? 'b' : 'a', '']), ...t.t.map(([s, l]) => [s, 't', l ? 'b' : 'a', '']), ...(t.ih || []).map(([s, l]) => [s, 'i', l ? 'b' : 'a', ''])].sort((a, b) => a[0] - b[0]).map(([s, ...x]) => [Math.floor(s / 60), ...x].join()).join(';')});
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

return {VIVO, pide1, leerVivo, CUENTAS, TOPE, ponCuentas, dueno, cuantas, pideLista, pideDetalle, texto, objeto, indice, partida, alReview, misma, abrir, esEquipo, aDetalle, recortar};
})();
const {COLA, convertir, tiempo, CORTES, fondo, ordenar, girar} = (() => {
// Pasa las partidas de la API de Riot al formato de js/partidas.js. Lógica pura: la usan herramientas/leer-riot.mjs y el servidor.

const LIN = {TOP: 0, JUNGLE: 1, MIDDLE: 2, BOTTOM: 3, UTILITY: 4};
const COLA = {420: 'SOLORANKED', 440: 'FLEXRANKED', 400: 'RECLUTA', 430: 'NORMAL', 480: 'NORMAL', 490: 'NORMAL', 450: 'ARAM', 2400: 'CAOS', 2401: 'CAOS', 2403: 'CAOS', 2405: 'CAOS', 2410: 'CAOS', 2450: 'CAOS', 3240: 'CAOS', 3270: 'CAOS', 3280: 'CAOS', 710: 'RANKED'};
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

/* lo que un perfil necesita del minuto a minuto, para los diez jugadores en el orden u (los mismos de la partida guardada):
   m = {minuto: [[oro, experiencia, CS] de cada uno]}, k = [segundo, quién (-1: torre o monstruo), víctima, [quién ayudó], x, y], o = [segundo, monstruo, lado que lo mató, [quién participó]], t = [segundo, lado que tumbó la torre], ih = igual con los inhibidores, c = oro de cada minuto, primer equipo menos segundo. x, y: de 0 a 100 del mapa.
   d = el detalle de cada uno, un carácter por minuto en base 36: c = CS que sumó en ese minuto, g = oro sin gastar en cientos, p = dónde estaba (dos caracteres: x, y de 0 a 35); w = segundo de cada centinela que puso (negativo si es de control) y b = segundo de cada vuelta a base en la que compró */
const CORTES = [5, 10, 15, 20, 25, 30, 35];
function fondo(t, u) {
  const F = t.info.frames, quien = t.info.participants?.length ? t.info.participants : t.metadata.participants.map((puuid, i) => ({puuid, participantId: i + 1})), pos = {}; for (const x of quien) pos[x.participantId] = u.indexOf(x.puuid);
  if (Object.values(pos).filter(i => i >= 0).length !== 10) throw Error('minuto a minuto de otra partida');
  const m = {}, k = [], o = [], tr = [], ih = [], q = id => pos[id] ?? -1, pc = (v, tope) => Math.max(0, Math.min(100, Math.round((v || 0) / tope * 100)));
  for (const c of CORTES) { const f = F.find(f => Math.abs(f.timestamp - c * 6e4) < 5e3); if (!f?.participantFrames) continue; const l = Array(10).fill(null); for (const [id, x] of Object.entries(f.participantFrames)) if (q(id) >= 0) l[q(id)] = [x.totalGold || 0, x.xp || 0, (x.minionsKilled || 0) + (x.jungleMinionsKilled || 0)]; if (l.every(Boolean)) m[c] = l; }
  const MON = {BARON_NASHOR: 'b', RIFTHERALD: 'h', HORDE: 'g', DRAGON: 'd'};
  for (const e of F.flatMap(f => f.events || [])) {
    const s = Math.round(e.timestamp / 1000);
    if (e.type === 'CHAMPION_KILL' && q(e.victimId) >= 0) k.push([s, q(e.killerId), q(e.victimId), (e.assistingParticipantIds || []).map(q).filter(i => i >= 0), pc(e.position?.x, 14870), pc(e.position?.y, 14980)]);
    else if (e.type === 'ELITE_MONSTER_KILL' && MON[e.monsterType]) o.push([s, e.monsterSubType === 'ELDER_DRAGON' ? 'e' : MON[e.monsterType], e.killerTeamId === 200 ? 1 : 0, [...new Set([e.killerId, ...(e.assistingParticipantIds || [])].map(q).filter(i => i >= 0))]]);
    else if (e.type === 'BUILDING_KILL') (e.buildingType === 'INHIBITOR_BUILDING' ? ih : tr).push([s, e.teamId === 200 ? 0 : 1]);
  }
  const c = F.map(f => Object.entries(f.participantFrames || {}).reduce((s, [id, x]) => s + (q(id) < 0 ? 0 : q(id) < 5 ? 1 : -1) * (x.totalGold || 0), 0)).join();
  return {m, k, o, t: tr, ih, c, d: porMinuto(F, q)};
}

const c36 = v => Math.max(0, Math.min(35, Math.round(v || 0))).toString(36);
function porMinuto(F, q) {
  const D = Array.from({length: 10}, () => ({c: '', g: '', p: '', w: [], b: []})), an = Array(10).fill(0);
  F.forEach((f, n) => { if (!f.participantFrames || n && f.timestamp - F[n - 1].timestamp < 3e4) return; for (const [id, x] of Object.entries(f.participantFrames)) { const i = q(id); if (i < 0) continue; const cs = (x.minionsKilled || 0) + (x.jungleMinionsKilled || 0), d = D[i]; if (n) d.c += c36(cs - an[i]); an[i] = cs; d.g += c36(Math.floor((x.currentGold || 0) / 100)); d.p += c36((x.position?.x || 0) / 14870 * 35) + c36((x.position?.y || 0) / 14980 * 35); } });
  for (const e of F.flatMap(f => f.events || [])) {
    const s = Math.round(e.timestamp / 1000);
    if (e.type === 'WARD_PLACED' && q(e.creatorId) >= 0 && e.wardType !== 'UNDEFINED') D[q(e.creatorId)].w.push(e.wardType === 'CONTROL_WARD' ? -s : s);
    else if (e.type === 'ITEM_PURCHASED' && q(e.participantId) >= 0) { const b = D[q(e.participantId)].b; if (!b.length || s - b.at(-1) > 60) b.push(s); }
  }
  return D;
}

/* OP.GG puede tener los equipos o las líneas en otro orden: se emparejan por campeón y línea */
const mapa = (g, h) => { const k = x => x.split('|'), H = h.p.map(k); return g.p.map((x, i) => { const a = k(x), j = H.findIndex(b => b[1] === a[1] && b[3] === a[3]); return j < 0 ? i : j; }); };
const ordenar = (g, h, l) => { const r = []; mapa(g, h).forEach((j, i) => r[j] = l[i]); return r; };
function girar(t, g, h) {
  const mp = mapa(g, h), al = mp[0] >= 5, q = x => /\d/.test(x) ? mp[x] : al ? {a: 'b', b: 'a'}[x] || x : x;
  return {c: al ? t.c.split(',').map(v => -v || 0).join() : t.c, ev: t.ev.split(';').filter(Boolean).map(e => { const [m, k, a, b] = e.split(','); return [m, k, q(a), b === '' ? '' : q(b)].join(); }).join(';')};
}

return {COLA, convertir, tiempo, CORTES, fondo, ordenar, girar};
})();
const {COLAPL, escala, anotar, unir, plDe, valor, camino} = (() => {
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
/* para la página: el cambio de esa persona en esa partida (OP.GG y Riot no le ponen la misma hora exacta). Manda la lectura de esa sola partida.
   Con n > 1 el número es el total de varias seguidas, no el de esta: ult dice cuál es la última, la única donde se enseña */
function plDe(lista, x, p) {
  const c = lista.filter(y => y[1] === p && y[2] === x.q && Math.abs(y[0] - x.id) < 12 * MIN).sort((a, b) => (a[6] > 1) - (b[6] > 1) || Math.abs(a[0] - x.id) - Math.abs(b[0] - x.id))[0];
  return c ? {d: c[3], tx: c[4], lp: c[5], n: c[6], ult: c[6] < 2 || !lista.some(y => y[0] > c[0] && y[0] - c[0] < 7 * 864e5 && [1, 2, 3, 4, 5, 6].every(i => y[i] === c[i]))} : null;
}
/* «Emerald 4» y sus PL, en la misma cuenta que escala() */
const valor = (tx, lp) => { const [t, d] = String(tx).split(' '); return escala(t.toUpperCase(), Object.keys(DIV)[4 - d], lp); };
/* los puntos de la gráfica: lo que se guardó al abrir el perfil más cómo quedó en cada partida suya. X = sus partidas; así no se mezclan dos cuentas de la misma persona */
function camino(hl, lista, X) {
  const l = [...hl]; for (const x of X) { const c = lista.find(y => y[6] === 1 && y[2] === x.q && Math.abs(y[0] - x.id) < 12 * MIN), v = c && valor(c[4], c[5]); if (Number.isFinite(v)) l.push([x.id + x.d * 1000 + MIN, x.q, v, c[4], c[5]]); }
  const u = {}; return l.sort((a, b) => a[0] - b[0]).filter(h => u[h[1]] === h[2] ? false : (u[h[1]] = h[2], true));
}

return {COLAPL, escala, anotar, unir, plDe, valor, camino};
})();
const {TOPES_P, DE_FABRICA, mismaC, cuentaDe, lee, escribe, letra, falta, cuentas, trae, perfilOP, pidePerfil} = (() => {
// El plantel del equipo: quiénes juegan, sus roles y sus cuentas de LoL. Se guarda en la base compartida como pools/plantel. Lógica pura: la usan la página y el servidor.
const limpia = (t, n) => String(t ?? '').replace(/[<>&"'`|\\#\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
const TOPES_P = {min: 5, max: 10, cuentas: 4, total: 14};
const DE_FABRICA = [['W', 'Weedman', [0], ['WeedmanCR#4545']], ['T', 'THE C A N C E R', [1, 2, 4], ['THE C A N C E R#seak', 'Duck Chuzz#PATOS']], ['K', 'Kervö', [2, 4], ['FL Kervö#FEAR']], ['I', 'Îtry', [3], ['FL Îtry#FEAR']], ['R', 'Ruî', [4], ['Ruî#sago']], ['M', 'Maximus', [1, 2, 0], ['Maximus#2304']]].map(([p, n, r, c]) => ({p, n, r, c, on: true}));
const mismaC = (a, b) => a.toLowerCase().replace(/\s/g, '') === b.toLowerCase().replace(/\s/g, '');
/* «Nombre#ETIQUETA» limpio, o vacío si no tiene esa forma */
function cuentaDe(t) { const s = String(t ?? '').normalize('NFC').split('#'); if (s.length !== 2) return ''; const n = limpia(s[0], 16), e = limpia(s[1], 5).replace(/\s/g, ''); return n.length >= 3 && e.length >= 2 ? n + '#' + e : ''; }
/* de la base a la lista; null si no sirve, para seguir con la que ya había */
function lee(c) {
  if (!Array.isArray(c)) return null; const l = [], ya = [];
  for (const t of c.slice(0, 40)) {
    if (typeof t !== 'string' || t.length > 200) continue; const [p, on, n, r, ...cs] = t.split('|');
    if (!/^[A-Z]$/.test(p) || p === 'J' || l.some(x => x.p === p)) continue;
    const c = cs.map(cuentaDe).filter((x, i, m) => x && !ya.some(y => mismaC(x, y)) && m.findIndex(y => y && mismaC(x, y)) === i).slice(0, TOPES_P.cuentas); ya.push(...c);
    l.push({p, n: limpia(n, 20) || 'Jugador ' + p, r: [...new Set([...(r || '')].map(Number))].filter(x => x >= 0 && x < 5), c, on: on === '1'});
  }
  const a = l.filter(x => x.on).length; return a >= TOPES_P.min && a <= TOPES_P.max ? l : null;
}
const escribe = l => l.map(x => [x.p, x.on ? 1 : 0, limpia(x.n, 20), x.r.join(''), ...x.c].join('|'));
const letra = l => { const u = new Set([...l.map(x => x.p), 'J', ...DE_FABRICA.map(x => x.p)]); return [...'ABCDEFGHLNOPQSUVXYZ'].find(x => !u.has(x)) || ''; };
/* qué falta para poder guardar; vacío si está bien */
function falta(l) {
  const a = l.filter(x => x.on), cs = a.flatMap(x => x.c.map(c => [c, x.n]));
  if (a.length < TOPES_P.min) return 'Hacen falta al menos ' + TOPES_P.min + ' jugadores.'; if (a.length > TOPES_P.max) return 'Caben hasta ' + TOPES_P.max + ' jugadores.';
  const s = a.find(x => !limpia(x.n, 20)); if (s) return 'Falta el nombre de un jugador.'; const r = a.find(x => !x.r.length); if (r) return 'Falta elegir la línea de ' + r.n + '.';
  const c = a.find(x => !x.c.length); if (c) return 'Falta la cuenta de LoL de ' + c.n + '.'; if (cs.length > TOPES_P.total) return 'Caben hasta ' + TOPES_P.total + ' cuentas en total.';
  for (let i = 0; i < cs.length; i++) { const d = cs.slice(0, i).find(y => mismaC(y[0], cs[i][0])); if (d) return 'La cuenta ' + cs[i][0] + ' está dos veces: con ' + d[1] + ' y con ' + cs[i][1] + '.'; }
  return '';
}
/* todas las cuentas que se leen, también las de quien ya no juega: así sus partidas viejas conservan el nombre */
const cuentas = l => l.filter(x => x.on).flatMap(x => x.c.map(c => [x.p, ...c.split('#')]));
const BASE = 'https://firestore.googleapis.com/v1/projects/centro-flex-lan/databases/(default)/documents/pools/plantel';
/* lo que hay en la base, desde el servidor o las herramientas; sin nada guardado, el de fábrica. null: no se pudo leer */
async function trae(url = BASE) {
  try { const r = await fetch(url, {signal: AbortSignal.timeout(5000)}); if (r.status === 404) return DE_FABRICA; if (!r.ok) return null; const j = await r.json(); return lee((j.fields?.c?.arrayValue?.values || []).map(x => x.stringValue)) || DE_FABRICA; } catch { return null; }
}
/* los campeones de clasificatoria de una cuenta según OP.GG: [campeón, ganadas, perdidas, bajas, muertes, asistencias, súbditos, segundos] */
function perfilOP(t) {
  const c = [...t.matchAll(/MyChampionStat\((\d+),(\d+),(\d+),(\d+),Basic\((\d+),(\d+),(\d+),(\d+)\),\\?"((?:[^"\\]|\\(?!"))*)\\?"\)/g)].map(([, , w, l, s, k, d, a, cs, n]) => [n, +w, +l, +k, +d, +a, +cs, +s]);
  const r = t.match(/LeagueStat\(\\?"SOLORANKED\\?",TierInfo\(\\?"(\w+)\\?",(\d|null),(\d+)\),(\d+),(\d+)\)/); return {c, r: r ? [r[1][0] + r[1].slice(1).toLowerCase() + ' ' + r[2], +r[3], +r[4], +r[5]] : null};
}
const pidePerfil = (n, t) => ['lol_get_summoner_profile', {game_name: n, tag_line: t, region: 'LAN', desired_output_fields: ['data.summoner.ranked_most_champions.game_type', 'data.summoner.ranked_most_champions.my_champion_stats[].{champion_name,lose,play,win,game_second}', 'data.summoner.ranked_most_champions.my_champion_stats[].basic.{kill,death,assist,cs}', 'data.summoner.league_stats[].{game_type,win,lose}', 'data.summoner.league_stats[].tier_info.{tier,division,lp}']}];

return {TOPES_P, DE_FABRICA, mismaC, cuentaDe, lee, escribe, letra, falta, cuentas, trae, perfilOP, pidePerfil};
})();
const {maestrias, partidaViva, lineasDe, COLAVIVA, puntos} = (() => {
// Maestría de campeones y partida en vivo (Champion-Mastery y Spectator de Riot). Lógica pura; la usan el servidor y la página.
/* [número del campeón, nivel, puntos], de más a menos puntos */
const maestrias = l => (Array.isArray(l) ? l : []).filter(x => x.championPoints > 0).sort((a, b) => b.championPoints - a.championPoints).slice(0, 180).map(x => [x.championId, x.championLevel || 0, x.championPoints]);
/* la partida de ahora: cola, mapa, inicio y los diez. Riot no da el identificador de quien esconde su nombre: aquí tampoco se muestra */
function partidaViva(j, pu) {
  const P = j?.participants || []; if (!P.length || !P.some(x => x.puuid === pu)) return null;
  const nom = x => { const [n = '', e = ''] = x.puuid && !x.bot ? String(x.riotId || '').split('#') : []; return n && e ? [n.slice(0, 16), e.slice(0, 5)] : ['', '']; };
  return {g: j.gameId || 0, q: j.gameQueueConfigId || 0, mapa: j.mapId || 0, ini: j.gameStartTime || 0, p: P.map(x => ({c: x.championId, e: x.teamId === 200 ? 1 : 0, n: nom(x), h: [x.spell1Id || 0, x.spell2Id || 0], ru: [x.perks?.perkIds?.[0] || 0, x.perks?.perkSubStyle || 0], ...(x.puuid === pu ? {yo: 1} : {})}))};
}
/* Riot no dice la línea de cada uno: se deduce de dónde se juega cada campeón y de quién lleva Aplastar (11). parte(campeón, línea) va de 0 a 1 */
function lineasDe(l, parte) {
  if (l.length !== 5) return l.map((_, i) => i);
  let best = null; const go = (i, a, v) => { if (i === 5) { if (!best || v > best.v) best = {v, a}; return; } for (let r = 0; r < 5; r++) if (!a.includes(r)) go(i + 1, [...a, r], v + Math.log(parte(l[i].c, r) + .01) + (r === 1 ? l[i].h.includes(11) ? 4 : -4 : 0)); };
  go(0, [], 0); return best.a;
}
const COLAVIVA = {420: 'SoloQ', 440: 'Flex', 400: 'Reclutamiento', 490: 'Normal', 710: '5 contra 5', 450: 'ARAM', 2400: 'ARAM: Caos', 2401: 'ARAM: Caos', 2403: 'ARAM: Caos', 2405: 'ARAM: Caos', 2410: 'ARAM: Caos', 2450: 'ARAM: Caos', 3240: 'ARAM: Caos', 3270: 'ARAM: Caos', 3280: 'ARAM: Caos', 700: 'Clash', 1700: 'Arena', 1710: 'Arena', 1750: 'Arena'};
const puntos = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' millones' : n >= 1000 ? Math.round(n / 1000) + ' mil' : String(n);

return {maestrias, partidaViva, lineasDe, COLAVIVA, puntos};
})();
const NOMBRES = {"aatrox":"Aatrox","ahri":"Ahri","akali":"Akali","akshan":"Akshan","alistar":"Alistar","ambessa":"Ambessa","amumu":"Amumu","anivia":"Anivia","annie":"Annie","aphelios":"Aphelios","ashe":"Ashe","aurelionsol":"Aurelion Sol","aurora":"Aurora","azir":"Azir","bard":"Bard","belveth":"Bel'Veth","blitzcrank":"Blitzcrank","brand":"Brand","braum":"Braum","briar":"Briar","caitlyn":"Caitlyn","camille":"Camille","cassiopeia":"Cassiopeia","chogath":"Cho'Gath","corki":"Corki","darius":"Darius","diana":"Diana","draven":"Draven","drmundo":"Dr. Mundo","ekko":"Ekko","elise":"Elise","evelynn":"Evelynn","ezreal":"Ezreal","fiddlesticks":"Fiddlesticks","fiora":"Fiora","fizz":"Fizz","galio":"Galio","gangplank":"Gangplank","garen":"Garen","gnar":"Gnar","gragas":"Gragas","graves":"Graves","gwen":"Gwen","hecarim":"Hecarim","heimerdinger":"Heimerdinger","hwei":"Hwei","illaoi":"Illaoi","irelia":"Irelia","ivern":"Ivern","janna":"Janna","jarvaniv":"Jarvan IV","jax":"Jax","jayce":"Jayce","jhin":"Jhin","jinx":"Jinx","kaisa":"Kai'Sa","kalista":"Kalista","karma":"Karma","karthus":"Karthus","kassadin":"Kassadin","katarina":"Katarina","kayle":"Kayle","kayn":"Kayn","kennen":"Kennen","khazix":"Kha'Zix","kindred":"Kindred","kled":"Kled","kogmaw":"Kog'Maw","ksante":"K'Sante","leblanc":"LeBlanc","leesin":"Lee Sin","leona":"Leona","lillia":"Lillia","lissandra":"Lissandra","locke":"Locke","lucian":"Lucian","lulu":"Lulu","lux":"Lux","malphite":"Malphite","malzahar":"Malzahar","maokai":"Maokai","masteryi":"Master Yi","mel":"Mel","milio":"Milio","missfortune":"Miss Fortune","monkeyking":"Wukong","mordekaiser":"Mordekaiser","morgana":"Morgana","naafiri":"Naafiri","nami":"Nami","nasus":"Nasus","nautilus":"Nautilus","neeko":"Neeko","nidalee":"Nidalee","nilah":"Nilah","nocturne":"Nocturne","nunu":"Nunu & Willump","olaf":"Olaf","orianna":"Orianna","ornn":"Ornn","pantheon":"Pantheon","poppy":"Poppy","pyke":"Pyke","qiyana":"Qiyana","quinn":"Quinn","rakan":"Rakan","rammus":"Rammus","reksai":"Rek'Sai","rell":"Rell","renata":"Renata Glasc","renekton":"Renekton","rengar":"Rengar","riven":"Riven","rumble":"Rumble","ryze":"Ryze","samira":"Samira","sejuani":"Sejuani","senna":"Senna","seraphine":"Seraphine","sett":"Sett","shaco":"Shaco","shen":"Shen","shyvana":"Shyvana","singed":"Singed","sion":"Sion","sivir":"Sivir","skarner":"Skarner","smolder":"Smolder","sona":"Sona","soraka":"Soraka","swain":"Swain","sylas":"Sylas","syndra":"Syndra","tahmkench":"Tahm Kench","taliyah":"Taliyah","talon":"Talon","taric":"Taric","teemo":"Teemo","thresh":"Thresh","tristana":"Tristana","trundle":"Trundle","tryndamere":"Tryndamere","twistedfate":"Twisted Fate","twitch":"Twitch","udyr":"Udyr","urgot":"Urgot","varus":"Varus","vayne":"Vayne","veigar":"Veigar","velkoz":"Vel'Koz","vex":"Vex","vi":"Vi","viego":"Viego","viktor":"Viktor","vladimir":"Vladimir","volibear":"Volibear","warwick":"Warwick","xayah":"Xayah","xerath":"Xerath","xinzhao":"Xin Zhao","yasuo":"Yasuo","yone":"Yone","yorick":"Yorick","yunara":"Yunara","yuumi":"Yuumi","zaahen":"Zaahen","zac":"Zac","zed":"Zed","zeri":"Zeri","ziggs":"Ziggs","zilean":"Zilean","zoe":"Zoe","zyra":"Zyra"};
/* ---------- Quinteto: cuentas, perfiles y equipos (versión de prueba cerrada) ---------- */
// Se entra con el Riot ID de alguien de CUENTAS, con la invitación de un equipo o con un enlace de la beta. No hay contraseñas: cada cuenta tiene una llave que se guarda como huella.
const REGIONES = {la1: 'americas', la2: 'americas', na1: 'americas', br1: 'americas', euw1: 'europe', eun1: 'europe', tr1: 'europe', ru: 'europe', me1: 'europe', kr: 'asia', jp1: 'asia', oc1: 'sea', sg2: 'sea', tw2: 'sea', vn2: 'sea'};
const COLASQ = {todas: [''], solo: [420], flex: [440], recluta: [400], cinco: [710], aram: [450], caos: [2400]};
const TOPES = {cuentas: 25, equipos: 25, miembros: 10, drafts: 40, bans: 20, pases: 5, propias: 4}, FRESCO = 90e3, DIA = 864e5;
// Un Riot ID del equipo de la casa lo puede escribir cualquiera, porque la lista es pública: manejar los enlaces de la beta pide además una sesión de confianza, que es la abierta antes de esta fecha o la que se suma desde una de ellas
const CONFIANZA = Date.parse('2026-12-28T06:00:00Z'), fiable = c => !!c.ok || c.at < CONFIANZA;
const FALLOS = {distintos: 60, dia: 200, dias: 14};
// lo que la gente reporta: por persona al día, entre todos al día, guardados en total, largo del texto, peso de la captura, días tras cerrarlo y días como máximo
const REPORTES = {dia: 5, todos: 60, guardados: 300, texto: 600, foto: 36e4, cerrado: 30, dias: 180}, LARGO = 8000, LARGOS = {reporte: 38e4, respaldo: 38e4};
// cuántos dispositivos abrieron cada pantalla cada día. Nada que diga de quién: ni cuenta, ni nombre, ni IP
const USO = {dias: 60, dia: 3000, hora: 12, l: new Set('portada perfil review progreso buscar equipos equipo cuenta draft vivo builds tier inicio jugadores partida celular mando'.split(' '))};
// el respaldo lo baja quien cuida la página. No lleva partidas (se vuelven a leer de Riot), reportes ni la clave de Riot, y las llaves van como huella. Vale 30 días
const RESPALDO = {dias: 30, l: ['c:', 'e:', 'i:', 'p:', 'j:'], k: /^(c:[a-z0-9]{6,12}|e:[a-z0-9]{8}|[ip]:[a-z0-9]{12}|j:[a-z0-9]{2,4}:[\w-]{20,100})$/};
const NOMBRES_MAX = 60000, NOMBRES_DIAS = 30, TROZO = 1500;
const CUPO = {regional: 55, plataforma: 25}; // consultas a Riot cada 2 minutos; el resto queda para el historial de la página del equipo
class Aviso extends Error { constructor(c, st = 400, mas = {}) { super(c); this.st = st; this.mas = mas; } }
const alAzar = (n, abc = 'abcdefghjkmnpqrstuvwxyz23456789') => [...crypto.getRandomValues(new Uint8Array(n))].map(x => abc[x % abc.length]).join('');
const huella = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(x => x.toString(16).padStart(2, '0')).join('');
const plano = t => t.normalize('NFD').replace(/[\p{M}\s]/gu, '').toLowerCase();
const recto = (t, n) => typeof t === 'string' ? t.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\s+/g, ' ').trim().slice(0, n) : '';
const CAMPEONES = new Set(Object.values(NOMBRES)), campeon = c => CAMPEONES.has(c) ? c : '', cinco = (l, f) => Array.from({length: 5}, (_, i) => f(Array.isArray(l) ? l[i] : ''));
/* Nombre#Etiqueta en dos partes; la etiqueta puede faltar */
function riotID(t) { const [n, e = '', ...m] = recto(t, 40).split('#').map(x => x.trim()); if (m.length || n.length < 3 || n.length > 16 || !/^[\p{L}\p{N} ]{3,5}$/u.test(e)) throw new Aviso('riotid'); return [n, e]; }

/* cuánto se parece un nombre a lo escrito: 5 igual, 4 empieza así, 3 empieza así una palabra pegada a la etiqueta, 2 lo contiene, 1 tiene una letra distinta */
const parecido = (c, q) => { const n = c.split('#')[0]; if (c === q || n === q) return 5; if (c.startsWith(q)) return 4; if (q.length < 2) return 0; if (n.endsWith(q)) return 3; if (c.includes(q)) return 2; return q.length > 3 && !q.includes('#') && unaLetra(n.slice(0, q.length + 1), q) ? 1 : 0; };
const unaLetra = (a, b) => { for (const x of [a, a.slice(0, -1), a.slice(0, -2)]) { if (Math.abs(x.length - b.length) > 1) continue; let i = 0; while (i < x.length && i < b.length && x[i] === b[i]) i++; const [p, q] = x.length > b.length ? [i + 1, i] : x.length < b.length ? [i, i + 1] : [i + 1, i + 1]; if (x.slice(p) === b.slice(q) || x.length === b.length && x[i] === b[i + 1] && x[i + 1] === b[i] && x.slice(i + 2) === b.slice(i + 2)) return true; } return false; };
const apunta = (I, j) => { const c = j.reg + '|' + plano(j.n + '#' + j.t), q = j.rg?.SOLORANKED ? 'S' : j.rg?.FLEXRANKED ? 'F' : '', r = j.rg?.SOLORANKED || j.rg?.FLEXRANKED; I.set(c, {d: [j.n, j.t, j.ic ?? null, j.nv || 0, j.at], r: r ? r[0] + '|' + r[1] + '|' + q : ''}); };

/* fuera lo que venga entre comillas y los Riot ID: un mensaje de fallo no debe traer nada de nadie */
const sinDatos = t => recto(t, 400).replace(/"[^"]*"|«[^»]*»|“[^”]*”|`[^`]*`/g, '"…"').replace(/'(?![\w$.]{1,40}')[^']*'/g, "'…'").replace(/\S+#[\p{L}\p{N}]{2,5}/gu, '…').replace(/https?:\/\/\S+/g, 'enlace').slice(0, 200);
/* dos reportes hablan de lo mismo si son del mismo tipo y comparten casi todas sus palabras. Se comparan las seis primeras letras: «congela» y «congelada» cuentan igual. Si nombran campeones distintos, no son el mismo caso */
const VACIAS = new Set('para pero como cuando donde este esta estan esto esos esas ese eso una unos unas que con por los las del sale salen hace hacer tengo tiene tienen muy mas quinteto pagina siempre veces algo todo toda todos desde hasta sobre'.split(' '));
const claves = t => new Set((t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().match(/[a-z0-9]{3,}/g) || []).filter(x => !VACIAS.has(x)).map(x => x.slice(0, 6)));
const nombra = t => new Set((t.toLowerCase().match(/[a-z'’]{3,}/g) || []).map(x => x.replace(/['’]/g, '')).filter(x => Object.hasOwn(NOMBRES, x)));
const mismoCaso = (a, b) => { const A = claves(a), B = claves(b), X = nombra(a), Y = nombra(b); if (X.size && Y.size && ![...X].some(x => Y.has(x))) return false; const n = [...A].filter(x => B.has(x)).length; return a.toLowerCase() === b.toLowerCase() || n >= 3 && n / Math.min(A.size, B.size) >= .6 && n / (A.size + B.size - n) >= .34; };
const FOTO = /^data:image\/(?:webp;base64,UklGR|jpeg;base64,\/9j\/)[A-Za-z0-9+/]+={0,2}$/;
const persona = u => u.slice(u.indexOf(':') + 1); // la cuenta de Riot, sin la región con que se escribió
const deCasa = (reg, n, e) => reg === 'la1' && CUENTAS.some(([, a, b]) => (a + '#' + b).toLowerCase() === (n + '#' + e).toLowerCase());

/* los pasos de «Tu camino»: en qué va cada línea (R) y lo ya superado (S). Solo claves cortas y números, con tope */
const pasos = c => { if (!c || typeof c !== 'object' || !Number.isFinite(c.t)) return null; const n = x => Number.isFinite(x) ? Math.round(x * 100) / 100 : 0, par = l => Array.isArray(l) ? [n(l[0]), n(l[1])] : [0, 0], K = /^[a-z0-9]{2,4}$/, R = {}, linea = r => Number.isInteger(+r) && +r >= 0 && +r < 5;
  for (const [r, x] of Object.entries(c.R || {}).slice(0, 5)) if (linea(r) && x && K.test(x.k)) R[+r] = {k: x.k, v: n(x.v), at: n(x.at), b: par(x.b), ...(x.de === 'tuya' || x.de === 'vuelve' ? {de: x.de} : {})};
  return {t: n(c.t), R, S: (Array.isArray(c.S) ? c.S : []).slice(0, 40).filter(x => x && K.test(x.k) && linea(x.r)).map(x => ({r: +x.r, k: x.k, v: n(x.v), fin: n(x.fin), a: par(x.a), d: par(x.d)}))}; };
export class Quinteto {
  constructor(estado, env) { this.s = estado.storage; this.env = env; this.va = {}; this.uso = {}; this.alto = {}; this.puerta = {}; this.viva = {}; }
  /* ---------- Riot ---------- */
  async pedir(casa, ruta) {
    const t = Date.now(), tipo = REGIONES[casa] ? 'plataforma' : 'regional', u = this.uso[casa] = (this.uso[casa] || []).filter(x => t - x < 12e4);
    if (this.alto[casa] > t) throw new Aviso('espera', 429, {seg: Math.ceil((this.alto[casa] - t) / 1000)});
    if (u.length >= CUPO[tipo]) throw new Aviso('espera', 429, {seg: Math.ceil((u[0] + 12e4 - t) / 1000)});
    u.push(t); let r; const base = this.env.RIOT_BASE || `https://${casa}.api.riotgames.com`;
    try { r = await fetch(base + ruta, {headers: {'X-Riot-Token': (this.env.RIOT_API_KEY || '').trim()}, signal: AbortSignal.timeout(12e3)}); } catch { throw new Aviso('riot', 502); }
    if (r.ok) return r.json();
    await r.text().catch(() => ''); if (r.status === 404) throw new Aviso('noexiste', 404);
    if (r.status === 429) { const seg = Math.min(120, +r.headers.get('retry-after') || 20); this.alto[casa] = t + seg * 1000; throw new Aviso('espera', 429, {seg}); }
    console.log('quinteto: Riot HTTP ' + r.status); throw new Aviso(r.status === 401 || r.status === 403 ? 'clave' : 'riot', 502);
  }
  /* de Nombre#Etiqueta a su ficha, que es región:cuenta porque Riot encuentra la cuenta aunque la región no sea la suya; la búsqueda se recuerda un día */
  async quien(reg, id) {
    if (!Object.hasOwn(REGIONES, reg)) throw new Aviso('region');
    const [n, t] = riotID(id), k = 'r:' + reg + '|' + (n + '#' + t).toLowerCase(), ya = await this.s.get(k); if (ya && Date.now() - ya[1] < DIA) return ya[0];
    const casa = REGIONES[reg] === 'sea' ? 'asia' : REGIONES[reg], a = await this.pedir(casa, `/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(n)}/${encodeURIComponent(t)}`);
    const u = reg + ':' + a.puuid, j = await this.s.get('j:' + u) || {ids: {}, est: {rk: {}, pp: [], pl: []}, hl: []}; j.reg = reg; j.n = a.gameName || n; j.t = a.tagLine || t;
    await this.s.put({['j:' + u]: j, [k]: [u, Date.now()]}); return u;
  }
  /* en qué región juega un Riot ID: primero lo que ya se conoce y, si no está o sale en varias, se le pregunta a Riot una sola vez al día */
  async donde({id}) {
    const [n, t] = riotID(id), k = plano(n + '#' + t), I = await this.nombres(), R = Object.keys(REGIONES).filter(r => I.has(r + '|' + k)); if (R.length === 1) return {reg: R[0]};
    const c = 'w:' + (n + '#' + t).toLowerCase(), ya = await this.s.get(c); if (ya && Date.now() - ya[1] < DIA) return {reg: ya[0]};
    const a = await this.pedir('americas', `/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(n)}/${encodeURIComponent(t)}`), x = await this.pedir('americas', '/riot/account/v1/region/by-game/lol/by-puuid/' + a.puuid);
    const reg = String(x.region || '').toLowerCase(); if (!Object.hasOwn(REGIONES, reg)) throw new Aviso('noexiste', 404); await this.s.put(c, [reg, Date.now()]); return {reg};
  }
  /* rango, nivel, lista de partidas y las que falten. Lo ya leído no se vuelve a pedir */
  leer(u, cola, n = 20) { const k = u + cola + n; return this.va[k] ??= this.leer1(u, cola, n).finally(() => delete this.va[k]); }
  async leer1(u, cola, cant) {
    let j = await this.s.get('j:' + u); if (!j) throw new Aviso('noexiste', 404);
    const t = Date.now(), reg = REGIONES[j.reg], pu = u.split(':')[1]; let aviso = null; const falla = x => { if (!(x instanceof Aviso)) throw x; if (!j.at && x.message !== 'espera') throw x; aviso ??= {c: x.message, seg: x.mas.seg || 0}; };
    const lis = j.ids[cola];
    if (!lis || t - lis.at > FRESCO || (lis.n || 20) < cant) try {
      const [ent, inv, mae, ...ids] = await Promise.all([t - (j.at || 0) > FRESCO ? this.pedir(j.reg, '/lol/league/v4/entries/by-puuid/' + pu) : null, t - (j.inv || 0) > DIA ? this.pedir(j.reg, '/lol/summoner/v4/summoners/by-puuid/' + pu).catch(() => null) : null, t - (j.mat || 0) > DIA ? this.pedir(j.reg, '/lol/champion-mastery/v4/champion-masteries/by-puuid/' + pu).catch(() => 0) : null, ...COLASQ[cola].map(q => this.pedir(reg, `/lol/match/v5/matches/by-puuid/${pu}/ids?start=0&count=${cant}${q ? '&queue=' + q : ''}`))]);
      j = await this.s.get('j:' + u) || j; // otra lectura pudo guardar mientras tanto
      if (inv) { j.ic = inv.profileIconId; j.nv = inv.summonerLevel; j.inv = t; }
      if (mae) { j.ma = maestrias(mae); j.mat = t; } else if (mae === 0) j.mat = t - DIA + 36e5; // si falla, se prueba en una hora
      if (ent) { anotar(j.est, 'y', 'Y', ent, t); j.rg = {}; for (const x of ent) { const q = COLAPL[x.queueType], r = q && j.est.rk.y?.[q]; if (r) { j.rg[q] = [r.tx, x.leaguePoints, x.wins, x.losses]; const h = j.hl.filter(y => y[1] === q).at(-1); if (!h || h[2] !== r.v) j.hl.push([t, q, r.v, r.tx, x.leaguePoints]); } } j.hl = j.hl.slice(-240); j.at = t; }
      j.ids[cola] = {at: t, l: [...new Set(ids.flat())].sort((a, b) => b.split('_')[1] - a.split('_')[1]).slice(0, cant), n: cant};
      await this.s.put('j:' + u, j); if (j.nv) this.nom?.then(I => apunta(I, j), () => {});
    } catch (x) { falla(x); }
    const l = (j.ids[cola]?.l || []).slice(0, cant), hay = l.length ? await this.s.get(l.map(i => 'm:' + i)) : new Map(), faltan = l.filter(i => !hay.has('m:' + i)), lote = faltan.slice(0, 10);
    for (let i = 0; i < lote.length && !aviso; i += 5) await Promise.all(lote.slice(i, i + 5).map(async id => { try { const m = await this.pedir(reg, '/lol/match/v5/matches/' + id), g = this.guardable(m); await this.s.put({['m:' + id]: g, ...this.conocidos(j.reg, m)}); hay.set('m:' + id, g); } catch (x) { if (x.message === 'noexiste') { const g = {x: 1, at: t}; await this.s.put('m:' + id, g); hay.set('m:' + id, g); } else falla(x); } }));
    const M = l.map(i => hay.get('m:' + i)).filter(m => m && !m.x && m.u.includes(pu));
    if (cola === 'caos') for (const i of l) { const m = hay.get('m:' + i); if (m?.g && m.g.q === 'ARAM') { m.g.q = 'CAOS'; await this.s.put('m:' + i, m); } } // las leídas antes de separar los dos ARAM
    if (j.est.pp.length) { const L = M.filter(m => !m.g.r).map(m => { const i = m.u.indexOf(pu); return {at: m.at, q: m.g.q, k: 'y', w: m.g.o[i < 5 ? 0 : 1][0] === '1' ? 1 : 0}; }), n = await this.s.get('j:' + u); if (n) { unir(n.est, L, t); await this.s.put('j:' + u, n); j = n; } }
    const cual = new Map(l.map(i => [hay.get('m:' + i), i])); return {j: this.ficha(j), ma: j.ma || [], g: M.map(m => ({at: m.at, m: cual.get(m), yo: m.u.indexOf(pu), ...(m.pv ? {pv: 1} : {}), ...this.publica(m)})), ic: await this.iconos(j.reg, pu, M, !aviso), faltan: l.filter(i => !hay.has('m:' + i)).length, aviso};
  }
  /* la partida que está jugando ahora, o nada. No se guarda: queda en memoria menos de un minuto para que varias visitas no pregunten lo mismo */
  async vivo(u) {
    const t = Date.now(), pu = u.split(':')[1]; for (const k of Object.keys(this.viva)) if (t - this.viva[k].at > 45e3) delete this.viva[k];
    return (this.viva[u] ??= {at: t, v: this.pedir(u.split(':')[0], '/lol/spectator/v5/active-games/by-summoner/' + pu).then(j => ({v: partidaViva(j, pu)}), x => { if (x.message === 'noexiste') return {v: null}; delete this.viva[u]; throw x; })}).v;
  }
  /* minuto a minuto de sus últimas partidas con líneas, para decir qué mejorar: una consulta más a Riot por partida, y se guarda una sola vez para los diez. Ocho por visita; la página vuelve a pedir lo que falte */
  minutos(u, cola, n) { const k = 't' + u + cola + n; return this.va[k] ??= this.minutos1(u, cola, n).finally(() => delete this.va[k]); }
  async minutos1(u, cola, cant) {
    const j = await this.s.get('j:' + u), t = Date.now(); if (!j) throw new Aviso('noexiste', 404); const l = (j.ids[cola]?.l || []).slice(0, cant); let aviso = null; if (!l.length) return {t: {}, faltan: 0, de: 0, aviso};
    const M = await this.s.get(l.map(i => 'm:' + i)), sirve = l.filter(i => { const m = M.get('m:' + i); return m && !m.x && !m.g.r && m.g.d >= 300 && m.g.p.every(p => p.split('|')[2] !== ''); }).slice(0, 40);
    const H = sirve.length ? await this.s.get(sirve.map(i => 't:' + i)) : new Map(); for (const [k, v] of H) if (v.x && t - v.x > DIA) H.delete(k); // sin datos: se prueba otra vez al día siguiente
    // las leídas antes de guardar el detalle de cada minuto se piden otra vez, solo las más nuevas y después de las que faltan
    const faltan = sirve.filter(i => !H.has('t:' + i)), sinD = i => { const v = H.get('t:' + i); return !!v && !v.x && !v.d && !v.nd; }, lote = [...faltan, ...sirve.slice(0, 20).filter(sinD)].slice(0, 8);
    for (let i = 0; i < lote.length && !aviso; i += 4) await Promise.all(lote.slice(i, i + 4).map(async id => { const r = await this.linea(id, M.get('m:' + id), j.reg, H.has('t:' + id) ? H.get('t:' + id) : undefined); if (r.v) H.set('t:' + id, r.v); else aviso ??= r.aviso; }));
    const r = {}; for (const i of sirve) { const v = H.get('t:' + i); if (v && !v.x) { const {at, c: _, ih, nd, d, ...y} = v, m = M.get('m:' + i), a = d ? m.u.indexOf(u.split(':')[1]) : -1; r[at] = y; if (a >= 0) { const li = k => m.g.p[k].split('|')[2], b = [0, 1, 2, 3, 4].map(k => k + (a < 5 ? 5 : 0)).find(k => li(k) === li(a)); y.d = {[a]: d[a], ...(b === undefined ? {} : {[b]: d[b]})}; } } }
    return {t: r, sin: [...H.values()].filter(v => v.x).length, de: sirve.length, faltan: sirve.filter(i => !H.has('t:' + i)).length, mas: sirve.slice(0, 20).filter(sinD).length, aviso};
  }
  /* pide a Riot el minuto a minuto de una partida y lo guarda. Si Riot no lo tiene, queda anotado y se prueba otro día */
  async linea(id, m, reg, tenia) {
    const t = Date.now(); let d; try { d = await this.pedir(REGIONES[reg], `/lol/match/v5/matches/${id}/timeline`); } catch (x) { if (x.message !== 'noexiste') return {aviso: {c: x instanceof Aviso ? x.message : 'riot', seg: x.mas?.seg || 0}}; d = null; }
    try { d = d ? fondo(d, m.u) : {x: t}; } catch (x) { console.log(id + ' sin minuto a minuto: ' + x.message); d = {x: t}; } if (tenia && d.x) { if (!tenia.m) return {v: d}; const v = {...tenia, nd: 1}; await this.s.put('t:' + id, v); return {v}; }
    const v = {at: m.at, ...d}; await this.s.put('t:' + id, v); return {v};
  }
  /* el review de una partida, minuto a minuto. Con equipo: una que jugaron juntos. Sin equipo: una del perfil que se está viendo. Se pide a Riot solo la que se abre, y una vez */
  async review(c, {eq, m, reg, id: de}) {
    const e = eq ? await this.mio(c, eq) : null, id = recto(m, 24); if (!/^[A-Z0-9]{2,5}_\d+$/.test(id)) throw new Aviso('datos');
    let us; if (e) { const {uno, C} = await this.gente(e); us = uno.map(i => C.get('c:' + i).u); } else us = [de ? await this.quien(reg, de) : c.u];
    const x = await this.s.get('m:' + id), hay = x && !x.x && !(x.pv && de && persona(us[0]) !== persona(c.u)) ? us.filter(u => x.u.includes(u.split(':')[1])) : []; if (hay.length < (e ? 2 : 1)) throw new Aviso('noexiste', 404);
    return this.va['r' + id] ??= (async () => { let v = await this.s.get('t:' + id), aviso = null; if (!v || (v.x ? Date.now() - v.x > DIA : !v.c)) { const r = await this.linea(id, x, hay[0].split(':')[0], !!v && !v.x); v = r.v; aviso = r.aviso || null; } return v?.c ? {t: {c: v.c, k: v.k.map(y => y.slice(0, 3)), o: v.o, t: v.t, ih: v.ih}} : {t: null, aviso}; })().finally(() => delete this.va['r' + id]);
  }
  /* ícono de con quién juega seguido: sale de lo ya leído y, si falta, se le pregunta a Riot (seis por visita) */
  async iconos(reg, pu, M, pide) {
    const V = {}; for (const m of M) { const i = m.u.indexOf(pu); if (i < 0) continue; const b = i < 5 ? 0 : 5; for (let k = b; k < b + 5; k++) { const [n, e] = m.n[k] || []; if (k !== i && n && e) (V[n + '#' + e] ??= {n, e, u: m.u[k], v: 0}).v++; } }
    const L = Object.entries(V).filter(([, x]) => x.v > 1).sort((a, b) => b[1].v - a[1].v).slice(0, 40), cl = x => 'n:' + reg + '|' + plano(x.n + '#' + x.e); if (!L.length) return {};
    const I = await this.nombres(), r = {}, falta = [];
    for (const [k, x] of L) { const h = I.get(cl(x).slice(2))?.d; if (h && h[2] !== null) r[k] = h[2]; else if (x.u) falta.push([k, x]); }
    await Promise.all(falta.slice(0, pide ? 6 : 0).map(async ([k, x]) => { try { const s = await this.pedir(reg, '/lol/summoner/v4/summoners/by-puuid/' + x.u); r[k] = s.profileIconId; const d = [x.n, x.e, s.profileIconId, s.summonerLevel || 0, Date.now()], q = cl(x).slice(2); I.set(q, {d, r: I.get(q)?.r || ''}); await this.s.put(cl(x), d); } catch {} }));
    return r;
  }
  /* índice para sugerir mientras se escribe: los jugadores que salieron en partidas ya leídas, por región */
  conocidos(reg, m) {
    const r = {}, t = Date.now(); for (const x of m.info?.participants || []) { const n = recto(x.riotIdGameName || '', 16), e = recto(x.riotIdTagline || '', 5); if (n && e) r['n:' + reg + '|' + plano(n + '#' + e)] = [n, e, x.profileIcon ?? null, x.summonerLevel || 0, t]; }
    this.nom?.then(I => { for (const k in r) I.set(k.slice(2), {d: r[k], r: I.get(k.slice(2))?.r || ''}); }, () => {}); return r;
  }
  async sugerir({reg, q}) {
    if (reg && !Object.hasOwn(REGIONES, reg)) throw new Aviso('region'); const k = plano(recto(q, 40)); if (!k) return {l: []};
    if (!await this.s.get('indice')) { // una sola vez: los nombres de lo que ya estaba guardado
      await this.s.put('indice', 1); const n = {}, t = Date.now();
      for (const [i, m] of await this.s.list({prefix: 'm:', limit: 400})) if (!m.x) m.n.forEach(([a, b], k) => { if (a && b) n['n:' + i.slice(2).split('_')[0].toLowerCase() + '|' + plano(a + '#' + b)] = [a, b, null, 0, t, m.u[k]]; });
      const E = Object.entries(n); for (let i = 0; i < E.length; i += 120) await this.s.put(Object.fromEntries(E.slice(i, i + 120)));
    }
    const l = []; for (const [c, x] of await this.nombres()) { const i = c.indexOf('|'), r = c.slice(0, i), v = reg && r !== reg ? 0 : parecido(c.slice(i + 1), k); if (v) l.push([v, r, x]); }
    const sale = l.sort((a, b) => b[0] - a[0] || !!b[2].r - !!a[2].r || b[2].d[3] - a[2].d[3]).slice(0, 8);
    await Promise.all(sale.filter(([, , {d}]) => d[2] === null && d[5]).slice(0, 4).map(async ([, r, {d: x}]) => { try { const s = await this.pedir(r, '/lol/summoner/v4/summoners/by-puuid/' + x[5]); x[2] = s.profileIconId; x[3] = s.summonerLevel || 0; await this.s.put('n:' + r + '|' + plano(x[0] + '#' + x[1]), x); } catch {} }));
    return {l: sale.map(([, r, x]) => [...x.d.slice(0, 4), r, x.r || ''])};
  }
  /* los nombres conocidos quedan en memoria mientras el servidor está despierto: así se busca en cualquier parte del nombre sin releer todo en cada letra. El rango sale de los perfiles que alguien ya abrió */
  // Guardados van en trozos de muchos nombres (N:), que rehace la limpieza diaria: leerlos cuesta unas pocas filas y no una por nombre. Lo nuevo del día va suelto (n:) y manda sobre los trozos
  async nombres() {
    return this.nom ??= (async () => {
      const I = new Map(), pon = (c, d) => I.set(c, {d, r: I.get(c)?.r || ''});
      for (const l of (await this.s.list({prefix: 'N:'})).values()) for (const [c, ...d] of l) pon(c, d);
      for (let ini; ;) { const l = await this.s.list({prefix: 'n:', limit: 1000, ...(ini ? {startAfter: ini} : {})}); for (const [k, x] of l) { ini = k; pon(k.slice(2), x); } if (l.size < 1000) break; }
      for (let ini; ;) { const l = await this.s.list({prefix: 'j:', limit: 100, ...(ini ? {startAfter: ini} : {})}); for (const [k, j] of l) { ini = k; if (j.n && j.t && j.nv) apunta(I, j); } if (l.size < 100) break; }
      return I;
    })().catch(x => { this.nom = null; throw x; });
  }
  async anota({l}) { for (const m of l || []) await this.s.put(this.conocidos('la1', {info: {participants: m}})); return {ok: 1}; }
  ficha(j) { return {n: j.n, t: j.t, reg: j.reg, ic: j.ic ?? null, nv: j.nv || 0, rg: j.rg || {}, at: j.at || 0, hl: j.hl, pl: j.est.pl.slice(0, 80)}; }
  /* la partida en el formato de js/partidas.js, más lo que un perfil muestra de cada uno: nombre, hechizos, runas, mejor racha de bajas y primera sangre */
  guardable(m) {
    try {
      const P = m.info.participants, [at, g] = convertir(m, Object.fromEntries(P.map((x, i) => [x.puuid, String(i)])), nombre), o = g.p.map(x => +x.split('|')[0]);
      g.p = g.p.map(x => x.slice(x.indexOf('|')));
      return {at, g, ...(m.info.queueId === 0 || m.info.gameType === 'CUSTOM_GAME' ? {pv: 1} : {}), u: o.map(i => P[i].puuid), n: o.map(i => { const x = P[i], e = x.perks?.styles || []; return [recto(x.riotIdGameName || x.summonerName || '', 16), recto(x.riotIdTagline || '', 5), x.summoner1Id || 0, x.summoner2Id || 0, e[0]?.selections?.[0]?.perk || 0, e[1]?.style || 0, x.largestMultiKill || 0, x.firstBloodKill ? 1 : 0]; })};
    } catch { return {x: 1, at: Date.now()}; }
  }
  publica(m) { const {m: _, ...g} = m.g; return {g, n: m.n}; }
  /* ---------- cuentas ---------- */
  async yo(token) {
    const [id, sec] = String(token || '').split('.'); if (!/^[a-z0-9]{10}$/.test(id) || !sec) throw new Aviso('entrar', 401);
    const h = await huella(sec), c = await this.s.get('c:' + id); if (!c || c.h !== h) throw new Aviso('entrar', 401); return c; // la huella va primero: después de leer la cuenta no se espera nada, o dos pedidos a la vez se pisarían
  }
  enFila(f) { const r = (this.fila || Promise.resolve()).then(f); this.fila = r.catch(() => {}); return r; }
  async cuantos(p) { return (await this.s.list({prefix: p, limit: 200})).size; }
  async entrar({reg, id, inv}, ip, llave) {
    const t = Date.now(), v = this.puerta[ip] = (this.puerta[ip] || []).filter(x => t - x < 36e5); if (v.length >= 15) throw new Aviso('despacio', 429); v.push(t);
    if (!Object.hasOwn(REGIONES, reg)) throw new Aviso('region');
    await alDiaPlantel(this.env); const [n, e] = riotID(id), pa = inv ? await this.pase(inv) : null, eq = inv && !pa ? await this.porCodigo(inv) : null;
    // quien ya entró puede sumar sus otras cuentas de LoL: no hace falta otra invitación ni gastan lugar, hasta TOPES.propias por persona
    const con = llave && !pa && !eq ? await this.yo(llave).catch(() => null) : null;
    if (!eq && !pa && !con && !deCasa(reg, n, e)) throw new Aviso('cerrada', 403);
    const u = await this.quien(reg, id), lugar = () => con ? this.propia(con.de || con.u, u) : this.cabe(pa, u); await lugar(); const sec = alAzar(32), c = {id: alAzar(10), h: await huella(sec), u, at: t, eq: [], me: null};
    // de uno en uno y mirando otra vez el lugar: mientras Riot contesta pudo entrar alguien más
    await this.enFila(async () => { const ya = await lugar(); if (ya?.de) c.de = ya.de; if (con && fiable(con)) c.ok = 1; if (ya?.pa) c.pa = ya.pa; else if (pa && !ya) c.pa = pa.cod; if (eq) await this.sumar(await this.porCodigo(inv), c); else await this.s.put('c:' + c.id, c); }); await this.programar();
    return {llave: c.id + '.' + sec, cuenta: await this.cuenta(c)};
  }
  /* la otra cuenta de alguien que ya entró: si ese Riot ID ya estaba dentro, sigue como estaba */
  async propia(de, u) {
    const C = [...(await this.s.list({prefix: 'c:'})).values()], ya = C.filter(c => persona(c.u) === persona(u)); if (ya.length) return ya.find(c => c.pa) || ya[0];
    if (new Set(C.filter(c => persona(c.de || c.u) === persona(de)).map(c => persona(c.u))).size >= TOPES.propias) throw new Aviso('propias'); return {de};
  }
  /* ---------- la mudanza a quinteto.app ---------- */
  // guarda diez minutos la clave con que viaja cifrado lo de una persona, y la entrega una sola vez. No sabe de quién es ni qué lleva
  async muda(op, d, ip) {
    const t = Date.now(), v = this.puerta['m' + ip] = (this.puerta['m' + ip] || []).filter(x => t - x < 36e5); if (v.length >= 60) throw new Aviso('despacio', 429); v.push(t);
    if (op === 'mudado') { const q = 'u:' + (/^[a-z0-9]{20}$/.test(d.c) ? d.c : ''), x = await this.s.get(q); if (x) await this.s.delete(q); if (!x || t - x.at > 6e5) throw new Aviso('noexiste', 404); return {k: x.k}; }
    if (typeof d.k !== 'string' || !/^[\w-]{43}$/.test(d.k)) throw new Aviso('datos'); const L = [...await this.s.list({prefix: 'u:', limit: 300})], viejas = L.filter(([, x]) => t - x.at > 6e5).map(([k]) => k);
    for (let i = 0; i < viejas.length; i += 120) await this.s.delete(viejas.slice(i, i + 120)); if (L.length - viejas.length >= 200) throw new Aviso('cupo'); const c = alAzar(20); await this.s.put('u:' + c, {k: d.k, at: t}); await this.programar(); return {c};
  }
  /* ---------- enlaces de la beta ---------- */
  // cada enlace aparta sus lugares: nadie más los ocupa. Lo que cuenta es el Riot ID, no el dispositivo: la misma cuenta de LoL ocupa un solo lugar aunque entre en muchos. Si sale de todos, su lugar vuelve
  async pase(k) { k = recto(k, 20).toLowerCase(); return /^[a-z0-9]{12}$/.test(k) && await this.s.get('p:' + k) || null; }
  async lugares() { const C = [...(await this.s.list({prefix: 'c:'})).values()], gente = f => new Set(C.filter(f).map(c => persona(c.de || c.u))).size, cu = gente(() => true), l = [...(await this.s.list({prefix: 'p:', limit: 50})).values()].sort((a, b) => a.at - b.at).map(p => ({cod: p.cod, nom: p.nom, n: p.n, u: gente(c => c.pa === p.cod)})); return {cu, ap: C.length, tope: TOPES.cuentas, libres: Math.max(0, TOPES.cuentas - cu - l.reduce((a, p) => a + Math.max(0, p.n - p.u), 0)), l}; }
  /* quien ya está dentro con ese Riot ID entra sin gastar lugar: devuelve su cuenta */
  async cabe(pa, u) { if (u) { const ya = [...(await this.s.list({prefix: 'c:'})).values()].filter(c => persona(c.u) === persona(u)); if (ya.length) return ya.find(c => c.pa) || ya[0]; } const x = await this.lugares(), y = pa && x.l.find(p => p.cod === pa.cod); if (pa && !y) throw new Aviso('invitacion', 404); if (y && y.u >= y.n) throw new Aviso('usado'); if (x.cu >= x.tope || !y && !x.libres) throw new Aviso('cupo'); }
  async pases(c, {nuevo, borra}) {
    const j = await this.s.get('j:' + c.u); await alDiaPlantel(this.env); if (!j || !deCasa(j.reg, j.n, j.t)) throw new Aviso('dueno', 403); if (!fiable(c)) throw new Aviso('confianza', 403);
    if (borra) { await this.s.delete('p:' + recto(borra, 12)); await this.borrado(['p:' + recto(borra, 12)]); }
    if (nuevo) await this.enFila(async () => { const nom = recto(nuevo.nom, 24), n = nuevo.n, x = await this.lugares(); if (nom.length < 3) throw new Aviso('nombre'); if (!Number.isInteger(n) || n < 1 || n > TOPES.cuentas) throw new Aviso('datos'); if (x.l.length >= TOPES.pases) throw new Aviso('muchos'); if (n > x.libres) throw new Aviso('cupo'); const cod = alAzar(12); await this.s.put('p:' + cod, {cod, nom, n, at: Date.now()}); });
    return this.lugares();
  }
  async cuenta(c) {
    const j = await this.s.get('j:' + c.u), E = c.eq.length ? await this.s.get(c.eq.map(i => 'e:' + i)) : new Map();
    return {id: c.id, me: c.me, cam: c.cam || null, av: await this.arreglados(c), j: j && this.ficha(j), eq: await Promise.all([...E.values()].map(async e => ({id: e.id, nom: e.nom, n: (await this.gente(e)).uno.length})))};
  }
  /* el enlace entre la PC de esta sesión y sus celulares: uno por sesión, y al pedir otro el anterior deja de servir. La clave que cifra los mensajes la hace la PC y no pasa por aquí */
  async celular(c, {quita}) {
    const E = this.env.ENLACE, va = (s, r, b = {}) => E.get(E.idFromName(s)).fetch(new Request('https://e/' + r, {method: 'POST', body: JSON.stringify(b)})), hoy = Math.floor(Date.now() / DIA), n = c.cen?.[0] === hoy ? c.cen[1] : 0;
    if (!quita && n >= 15) throw new Aviso('despacio', 429); const viejo = c.cel, s = alAzar(20), k = alAzar(40); if (quita) delete c.cel; else { c.cel = s; c.cen = [hoy, n + 1]; } await this.s.put('c:' + c.id, c);
    if (viejo) await va(viejo, 'fuera'); if (quita) return {ok: 1}; await va(s, 'nueva', {h: await huella(k)}); return {s, k};
  }
  async borrarme(c) {
    if (c.cel) await this.celular(c, {quita: 1}).catch(() => {});
    for (const i of [...c.eq]) await this.salir(c, i, c.id); await this.s.delete('c:' + c.id); await this.borrado(['c:' + c.id]);
    // con la última sesión de esa persona se van también sus reportes y sus capturas
    if (![...(await this.s.list({prefix: 'c:'})).values()].some(x => persona(x.u) === persona(c.u))) await this.quitaR((await this.casos()).filter(x => persona(x.u) === persona(c.u)));
    return {ok: 1};
  }
  /* ---------- equipos ---------- */
  async porCodigo(k) { k = recto(k, 20).toLowerCase(); const i = /^[a-z0-9]{12}$/.test(k) && await this.s.get('i:' + k), e = i && await this.s.get('e:' + i); if (!e) throw new Aviso('invitacion', 404); return e; }
  async mio(c, id) { const e = c.eq.includes(id) && await this.s.get('e:' + id); if (!e || !e.mi.includes(c.id)) throw new Aviso('equipo', 404); return e; }
  dueno(c, e) { if (e.due !== c.id) throw new Aviso('dueno', 403); }
  /* cada dispositivo de un miembro apunta a la primera cuenta de esa persona: en el equipo sale una sola vez */
  async gente(e) { const C = await this.s.get(e.mi.slice(0, 120).map(i => 'c:' + i)), p = new Map(), g = new Map(); for (const i of e.mi) { const c = C.get('c:' + i); if (!c) continue; const k = persona(c.u); if (!p.has(k)) p.set(k, i); g.set(i, p.get(k)); } return {g, C, uno: [...p.values()]}; }
  async sumar(e, c) { if (!e.mi.includes(c.id)) { const {uno, C} = await this.gente(e); if (e.mi.length >= 100 || uno.length >= TOPES.miembros && !uno.some(i => persona(C.get('c:' + i).u) === persona(c.u))) throw new Aviso('lleno'); e.mi.push(c.id); } if (!c.eq.includes(e.id)) { if (c.eq.length >= 5) throw new Aviso('muchos'); c.eq.push(e.id); } await this.s.put({['e:' + e.id]: e, ['c:' + c.id]: c}); }
  async crear(c, {nom}) {
    nom = recto(nom, 24); if (nom.length < 3) throw new Aviso('nombre'); if (c.eq.length >= 5) throw new Aviso('muchos'); if (await this.cuantos('e:') >= TOPES.equipos) throw new Aviso('cupo');
    const e = {id: alAzar(8), nom, cod: alAzar(12), due: c.id, mi: [], dr: {}, ba: [], at: Date.now()}; await this.s.put('i:' + e.cod, e.id); await this.sumar(e, c); return this.ver(c, e);
  }
  async salir(c, id, quien) {
    const e = await this.mio(c, id), {g} = await this.gente(e); if (g.has(quien) && g.get(quien) === g.get(c.id)) quien = c.id; if (quien !== c.id) this.dueno(c, e); if (!e.mi.includes(quien)) throw new Aviso('equipo', 404);
    const fuera = quien === c.id ? [quien] : e.mi.filter(i => i === quien || g.has(quien) && g.get(i) === g.get(quien)); // quien sale, sale de este dispositivo; a quien sacan, de todos
    for (const i of fuera) { const o = i === c.id ? c : await this.s.get('c:' + i); if (o) { o.eq = o.eq.filter(x => x !== id); await this.s.put('c:' + i, o); } }
    e.mi = e.mi.filter(x => !fuera.includes(x)); const otro = x => fuera.includes(x) ? e.mi.find(i => g.get(i) === g.get(x)) || '' : x; for (const d of Object.values(e.dr)) d.qu = d.qu.map(otro);
    if (!e.mi.length) { await this.s.delete(['e:' + id, 'i:' + e.cod]); await this.borrado(['e:' + id, 'i:' + e.cod]); return null; } e.due = otro(e.due) || e.mi[0]; await this.s.put('e:' + id, e); return e;
  }
  /* miembros con lo que jugaron, drafts, baneos y las partidas en que coincidieron dos o más del mismo lado */
  async ver(c, e) {
    const {g, C, uno} = await this.gente(e), mi = uno.map(i => C.get('c:' + i)), J = await this.s.get(mi.map(x => 'j:' + x.u)), ids = new Set();
    for (const j of J.values()) for (const l of Object.values(j.ids)) l.l.forEach(i => ids.add('m:' + i));
    const M = new Map(), K = [...ids]; for (let i = 0; i < K.length; i += 120) for (const [k, v] of await this.s.get(K.slice(i, i + 120))) if (!v.x) M.set(k, v);
    const rec = {}, us = mi.map(x => x.u.split(':')[1]), jun = [];
    for (const [km, m] of M) {
      const f = m.u.map(u => us.indexOf(u)); if (m.g.r) continue;
      f.forEach((k, i) => { if (k < 0 || m.g.q === 'ARAM' || m.g.q === 'CAOS' || m.g.q === 'OTRA') return; const [, ch, r, kda] = m.g.p[i].split('|'); if (r === '') return; const [a, d, s] = kda.split('/').map(Number), y = (rec[mi[k].id] ??= {})[ch + '|' + r] ??= [0, 0, 0, 0, 0]; y[m.g.o[i < 5 ? 0 : 1][0] === '1' ? 0 : 1]++; y[2] += a; y[3] += d; y[4] += s; });
      const lado = [f.slice(0, 5), f.slice(5)].map(l => l.filter(k => k >= 0).length); if (Math.max(...lado) >= 2) jun.push({at: m.at, m: km.slice(2), ...this.publica(m), qu: f.map((k, i) => k < 0 || (i < 5) !== (lado[0] >= lado[1]) ? '' : mi[k].id)});
    }
    return {id: e.id, nom: e.nom, cod: e.cod, due: g.get(e.due) || e.due, yo: g.get(c.id), man: e.due === c.id, mi: mi.map(x => { const j = J.get('j:' + x.u); return {id: x.id, j: j && this.ficha({...j, hl: [], est: {pl: []}}), rec: rec[x.id] || {}, ma: (j?.ma || []).slice(0, 60)}; }), dr: Object.values(e.dr).map(d => ({...d, qu: d.qu.map(q => g.get(q) || q)})).sort((a, b) => b.at - a.at), ba: e.ba, jun: jun.sort((a, b) => b.at - a.at).slice(0, 20)};
  }
  async draft(c, {eq, d}) {
    const e = await this.mio(c, eq); if (!d || typeof d !== 'object') throw new Aviso('datos'); const nu = !Object.hasOwn(e.dr, String(d.id)), id = nu ? alAzar(8) : d.id;
    if (d.borrar) { if (!nu) delete e.dr[id]; } else {
      if (nu && Object.keys(e.dr).length >= TOPES.drafts) throw new Aviso('muchos'); const x = {id, nom: recto(d.nom, 40) || 'Draft', pk: cinco(d.pk, campeon), qu: cinco(d.qu, q => e.mi.includes(q) ? q : ''), en: cinco(d.en, campeon), nt: recto(d.nt, 300), at: Date.now(), por: c.id};
      const l = [...x.pk, ...x.en].filter(Boolean); if (!l.length || new Set(l).size !== l.length) throw new Aviso('datos'); e.dr[id] = x; }
    await this.s.put('e:' + e.id, e); return {dr: Object.values(e.dr).sort((a, b) => b.at - a.at), id};
  }
  async bans(c, {eq, ba}) { const e = await this.mio(c, eq); if (!Array.isArray(ba)) throw new Aviso('datos'); const vis = new Set(); e.ba = ba.slice(0, TOPES.bans).map(x => ({c: campeon(x?.c), w: recto(x?.w, 100)})).filter(x => x.c && !vis.has(x.c) && vis.add(x.c)); await this.s.put('e:' + e.id, e); return {ba: e.ba}; }
  /* ---------- fallos de la página ---------- */
  // qué se rompió, dónde y cuántas veces. Sin cuenta, sin nombres y sin dirección IP: la IP solo se cuenta un rato en memoria, para que nadie llene la lista
  async fallo(d, ip) {
    const t = Date.now(), k = 'f' + ip, v = this.puerta[k] = (this.puerta[k] || []).filter(x => t - x < 36e5); if (v.length >= 10) return {ok: 0}; v.push(t);
    const m = sinDatos(d.m), p = (Array.isArray(d.p) ? d.p : []).filter(x => /^(js\/[\w-]{1,30}\.js:\d{1,6}:\d{1,6}|servidor)$/.test(x)).slice(0, 3); if (!m || !p.length) return {ok: 0};
    const hoy = Math.floor(t / DIA); if (this.fd?.[0] !== hoy) this.fd = [hoy, 0]; if (this.fd[1]++ >= FALLOS.dia) return {ok: 0};
    const f = (await huella(m + p[0])).slice(0, 16), ya = await this.s.get('f:' + f); if (!ya && await this.cuantos('f:') >= FALLOS.distintos) return {ok: 0};
    const uno = (x, re) => typeof x === 'string' && re.test(x) ? x : ''; await this.s.put('f:' + f, {f, m, p, n: (ya?.n || 0) + 1, de: ya?.de || t, at: t, v: uno(d.v, /^\w{1,12}$/), a: uno(d.a, /^[\d.]{1,6}$/), w: uno(d.w, /^[a-z]{1,12}$/), nv: uno(d.n, /^[A-Za-z]{2,10} \d{0,4}, [A-Za-z]{2,10}$/)});
    await this.programar(); return {ok: 1};
  }
  async usa(d, ip) {
    const t = Date.now(), k = 's' + ip, v = this.puerta[k] = (this.puerta[k] || []).filter(x => t - x < 36e5); if (v.length >= USO.hora) return {ok: 0}; v.push(t);
    const l = [...new Set(Array.isArray(d.l) ? d.l.slice(0, 20) : [])].filter(x => USO.l.has(x)), dia = 's:' + new Date(t - 216e5).toISOString().slice(0, 10); if (!l.length) return {ok: 0};
    const x = await this.s.get(dia) || {n: 0, a: 0, c: 0, t: 0, w: {}}; if (x.t >= USO.dia) return {ok: 0}; x.t++; if (d.u === 1) { x.n++; if (d.a === 1) x.a++; if (d.c === 1) x.c++; } for (const w of l) x.w[w] = (x.w[w] || 0) + 1;
    await this.s.put(dia, x); await this.programar(); return {ok: 1};
  }
  async usos(c) { if (!await this.cuida(c)) throw new Aviso('dueno', 403); return {l: [...await this.s.list({prefix: 's:', limit: 100})].map(([k, {t, ...x}]) => ({d: k.slice(2), ...x}))}; }
  /* baja: un trozo de la copia, y desde dónde seguir. sube: devuelve solo lo que falta. Lo que ya existe no se toca y lo que alguien borró no vuelve */
  async respaldo(c, d) {
    if (!await this.cuida(c)) throw new Aviso('dueno', 403); const t = Date.now();
    if (!d.sube) {
      let p = Math.max(0, RESPALDO.l.indexOf(d.p)), ini = typeof d.ini === 'string' && RESPALDO.k.test(d.ini) ? d.ini : ''; const prefix = RESPALDO.l[p], l = [...await this.s.list({prefix, limit: 100, ...(ini ? {startAfter: ini} : {})})];
      const sig = l.length === 100 ? {p: prefix, ini: l.at(-1)[0]} : p + 1 < RESPALDO.l.length ? {p: RESPALDO.l[p + 1], ini: ''} : null; return {l: l.map(([k, v]) => { if (k[1] === ':' && k[0] === 'c') { const {cel, cen, ...x} = v; return [k, x]; } return [k, v]; }), sig, at: t};
    }
    if (!(t - d.at < RESPALDO.dias * DIA) || d.at > t) throw new Aviso('viejo'); return this.enFila(async () => {
      let n = 0, ya = 0, no = 0; for (const [k, v] of (Array.isArray(d.sube) ? d.sube : []).slice(0, 120)) {
        if (typeof k !== 'string' || !RESPALDO.k.test(k) || (k[0] === 'i' ? !/^[a-z0-9]{8}$/.test(v) : !v || typeof v !== 'object' || Array.isArray(v)) || /^[ce]/.test(k) && v.id !== k.slice(2) || k[0] === 'c' && !/^[a-f0-9]{64}$/.test(v.h)) { no++; continue; }
        if (await this.s.get(k) !== undefined) { ya++; continue; } if (await this.s.get('x:' + k)) { no++; continue; } await this.s.put(k, v); n++;
        // un equipo que vuelve se enlaza otra vez con quienes siguen teniendo cuenta
        if (k[0] === 'e') for (const i of Array.isArray(v.mi) ? v.mi : []) { const o = await this.s.get('c:' + i); if (o && !o.eq.includes(v.id)) { o.eq.push(v.id); await this.s.put('c:' + i, o); } }
      } return {n, ya, no};
    });
  }
  async borrado(l) { const t = Date.now(); await this.s.put(Object.fromEntries(l.map(k => ['x:' + k, t]))); }
  async cuida(c) { const j = await this.s.get('j:' + c.u); await alDiaPlantel(this.env); return !!j && fiable(c) && j.reg === 'la1' && CUENTAS.some(([l, a, b]) => l === 'T' && plano(a + '#' + b) === plano(j.n + '#' + j.t)); }
  /* solo los ve quien cuida la página */
  async fallos(c, {borra}) {
    if (!await this.cuida(c)) throw new Aviso('dueno', 403); if (borra === 'todos') await this.s.delete([...(await this.s.list({prefix: 'f:', limit: 120})).keys()]); else if (/^[a-f0-9]{16}$/.test(borra)) await this.s.delete('f:' + borra);
    return {l: [...(await this.s.list({prefix: 'f:', limit: 120})).values()].sort((a, b) => b.at - a.at), re: (await this.casos()).filter(x => x.e === 'n' && x.g === x.id).map(x => x.at)};
  }
  /* ---------- reportes de la gente ---------- */
  // k: el reporte; K: su captura, aparte para que la lista no pese. Los que hablan de lo mismo comparten «g», y el estado es de todo el grupo
  async casos() { return [...(await this.s.list({prefix: 'k:', limit: 1000})).values()].sort((a, b) => a.at - b.at); }
  async quitaR(l) { const K = l.flatMap(x => ['k:' + x.id, 'K:' + x.id]); for (let i = 0; i < K.length; i += 120) await this.s.delete(K.slice(i, i + 120)); }
  async guardaR(l) { for (let i = 0; i < l.length; i += 120) await this.s.put(Object.fromEntries(l.slice(i, i + 120).map(x => ['k:' + x.id, x]))); }
  /* lo que esta persona reportó y ya quedó, mientras no lo haya visto */
  async arreglados(c) { return (await this.casos()).filter(x => persona(x.u) === persona(c.u) && x.e === 'l' && !x.vi).map(x => ({id: x.id, x: x.x.slice(0, 120), r: x.r})); }
  reporte(c, d) {
    return this.enFila(async () => {
      const t = Date.now(), x = recto(d.x, REPORTES.texto), L = await this.casos(), hoy = L.filter(y => t - y.at < DIA), uno = (v, re) => typeof v === 'string' && re.test(v) ? v : '';
      if (!/^(falla|dato|idea)$/.test(d.k) || d.foto && !(typeof d.foto === 'string' && d.foto.length <= REPORTES.foto && FOTO.test(d.foto))) throw new Aviso('datos'); if (x.length < 10) throw new Aviso('corto');
      if (hoy.filter(y => persona(y.u) === persona(c.u)).length >= REPORTES.dia) throw new Aviso('reportes', 429); if (hoy.length >= REPORTES.todos || L.length >= REPORTES.guardados) throw new Aviso('reportesT', 429);
      const id = alAzar(10), igual = L.find(y => y.e !== 'l' && y.k === d.k && mismoCaso(y.x, x));
      const y = {id, g: igual?.g || id, k: d.k, x, c: campeon(d.c), w: uno(d.w, /^[a-z]{1,12}$/), v: uno(d.v, /^\w{1,12}$/), a: uno(d.a, /^[\d.]{1,6}$/), nv: uno(d.n, /^[A-Za-z]{2,10} \d{0,4}, [A-Za-z]{2,10}$/), fp: uno(d.fp, /^[a-z\d ,]{1,90}$/), f: d.foto ? 1 : 0, u: c.u, at: t, e: igual?.e || 'n', ea: t, r: ''};
      await this.s.put({['k:' + id]: y, ...(d.foto ? {['K:' + id]: d.foto} : {})}); await this.programar(); return {ok: 1, id};
    });
  }
  /* los míos, para ver en qué van. Con «visto» deja de avisar los que ya quedaron */
  async misR(c, {visto}) {
    const l = (await this.casos()).filter(x => persona(x.u) === persona(c.u)); if (visto) { const n = l.filter(x => x.e === 'l' && !x.vi); n.forEach(x => x.vi = 1); await this.guardaR(n); }
    return {l: l.reverse().map(({id, k, x, w, e, r, at, f}) => ({id, k, x, w, e, r, at, f}))};
  }
  /* la captura la ve quien la mandó y quien cuida la página */
  async foto(c, {id}) { const x = await this.s.get('k:' + recto(id, 10)); if (!x || persona(x.u) !== persona(c.u) && !await this.cuida(c)) throw new Aviso('noexiste', 404); return {foto: await this.s.get('K:' + x.id) || ''}; }
  /* la lista completa: solo para quien cuida la página */
  todosR(c, d) {
    return this.enFila(async () => {
      if (!await this.cuida(c)) throw new Aviso('dueno', 403); const t = Date.now(), L = await this.casos(), x = L.find(y => y.id === d.id), G = x ? L.filter(y => y.g === x.g) : [];
      if (d.id && !x) throw new Aviso('noexiste', 404);
      if (x && /^[nel]$/.test(d.e)) { const r = d.e === 'l' ? recto(d.r, 200) : ''; for (const y of G) { if (y.e !== d.e || y.r !== r) { y.ea = t; delete y.vi; } y.e = d.e; y.r = r; } await this.guardaR(G); }
      if (x && d.junta) { const o = L.find(y => y.id === d.junta); if (!o || o.g === x.g) throw new Aviso('datos'); for (const y of G) { y.g = o.g; if (y.e !== o.e || y.r !== o.r) { y.ea = t; delete y.vi; } y.e = o.e; y.r = o.r; } await this.guardaR(G); }
      if (x && d.separa && G.length > 1) { const queda = G.filter(y => y !== x); if (x.g === x.id) { queda.forEach(y => y.g = queda[0].id); await this.guardaR(queda); } x.g = x.id; await this.guardaR([x]); }
      if (x && d.borra) await this.quitaR(G); const F = d.borra ? L.filter(y => !G.includes(y)) : L, J = new Map(); for (const u of new Set(F.map(y => y.u))) { const j = await this.s.get('j:' + u); if (j) J.set(u, j.n + '#' + j.t); }
      return {l: F.map(({u, vi, ...y}) => ({...y, q: J.get(u) || '', p: persona(u).slice(0, 8)}))};
    });
  }
  /* ---------- pedidos ---------- */
  async hacer(op, d, req) {
    if (op === 'fallo') return this.fallo(d, req.headers.get('x-ip') || '');
    if (op === 'usa') return this.usa(d, req.headers.get('x-ip') || '');
    if (op === 'anota' && req.headers.get('x-dentro')) return this.anota(d); // solo lo llama el historial, desde el mismo servidor
    if (op === 'entrar') return this.entrar(d, req.headers.get('x-ip') || '', req.headers.get('x-llave'));
    if (op === 'muda' || op === 'mudado') return this.muda(op, d, req.headers.get('x-ip') || '');
    if (op === 'invitacion') { const ip = 'i' + req.headers.get('x-ip'), t = Date.now(), v = this.puerta[ip] = (this.puerta[ip] || []).filter(x => t - x < 36e5); if (v.length >= 60) throw new Aviso('despacio', 429); v.push(t); const pa = await this.pase(d.inv); if (pa) { let lleno = 0; try { await this.cabe(pa); } catch { lleno = 1; } return {nom: pa.nom, pase: 1, lleno}; } const e = await this.porCodigo(d.inv); return {nom: e.nom, n: (await this.gente(e)).uno.length}; }
    const c = await this.yo(req.headers.get('x-llave'));
    if (op === 'yo') return this.cuenta(c);
    if (op === 'sugerir') return this.sugerir(d);
    if (op === 'donde') return this.donde(d);
    if (op === 'borrarme') return this.borrarme(c);
    if (op === 'celular') return this.celular(c, d);
    if (op === 'pases') return this.pases(c, d);
    if (op === 'fallos') return this.fallos(c, d);
    if (op === 'usos') return this.usos(c);
    if (op === 'respaldo') return this.respaldo(c, d);
    if (op === 'reporte') return this.reporte(c, d);
    if (op === 'reportes') return this.misR(c, d);
    if (op === 'casos') return this.todosR(c, d);
    if (op === 'foto') return this.foto(c, d);
    if (op === 'perfil' || op === 'minutos' || op === 'vivo') { const cola = Object.hasOwn(COLASQ, d.cola) ? d.cola : 'todas'; let u = c.u; if (d.cuenta) { const o = await this.s.get('c:' + recto(d.cuenta, 10)); if (!o || !o.eq.some(x => c.eq.includes(x))) throw new Aviso('noexiste', 404); u = o.u; } else if (d.id) u = await this.quien(d.reg, d.id); if (op === 'vivo') return this.vivo(u); const r = await this[op === 'perfil' ? 'leer' : 'minutos'](u, cola, [20, 40, 60].includes(d.n) ? d.n : 20); return op === 'perfil' && persona(u) !== persona(c.u) ? {...r, g: r.g.filter(m => !m.pv)} : r; } // las personalizadas solo las ve quien las jugó: Riot pide permiso para enseñarlas a otros
    if (op === 'camino') { c.cam = pasos(d.cam); await this.s.put('c:' + c.id, c); return {cam: c.cam}; }
    if (op === 'meta') { c.me = Array.isArray(d.me) && /^(mu|cs|kp|vi)$/.test(d.me[0]) && Number.isFinite(d.me[1]) ? [d.me[0], d.me[1]] : null; await this.s.put('c:' + c.id, c); return {me: c.me}; }
    if (op === 'crear') return this.crear(c, d);
    if (op === 'unirse') { const e = await this.porCodigo(d.inv); await this.sumar(e, c); return this.ver(c, e); }
    if (op === 'equipo') return this.ver(c, await this.mio(c, d.eq));
    if (op === 'review') return this.review(c, d);
    if (op === 'salir') { const e = await this.salir(c, d.eq, recto(d.quien, 10) || c.id); return e && e.mi.includes(c.id) ? this.ver(c, e) : {ok: 1}; }
    if (op === 'codigo') { const e = await this.mio(c, d.eq); this.dueno(c, e); await this.s.delete('i:' + e.cod); await this.borrado(['i:' + e.cod]); e.cod = alAzar(12); await this.s.put({['i:' + e.cod]: e.id, ['e:' + e.id]: e}); return {cod: e.cod}; }
    if (op === 'vivos') { const e = await this.mio(c, d.eq), l = await Promise.all((await this.gente(e)).uno.map(async id => { const m = await this.s.get('c:' + id); try { const v = m && (await this.vivo(m.u)).v, x = v?.p.find(z => z.yo); return x ? {id, c: x.c, q: v.q, ini: v.ini, g: v.g} : null; } catch { return null; } })); return {l: l.filter(Boolean)}; }
    if (op === 'nombre') { const e = await this.mio(c, d.eq), n = recto(d.nom, 24); this.dueno(c, e); if (n.length < 3) throw new Aviso('nombre'); e.nom = n; await this.s.put('e:' + e.id, e); return {nom: n}; }
    if (op === 'draft') return this.draft(c, d);
    if (op === 'bans') return this.bans(c, d);
    throw new Aviso('noexiste', 404);
  }
  async fetch(req) {
    try {
      const t = await req.text(); if (t.length > (LARGOS[new URL(req.url).pathname.slice(3)] || LARGO) && !req.headers.get('x-dentro')) throw new Aviso('datos', 413); let d; try { d = JSON.parse(t || '{}'); } catch { throw new Aviso('datos'); }
      return Response.json(await this.hacer(new URL(req.url).pathname.slice(3), d && typeof d === 'object' ? d : {}, req));
    } catch (x) { if (!(x instanceof Aviso)) { console.log('quinteto: ' + (x.stack || x.message)); await this.fallo({m: new URL(req.url).pathname.slice(3, 20) + ': ' + x.message, p: ['servidor']}, 'servidor').catch(() => {}); } return Response.json({error: x instanceof Aviso ? x.message : 'servidor', ...x.mas}, {status: x instanceof Aviso ? x.st : 500}); }
  }
  /* limpieza diaria: partidas de más de 45 días y jugadores buscados que no tienen cuenta y nadie ha visto en una semana */
  /* junta los nombres sueltos con los trozos: fuera los de hace más de un mes y, si aun así son demasiados, los más viejos */
  async juntar(t) {
    const I = new Map(), sueltos = [], T = await this.s.list({prefix: 'N:'}); for (const l of T.values()) for (const [c, ...d] of l) I.set(c, d);
    for (let ini; ;) { const l = await this.s.list({prefix: 'n:', limit: 1000, ...(ini ? {startAfter: ini} : {})}); for (const [k, x] of l) { ini = k; sueltos.push(k); I.set(k.slice(2), x); } if (l.size < 1000) break; }
    const L = [...I].filter(([, d]) => t - d[4] < NOMBRES_DIAS * DIA).sort((a, b) => b[1][4] - a[1][4]).slice(0, NOMBRES_MAX), sale = new Set(T.keys());
    for (let i = 0; i < L.length; i += TROZO) { const k = 'N:' + String(i / TROZO).padStart(4, '0'); sale.delete(k); await this.s.put(k, L.slice(i, i + TROZO).map(([c, d]) => [c, ...d])); }
    return [...sale, ...sueltos]; // esto ya sobra: se borra después de haber guardado los trozos
  }
  async programar() { if (!await this.s.getAlarm()) await this.s.setAlarm(Date.now() + DIA); }
  async alarm() {
    const t = Date.now(), con = new Set([...(await this.s.list({prefix: 'c:'})).values()].map(c => c.u)), fuera = []; this.puerta = {};
    for (const [k, j] of await this.s.list({prefix: 'j:'})) if (!con.has(k.slice(2)) && t - Math.max(0, ...Object.values(j.ids).map(x => x.at)) > 7 * DIA) fuera.push(k);
    for (const [k, x] of await this.s.list({prefix: 'u:'})) if (t - x.at > 6e5) fuera.push(k);
    for (const prefix of ['r:', 'w:']) for (const [k, r] of await this.s.list({prefix})) if (t - r[1] > 7 * DIA) fuera.push(k);
    for (const [k, x] of await this.s.list({prefix: 'f:'})) if (t - x.at > FALLOS.dias * DIA) fuera.push(k);
    for (const k of (await this.s.list({prefix: 's:'})).keys()) if (t - Date.parse(k.slice(2)) > USO.dias * DIA) fuera.push(k);
    for (const [k, x] of await this.s.list({prefix: 'x:'})) if (t - x > (RESPALDO.dias + 2) * DIA) fuera.push(k);
    for (const x of await this.casos()) if (x.e === 'l' ? t - x.ea > REPORTES.cerrado * DIA : t - x.at > REPORTES.dias * DIA) fuera.push('k:' + x.id, 'K:' + x.id);
    fuera.push(...await this.juntar(t));
    for (const prefix of ['m:', 't:']) for (let ini; ;) { const l = await this.s.list({prefix, limit: 400, ...(ini ? {startAfter: ini} : {})}); for (const [k, m] of l) { ini = k; if (t - m.at > 45 * DIA) fuera.push(k); } if (l.size < 400) break; }
    for (let i = 0; i < fuera.length; i += 120) await this.s.delete(fuera.slice(i, i + 120)); this.nom = null;
    await this.s.setAlarm(t + DIA);
  }
}
/* la puerta: solo desde la página publicada, con POST y tamaño corto */
async function puertaQ(req, env, h) {
  const H = {...h, 'access-control-allow-headers': 'content-type,x-llave', 'access-control-allow-methods': 'POST', 'access-control-max-age': '86400'};
  if (req.method === 'OPTIONS') return new Response(null, {status: 204, headers: H});
  if (req.method !== 'POST') return new Response(null, {status: 405, headers: H});
  if (+req.headers.get('content-length') > (LARGOS[new URL(req.url).pathname.slice(3)] || LARGO)) return Response.json({error: 'datos'}, {status: 413, headers: H});
  try {
    const r = await env.QUINTETO.get(env.QUINTETO.idFromName('prueba')).fetch(new Request('https://q' + new URL(req.url).pathname, {method: 'POST', body: await req.text(), headers: {'x-ip': req.headers.get('cf-connecting-ip') || '', 'x-llave': req.headers.get('x-llave') || ''}}));
    return new Response(r.body, {status: r.status, headers: {...H, 'content-type': 'application/json; charset=utf-8'}});
  } catch (x) { console.log(x.message); return Response.json({error: 'servidor'}, {status: 503, headers: H}); }
}
/* ---------- control de LoL desde el celular ---------- */
// Une la app de una PC con los celulares que esa persona conectó. Solo pasa mensajes de un lado al otro: van cifrados con una clave que viaja en el código QR y nunca llega aquí, así que el servidor no puede leerlos ni inventar una orden.
// Guarda la huella de la llave de la PC, la de cada celular (tres como máximo) y la fecha del último uso. A los 30 días sin usarse se borra todo.
// El aviso con la pantalla apagada: la PC manda el mensaje ya cifrado para el celular y aquí solo se firma y se entrega a quien lleva las notificaciones de ese teléfono. La dirección no se guarda.
const TIMBRES = /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.push\.apple\.com|[a-z0-9-]+\.notify\.windows\.com)$/, b64u = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), de64u = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt());
const CEL = {tel: 3, avisos: 12, codigo: 3e5, dias: 30, largo: 262144, ritmo: 80};
export class Enlace {
  constructor(estado, env) { this.env = env || {}; this.av = [0, 0]; this.si = [0, 0]; this.esp = new Map(); this.e = estado; this.s = estado.storage; this.v = new Map(); try { estado.setWebSocketAutoResponse(new WebSocketRequestResponsePair('p', 'P')); } catch {} }
  vivos(l, menos) { return this.e.getWebSockets(l).filter(w => w !== menos && w.readyState === 1); }
  di(l, x, menos) { const t = JSON.stringify(x); for (const w of this.vivos(l, menos)) try { w.send(t); } catch {} }
  avisa(menos) { this.di('pc', {ev: 'tel', n: this.vivos('tel', menos).length}, menos); this.di('tel', {ev: 'pc', on: this.vivos('pc', menos).length > 0}, menos); }
  async fetch(req) {
    const ruta = new URL(req.url).pathname, t = Date.now();
    if (ruta === '/nueva') { await this.s.put('d', {h: (await req.json()).h, tel: [], cod: null, at: t}); await this.s.setAlarm(t + CEL.dias * DIA); return Response.json({ok: 1}); }
    // tocó el aviso de partida encontrada: se le pasa a la PC el permiso de un solo uso que ella misma puso en el aviso cifrado. Solo la PC sabe si vale, y es ella la que acepta
    if (ruta === '/si') {
      if (t - this.si[0] > 6e4) this.si = [t, 0]; if (++this.si[1] > CEL.avisos) return Response.json({estado: 'despacio'}); if (!this.vivos('pc').length) return Response.json({estado: 'sin-pc'});
      const {v} = await req.json(), i = alAzar(12), r = new Promise(f => { this.esp.set(i, f); setTimeout(() => f('sin-pc'), 5e3); }); this.di('pc', {ev: 'si', v, i}); const e = await r; this.esp.delete(i); return Response.json({estado: e});
    }
    if (ruta === '/fuera') { await this.fuera(); return Response.json({ok: 1}); }
    // primero las huellas: desde que se lee lo guardado hasta que se escribe no se espera nada más, o un código serviría dos veces
    const [tipo, k = ''] = (req.headers.get('x-ficha') || '').split('.'), h = await huella(k), llave = alAzar(40), hl = await huella(llave), d = await this.s.get('d'), par = new WebSocketPair(), [a, b] = [par[0], par[1]];
    const sale = () => new Response(null, {status: 101, webSocket: a, headers: {'sec-websocket-protocol': 'quinteto'}}); let lado = '', da = '', mia = h;
    if (d && k.length >= 20) {
      if (tipo === 'pc' && h === d.h) lado = 'pc';
      else if (tipo === 'tel' && d.tel.includes(h)) lado = 'tel';
      else if (tipo === 'cod' && d.cod && d.cod.h === h && t - d.cod.at < CEL.codigo) { lado = 'tel'; da = llave; mia = hl; d.tel = [...d.tel, hl].slice(-CEL.tel); d.cod = null; }
    }
    if (!lado) { b.accept(); b.close(4004, 'fuera'); return sale(); }
    if (da || t - d.at > DIA) { d.at = t; await this.s.put('d', d); }
    this.e.acceptWebSocket(b, [lado]); b.serializeAttachment({l: lado, h: mia});
    // la PC es una sola; los celulares que ya no están en la lista, y las conexiones viejas del mismo, se cierran
    for (const w of this.vivos(lado, b)) { const x = w.deserializeAttachment(); if (lado === 'pc' || x.h === mia || !d.tel.includes(x.h)) w.close(lado === 'pc' || x.h === mia ? 4001 : 4004, 'otra'); }
    if (da) b.send(JSON.stringify({ev: 'llave', k: da}));
    this.avisa(); return sale();
  }
  async webSocketMessage(w, m) {
    const x = w.deserializeAttachment(), t = Date.now(), v = this.v.get(w) || [t, 0]; if (t - v[0] > 1e4) { v[0] = t; v[1] = 0; } this.v.set(w, v);
    if (++v[1] > CEL.ritmo || (m.length ?? m.byteLength) > CEL.largo) return w.close(4008, 'despacio');
    if (typeof m !== 'string') { for (const o of this.vivos(x.l === 'pc' ? 'tel' : 'pc')) try { o.send(m); } catch {} return; }
    let j; try { j = JSON.parse(m); } catch { return; }
    if (x.l === 'tel') { if (j?.op === 'timbre') w.send(JSON.stringify({ev: 'timbre', k: (await this.firma()).k})); return; }
    if (j?.op === 'aviso') { const cod = await this.entrega(j).catch(e => { console.log('aviso: ' + e.message); return 0; }); try { w.send(JSON.stringify({ev: 'aviso', u: String(j.u).slice(0, 1000), cod})); } catch {} return; }
    if (x.l === 'pc' && j?.op === 'si') return this.esp.get(j.i)?.(['ok', 'tarde'].includes(j.e) ? j.e : 'error');
    // aceptar un código nuevo durante cinco minutos
    if (x.l !== 'pc' || j?.op !== 'codigo' || !/^[a-f0-9]{64}$/.test(j.h)) return;
    const d = await this.s.get('d'); if (!d) return; d.cod = {h: j.h, at: t}; await this.s.put('d', d); w.send(JSON.stringify({ev: 'codigo'}));
  }
  /* la clave con que esta sala firma sus avisos. Se hace la primera vez que un celular la pide y se borra con la sala */
  async firma() {
    let f = await this.s.get('f'); if (!f) { const p = await crypto.subtle.generateKey({name: 'ECDSA', namedCurve: 'P-256'}, true, ['sign', 'verify']), n = {k: b64u(await crypto.subtle.exportKey('raw', p.publicKey)), j: await crypto.subtle.exportKey('jwk', p.privateKey)}; f = await this.s.get('f'); if (!f && await this.s.get('d')) await this.s.put('f', f = n); }
    return f || {k: ''};
  }
  async entrega(j) {
    const t = Date.now(); if (t - this.av[0] > 6e4) this.av = [t, 0]; if (++this.av[1] > CEL.avisos) return 429;
    let u; try { u = new URL(j.u); } catch { return 400; } if (u.origin !== this.env.TIMBRE && (u.protocol !== 'https:' || u.port || u.username || u.password || !TIMBRES.test(u.hostname))) return 400;
    if (typeof j.b !== 'string' || !/^[\w-]{140,1200}$/.test(j.b)) return 400; const f = await this.firma(); if (!f.j) return 0;
    const te = x => new TextEncoder().encode(x), c = b64u(te('{"typ":"JWT","alg":"ES256"}')) + '.' + b64u(te(JSON.stringify({aud: u.origin, exp: Math.floor(t / 1e3) + 3600, sub: 'https://quinteto.app'})));
    const s = await crypto.subtle.sign({name: 'ECDSA', hash: 'SHA-256'}, await crypto.subtle.importKey('jwk', f.j, {name: 'ECDSA', namedCurve: 'P-256'}, false, ['sign']), te(c));
    const r = await fetch(u.href, {method: 'POST', redirect: 'manual', signal: AbortSignal.timeout(8e3), headers: {authorization: 'vapid t=' + c + '.' + b64u(s) + ', k=' + f.k, 'content-type': 'application/octet-stream', 'content-encoding': 'aes128gcm', ttl: String(Math.min(30, Math.max(5, j.ttl | 0))), urgency: 'high'}, body: de64u(j.b)});
    return r.status;
  }
  webSocketClose(w, c) { this.v.delete(w); try { w.close(c === 1005 || c === 1006 ? 1000 : c); } catch {} this.avisa(w); }
  webSocketError(w) { this.v.delete(w); this.avisa(w); }
  async fuera() { for (const w of this.vivos()) w.close(4004, 'fuera'); await this.s.deleteAlarm(); await this.s.deleteAll(); }
  async alarm() { const d = await this.s.get('d'), t = Date.now(); if (d && (t - d.at < CEL.dias * DIA || this.vivos().length)) return this.s.setAlarm(Math.max(t + DIA, d.at + CEL.dias * DIA)); await this.fuera(); }
}
/* la puerta: solo conexiones de la página publicada. La ficha viaja en el protocolo y no en la dirección, para que no quede en ningún registro */
async function puertaCel(req, env, sala) {
  const o = req.headers.get('origin'), [p, ficha = ''] = (req.headers.get('sec-websocket-protocol') || '').split(',').map(x => x.trim());
  if (req.headers.get('upgrade') !== 'websocket') return new Response(null, {status: 426}); if (o !== env.SITIO && !SITIOS.includes(o) || p !== 'quinteto' || !/^(pc|tel|cod)\.[A-Za-z0-9]{20,60}$/.test(ficha)) return new Response(null, {status: 403});
  try { return await env.ENLACE.get(env.ENLACE.idFromName(sala)).fetch(new Request('https://e/ws', {headers: {upgrade: 'websocket', 'x-ficha': ficha}})); } catch (x) { console.log('enlace: ' + x.message); return new Response(null, {status: 503}); }
}
async function siCel(req, env, sala, h) {
  if (req.method !== 'POST') return new Response(null, {status: 405, headers: h}); if (![env.SITIO, ...SITIOS].includes(req.headers.get('origin'))) return new Response(null, {status: 403, headers: h});
  const v = (await req.text()).slice(0, 80); if (!/^[A-Za-z0-9]{40}$/.test(v)) return new Response(null, {status: 400, headers: h});
  try { const r = await env.ENLACE.get(env.ENLACE.idFromName(sala)).fetch(new Request('https://e/si', {method: 'POST', body: JSON.stringify({v})})); return new Response(r.body, {headers: {...h, 'content-type': 'application/json'}}); } catch (x) { console.log('enlace: ' + x.message); return new Response(null, {status: 503, headers: h}); }
}
// Servidor del historial (Cloudflare Workers). Le pregunta a Riot por las partidas nuevas del equipo cuando alguien abre la página.
// La clave vive solo aquí, en el secreto RIOT_API_KEY. Solo consulta las cuentas de CUENTAS. Los nombres de los demás en las partidas recientes se quedan aquí: nunca se publican en el repositorio.
// Este archivo no se despliega: herramientas/armar-servidor.mjs lo une con js/ en worker.js.
const SITIO = 'https://drvolibear.github.io', SITIOS = [SITIO, 'https://quinteto.app'], DATOS = 'https://raw.githubusercontent.com/DrVolibear/centro-flex-lan/datos/', PUBLICADO = DATOS + 'partidas.json';
const ESPERA = 45e3, RONDA = 10 * 6e4, LOTE = 12; // entre consultas a Riot, vuelta sin visitas y partidas por vuelta
const dormir = ms => new Promise(s => setTimeout(s, ms)), nombre = c => NOMBRES[String(c).toLowerCase()] || c;
class Riot extends Error { constructor(st, seg, dice = '') { super('Riot HTTP ' + st + (dice && ': ' + dice)); this.st = st; this.seg = seg; } }

/* lo que se ve de cada uno en la partida: campeón, K/D/A, nombre, etiqueta, hechizos, runas, racha de bajas y primera sangre */
const quienes = (m, at, d) => ({at, d, x: m.info.participants.map(x => { const e = x.perks?.styles || []; return [nombre(x.championName), [x.kills, x.deaths, x.assists].join('/'), recto(x.riotIdGameName || '', 16), recto(x.riotIdTagline || '', 5), x.summoner1Id || 0, x.summoner2Id || 0, e[0]?.selections?.[0]?.perk || 0, e[1]?.style || 0, x.largestMultiKill || 0, x.firstBloodKill ? 1 : 0]; })});
/* las cuentas del equipo salen de la base compartida, donde el equipo las edita; si no responde, se sigue con las que había */
let plAt = 0;
async function alDiaPlantel(env) { if (Date.now() - plAt < 6e4) return; const l = await trae(env.PLANTEL); if (l) { ponCuentas(cuentas(l)); plAt = Date.now(); } }
const FABRICA = new Set(DE_FABRICA.flatMap(x => x.c));
/* una sola copia para todos: por eso muchas visitas a la vez hacen una sola consulta */
export class Historial {
  constructor(estado, env) {
    this.s = estado.storage; this.env = env; this.va = null;
    estado.blockConcurrencyWhile(async () => { this.e = {rev: 0, ult: 0, bloq: 0, aviso: '', quien: {}, g: {}, vistos: [], cola: [], tl: [], base: 0, rk: {}, pp: [], pl: [], cta: {}, nx: {}, nq: [], cam: {}, no: {}, ma: {}, sp: null, ...await this.s.get('e')}; if (this.e.aviso === 'clave') this.e.bloq = this.e.ult = 0; }); // al cambiar la clave se prueba enseguida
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
      await alDiaPlantel(this.env); const hay = new Map(CUENTAS.map(([p, n, t]) => [n + '#' + t, p]));
      if (plAt) { for (const k of Object.keys(e.quien)) if (!hay.has(k)) { delete e.quien[k]; e.rev++; } else e.quien[k][1] = hay.get(k); for (const m of [e.no, e.cam, e.ma]) for (const k of Object.keys(m)) if (!hay.has(k)) delete m[k]; }
      for (const [p, n, t] of CUENTAS) if (!e.quien[n + '#' + t] && !(Date.now() - e.no[n + '#' + t] < 36e5)) try { e.quien[n + '#' + t] = [(await this.pedir(`/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(n)}/${encodeURIComponent(t)}`)).puuid, p]; delete e.no[n + '#' + t]; e.rev++; } catch (x) { if (x.st !== 404) throw x; e.no[n + '#' + t] = Date.now(); e.rev++; console.log('cuenta no encontrada'); }
      const ids = new Set();
      for (const [k, [u]] of Object.entries(e.quien)) try { for (const i of await this.pedir(`/lol/match/v5/matches/by-puuid/${u}/ids?start=0&count=20`)) ids.add(i); } catch (x) { if (x.st !== 400) throw x; delete e.quien[k]; } // 400: con otra clave cambian los identificadores
      const ya = new Set([...e.vistos, ...e.cola, ...Object.values(e.g).map(g => g.m)]);
      e.nq = [...ids].filter(i => !e.nx[i]).sort((a, b) => b.split('_')[1] - a.split('_')[1]);
      e.cola = [...e.cola, ...[...ids].filter(i => !ya.has(i))].sort((a, b) => b.split('_')[1] - a.split('_')[1]).slice(0, 150);
      await this.partidas();
      await this.rangos(); await this.campeones(); await this.maestria(); await this.caos();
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
  /* las cuentas que agregó el equipo no están en la lectura diaria: sus campeones de clasificatoria se le piden a OP.GG una vez al día, de a una por vuelta */
  async campeones() {
    const e = this.e, k = Object.keys(e.quien).find(k => !FABRICA.has(k) && !(Date.now() - (e.cam[k]?.at || 0) < (e.cam[k]?.c ? 864e5 : 18e5))); if (!k) return;
    try {
      const [name, args] = pidePerfil(...k.split('#')), r = await fetch(this.env.OPGG || 'https://mcp-api.op.gg/mcp', {method: 'POST', signal: AbortSignal.timeout(12e3), headers: {'content-type': 'application/json', accept: 'application/json, text/event-stream'}, body: JSON.stringify({jsonrpc: '2.0', id: 1, method: 'tools/call', params: {name, arguments: args}})});
      if (!r.ok) throw Error('HTTP ' + r.status); const x = perfilOP(await r.text()); e.cam[k] = {at: Date.now(), ...x}; e.rev++;
    } catch (x) { e.cam[k] = {...e.cam[k], at: Date.now() - (e.cam[k]?.c ? 864e5 - 18e5 : 0)}; console.log('campeones: ' + x.message); }
  }
  /* maestría de cada cuenta del equipo: una vez al día, de a dos por vuelta. De paso, una vez al día, si la clave deja ver partidas en vivo (404: sí deja, pero no está jugando) */
  async maestria() {
    const e = this.e, t = Date.now(), Q = Object.entries(e.quien);
    for (const [k, [u]] of Q.filter(([k]) => !(t - (e.ma[k]?.at || 0) < 864e5)).slice(0, 2)) try { const l = maestrias(await this.pedir('/lol/champion-mastery/v4/champion-masteries/by-puuid/' + u, 'la1')).slice(0, 80); if (JSON.stringify(l) !== JSON.stringify(e.ma[k]?.l)) e.rev++; e.ma[k] = {at: t, l}; e.maMal = ''; }
      catch (x) { if (x.st === 429) return; e.ma[k] = {...e.ma[k], at: t - 864e5 + 18e5}; e.maMal = x.st ? x.message : 'sin respuesta'; console.log('maestría: ' + x.message); }
    if (Q.length && !(t - (e.sp?.[0] || 0) < 864e5)) try { await this.pedir('/lol/spectator/v5/active-games/by-summoner/' + Q[0][1][0], 'la1'); e.sp = [t, 'sí']; } catch (x) { if (x.st !== 429) e.sp = [t, x.st === 404 ? 'sí' : x.st ? x.message : 'sin respuesta']; }
  }
  /* cuáles cuentas del equipo están en partida ahora. No se guarda: queda en memoria un minuto y medio para todas las visitas */
  async vivos() {
    const e = this.e, l = [], t = Date.now(); let mal = 0;
    await Promise.all(Object.entries(e.quien).map(async ([k, [u, p]]) => { try { const v = partidaViva(await this.pedir('/lol/spectator/v5/active-games/by-summoner/' + u, 'la1'), u), x = v?.p.find(z => z.yo); if (x) l.push({k, p, c: x.c, q: v.q, ini: v.ini, g: v.g}); } catch (x) { if (x.st !== 404) mal++; } }));
    return {v: 1, at: t, l, mal};
  }
  /* una vez por semana: si Riot entrega las partidas de ARAM: Caos y si vienen con sus aumentos. Se pregunta por el equipo y, de control, por quienes salieron en su último ARAM. Va en pasos de pocas consultas, uno por vuelta, por el tope de Cloudflare. Solo se guardan cantidades, nada de quién juega */
  async caos() {
    const e = this.e, t = Date.now(), C = e.cp?.v === 3 ? e.cp : null, mios = Object.values(e.quien).map(x => x[0]); if (!mios.length || C?.fin && t - C.at < 7 * 864e5 || C?.sig > t) return;
    const c = !C || C.fin ? {v: 3, paso: 0, n: 0, aram: 0} : C, ids = (u, q, n) => this.pedir(`/lol/match/v5/matches/by-puuid/${u}/ids?queue=${q}&start=0&count=${n}`), ult = l => [...l].sort((a, b) => b.split('_')[1] - a.split('_')[1])[0], ver = i => this.pedir('/lol/match/v5/matches/' + i), otros = async () => (await ver(c.ar)).metadata.participants.filter(u => !mios.includes(u)), acaba = () => { delete c.ar; delete c.ca; delete c.sig; c.fin = 1; c.at = t; };
    e.cp = c;
    try {
      if (c.paso === 0) { const l = new Set(); for (const u of mios) for (const i of await ids(u, 2400, 100)) l.add(i); c.n = l.size; if (l.size) c.ca = ult(l); c.paso = l.size ? 4 : 1; }
      else if (c.paso === 1) { const l = new Set(); for (const u of mios) for (const i of await ids(u, 450, 100)) l.add(i); c.aram = l.size; if (l.size) { c.ar = ult(l); c.paso = 2; } else acaba(); }
      else if (c.paso === 2) { const o = (await otros()).slice(0, 9), l = new Set(); c.otros = o.length; c.con = 0; for (const u of o) { const x = await ids(u, 2400, 20); c.con += +!!x.length; x.forEach(i => l.add(i)); } if (l.size) { c.ca = ult(l); c.paso = 4; } else c.paso = 3; }
      else if (c.paso === 3) { const o = (await otros()).slice(0, 2), l = new Set(); for (const q of [2401, 2403, 2405, 2450, 3240, 3270, 3280]) for (const u of o) for (const i of await ids(u, q, 5)) { l.add(i); (c.cola ||= {})[q] = (c.cola[q] || 0) + 1; } if (l.size) { c.ca = ult(l); c.paso = 4; } else acaba(); }
      else { const {info: i} = await ver(c.ca), A = i.participants.map(x => Object.keys(x).filter(k => /^playerAugment\d+$/.test(k)).map(k => x[k]).filter(Boolean)); Object.assign(c, {q: i.queueId, modo: i.gameMode, ver: i.gameVersion, dia: i.gameCreation, j: i.participants.length, au: A.filter(x => x.length).length, ej: A.flat().slice(0, 12)}); acaba(); }
      delete c.mal;
    } catch (x) { if (x.st === 429) throw x; c.sig = t + 6e5; c.mal = String(x.message).slice(0, 80); console.log('caos: ' + x.message); }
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
        const [at, g] = convertir(m, P, nombre); e.g[at] = g; e.nx[id] = quienes(m, at, g.d); this.avisa(m); nuevas++; fuera();
        e.cta[at] = Object.entries(e.quien).map(([k, [u]]) => [k, m.info.participants.find(x => x.puuid === u)]).filter(x => x[1]).map(([k, x]) => [k, x.win ? 1 : 0]);
        if (esEquipo(abrir(at, g))) e.tl.push({id, at, n: 0, l: m.info.participants.map((x, n) => [x.teamId, x.teamPosition, x.participantId || n + 1])});
      } catch (x) { if (x.st === 404 || !x.st && x.name !== 'TimeoutError' && !(x instanceof TypeError)) { e.vistos.push(id); e.cola = e.cola.filter(y => y !== id); console.log(id + ': ' + x.message); } else falla = x; }
    }));
    if (nuevas) { const R = recortar(e.g); for (const [at, g] of Object.entries(e.g)) if (!R[at]) e.vistos.push(g.m); e.g = R; for (const at of Object.keys(e.cta)) if (!R[at]) delete e.cta[at]; this.unirPL(); e.rev++; }
    e.vistos = [...new Set(e.vistos)].sort((a, b) => b.split('_')[1] - a.split('_')[1]).slice(0, 600);
    if (falla) throw falla;
  }
  /* los jugadores de cada partida leída se pueden sugerir al buscar */
  avisa(m) { const Q = this.env.QUINTETO; if (Q) Q.get(Q.idFromName('prueba')).fetch(new Request('https://q/q/anota', {method: 'POST', headers: {'x-dentro': '1'}, body: JSON.stringify({l: [m.info.participants.map(({riotIdGameName, riotIdTagline, profileIcon, summonerLevel}) => ({riotIdGameName, riotIdTagline, profileIcon, summonerLevel}))]})})).catch(x => console.log('sugerencias: ' + x.message)); }
  /* nombres, hechizos y runas de las partidas recientes leídas antes de que se guardaran; de a poco para no gastar el límite de la clave */
  async nombres() {
    const e = this.e, lote = e.nq.filter(i => !e.nx[i]).slice(0, 3); let n = 0;
    try { await Promise.all(lote.map(async id => { try { const m = await this.pedir('/lol/match/v5/matches/' + id); e.nx[id] = m.info?.participants?.length === 10 ? (this.avisa(m), quienes(m, ...(([at, g]) => [at, g.d])(convertir(m, {}, nombre)))) : {at: 0, d: 0, x: []}; n++; } catch (x) { if (x.st === 429 || !x.st) throw x; e.nx[id] = {at: 0, d: 0, x: []}; } })); }
    catch (x) { e.bloq = Date.now() + Math.min(600, x.seg || 60) * 1000; console.log('nombres: ' + x.message); }
    e.nq = e.nq.filter(i => !e.nx[i]); e.nx = Object.fromEntries(Object.entries(e.nx).sort((a, b) => b[0].split('_')[1] - a[0].split('_')[1]).slice(0, 260)); if (n) e.rev++; await this.guardar();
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
  async programar() { const e = this.e, p = e.cola.length || e.tl.length; const q = !p && e.nq.length; await this.s.setAlarm(Math.max(Date.now() + (p ? 1500 : q ? 15e3 : RONDA), p || q ? e.bloq + 500 : 0)); }
  turno(f) { return this.va ??= f().finally(async () => { this.va = null; await this.programar(); }); }
  async alarm() {
    if (Date.now() < this.e.bloq) return this.programar();
    await this.turno(() => this.e.tl.length ? this.minutos() : this.e.cola.length ? this.cuidar(() => this.partidas()) : this.e.nq.length && Date.now() - this.e.ult < RONDA ? this.nombres() : this.leer());
  }
  async fetch(req) {
    const t = Date.now();
    if (new URL(req.url).pathname === '/vivos') { if (!(t - (this.vv?.at || 0) < 9e4)) this.vv = {at: t, r: t < this.e.bloq ? Promise.resolve({v: 1, at: t, l: [], mal: 1}) : this.vivos()}; return Response.json(await this.vv.r); }
    if (this.va || t - this.e.ult > ESPERA && t > this.e.bloq) await Promise.race([this.va || this.turno(() => this.leer()), dormir(9000)]).catch(x => console.log(x.message));
    const e = this.e, igual = new URL(req.url).searchParams.get('rev') === String(e.rev);
    return Response.json({v: 1, de: 'riot', rev: e.rev, at: e.ult, aviso: e.aviso, causa: e.causa || '', faltan: e.cola.length, ...(igual ? {igual: 1} : {g: e.g, pl: e.pl, pld: e.pld || 0, nx: Object.values(e.nx).filter(x => x.at), cam: e.cam, ma: Object.fromEntries(Object.entries(e.ma).filter(([, x]) => x.l).map(([k, x]) => [k, x.l])), ct: {si: Object.keys(e.quien), no: Object.keys(e.no)}}), plMal: e.plMal || '', maMal: e.maMal || '', enVivo: e.sp?.[1] || '', caos: e.cp ? {...e.cp, ar: undefined, ca: undefined} : null});
  }
}
export default {
  async fetch(req, env) {
    const h = {'access-control-allow-origin': env.SITIO || (SITIOS.includes(req.headers.get('origin')) ? req.headers.get('origin') : SITIO), vary: 'origin', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff'}, u = new URL(req.url);
    if (u.pathname.startsWith('/q/')) return puertaQ(req, env, h);
    const cel = u.pathname.match(/^\/cel\/([a-z0-9]{20})$/); if (cel) return puertaCel(req, env, cel[1]);
    const si = u.pathname.match(/^\/cel\/([a-z0-9]{20})\/si$/); if (si) return siCel(req, env, si[1], h);
    if (req.method !== 'GET') return new Response(null, {status: 405, headers: h});
    if (u.pathname === '/') return new Response('Servidor de Quinteto: funcionando. Versión 20261229e.', {headers: h});
    // los datos de cada día, por quinteto.app: nadie los baja de GitHub. Si el robot no contesta, la página usa su copia
    const dia = u.pathname.match(/^\/vivo\/((?:partidas|builds|caos|arena|tier|tft)\.json)$/);
    if (dia) try { const r = await fetch(DATOS + dia[1], {cf: {cacheTtl: 300, cacheEverything: true}, signal: AbortSignal.timeout(9e3)}); if (!r.ok) throw Error('datos HTTP ' + r.status); const et = (r.headers.get('etag') || '').replace(/^W\//, ''), c = {...h, 'cache-control': 'public, max-age=300', ...(et && {etag: 'W/' + et})}; if (et && (req.headers.get('if-none-match') || '').includes(et)) { r.body?.cancel(); return new Response(null, {status: 304, headers: c}); } /* si no cambió, no se manda otra vez */ return new Response(r.body, {headers: {...c, 'content-type': 'application/json; charset=utf-8'}}); } catch (x) { console.log(x.message); return new Response(null, {status: 502, headers: h}); }
    if (u.pathname !== '/partidas' && u.pathname !== '/vivos') return new Response(null, {status: 404, headers: h});
    try { const r = await env.HISTORIAL.get(env.HISTORIAL.idFromName('equipo')).fetch(req); return new Response(r.body, {status: r.status, headers: {...h, 'content-type': 'application/json; charset=utf-8'}}); }
    catch (x) { console.log(x.message); return Response.json({v: 1, aviso: 'servidor'}, {status: 503, headers: h}); }
  },
};
