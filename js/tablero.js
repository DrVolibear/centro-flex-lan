// Lo que se ve de la partida en vivo: las tres pestañas y los paneles. Lo usan la ventana dentro del juego (overlay.html) y «En partida» de la app.
import {ALL, LI, pic, emblema} from './campeones.js?v=20261224r';
import {NUM} from './lol.js?v=20261224r';
import {listo, cargar, armar, niveles} from './builds.js?v=20261224r';
import {RN, opciones, clave, deCopia, rutas, afin, juego, conFavorita, rutaFavorita} from './opciones.js?v=20261224r';
import {adaptar, adaptarRutas} from './adaptar.js?v=20261224r';
import {perfil} from './recomendar.js?v=20261224r';
import {deBuild} from './opcionales.js?v=20261224r';
import {pulir} from './confianza.js?v=20261224r';
import {lineas} from './analisis.js?v=20261224r';
import {copia} from './tier.js?v=20261224r';
import {texto} from './partidas.js?v=20261224r';
import {enVivo, anota as anotaM, guardada, texto as metaT, plano} from './objetivo.js?v=20261224r';
import {SOB, CSE, RCS, TABS, LINEAS, TAMS, LETRAS, ABRE, VERP, leeS, estado, teclas} from './sobreop.js?v=20261224r';
import {TG, ordenar, oro, parejas, porMin, cuentaCS, ritmo, metaCS, toca, piezas, alcanza, objetivos, arriba, mejoras, anota, vuelven, reloj, leerPerfil, leerUltimas, ficha, equipo, cruce} from './envivo.js?v=20261224r';
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';'), lee = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const mil = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.'), LADO = ['top', 'jungla', 'mid', 'ADC', 'soporte'], num = c => NUM[ALL.indexOf(c)];
const CR = {IRON: '#8a8078', BRONZE: '#c08457', SILVER: '#c2cade', GOLD: '#e3bd6a', PLATINUM: '#4fcfd6', EMERALD: '#35d08c', DIAMOND: '#8fbcff', MASTER: '#c06bff', GRANDMASTER: '#ff5d6c', CHALLENGER: '#ffd873'};
const dd = (t, f) => 'https://ddragon.leagueoflegends.com/cdn/' + (t === 'img' ? 'img/' : listo().v + '/img/' + t + '/') + f;
const im = (u, s, n, k = '') => `<img src="${esc(u)}" width="${s}" height="${s}" alt="${esc(n)}" title="${esc(n)}"${k ? ` class="${k}"` : ''}>`;
const vacia = (s, k = '') => `<i class="va ${k}" style="width:${s}px;height:${s}px"></i>`;
const it = (i, s, k) => { const o = listo()?.obj[i]; return o ? im(dd('item', i + '.png'), s, o[0], k) : vacia(s, k); }, onom = i => listo()?.obj[i]?.[0] || 'Objeto';
const ru = (i, s) => { const o = listo()?.run[i]; return o ? im(dd('img', o[1]), s, o[0], 're') : vacia(s, 're'); };
const hzn = (i, s) => { const o = listo()?.hz[i]; return o ? im(dd('spell', o[1]), s, o[0]) : vacia(s); };
/* el juego da el nombre interno del hechizo; las mejoras de Castigo y las variantes se muestran como el normal */
const hzj = (q, s) => { const B = listo(), n = /Smite/i.test(q) ? 'SummonerSmite' : (/Summoner[A-Za-z_]+/.exec(String(q).replace(/^.*?_SummonerSpell_/, '')) || [''])[0].replace(/_(DisplayName|Description).*$/, ''), o = B && Object.values(B.hz).find(x => x[1] === n + '.png'); return o ? im(dd('spell', o[1]), s, o[0]) : vacia(s); };
const et = ([t, k]) => `<span class="et ${k}">${k === 'b' ? '+ ' : k === 'm' ? '− ' : ''}${esc(t)}</span>`, ets = l => l.length ? `<div class="ets">${l.map(et).join('')}</div>` : '';
const rombo = (c, s, k) => `<span class="rb ${k}" style="--t:${s}px" role="img" aria-label="${esc(c)}">${pic(c, s - 8)}</span>`;
const uno = v => v.toFixed(1).replace('.', ','), cp = v => v >= 54 ? 'b' : v < 48 ? 'm' : 'n';
/* los íconos del minimapa de LoL, en este orden en objetivos.webp */
const OBJ = ['Dragón', 'Fire', 'Earth', 'Water', 'Air', 'Hextech', 'Chemtech', 'Dragón Anciano', 'Barón', 'Heraldo', 'Larvas', 'Inhibidor', 'Torre'], ELEM = {Fire: 'infernal', Earth: 'de montaña', Water: 'de océano', Air: 'de nube', Hextech: 'hextech', Chemtech: 'tecnoquímico'};
const iob = (n, s, t = '') => `<lol-ob${t ? ` role="img" aria-label="${t}" title="${t}"` : ' aria-hidden="true"'} style="--s:${s}px;--x:${Math.max(0, OBJ.findIndex(k => n.startsWith(k) && (k !== 'Dragón' || n !== 'Dragón Anciano')))}"></lol-ob>`;
const LOGO = '<svg class="lg" aria-hidden="true" viewBox="0 0 34 40"><path d="M17 1L33 20 17 39 1 20Z" fill="none" stroke="#e3bd6a" stroke-width="3"/><path d="M17 8L26 20H8Z" fill="#6fb1ff"/><path d="M17 32L26 20H8Z" fill="#a98bff"/></svg>';
const FL = '<svg class="fl" aria-hidden="true" width="9" height="14" viewBox="0 0 9 14"><path d="M1 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

