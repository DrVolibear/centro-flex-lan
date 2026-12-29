// Cómo cambian runas, hechizos, botas y objetos según los cinco rivales, no solo el de la línea. Lógica pura.
// Las opciones salen siempre de partidas reales; aquí solo se decide cuál conviene más contra este rival y por qué.
import {ordenar, seguro, claro, RARA} from './confianza.js?v=20261228k';
const L = t => t.split('|');
export const AMENAZAS = {
  explota: L("Zed|Talon|Kha'Zix|Rengar|Akali|Katarina|Fizz|LeBlanc|Evelynn|Qiyana|Naafiri|Ekko|Nocturne|Shaco|Pyke|Diana|Syndra|Veigar|Annie|Kassadin|Kayn|Camille|Pantheon|Elise|Nidalee|Vi|Ahri"),
  molesta: L("Xerath|Ziggs|Vel'Koz|Lux|Jayce|Nidalee|Ezreal|Varus|Zoe|Karma|Hwei|Mel|Corki|Caitlyn|Zyra|Brand|Teemo|Gangplank|Heimerdinger|Kennen|Vladimir|Cassiopeia|Orianna|Viktor|Syndra|Ashe|Sona|Seraphine|Nami|Senna|Lulu|Quinn|Vayne|Rumble|Anivia"),
  // solo lo que se puede limpiar o acortar: levantar por el aire no cuenta
  control: L("Alistar|Amumu|Annie|Ashe|Bard|Braum|Cassiopeia|Elise|Fiddlesticks|Galio|Gnar|Leona|Lissandra|Lux|Malzahar|Maokai|Morgana|Nami|Nautilus|Neeko|Nocturne|Pantheon|Rakan|Rammus|Rell|Sejuani|Seraphine|Sion|Skarner|Sona|Syndra|Taric|Thresh|Twisted Fate|Udyr|Varus|Veigar|Warwick|Zoe|Zyra"),
  suprime: L('Malzahar|Skarner|Warwick'),
  curaMucho: L('Soraka|Yuumi|Aatrox|Dr. Mundo|Vladimir|Briar|Swain|Warwick|Sylas|Illaoi'),
  curaAlgo: L("Sona|Nami|Seraphine|Olaf|Samira|Trundle|Volibear|Fiora|Bel'Veth|Fiddlesticks|Nasus|Kayn|Taric|Milio|Zaahen|Gwen"),
  escudo: L("Lulu|Janna|Karma|Ivern|Sett|Sion|Mordekaiser|Shen|Seraphine|Orianna|Riven|Milio|Renata Glasc|Udyr|Tahm Kench|Rumble|Kai'Sa|Nautilus"),
  basicos: L("Aphelios|Ashe|Bel'Veth|Caitlyn|Draven|Fiora|Irelia|Jax|Jinx|Kai'Sa|Kalista|Kindred|Kog'Maw|Lucian|Master Yi|Nilah|Quinn|Samira|Sivir|Smolder|Tristana|Trundle|Tryndamere|Twitch|Vayne|Viego|Xayah|Yasuo|Yone|Yunara|Zeri|Gnar|Akshan|Jhin|Miss Fortune|Graves|Xin Zhao"),
  critico: L("Aphelios|Ashe|Caitlyn|Draven|Jhin|Jinx|Lucian|Miss Fortune|Nilah|Samira|Sivir|Smolder|Tristana|Tryndamere|Twitch|Xayah|Yasuo|Yone|Yunara|Zeri|Akshan|Quinn"),
  oculto: L("Akali|Evelynn|Kha'Zix|Pyke|Rengar|Senna|Shaco|Teemo|Twitch|Vayne|Wukong|Akshan"),
};
const y = l => l.length > 1 ? l.slice(0, -1).join(', ') + (/^h?i(?!e)/i.test(l.at(-1)) ? ' e ' : ' y ') + l.at(-1) : l[0] || '', pl = (l, uno, mas) => l.length > 1 ? mas : uno;
const n = l => l?.length || 0, tope = (v, m) => Math.max(-m, Math.min(m, v)), suave = (w, j, k) => (w + k * .5) / (j + k) * 100;

