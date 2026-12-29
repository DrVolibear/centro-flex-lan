// El mismo Draft en el celular (app 6.0 o más nueva). La PC manda las partes de su Draft que cambian y el celular las enseña con los mismos estilos; lo que la persona toca allá se toca aquí.
// Solo viaja lo que está en la pantalla «Draft», cifrado como todo lo demás, y desde el celular solo se pueden tocar los botones de esa misma pantalla.
/* cada parte se manda por separado: así un cambio chico no obliga a mandar todo */
const PIEZAS = ['pkh', 'pkn', 'pkx', 'trn', 'msg3', 'pkt', 'pkw', 'pkl', 'masB', 'pkc', 'rvq', 'vfoes', 'vbanb', 'plb', 'arh', 'arn', 'arl', 'are', 'arb', 'encb', 'vbox', 'autb'];
/* lo que en el celular sobra o se hace de otra forma: conectar LoL, agregar o quitar campeones a mano, la lista completa y los enlaces a otras pantallas */
const FUERA = '.vih,.mod,#plcp,#eab,#eam,#pka,#outs,#foeclr2,#arbox,.sx,.qs,.qb,a[href],script,iframe,object,datalist,#lpu1:empty,#lpu2:empty';
const PARTE = 40000, $ = i => document.getElementById(i);
export const PUEDE = typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';
const aB = b => { let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); }, deB = t => Uint8Array.from(atob(t), c => c.charCodeAt()), pasa = (b, z) => new Response(new Blob([b]).stream().pipeThrough(z)).arrayBuffer();
export const encoge = async x => aB(new Uint8Array(await pasa(new TextEncoder().encode(JSON.stringify(x)), new CompressionStream('deflate-raw')))), estira = async t => JSON.parse(new TextDecoder().decode(await pasa(deB(t), new DecompressionStream('deflate-raw'))));
/* con qué se reconoce el mismo botón en los dos lados: su nombre o, si no tiene, sus datos y su texto */
export const senal = b => b.id ? '#' + b.id : b.tagName + JSON.stringify({...b.dataset}) + b.textContent.trim().slice(0, 80);
const SEL = 'button,input[type=checkbox],select,summary';

