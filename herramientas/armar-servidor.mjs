// Une js/pesos.js, notas.js, partidas.js, riot.js, pl.js, plantel.js y maestria.js con servidor/fuente.js en servidor/worker.js, un solo archivo sin dependencias.
import {readFileSync, writeFileSync} from 'node:fs';
const lee = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8').replace(/\r/g, '');
const usa = {notas: ['pesos'], partidas: [], riot: ['notas'], pesos: [], pl: [], plantel: [], maestria: []}, pieza = m => {
  const t = lee(`js/${m}.js`), sale = [...t.matchAll(/^export (?:async )?(?:const|let|function\*?|class) (\w+)/gm)].map(x => x[1]);
  if (/^export (?!(async )?(const|let|function|class) )/m.test(t)) throw Error('exportación no prevista en ' + m);
  return `const {${sale.join(', ')}} = (() => {\n${t.replace(/^import .*$/gm, '').replace(/^export /gm, '')}\nreturn {${sale.join(', ')}};\n})();\n`;
};
const pas = JSON.parse(lee('datos/builds.json')).pas, N = Object.fromEntries(Object.entries(pas).map(([n, x]) => [x[2].toLowerCase(), n]));
writeFileSync(new URL('../servidor/worker.js', import.meta.url), '// Generado por herramientas/armar-servidor.mjs. No editar: los cambios van en servidor/fuente.js y js/.\n' + ['pesos', 'notas', 'partidas', 'riot', 'pl', 'plantel', 'maestria'].map(pieza).join('') + 'const NOMBRES = ' + JSON.stringify(N) + ';\n' + lee('servidor/quinteto.js') + lee('servidor/enlace.js') + lee('servidor/fuente.js'));
