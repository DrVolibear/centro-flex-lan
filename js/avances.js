// Lo que ayuda a mejorar y a adaptarse, sacado del diario de quien juega (js/progreso.js): la semana, sus campeones, qué hacer según cómo va la partida y contra qué equipos le cuesta más. Lógica pura.
import {de} from './analisis.js?v=20261227q';
import {lunes} from './metas.js?v=20261227q';
import {MIDE, vale, val, num, suLinea, repaso, compara} from './progreso.js?v=20261227q';
import {TIPO, red, ok} from './objetivo.js?v=20261227q';

const media = l => l.reduce((a, x) => a + x, 0) / l.length, vari = l => { const m = media(l); return l.reduce((a, x) => a + (x - m) ** 2, 0) / Math.max(1, l.length - 1); };
const gana = l => l.filter(x => x.w).length, sabe = (l, k) => l.map(x => val(x, k)).filter(z => z !== null), peso = k => TIPO[k].menos ? -1 : 1;
/* distancia entre dos grupos, en veces lo que varía de una partida a otra */
const lejos = (a, b) => { const e = Math.sqrt(vari(a) / a.length + vari(b) / b.length); return e ? (media(a) - media(b)) / e : 0; };

/* antes de jugar: si ese tipo de equipo le cuesta más, cómo jugarle. Null si no se nota */
export function avisaE(L, tipos, tq, r) { if (!tipos) return null; const q = contraE(L.filter(x => x.r === r), tq).l.filter(x => tipos.includes(x.k) && x.n >= 5 && x.p <= .45 && x.q - x.p >= .12).sort((a, b) => a.t - b.t)[0]; return q || null; }

/* ---------- la semana ---------- */
export const semanaDe = (t, n = 0) => { let i = lunes(t); while (n--) i = lunes(i - 3 * 864e5); return [i, lunes(i + 8 * 864e5)]; };
/* n: 0 esta semana, 1 la pasada. Los números se comparan en la línea que más jugó, contra hasta 20 partidas de antes */
export function semana(L, n = 0, ahora = Date.now()) {
  const [ini, fin] = semanaDe(ahora, n), S = L.filter(x => x.i >= ini && x.i < fin); if (!S.length) return {ini, n: 0};
  const r = suLinea(S), A = S.filter(x => x.r === r), B = L.filter(x => x.i < ini && x.r === r).slice(0, 20), C = [], h = new Set();
  if (A.length >= 4 && B.length >= 5) for (const k in MIDE) {
    if (!vale(k, r)) continue; const a = sabe(A, k), b = sabe(B, k); if (a.length < 4 || b.length < 5) continue; const x = media(a), y = media(b), d = (x - y) * peso(k) / MIDE[k].min; if (Math.abs(d) >= 1) C.push({k, g: MIDE[k].g, n: MIDE[k].n, ahora: num(k, x), antes: num(k, y), d});
  }
  C.sort((a, b) => Math.abs(b.d) - Math.abs(a.d)); const uno = C.filter(x => !h.has(x.g) && h.add(x.g)), mejor = S.filter(x => x.s).sort((a, b) => b.s - a.s || b.w - a.w)[0] || null;
  return {ini, n: S.length, w: gana(S), r, a: A.length, b: B.length, sube: uno.filter(x => x.d > 0).slice(0, 3), baja: uno.filter(x => x.d < 0).slice(0, 3), mejor};
}

/* la meta de la semana sale de lo que más empeoró: volver a lo que ya hacía antes. Si hoy casi nunca le sale, primero la mitad del camino */
export function metaPeor(L, ahora = Date.now()) {
  const ini = lunes(ahora), B = L.filter(x => x.i < ini), r = suLinea(B), A = B.filter(x => x.r === r), q = compara(A, r).peor?.[0]; if (!q) return null;
  const {k, x, y} = q, a = k === 'oro' ? z => Math.max(200, Math.round(-z / 100) * 100) : red[k], u = sabe(A.slice(0, 20), k), sale = v => u.filter(z => ok(k, z, v)).length / Math.max(1, u.length); let v = a(y), fin = null;
  if (sale(v) < .2 && k !== 'obj') { const m = a((x + y) / 2); if (m !== v) { fin = v; v = m; } } if (sale(v) >= .85) return null;
  return {k, v, ...(fin === null ? {} : {fin}), de: 'peor', antes: q.antes, hoy: q.ahora, n: q.n, claro: q.claro ? 1 : 0};
}