/* las amenazas de una composición, para sumarlas a su perfil */
export function amenazas(e) {
  const de = k => e.filter(c => AMENAZAS[k].includes(c));
  return {explota: de('explota'), molesta: de('molesta'), control: de('control'), suprime: de('suprime'), curaMucho: de('curaMucho'), curaAlgo: de('curaAlgo'), escudo: de('escudo'), basicos: de('basicos'), critico: de('critico'), oculto: de('oculto')};
}
/* qué parte de su daño es físico: el soporte, los de frente y quien pega de los dos tipos pesan la mitad */
export function reparto(p) {
  const pega = l => l.reduce((a, c) => a + (c === p.sop || p.frente.includes(c) || p.fis.includes(c) && p.mag.includes(c) ? .5 : 1), 0), f = pega(p.fis), m = pega(p.mag);
  return {f, m, fis: p.casiFis || f >= 2.5 && f > m * 1.6 || f >= 1.5 && !m, mag: p.casiMag || m >= 2.5 && m > f * 1.6 || m >= 1.5 && !f};
}

/* ---------- objetos ---------- */
const AGUANTA = [3157, 3026, 6673, 3053, 3156, 3110, 3143], PORVIDA = [3153, 6653, 3302], CORTAHECHIZO = [3102, 3814];
/* cuánto conviene un objeto contra este rival, de -.4 a .8, y el motivo que más pesa */
export function pide(i, tag, p) {
  const m = [], si = (v, t) => m.push([v, t]), {fis, mag} = reparto(p), cu = n(p.cura), fr = n(p.frente), g = tag(i, 'g');
  if (g && cu > 1) si(cu > 2 ? .65 : .55, 'Corta las curaciones de ' + y(p.cura));
  else if (g && n(p.curaMucho)) si(.34, 'Corta las curaciones de ' + y(p.curaMucho));
  if (fis && tag(i, 'a')) si(p.casiFis ? .45 : .38, 'Da armadura: el rival pega sobre todo físico');
  if (mag && tag(i, 'm')) si(p.casiMag ? .45 : .38, 'Da resistencia mágica: el rival pega sobre todo mágico');
  if (tag(i, 'p') || i === 3135 || i === 3137) fr > 1 ? si(fr > 2 ? .48 : .35, 'Atraviesa las defensas de ' + y(p.frente.slice(0, 3))) : p.sinFrente && si(-.12, '');
  else if (PORVIDA.includes(i) && fr > 1) si(fr > 2 ? .35 : .25, 'Quita según la vida: sirve contra ' + y(p.frente.slice(0, 3)));
  if (AGUANTA.includes(i)) {
    // Fauces solo sirve contra daño mágico; Corazón de Hielo y Randuin, contra físico
    const q = [...new Set([...p.salto, ...(p.explota || [])])].filter(c => i === 3156 ? p.mag.includes(c) : i === 3110 || i === 3143 ? p.fis.includes(c) : true);
    if (q.length) si([.14, .32, .42, .48][Math.min(3, q.length - 1)], 'Ayuda a aguantar a ' + y(q.slice(0, 3)));
  }
  if (i === 3143 && n(p.critico) > 1) si(.35, 'Reduce los críticos de ' + y(p.critico));
  if (i === 3110 && n(p.basicos) > 1) si(.3, 'Frena los ataques de ' + y(p.basicos.slice(0, 3)));
  if (i === 3075 && n(p.basicos) > 1) si(.18, 'Devuelve daño a ' + y(p.basicos.slice(0, 3)));
  if (i === 3139) n(p.suprime) ? si(.5, 'Quita la definitiva de ' + y(p.suprime)) : n(p.control) > 2 && si(.3, 'Quita el control de ' + y(p.control.slice(0, 3)));
  if (CORTAHECHIZO.includes(i)) { const q = [...new Set([...p.gancho, ...(p.suprime || [])])]; if (q.length) si(.2, 'Bloquea una habilidad de ' + y(q)); }
  if (i === 6695 && n(p.escudo) > 1) si(.4, 'Rompe los escudos de ' + y(p.escudo.slice(0, 3)));
  if (fis && (tag(i, 'm') && !tag(i, 'a') || i === 3156) || mag && tag(i, 'a') && !tag(i, 'm') && i !== 3157) si(p.casiFis || p.casiMag ? -.4 : -.2, '');
  m.sort((a, b) => b[0] - a[0]);
  // si hay un motivo con nombres, se muestra ese y no el general
  const v = m.filter(q => q[0] >= .12 && q[1]), t = (v.find(q => !q[1].startsWith('Da ')) || v[0])?.[1] || '';
  return [Math.min(.8, m.reduce((a, q, k) => a + (k && q[0] > 0 ? q[0] * .4 : q[0]), 0)), t];
}

