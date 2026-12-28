// Junta el programa en un solo archivo por página, para que llegue con un pedido y no con ochenta (con tantos a la vez, a veces no llegaba ninguno y la página no arrancaba).
// Se edita en js/*.js como siempre; esto rehace js/j-pagina.js, js/j-partida.js (el juego) y js/j-celular.js, que no se editan a mano.
// Uso: node herramientas/armar-junto.mjs          rehace los paquetes
//      node herramientas/armar-junto.mjs --mira   solo avisa si quedaron viejos (termina con error)
//      node herramientas/armar-junto.mjs --donde j-pagina.js:1234   de qué archivo es esa línea (para leer los avisos de fallos)
import fs from 'node:fs';
import vm from 'node:vm';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
if (!vm.SourceTextModule) process.exit(spawnSync(process.execPath, ['--experimental-vm-modules', '--expose-internals', '--no-warnings', fileURLToPath(import.meta.url), ...process.argv.slice(2)], {stdio: 'inherit'}).status);
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const PAG = {'app.js': 'j-pagina', 'sobre.js': 'j-partida', 'mando.js': 'j-celular'}, mira = process.argv.includes('--mira'), dd = process.argv.indexOf('--donde');
if (dd > 0) {
  const [f, n] = process.argv[dd + 1].split(':'), l = fs.readFileSync('js/' + f, 'utf8').split('\n').slice(0, +n), i = l.findLastIndex(x => x.startsWith('/*» '));
  console.log(i < 0 ? 'antes del primer archivo' : l[i].slice(4, -3).trim() + ', línea ' + (+n - i - 1)); process.exit(0);
}
const T = {}, lee = f => T[f] ??= fs.readFileSync('js/' + f, 'utf8').replace(/\r\n/g, '\n');
const IMP = /^import (?:(\* as \w+|\{[^}]*\}) from )?'\.\/([\w-]+\.js)(?:\?v=\w+)?';/gm, SALE = /^export (\{[^}]*\}) from '\.\/([\w-]+\.js)(?:\?v=\w+)?';/gm;
const dep = f => [...lee(f).matchAll(IMP), ...lee(f).matchAll(SALE)].map(m => m[2]);
const orden = r => { const o = [], e = {}, v = f => { if (e[f] === 2) return; if (e[f]) throw Error('ciclo en ' + f); e[f] = 1; dep(f).forEach(v); e[f] = 2; o.push(f); }; v(r); return o; };
/* lo que exporta cada archivo lo dice el propio motor de JavaScript, sin ejecutarlo; de paso comprueba que no falte ninguna pieza */
const mods = {}, mod = f => mods[f] ??= new vm.SourceTextModule(lee(f), {identifier: f}), deQ = s => s.replace(/^\.\//, '').replace(/\?.*/, '');
const exporta = {}; for (const r of [...Object.keys(PAG), 'muestra.js']) await mod(r).link(s => mod(deQ(s))); for (const [f, m] of Object.entries(mods)) exporta[f] = Reflect.ownKeys(m.namespace).filter(k => typeof k === 'string');
const pares = l => l.slice(1, -1).split(',').map(x => x.trim()).filter(Boolean).map(x => x.split(/\s+as\s+/)), M = f => '$m.' + f.slice(0, -3).replace(/-/g, '_');
function envuelve(f, raiz, hechos) {
  const mas = {}; let t = lee(f);
  t = t.replace(IMP, (_, q, d) => !q ? '' : q[0] === '*' ? 'const ' + q.slice(5) + ' = ' + M(d) + ';' : 'const {' + pares(q).map(([a, b]) => b ? a + ': ' + b : a).join(', ') + '} = ' + M(d) + ';');
  t = t.replace(SALE, (_, q, d) => { for (const [a, b] of pares(q)) mas[b || a] = M(d) + '.' + a; return ''; });
  t = t.replace(/^export ?(\{[^}]*\});/gm, (_, q) => { for (const [a, b] of pares(q)) mas[b || a] = a; return ''; }).replace(/^export (?=const |function|async function|class )/gm, '');
  /* lo que se pide solo a veces va aparte, y usa las piezas que ya están cargadas en vez de traer otra copia */
  t = t.replace(/import\('\.\/([\w-]+)\.js(\?v=\w+)'\)/g, (x, d, v) => { if (!dep(d + '.js').length) return x; const n = raiz + '-' + d + '.js', o = orden(d + '.js').filter(y => !hechos.includes(y)); sale['js/' + n] = CAB + 'export default $m => {\n' + o.map(y => envuelve(y, raiz, hechos)).join('') + 'return ' + M(d + '.js') + ';\n};\n'; return "import('./" + n + v + "').then(x => x.default($m))"; });
  if (/^\s*(?:import|export)\s*[{*\w]/m.test(t.replace(/^\s*import\(/gm, ''))) throw Error('quedó un import o export sin juntar en ' + f);
  return '/*» ' + f + ' */\n' + M(f) + ' = (() => { ' + t.replace(/\n*$/, '\n') + 'return {' + exporta[f].map(k => mas[k] && mas[k] !== k ? k + ': ' + mas[k] : k).join(', ') + '}; })();\n';
}
/* las notas del código no viajan: pesan cerca de una décima parte. Se quitan con el lector de JavaScript que trae Node, dejando cada línea en su sitio para --donde, y se comprueba que el programa quede igual */
const acorn = createRequire(import.meta.url)('internal/deps/acorn/acorn/dist/acorn'), arbol = (t, op) => acorn.parse(t, {ecmaVersion: 'latest', sourceType: 'module', ...op}), forma = t => JSON.stringify(arbol(t), (k, v) => k === 'start' || k === 'end' ? undefined : typeof v === 'bigint' ? v + 'n' : v instanceof RegExp ? String(v) : v);
function sinNotas(t) {
  const q = []; arbol(t, {onComment: q}); let s = '', de = 0; for (const c of q) { const x = t.slice(c.start, c.end); if (c.start === 0 || x.startsWith('/*» ')) continue; s += t.slice(de, c.start) + (c.type === 'Block' ? ' ' + '\n'.repeat(x.split('\n').length - 1) : ''); de = c.end; }
  s = s + t.slice(de); if (forma(s) !== forma(t)) throw Error('al quitar las notas cambió el programa'); return s;
}
const CAB = '// Generado por herramientas/armar-junto.mjs. No editar: los cambios van en los archivos sueltos de js/.\n', sale = {};
for (const [r, n] of Object.entries(PAG)) { const o = orden(r); sale['js/' + n + '.js'] = CAB + 'const $m = {};\n' + o.map(f => envuelve(f, n, o)).join(''); }
for (const f in sale) sale[f] = sinNotas(sale[f]);
let mal = 0;
for (const [f, t] of Object.entries(sale)) { new vm.SourceTextModule(t.replace(/import\(/g, 'void (')); const v = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '', ya = v === t; if (v && !v.startsWith(CAB)) throw Error(f + ' no lo hizo esta herramienta: no se toca'); if (mira) { if (!ya) { mal++; console.log('viejo: ' + f); } } else if (!ya) fs.writeFileSync(f, t); if (!mira) console.log(f, Math.round(t.length / 1024) + ' KB'); }
process.exit(mal ? 1 : 0);
