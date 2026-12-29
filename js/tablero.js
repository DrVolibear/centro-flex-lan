// Lo que se ve de la partida en vivo: las tres pestañas y los paneles. Lo usan la ventana dentro del juego (overlay.html) y «En partida» de la app.
import {ALL, LI, pic, emblema} from './campeones.js?v=20261229e';
import {NUM} from './lol.js?v=20261229e';
import {listo, cargar, armar, niveles, conMedidas, choca} from './builds.js?v=20261229e';
import {conPocion} from './catalogo.js?v=20261229e';
import {lectura, razones, miDano, real, vende, hechos, lleno, conMios} from './lectura.js?v=20261229e';
import {RN, REG, opciones, clave, deCopia, copiaDe, rutas, afin, juego, usadas, conFavorita, rutaFavorita, conRuna} from './opciones.js?v=20261229e';
import {adaptar, adaptarRutas, pide as pideO} from './adaptar.js?v=20261229e';
import {puesta, ordenP} from './puesta.js?v=20261229e';
import {modoDe} from './mesa.js?v=20261229e';
import {perfil} from './recomendar.js?v=20261229e';
import {deBuild} from './opcionales.js?v=20261229e';
import {mejoras as mejorasS, punto, conCentinelas, inicioS, CUANDO} from './soporte.js?v=20261229e';
import {NOR, RAN} from './roles.js?v=20261229e';
import {misiones, PREMIO, COMO, BOTA3} from './mision.js?v=20261229e';
import {avance as avanceAu, lista as listaAu} from './misaum.js?v=20261229e';
import {NIV as NAU, NIVA, LET, CLA, general} from './aumentos.js?v=20261229e';
import {deCaos, deArena, busca, YC, SOLOCAOS, deBase, llenoA, rutaArena, vienen} from './yunques.js?v=20261229e';
import {mejoresF} from './fragmentos.js?v=20261229e';
import {modo, RAREZA, fotoA} from './aram.js?v=20261229e';
import {contra, fuerte, amenaza, VA} from './avisos.js?v=20261229e';
import {entra, huella, cambiosDe, guardaC} from './cambio.js?v=20261229e';
import {pulir} from './confianza.js?v=20261229e';
import {deVivo} from './vision.js?v=20261229e';
import {planear, corto} from './plan.js?v=20261229e';
import {linea, breve, dejado} from './linea.js?v=20261229e';
import {lineas} from './analisis.js?v=20261229e';
import {vaAhora} from './avances.js?v=20261229e';
import {copia} from './tier.js?v=20261229e';
import {traer} from './traer.js?v=20261229e';
import {enVivo, anota as anotaM, guardada, deLinea, texto as metaT, plano} from './objetivo.js?v=20261229e';
import {sobM, pestM, modoP, vermM, desde, AVI, VOLS, CADAS, cuantoM, cuanto, RCS, LINEAS, TAMS, LETRAS, ABRE, VERP, ESTILOS, TRANS, estilo, leeS, estado, teclas, sinCS, NSON} from './sobreop.js?v=20261229e';
import {TI, unaCola, TG, quienes, ordenar, oro, parejas, porMin, cuentaCS, sinDato, marcaFalta, ritmo, metaCS, toca, piezas, alcanza, compra, objetivos, arriba, mejoras, equipoDe as deEquipo, anota, vuelven, reloj, ficha, equipo, cruce} from './envivo.js?v=20261229e';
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
const CARA = {Aatrox: 30, Alistar: 76, Anivia: 50, Blitzcrank: 20, Braum: 15, Cassiopeia: 45, "Cho'Gath": 15, Garen: 50, Gnar: 125, Heimerdinger: 55, Katarina: 45, Kennen: 45, "Kog'Maw": 60, Lulu: 75, Lux: 15, Malphite: 130, Maokai: 65, Naafiri: 45, Nautilus: 20, Nocturne: 40, Ornn: 25, Quinn: 25, Rammus: 80, "Rek'Sai": 45, Rengar: 35, Rumble: 45, Skarner: 65, 'Tahm Kench': 60, Talon: 28, Tristana: 20, Twitch: 32, Vayne: 28, Veigar: 25, "Vel'Koz": 30, Vex: 32, Warwick: 45, Yasuo: 32, Zac: 130, Ziggs: 75, Zoe: 20};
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
export function crear({jugador, cambio, partes = () => false, rangos = () => false, cabe = () => true}) {
  let QU = {}, MI = {}, ms = [], MM = {}, mt = null, mt0 = '', mtA = 0, oroA = null, x = null, E = null, U = null, ses = '', F = {}, CM = {}, MU = {}, ini = false; const pide = () => cambio(), share = (c, r) => { const y = U?.[c]; return y ? y[r] / y.reduce((a, b) => a + b, 0) : 0; };
  const base = () => { if (ini) return; ini = true; cargar().then(() => { if (x) pon(x); cambio(); }, () => { ini = false; }); copia().then(T => { U = {}; lineas(T.solo).forEach((l, r) => l.forEach(y => (U[y.c] ??= [0, 0, 0, 0, 0])[r] = y.n)); if (x) pon(x); cambio(); }, () => {}); };
  function pon(d) {
    x = d; if (!d) { QU = {}; MI = {}; ms = []; E = null; F = {}; CM = {}; MU = {}; MM = {}; mt = null; mt0 = ''; ses = ''; oroA = null; return; }
    x = d = {...d, j: quienes(QU, d)}; base(); const id = d.j.map(p => p.n + p.raw).sort().join(); if (id !== ses) { ses = id; F = {}; CM = {}; MU = {}; MI = {}; oroA = null; }
    E = ordenar(d, listo(), share); for (const p of [...E.nos, ...E.riv]) p.ce = cuentaCS(CM, p, d.t || 0); if (E.grieta) marcaFalta(CM, E.riv, huella(id), d.t || 0); for (const p of E.riv) { p.hace = p.r > 3 && p.lin || p.falta ? 0 : sinDato(CM, p, d.t || 0); } ms = E.clasica ? misiones(MI, E.nos, d, i => !!listo()?.obj[i]?.[2]?.includes('b')) : []; anota(MU, d); meta_(); miraB(); mia(); // la build se pide desde el inicio, para que ya esté al abrirla
    for (const p of [...E.nos, ...E.riv]) if (p.id && !p.bot && !F[p.id] && !E.arena) {
      const f = F[p.id] = {st: 'va'}; traer(f, p, {jugador, partes: partes(), rangos: rangos(), cambio, vale: () => F[p.id] === f});
    }
  }
  /* lo que OP.GG sabe de un campeón en su línea: victorias por rival y por duración */
  const datoC = p => { const c = num(p.c); if (!c || !E) return null; return opciones(E.grieta ? {c, r: p.r, k: 'emerald_plus', cola: 'ranked', reg: 'global', vs: 0} : {c, r: 5, k: 'all', cola: 'aram', reg: 'global', vs: 0}, pide) || null; };
  const cruza = (a, b) => { if (!E.grieta || !a || !b) return null; const q = datoC(a)?.cu.find(y => y[0] === num(b.c)); if (q?.[1] >= 60) return cruce(q); const z = datoC(b)?.cu.find(y => y[0] === num(a.c)); return z ? cruce([0, z[1], z[1] - z[2]]) : null; };

  /* ---------- Alt + I: frente a frente ---------- */
  /* SoloQ, Flex y 5 contra 5: el rango lo da el propio LoL (app 6.6); sin eso, OP.GG. Las victorias de toda la temporada en cada cola, OP.GG. En dorado, el de la cola que se juega */
  const r3 = p => { const f = F[p.id], R = f?.rg, pf = f?.pf; if (p.bot || !p.id) return ''; const l = [['s', 'SoloQ', 420, 'solo'], ['f', 'Flex', 440, 'flex'], ['c', '5 contra 5', 710, 'cinco']].flatMap(([k, n, c, o]) => { let g; if (R) { const q = R[k]; if (!q) return []; g = q[0] ? {k: q[0], t: TI[q[0]] || q[0], d: q[1], lp: q[2]} : null; } else if (pf) g = pf[o]; else return []; const [w, l] = pf?.qc?.[k] || [0, 0], v = Math.round(w / (w + l) * 100); const t = g ? esc(g.t + (g.d ? ' ' + g.d : '')) : 'Sin rango'; return [`<span class="rq${x.cola === c ? ' on' : ''}" title="${n}: ${t}${g ? ', ' + (g.lp || 0) + ' PL' : ''}${w + l ? `. Esta temporada, ${w} ganadas y ${l} perdidas` : ''}">${emblema(g?.k, 30)}<span><small>${n}</small><b>${t}</b></span>${w + l ? `<span class="wr"><b class="pw ${cp(v)}">${v}%</b><small>en ${w + l}</small></span>` : ''}</span>`]; }); return l.length ? `<div class="r3">${l.join('')}</div>` : ''; };
  /* lo del campeón es de toda la temporada. OP.GG no lo separa por cola: solo se dice cuál si jugó una sola */
  const enN = (f, c) => { const q = {s: 'SoloQ', f: 'Flex', c: '5 contra 5'}[unaCola(f.pf)]; return `<span title="${q ? 'Toda la temporada en ' + q : 'Toda la temporada, con SoloQ, Flex y 5 contra 5 juntas'}">en ${c.n} ${q ? (c.n === 1 ? 'partida' : 'partidas') + ' de ' + q : c.n === 1 ? 'clasificatoria' : 'clasificatorias'}</span>`; }, kdaC = c => 'KDA ' + ((c.k + c.a) / Math.max(1, c.d)).toFixed(1).replace('.', ',');
  const sinC = f => f.pf?.ch.length >= 10 ? 'Este campeón no está entre los 10 que más juega' : 'Sin clasificatorias con este campeón esta temporada';
  const kdaT = p => p.cs === undefined ? '' : `<p class="ah">${p.k || 0}/${p.d || 0}/${p.a || 0}, ${porMin(p, x.t) === null ? (p.falta ? 'Más de ' : '') + p.cs + ' CS' : `<b>${csDe(p)} CS</b>, ${uno(porMin(p, x.t))} por minuto`}</p>`;
  const falta1 = (p, f, y) => p.bot ? 'Es un bot.' : !p.id ? 'Tiene el nombre oculto. No mostramos sus datos.' : !f || f.st === 'va' ? 'Buscando sus partidas…' : y ? '' : f.st === 'no' ? 'Sin partidas públicas en OP.GG.' : 'OP.GG no respondió.';
  const ulH = y => y.ul.length ? `<span class="ul" role="img" aria-label="Últimas partidas, de la más nueva a la más vieja: ${y.ul.map(w => w ? 'ganó' : 'perdió').join(', ')}">${y.ul.map(w => `<i class="${w ? 'g' : 'p'}"></i>`).join('')}</span>` : '';
  /* con arte: la misma información sobre el dibujo del campeón. CARA: cuánto bajar el dibujo de quienes no llevan la cara arriba */
  const hayArte = () => !!leeS().arte && !E?.arena && cabe();
  function carta(p, der) {
    if (!p) return `<div class="ct ${der ? 'r' : 'a'}"></div>`;
    const f = F[p.id], y = f?.st === 'ok' ? ficha(p, f, x.cola) : null, c = y?.ch, v = c ? Math.round(c.w / c.n * 100) : 0, n = falta1(p, f, y), u = listo()?.pas?.[p.c]?.[2];
    return `<div class="ct ${der ? 'r' : 'a'}${p.yo ? ' yo' : ''}"><i class="ar" aria-hidden="true"${u ? ` style="background-image:url(${esc(dd('img', 'champion/loading/' + u + '_0.jpg'))});background-position:50% ${CARA[p.c] || 0}%"` : ''}></i>${c ? `<p class="c0"><b class="pc ${cp(v)}">${v}%</b>${enN(f, c)}<span>${kdaC(c)}</span></p>` : ''}<div class="hz">${(p.hz || []).map(q => hzj(q, 28)).join('')}${ru(p.ru?.[0], 28)}</div><div class="l1"><b class="cn">${esc(p.c)}</b>${p.id ? `<span class="nm">${esc(p.n)}</span>` : ''}</div>${kdaT(p)}${r3(p)}${n ? `<p class="nt">${n}</p>` : ''}${y ? `${c ? '' : `<p class="nt">${sinC(f)}</p>`}${ets(y.et)}${y.rec ? `<div class="l2"><span class="sv">Últimas ${y.rec[0] + y.rec[1]}</span>${ulH(y)}<span class="sv">${y.rec[0]}-${y.rec[1]}</span></div>` : ''}` : ''}</div>`;
  }
  function lado(p, der) {
    if (!p) return `<div class="ld ${der ? 'r' : 'a'}"></div>`;
    const f = F[p.id], y = f?.st === 'ok' ? ficha(p, f, x.cola) : null, k = der ? 'r' : 'a'; let h;
    const n = falta1(p, f, y); if (n) h = `<p class="nt${p.id && !p.bot && (!f || f.st === 'va') ? ' cg' : ''}">${n}</p>`;
    else {
      const c = y.ch, v = c ? Math.round(c.w / c.n * 100) : 0;
      h = `<div class="l2">${c ? `<b class="pc ${cp(v)}">${v}%</b>${enN(f, c)}<span>${kdaC(c)}</span>` : `<span>${sinC(f)}</span>`}${ulH(y)}${y.rec ? `<span class="sv rc">Últimas ${y.rec[0] + y.rec[1]}: ${y.rec[0]}-${y.rec[1]}</span>` : ''}</div>${ets(y.et)}`;
    }
    return `<div class="ld ${k}${p.yo ? ' yo' : ''}">${rombo(p.c, 108, k)}<div class="hz">${(p.hz || []).map(q => hzj(q, 28)).join('')}${ru(p.ru?.[0], 28)}</div><div class="tx"><div class="l1"><b class="cn">${esc(p.c)}</b>${p.id ? `<span class="nm">${esc(p.n)}</span>` : ''}</div>${kdaT(p)}${h}</div>${r3(p)}</div>`;
  }
  const med = (p, a, b) => { const q = cruza(a, b); return `<div class="md">${LI[p] || ''}${q ? `<b class="${q.k}">${q.t}</b><span>${Math.round(q.w)}% en esta línea</span>` : `<span>${E.grieta ? 'Pocas partidas entre los dos' : 'Todos juntos'}</span>`}</div>`; };
  const eqs = () => { const du = p => c => datoC(p.find(y => y.c === c))?.du; return [equipo(E.nos, du(E.nos)), equipo(E.riv, du(E.riv))]; };
  function jugadores() {
    if (E.arena) return jugA();
    const [a, b] = eqs(), ar = hayArte(), L = parejas(E), el = cabe() ? `<div class="sgm" role="group" aria-label="Cómo se ven los jugadores">${[['', 'Lista'], ['s', 'Con arte']].map(([v, n]) => `<button type="button" data-op="arte" data-v="${v}" aria-pressed="${(leeS().arte || '') === v}">${n}</button>`).join('')}</div>` : '<span>Como equipo</span>';
    return `${ar ? `<div class="f5">${L.map(([p, q, i]) => `<div class="co">${carta(p, 0)}${med(i, p, q)}${carta(q, 1)}</div>`).join('')}</div>` : `<div class="fs">${L.map(([p, q, i]) => `<div class="fr">${lado(p, 0)}${med(i, p, q)}${lado(q, 1)}</div>`).join('')}</div>`}<div class="pie"><div class="a"><b>Tu equipo</b>${ets(a.et)}</div>${el}<div class="r"><b>Equipo rival</b>${ets(b.et)}</div></div>`;
  }

  /* ---------- Alt + O: mi build ---------- */
  /* tu build, ya con lo que hayas aceptado cambiar en esta partida */
  const cambiosP = () => cambiosDe(huella(ses), x.t || 0);
  /* ---------- las botas ocupan una casilla. Si las vendes, ahí cabe otro objeto ---------- */
  /* tus objetos. Un aumento de Caos cambia las botas por otra cosa (1111) que ocupa su lugar */
  const mis = () => E.yo.it.map(y => y[0] === 1111 ? cambiosP().bo || 3006 : y[0]), botaMia = () => mis().find(i => listo().obj[i]?.[2].includes('b')), venta = i => { const o = listo().obj[i]; return o ? o[4]?.[3] ?? Math.round(o[1] * .7) : 0; };
  /* recuerda las últimas que llevaste y qué pasó con ellas: 1, las vendiste; 2, pasaron a su propia casilla con la misión de la línea de abajo. Al vender, el oro sube de golpe */
  function miraB() {
    if (!E?.yo || !listo()) return; if (caos()) for (const i in SOLOCAOS) listo().obj[i] ??= SOLOCAOS[i]; if (!E.yo.it.length) return; const g = cambiosP(), b = botaMia(), o = x.oro || 0, pon = (i, v) => { g.bo = i; g.ve = v; g.t = x.t || 0; guardaC(g); };
    if (b) { if (g.bo !== b || g.ve) pon(b, 0); } else if (g.bo && !g.ve) pon(g.bo, E.grieta && E.yo.r === 3 && (oroA === null || o - oroA < venta(g.bo) * .8) ? 2 : 1); oroA = o;
  }
  const vendidas = () => cambiosP().ve === 1, aparte = () => cambiosP().ve === 2;
  /* juegas sin botas: las vendiste ya con objetos terminados, o llevas cinco y nunca las compraste. Con uno o dos objetos, venderlas suele ser para cambiarlas por otras */
  const descalzo = () => { if (botaMia() || aparte()) return false; const n = hechos(mis(), listo().obj).length; return n > 4 || n > 2 && vendidas(); };
  /* cuántos objetos caben sin contar botas: cinco, o seis si las botas no ocupan casilla. El de soporte ocupa la suya */
  const cupo = () => punto(E.yo.it) && E.grieta ? 5 : descalzo() || aparte() || cambiosP().c.some(q => q.bv) ? 6 : 5;
  /* el sexto: lo que sigue en tu build y, si no hay más, lo que más compra tu campeón. Nunca algo que no se puede llevar junto */
  const sexto = (M, p) => {
    const O = listo().obj, no = cambiosP().c.map(q => q.sale), l = [...p, ...hechos(mis(), O)], mx = Math.max(1, ...M.la.map(y => y[1])), la = M.la.filter(y => y[1] >= Math.max(30, mx * .015) && y[2] / y[1] >= .47).sort((a, b) => b[1] - a[1]).map(y => y[0]);
    return [...(M.van || []), ...(M.resto || M.fin.slice(2)), ...la, ...M.opT.map(q => q.i)].find(i => hechos([i], O).length && !no.includes(i) && !choca(i, l)) || 0;
  };
  /* el oro que te da lo que aceptaste vender para comprar ese objeto, mientras no lo hayas vendido */
  const saca = i => { const q = cambiosP().c.find(q => q.i === i && q.vende !== undefined && tengo(q.sale)); return q ? venta(q.sale) : 0; }, oroP = i => Math.floor(x.oro || 0) + saca(i), sacaDe = i => cambiosP().c.find(q => q.i === i)?.sale;
  /* lo que compraste por tu cuenta también es tu build: toma el lugar de lo último que faltaba, para no pedirte algo que ya no cabe */
  function mia() {
    const M = miaAc(); if (!M || M.esp || M.are) return M; const O = listo().obj, van = M.van || [], salen = cambiosP().c.map(q => q.sale), p = [...M.tres, ...M.fin.slice(0, 2)], s6 = cupo() > 5 ? sexto(M, p) : 0; if (s6) p.push(s6); const cab = p.length, mas = hechos(mis(), O).filter(i => !p.includes(i) && !salen.includes(i)), bo = mis().find(i => O[i]?.[2].includes('b') && O[i][1] >= 900), lle = llena(), otra = bo && bo !== (M.z.bota?.[0] || M.z.botas); if (!mas.length && !lle && !otra && !s6) return M;
    const k = [mas, p.filter(tengo), bo, lle, s6].join('/'); if (mia.m === M && mia.k === k) return mia.v; mia.m = M; mia.k = k;
    const l = conMios(p, mas, tengo, i => van.includes(i)).filter(i => !lle || tengo(i) || van.includes(i)); return mia.v = {...M, cab, resto: M.fin.slice(2), ...(otra && {z: {...M.z, botas: bo, bota: null}}), tres: l.slice(0, 3), fin: [...l.slice(3), ...(lle ? [] : M.fin.slice(2).filter(i => !l.includes(i)))], opc: M.opc.filter(q => !l.includes(q.i)), g: l.slice(0, 3).join() === M.tres.join() ? M.g : 0};
  }
  function miaAc() {
    const M = miaBase(); if (!M || M.esp || M.are) return M; const g = cambiosP(), u = g.c.at(-1); if (!u) return M; if (miaAc.m === M && miaAc.k === g.c.length + '/' + u.i) return miaAc.v;
    const l = u.l, z = {...M.z, por: {...M.z.por}}, van = []; for (const q of g.c) { z.por[q.i] = q.q ? 'Contra ' + q.q : 'En lugar de tus botas'; van.push(q.i); if (q.bota) z.bota = [q.i, 'La cambiaste contra ' + q.q]; }
    const salen = g.c.map(q => q.sale), resto = M.fin.filter(i => !l.includes(i) && !salen.includes(i)); miaAc.m = M; miaAc.k = g.c.length + '/' + u.i;
    return miaAc.v = {...M, z, tres: l.slice(0, 3), fin: [...l.slice(3), ...resto], opc: M.opc.filter(q => !van.includes(q.i)), g: l.slice(0, 3).join() === M.tres.join() ? M.g : 0, van};
  }
  /* la que se puso en LoL: la misma compra, en el mismo orden. Lo único que se calcula aquí es lo que depende de estos cinco rivales */
  function dePuesta(P, p, B, en) {
    if (miaBase.id === P.at + en.join() + p.c) return miaBase.v; const pf = perfil(en, TG), hay = en.filter(Boolean), igual = hay.length === P.en.length && hay.every(c => P.en.includes(c)), tag = (i, t) => !!B.obj[i]?.[2].includes(t), s = P.x, z = igual ? P.z : {...P.z, botas: P.z.bota?.[0] || P.z.botas, bota: null, por: Object.fromEntries(P.z.ruta.map(i => [i, pideO(i, tag, pf)[1]]).filter(q => q[1]))};
    if (s.co) s.af = afin(s.co[0], B.obj); const ops = n => deBuild(B.obj, P.o, s, z, pf, n), opc = igual ? P.opc : ops(3), tres = z.ruta.slice(0, 3), fin = z.ruta.slice(3), otras = [...new Set(z.otras.flat())].filter(i => !z.ruta.includes(i) && !opc.some(q => q.i === i)).slice(0, Math.max(0, 4 - fin.length));
    miaBase.id = P.at + en.join() + p.c; return miaBase.v = {p, r: P.r, s, z, opc, opT: ops(12), pf, tres, fin: [...fin, ...otras], pct: porObj(s, s), nivs: niveles(s), la: compran(P.o, s), bos: P.o.bo || [], g: s.v?.n ? Math.round(s.v.w / s.v.n * 100) : 0, n: P.n, k: P.k, copia: P.copia, lol: 1};
  }
  /* todo lo que este campeón compra en partidas reales, con sus números: [[id, partidas, ganadas]] */
  const compran = (o, s) => { const m = new Map(); for (const y of [...(o.lo || o.la || []), ...(s.i4 || []), ...(s.i5 || []), ...(s.i6 || [])]) { if (!y) continue; const i = [y[0]].flat()[0]; if (!(m.get(i)?.[1] >= y[1])) m.set(i, [i, y[1], y[2]]); } return [...m.values()]; };
  const porObj = (a, s) => i => { const w = [...(a.i4 || []), ...(a.i5 || []), ...(s.ult || [])].filter(y => y?.[0][0] === i && y[1] >= 40), n = w.reduce((a, y) => a + y[1], 0); return n ? Math.round(w.reduce((a, y) => a + y[2], 0) / n * 100) : 0; };
  /* Arena: la compra que mejor le sale a tu campeón, con los prismáticos aparte. Si la pusiste en LoL desde Builds, esa misma */
  function baseA(p, B) {
    const D = modo('arena', cambio); if (!D) return D === false ? null : {esp: true}; const X = D.ch[num(p.c)]; if (!X) return null; const P = puesta({c: p.c, r: 5, caos: 'arena'}), id = 'arena' + p.c + (P?.at || ''); if (miaBase.id === id) return miaBase.v;
    for (const i in D.obj) B.obj[i] ??= D.obj[i]; if (P?.obj) for (const i in P.obj) B.obj[i] ??= P.obj[i]; const ruta = (P ? ordenP(P.z) : rutaArena(X, B.obj)).filter(i => B.obj[i]), s = {mx: X.mx, sk: [X.sk], st: [], sp: [], ru: null}; if (!ruta.length) return null;
    miaBase.id = id; return miaBase.v = {are: 1, p, r: 5, s, z: {ruta, por: {}, otras: [], botas: 0, bota: null}, opc: [], opT: [], pf: perfil([], TG), tres: ruta.slice(0, 3), fin: ruta.slice(3), cab: ruta.length, pct: () => 0, nivs: niveles(s), la: [], bos: X.bo, pr: X.pr.filter(i => B.obj[i]), g: 0, n: 0, k: 'all', lol: P ? 1 : 0};
  }
  function miaBase() {
    const B = listo(), p = E?.yo; if (!B || !p || !num(p.c)) return null; if (E.arena) return baseA(p, B);
    const ar = !E.grieta, lin = [0, 1, 2, 3, 4].filter(r => B.b[r][p.c]), r = ar ? 5 : B.b[p.r]?.[p.c] ? p.r : lin[0] ?? p.r, S = ar ? [] : B.b[r]?.[p.c] || [], k0 = lee('flex-rango', ''), k = ar ? 'all' : RN[k0] ? k0 : 'emerald_plus', cola = ar ? 'aram' : lee('flex-cola', '') === 'flex' || k0 === 'flex' ? 'flex' : 'ranked', reg0 = lee('flex-servidor', ''), gana = lee('flex-orden', 'gana') !== 'usada';
    const en = ['', '', '', '', '']; E.riv.slice(0, 5).forEach((z, i) => { en[E.grieta && z.r >= 0 ? z.r : i] = z.c; });
    const caos = ar && modoDe({mapa: 12, cola: x.cola}) === 'caos', P = puesta({c: p.c, r, caos}); if (P?.obj) for (const i in P.obj) B.obj[i] ??= P.obj[i]; if (P && !P.caos && P.o && P.z.ruta.every(i => B.obj[i])) return dePuesta(P, p, B, en);
    // sin una puesta en LoL, se calcula con los mismos ajustes que la página de Builds
    const q = {c: num(p.c), r, k, cola, reg: !ar && REG[reg0] ? reg0 : 'global', vs: ar || !en[r] ? 0 : num(en[r]) || 0}, x0 = copiaDe(S, cola, k) || {k: 'aram', n: 0, w: 0, i4: [], i5: [], i6: [], mx: ''};
    let o = opciones(q, pide); if (o === null) return {esp: true}; if (!o) { if (!S.length) return null; o = deCopia(S, x0); }
    const id = clave(q) + en.join() + (o.copia ? 1 : 0) + gana + (P?.at || ''); if (miaBase.id === id) return miaBase.v;
    const pf = perfil(en, TG), fv = lee('flex-fav', {})[p.c + '/' + r]; o = conFavorita(adaptar(gana ? {...o, ru: pulir(o.ru, B.arb)} : usadas(o), pf, {c: p.c, r, quieto: TG.STILL.includes(p.c), blando: !TG.FRONT.includes(p.c)}, en, gana), fv);
    let G = rutas(o.co, B.obj, gana && !(ar && o.co.reduce((a, y) => a + y[1], 0) < 600) ? 'gana' : 'usada'); G = rutaFavorita(adaptarRutas(G, (i, t) => !!B.obj[i]?.[2].includes(t), pf, gana), fv, B.obj); o = conRuna(o, G[0], G, fv, gana);
    const s = juego(o, {}, x0, G); if (s.co) s.af = afin(s.co[0], B.obj); if (!s.co) return null;
    const z = armar(s, S.find(y => y !== x0 && y.k !== 'flex'), pf); if (P?.caos) { Object.assign(z, {por: {}}, P.z); Object.assign(s, {st: P.x.st, sp: P.x.sp || s.sp, v: null}); }
    const opc = deBuild(B.obj, o, s, z, pf), tres = z.ruta.slice(0, 3), fin = z.ruta.slice(3), otras = [...new Set(z.otras.flat())].filter(i => !z.ruta.includes(i) && !opc.some(q => q.i === i)).slice(0, Math.max(0, 4 - fin.length));
    miaBase.id = id; return miaBase.v = {p, r, s, z, opc, opT: deBuild(B.obj, o, s, z, pf, 12), pf, tres, fin: [...fin, ...otras], pct: porObj(x0, s), nivs: niveles(s), la: compran(o, s), bos: o.bo || [], g: s.v?.n ? Math.round(s.v.w / s.v.n * 100) : 0, n: P?.caos ? 0 : o.n, k, copia: o.copia, lol: P?.caos};
  }
  const tengo = i => E.yo.it.some(y => y[0] === i || E.arena && deBase(y[0]) === deBase(i)), botasYa = () => aparte() || mis().some(i => listo().obj[i]?.[2].includes('b') && listo().obj[i][1] >= 900);
  const orden = (M, s = 30) => { const n = toca(x, E.yo, M.nivs), H = listo().hab[M.p.c] || []; return `<div class="od" role="img" aria-label="Orden de habilidades: ${M.nivs.join(', ')}">${['Q', 'W', 'E', 'R'].map((k, i) => `<div>${H[i] ? im(dd('spell', H[i][1]), s, k + ', ' + H[i][0]) : vacia(s)}<b class="kq">${k}</b>${M.nivs.map((q, v) => `<i class="${q !== k ? '' : (k === 'R' ? 'on r' : 'on') + (n.ya[v] ? ' ya' : '') + (v === n.v ? ' sg' : '')}">${q === k ? v + 1 : ''}</i>`).join('')}</div>`).join('')}</div>`; };
  /* al subir de nivel: qué habilidad toca, mientras quede un punto por gastar */
  const sube = () => { const M = E?.yo && mia(); if (!M || M.esp || !M.nivs.length) return ''; const n = toca(x, E.yo, M.nivs); return n.hay ? n.q : ''; };
  /* la R de los niveles 6, 11 y 16 se anuncia en grande. Quien la sube como una más, como Udyr, no */
  const granR = (q, nv = E?.yo?.nv || 1) => q === 'R' && nv >= 6 && (mia()?.nivs || []).filter(k => k === 'R').length < 4;
  /* la que va a tocar en el próximo nivel, para tener su animación lista */
  const proxima = () => { const M = E?.yo && mia(); if (!M || M.esp || !M.nivs.length || (E.yo.nv || 1) > 17) return null; const n = toca(x, E.yo, M.nivs); return n.hay || !n.q ? null : {q: n.q, esp: granR(n.q, (E.yo.nv || 1) + 1)}; };
  const fuente = M => (M.lol ? 'La que está en tu LoL. ' : '') + (M.copia ? 'Copia de hoy de OP.GG' : 'OP.GG, ' + (M.k === 'all' ? 'todos los rangos' : RN[M.k] || '') + (M.n ? ', ' + mil(M.n) + ' partidas' : ''));
  const espera = t => `<p class="nt cg gr">${t}</p>`, sinB = M => M?.esp || !listo() ? espera('Buscando tu build…') : espera(E.yo ? 'Todavía no hay builds de este campeón.' : 'Estás de espectador: aquí sale la build de quien juega.');
  const prim = M => { const a = []; for (const q of M.nivs) if (!a.includes(q)) a.push(q); return a.filter(q => q !== 'R').slice(0, 3); };
  /* el objeto que sigue y sus piezas, con lo que ya tiene y lo que le alcanza */
  const lista = M => [...M.tres, ...M.fin].slice(0, M.cab || 5), sigue = M => M.are ? llenoA(mis(), listo().obj) ? undefined : lista(M).find(i => !tengo(i)) : lista(M).find(i => !tengo(i) && (!llena() || M.van?.includes(i)));
  /* el cambio que se ofrece: el rival que va más fuerte y el objeto que sirve contra esa persona. Nada se mueve hasta aceptarlo */
  const pagado = i => { const O = listo().obj; return 1 - piezas(i, E.yo.it, O).falta / (O[i]?.[1] || 1); };
  const paraC = (M, c) => { if (!c || c.listo) return null; if (listo().obj[c.i]?.[2].includes('b')) { const b = M.z.bota?.[0] || M.z.botas; return b && b !== c.i && !botasYa() ? {l: lista(M), sale: b, tras: 0, bota: 1} : null; } return entra(lista(M), c.i, {por: M.opT.find(q => q.i === c.i)?.por, tengo, empezado: i => pagado(i) >= .35}); };
  /* cuánto pesa cada rival ahora. Lo de la ventaja se recuerda dos minutos, para que lo que se ofrece no aparezca y desaparezca */
  const VT = {}; const va = p => { const t = x.t || 0, a = amenaza(p, E.nos, E.yo, t), v = VT[p.id + p.c]; if (a === 'v') VT[p.id + p.c] = t; return a || (v !== undefined && t >= v && t - v <= 120 ? 'v' : ''); };
  /* la pieza defensiva más barata de ese objeto que todavía no tiene: con eso se empieza */
  const primera = i => { const O = listo().obj, d = ['a', 'm'].filter(k => O[i]?.[2].includes(k)), l = []; if (!d.length) return 0; (function ve(y) { if (y.ya) return; if (y.i !== i && d.some(k => O[y.i]?.[2].includes(k))) l.push(y.i); y.h.forEach(ve); })(piezas(i, E.yo.it, O)); return l.sort((a, b) => O[a][1] - O[b][1])[0] || 0; };
  function ofrece() {
    const M = mia(); if (!M || M.esp || termino() || arena()) return null; const g = cambiosP(), S = leeS();
    if (estado(S, 'ar')) for (const p of E.riv.filter(p => va(p) && !g.no.includes(p.c) && !g.c.some(q => q.q === p.c)).sort((a, b) => (b.k || 0) - (b.d || 0) - (a.k || 0) + (a.d || 0))) { const c = contraE(p), n = paraC(M, c); if (n) return {p, c, n}; }
    return estado(S, 'ae') ? porCompras(M, g) || porBotas(M, g) : null;
  }
  /* lo que compran los rivales, leído de nuevo cada segundo */
  const compras = M => { if (compras.e === E && compras.m === M) return compras.v; const O = listo().obj; conMedidas(cambio); compras.e = E; compras.m = M; return compras.v = lectura(E.riv, O, M?.pf); };
  /* sin espacio para otro objeto: seis terminados, contando botas y el de soporte */
  const llena = () => lleno(mis(), listo().obj, E.grieta && E.yo.r === 3);
  const completa = () => { const O = listo().obj, l = mis().filter(i => (O[i]?.[1] || 0) >= 2000 || O[i]?.[2].includes('b') && O[i][1] >= 900); return llena() ? l : null; };
  /* la razón que más pesa y todavía no aceptaste ni rechazaste, con lo que cambiaría en tu build */
  function porCompras(M, g) {
    if ((x.t || 0) - (g.u ?? -999) < 120) return null; /* entre una decisión y la siguiente, dos minutos de calma */ const O = listo().obj, l = lista(M), LE = compras(M), ll = completa(M), R = razones({LE, O, l: ll ? [...new Set([...ll, ...l])] : l, la: M.la || [], bos: M.bos, tengo, corto: E.yo.it.some(([i]) => O[i]?.[2].includes('g')), botasYa: botasYa() || vendidas(), t: x.t || 0, aliados: E.nos.filter(p => !p.yo && p.it.some(([i]) => O[i]?.[2].includes('g'))).length});
    for (const r of R) {
      if (g.no.includes(r.k) || g.c.some(q => q.k === r.k || q.i === r.i)) continue; const c = {i: r.i, por: r.por};
      if (ll) { const v = /^(pen|cur|dan)$/.test(r.k) && vende(r.i, ll, O, LE.dano); if (v) { const q = ll.filter(i => i !== v.j && !O[i][2].includes('b')); q.splice(4, 0, r.i); return {r, c, n: {l: q, sale: v.j, tras: 0, vende: v.cuesta}}; } continue; }
      if (r.i === sigue(M)) continue; // ya es lo que sigue: no hay nada que cambiar
      const n = r.k === 'bot' ? paraC(M, c) : entra(l, r.i, {por: r.sale || M.opT.find(q => q.i === r.i)?.por, tengo, empezado: i => pagado(i) >= .35}); if (n) return {r, c, n};
    }
    return null;
  }
  /* con todo lleno y oro de sobra, lo único que queda por mejorar son las botas: venderlas por un objeto. No se ofrece si son las de tu misión, si te quitan mucho control o si están por pasar a su propia casilla */
  function porBotas(M, g) {
    if ((x.t || 0) - (g.u ?? -999) < 120 || g.no.includes('ven') || g.c.some(q => q.k === 'ven') || E.grieta && E.yo.r === 3) return null; const O = listo().obj, ll = completa(M), b = ll?.find(i => O[i][2].includes('b')); if (!b || !tengo(b) || BOTA3.includes(b) || b === 3111 && (M.pf?.control || []).length > 2) return null;
    const q = ll.filter(i => i !== b), i = sexto(M, q), cuesta = i && O[i][1] - venta(b); return !i || (x.oro || 0) < cuesta ? null : {r: {k: 'ven', q: '', t: 'Build completa y te sobra oro'}, c: {i, por: 'llevas un objeto más, pero caminas más lento'}, n: {l: [...q, i], sale: b, tras: 0, vende: cuesta, bv: 1}};
  }
  /* si = aceptar, no = ahora no, des = deshacer el último */
  function cambio1(que) {
    if (!E) return; const g = cambiosP(); g.t = g.u = x.t || 0;
    if (que === 'des') g.no.push(...g.c.splice(-1).map(q => q.k || q.q)); else { const o = ofrece(); if (!o) return; if (que === 'no') g.no.push(o.r?.k || o.p.c); else g.c.push({i: o.c.i, q: o.r ? o.r.q : o.p.c, ...(o.r && {k: o.r.k}), ...o.n}); }
    guardaC(g);
  }
  const boC = (k, t) => `<button type="button" data-cam="${k}">${t}</button>`, flechaC = (a, b) => `<div class="cbi">${a ? it(a, 38, 'fue') + '<i aria-hidden="true"></i>' : ''}${it(b, 46)}</div>`;
  function franjaC() {
    const o = ofrece(); if (o) { const {p, c, n, r} = o; return `<div class="cbo">${flechaC(n.sale, c.i)}<p><b>${r ? esc(r.t) : `${esc(p.c)} ${VA[va(p) || 'f']}, ${[p.k || 0, p.d || 0, p.a || 0].join('/')}`}</b><span>${n.vende !== undefined ? `Vende ${esc(onom(n.sale))} y compra ${esc(onom(c.i))} por ${mil(n.vende)} más` : n.sale ? `Cambia ${esc(onom(n.sale))} por ${esc(onom(c.i))}` : `Adelanta ${esc(onom(c.i))}`}${n.tras ? `, después de ${esc(onom(n.tras))}` : ''}: ${esc(c.por)}. ${!r && va(p) === 'v' && primera(c.i) ? `Empieza por ${esc(onom(primera(c.i)))}. ` : ''}Es opcional.</span></p><div>${boC('si', 'Aceptar')}${boC('no', 'Ahora no')}</div></div>`; }
    const u = cambiosP().c.at(-1), M = u && mia(); if (!u || !M || M.esp || tengo(u.i)) return ''; return `<div class="cbo ya">${flechaC(u.sale, u.i)}<p><b>Tu build ya cambió</b><span>${u.sale ? `${u.vende !== undefined ? `Vende ${esc(onom(u.sale))} para comprar ${esc(onom(u.i))}` : `${esc(onom(u.i))} en lugar de ${esc(onom(u.sale))}`}` : `Adelantaste ${esc(onom(u.i))}`}${u.q ? `, contra ${esc(u.q)}` : ''}.</span></p><div>${boC('des', 'Deshacer')}</div></div>`;
  }
  /* la mejora del objeto de soporte. f: 'ya' si se cambia gratis en la tienda; 'va' o '' si todavía no. null: no es soporte o ya la eligió */
  function sopM() {
    const p = E?.yo, M = p && E.grieta && mia(); if (!M || M.esp || termino()) return null; const f = punto(p.it); if (f === 'fin' || !f && !(p.lin && p.r === 4)) return null;
    const l = mejorasS({la: M.la, c: p.c, nos: E.nos, riv: E.riv, T: TG, va: q => fuerte(q, x.t || 0)}).filter(q => listo().obj[q.i]); return l.length ? {f, l} : null;
  }
  const franjaS = () => { const s = sopM(); if (s?.f !== 'ya') return ''; const [a, b] = s.l; return `<div class="cbo mso">${flechaC(0, a.i)}<p><b>Mejora tu objeto de soporte, es gratis</b><span>${esc(onom(a.i))}: ${esc(a.por)}.${b ? ` ${CUANDO[b.i]}, ${esc(onom(b.i))}.` : ''}</span></p></div>`; };
  const sopH = (s, t) => `<h4>Mejora del objeto de soporte</h4><div class="ops">${s.l.map((q, n) => `<div>${it(q.i, t)}<span><small>${n ? CUANDO[q.i] : 'La que más conviene'}</small><b>${esc(onom(q.i))}</b><small>${esc(q.por[0].toUpperCase() + q.por.slice(1))}</small></span></div>`).join('')}</div><p class="sv">Sale gratis en la tienda cuando tu objeto llegue a Recompensa Mundial.</p>`;
  /* con la build completa, lo que queda por comprar es un elixir: el de tu tipo de daño, o el de aguante */
  const cualE = () => { if (caos()) return (E.yo.nv || 0) < 9 ? null : {i: YC, c: 750, n: 'Yunque de estadísticas', y: deCaos(x.oro || 0)}; const O = listo()?.obj, d = O && miDano(E.yo.it.map(y => y[0]), O), i = d === 'h' ? 2139 : d === 'f' ? 2140 : 2138; return !O?.[i] || (E.yo.nv || 0) < 9 ? null : {i, c: O[i][1] || 500, n: onom(i)}; };
  const elixir = () => { const e = cualE(), i = e?.i, c = e?.c, g = Math.floor(x.oro || 0); if (e?.y) return filaY(e, e.y.k > 1 ? 'Te alcanza para ' + e.y.k : e.y.k ? 'Te alcanza' : 'Faltan ' + mil(e.y.falta)) + notaY(); return !e ? '' : `<div class="pz elx">${it(i, 38)}<span><b>${esc(onom(i))}</b><small>${tengo(i) ? 'Lo tienes' : g >= c ? mil(c) + ', te alcanza' : 'Faltan ' + mil(c - g)}</small></span></div>`; };
  /* los yunques */
  const itY = (i, s) => im(dd('item', i + '.png'), s, ''), filaY = (y, t, k = '') => `<div class="pz elx yun${k}">${itY(y.i, 38)}<span><b>${esc(y.n)}</b><small>${t}</small></span></div>`, misF = () => { const D = conA() && modo(modA(), cambio), l = mejoresF(D && D.ch[num(E.yo.c)]?.fr); return l.length ? `<h4>Qué estadística elegir</h4><div class="frs">${l.map(([, n, t]) => `<span><em class="lt t${CLA[t]}">${LET[t]}</em>${n}</span>`).join('')}</div>` : ''; }, notaY = () => { const f = misF(); if (f) return f + '<p class="sv">Letras según lo que compra tu campeón en este modo. Cada una es permanente y no ocupa casilla.</p>'; const M = mia(); return `<p class="sv">Cada uno es permanente y no ocupa casilla. ${busca(miDano(M && !M.esp ? [...mis(), ...lista(M)] : mis(), listo().obj))}. En la tienda se llama «Estadística adicional».</p>`; };
  const arena = () => !!E?.arena && !!E.yo, deA = () => { const M = mia(); return deArena({oro: x.oro || 0, l: E.yo.it.map(y => y[0]), b: M && !M.esp ? lista(M) : [], O: listo().obj, frente: TG.FRONT.includes(E.yo.c)}); };
  /* el objeto que sigue: en Arena se compra entero, sin piezas */
  const sigA = () => { const M = mia(), i = M && !M.esp && sigue(M); return i ? {i, n: onom(i), falta: Math.max(0, (listo().obj[i][1] || 0) - Math.floor(x.oro || 0))} : null; };
  const filaS = s => `<div class="pz elx${s.falta ? '' : ' sg'}">${it(s.i, 38)}<span><b>${esc(s.n)}</b><small>${s.falta ? 'Faltan ' + mil(s.falta) : 'Te alcanza'}. Lo que sigue en tu build</small></span></div>`;
  const vieneA = () => { const l = vienen(E.yo.nv || 1); return l.length ? `<section><h3>Lo que da la tienda</h3><ul class="rda">${l.map(q => `<li><b>Ronda ${q.r}</b><span>${q.da}</span></li>`).join('')}</ul><p class="sv">Según la wiki de LoL. La ronda se calcula con tu nivel.</p></section>` : ''; };
  /* «Mi build» en Arena */
  function buildA() {
    const M = mia(); if (!M || M.esp) return `<div class="tb"><section><h3>Tu compra en Arena</h3>${sinB(M)}${pArena()}</section></div>`; const s = sigue(M), ob = (i, k) => `<div class="ob">${it(i, 54, k || (tengo(i) ? 'ya' : i === s ? 'sg' : ''))}<span>${esc(onom(i))}</span>${tengo(i) ? '<b class="b">Listo</b>' : ''}</div>`;
    return `<div class="tb"><section><h3>Tu build en Arena</h3><div class="obs">${lista(M).map(i => ob(i)).join('')}</div><p class="sv">En este orden. ${M.lol ? 'Es la que está en tu LoL.' : 'De OP.GG, la que mejor le sale a ' + esc(E.yo.c) + '.'}</p>${M.nivs.length ? `<h3>Orden de habilidades</h3>${orden(M)}` : ''}</section><section><h3>En la tienda</h3>${pArena()}</section><div class="c2"><section><h3>Prismáticos que le sirven</h3><div class="obs">${M.pr.slice(0, 6).map(i => ob(i)).join('')}</div></section>${vieneA()}</div></div>`;
  }
  /* los dieciocho: primero tu equipo y después el resto, de quien mejor va a quien peor. Sin buscar sus perfiles */
  function jugA() {
    const D = modo('arena', cambio), f = p => { const t = D && D.ch[num(p.c)]?.t, k = LET.indexOf(t); return `<div class="ja1${p.yo ? ' yo' : ''}">${pic(p.c, 46)}<div><p><b>${esc(p.c)}</b>${k < 0 ? '' : `<em class="lt t${CLA[k]}">${t}</em>`}<span>${p.k || 0}/${p.d || 0}/${p.a || 0}</span></p><div class="its">${(p.it || []).filter(y => listo()?.obj[y[0]]).slice(0, 7).map(y => it(y[0], 24)).join('')}</div></div></div>`; }, va1 = p => (p.k || 0) * 2 + (p.a || 0) - (p.d || 0) * 2;
    return `<div class="jga"><section><h3>${E.nos.length > 1 ? 'Tu equipo' : 'Tú'}</h3><div class="jg3">${E.nos.map(f).join('')}</div></section><section><h3>Los demás, de quien mejor va a quien peor</h3><div class="jg3">${[...E.riv].sort((a, b) => va1(b) - va1(a)).map(f).join('')}</div></section><p class="sv">La letra dice qué tan fuerte es ese campeón en Arena.</p></div>`;
  }
  const pArena = () => { if (!listo()) return espera('Buscando los yunques…'); const Y = deA(); const s = Y.lle ? null : sigA(); return `<div class="yus">${s ? '<h4>Compra directa</h4>' + filaS(s) : ''}<h4>${Y.lle ? 'Ya no te cabe nada: yunques' : 'Qué yunque comprar'}</h4>${Y.l.map((y, n) => filaY(y, `${y.falta ? 'Faltan ' + mil(y.falta) : Y.k > 1 ? 'Te alcanza para ' + Y.k : 'Te alcanza'}: ${y.por}`, n || y.falta || s && !s.falta ? '' : ' sg')).join('')}${Y.lle ? notaY() : misF() + '<p class="sv">Si ya sabes qué objeto quieres, cómpralo directo: el yunque te da a elegir entre opciones al azar.</p>'}</div>`; };
  /* qué armadura, resistencia y daño compró cada rival. Sale cuando ya hay algo que contar */
  function rivales(M) {
    const LE = compras(M), l = LE.L.filter(r => r.a >= 20 || r.m >= 20 || r.f + r.h >= 1000); if (!l.length) return ''; const fi = (n, k) => { const mx = Math.max(...LE.L.map(r => r[k])); return `<small>${n}</small>${LE.L.map(r => `<b class="${r[k] >= 40 && r[k] === mx ? 'mas' : ''}">${r[k] ? Math.round(r[k]) : '–'}</b>`).join('')}`; }, dan = r => r.f + r.h < 1000 ? '<em>–</em>' : r.f > r.h * 3 ? '<em class="f">Físico</em>' : r.h > r.f * 3 ? '<em class="h">Mágico</em>' : '<em class="x">Mixto</em>', pc = LE.dano === null ? 0 : Math.round(LE.dano * 100);
    return `<section class="riv"><h3>Lo que compran</h3><div class="lrv" style="--n:${LE.L.length}"><small></small>${LE.L.map(r => pic(r.c, 30)).join('')}${fi('Armadura', 'a')}${fi('Res. mágica', 'm')}<small>Daño</small>${LE.L.map(dan).join('')}</div>${LE.dano === null ? '' : `<p class="sv">Su oro de ataque: ${pc}% físico, ${100 - pc}% mágico.</p>`}</section>`;
  }
  function arbol(i, cual) {
    if (!i) return `<p class="sv">Ya tienes la build completa.</p>${elixir()}`; const O = listo().obj, n = piezas(i, E.yo.it, O), sv = saca(i), g = oroP(i), a = sv ? n.falta <= g ? n : null : alcanza(n, g);
    const fi = (y, s) => `<div class="pz${y.ya ? ' ya' : y === a ? ' sg' : ''}">${it(y.i, s)}<span><b>${esc(onom(y.i))}</b><small>${y.ya ? 'Lo tienes' : y.falta <= g ? mil(y.falta) + ', te alcanza' : mil(y.falta)}</small></span></div>`;
    return `<div class="arb"><p>${n.ya ? `<b>${esc(onom(i))}</b> ya está.` : a === n ? `${sv ? `Vende ${esc(onom(sacaDe(i)))} y te alcanza` : 'Ya te alcanza'} <b>${esc(onom(i))}</b>.` : `${cual ? 'Sigue' : 'Para'} <b>${esc(onom(i))}</b>: te ${n.falta - g === 1 ? 'falta' : 'faltan'} ${mil(n.falta - g)} de oro.${a ? ` Ahora te alcanza <b>${esc(onom(a.i))}</b>.` : ''}`}</p>${n.ya || !n.h.length ? '' : `<div class="pzs">${n.h.map(y => `<div>${fi(y, 38)}${y.h.length ? `<div class="sub">${y.h.map(q => fi(q, 26)).join('')}</div>` : ''}</div>`).join('')}</div>`}</div>`;
  }
  /* los opcionales de esta partida: cuándo y en lugar de qué. Los que ya lleva salen marcados */
  const opcs = (M, s) => M.opc.length ? `<div class="ops">${M.opc.map(q => `<div>${it(q.i, s, tengo(q.i) ? 'ya' : '')}<span><small>${esc(q.t)}</small><b>${esc(onom(q.i))}</b>${tengo(q.i) ? '<small>Ya lo tienes</small>' : q.por ? `<small>En lugar de ${esc(onom(q.por))}</small>` : ''}</span></div>`).join('')}</div>` : '';
  /* tu línea: tres frases contra el rival directo. Lo tuyo contra ese campeón lo dejó el Draft */
  const nomH = (c, k) => (k === 'P' ? listo()?.pas?.[c]?.[0] : listo()?.hab[c]?.['QWER'.indexOf(k)]?.[0]) || '';
  const tuL = () => { const p = E?.yo, riv = p && E.grieta && E.riv.find(q => q.r === p.r); if (!riv) return null; const q = cruza(p, riv); return {riv: riv.c, l: linea({yo: p.c, riv: riv.c, r: p.r, q, duY: datoC(p)?.du, duR: datoC(riv)?.du, dos: p.r === 3 || p.r === 4 ? E.riv.find(z => z.r === 7 - p.r)?.c : '', his: dejado(p.c, riv.c), nom: nomH})}; };
  /* en el panel de Tab, en una fila: el objeto y cuándo; el nombre sale al pasar el mouse */
  const opcM = M => { const s = sopM(), g = s && s.f !== 'ya' ? s.l[0] : null; return M.opc.length || g ? `<div class="ops">${g ? `<div title="${esc(onom(g.i) + ': ' + g.por)}">${it(g.i, 34)}<span><small>Mejora de soporte</small></span></div>` : ''}${M.opc.slice(0, g ? 2 : 3).map(q => `<div title="${esc(onom(q.i) + (q.por ? ', en lugar de ' + onom(q.por) : ''))}">${it(q.i, 34, tengo(q.i) ? 'ya' : '')}<span><small>${tengo(q.i) ? 'Ya lo tienes' : esc(q.t)}</small></span></div>`).join('')}</div>` : ''; };
  function build() {
    if (arena()) return buildA();
    const M = mia(); if (!M || M.esp) return sinB(M);
    const {s, z, p} = M, R0 = s.ru, riv = E.grieta ? E.riv.find(q => q.r === p.r) : null, q = cruza(p, riv), [a, b] = eqs();
    const pq = i => z.por[i] ? `<small>${esc(z.por[i])}</small>` : '', ob = i => `<div class="ob">${it(i, 54, tengo(i) ? 'ya' : i === sigue(M) ? 'sg' : '')}<span>${esc(onom(i))}</span>${tengo(i) ? '<b class="b">Listo</b>' : pq(i)}</div>`;
    const ci = i => { const v = M.pct(i); return `<div>${it(i, 44, tengo(i) ? 'ya' : i === sigue(M) ? 'sg' : '')}<span><b>${esc(onom(i))}</b>${pq(i)}${tengo(i) ? '<small class="b">Listo</small>' : v ? `<small>Gana el <em class="${cp(v)}">${v}%</em></small>` : ''}</span></div>`; };
    const barra = (n, u, v, t) => u === null || v === null ? '' : `<div class="br"><div><b class="${u >= v ? 'g' : ''}">${t(u)}</b><span>${n}</span><b class="${v >= u ? 'h' : ''}">${t(v)}</b></div><div class="bb"><i style="width:${Math.max(4, u / (u + v) * 100 || 50)}%"></i><u></u></div></div>`, por = v => v.toFixed(1).replace('.', ',') + '%', ent = v => String(v), mg = v => v + '%';
    const bo = z.bota?.[0] || z.botas;
    return `<div class="tb"><section><h3>Tu build de ${esc(p.c)}</h3>${franjaS()}${franjaC()}<div class="ff"><div><h4>Para empezar</h4><div class="fi">${(inicioS(conPocion(s.st?.[0]), M.r) || []).map(i => it(i, 44)).join('')}</div></div>${bo && !descalzo() ? `<div><h4>Botas</h4><div class="fi">${it(bo, 44, botasYa() ? 'ya' : '')}</div></div>` : ''}<div><h4>Hechizos</h4><div class="fi">${(s.sp?.[0] || []).map(i => hzn(i, 44)).join('')}</div></div></div>${z.bota && !descalzo() ? `<p class="sv">${esc(z.bota[1])}.</p>` : ''}
<h4>Los tres primeros${M.g ? ', ' + M.g + '% de victorias' : ''}</h4><div class="ru">${M.tres.map(i => ob(i)).join(FL)}</div><h4>Qué comprar ahora</h4>${arbol(sigue(M), 1)}${(z => z && z.f !== 'ya' ? sopH(z, 44) : '')(sopM())}<p class="sv">${fuente(M)}</p></section>
<div class="c2"><section><h3>Habilidades</h3><p class="sv">Empieza con ${prim(M).join(', ').replace(/, ([^,]*)$/, ' y $1')}. Después sube al máximo ${[...(s.mx || 'QWE')].join(', ').replace(/, ([^,]*)$/, ' y $1')}.</p>${M.nivs.length ? orden(M) : ''}</section>${R0 ? `<section><h3>Runas</h3><div class="rs">${[...R0[1], ...R0[3]].map((i, n) => `<div>${ru(i, n ? 32 : 42)}<span>${esc(listo().run[i]?.[0] || '')}</span></div>`).join('')}</div></section>` : ''}${rivales(M)}</div>
<div class="c2">${riv ? `<section><h3>${esc(p.c)} contra ${esc(riv.c)}</h3><div class="vs">${rombo(p.c, 84, 'a')}<div>${q ? `<b class="${q.k}">${q.t}</b><span>${por(q.w)} en ${mil(q.n)} partidas</span>` : '<span>Pocas partidas entre los dos</span>'}</div>${rombo(riv.c, 84, 'r')}</div>${/* arriba ya sale quién gana la línea: de la primera frase queda solo desde dónde pega cada uno */(tuL()?.l || []).filter(y => y.k !== 'ini').map(y => `<p class="tul"><b>${esc(y.t)}</b>${esc(y.s)}</p>`).join('')}</section>` : ''}<section><h3>Los dos equipos</h3>${barra('Hasta 25 minutos', a.ini, b.ini, por)}${barra('De 25 a 35', a.med, b.med, por)}${barra('Más de 35', a.fin, b.fin, por)}${barra('Al frente', a.frente, b.frente, ent)}${barra('Con control', a.control, b.control, ent)}${barra('Daño mágico', a.magia, b.magia, mg)}<p class="sv">Las tres primeras son victorias de sus campeones según cuánto dura la partida, en OP.GG.</p></section></div>${M.opc.length ? `<section class="sop"><h3>Opcionales para esta partida</h3>${opcs(M, 44)}</section>` : ''}${M.fin.length ? `<section class="scie"><h3>Para cerrar</h3><div class="ops">${M.fin.slice(0, 4).map(ci).join('')}</div></section>` : ''}</div>`;
  }

  /* ---------- Alt + P: oro y objetivos ---------- */
  const pico = (iz, n) => `<svg class="pi" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">${[...Array(n).keys()].map(k => `<path d="M${iz ? 17 - k * 8 : 3 + k * 8} 2l${iz ? -7 : 7} 8 ${iz ? 7 : -7} 8" fill="none" stroke="currentColor" stroke-width="3"/>`).join('')}</svg>`;
  const cara = p => p ? pic(p.c, 42) : vacia(42), suyo = (p, k) => { const m = p && porMin(p, x.t); return `<span class="${k}">${p ? mil(p.oro) : ''}<small>${m === null || !p ? '' : uno(m) + '/min'}</small></span>`; };
  function escalera(mango = '') {
    const G = oro(E), d = G.d, s = G.a + G.b;
    return `<div class="or">${mango}<div class="ot"><div><b class="a">${mil(G.a)}</b><span>Oro global</span><b class="r">${mil(G.b)}</b></div><div class="ob2"><i style="flex:${G.a || 1}"></i><u style="flex:${G.b || 1}"></u></div><strong>${!s ? 'Todavía no hay compras' : Math.abs(d) < 150 ? 'Van parejos' : d > 0 ? 'Van ganando por ' + mil(d) : 'Van perdiendo por ' + mil(-d)}</strong></div><div class="es">${G.filas.map(([a, b]) => { const v = (a?.oro || 0) - (b?.oro || 0), n = Math.abs(v) >= 400 ? 2 : Math.abs(v) >= 100 ? 1 : 0; return `<div class="${v > 0 ? 'ga' : v < 0 ? 'gr1' : ''}${a && a.id === E.yo?.id ? ' yo' : ''}" style="--d:${v ? Math.max(.12, Math.min(1, Math.abs(v) / 4300)).toFixed(3) : 0}">${cara(a)}${suyo(a, 'ad')}<em class="a">${pico(1, v > 0 ? n : 0)}</em><span class="rg2 ${v > 0 ? 'a' : v < 0 ? 'r' : ''}"><b>${mil(Math.abs(v))}</b></span><em class="r">${pico(0, v < 0 ? n : 0)}</em>${suyo(b, '')}${cara(b)}</div>`; }).join('')}</div><p class="sv pd">Oro: lo que cuestan los objetos que lleva cada quien.</p></div>`;
  }
  function objs(mango = '') {
    const o = objetivos(x); if (!o) return `<div class="jg">${mango}<p class="nt">Los tiempos salen en la Grieta del Invocador, en partidas normales y clasificatorias.</p></div>`;
    const mio = E.azul ? 'ORDER' : 'CHAOS', g = (q, k) => `<div class="gr ${k}${q.en === null ? '' : q.en <= 0 ? ' vivo' : q.en <= 60 ? ' ya' : ''}">${iob(q.n, 34)}<span>${q.n}</span><b>${q.en === null ? 'No vuelve' : q.en <= 0 ? 'Vivo' : reloj(q.en)}</b></div>`, B = mejoras(x, MU), V = vuelven(x), su = E.azul ? 'CHAOS' : 'ORDER', tuy = q => o.cual[q].map(d => iob(d || 'Dragón', 24, 'Dragón' + (ELEM[d] ? ' ' + ELEM[d] : ''))).join('') || `<small>Sin dragones</small>`;
    return `<div class="jg">${mango}${B.map(b => `<div class="mj ${b.eq === mio ? 'a' : b.eq ? 'r' : ''}${b.van === 0 ? ' fin' : ''}">${iob(b.n, 34)}<span>Buff de ${b.k === 'ba' ? 'Barón' : 'Dragón Anciano'}<small>${b.eq ? b.eq === mio ? 'Tu equipo' : 'Rival' : 'Le queda'}${b.van === 0 ? ', ya nadie lo lleva' : b.van ? `<i class="qn">${(b.eq === mio ? E.nos : E.riv).map(p => `<i${b.quien.includes(p.n + p.raw) ? '' : ' class="x"'}>${pic(p.c, 24)}</i>`).join('')}</i>` : ''}</small></span>${b.van === 0 ? '<b>Fin</b>' : `<b role="timer">${reloj(b.en)}</b>`}</div>`).join('')}<div class="gs">${g(o.dragon, 'dr')}${g(arriba(o), 'ba')}</div><p class="dg"><span class="el">${tuy(mio)}</span><b class="a">${o.drag[mio]}</b><i></i><b class="r">${o.drag[su]}</b><span class="el z">${tuy(su)}</span></p>${V.map(v => `<div class="vv">${iob(v.n, 22)}<span>${v.n}, ${v.eq === mio ? 'nuestro lado' : 'su lado'}</span><b>${reloj(v.en)}</b></div>`).join('')}</div>`;
  }
  /* la misión de cada línea de tu equipo. Con ~ va lo calculado; sin él, lo que ya confirman los objetos */
  const conMis = () => ms.length > 0;
  /* para el aviso de misión: solo donde hay algo que hacer. ico = lo que se enseña */
  const misA = () => { const m = ms.find(q => q.yo), B = listo()?.obj, b = m && E.yo.it.map(q => q[0]).find(i => B?.[i]?.[2]?.includes('b') && (B[i][1] || 0) >= 900); return !m || m.r < 1 || m.r > 3 ? null : {r: m.r, si: m.si, lis: m.lis && !!b, i: m.r === 2 ? b : 0}; };
  /* las misiones de los aumentos de ARAM: Caos. La lista la lleva la ventana del juego, que es la que ve las cartas */
  let AU = null, AUN = {}, AUV = 0; const ponAu = (l, n, v) => { AU = l; if (n) AUN = n; AUV = v || 0; }, misAu = () => AU && !E?.arena ? listaAu(AU, x?.t || 0) : {si: [], dud: []}, conAu = () => { const q = misAu(); return !!E?.yo && q.si.length + q.dud.length > 0; };
  /* las letras de Caos con tu campeón. Mientras llegan, null */
  /* los dos modos con aumentos */
  const modA = () => caos() ? 'caos' : arena() ? 'arena' : '', conA = () => modA() ? num(E.yo.c) : 0;
  const datC = () => { const c = conA(), M = c && modo(modA(), cambio); if (M && M.au) AUN = M.todo || M.au; return M && M.ch[c] ? M.ch[c].ta : null; };
  const icA = (i, s) => im(fotoA(AUN[i]?.[1]), s, AUN[i]?.[0] || 'Aumento'), nmA = i => esc(AUN[i]?.[0] || 'Aumento'), leA = (ta, i) => { const t0 = ta ? ta.findIndex(l => l.includes(i)) : -1, t = LET[t0] ? t0 : general(AUN[i]); return LET[t] === undefined ? '' : `<em class="lt t${CLA[t]}"${t === t0 ? '' : ' title="Su letra en general: casi nadie lo ha usado con tu campeón"'}>${LET[t]}</em>`; };
  /* las cuatro rondas: la que ya eligió, la que le toca y las que faltan. fuera: las de antes de abrir Quinteto, que no se vieron */
  const rondas = () => { if (E.arena) { const n = (AU || []).length, q = NIVA.find(v => v > (E.yo?.nv || 1)); return [...(AU || []).map((e, r) => ({r, k: r, e})), ...(q && n < 6 ? [{r: n, nv: q, toca: false}] : [])]; } const nv = E.yo?.nv || 1, f = AU ? AUV - AU.length : 0; return [...Array(Math.max(4, AUV)).keys()].map(r => r < f ? {r, fuera: 1} : AU && r < AUV ? {r, k: r - f, e: AU[r - f]} : {r, nv: NAU[r], toca: AU ? NAU[r] <= nv : false}); };
  const tocaAu = () => !!E?.yo && !!conA() && !!AU && rondas().find(q => q.toca) || null;
  const filaA = R => `<div class="aus">${R.map(q => q.e ? q.e.i ? `<div class="au1 r${AUN[q.e.i]?.[2] || 1}">${icA(q.e.i, 52)}${leA(datC(), q.e.i)}</div>` : '<div class="au1 no" title="No se vio cuál elegiste"><b>?</b></div>' : q.fuera ? '<div class="au1 no" title="No se vio cuál elegiste"><b>–</b></div>' : `<div class="au1 ${q.toca ? 'va' : 'no'}"><b>${q.nv}</b><small>nivel</small></div>`).join('')}</div>`;
  function pAum(mango = '') {
    if (!conA()) return ''; const ta = datC(), R = rondas(), t = tocaAu(), s = R.find(q => q.nv > (E.yo.nv || 1)), sin = R.filter(q => q.e && !q.e.i).at(-1);
    return `<div class="jg ja">${mango}${AU ? filaA(R) : ''}<p class="aup">${t ? '<b>Te toca elegir uno.</b> Las cartas salen en la base, al morir.' : s ? `El próximo ${E.arena ? 'suele llegar' : 'llega'} en el <b>nivel ${s.nv}</b>.` : R.every(q => q.e || q.fuera) || !AU ? 'Ya no quedan aumentos por elegir.' : ''}</p>${sin ? `<div class="qd"><span>¿Cuál elegiste en la ronda ${sin.r + 1}?</span>${sin.e.de.map(i => `<button type="button" data-aum="${sin.k},${i}">${icA(i, 24)}${nmA(i)}${leA(ta, i)}</button>`).join('')}</div>` : ''}${conAu() ? pMisAu('') : ''}</div>`;
  }
  /* los que mejor le van, sin los que ya lleva. Solo la letra: nunca porcentajes */
  const mejA = () => { const ta = datC(); if (!ta) return modo(modA(), cambio) === false ? '' : espera('Buscando sus aumentos…'); const ya = (AU || []).map(e => e.i), L = ta.flatMap((l, t) => t < 6 ? l : []).filter(i => AUN[i] && !ya.includes(i)); return `<div class="jg"><h3>Los que mejor le van a ${esc(E.yo.c)}</h3>${[8, 4, 1].map(r => [r, L.filter(i => AUN[i][2] === r).slice(0, 4)]).filter(q => q[1].length).map(([r, l]) => `<h4 class="ar${r}">${RAREZA[r]}</h4><div class="aum">${l.map(i => `<div>${icA(i, 34)}<span>${nmA(i)}</span>${leA(ta, i)}</div>`).join('')}</div>`).join('')}</div>`; };
  function pMisAu(mango) {
    const {si, dud: d0} = misAu(), dud = d0.filter(q => AU[q.r]?.i), O = listo()?.obj || {}, ic = icA, nm = nmA, A = si.map(e => [e, avanceAu(e, E.yo.it, (E.yo.k || 0) + (E.yo.a || 0))]);
    return `<div class="jg">${mango}${A.map(([e, a]) => `<div class="qa${a.fin ? ' ok' : ''}">${ic(e.i, 38)}<div><b>${nm(e.i)}</b>${a.fin ? '<p>Misión completa.</p>' : `<p>${a.m.p}</p>${a.o.length ? `<ul>${a.o.map(q => { const f = q.ya || !O[q.i] ? 0 : piezas(q.i, E.yo.it, O).falta; return `<li class="${q.ya ? 'ok' : ''}">${im(dd('item', q.i + '.png'), 24, q.n)}<span>${esc(q.n)}</span><em>${q.ya ? 'Listo' : f ? 'Faltan ' + mil(f) : 'Falta'}</em></li>`; }).join('')}</ul>` : ''}${a.m.n ? `<ul>${a.m.n.map(q => `<li><span>${q}</span></li>`).join('')}</ul>` : ''}${a.b === null ? '' : `<p class="qb">Llevas ${a.b} desde que lo elegiste.</p>`}<p class="qg">Ganas: ${a.m.g}.</p>`}</div><button type="button" class="qx" data-aum="${e.r},${e.i}" title="No elegí este" aria-label="No elegí ${nm(e.i)}">×</button></div>`).join('')}${dud.length ? `<div class="qd"><span>¿Elegiste ${dud.length > 1 ? 'alguno de estos' : 'este'}?</span>${dud.map(e => `<button type="button" data-aum="${e.r},${e.i}">${ic(e.i, 24)}${nm(e.i)}</button>`).join('')}</div>` : ''}${A.some(([, a]) => a.m.w && !a.fin) ? '<p class="sv">Los números vienen de la wiki de LoL y pueden cambiar con un parche.</p>' : ''}</div>`;
  }
  function pMision(mango = '') {
    if (!ms.length) return ''; const y = ms.find(o => o.yo), t = o => o.si || o.ya ? '100%' : o.mit ? (o.mit < 2 ? '<50%' : '>50%') : o.r > 3 ? '–' : '~' + o.pc + '%', f = y?.falta, pu = !y || y.si || y.ya ? '' : y.r > 3 ? y.mit ? `${y.mit < 2 ? 'Menos' : 'Más'} de 400 de 800 de oro con tu objeto` : '' : y.van === null ? '' : y.r === 1 ? `~${y.van} de ${y.tot} campamentos y objetivos` : `~${mil(y.van)} de ${mil(y.tot)} puntos`;
    return `<div class="jg">${mango}<div class="msn">${ms.map(o => `<div class="rl mq ${o.si || o.ya ? 'ok' : o.yo ? 'g' : 'a'}${o.yo ? ' yo' : ''}" role="img" aria-label="${LADO[o.r]}, ${esc(o.c)}: ${esc(t(o))}" title="${esc(o.c)}">${LI[o.r]}<i style="--w:${o.pc}%"></i><b>${esc(t(o))}</b></div>`).join('')}</div>${y ? `<p class="mst"><b>${y.si || y.ya ? 'Tu misión está lista' : y.r > 3 ? 'Tu misión de soporte' : f === null ? 'Tu misión' : f < 1 ? 'Tu misión está por completarse' : `A tu misión le ${Math.round(f) === 1 ? 'falta cerca de 1 minuto' : 'faltan unos ' + Math.round(f) + ' minutos'}`}</b>${pu ? `<strong>${pu}</strong>` : ''}Premio: ${PREMIO[y.r]}.</p>${y.si || y.ya || /mueve/.test(mango) ? '' : `<p class="mst c">${COMO[y.r]}</p>`}` : ''}${/mueve/.test(mango) || !ms.some(o => o.r < 4 && !o.si && !o.ya) ? '' : '<p class="sv">Con ~ va lo que calcula Quinteto. El número exacto sale en LoL, al pasar el cursor por el ícono de tu misión.</p>'}</div>`;
  }
  /* los CS que lleva alguien hasta este segundo. Los del rival también avanzan: antes solo se veía su promedio, que casi no se mueve */
  const csDe = p => p.cs || 0;
  /* a un soporte no se le miden los súbditos: se le enseña la visión, en cuántas bajas estuvo y si trae centinela de control */
  const esSop = p => !!p && E.grieta && p.lin && p.r === 4;
  function ritmoS(R, mango) {
    const pf = F[R.p.id]?.pf, S = leeS(), g = pf && (x.cola === 440 ? pf.flex || pf.solo : pf.solo || pf.flex), k0 = S.meta || g?.k, k = k0 === 'CHALLENGER' ? 'GRANDMASTER' : k0, nor = E.clasica ? NOR[4].kp[RAN.indexOf(k)] : 0, c = R.conEl && pf.ch.find(y => y.c === R.p.c), mio = c?.kp ? Math.round(c.kp * 100) : 0, m = (x.t || 0) / 60, ctl = R.p.it.reduce((a, y) => a + (y[0] === 2055 ? y[1] || 1 : 0), 0);
    const b = (n, v, k) => v ? `<div class="rl ${k}"><span>${n}</span><i style="--w:${Math.min(100, v)}%"></i><b>${Math.round(v)}%</b></div>` : '';
    return `<div class="rt">${mango}<div class="rg3"><b>${Math.round(R.vi || 0)}</b><span>Puntos de visión<small>${m >= 2 ? uno((R.vi || 0) / m) + ' por minuto' : ''}${c?.vi && c.min ? `${m >= 2 ? '. ' : ''}Con ${esc(R.p.c)} terminas en ${uno(c.vi / c.min)}` : ''}</small></span></div>${R.kp === null ? '<p class="sv">Tu participación sale con la primera baja de tu equipo.</p>' : `<div class="rls">${b('Bajas en las que estás', R.kp, 'a')}${nor ? b(emblema(k, 26) + esc(RCS[k]), nor, 'g') : ''}${b('Tú, con ' + esc(R.p.c), mio, 'p')}</div>`}<p class="dcs ${ctl ? 'b' : ''}">${ctl ? `Traes ${ctl} ${ctl === 1 ? 'centinela' : 'centinelas'} de control` : 'No traes centinela de control: compra uno al volver a base'}</p><div class="rx"><div><b>${R.p.k || 0}/${R.p.d || 0}/${R.p.a || 0}</b><span>KDA</span></div><div><b>${csDe(R.p)}</b><span>CS</span></div></div></div>`;
  }
  /* tu partida: súbditos por minuto contra tu rival y contra lo tuyo de siempre */
  const nota = (m, v) => m === null || !v ? '' : m >= v - .15 ? 'b' : m >= v * .85 ? 'n' : 'm';
  function pRitmo(mango = '', cambiar = false) {
    const R = E && ritmo(E, F[E.yo?.id], x.cola, leeS().meta); if (!R) return `<div class="rt">${mango}<p class="nt">Estás de espectador.</p></div>`; if (esSop(R.p)) return ritmoS(R, mango);
    const top = Math.max(R.me?.v || 0, R.m || 0, R.mr || 0, R.mio || 0, 1), b = (n, v, k, cs) => v === null ? '' : `<div class="rl ${k}"><span>${n}${cs === undefined ? '' : `<small>${cs} CS${k === 'r' && vj ? ', hace ' + vj : ''}</small>`}</span><i style="--w:${Math.round(v / top * 100)}%"></i><b>${uno(v)}</b></div>`;
    const mis = csDe(R.p), sus = R.riv ? csDe(R.riv) : 0, dif = mis - sus, vj = R.riv?.hace ? Math.floor(R.riv.hace / 60) + ' min' : '';
    return `<div class="rt">${mango}<div class="rg3"><b class="${nota(R.m, R.me?.v)}">${R.m === null ? '–' : uno(R.m)}</b>${R.me ? `<em>/ ${uno(R.me.v)}</em>` : ''}<span>CS por minuto<small>${mis} CS${R.me ? ', meta de este minuto' : ''}</small></span></div>${R.m === null ? '<p class="sv">Sale desde el minuto 2.</p>' : `<div class="rls">${b('Tú', R.m, 'a', mis)}${R.riv ? b(esc(R.riv.c), R.mr, 'r', sus) : ''}${R.me ? b(emblema(R.me.k, 26) + esc(R.me.n), R.me.v, 'g') : ''}${b(R.conEl ? 'Tú, con ' + esc(R.p.c) : 'Tú, en esta línea', R.mio, 'p')}</div>${R.riv?.falta ? `<p class="dcs">${esc(R.riv.c)} lleva más de ${R.riv.cs} CS. LoL no cuenta los que hace sin que lo vean</p>` : vj ? `<p class="dcs">Último dato de ${esc(R.riv.c)}: hace ${vj}. Cambia al tener visión</p>` : R.riv && !(R.p.lin && R.p.r > 3) ? `<p class="dcs ${Math.abs(dif) < 4 ? '' : dif > 0 ? 'b' : 'm'}">${Math.abs(dif) < 4 ? 'Van parejos en CS' : dif > 0 ? `Llevas ${dif} CS más que ${esc(R.riv.c)}` : `${esc(R.riv.c)} te lleva ${-dif} CS`}</p>` : ''}`}${R.me ? `<p class="mt"><span>Meta: ${esc(R.me.n)}, ${uno(R.me.fin)} al terminar</span>${cambiar ? '<button type="button" data-pest="a">Cambiar</button>' : ''}</p>` : ''}<div class="rx"><div><b>${R.p.k || 0}/${R.p.d || 0}/${R.p.a || 0}</b><span>KDA</span></div>${R.kp === null ? '' : `<div><b>${R.kp}%</b><span>Participación</span></div>`}${!R.vi ? '' : `<div><b>${Math.round(R.vi)}</b><span>Visión</span></div>`}</div></div>`;
  }
  /* la meta de esta partida: la que guardó la página para esta cuenta. En el ejemplo sale una inventada */
  function meta_() {
    const g = E.yo?.id === 'Tú#EJEM' ? {k: 'mu', v: 6} : deLinea(guardada(), E.yo?.r ?? -1), mia = g && (!g.ids || g.ids.includes(plano(E.yo?.id))); anotaM(MM, E, x); const z = mia ? enVivo(g, E, x, MM) : null; mt = z && {g, ...z};
    const k = mt ? mt.s + mt.fin + (/^(mu|tem|sola|obj)$/.test(g.k) ? mt.v : '') : ''; if (k !== mt0) { mt0 = k; mtA = x.t || 0; }
  }
  /* se asoma sola al empezar la partida y ocho segundos cuando algo cambia */
  const avisa = () => !!mt && ((x.t || 0) < 75 || (x.t || 0) - mtA < 8);
  const pMeta = (mango = '') => !mt ? '' : `<div class="um ${mt.s}">${mango}<b>${mango ? '' : 'Meta: '}${esc(mango ? metaT(mt.g) : metaT(mt.g).replace(/^[A-ZÉ](?=[a-zé])/, c => c.toLowerCase()))}</b>${mt.v ? `<i style="--w:${Math.round(mt.p * 100)}%"></i>` : ''}<p>${mt.v ? `<strong>${mt.v}</strong>` : ''}<span>${mt.m}</span></p></div>`;
  /* la tarjeta de CS: {m, v, n, k}. Solo en la Grieta y en las líneas elegidas */
  const contador = () => { const p = E?.yo, S = leeS(), m = E?.grieta ? porMin(p, x?.t || 0) : null; if (esSop(p)) return (x?.t || 0) < 120 || !Number.isFinite(p.vi) ? null : {m: String(Math.round(p.vi)), v: '', n: uno(p.vi / x.t * 60) + '/min', k: '', w: 1, t: 'Visión'}; if (m === null || p.lin && (p.r > 3 || S.lin[p.r])) return null; const g = E.clasica && metaCS(p, F[p.id], x.cola, S.meta, x.t); return {m: uno(m), v: g ? uno(g.v) : '', n: p.cs + ' CS', k: nota(m, g?.v), w: g ? Math.min(1, m / g.v) : 1}; };
  /* lo que va sobre el minimapa: [x, y, texto, fondo, tinta], con x e y de 0 a 1 */
  function chapas() {
    const o = x && objetivos(x); if (!o) return []; const l = [], q = arriba(o), mio = E?.azul ? 'ORDER' : 'CHAOS';
    if (o.dragon.en > 0) l.push([.665, .70, reloj(o.dragon.en), '#ffb36b', '#0b1026']); if (q.en > 0) l.push([.335, .295, reloj(q.en), '#c9a2ff', '#0b1026']);
    // lo que le queda a la mejora del Barón o del Anciano, debajo de su fosa y con el color del equipo que la lleva
    for (const b of mejoras(x, MU)) if (b.van !== 0) l.push([b.k === 'ba' ? .335 : .665, b.k === 'ba' ? .375 : .78, 'Buff ' + reloj(b.en), b.eq === mio ? '#2b6fe0' : b.eq ? '#c42b45' : '#0b1026', '#ffffff']);
    for (const v of vuelven(x)) l.push([...v.p, reloj(v.en), '#060a16', v.eq === mio ? '#8fc4ff' : '#ff9aa5']);
    return l;
  }

  /* dónde poner centinelas ahora, sin tapar los tiempos que ya están sobre el minimapa */
  const vision = (hay, letra) => E && x && !E.yo?.mu ? deVivo(E, x, hay ? chapas() : [], letra) : [];

  /* ---------- con Tab: build y habilidades, cada una en su panel ---------- */
  /* cuánto oro le falta para el objeto que sigue */
  const falta = i => { const n = piezas(i, E.yo.it, listo().obj).falta - oroP(i); return n > 0 ? 'Faltan ' + mil(n) : 'Te alcanza'; };
  /* cuánto del objeto ya está pagado, entre las piezas que lleva y el oro que tiene: de 0 a 100 */
  const avance = i => { const c = listo().obj[i]?.[1] || 1; return Math.round(Math.max(0, Math.min(1, (c - piezas(i, E.yo.it, listo().obj).falta + oroP(i)) / c)) * 100); };
  function pBuild(mango = '', ab = null) {
    if (arena()) return `<div class="pb1">${mango}${pArena()}</div>`;
    const M = mia(); if (!M || M.esp) return `<div class="pb1">${mango}${sinB(M)}</div>`; const l = lista(M), sig = sigue(M), bo = descalzo() || l.length > 5 ? 0 : M.z.bota?.[0] || M.z.botas, v = ab && l.concat(bo || []).includes(ab) ? ab : sig;
    // cada objeto es una estrella: apagada mientras falta, encendida al completarlo, y entonces se une con la anterior. Las botas van después del primero
    const N = [l[0], bo, ...l.slice(1)].filter(Boolean), ya = i => i === bo ? botasYa() : tengo(i), an = 84, X = n => 46 + n * an, Y = n => [64, 38, 70, 34, 66, 42][n % 6];
    const nodo = (i, n) => { const si = ya(i), es = i === sig; return `<button type="button" class="nd${si ? ' si' : es ? ' es' : ''}${ab !== null && i === v ? ' ve' : ''}" data-pieza="${i}" aria-label="Ver las piezas de ${esc(onom(i))}" style="left:${X(n)}px;top:${Y(n)}px${es ? `;--p:${avance(i)}%` : ''}"><span>${it(i, es ? 52 : 42)}</span><b>${si ? 'Listo' : es ? falta(i) : i === bo ? 'Botas' : M.pct(i) ? M.pct(i) + '%' : ''}</b></button>`; };
    const ini = (x.t || 0) < 100 && inicioS(conPocion(M.s.st?.[0]), M.r) || []; return `<div class="pb1">${mango}${franjaS()}${franjaC()}${ini.length ? `<div class="ini1"><h4>Para empezar</h4>${ini.map(i => it(i, 34)).join('')}</div>` : ''}<div class="cons" style="width:${N.length * an + 8}px"><svg viewBox="0 0 ${N.length * an + 8} 136" aria-hidden="true">${N.slice(1).map((i, n) => `<path class="${ya(i) ? 'si' : i === sig ? 'es' : ''}" pathLength="100" d="M${X(n)} ${Y(n)}L${X(n + 1)} ${Y(n + 1)}"/>`).join('')}</svg>${N.map(nodo).join('')}</div><div class="oph"><h4>${ab === null ? M.opc.length || sopM()?.f === 'va' ? 'Opcionales' : '' : 'Piezas'}</h4><button type="button" class="abr" data-pieza="${ab === null ? 0 : ''}" aria-expanded="${ab !== null}">${ab === null ? 'Ver piezas' : 'Cerrar piezas'}</button></div>${ab === null ? (sig ? '' : `<div class="fulb"><p>Build completa. Ahora, ${caos() ? 'yunques' : 'el elixir'}:</p>${elixir()}</div>`) + opcM(M) : arbol(v, v === sig)}</div>`;
  }
  const pOrden = (mango = '') => { const M = mia(); return `<div class="po1">${mango}${M && !M.esp && M.nivs.length ? orden(M) : sinB(M)}</div>`; };

  /* ---------- mientras vuelves, cierre y avisos ---------- */
  const fila = (ic, a, b) => `<div class="mf">${ic}<span><small>${a}</small><b>${b}</b></span></div>`, muerto = () => !termino() && !!E?.yo && (!!E.yo.mu || E.arena && tienda());
  /* en Arena el nivel sube al abrir la tienda: con eso se sabe que empezó otra ronda */
  let nvA = 0, tA = -999; const tienda = () => { const t = x?.t || 0, n = E.yo.nv || 1; if (n !== nvA || t < tA) { tA = nvA || t < 60 ? t : -999; nvA = n; } return t - tA < 40; };
  const contraE = p => { const M = mia(); if (!M || M.esp || arena()) return null; const c = contra(p, {O: listo().obj, fin: [...M.tres, ...M.fin], opc: M.opT, pf: real(M.pf, compras(M).L), tengo}); return c && (c.i === sigue(M) || M.van?.includes(c.i)) ? {...c, listo: true} : c; };
  /* desde el minuto 14, lo que a la persona le sirve según van ganando, parejos o perdiendo. Sale de sus partidas (js/avances.js) */
  const vasH = () => { if (!E.clasica || (x.t || 0) < 840) return ''; let V = null; try { V = JSON.parse(localStorage.getItem('flex-vas')); } catch {} const ej = E.yo?.id === 'Tú#EJEM'; if (!ej && (!V || V.id !== plano(E.yo?.id))) return ''; const d = oro(E).d, z = vaAhora(ej ? EJV : V, d); return z ? `<div class="mf vs1 ${z.k}"><i aria-hidden="true"></i><span><small>${z.k === 'g' ? 'Van ganando por ' + mil(d) : z.k === 'p' ? 'Van perdiendo por ' + mil(-d) : 'Van parejos'}</small><b>${esc(z.c)}</b></span></div>` : ''; };
  const EJV = {l: [{k: 'g', n: 9, w: 7, c: 'Con ventaja, no entres a solas en su jungla'}, {k: 'i', n: 8, w: 4, c: 'Llega un minuto antes al próximo objetivo'}, {k: 'p', n: 7, w: 2, c: 'No pelees sin ver a los cinco'}]};
  /* en ARAM se compra todo de una vez: lo que cabe además de lo primero, y cuánto queda */
  const masC = (sig, a, g) => { if (E.grieta || !a || !sig) return ''; const l0 = lista(mia()), c = compra(l0.slice(l0.indexOf(sig)).filter(i => !tengo(i)), E.yo.it, listo().obj, g), l = c.l.slice(1); return l.length ? fila(`<span class="mas2">${l.slice(0, 3).map(i => it(i, l.length > 1 ? 30 : 46)).join('')}</span>`, `También te alcanza, quedan ${mil(c.resta)}`, [...new Set(l)].map(i => { const n = l.filter(x => x === i).length; return (n > 1 ? n + ' × ' : '') + esc(onom(i)); }).join(', ').replace(/, ([^,]*)$/, ' y $1')) : ''; };
  function pMuerte(mango = '') {
    const M = mia(), g = Math.floor(x.oro || 0), ar = arena() && listo() ? deA() : null, sA = ar && !ar.lle ? sigA() : null, sig = !ar && M && !M.esp && sigue(M), n = sig && piezas(sig, E.yo.it, listo().obj), sv = sig ? saca(sig) : 0, a = n && (sv ? n.falta <= g + sv ? n : null : alcanza(n, g)), o = objetivos(x), q = o && [o.dragon, arriba(o)].filter(y => y.en !== null).sort((y, z) => y.en - z.en)[0], f = E.riv.filter(p => va(p)).sort((y, z) => z.k - z.d - y.k + y.d)[0], c = f && contraE(f), rt = E.yo.rt;
    return `<div class="pm">${mango}${rt > 0 ? `<p class="rt0"><b>${reloj(rt)}</b><span>para volver</span></p>` : ''}${(s => s?.f === 'ya' ? fila(it(s.l[0].i, 46), 'Mejora gratis en la tienda', esc(onom(s.l[0].i))) : '')(sopM())}${sA ? fila(it(sA.i, 46), sA.falta ? `Te faltan ${mil(sA.falta)} de oro` : 'Te alcanza', esc(sA.n)) : ''}${ar && (!sA || sA.falta && !ar.l[0].falta || (x.oro || 0) >= 4000) ? (y => fila(itY(y.i, 46), y.falta ? `Te faltan ${mil(y.falta)} de oro` : ar.k > 1 ? `Te alcanza para ${ar.k}` : 'Te alcanza', esc(y.n)))(ar.l[0]) : ar ? '' : !n ? M && !M.esp && !sig && cualE() ? (e => e.y ? fila(itY(e.i, 46), e.y.k ? `Con ${mil(g)} de oro te alcanza` : 'Build completa', e.y.k ? `${e.y.k > 1 ? e.y.k + ' yunques' : '1 yunque'} de estadísticas` : `Te faltan ${mil(e.y.falta)} para un yunque`) : g >= e.c ? fila(it(e.i, 46), `Con ${mil(g)} de oro te alcanza`, esc(e.n)) : fila(it(e.i, 46), 'Build completa', `Te faltan ${mil(e.c - g)} para ${esc(e.n)}`))(cualE()) : '' : a ? fila(it(a.i, 46), sv ? `Vende ${esc(onom(sacaDe(sig)))} y te alcanza` : `Con ${mil(g)} de oro te alcanza`, esc(onom(a.i))) : fila(it(sig, 46), `Tienes ${mil(g)} de oro`, `Te faltan ${mil(n.falta - g - sv)} para ${esc(onom(sig))}`)}${masC(sig, a, g)}${(t => t ? fila(`<i class="nva">${t.nv || ''}</i>`, 'Nivel ' + t.nv, 'Te toca elegir aumento') : '')(tocaAu())}${q ? fila(iob(q.n, 44), 'Lo que sigue', q.en > 0 ? `${q.n} en ${reloj(q.en)}` : /s$/.test(q.n) ? `${q.n}: ya están` : `${q.n}: ya está`) : ''}${vasH()}${c ? fila(it(c.i, 46), `${esc(f.c)} ${VA[va(f) || 'f']}. ${c.listo ? 'Ya va en tu build' : 'Opcional'}`, esc(onom(c.i))) : ''}</div>`;
  }
  const termino = () => (x?.ev || []).find(e => e.n === 'GameEnd') || null, FALLOS = /^(mu|tem|sola|obj)$/;
  function pFin(mango = '') {
    const e = termino(), R = ritmo(E, F[E.yo?.id], x.cola, leeS().meta); if (!e || !R) return ''; const gana = /win/i.test(e.r || ''), ok = mt && (FALLOS.test(mt.g.k) ? mt.s !== 'm' : mt.p >= 1), d = (n, v, k = '') => `<div><b class="${k}">${v}</b><span>${n}</span></div>`;
    return `<div class="pfi">${mango}<div class="fc">${rombo(R.p.c, 78, 'a')}<p><strong class="${e.r && !E.arena ? gana ? 'b' : 'm' : ''}">${e.r && !E.arena ? gana ? 'Victoria' : 'Derrota' : 'Fin de la partida'}</strong><span>${esc(R.p.c)}, ${reloj(x.t)}</span></p></div><div class="rx">${d('KDA', [R.p.k || 0, R.p.d || 0, R.p.a || 0].join('/'))}${R.m === null || esSop(R.p) || !E.grieta ? '' : d(csDe(R.p) + ' CS', uno(R.m) + '/min', nota(R.m, R.me?.v))}${R.kp === null ? '' : d('Participación', R.kp + '%')}${R.vi && E.grieta ? d('Visión', Math.round(R.vi)) : ''}</div>${conA() && AU?.some(e => e.i) ? filaA(rondas().filter(q => q.e?.i)) : ''}${mt ? `<p class="fm ${mt.v ? ok ? 'b' : 'm' : ''}"><b>${mt.v ? ok ? 'Meta cumplida' : 'Esta vez no salió' : 'Meta'}</b><span>${esc(metaT(mt.g))}.${mt.v ? ` Quedó en ${mt.v}.` : ' Se revisa en tu perfil.'}</span></p>` : ''}</div>`;
  }
  /* el plan sale de los diez campeones, que no cambian: se calcula una vez */
  let pl0 = '', pl1 = null; const planV = () => { if (!E.clasica || E.nos.length !== 5 || !E.nos.every(p => p.lin)) return null; const k = [...E.nos, ...E.riv].map(p => p.c).join(); if (k !== pl0) { pl0 = k; const ch = E.nos.map(p => p.c), p = planear({ch, en: E.riv.map(q => q.c)}); pl1 = p && corto(p, ch); } return pl1; };
  /* la misma sugerencia que sale con Tab, en corto para el aviso */
  const aviE = S => { const o = ofrece(); if (!o?.r) return null; const {r, c, n} = o; return {k: r.k, i: c.i, t: r.t, s: (r.k === 'ven' ? 'Opcional: vende tus botas y compra ' + onom(c.i) : 'Opcional: ' + onom(c.i) + ', ' + r.por) + '. ' + (estado(S, 'build') ? 'Acéptalo con Tab' : S.no.vb ? '' : 'Acéptalo con Alt + ' + teclas(S).b)}; };
  /* dragones, Heraldo y Barón que tomó un equipo */
  const tomo = q => (x.ev || []).filter(e => /^(Dragon|Baron|Herald)Kill$/.test(e.n) && deEquipo(x, e) === q).map(e => ({t: e.t, n: e.n === 'BaronKill' ? 'Barón' : e.n === 'HeraldKill' ? 'Heraldo' : /elder/i.test(e.dr || '') ? 'Dragón Anciano' : 'Dragón'}));
  /* lo que js/avisos.js necesita saber cada segundo */
  const paraAvisos = () => {
    if (!E?.yo || termino()) return null; const M = mia(), O = listo()?.obj, i = !arena() && M && !M.esp && sigue(M), o = objetivos(x), mio = E.azul ? 'ORDER' : 'CHAOS', su = E.azul ? 'CHAOS' : 'ORDER', S = leeS(), c = E.clasica && !(E.yo.lin && E.yo.r > 3) ? metaCS(E.yo, F[E.yo.id], x.cola, S.meta, x.t || 0) : null;
    const cam = M && !M.esp && !M.are ? aviE(S) : null; return {t: x.t || 0, oro: Math.floor(x.oro || 0), sig: i ? {i, n: onom(i), falta: piezas(i, E.yo.it, O).falta - saca(i)} : arena() && O ? sigA() : null, elx: M && !M.esp && !i && cam?.k !== 'ven' && !caos() && !arena() ? cualE() : null, sop: (s => s?.f === 'ya' ? {i: s.l[0].i, n: onom(s.l[0].i), por: s.l[0].por} : null)(sopM()), mi: vendidas() && E.yo.r === 3 ? null : misA(), obs: conCentinelas(E.yo.it), ob: o ? [o.dragon, o.larvas, o.heraldo, o.baron].filter(q => q.en > 0) : [], drag: o && [o.drag[mio], o.drag[su]], inh: vuelven(x).map(q => ({n: q.n, en: q.en, mio: q.eq === mio})), cs: c && {y: E.yo.ce ?? E.yo.cs, m: c.v * (x.t || 0) / 60}, riv: M && !M.esp ? E.riv : [], va, contra: p => { const c0 = contraE(p), c = c0 && {...c0, pri: primera(c0.i)}; return c && paraC(M, c) ? {...c, ac: estado(S, 'build') ? 'Acéptalo con Tab' : S.no.vb ? '' : 'Acéptalo con Alt + ' + teclas(S).b} : c; }, cambia: cam, nom: onom, mej: mejoras(x, MU).filter(b => b.eq).map(b => ({n: b.n, en: b.en, mio: b.eq === mio, van: b.van})), vida: x.vd >= 0 ? x.vd : null, mana: x.mn >= 0 ? x.mn : null, alc: i && !saca(i) ? (a => a && a.i !== i ? {i: a.i, n: onom(a.i)} : a && {i, n: onom(i)})(alcanza(piezas(i, E.yo.it, O), Math.floor(x.oro || 0))) || null : null,
      mue: (x.ev || []).filter(e => e.n === 'ChampionKill' && (e.v === E.yo.n || e.v === E.yo.n + '#' + E.yo.t)).map(e => ({t: e.t, c: E.riv.find(p => p.n && (p.n === e.k || p.n + '#' + p.t === e.k))?.c || ''})), per: tomo(su), viv: [E.nos, E.riv].map(l => l.filter(p => !p.mu).length), vue: Math.max(0, ...E.nos.filter(p => p.mu).map(p => p.rt || 0)), vi: E.yo.vi || 0, ctl: E.yo.it.reduce((a, y) => a + (y[0] === 2055 ? y[1] || 1 : 0), 0), lente: E.yo.it.some(y => y[0] === 3364), cada: S.cada * 60, muerto: !!E.yo.mu, clasica: E.clasica, plan: (x.t || 0) < 90 ? planV() : null, lin: E.clasica && E.yo.lin && (x.t || 0) < 130 ? (y => y && breve(y.l, y.riv))(tuL()) : null};
  };
  const imagen = a => a.hab ? {u: a.hab.h && nomH(a.hab.c, a.hab.h) ? dd(a.hab.h === 'P' ? 'passive' : 'spell', a.hab.h === 'P' ? listo().pas[a.hab.c][1] : listo().hab[a.hab.c]['QWER'.indexOf(a.hab.h)][1]) : 'img/icono-192.png'} : a.ob ? {u: 'img/objetivos.webp', x: Math.max(0, OBJ.findIndex(k => a.ob.startsWith(k) && (k !== 'Dragón' || a.ob !== 'Dragón Anciano')))} : {u: a.i ? dd('item', a.i + '.png') : 'img/icono-192.png'};
  /* nombre e imagen de la habilidad del aviso de nivel */
  const habil = q => { const h = listo()?.hab[E?.yo?.c]?.['QWER'.indexOf(q)]; return h ? {nom: h[0], img: dd('spell', h[1])} : {nom: '', img: ''}; };

  /* ---------- las opciones, sin salir de la partida ---------- */
  function ajustes(av = 9) {
    const S = leeS(), no5 = k => av < desde(k), seg = (k, l, v, n) => `<div class="sgm" role="group" aria-label="${n}">${l.map(([i, y]) => `<button type="button" data-op="${k}" data-v="${i}" aria-pressed="${String(v) === String(i)}">${y}</button>`).join('')}</div>`, f = (n, d, c) => `<div class="fa"><span><b>${n}</b>${d ? `<small>${d}</small>` : ''}</span>${c}</div>`, K = teclas(S), si = (k, v) => seg(k, [['', 'No'], ['s', 'Sí']], v, k);
    return `<div class="ajg"><section>${S.modo ? `<p class="sv">Estos son los ajustes de ${S.modo === 'arena' ? 'Arena' : 'ARAM'}. Los de la Grieta quedan como están; el estilo y los sonidos son los mismos.</p>` : ''}<h3>Aspecto</h3>${f('Estilo', '', seg('temaE', ESTILOS.map(q => [q[0], q[1]]), estilo(S), 'Estilo')).replace('"fa"', '"fa ap"')}${S.modo === 'arena' ? '' : f('Jugadores', 'Con arte: el dibujo de cada campeón', seg('arte', [['', 'Lista'], ['s', 'Con arte']], S.arte || '', 'Ventana de jugadores'))}${av >= 5 ? `<div class="fa"><span><b>Ver y oír</b></span><div class="sgm" role="group" aria-label="Ver y oír">${[['Q', 'Subir la Q'], ['R', 'Subir la R'], ['a', 'Un aviso']].map(([k, n]) => `<button type="button" data-ver="${k}">${n}</button>`).join('')}</div></div>` : ''}<label class="opa"><span><b>${av >= TRANS ? 'Fondo' : 'Opacidad'}</b><output>${S.claro}%</output></span><input type="range" min="${av >= TRANS ? 0 : 30}" max="100" step="5" value="${S.claro}" data-op="claro" aria-label="${av >= TRANS ? 'Opacidad del fondo' : 'Opacidad'}" style="--p:${av >= TRANS ? S.claro : (S.claro - 30) / .7}%"></label>${f('Tamaño', '', seg('z', TAMS, S.z, 'Tamaño'))}${S.modo ? '' : `${f('Texto del minimapa', '', seg('letra', LETRAS, S.letra, 'Texto del minimapa'))}
<h3>Meta de CS por minuto</h3><div class="rks" role="group" aria-label="Rango de la meta">${[['', 'La de mi rango'], ...Object.entries(RCS)].map(([k, n]) => `<button type="button" data-op="meta" data-v="${k}" aria-pressed="${(S.meta || '') === k}" style="--c:${CR[k] || '#f6f3ea'}">${emblema(k, 26)}${n}</button>`).join('')}</div>${f('Líneas con tarjeta', sinCS(S) ? 'No sale en ' + sinCS(S) : 'En soporte enseña tu visión', `<div class="sgm" role="group" aria-label="Líneas">${LINEAS.map((n, i) => `<button type="button" data-op="lin${i}" data-v="${S.lin[i] ? 's' : ''}" aria-pressed="${!S.lin[i]}" aria-label="${n}" title="${n}">${LI[i]}</button>`).join('')}</div>`)}`}</section>
<section><h3>Qué se ve</h3>${f('Cuánto ver', (cuantoM(S.modo).find(y => y[0] === cuanto(S)) || [, , 'Como lo dejaste, pieza por pieza'])[2], seg('cuanto', [...cuantoM(S.modo).map(y => [y[0], y[1]]), ...(S.mio || !cuanto(S) ? [['', 'A tu manera']] : [])], cuanto(S), 'Cuánto ver'))}${sobM(S.modo).filter(y => y[3] === 'panel' && !no5(y[0])).map(([k, n]) => f(n, '', seg(k, VERP, estado(S, k), n))).join('')}${(n => f(n, '', seg('mu', vermM(S.modo), estado(S, 'mu'), n)))(S.modo === 'arena' ? 'En la tienda' : S.modo ? 'Al morir' : 'Mientras vuelves')}${sobM(S.modo).filter(y => y[3] === 'si' && /^(mapa|nivel|fin|caos)$/.test(y[0]) && !no5(y[0])).map(([k, n]) => f(n, '', si(k, estado(S, k)))).join('')}${f('Abrir al empezar', '', seg('abre', ABRE.map(([k, n]) => [k, k ? 'Alt + ' + K[k] : n]), S.abre || '', 'Abrir al empezar'))}<div class="aj"><button type="button" id="aMapa">${S.modo ? 'Acomodar avisos y botones' : 'Acomodar minimapa y tarjetas'}</button><button type="button" id="aLugar">Todo a su lugar</button></div></section>
<section><h3>Avisos</h3>${av < 5 ? '<p class="sv">Llegan con la versión 5.0 de la app. Se instala sola al reiniciarla.</p>' : `<p class="sv">Salen unos segundos, dos a la vez como mucho.</p>${sobM(S.modo).filter(y => AVI.test(y[0])).map(([k, n]) => f(n, '', si(k, estado(S, k)))).join('')}${S.modo ? '' : f('Repetir el de centinelas', '', seg('cada', CADAS, S.cada, 'Repetir el de centinelas'))}${f('Sonidos', 'Uno por aviso', si('son', S.son ?? 's'))}${f('Volumen', '', seg('vol', VOLS, S.vol, 'Volumen'))}${f('Al subir de nivel', estilo(S) === 'R' ? 'En Arcade, también los avisos' : '', seg('nson', NSON, S.nson || '', 'Sonido al subir de nivel'))}${f('Modo mínimo', `Alt + ${K.m} esconde todo menos los avisos`, si('vm', estado(S, 'vm')))}`}${f('Animaciones', 'Cortas, al abrir y al avisar', seg('anim', [['x', 'No'], ['', 'Sí']], S.anim || '', 'Animaciones'))}</section></div>`;
  }

  const cuerpo = (t, av) => !E ? '' : t === 'a' ? ajustes(av) : t === 'j' ? jugadores() : t === 'b' ? build() : E.arena && E.yo ? `<div class="dos"><div class="col">${pAum('<h3>Tus aumentos</h3>')}</div><div class="col">${mejA()}</div></div>` : !E.grieta && E.yo ? `<div class="dos">${escalera()}<div class="col">${caos() ? pAum('<h3>Tus aumentos</h3>') : pRitmo('<h3>Tu partida</h3>')}</div>${caos() ? `<div class="col">${mejA()}</div>` : ''}</div>` : `<div class="dos">${escalera()}${E.yo ? `<div class="col">${pMeta('<h3>Meta de la partida</h3>')}${pRitmo('<h3>Tu partida</h3>')}</div>` : ''}<div class="col">${objs('<h3>Objetivos</h3>')}${pMision('<h3>Misión de cada línea</h3>')}</div></div>`;
  const cabeza = (t, cierra) => { const S = leeS(), K = teclas(S); return `<div class="cab">${LOGO}<b class="qn">Quinteto</b>${pestM(modoP(x)).filter(([k]) => !cierra || !S.no['v' + k]).map(([k, n]) => `<button type="button" data-pest="${k}" aria-pressed="${k === t}">${n}<kbd>Alt + ${K[k]}</kbd></button>`).join('')}<span class="hu"></span>${cierra ? `<button type="button" data-pest="a" aria-pressed="${t === 'a'}">Ajustes</button><button type="button" class="cx" data-pest="" aria-label="Ocultar">×</button>` : ''}</div>`; };
  /* en ARAM: Caos, el número de tu campeón: con él se sabe la letra de cada aumento */
  const caos = () => E?.yo && !E.grieta && (modoDe({mapa: 12, cola: x.cola}) === 'caos' || /kiwi/i.test(x.modo || '')) ? num(E.yo.c) : 0;
  return {ponAu, pAum, caos, conA, modA, cambio1, ofrece, pMuerte, pFin, muerto, termino, paraAvisos, imagen, habil, pon, cuerpo, cabeza, escalera, objs, pMision, conMis, chapas, vision, pRitmo, pMeta, meta: () => mt, avisa, contador, sube, granR, proxima, pBuild, pOrden, hay: () => !!E, E: () => E, x: () => x};
}