/* ---------- runas, hechizos y botas ---------- */
/* puntos de porcentaje que se suman a lo que gana cada cosa, con su motivo. yo: {c, r, quieto, blando}; en: los cinco por línea */
export function pesos(p, yo, en) {
  const W = {ru: {}, sp: {}, bo: {}, st: {}, fr: {}}, si = (g, i, v, t) => { const x = W[g][i] ??= {v: 0, t: '', m: 0}; x.v += v; if (v > x.m) { x.m = v; x.t = t; } };
  const linea = (yo.r === 1 ? [] : yo.r > 2 ? [en[3], en[4]] : [en[yo.r]]).filter(Boolean), aqui = k => (p[k] || []).filter(c => linea.includes(c)), {fis, mag} = reparto(p);
  const asalto = [...new Set([...p.salto, ...p.explota])], pk = aqui('molesta'), ex = asalto.filter(c => linea.includes(c)), ct = p.control, fr = p.frente, medio = y(asalto.slice(0, 3));
  // aguantar la línea y los asesinos
  if (ex.length) si('ru', 8473, 1.3 * ex.length, 'Reduce el daño del primer golpe de ' + y(ex));
  if (asalto.length > ex.length) si('ru', 8473, .4 * (asalto.length - ex.length), 'Reduce el daño del primer golpe de ' + medio);
  if (pk.length) { si('ru', 8444, 1.2 * pk.length, 'Recupera vida cuando ' + y(pk) + pl(pk, ' molesta', ' molestan') + ' de lejos'); si('ru', 8345, .7 * pk.length, 'Ayuda a aguantar la línea contra ' + y(pk)); si('st', 1054, 1.6 * pk.length, 'Recupera vida en línea contra ' + y(pk)); si('sp', 12, .7 * pk.length, 'Permite volver a la línea contra ' + y(pk)); }
  if (asalto.length > 1) { si('ru', 8465, .7 * asalto.length, 'Protege a un compañero de ' + medio); si('ru', 8439, .4 * asalto.length, 'Aguanta la entrada de ' + medio); si('ru', 8351, .3 * asalto.length, 'Frena a ' + medio); }
  // mucho control
  if (ct.length > 2) { const t = y(ct.slice(0, 3)); si('ru', 8242, .6 * (ct.length - 1), 'Da tenacidad contra ' + t); si('fr', 5013, .6 * (ct.length - 1), 'Reduce el control de ' + t); }
  // contra tanques, daño sostenido; contra blandos, explosión
  if (fr.length > 1) { const t = y(fr.slice(0, 3)), k = fr.length - 1; si('ru', 8017, .9 * k, 'Pega más a los que tienen mucha vida: ' + t); for (const i of [8010, 8008]) si('ru', i, .7 * k, 'Daño sostenido contra ' + t); for (const i of [8112, 9923, 8128]) si('ru', i, -.5 * k, ''); }
  if (p.sinFrente) { si('ru', 8014, 1, 'Remata rápido: el rival no tiene frente'); for (const i of [8112, 9923, 8128]) si('ru', i, .8, 'Explota a un rival sin frente'); }
  // hechizos
  const cu = ct.filter(c => !p.suprime.includes(c));
  if (cu.length > 2 && (yo.blando || yo.quieto)) si('sp', 1, .9 * (cu.length - 1), 'Quita el control de ' + y(cu.slice(0, 3)));
  if (asalto.length) { const k = asalto.length + ex.length * .5; if (yo.blando) si('sp', 21, .8 * k, 'Absorbe la explosión de ' + medio); si('sp', 3, (yo.r === 4 ? 1.1 : .7) * k, 'Frena a ' + medio); }
  { const h = [...new Set([...aqui('curaMucho'), ...aqui('curaAlgo')])]; if (h.length) si('sp', 14, 1.1 * h.length, 'Corta las curaciones de ' + y(h) + ' en línea'); else if (n(p.curaMucho) > 1) si('sp', 14, .8, 'Corta las curaciones de ' + y(p.curaMucho)); }
  if (ct.length > 2) si('sp', 6, -.5 * (ct.length - 2), '');
  // botas
  if (ct.length > 1) si('bo', 3111, .7 * (ct.length - 1), 'Reducen el control de ' + y(ct.slice(0, 3)));
  if (mag) si('bo', 3111, 1.3, 'El rival pega sobre todo mágico');
  if (n(p.basicos) > 1) si('bo', 3047, .8 * (n(p.basicos) - 1), 'Reducen los ataques básicos de ' + y(p.basicos.slice(0, 3)));
  if (fis) { si('bo', 3047, 1.4, 'El rival pega sobre todo físico'); si('bo', 3111, -.8, ''); }
  if (mag) si('bo', 3047, -1.4, '');
  return W;
}

