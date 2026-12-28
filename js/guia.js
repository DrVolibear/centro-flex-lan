// Guía de tres pasos para quien entra por primera vez. Se marca sola y desaparece al completarla o al cerrarla.
const lee = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, pon = v => { try { localStorage.setItem('flex-guia', JSON.stringify(v)); } catch {} };
const SI = '<svg class="ni" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
export const PASOS = [['Entra con tu Riot ID', 'Sin correo ni contraseña. Sin invitación, mira antes las builds y el tier list.', '#cuenta', 'Entrar'],
  ['Mira qué mejorar', 'Tu perfil dice tu error principal, revisa cada partida y mira si estás mejorando.', '#yo', 'Ver mi perfil'],
  ['Crea o abre tu equipo', 'Draft, baneos y review con quienes juegas. Es opcional.', '#equipos', 'Ver equipos']];
/* g = {b: pasos hechos, fin}. dentro: ya entró. Quien ya usaba la página no la ve */
export function sigue(g, dentro, sec, conocida) {
  if (!g) g = {b: [0, 0, 0], fin: dentro || conocida ? 1 : 0}; if (g.fin) return g;
  const b = [...g.b]; b[0] = dentro ? 1 : 0; if (dentro && sec === 'yo') b[1] = 1; if (dentro && ['equipos', 'equipo', 'inicio'].includes(sec)) b[2] = 1;
  return {b, fin: b.every(Boolean) ? 1 : 0};
}
export function guia(e, sec, dentro, conocida) {
  const antes = lee('flex-guia'), g = sigue(antes, dentro, sec, conocida); if (JSON.stringify(g) !== JSON.stringify(antes)) pon(g);
  e.hidden = !!g.fin || !['portada', 'yo', 'buscar', 'cuenta', 'equipos', 'equipo', 'inicio', 'perfil'].includes(sec); if (e.hidden) return;
  const k = g.b.indexOf(0);
  e.innerHTML = '<h2>Tres pasos para empezar</h2><button type="button" class="chi" id="guix">No mostrar más</button><ol>' + PASOS.map(([t, x, h, a], i) => '<li class="' + (g.b[i] ? 'gya' : i === k ? 'gva' : '') + '"><i aria-hidden="true">' + (g.b[i] ? SI : i + 1) + '</i><div><b>' + t + (g.b[i] ? '<span class="vh">, listo</span>' : '') + '</b>' + (g.b[i] ? '' : '<small>' + x + '</small>') + (i === k ? '<a class="btn main" href="' + h + '">' + a + '</a>' : '') + '</div></li>').join('') + '</ol>';
}
export const cierraGuia = e => { pon({...(lee('flex-guia') || {b: [0, 0, 0]}), fin: 1}); e.hidden = true; };
