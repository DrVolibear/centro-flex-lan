// Draft en vivo: con el equipo completo o solo/Flex con otra gente. Sale de con quién se buscó la partida, que lo dice la app. Lógica pura.
/* la línea de quien no es del equipo: se le ve el campeón, pero no se le sugiere con récords que no tenemos */
export const AJENO = '-';
export const esSolo = pl => pl.includes(AJENO);
/* una alineación que sirve en vivo: cinco líneas, sin repetir a nadie del equipo */
export const okVivo = (pl, ids) => { if (typeof pl !== 'string' || pl.length !== 5) return false; const l = [...pl].filter(p => p !== AJENO); return l.every(p => ids.includes(p)) && new Set(l).size === l.length; };
/* cada quien en la línea que le tocó; sin línea asignada, en la suya de siempre que quede libre */
function ubica(l, main, base) {
  const pl = Array(5).fill(AJENO), sin = [];
  for (const {p, r} of l) if (r >= 0 && pl[r] === AJENO) pl[r] = p; else sin.push(p);
  for (const p of sin) { const b = base ? [...base].indexOf(p) : -1, r = [b, ...(main(p) || []), 0, 1, 2, 3, 4].find(r => r >= 0 && pl[r] === AJENO); if (r !== undefined) pl[r] = p; }
  return pl.join('');
}
/* solo la persona, en su línea */
export const deUno = (yo, r, main) => ubica(yo ? [{p: yo, r}] : [], main);
/* g: [{n, r, yo}] de la app; letra(n): quién del equipo es esa cuenta. Devuelve {pl, eq, con}, o null si no se sabe */
export function deGrupo(g, {letra, linea, yo, yoR, main, base, cola}) {
  if (!Array.isArray(g) || !g.length) return cola === 420 ? {pl: deUno(yo, yoR, main), eq: false, con: []} : null;
  const l = [];
  // la propia persona siempre cuenta, aunque juegue con una cuenta que no está anotada
  for (const x of [...g].sort((a, b) => !!b.yo - !!a.yo)) { const p = letra(x.n) || (x.yo ? yo : ''), r = x.yo && yoR >= 0 ? yoR : linea(x.r); if (p && !l.some(y => y.p === p)) l.push({p, r, yo: !!x.yo}); }
  const eq = l.length === 5; return {pl: ubica(l, main, eq ? base : ''), eq, con: l.filter(x => !x.yo).map(x => x.p), n: g.length};
}
