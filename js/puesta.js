// La build que se puso en LoL, para que dentro de la partida salga esa misma y no otra calculada aparte. Se guarda solo en esta PC.
/* una por campeón y línea (caos aparte), las 10 más nuevas */
let txt = null, ult = {}; // se lee varias veces por segundo: solo se vuelve a armar si cambió
const lee = () => { try { const t = localStorage.getItem('flex-puesta'); if (t !== txt) { const g = JSON.parse(t); txt = t; ult = g && typeof g === 'object' && !Array.isArray(g) ? g : {}; } } catch { ult = {}; } return {...ult}; }, sitio = p => p.c + '/' + (p.caos === 'arena' ? 'arena' : p.caos ? 'caos' : p.r);
const guarda = g => { try { localStorage.setItem('flex-puesta', JSON.stringify(Object.fromEntries(Object.entries(g).sort((a, b) => b[1].at - a[1].at).slice(0, 10)))); } catch {} };
export const olvida = () => { try { localStorage.removeItem('flex-puesta'); } catch {} };
/* p = lo que se mandó, q = lo que LoL aceptó. Los objetos dicen cuál es la build; si solo cambiaron runas o hechizos, se cambian en la que ya estaba */
export function anotaP(p, q, ahora = Date.now()) {
  if (!p) return; const g = lee(), k = sitio(p), a = g[k];
  if (q.includes('objetos')) g[k] = {...p, at: ahora}; else if (a?.x && p.x) g[k] = {...a, x: {...a.x, ...(q.includes('runas') && p.x.ru ? {ru: p.x.ru} : {}), ...(q.includes('hechizos') && p.x.sp ? {sp: p.x.sp} : {})}}; else return;
  guarda(g);
}
/* la de este campeón en esta línea, de los últimos doce días; si LoL no dice la línea o se jugó otra, la última puesta en estas tres horas */
export function puesta({c, r, caos}, ahora = Date.now()) {
  const g = lee(), sirve = p => p?.c === c && ahora - p.at < 10368e5 && Array.isArray(p.z?.ruta) && p.z.ruta.length > 0, a = g[sitio({c, r, caos})]; if (sirve(a)) return a; if (caos || r === 5) return null;
  return Object.values(g).filter(p => sirve(p) && !p.caos && p.r !== 5 && ahora - p.at < 108e5).sort((a, b) => b.at - a.at)[0] || null;
}
export const ordenP = z => { const f = [...z.ruta]; f.splice(1, 0, z.bota?.[0] || z.botas || 0); return f.filter(Boolean); };
