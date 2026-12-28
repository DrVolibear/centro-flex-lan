// Una meta por partida: sale de su error principal, se sigue mientras juega y se revisa al terminar. Lógica pura.
import {de, mil} from './analisis.js?v=20261228g';
import {en, muertes, sola, temprana, antesObj, mejorar, girar, LINEA} from './mejorar.js?v=20261228g';
import {lunes, sugerida, valida} from './metas.js?v=20261228g';
import {porMin, metaYa} from './envivo.js?v=20261228g';
const media = l => l.length ? l.reduce((a, x) => a + x, 0) / l.length : 0, cu = (n, a, b) => n + ' ' + (n === 1 ? a : b), una = (n, a, b) => n === 1 ? 'Una ' + a : n + ' ' + b;
const lado5 = i => i < 5 ? 0 : 1, cuenta = (o, f) => o.t ? muertes(o, o.i).filter(k => f(o, k, o.i)).length : null, farm = o => o.y.r !== 4;
/* t: la meta en palabras; va: lo que hizo en una partida (null: no se puede saber o no aplica); menos: se cumple con ese número o menos; q: lo que hizo, dicho corto; e: ejercicio de la semana */
export const TIPO = {
  mu: {menos: 1, t: v => una(v, 'muerte o ninguna', 'muertes o menos'), va: o => o.y.d, q: x => cu(x, 'muerte', 'muertes'), n: 'Muertes', e: 'Al terminar cada partida, abre tus tres primeras muertes en el mapa y busca a qué rival no estabas viendo.'},
  tem: {menos: 1, t: v => (v ? una(v, 'muerte o ninguna', 'muertes o menos') : 'Ninguna muerte') + ' antes del minuto 14', va: o => o.t ? cuenta(o, temprana) : o.t14 ?? null, q: x => cu(x, 'muerte', 'muertes') + ' antes del 14', n: 'Muertes antes del 14', e: 'En las próximas tres partidas, vuelve a base en cuanto tengas menos de media vida, aunque pierdas esa oleada.'},
  sola: {menos: 1, t: v => v ? una(v, 'muerte a solas o ninguna', 'muertes a solas o menos') : 'Ninguna muerte a solas', va: o => cuenta(o, sola), q: x => cu(x, 'muerte a solas', 'muertes a solas'), n: 'Muertes a solas', e: 'Desde el minuto 14, mira el mapa antes de cada oleada lateral. Si faltan dos rivales, no pases de tu mitad.'},
  obj: {menos: 1, t: () => 'Ninguna muerte justo antes de un dragón o del Barón', va: o => cuenta(o, antesObj), q: x => x ? cu(x, 'muerte', 'muertes') + ' justo antes de un objetivo rival' : 'llegaste con vida a los objetivos', n: 'Muertes antes de un objetivo', e: 'Cuando falte un minuto para el dragón, deja lo que estés haciendo, vuelve a base y camina con tu equipo.'},
  c10: {t: v => v + ' CS al minuto 10', va: o => farm(o) ? en(o, 10, 2)?.[0] ?? null : null, q: x => x + ' CS al minuto 10', n: 'CS al minuto 10', e: 'Dos veces esta semana: Herramienta de práctica, 10 minutos sin objetos. Anota tus CS y supera ese número la segunda vez.', j: 'Dos veces esta semana: Herramienta de práctica, tus campamentos completos dos vueltas. Anota el tiempo y bájalo la segunda vez.'},
  cs: {t: v => de(v) + ' CS por minuto', va: o => farm(o) ? o.y.cm : null, tol: .05, q: x => de(x) + ' CS por minuto', n: 'CS por minuto', e: 'Al terminar cada pelea, limpia la oleada más cercana antes de volver a base. Hazlo en todas las de esta semana.', j: 'Después de cada gank, salga bien o mal, limpia el campamento más cercano. Hazlo en todas las de esta semana.'},
  cst: {t: v => de(v) + ' CS por minuto después del 15', va: o => { const f = farm(o) && o.m >= 21 ? en(o, 15, 2) : null; return f ? (o.y.cs - f[0]) / (o.m - 15) : null; }, tol: .05, q: x => de(x) + ' CS por minuto después del 15', n: 'CS por minuto desde el 15', e: 'Desde el minuto 15, entre un objetivo y otro pasa por una oleada o un campamento. Si nadie pelea, estás limpiando.'},
  oro: {t: v => 'Llegar al minuto 15 a menos de ' + mil(v) + ' de oro de tu rival', va: o => { const f = en(o, 15, 0); return f ? f[0] - f[1] : null; }, ok: (x, v) => x >= -v, q: x => mil(Math.abs(x)) + ' de oro ' + (x < 0 ? 'menos' : 'más') + ' que tu rival al 15', n: 'Oro contra tu rival al 15', e: 'Antes de cada vuelta a base, empuja la oleada hasta la torre rival. Así no pierdes súbditos en el camino.'},
  kp: {t: v => 'Estar en el ' + v + '% de las bajas', va: o => o.y.kp, q: x => Math.round(x) + '% de las bajas', n: 'Participación', e: 'Un minuto antes de cada objetivo, empuja tu línea y camina con tu equipo. Llega antes de que empiece la pelea.'},
  vi: {t: v => cu(v, 'centinela puesto', 'centinelas puestos'), va: o => o.y.wa, q: x => cu(x, 'centinela puesto', 'centinelas puestos'), n: 'Centinelas', e: 'Nunca vuelvas a base con el amuleto lleno: pon el centinela de camino, en el río o en su jungla.'},
  ctl: {t: v => cu(v, 'centinela de control', 'centinelas de control'), va: o => o.y.cw, q: x => cu(x, 'centinela de control', 'centinelas de control'), n: 'Centinelas de control', e: 'Compra el de control antes que cualquier otra cosa en cada vuelta a base, si no tienes uno puesto.'},
  dan: {t: v => mil(v) + ' de daño por minuto', va: o => o.y.dm / o.m, q: x => mil(x) + ' de daño por minuto', n: 'Daño por minuto', e: 'En cada pelea, pega primero a quien tengas más cerca. No esperes a su tirador.'},
  med: {menos: 1, t: v => (v ? una(v, 'muerte o ninguna', 'muertes o menos') : 'Ninguna muerte') + ' del minuto 14 al 25', va: o => o.m >= 20 ? cuenta(o, media2) : null, q: x => cu(x, 'muerte', 'muertes') + ' del 14 al 25', n: 'Muertes del 14 al 25', e: 'Del minuto 14 al 25, antes de salir de tu lado del mapa cuenta a cuántos rivales ves. Con menos de tres, no pases.'},
  pos: {menos: 1, t: v => v ? 'Caer primero ' + (v === 1 ? 'una vez' : v + ' veces') + ' o menos' : 'No caer primero', va: o => cuenta(o, primera), q: x => x ? 'caíste primero ' + (x === 1 ? 'una vez' : x + ' veces') : 'nunca caíste primero', n: 'Veces que caes primero', e: 'En cada pelea, entra después de tu compañero más resistente. Si tú eres esa persona, entra solo cuando los demás estén a un paso.'},
  est: {t: v => 'Estar en el ' + v + '% de los dragones, Heraldos y Barones', va: o => { const l = grandes(o); return l && l.length >= 3 ? l.filter(z => z.yo).length / l.length * 100 : null; }, q: x => 'estuviste en el ' + Math.round(x) + '% de los objetivos', n: 'Presencia en objetivos', e: 'Un minuto antes de cada dragón o Barón, empuja la oleada que tengas y camina hacia allá. No esperes a que lo empiecen.'}
};
/* del minuto 14 al 25 es cuando se pelean los objetivos y se separan las partidas */
export const media2 = (o, k) => k[0] >= LINEA && k[0] < 1500;
/* cayó antes que nadie de su equipo y no se llevaron a nadie a cambio: lo agarraron mal puesto. En partidas reales pasa el doble al perder; morir a cambio de una baja casi no cambia el resultado */
export const primera = (o, k, i) => k[1] >= 0 && !o.t.k.some(z => z !== k && (lado5(z[2]) !== lado5(i) ? z[0] >= k[0] - 15 && z[0] - k[0] <= 20 : z[0] < k[0] && k[0] - z[0] <= 20));
/* dragones, Heraldos y Barones de los dos equipos, y si estuvo: participó o andaba cerca en ese minuto. null si falta el detalle por minuto */
const FOSA = {d: [66, 30], e: [66, 30], b: [34, 70], h: [34, 70]};
export const donde = (o, s, i = o.i) => { const p = o.t?.d?.[i]?.p; if (!p) return null; const m = Math.min(p.length / 2 - 1, Math.round(s / 60)); return m < 0 ? null : [parseInt(p[m * 2], 36) / .35, parseInt(p[m * 2 + 1], 36) / .35]; };
export const grandes = o => { if (!o.t?.d?.[o.i]) return null; const l = o.t.o.filter(z => FOSA[z[1]] && z[3]); return l.map(z => { const p = donde(o, z[0]), [a, b] = FOSA[z[1]]; return {s: z[0], m: z[1], mio: z[2] === lado5(o.i), yo: z[3].includes(o.i) || !!p && Math.hypot(p[0] - a, p[1] - b) <= 22}; }); };
/* la línea que más juega */
export const rolDe = F => { const n = [0, 0, 0, 0, 0]; F.slice(0, 40).forEach(o => n[o.y.r]++); return n.indexOf(Math.max(...n)); };
export const ENVIVO = ['mu', 'tem', 'sola', 'obj', 'c10', 'cs', 'cst', 'kp', 'med'];
const DE = {cs10: 'c10', csm: 'cs', cst: 'cst', tem: 'tem', oro: 'oro', sola: 'sola', obj: 'obj', mue: 'mu', kp: 'kp', vis: 'vi', ctl: 'ctl', dan: 'dan'};
export const ok = (k, x, v) => TIPO[k].ok ? TIPO[k].ok(x, v) : TIPO[k].menos ? x <= v : x >= v - (TIPO[k].tol || 0);
export const red = {mu: x => Math.max(2, Math.round(x)), tem: x => Math.max(1, Math.floor(x)), sola: x => Math.max(0, Math.round(x)), obj: () => 0, c10: x => Math.ceil(x / 5) * 5, cs: x => Math.round(x * 10) / 10, cst: x => Math.round(x * 10) / 10, kp: x => Math.round(x), vi: x => Math.ceil(x), ctl: x => Math.max(1, Math.ceil(x)), dan: x => Math.round(x / 10) * 10, med: x => Math.max(1, Math.floor(x)), pos: x => Math.max(1, Math.round(x)), est: x => Math.round(x / 5) * 5};
const cumplidas = (F, k, v) => { const l = F.map(o => TIPO[k].va(o)).filter(x => x !== null && Number.isFinite(x)); return l.length ? l.filter(x => ok(k, x, v)).length / l.length : 0; };

