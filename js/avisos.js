// Avisos cortos dentro del juego: ya te alcanza un objeto, un rival va muy fuerte, sale un objetivo, falta visión o conviene volver a base. Lógica pura.
// Reglas: cada cosa se avisa una vez, solo con datos que LoL ya enseña (lo propio, y del rival el KDA y los objetos), y nunca sobre cuándo el rival tiene listos sus hechizos o su definitiva.
import {reloj} from './envivo.js?v=20261228c';
export const ANTES = 30, PREPARA = 80, CADA = 180, GUARDA = 1500;
const SUENA = {'Dragón': 'dr', 'Dragón Anciano': 'an', 'Larvas': 'la', 'Heraldo': 'he', 'Barón': 'ba'};
/* va muy fuerte: ya sacó ventaja de verdad. Se mira desde el minuto 6 */
export const fuerte = (p, t) => t >= 360 && (p.k || 0) >= 4 && (p.k || 0) - (p.d || 0) >= 3;
/* ya saca ventaja, antes de ir muy fuerte: lo que lleva ganado contra quien juega en su misma línea. LoL no dice el oro del rival; se calcula con lo que sí enseña (bajas, asistencias y súbditos) y falla por unos 140.
   En 100 personas de partidas reales, a quien llega aquí le sigue yendo muy bien al minuto 20 en 77 de cada 100 veces, igual que con la regla de arriba, pero se nota unos cuatro minutos y medio antes */
