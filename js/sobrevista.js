// «Elegir qué se ve en el juego»: una pantalla de ejemplo con las piezas reales del overlay en su lugar, y una tarjeta con imagen para cada una. Lógica pura.
import {SOB, VERP, estado} from './sobreop.js?v=20261224s';
const W = 1920, H = 1080, img = k => 'img/sobre/' + k + '.webp';
/* ancho y alto de cada pieza en una pantalla de 1920 por 1080. Las imágenes salen del propio overlay, con la partida de ejemplo */
export const TAMP = {oro: [421, 563], obj: [421, 274], orden: [579, 218], build: [585, 325], ritmo: [369, 380], una: [358, 137], vj: [1536, 880], vb: [1536, 880], vo: [1365, 584], cs: [193, 55], nivel: [476, 251], mapa: [148, 108], mu: [358, 248], fin: [412, 322], ao: [299, 106], ar: [585, 106], ad: [395, 106], av: [426, 106], vm: [488, 106]};
/* el mismo lugar que les da js/sobre.js, o el que la persona les haya puesto */
export function lugares(q) {
  const z = q.z || 1, t = k => TAMP[k].map(v => v * (/^(mapa|cs|nivel|vm|a[ordv])$/.test(k) ? k === 'mapa' ? 1 : z : z * (q.tam?.[k[0] === 'v' ? 'ven' : k] || 1))), hay = k => estado(q, k), P = {};
  const [ow, oh] = t('oro'), [dw, dh] = t('orden'), [bw, bh] = t('build'), ab = Math.min(H * .68, H * .86 - Math.max(dh, bh)), d0 = hay('orden') ? dw : 0, iz = Math.max(hay('oro') ? W * .008 + ow + 8 : 0, (W - d0 - (hay('build') ? bw : 0) - 8) / 2);
  const fab = {oro: [W * .008, H * .05], obj: [W * .008, H * .05 + (hay('oro') ? oh : 0) + 8], orden: [iz, ab], build: [iz + d0 + 8, ab], ritmo: [W * .992 - t('ritmo')[0], H * .15], una: [(W - t('una')[0]) / 2, H * .012]};
  for (const k in TAMP) { let [w, h] = t(k); if (k[0] === 'v' && k !== 'vm') { const f = Math.min(1, (W - 16) / w, (H - 40) / h); w *= f; h *= f; }
    const p = q.pos?.[k], cen = c => [c[0] * W - w / 2, c[1] * H - h / 2], [x, y] = /^(a[ordv]|vm)$/.test(k) ? cen(q.avi || [.5, .26]) : k === 'mu' ? p ? [p[0] * W, p[1] * H] : [W * .992 - w, H * .15] : k === 'fin' ? p ? [p[0] * W, p[1] * H] : [(W - w) / 2, H * .16] : k === 'nivel' ? [W / 2 - .0604 * H * 1.25 - w / 2, H * (1 - .115 - .026) - h] : k[0] === 'v' ? [(W - w) / 2, 32] : k === 'mapa' ? [1760, 909] : k === 'cs' ? (c => [c[0] * W - w / 2, c[1] * H - h / 2])(q.cs || [1 - 119 / W, .095]) : p ? [p[0] * W, p[1] * H] : fab[k];
    P[k] = [Math.max(0, Math.min(W - w, x)), Math.max(0, Math.min(H - h, y)), w, h]; }
  return P;
}
/* lo que no está siempre: se enseña solo al mirar su tarjeta */
const RATO = /^(v.|mu|fin|a[ordv])$/, CUANDO = {mu: 'sale al morir y se quita al volver', fin: 'sale al terminar la partida', ao: 'sale unos segundos, una vez por objeto', ar: 'sale unos segundos, una vez por rival', ad: 'sale unos segundos', av: 'sale unos segundos, como mucho cada seis minutos', vm: 'se enciende y se apaga con su tecla'};
const nom = Object.fromEntries(SOB.map(x => [x[0], x[1]]));
/* ve: la pieza que se está mirando; las que se abren con tecla solo salen así */
export function pantalla(q, ap, ve) {
  const P = lugares(q), pc = (v, t) => (v / t * 100).toFixed(2) + '%';
  return '<div class="sbp' + (ve ? ' ve' : '') + '" id="sbP" role="img" aria-label="Cómo queda la pantalla: ' + (ap ? 'todo apagado' : SOB.filter(([k]) => estado(q, k)).map(x => x[1]).join(', ') || 'nada encendido') + '"><i class="hud"></i><i class="mm"></i>'
    + SOB.map(([k, , , t]) => { const e = ap ? '' : estado(q, k), [x, y, w, h] = P[k]; return '<span data-p="' + k + '" class="' + (e ? e === 't' ? 'tab' : 'si' : 'no') + (RATO.test(k) ? ' ven' : '') + (ve === k ? ' aqui' : '') + '" style="left:' + pc(x, W) + ';top:' + pc(y, H) + ';width:' + pc(w, W) + '"><img src="' + img(k) + '" alt="" style="opacity:' + (k[0] === 'v' || TAMP[k][1] > 120 ? (q.claro || 100) / 100 : 1) + '"></span>'; }).join('') + '</div>';
}
export const pieP = (q, ap, ve) => { if (!ve) return ap ? 'Las ventanas dentro del juego están apagadas.' : 'Así queda la pantalla. Lo más tenue sale solo mientras aprietan Tab.'; const e = ap ? '' : estado(q, ve); return nom[ve] + ': ' + (!e ? 'apagado' : CUANDO[ve] ? CUANDO[ve] : ve[0] === 'v' ? 'se abre y se cierra con su tecla' : e === 't' ? 'sale mientras aprietan Tab' : ve === 'nivel' ? 'sale al subir de nivel' : 'siempre a la vista') + '.'; };
/* tecla(k) y panel(k, nombre, estado) son los controles de la página */
export const tarjetas = (q, ap, {tecla, panel, llave}) => '<div class="sbg">' + SOB.map(([k, n, x, t]) => { const e = estado(q, k); return '<article class="' + (e && !ap ? '' : 'no') + '" data-pz="' + k + '"><div class="pzi pz-' + k + '"><img src="' + img(k) + '" alt="" loading="lazy"></div><h4>' + n + '</h4><p>' + (t === 'tecla' && !x ? 'Se abre y se cierra con su tecla' : x || {oro: 'Quién va ganando en cada línea', orden: 'Cuál subir en cada nivel'}[k] || '') + '</p>' + (t === 'panel' ? panel(k, n, e, VERP) : '<div class="pzc">' + (t === 'tecla' ? tecla(k) : '<span>' + (e ? 'Encendido' : 'Apagado') + '</span>') + llave(k, n, e) + '</div>') + '</article>'; }).join('') + '</div>';
