// La letra de cada aumento en ARAM: Caos y en Arena, encima de las cartas que LoL ofrece. Lógica pura: qué cartas son, qué letra llevan con tu campeón y cuándo hay que mirar.
// La app (desde la 6.0) lee las palabras del centro de la pantalla; aquí se buscan los nombres. No se guarda nada y nunca se dice cuál elegir ni porcentajes.
export const NIV = [3, 7, 11, 15];
/* en Arena el nivel sube al empezar cada ronda; estos son los de las rondas con aumento (wiki de LoL) */
export const NIVA = [3, 7, 11, 13, 16, 18];
export const LET = ['S+', 'S', 'A', 'B', 'C', 'D'], CLA = ['SS', 'S', 'A', 'B', 'C', 'D', 'n'];
export const limpio = t => String(t || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
/* cuántas letras cambian de un texto a otro; deja de contar al pasar de «tope» */
function dista(a, b, tope) {
  if (Math.abs(a.length - b.length) > tope) return tope + 1; let f = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const g = [i]; let m = i; for (let j = 1; j <= b.length; j++) { g[j] = Math.min(f[j] + 1, g[j - 1] + 1, f[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); m = Math.min(m, g[j]); } if (m > tope) return tope + 1; f = g; }
  return f[b.length];
}
/* todos los nombres de cada aumento: primero el de la página (es el del LoL de Latinoamérica) y después los de otros idiomas, sin quitarle el suyo a nadie: «A tope» es uno aquí y otro en España */
export function nombres(au, no = {}, mas = {}) { const M = new Map(), pon = (n, i) => { const k = limpio(n), l = M.get(k) || M.set(k, []).get(k); if (!l.includes(+i)) l.push(+i); }; for (const i in au) if (limpio(au[i][0]).length > 2) pon(au[i][0], i); const ya = new Set(M.keys()); for (const i in no) if (au[i]) for (const n of no[i]) { const k = limpio(n); if (k.length > 2 && !ya.has(k)) pon(n, i); } const y2 = new Set(M.keys()); for (const i in mas) for (const n of mas[i].slice(1)) { const k = limpio(n); if (k.length > 2 && !y2.has(k)) pon(n, i); } return M; }
function quien(t, N) {
  const k = limpio(t); if (k.length < 3) return null; if (N.has(k)) return {ids: N.get(k), d: 0};
  const tope = k.length < 6 ? 0 : k.length < 10 ? 1 : Math.floor(k.length * .18); let m = null, igual = false; if (!tope) return null;
  for (const [n, ids] of N) { const d = dista(k, n, tope); if (d > tope) continue; if (!m || d < m.d) { m = {ids, d}; igual = false; } else if (d === m.d) igual = true; } return igual ? null : m;
}
/* palabras [texto, x, y, ancho, alto] → trozos de renglón. Las tres cartas quedan a la misma altura, por eso un hueco grande separa una de otra */
export function trozos(P) {
  const l = P.filter(w => w[3] > 0 && w[4] > 0).map(([t, x, y, w, h]) => ({t, x, y: y + h / 2, w, h})).sort((a, b) => a.y - b.y), F = [];
  for (const w of l) { const f = F.find(f => Math.abs(f.y - w.y) < Math.max(f.h, w.h) * .55); if (f) { f.l.push(w); f.h = Math.max(f.h, w.h); } else F.push({y: w.y, h: w.h, l: [w]}); }
  return F.flatMap(f => { const R = []; let r = null; for (const w of f.l.sort((a, b) => a.x - b.x)) { if (r && w.x - r.b < f.h * 1.3) { r.t += ' ' + w.t; r.b = w.x + w.w; } else R.push(r = {t: w.t, a: w.x, b: w.x + w.w, y: f.y, h: f.h}); } return R.map(q => ({t: q.t, x: (q.a + q.b) / 2, y: q.y, h: q.h})); });
}
/* las cartas a la vista: [{ids, x, y}] de izquierda a derecha. Hacen falta dos a la misma altura para creerlo: así una frase suelta nunca pone una letra */
export function cartas(P, N, ancho, dos) {
  const T = trozos(P || []), c = []; for (const a of T) { const q = quien(a.t, N); if (q) c.push({...q, x: a.x, y: a.y, h: a.h}); for (const b of T) if (b.y > a.y && b.y - a.y < a.h * 2.1 && Math.abs(b.x - a.x) < a.h * 2) { const z = quien(a.t + ' ' + b.t, N); if (z) c.push({...z, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, h: a.h, dos: 1}); } }
  let m = []; for (const a of c) { const g = []; for (const b of [...c].sort((p, q) => p.d - q.d - (dos ? 3 : .5) * ((p.dos || 0) - (q.dos || 0)))) if (Math.abs(b.y - a.y) < a.h * 1.7 && !g.some(q => Math.abs(q.x - b.x) < a.h * 5)) g.push(b); if (g.length > m.length) m = g; }
  if (m.length < 2 || m.length > 3) return []; m.sort((a, b) => a.x - b.x); const cx = ancho / 2, lejos = m.map(q => Math.abs(q.x - cx)), L = Math.max(...lejos);
  /* paso: de una carta a la siguiente. La del medio siempre va al centro de la pantalla */
  const paso = m.length === 3 ? (m[2].x - m[0].x) / 2 : Math.abs(lejos[0] - lejos[1]) < L * .3 ? (m[1].x - m[0].x) / 2 : m[1].x - m[0].x, y = m.reduce((a, q) => a + q.y, 0) / m.length;
  return paso > m[0].h * 5 && m.every(q => { const v = (q.x - cx) / paso; return Math.abs(v - Math.round(v)) < .2 && Math.abs(v) < 1.3; }) ? m.map(q => ({ids: q.ids, x: q.x, y, paso})) : [];
}
/* lo que dicen las tres cartas cuando no se reconocen: tres textos a la misma altura, con el del medio en el centro. Sirve para saber qué nombre falta */
export function sueltos(P, ancho) { const T = trozos(P || []), cx = ancho / 2; for (const b of T) { if (Math.abs(b.x - cx) > b.h * 3 || limpio(b.t).length < 3) continue; const l = T.filter(q => q !== b && Math.abs(q.y - b.y) < b.h && Math.abs(q.x - cx) > b.h * 6); for (const a of l) for (const c of l) if (a.x < cx && c.x > cx && Math.abs(a.x + c.x - ancho) < b.h * 3) return [a.t, b.t, c.t]; } return null; }
/* la letra con ese campeón. Hay aumentos con el mismo nombre y distinto tipo: vale el tipo de las otras dos cartas, porque LoL siempre ofrece las tres iguales */
/* la letra del aumento sin mirar el campeón: sirve cuando casi nadie lo ha usado con el tuyo. Va marcada como general */
export const general = a => a && a[1] && a[4] >= 0 && a[4] < 6 ? a[4] : 6;
export function letras(C, ta, au) {
  const de = i => ta.findIndex(l => l.includes(i)), V = {}; for (const c of C) if (c.ids.length === 1) V[au[c.ids[0]][2]] = (V[au[c.ids[0]][2]] || 0) + 1; const r = +Object.entries(V).sort((a, b) => b[1] - a[1])[0]?.[0];
  return C.map(c => { const i = c.ids.find(i => au[i][2] === r && de(i) >= 0) ?? c.ids.find(i => de(i) >= 0) ?? c.ids[0], t0 = de(i), sin = t0 < 0 || t0 > 5, t = sin ? general(au[i]) : t0; return {i, t, ...(sin && t < 6 && {g: 1}), x: c.x, y: c.y, paso: c.paso}; });
}
/* los yunques se compran cuando se quiera: si el oro baja lo que cuesta uno, se mira un rato por si salen sus tres opciones */
export function tocaY(E, x, yo) { const o = x.oro || 0; if (!yo || x.t < (E.ty ?? 0) - 5) { delete E.yo; delete E.yh; } E.ty = x.t; if (E.yo !== undefined && E.yo - o > 600) E.yh = x.t + 12; E.yo = o; return x.t < (E.yh ?? -1); }
/* cuándo mirar. E: memoria de la partida. LoL abre las cartas en los niveles 3, 7, 11 y 15, pero solo al empezar, con la persona muerta o recién vuelta a la base */
export function toca(E, x, yo) {
  if (!yo || x.t < (E.t ?? 0) - 5) { for (const k in E) delete E[k]; if (!yo) return false; } E.t = x.t; if (yo.mu) E.mu = x.t;
  E.nv = NIV.filter(n => n <= yo.nv).length;
  /* la primera se elige al empezar. Si ya pasó y no se vio, se da por hecha: así la cuenta de las demás no se corre */
  if (E.van === 0 && !E.vio && x.t > 150) { E.van = 1; E.salto = true; } if (E.salto && x.t > 420) E.salto = false;
  if (E.van === undefined) { E.van = 0; if (x.t > 200) E.van = Math.max(0, NIV.filter(n => n <= yo.nv).length - 1); }
  const falta = E.nv > E.van || !!E.salto; return !!E.vio || E.fue !== undefined && x.t - E.fue < 10 || falta && (x.t < 150 || yo.mu || E.mu !== undefined && x.t - E.mu < 25);
}
/* en Arena las cartas salen en la tienda, al empezar la ronda: se mira un rato después de cada subida de nivel, y menos si esa ronda no suele dar aumento */
export function tocaA(E, x, yo) {
  if (!yo || x.t < (E.t ?? 0) - 5) { for (const k in E) delete E[k]; if (!yo) return false; } E.t = x.t; E.are = true; E.van ??= 0;
  if (E.lv !== yo.nv) { E.de = E.lv === undefined && x.t > 90 ? -999 : x.t; E.lv = yo.nv; }
  return !!E.vio || E.fue !== undefined && x.t - E.fue < 10 || x.t - E.de < (NIVA.includes(yo.nv) ? 60 : 25);
}
/* cuánto esperar para volver a mirar. Seguido cuando las cartas están por salir o a la vista (cada lectura tarda una décima de segundo); con calma el resto, para no gastar en plena pelea */
export const ritmo = (E, x, yo) => E.vio ? 250 : x.t < (E.yh ?? -1) || (E.are ? x.t - E.de < 15 : x.t < 150 || yo?.mu || E.mu !== undefined && x.t - E.mu < 8) ? 130 : 900;
const pasa = (E, a) => { E.van++; E.ult = a; E.fue = E.t; };
/* lo que se leyó: al irse las cartas, o al cambiar las tres de golpe, ya se eligió una */
export function anota(E, C) {
  const k = C.map(c => c.ids.join()), a = E.vio;
  /* volvieron las mismas: no se había elegido, solo las tapó la tienda o el marcador */
  if (C.length && !a && E.ult && E.t - E.fue < 10 && k.filter(i => E.ult.includes(i)).length > 1) { E.van--; E.ult = null; delete E.fue; }
  if (C.length && E.salto) { E.salto = false; if (E.nv <= E.van) E.van--; }
  /* en Arena cambiar las tres es volver a tirar: nunca salen dos rondas de cartas seguidas */
  if (C.length) { E.nada = 0; if (a && !E.are && C.length > 2 && a.length > 2 && !k.some(i => a.includes(i))) pasa(E, a); E.vio = C.length > 2 || !a ? k : a; return true; }
  if (a && ++E.nada >= 2) { E.vio = null; E.nada = 0; pasa(E, a); } return !!E.vio;
}
/* LoL no dice cuál se eligió: se toma la carta donde estaba el ratón cuando se fueron. m: [x, y] en la misma medida que las cartas */
export const carta = (L, m) => !L || !m ? -1 : L.findIndex(a => Math.abs(m[0] - a.x) < a.paso * .47 && m[1] > a.y - a.paso * .9 && m[1] < a.y + a.paso * 1.1);
/* igual que anota, y además lleva en E.el lo elegido: {i: aumento o 0 si no se sabe, de: los tres ofrecidos, b: bajas y asistencias de ese momento, t} */
export function sigue(E, C, L, m, b) {
  const v = E.van, ant = E.lis, r = anota(E, C); E.el ??= []; if (E.van < v) E.el.pop();
  else if (E.van > v && ant) { let q = C.length ? -1 : carta(ant, E.pm); if (q < 0) q = carta(ant, E.um); E.el.push({i: q < 0 ? 0 : ant[q].i, de: ant.map(a => a.i), b, t: E.t}); }
  if (C.length) { E.lis = L; E.um = m; } else if (E.nada === 1) E.pm = m; return r;
}