/* la meta que pide un error. Si llegar a lo de su rival casi nunca le sale, esta semana se va a la mitad del camino */
export function desde(x, F) {
  const k = DE[x.k]; if (!k) return null;
  if (k === 'oro') return {k, v: Math.max(200, Math.round((x.b - x.a) / 200) * 100)};
  if (k === 'sola') return {k, v: red.sola(x.a - 1)};
  const v = red[k](x.b); if (k === 'obj' || cumplidas(F, k, v) >= .25) return {k, v};
  // cada vez más cerca de lo que ya hace, hasta que le salga una de cada cinco
  let m = v; for (const f of [.5, .25, 0]) { m = red[k](x.a + (x.b - x.a) * f); if (cumplidas(F, k, m) >= .2) break; } return m === v || !ok(k, x.b, m) ? {k, v} : {k, v: m, fin: v};
}
/* F = filas(...) de la persona. fija = la meta que eligió a mano. Sale de lo jugado antes de esta semana, para que no cambie a mitad de camino */
export function elige(F, fija, ahora = Date.now(), peor = null) {
  const sem = lunes(ahora), g = F.filter(o => o.e); if (valida(fija)) return {k: fija[0], v: fija[1], de: 'tuya', sem};
  if (peor) return {...peor, sem, mn: 1}; // lo que empeoró va primero (js/avances.js)
  const antes = g.filter(o => o.x.id < sem), B = antes.length >= 8 ? antes : g, m = mejorar(B), mn = B.some(o => o.t) ? 1 : 0;
  const l = m.mal.map(x => ({x, q: desde(x, B)})).filter(({q}) => q && cumplidas(B, q.k, q.v) < .85);
  // si el primero no se puede seguir mientras juega y otro pesa casi lo mismo, va ese: la meta sirve más cuando se ve
  const z = l.find(({x, q}) => ENVIVO.includes(q.k) && x.peso >= l[0].x.peso * .6) || l[0];
  if (z) { const {x, q} = z; return {...q, de: 'error', sem, mn, e: x.k, t: x.t, a: x.a, b: x.b, der: x.der ? 1 : 0}; }
  const s = sugerida(B); return s ? {k: s[0], v: s[1], de: 'sugerida', sem, mn} : null;
}
export const texto = g => TIPO[g.k].t(g.v), ejercicio = (g, r) => r === 1 && TIPO[g.k].j || TIPO[g.k].e;
export const sirve = g => !!g && !!TIPO[g.k] && Number.isFinite(g.v);
/* una partida ya jugada: {si, x, t}, o null si no aplica o falta el minuto a minuto */
export function revisa(g, o) { const x = TIPO[g.k].va(o); return x === null || x === undefined || !Number.isFinite(x) ? null : {si: ok(g.k, x, g.v), x, t: TIPO[g.k].q(x)}; }
/* esta semana contra las 20 partidas de antes */
export function avance(g, F, ahora = Date.now()) {
  const L = F.map(o => ({o, z: revisa(g, o)})).filter(q => q.z).sort((a, b) => b.o.x.id - a.o.x.id), i = lunes(ahora), lado = l => ({n: l.length, ok: l.filter(q => q.z.si).length, pr: media(l.map(q => q.z.x)), l: l.map(q => [q.z.si, q.z.t, q.o.x.id, q.o.y.c])}), hoy = lado(L.filter(q => q.o.x.id >= i)), an = lado(L.filter(q => q.o.x.id < i).slice(0, 20));
  const d = hoy.n && an.n ? hoy.ok / hoy.n - an.ok / an.n : 0, s = TIPO[g.k].menos ? -1 : 1, mj = (hoy.pr - an.pr) * s;
  return {hoy, an, va: hoy.n < 3 || an.n < 5 ? '' : d >= .12 && mj >= 0 ? 'mejor' : d <= -.12 && mj <= 0 ? 'peor' : 'igual'};
}

