// Historial de partidas de OP.GG. Lógica pura: la usan la página y herramientas/leer-partidas.mjs.
// los renueva sola la tarea .github/workflows/datos.yml. En quinteto.app los entrega su propio servidor
export const VIVO = globalThis.location?.hostname === 'quinteto.app' ? '/vivo/' : 'https://raw.githubusercontent.com/DrVolibear/centro-flex-lan/datos/';
/* index.html pide algunos datos antes de que llegue el programa; aquí se usa esa respuesta, una sola vez. Si falló, se pide como siempre */
export const pide1 = (u, op) => { const P = globalThis.__pre, p = P?.[u]; if (!p) return fetch(u, op); delete P[u]; return p.catch(() => fetch(u, op)); };
export async function leerVivo(archivo, sirve) {
  try { const r = await pide1(VIVO + archivo, {cache: 'no-cache', signal: AbortSignal.timeout(8000)}); if (!r.ok) throw Error(r.status); const j = await r.json(); if (!sirve(j)) throw Error('incompleto'); return j; }
  catch { const r = await fetch('datos/' + archivo, {cache: 'no-cache', signal: AbortSignal.timeout(20000)}); if (!r.ok) throw Error(r.status); return r.json(); }
}
export const CUENTAS = [['W', 'WeedmanCR', '4545'], ['T', 'THE C A N C E R', 'seak'], ['T', 'Duck Chuzz', 'PATOS'], ['K', 'FL Kervö', 'FEAR'], ['I', 'FL Îtry', 'FEAR'], ['R', 'Ruî', 'sago'], ['M', 'Maximus', '2304']];
export const TOPE = 40; // partidas que se guardan por jugador
const QUIEN = {};
/* cambia las cuentas que se leen; las letras de antes se conservan para las partidas viejas */
export const ponCuentas = l => { CUENTAS.splice(0, CUENTAS.length, ...l); for (const [p, n, t] of l) QUIEN[n + '#' + t] = p; };
ponCuentas([...CUENTAS]);
export const dueno = (n, t) => QUIEN[n + '#' + t] || '';
const CAMPOS = ['data.game_detail.{created_at,game_length_second,game_type,id}', 'data.game_detail.teams[].key',
  'data.game_detail.teams[].game_stat.{baron_kill,dragon_kill,gold_earned,horde_kill,inhibitor_kill,is_win,rift_herald_kill,tower_kill}',
  'data.game_detail.teams[].participants[].{champion_name,position,items[]}', 'data.game_detail.teams[].participants[].summoner.{game_name,tagline}',
  'data.game_detail.teams[].participants[].stats.{assist,champion_level,death,gold_earned,kill,minion_kill,neutral_minion_kill,op_score,op_score_rank,result,total_damage_dealt_to_champions,total_damage_taken,vision_wards_bought_in_game,ward_place}'];
// OP.GG repite la misma respuesta un buen rato si se pide igual: el límite cambia cada 5 minutos para ver lo recién jugado
export const cuantas = (t = Date.now()) => 15 + Math.floor(t / 3e5) % 6;
export const pideLista = (n, t) => ['lol_list_summoner_matches', {game_name: n, tag_line: t, region: 'LAN', limit: cuantas(), desired_output_fields: ['data.game_history']}];
export const pideDetalle = (id, at) => ['lol_get_summoner_game_detail', {region: 'LAN', game_id: id, created_at: new Date(at).toISOString().replace('.000', ''), desired_output_fields: CAMPOS}];

