// La ventana «Jugadores y cuentas»: agregar, quitar o recuperar jugadores, sus líneas y sus cuentas.
import {TOPES_P, cuentaDe, mismaC, letra, falta} from './plantel.js?v=20261224u';
const esc = t => String(t).replace(/[&<>"']/g, m => '&#' + m.charCodeAt(0) + ';'), R = ['Top', 'Jungla', 'Mid', 'ADC', 'Soporte'], $ = i => document.getElementById(i);
let L = [], op = {}, aviso = '', donde = '', sucio = false, seguro = '';
/* op: {iconos, estado(cuenta) → 'si'|'no'|'', guardar(lista) → promesa} */
export function abrirPlantel(lista, o) { L = structuredClone(lista); op = o; aviso = donde = seguro = ''; sucio = false; pinta(); $('plq').showModal(); $('plT').focus(); }
const de = p => L.find(x => x.p === p);
const EST = {si: ['ok', 'Riot ya la lee'], no: ['mal', 'No existe en LAN: revisen cómo está escrita'], '': ['', 'Se empieza a leer unos minutos después de guardar']};
function pinta(foco) {
  const a = L.filter(x => x.on), f = L.filter(x => !x.on);
  $('plL').innerHTML = a.map(x => '<section class="plj" data-p="' + x.p + '"><div class="pl1"><label>Nombre<input id="pn-' + x.p + '" data-pn="' + x.p + '" maxlength="20" autocomplete="off" value="' + esc(x.n) + '"></label><div><span class="ple">Líneas, la principal primero</span><div class="plr" role="group" aria-label="Líneas de ' + esc(x.n) + '">'
    + R.map((n, r) => { const i = x.r.indexOf(r); return '<button type="button" id="pr-' + x.p + r + '" data-pr="' + x.p + r + '" aria-pressed="' + (i >= 0) + '" aria-label="' + n + '" title="' + n + '">' + op.iconos[r] + (i >= 0 && x.r.length > 1 ? '<i>' + (i + 1) + '</i>' : '') + '</button>'; }).join('') + '</div></div>'
    + (a.length > TOPES_P.min ? '<button type="button" class="plx" id="px-' + x.p + '" data-px="' + x.p + '">' + (seguro === x.p ? 'Sí, quitar' : 'Quitar') + '</button>' : '') + '</div>'
    + '<div class="plc"><span class="ple">Cuentas de LoL</span>' + x.c.map((c, i) => { const [k, t] = EST[op.estado(c)]; return '<span class="cta ' + k + '" title="' + t + '"><b>' + esc(c.split('#')[0]) + '</b>#' + esc(c.split('#')[1]) + (k === 'mal' ? ' <small>No existe en LAN</small>' : '') + '<button type="button" id="pc-' + x.p + i + '" data-pc="' + x.p + i + '" aria-label="Quitar la cuenta ' + esc(c) + '">×</button></span>'; }).join('')
    + (x.c.length < TOPES_P.cuentas ? '<span class="pla"><input id="pi-' + x.p + '" data-pi="' + x.p + '" maxlength="22" autocomplete="off" placeholder="Nombre#LAN" aria-label="Cuenta nueva de ' + esc(x.n) + '"><button type="button" id="pa-' + x.p + '" data-pa="' + x.p + '">Agregar cuenta</button></span>' : '') + '</div>'
    + (donde === x.p && aviso ? '<p class="plm" role="alert">' + esc(aviso) + '</p>' : '') + '</section>').join('');
  $('plF').innerHTML = f.length ? '<h4>Fuera del equipo</h4><p class="note">Sus partidas y composiciones no se borran: vuelven al ponerlo otra vez.</p><div class="row">' + f.map(x => '<button type="button" id="pv-' + x.p + '" data-pv="' + x.p + '">Volver a poner a ' + esc(x.n) + '</button>').join('') + '</div>' : '';
  $('plN').hidden = a.length >= TOPES_P.max || !letra(L); $('plM').textContent = donde ? '' : aviso; $('plS').disabled = !sucio;
  if (foco) $(foco)?.focus({preventScroll: true});
}
const di = (p, t, foco) => { donde = p; aviso = t; pinta(foco); };
function agrega(p) {
  const i = $('pi-' + p), t = i.value, c = cuentaDe(t); if (!t.trim()) return true;
  const otra = c && L.find(x => x.on && x.c.some(y => mismaC(y, c)));
  if (!c || otra) { di(p, !c ? 'Escriban la cuenta completa, con su etiqueta: Nombre#LAN.' : otra.p === p ? 'Esa cuenta ya está.' : 'Esa cuenta ya la tiene ' + otra.n + '.', 'pi-' + p); $('pi-' + p).value = t; return false; }
  de(p).c.push(c); sucio = true; di('', '', 'pi-' + p); return true;
}
export function preparaPlantel() {
  const D = $('plq');
  D.addEventListener('input', e => { const p = e.target.dataset.pn; if (p) { de(p).n = e.target.value; sucio = true; $('plS').disabled = false; } });
  D.addEventListener('keydown', e => { const p = e.target.dataset.pi; if (e.key === 'Enter') { e.preventDefault(); if (p) agrega(p); else if (e.target.tagName === 'BUTTON') e.target.click(); } });
  D.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (!d.px) seguro = '';
    if (d.pr) { const x = de(d.pr[0]), r = +d.pr[1]; x.r = x.r.includes(r) ? x.r.filter(y => y !== r) : [...x.r, r]; sucio = true; di('', '', b.id); }
    else if (d.pc) { de(d.pc[0]).c.splice(+d.pc[1], 1); sucio = true; di('', '', 'pi-' + d.pc[0]); }
    else if (d.pa) agrega(d.pa);
    else if (d.px) { if (seguro !== d.px) { seguro = d.px; return pinta(b.id); } seguro = ''; de(d.px).on = false; sucio = true; di('', '', 'plT'); }
    else if (d.pv) { const x = de(d.pv); x.on = true; x.c = x.c.filter(c => !L.some(y => y !== x && y.on && y.c.some(z => mismaC(z, c)))); sucio = true; di('', '', 'pn-' + x.p); }
    else if (b.id === 'plN') { const p = letra(L); L.push({p, n: '', r: [], c: [], on: true}); sucio = true; di('', '', 'pn-' + p); $('pn-' + p).scrollIntoView({block: 'center'}); }
    else if (b.id === 'plC') D.close();
    else if (b.id === 'plS') {
      for (const i of D.querySelectorAll('[data-pi]')) if (i.value.trim() && !agrega(i.dataset.pi)) return;
      const f = falta(L); if (f) return di('', f, 'plS'); b.disabled = true; $('plM').textContent = 'Guardando…';
      try { const t = await op.guardar(L); sucio = false; di('', t, 'plC'); } catch (x) { console.error(x); sucio = true; di('', 'No se pudo guardar. Prueben otra vez.', 'plS'); }
    }
  });
}