/* reordena las opciones leídas; cada una guarda su motivo. gana: false respeta el orden de «Más usadas» */
// el ajuste tiene tope: decide entre opciones parecidas, no tapa a la que gana claramente más
export function adaptar(o, p, yo, en, gana = true) {
  if (!o || !p.n) return o;
  const W = pesos(p, yo, en), val = (g, i) => W[g][i]?.v || 0, mot = (g, i) => W[g][i]?.v >= .6 && W[g][i].t || '';
  const lista = (l, g, min) => {
    const max = Math.max(...l.map(x => x[1]), 1), b = x => tope(x[0].reduce((a, i) => a + val(g, i), 0), 2.5);
    const r = l.map(x => { const i = [...x[0]].sort((a, c) => val(g, c) - val(g, a))[0], t = mot(g, i); return [x[0], x[1], x[2], t ? [i, t] : null]; });
    return gana || g === 'bo' ? ordenar(r, x => x[1], x => x[2], Math.max(5, max * min), b) : r;
  };
  // runas: primero la página entera, después el cambio más usado y, si hace falta, una runa por otra de la misma fila
  const bru = v => tope([...v[1], ...v[3]].reduce((a, i) => a + val('ru', i), 0) + val('fr', v[4][2]), 3);
  let ru = o.ru.map(x => {
    const v = x.v.map(q => [...q]), max = Math.max(...v.map(q => q[5]), 1), pt = (q, i) => i && q[5] < Math.max(40, max * .05) ? -99 : seguro(q[6], q[5]) + bru(q);
    let m = x.m ?? 0; if (gana) v.forEach((q, i) => { if (pt(q, i) > pt(v[m], m) + .3 && (bru(q) > bru(v[m]) || claro([q[5], q[6]], [v[m][5], v[m][6]]))) m = i; });
    let q = v[m], A = [...q[1]], C = [...q[3]], S = [...q[4]], toca = false;
    for (const [a, b] of [[8473, 8444], [8444, 8473], [8014, 8017], [8017, 8014]]) for (const l of [A, C]) { const i = l.indexOf(a); if (i >= 0 && !toca && val('ru', b) - val('ru', a) >= 1) { l[i] = b; toca = true; } }
    if (S[2] !== 5013 && val('fr', 5013) >= 1.8) { S[2] = 5013; toca = true; }
    if (toca) { q = [q[0], A, q[2], C, S, q[5], q[6]]; const ya = v.findIndex(z => z[1].join() === A.join() && z[3].join() === C.join() && z[4].join() === S.join()); if (ya >= 0) m = ya; else { v.push(q); m = v.length - 1; } }
    v.forEach(z => { z[7] = [...z[1], ...z[3]].map(i => [i, mot('ru', i)]).concat([[z[4][2], mot('fr', z[4][2])]]).filter(z => z[1]); });
    return {...x, v, m, b: x.b, pt: bru(v[m])};
  });
  if (gana && ru.length) { const max = Math.max(...ru.map(x => x.n), 1), min = Math.max(max * RARA, Math.min(60, max * .12)); ru = ordenar(ru, x => x.n, x => x.w, min, x => x.pt); }
  const pocas = Math.max(8, Math.max(...o.st.map(x => x[1]), 1) * .02);
  let st = lista(o.st, 'st', .02); if (st.length && !W.st[1054]) st = o.st; else st = [...st].sort((a, c) => (c[3] ? 1 : 0) * (c[1] >= pocas) - (a[3] ? 1 : 0) * (a[1] >= pocas) || c[1] - a[1]);
  return {...o, ad: 1, ru, sp: lista(o.sp, 'sp', .03), bo: lista(o.bo, 'bo', .04), st};
}
/* las rutas de objetos y su tercer objeto, con lo que pide el rival */
export function adaptarRutas(G, tag, p, gana = true) {
  if (!p.n || !G.length) return G;
  const pt = l => l.reduce((a, i) => a + pide(i, tag, p)[0], 0);
  const r = G.map(g => { const top = Math.max(...g.v.map(v => v.n), 1), s = v => (v.n < Math.max(5, top * .08) ? -99 : 0) + 2 * Math.log(v.n / top) + (suave(v.w, v.n, 60) - 50) * .2 + pt(v.fin) * 10; return {...g, v: g.v.length > 1 ? [...g.v].sort((a, b) => s(b) - s(a)) : g.v}; });
  if (!gana) return r;
  const max = Math.max(...r.map(g => g.n), 1), bono = new Map(r.map(g => [g, tope(pt(g.gr.slice(0, 2)) * 6, 3)]));
  return ordenar(r, g => g.n, g => g.w, Math.max(max * .04, Math.min(60, max * .12)), g => bono.get(g));
}

