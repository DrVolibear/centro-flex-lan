// Qué elegir según el draft rival. Lógica pura: recibe datos ya leídos y devuelve puntos con sus motivos.
import {amenazas} from './adaptar.js?v=20261227k';
const L = t => t.split('|');
const TANQUES = L("Kog'Maw|Vayne|Fiora|Gwen|Trundle|Cassiopeia|Brand|Lillia|Bel'Veth|Master Yi|Varus");
const PROTEGE = L('Lulu|Janna|Milio|Braum|Thresh|Alistar|Poppy|Taric|Renata Glasc|Tahm Kench|Shen|Karma|Morgana');
const CORTA = L('Janna|Gragas|Poppy|Milio|Xayah|Morgana|Anivia|Vex|Cassiopeia|Taliyah');
const ARMADURA = L('Malphite|Rammus|Shen|Jax'), MAGICA = L('Galio|Kassadin|Dr. Mundo');
const CURA = L('Soraka|Yuumi|Sona|Nami|Seraphine|Aatrox|Dr. Mundo|Vladimir|Sylas|Warwick|Swain|Briar|Illaoi');
const adj = (w, l) => (w + 5) / (w + l + 10), y = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l.at(-1) : l[0] || '';

/* cómo es la composición rival; T trae las etiquetas de campeones que ya usa la página */
export function perfil(en, T) {
  const e = en.filter(Boolean), de = k => e.filter(c => T[k].includes(c));
  const p = {n: e.length, frente: de('FRONT'), inicio: de('INIT'), gancho: de('HOOK'), salto: de('DIVE'), quieto: de('STILL'), cura: e.filter(c => CURA.includes(c)), fis: e.filter(T.phys), mag: e.filter(T.mag), sop: en[4] || '', ...amenazas(e)};
  p.casiFis = e.length >= 3 && p.fis.length >= e.length - 1 && p.mag.length <= 1;
  p.casiMag = e.length >= 3 && p.mag.length >= e.length - 1 && p.fis.length <= 1;
  p.sinFrente = e.length >= 3 && !p.frente.length;
  return p;
}
export function consejos(p) {
  const l = [];
  if (p.salto.length > 1) l.push(y(p.salto) + ' saltan encima: elijan a alguien que proteja al tirador y no se separen.');
  if (p.gancho.length) l.push(y(p.gancho) + (p.gancho.length > 1 ? ' traen' : ' trae') + ' gancho: quédense detrás de los súbditos y eviten tiradores sin escape.');
  if (p.frente.length > 1) l.push('Tienen frente (' + y(p.frente) + '): hace falta daño sostenido, no solo explosión.');
  if (p.sinFrente) l.push('No tienen frente: quien entre rápido llega directo a sus carries.');
  if (p.casiFis) l.push('Casi todo su daño es físico: armadura pronto.');
  if (p.casiMag) l.push('Casi todo su daño es mágico: resistencia mágica pronto.');
  if (p.suprime.length) l.push(y(p.suprime) + (p.suprime.length > 1 ? ' inmovilizan' : ' inmoviliza') + ' a uno solo con su definitiva: no dejen solo a su carry.');
  else if (p.control.length > 2) l.push('Mucho control (' + y(p.control.slice(0, 4)) + '): sepárense en las peleas y piensen en Botas de Mercurio.');
  if (p.cura.length > 1) l.push(y(p.cura) + ' se curan mucho: alguien compra cortacuraciones.');
  if (p.molesta.length > 2) l.push(y(p.molesta.slice(0, 4)) + ' pegan de lejos: entren rápido o no se queden mirando.');
  if (p.oculto.length > 1) l.push(y(p.oculto) + ' se hacen invisibles: compren Centinelas de Control.');
  return l.slice(0, 5);
}
/* cuánto ayuda conocer un campeón de antes: cuenta menos mientras más partidas tenga esta temporada */
export const deAntes = (ma, tot) => !ma || ma[1] < 2e4 ? 0 : Math.min(10, 2 + Math.log2(ma[1] / 2e4) * 2) * (1 - Math.min(tot, 15) / 15);
/* x = {c, r, ma: [nivel, puntos] de maestría, solo, flex, jun, tier, rival, rivalTier, duelo, libres, otros, parejas, p, T, nombre, linea, S} */
export function puntuar(x) {
  const {c, r, p, T, S} = x, m = [], n = a => a ? a[0] + a[1] : 0, si = (v, t, k = '') => m.push({v, t, k});
  const s = n(x.solo), f = n(x.flex), j = n(x.jun), cola = x.junta ? 'clasificatoria' : 'SoloQ'; // de quien no es del equipo, OP.GG da SoloQ y Flex juntos
  // 1. con qué es bueno cada uno
  if (s) { const v = (adj(...x.solo) - .5) * 70; si(v, s < 3 ? '' : v >= 0 ? 'Le va bien en ' + cola + ': ' + x.solo.join('-') : 'En ' + cola + ' pierde más: ' + x.solo.join('-')); }
  if (f) { const v = (adj(...x.flex) - .5) * 80; si(v, f < 3 ? '' : v >= 0 ? 'Le va bien en Flex: ' + x.flex.join('-') : 'En Flex pierde más: ' + x.flex.join('-')); }
  if (j > 1) { const v = (adj(...x.jun) - .5) * 30; si(v, 'Jugando con ustedes va ' + x.jun.join('-')); }
  const tot = s + f; if (!x.ajeno) si(tot ? Math.min(tot, 15) / 15 * 13 - 10 : -14, tot ? tot < 5 ? 'Lo ha jugado muy poco esta temporada' : tot >= 20 ? 'Lo domina: ' + tot + ' partidas' : '' : x.junta ? 'No está entre sus más jugados' : 'No lo ha jugado esta temporada');
  if (!x.ajeno) { const v = deAntes(x.ma, tot); si(v, v >= 1 ? 'Lo conoce de antes: maestría ' + x.ma[0] : ''); }
  // 2. parche
  if (x.tier) si(x.pts * 7, 'Tier ' + x.tier.t + ' en ' + x.linea + ' este parche', 'tier');
  // 3. rival directo
  if (x.rival) {
    // con el dato exacto de la línea se usa ese; si no, las listas de quién le gana a quién
    if (x.cara?.n >= 100) { const {w, n} = x.cara, v = Math.max(-14, Math.min(14, (w - 50) * n / (n + 150) * 2.6)), d = w.toFixed(1).replace('.', ','); si(v, Math.abs(v) < 2 ? '' : v > 0 ? 'Le gana a ' + x.rival + ' en línea: ' + d + '%' : x.rival + ' le gana en línea: solo gana el ' + d + '%', 'rival'); }
    else { if (x.rivalTier?.g.includes(c)) si(11, 'Le gana a ' + x.rival + ' en ' + x.linea, 'rival');
      if (x.tier?.g.includes(x.rival)) si(-11, x.rival + ' le gana en ' + x.linea, 'rival'); }
    if (x.duelo) { const v = (adj(x.duelo.w, x.duelo.l) - .5) * 25; if (Math.abs(v) > 1) si(v, x.nombre + ' va ' + x.duelo.w + '-' + x.duelo.l + ' contra ' + x.rival + ' en SoloQ', 'duelo'); }
  } else if (x.libres.length > 2) si(-4, 'Todavía le pueden responder con ' + y(x.libres.slice(0, 2)), 'libres');
  // 4. composición rival
  if (T.STILL.includes(c)) {
    if (p.gancho.length) si(-6, 'No tiene escape contra el gancho de ' + y(p.gancho), 'gancho');
    if (p.salto.length) si(-3.5 * Math.min(3, p.salto.length), 'Sufre contra ' + y(p.salto) + (p.salto.length > 1 ? ', que le saltan encima' : ', que le salta encima'), 'salto');
  }
  if (PROTEGE.includes(c) && p.salto.length) si([4, 8, 10][Math.min(2, p.salto.length - 1)], 'Protege de ' + y(p.salto), 'protege');
  if (CORTA.includes(c) && p.inicio.length > 1) si(2 * Math.min(4, p.inicio.length - 1), 'Frena las entradas de ' + y(p.inicio.slice(0, 2)), 'corta');
  if (TANQUES.includes(c) && p.frente.length) si([2.5, 7, 10][Math.min(2, p.frente.length - 1)], 'Derrite a ' + y(p.frente.slice(0, 3)), 'derrite');
  if (T.FRONT.includes(c) && T.phys(c) && TANQUES.includes(x.rival)) si(-4, x.rival + ' derrite a los de frente', 'derretido');
  if (T.DIVE.includes(c) && p.sinFrente) si(6, 'Entra fácil: el rival no tiene frente', 'entra');
  else if (T.DIVE.includes(c) && p.quieto.length && r !== 4) si(4, 'Llega a ' + y(p.quieto) + ', que no tiene escape'.replace('tiene', p.quieto.length > 1 ? 'tienen' : 'tiene'), 'llega');
  if (ARMADURA.includes(c) && p.casiFis) si(7, 'Aguanta muy bien: el rival es casi todo físico', 'casi');
  else if (ARMADURA.includes(c) && p.basicos.length > 1) si(2.5 * Math.min(3, p.basicos.length), 'Castiga los ataques básicos de ' + y(p.basicos.slice(0, 3)), 'basicos');
  if (MAGICA.includes(c) && p.casiMag) si(7, 'Aguanta muy bien: el rival es casi todo mágico', 'casi');
  if (p.molesta.length > 2 && T.DIVE.includes(c)) si(4, 'Llega rápido a los que pegan de lejos', 'lejos');
  if (p.molesta.length > 2 && r === 4 && T.INIT.includes(c)) si(4, 'Puede iniciar contra los que pegan de lejos', 'lejos');
  // 5. lo que le falta a nuestro equipo
  const o = x.otros.filter(Boolean);
  if (o.length > 1) {
    if (T.INIT.includes(c) && !o.some(k => T.INIT.includes(k))) si(6, 'Les falta quien inicie', 'inicia');
    if (T.FRONT.includes(c) && !o.some(k => T.FRONT.includes(k))) si(6, 'Les falta frente', 'frente');
    if (r !== 4) { const d = x.otros.slice(0, 4).filter(Boolean), F = d.filter(T.phys).length, M = d.filter(T.mag).length;
      if (F > 1 && !M) T.mag(c) ? si(6, 'Les falta daño mágico', 'dano') : si(-5, 'Sería casi todo daño físico', 'dano');
      if (M > 1 && !F) T.phys(c) ? si(6, 'Les falta daño físico', 'dano') : si(-5, 'Sería casi todo daño mágico', 'dano'); }
  }
  for (const j of x.juntos || []) si(Math.max(-5, Math.min(5, j.v * 1.6)), Math.abs(j.v) < .8 ? '' : 'Con ' + j.c + (j.v > 0 ? ' gana más de lo normal: ' : ' gana menos de lo normal: ') + j.p.toFixed(1).replace('.', ',') + '%', 'con ' + j.c);
  if (x.parejas.length) si(4, 'Ya ganaron juntos con ' + y(x.parejas.slice(0, 2)), 'parejas');
  const v = 50 + m.reduce((a, b) => a + b.v, 0), t = m.filter(b => b.t);
  return {c, v: Math.max(1, Math.min(99, Math.round(v))), bruto: v, det: m, pro: t.filter(b => b.v >= 1).sort((a, b) => b.v - a.v).map(b => b.t), con: t.filter(b => b.v <= -1).sort((a, b) => a.v - b.v).map(b => b.t)};
}
/* por qué subió o bajó la nota de un campeón entre dos momentos del draft (dos resultados de puntuar): solo lo que de verdad cambió, lo que más pesa primero.
   sube = se buscan las razones para subir (true) o para bajar (false) */
