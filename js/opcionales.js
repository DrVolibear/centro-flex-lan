// Objetos opcionales de una partida: qué comprar si algo del rival se complica, y en lugar de qué. Lógica pura.
// Solo propone objetos que ese campeón ya compra en partidas reales; aquí se decide cuál sirve contra estos cinco y por qué.
import {choca} from './builds.js?v=20261224s';
import {pide} from './adaptar.js?v=20261224s';
const SOPORTE = 'Leona|Nautilus|Alistar|Braum|Rell|Taric|Thresh|Blitzcrank|Rakan|Janna|Lulu|Milio|Soraka|Yuumi|Sona|Nami|Renata Glasc|Bard|Tahm Kench'.split('|');
const AGUANTA = [3157, 3026, 6673, 3053, 3156], PORVIDA = [3153, 6653, 3302];
const une = (l, c) => l.length > 1 ? l.slice(0, -1).join(', ') + (c === 'o' ? (/^h?o/i.test(l.at(-1)) ? ' u ' : ' o ') : /^h?i(?!e)/i.test(l.at(-1)) ? ' e ' : ' y ') + l.at(-1) : l[0] || '';

/* lo mismo, desde lo que ya leyó la página: o = opciones del campeón, x = lo elegido, z = la compra armada */
export function deBuild(O, o, x, z, p, tope = 3) {
  const fin = [...z.ruta]; fin.splice(1, 0, z.bota?.[0] || z.botas || 0);
  return opcionales({O, la: [...(o.lo || o.la), ...(x.i4 || []), ...(x.i5 || []), ...(x.i6 || [])].filter(Boolean).map(y => [[y[0]].flat()[0], y[1], y[2]]), bo: o.bo, fin: fin.filter(Boolean), p, af: x.af}, tope);
}
/* q = {O: objetos, la: [[id, partidas, ganadas]], bo: botas, fin: la compra final, p: perfil del rival, af: cuánto pega con la build} */
export function opcionales({O, la, bo, fin, p, af}, tope = 3) {
  const tag = (i, t) => !!O[i]?.[2].includes(t), M = new Map(), hay = p.n > 0, dos = l => l.slice(0, 2), v = (l, uno, mas) => l.length > 1 ? mas : uno;
  for (const [i, n, w] of la) if (O[i] && O[i][1] >= 2000 && !tag(i, 'b') && i !== 3041 && !fin.includes(i) && n >= 30 && !(M.get(i)?.[1] >= n)) M.set(i, [i, n, w]);
  // ni objetos de mago para quien no lleva ninguno, ni de ataque para quien no pega con ataques
  const lleva = t => fin.some(i => tag(i, t)), magia = lleva('h'), ataque = lleva('f') || lleva('c'); for (const i of [...M.keys()]) if (tag(i, 'h') && !magia || !tag(i, 'h') && (tag(i, 'f') || tag(i, 'c')) && !ataque) M.delete(i);
  const max = Math.max(...[...M.values()].map(x => x[1]), 1);
  // quién pega de verdad: el soporte y quien mezcla los dos tipos solo cuentan si no hay otro
  const pega = l => { const q = l.filter(c => c !== p.sop && !SOPORTE.includes(c)), r = q.filter(c => !(p.fis.includes(c) && p.mag.includes(c))); const d = (r.length ? r : q), s = d.filter(c => !p.frente.includes(c)); return s.length ? s : d; };
  const mag = pega(p.mag), fis = pega(p.fis), cura = [...new Set([...(p.curaMucho || []), ...p.cura])], asalto = [...new Set([...p.salto, ...(p.explota || [])])].filter(c => c !== p.sop && !SOPORTE.includes(c)), S = [];
  const si = (k, peso, t, f, c = []) => S.push({k, peso, t, f, c});
  if (!hay || mag.length) si('mag', hay ? mag.length + (fin.some(i => tag(i, 'm')) ? 0 : 1.5) : 3, hay ? `Si ${une(dos(mag), 'o')} ${v(mag, 'va', 'van')} ganando` : 'Si pegan mágico', i => tag(i, 'm'), mag);
  if (!hay || fis.length) si('fis', hay ? fis.length + (fin.some(i => tag(i, 'a')) ? 0 : 1.5) : 2.9, hay ? `Si ${une(dos(fis), 'o')} ${v(fis, 'va', 'van')} ganando` : 'Si pegan físico', i => tag(i, 'a'), fis);
  if ((!hay || cura.length) && !fin.some(i => tag(i, 'g'))) si('cur', hay ? 2.6 + cura.length * .4 : 2.8, hay ? `Si ${une(dos(cura))} se ${v(cura, 'cura', 'curan')} mucho` : 'Si se curan mucho', i => tag(i, 'g'), cura);
  if (!hay || p.frente.length > 1) si('tan', hay ? p.frente.length - .1 : 2.7, hay ? `Si ${une(dos(p.frente))} aguantan demasiado` : 'Contra tanques', i => tag(i, 'p') || i === 3135 || i === 3137 || PORVIDA.includes(i), p.frente);
  if (asalto.length) si('sal', 1.4 + asalto.length * .3, `Si ${une(dos(asalto), 'o')} te ${v(asalto, 'salta', 'saltan')} encima`, i => AGUANTA.includes(i), asalto);
  if ((p.escudo || []).length > 1) si('esc', 1.8, `Si los escudos de ${une(dos(p.escudo))} estorban`, i => i === 6695, p.escudo);
  const r = [], ya = new Set(), botas = fin.find(i => tag(i, 'b')), puede = i => i !== botas && (bo || []).find(x => x[0][0] === i && x[1] >= 20);
  // las botas: tenacidad contra mucho control, armadura contra muchos básicos
  const b = botas && hay && ((p.control || []).length > 2 && puede(3111) ? [3111, `Si el control de ${une(dos(p.control))} no te deja jugar`, p.control.length * .75, p.control] : (p.basicos || []).length > 1 && puede(3047) ? [3047, `Si ${une(dos(p.basicos))} te pegan mucho`, p.basicos.length * .75, p.basicos] : null);
  if (b) { const x = puede(b[0]); r.push({k: 'bot', t: b[1], i: b[0], por: botas, n: x[1], w: x[2], peso: b[2], mas: [], c: b[3]}); }
  for (const s of S.sort((a, c) => c.peso - a.peso)) {
    const nota = ([i, n, w]) => ((w + 40) / (n + 80) - .5) * 5 + Math.log10(n / max) * .35 + (af ? af(i) : 0) + (hay ? pide(i, (j, t) => tag(j, t), p)[0] : 0);
    const l = [...M.values()].filter(x => s.f(x[0]) && !ya.has(x[0]) && !fin.some(j => choca(x[0], [j]) && s.f(j))).sort((a, c) => nota(c) - nota(a)); if (!l.length) continue;
    const [i, n, w] = l[0]; ya.add(i);
    // sale lo que no se puede tener junto; si no, de los últimos, el que menos hace falta
    const gr = fin.filter(j => !tag(j, 'b') && (O[j]?.[1] || 0) >= 1500), jun = gr.find(j => choca(i, [j])), tarde = gr.slice(Math.min(3, Math.max(1, gr.length - 2))), falta = j => (s.k === 'mag' && tag(j, 'm') || s.k === 'fis' && tag(j, 'a') ? 2 : 0) + (tag(j, 'g') && cura.length ? 1 : 0) + (hay ? pide(j, (q, t) => tag(q, t), p)[0] : 0) - gr.indexOf(j) * .03;
    r.push({k: s.k, t: s.t, i, por: jun || [...tarde].sort((a, c) => falta(a) - falta(c))[0] || 0, n, w, peso: s.peso, mas: l.slice(1, 3).map(x => x[0]), c: s.c});
  }
  // si hay pocos, la alternativa que mejor le va a este campeón con esta forma de armarlo
  if (r.length < 2) {
    const sirve = ([i, n, w]) => !ya.has(i) && n >= Math.max(60, max * .02) && w / n >= .5 && !fin.some(j => choca(i, [j])) && (!af || af(i) >= 0);
    const l = [...M.values()].filter(sirve).map(x => [((x[2] + 40) / (x[1] + 80) - .5) * 5 + Math.log10(x[1] / max) * .35 + (af ? af(x[0]) : 0) + (hay ? pide(x[0], (j, t) => tag(j, t), p)[0] : 0), x]).sort((a, c) => c[0] - a[0]).map(x => x[1]);
    for (const [i, n, w] of l.slice(0, 2 - r.length)) r.push({k: 'otra', t: 'Otra opción que le funciona', i, por: fin.filter(j => !tag(j, 'b') && (O[j]?.[1] || 0) >= 1500).at(-1) || 0, n, w, peso: 0, mas: []});
  }
  return r.sort((a, c) => c.peso - a.peso).slice(0, tope);
}
