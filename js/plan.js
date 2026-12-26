// El plan corto de un draft completo: quién inicia, a quién cuidar y qué objetivo buscar primero. Lógica pura: sale de los diez campeones.
import {FRONT, INIT, HOOK, DIVE, STILL} from './campeones.js?v=20261225q';
import {estilos} from './analisis.js?v=20261225q';
import {PROTEGE} from './encaje.js?v=20261225q';
const L = t => t.split('|'), yy = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + (/^h?i(?!e)/i.test(l.at(-1)) ? ' e ' : ' y ') + l.at(-1);
/* con estos se empieza una pelea de cinco: control en grupo o una entrada que no se puede ignorar */
const FUERTE = L("Alistar|Amumu|Diana|Fiddlesticks|Galio|Gnar|Gragas|Hecarim|Jarvan IV|Kennen|Leona|Malphite|Maokai|Nautilus|Neeko|Nocturne|Nunu & Willump|Ornn|Rakan|Rammus|Rell|Sejuani|Shyvana|Sion|Skarner|Vi|Wukong|Zac");
/* empiezan desde lejos: si aciertan, el resto entra */
const LEJOS = L('Ahri|Ashe|Bard|Lissandra|Lux|Morgana|Nami|Neeko|Seraphine|Sona|Syndra|Twisted Fate|Varus|Zoe|Zyra|Elise|Anivia|Annie');
const fuerza = (c, r) => (FUERTE.includes(c) ? 4 : HOOK.includes(c) ? 3 : INIT.includes(c) ? LEJOS.includes(c) ? 1.5 : 2.5 : 0) + (FUERTE.includes(c) && FRONT.includes(c) ? .6 : 0) + (r === 1 ? .3 : r === 3 ? -.8 : r === 2 ? -.2 : 0);
/* cuánto le conviene a un campeón que la partida sea corta (+) o larga (−) */
const pronto = c => { const e = estilos(c); return (e.includes('L') || e.includes('A') || e.includes('M') || e.includes('D') ? 1 : 0) - (e.includes('H') ? 1.5 : 0); };
export const LARVAS = 'Larvas y Heraldo', DRAGON = 'Dragones';