const ganado = p => 300 * (p.k || 0) + 100 * (p.a || 0) + 200 * Math.floor((p.cs || 0) / 10);
export const adelante = (p, q, t) => !!q && t >= 240 && t < 840 && (p.k || 0) > (p.d || 0) && (p.nv || 0) >= (q.nv || 0) && ganado(p) - ganado(q) >= 900;
/* 'f' va muy fuerte, 'v' ya saca ventaja. En los primeros diez minutos solo cuenta quien puede pelear contigo: tu línea y su jungla */
export function amenaza(p, nos, yo, t) {
  if (fuerte(p, t)) return 'f'; const r = yo?.r, cerca = t >= 600 || r === 1 || p.r === 1 || p.r === r || r > 2 && p.r > 2;
  return cerca && p.r >= 0 && adelante(p, nos.find(q => q.r === p.r), t) ? 'v' : '';
}
export const VA = {f: 'va muy fuerte', v: 'ya saca ventaja'};
const POR = {mag: 'da resistencia mágica', fis: 'da armadura', cur: 'baja sus curaciones', tan: 'le pega más a quien aguanta', sal: 'te salva si te salta encima', bot: 'aguanta mejor lo que hace', esc: 'rompe sus escudos'};
/* contra ese rival: primero algo que ya va en su build y todavía no tiene; si no, un opcional. d = {O, fin: build, opc: opcionales con .c, pf, tengo(i)} */
export function contra(p, d) {
  const c = p.c, {O, fin, opc, pf, tengo} = d, tag = (i, t) => !!O[i]?.[2].includes(t), dos = pf.mag.includes(c) && pf.fis.includes(c), mag = pf.mag.includes(c) && !(dos && p.r === 3), fis = pf.fis.includes(c) && !(dos && p.r !== 3), t = mag ? 'm' : fis ? 'a' : '';
  const l = t ? fin.filter(i => tag(i, t) && !tag(i, 'b') && (O[i]?.[1] || 0) >= 2000) : [], ya = l.some(tengo), va = !ya && l.find(i => !tengo(i));
  if (va) return {i: va, por: POR[mag ? 'mag' : 'fis'], tuyo: true};
  const sirve = opc.filter(q => !tengo(q.i) && !(ya && /^(mag|fis)$/.test(q.k))), o = sirve.find(q => q.c?.includes(c)) || sirve.find(q => q.k === (mag ? 'mag' : fis ? 'fis' : '')); return o ? {i: o.i, por: POR[o.k] || 'le sirve a tu build', tuyo: false} : null;
}
const mil = v => Math.floor(v).toLocaleString('es-MX').replace(/,/g, '.'), VAR = n => n === 'Larvas';
/* Para corregir a tiempo. Dice el dato y qué opciones hay; no manda. LoL no entrega en qué parte del mapa estás: nunca decir que vas adelantado */
export const BAJA = .3, SECO = .1;
function corrige(M, d, di, ob) {
  const t = d.t, v = d.vida, m = d.mana, pct = x => Math.max(1, Math.round(x * 100)) + '%';
  // vida o maná bajos, ya fuera de la pelea: la vida lleva cinco segundos quieta (ni baja por golpes ni sube en la base)
  if (Number.isFinite(v)) {
    if (d.muerto || M.v1 === undefined || Math.abs(v - M.v1) > .02) M.vq = t; M.v1 = v; if (v >= .65) M.vb = 0; if (m === null || m >= .4) M.mb = 0; M.mq = d.muerto || m === null || m > SECO ? undefined : M.mq ?? t;
    const baja = v <= BAJA && !M.vb, seco = v > BAJA && !M.mb && M.mq !== undefined && t - M.mq >= 8 && t >= 180;
    if (!d.muerto && t >= 90 && t - M.vq >= 5 && t - (M.uv0 ?? -999) >= 90 && (baja || seco)) {
      if (baja) M.vb = 1; M.mb = m !== null && m <= .25 ? 1 : M.mb; M.uv0 = t; if (d.oro >= GUARDA) M.ab = 1; const o = ob.filter(q => q.en >= 40 && q.en <= 100).sort((a, b) => a.en - b.en)[0];
      di('aq', {so: 'ab', i: d.alc?.i || 2003, t: baja ? 'Vida al ' + pct(v) + (m !== null && m <= .25 ? ' y maná al ' + pct(m) : '') : 'Maná al ' + pct(m), s: o ? o.n + ' en ' + reloj(o.en) + ': si vuelves ya, llegas a tiempo' : d.alc ? 'Buen momento para volver: te alcanza ' + d.alc.n : baja ? 'Volver a base cuesta menos que una muerte' : 'Vuelve a base o quédate cerca de tu equipo', hasta: t + 12, dura: 5000});
    }
  }
  // al volver de una muerte: lo que se puede corregir de ella. Uno solo, el más útil, y cada cosa dos veces como mucho
  M.mue ??= {}; for (const q of d.mue || []) M.mue[q.t] ??= q.c || ''; const K = Object.keys(M.mue).map(Number).sort((a, b) => a - b), u = K.at(-1);
  if (d.muerto && !M.mm) M.om = d.oro; const vuelve = !d.muerto && M.mm; M.mm = d.muerto ? 1 : 0; M.ny ??= {}; const puede = k => (M.ny[k] || 0) < 2 && t - (M.uy ?? -999) >= 90, dice = (k, a) => { M.ny[k] = (M.ny[k] || 0) + 1; M.uy = t; di('ay', {so: 'ab', bajo: 1, hasta: t + 20, dura: 6000, ...a}); };
  if (vuelve && u !== undefined && t - u < 120) {
    const c = M.mue[u], n = c ? K.filter(k => M.mue[k] === c).length : 0, p = (d.per || []).filter(q => q.t >= u && q.t <= t).at(-1), dos = K.filter(k => u - k <= 240);
    if (p && puede('p')) dice('p', {ob: p.n, t: 'Perdieron ' + p.n + ' mientras volvías', s: 'Para el próximo: base un minuto antes y llegar con vida'});
    else if (M.om >= 1200 && puede('o')) dice('o', {i: d.sig?.i || 0, t: 'Moriste con ' + mil(M.om) + ' de oro', s: 'Con eso comprado, esa pelea era distinta'});
    else if (n >= 2 && puede('c' + c)) dice('c' + c, {i: 0, t: c + ' ya te mató ' + n + ' veces', s: t < 840 ? 'Espera cerca de tu torre o pide ayuda antes de pelear' : 'Mira dónde está en el mapa antes de avanzar'});
    else if (dos.length >= 2 && puede('d')) dice('d', {i: 0, t: dos.length + ' muertes en ' + Math.max(2, Math.ceil((u - dos[0]) / 60)) + ' minutos', s: 'Juega cerca de tu torre hasta comprar lo que sigue'});
  }
  // faltan dos o más de tu equipo: todavía no es momento de pelear
  const [a, b] = d.viv || [5, 5]; M.pq = !d.muerto && t >= 840 && b - a >= 2 && d.vue >= 8 ? M.pq ?? t : undefined;
  if (M.pq !== undefined && t - M.pq >= 2 && t - (M.up ?? -999) >= 150 && t - (M.uy ?? -999) >= 30) { M.up = M.uy = t; di('ay', {so: 'ab', bajo: 1, i: 0, t: a === 1 ? 'Solo quedas tú contra ' + b : 'Son ' + a + ' contra ' + b, s: 'Tu equipo vuelve en ' + reloj(d.vue) + ': limpia oleadas o espera en torre', hasta: t + Math.min(12, d.vue), dura: 5000}); }
}
/* M = memoria de la partida. d = {t, oro, muerto, sig: {i, n, falta}, elx: con la build completa, {i, n, c: lo que cuesta}, sop: la mejora de soporte si ya se puede {i, n, por}, mi: tu misión {r: línea, si: completa, lis: por cálculo ya debería, i: tus botas}, obs: el objeto de soporte que ya da centinelas, ob: [{n, en}], drag: [ustedes, ellos], inh: inhibidores y torres del nexo [{n, en, mio}], cs: {y, m}, riv, contra(p), cambia: {k, i, t, s} la razón que se ofrece por lo que compran, nom(i), vi: visión, ctl: centinelas de control que lleva, lente, cada: segundos, clasica, mej: buffs de Barón y Anciano [{n, en, mio, van}], vida y mana: de 0 a 1 (null: no se sabe o no usa), alc: lo que ya podría comprar, mue: tus muertes [{t, c: quién}], per: lo que tomó el rival [{n, t}], viv: [ustedes, ellos] con vida, vue: segundos para que vuelva tu equipo, plan: {t, s, ob} con los diez ya en su línea, lin: {t, s, c, h} tu línea contra el rival directo}; on(k) = encendido
   Devuelve lo nuevo: {k, i | ob, so: su sonido, t: título, s: detalle, hasta: segundo en que ya no sirve} */