/* ---------- mientras juega ---------- */
/* M = memoria de la partida. El juego solo recuerda las bajas de los últimos cinco minutos, y los CS de los minutos 10 y 15 hay que anotarlos cuando pasan */
export function anota(M, E, x) {
  const p = E.yo, t = x.t || 0; if (!p) return M; if (M.t !== undefined && t < M.t - 5) for (const k in M) delete M[k];
  M.de ??= t; M.k ??= []; const cs = p.ce ?? p.cs, es = n => n && (n === p.n || n === p.n + '#' + p.t);
  if (t < LINEA) M.tem = p.d || 0; if (t < 1500) M.med = p.d || 0; if (t <= 603) M.c10 = cs; if (t <= 903) M.c15 = cs;
  for (const e of x.ev || []) if (e.n === 'ChampionKill' && !M.k.some(q => q.t === e.t && q.v === e.v)) M.k.push({t: e.t, v: e.v, k: e.k, mia: es(e.v)});
  M.t = t; return M;
}
const nombres = E => new Set([...E.nos, ...E.riv].flatMap(p => [p.n, p.n + '#' + p.t]));
/* {v: lo que lleva, m: lo que dice, p: de 0 a 1, s: b va bien, n justo, m no se cumple, '' todavía no se sabe, fin: ya no cambia} */
export function enVivo(g, E, x, M) {
  const p = E.yo, t = x.t || 0, T = TIPO[g.k]; if (!p || !E.clasica || /^c(10|s|st)$/.test(g.k) && p.lin && p.r === 4) return null;
  const luego = {v: '', m: 'Se revisa al terminar', p: 0, s: ''}, margen = (n, fin) => n > g.v ? {v: n + ' de ' + g.v, m: 'Esta vez no salió. Que no sean más', p: 1, s: 'm', fin: 1} : fin ? {v: n + ' de ' + g.v, m: 'Cumplida', p: g.v ? n / g.v : 0, s: 'b', fin: 1} : {v: n + ' de ' + g.v, m: n === g.v ? g.v ? 'Ya sin margen' : 'Va bien' : 'Margen: ' + (g.v - n), p: g.v ? n / g.v : 0, s: n === g.v && g.v ? 'n' : 'b'};
  const paso = (y, m, v) => ({v, m: y >= m * .97 ? 'Vas a buen ritmo' : 'A buen ritmo serían ' + (g.k === 'c10' ? Math.round(m) : de(m)), p: Math.min(1, m ? y / m : 0), s: y >= m * .97 ? 'b' : y >= m * .85 ? 'n' : 'm'});
  if (g.k === 'mu') return margen(p.d || 0);
  if (g.k === 'tem') return t < LINEA ? margen(p.d || 0) : M.de > LINEA ? luego : margen(M.tem, true);
  if (g.k === 'med') return t < LINEA ? {...luego, m: 'Empieza a contar en el minuto 14'} : M.de > LINEA ? luego : margen(Math.max(0, M.med - M.tem), t >= 1500);
  if (g.k === 'c10') { const y = p.ce ?? p.cs; if (t < 600) return t < 120 ? {...luego, m: 'Empieza a contar en el minuto 2'} : paso(y, g.v * (t - 60) / 540, (p.cs || 0) + ' CS'); return M.de > 600 ? luego : {v: 'Unos ' + Math.round(M.c10) + ' CS', m: M.c10 >= g.v ? 'Cumplida' : 'Esta vez no salió', p: Math.min(1, M.c10 / g.v), s: M.c10 >= g.v ? 'b' : 'm', fin: 1}; }
  if (g.k === 'cs') { const y = porMin(p, t); return y === null ? {...luego, m: 'Empieza a contar en el minuto 2'} : paso(y, metaYa(g.v, t), de(y)); }
  if (g.k === 'cst') { if (t < 1080) return {...luego, m: 'Empieza a contar en el minuto 18'}; if (M.de > 900) return luego; const y = ((p.ce ?? p.cs) - M.c15) / (t - 900) * 60; return paso(y, g.v, de(y)); }
  if (g.k === 'kp') { const K = E.nos.reduce((a, q) => a + (q.k || 0), 0); if (K < 5) return {...luego, m: 'Todavía hay pocas bajas'}; const y = Math.min(100, Math.round(((p.k || 0) + (p.a || 0)) / K * 100)); return {v: y + '%', m: y >= g.v ? 'Vas bien' : 'Vas por debajo', p: Math.min(1, y / g.v), s: y >= g.v ? 'b' : y >= g.v * .8 ? 'n' : 'm'}; }
  if (g.k === 'sola' || g.k === 'obj') {
    if (M.de > (g.k === 'sola' ? LINEA + 290 : 590)) return luego; const N = nombres(E), mias = M.k.filter(k => k.mia);
    // una muerte reciente todavía puede ser parte de una pelea: se espera un poco antes de contarla
    if (g.k === 'sola') return margen(mias.filter(k => k.t >= LINEA && t - k.t > 15 && N.has(k.k) && M.k.every(z => z === k || Math.abs(z.t - k.t) > 15)).length);
    const riv = new Set(E.riv.flatMap(q => [q.n, q.n + '#' + q.t])), ob = (x.ev || []).filter(e => /^(Dragon|Baron|Herald)Kill$/.test(e.n) && (riv.has(e.k) || (e.as || []).some(a => riv.has(a))));
    return margen(mias.filter(k => ob.some(e => e.t >= k.t && e.t - k.t <= 60)).length);
  }
  return {...luego, m: g.h || T.n + ': se revisa al terminar'};
}

