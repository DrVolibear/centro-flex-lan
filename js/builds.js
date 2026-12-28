// Builds de OP.GG por campeón y línea, y cómo se ajustan al equipo rival. Lógica pura.
import {leerVivo, pide1} from './partidas.js?v=20261228e';
import {pide, reparto} from './adaptar.js?v=20261228e';
import {catalogo, runasDe, hechizosDe} from './catalogo.js?v=20261228e';
let datos = null, viaje = null;
export const listo = () => datos;
const DD = 'https://ddragon.leagueoflegends.com/', riot = async (u, ms) => { const r = await pide1(DD + u, {signal: AbortSignal.timeout(ms)}); if (!r.ok) throw Error(r.status); return r.json(); };
/* si Riot ya sacó un parche más nuevo que el de la copia, los nombres e íconos se leen de Riot; si falla, sirve la copia */
async function alDia(j, v) {
  if (!v || v === j.v) return j;
  try {
    const [it, ru, he] = await Promise.all(['item', 'runesReforged', 'summoner'].map(x => riot(`cdn/${v}/data/es_MX/${x}.json`, 9000)));
    const {obj} = catalogo(it.data, new Set()), {run, arb} = runasDe(ru);
    if (Object.keys(obj).length < 100 || Object.keys(run).length < 40) throw Error('incompleto');
    return {...j, v, obj: {...j.obj, ...obj}, run: {...j.run, ...run}, arb, hz: {...j.hz, ...hechizosDe(he.data)}};
  } catch { return j; }
}
export function cargar() {
  return viaje ||= Promise.all([leerVivo('builds.json', j => j?.v && j.b?.length === 5 && Object.keys(j.obj || {}).length > 50), riot('api/versions.json', 3000).then(l => l[0], () => '')]).then(([j, v]) => alDia(j, v)).then(j => datos = j).catch(e => { viaje = null; throw e; });
}
/* cuánta armadura, resistencia y vida da cada objeto. Si la copia guardada todavía no lo trae, se lee de Riot una sola vez, y solo dentro de la partida */
let pedidas = 0;
export function conMedidas(al) {
  if (!datos || pedidas || Object.values(datos.obj).some(o => o[4])) return; pedidas = 1; const B = datos;
  riot(`cdn/${B.v}/data/es_MX/item.json`, 12000).then(j => { const {obj} = catalogo(j.data, new Set()); for (const i in obj) if (obj[i][4] && B.obj[i]) B.obj[i][4] = obj[i][4]; al(); }, () => setTimeout(() => pedidas = 0, 60000));
}
// objetos que no se pueden tener juntos o que cumplen lo mismo
const GRUPOS = [[3036, 3033, 6694], [3135, 3137], [3156, 6673, 3053], [3074, 3748, 6698], [3078, 3100, 6662, 3508], [3003, 3004, 3119], [3068, 6664]];
export const choca = (i, l) => l.includes(i) || GRUPOS.some(g => g.includes(i) && l.some(x => g.includes(x)));
const y = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l.at(-1) : l[0] || '';

