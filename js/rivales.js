// Rivales a la vista en la selección (Clasificatorias de 5): nombre, rango y sus campeones más jugados. Solo cuando LoL enseña sus nombres; la app no pasa los ocultos.
// Todo queda en memoria y se borra al terminar la selección: ni se guarda ni se manda a nuestro servidor.
import {traer} from './traer.js?v=20261228k';
import {emblema, pic, ALL} from './campeones.js?v=20261228k';
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), cp = v => v >= 55 ? 'b' : v < 47 ? 'm' : '';
/* jugador(n, t, que): lo que contesta la app; cambio(): volver a pintar */
export function rivales({jugador, cambio}) {
  let id = '', L = [], F = {};
  const pide = p => { const k = p.n + '#' + p.t; if (F[k]) return; const f = F[k] = {st: 'va'}; traer(f, p, {jugador, partes: true, cambio, vale: () => F[k] === f}); };
  return {
    /* j: la lectura de la selección; nombre(c): número de LoL a campeón. Devuelve si algo cambió */
    lee(j, nombre) {
      const l = j?.estado === 'seleccion' && !j.banca ? (j.riv || []).filter(p => p.n && p.t).map(p => ({n: p.n, t: p.t, c: nombre(p.c) || ''})) : [];
      if (!l.length) { if (!L.length) return false; L = []; F = {}; id = ''; return true; }
      if (j.id !== id) { id = j.id; F = {}; } const cam = JSON.stringify(l) !== JSON.stringify(L); L = l; l.forEach(pide); return cam;
    },
    html(cola) {
      return L.length ? '<ul>' + L.map(p => {
        const f = F[p.n + '#' + p.t] || {st: 'va'}, y = f.pf, g = y && (cola === 420 ? y.solo || y.flex : y.flex || y.solo), otra = g && (cola === 420 ? !y.solo : !y.flex), t = g ? g.w + g.l : 0;
        const ch = [...(y?.ch || [])].filter(c => c.n > 0 && ALL.includes(c.c)).sort((a, b) => b.n - a.n), l = ch.slice(0, 3), suyo = p.c && ch.find(c => c.c === p.c); if (suyo && !l.includes(suyo)) l[Math.min(2, l.length)] = suyo;
        const r = f.ul || [], gan = r.filter(q => q.w).length;
        return '<li><div class="rq1">' + (y ? emblema(g?.k, 34) : '<i class="rqv"></i>') + '<span><b title="' + esc(p.n + '#' + p.t) + '">' + esc(p.n) + '</b><small>' + (f.st === 'va' ? 'Buscando sus partidas…' : f.st === 'no' ? 'Sin partidas públicas en OP.GG' : f.st === 'mal' ? 'OP.GG no respondió' : g ? esc(g.t + (g.d ? ' ' + g.d : '')) + (otra ? cola === 420 ? ' en Flex' : ' en SoloQ' : '') + (t ? ', gana ' + Math.round(g.w / t * 100) + '%' : '') : 'Sin rango') + '</small></span></div>'
          + (l.length ? '<div class="rqc">' + l.map(c => { const v = Math.round(c.w / c.n * 100); return '<span class="' + (c.c === p.c ? 'on' : '') + '" title="' + esc(c.c) + ': ' + c.n + (c.n === 1 ? ' partida' : ' partidas') + ', gana ' + v + '%">' + pic(c.c, 30) + '<span><b>' + c.n + '</b><small class="' + (c.n >= 10 ? cp(v) : '') + '">' + v + '%</small></span></span>'; }).join('') + '</div>' : '')
          + (p.c && y && !suyo ? '<p>' + esc(p.c) + ' no está entre sus más jugados</p>' : '') + (r.length >= 5 ? '<p>Últimas ' + r.length + ': ganó ' + gan + '</p>' : '') + '</li>';
      }).join('') + '</ul><p class="note">LoL enseña sus nombres en esta cola. Cada campeón lleva sus partidas y victorias, según OP.GG.</p>' : '';
    }
  };
}