export function revisa(M, d, on) {
  const t = d.t || 0, r = []; if (M.t !== undefined && t < M.t - 5) for (const k in M) delete M[k];
  M.t = t; M.ya ??= {}; const nuevo = k => M.ya[k] ? false : (M.ya[k] = 1, true), di = (k, a) => { if (on(k)) r.push({k, so: k, ...a}); };
  if (d.sig && t >= 90 && d.sig.falta > 0 && d.oro >= d.sig.falta && nuevo('o' + d.sig.i)) { M.uo = t; di('ao', {i: d.sig.i, t: 'Ya te alcanza', s: d.sig.n, hasta: t + 25}); }
  // build completa: el elixir, cuando alcanza. Se vuelve a avisar solo si ya gastaste ese oro y pasaron los tres minutos que dura
  if (!d.elx || d.oro < d.elx.c) M.el = 0; else if (!M.el && t - (M.ue ?? -999) >= 180) { M.el = 1; M.ue = t; di('ao', {i: d.elx.i, t: 'Build completa: compra elixir', s: d.elx.n + ', dura 3 minutos', hasta: t + 40, dura: 6000}); }
  // la mejora del objeto de soporte: una vez, cuando ya se puede cambiar
  if (d.sop && nuevo('sop')) di('ao', {i: d.sop.i, t: 'Mejora tu objeto de soporte', s: 'Gratis: ' + d.sop.n + ', ' + d.sop.por, hasta: t + 60, dura: 7000});
  // tu misión, una vez y solo si deja algo que hacer: en ADC queda una casilla libre, en mid se pueden mejorar las botas. En la jungla, el Castigo mejora. Si ya estaba lista al abrir Quinteto, no se dice
  if (d.mi) { M.mi ??= d.mi.si ? 1 : 0; if (!M.mi && (d.mi.si || d.mi.r === 2 && d.mi.lis)) { M.mi = 1; if (d.mi.r === 3) di('ao', {i: d.sig?.i || 0, t: 'Misión completa', s: 'Tus botas ya no ocupan casilla: te cabe un objeto más', hasta: t + 40, dura: 7000}); else if (d.mi.r === 1) di('ao', {i: 0, t: 'Misión completa', s: 'Tu mascota creció y tu Castigo mejoró', hasta: t + 40, dura: 6000}); else if (!d.mi.si) di('ao', {i: d.mi.i, t: 'Revisa tus botas', s: 'Tu misión ya debería estar lista: puedes mejorarlas en la tienda', hasta: t + 60, dura: 7000}); } }
  for (const p of d.riv || []) if ((d.va ? d.va(p) : fuerte(p, t)) && !M.ya['r' + p.c] && t - (M.ur ?? -999) >= 180) { const q = d.contra(p); if (!q) continue; nuevo('r' + p.c); M.ur = t; di('ar', {i: q.i, t: p.c + ' ' + VA[d.va?.(p) || 'f'] + ', ' + [p.k || 0, p.d || 0, p.a || 0].join('/'), s: q.listo ? d.nom(q.i) + ' ya va en tu build, ' + q.por : (q.tuyo ? 'Puedes adelantar ' : 'Opcional: ') + d.nom(q.i) + (q.pri && d.va?.(p) === 'v' ? '. Empieza por ' + d.nom(q.pri) : ', ' + q.por) + (q.ac ? '. ' + q.ac : ''), hasta: t + 30, dura: q.ac ? 6000 : 5000}); break; }
  // el rival compró algo que cambia la partida: una vez por razón, y nunca pegado al aviso de un rival fuerte
  if (d.cambia && !M.ya['x' + d.cambia.k] && t - (M.ur ?? -999) >= 180 && !d.muerto) { nuevo('x' + d.cambia.k); M.ur = t; di('ae', {so: 'ar', i: d.cambia.i, t: d.cambia.t, s: d.cambia.s, hasta: t + 30, dura: 6000}); }
  if (!d.clasica) return r; // lo que sigue solo existe en la Grieta
  if (d.plan && t >= 15 && t < 85 && nuevo('plan')) di('al', {so: '', ob: d.plan.ob, t: d.plan.t, s: d.plan.s, hasta: 95, dura: 7000});
  if (d.lin && t >= 40 && t < 120 && nuevo('lin')) di('ah', {so: '', hab: d.lin, t: d.lin.t, s: d.lin.s, hasta: 130, dura: 8000});
  const [a, b] = d.drag || [0, 0], ob = (d.ob || []).filter(q => q.en > 5), alma = Math.max(a, b) === 3;
  for (const q of ob) {
    const v = q.n + Math.floor(t + q.en + .013), dra = /^Dragón/.test(q.n), da = alma && q.n === 'Dragón', x = {ob: q.n, so: SUENA[q.n] || 'dr', hasta: t + q.en - 3};
    if (q.en <= PREPARA && q.en > ANTES + 8 && nuevo('p' + v)) di('ap', {...x, hasta: t + q.en - ANTES - 5, bajo: 1, t: 'Prepárate: ' + (VAR(q.n) ? 'larvas' : q.n) + ' en ' + reloj(q.en), s: da ? 'Este da el alma. Vuelve a base y compra' : 'Vuelve a base, compra y lleva visión'});
    if (q.en <= ANTES && nuevo('d' + v)) di('ad', {...x, t: (VAR(q.n) ? 'Las larvas salen' : 'El ' + q.n + ' sale') + ' en ' + reloj(q.en), s: da ? 'Este dragón da el alma' : dra && d.drag ? 'Dragones: ustedes ' + a + ', ellos ' + b : 'Buen momento para acercarse'});
  }
  const dr = ob.find(q => q.n === 'Dragón'); if (alma && dr && nuevo('alma' + (a === 3) + (b === 3))) di('as', {ob: 'Dragón', t: 'Punto de alma ' + (a === b ? 'para los dos equipos' : a === 3 ? 'para ustedes' : 'para el rival'), s: 'El próximo dragón la decide. Sale en ' + reloj(dr.en), hasta: t + 40});
  // si las dos torres del nexo vuelven casi juntas, es un solo aviso
  const tn = (d.inh || []).filter(q => /^Torre/.test(q.n)); M.tn ??= {};
  for (const q of tn) { const v = t + q.en, u = M.tn[q.mio]; if (q.en > ANTES || q.en <= 5 || u !== undefined && Math.abs(v - u) < 25) continue; M.tn[q.mio] = v; const dos = tn.some(y => y !== q && y.mio === q.mio && Math.abs(y.en - q.en) < 25); di('ai', {ob: 'Torre', t: (dos ? 'Vuelven ' + (q.mio ? 'tus' : 'sus') + ' torres' : 'Vuelve ' + (q.mio ? 'tu' : 'su') + ' torre') + ' del nexo en ' + reloj(q.en), s: q.mio ? 'Aguanten un poco más en el nexo' : 'Queda poco para cerrar la partida', hasta: t + q.en - 3}); }
  for (const q of d.inh || []) if (/^I/.test(q.n) && q.en <= ANTES && q.en > 5 && nuevo('i' + q.n + q.mio + Math.floor(t + q.en + .013))) di('ai', {ob: 'Inhibidor', t: (q.mio ? 'Vuelve tu i' : 'Vuelve su i') + q.n.slice(1) + ' en ' + reloj(q.en), s: q.mio ? 'Aguanten un poco más en esa línea' : 'Se acaban sus supersúbditos: aprovechen ya', hasta: t + q.en - 3});
  // el buff de Barón o de Anciano está por acabar
  for (const q of d.mej || []) if (q.en <= ANTES && q.en > 5 && q.van !== 0 && nuevo('k' + q.n + Math.round((t + q.en) / 3))) di('ak', {so: q.n === 'Barón' ? 'ba' : 'an', bajo: 1, ob: q.n, t: (q.mio ? 'Tu buff' : 'Su buff') + ' de ' + q.n + ' acaba en ' + reloj(q.en), s: q.mio ? 'Terminen lo que empezaron o retírense a tiempo' : 'Aguanten un poco más antes de pelear', hasta: t + q.en - 3, dura: 5000});
  corrige(M, d, di, ob);
  // mucho oro guardado un buen rato, sin un objetivo a punto de salir
  if (d.oro < 700) M.ab = 0; if (d.oro < GUARDA || d.muerto) M.go = undefined; else M.go ??= t;
  if (d.sig && !M.ab && M.go !== undefined && t - M.go >= 45 && t - (M.uo ?? -999) >= 45 && !ob.some(q => q.en < 60)) { M.ab = 1; di('ab', {i: d.sig.i, t: 'Buen momento para volver a base', s: 'Llevas ' + mil(d.oro) + ' de oro sin gastar', hasta: t + 25}); }
  for (const m of [5, 10, 15]) if (d.cs && t >= m * 60 && t < m * 60 + 20 && nuevo('c' + m)) { const y = Math.round(d.cs.y), w = Math.round(d.cs.m), f = w - y; di('ac', {i: 1083, t: 'Minuto ' + m + ': ' + y + ' CS', s: f > 0 ? 'Te faltan ' + f + ' para tu meta de ' + w : 'Vas bien, tu meta era ' + w, hasta: t + 25}); }
  // visión: mientras hay un centinela tuyo puesto, tu puntuación de visión sube. Si deja de subir, ya no tienes ninguno
  const vi = d.vi || 0, ctl = d.ctl || 0; if (M.vi === undefined || vi > M.v0 + .04 || ctl < M.c0) { M.vi = M.vi === undefined ? Math.max(t, 60) : t; M.v0 = vi; } M.v0 = Math.min(M.v0, vi); M.c0 = ctl;
  const cada = d.cada || CADA, va = t - M.vi; if (!d.muerto && t >= 180 && va >= cada && t - (M.uv ?? -9999) >= cada) { M.uv = t; di('av', {i: ctl ? 2055 : d.obs || (d.lente ? 2055 : 3340), t: 'Pon un centinela', s: Math.floor(va / 60) + ' minutos sin visión. ' + (ctl ? 'Traes uno de control' : d.obs ? 'Usa los de tu objeto de soporte' : d.lente ? 'Compra uno de control' : 'Usa tu amuleto'), hasta: t + 40}); }
  return r;
}
