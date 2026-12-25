// Qué mejorar, según las partidas de un jugador. Lógica pura.
// Todo se mide contra quien tuvo enfrente en su misma línea: Riot empareja por nivel, así que esa es la medida de su rango.
// Una diferencia solo cuenta si se repite: promedio, cuántas partidas y qué tan pareja es (t de Student de la diferencia).
const media = l => l.length ? l.reduce((a, x) => a + x, 0) / l.length : 0, de = (n, d = 1) => n.toFixed(d).replace('.', ','), mil = n => Math.round(n).toLocaleString('es', {useGrouping: 'always'});
export const MINIMO = 5, LINEA = 840; // partidas para opinar, y fin de la fase de líneas (minuto 14)
/* «[tuyo|de otra persona]»: el mismo texto sirve para el perfil propio y el ajeno */
export const voz = (t, mia) => t.replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, a, b) => mia ? a : b);

/* cada partida con su minuto a minuto (T[hora] de js/riot.js fondo). i y j: su lugar y el de su rival entre los diez */
export const filas = (O, T) => O.map(o => { const b = o.x.base || 0, t = T?.[o.x.id]; return {...o, t: t || null, i: b + o.nos.p.indexOf(o.y), j: o.e ? 5 - b + o.riv.p.indexOf(o.e) : -1}; });
export const en = (o, c, q) => { const f = o.t?.m[c]; return f && o.j >= 0 ? [f[o.i][q], f[o.j][q]] : null; };
export const lado = i => i < 5 ? 0 : 1, muertes = (o, i) => o.t.k.filter(k => k[2] === i), dos = (o, f) => o.t && o.j >= 0 ? [o.i, o.j].map(i => muertes(o, i).filter(k => f(o, k, i)).length) : null;
export const temprana = (o, k) => k[0] < LINEA;
/* a solas: nadie más murió 15 segundos antes ni después, así que no fue una pelea */
export const sola = (o, k) => k[0] >= LINEA && k[1] >= 0 && o.t.k.every(z => z === k || Math.abs(z[0] - k[0]) > 15);
/* en el minuto antes de que el otro equipo tomara un dragón, el Heraldo o el Barón */
export const antesObj = (o, k, i) => o.t.o.some(([s, m, l]) => m !== 'g' && l !== lado(i) && s >= k[0] && s - k[0] <= 60);
/* el mapa visto siempre desde abajo a la izquierda, sin cambiar las líneas de lugar */
export const girar = (x, y, i) => i < 5 ? [x, y] : [100 - y, 100 - x];
export const pasaRio = (k, i) => { const [x, y] = girar(k[4], k[5], i); return x + y > 105; };

