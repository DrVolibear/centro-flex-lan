// Avisa desde el principio qué archivos del programa hacen falta, para que bajen todos a la vez y no en cadena.
// Uso: node herramientas/armar-carga.mjs   (rehace la línea «carga» de index.html; se corre antes de publicar)
import fs from 'node:fs';
const v = fs.readFileSync('index.html', 'utf8'), ya = new Set(), fila = ['app.js'];
while (fila.length) {
  const f = fila.shift(); if (ya.has(f)) continue; ya.add(f);
  for (const m of fs.readFileSync('js/' + f, 'utf8').matchAll(/^\s*(?:import|export)\s[^'"()]*?['"]\.\/([\w-]+\.js)(\?v=\w+)?['"]/gm)) fila.push(m[1]);
}
const ver = v.match(/js\/app\.js(\?v=\w+)/)[1];
const li = '<!--carga-->' + [...ya].map(f => '<link rel="modulepreload" fetchpriority="low" href="js/' + f + ver + '">').join('') + '<!--/carga-->';
const n = /<!--carga-->.*?<!--\/carga-->/s.test(v) ? v.replace(/<!--carga-->.*?<!--\/carga-->/s, li) : v.replace('</head>', li + '\n</head>');
if (n !== v) fs.writeFileSync('index.html', n);
console.log(ya.size + ' archivos en la lista');
