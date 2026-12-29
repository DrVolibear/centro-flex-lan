// Las opciones de la ventana dentro del juego. Se eligen en «Ajustes de la app» o en la pestaña Ajustes de la propia ventana, y se guardan en esta PC.
import {RCS} from './envivo.js?v=20261229e';
export {RCS};
export const TABS = [['j', 'Jugadores'], ['b', 'Mi build'], ['o', 'Oro y objetivos']], LINEAS = ['Top', 'Jungla', 'Mid', 'ADC'];
/* [clave, nombre, qué es, tipo]: tecla = con su atajo; panel = oculto, con Tab o siempre; si = encendido o apagado */
export const SOB = [['vj', 'Jugadores', '', 'tecla'], ['vb', 'Mi build', '', 'tecla'], ['vo', 'Oro y objetivos', '', 'tecla'],
  ['cs', 'CS por minuto', 'Arriba a la derecha, con tu meta. En soporte, tu visión', 'panel'], ['una', 'Meta de la partida', 'Al empezar, cuando cambia y con Tab', 'panel'], ['ritmo', 'Tu partida', 'CS contra tu rival, KDA y visión', 'panel'], ['oro', 'Oro de cada jugador', '', 'panel'], ['obj', 'Objetivos', 'Dragón, Barón e inhibidores', 'panel'], ['mis', 'Misión de cada línea', 'Cuánto lleva cada quien de tu equipo y qué gana al completarla', 'panel'], ['orden', 'Orden de habilidades', '', 'panel'], ['build', 'Tu build', 'Con sus piezas', 'panel'],
  ['pv', 'Puntos de visión', 'Dónde poner centinelas, según tu línea y el objetivo que viene. En dorado, las Luxfeéricas de LoL', 'panel'],  ['mapa', 'Tiempos en el minimapa', 'Dragón, Barón, inhibidores y torres del nexo', 'si'], ['nivel', 'Aviso de habilidad', 'Al subir de nivel, señala el botón que toca', 'si'],
  ['mu', 'Mientras vuelves', 'Qué te alcanza y qué objetivo sigue', 'mu'], ['fin', 'Cierre de partida', 'Tu KDA, tus CS y si cumpliste la meta', 'si'],
  ['al', 'Plan del equipo', 'Al empezar: quién inicia, a quién cuidar y qué objetivo va primero', 'si'], ['ah', 'Tu línea', 'Al empezar: qué cuidar de tu rival directo', 'si'], ['ap', 'Prepárate', '1 minuto y 20 segundos antes de cada objetivo', 'si'], ['ad', 'Objetivo por salir', '30 segundos antes: dragón, larvas, Heraldo y Barón', 'si'], ['as', 'Punto de alma', 'Cuando el próximo dragón decide el alma', 'si'], ['ai', 'Inhibidores y torres del nexo', '30 segundos antes de que vuelvan', 'si'],
  ['av', 'Centinelas', 'Cuando llevas rato sin visión puesta', 'si'], ['ab', 'Volver a base', 'Llevas más de 1.500 de oro sin gastar', 'si'], ['ao', 'Ya te alcanza', 'Tu oro alcanza para lo que sigue, o tu misión te da algo nuevo', 'si'], ['ar', 'Rival con ventaja', 'Desde el minuto 4, qué objeto te sirve contra quien se está adelantando. Es opcional', 'si'], ['ae', 'Se adapta al rival', 'Si compran armadura, resistencia, vida o curación, o cambian de tipo de daño: qué objeto responde. Es opcional', 'si'], ['ac', 'Tus CS', 'Cómo vas con tu meta en los minutos 5, 10 y 15', 'si'],
  ['aq', 'Vida o maná bajos', 'Al salir de una pelea con poca vida o sin maná: si te alcanza algo o si da tiempo antes del objetivo', 'si'], ['ay', 'Corregir a tiempo', 'Al volver de una muerte, qué cambiar. Y cuando faltan dos o más de tu equipo', 'si'], ['ak', 'Buff por acabar', '30 segundos antes de que se acabe el de Barón o el de Anciano', 'si'],
  ['tus', 'Tus aumentos', 'Los que llevas con su letra, qué pide su misión y en qué nivel toca el próximo', 'panel'], ['caos', 'Letra de cada aumento', 'Qué tan bueno es con tu campeón, en cada carta. La app lee los nombres en tu pantalla y no guarda nada', 'si'],
  ['vm', 'Modo mínimo', 'Esconde todo menos los avisos, hasta que la aprieten otra vez', 'tecla']];
