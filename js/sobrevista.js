// «Elegir qué se ve en el juego»: una pantalla de ejemplo con las piezas reales del overlay en su lugar, y una tarjeta con imagen para cada una. Lógica pura.
import {SOB, VERP, estado} from './sobreop.js?v=20261224r';
const W = 1920, H = 1080, img = k => 'img/sobre/' + k + '.webp';
/* ancho y alto de cada pieza en una pantalla de 1920 por 1080. Las imágenes salen del propio overlay, con la partida de ejemplo */
export const TAMP = {oro: [421, 560], obj: [422, 304], orden: [579, 211], build: [489, 264], ritmo: [370, 344], una: [358, 97], vj: [1536, 879], vb: [1536, 907], vo: [1366, 588], cs: [165, 54], nivel: [99, 50], mapa: [148, 108]};
/* el mismo lugar que les da js/sobre.js, o el que la persona les haya puesto */
export function lugares(q) {
  const z = q.z || 1, t = k => TAMP[k].map(v => v * (/^(mapa|cs|nivel)$/.test(k) ? k === 'mapa' ? 1 : z : z * (q.tam?.[k[0] === 'v' ? 'ven' : k] || 1))), hay = k => estado(q, k), P = {};
  const [ow, oh] = t('oro'), [dw] = t('orden'), [bw] = t('build'), d0 = hay('orden') ? dw : 0, iz = Math.max(hay('oro') ? W * .008 + ow + 8 : 0, (W - d0 - (hay('build') ? bw : 0) - 8) / 2);
  const fab = {oro: [W * .008, H * .05], obj: [W * .008, H * .05 + (hay('oro') ? oh : 0) + 8], orden: [iz, H * .68], build: [iz + d0 + 8, H * .68], ritmo: [W * .992 - t('ritmo')[0], H * .15], una: [(W - t('una')[0]) / 2, H * .012]};
  for (const k in TAMP) { let [w, h] = t(k); if (k[0] === 'v') { const f = Math.min(1, (W - 16) / w, (H - 40) / h); w *= f; h *= f; }
    const p = q.pos?.[k], [x, y] = k[0] === 'v' ? [(W - w) / 2, 32] : k === 'mapa' ? [1760, 909] : k === 'cs' ? (c => [c[0] * W - w / 2, c[1] * H - h / 2])(q.cs || [1 - 119 / W, .095]) : k === 'nivel' ? (c => [c[0] * W - w / 2, c[1] * H - h / 2])(q.sub || [.5, .83]) : p ? [p[0] * W, p[1] * H] : fab[k];
    P[k] = [Math.max(0, Math.min(W - w, x)), Math.max(0, Math.min(H - h, y)), w, h]; }
  return P;
}
const nom = Object.fromEntries(SOB.map(x => [x[0], x[1]]));
/* ve: la pieza que se está mirando; las que se abren con tecla solo salen así */
export function pantalla(q, ap, ve) {
  const P = lugares(q), pc = (v, t) => (v / t * 100).toFixed(2) + '%';
  return '<div class="sbp' + (ve ? ' ve' : '') + '" id="sbP" role="img" aria-label="Cómo queda la pantalla: ' + (ap ? 'todo apagado' : SOB.filter(([k]) => estado(q, k)).map(x => x[1]).join(', ') || 'nada encendido') + '"><i class="hud"></i><i class="mm"></i>'
    + SOB.map(([k, , , t]) => { const e = ap ? '' : estado(q, k), [x, y, w, h] = P[k]; return '<span data-p="' + k + '" class="' + (e ? e === 't' ? 'tab' : 'si' : 'no') + (t === 'tecla' ? ' ven' : '') + (ve === k ? ' aqui' : '') + '" style="left:' + pc(x, W) + ';top:' + pc(y, H) + ';width:' + pc(w, W) + '"><img src="' + img(k) + '" alt="" style="opacity:' + (k[0] === 'v' || TAMP[k][1] > 120 ? (q.claro || 100) / 100 : 1) + '"></span>'; }).join('') + '</div>';
}
export const pieP = (q, ap, ve) => { if (!ve) return ap ? 'Las ventanas dentro del juego están apagadas.' : 'Así queda la pantalla. Lo más tenue sale solo mientras aprietan Tab.'; const e = ap ? '' : estado(q, ve); return nom[ve] + ': ' + (!e ? 'apagado' : ve[0] === 'v' ? 'se abre y se cierra con su tecla' : e === 't' ? 'sale mientras aprietan Tab' : ve === 'nivel' ? 'sale al subir de nivel' : 'siempre a la vista') + '.'; };
/* tecla(k) y panel(k, nombre, estado) son los controles de la página */
export const tarjetas = (q, ap, {tecla, panel, llave}) => '<div class="sbg">' + SOB.map(([k, n, x, t]) => { const e = estado(q, k); return '<article class="' + (e && !ap ? '' : 'no') + '" data-pz="' + k + '"><div class="pzi ' + k + '"><img src="' + img(k) + '" alt="" loading="lazy"></div><h4>' + n + '</h4><p>' + (t === 'tecla' ? 'Se abre y se cierra con su tecla' : x || {oro: 'Quién va ganando en cada línea', orden: 'Cuál subir en cada nivel'}[k] || '') + '</p>' + (t === 'panel' ? panel(k, n, e, VERP) : '<div class="pzc">' + (t === 'tecla' ? tecla(k) : '<span>' + (e ? 'Encendido' : 'Apagado') + '</span>') + llave(k, n, e) + '</div>') + '</article>'; }).join('') + '</div>';