/* ---------- sus campeones ---------- */
/* ganar sube la nota: se descuenta, para comparar cómo juega con cada uno y no solo cuánto gana */
export function camps(L) {
  const N = L.filter(x => x.s), G = N.filter(x => x.w).map(x => x.s), P = N.filter(x => !x.w).map(x => x.s), ef = G.length > 2 && P.length > 2 ? media(G) - media(P) : 0, aj = x => x.s - (x.w ? ef : 0), M = new Map();
  L.forEach(x => M.set(x.c, [...(M.get(x.c) || []), x])); const R = {rinde: [], practica: [], deja: [], n: L.length};
  for (const [c, l] of M) {
    if (l.length < 5) continue; const a = l.filter(x => x.s).map(aj), b = N.filter(x => x.c !== c).map(aj), w = gana(l), t = a.length >= 5 && b.length >= 5 ? lejos(a, b) : 0, r = suLinea(l), z = repaso(L, c, r), p = w / l.length, m = L.length - l.length, g = gana(L) / L.length, zw = m >= 5 && g > 0 && g < 1 ? (p - (gana(L) - w) / m) / Math.sqrt(g * (1 - g) * (1 / l.length + 1 / m)) : 0;
    const y = {c, r, n: l.length, w, s: a.length ? media(l.filter(x => x.s).map(x => x.s)) : null, o: b.length ? media(N.filter(x => x.c !== c).map(x => x.s)) : null, z: z?.camp ? z : null, t, v: (w + 3) / (l.length + 6)};
    if (l.length >= 6 && p <= .4 && (t <= -1.3 || zw <= -1.9)) R.deja.push(y); else if ((p > .5 || p === .5 && t >= .5) && (t >= -.5 || y.v >= .57)) R.rinde.push(y); else R.practica.push(y);
  }
  R.rinde.sort((a, b) => b.v - a.v || b.t - a.t); R.practica.sort((a, b) => b.n - a.n); R.deja.sort((a, b) => a.v - b.v); return R;
}

/* ---------- según cómo va la partida ---------- */
/* oro del equipo contra el rival: desde aquí se nota */
export const VENTAJA = 1500, estadoOro = g => g >= VENTAJA ? 'g' : g <= -VENTAJA ? 'p' : 'i';
const FRASE = {mu: v => 'mueres ' + v + ' veces', sola: v => 'mueres a solas ' + v + ' veces', obj: v => 'mueres ' + v + ' veces justo antes de un objetivo', cst: v => 'haces ' + v + ' CS por minuto desde el 15', kp: v => 'estás en el ' + v + ' de las bajas', ctl: v => 'pones ' + v + ' centinelas de control'};
const QUE = {
  g: {mu: 'Con ventaja, cada muerte tuya les devuelve oro. Pelea junto a tu equipo.', sola: 'Con ventaja, no entres a solas en su jungla: es lo que buscan.', obj: 'Un minuto antes de cada objetivo, vuelve a base y llega con tu equipo.', cst: 'No sueltes las oleadas por perseguir una baja: así crece la ventaja.', kp: 'Usa la ventaja con los demás: camina con quien vaya más fuerte.', ctl: 'Con ventaja, pon visión en su jungla antes de cada objetivo.'},
  i: {mu: 'Va parejo: una muerte tuya puede decidir el próximo objetivo.', sola: 'Si faltan dos rivales en el mapa, quédate de tu lado.', obj: 'El próximo objetivo decide: llega un minuto antes y con vida.', cst: 'Entre un objetivo y otro, limpia lo más cercano.', kp: 'Empuja tu oleada y muévete antes de que empiece la pelea.', ctl: 'Pon un centinela de control en el próximo objetivo.'},
  p: {mu: 'Yendo atrás, no pelees sin ver a los cinco. Gana tiempo cerca de tus torres.', sola: 'Yendo atrás, limpia solo las oleadas que lleguen a tu lado.', obj: 'Si no llegan con vida a un objetivo, déjenlo y tomen algo del otro lado.', cst: 'Limpia las oleadas que lleguen a tu lado: ese oro es seguro.', kp: 'Espera a pelear juntos: una buena pelea recupera la partida.', ctl: 'Cuida con visión la entrada de tu jungla.'}
}, GEN = {g: ['Convertir la ventaja', 'Después de ganar una pelea, toma una torre o un dragón antes de volver a base.'], i: ['Llegar primero', 'Un minuto antes del próximo objetivo, empuja tu oleada y camina con tu equipo.'], p: ['Ganar tiempo', 'Limpia cerca de tus torres y pelea solo cuando ellos se separen.']};
/* de cada estado: cómo termina y, de lo que pasa después del minuto 15, qué cambia más entre ganar y perder */
export function vas(L) {
  const T = L.filter(x => Number.isFinite(x.g));
  return ['g', 'i', 'p'].map(k => {
    const l = T.filter(x => estadoOro(x.g) === k), G = l.filter(x => x.w), P = l.filter(x => !x.w); let m = null;
    if (G.length >= 3 && P.length >= 3) for (const q in FRASE) { const a = sabe(G.filter(x => vale(q, x.r)), q), b = sabe(P.filter(x => vale(q, x.r)), q); if (a.length < 3 || b.length < 3) continue; const d = (media(a) - media(b)) * peso(q), t = lejos(a, b) * peso(q); if (d >= MIDE[q].min && t >= 2 && (!m || t > m.t)) m = {q, t, a: media(a), b: media(b)}; }
    return {k, n: l.length, w: G.length, t: m ? 'Al ganar así, ' + FRASE[m.q](num(m.q, m.a)) + '; al perder, ' + num(m.q, m.b) + '.' : '', c: m ? QUE[k][m.q] : GEN[k][1], q: m?.q || '', gen: GEN[k][0]};
  });
}