/* lo que dibuja la app desde la versión 5.0 */
export const DE5 = /^(fin|a[a-z]|vm|son)$/, desde = k => k === 'caos' || k === 'tus' ? 6 : k === 'aq' ? 5.9 : k === 'pv' ? 5.1 : DE5.test(k) ? 5 : 0, AVI = /^a[a-z]$/;
/* cada aviso tiene su sonido, y cada objetivo el suyo */
export const SONIDOS = [['dr', 'Dragón'], ['la', 'Larvas'], ['he', 'Heraldo'], ['ba', 'Barón'], ['an', 'Dragón Anciano'], ['as', 'Punto de alma'], ['ai', 'Inhibidor o torre del nexo'], ['av', 'Centinelas'], ['ab', 'Volver a base'], ['ao', 'Ya te alcanza'], ['ar', 'Rival con ventaja'], ['ac', 'Tus CS'], ['n', 'Subir de nivel']];
export const VOLS = [[1, 'Bajo'], [2, 'Medio'], [3, 'Alto']], CADAS = [[2, '2 min'], [3, '3 min'], [5, '5 min']];
/* encendidos si no se dice otra cosa */
export const suenaS = (q, k) => (q.son ?? 's') !== '' && !q.mudo?.[k];
/* el sonido de subir de nivel: el del estilo (con uno más grande para la R) o el de siempre, que es el mismo para todos */
export const NSON = [['', 'El de tu estilo'], ['x', 'El de siempre']], sonN = (q, gran) => q.nson === 'x' ? 'n' : 'n' + estilo(q) + (gran ? 'r' : '');
/* con el estilo Arcade los avisos suenan a máquina de 8 bits; con «El de siempre», como en los demás */
export const sonA = (q, k) => estilo(q) === 'R' && q.nson !== 'x' && /^a[a-z]$|^(dr|la|he|ba|an)$/.test(k) ? k + 'R' : k;
/* tres juegos de ajustes: el de la Grieta, el de ARAM: Caos y el de Arena, que se ponen solos al entrar a cada mapa. Cada uno guarda qué se ve, dónde y de qué tamaño; el estilo, las letras, los sonidos y las teclas son los mismos en todos */
export const MODOS = [['', 'Grieta'], ['caos', 'ARAM: Caos'], ['arena', 'Arena']], modoP = x => x?.mapa === 30 || /^CHERRY/i.test(x?.modo || '') ? 'arena' : x?.mapa === 12 || /^(ARAM|KIWI)/i.test(x?.modo || '') ? 'caos' : '';
const SUYO = ['no', 'fijo', 'pos', 'tam', 'mio', 'abre', 'avi', 'z'], DCAOS = /^(v.|oro|orden|build|tus|nivel|mu|fin|ao|ar|ae|caos)$/, DARE = /^(v.|orden|build|tus|nivel|mu|fin|ao|caos)$/, SOLOC = /^(tus|caos)$/, tiene = (m, k) => m === 'arena' ? DARE.test(k) : m ? DCAOS.test(k) : !SOLOC.test(k);
const DICE = {vo: ['Oro y aumentos', ''], mu: ['Al morir', 'Todo lo que te alcanza para comprar y si te toca aumento'], ao: ['Ya te alcanza', 'Tu oro alcanza para lo que sigue: lo compras al morir'], fin: ['Cierre de partida', 'Tu KDA y los aumentos que llevaste']};
const DICA = {...DICE, vj: ['Jugadores', ''], vo: ['Aumentos', ''], tus: ['Tus aumentos', 'Los que llevas con su letra y en qué nivel suele llegar el próximo'], build: ['Tu build', 'Lo que sigue, qué yunque comprar y qué da la próxima ronda'], mu: ['En la tienda', 'Al empezar cada ronda y al morir: para qué te alcanza'], ao: ['Ya te alcanza', 'Tu oro alcanza para el objeto que sigue']}, dice = m => m === 'arena' ? DICA : DICE;
/* las piezas de cada modo, con el nombre que les toca ahí */
export const sobM = (m = '') => sobM[m] ||= SOB.filter(y => tiene(m, y[0])).map(y => m && dice(m)[y[0]] ? [y[0], ...dice(m)[y[0]], y[3]] : y);
export const pestM = m => m ? [TABS[0], TABS[1], ['o', dice(m).vo[0]]] : TABS;
let MO = '';
export const ponModo = m => { const c = m !== MO; MO = m; return c; };
const lee1 = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, pon1 = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
/* avisos que llegaron después: quien ya estaba en Básico no los recibe sin pedirlos */
const NUE = ['aq', 'ay', 'ak'];
const leeG = () => { let q = lee1('flex-sobre') || {}; q = {claro: 100, z: 1, letra: 1, vol: 2, cada: 3, ...q, pos: q.pos || {}, no: q.no || {}, fijo: q.fijo || {}, tam: q.tam || {}, tec: q.tec || {}, lin: q.lin || {}}; if (NUE.some(k => !(k in q.no)) && sobM().every(([k]) => NUE.includes(k) || estado(q, k) === (PRE.b[k] || ''))) q.no = {...Object.fromEntries(NUE.map(k => [k, 1])), ...q.no}; return q; };
/* la primera vez, el de ARAM: Caos y el de Arena empiezan igual de llenos que el de la Grieta */
export const leeS = (m = MO) => { const q = leeG(); if (!m) return q; const c = lee1('flex-sobre-' + m), de = o => Object.fromEntries(Object.entries(o).filter(([k]) => tiene(m, k))); return c ? {...q, mio: undefined, abre: undefined, avi: undefined, ...c, no: c.no || {}, fijo: c.fijo || {}, pos: c.pos || {}, tam: c.tam || {}, modo: m} : {...q, no: de(q.no), fijo: de(q.fijo), pos: {}, tam: {}, mio: undefined, modo: m}; };
export const guardaS = q => { const {modo, ...r} = q; if (!modo) return pon1('flex-sobre', r); const b = lee1('flex-sobre') || {}, c = {}, t = {}; for (const k in r) (SUYO.includes(k) ? c : t)[k] = r[k]; for (const k of SUYO) if (k in b) t[k] = b[k]; pon1('flex-sobre-' + modo, c); pon1('flex-sobre', t); };
/* «Tus CS» empieza apagado: la tarjeta de CS ya lo dice. '' oculto, 't' con Tab, 's' siempre. La tarjeta de CS sale siempre si no se dice otra cosa */
export const estado = (q, k) => !tiene(q.modo, k) ? '' : k === 'mapa' ? q.chapas === false ? '' : 's' : (k === 'ac' ? q.no[k] !== 0 : q.no[k]) ? '' : k === 'cs' ? q.cst || 's' : /^(v.|nivel|fin|caos|a[a-z])$/.test(k) || q.fijo[k] ? 's' : 't';
/* las líneas donde se apagó la tarjeta de CS: hay que decirlo junto a «Siempre», o parece un fallo */
export const sinCS = q => LINEAS.filter((_, i) => q.lin?.[i]).join(', ').replace(/, ([^,]*)$/, ' y $1');
/* si la tarjeta de CS salió en la última partida y, si no, por qué: así se sabe si fue un ajuste o un fallo. si = desde qué minuto; por = motivo. Sin nombres ni datos de la partida */
const PORQ = {o: 'estaba en «Oculto»', t: 'estaba en «Con Tab» y no se apretó', m: 'se escondió todo con el modo mínimo', p: 'jugaste de soporte', f: 'no se pudo dibujar'};
export const guardaT = d => { try { localStorage.setItem('flex-tarjeta', JSON.stringify(d)); } catch {} };
export const dijoT = () => { let d; try { d = JSON.parse(localStorage.getItem('flex-tarjeta')); } catch {} if (!d) return ''; if (d.si) return 'En tu última partida salió desde el minuto ' + d.si + '.'; const p = /^l[0-3]$/.test(d.por) ? LINEAS[d.por[1]] + ' estaba apagada en esta tarjeta' : PORQ[d.por]; return p ? 'En tu última partida no salió: ' + p + '.' : ''; };
/* cuánto se ve dentro del juego, de una sola vez. Completo es todo lo de siempre; cada pieza se sigue pudiendo cambiar aparte */
const CUANG = [['b', 'Básico', 'Aviso antes de cada dragón y Barón, y tu build con Tab. Nada fijo en la pantalla.'], ['n', 'Normal', 'Tus CS, qué habilidad subir y los objetivos. Lo que más ayuda, sin tapar el juego.'], ['c', 'Completo', 'Todos los paneles y avisos: oro de cada jugador, misiones, visión y rivales.']], CUANC = [['b', 'Básico', 'La letra de cada aumento, y con Tab tu build y tus aumentos. Nada fijo en la pantalla.'], ['n', 'Normal', 'Además, qué habilidad subir y todo lo que te alcanza al morir.'], ['c', 'Completo', 'Todos los paneles y avisos: también el oro de cada jugador y qué comprar contra los rivales.']];
const CUANA = [['b', 'Básico', 'La letra de cada aumento, y con Tab tu build y tus aumentos. Nada fijo en la pantalla.'], ['n', 'Normal', 'Además, qué habilidad subir y para qué te alcanza en la tienda.'], ['c', 'Completo', 'Todos los paneles y avisos: también el orden de habilidades.']];
export const cuantoM = m => m === 'arena' ? CUANA : m ? CUANC : CUANG;
const BAS = {vj: 's', vb: 's', vo: 's', vm: 's', una: 't', build: 't', fin: 's', ad: 's', ao: 's', caos: 's'}, PRE = {b: BAS, n: {...BAS, cs: 's', nivel: 's', mapa: 's', mu: 't', ritmo: 't', obj: 't', av: 's', ai: 's', aq: 's', ay: 's', ak: 's'}, c: Object.fromEntries(SOB.map(([k, , , t]) => [k, k === 'ac' ? '' : /^(panel|mu)$/.test(t) && k !== 'cs' ? 't' : 's']))};
const pre = (m, k) => k === 'tus' ? 't' : PRE[m][k] || '';
/* en cuál va; '' si cambió algo a mano */
export const cuanto = q => ['c', 'n', 'b'].find(m => sobM(q.modo).every(([k]) => estado(q, k) === pre(m, k))) || '';
/* lo que alguien eligió pieza por pieza se guarda antes de cambiar, para poder volver */
function ponCuanto(q, m) {
  const de = () => ({no: {...q.no}, fijo: {...q.fijo}, ...(q.modo ? {} : {cst: q.cst, chapas: q.chapas})}); if (m === '') { if (q.mio && cuanto(q)) Object.assign(q, JSON.parse(JSON.stringify({...(q.modo ? {} : {cst: null, chapas: null}), ...q.mio}))); for (const k of ['cst', 'chapas']) if (q[k] === null) delete q[k]; return q; }
  if (!PRE[m]) return q; if (!cuanto(q)) q.mio = de(); for (const [k] of sobM(q.modo)) cambia(q, k, pre(m, k)); return q;
}
export function cambia(q, k, v) {
  if (k === 'cuanto') return ponCuanto(q, v);
  if (k === 'lint') q.lin = {}; else if (k === 'temaE' || k === 'pag') { const p = enPagina(q), j = estilo(q); q.pag = k === 'pag' ? v : p; q.tema = k === 'pag' ? j : v; delete q.temaj; delete q.temaq; } else if (k === 'mapa') q.chapas = !!v; else if (SOB.some(y => y[0] === k)) { if (!v) q.no[k] = 1; else if (k === 'ac' || NUE.includes(k)) q.no[k] = 0; else delete q.no[k]; if (k === 'cs') { if (v) q.cst = v; } else if (v === 's') q.fijo[k] = 1; else delete q.fijo[k]; }
  else if (/^mudo/.test(k)) { q.mudo ||= {}; if (v) delete q.mudo[k.slice(4)]; else q.mudo[k.slice(4)] = 1; }
  else if (/^lin\d$/.test(k)) { if (v) delete q.lin[k[3]]; else q.lin[k[3]] = 1; } else if (/^tec[jbom]$/.test(k)) q.tec[k[3]] = v; else q[k] = v;
  return q;
}
/* Alt + una letra. Las que LoL ya usa con Alt no se ofrecen */
export const VALE = /^Key[ACG-PSTU-Z]$/, teclas = q => { const t = {j: q.tec?.j || 'I', b: q.tec?.b || 'O', o: q.tec?.o || 'P'}, l = Object.values(t); return {...t, m: [q.tec?.m, 'M', 'U', 'L', 'N'].find(y => y && !l.includes(y))}; };
export const cual = (q, e) => { if (!e.altKey || e.ctrlKey) return ''; const T = teclas(q); return ['j', 'b', 'o'].find(k => e.code === 'Key' + T[k] && !q.no['v' + k]) || ''; };
/* los estilos: la ventana del juego usa siempre uno de los cinco; la página usa los tres primeros o el suyo, el original. «transparente»: desde esa versión de la app se aclara solo el fondo */
export const ESTILOS = [['C', 'Constelación', 'Noche violeta y estrellas'], ['A', 'Hextech', 'Marcos dorados y verde azulado, como la tienda de LoL'], ['B', 'Competitivo', 'Bloques azul y rojo, como un torneo en vivo'], ['T', 'Tinta', 'Pincel, papel rasgado y flores de cerezo'], ['R', 'Arcade', 'Píxeles y monedas, como una máquina de los 80']], TRANS = 5.2;
/* tema: el del juego. pag: el de Quinteto, '' = original. No dependen uno del otro. temaj y temaq son de antes, cuando era uno solo con dos interruptores: se leen para no perder lo elegido */
const uno = t => /^[ABCR]$/.test(t) ? t : '';
export const estilo = q => q.temaj === '' ? 'C' : /^[ABCTR]$/.test(q.tema) ? q.tema : 'C', enPagina = q => uno(q.pag ?? (q.temaq === '' ? '' : q.tema));
export const CLAROS = [0, 25, 40, 55, 70, 85, 100], TAMS = [[.8, '80%'], [.9, '90%'], [1, '100%'], [1.15, '115%'], [1.3, '130%']], LETRAS = [[1, 'Normal'], [1.25, 'Grande'], [1.5, 'Enorme']], ABRE = [['', 'Nada'], ...TABS], VERP = [['', 'Oculto'], ['t', 'Con Tab'], ['s', 'Siempre']], VERM = [['', 'Oculto'], ['t', 'Al morir'], ['s', 'Siempre']], vermM = m => m === 'arena' ? [VERM[0], ['t', 'En la tienda'], VERM[2]] : VERM;
