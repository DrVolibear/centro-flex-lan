// Quién va en cada línea de tu equipo durante la selección, con el nombre que LoL enseña, y sus campeones más jugados para poder sugerirle. A quien LoL esconde (SoloQ) no se le busca.
// Todo queda en memoria y se borra cuando termina la partida: ni se guarda ni se manda a nuestro servidor.
import {traer} from './traer.js?v=20261227w';
const EN = ['ChampSelect', 'GameStart', 'InProgress', 'Reconnect'];
/* jugador(n, t, que): lo que contesta la app; cambio(): volver a pintar; partes(): si la app sabe buscar a los compañeros (5.6) */
export function aliados({jugador, cambio, partes = () => false}) {
  let id = '', L = [null, null, null, null, null], k = '', F = {};
  const borra = () => { if (!id) return false; id = k = ''; L = [null, null, null, null, null]; F = {}; return true; };
  const pide = p => { const q = p.n + '#' + p.t; if (F[q]) return; const f = F[q] = {st: 'va'}; traer(f, p, {jugador, partes: true, solo: true, cambio, vale: () => F[q] === f}); };
  return {
    /* j: la lectura de LoL; linea(r): línea de LoL a número; conocido(n): si ya es del equipo y tenemos sus récords. Devuelve si cambió algún nombre */
    lee(j, linea, conocido) {
      if (j?.estado !== 'seleccion') return !j || EN.includes(j.flujo) ? false : borra();
      if (j.banca) return borra();
      if (j.id !== id) { borra(); id = j.id; }
      const l = [null, null, null, null, null], pon = (r, n, t, yo) => { if (r >= 0 && n && !l[r]) l[r] = {n, t: t || '', yo: !!yo}; };
      for (const x of j.nos || []) pon(linea(x.r), x.n, x.t, x.yo);
      // con la app 5.5 o anterior solo vienen los del grupo, como «nombre#etiqueta»
      for (const x of j.grupo || []) { const i = String(x.n || '').lastIndexOf('#'); if (i > 0) pon(linea(x.r), x.n.slice(0, i), x.n.slice(i + 1), x.yo); }
      const q = JSON.stringify(l), cam = q !== k; k = q; L = l;
      if (cam && partes()) for (const p of l) if (p?.t && !conocido(p.n + '#' + p.t)) pide(p);
      return cam;
    },
    /* quien va en la línea r: {n, t, yo, ch: [{c, n, w}] o null, va: si se está buscando}, o null si LoL no lo enseña */
    de(r) { const p = L[r]; if (!p) return null; const f = F[p.n + '#' + p.t], ch = f?.pf?.ch?.filter(c => c.n > 0) || []; return {...p, ch: ch.reduce((a, c) => a + c.n, 0) >= 10 ? ch : null, va: f?.st === 'va'}; },
    yo: () => L.findIndex(p => p?.yo)
  };
}
