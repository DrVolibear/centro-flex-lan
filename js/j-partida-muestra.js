// Generado por herramientas/armar-junto.mjs. No editar: los cambios van en los archivos sueltos de js/.
export default $m => {
/*» muestra.js */
$m.muestra = (() => { // La muestra de un estilo: la animación de subir de nivel y un aviso, tal como salen en la partida, con su sonido. Se usa en Ajustes de la página y en Ajustes de la ventana del juego.
const {nivel, aviso} = $m.laminas;
const {foto} = $m.lienzo;
const AN = 640, AL = 330, VER = {Q: 'Sube la Q', R: 'Sube la R', a: 'Aviso del dragón'};
let turno = 0;
const para = () => { turno++; };
/* un pedazo de terreno y los botones de LoL, para ver la animación en su sitio */
function suelo(g, s, im) {
  g.fillStyle = '#1d3a30'; g.fillRect(0, 0, AN * s, AL * s); for (const [x, y, r, c] of [[90, 60, 190, '#24483a'], [560, 250, 230, '#17302a'], [330, 40, 150, '#2b5140'], [600, 30, 120, '#1f4a55'], [70, 300, 150, '#4a4636']]) { const q = g.createRadialGradient(x * s, y * s, 0, x * s, y * s, r * s); q.addColorStop(0, c); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(0, 0, AN * s, AL * s); }
  g.fillStyle = '#0b1115'; g.fillRect(204 * s, 276 * s, 232 * s, 54 * s); g.strokeStyle = '#6d5a33'; g.lineWidth = 1.5 * s; g.strokeRect(204 * s, 276 * s, 232 * s, 60 * s);
  im.forEach((m, i) => { const x = (239 + i * 54 - 23) * s, y = 282 * s, l = 46 * s; g.fillStyle = '#1c2730'; g.fillRect(x, y, l, l); if (m) { g.globalAlpha = .75; g.drawImage(m, x, y, l, l); g.globalAlpha = 1; } });
  g.font = `800 ${24 * s}px "Segoe UI",Arial,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; im.forEach((_, i) => { const x = (239 + i * 54) * s, y = 254 * s; g.fillStyle = '#c9973c'; g.fillRect(x - 15 * s, y - 15 * s, 30 * s, 30 * s); g.fillStyle = '#2b1c06'; g.fillText('+', x, y); }); g.textBaseline = 'alphabetic';
}
/* e: estilo; k: 'Q', 'R' (la grande) o 'a' (aviso); hab(q): {nom, img}; suena(): su sonido, junto con el primer cuadro. Termina cuando ya se vio completa */
async function muestra(caja, {e, k, fa = 1, anima = true, hab, suena}) {
  const n = ++turno, c = caja.querySelector('canvas'), s = Math.max(.6, Math.min(2, (caja.clientWidth || AN) * devicePixelRatio / AN)); c.width = AN * s; c.height = AL * s; c.setAttribute('role', 'img'); c.setAttribute('aria-label', VER[k]);
  const im = await Promise.all([...'QWER'].map(q => foto(hab(q).img))), f = new OffscreenCanvas(c.width, c.height), g = c.getContext('2d'); suelo(f.getContext('2d'), s, im); if (n !== turno) return false; g.drawImage(f, 0, 0);
  const d = await (k === 'a' ? aviso({l: [{t: 'El Dragón sale en 0:30', s: 'Pongan visión en el río', ico: {u: new URL('../img/objetivos.webp', import.meta.url).href, x: 0}, nuevo: true}], c: [AN * s / 2, 62 * s], z: 1.05 * s, anima, e, fa}) : nivel({q: k, ...hab(k), b: {x: 320 * s, y: 254 * s, p: 54 * s}, z: (e === 'R' && k === 'R' ? .72 : .84) * s, anima, e, fa, esp: k === 'R'}));
  const l = await Promise.all(d.q.map(async t => createImageBitmap(await (await fetch('data:image/png;base64,' + t)).blob()))); if (n !== turno) return false; suena?.();
  await new Promise(ok => { const t0 = performance.now(); let y = -1; const paso = () => { if (n !== turno) return ok(); const i = Math.min(l.length - 1, (performance.now() - t0) / (d.ms || 31) | 0); if (i !== y) { y = i; g.drawImage(f, 0, 0); g.drawImage(l[i], d.x, d.y); } if (i < l.length - 1) requestAnimationFrame(paso); else setTimeout(ok, 1500); }; paso(); });
  l.forEach(b => b.close()); return n === turno;
}
return {muestra, para}; })();
return $m.muestra;
};
