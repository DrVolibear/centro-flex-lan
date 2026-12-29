// Los datos públicos de cada jugador, pedidos a la app. Desde la 5.5 el rango y los campeones llegan solos y se enseñan de una vez; las partidas recientes vienen después.
import {leerPerfil, leerUltimas} from './envivo.js?v=20261228k';
import {texto} from './partidas.js?v=20261228k';
/* f = ficha {st: 'va', …}: se llena con st, pf (rango y campeones) y ul (últimas partidas). jugador(n, t, que): que = 'p', 'm' o nada para las dos juntas; vale(): si esta ficha sigue en uso; solo: sin partidas recientes; rangos: la app (6.6) da el de SoloQ, Flex y 5 contra 5, y quedan en f.rg */
export function traer(f, p, {jugador, vale, cambio, partes, rangos, solo, esperas = [2000, 6000]}) {
  const pide = (que, bien, mal) => {
    let veces = 0; const otra = st => { if (!vale()) return; if (veces < esperas.length) setTimeout(ir, esperas[veces++]); else { mal(st); cambio(); } };
    const ir = () => { if (vale()) jugador(p.n, p.t, que).then(r => { if (!vale()) return; if (r?.estado === 'ok') { bien(r); cambio(); } else if (r?.estado === 'nohay') { mal('no'); cambio(); } else otra('mal'); }, () => otra('mal')); }; ir();
  };
  const pf = r => { try { f.pf = r.pf || leerPerfil(texto(r.p)); f.st = 'ok'; } catch { f.st = 'no'; } }, ul = r => { try { f.ul = r.ul || leerUltimas(texto(r.m), p.n, p.t); } catch { f.ul = []; } }, sin = st => { f.st = st; };
  if (rangos) pide('r', r => { f.rg = r.rg || null; }, () => {});
  if (!partes) { pide('', r => { pf(r); ul(r); }, sin); return; }
  // un momento después, para que los diez rangos vayan primero
  pide('p', pf, sin); if (solo) return; setTimeout(() => pide('m', ul, () => { f.ul = []; }), 60);
}