/* ch y en: campeones por línea ('' si falta). duelo(r): {w: % que gana nuestro campeón en su línea, n: partidas} o null */
export function planear({ch, en = [], duelo = () => null}) {
  if (ch.length !== 5 || ch.some(c => !c)) return null; const E = en.filter(Boolean);
  const l = ch.map((c, r) => ({c, r, v: fuerza(c, r)})).filter(x => x.v > 0).sort((a, b) => b.v - a.v);
  /* a quién cuidar: el tirador; si en esa línea no va uno que pegue desde atrás, el mago de mid */
  const pega = c => estilos(c).some(k => 'HUM'.includes(k)), atras = c => estilos(c).some(k => 'HUCPR'.includes(k)), d = pega(ch[3]) || !atras(ch[2]) ? 3 : 2, a = l.find(x => x.r !== d) || l[0] || null;
  const salta = E.filter(c => DIVE.includes(c)), gancho = E.filter(c => HOOK.includes(c)), de = [...salta, ...gancho].slice(0, 2), otros = [4, 0, 1, 2, 3].filter(r => r !== d);
  const con = otros.find(r => PROTEGE.includes(ch[r])) ?? (a?.r !== 4 ? 4 : otros.find(r => r !== 4 && FRONT.includes(ch[r])) ?? -1);
  /* quién entra detrás de quien inicia */
  const sigue = a ? [1, 0, 2, 4, 3].find(r => r !== a.r && r !== d && r !== con && DIVE.includes(ch[r])) ?? l.find(x => x.r !== a.r && x.r !== d && x.r !== con && x.v >= 2)?.r ?? -1 : -1;
  return {ini: a && {r: a.r, c: a.c, lejos: a.v < 2.2, sigue}, cuida: {r: d, c: ch[d], con, de, quieto: STILL.includes(ch[d])}, obj: primero(ch, en, duelo)};
}
/* qué lado del mapa conviene primero: manda la línea con ventaja clara; si no hay, si conviene una partida corta o larga */
function primero(ch, en, duelo) {
  const v = [0, 3].map(r => { const q = en[r] && duelo(r); return q && q.n >= 200 ? {r, d: (q.w - 50) * q.n / (q.n + 200), w: q.w} : null; }).filter(Boolean).sort((a, b) => b.d - a.d), m = v[0];
  if (m && m.d >= 1.5) return m.r ? {k: DRAGON, r: 3, por: ch[3] + ' le gana el ' + Math.round(m.w) + '% a ' + en[3] + ' en su línea: usen esa ventaja abajo'} : {k: LARVAS, r: 0, por: ch[0] + ' le gana el ' + Math.round(m.w) + '% a ' + en[0] + ' en su línea: usen esa ventaja arriba'};
  const s = ch.reduce((a, c) => a + pronto(c), 0), E = en.filter(Boolean), z = E.length === 5 ? E.reduce((a, c) => a + pronto(c), 0) : null, crece = l => l.filter(c => estilos(c).includes('H')), su = crece(E), mio = crece(ch);
  if (z !== null && s - z >= 1.5) return {k: LARVAS, r: 0, por: 'Pegan antes que el rival' + (su.length ? ', y ' + su[0] + ' crece con los minutos' : '') + ': conviertan eso en torres'};
  if (z !== null && z - s >= 1.5) return {k: DRAGON, r: 3, por: 'El rival pega antes: aguanten la línea y sumen dragones' + (mio.length ? ' hasta que ' + mio[0] + ' tenga sus objetos' : '')};
  if (HOOK.includes(ch[4]) || FUERTE.includes(ch[4])) return {k: DRAGON, r: 3, por: ch[4] + ' puede abrir una jugada abajo antes de que salga'};
  if (mio.length) return {k: DRAGON, r: 3, por: mio[0] + ' crece con los minutos, y el alma se gana con tiempo'};
  if (s >= 3) return {k: LARVAS, r: 0, por: 'Casi todos pegan fuerte temprano: conviertan eso en torres'};
  return {k: DRAGON, r: 3, por: 'Ninguna línea saca ventaja clara: lleguen juntos y un minuto antes'};
}
/* las tres frases. quien(r): el nombre de quien va en esa línea, o ''. yo: la línea de quien mira, o -1 */
export function frases(p, ch, quien = () => '', yo = -1) {
  const n = r => { const q = quien(r); return q ? q + ' con ' + ch[r] : ch[r]; }, i = p.ini, d = p.cuida, uno = !!i && i.r === d.r;
  return [
    i ? {t: i.r === yo ? 'Inicias tú con ' + ch[i.r] : 'Inicia ' + n(i.r), c: ch[i.r], s: (i.lejos ? 'Desde lejos: si acierta, entran todos.' : 'Entra primero cuando estén los cinco cerca.').replace('acierta', i.r === yo ? 'aciertas' : 'acierta') + (i.sigue === yo && yo >= 0 ? ' Tú vas justo detrás.' : i.sigue >= 0 ? ' ' + ch[i.sigue] + ' va justo detrás.' : '')} : {t: 'Nadie inicia', c: '', s: 'Dejen que entre el rival y respondan. Peleen solo si son más.'},
    {t: d.r === yo ? 'Te cuidan a ti' : 'Cuiden a ' + n(d.r), c: d.c, s: (d.de.length ? yy(d.de) + (d.de.length > 1 ? ' van' : ' va') + (d.r === yo ? ' por ti.' : ' por ' + d.c + '.') : uno ? 'Si cae, no hay quien inicie.' : d.quieto ? 'No tiene escape.' : 'Pega desde atrás: si cae, se pierde ese daño.') + (d.con < 0 ? ' Peleen a su lado.' : d.con === yo ? ' Tú te quedas cerca.' : d.r === yo ? ' Juega cerca de ' + ch[d.con] + '.' : ' ' + ch[d.con] + ' se queda cerca.')},
    {t: 'Primero, ' + p.obj.k[0].toLowerCase() + p.obj.k.slice(1), c: '', o: p.obj.k === DRAGON ? 'Dragón' : 'Larvas', s: p.obj.por + '.'}
  ];
}
/* el aviso de los primeros segundos de la partida, en dos renglones */
export const corto = (p, ch) => ({t: 'Su plan: ' + (p.ini?.r === p.cuida.r ? 'todo pasa por ' + p.cuida.c : (p.ini ? 'inicia ' + ch[p.ini.r] + ', ' : '') + 'cuidar a ' + p.cuida.c), s: 'Primero, ' + p.obj.k[0].toLowerCase() + p.obj.k.slice(1), ob: p.obj.k === DRAGON ? 'Dragón' : 'Larvas'});
export const copia = l => 'Plan: ' + l.map(x => x.t + '. ' + x.s).join('\n');