/* la meta se guarda en esta PC con las cuentas de la persona: la ventana del juego la lee de ahí */
export const plano = t => String(t || '').normalize('NFC').toLowerCase().replace(/\s/g, '');
export const guardada = () => { try { const g = JSON.parse(localStorage.getItem('flex-obj')); return sirve(g) ? g : null; } catch { return null; } };
/* se cambia al empezar la semana, al elegir otra a mano o cuando llega el minuto a minuto, que afina la primera */
/* con «Tu camino», cada línea tiene su paso: en la partida se sigue el de la línea que tocó */
export const deLinea = (g, r) => { if (!g || g.de !== 'camino') return g; const x = g.R?.[r]; return r >= 0 && r !== g.r ? x && TIPO[x.k] && Number.isFinite(x.v) ? {...g, k: x.k, v: x.v, h: x.h} : null : g; };
export function guarda(g, ids) {
  const a = guardada(), sus = [...new Set((ids || []).map(plano).filter(Boolean))], suya = !!a && (a.ids || []).some(i => sus.includes(i)); if (!g) return suya ? a : null;
  if (suya && a.de === 'camino' && g.de !== 'tuya' && g.de !== 'camino') return a;
  // la que eligieron en su perfil y la que fijó el equipo no se pisan entre sí
  if (suya && a.de === 'tuya' && a.por !== g.por) return a;
  const misma = suya && a.sem === g.sem && (a.de === 'tuya') === (g.de === 'tuya');
  const n = {...(misma && g.de !== 'tuya' && g.de !== 'camino' && (a.mn || !g.mn) ? a : g), ids: misma ? [...new Set([...a.ids, ...sus])] : sus}; try { if (JSON.stringify(n) !== JSON.stringify(a)) localStorage.setItem('flex-obj', JSON.stringify(n)); } catch {} return n;
}