/* ---------- en la PC ---------- */
/* manda(x): se lo pasa a los celulares. sigue(): si hay alguno mirando una selección. abre(): vuelve a la pantalla del Draft */
export function espejo({manda, sigue, abre}) {
  let va = {}, n = 0, ojo = null, pend = false, toda = true, oc = false, ult = 0, sale = 0; const canal = new MessageChannel(), raiz = () => $('v-vivo');
  // los relojes de una página tapada se atrasan hasta un minuto; los mensajes no
  canal.port1.onmessage = () => { pend = false; pasaYa(); };
  const pide = () => { if (pend || !sigue()) return; pend = true; const f = 300 - (Date.now() - sale); f > 0 ? setTimeout(() => canal.port2.postMessage(0), f) : canal.port2.postMessage(0); };
  function saca() {
    const v = raiz(), c = v.cloneNode(true), p = {}; for (const e of c.querySelectorAll('input[type=checkbox]')) e.toggleAttribute('checked', $(e.id)?.checked ?? e.checked);
    for (const e of c.querySelectorAll('select')) { const o = e.id && $(e.id); if (o) [...e.options].forEach((x, i) => x.toggleAttribute('selected', i === o.selectedIndex)); }
    for (const e of c.querySelectorAll(FUERA)) e.remove(); for (const e of c.querySelectorAll('[style*="url("]')) if (/url\(\s*["']?(?!img\/|https:\/\/ddragon\.leagueoflegends\.com\/)/i.test(e.getAttribute('style'))) e.removeAttribute('style');
    for (const i of PIEZAS) { const e = c.querySelector('#' + i); if (!e) continue; p[i] = e.innerHTML; e.textContent = ''; }
    c.hidden = false; p[''] = c.outerHTML; return p;
  }
  const visten = () => ({css: [...document.querySelectorAll('link[rel=stylesheet]')].map(l => l.getAttribute('href')).filter(h => /^css\/[\w-]+\.css(\?v=\w+)?$/.test(h)), h: [document.documentElement.className, document.documentElement.dataset.tema || ''], b: document.body.className});
  async function pasaYa() {
    if (oc) { ult = 1; return; } if (!sigue() || !raiz()) return; oc = true;
    try {
      const p = saca(), m = {}, w = JSON.stringify(visten()); let hay = false; if (toda) { va = {}; toda = false; m.todo = 1; }
      for (const i in p) if (va[i] !== p[i]) { (m.p ??= {})[i] = p[i]; va[i] = p[i]; hay = true; } if (va.w !== w) { va.w = w; m.w = JSON.parse(w); hay = true; } m.v = !raiz().hidden;
      if (!hay && va.v === m.v) return; va.v = m.v; sale = Date.now(); const t = await encoge(m), de = Math.ceil(t.length / PARTE); n++;
      for (let i = 0; i < de; i++) if (await manda({k: 'esp', n, i, de, t: t.slice(i * PARTE, (i + 1) * PARTE)}) === false) { toda = true; break; }
    } catch (x) { console.error('espejo', x); toda = true; } finally { oc = false; if (ult) { ult = 0; pide(); } }
  }
  return {
    /* empieza o deja de mirar la pantalla según haya un celular en una selección */
    mira() { const si = sigue(); if (si && !ojo && raiz()) { ojo = new MutationObserver(pide); ojo.observe(raiz(), {subtree: true, childList: true, attributes: true, characterData: true}); toda = true; if (raiz().hidden) abre(); pide(); } else if (!si && ojo) { ojo.disconnect(); ojo = null; va = {}; toda = true; } },
    /* un celular recién llegado, o uno al que le faltó una parte, necesita todo */
    todo() { toda = true; pide(); }, van: () => n,
    toca(d) {
      if (!sigue()) return {estado: 'tarde'}; const v = raiz(); if (v.hidden) abre(); if (typeof d.z !== 'string' || d.z.length > 400) return {estado: 'error'};
      const b = [...v.querySelectorAll(SEL)].find(x => senal(x) === d.z); if (!b || b.disabled || b.closest(FUERA) || b.closest('[hidden]')) { this.todo(); return {estado: 'viejo'}; }
      if (b.tagName === 'SELECT') { if (![...b.options].some(o => o.value === d.v)) return {estado: 'error'}; b.value = d.v; b.dispatchEvent(new Event('change', {bubbles: true})); } else b.click();
      if (b.type === 'checkbox') pide(); return {estado: 'ok'};
    }
  };
}

/* ---------- en el celular ---------- */
/* nada de lo que llega puede ejecutar algo: se quitan guiones, marcos, enlaces y órdenes escritas en las etiquetas, y la página tampoco los permite */
function limpia(h) {
  const d = new DOMParser().parseFromString(h, 'text/html'); for (const e of d.querySelectorAll('script,style,link,meta,base,iframe,object,embed,form,a,template')) e.remove();
  for (const e of d.body.querySelectorAll('*')) for (const a of [...e.attributes]) if (/^on/i.test(a.name) || /^(srcdoc|formaction|action|href|xlink:href|srcset|ping)$/i.test(a.name) && !(e.namespaceURI.endsWith('svg') && /^#/.test(a.value)) || a.name === 'src' && !/^(img\/|https:\/\/ddragon\.leagueoflegends\.com\/)/.test(a.value)) e.removeAttribute(a.name);
  return d.body.innerHTML;
}
const AJUSTE = 'html,body{height:auto!important;min-height:0!important;overflow:hidden!important}body{margin:0!important;padding:0!important;background:none!important}html{background:transparent!important}main{display:block!important}#v-vivo .band{padding:0!important;border:0!important;background:none!important}#v-vivo .in{width:auto!important;max-width:none!important;padding:0 14px 8px!important;margin:0!important}'
  + 'body[data-ver=d] :is(#vbox,#autb),body[data-ver=d] #arb{display:none!important}body[data-ver=b] :is(.sel>:not(#vbox,#autb,#arv),#encb,.arp){display:none!important}body[data-ver=b] .sel{display:block!important;padding:0!important;border:0!important;background:none!important}body[data-ver=b] #arv{border:0;margin:0;padding:0}body[data-ver] #autb{margin-top:20px}button,select,summary{touch-action:manipulation}#v-vivo .pe{font-size:0}#v-vivo .pe::after{content:"Tocar para marcarlo en LoL";font-size:13px}#v-vivo [aria-pressed=true]>.pe::after{content:"Marcado"}img{max-width:100%}#v-vivo.esar #arn:not(:empty){font-size:0;max-width:none}#v-vivo.esar #arn:not(:empty)::after{content:"Toca uno para ponerlo en tu LoL. Su build sale abajo.";font-size:14px}';
/* toca(señal, botón): lo que se hace con cada toque. listo(): cambió algo */
export function reflejo({toca, listo}) {
  let P = {}, W = null, nu = 0, part = [], f = null, alto = null, ver = 'd', vivo = true; const doc = () => f?.contentDocument, ab = new Set();
  function marco() {
    f = document.createElement('iframe'); f.title = 'Draft de Quinteto'; f.className = 'esp'; f.setAttribute('scrolling', 'no'); f.srcdoc = '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body></body></html>';
    f.onload = () => {
      const d = doc(); d.documentElement.style.colorScheme = 'dark'; const s = d.createElement('style'); s.textContent = AJUSTE; d.head.append(s); f.ya = 1; viste(); pinta(null);
      d.addEventListener('click', e => { const b = e.target.closest('button,input[type=checkbox],summary'); if (!b || b.disabled) return; if (b.tagName === 'SUMMARY') { const q = b.parentNode, k = q.id || b.textContent; q.open ? ab.delete(k) : ab.add(k); return; } e.preventDefault(); toca(senal(b), b); });
      d.addEventListener('change', e => { if (e.target.tagName === 'SELECT') toca(senal(e.target), e.target, e.target.value); });
      d.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.style.visibility = 'hidden'; }, true);
      alto?.disconnect(); const mide = () => { const h = Math.ceil(d.body.getBoundingClientRect().height); if (f && f.__a !== h) { f.__a = h; f.style.height = h + 'px'; } }; alto = new ResizeObserver(mide); alto.observe(d.body); mide();
    };
  }
  function viste() {
    const d = doc(); if (!W || !d) return; const ya = [...d.querySelectorAll('link')].map(l => l.getAttribute('href')), css = W.css.filter(h => /^css\/[\w-]+\.css(\?v=\w+)?$/.test(h));
    if (ya.join() !== css.join()) { d.querySelectorAll('link').forEach(l => l.remove()); for (const h of css) { const l = d.createElement('link'); l.rel = 'stylesheet'; l.href = h; l.onload = listo; d.head.insertBefore(l, d.head.querySelector('style')); } }
    d.documentElement.className = W.h[0]; if (W.h[1]) d.documentElement.dataset.tema = W.h[1]; else delete d.documentElement.dataset.tema; d.body.className = W.b; d.body.dataset.ver = ver;
  }
  function pon(e, h) { const op = [...e.querySelectorAll('details')].map(x => [x.id || x.querySelector('summary')?.textContent, x.open]); e.innerHTML = limpia(h); for (const x of e.querySelectorAll('details')) { const k = x.id || x.querySelector('summary')?.textContent; if (ab.has(k) || op.some(([a, b]) => a === k && b)) x.open = true; } }
  /* si el armazón es el mismo, solo se ponen al día sus atributos y textos: lo de adentro no se vuelve a dibujar */
  function iguala(a, b) { const x = [...a.children], y = [...b.children]; if (PIEZAS.includes(b.id)) return true; if (x.length !== y.length) return false; if (!x.length) { if (a.textContent !== b.textContent) a.textContent = b.textContent; return true; }
    return x.every((e, i) => { const o = y[i]; if (e.tagName !== o.tagName || e.id !== o.id) return false; for (const k of [...e.attributes]) if (!o.hasAttribute(k.name) && k.name !== 'open') e.removeAttribute(k.name); for (const k of o.attributes) if (e.getAttribute(k.name) !== k.value) e.setAttribute(k.name, k.value); if (e.type === 'checkbox') e.checked = o.hasAttribute('checked'); return iguala(e, o); }); }
  /* solo cambian las partes nuevas, así la página no salta mientras se lee */
  function pinta(l) {
    const d = doc(); if (!d || !f.ya || !P['']) return; if (!l || !d.body.firstElementChild) { pon(d.body, P['']); l = Object.keys(P); } else if (l.includes('')) { const b = d.createElement('div'); b.innerHTML = limpia(P['']); if (!iguala(d.body, b)) { pon(d.body, P['']); l = Object.keys(P); } }
    for (const i of l) { const e = i && d.getElementById(i); if (e) pon(e, P[i]); } d.body.dataset.ver = ver;
  }
  return {
    async recibe(m) {
      if (m.i === 0) part = []; else if (part.length !== m.i) return false; part.push(m.t); if (part.length < m.de) return true; const x = await estira(part.join('')); part = [];
      if (!x.todo && nu && m.n !== nu + 1 || !x.todo && !nu) return false; nu = m.n; if (x.todo) P = {}; if (x.w) { W = x.w; viste(); } vivo = x.v; if (x.p) { Object.assign(P, x.p); pinta(Object.keys(x.p)); } listo(); return true;
    },
    va: () => nu, hay: () => !!P[''], vivo: () => vivo, olvida() { P = {}; nu = 0; part = []; ab.clear(); if (f?.ya) doc().body.textContent = ''; },
    /* el marco se queda en su sitio: moverlo lo volvería a cargar */
    en(caja, v) { if (ver !== v) { ver = v; if (doc()?.body) doc().body.dataset.ver = v; } if (!f || f.parentNode !== caja) { f?.remove(); marco(); caja.append(f); } },
    doc, trae: s => doc()?.querySelector(s)
  };
}