/* OP.GG responde con texto del tipo Clase("a",1,[…]) y, arriba, los campos de cada clase */
export function texto(crudo) { const j = JSON.parse(crudo.replace(/^[^{]*?data: /, '')); if (j.error || j.result?.isError) throw Error('OP.GG: ' + (j.error?.message || j.result?.content?.[0]?.text || '').slice(0, 120)); return j.result.content[0].text; }
export function objeto(t) {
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
export const indice = t => (objeto(t).data.game_history || []).map(g => ({id: g.id, at: Date.parse(g.created_at), q: g.game_type}));

const LIN = {TOP: 0, JUNGLE: 1, MID: 2, MIDDLE: 2, ADC: 3, BOTTOM: 3, SUPPORT: 4, UTILITY: 4}, n0 = x => +x || 0;
/* una partida: o = "ganó,barón,dragón,heraldo,larvas,torres,inhibidores,oro" por equipo;
   p = 10 filas "jugador|campeón|línea|K/D/A|cs|oro|daño|recibido|control|centinelas|nota|puesto|nivel|objetos". De los desconocidos no se guarda el nombre. */
export function partida(t) {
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
export const alReview = t => ({c: t.c, ev: [...t.k.map(([s, q, v]) => [s, 'k', q < 0 ? '?' : q, v]), ...t.o.map(([s, q, l]) => [s, q, l ? 'b' : 'a', '']), ...t.t.map(([s, l]) => [s, 't', l ? 'b' : 'a', '']), ...(t.ih || []).map(([s, l]) => [s, 'i', l ? 'b' : 'a', ''])].sort((a, b) => a[0] - b[0]).map(([s, ...x]) => [Math.floor(s / 60), ...x].join()).join(';')});
/* la misma partida leída de dos lugares: OP.GG y Riot no le ponen la misma hora exacta */
export const misma = ([a, g], [b, h]) => Math.abs(a - b) < 15 * 6e4 && Math.abs(g.d - h.d) <= 5 && (l => l(g) === l(h))(x => x.p.map(y => { const z = y.split('|'); return z[1] + z[3]; }).sort().join());
export function abrir(at, g) {
  const eq = [0, 5].map((k, n) => { const [w, b, d, h, l, t, i, oro] = g.o[n].split(',').map(Number); return {w: !!w, b, d, h, l, t, i, oro, p: g.p.slice(k, k + 5).map(x => { const [p, c, r, kda, cs, o, dm, tk, cw, wa, s, pos, nv, it] = x.split('|'), [a, m, z] = kda.split('/').map(Number); return {p, c, r: r === '' ? -1 : +r, k: a, d: m, a: z, cs: +cs, g: +o, dm: +dm, tk: +tk, cw: +cw, wa: +wa, s: +s, pos: +pos, nv: +nv, it: (it || '').split('+').filter(Boolean).map(Number)}; })}; });
  if (g.wk) { const w = g.wk.split(','); eq.forEach((e, k) => e.p.forEach((x, i) => x.wk = w[k * 5 + i] ?? '')); }
  eq.forEach(e => { e.k = e.p.reduce((s, x) => s + x.k, 0); e.p.forEach(x => { x.kp = e.k ? Math.round((x.k + x.a) / e.k * 100) : 0; x.cm = g.d ? x.cs / (g.d / 60) : 0; }); });
  const n = eq.map(e => e.p.filter(x => x.p).length), s = n[1] > n[0] ? 1 : 0;
  return {id: +at, q: g.q, d: g.d, r: !!g.r, nc: !!g.nc, ...giro(g, s), nos: eq[s], riv: eq[1 - s], n: n[s], quien: [...new Set(eq.flatMap(e => e.p.map(x => x.p)).filter(Boolean))], de: p => eq.find(e => e.p.some(x => x.p === p))};
}
/* para el review: mismo formato que "detalle", con minuto a minuto y centinelas limpiados solo si vino de Riot */
export const esEquipo = x => x.n >= 3 && !x.r && (x.q === 'FLEXRANKED' || x.q === 'RANKED') && x.nos.p.every((y, i) => y.r === i) && x.riv.p.every((y, i) => y.r === i);
export function aDetalle(x) {
  const f = e => { const as = Math.min(...e.p.map(y => y.pos || 99)); return e.p.map(y => [e === x.nos ? y.p : '', y.c, y.s.toFixed(1), y.pos === 1 ? 1 : !e.w && y.pos === as ? 'A' : y.pos, y.k + '/' + y.d + '/' + y.a, y.kp, y.dm, y.tk, y.cw, y.wa, y.wk ?? '', y.cs, y.g].join('|')); };
  return {t: x.d, w: x.nos.w, o: [x.nos, x.riv].map(e => [e.b, e.d, e.h, e.l, e.t, e.i].join(',')), g: [x.nos.oro, x.riv.oro], a: f(x.nos), b: f(x.riv), c: x.c, ev: x.ev, rap: x.c ? 0 : 1, nc: x.nc ? 1 : 0};
}
/* deja las últimas TOPE de cada jugador */
export function recortar(G) {
  const c = {}, r = {}; for (const at of Object.keys(G).sort((a, b) => b - a)) { const q = [...new Set(G[at].p.map(x => x.split('|')[0]).filter(Boolean))]; if (q.some(p => (c[p] = (c[p] || 0) + 1) <= TOPE)) r[at] = G[at]; } return r;
}