const r5 = n => Math.ceil(n / 5) * 5;
/* f: [lo suyo, lo del rival]; menos: gana quien tiene menos; min: diferencia desde la que importa; imp: cuánto pesa; de cada grupo sale uno solo */
const REGLAS = [
  {k: 'cs10', g: 'farm', imp: 1.1, min: 4, d: 0, u: 'CS al minuto 10', va: r => r !== 4, f: o => en(o, 10, 2),
    t: 'Llega[s|] al minuto 10 con menos CS', si: 'Gana[s|] el farmeo de los primeros 10 minutos',
    c: x => x.r === 1 ? 'Después de cada gank, limpia el campamento más cercano antes de volver a base.' : 'En la Herramienta de práctica, haz 10 minutos solo contra súbditos y sin objetos. En partida, primero el último golpe y después el golpe al rival.', m: x => r5(x.b) + ' CS al minuto 10'},
  {k: 'cst', g: 'farm', imp: 1, min: .4, d: 1, u: 'CS por minuto desde el 15', va: r => r !== 4, f: o => { const f = en(o, 15, 2); return f && o.m >= 21 ? [(o.y.cs - f[0]) / (o.m - 15), (o.e.cs - f[1]) / (o.m - 15)] : null; },
    t: 'Deja[s|] de farmear después del minuto 15', si: 'Sigue[s|] farmeando después de la línea',
    c: x => x.r === 1 ? 'Entre un objetivo y otro, pasa por tus campamentos. Si nadie pelea, estás limpiando.' : 'Al terminar una pelea o un objetivo, limpia la oleada más cercana antes de volver a base.', m: x => de(x.b) + ' CS por minuto desde el 15'},
  {k: 'csm', g: 'farm', imp: x => x === 3 ? 1.1 : 1, min: .3, d: 1, u: 'CS por minuto', va: r => r !== 4, f: o => o.e && [o.y.cm, o.e.cm],
    t: 'Farmea[s|] menos que [tu|su] rival', pd: 'En las derrotas farmea[s|] menos', si: 'Farmea[s|] más que [tu|su] rival',
    c: x => x.r === 1 ? 'Si no hay un gank claro, sigue limpiando: un campamento seguro vale más que un paseo.' : 'Llega a cada oleada antes de que toque tu torre y no la sueltes por una pelea que no ganas.', m: x => de(x.b) + ' CS por minuto'},
  {k: 'tem', g: 'linea', imp: 1.3, min: .3, d: 1, u: 'muertes antes del minuto 14', menos: 1, f: o => dos(o, temprana),
    t: 'Muere[s|] de más en la fase de líneas', pd: '[Tus|Sus] derrotas empiezan en la línea', si: 'Muere[s|] poco en la fase de líneas', x: tempranas,
    c: x => x.r !== 1 && x.det.jg >= .4 ? 'El jungla rival estuvo en ' + x.det.jgn + ' de esas ' + x.det.n + ' muertes. Pon tu centinela en el río antes de avanzar. Si no ves al jungla rival en el mapa, quédate de tu lado.' : x.det.rio >= .45 ? Math.round(x.det.rio * 10) + ' de cada 10 de esas muertes fueron pasando el río. Entra ahí solo cuando veas a tu rival y a su jungla.' : 'Si te queda menos de media vida y la oleada ya chocó, vuelve a base. Perder una oleada cuesta menos que morir.', m: x => (x.b < 1 ? 'una muerte como máximo' : Math.floor(x.b) + (x.b < 2 ? ' muerte' : ' muertes') + ' como máximo') + ' antes del 14'},
  {k: 'oro', g: 'linea', imp: 1, min: 250, d: 0, u: 'de oro al minuto 15', f: o => en(o, 15, 0),
    t: 'Sale[s|] de la línea con menos oro', si: 'Sale[s|] de la línea con más oro', x: q => ({cs: media(q.map(o => { const f = en(o, 15, 2); return f ? f[1] - f[0] : 0; })) * 20}),
    c: x => x.r !== 4 && x.det.cs >= (x.b - x.a) * .5 ? 'Más de la mitad de esa diferencia es CS. Empieza por no perder súbditos cuando vuelves a base: empuja la oleada antes de irte.' : 'La diferencia viene más de bajas, torres y placas que de CS. Pega a la torre cada vez que tu rival vuelva a base.', m: x => 'quedar a menos de ' + mil(Math.max(200, Math.round((x.b - x.a) / 200) * 100)) + ' de oro de tu rival'},
  {k: 'sola', g: 'muertes', imp: 1.2, min: .35, d: 1, u: 'muertes a solas por partida', menos: 1, f: o => dos(o, sola),
    t: 'Muere[s|] a solas después de la línea', si: 'Casi no [te|le] agarran a solas',
    c: () => 'Son muertes fuera de una pelea. Si faltan dos o más rivales en el mapa, no pases del río ni empujes una línea lateral sin visión.', m: x => 'una menos por partida'},
  {k: 'obj', g: 'muertes', imp: 1.25, min: .2, d: 1, u: 'muertes justo antes de un objetivo rival', menos: 1, f: o => dos(o, antesObj),
    t: 'Muere[s|] justo antes de los objetivos', si: 'Llega[s|] con vida a los objetivos',
    c: () => 'Un minuto antes del dragón o del Barón, vuelve a base, compra y camina con tu equipo. Ahí no se busca pelea.', m: () => 'cero muertes en el minuto antes del dragón'},
  {k: 'mue', g: 'muertes', imp: .95, min: .5, d: 1, u: 'muertes por partida', menos: 1, f: o => o.e && [o.y.d, o.e.d],
    t: 'Muere[s|] más que [tu|su] rival', pd: 'En las derrotas muere[s|] mucho más', si: 'Muere[s|] menos que [tu|su] rival',
    c: () => 'Antes de avanzar, cuenta cuántos rivales ves en el mapa. Si faltan tres, retrocede.', m: x => Math.max(2, Math.round(x.b)) + ' muertes o menos'},
  /* de Hierro a Gran Maestro (1.421 partidas, ver roles.js): en top la participación no cambia; en jungla y soporte es de lo que más sube */
  {k: 'kp', g: 'peleas', imp: x => [.35, 1.15, .9, .9, 1.15][x], min: 5, d: 0, u: '% de las bajas del equipo', f: o => o.e && [o.y.kp, o.e.kp],
    t: 'Llega[s|] a menos peleas que [tu|su] rival', pd: 'En las derrotas llega[s|] a menos peleas', si: 'Está[s|] en más peleas que [tu|su] rival',
    c: x => x.r === 4 ? 'Con tu ADC a salvo en la torre, acompaña a tu jungla o a tu mid.' : 'Empuja tu oleada y muévete con tu equipo antes de que empiece la pelea, no cuando ya empezó.', m: x => Math.round(x.b) + '% de las bajas'},
  /* en jungla el amuleto se cambia por el lente: poner menos centinelas ahí no es un error */
  {k: 'vis', g: 'vision', imp: x => x === 4 ? 1.25 : .6, va: r => r !== 1, min: 1.2, d: 0, u: 'centinelas por partida', f: o => o.e && [o.y.wa, o.e.wa],
    t: 'Pone[s|] menos visión que [tu|su] rival', si: 'Pone[s|] más visión que [tu|su] rival',
    c: x => x.r === 4 ? 'Vacía tu objeto de soporte cada vez que vuelves a base y deja la visión un minuto antes de cada objetivo.' : 'Usa el amuleto cada vez que se carga: si lleva dos guardados, ya se perdió uno.', m: x => Math.ceil(x.b) + ' centinelas por partida'},
  {k: 'ctl', g: 'vision', imp: x => [.75, 1, .75, .65, 1.15][x], min: .5, d: 1, u: 'centinelas de control', f: o => o.e && [o.y.cw, o.e.cw],
    t: 'Compra[s|] pocos centinelas de control', si: 'Compra[s|] más centinelas de control',
    c: () => 'Cuestan 75 de oro. Compra uno cada vez que vuelvas a base y no tengas otro puesto.', m: x => Math.max(2, Math.ceil(x.b)) + ' por partida'},
  {k: 'dan', g: 'dano', imp: x => x === 3 ? 1.05 : .75, min: 40, d: 0, u: 'de daño por minuto', va: r => r === 2 || r === 3, f: o => o.e && [o.y.dm / o.m, o.e.dm / o.m],
    t: 'Hace[s|] menos daño que [tu|su] rival', pd: 'En las derrotas hace[s|] menos daño', si: 'Hace[s|] más daño que [tu|su] rival',
    c: () => 'Pega a quien tengas más cerca sin arriesgarte y no guardes habilidades para un blanco perfecto.', m: x => mil(Math.round(x.b / 10) * 10) + ' de daño por minuto'}
];
/* de sus muertes tempranas: en cuántas estuvo el jungla rival y cuántas fueron pasando el río */
function tempranas(q) {
  let n = 0, jg = 0, rio = 0; for (const o of q) for (const k of muertes(o, o.i)) if (temprana(o, k)) { n++; const b = o.i < 5 ? 5 : 0, x = o.riv.p.findIndex(z => z.r === 1) + b; if (k[1] === x || k[3].includes(x)) jg++; if (pasaRio(k, o.i)) rio++; }
  return {n, jgn: jg, jg: n ? jg / n : 0, rio: n ? rio / n : 0};
}
const moda = l => { const c = {}; l.forEach(x => c[x] = (c[x] || 0) + 1); return +Object.keys(c).sort((a, b) => c[b] - c[a])[0]; };

