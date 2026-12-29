// Conexión con el cliente de LoL: dentro de la app de PC, directo con ella; en el navegador, con el programa «Conectar LoL» (solo lectura).
const DIR = 'http://localhost:21337/draft';
// número de cada campeón en el cliente, en el mismo orden que ALL
export const NUM = [266,103,84,166,12,799,32,34,1,523,22,136,893,268,432,200,53,63,201,233,51,164,69,31,42,122,131,36,119,245,60,28,81,9,114,105,3,41,86,150,79,104,887,120,74,910,420,39,427,40,59,24,126,202,222,897,145,429,43,30,38,55,10,141,85,121,203,240,96,7,64,89,876,127,805,236,117,99,54,90,57,11,800,902,21,82,25,950,267,75,111,518,76,895,56,20,2,61,516,80,78,555,246,133,497,33,421,526,888,58,107,92,68,13,360,113,235,147,875,35,98,102,27,14,15,72,901,37,16,50,517,134,223,163,91,44,17,412,18,48,23,4,29,77,6,110,67,45,161,711,254,234,112,8,106,19,62,498,101,5,157,777,83,804,350,904,154,238,221,115,26,142,143];
const POS = {top: 0, jungle: 1, middle: 2, bottom: 3, utility: 4};
export const linea = p => POS[p] ?? -1;

/* dentro de la app de PC se habla directo con ella, sin pasar por la red */
const W = window.chrome?.webview, esperan = new Map();
let turno = 0, avisa = null;
export const PC = !!W;
/* versión de la app: la 2 avisa sola de los cambios, viene al frente y permite el modo automático */
export const AV = PC ? +new URLSearchParams(location.search).get('app') || 1 : 0;
export const alAvisar = f => { avisa = f; };
W?.addEventListener('message', e => { const {id, r, ev, d} = e.data || {}; if (ev) { avisa?.(ev, d); return; } const f = esperan.get(id); if (f) { esperan.delete(id); f(r); } });
const app = (op, d, espera) => new Promise((ok, no) => {
  const id = ++turno; esperan.set(id, ok);
  setTimeout(() => { if (esperan.delete(id)) no(Error('sin respuesta')); }, espera);
  W.postMessage({id, op, d});
});
/* con muchas listas guardadas LoL corta la conexión en vez de decir que no caben: eso es falta de espacio, no un fallo pasajero */
export const poner = d => app('poner', d, 20000).then(j => j?.objetos === 'error' && j.listas >= 30 ? {...j, objetos: 'lleno'} : j);
/* que: 'ver', 'borrar' (con n, las que la persona vio) o 'devolver' */
export const listas = (que, n) => app('listas', {que, n}, 30000);
/* rinde: los FPS que anotó LoL; pantalla: su modo de pantalla, o cambiarlo con {v: 0 completa, 2 sin bordes} */
export const rinde = () => app('rinde', null, 15000), pantalla = d => app('pantalla', d || null, 12000);
export const paginas = () => app('paginas', null, 9000), ajustes = d => app('ajustes', d, 9000), quien = () => app('quien', null, 9000), actualiza = () => app('actualiza', null, 90000), reinicia = () => app('reinicia', null, 9000), parpadea = () => app('parpadea', null, 9000), repeticion = d => app('repeticion', d, 25000), celular = d => app('celular', d, 12000), jugador = (n, t, que) => app('jugador', {n, t, que}, 60000);
export async function pedir(espera) {
  if (W) return app('draft', null, Math.min(espera, 8000));
  const r = await fetch(DIR, {cache: 'no-store', signal: AbortSignal.timeout(espera)});
  if (!r.ok) throw Error(r.status);
  const j = await r.json();
  if (j?.v !== 1) throw Error('formato');
  return j;
}
/* en una personalizada LoL no da línea a las personas, solo a los bots. Si a una sola persona le falta y queda una sola libre, esa es la suya */
export function completa(j) {
  if (j?.estado !== 'seleccion' || j.banca || !Array.isArray(j.nos) || j.nos.length !== 5) return j; const sin = j.nos.filter(x => linea(x.r) < 0), libre = Object.keys(POS).filter(k => !j.nos.some(x => x.r === k));
  if (sin.length !== 1 || libre.length !== 1) return j; const r = libre[0], yo = linea(j.yo) < 0;
  return {...j, nos: j.nos.map(x => x === sin[0] ? {...x, r} : x), ...(yo ? {yo: r, mio: j.mio && {...j.mio, r}, grupo: j.grupo?.map(g => g.yo ? {...g, r} : g)} : {})};
}
/* pasa al draft solo lo que cambió en el cliente desde la última lectura; lo que ustedes movieron a mano se respeta */
export function aplicar(s, j, nombre, repartir) {
  // al arrancar la partida LoL vacía la selección un momento: lo que quedó elegido se queda en pantalla
  if (s.lolu?.fin && j.fase !== 'final') return [];
  const u = s.lolu || {nos: ['', '', '', '', ''], riv: [], bans: []}, nos = ['', '', '', '', ''], sin = [], fuera = c => { s.pick = s.pick.map(x => x === c ? '' : x); };
  for (const x of j.nos || []) { const c = x.listo && nombre(x.c), r = linea(x.r); if (c) r >= 0 && !nos[r] ? nos[r] = c : sin.push(c); }
  for (const c of sin) if (!nos.includes(c) && nos.includes('')) nos.splice(0, 5, ...repartir(nos, c));
  const riv = [...new Set((j.riv || []).map(x => nombre(x.c)).filter(Boolean))].slice(0, 5), bans = (j.bans || []).map(nombre).filter(Boolean), nuevo = [];
  for (const c of bans) if (!u.bans.includes(c)) { if (!s.out.includes(c)) s.out.push(c); fuera(c); nuevo.push(['ban', c]); }
  if (riv.join() !== u.riv.join()) {
    s.en = s.en.map(c => riv.includes(c) ? c : '');
    for (const c of riv) if (!s.en.includes(c)) {
      const r = linea((j.riv.find(x => nombre(x.c) === c) || {}).r);
      if (r >= 0 && !s.en[r]) s.en[r] = c; else s.en = repartir(s.en, c);
      if (!nos.includes(c)) fuera(c);
      s.out = s.out.filter(x => x !== c); nuevo.push(['riv', c]);
    }
  }
  nos.forEach((c, r) => { if (c === u.nos[r]) return; if (c) { fuera(c); s.pick[r] = c; nuevo.push(['nos', c, r]); } else if (s.pick[r] === u.nos[r]) s.pick[r] = ''; });
  s.lolu = {nos, riv, bans, ...(j.fase === 'final' && nos.some(Boolean) ? {fin: 1} : {})};
  return nuevo;
}