/* ---------- repaso de muertes ---------- */
const MON = {d: 'dragón', e: 'Dragón Anciano', b: 'Barón', h: 'Heraldo'};
/* o = una fila con su minuto a minuto. Cada muerte: cuándo, dónde (su base abajo a la izquierda), quién, con cuántos y qué tuvo de particular */
export function repaso(o) {
  if (!o?.t) return null; const i = o.i, b = i < 5 ? 5 : 0, jg = o.riv.p.findIndex(z => z.r === 1) + b;
  const l = muertes(o, i).map((k, n) => {
    const [x, y] = girar(k[4], k[5], i), con = k[3].filter(q => lado5(q) !== lado5(i)).length, por = [], ob = o.t.o.find(([s, m, e]) => m !== 'g' && e !== lado5(i) && s >= k[0] && s - k[0] <= 60);
    if (k[1] < 0) por.push(['tor', 'Torre, súbditos o monstruos']); if (ob) por.push(['obj', 'Después cayó el ' + MON[ob[1]]]); if (sola(o, k)) por.push(['sola', con ? 'A solas contra ' + (con + 1) : 'A solas']);
    if (temprana(o, k) && i % 5 !== 1 && o.y.r !== 1 && k[1] >= 0 && (k[1] === jg || k[3].includes(jg))) por.push(['jg', 'Con su jungla']); if (x + y > 105) por.push(['rio', 'Pasando el río']);
    return {n: n + 1, s: k[0], x, y, c: k[1] >= 0 ? o.riv.p[k[1] % 5]?.c || '' : '', con, tem: temprana(o, k), por: por.slice(0, 2), todo: por.map(q => q[0])};
  });
  const cuantos = k => l.filter(q => q.todo.includes(k)).length, F = [['obj', 2, n => n + ' fueron justo antes de que el rival tomara un objetivo. Un minuto antes, vuelve a base y camina con tu equipo.'], ['sola', 2, n => n + ' fueron a solas, fuera de una pelea. Si faltan dos rivales en el mapa, no avances.'], ['jg', 2, n => 'En ' + n + ' estuvo el jungla rival. Pon el centinela en el río antes de avanzar.'], ['rio', 3, n => n + ' fueron pasando el río. Entra ahí con visión o con tu equipo.']];
  const C = {}; l.forEach(q => q.c && (C[q.c] = (C[q.c] || 0) + 1)); const [cz, cn] = Object.entries(C).sort((a, b) => b[1] - a[1])[0] || [], f = F.filter(([k, m]) => cuantos(k) >= m).sort((a, b) => cuantos(b[0]) - cuantos(a[0]))[0];
  return {l, f: !l.length ? '' : f ? 'De ' + l.length + ', ' + f[2](cuantos(f[0])).replace(/^En/, 'en') : cn >= 3 ? cz + ' te mató ' + cn + ' veces: mira dónde está antes de avanzar.' : ''};
}