/* F = filas(...). mal y bien: lo que se repite, de más a menos importante */
export function mejorar(F) {
  const g = F.filter(o => o.e), mal = [], bien = [], der = [];
  for (const R of REGLAS) {
    const q = [], v = []; for (const o of g) if (!R.va || R.va(o.y.r)) { const z = R.f(o); if (z && z.every(Number.isFinite)) { q.push(o); v.push(z); } } if (v.length < MINIMO) continue;
    const s = R.menos ? -1 : 1, D = v.map(([a, b]) => (a - b) * s), m = media(D), sd = Math.sqrt(D.reduce((a, x) => a + (x - m) ** 2, 0) / (D.length - 1)), tt = sd ? m / (sd / Math.sqrt(D.length)) : m ? Math.sign(m) * 9 : 0;
    const peor = D.filter(x => x < 0).length, mejor = D.filter(x => x > 0).length; if (Math.abs(m) < R.min || Math.abs(tt) < 1.3 || (m < 0 ? peor <= mejor : mejor <= peor)) continue;
    const r = moda(q.map(o => o.y.r)), a = media(v.map(z => z[0])), b = media(v.map(z => z[1])), x = {r, a, b, n: v.length}; x.det = R.x ? R.x(q) : {};
    const G = v.filter((_, i) => q[i].w).map(z => z[0]), P = v.filter((_, i) => !q[i].w).map(z => z[0]), wl = G.length > 2 && P.length > 2 && (media(G) - media(P)) * s > 0 ? [media(G), media(P)] : null;
    const it = {k: R.k, g: R.g, a, b, d: R.d, u: R.u, n: v.length, ve: m < 0 ? peor : mejor, claro: Math.abs(tt) >= 2, peso: Math.min(Math.abs(tt), 4) * (typeof R.imp === 'function' ? R.imp(r) : R.imp), wl, det: x.det};
    if (m < 0) { const i = D.reduce((k, z, i) => (z - (q[i].w ? 0 : .001)) < (D[k] - (q[k].w ? 0 : .001)) ? i : k, 0); mal.push({...it, t: R.t, c: R.c(x), m: R.m(x), ej: q[i]}); } else bien.push({...it, t: R.si});
  }
  /* lo que cambia de sus victorias a sus derrotas: sale si contra el rival no hay tres cosas claras. Perder también empeora los números, así que pesa menos */
  for (const R of REGLAS) if (R.pd) {
    const G = [], P = [], q = []; for (const o of g) if (!R.va || R.va(o.y.r)) { const z = R.f(o); if (z && Number.isFinite(z[0])) { (o.w ? G : P).push(z[0]); if (!o.w) q.push([z[0], o]); } } if (G.length < 4 || P.length < 4) continue;
    const s = R.menos ? -1 : 1, a = media(P), b = media(G), va = l => { const m = media(l); return l.reduce((x, y) => x + (y - m) ** 2, 0) / (l.length - 1) / l.length; }, tt = (b - a) * s / (Math.sqrt(va(G) + va(P)) || 1e9); if (tt < 1.7 || Math.abs(b - a) < R.min * 1.5) continue;
    const x = {r: moda(g.map(o => o.y.r)), a, b, n: P.length}; x.det = R.x ? R.x(q.map(z => z[1])) : {};
    der.push({k: R.k, g: R.g, a, b, d: R.d, u: R.u, n: P.length, ve: 0, der: 1, claro: tt >= 2.5, peso: Math.min(tt, 4) * .3, det: x.det, t: R.pd, c: R.c(x), m: R.m(x), ej: q.sort((x, y) => (y[0] - x[0]) * -s)[0][1]});
  }
  /* sacar ventaja en la línea y no ganar */
  const V = g.filter(o => { const f = en(o, 15, 0); return f && f[0] - f[1] >= 400; }), w = V.filter(o => o.w).length;
  if (V.length >= MINIMO && w / V.length < .45) mal.push({k: 'ven', g: 'ven', n: V.length, ve: V.length - w, claro: V.length >= 8, peso: 3.2, rec: [w, V.length - w], t: 'Saca[s|] ventaja y no se convierte en victorias', c: 'Con ventaja, empuja tu línea y ve a la torre o al objetivo más cercano. Otra pelea a solas solo la devuelve.', m: 'una torre o un dragón por cada pelea ganada', ej: V.find(o => !o.w)});
  if (V.length >= MINIMO && w / V.length >= .7) bien.push({k: 'ven', g: 'ven', n: V.length, ve: w, claro: V.length >= 8, peso: 3, rec: [w, V.length - w], t: 'Con ventaja en la línea, gana[s|]'});
  const uno = l => { const h = new Set(); return l.sort((a, b) => b.peso - a.peso).filter(x => !h.has(x.g) && h.add(x.g)); };
  return {n: g.length, con: g.filter(o => o.t).length, mal: uno([...mal, ...der]).slice(0, 3), bien: uno(bien).slice(0, 3)};
}
/* ventaja media de oro sobre su rival en cada corte */
export const etapas = F => [5, 10, 15, 20, 25, 30].map(c => { const l = F.map(o => en(o, c, 0)).filter(Boolean).map(([a, b]) => a - b); return {c, n: l.length, v: media(l)}; }).filter(x => x.n >= MINIMO);
/* dónde murió, con el mapa siempre desde su base abajo a la izquierda */
export function mapa(F) {
  const l = F.filter(o => o.t).flatMap(o => muertes(o, o.i).map(k => { const [x, y] = girar(k[4], k[5], o.i); return {x, y, tem: k[0] < LINEA, rio: pasaRio(k, o.i), s: k[0], c: k[1] >= 0 ? o.riv.p[k[1] % 5]?.c : '', w: o.w}; }));
  return {n: l.length, juegos: F.filter(o => o.t).length, rio: l.filter(k => k.rio).length, tem: l.filter(k => k.tem).length, l};
}
/* quién le mata más y a quién mata más, por campeón rival */
export function cazas(F) {
  const A = {}, B = {}, mas = (C, c, id) => { const x = C[c] ??= {c, n: 0, p: new Set()}; x.n++; x.p.add(id); };
  for (const o of F) if (o.t) for (const k of o.t.k) { if (k[2] === o.i && k[1] >= 0 && lado(k[1]) !== lado(o.i)) mas(A, o.riv.p[k[1] % 5].c, o.x.id); if (k[1] === o.i) mas(B, o.riv.p[k[2] % 5].c, o.x.id); }
  const top = C => Object.values(C).map(x => ({c: x.c, n: x.n, p: x.p.size})).sort((a, b) => b.n - a.n || a.p - b.p).slice(0, 4); return {le: top(A), a: top(B)};
}
