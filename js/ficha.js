// La ficha de un objeto al pasar el mouse por su imagen: qué da y qué hace. El texto es el oficial de Riot, en español, y se pide una sola vez.
// En esos textos, lo que depende de tu nivel o de tus estadísticas llega como «0»: se redacta sin el número en vez de enseñar uno falso.
const esc = s => s.replace(/&nbsp;/g, ' ').replace(/&(?!\w+;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const CLA = {magicdamage: 'ma', physicaldamage: 'fi', truedamage: 've', healing: 'cu', health: 'cu', scalehealth: 'cu', lifesteal: 'cu', omnivamp: 'cu', shield: 'es', speed: 'ra', attackspeed: 'ra', attention: 'nu', scalemana: 'mn', scaleap: 'ma', scalead: 'fi', keyword: 'cl', keywordmajor: 'cl', keywordstealth: 'cl', status: 'cl', onhit: 'cl', passive: 'cl', active: 'cl', rules: 're', raritylegendary: 'cl', raritygeneric: 'cl'};
const sinCeros = t => t.replace(/<(\w+)>\s*([+-]?0%?)\s*<\/\1>/g, '$2').replace(/de un (<\w+>)?0%? a un 0%? de /g, '$1una parte de ').replace(/ de (<\w+>)?0(?=(?:<[^>]+>)*\s+que)/g, ' $1').replace(/\d{4,} seg/g, 'unos seg').replace(/(\d)\(0 seg\)( seg)?/g, '$1 seg').replace(/\s*\((?:0 seg[^)]*|0%?|)\)/g, '')
  .replace(/durante (<\w+>)?0 seg/g, 'durante $1unos seg').replace(/hasta (?:un )?(<\w+>)?0%? de /g, 'hasta $1cierta cantidad de ').replace(/un máximo de (<\w+>)?0%? de /g, 'un máximo de $1cierta cantidad de ')
  .replace(/ en (?:un )?(<\w+>)?0%(?! a)/g, '$1').replace(/(?:un )?(<\w+>)?(?<![\d.,])\+?0%? (?:más )?de (?=[<\wÁ-ú])/g, '$1')
  .replace(/te curas ((?:<\w+>)?)Vida/g, 'recuperas $1Vida')
  .replace(/(?<!de |\d|[.,])(?:un )?\b0%?(?![\d.,%]| a )/g, 'cierta cantidad');
const pinta = t => { const p = []; return t.split(/(<[^>]+>)/).map(q => { const m = q.match(/^<(\/?)\s*([\w]+)/); if (!q.startsWith('<')) return esc(q); if (!m) return ''; const k = m[2].toLowerCase();
  if (k === 'br') return '<br>'; if (k === 'li') return '<br>'; const c = CLA[k]; if (!c) return ''; if (m[1]) return p.pop() ? '</span>' : ''; p.push(1); return `<span class="${c}">`; }).join('') + '</span>'.repeat(p.length); };
const orla = h => h.replace(/^(?:\s|<br>)+|(?:\s|<br>)+$/g, '').replace(/(?:<br>\s*){2,}/g, '<br>').replace(/\s+([.,;:])/g, '$1').replace(/(\d)\.(\d{1,2})(?!\d)/g, '$1,$2').replace(/ {2,}/g, ' ');
/* o = un objeto de Riot. Devuelve lo que da, una línea por estadística, y sus efectos: {k: 'Pasiva' o 'Activa', n: nombre, t: texto} */
export function leer(o) {
  const d = (o.description || '').replace(/\{\{[^}]*\}\}|%i:\w+%|@[^@\s]+@/g, ''), da = (d.match(/<stats>(.*?)<\/stats>/s)?.[1] || '').split(/<br>/).filter(x => /[1-9]/.test(x.replace(/<[^>]+>/g, ''))).map(x => orla(pinta(x)));
  const r = sinCeros(d.replace(/<stats>.*?<\/stats>/s, '').replace(/<\/?mainText>/g, '')), T = /<(passive|active)>([^<]+)<\/\1>[.:]?\s*(\([^)]*\))?\s*(por (?:objetivo|campeón))?\s*<br>/gi, L = []; let m, n = 0, u = null;
  const cierra = f => { const t = orla(pinta(r.slice(n, f))); if ((u || t) && !/^(<[^>]+>)?Activa:?(<[^>]+>)?$/.test(t)) L.push({...(u || {k: '', n: ''}), t}); };
  while (m = T.exec(r)) { cierra(m.index); const a = m[1].toLowerCase() === 'active' ? 'Activa' : 'Pasiva', x = m[2].replace(/[:.]\s*$/, '').trim(); u = {k: a, n: /^(activa|pasiva)$/i.test(x) ? '' : esc(x), e: m[3] ? orla(esc(m[3].slice(1, -1) + (m[4] ? ' ' + m[4] : ''))) : ''}; n = T.lastIndex; }
  cierra(r.length); return {n: esc(o.name.replace(/<[^>]+>/g, '').trim()), oro: o.gold?.purchasable === false ? 0 : o.gold?.total || 0, da, ef: L.filter(x => x.t)};
}
const D = {};
export const trae = v => D[v] ??= fetch(`https://ddragon.leagueoflegends.com/cdn/${v}/data/es_MX/item.json`, {signal: AbortSignal.timeout(12000)}).then(r => { if (!r.ok) throw Error(r.status); return r.json(); }).then(j => j.data).catch(() => { delete D[v]; return null; });
const de = e => e?.tagName === 'IMG' ? e.src.match(/\/cdn\/([\d.]+)\/img\/item\/(\d+)\.png/) : null;
let caja = null, en = null, reloj = 0, tit = null, dedo = false;
const fuera = () => { clearTimeout(reloj); if (tit) { for (const [e, t] of tit) if (!e.title) e.title = t; tit = null; } en = null; if (caja?.matches(':popover-open')) caja.hidePopover(); };
async function abre(img) {
  if (en === img) return; fuera(); const m = de(img); if (!m) return; en = img; const o = (await trae(m[1]))?.[m[2]]; if (en !== img || !img.isConnected || !o) return; const f = leer(o); if (!f.da.length && !f.ef.length) f.ef = [{k: '', n: '', t: m[2] === '3865' ? 'Objeto de inicio de soporte. Se mejora solo cuando juntas 400 de oro con él.' : o.plaintext ? esc(o.plaintext) : ''}].filter(x => x.t); if (!f.da.length && !f.ef.length) return;
  if (!caja) { caja = document.createElement('div'); caja.id = 'ficha'; caja.popover = 'manual'; caja.setAttribute('role', 'tooltip'); document.body.append(caja); }
  tit = []; for (let e = img; e && e !== document.body; e = e.parentElement) if (e.title) { tit.push([e, e.title]); e.title = ''; }
  caja.innerHTML = `<header><img src="${esc(img.src)}" width="44" height="44" alt=""><div><b>${f.n}</b>${f.oro ? `<small>${f.oro.toLocaleString('de-DE')} de oro</small>` : ''}</div></header>${f.da.length ? `<ul>${f.da.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${f.ef.map(x => `<section>${x.k ? `<h5>${x.n || x.k}${x.n ? `<i>${x.k}</i>` : ''}</h5>` : ''}<p>${x.t}</p>${x.e ? `<small>${x.e}</small>` : ''}</section>`).join('')}`;
  caja.style.left = caja.style.top = '0'; caja.showPopover(); const r = img.getBoundingClientRect(), w = caja.offsetWidth, h = caja.offsetHeight, W = document.documentElement.clientWidth, H = innerHeight, ab = H - r.bottom - 18;
  caja.style.left = Math.round(Math.max(8, Math.min(W - w - 8, r.left + r.width / 2 - w / 2))) + 'px'; caja.style.top = Math.round(h <= ab ? r.bottom + 10 : r.top - 10 - h >= 8 ? r.top - 10 - h : Math.max(8, Math.min(H - h - 8, r.top + r.height / 2 - h / 2))) + 'px';
  if (h > ab && r.top - 10 - h < 8) caja.style.left = Math.round(r.right + 10 + w <= W - 8 ? r.right + 10 : Math.max(8, r.left - 10 - w)) + 'px';
}
export function fichas() {
  if (!HTMLElement.prototype.showPopover) return; const o = (t, f, c) => document.addEventListener(t, f, c);
  o('pointerdown', e => { dedo = e.pointerType === 'touch'; if (en && e.target !== en) fuera(); }, true);
  o('pointerover', e => { if (e.pointerType === 'touch') return; if (de(e.target)) { const t = e.target; if (t !== en) { clearTimeout(reloj); reloj = setTimeout(() => abre(t), caja?.matches(':popover-open') ? 0 : 130); } } else if (en || reloj) fuera(); });
  o('pointerleave', e => e.pointerType === 'touch' || fuera()); addEventListener('scroll', fuera, {capture: true, passive: true}); addEventListener('blur', fuera); addEventListener('hashchange', fuera); o('keydown', e => { if (e.key === 'Escape') fuera(); });
  /* con el dedo: un toque si la imagen no es un botón, y mantener apretado si lo es */
  o('click', e => { if (!dedo) return fuera(); if (de(e.target) && !e.target.closest('button,a,summary,label,[role=button]')) en === e.target && caja?.matches(':popover-open') ? fuera() : abre(e.target); });
  o('contextmenu', e => { if (dedo && de(e.target)) { e.preventDefault(); abre(e.target); } });
  /* con el teclado: al enfocar un botón que lleva un solo objeto */
  o('focusin', e => { if (!e.target.matches?.(':focus-visible')) return; const l = [...e.target.querySelectorAll?.('img') || []].filter(de); l.length === 1 ? abre(l[0]) : en && fuera(); });
}