/* cambia solo lo que es distinto: así un clic no se pierde aunque los relojes se muevan cada segundo */
export function pintaEn(e, h) { if (e.dataset.h === h) return; e.dataset.h = h; const t = document.createElement('template'); t.innerHTML = h; iguala(e, t.content); }
function iguala(a, b) {
  const A = [...a.childNodes], B = [...b.childNodes];
  B.forEach((n, i) => { const o = A[i]; if (!o) a.append(n); else if (o.nodeName !== n.nodeName) o.replaceWith(n); else if (n.nodeType !== 1) { if (o.data !== n.data) o.data = n.data; } else { for (const q of [...o.attributes]) if (!n.hasAttribute(q.name)) o.removeAttribute(q.name); for (const q of n.attributes) if (o.getAttribute(q.name) !== q.value) o.setAttribute(q.name, q.value); iguala(o, n); } });
  A.slice(B.length).forEach(n => n.remove());
}
/* jugador(n, t) lo da la app: pregunta a OP.GG desde esta PC. cambio() avisa que llegó algo y hay que pintar otra vez */
export function crear({jugador, cambio}) {
  let MM = {}, mt = null, mt0 = '', mtA = 0, x = null, E = null, U = null, ses = '', F = {}, CM = {}, MU = {}, ini = false; const pide = () => cambio(), share = (c, r) => { const y = U?.[c]; return y ? y[r] / y.reduce((a, b) => a + b, 0) : 0; };
  const base = () => { if (ini) return; ini = true; cargar().then(() => { if (x) pon(x); cambio(); }, () => { ini = false; }); copia().then(T => { U = {}; lineas(T.solo).forEach((l, r) => l.forEach(y => (U[y.c] ??= [0, 0, 0, 0, 0])[r] = y.n)); if (x) pon(x); cambio(); }, () => {}); };
  function pon(d) {
    x = d; if (!d) { E = null; F = {}; CM = {}; MU = {}; MM = {}; mt = null; mt0 = ''; ses = ''; return; }
    base(); const id = (d.j || []).map(p => p.n + p.raw).join(); if (id !== ses) { ses = id; F = {}; CM = {}; MU = {}; }
    E = ordenar(d, listo(), share); for (const p of [...E.nos, ...E.riv]) p.ce = cuentaCS(CM, p, d.t || 0, p.yo && leeS().cse !== 'x' ? d.oro : undefined); anota(MU, d); meta_();
    for (const p of [...E.nos, ...E.riv]) if (p.id && !p.bot && !F[p.id]) {
      const f = F[p.id] = {st: 'va', veces: 0}, ir = () => jugador(p.n, p.t).then(r => { if (F[p.id] !== f) return; if (r?.estado !== 'ok') { if (r?.estado === 'nohay') f.st = 'no'; else if (f.veces++ < 2) { setTimeout(ir, 6000 * f.veces); return; } else f.st = 'mal'; } else if (r.pf) Object.assign(f, {st: 'ok', pf: r.pf, ul: r.ul}); else { try { f.pf = leerPerfil(texto(r.p)); f.st = 'ok'; } catch { f.st = 'no'; } try { f.ul = leerUltimas(texto(r.m), p.n, p.t); } catch { f.ul = []; } } cambio(); }, () => { f.st = 'mal'; cambio(); });
      ir();
    }
  }
  /* lo que OP.GG sabe de un campeón en su línea: victorias por rival y por duración */
  const datoC = p => { const c = num(p.c); if (!c || !E) return null; return opciones(E.grieta ? {c, r: p.r, k: 'emerald_plus', cola: 'ranked', reg: 'global', vs: 0} : {c, r: 5, k: 'all', cola: 'aram', reg: 'global', vs: 0}, pide) || null; };
  const cruza = (a, b) => { if (!E.grieta || !a || !b) return null; const q = datoC(a)?.cu.find(y => y[0] === num(b.c)); if (q?.[1] >= 60) return cruce(q); const z = datoC(b)?.cu.find(y => y[0] === num(a.c)); return z ? cruce([0, z[1], z[1] - z[2]]) : null; };

  /* ---------- Alt + I: frente a frente ---------- */
  function lado(p, der) {
    if (!p) return `<div class="ld ${der ? 'r' : 'a'}"></div>`;
    const f = F[p.id], y = f?.st === 'ok' ? ficha(p, f, x.cola) : null, k = der ? 'r' : 'a'; let h;
    if (p.bot) h = '<p class="nt">Es un bot.</p>';
    else if (!p.id) h = '<p class="nt">Tiene el nombre oculto. No mostramos sus datos.</p>';
    else if (!f || f.st === 'va') h = '<p class="nt cg">Buscando sus partidas…</p>';
    else if (!y) h = `<p class="nt">${f.st === 'no' ? 'Sin partidas públicas en OP.GG.' : 'OP.GG no respondió.'}</p>`;
    else {
      const c = y.ch, v = c ? Math.round(c.w / c.n * 100) : 0;
      h = `<div class="l2">${c ? `<b class="pc ${cp(v)}">${v}%</b><span>en ${c.n} ${c.n === 1 ? 'partida' : 'partidas'}, KDA ${((c.k + c.a) / Math.max(1, c.d)).toFixed(1).replace('.', ',')}</span>` : '<span>Sin clasificatorias recientes con este campeón</span>'}${y.ul.length ? `<span class="ul" role="img" aria-label="Últimas partidas, de la más nueva a la más vieja: ${y.ul.map(w => w ? 'ganó' : 'perdió').join(', ')}">${y.ul.map(w => `<i class="${w ? 'g' : 'p'}"></i>`).join('')}</span>` : ''}${y.rec ? `<span class="sv rc">Últimas ${y.rec[0] + y.rec[1]}: ${y.rec[0]}-${y.rec[1]}</span>` : ''}</div>${ets(y.et)}`;
    }
    const g = y?.liga, rg = y ? `<span class="rg" style="--c:${CR[g?.k] || '#8b95b8'}">${emblema(g?.k, 30)}${g ? esc(g.t + (g.d ? ' ' + g.d : '')) : 'Sin rango'}</span>` : '';
    return `<div class="ld ${k}${p.yo ? ' yo' : ''}">${rombo(p.c, 108, k)}<div class="hz">${(p.hz || []).map(q => hzj(q, 28)).join('')}${ru(p.ru?.[0], 28)}</div><div class="tx"><div class="l1"><b class="cn">${esc(p.c)}</b>${p.id ? `<span class="nm">${esc(p.n)}</span>` : ''}${rg}</div>${p.cs === undefined ? '' : `<p class="ah">${p.k || 0}/${p.d || 0}/${p.a || 0}, ${porMin(p, x.t) === null ? p.cs + ' CS' : `<b>${uno(porMin(p, x.t))} CS por minuto</b>`}</p>`}${h}</div></div>`;
  }
  const med = (p, a, b) => { const q = cruza(a, b); return `<div class="md">${LI[p] || ''}${q ? `<b class="${q.k}">${q.t}</b><span>${Math.round(q.w)}% en esta línea</span>` : `<span>${E.grieta ? 'Pocas partidas entre los dos' : 'Todos juntos'}</span>`}</div>`; };
  const eqs = () => { const du = p => c => datoC(p.find(y => y.c === c))?.du; return [equipo(E.nos, du(E.nos)), equipo(E.riv, du(E.riv))]; };
  function jugadores() {
    const [a, b] = eqs();
    return `<div class="fs">${parejas(E).map(([p, q, i]) => `<div class="fr">${lado(p, 0)}${med(i, p, q)}${lado(q, 1)}</div>`).join('')}</div><div class="pie"><div class="a"><b>Tu equipo</b>${ets(a.et)}</div><span>Como equipo</span><div class="r"><b>Equipo rival</b>${ets(b.et)}</div></div>`;
  }

  /* ---------- Alt + O: mi build ---------- */
  function mia() {
    const B = listo(), p = E?.yo; if (!B || !p || !num(p.c)) return null;
    const ar = !E.grieta, lin = [0, 1, 2, 3, 4].filter(r => B.b[r][p.c]), r = ar ? 5 : B.b[p.r]?.[p.c] ? p.r : lin[0] ?? p.r, S = ar ? [] : B.b[r]?.[p.c] || [], k0 = lee('flex-rango', ''), k = ar ? 'all' : RN[k0] ? k0 : 'emerald_plus';
    const q = {c: num(p.c), r, k, cola: ar ? 'aram' : 'ranked', reg: 'global', vs: 0}, x0 = S.find(y => y.k === k) || S.find(y => y.k !== 'flex') || S[0] || {k: 'aram', n: 0, w: 0, i4: [], i5: [], i6: [], mx: ''};
    let o = opciones(q, pide); if (o === null) return {esp: true}; if (!o) { if (!S.length) return null; o = deCopia(S, x0); }
    const en = ['', '', '', '', '']; E.riv.slice(0, 5).forEach((z, i) => { en[E.grieta && z.r >= 0 ? z.r : i] = z.c; });
    const id = clave(q) + en.join() + (o.copia ? 1 : 0); if (mia.id === id) return mia.v;
    const pf = perfil(en, TG), fv = lee('flex-fav', {})[p.c + '/' + r]; o = conFavorita(adaptar({...o, ru: pulir(o.ru, B.arb)}, pf, {c: p.c, r, quieto: TG.STILL.includes(p.c), blando: !TG.FRONT.includes(p.c)}, en, true), fv);
    let G = rutas(o.co, B.obj, 'gana'); G = rutaFavorita(adaptarRutas(G, (i, t) => !!B.obj[i]?.[2].includes(t), pf, true), fv, B.obj);
    const s = juego(o, {}, x0, G); if (s.co) s.af = afin(s.co[0], B.obj); if (!s.co) return null;
    const z = armar(s, S.find(y => y !== x0 && y.k !== 'flex'), pf), opc = deBuild(B.obj, o, s, z, pf), tres = z.ruta.slice(0, 3), fin = z.ruta.slice(3), otras = [...new Set(z.otras.flat())].filter(i => !z.ruta.includes(i) && !opc.some(q => q.i === i)).slice(0, Math.max(0, 4 - fin.length));
    const pct = i => { const w = [...(x0.i4 || []), ...(x0.i5 || []), ...(s.ult || [])].filter(y => y?.[0][0] === i && y[1] >= 40); const n = w.reduce((a, y) => a + y[1], 0); return n ? Math.round(w.reduce((a, y) => a + y[2], 0) / n * 100) : 0; };
    mia.id = id; return mia.v = {p, r, s, z, opc, tres, fin: [...fin, ...otras], pct, nivs: niveles(s), g: s.v?.n ? Math.round(s.v.w / s.v.n * 100) : 0, n: o.n, k, copia: o.copia};
  }
  const tengo = i => E.yo.it.some(y => y[0] === i), botasYa = () => E.yo.it.some(([i]) => listo().obj[i]?.[2].includes('b') && listo().obj[i][1] >= 900);
  const orden = (M, s = 30) => { const n = toca(x, E.yo, M.nivs), H = listo().hab[M.p.c] || []; return `<div class="od" role="img" aria-label="Orden de habilidades: ${M.nivs.join(', ')}">${['Q', 'W', 'E', 'R'].map((k, i) => `<div>${H[i] ? im(dd('spell', H[i][1]), s, k + ', ' + H[i][0]) : vacia(s)}<b class="kq">${k}</b>${M.nivs.map((q, v) => `<i class="${q !== k ? '' : (k === 'R' ? 'on r' : 'on') + (n.ya[v] ? ' ya' : '') + (v === n.v ? ' sg' : '')}">${q === k ? v + 1 : ''}</i>`).join('')}</div>`).join('')}</div>`; };
  /* al subir de nivel: qué habilidad toca, mientras quede un punto por gastar */
  const sube = () => { const M = E?.yo && mia(); if (!M || M.esp || !M.nivs.length) return ''; const n = toca(x, E.yo, M.nivs); return n.hay ? n.q : ''; };
  const fuente = M => M.copia ? 'Copia de hoy de OP.GG' : 'OP.GG, ' + (M.k === 'all' ? 'todos los rangos' : RN[M.k] || '') + (M.n ? ', ' + mil(M.n) + ' partidas' : '');
  const espera = t => `<p class="nt cg gr">${t}</p>`, sinB = M => M?.esp || !listo() ? espera('Buscando tu build…') : espera(E.yo ? 'Todavía no hay builds de este campeón.' : 'Estás de espectador: aquí sale la build de quien juega.');
  const prim = M => { const a = []; for (const q of M.nivs) if (!a.includes(q)) a.push(q); return a.filter(q => q !== 'R').slice(0, 3); };
  /* el objeto que sigue y sus piezas, con lo que ya tiene y lo que le alcanza */
  const lista = M => [...M.tres, ...M.fin.slice(0, 2)], sigue = M => lista(M).find(i => !tengo(i));
  function arbol(i, cual) {
    if (!i) return '<p class="sv">Ya tienes la build completa.</p>'; const O = listo().obj, n = piezas(i, E.yo.it, O), g = Math.floor(x.oro || 0), a = alcanza(n, g);
    const fi = (y, s) => `<div class="pz${y.ya ? ' ya' : y === a ? ' sg' : ''}">${it(y.i, s)}<span><b>${esc(onom(y.i))}</b><small>${y.ya ? 'Lo tienes' : y.falta <= g ? mil(y.falta) + ', te alcanza' : mil(y.falta)}</small></span></div>`;
    return `<div class="arb"><p>${n.ya ? `<b>${esc(onom(i))}</b> ya está.` : a === n ? `Ya te alcanza <b>${esc(onom(i))}</b>.` : `${cual ? 'Sigue' : 'Para'} <b>${esc(onom(i))}</b>: te ${n.falta - g === 1 ? 'falta' : 'faltan'} ${mil(n.falta - g)} de oro.${a ? ` Ahora te alcanza <b>${esc(onom(a.i))}</b>.` : ''}`}</p>${n.ya || !n.h.length ? '' : `<div class="pzs">${n.h.map(y => `<div>${fi(y, 38)}${y.h.length ? `<div class="sub">${y.h.map(q => fi(q, 26)).join('')}</div>` : ''}</div>`).join('')}</div>`}</div>`;
  }
  /* los opcionales de esta partida: cuándo y en lugar de qué. Los que ya lleva salen marcados */
  const opcs = (M, s) => M.opc.length ? `<div class="ops">${M.opc.map(q => `<div>${it(q.i, s, tengo(q.i) ? 'ya' : '')}<span><small>${esc(q.t)}</small><b>${esc(onom(q.i))}</b>${tengo(q.i) ? '<small>Ya lo tienes</small>' : q.por ? `<small>En lugar de ${esc(onom(q.por))}</small>` : ''}</span></div>`).join('')}</div>` : '';
  /* en el panel de Tab, en una fila: el objeto y cuándo; el nombre sale al pasar el mouse */
  const opcM = M => M.opc.length ? `<div class="ops">${M.opc.map(q => `<div title="${esc(onom(q.i) + (q.por ? ', en lugar de ' + onom(q.por) : ''))}">${it(q.i, 34, tengo(q.i) ? 'ya' : '')}<span><small>${tengo(q.i) ? 'Ya lo tienes' : esc(q.t)}</small></span></div>`).join('')}</div>` : '';
  function build() {
    const M = mia(); if (!M || M.esp) return sinB(M);
    const {s, z, p} = M, R0 = s.ru, riv = E.grieta ? E.riv.find(q => q.r === p.r) : null, q = cruza(p, riv), [a, b] = eqs();
    const pq = i => z.por[i] ? `<small>${esc(z.por[i])}</small>` : '', ob = i => `<div class="ob">${it(i, 54, tengo(i) ? 'ya' : i === sigue(M) ? 'sg' : '')}<span>${esc(onom(i))}</span>${tengo(i) ? '<b class="b">Listo</b>' : pq(i)}</div>`;
    const ci = i => { const v = M.pct(i); return `<div>${it(i, 44, tengo(i) ? 'ya' : i === sigue(M) ? 'sg' : '')}<span><b>${esc(onom(i))}</b>${pq(i)}${tengo(i) ? '<small class="b">Listo</small>' : v ? `<small>Gana el <em class="${cp(v)}">${v}%</em></small>` : ''}</span></div>`; };
    const barra = (n, u, v, t) => u === null || v === null ? '' : `<div class="br"><div><b class="${u >= v ? 'g' : ''}">${t(u)}</b><span>${n}</span><b class="${v >= u ? 'h' : ''}">${t(v)}</b></div><div class="bb"><i style="width:${Math.max(4, u / (u + v) * 100 || 50)}%"></i><u></u></div></div>`, por = v => v.toFixed(1).replace('.', ',') + '%', ent = v => String(v), mg = v => v + '%';
    const bo = z.bota?.[0] || z.botas;
    return `<div class="tb"><section><h3>Tu build de ${esc(p.c)}</h3><div class="ff"><div><h4>Para empezar</h4><div class="fi">${(s.st?.[0] || []).map(i => it(i, 44)).join('')}</div></div>${bo ? `<div><h4>Botas</h4><div class="fi">${it(bo, 44, botasYa() ? 'ya' : '')}</div></div>` : ''}<div><h4>Hechizos</h4><div class="fi">${(s.sp?.[0] || []).map(i => hzn(i, 44)).join('')}</div></div></div>${z.bota ? `<p class="sv">${esc(z.bota[1])}.</p>` : ''}
<h4>Los tres primeros${M.g ? ', ' + M.g + '% de victorias' : ''}</h4><div class="ru">${M.tres.map(i => ob(i)).join(FL)}</div><h4>Qué comprar ahora</h4>${arbol(sigue(M), 1)}<p class="sv">${fuente(M)}</p></section>
<div class="c2"><section><h3>Habilidades</h3><p class="sv">Empieza con ${prim(M).join(', ').replace(/, ([^,]*)$/, ' y $1')}. Después sube al máximo ${[...(s.mx || 'QWE')].join(', ').replace(/, ([^,]*)$/, ' y $1')}.</p>${M.nivs.length ? orden(M) : ''}</section>${R0 ? `<section><h3>Runas</h3><div class="rs">${[...R0[1], ...R0[3]].map((i, n) => `<div>${ru(i, n ? 32 : 42)}<span>${esc(listo().run[i]?.[0] || '')}</span></div>`).join('')}</div></section>` : ''}</div>
<div class="c2">${riv ? `<section><h3>${esc(p.c)} contra ${esc(riv.c)}</h3><div class="vs">${rombo(p.c, 84, 'a')}<div>${q ? `<b class="${q.k}">${q.t}</b><span>${por(q.w)} en ${mil(q.n)} partidas</span>` : '<span>Pocas partidas entre los dos</span>'}</div>${rombo(riv.c, 84, 'r')}</div></section>` : ''}<section><h3>Los dos equipos</h3>${barra('Hasta 25 minutos', a.ini, b.ini, por)}${barra('De 25 a 35', a.med, b.med, por)}${barra('Más de 35', a.fin, b.fin, por)}${barra('Al frente', a.frente, b.frente, ent)}${barra('Con control', a.control, b.control, ent)}${barra('Daño mágico', a.magia, b.magia, mg)}<p class="sv">Las tres primeras son victorias de sus campeones según cuánto dura la partida, en OP.GG.</p></section></div>${M.opc.length ? `<section class="sop"><h3>Opcionales para esta partida</h3>${opcs(M, 44)}</section>` : ''}${M.fin.length ? `<section class="scie"><h3>Para cerrar</h3><div class="ops">${M.fin.slice(0, 4).map(ci).join('')}</div></section>` : ''}</div>`;
  }

  /* ---------- Alt + P: oro y objetivos ---------- */
  const pico = (iz, n) => `<svg class="pi" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">${[...Array(n).keys()].map(k => `<path d="M${iz ? 17 - k * 8 : 3 + k * 8} 2l${iz ? -7 : 7} 8 ${iz ? 7 : -7} 8" fill="none" stroke="currentColor" stroke-width="3"/>`).join('')}</svg>`;
  const cara = p => p ? pic(p.c, 42) : vacia(42), suyo = (p, k) => { const m = p && porMin(p, x.t); return `<span class="${k}">${p ? mil(p.oro) : ''}<small>${m === null || !p ? '' : uno(m) + '/min'}</small></span>`; };
  function escalera(mango = '') {
    const G = oro(E), d = G.d, s = G.a + G.b;
    return `<div class="or">${mango}<div class="ot"><div><b class="a">${mil(G.a)}</b><span>Oro global</span><b class="r">${mil(G.b)}</b></div><div class="ob2"><i style="flex:${G.a || 1}"></i><u style="flex:${G.b || 1}"></u></div><strong>${!s ? 'Todavía no hay compras' : Math.abs(d) < 150 ? 'Van parejos' : d > 0 ? 'Van ganando por ' + mil(d) : 'Van perdiendo por ' + mil(-d)}</strong></div><div class="es">${G.filas.map(([a, b]) => { const v = (a?.oro || 0) - (b?.oro || 0), n = Math.abs(v) >= 400 ? 2 : Math.abs(v) >= 100 ? 1 : 0; return `<div>${cara(a)}${suyo(a, 'ad')}<em class="a">${pico(1, v > 0 ? n : 0)}</em><span class="rg2 ${v > 0 ? 'a' : v < 0 ? 'r' : ''}"><b>${mil(Math.abs(v))}</b></span><em class="r">${pico(0, v < 0 ? n : 0)}</em>${suyo(b, '')}${cara(b)}</div>`; }).join('')}</div><p class="sv pd">Oro: lo que cuestan los objetos que lleva cada quien.</p></div>`;
  }
  function objs(mango = '') {
    const o = objetivos(x); if (!o) return `<div class="jg">${mango}<p class="nt">Los tiempos salen en la Grieta del Invocador, en partidas normales y clasificatorias.</p></div>`;
    const mio = E.azul ? 'ORDER' : 'CHAOS', g = (q, k) => `<div class="gr ${k}${q.en === null ? '' : q.en <= 0 ? ' vivo' : q.en <= 60 ? ' ya' : ''}">${iob(q.n, 34)}<span>${q.n}</span><b>${q.en === null ? 'No vuelve' : q.en <= 0 ? 'Vivo' : reloj(q.en)}</b></div>`, B = mejoras(x, MU), V = vuelven(x), su = E.azul ? 'CHAOS' : 'ORDER', tuy = q => o.cual[q].map(d => iob(d || 'Dragón', 24, 'Dragón' + (ELEM[d] ? ' ' + ELEM[d] : ''))).join('') || `<small>Sin dragones</small>`;
    return `<div class="jg">${mango}<div class="gs">${g(o.dragon, 'dr')}${g(arriba(o), 'ba')}</div><p class="dg"><span class="el">${tuy(mio)}</span><b class="a">${o.drag[mio]}</b><i></i><b class="r">${o.drag[su]}</b><span class="el z">${tuy(su)}</span></p>${B.map(b => `<div class="mj ${b.eq === mio ? 'a' : 'r'}">${iob(b.n, 32)}<span>${b.n} ${b.eq === mio ? 'nuestro' : 'de ellos'}<small>${b.van === null ? 'Se pierde al morir' : b.van === 1 ? 'Lo lleva 1' : 'Lo llevan ' + b.van}</small></span><b>${reloj(b.en)}</b></div>`).join('')}${V.map(v => `<div class="vv">${iob(v.n, 22)}<span>${v.n}, ${v.eq === mio ? 'nuestro lado' : 'su lado'}</span><b>${reloj(v.en)}</b></div>`).join('')}</div>`;
  }
  /* tu partida: súbditos por minuto contra tu rival y contra lo tuyo de siempre */
  const nota = (m, v) => m === null || !v ? '' : m >= v - .15 ? 'b' : m >= v * .85 ? 'n' : 'm';
  function pRitmo(mango = '', cambiar = false) {
    const R = E && ritmo(E, F[E.yo?.id], x.cola, leeS().meta); if (!R) return `<div class="rt">${mango}<p class="nt">Estás de espectador.</p></div>`;
    const top = Math.max(R.me?.v || 0, R.m || 0, R.mr || 0, R.mio || 0, 1), b = (n, v, k) => v === null ? '' : `<div class="rl ${k}"><span>${n}</span><i style="--w:${Math.round(v / top * 100)}%"></i><b>${uno(v)}</b></div>`;
    return `<div class="rt">${mango}<div class="rg3"><b class="${nota(R.m, R.me?.v)}">${R.m === null ? '–' : uno(R.m)}</b>${R.me ? `<em>/ ${uno(R.me.v)}</em>` : ''}<span>CS por minuto<small>${leeS().cse === 'x' ? R.p.cs : Math.round(R.p.ce)} CS${R.me ? ', meta de este minuto' : ''}</small></span></div>${R.m === null ? '<p class="sv">Sale desde el minuto 2.</p>' : `<div class="rls">${b('Tú', R.m, 'a')}${R.riv ? b(esc(R.riv.c), R.mr, 'r') : ''}${R.me ? b(emblema(R.me.k, 26) + esc(R.me.n), R.me.v, 'g') : ''}${b(R.conEl ? 'Tú, con ' + esc(R.p.c) : 'Tú, en esta línea', R.mio, 'p')}</div>`}${R.me ? `<p class="mt"><span>Meta: ${esc(R.me.n)}, ${uno(R.me.fin)} al terminar</span>${cambiar ? '<button type="button" data-pest="a">Cambiar</button>' : ''}</p>` : ''}<div class="rx"><div><b>${R.p.k || 0}/${R.p.d || 0}/${R.p.a || 0}</b><span>KDA</span></div>${R.kp === null ? '' : `<div><b>${R.kp}%</b><span>Participación</span></div>`}${!R.vi ? '' : `<div><b>${Math.round(R.vi)}</b><span>Visión</span></div>`}</div></div>`;
  }
  /* la meta de esta partida: la que guardó la página para esta cuenta. En el ejemplo sale una inventada */
  function meta_() {
    const g = E.yo?.id === 'Tú#EJEM' ? {k: 'mu', v: 6} : guardada(), mia = g && (!g.ids || g.ids.includes(plano(E.yo?.id))); anotaM(MM, E, x); const z = mia ? enVivo(g, E, x, MM) : null; mt = z && {g, ...z};
    const k = mt ? mt.s + mt.fin + (/^(mu|tem|sola|obj)$/.test(g.k) ? mt.v : '') : ''; if (k !== mt0) { mt0 = k; mtA = x.t || 0; }
  }
  /* se asoma sola al empezar la partida y ocho segundos cuando algo cambia */
  const avisa = () => !!mt && ((x.t || 0) < 75 || (x.t || 0) - mtA < 8);
  const pMeta = (mango = '') => !mt ? '' : `<div class="um ${mt.s}">${mango}<b>${mango ? '' : 'Meta: '}${esc(mango ? metaT(mt.g) : metaT(mt.g).replace(/^[A-ZÉ](?=[a-zé])/, c => c.toLowerCase()))}</b>${mt.v ? `<i style="--w:${Math.round(mt.p * 100)}%"></i>` : ''}<p>${mt.v ? `<strong>${mt.v}</strong>` : ''}<span>${mt.m}</span></p></div>`;
  /* la tarjeta de CS: {m, v, n, k}. Solo en la Grieta y en las líneas elegidas */
  const contador = () => { const p = E?.yo, S = leeS(), m = E?.grieta ? porMin(p, x?.t || 0) : null; if (m === null || p.lin && (p.r > 3 || S.lin[p.r])) return null; const g = E.clasica && metaCS(p, F[p.id], x.cola, S.meta, x.t); return {m: uno(m), v: g ? uno(g.v) : '', n: (S.cse === 'x' ? p.cs : Math.round(p.ce)) + ' CS', k: nota(m, g?.v), w: g ? Math.min(1, m / g.v) : 1}; };
  /* lo que va sobre el minimapa: [x, y, texto, fondo, tinta], con x e y de 0 a 1 */
  function chapas() {
    const o = x && objetivos(x); if (!o) return []; const l = [], q = arriba(o), mio = E?.azul ? 'ORDER' : 'CHAOS';
    if (o.dragon.en > 0) l.push([.665, .70, reloj(o.dragon.en), '#ffb36b', '#0b1026']); if (q.en > 0) l.push([.335, .295, reloj(q.en), '#c9a2ff', '#0b1026']);
    for (const v of vuelven(x)) l.push([...v.p, reloj(v.en), '#060a16', v.eq === mio ? '#8fc4ff' : '#ff9aa5']);
    return l;
  }

  /* ---------- con Tab: build y habilidades, cada una en su panel ---------- */
  /* cuánto oro le falta para el objeto que sigue */
  const falta = i => { const n = piezas(i, E.yo.it, listo().obj).falta - Math.floor(x.oro || 0); return n > 0 ? 'Faltan ' + mil(n) : 'Te alcanza'; };
  function pBuild(mango = '', ab = null) {
    const M = mia(); if (!M || M.esp) return `<div class="pb1">${mango}${sinB(M)}</div>`; const l = lista(M), sig = sigue(M), bo = M.z.bota?.[0] || M.z.botas, v = ab && l.concat(bo || []).includes(ab) ? ab : sig;
    const ob = (i, s) => { const ya = tengo(i); return `<button type="button" class="ob${i === sig ? ' prox' : ''}${ab !== null && i === v ? ' ve' : ''}" data-pieza="${i}" aria-label="Ver las piezas de ${esc(onom(i))}">${it(i, i === sig ? 56 : s, ya ? 'ya' : i === sig ? 'sg' : '')}<b class="${ya ? 'b' : i === sig ? 'n' : 'sv'}">${ya ? 'Listo' : i === sig ? falta(i) : M.pct(i) ? M.pct(i) + '%' : '·'}</b></button>`; };
    const bot = bo ? `<button type="button" class="ob bt${ab === bo ? ' ve' : ''}" data-pieza="${bo}" aria-label="Ver las piezas de ${esc(onom(bo))}">${it(bo, 40, botasYa() ? 'ya' : '')}<b class="${botasYa() ? 'b' : 'sv'}">${botasYa() ? 'Listo' : 'Botas'}</b></button>` : '';
    return `<div class="pb1">${mango}<div class="ru">${l.map(i => ob(i, 46)).join('')}${bot}</div><div class="oph"><h4>${ab === null ? M.opc.length ? 'Opcionales' : '' : 'Piezas'}</h4><button type="button" class="abr" data-pieza="${ab === null ? 0 : ''}" aria-expanded="${ab !== null}">${ab === null ? 'Ver piezas' : 'Cerrar piezas'}</button></div>${ab === null ? opcM(M) : arbol(v, v === sig)}</div>`;
  }
  const pOrden = (mango = '') => { const M = mia(); return `<div class="po1">${mango}${M && !M.esp && M.nivs.length ? orden(M) : sinB(M)}</div>`; };

  /* ---------- las opciones, sin salir de la partida ---------- */
  function ajustes() {
    const S = leeS(), seg = (k, l, v, n) => `<div class="sgm" role="group" aria-label="${n}">${l.map(([i, y]) => `<button type="button" data-op="${k}" data-v="${i}" aria-pressed="${String(v) === String(i)}">${y}</button>`).join('')}</div>`, f = (n, d, c) => `<div class="fa"><span><b>${n}</b>${d ? `<small>${d}</small>` : ''}</span>${c}</div>`, K = teclas(S), si = (k, v) => seg(k, [['', 'No'], ['s', 'Sí']], v, k);
    return `<div class="ajg"><section><h3>Aspecto</h3><label class="opa"><span><b>Opacidad</b><output>${S.claro}%</output></span><input type="range" min="30" max="100" step="5" value="${S.claro}" data-op="claro" style="--p:${(S.claro - 30) / .7}%"></label>${f('Tamaño', '', seg('z', TAMS, S.z, 'Tamaño'))}${f('Texto del minimapa', '', seg('letra', LETRAS, S.letra, 'Texto del minimapa'))}
<h3>Meta de CS por minuto</h3><div class="rks" role="group" aria-label="Rango de la meta">${[['', 'La de mi rango'], ...Object.entries(RCS)].map(([k, n]) => `<button type="button" data-op="meta" data-v="${k}" aria-pressed="${(S.meta || '') === k}" style="--c:${CR[k] || '#f6f3ea'}">${emblema(k, 26)}${n}</button>`).join('')}</div>${f('Conteo de CS', S.cse === 'x' ? 'El dato que da LoL, que cambia cada 10' : 'Entre decenas se calcula con tu oro', `<div class="sgm" role="group" aria-label="Conteo de CS">${CSE.map(([v, n]) => `<button type="button" data-op="cse" data-v="${v}" aria-pressed="${(S.cse || '') === v}">${n}</button>`).join('')}</div>`)}${f('Líneas con tarjeta', '', `<div class="sgm" role="group" aria-label="Líneas">${LINEAS.map((n, i) => `<button type="button" data-op="lin${i}" data-v="${S.lin[i] ? 's' : ''}" aria-pressed="${!S.lin[i]}" aria-label="${n}" title="${n}">${LI[i]}</button>`).join('')}</div>`)}</section>
<section><h3>Qué se ve</h3>${SOB.filter(y => y[3] === 'panel').map(([k, n]) => f(n, '', seg(k, VERP, estado(S, k), n))).join('')}${SOB.filter(y => y[3] === 'si').map(([k, n]) => f(n, '', si(k, estado(S, k)))).join('')}${f('Abrir al empezar', '', seg('abre', ABRE.map(([k, n]) => [k, k ? 'Alt + ' + K[k] : n]), S.abre || '', 'Abrir al empezar'))}<div class="aj"><button type="button" id="aMapa">Acomodar minimapa y tarjetas</button><button type="button" id="aLugar">Todo a su lugar</button></div></section></div>`;
  }

  const cuerpo = t => !E ? '' : t === 'a' ? ajustes() : t === 'j' ? jugadores() : t === 'b' ? build() : `<div class="dos">${escalera()}${E.yo ? `<div class="col">${pMeta('<h3>Meta de la partida</h3>')}${pRitmo('<h3>Tu partida</h3>')}</div>` : ''}${objs('<h3>Objetivos</h3>')}</div>`;
  const cabeza = (t, cierra) => { const S = leeS(), K = teclas(S); return `<div class="cab">${LOGO}<b class="qn">Quinteto</b>${TABS.filter(([k]) => !cierra || !S.no['v' + k]).map(([k, n]) => `<button type="button" data-pest="${k}" aria-pressed="${k === t}">${n}<kbd>Alt + ${K[k]}</kbd></button>`).join('')}<span class="hu"></span>${cierra ? `<button type="button" data-pest="a" aria-pressed="${t === 'a'}">Ajustes</button><button type="button" class="cx" data-pest="" aria-label="Ocultar">×</button>` : ''}</div>`; };
  return {pon, cuerpo, cabeza, escalera, objs, chapas, pRitmo, pMeta, meta: () => mt, avisa, contador, sube, pBuild, pOrden, hay: () => !!E, E: () => E, x: () => x};
}
