// Recibe lo leído en el navegador y lo guarda como <colección>.<id>.json en una carpeta, sin copiarlo a mano.
// Uso: node herramientas/recibir.mjs <carpeta>   (se apaga solo a los 20 minutos)
// En la página leída: location.href = 'http://127.0.0.1:8766/#' + encodeURIComponent(JSON.stringify({detalle: {...}, tier: {...}}))
import {createServer} from 'node:http';
import {mkdirSync, writeFileSync} from 'node:fs';

const carpeta = process.argv[2], puerto = 8766, origen = `http://127.0.0.1:${puerto}`;
mkdirSync(carpeta, {recursive: true});
const pagina = `<!doctype html><meta charset=utf-8><title>Recibir</title><p id=r>Sin datos</p><script>
const h=location.hash.slice(1);history.replaceState(null,'','/');if(h)fetch('/',{method:'POST',body:decodeURIComponent(h)}).then(r=>r.text()).then(t=>r.textContent=t,e=>r.textContent='Error: '+e)</script>`;

createServer((q, s) => {
  if (q.headers.host !== `127.0.0.1:${puerto}`) return s.writeHead(403).end();
  if (q.method !== 'POST') return s.writeHead(200, {'content-type': 'text/html; charset=utf-8'}).end(pagina);
  if (q.headers.origin !== origen) return s.writeHead(403).end();
  const partes = [];
  q.on('data', x => partes.push(x)).on('end', () => {
    try {
      const j = JSON.parse(Buffer.concat(partes)), hechos = [];
      for (const col of ['detalle', 'tier']) for (const [id, doc] of Object.entries(j[col] || {})) {
        if (!/^\w+$/.test(id)) throw Error('id no válido');
        writeFileSync(`${carpeta}/${col}.${id}.json`, JSON.stringify(doc)); hechos.push(`${col}.${id}`);
      }
      s.end('Guardados: ' + hechos.length);
    } catch (e) { s.writeHead(400).end('Error: ' + e.message); }
  });
}).listen(puerto, '127.0.0.1', () => console.log('Listo en ' + origen));
setTimeout(() => process.exit(0), 20 * 60e3);