const SEFUE = {libres: 'Quedan menos campeones que le respondan', inicia: 'Ya tienen quien inicie', frente: 'Ya tienen frente', entra: 'El rival ya tiene frente', casi: 'El rival ya reparte mejor su daño'};
export function cambios(a, b, sube) {
  if (!a?.det || !b?.det) return []; const A = {}, B = {}; for (const [o, l] of [[A, a.det], [B, b.det]]) for (const q of l) if (q.k) { const z = o[q.k] ??= {v: 0, t: ''}; z.v += q.v; z.t ||= q.t; }
  return [...new Set([...Object.keys(A), ...Object.keys(B)])].map(k => { const p = A[k], q = B[k], d = (q?.v || 0) - (p?.v || 0); return {d, t: q ? q.t && (q.v > 0) === sube ? q.t : '' : k === 'dano' ? p.v > 0 ? 'Ya tienen ese tipo de daño' : 'Ya no sería todo un mismo daño' : SEFUE[k] || ''}; })
    .filter(q => q.t && (sube ? q.d >= 1 : q.d <= -1)).sort((x, z) => Math.abs(z.d) - Math.abs(x.d)).slice(0, 2).map(q => q.t);
}
/* reparte a los rivales en su línea más probable; los que ya estaban puestos pesan para quedarse */
export function repartir(en, nuevo, share, fijos = []) {
  const E = en.map((c, r) => ({c, r})).filter(x => x.c); E.push({c: nuevo, r: -1});
  let best = null; const go = (i, used, v, a) => { if (i === E.length) { if (!best || v > best.v) best = {v, a}; return; }
    for (let r = 0; r < 5; r++) if (!used.includes(r) && !(E[i].r >= 0 && E[i].r !== r && fijos.includes(E[i].c))) go(i + 1, [...used, r], v + Math.log(share(E[i].c, r) + .01) + (E[i].r === r ? .9 : 0), [...a, r]); };
  go(0, [], 0, []); const out = ['', '', '', '', '']; best.a.forEach((r, i) => out[r] = E[i].c); return out;
}
