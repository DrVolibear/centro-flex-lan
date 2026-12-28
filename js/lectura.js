// Lo que compran los rivales, leído cada segundo, y qué objeto tuyo le responde. Lógica pura.
// Solo usa los objetos, el nivel y el KDA que LoL ya enseña con Tab. Solo propone objetos que tu campeón ya compra en partidas reales, nunca más de uno a la vez, y nada cambia sin aceptarlo.
import {choca} from './builds.js?v=20261227w';
/* se curan al pegar o al pelear */
const CURAN = [3072, 3074, 3153, 2517, 3146, 4633, 6610], PORVIDA = [3153, 6653, 3302], PENF = [3071], PENM = [3135, 3137];
const une = l => l.length > 1 ? l.slice(0, -1).join(', ') + (/^h?i(?!e)/i.test(l.at(-1)) ? ' e ' : ' y ') + l.at(-1) : l[0] || '', mil = v => String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, '.');
const tag = (O, i, t) => !!O[i]?.[2].includes(t), oro = (O, i) => O[i]?.[1] || 0;
/* un objeto terminado, sin contar botas */
const hecho = (O, i) => oro(O, i) >= 2000 && !tag(O, i, 'b');

/* un rival: cuánta armadura, resistencia mágica y vida le dan sus objetos, y cuánto oro lleva en daño físico (f) y mágico (h) */
export function deRival(p, O) {
  const r = {c: p.c, p, a: 0, m: 0, v: 0, f: 0, h: 0, cura: 0, crit: 0, vel: 0};
  for (const [i, n = 1] of p.it || []) {
    const o = O[i]; if (!o) continue; const e = o[4] || [0, 0, 0]; r.a += e[0] * n; r.m += e[1] * n; r.v += e[2] * n;
    if (oro(O, i) < 350 || tag(O, i, 'b')) continue; const h = tag(O, i, 'h'), f = /[fclp]/.test(o[2]) || tag(O, i, 's') && !h; if (f) r.f += o[1] * n / (h ? 2 : 1); if (h) r.h += o[1] * n / (f ? 2 : 1);
    if (CURAN.includes(+i)) r.cura = +i; if (tag(O, i, 'c') && hecho(O, i)) r.crit++; if (tag(O, i, 's') && hecho(O, i)) r.vel++;
  }
  return r;
}
/* el perfil de los rivales corregido con lo que de verdad compran: una Neeko con objetos de ataque deja de contar como mágica */
export function real(pf, L) {
  if (!pf) return pf; const ad = L.filter(r => r.f >= 2500 && r.f > r.h * 3).map(r => r.c), ap = L.filter(r => r.h >= 2500 && r.h > r.f * 3).map(r => r.c); if (!ad.length && !ap.length) return pf;
  const pone = (l, si, no) => [...new Set([...l.filter(c => !no.includes(c)), ...si])]; return {...pf, fis: pone(pf.fis, ad, ap), mag: pone(pf.mag, ap, ad)};
}
/* cómo viene el equipo rival. dano: qué parte de su oro de ataque es físico, o null si todavía es poco; giro: quién se arma distinto a lo normal */
export function lectura(riv, O, pf) {
  const L = riv.map(p => deRival(p, O)), f = L.reduce((a, r) => a + r.f, 0), h = L.reduce((a, r) => a + r.h, 0);
  const giro = L.filter(r => pf && (r.f >= 2500 && r.f > r.h * 3 && pf.mag.includes(r.c) && !pf.fis.includes(r.c) || r.h >= 2500 && r.h > r.f * 3 && pf.fis.includes(r.c) && !pf.mag.includes(r.c))).map(r => [r.c, r.f > r.h ? 'f' : 'h']);
  return {L, f, h, dano: f + h >= 4000 ? f / (f + h) : null, giro};
}
/* objetos terminados que llevas, sin botas ni el de soporte */
export const hechos = (l, O) => [...new Set(l.filter(i => hecho(O, i)))];
/* ya no cabe nada: seis espacios con algo terminado (siete en la línea de abajo, si las botas van aparte) */
export function lleno(l, O, adc) { const n = l.filter(i => hecho(O, i) || tag(O, i, 'b') && oro(O, i) >= 900 || SOPORTE.includes(+i)).length; return n >= 7 || n >= 6 && (!adc || hechos(l, O).length >= 6); }
const SOPORTE = [3869, 3870, 3871, 3876, 3877];
/* p: la build en orden; mas: lo terminado que no estaba en ella. Cada uno entra después de lo último que ya tienes y saca lo último que faltaba. fija(i): lo que aceptaste cambiar no sale */
export function conMios(p, mas, tengo, fija = () => false) {
  const l = [...p]; for (const i of mas) { const f = l.findLastIndex(y => !tengo(y) && !fija(y)); if (f < 0) { l.push(i); continue; } l.splice(f, 1); l.splice(l.findLastIndex(y => tengo(y)) + 1, 0, i); } return l;
}
/* si tu daño es físico (f) o mágico (h), según tu build y lo que ya llevas. '' si vas de tanque */
export function miDano(l, O) {
  const s = t => l.reduce((a, i) => a + (hecho(O, i) && tag(O, i, t) ? 1 : 0), 0), f = l.filter(i => hecho(O, i) && !tag(O, i, 'h') && /[fcs]/.test(O[i][2]) && !/[am]/.test(O[i][2])).length, h = s('h');
  return Math.max(f, h) < 2 ? '' : f >= h ? 'f' : 'h';
}
/* d = {LE: lectura, O, l: tus objetos en orden, la: [[id, partidas, ganadas]] lo que tu campeón compra, bos: sus botas, tengo(i), botasYa, aliados: cuántos ya cortan curaciones, corto: si tú ya las cortas, t}
   Devuelve las razones, de la que más pesa a la que menos: {k, q: quiénes, t: qué pasa, por: qué hace el objeto, i, sale: el tuyo que menos sirve ahora} */