/* cuánto piden estos rivales los dos primeros objetos de una build: sirve para saber si de verdad cambió por ellos */
export const pideRuta = (g, tag, p) => g.gr.slice(0, 2).reduce((a, i) => a + pide(i, tag, p)[0], 0);
/* el motivo que más pesa de una build contra este rival: [objeto, texto], o nada */
export function motivoRuta(g, tag, p) {
  return [...new Set([...g.gr.slice(0, 2), ...(g.v[0]?.fin || [])])].map(i => [i, ...pide(i, tag, p)]).filter(x => x[1] >= .12 && x[2]).sort((a, b) => b[1] - a[1]).map(x => [x[0], x[2]])[0] || null;
}

/* ---------- lo que la persona eligió a mano se conserva aunque cambie el orden ---------- */
const id = {ru: x => [x.a, x.b, x.v[0][1][0]].join(), sp: x => [...x[0]].sort().join(), bo: x => x[0].join(), st: x => x[0].join(), sk: x => x.mx}, rv = v => [v[1], v[3], v[4]].join('/');
export function conserva(e, a, Ga, o, G) {
  const r = {}; if (!a || !o) return r;
  for (const k in id) if (k in e) { const x = a[k][e[k]], i = x ? o[k].findIndex(z => id[k](z) === id[k](x)) : -1; if (i >= 0) r[k] = i; }
  if ('rv' in e) { const x = a.ru[e.ru || 0], z = x && o.ru.findIndex(q => id.ru(q) === id.ru(x)); if (z >= 0) { const i = x.v[e.rv] ? o.ru[z].v.findIndex(q => rv(q) === rv(x.v[e.rv])) : -1; if (i >= 0) { r.ru = z; r.rv = i; } } }
  if (e.hz) r.hz = e.hz;
  if ('g' in e || 'v' in e) { const g = Ga.find(q => q.id === e.g) || Ga[0], h = g && G.find(q => q.id === g.id); if (h) { r.g = h.id; const v = g.v[e.v], i = v && !('g' in e && !e.v) ? h.v.findIndex(q => q.fin.join() === v.fin.join()) : -1; if (i > 0) r.v = i; } }
  return r;
}