/* compra final: los tres principales y, para el resto, lo que más gana con el campeón más lo que pide el rival */
export function armar(set, otro, p) {
  const B = datos, tag = (i, t) => !!B.obj[i]?.[2].includes(t), por = {}, nuc = set.co?.[0] || [], pronto = nuc.filter(i => (B.obj[i]?.[1] || 0) < 1500).map(i => [i, '']), ruta = nuc.filter(i => (B.obj[i]?.[1] || 0) >= 1500), botas = set.bo?.[0]?.[0] || 0;
  const cu = p.cura.length > 1, {f, m, fis, mag} = reparto(p), quiere = i => { const [v, t] = pide(i, tag, p), q = parejo(i); return [v + q[0], q[1] || t]; };
  // si pegan de los dos tipos, un tanque no puede llevar solo armadura o solo resistencia: lo que falta sube
  const de = l => y(l.filter(c => c !== p.sop && !(p.fis.includes(c) && p.mag.includes(c))).slice(0, 2)), solo = (a, b) => [...ruta, botas].filter(i => tag(i, a) && !tag(i, b)).length;
  const parejo = i => {
    if (fis || mag || f < 1 || m < 1) return [0, '']; const d = solo('a', 'm') - solo('m', 'a'), [t, u, l, n] = d > 0 ? ['m', 'a', p.mag, 'resistencia mágica'] : ['a', 'm', p.fis, 'armadura'];
    if (Math.abs(d) < 2 || ruta.filter(j => tag(j, 'a') || tag(j, 'm')).length < 2) return [0, '']; const k = de(l);
    return tag(i, t) ? [.25 + .1 * (Math.abs(d) - 2), k && !ruta.includes(i) ? 'Da ' + n + ' contra ' + k : ''] : tag(i, u) ? [-.15, ''] : [0, ''];
  };
  const op = {}, suma = (l, k) => { const t = (l || []).reduce((a, x) => a + (x?.[1] || 0), 0); for (const x of l || []) { if (!x) continue; const i = x[0][0]; if (tag(i, 'b') || B.obj[i]?.[1] < 1500 || i === 3041) continue; // Robaalmas solo se compra cuando ya van ganando: su porcentaje engaña
      const v = x[1] / t * k + ((x[2] + 15) / (x[1] + 30) - .5) * 1.5; (op[i] ??= {})[k === 1 ? 'a' : 'b'] = v; } };
  for (const i of ruta) { const t = quiere(i)[1]; if (t) por[i] = t; }
  const af = set.af || (() => 0), pasos = [set.i4, set.i5, set.i6], extra = otro ? [otro.i4, otro.i5, otro.i6] : [];
  const lista = [];
  pasos.forEach((l, n) => {
    if (ruta.length > 5) return;
    for (const k in op) delete op[k];
    suma(set.ult, .4); suma(l, 1); suma(extra[n], .5); if (n) suma(pasos[n - 1], .5);
    const v = Object.entries(op).map(([i, o]) => { i = +i; const [b, t] = quiere(i); return {i, t, v: Math.max(o.a ?? -9, o.b ?? -9) + b + af(i)}; }).filter(o => !choca(o.i, ruta)).sort((a, b) => b.v - a.v);
    if (!v.length) return; ruta.push(v[0].i); if (v[0].t) por[v[0].i] = v[0].t; lista.push(v.slice(1, 3).map(o => o.i));
  });
  // si se curan mucho y nada de la build lo corta, entra uno acorde a lo que ya compra
  if (cu && !ruta.some(i => tag(i, 'g'))) {
    const n = t => ruta.filter(i => tag(i, t)).length, clase = n('h') > n('f') ? 'h' : n('c') > 1 ? 'c' : n('f') ? 'f' : 'a';
    const g = Object.keys(B.obj).map(Number).filter(i => B.obj[i][1] > 1500 && tag(i, 'g') && tag(i, clase) && (clase !== 'f' || !tag(i, 'c')))[0];
    if (g) { const ya = x => ruta.includes(x); let k = ya(g) ? -1 : ruta.findIndex(x => GRUPOS.some(q => q.includes(g) && q.includes(x))); const cambia = k >= 0; if (!cambia) k = Math.min(3, ruta.length); const v = ruta[k]; delete por[v]; ruta[k] = g; por[g] = 'Corta las curaciones de ' + y(p.cura) + (v ? '. Entra en lugar de ' + B.obj[v][0] : ''); }
    else { const m = Object.keys(B.obj).map(Number).find(i => B.obj[i][1] <= 1500 && tag(i, 'g') && tag(i, clase === 'c' ? 'f' : clase)); if (m) pronto.push([m, 'Corta las curaciones de ' + y(p.cura) + ' por poco oro']); }
  }
  // uno solo que se cura mucho: alcanza con el objeto barato
  else if (!cu && p.curaMucho?.length && !ruta.some(i => tag(i, 'g'))) {
    const k = ruta.filter(i => tag(i, 'h')).length > ruta.filter(i => tag(i, 'f')).length ? 'h' : ruta.some(i => tag(i, 'f')) ? 'f' : 'a', m = Object.keys(B.obj).map(Number).find(i => B.obj[i][1] <= 1500 && tag(i, 'g') && tag(i, k));
    if (m) pronto.push([m, 'Corta las curaciones de ' + y(p.curaMucho) + ' por poco oro, si se cura demasiado']);
  }
  let bota = null;
  // si las botas ya se eligieron contando a los cinco rivales, no se cambian aquí
  if (botas && !set.ad) { if (fis && !mag && botas !== 3047) bota = [3047, 'El rival pega sobre todo físico']; else if ((mag && !fis || p.inicio.length > 3) && botas !== 3111) bota = [3111, mag && !fis ? 'El rival pega sobre todo mágico' : 'El rival tiene mucho control: ' + y(p.inicio.slice(0, 3))]; }
  return {ruta, pronto, por, otras: lista, botas, bota};
}
/* los 18 niveles: OP.GG da 15; los tres últimos salen de lo que falta subir */
export function niveles(set) {
  const a = [...(set.sk?.[0] || '')].filter(k => 'QWER'.includes(k)).slice(0, 18), b = a.includes('R') ? 5 : 6, tope = {Q: b, W: b, E: b, R: b > 5 ? 0 : 3}, // Jayce no sube la R
    n = k => a.filter(x => x === k).length;
  if (!a.length) return a;
  // la evolución de Kha'Zix llega mezclada con los niveles: se rehace con sus tres primeros y su prioridad
  if ((set.sk[0]).includes('-')) {
    a.length = 3;
    while (a.length < 18) { const v = a.length + 1; a.push(v % 5 === 1 ? 'R' : [...set.mx].find(q => n(q) < Math.min(5, Math.ceil(v / 2)))); }
  }
  while (a.length < 18) { const k = (a.length >= 15 && n('R') < tope.R ? ['R'] : [...(set.mx || 'QWE')]).find(q => n(q) < tope[q]) || 'QWER'.split('').find(q => n(q) < tope[q]); if (!k) break; a.push(k); }
  return a;
}
