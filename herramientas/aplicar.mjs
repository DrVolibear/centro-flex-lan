// Une los documentos nuevos de OP.GG y U.GG a datos/datos.json.
// Uso: node herramientas/aplicar.mjs <carpeta>   Cada archivo se llama <colección>.<id>.json
import {readFileSync, writeFileSync, readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const CAMPOS = {stats: ['at', 'r'], matches: ['q', 'w', 'd', 'l', 'e'], solo: ['at', 'ac', 'c', 'v'], dias: ['p', 'at', 'g'], reports: ['at', 't'], detalle: ['t', 'w', 'o', 'g', 'a', 'b', 'c', 'ev'], tier: ['at', 'p', 'r']};
const destino = fileURLToPath(new URL('../datos/datos.json', import.meta.url));
const datos = JSON.parse(readFileSync(destino, 'utf8')), carpeta = process.argv[2], errores = [];
let n = 0;

for (const f of readdirSync(carpeta).filter(x => x.endsWith('.json'))) {
  const [, col, id] = f.match(/^([a-z]+)\.([\w-]+)\.json$/) || [];
  if (!CAMPOS[col]) { errores.push(`${f}: nombre no válido`); continue; }
  let doc;
  try { doc = JSON.parse(readFileSync(`${carpeta}/${f}`, 'utf8')); } catch (e) { errores.push(`${f}: ${e.message}`); continue; }
  const falta = CAMPOS[col].filter(k => !(k in doc)), antes = datos[col]?.[id];
  if (falta.length) { errores.push(`${f}: falta ${falta.join(', ')}`); continue; }
  if (col === 'matches' && (doc.l.length !== 5 || doc.e.length !== 5)) { errores.push(`${f}: no tiene 5 contra 5`); continue; }
  if (col === 'detalle' && (doc.a.length !== 5 || doc.b.length !== 5 || [...doc.a, ...doc.b].some(x => x.split('|').length !== 13))) { errores.push(`${f}: el detalle no está completo`); continue; }
  // La tabla de U.GG carga por partes: si no se bajó hasta el final, una línea viene corta
  const filas = x => x.split('|').length;
  if (col === 'tier' && (doc.r.length !== 5 || doc.r.some((x, i) => filas(x) < Math.max(25, antes ? filas(antes.r[i]) * 0.6 : 0)))) { errores.push(`${f}: alguna línea vino incompleta`); continue; }
  // Una tabla mucho más corta que la guardada suele ser una lectura fallida
  const largo = {stats: 'r', solo: 'c'}[col];
  if (largo && antes && doc[largo].length < antes[largo].length * 0.6) { errores.push(`${f}: trae muchos menos campeones que lo guardado`); continue; }
  (datos[col] ??= {})[id] = col === 'stats' ? {...antes, ...doc} : doc;
  n++;
}
if (errores.length) { console.error('No se cambió nada:\n' + errores.join('\n')); process.exit(1); }
const texto = '{\n' + Object.entries(datos).map(([c, o]) => `"${c}":{\n` + Object.entries(o).map(([i, d]) => `${JSON.stringify(i)}:${JSON.stringify(d)}`).join(',\n') + '\n}').join(',\n') + '\n}\n';
JSON.parse(texto);
writeFileSync(destino, texto);
console.log(`${n} documentos aplicados`);