export function razones(d) {
  const {LE, O, l, la, bos = [], tengo, t} = d, {L, dano} = LE, S = [], mio = miDano(l, O), puestos = l.filter(tengo), falta = l.filter(i => !tengo(i));
  if (t < 480) return S; const top = (k, min) => L.filter(r => r[k] >= min).sort((a, b) => b[k] - a[k]), nom = r => une(r.slice(0, 2).map(y => y.c));
  const max = Math.max(...la.map(y => y[1]), 1), listos = puestos.filter(i => hecho(O, i)).length, nota = ([, n, w]) => ((w + 40) / (n + 80) - .5) * 5 + Math.log10(n / max) * .35, lleva = q => l.some(i => tag(O, i, q)) || la.some(y => y[1] >= max * .3 && tag(O, y[0], q)), magia = lleva('h'), ataque = lleva('f') || lleva('c');
  /* nada raro: lo compra al menos 1 por cada 65 de lo más usado, y sin perder más de la cuenta */
  const sirve = y => hecho(O, y[0]) && y[1] >= Math.max(30, max * .015) && y[2] / y[1] >= .47 && !tengo(y[0]) && !choca(y[0], puestos) && !(tag(O, y[0], 'h') && !magia) && !(!tag(O, y[0], 'h') && /[fc]/.test(O[y[0]][2]) && !ataque);
  /* primero algo que ya va en tu build; si no, lo que mejor le va a tu campeón entre lo que cumple */
  const elige = f => falta.find(i => hecho(O, i) && f(i)) || la.filter(y => f(y[0]) && sirve(y)).sort((a, b) => nota(b) - nota(a))[0]?.[0];
  /* lo que menos rinde contra ellos: la defensa del tipo de daño que casi no tienen */
  const sobra = i => dano !== null && (dano >= .75 && tag(O, i, 'm') && !tag(O, i, 'a') || dano <= .25 && tag(O, i, 'a') && !tag(O, i, 'm'));
  const di = (k, peso, q, t, por, f, ya = f) => { if (puestos.some(ya)) return; const i = elige(f); if (i) S.push({k, peso, q, t, por, i, sale: falta.find(j => j !== i && sobra(j)) || 0}); };
  if (mio) {
    const [k, nk, F] = mio === 'f' ? ['a', 'armadura', i => tag(O, i, 'p') || PENF.includes(i)] : ['m', 'resistencia mágica', i => PENM.includes(i)], r = top(k, 40), s = Math.round(r.slice(0, 2).reduce((a, y) => a + y[k], 0));
    if (r.length > 1 || r[0]?.[k] >= 100) di('pen', r.length + r[0][k] / 100, nom(r), nom(r) + (r.length > 1 ? ' compraron ' : ' compró ') + s + ' de ' + nk, 'atraviesa la ' + nk, F);
    const v = top('v', 800); if (v.length > 1 || v[0]?.v >= 1500) di('vid', v.length + .4, nom(v), nom(v) + (v.length > 1 ? ' llevan ' : ' lleva ') + mil(v.slice(0, 2).reduce((a, y) => a + y.v, 0)) + ' de vida en objetos', 'pega más a quien tiene mucha vida', i => PORVIDA.includes(i));
  }
  // curación comprada: la de quien va bien, o la de dos. Si dos compañeros ya la cortan, no hace falta
  const c = L.filter(r => r.cura && (r.p.k || 0) >= 3).sort((a, b) => (b.p.k || 0) - (a.p.k || 0)); if ((c.length > 1 || (c[0]?.p.k || 0) >= 4 && c[0].p.k >= (c[0].p.d || 0)) && d.aliados < 2 && !d.corto) di('cur', 1.6 + c.length * .5 + (c[0].p.k >= 6 ? .8 : 0), nom(c), nom(c) + (c.length > 1 ? ' se curan' : ' se cura') + ' con sus objetos', 'baja sus curaciones', i => tag(O, i, 'g'));
  // quien hace daño no adelanta defensa antes de tener dos objetos, salvo que ya fuera a comprar la del tipo equivocado
  if (dano !== null && (dano >= .72 || dano <= .28)) {
    const f = dano >= .72, k = f ? 'a' : 'm', pc = Math.round((f ? dano : 1 - dano) * 100), r = [...L].sort((a, b) => f ? b.f - a.f : b.h - a.h), giro = LE.giro.filter(g => (g[1] === 'f') === f).map(g => g[0]), tit = giro.length ? une(giro) + (giro.length > 1 ? ' van' : ' va') + (f ? ' de ataque' : ' de magia') + ': ' + pc + '% ' + (f ? 'físico' : 'mágico') : 'Su daño es ' + pc + '% ' + (f ? 'físico' : 'mágico');
    if (!mio || listos > 1 && t >= 900 || falta.some(sobra)) di('dan', 1.5 + (pc - 70) / 15 + giro.length * .5, nom(r), tit, f ? 'da armadura' : 'da resistencia mágica', i => tag(O, i, k), i => hecho(O, i) && tag(O, i, k));
    const b = f ? 3047 : 3111; if (!d.botasYa && t < 1200 && !l.includes(b) && pc >= 80 && bos.some(y => y[0][0] === b && y[1] >= 20)) S.push({k: 'bot', peso: 2.4, q: nom(r), t: tit, por: f ? 'dan armadura' : 'dan resistencia mágica', i: b, sale: 0});
  }
  if (mio) return S.sort((a, b) => b.peso - a.peso); // lo que sigue son objetos de tanque
  const cr = L.filter(r => r.crit).sort((a, b) => b.crit - a.crit); if (cr.length && cr.reduce((a, r) => a + r.crit, 0) > 2) di('cri', 1.7, nom(cr), nom(cr) + (cr.length > 1 ? ' van' : ' va') + ' a críticos', 'reduce los críticos', i => i === 3143);
  const ve = L.filter(r => r.vel).sort((a, b) => b.vel - a.vel); if (ve.length > 1 && ve.reduce((a, r) => a + r.vel, 0) > 2) di('vel', 1.5, nom(ve), nom(ve) + ' pegan muy rápido', 'frena sus ataques', i => i === 3110);
  return S.sort((a, b) => b.peso - a.peso);
}
/* con la build completa: cuál vender. Sale lo que no se puede llevar junto, la defensa que ya no hace falta o, si no, lo último que compraste que no cumpla ninguna razón. null: mejor dejarla igual */
export function vende(i, l, O, dano) {
  const v = l.filter(j => hecho(O, j)), jun = v.find(j => choca(i, [j])), nada = j => dano !== null && (dano >= .75 && tag(O, j, 'm') && !tag(O, j, 'a') || dano <= .25 && tag(O, j, 'a') && !tag(O, j, 'm'));
  const j = jun || v.find(nada) || (v.length > 3 ? v.at(-1) : 0); if (!j || j === i) return null; const da = O[j][4]?.[3] ?? Math.round(O[j][1] * .7); return {j, cuesta: Math.max(0, O[i][1] - da), nada: nada(j)};
}
