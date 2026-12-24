// Avisos cortos dentro del juego: ya te alcanza un objeto, un rival va muy fuerte, sale un dragón o falta visión. Lógica pura.
// Reglas: cada cosa se avisa una vez, solo con datos que LoL enseña a todos (oro propio, KDA y objetos), y nunca sobre hechizos o definitivas del rival.
import {reloj} from './envivo.js?v=20261224s';
export const ANTES = 30, SIN_VISION = 300;
/* va muy fuerte: ya sacó ventaja de verdad. Se mira desde el minuto 6 */
export const fuerte = (p, t) => t >= 360 && (p.k || 0) >= 4 && (p.k || 0) - (p.d || 0) >= 3;
const POR = {mag: 'da resistencia mágica', fis: 'da armadura', cur: 'baja sus curaciones', tan: 'le pega más a quien aguanta', sal: 'te salva si te salta encima', bot: 'aguanta mejor lo que hace', esc: 'rompe sus escudos'};
/* contra ese rival: primero algo que ya va en su build y todavía no tiene; si no, un opcional. d = {O, fin: build, opc: opcionales con .c, pf, tengo(i)} */
export function contra(p, d) {
  const c = p.c, {O, fin, opc, pf, tengo} = d, tag = (i, t) => !!O[i]?.[2].includes(t), dos = pf.mag.includes(c) && pf.fis.includes(c), mag = pf.mag.includes(c) && !(dos && p.r === 3), fis = pf.fis.includes(c) && !(dos && p.r !== 3), t = mag ? 'm' : fis ? 'a' : '';
  const l = t ? fin.filter(i => tag(i, t) && !tag(i, 'b') && (O[i]?.[1] || 0) >= 2000) : [], ya = l.some(tengo), va = !ya && l.find(i => !tengo(i));
  if (va) return {i: va, por: POR[mag ? 'mag' : 'fis'], tuyo: true};
  const sirve = opc.filter(q => !tengo(q.i) && !(ya && /^(mag|fis)$/.test(q.k))), o = sirve.find(q => q.c?.includes(c)) || sirve.find(q => q.k === (mag ? 'mag' : fis ? 'fis' : '')); return o ? {i: o.i, por: POR[o.k] || 'le sirve a tu build', tuyo: false} : null;
}
/* M = memoria de la partida. d = {t, oro, sig: {i, n, falta}, ob: {dragon, arriba}, drag: [ustedes, ellos], riv, contra(p), nom(i), centinela, llenos, clasica}; on(k) = encendido
   Devuelve lo nuevo: {k, i | ob, t: título, s: detalle, hasta: segundo en que ya no sirve} */
export function revisa(M, d, on) {
  const t = d.t || 0, r = []; if (M.t !== undefined && t < M.t - 5) for (const k in M) delete M[k];
  M.t = t; M.ya ??= {}; M.vi ??= t; const nuevo = k => M.ya[k] ? false : (M.ya[k] = 1, true);
  if (d.centinela) M.vi = t;
  if (d.sig && t >= 90 && d.sig.falta > 0 && d.oro >= d.sig.falta && nuevo('o' + d.sig.i) && on('ao')) r.push({k: 'ao', i: d.sig.i, t: 'Ya te alcanza', s: d.sig.n, hasta: t + 25});
  if (d.clasica) for (const [q, un] of [[d.ob?.dragon, 'El '], [d.ob?.arriba, '']]) if (q && q.en > 5 && q.en <= ANTES && nuevo('d' + q.n + Math.floor(t + q.en + .013)) && on('ad'))
    r.push({k: 'ad', ob: q.n, t: (un || (q.n === 'Larvas' ? 'Las ' : 'El ')) + (q.n === 'Larvas' ? 'larvas salen' : q.n + ' sale') + ' en ' + reloj(q.en), s: /^Dragón/.test(q.n) && d.drag ? 'Dragones: ustedes ' + d.drag[0] + ', ellos ' + d.drag[1] : 'Buen momento para acercarse', hasta: t + q.en - 3});
  for (const p of d.riv || []) if (fuerte(p, t) && !M.ya['r' + p.c] && t - (M.ur ?? -999) >= 180) { const q = d.contra(p); if (!q) continue; nuevo('r' + p.c); M.ur = t; if (on('ar')) r.push({k: 'ar', i: q.i, t: p.c + ' va muy fuerte, ' + [p.k || 0, p.d || 0, p.a || 0].join('/'), s: (q.tuyo ? 'Puedes adelantar ' : 'Opcional: ') + d.nom(q.i) + ', ' + q.por, hasta: t + 30, dura: 5000}); break; }
  if (d.clasica && t >= 420 && t - M.vi >= SIN_VISION && t - (M.uv ?? -999) >= 360 && d.oro >= 75 && !d.llenos) { M.uv = t; if (on('av')) r.push({k: 'av', i: 2055, t: 'Sin centinela de control', s: 'Llevas ' + Math.floor((t - M.vi) / 60) + ' minutos. Cuesta 75 de oro', hasta: t + 40}); }
  return r;
}