/* ---------- lo que se dice de una partida, hablándole a quien la jugó ---------- */
const TU = [['Terminó con', 'Terminaste con'], ['de su línea', 'de tu línea'], ['Solo murió', 'Solo moriste'], ['No murió', 'No moriste'], ['Fue quien', 'Fuiste quien'], ['Puso y quitó', 'Pusiste y quitaste'], ['Farmeó y murió', 'Farmeaste y moriste'], ['aunque farmeó y murió', 'aunque farmeaste y moriste'], ['Murió', 'Moriste'], ['Farmeó', 'Farmeaste'], ['Estuvo', 'Estuviste'], ['Hizo', 'Hiciste'], ['Quedó', 'Quedaste'], ['Sacó', 'Sacaste'], ['Compró', 'Compraste'], ['Ganó', 'Ganaste'], ['Tuvo', 'Tuviste'], ['Puso', 'Pusiste'], ['Superó', 'Superaste'], ['Le dio', 'Le diste'], ['Así ayudó', 'Así ayudaste'], ['Si ve ', 'Si ves '], ['apenas la tenga', 'apenas la tengas'], ['cada vez que vuelva a base', 'cada vez que vuelvas a base'], ['a quien tenga cerca', 'a quien tengas cerca'], ['Sus números', 'Tus números'], ['su ventaja', 'tu ventaja'], ['que su rival', 'que tu rival'], ['de su rival', 'de tu rival'], ['Cuando su rival', 'Cuando tu rival'], ['que su rival vuelva', 'que tu rival vuelva'], [' lo mató ', ' te mató '], ['de su lado', 'de tu lado'], ['pero su rival', 'pero tu rival']];
export const tuteo = t => { let r = String(t).replace(/ (y|e) (solo murió|no murió|hizo|sacó|estuvo|farmeó|ganó|puso|fue quien|tuvo) /g, (_, y, v) => ' ' + y + ' ' + ({'solo murió': 'solo moriste', 'no murió': 'no moriste', hizo: 'hiciste', 'sacó': 'sacaste', estuvo: 'estuviste', 'farmeó': 'farmeaste', 'ganó': 'ganaste', puso: 'pusiste', 'fue quien': 'fuiste quien', tuvo: 'tuviste'})[v] + ' '); for (const [a, b] of TU) r = r.split(a).join(b); return r.replace(/^(\S.*?) el amuleto cada vez que carga, lo alcanza/, '$1 el amuleto cada vez que carga, lo alcanzas'); };
/* y = jugador de revisar(...): lo mejor, lo que más costó y un solo paso para la próxima. Si la meta no se cumplió, el paso es la meta */
export function tres(y, w, g, z) {
  const p = y.pasos?.[0];
  return {bien: tuteo(y.pro[0] || 'Ningún número destacó esta vez'), mal: tuteo(y.con[0] || 'Ningún número quedó flojo').replace(/^Lo más flojo: (.)/, (_, l) => l.toUpperCase()), malT: w ? 'Lo que pudo costarla' : 'Lo que más costó', paso: z && !z.si ? [texto(g), ejercicio(g, y.r)] : p ? [tuteo(p.t), tuteo(p.c)] : null};
}