/* lo mismo, corto, para la ventana del juego: V = lo que dejó el perfil en «flex-vas»; d = oro de más que llevan */
export function vaAhora(V, d) {
  const k = estadoOro(d), x = V?.l?.find?.(z => z.k === k); if (typeof x?.c !== 'string') return null;
  const c = x.c.replace(/^(Con ventaja, |Yendo atrás, |Va parejo: )/, '').split(/\. |: es lo que/)[0].replace(/\.$/, ''); return {k, c: c[0].toUpperCase() + c.slice(1), n: x.n, w: x.w};
}

/* ---------- según el equipo rival ---------- */
export const TIPR = {
  T: {n: 'Muchos tanques', x: 'Dos tanques o más', c: 'Pega a quien tengas más cerca y guarda oro para un objeto que baje armadura, resistencia o vida máxima.', s: 'No gastes tu control en el tanque: guárdalo para quien proteja a tu tirador.', f: 'No choques contra su frente: ayuda a cuidar a tu tirador.'},
  A: {n: 'Asesinos', x: 'Dos o más que saltan encima', c: 'Guarda tu escape o tu control para cuando te salten, y no camines a solas después del minuto 14.', s: 'Quédate junto a tu tirador y guarda tu control para cuando le salten.', f: 'Quédate cerca de tu tirador en las peleas: quien le salte te encuentra a ti.'},
  C: {n: 'Mucho control', x: 'Tres o más que inmovilizan', c: 'Botas de Mercurio pronto, y entra a la pelea después de que gasten su control.', s: 'No se junten: un solo control no puede atrapar a dos.', f: 'Botas de Mercurio pronto. Haz que gasten su control en ti y que tu equipo entre después.'},
  P: {n: 'Daño de lejos', x: 'Dos o más de alcance', c: 'No te quedes frente a ellos esperando: pelea rápido o vete a otra oleada.', s: 'Busca iniciar de costado, con visión, antes de que bajen la vida de tu equipo.', f: 'Entra pronto y de costado: esperar de frente les conviene a ellos.'}
};
/* tq: si juega de tanque o luchador, el consejo es otro */
export function contraE(L, tq = () => false) {
  const S = L.filter(x => typeof x.e === 'string'), l = Object.keys(TIPR).map(k => {
    const a = S.filter(x => x.e.includes(k)), b = S.filter(x => !x.e.includes(k)), n = a.length, w = gana(a), wb = gana(b), p = n ? w / n : 0, q = b.length ? wb / b.length : 0, g = S.length ? gana(S) / S.length : 0, ee = Math.sqrt(g * (1 - g) * (1 / Math.max(1, n) + 1 / Math.max(1, b.length))), t = ee ? (p - q) / ee : 0; let m = null;
    if (n >= 5 && b.length >= 5) for (const c of ['mu', 'tem', 'oro', 'kp', 'cs']) { const f = z => sabe(z.filter(x => vale(c, x.r)), c), i = f(a), j = f(b); if (i.length < 5 || j.length < 5) continue; const d = (media(i) - media(j)) * peso(c) / MIDE[c].min, u = lejos(i, j) * peso(c); if (d <= -1 && u <= -1.5 && (!m || u < m.u)) m = {u, n: MIDE[c].n, a: num(c, media(i)), b: num(c, media(j))}; }
    const ap = suLinea(a), con = a.filter(x => tq(x.c)).length > n / 2;
    return {k, ...TIPR[k], nom: TIPR[k].n, n, w, de: b.length, wb, p, q, t, m, c: ap === 4 && n ? TIPR[k].s : con ? TIPR[k].f : TIPR[k].c};
  }).filter(x => x.n >= 3);
  const peor = l.filter(x => x.n >= 6 && x.de >= 6 && x.q - x.p >= .15 && x.t <= -1.6).sort((a, b) => a.t - b.t)[0] || null;
  return {n: S.length, l: l.sort((a, b) => a.p - b.p || b.n - a.n), peor, claro: !!peor && peor.t <= -2.2};
}
