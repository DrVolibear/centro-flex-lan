// Lo que se ve de la partida en vivo: las tres pestañas y los paneles. Lo usan la ventana dentro del juego (overlay.html) y «En partida» de la app.
import {ALL, LI, pic} from './campeones.js?v=20261223x';
import {NUM} from './lol.js?v=20261223x';
import {listo, cargar, armar, niveles} from './builds.js?v=20261223x';
import {RN, opciones, clave, deCopia, rutas, afin, juego, conFavorita, rutaFavorita} from './opciones.js?v=20261223x';
import {adaptar, adaptarRutas} from './adaptar.js?v=20261223x';
import {perfil} from './recomendar.js?v=20261223x';
import {lineas} from './analisis.js?v=20261223x';
import {copia} from './tier.js?v=20261223x';
import {texto} from './partidas.js?v=20261223x';
import {TG, ordenar, oro, parejas, porMin, cuentaCS, ritmo, metaCS, gastados, objetivos, arriba, campamentos, reloj, leerPerfil, leerUltimas, ficha, equipo, cruce} from './envivo.js?v=20261223x';
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';'), lee = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const mil = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.'), LADO = ['top', 'jungla', 'mid', 'ADC', 'soporte'], num = c => NUM[ALL.indexOf(c)];
export const PEST = [['j', 'Jugadores', 'Alt + I'], ['b', 'Mi build', 'Alt + O'], ['o', 'Oro y jungla', 'Alt + P']], TECLA = {KeyI: 'j', KeyO: 'b', KeyP: 'o'};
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
  let x = null, E = null, U = null, ses = '', F = {}, CM = {}, ini = false; const pide = () => cambio(), share = (c, r) => { const y = U?.[c]; return y ? y[r] / y.reduce((a, b) => a + b, 0) : 0; };
  const base = () => { if (ini) return; ini = true; cargar().then(() => { if (x) pon(x); cambio(); }, () => { ini = false; }); copia().then(T => { U = {}; lineas(T.solo).forEach((l, r) => l.forEach(y => (U[y.c] ??= [0, 0, 0, 0, 0])[r] = y.n)); if (x) pon(x); cambio(); }, () => {}); };
  function pon(d) {
    x = d; if (!d) { E = null; F = {}; CM = {}; ses = ''; return; }
    base(); const id = (d.j || []).map(p => p.n + p.raw).join(); if (id !== ses) { ses = id; F = {}; CM = {}; }
    E = ordenar(d, listo(), share); for (const p of [...E.nos, ...E.riv]) p.ce = cuentaCS(CM, p, d.t || 0);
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
    const g = y?.liga, rg = y ? `<span class="rg" style="--c:${CR[g?.k] || '#8b95b8'}">${g ? esc(g.t + (g.d ? ' ' + g.d : '')) : 'Sin rango'}</span>` : '';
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
    const pf = perfil(en, TG), fv = lee('flex-fav', {})[p.c + '/' + r]; o = conFavorita(adaptar(o, pf, {c: p.c, r, quieto: TG.STILL.includes(p.c), blando: !TG.FRONT.includes(p.c)}, en, true), fv);
    let G = rutas(o.co, B.obj, 'gana'); G = rutaFavorita(adaptarRutas(G, (i, t) => !!B.obj[i]?.[2].includes(t), pf, true), fv, B.obj);
    const s = juego(o, {}, x0, G); if (s.co) s.af = afin(s.co[0], B.obj); if (!s.co) return null;
    const z = armar(s, S.find(y => y !== x0 && y.k !== 'flex'), pf), tres = z.ruta.slice(0, 3), fin = z.ruta.slice(3), otras = [...new Set(z.otras.flat())].filter(i => !z.ruta.includes(i)).slice(0, Math.max(0, 4 - fin.length));
    const pct = i => { const w = [...(x0.i4 || []), ...(x0.i5 || []), ...(s.ult || [])].filter(y => y?.[0][0] === i && y[1] >= 40); const n = w.reduce((a, y) => a + y[1], 0); return n ? Math.round(w.reduce((a, y) => a + y[2], 0) / n * 100) : 0; };
    mia.id = id; return mia.v = {p, r, s, z, tres, fin: [...fin, ...otras], pct, nivs: niveles(s), g: s.v?.n ? Math.round(s.v.w / s.v.n * 100) : 0, n: o.n, k, copia: o.copia};
  }
  const tengo = i => E.yo.it.some(y => y[0] === i), botasYa = () => E.yo.it.some(([i]) => listo().obj[i]?.[2].includes('b') && listo().obj[i][1] >= 900);
  const orden = (M, s = 30) => { const n = gastados(x, E.yo), H = listo().hab[M.p.c] || []; return `<div class="od" role="img" aria-label="Orden de habilidades: ${M.nivs.join(', ')}">${['Q', 'W', 'E', 'R'].map((k, i) => `<div>${H[i] ? im(dd('spell', H[i][1]), s, k + ', ' + H[i][0]) : vacia(s)}<b class="kq">${k}</b>${M.nivs.map((q, v) => `<i class="${q === k ? k === 'R' ? 'on r' : 'on' : ''}${v < n ? ' ya' : ''}${v === n ? ' sg' : ''}">${q === k ? v + 1 : ''}</i>`).join('')}</div>`).join('')}</div>`; };
  const fuente = M => M.copia ? 'Copia de hoy de OP.GG' : 'OP.GG, ' + (M.k === 'all' ? 'todos los rangos' : RN[M.k] || '') + (M.n ? ', ' + mil(M.n) + ' partidas' : '');
  const espera = t => `<p class="nt cg gr">${t}</p>`, sinB = M => M?.esp || !listo() ? espera('Buscando tu build…') : espera(E.yo ? 'Todavía no hay builds de este campeón.' : 'Estás de espectador: aquí sale la build de quien juega.');
  const prim = M => { const a = []; for (const q of M.nivs) if (!a.includes(q)) a.push(q); return a.filter(q => q !== 'R').slice(0, 3); };
  function build() {
    const M = mia(); if (!M || M.esp) return sinB(M);
    const {s, z, p} = M, R0 = s.ru, riv = E.grieta ? E.riv.find(q => q.r === p.r) : null, q = cruza(p, riv), [a, b] = eqs();
    const ob = (i, t = '', k = '') => `<div class="ob">${it(i, 54, tengo(i) ? 'ya' : '')}<span>${esc(onom(i))}</span>${tengo(i) ? '<b class="b">Listo</b>' : t ? `<b class="${k}">${t}</b>` : ''}</div>`;
    const barra = (n, u, v, t) => u === null || v === null ? '' : `<div class="br"><div><b class="${u >= v ? 'g' : ''}">${t(u)}</b><span>${n}</span><b class="${v >= u ? 'h' : ''}">${t(v)}</b></div><div class="bb"><i style="width:${Math.max(4, u / (u + v) * 100 || 50)}%"></i><u></u></div></div>`, por = v => v.toFixed(1).replace('.', ',') + '%', ent = v => String(v), mg = v => v + '%';
    const bo = z.bota?.[0] || z.botas;
    return `<div class="tb"><section><h3>Tu build de ${esc(p.c)}</h3><div class="ff"><div><h4>Para empezar</h4><div class="fi">${(s.st?.[0] || []).map(i => it(i, 44)).join('')}</div></div>${bo ? `<div><h4>Botas</h4><div class="fi">${it(bo, 44, botasYa() ? 'ya' : '')}</div></div>` : ''}<div><h4>Hechizos</h4><div class="fi">${(s.sp?.[0] || []).map(i => hzn(i, 44)).join('')}</div></div></div>${z.bota ? `<p class="sv">${esc(z.bota[1])}.</p>` : ''}
<h4>Los tres primeros${M.g ? ', ' + M.g + '% de victorias' : ''}</h4><div class="ru">${M.tres.map(i => ob(i)).join(FL)}</div>${M.fin.length ? `<h4>Para cerrar</h4><div class="ru">${M.fin.slice(0, 4).map(i => { const v = M.pct(i); return ob(i, v ? v + '%' : '', cp(v)); }).join('')}</div>` : ''}${Object.values(z.por).slice(0, 2).map(t => `<p class="sv">${esc(t)}.</p>`).join('')}<p class="sv">${fuente(M)}</p></section>
<div class="c2"><section><h3>Habilidades</h3><p class="sv">Empieza con ${prim(M).join(', ').replace(/, ([^,]*)$/, ' y $1')}. Después sube al máximo ${[...(s.mx || 'QWE')].join(', ').replace(/, ([^,]*)$/, ' y $1')}.</p>${M.nivs.length ? orden(M) : ''}</section>${R0 ? `<section><h3>Runas</h3><div class="rs">${[...R0[1], ...R0[3]].map((i, n) => `<div>${ru(i, n ? 32 : 42)}<span>${esc(listo().run[i]?.[0] || '')}</span></div>`).join('')}</div></section>` : ''}</div>
<div class="c2">${riv ? `<section><h3>${esc(p.c)} contra ${esc(riv.c)}</h3><div class="vs">${rombo(p.c, 84, 'a')}<div>${q ? `<b class="${q.k}">${q.t}</b><span>${por(q.w)} en ${mil(q.n)} partidas</span>` : '<span>Pocas partidas entre los dos</span>'}</div>${rombo(riv.c, 84, 'r')}</div></section>` : ''}<section><h3>Los dos equipos</h3>${barra('Hasta 25 minutos', a.ini, b.ini, por)}${barra('De 25 a 35', a.med, b.med, por)}${barra('Más de 35', a.fin, b.fin, por)}${barra('Al frente', a.frente, b.frente, ent)}${barra('Con control', a.control, b.control, ent)}${barra('Daño mágico', a.magia, b.magia, mg)}<p class="sv">Las tres primeras son victorias de sus campeones según cuánto dura la partida, en OP.GG.</p></section></div></div>`;
  }

  /* ---------- Alt + P: oro y jungla ---------- */
  const pico = (iz, n) => `<svg class="pi" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">${[...Array(n).keys()].map(k => `<path d="M${iz ? 17 - k * 8 : 3 + k * 8} 2l${iz ? -7 : 7} 8 ${iz ? 7 : -7} 8" fill="none" stroke="currentColor" stroke-width="3"/>`).join('')}</svg>`;
  const cara = p => p ? pic(p.c, 42) : vacia(42), suyo = (p, k) => { const m = p && porMin(p, x.t); return `<span class="${k}">${p ? mil(p.oro) : ''}<small>${m === null || !p ? '' : uno(m) + '/min'}</small></span>`; };
  function escalera(mango = '') {
    const G = oro(E), d = G.d, s = G.a + G.b;
    return `<div class="or">${mango}<div class="ot"><div><b class="a">${mil(G.a)}</b><span>Oro global</span><b class="r">${mil(G.b)}</b></div><div class="ob2"><i style="flex:${G.a || 1}"></i><u style="flex:${G.b || 1}"></u></div><strong>${!s ? 'Todavía no hay compras' : Math.abs(d) < 150 ? 'Van parejos' : d > 0 ? 'Van ganando por ' + mil(d) : 'Van perdiendo por ' + mil(-d)}</strong></div><div class="es">${G.filas.map(([a, b]) => { const v = (a?.oro || 0) - (b?.oro || 0), n = Math.abs(v) >= 400 ? 2 : Math.abs(v) >= 100 ? 1 : 0; return `<div>${cara(a)}${suyo(a, 'ad')}<em class="a">${pico(1, v > 0 ? n : 0)}</em><span class="rg2 ${v > 0 ? 'a' : v < 0 ? 'r' : ''}"><b>${mil(Math.abs(v))}</b></span><em class="r">${pico(0, v < 0 ? n : 0)}</em>${suyo(b, '')}${cara(b)}</div>`; }).join('')}</div><p class="sv pd">Oro: lo que cuestan los objetos que lleva cada quien.</p></div>`;
  }
  function jungla(marcas, mango = '') {
    const o = objetivos(x); if (!o) return `<div class="jg">${mango}<p class="nt">Los tiempos de jungla salen en la Grieta del Invocador, en partidas normales y clasificatorias.</p></div>`;
    const r = arriba(o), g = (q, k) => `<div class="gr ${k}"><span>${q.n}</span><b>${q.en === null ? 'No vuelve' : q.en <= 0 ? 'Vivo' : reloj(q.en)}</b></div>`, L = campamentos(x, marcas), mi = E.azul ? 'o' : 'c';
    const col = eq => `<div><b class="${eq === mi ? 'a' : 'r'}">${eq === mi ? 'Nuestra' : 'Suya'}</b>${L.filter(c => c.eq === eq).map(c => `<button type="button" data-camp="${c.id}" class="${c.en !== null ? 'on' : ''}" aria-label="${c.n}, ${eq === mi ? 'nuestra jungla' : 'su jungla'}: ${c.en !== null ? 'sale en ' + reloj(c.en) + (c.marcado ? '. Tocar para borrar' : '') : 'sin marcar. Tocar cuando lo limpien'}"><i class="${c.k}"></i><span>${c.n}</span><b>${c.en !== null ? reloj(c.en) : 'Marcar'}</b></button>`).join('')}</div>`;
    return `<div class="jg">${mango}<div class="gs">${g(o.dragon, 'dr')}${g(r, 'ba')}</div><div class="cs">${col(mi)}${col(mi === 'o' ? 'c' : 'o')}</div><p class="sv">Toca un campamento cuando lo veas caer y empieza la cuenta.</p></div>`;
  }
  /* tu partida: súbditos por minuto contra tu rival y contra lo tuyo de siempre */
  function pRitmo(mango = '') {
    const R = E && ritmo(E, F[E.yo?.id], x.cola, lee('flex-sobre', {})?.meta); if (!R) return `<div class="rt">${mango}<p class="nt">Estás de espectador.</p></div>`;
    const top = Math.max(R.me?.v || 0, R.m || 0, R.mr || 0, R.mio || 0, 1), b = (n, v, k) => v === null ? '' : `<div class="rl ${k}"><span>${n}</span><i style="--w:${Math.round(v / top * 100)}%"></i><b>${uno(v)}</b></div>`, de = R.me ? R.me.v : R.mio, dif = R.m !== null && de !== null ? R.m - de : null;
    return `<div class="rt">${mango}<div class="rg3"><b>${R.m === null ? '–' : uno(R.m)}</b><span>CS por minuto<small>LoL los da de 10 en 10</small></span></div>${R.m === null ? '<p class="sv">Sale desde el minuto 2.</p>' : `<div class="rls">${b('Tú', R.m, 'a')}${R.riv ? b(esc(R.riv.c), R.mr, 'r') : ''}${R.me ? b('Meta de ' + R.me.n, R.me.v, 'g') : ''}${b(R.conEl ? 'Tu promedio con ' + esc(R.p.c) : 'Tu promedio', R.mio, 'p')}</div>${dif === null ? '' : `<p class="${dif >= .3 ? 'b' : dif <= -.3 ? 'm' : 'sv'}">${Math.abs(dif) < .3 ? (R.me ? 'Vas justo en la meta' : 'Vas como siempre') : `Vas ${uno(Math.abs(dif))} por ${dif > 0 ? 'encima' : 'debajo'} de ${R.me ? 'la meta' : 'tu promedio'}`}</p>`}`}<div class="rx"><div><b>${R.p.k || 0}/${R.p.d || 0}/${R.p.a || 0}</b><span>KDA</span></div>${R.kp === null ? '' : `<div><b>${R.kp}%</b><span>Participación</span></div>`}${!R.vi ? '' : `<div><b>${Math.round(R.vi)}</b><span>Visión</span></div>`}</div></div>`;
  }
  /* el contador que se ve siempre */
  const contador = () => { const p = E?.yo, m = porMin(p, x?.t || 0); if (m === null) return ''; const g = E.clasica && metaCS(p, F[p.id], x.cola, lee('flex-sobre', {})?.meta); return uno(m) + ' CS/min' + (g ? '  meta ' + uno(g.v) : ''); };
  /* lo que va sobre el minimapa: [x, y, texto, fondo, tinta], con x e y de 0 a 1 */
  function chapas(marcas) {
    const o = x && objetivos(x); if (!o) return []; const l = [], q = arriba(o);
    if (o.dragon.en > 0) l.push([.665, .70, reloj(o.dragon.en), '#ffb36b', '#0b1026']); if (q.en > 0) l.push([.335, .295, reloj(q.en), '#c9a2ff', '#0b1026']);
    for (const c of campamentos(x, marcas)) if (c.en !== null) l.push([c.x, c.y, reloj(c.en), '#060a16', {azul: '#6fb1ff', rojo: '#ff7d6b'}[c.k] || '#e8e2c8']);
    return l;
  }

  /* ---------- con Tab: build y habilidades, cada una en su panel ---------- */
  function pBuild(mango = '') {
    const M = mia(); if (!M || M.esp) return `<div class="pb1">${mango}${sinB(M)}</div>`; const l = [...M.tres, ...M.fin.slice(0, 2)], sig = l.find(i => !tengo(i)), bo = M.z.bota?.[0] || M.z.botas;
    return `<div class="pb1">${mango}<div class="ru">${l.map((i, n) => { const ya = tengo(i), v = M.pct(i); return (n && n < 4 ? FL : '') + `<div class="ob">${it(i, 46, ya ? 'ya' : i === sig ? 'sg' : '')}<b class="${ya ? 'b' : i === sig ? 'n' : 'sv'}">${ya ? 'Listo' : i === sig ? 'Sigue' : v ? v + '%' : '·'}</b></div>`; }).join('')}</div><div class="fi">${bo ? it(bo, 30) + `<span>${botasYa() ? 'Botas listas' : esc(onom(bo))}</span>` : ''}${M.s.ru ? ru(M.s.ru[1][0], 32) + `<span>${esc(listo().run[M.s.ru[1][0]]?.[0] || '')}</span>` : ''}</div></div>`;
  }
  const pOrden = (mango = '') => { const M = mia(); return `<div class="po1">${mango}${M && !M.esp && M.nivs.length ? orden(M) : sinB(M)}</div>`; };

  const cuerpo = (t, marcas) => !E ? '' : t === 'j' ? jugadores() : t === 'b' ? build() : `<div class="dos">${escalera()}<div class="col">${E.yo ? pRitmo('<h3>Tu partida</h3>') : ''}${jungla(marcas)}</div></div>`;
  const cabeza = (t, cierra, no = {}) => `<div class="cab">${LOGO}<b class="qn">Quinteto</b>${PEST.filter(([k]) => !no['v' + k]).map(([k, n, q]) => `<button type="button" data-pest="${k}" aria-pressed="${k === t}">${n}<kbd>${q}</kbd></button>`).join('')}<span class="hu">${cierra ? 'La misma tecla la oculta' : ''}</span>${cierra ? '<button type="button" class="cx" data-pest="" aria-label="Ocultar">×</button>' : ''}</div>`;
  return {pon, cuerpo, cabeza, escalera, jungla, chapas, pRitmo, contador, pBuild, pOrden, hay: () => !!E, E: () => E, x: () => x};
}
/* los campamentos que se marcaron, compartidos entre la ventana del juego y la app; se olvidan con la partida */
export const marcasDe = x => { const m = lee('flex-marcas', null); return m && m.g === sello(x) ? m.m : {}; };
const sello = x => { let h = 7; for (const c of (x?.j || []).map(p => p.n + p.raw).join()) h = (h * 31 + c.codePointAt()) >>> 0; return h; }; // un número, para no guardar nombres
export function marca(x, id) { const m = {...marcasDe(x)}, c = campamentos(x, m).find(q => q.id === id); if (!c || c.en !== null && !c.marcado) return; if (c.marcado) delete m[id]; else m[id] = Math.floor(x.t); try { localStorage.setItem('flex-marcas', JSON.stringify({g: sello(x), m})); } catch {} }
export const olvida = () => { try { localStorage.removeItem('flex-marcas'); } catch {} };
