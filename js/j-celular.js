// Generado por herramientas/armar-junto.mjs. No editar: los cambios van en los archivos sueltos de js/.
const $m = {};
/*» campeones.js */
$m.campeones = (() => { 
const L=t=>t.split('|');
const ALL=L("Aatrox|Ahri|Akali|Akshan|Alistar|Ambessa|Amumu|Anivia|Annie|Aphelios|Ashe|Aurelion Sol|Aurora|Azir|Bard|Bel'Veth|Blitzcrank|Brand|Braum|Briar|Caitlyn|Camille|Cassiopeia|Cho'Gath|Corki|Darius|Diana|Dr. Mundo|Draven|Ekko|Elise|Evelynn|Ezreal|Fiddlesticks|Fiora|Fizz|Galio|Gangplank|Garen|Gnar|Gragas|Graves|Gwen|Hecarim|Heimerdinger|Hwei|Illaoi|Irelia|Ivern|Janna|Jarvan IV|Jax|Jayce|Jhin|Jinx|K'Sante|Kai'Sa|Kalista|Karma|Karthus|Kassadin|Katarina|Kayle|Kayn|Kennen|Kha'Zix|Kindred|Kled|Kog'Maw|LeBlanc|Lee Sin|Leona|Lillia|Lissandra|Locke|Lucian|Lulu|Lux|Malphite|Malzahar|Maokai|Master Yi|Mel|Milio|Miss Fortune|Mordekaiser|Morgana|Naafiri|Nami|Nasus|Nautilus|Neeko|Nidalee|Nilah|Nocturne|Nunu & Willump|Olaf|Orianna|Ornn|Pantheon|Poppy|Pyke|Qiyana|Quinn|Rakan|Rammus|Rek'Sai|Rell|Renata Glasc|Renekton|Rengar|Riven|Rumble|Ryze|Samira|Sejuani|Senna|Seraphine|Sett|Shaco|Shen|Shyvana|Singed|Sion|Sivir|Skarner|Smolder|Sona|Soraka|Swain|Sylas|Syndra|Tahm Kench|Taliyah|Talon|Taric|Teemo|Thresh|Tristana|Trundle|Tryndamere|Twisted Fate|Twitch|Udyr|Urgot|Varus|Vayne|Veigar|Vel'Koz|Vex|Vi|Viego|Viktor|Vladimir|Volibear|Warwick|Wukong|Xayah|Xerath|Xin Zhao|Yasuo|Yone|Yorick|Yunara|Yuumi|Zaahen|Zac|Zed|Zeri|Ziggs|Zilean|Zoe|Zyra");

const pic=(c,s=44)=>{const i=ALL.indexOf(c);return i<0?`<ch-pic class="no" style="--s:${s}px"></ch-pic>`:`<ch-pic style="--s:${s}px;--x:${i%14};--y:${i/14|0}"></ch-pic>`};
 
const EMBL=L('iron|bronze|silver|gold|platinum|emerald|diamond|master|grandmaster|challenger');
const emblema=(t,s=40)=>{const i=EMBL.indexOf(String(t||'').toLowerCase().split(/[ _]/)[0]);return`<lol-rg aria-hidden="true"${i<0?' class="no"':''} style="--s:${s}px;--x:${Math.max(i,0)}"></lol-rg>`};

const ROL=["Malphite|Garen|Zaahen|Kayle|Camille|Sett|Fiora|Gangplank|Darius|Mordekaiser|Ornn|Shen|Aatrox|Teemo|Irelia|Sion|Renekton|Olaf|Singed|Nasus|Yone|Jax|Dr. Mundo|Urgot|Warwick|Cho'Gath|Illaoi|Pantheon|Akali|Kled|Gwen|Kennen|Tryndamere|Volibear|Anivia|Gragas|Gnar|Riven|Zed|Tahm Kench|Quinn|Yasuo|Yorick|Poppy|Ambessa|Zac|Jayce|Ryze|Vladimir|Vayne|Aurora|Lissandra|Sylas|K'Sante|Trundle","Sion|Jarvan IV|Lillia|Lee Sin|Wukong|Viego|Cho'Gath|Nocturne|Naafiri|Graves|Sylas|Bel'Veth|Shyvana|Zyra|Talon|Kayn|Ekko|Warwick|Zac|Kha'Zix|Shaco|Zaahen|Hecarim|Elise|Master Yi|Briar|Rek'Sai|Kindred|Vi|Taliyah|Evelynn|Xin Zhao|Sejuani|Fiddlesticks|Rammus|Diana|Ivern|Nidalee|Nunu & Willump|Darius|Udyr|Amumu|Aatrox|Gwen|Qiyana|Rengar|Skarner|Gragas|Dr. Mundo|Trundle|Volibear|Zed|Quinn|Karthus|Jax","Ahri|Ekko|Fizz|Katarina|Annie|Twisted Fate|Yasuo|Yone|Lissandra|Vex|Vladimir|Galio|Viktor|Xerath|Zed|Hwei|Akali|Lux|Diana|LeBlanc|Malzahar|Syndra|Sylas|Kassadin|Aurora|Locke|Veigar|Zoe|Akshan|Aurelion Sol|Gwen|Vel'Koz|Anivia|Taliyah|Talon|Ryze|Riven|Orianna|Irelia|Naafiri|Gragas|Pantheon|Mel|Qiyana|Swain|Kayle|Azir|Malphite|Ziggs|Sion|Cassiopeia|Ezreal|Brand","Jhin|Smolder|Jinx|Twitch|Zeri|Kog'Maw|Corki|Xayah|Vel'Koz|Kai'Sa|Yunara|Sivir|Miss Fortune|Hwei|Yasuo|Swain|Vayne|Karthus|Tristana|Ashe|Draven|Varus|Lucian|Aurelion Sol|Caitlyn|Aphelios|Samira|Mel|Viktor|Ezreal|Ziggs|Veigar|Kalista|Nilah|Katarina|Lux|Taliyah|Xerath|Syndra|Kennen","Thresh|Nami|Blitzcrank|Alistar|Senna|Leona|Braum|Lulu|Janna|Rell|Nautilus|Sona|Milio|Soraka|Zilean|Seraphine|Rakan|Vel'Koz|Taric|Pyke|Galio|Bard|Karma|Morgana|Poppy|Maokai|Zyra|Lux|Neeko|Renata Glasc|Elise|Yuumi|Amumu|Tahm Kench|Xerath|Brand|Swain|Hwei|Pantheon|Camille|LeBlanc|Sylas|Shaco|Zoe|Shen|Ashe"].map(L);
const BOTH=L("Kai'Sa|Kog'Maw|Corki|Jax|Volibear|Udyr|Warwick"),NONE=L("Locke|Dr. Mundo|Shen|Ornn|Tahm Kench|Alistar|Taric|Rell"),
PHYS=L("Aatrox|Akshan|Ambessa|Aphelios|Ashe|Bel'Veth|Briar|Caitlyn|Camille|Darius|Draven|Ezreal|Fiora|Gangplank|Garen|Gnar|Graves|Hecarim|Illaoi|Irelia|Jarvan IV|Jayce|Jhin|Jinx|K'Sante|Kalista|Kayn|Kha'Zix|Kindred|Kled|Lee Sin|Lucian|Master Yi|Miss Fortune|Naafiri|Nasus|Nilah|Nocturne|Olaf|Pantheon|Poppy|Pyke|Qiyana|Quinn|Rek'Sai|Renekton|Rengar|Riven|Samira|Senna|Sett|Shaco|Sion|Sivir|Skarner|Smolder|Talon|Tristana|Trundle|Tryndamere|Twitch|Urgot|Varus|Vayne|Vi|Viego|Wukong|Xayah|Xin Zhao|Yasuo|Yone|Yorick|Yunara|Zaahen|Zed|Zeri").concat(BOTH),
FRONT=L("Aatrox|Alistar|Ambessa|Amumu|Blitzcrank|Braum|Cho'Gath|Darius|Dr. Mundo|Galio|Garen|Gnar|Gragas|Hecarim|Illaoi|Jarvan IV|Jax|K'Sante|Kled|Leona|Malphite|Maokai|Mordekaiser|Nasus|Nautilus|Nunu & Willump|Olaf|Ornn|Poppy|Rammus|Rell|Renekton|Sejuani|Sett|Shen|Shyvana|Singed|Sion|Skarner|Swain|Tahm Kench|Taric|Trundle|Udyr|Urgot|Vi|Volibear|Warwick|Wukong|Xin Zhao|Yorick|Zaahen|Zac"),
INIT=L("Ahri|Alistar|Amumu|Anivia|Annie|Ashe|Bard|Blitzcrank|Briar|Camille|Diana|Elise|Fiddlesticks|Galio|Gnar|Gragas|Hecarim|Jarvan IV|K'Sante|Kennen|Kled|Lee Sin|Leona|Lillia|Lissandra|Lux|Malphite|Malzahar|Maokai|Morgana|Nami|Nautilus|Neeko|Nocturne|Nunu & Willump|Ornn|Pantheon|Pyke|Qiyana|Rakan|Rammus|Rek'Sai|Rell|Sejuani|Seraphine|Sett|Shen|Shyvana|Sion|Skarner|Sona|Syndra|Thresh|Twisted Fate|Varus|Vi|Warwick|Wukong|Xin Zhao|Zac|Zoe|Zyra"),
HOOK=L("Blitzcrank|Thresh|Nautilus|Pyke"),DIVE=L("Nocturne|Kayn|Camille|Vi|Hecarim|Diana|Kha'Zix|Zed|Rengar|Talon|Akali|Irelia|Briar|Jarvan IV|Wukong|Fizz|Qiyana|Katarina|Naafiri|Evelynn"),STILL=L("Twitch|Ashe|Varus|Kog'Maw|Jhin|Jinx|Miss Fortune|Senna|Aphelios");
const phys=c=>PHYS.includes(c),mag=c=>BOTH.includes(c)||(ALL.includes(c)&&!PHYS.includes(c)&&!NONE.includes(c));
 
const LI=['<path d="M4 20V4h16l-4 4H8v8z"/><path d="M12 12h8v8h-8z" opacity=".35"/>','<path d="M12 3c2 4 2 10 0 18C9 16 9 8 12 3zM5 7c3 3 4 6 4 11C6 16 4 12 5 7zM19 7c1 5-1 9-4 11 0-5 1-8 4-11z"/>','<path d="M4 20l1-5L15 5l5-1-1 5L9 19z"/><path d="M4 4h8l-3 3H7v5l-3 3zM20 20h-8l3-3h2v-5l3-3z" opacity=".35"/>','<path d="M20 4v16H4l4-4h8V8z"/><path d="M4 4h8v8H4z" opacity=".35"/>','<path d="M12 3l3 4-3 3-3-3zM2 8h6l3 3-1 3-3-1 1-1zM22 8h-6l-3 3 1 3 3-1-1-1zM11 14h2l1 5-2 3-2-3z"/>'].map(p=>'<svg class="li" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>');
return {ALL, BOTH, DIVE, FRONT, HOOK, INIT, L, LI, NONE, PHYS, ROL, STILL, emblema, mag, phys, pic}; })();
/*» lol.js */
$m.lol = (() => { 
const DIR = 'http://localhost:21337/draft';

const NUM = [266,103,84,166,12,799,32,34,1,523,22,136,893,268,432,200,53,63,201,233,51,164,69,31,42,122,131,36,119,245,60,28,81,9,114,105,3,41,86,150,79,104,887,120,74,910,420,39,427,40,59,24,126,202,222,897,145,429,43,30,38,55,10,141,85,121,203,240,96,7,64,89,876,127,805,236,117,99,54,90,57,11,800,902,21,82,25,950,267,75,111,518,76,895,56,20,2,61,516,80,78,555,246,133,497,33,421,526,888,58,107,92,68,13,360,113,235,147,875,35,98,102,27,14,15,72,901,37,16,50,517,134,223,163,91,44,17,412,18,48,23,4,29,77,6,110,67,45,161,711,254,234,112,8,106,19,62,498,101,5,157,777,83,804,350,904,154,238,221,115,26,142,143];
const POS = {top: 0, jungle: 1, middle: 2, bottom: 3, utility: 4};
const linea = p => POS[p] ?? -1;

 
const W = window.chrome?.webview, esperan = new Map();
let turno = 0, avisa = null;
const PC = !!W;
 
const AV = PC ? +new URLSearchParams(location.search).get('app') || 1 : 0;
const alAvisar = f => { avisa = f; };
W?.addEventListener('message', e => { const {id, r, ev, d} = e.data || {}; if (ev) { avisa?.(ev, d); return; } const f = esperan.get(id); if (f) { esperan.delete(id); f(r); } });
const app = (op, d, espera) => new Promise((ok, no) => {
  const id = ++turno; esperan.set(id, ok);
  setTimeout(() => { if (esperan.delete(id)) no(Error('sin respuesta')); }, espera);
  W.postMessage({id, op, d});
});
 
const poner = d => app('poner', d, 20000).then(j => j?.objetos === 'error' && j.listas >= 30 ? {...j, objetos: 'lleno'} : j);
 
const listas = (que, n) => app('listas', {que, n}, 30000);
 
const rinde = () => app('rinde', null, 15000), pantalla = d => app('pantalla', d || null, 12000);
const paginas = () => app('paginas', null, 9000), ajustes = d => app('ajustes', d, 9000), quien = () => app('quien', null, 9000), actualiza = () => app('actualiza', null, 90000), reinicia = () => app('reinicia', null, 9000), parpadea = () => app('parpadea', null, 9000), repeticion = d => app('repeticion', d, 25000), celular = d => app('celular', d, 12000), jugador = (n, t, que) => app('jugador', {n, t, que}, 60000);
async function pedir(espera) {
  if (W) return app('draft', null, Math.min(espera, 8000));
  const r = await fetch(DIR, {cache: 'no-store', signal: AbortSignal.timeout(espera)});
  if (!r.ok) throw Error(r.status);
  const j = await r.json();
  if (j?.v !== 1) throw Error('formato');
  return j;
}
 
function completa(j) {
  if (j?.estado !== 'seleccion' || j.banca || !Array.isArray(j.nos) || j.nos.length !== 5) return j; const sin = j.nos.filter(x => linea(x.r) < 0), libre = Object.keys(POS).filter(k => !j.nos.some(x => x.r === k));
  if (sin.length !== 1 || libre.length !== 1) return j; const r = libre[0], yo = linea(j.yo) < 0;
  return {...j, nos: j.nos.map(x => x === sin[0] ? {...x, r} : x), ...(yo ? {yo: r, mio: j.mio && {...j.mio, r}, grupo: j.grupo?.map(g => g.yo ? {...g, r} : g)} : {})};
}
 
function aplicar(s, j, nombre, repartir) {
  
  if (s.lolu?.fin && j.fase !== 'final') return [];
  const u = s.lolu || {nos: ['', '', '', '', ''], riv: [], bans: []}, nos = ['', '', '', '', ''], sin = [], fuera = c => { s.pick = s.pick.map(x => x === c ? '' : x); };
  for (const x of j.nos || []) { const c = x.listo && nombre(x.c), r = linea(x.r); if (c) r >= 0 && !nos[r] ? nos[r] = c : sin.push(c); }
  for (const c of sin) if (!nos.includes(c) && nos.includes('')) nos.splice(0, 5, ...repartir(nos, c));
  const riv = [...new Set((j.riv || []).map(x => nombre(x.c)).filter(Boolean))].slice(0, 5), bans = (j.bans || []).map(nombre).filter(Boolean), nuevo = [];
  for (const c of bans) if (!u.bans.includes(c)) { if (!s.out.includes(c)) s.out.push(c); fuera(c); nuevo.push(['ban', c]); }
  if (riv.join() !== u.riv.join()) {
    s.en = s.en.map(c => riv.includes(c) ? c : '');
    for (const c of riv) if (!s.en.includes(c)) {
      const r = linea((j.riv.find(x => nombre(x.c) === c) || {}).r);
      if (r >= 0 && !s.en[r]) s.en[r] = c; else s.en = repartir(s.en, c);
      if (!nos.includes(c)) fuera(c);
      s.out = s.out.filter(x => x !== c); nuevo.push(['riv', c]);
    }
  }
  nos.forEach((c, r) => { if (c === u.nos[r]) return; if (c) { fuera(c); s.pick[r] = c; nuevo.push(['nos', c, r]); } else if (s.pick[r] === u.nos[r]) s.pick[r] = ''; });
  s.lolu = {nos, riv, bans, ...(j.fase === 'final' && nos.some(Boolean) ? {fin: 1} : {})};
  return nuevo;
}
return {AV, NUM, PC, actualiza, ajustes, alAvisar, aplicar, celular, completa, jugador, linea, listas, paginas, pantalla, parpadea, pedir, poner, quien, reinicia, repeticion, rinde}; })();
/*» tunel.js */
$m.tunel = (() => { 
const aT = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), deT = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt());
const ABC = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const clave = () => aT(crypto.getRandomValues(new Uint8Array(32))), azar = n => { let s = ''; while (s.length < n) for (const x of crypto.getRandomValues(new Uint8Array(n))) if (x < 224 && s.length < n) s += ABC[x % 56]; return s; };
const huella = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(x => x.toString(16).padStart(2, '0')).join('');
 
async function cifra(K, yo) {
  const k = await crypto.subtle.importKey('raw', deT(K), 'AES-GCM', false, ['encrypt', 'decrypt']), de = l => new TextEncoder().encode('quinteto-' + l), otro = yo === 'pc' ? 'tel' : 'pc';
  return {cierra: async x => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({name: 'AES-GCM', iv, additionalData: de(yo)}, k, new TextEncoder().encode(JSON.stringify(x)))), t = new Uint8Array(12 + c.length); t.set(iv); t.set(c, 12); return t; },
    abre: async b => { b = new Uint8Array(b); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name: 'AES-GCM', iv: b.slice(0, 12), additionalData: de(otro)}, k, b.slice(12)))); }};
}
 
function tubo({base, sala, ficha, K, yo, recibe, aviso, cambio}) {
  let w = null, de = 0, va = 0, t = 0, pulso = 0, vivo = 0, fin = false, C = null, fila = Promise.resolve(); const espera = [500, 1500, 4000, 8000, 15000];
  const cierra = () => { clearInterval(pulso); clearTimeout(t); if (w) { w.onclose = w.onmessage = w.onopen = null; try { w.close(); } catch {} w = null; } };
  const abre = async () => {
    cierra(); if (fin) return; de = Date.now(); C ??= await cifra(K, yo); if (fin || w) return; let x; try { x = w = new WebSocket(base.replace(/^http/, 'ws') + '/cel/' + sala, ['quinteto', ficha()]); } catch { return luego(); } x.binaryType = 'arraybuffer';
    x.onopen = () => { va = 0; vivo = Date.now(); pulso = setInterval(() => { if (Date.now() - vivo > 45e3) return abre(); try { x.send('p'); } catch {} }, 2e4); cambio('si'); };
    x.onmessage = e => { vivo = Date.now(); if (e.data === 'P') return; if (typeof e.data === 'string') { let j; try { j = JSON.parse(e.data); } catch { return; } return aviso(j); } fila = fila.then(async () => { let j; try { j = await C.abre(e.data); } catch { return; } await recibe(j); }).catch(x => console.error('enlace', x)); };
    x.onclose = e => { clearInterval(pulso); w = null; if (e.code === 4004 || e.code === 4001) { fin = true; return cambio(e.code === 4004 ? 'fuera' : 'otra'); } cambio('no'); luego(); };
  };
  const luego = () => { clearTimeout(t); if (!fin) t = setTimeout(abre, espera[Math.min(va++, 4)]); }, ya = () => { if (!fin && !document.hidden && (!w || w.readyState > 1 || Date.now() - vivo > 3e4)) { va = 0; abre(); } };
  addEventListener('online', ya); document.addEventListener('visibilitychange', ya); abre();
  return {manda: async x => { if (w?.readyState !== 1) return false; const b = await C.cierra(x); if (w?.readyState !== 1) return false; w.send(b); return true; }, pide: x => { if (w?.readyState === 1) w.send(JSON.stringify(x)); }, late: () => { if (w?.readyState === 1 && Date.now() - vivo > 2e4) try { w.send('p'); } catch {} }, renueva: () => { va = 0; if (!fin && !(w?.readyState === 0 && Date.now() - de < 6e3)) abre(); }, abierto: () => w?.readyState === 1, fin: () => { fin = true; cierra(); removeEventListener('online', ya); document.removeEventListener('visibilitychange', ya); }};
}
return {azar, cifra, clave, huella, tubo}; })();
/*» config.js */
$m.config = (() => { 
const firebaseConfig = {
  apiKey: 'AIzaSyAnIyyxjWb5VbKFhiWLSV4Q-4GzpK44OQY',
  authDomain: 'centro-flex-lan.firebaseapp.com',
  projectId: 'centro-flex-lan',
  appId: '1:764843590759:web:c7826188f63019c4c000c2'
};

const emulador = false;


const SERVIDOR = globalThis.location?.hostname === 'quinteto.app' ? 'https://quinteto.app' : 'https://centro-flex-lan.drvolibear.workers.dev';
return {SERVIDOR, emulador, firebaseConfig}; })();
/*» uso.js */
$m.uso = (() => { 

const {SERVIDOR} = $m.config;
const G = 'quinteto-uso', app = new URLSearchParams(location.search).has('app'), local = /^(localhost|127\.)/.test(location.hostname), hoy = () => new Date(Date.now() - 216e5).toISOString().slice(0, 10), esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const lee = () => { try { return JSON.parse(localStorage[G] || '{}'); } catch { return {}; } };
function pantalla(h) { const [a, , c = ''] = h.replace(/^#/, '').split('/'); return /\/review/.test(h) && /^#?(yo|perfil)/.test(h) ? 'review' : /\/informe|\/progreso/.test(h) ? 'progreso' : /^#cuenta\/celular/.test(h) ? 'celular' : {'': 'inicio', yo: 'perfil', pf: 'perfil', unirse: 'portada', beta: 'portada', llave: 'perfil'}[a] || a; }
let falta = [], T = 0;
function marca(w = pantalla(location.hash)) {
  if (local && !localStorage['quinteto-prueba'] || navigator.globalPrivacyControl) return; const d = hoy(); let y = lee(); if (y.d !== d) y = {d, l: []}; if (y.l.includes(w)) return; y.l.push(w); falta.push(w); try { localStorage[G] = JSON.stringify(y); } catch { return; }
  clearTimeout(T); T = setTimeout(manda, 20e3);
}
function manda() { clearTimeout(T); if (!falta.length) return; const y = lee(), u = y.u ? 0 : 1; if (u) try { localStorage[G] = JSON.stringify({...y, u: 1}); } catch {} const l = falta; falta = []; fetch(SERVIDOR + '/q/usa', {method: 'POST', headers: {'content-type': 'application/json'}, keepalive: true, body: JSON.stringify({l, u, a: app ? 1 : 0, c: !app && matchMedia('(max-width:700px)').matches ? 1 : 0})}).catch(() => {}); }
document.addEventListener('visibilitychange', () => { if (document.hidden) manda(); }); addEventListener('pagehide', manda);

 
const NOM = {portada: 'Portada', perfil: 'Perfil', review: 'Review', progreso: 'Progreso', buscar: 'Buscar jugador', equipos: 'Lista de equipos', equipo: 'Un equipo', cuenta: 'Cuenta', draft: 'Preparar draft', vivo: 'Draft', builds: 'Builds', tier: 'Tier list', inicio: 'Inicio del equipo', jugadores: 'Jugadores', partida: 'Ejemplo de partida', celular: 'Conectar celular', mando: 'Control en el celular'}, cu = (n, a, b) => n + ' ' + (n === 1 ? a : b);
async function resumen(e, r, pide, di) {
  if (r) r.innerHTML = '<h2 class="h0">Respaldo de cuentas y equipos</h2><p class="note">Un archivo con las cuentas, los equipos, sus drafts, baneos y metas. Trae nombres de personas: guárdalo en un lugar tuyo y no lo compartas. Sirve 30 días; borra los más viejos.</p><div class="row" style="margin-top:14px"><button type="button" class="main" data-resp="baja">Descargar respaldo</button><button type="button" data-resp="sube">Devolver lo que falte</button></div><p class="note" id="respM" role="status"></p><input type="file" id="respF" accept="application/json,.json" hidden>';
  if (r) r.onclick = ev => { const k = ev.target.dataset?.resp; if (k === 'baja') baja(ev.target, pide); else if (k === 'sube') r.querySelector('#respF').click(); };
  if (r) r.querySelector('#respF').onchange = ev => { const f = ev.target.files[0]; ev.target.value = ''; if (f) sube(f, pide); };
  if (!e) return; const cab = '<h2 class="h0">Qué pantallas se usan</h2>'; e.innerHTML = cab + '<p class="note">Leyendo…</p>'; let l; try { l = (await pide('usos')).l; } catch (x) { e.innerHTML = cab + '<p class="note">' + (x.message === 'dueno' ? 'Ábrelo en el dispositivo donde ya tenías tu cuenta de antes.' : esc(x.t || 'No se pudo leer.')) + '</p>'; return; }
  const S = l.slice(-7), s = k => S.reduce((a, x) => a + (x[k] || 0), 0), W = {}; for (const x of S) for (const k in x.w) W[k] = (W[k] || 0) + x.w[k]; const o = Object.entries(W).sort((a, b) => b[1] - a[1]), m = o[0]?.[1] || 1, no = Object.keys(NOM).filter(k => !W[k]);
  e.innerHTML = cab + (o.length ? '<p class="note">' + (S.length > 1 ? 'Los últimos ' + S.length + ' días con visitas: ' : 'Hasta ahora, un día: ') + cu(+(s('n') / S.length).toFixed(1), 'dispositivo', 'dispositivos').replace('.', ',') + ' por día. De cada 10, ' + Math.round(s('a') / Math.max(1, s('n')) * 10) + ' con la app y ' + Math.round(s('c') / Math.max(1, s('n')) * 10) + ' con el celular. No dice quién.</p><ul class="usl">' + o.map(([k, n]) => '<li><span>' + (NOM[k] || esc(k)) + '</span><i style="--w:' + Math.round(n / m * 100) + '%"></i><b>' + n + '</b></li>').join('') + '</ul>' + (no.length ? '<p class="note">Nadie abrió: ' + no.map(k => NOM[k].toLowerCase()).join(', ') + '.</p>' : '') : '<p class="note">Todavía no hay visitas contadas. Cuenta desde esta versión: cuántos dispositivos abren cada pantalla en un día, sin decir quién.</p>');
}
const dice = t => { const m = document.getElementById('respM'); if (m) m.textContent = t; };
async function baja(b, pide) {
  b.disabled = true; dice('Preparando el archivo…'); try {
    let s = {p: 'c:', ini: ''}, l = [], at = 0; for (let i = 0; s && i < 200; i++) { const x = await pide('respaldo', s); l.push(...x.l); at ||= x.at; s = x.sig; } if (s) throw Error();
    const u = URL.createObjectURL(new Blob([JSON.stringify({quinteto: 1, at, l})], {type: 'application/json'})), a = document.createElement('a'); a.href = u; a.download = 'Quinteto-respaldo-' + hoy() + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 6e4);
    const n = k => l.filter(x => x[0].startsWith(k)).length; dice('Listo: ' + cu(n('c:'), 'sesión', 'sesiones') + ' y ' + cu(n('e:'), 'equipo', 'equipos') + '. Quedó en tus descargas.');
  } catch (x) { dice(x.message === 'dueno' ? 'Ábrelo en el dispositivo donde ya tenías tu cuenta de antes.' : x.t || 'No se pudo. Prueba otra vez.'); } b.disabled = false;
}
async function sube(f, pide) {
  let j; try { j = JSON.parse(await f.text()); } catch {} if (j?.quinteto !== 1 || !Array.isArray(j.l)) return dice('Ese archivo no es un respaldo de Quinteto.');
  if (!confirm('Se agregan solo las cuentas y equipos que falten. Lo que existe ahora no cambia. ¿Seguir?')) return; dice('Devolviendo lo que falta…');
  let n = 0, i = 0; try { while (i < j.l.length) { const t = []; let p = 0; while (i < j.l.length && t.length < 100) { const k = JSON.stringify(j.l[i]).length; if (t.length && p + k > 3e5) break; p += k; t.push(j.l[i++]); } n += (await pide('respaldo', {sube: t, at: j.at})).n; } dice(n ? 'Listo: volvieron ' + n + ' datos que faltaban.' : 'No faltaba nada.'); } catch (x) { dice(x.message === 'viejo' ? 'Ese respaldo tiene más de 30 días y ya no se puede usar.' : x.t || 'Se cortó a la mitad. Puedes repetirlo sin problema.'); }
}
return {marca, pantalla, resumen}; })();
/*» portada.js */
$m.portada = (() => { 
const LK = ['top', 'jungla', 'mid', 'adc', 'soporte'], R = ['Top', 'Jungla', 'Mid', 'ADC', 'Soporte'], esc = t => String(t).replace(/[&<>"']/g, m => '&#' + m.charCodeAt(0) + ';');
 
const RARO = {Wukong: 'MonkeyKing', 'Nunu & Willump': 'Nunu', 'Renata Glasc': 'Renata', LeBlanc: 'Leblanc', "Cho'Gath": 'Chogath', "Kai'Sa": 'Kaisa', "Kha'Zix": 'Khazix', "Vel'Koz": 'Velkoz', "Bel'Veth": 'Belveth'};
const interno = c => RARO[c] || c.replace(/[^A-Za-z]/g, '');
const arte = (c, tipo = 'tiles') => 'https://ddragon.leagueoflegends.com/cdn/img/champion/' + tipo + '/' + interno(c) + '_0.jpg';
 
function cinco(L) {
  const ya = new Set(); return L.map(l => { const x = l.find(y => !ya.has(y.c) && y.n >= 2000 && y.w >= 50) || l.find(y => !ya.has(y.c)); if (x) ya.add(x.c); return x; });
}
const norm = t => t.toLowerCase().replace(/[^a-z0-9]/g, '');
const dia = t => '<figure class="qd"><div>' + cinco(t.L).map((x, r) => x ? '<a class="r' + r + '" href="#builds/' + LK[r] + '/' + norm(x.c) + '"><i><img src="' + arte(x.c) + '" alt="" loading="lazy" decoding="async" onerror="this.remove()"></i><span><b>' + esc(x.c) + '</b><small>' + R[r] + ' ' + x.w.toFixed(1).replace('.', ',') + '%</small></span><span class="vh">. Ver su build</span></a>' : '').join('') + '</div>';
const pieDia = (t, cola) => '<figcaption>El quinteto del día en ' + cola + ': lo más fuerte de cada línea en el parche ' + esc(t.p) + '. <a href="#tier">Ver el tier list</a></figcaption></figure>';
return {arte, cinco, dia, interno, pieDia}; })();
/*» timbre.js */
$m.timbre = (() => { 
const aT = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), deT = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt()), te = t => new TextEncoder().encode(t);
const junta = (...l) => { const s = new Uint8Array(l.reduce((a, x) => a + x.length, 0)); let i = 0; for (const x of l) { s.set(x, i); i += x.length; } return s; }, EC = {name: 'ECDH', namedCurve: 'P-256'};
const saca = async (sal, ikm, info, n) => new Uint8Array(await crypto.subtle.deriveBits({name: 'HKDF', hash: 'SHA-256', salt: sal, info}, await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), n * 8));

 
 
async function sella(s, x, fijo) {
  const mio = fijo?.par || await crypto.subtle.generateKey(EC, true, ['deriveBits']), sal = fijo?.sal || crypto.getRandomValues(new Uint8Array(16)), p = deT(s.p), yo = new Uint8Array(await crypto.subtle.exportKey('raw', mio.publicKey));
  const nos = new Uint8Array(await crypto.subtle.deriveBits({name: 'ECDH', public: await crypto.subtle.importKey('raw', p, EC, false, [])}, mio.privateKey, 256)), ikm = await saca(deT(s.a), nos, junta(te('WebPush: info\0'), p, yo), 32);
  const k = await crypto.subtle.importKey('raw', await saca(sal, ikm, te('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']), iv = await saca(sal, ikm, te('Content-Encoding: nonce\0'), 12);
  return aT(junta(sal, new Uint8Array([0, 0, 16, 0, 65]), yo, new Uint8Array(await crypto.subtle.encrypt({name: 'AES-GCM', iv}, k, junta(te(typeof x === 'string' ? x : JSON.stringify(x)), new Uint8Array([2]))))));
}
const vale = s => !!s && typeof s.e === 'string' && /^https:\/\/[^\s]{10,900}$/.test(s.e) && /^[\w-]{87}$/.test(s.p) && /^[\w-]{22}$/.test(s.a);

 
const IOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1, puesta = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const de = s => { const j = s.toJSON(); return {e: s.endpoint, p: j.keys?.p256dh, a: j.keys?.auth}; };
 
const puede = () => IOS() && !puesta() ? 'inicio' : 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window ? Notification.permission === 'denied' ? 'negado' : 'si' : 'no';
const reg = async () => { await navigator.serviceWorker.register('sw.js'); return navigator.serviceWorker.ready; };
async function hay() { try { if (puede() !== 'si' || Notification.permission !== 'granted') return null; const s = await (await reg()).pushManager.getSubscription(); return s ? de(s) : null; } catch { return null; } }
 
async function prende(k) {
  const r = await reg(), v = await r.pushManager.getSubscription(), b = v?.options?.applicationServerKey; if (v && b && aT(b) === k) return de(v); if (v) await v.unsubscribe();
  return de(await r.pushManager.subscribe({userVisibleOnly: true, applicationServerKey: deT(k)}));
}
async function apaga() { try { const r = await navigator.serviceWorker?.getRegistration(), s = await r?.pushManager?.getSubscription(); await s?.unsubscribe(); } catch {} }
async function limpia() { try { const r = await navigator.serviceWorker?.getRegistration(); for (const n of await r?.getNotifications({tag: 'quinteto-lol'}) || []) n.close(); } catch {} }
 
async function tocado() { try { const c = await caches.open('quinteto-aviso'), r = await c.match('si'); if (!r) return 0; await c.delete('si'); const t = +await r.text(); return Date.now() - t < 15e3 ? t : 0; } catch { return 0; } }
return {apaga, hay, limpia, prende, puede, sella, tocado, vale}; })();
/*» espejo.js */
$m.espejo = (() => { 

 
const PIEZAS = ['pkh', 'pkn', 'pkx', 'trn', 'msg3', 'pkt', 'pkw', 'pkl', 'masB', 'pkc', 'rvq', 'vfoes', 'vbanb', 'plb', 'arh', 'arn', 'arl', 'are', 'arb', 'encb', 'vbox', 'autb'];
 
const FUERA = '.vih,.mod,#plcp,#eab,#eam,#pka,#outs,#foeclr2,#arbox,.sx,.qs,.qb,a[href],script,iframe,object,datalist,#lpu1:empty,#lpu2:empty';
const PARTE = 40000, $ = i => document.getElementById(i);
const PUEDE = typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';
const aB = b => { let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); }, deB = t => Uint8Array.from(atob(t), c => c.charCodeAt()), pasa = (b, z) => new Response(new Blob([b]).stream().pipeThrough(z)).arrayBuffer();
const encoge = async x => aB(new Uint8Array(await pasa(new TextEncoder().encode(JSON.stringify(x)), new CompressionStream('deflate-raw')))), estira = async t => JSON.parse(new TextDecoder().decode(await pasa(deB(t), new DecompressionStream('deflate-raw'))));
 
const senal = b => b.id ? '#' + b.id : b.tagName + JSON.stringify({...b.dataset}) + b.textContent.trim().slice(0, 80);
const SEL = 'button,input[type=checkbox],select,summary';

 
 
function espejo({manda, sigue, abre}) {
  let va = {}, n = 0, ojo = null, pend = false, toda = true, oc = false, ult = 0, sale = 0; const canal = new MessageChannel(), raiz = () => $('v-vivo');
  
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
     
    mira() { const si = sigue(); if (si && !ojo && raiz()) { ojo = new MutationObserver(pide); ojo.observe(raiz(), {subtree: true, childList: true, attributes: true, characterData: true}); toda = true; if (raiz().hidden) abre(); pide(); } else if (!si && ojo) { ojo.disconnect(); ojo = null; va = {}; toda = true; } },
     
    todo() { toda = true; pide(); }, van: () => n,
    toca(d) {
      if (!sigue()) return {estado: 'tarde'}; const v = raiz(); if (v.hidden) abre(); if (typeof d.z !== 'string' || d.z.length > 400) return {estado: 'error'};
      const b = [...v.querySelectorAll(SEL)].find(x => senal(x) === d.z); if (!b || b.disabled || b.closest(FUERA) || b.closest('[hidden]')) { this.todo(); return {estado: 'viejo'}; }
      if (b.tagName === 'SELECT') { if (![...b.options].some(o => o.value === d.v)) return {estado: 'error'}; b.value = d.v; b.dispatchEvent(new Event('change', {bubbles: true})); } else b.click();
      if (b.type === 'checkbox') pide(); return {estado: 'ok'};
    }
  };
}

 
 
function limpia(h) {
  const d = new DOMParser().parseFromString(h, 'text/html'); for (const e of d.querySelectorAll('script,style,link,meta,base,iframe,object,embed,form,a,template')) e.remove();
  for (const e of d.body.querySelectorAll('*')) for (const a of [...e.attributes]) if (/^on/i.test(a.name) || /^(srcdoc|formaction|action|href|xlink:href|srcset|ping)$/i.test(a.name) && !(e.namespaceURI.endsWith('svg') && /^#/.test(a.value)) || a.name === 'src' && !/^(img\/|https:\/\/ddragon\.leagueoflegends\.com\/)/.test(a.value)) e.removeAttribute(a.name);
  return d.body.innerHTML;
}
const AJUSTE = 'html,body{height:auto!important;min-height:0!important;overflow:hidden!important}body{margin:0!important;padding:0!important;background:none!important}html{background:transparent!important}main{display:block!important}#v-vivo .band{padding:0!important;border:0!important;background:none!important}#v-vivo .in{width:auto!important;max-width:none!important;padding:0 14px 8px!important;margin:0!important}'
  + 'body[data-ver=d] :is(#vbox,#autb),body[data-ver=d] #arb{display:none!important}body[data-ver=b] :is(.sel>:not(#vbox,#autb,#arv),#encb,.arp){display:none!important}body[data-ver=b] .sel{display:block!important;padding:0!important;border:0!important;background:none!important}body[data-ver=b] #arv{border:0;margin:0;padding:0}body[data-ver] #autb{margin-top:20px}button,select,summary{touch-action:manipulation}#v-vivo .pe{font-size:0}#v-vivo .pe::after{content:"Tocar para marcarlo en LoL";font-size:13px}#v-vivo [aria-pressed=true]>.pe::after{content:"Marcado"}img{max-width:100%}#v-vivo.esar #arn:not(:empty){font-size:0;max-width:none}#v-vivo.esar #arn:not(:empty)::after{content:"Toca uno para ponerlo en tu LoL. Su build sale abajo.";font-size:14px}';
 
function reflejo({toca, listo}) {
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
   
  function iguala(a, b) { const x = [...a.children], y = [...b.children]; if (PIEZAS.includes(b.id)) return true; if (x.length !== y.length) return false; if (!x.length) { if (a.textContent !== b.textContent) a.textContent = b.textContent; return true; }
    return x.every((e, i) => { const o = y[i]; if (e.tagName !== o.tagName || e.id !== o.id) return false; for (const k of [...e.attributes]) if (!o.hasAttribute(k.name) && k.name !== 'open') e.removeAttribute(k.name); for (const k of o.attributes) if (e.getAttribute(k.name) !== k.value) e.setAttribute(k.name, k.value); if (e.type === 'checkbox') e.checked = o.hasAttribute('checked'); return iguala(e, o); }); }
   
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
     
    en(caja, v) { if (ver !== v) { ver = v; if (doc()?.body) doc().body.dataset.ver = v; } if (!f || f.parentNode !== caja) { f?.remove(); marco(); caja.append(f); } },
    doc, trae: s => doc()?.querySelector(s)
  };
}
return {PUEDE, encoge, espejo, estira, reflejo, senal}; })();
/*» sonido.js */
$m.sonido = (() => { 

const K = 'quinteto-mando-son', CAJA = 'quinteto-lol-sonidos';
 
const MODOS = {sr: {cola: 'cola-sr', hay: 'hay-sr', sel: ['cs-ban', 'cs-pick', 'cs-fin']}, ha: {cola: 'cola-ha', hay: 'hay-ha', sel: ['cs-ha']}, arena: {cola: 'cola-arena', hay: 'hay-sr', sel: ['cs-ciega']}}, COMUN = ['hay', 'acepta', 'busca', 'turno', 'turno-ban', 'fija'];
 
const modo = (q, s) => s?.aram || [450, 2400, 100, 920].includes(q) ? 'ha' : [1700, 1710, 1750].includes(q) || s?.eq?.length === 3 && !s.riv?.length ? 'arena' : 'sr';
function pista(E, m) {
  const M = MODOS[m]; if (E?.f === 'Matchmaking') return M.cola; if (E?.f !== 'ChampSelect' || !E.sel) return ''; if (M.sel.length < 2) return M.sel[0];
  const s = E.sel; return s.fase === 'FINALIZATION' || s.fase === 'GAME_STARTING' ? 'cs-fin' : s.fase === 'PLANNING' || (s.eq || []).every(x => !x.l && !x.p) ? 'cs-ban' : 'cs-pick';
}
const espera = E => E?.f === 'ReadyCheck' && E.va === 'InProgress' && E.yo === 'None';
 
function golpes(a, b, m) {
  const r = []; if (espera(b) && !espera(a)) r.push('hay', MODOS[m].hay); if (!a || !b) return r;
  if (b.f === 'Matchmaking' && a.f === 'Lobby') r.push('busca'); if (b.f === 'ReadyCheck' && b.yo === 'Accepted' && a.yo !== 'Accepted') r.push('acepta');
  const x = b.sel, y = a.sel; if (x && x.turno && !x.fijo && (x.turno !== y?.turno || x.id !== y?.id)) r.push(x.turno === 'ban' ? 'turno-ban' : 'turno'); if (x?.fijo && y && !y.fijo && x.id === y.id && !x.aram) r.push('fija'); return r;
}
 
const lista = (m, musica) => { const M = MODOS[m]; return [...COMUN, M.hay, ...(musica ? [M.cola, ...M.sel] : [])]; };

 
const A = {e: 1, m: 1, v: .6}; try { const x = JSON.parse(localStorage.getItem(K)); for (const k of ['e', 'm']) if (x?.[k] === 0) A[k] = 0; if (x?.v >= 0 && x.v <= 1) A.v = x.v; } catch {}
function ajusta(k, v) { A[k] = v; try { localStorage.setItem(K, JSON.stringify(A)); } catch {} if (k === 'v') { if (gm) gm.gain.setTargetAtTime(alto(), ac.currentTime, .05); if (ge) ge.gain.value = A.v * 1.4; } toca(); baja(); }
 
const alto = () => A.v * (/^cola/.test(suena) ? .9 : .42);

 
const P = {van: 0, de: 0, mal: ''}; let pide = null, avisa = () => {}, oy = false; const tengo = new Map(), malos = new Set(), dir = t => new Request('https://sonido.local/' + t);
const caja = () => caches.open(CAJA); async function dame(n) { if (tengo.has(n)) return tengo.get(n); let b = null; try { const r = await (await caja()).match(dir(n)); if (r) b = await r.blob(); } catch {} if (b?.size) tengo.set(n, b); return b?.size ? b : null; }
const puedeOgg = () => { try { return !!document.createElement('audio').canPlayType('audio/ogg; codecs="vorbis"'); } catch { return false; } };
let mod = 'sr', est = null, activo = false, lento = false;
const duerme = ms => new Promise(f => setTimeout(f, ms));
 
async function baja() {
  if (oy || !activo || !pide || P.mal === 'ogg' || !(A.e || A.m)) return; oy = true;
  try { for (;;) {
    const L = lista(mod, A.m).filter(n => !malos.has(n)), falta = []; for (const n of L) if (!await dame(n)) falta.push(n); P.de = L.length; P.van = L.length - falta.length; avisa(); if (!falta.length || !activo) break;
    const n = falta[0], tr = []; let de = 1, fallos = 0;
    for (let i = 0; i < de && activo; ) { let r = null; try { r = await pide({id: n, c: i}); } catch {} if (r?.estado === 'ok' && typeof r.b === 'string') { de = r.n; tr.push(Uint8Array.from(atob(r.b), c => c.charCodeAt())); i++; await duerme(lento ? 900 : 260); } else if (r?.estado === 'no' || r?.estado === 'error') { malos.add(n); break; } else if (++fallos > 3) { activo = false; break; } else await duerme(3e3); }
    if (tr.length !== de) continue; const b = new Blob(tr, {type: 'audio/ogg'}); tengo.set(n, b); try { await (await caja()).put(dir(n), new Response(b)); } catch {} toca();
  } } finally { oy = false; avisa(); }
}

 
let ac = null, gm = null, ge = null, au = null, suena = '', cambia = 0, url = '', van = []; const hechos = new Map();
 
function despierta() {
  try {
    if (!ac) { ac = new AudioContext(); gm = ac.createGain(); gm.gain.value = 0; gm.connect(ac.destination); ge = ac.createGain(); ge.gain.value = A.v * 1.4; ge.connect(ac.destination); au = new Audio(URL.createObjectURL(mudo())); au.loop = true; ac.createMediaElementSource(au).connect(gm); au.play().then(() => { if (!suena) au.pause(); }, () => {}); }
    ac.resume(); if (suena && au.paused && !document.hidden) au.play().catch(() => {}); else toca();
  } catch (x) { console.error('sonido', x); }
}
function mudo() { const b = new Uint8Array(44 + 800), v = new DataView(b.buffer), t = (i, s) => [...s].forEach((c, k) => b[i + k] = c.charCodeAt()); t(0, 'RIFF'); v.setUint32(4, 836, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); t(36, 'data'); v.setUint32(40, 800, true); b.fill(128, 44); return new Blob([b], {type: 'audio/wav'}); }
const vivo = () => ac?.state === 'running';
 
async function golpe(n) {
  if (!A.e || !vivo()) return false; try { let b = hechos.get(n); if (!b) { const x = await dame(n); if (!x) return false; b = await ac.decodeAudioData(await x.arrayBuffer()); hechos.set(n, b); } const s = ac.createBufferSource(); s.buffer = b; s.connect(ge); s.start(); van.push(s); s.onended = () => { van = van.filter(y => y !== s); }; return true; } catch (x) { console.error('sonido', n, x); return false; }
}
const calla = () => { for (const s of van) try { s.stop(); } catch {} van = []; };
 
async function toca() {
  const n = A.m && activo && !document.hidden ? pista(est, mod) : ''; if (!ac || n === suena) return; const b = n ? await dame(n) : null, q = b ? n : ''; if (q === suena) return; suena = q; const mia = ++cambia, t = ac.currentTime;
  gm.gain.cancelScheduledValues(t); gm.gain.setTargetAtTime(0, t, .18); await duerme(au.paused ? 0 : 600); if (mia !== cambia) return; if (!q) { au.pause(); return; }
  const era = url; url = URL.createObjectURL(b); au.src = url; au.loop = q !== 'cs-fin'; if (era) URL.revokeObjectURL(era); try { await au.play(); } catch { return; } if (mia === cambia) gm.gain.setTargetAtTime(alto(), ac.currentTime, .5);
}
 
function mira(E, q) {
  const antes = est, sabe = E?.k >= 4; est = E; if (E) { if (E.f !== 'None') { const m = modo(q, E.sel); mod = m; } lento = E.f === 'ChampSelect'; } P.mal = !puedeOgg() ? 'ogg' : E && !sabe ? 'vieja' : ''; const si = sabe && E.estado === 'ok' && P.mal !== 'ogg', nace = si && !activo; activo = si; toca(); if (nace || si && !oy) baja(); return golpes(antes, E, mod);
}
function arranca(o) { pide = o.pide; avisa = o.avisa; document.addEventListener('visibilitychange', () => { toca(); if (!document.hidden) baja(); }); }
const olvida = async () => { tengo.clear(); hechos.clear(); try { await caches.delete(CAJA); } catch {} };
return {A, P, ajusta, arranca, baja, calla, despierta, golpe, golpes, lista, mira, modo, olvida, pista, toca, vivo}; })();
/*» mando.js */
$m.mando = (() => { 
const {ALL, pic} = $m.campeones;
const {NUM} = $m.lol;
const {tubo, azar} = $m.tunel;
const {SERVIDOR} = $m.config;
const {marca: usoP} = $m.uso;
const {arte, interno} = $m.portada;
const TI = $m.timbre;
const {reflejo, PUEDE} = $m.espejo;
const SO = $m.sonido;
const $ = i => document.getElementById(i), esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';'), G = 'quinteto-mando', DD = 'https://ddragon.leagueoflegends.com/cdn/';
const guarda = v => { try { v ? localStorage.setItem(G, JSON.stringify(v)) : localStorage.removeItem(G); } catch {} }, nom = c => ALL[NUM.indexOf(+c)] || '', plano = t => t.normalize('NFD').replace(/[^a-z0-9]/gi, '').toLowerCase();
let bus = 0, g = null, T = null, red = 'no', pc = false, R = '', E = null, X = null, fin = 0, tab = 'p', q = '', marca = 0, ocup = '', aviso = '', LI = {}, SK = null, AM = null, CH = null, chat = '', borr = '', listo = false; const P = azar(12), esperan = new Map(); let num = 0, id = 0;
 
let avS = null, avP = false, avO = false, avK = null, siT = 0;
 
let ver = 'd', eT = 0, espT = 0, holaT = 0, vistos = new Set();
 
let MD = null, mdT = 0, eli = false, invi = false, LP = null, sigL = null, pF = 0, vC = {id: 0, o: 0};
const RF = reflejo({toca: tocaD, listo: () => { tinte(); pinta(); }}), hola = () => { holaT = Date.now(); return T?.manda({k: 'hola', z: PUEDE}); };

 
const cod = location.hash.slice(1).split('.'); if (cod.length === 4 && cod[3] === 'i' && /^[a-z0-9]{20}$/.test(cod[0]) && /^[A-Za-z0-9]{40}$/.test(cod[1]) && /^[\w-]{43}$/.test(cod[2])) { g = {s: cod[0], t: cod[1], K: cod[2]}; guarda(g); } 
else if (cod.length === 3 && /^[a-z0-9]{20}$/.test(cod[0]) && /^[A-Za-z0-9]{20,40}$/.test(cod[1]) && /^[\w-]{43}$/.test(cod[2])) { g = {s: cod[0], c: cod[1], K: cod[2]}; history.replaceState(null, '', location.pathname + location.search); }
else try { g = JSON.parse(localStorage.getItem(G)); } catch {}
function abre() {
  if (!g?.s || !g.K || !(g.t || g.c)) { g = null; return pinta(); }
  T = tubo({base: SERVIDOR, sala: g.s, ficha: () => g.t ? 'tel.' + g.t : 'cod.' + g.c, K: g.K, yo: 'tel', recibe: async m => {
    if (m.k === 'estado') { const s = E?.sel?.id, fj = E?.sel?.fijo; R = m.r; E = m.e; X = m.x; eT = Date.now(); fin = E.queda > 0 ? Date.now() + E.queda : 0; bus = E.lleva >= 0 ? Date.now() - E.lleva : 0; pF = E.pena?.queda > 0 ? Date.now() + E.pena.queda : 0; if (ocup !== 'lineas') LP = null; if (E.f !== 'Lobby') eli = invi = false; if (tab === 'c' && (!E.ch || E.sel && E.sel.id !== s)) { tab = 'p'; $('v').dataset.s = ''; } leido(); if (X?.mi?.c) mios(X.mi.c); if (E.sel?.id !== s) { LI = {}; SK = null; marca = 0; q = ''; ver = E.sel?.aram ? 'e' : E.sel?.fijo ? 'b' : 'd'; vistos.clear(); if (!E.sel) RF.olvida(); } else if (E.sel?.fijo && !fj && E.sel.aram) { if (ver === 'e') scrollTo(0, 0); }  
    else if (E.sel?.fijo && !fj && ver !== 'q') { if (ver !== 'b') scrollTo(0, 0); ver = 'b'; } if (E.sel) if (ocup !== 'marcar') marca = marcaL(); piden(); if (E.sel && PUEDE && m.z !== RF.va()) { clearTimeout(espT); espT = setTimeout(() => { if (E?.sel && pc && m.z > RF.va() && Date.now() - holaT > 2500) hola(); }, 1200); } if (SK && SK.de !== E.sel?.c) SK = null; suena(); nota();   if (siT) { const v = hayPartida() && Date.now() - siT < 15e3; siT = 0; if (v) haz('aceptar', {}, {tarde: 'Esa partida ya no está.'}); } if (!hayPartida() && !E.sel?.turno) TI.limpia(); pinta(); }
    else if (m.k === 'esp') { if (!await RF.recibe(m) && m.i === m.de - 1 && Date.now() - holaT > 1500) hola(); }
    else if (m.k === 'resp' && m.p === P) { const f = esperan.get(m.id); esperan.delete(m.id); f?.(m.r); }
  }, aviso: j => { if (j.ev === 'timbre') { avK?.(j.k); avK = null; } if (j.ev === 'llave') { g = {s: g.s, K: g.K, t: j.k}; guarda(g); } if (j.ev === 'pc') { pc = j.on; if (pc) { hola(); cuenta(); } else { E = X = null; suena(); nota(); } pinta(); } },
  cambio: e => { red = e; if (e === 'fuera') { TI.apaga(); avS = null; } if (e !== 'si') { pc = false; E = X = null; suena(); nota(); } if (e === 'fuera') { guarda(null); g = null; } pinta(); }});
}
const orden = (op, d = {}) => new Promise((ok, no) => { const i = ++id; esperan.set(i, ok); setTimeout(() => { if (esperan.delete(i)) no(Error('tarde')); }, ['poner', 'escribe', 'chat', 'amigos', 'modo', 'modos', 'buscar', 'otra', 'invita', 'sonido'].includes(op) ? 14e3 : 6e3); T.manda({k: 'orden', p: P, r: R, n: ++num, id: i, op, d}).then(x => { if (!x) { esperan.delete(i); no(Error('red')); } }); });
 
setInterval(() => { if (E?.sel?.eq && pc && !document.hidden && Date.now() - eT > 1e4) { eT = Date.now(); T?.renueva(); } }, 2e3);
document.addEventListener('visibilitychange', () => { if (document.hidden || !pc || red !== 'si') return; const de = eT; hola(); setTimeout(() => { if (eT === de && !document.hidden && red === 'si' && pc) T?.renueva(); }, 2500); });
 
const cuenta = () => { if (avS && pc) T?.manda({k: 'av', s: avS, ve: !document.hidden}); }; setInterval(() => { if (!document.hidden) cuenta(); }, 25e3);
async function prende() {
  if (avO) return; if (TI.puede() === 'inicio') { avP = true; history.replaceState(null, '', location.pathname + '#' + [g.s, g.t, g.K, 'i'].join('.')); return pinta(); } avO = true; pinta();
  try { if (await Notification.requestPermission() === 'granted') { const k = await new Promise((ok, no) => { avK = ok; setTimeout(() => no(Error('tarde')), 8e3); T?.pide({op: 'timbre'}); }); if (!k) throw Error('sin clave'); avS = await TI.prende(k); cuenta(); di('Listo. Ya puedes apagar la pantalla.'); } }
  catch (x) { console.error('aviso', x); di('Este celular no dejó poner el aviso. Prueba otra vez.'); } avO = false; pantalla(); pinta();
}
const avB = () => { const p = TI.puede(); return avP && p === 'inicio' ? '<div class="avp"><h2>En iPhone va en tu pantalla de inicio</h2><ol><li>Toca Compartir, el cuadro con una flecha hacia arriba.</li><li>Elige «Agregar a inicio».</li><li>Abre Quinteto desde ese ícono y toca otra vez este botón.</li></ol></div>'
  : p === 'no' ? '' : p === 'negado' ? '<p>Para avisarte con la pantalla apagada, permite las notificaciones de quinteto.app en los ajustes del navegador.</p>'
  : avS ? '<div class="avb"><button type="button" data-h="avprueba">Probar con la pantalla apagada</button><button type="button" data-h="avno">Quitar el aviso</button></div>' : '<button type="button" class="main" data-h="avsi"' + (avO ? ' disabled' : '') + '>' + (avO ? 'Un momento…' : 'Avisarme con la pantalla apagada') + '</button>'; };
let dT = 0; const di = t => { const e = $('dice'); e.textContent = t; e.hidden = !t; clearTimeout(dT); dT = setTimeout(() => e.hidden = true, 5e3); };
 
 
const YA = o => o === 'aceptar' || o === 'rechazar';
async function haz(op, d, MAL, bien) { if (ocup && (!YA(op) || YA(ocup))) return null; ocup = op; pinta(); let r = null; try { r = await orden(op, d); } catch (x) { r = {estado: x.message === 'red' ? 'red' : 'tarde2'}; } if (ocup === op) ocup = ''; const e = r?.estado; if (e === 'ok') bien?.(r); else if (op === 'aceptar' && e === 'red') { siT = Date.now(); T?.renueva(); di('Reconectando para aceptar…'); } else di({red: 'Se cortó la conexión. Prueba otra vez.', tarde2: 'La PC no contestó. Revisa si se hizo antes de repetir.', 'sin-cliente': 'LoL está cerrado en la PC.', despacio: 'Vas muy rápido. Espera unos segundos.', ...MAL}[e] || 'LoL no lo aceptó. Prueba otra vez.'); pinta(); return r; }

 
let ac = null, tono = 0, luz = null; const pita = () => { if (ac?.state !== 'running') return; const t = ac.currentTime; [[660, 0], [880, .16], [1175, .32]].forEach(([f, d]) => { const o = ac.createOscillator(), v = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; v.gain.setValueAtTime(0, t + d); v.gain.linearRampToValueAtTime(.5, t + d + .02); v.gain.exponentialRampToValueAtTime(.001, t + d + .3); o.connect(v).connect(ac.destination); o.start(t + d); o.stop(t + d + .32); }); };
const vibra = l => { try { navigator.vibrate?.(l); } catch {} };
const hayPartida = () => E?.f === 'ReadyCheck' && E.va === 'InProgress' && E.yo === 'None';
 
function suena() { const si = hayPartida(); if (si && !tono) { let i = 0, lol = false; const f = async () => { vibra([350, 150, 350]); if (!SO.A.e) return; if (i++ % 4 === 0) lol = await SO.golpe('hay'); if (!lol && tono) pita(); }; tono = setInterval(f, 1500); f(); } else if (!si && tono) { clearInterval(tono); tono = 0; vibra(0); SO.calla(); } pantalla(); }
let qU = 0; function nota() { if (E?.sala?.q) qU = E.sala.q; for (const n of SO.mira(E, qU)) if (n !== 'hay') SO.golpe(n); }
 
let sonO = false; const sonI = () => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-5v16l-5-5H3z"/>' + (SO.A.e || SO.A.m ? '<path class="on" d="M15.5 8.5a5 5 0 010 7M18 5.5a9 9 0 010 13"/>' : '<path class="on" d="M16 9l6 6M22 9l-6 6"/>') + '</svg>';
const sonT = () => { const p = SO.P; return p.mal === 'ogg' ? 'Este navegador no puede tocar los sonidos de LoL. Al encontrar partida suena el aviso de Quinteto.' : !pc || !E ? 'Llegan de tu LoL cuando la PC está conectada.' : p.mal === 'vieja' ? 'Para oír los sonidos de LoL, actualiza Quinteto en tu PC a la 6.4. Mientras, suena el aviso de Quinteto.' : !(SO.A.e || SO.A.m) ? 'En silencio. Al encontrar partida, solo vibra.' : p.van < p.de ? 'Trayendo los sonidos de tu LoL: van ' + p.van + ' de ' + p.de + '. Es una sola vez, y conviene hacerlo con wifi.' : 'Son los de tu propio LoL. Ya están guardados en este celular.'; };
function pintaSon() { const b = $('son'), e = $('sonp'); b.hidden = !g; pon(b, sonI()); b.setAttribute('aria-expanded', sonO); e.hidden = !sonO || !g; if (e.hidden) return; const sw = (k, t, x) => '<button type="button" class="sw" role="switch" data-son="' + k + '" aria-checked="' + !!SO.A[k] + '"><span><b>' + t + '</b><small>' + x + '</small></span><i aria-hidden="true"></i></button>'; if (!$('sonv')) e.innerHTML = '<div id="sons"></div><label id="sonl">Volumen<input id="sonv" type="range" min="0" max="100" value="' + Math.round(SO.A.v * 100) + '"></label><p id="sonx" role="status"></p><button type="button" data-h="prueba">Probar</button>'; pon($('sons'), sw('m', 'Música', 'En la cola y en la selección') + sw('e', 'Avisos', 'Partida encontrada, tu turno y al bloquear')); $('sonx').textContent = sonT(); }
SO.arranca({pide: d => orden('sonido', d), avisa: () => pintaSon()}); document.addEventListener('input', e => { if (e.target.id === 'sonv') SO.ajusta('v', e.target.value / 100); });
document.addEventListener('click', e => { const s = e.target.closest?.('[data-son]'); if (s) { SO.ajusta(s.dataset.son, SO.A[s.dataset.son] ? 0 : 1); if (!SO.A.e) SO.calla(); return pintaSon(); } if (e.target.closest?.('#son')) { sonO = !sonO; return pintaSon(); } if (sonO && !e.target.closest?.('#sonp')) { sonO = false; pintaSon(); } });
 
async function pantalla() { const si = !document.hidden && (avS ? ['ReadyCheck', 'ChampSelect'] : ['Lobby', 'Matchmaking', 'ReadyCheck', 'ChampSelect']).includes(E?.f); try { if (si && !luz) { luz = await navigator.wakeLock?.request('screen') || null; luz?.addEventListener('release', () => luz = null); } else if (!si && luz) { await luz.release(); luz = null; } } catch {} }
document.addEventListener('visibilitychange', () => { pantalla(); cuenta(); if (!document.hidden) { mira(); leido(); pinta(); } });
const mira = async () => { siT = await TI.tocado() || siT; if (siT && hayPartida()) { siT = 0; haz('aceptar', {}, {tarde: 'Esa partida ya no está.'}); } }; navigator.serviceWorker?.addEventListener('message', e => { if (e.data === 'toco') mira(); });
 for (const t of ['pointerdown', 'pointerup']) addEventListener(t, () => { try { ac ??= new AudioContext(); ac.resume(); } catch {} SO.despierta(); });

 
const TONO = ['--bg', '--card', '--line', '--ink', '--soft', '--gold', '--gold2', '--vio', '--blue', '--red', '--x1a2450', '--x141c44', '--x56639c'], TK = 'quinteto-mando-tono'; let tonoS = '';
function viste(o) { for (const k of TONO) if (/^#[0-9a-f]{3,8}$/i.test(o?.[k] || '')) document.documentElement.style.setProperty(k, o[k]); const m = document.querySelector('meta[name=theme-color]'); if (o?.['--bg']) m.content = o['--bg']; }
function tinte() { const d = RF.doc(); if (!d?.styleSheets.length) return; const c = d.defaultView.getComputedStyle(d.documentElement), o = Object.fromEntries(TONO.map(k => [k, c.getPropertyValue(k).trim()])), t = JSON.stringify(o); if (!o['--bg'] || t === tonoS) return; tonoS = t; viste(o); try { localStorage.setItem(TK, t); } catch {} }
try { viste(JSON.parse(localStorage.getItem(TK))); } catch {}
 
const pon = (e, h) => { if (e.__h !== h) { e.__h = h; e.innerHTML = h; } }, img = (u, s, n = '') => '<img src="' + esc(u) + '" width="' + s + '" height="' + s + '" alt="' + esc(n) + '">';
const LIN = {S: 's', A: 'a', B: 'b'}, letra = t => t ? '<i class="le ' + (t === 'S+' ? 'sp' : LIN[t] || '') + '">' + esc(t) + '</i>' : '';
const ORL = ['S+', 'S', 'A', 'B', 'C', 'D'], porLe = l => [...l].sort((a, b) => ORL.indexOf(X?.le?.[a] || 'D') - ORL.indexOf(X?.le?.[b] || 'D'));
const carta = (c, t, m = marca) => { const n = nom(c); return n ? '<button type="button" class="ca" data-c="' + c + '" aria-pressed="' + (+m === +c) + '">' + pic(n, 72) + letra(t) + '<span>' + esc(n) + '</span></button>' : ''; };
 
const ESTR = [[100, 22], [176, 78], [148, 168], [52, 168], [24, 78]], cielo = (va = '') => '<svg class="cie ' + va + '" viewBox="0 0 200 200" aria-hidden="true"><path class="li" d="M100 22L148 168 24 78H176L52 168Z"/><path class="bo" d="M100 22L176 78 148 168H52L24 78Z"/>' + ESTR.map(([x, y], i) => '<path class="es" style="--i:' + i + '" d="M' + x + ' ' + (y - 13) + 'L' + (x + 13) + ' ' + y + ' ' + x + ' ' + (y + 13) + ' ' + (x - 13) + ' ' + y + 'Z"/>').join('') + '</svg>';
 
 
const AK = 'quinteto-mando-arte', DE5 = ['Ahri', 'Aatrox', 'Jinx', 'Lee Sin', 'Thresh'], limpia = l => (Array.isArray(l) ? l : []).filter(c => ALL.includes(c)).slice(0, 4); let AR = [], aI = 0, aT = 0;
try { AR = limpia(JSON.parse(localStorage.getItem(AK))); } catch {}
function mios(l) { l = limpia(l); if (!l.length || l.join() === AR.join()) return; const era = AR[aI]; AR = l; aI = Math.max(0, l.indexOf(era)); try { localStorage.setItem(AK, JSON.stringify(l)); } catch {} }
const deArte = () => AR.length ? AR : DE5;
 
let puesta = '', cual = 0; function fondo(si) {
  document.body.classList.toggle('esc', si); if (!si) return; const L = deArte(), c = L[aI % L.length]; if (c === puesta) return; puesta = c;
  const u = arte(c, 'centered'), i = new Image(); i.onload = () => { if (puesta !== c) return; const f = $('fo').children; cual ^= 1; f[cual].style.backgroundImage = 'url(' + u + ')'; f[cual].className = 'si'; f[cual ^ 1].className = ''; document.documentElement.style.setProperty('--arte', 'url(' + u + ')'); }; i.src = u;
}
 
setInterval(() => { if (E?.f !== 'Matchmaking' || document.hidden || !document.body.classList.contains('esc') || Date.now() - aT < 9e3 || matchMedia('(prefers-reduced-motion:reduce)').matches) return; aT = Date.now(); aI = (aI + 1) % deArte().length; fondo(true); }, 1e3);
const GE = [[120, 30], [205.6, 92.2], [172.9, 192.8], [67.1, 192.8], [34.4, 92.2]], PEN = 'M120 30L205.6 92.2 172.9 192.8H67.1L34.4 92.2Z', gema = (x, y, i, r = 19) => { const q = (a, b, c, d, k) => '<path class="g' + k + '" d="M' + x + ' ' + y + 'L' + (x + a) + ' ' + (y + b) + ' ' + (x + c) + ' ' + (y + d) + 'Z"/>'; return '<g class="ge" style="--i:' + i + '"><path class="ga" d="M' + x + ' ' + (y - r - 4) + 'L' + (x + r + 4) + ' ' + y + ' ' + x + ' ' + (y + r + 4) + ' ' + (x - r - 4) + ' ' + y + 'Z"/><g class="gl">' + q(-r, 0, 0, -r, 1) + q(0, -r, r, 0, 2) + q(-r, 0, 0, r, 3) + q(0, r, r, 0, 4) + '</g></g>'; };
 
const insignia = (m, dentro = '') => '<div class="ins ' + m + '"><svg viewBox="0 0 240 240" aria-hidden="true"><path class="pf" d="' + PEN + '"/><path class="pl" d="M120 30L172.9 192.8 34.4 92.2H205.6L67.1 192.8Z"/><path class="pb" d="' + PEN + '"/><path class="pt" pathLength="100" d="' + PEN + '"/>' + (m === 'busca' ? '<path class="pc" pathLength="100" d="' + PEN + '"/>' : '') + GE.map(([x, y], i) => gema(x, y, i)).join('') + (dentro ? '' : '<g class="cr"><path d="M120 88L143 121H97Z"/><path d="M120 158L143 125H97Z"/></g>') + '</svg>' + dentro + '</div>';
const metaH = () => { const p = X?.mi?.p; return p ? '<div class="met"><h2>Para esta partida: ' + esc(p[0][0].toLowerCase() + p[0].slice(1)) + '</h2>' + (p[1] ? '<p>' + esc(p[1]) + '</p>' : '') + '</div>' : ''; };
const escena = (m, t, x, b = '', mas = '', dentro = '') => '<div class="esce">' + insignia(m, dentro ? dentro : m === 'busca' && bus ? '<b id="busS" role="timer" aria-label="Tiempo buscando"></b>' : '') + '<h1>' + t + '</h1><p>' + x + '</p>' + mas + (b ? '<div class="ac">' + b + '</div>' : '') + '</div>';
const nada = (t, x, b = '', va = '') => '<div class="nada">' + cielo(va) + '<h1>' + t + '</h1><p>' + x + '</p>' + (b ? '<div class="ac">' + b + '</div>' : '') + '</div>';
function pinta() {
  $('red').textContent = !g ? 'Sin conectar' : red === 'otra' ? 'Abierto en otra pestaña' : red !== 'si' ? 'Conectando…' : !pc ? 'Tu PC no está conectada' : E?.sel ? faseT(E.sel) : 'Conectado a tu PC'; document.body.classList.toggle('sel', !!(pc && E?.sel && tab === 'p')); $('red').className = pc && red === 'si' ? 'si' : '';
  const v = $('v'), lol = pc && E && E.estado === 'ok'; $('tabs').hidden = !lol; for (const b of $('tabs').children) b.setAttribute('aria-pressed', b.dataset.tab === tab); $('tabs').children[1].hidden = !E?.ch; $('tcT').textContent = E?.sel ? 'Equipo' : 'Sala'; const nu = nuevos(); $('tcN').hidden = !nu; $('tcN').textContent = nu > 9 ? '9+' : nu; $('tcN').title = nu + (nu === 1 ? ' mensaje nuevo' : ' mensajes nuevos');
  if (!hayPartida()) $('lis').hidden = true; else pintaLis();
  pintaSon(); fondo(!!(pc && E?.estado === 'ok' && !E.sel && tab === 'p' && !enModos() && !invi));
  if (!g) return pon(v, nada('Conecta este celular', 'En tu PC abre Quinteto, entra a Cuenta y toca «LoL desde tu celular». Sale un código: léelo con la cámara de este teléfono.') + '<p class="pie">El código sirve una sola vez. Si ya lo usaste o venció, pide otro en la PC.</p>');
  if (red === 'otra') return pon(v, nada('El control está abierto en otra pestaña', 'Usa esa, o sigue en esta.', '<button type="button" class="main" data-h="aqui">Usar esta</button>'));
  if (red !== 'si') return pon(v, nada('Conectando…', 'Si tarda, revisa el internet de este celular.')); if (!pc) return pon(v, nada('Abre Quinteto en tu PC', 'Tiene que estar abierta para que esto funcione. Se conecta sola.', '<button type="button" data-h="olvida">Desconectar este celular</button>'));
  if (!E) return pon(v, nada('Leyendo LoL…', '')); if (E.estado !== 'ok') return pon(v, nada('LoL está cerrado', 'Ábrelo en tu PC y entra a tu cuenta.'));
  if (tab === 'c' && E.ch) return pintaCS(v); if (tab === 'a') return chat ? pintaChat() : pintaAm(); if (v.dataset.s === 'cs') v.dataset.s = ''; if (E.sel) return pintaSel(v);
  if (E.k >= 2 && (SUELTO.includes(E.f) || E.f === 'Lobby' && E.sala)) return pintaCola(v);
  const f = E.f, prueba = avB() + (avS ? '' : '<button type="button" data-h="prueba">Probar el sonido</button>');
  const como = avS ? 'Puedes apagar la pantalla: te llega una notificación.' : 'Deja esta página abierta. Suena, vibra y sale el botón para aceptar.';
  pon(v, f === 'InProgress' || f === 'GameStart' || f === 'Reconnect' ? escena('listo', 'Tu partida ya empezó', 'Hora de volver a la PC.')
    : f === 'ReadyCheck' ? escena('listo', E.yo === 'Declined' ? 'Rechazaste la partida' : E.yo === 'Accepted' ? 'Aceptaste' : 'Partida encontrada', E.yo === 'Declined' ? 'Para jugar, vuelve a buscar partida.' : 'Faltan los demás. Si alguien no acepta, la búsqueda sigue sola.', '', E.yo === 'Accepted' ? metaH() : '')
    : f === 'Matchmaking' ? pF && E.pena?.t === 'baja' ? escena('busca', 'Cola de baja prioridad', penaT(E.pena), cancB, '', '<b id="penS" role="timer" aria-label="Tiempo que falta"></b>') : escena('busca', 'Buscando partida', modoT() + como, cancB + avB().replace(' class="main"', ''), metaH())
    : escena('listo', f === 'Lobby' ? 'Estás en la sala' : 'Todo listo', (avS ? 'Cuando LoL encuentre partida te llega una notificación, aunque la pantalla esté apagada.' : 'Cuando LoL encuentre partida, aquí sale el botón para aceptarla.') + (E.k >= 2 ? '' : ' Para buscar partida y escoger el modo desde aquí, actualiza Quinteto en tu PC.'), prueba)); reloj();
}
 
function pintaLis() { const e = $('lis'); e.hidden = false; fondo(true); pon(e, '<span class="ray" aria-hidden="true"></span>' + insignia('hay', '<b id="lisS" role="timer" aria-label="Segundos para aceptar"></b>') + '<h1 id="lisT">Partida encontrada</h1><div class="ac"><span class="bri"><button type="button" class="acepta" data-h="acepta"' + (YA(ocup) ? ' disabled' : '') + '>' + (ocup === 'aceptar' ? 'Aceptando…' : 'Aceptar') + '</button></span><button type="button" class="rec" data-h="rechaza"' + (YA(ocup) ? ' disabled' : '') + '>Rechazar</button></div>'); reloj(); }
let rjK = '', rjT = 0;
function reloj() { const s = Math.max(0, (fin - Date.now()) / 1000), b = $('lisS'), c = $('selS'), q = $('rjA'), z = $('busS');
  if (b) { const p = Math.min(100, s / 12 * 100), e = b.parentNode; b.textContent = s > 0 ? Math.ceil(s) : ''; e.querySelector('.pt').style.strokeDasharray = p + ' 100'; e.querySelectorAll('.ge').forEach((x, i) => x.classList.toggle('no', p <= i * 20)); e.classList.toggle('ya', s < 4); }
  if (z && bus) z.textContent = mmss((Date.now() - bus) / 1000); const pe = $('penS'); if (pe) pe.textContent = mmss(Math.ceil((pF - Date.now()) / 1000));
  $('rj').hidden = !E?.sel || !pc || !fin; c.textContent = Math.ceil(s); $('rj').className = s < 8 ? 'ya' : ''; const k = E?.sel ? E.sel.id + E.sel.fase + E.sel.turno : ''; if (k !== rjK || s > rjT + 1) { rjK = k; rjT = s; } q.style.strokeDasharray = Math.min(100, s / (rjT || 1) * 100) + ' 100'; }
setInterval(reloj, 250); addEventListener('scroll', () => document.body.classList.toggle('baj', scrollY > 16), {passive: true});

 
const mmss = t => { t = Math.max(0, Math.floor(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }, junta = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' y ' + l.at(-1);
 
const FINAL = ['WaitingForStats', 'PreEndOfGame', 'EndOfGame'], SUELTO = ['None', ...FINAL], enModos = () => E?.k >= 2 && (SUELTO.includes(E.f) || E.f === 'Lobby' && eli);
 
const MODO = {420: ['SoloQ', 'Sube de rango, solo o en dúo', 'Yasuo', 0], 440: ['Flex', 'Sube de rango con tu equipo', 'Garen', 0], 710: ['Clasificatorias de 5', 'Los cinco del mismo equipo', 'Azir', 0], 400: ['Reclutamiento', 'Normal, con baneos y líneas', 'Ahri', 1], 480: ['Partida casual', 'Más corta y sin baneos', 'Teemo', 1], 450: ['ARAM', 'Un carril, campeones al azar', 'Braum', 2], 2400: ['ARAM: Caos', 'ARAM con aumentos', 'Jinx', 2], 1750: ['', 'Combates por rondas', 'Sett', 2]}, GRU = ['Clasificatorias', 'Normales', 'Otros modos'];
const nomM = q => MODO[q]?.[0] || MD?.find?.(x => x.q === q)?.n || (q === 1750 ? 'Arena' : 'Tu sala'), modoT = () => { const e = E.cola?.est; return esc([E.sala ? nomM(E.sala.q) : '', e > 0 ? 'LoL calcula ' + mmss(e) : ''].filter(Boolean).join('. ')) + (E.sala || e > 0 ? '. ' : ''); };
function traeM() { if (MD === 0 || MD && Date.now() - mdT < 3e5) return; const era = MD; MD = MD || 0; mdT = Date.now(); orden('modos').then(r => { if (r?.estado !== 'ok') throw 0; MD = r.l; pinta(); }).catch(() => { MD = era; mdT = 0; if (!era) setTimeout(pinta, 3e3); }); }
const cancB = '<button type="button" class="canc" data-h="cancela">Cancelar búsqueda</button>';
 
const QUEPASA = [[/SIZE/, 'no se puede con esta cantidad de personas'], [/LEVEL/, 'a alguien de la sala le falta nivel'], [/DIVISION|MMR|TIER|RANK/, 'los rangos de la sala no lo permiten'], [/CHAMPION/, 'a alguien de la sala le faltan campeones'], [/DISABLED|UNAVAILABLE/, 'ese modo está cerrado ahora']];
const penaT = p => { const q = [...p.yo ? ['ti'] : [], ...p.n || []].map(esc), a = q.length === 1 && p.yo ? 'te hace' : q.length ? 'hace' : 'los hace', b = q.length === 1 && p.yo ? '' : q.length ? ' a ' + junta(q) : ''; return p.t === 'baja' ? 'LoL ' + a + ' esperar' + b + ' antes de buscar, por salir de partidas o quedarse ausente. ' + (pF ? 'Cuando el reloj llegue a cero, la búsqueda empieza sola. Si cancelas, la espera vuelve a empezar.' : 'Son ' + mmss(p.total) + ' cada vez que buscas.') : p.t === 'espera' ? 'LoL ' + a + ' esperar' + b + (/DODG/.test(p.por) ? ', por salir de una selección.' : ', por una penalización.') : 'Motivo: ' + (QUEPASA.find(x => x[0].test(p.por))?.[1] || 'LoL no lo explica. Míralo en la PC') + '.'; };
const penaH = p => !p || p.t === 'espera' && !pF ? '' : '<div class="pen" role="status">' + (p.t === 'espera' ? '<b id="penS" role="timer" aria-label="Tiempo que falta"></b>' : '') + '<div><h2>' + (p.t === 'baja' ? 'Cola de baja prioridad' : p.t === 'espera' ? 'Todavía no se puede buscar' : 'LoL no deja buscar') + '</h2><p>' + penaT(p) + '</p></div></div>';
const LINS = ['top', 'jungle', 'middle', 'bottom', 'utility', 'fill'], nL = r => r === 'fill' ? 'Cualquiera' : LN[r] || '';
const lineasL = () => LP || [E.sala.a, E.sala.b].filter(Boolean), listaL = l => l[0] === 'fill' || l.length === 2;
 
function tocaL(r) { let l = [...lineasL()]; if (l.includes(r)) l = l.filter(x => x !== r); else if (l[0] === 'fill') l = [r, 'fill']; else if (l.length < 2) l.push(r); else l[1] = r; if (l[0] === 'fill') l = ['fill']; ponL(l); }
async function ponL(l) { LP = l; pinta(); if (!l.length) return; if (ocup === 'lineas') { sigL = l; return; } const r = await haz('lineas', {t: l[0], h: l[1] || ''}, {tarde: 'Ya no estás en la sala.', no: 'LoL no dejó cambiar tus líneas.'}), s = sigL; sigL = null; if (s) return ponL(s); if (r?.estado !== 'ok') { LP = null; pinta(); } }
function pintaCola(v) {
  const s = E.sala; traeM();
  if (enModos()) return pon(v, '<div class="cab"><h1>¿Qué quieres jugar?</h1>' + (eli ? '<button type="button" data-h="noeli" aria-label="Volver a la sala">‹</button>' : '') + '</div>' + (FINAL.includes(E.f) ? '<button type="button" class="main otra" data-h="otra"' + (ocup ? ' disabled' : '') + '>Volver a la sala</button>' : '') + (!MD ? '<p>Leyendo los modos abiertos…</p>' : GRU.map((g, i) => { const l = MD.filter(x => (MODO[x.q]?.[3] ?? 2) === i); return l.length ? '<h2>' + g + '</h2><div class="mos">' + l.map(x => { const m = MODO[x.q] || ['', '', 'Ryze']; return '<button type="button" data-q="' + x.q + '"' + (s?.q === x.q ? ' aria-current="true"' : '') + (ocup ? ' disabled' : '') + ' style="--u:url(' + esc(arte(m[2])) + ')"><b>' + esc(m[0] || x.n) + '</b><small>' + (ocup === 'modo' && queM === x.q ? 'Abriendo…' : esc(m[1])) + '</small></button>'; }).join('') + '</div>' : ''; }).join('')) + '<div class="ac2">' + avB().replace(' class="main"', '') + '</div>');
  if (invi) return pintaInv(v, s);
  const l = lineasL(), falta = s.pos && !listaL(l), p = E.pena, no = p?.t === 'espera' && pF, solo = s.m.length < 2;
  pon(v, '<div class="sa"><div class="sat"><div><h1>' + esc(s.perso ? 'Partida personalizada' : nomM(s.q)) + '</h1><p>' + (solo ? 'Solo tú en la sala.' : 'Son ' + s.m.length + ' en la sala.') + '</p></div>' + (s.lid || solo ? '<button type="button" data-h="eli">Cambiar modo</button>' : '') + '</div>'
    + penaH(p) + (solo ? '' : '<ul class="gen">' + s.m.map(m => '<li class="' + (m.yo ? 'yo' : '') + '"><b>' + esc(m.yo ? 'Tú' : m.n || 'Invitado') + '</b><small>' + (s.pos ? m.a ? [m.a, m.b].filter(Boolean).map((r, i) => i && r === 'fill' ? 'cualquiera' : nL(r)).join(' o ') : 'Sin línea' : '') + '</small>' + (m.lid ? '<i>Lleva la sala</i>' : '') + '</li>').join('') + '</ul>')
    + (libres(s) ? enviadas(s).map(x => '<p class="env"><b>' + esc(x.n || 'Tu amigo') + '</b><small>Invitación enviada</small></p>').join('') + '<button type="button" class="invb" data-h="invi"><b>Invitar amigos</b><small>' + (libres(s) === 1 ? 'Queda 1 lugar' : 'Quedan ' + libres(s) + ' lugares') + '</small></button>' : '')
    + (s.pos ? '<h2 id="lnT">' + (l.length && !falta ? 'Tus líneas' : l.length ? 'Falta tu segunda línea' : 'Elige dos líneas') + '</h2><div class="lns" role="group" aria-labelledby="lnT">' + LINS.map(r => { const i = l.indexOf(r); return '<button type="button" data-ln="' + r + '" aria-pressed="' + (i >= 0) + '">' + nL(r) + (i >= 0 ? '<i>' + (i + 1) + '.ª</i>' : '') + '</button>'; }).join('') + '</div>' : '')
    + (s.q === 480 ? '<h2>Tus campeones</h2>' + (s.sl.length ? '<div class="cas">' + s.sl.map(x => '<span>' + pic(nom(x.c), 44) + '<b>' + esc(nom(x.c)) + '</b><small>' + nL(x.r) + '</small></span>').join('') + '</div><p class="pie">LoL guarda los últimos que pusiste. Se cambian en la PC.</p>' : '<p>En este modo se eligen antes de buscar, en la PC.</p>') : '')
    + '<div class="ac2">' + avB().replace(' class="main"', '') + '<button type="button" class="sinb" data-h="salir"' + (ocup ? ' disabled' : '') + '>Salir de la sala</button></div>'
    + '<div class="fijo">' + (s.perso ? '<p>Esta partida se empieza desde la PC.</p>' : s.lid ? '<button type="button" class="main fij" data-h="busca"' + (ocup || falta || no ? ' disabled' : '') + '>' + (ocup === 'buscar' ? 'Un momento…' : falta ? 'Primero elige tus líneas' : 'Buscar partida') + '</button>' : '<p>Solo ' + esc(s.m.find(m => m.lid)?.n || 'quien creó la sala') + ' puede buscar partida.</p>') + '</div></div>'); reloj();
}
let queM = 0;
 
 
const env = new Map(), libres = s => E.k >= 3 && s.inv && !s.perso ? Math.max(0, s.max - s.m.length) : 0, enviadas = s => (s.ip || []).filter(x => x.e === 'Pending' && !s.m.some(m => m.id && m.id === x.id));
const JUEGO = [[/^inGame|^tutorial/, 'En partida'], [/^championSelect|^teamSelect/, 'Eligiendo campeón'], [/^inQueue/, 'Buscando partida'], [/^hosting/, 'En una sala'], [/^spectating/, 'Viendo una partida']], esta = x => (x.e === 'dnd' || x.e === 'chat') && JUEGO.find(j => j[0].test(x.g || ''))?.[1] || EST[x.e] || 'Desconectado';
function pintaInv(v, s) {
  const l = (AM || []).filter(x => x.inv), hay = libres(s), fuera = (AM || []).length - l.length;
  pon(v, '<div class="cab"><button type="button" data-h="noinvi" aria-label="Volver a la sala">‹</button><h1>Invitar amigos</h1></div><p>' + esc(nomM(s.q)) + '. ' + (hay ? hay === 1 ? 'Queda 1 lugar.' : 'Quedan ' + hay + ' lugares.' : s.inv ? 'La sala está llena.' : 'Solo quien lleva la sala puede invitar.') + '</p>'
    + (!AM ? '<p>Leyendo tu lista de amigos…</p>' : l.length ? '<ul class="inv">' + l.map(x => { const d = s.m.some(m => m.id === x.id), i = s.ip?.find(y => y.id === x.id)?.e, p = !d && (i === 'Pending' || Date.now() - (env.get(x.id) || 0) < 4e3);
      return '<li><div><b>' + esc(x.n) + '</b><small class="' + esc(x.e) + '">' + (i === 'Declined' && !p && !d ? 'Rechazó la invitación' : esta(x)) + '</small></div>' + (d ? '<i>En la sala</i>' : p ? '<i>Invitado</i>' : hay ? '<button type="button" data-inv="' + esc(x.id) + '"' + (ocup ? ' disabled' : '') + ' aria-label="Invitar a ' + esc(x.n) + '">' + (ocup === 'invita' && aQ === x.id ? 'Un momento…' : i === 'Declined' ? 'Otra vez' : 'Invitar') + '</button>' : '') + '</li>'; }).join('') + '</ul>' : '<p>Ninguno de tus amigos tiene LoL abierto en la PC ahora.</p>')
    + (AM && fuera ? '<p class="pie">Solo salen los que tienen LoL abierto en la PC.</p>' : ''));
}
let aQ = '';
 
const nuevos = () => E?.ch ? Math.max(0, E.ch.o - (vC.id === E.ch.id ? vC.o : 0)) : 0; function leido() { if (tab === 'c' && E?.ch && !document.hidden) vC = {id: E.ch.id, o: E.ch.o}; }
function pintaCS(v) {
  const c = E.ch, s = E.sel, k = 'cs'; if (v.dataset.s !== k || !$('cl')) { v.__h = ''; pon(v, '<div class="cab"><h1 id="csT"></h1></div><div id="csV"></div><div id="cl" aria-live="polite"></div><form id="cf"><input id="cx" maxlength="500" placeholder="Escribe un mensaje" aria-label="Mensaje" autocomplete="off" enterkeyhint="send"><button class="main">Enviar</button></form>'); v.dataset.s = k; }
  pon($('csT'), s ? 'Chat de tu equipo' : 'Chat de la sala'); pon($('csV'), s?.turno && !s.fijo ? '<button type="button" class="main tur" data-tab="p">' + faseT(s) + '. Ir al Draft</button>' : '');
  let de = ''; const e = $('cl'), abajo = e.scrollHeight - e.scrollTop - e.clientHeight < 60, h = c.l.length ? c.l.map(m => { const q = m.yo ? '' : m.n || (s ? nomQ(deQ(m.i)) : 'Tu compañero'), b = q && q !== de ? '<b>' + esc(q) + '</b>' : ''; de = q; return '<p class="' + (m.yo ? 'yo' : '') + '">' + b + esc(m.x) + '</p>'; }).join('') : '<p class="vac">' + (s ? 'Todavía nadie escribió.' : E.sala?.m.length > 1 ? 'Todavía nadie escribió en la sala.' : 'Estás a solas en la sala. Cuando entre alguien, le escribes aquí.') + '</p>';
  if (e.__h !== h) { const era = e.__h; pon(e, h); if (abajo || !era) e.scrollTop = e.scrollHeight; } $('cf').lastChild.disabled = !!ocup;
}

let LK = '';
const quien = () => {
  const s = E.sel, t = s.turno === 'ban' ? 'ban' : 'pick', k = t + [...s.eq || [], ...s.riv || []].map(x => x.c), pide = () => orden('lista', {t}).then(r => { if (r?.estado !== 'ok') throw 0; LI[t] = r.l; pinta(); });
  if (!LI[t] && LI[t] !== 0) { LI[t] = 0; LK = k; pide().catch(() => setTimeout(() => { LI[t] = undefined; pinta(); }, 3e3)); } else if (LI[t] && LK !== k) { LK = k; pide().catch(() => {}); } return LI[t] || [];
};
 
const LN = {top: 'Top', jungle: 'Jungla', middle: 'Mid', bottom: 'ADC', utility: 'Soporte'}, NR = ['top', 'jungle', 'middle', 'bottom', 'utility'], CT = {turno: 'orden de selección', linea: 'línea', campeon: 'campeón'};
const deQ = i => E.sel.eq?.find(x => x.i === i), nomQ = x => !x ? 'Tu compañero' : x.n || (LN[x.r] ? 'Tu ' + LN[x.r].toLowerCase().replace('adc', 'ADC') : nom(x.c) ? 'Quien lleva ' + nom(x.c) : 'Tu compañero'), puesto = x => E.sel.eq.indexOf(x) + 1 + '.º';
 
const trato = c => { const o = deQ(c.i), yo = E.sel.eq?.find(x => x.yo); return !o || !yo ? '' : c.t === 'turno' ? 'Elegirías ' + puesto(o) + ' en vez de ' + puesto(yo) : c.t === 'linea' ? 'Irías a ' + (LN[o.r] || 'su línea') + ' en vez de ' + (LN[yo.r] || 'la tuya') : 'Jugarías ' + (nom(o.c) || 'su campeón') + ' en vez de ' + (nom(yo.c) || 'el tuyo'); };
function piden() { const l = (E.sel?.cam || []).filter(c => c.e === 'RECEIVED').map(c => c.t + c.id); if (l.some(x => !vistos.has(x))) { pita(); vibra([200, 100, 200]); } vistos = new Set(l); }
const bC = (c, h, t, m = '') => '<button type="button"' + (m ? ' class="main"' : '') + ' data-ct="' + c.t + '" data-ci="' + c.id + '" data-ch="' + h + '"' + (ocup ? ' disabled' : '') + '>' + t + '</button>';
const pideH = s => (s.cam || []).filter(c => c.e !== 'AVAILABLE').sort((a, b) => (b.e === 'RECEIVED') - (a.e === 'RECEIVED')).map(c => { const o = deQ(c.i), re = c.e === 'RECEIVED'; return '<div class="pid' + (re ? ' re' : '') + '" role="' + (re ? 'alert' : 'status') + '"><h2>' + (re ? esc(nomQ(o)) + ' quiere cambiar de ' + CT[c.t] + ' contigo' : 'Pediste cambio de ' + CT[c.t] + '. Falta que acepten') + '</h2><p>' + esc(trato(c)) + '</p><div>' + (re ? bC(c, 'aceptar', 'Aceptar', 1) + bC(c, 'rechazar', 'Rechazar') : bC(c, 'cancelar', 'Cancelar')) + '</div></div>'; }).join('');
const equipoH = s => '<ol class="eq">' + s.eq.map((x, i) => { const c = x.c || x.q, l = (s.cam || []).filter(k => k.i === x.i && k.e === 'AVAILABLE'); return '<li' + ' class="' + (x.yo ? 'yo' : '') + (nom(c) ? ' ar' : '') + (x.l ? '' : ' q') + '"' + (nom(c) ? ' style="--u:url(' + esc(arte(nom(c), 'centered')) + ')"' : '') + '><i>' + (i + 1) + '</i>' + (nom(c) ? '<span class="ep' + (x.l ? '' : ' q') + '">' + pic(nom(c), 48) + '</span>' : '<span class="ep va"></span>') + '<div><b>' + esc(x.yo ? 'Tú' : x.n || nom(x.c) || LN[x.r] || 'Compañero') + '</b><small>' + [LN[x.r], x.b ? 'baneando' : x.p ? 'eligiendo' : x.l ? nom(x.c) : nom(c) ? 'quiere ' + nom(c) : 'sin elegir'].filter(Boolean).map(esc).join(', ') + '</small></div>' + (l.length ? '<p>' + l.map(k => bC(k, 'pedir', k.t === 'turno' ? 'Cambiar orden' : 'Cambiar ' + CT[k.t])).join('') + '</p>' : '') + '</li>'; }).join('') + '</ol><p class="pie">Van en el orden en que eligen. ' + ((s.cam || []).some(k => k.e === 'AVAILABLE') ? 'Tu compañero tiene que aceptar en su LoL.' : 'Los botones para cambiar salen cuando LoL los permite.') + '</p>';
 
function tocaD(z, b, v) {
  const d = b.dataset, s = E?.sel; if (!s || ocup && ocup !== 'marcar') return;
  if (d.arc && s.aram) { const c = NUM[ALL.indexOf(d.arc)]; if (c && c !== s.c && (s.cartas?.includes(c) || s.banca.includes(c))) return tomaC(c); }
  if (d.pk || d.vb) { const c = NUM[ALL.indexOf(d.c || d.vb)], ban = s.turno === 'ban'; if (d.vb ? !ban : ban) return di(ban ? 'Ahora te toca banear.' : 'Se banea en tu turno.'); if (s.fijo) return di('Ya bloqueaste campeón. Para cambiarlo, pídeselo a un compañero en «Equipo».'); if (d.pk && s.r && NR[+d.pk] !== s.r) return di('Ese es para otra línea. Toca la tuya para ver tus opciones.'); if (c) marcaC(c); return; }
  b.style.opacity = '.5'; const f = () => { b.style.opacity = ''; }; haz('toca', v === undefined ? {z} : {z, v}, {viejo: 'El Draft cambió. Toca otra vez.', tarde: 'La selección ya terminó.'}).then(f, f);
}
 
const NOP = {baneado: 'Ese campeón ya está baneado.', elegido: 'Ese campeón ya lo eligió otra persona.', 'lo-quieren': 'Un compañero quiere jugar ese campeón y LoL no deja banearlo.', 'no-tienes': 'LoL no te deja usar ese campeón: puede que no lo tengas en esta cuenta.', no: 'LoL no lo dejó. Prueba otra vez o hazlo en la PC.'};
let sigueM = 0; const marcaL = () => E?.sel ? E.sel.turno ? E.sel.marca : E.sel.quiere || 0 : 0;
async function marcaC(c) { marca = c; vibra(15); if (ocup === 'marcar') { sigueM = c; return pinta(); } const r = await haz('marcar', {t: E.sel.turno || 'pick', c}, {tarde: 'Tu turno ya pasó.', ...NOP}), s = sigueM; sigueM = 0; if (s && s !== c && E?.sel && !E.sel.fijo) return marcaC(s); if (r?.estado !== 'ok') { marca = marcaL(); pinta(); } }
 
function tomaC(c) { const s = E.sel; if (s.cartas?.length && !s.fijo) { if (s.cartas.includes(c)) marcaC(c); else di('Primero elige una de tus cartas. Después puedes cambiarla por uno de la banca.'); return; } vibra(15); toma = c; haz('cambiar', {c}, {error: 'No se pudo: puede que ya lo tomara otra persona.'}, () => di('Ahora llevas a ' + nom(c) + '.')).finally(() => { toma = 0; pinta(); }); }
let toma = 0; const faseT = s => s.turno === 'ban' ? 'Te toca banear' : s.turno === 'pick' ? 'Te toca elegir' : s.fijo ? 'Campeón listo' : 'Espera tu turno';
 
function portadaH(s, ya, ban, me) {
  const c = ya ? s.c : marca || s.c, n = nom(c), sk = ya && s.sk && Math.floor(s.sk / 1000) === c ? SK?.l?.find(x => x.id === s.sk || x.ch.some(y => y.id === s.sk))?.id ?? (SK?.l ? c * 1000 : s.sk) : c * 1000, u = n && 'https://ddragon.leagueoflegends.com/cdn/img/champion/centered/' + interno(n) + '_' + sk % 1000 + '.jpg';
  const ro = (x, r) => { const k = x.c || x.q || 0; return '<i class="' + (r ? 'r' : 'a') + (x.yo ? ' yo' : '') + (x.b || x.p ? ' tu' : '') + (!x.c || !r && !x.l ? ' q' : '') + '">' + (nom(k) ? pic(nom(k), 34) : '') + '</i>'; };
  return '<div class="he' + (ban ? ' ban' : '') + (n ? '' : ' va') + '">' + (n ? '<span class="hi" style="background-image:url(' + esc(u) + ')"></span>' : cielo('to')) + '<h1>' + esc(n || LN[s.r] || 'Selección') + '</h1><p>' + [n ? LN[s.r] : '', me && !s.aram && !ya ? (n && LN[s.r] ? 'eliges ' : 'Eliges ') + puesto(me) : '', n && ya ? sk % 1000 ? SK?.l?.find(x => x.id === sk)?.n : '' : ''].filter(Boolean).map(esc).join(', ') + '</p></div>'
    + (me ? '<button type="button" class="tira" data-v="q" aria-label="Ver tu equipo"><span>' + s.eq.map(x => ro(x)).join('') + '</span>' + (s.riv?.length && (!s.aram || s.riv.some(x => x.c)) ? '<span>' + s.riv.map(x => ro(x, 1)).join('') + '</span>' : '') + '</button>' : '');
}
function pintaSel(v) {
  const s = E.sel, ban = s.turno === 'ban', B = X?.b, c = s.c, n = nom(c), ca = s.cartas || [], ya = s.fijo || s.aram && !ca.length, me = s.eq?.find(x => x.yo); if (ya) traeSK(c);
  if (v.dataset.s !== 'sel' || !$('sel')) { v.__h = ''; pon(v, '<div id="sel"><div class="cab" id="sc"></div><div id="sr"></div><div id="st" role="group" aria-label="Partes del Draft"></div><div id="sm"></div><div id="sg"></div><div id="se" hidden></div><div id="sb"></div></div>'); v.dataset.s = 'sel'; }
  pon($('sc'), portadaH(s, ya, ban, me)); reloj(); pon($('sr'), pideH(s));
  const L = [['d', 'Draft'], ...ya && !s.aram ? [] : [['e', s.aram && ya ? 'Cambiar' : 'Elegir']], ...c ? [['b', 'Build']] : [], ...me ? [['q', 'Equipo']] : [], ...c && ya ? [['k', 'Aspecto']] : []]; if (!L.some(x => x[0] === ver)) ver = ya && c ? 'b' : 'd';
  pon($('st'), L.map(([k, t]) => '<button type="button" data-v="' + k + '" aria-pressed="' + (ver === k) + '">' + t + '</button>').join(''));
   
  const esp = (ver === 'd' || ver === 'b') && RF.hay(); if (esp) RF.en($('se'), ver); const vac = esp && ver === 'b' && RF.trae('#vbox')?.hidden !== false && !RF.trae('#arb')?.childElementCount; $('se').hidden = !esp || vac;
  if (ver !== 'e' || ya) pon($('sm'), '');
  if (ver === 'e' && !ya) {
    const l = ca.length ? ca : quien(), sg = ca.length ? [] : (ban ? X?.ban : X?.sug)?.filter(x => !l.length || l.includes(x[0])) || [];
    if (ca.length) pon($('sm'), ''); else if (!$('bus')) pon($('sm'), '<input id="bus" type="search" placeholder="Buscar campeón" aria-label="Buscar campeón" autocomplete="off" value="' + esc(q) + '">');
    const f = ca.length ? '' : plano(q), t = l.filter(x => !f || plano(nom(x)).includes(f)).sort((a, b) => nom(a).localeCompare(nom(b)));
    pon($('sg'), (ca.length ? '<h2>Los que te salieron</h2>' : sg.length && !f ? '<h2>' + (ban ? 'Los más fuertes de ' + esc(X.lin || 'tu línea') : 'Recomendados para ' + esc(X.lin || 'tu línea')) + '</h2><div class="gr">' + sg.map(x => carta(...x)).join('') + '</div><h2>Todos</h2>' : '') + (l.length ? t.length ? '<div class="gr">' + t.map(x => carta(x, s.aram && X?.le?.[x])).join('') + '</div>' : '<p>Ninguno disponible se llama así.</p>' : '<p>Leyendo los campeones…</p>'));
  } else if (ver === 'e') pon($('sg'), (!c ? '<p>LoL todavía no da los campeones. Salen aquí solos.</p>' : s.banca.length ? '<h2>Cambia a ' + esc(n) + ' por otro</h2><p>Toca uno de la banca y es tuyo. Puedes cambiar otra vez mientras quede tiempo.</p><div class="gr">' + porLe(s.banca).map(x => carta(x, X?.le?.[x], toma)).join('') + '</div>' : '<p>Ya tienes a ' + esc(n) + '. Cuando alguien deje un campeón en la banca, sale aquí para que lo tomes.</p>') + (s.dados > 0 ? '<button type="button" class="dado" data-h="dado"' + (ocup ? ' disabled' : '') + '>Relanzar (te ' + (s.dados === 1 ? 'queda 1' : 'quedan ' + s.dados) + ')</button>' : ''));
  else if (ver === 'q') pon($('sg'), equipoH(s));
  else if (ver === 'k') pintaAsp(s, c);
  else if (ver === 'd') pon($('sg'), esp ? '' : '<p>' + (PUEDE ? 'Trayendo el Draft de tu PC…' : 'Este navegador es muy viejo para enseñar el Draft. Actualízalo, o usa «Elegir» y «Build».') + '</p>');
  else pon($('sg'), esp && !vac ? '' : buildH(B, c, n));
   
  const m = !ya && marca && nom(marca), el = ver !== 'e', otro = t => '<button type="button" class="' + (m ? 'otr' : 'main fij' + (ban ? ' ban' : '')) + '" data-v="e">' + t + '</button>';
  pon($('sb'), ya || !m && !el ? '' : '<div class="fijo' + (m && el ? ' dos' : '') + '">' + (!m ? otro(ban ? 'Elegir a quién banear' : 'Elegir campeón') : (el ? otro('Elegir otro') : '') + (s.turno ? '<button type="button" class="main' + (ban ? ' ban' : '') + ' fij" data-h="fija"' + (ocup ? ' disabled' : '') + '>' + (ocup === 'fijar' ? 'Un momento…' : (ban ? 'Banear a ' : 'Bloquear a ') + esc(m)) + '</button>' : '<p>Tu equipo ve que quieres ' + esc(m) + '. El botón para bloquear sale en tu turno.</p>')) + '</div>');
}
 
function buildH(B, c, n) {
  const pu = X?.pu || {}, est = (k, t) => { const e = pu[k]; return '<button type="button" class="pz" data-p="' + k + '"' + (ocup || !B ? ' disabled' : '') + '><b>' + t + '</b><small class="' + (e === 'ok' ? 'si' : '') + '">' + (e === 'ok' ? 'Listo en LoL' : e === 'lleno' ? 'Sin espacio' : 'Tocar para poner') + '</small></button>'; };
  return '<section>' + (B ? '<div class="bu">' + (B.ru.length ? '<p>' + B.ru.map((u, i) => img(DD + 'img/' + u, i ? 30 : 44)).join('') + '</p>' : '') + '<p>' + B.hz.map(u => img(DD + X.v + '/img/spell/' + u, 36)).join('') + '</p><p>' + B.it.map(i => img(DD + X.v + '/img/item/' + i + '.png', 36)).join('') + '</p></div><button type="button" class="main" data-p="todo"' + (ocup ? ' disabled' : '') + '>' + (ocup === 'poner' ? 'Poniéndola…' : 'Poner todo en LoL') + '</button><div class="pzs">' + (B.ru.length ? est('runas', 'Runas') : '') + est('hechizos', 'Hechizos') + est('objetos', 'Objetos') + '</div>' : '<p>Buscando la mejor build de ' + esc(n) + '…</p>') + '</section>';
}
function traeSK(c) { if (SK === null && c) { SK = {de: c, l: null}; orden('aspectos').then(r => { if (r?.estado !== 'ok') throw 0; if (SK?.de === c) { SK.l = r.l.filter(x => x.c === c); pinta(); } }).catch(() => setTimeout(() => { if (SK && !SK.l) SK = null; }, 3e3)); } }
function pintaAsp(s, c) {
  traeSK(c); const sk = SK?.l || [], act = sk.find(x => x.id === s.sk || x.ch.some(y => y.id === s.sk));
  pon($('sg'), !SK?.l ? '<p>Leyendo tus aspectos…</p>' : sk.length < 2 ? '<p>Con este campeón solo tienes el aspecto original.</p>' : '<section><div class="sks">' + sk.map(x => '<button type="button" data-k="' + x.id + '" aria-pressed="' + (act?.id === x.id) + '"><img src="' + DD + 'img/champion/loading/' + esc(X?.dk || '') + '_' + x.id % 1000 + '.jpg" alt="" loading="lazy"><span>' + esc(x.n) + '</span></button>').join('') + '</div>' + (act?.ch.length ? '<div class="chs" role="group" aria-label="Colores">' + [{id: act.id, col: []}, ...act.ch].map((y, i) => '<button type="button" data-k="' + y.id + '" aria-pressed="' + (s.sk === y.id) + '" aria-label="' + (i ? 'Color ' + i : 'Color original') + '" style="--a:' + col(y.col[0]) + ';--b:' + col(y.col[1] || y.col[0]) + '"></button>').join('') + '</div>' : '') + '</section>');
}
const col = x => /^#[0-9a-f]{6}$/i.test(x || '') ? x : '#aeb8d6';

 
const EST = {chat: 'En línea', dnd: 'Ocupado', away: 'Ausente', mobile: 'En el celular'}; let amT = 0;
const traeAm = async () => { try { const r = await orden('amigos'); if (r?.estado === 'ok') AM = r.l; } catch {} if (tab === 'a' && !chat || invi) pinta(); }, traeCh = async () => { const de = chat; try { const r = await orden('chat', {id: de}); if (r?.estado === 'ok' && chat === de) { CH = r.l; pinta(); } } catch {} };
setInterval(() => { if (tab !== 'a' && !(invi && tab === 'p') || document.hidden || !pc || E?.estado !== 'ok') return; if (chat && tab === 'a') traeCh(); else if (++amT % 4 === 0) traeAm(); }, 3e3);
function pintaAm() { const v = $('v'); v.dataset.s = ''; if (!AM) return pon(v, nada('Leyendo tu lista de amigos…', '')); const l = AM.filter(x => x.e !== 'offline' || x.s), o = AM.length - l.length; pon(v, '<div class="cab"><h1>Amigos</h1></div>' + (l.length ? '<ul class="am">' + l.map(x => '<li><button type="button" data-a="' + esc(x.id) + '"><b>' + esc(x.n) + '</b><small class="' + esc(x.e) + '">' + esta(x) + '</small>' + (x.s ? '<i>' + (x.s === 1 ? '1 nuevo' : x.s + ' nuevos') + '</i>' : '') + '</button></li>').join('') + '</ul>' : '<p>No hay nadie conectado ahora.</p>') + (o ? '<p class="pie">' + (o === 1 ? 'Otro está desconectado.' : 'Otros ' + o + ' están desconectados.') + '</p>' : '')); }
function pintaChat() {
  const v = $('v'), a = AM?.find(x => x.id === chat); if (v.dataset.s !== chat || !$('cl')) { v.__h = ''; pon(v, '<div class="cab"><button type="button" data-h="atras" aria-label="Volver a Amigos">‹</button><h1>' + esc(a?.n || 'Mensajes') + '</h1></div><div id="cl" aria-live="polite"></div><form id="cf"><input id="cx" maxlength="500" placeholder="Escribe un mensaje" aria-label="Mensaje" autocomplete="off" enterkeyhint="send"><button class="main">Enviar</button></form>'); v.dataset.s = chat; }
  const e = $('cl'), h = !CH ? '<p>Leyendo…</p>' : CH.length ? CH.map(m => '<p class="' + (m.yo ? 'yo' : '') + '">' + esc(m.x) + '</p>').join('') : '<p class="vac">Todavía no hay mensajes de esta sesión de LoL.</p>'; if (e.__h !== h) { pon(e, h); e.scrollTop = e.scrollHeight; } $('cf').lastChild.disabled = !!ocup;
}

 
const LLENO = {lleno: 'LoL no tiene espacio para otra página de runas. Borra una en la PC.'};
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, s = E?.sel;
  if (d.tab) { tab = d.tab; leido(); chat = ''; $('v').dataset.s = ''; if (tab === 'a') traeAm(); pinta(); scrollTo(0, 0); }
  else if (d.h === 'acepta') haz('aceptar', {}, {tarde: 'Esa partida ya no está.'}); else if (d.h === 'rechaza') haz('rechazar', {}, {tarde: 'Esa partida ya no está.'});
  else if (d.h === 'prueba') { SO.calla(); const l = SO.A.e && await SO.golpe('hay'); if (!l && SO.A.e) pita(); vibra([350, 150, 350]); di(!SO.A.e ? 'Los avisos están en silencio: solo vibra.' : ac?.state === 'running' ? 'Así va a sonar.' : 'Este navegador no deja sonar. Mira la pantalla.'); }
  else if (d.v) { ver = d.v; pinta(); const y = $('st').getBoundingClientRect().top; if (y < 60) scrollBy(0, y - 60); }
  else if (d.ct && s) haz('cambio', {t: d.ct, c: +d.ci, h: d.ch}, {tarde: 'Ese cambio ya no está disponible.', no: 'LoL no dejó hacer el cambio.'}, () => di({pedir: 'Pedido. Falta que acepte.', aceptar: 'Listo, cambiaron.', rechazar: 'Rechazado.', cancelar: 'Cancelado.'}[d.ch]));
  else if (d.q) { queM = +d.q; if (E?.sala?.q === queM) { eli = false; return pinta(); } haz('modo', {c: queM}, {lider: 'Solo quien creó la sala cambia el modo.', muchos: 'Son demasiados para ese modo.', cerrado: 'Ese modo acaba de cerrar.', tarde: 'Ahora no se puede cambiar de modo.', no: 'LoL no dejó abrir ese modo. Puede que falte nivel o rango.'}, () => { eli = false; scrollTo(0, 0); }); }
  else if (d.ln) tocaL(d.ln); else if (d.h === 'eli') { eli = true; pinta(); scrollTo(0, 0); } else if (d.h === 'noeli') { eli = false; pinta(); scrollTo(0, 0); }
  else if (d.h === 'invi') { invi = true; traeAm(); pinta(); scrollTo(0, 0); } else if (d.h === 'noinvi') { invi = false; pinta(); scrollTo(0, 0); }
  else if (d.inv) { const i = aQ = d.inv; haz('invita', {id: i}, {tarde: 'Ya no estás en la sala.', permiso: 'Solo quien lleva la sala puede invitar.', lleno: 'La sala está llena.', ya: 'Ya está en la sala.', fuera: 'Ya no tiene LoL abierto en la PC.', no: 'LoL no envió la invitación. Prueba otra vez.'}, () => { env.set(i, Date.now()); setTimeout(pinta, 4200); }); }
  else if (d.h === 'busca') haz('buscar', {}, {lider: 'Solo quien creó la sala puede buscar.', lineas: 'Elige tus líneas primero.', tarde: 'Ya no estás en la sala.', no: 'LoL no dejó buscar. Si da un motivo, sale en esta pantalla.'}, () => scrollTo(0, 0));
  else if (d.h === 'cancela') haz('cancelar', {}, {tarde: 'La búsqueda ya había terminado.'}); else if (d.h === 'salir') haz('salir', {}, {tarde: 'Ya no estás en la sala.'}); else if (d.h === 'otra') haz('otra', {}, {tarde: 'Ya no estás en esa partida.', no: 'LoL todavía no deja volver a la sala. Prueba en unos segundos.'}, () => scrollTo(0, 0));
  else if (d.h === 'dado') haz('relanzar', {});
  else if (d.h === 'aqui') { T?.fin(); red = 'no'; abre(); pinta(); } else if (d.h === 'avsi') prende();
  else if (d.h === 'avprueba') { const r = await haz('timbre', {e: avS.e}, {error: 'La PC no tiene este celular. Quita el aviso y ponlo otra vez.'}); if (r?.estado === 'ok') di('Apaga la pantalla ahora. Te llega en unos segundos.'); }
  else if (d.h === 'avno') { const s = avS; avS = null; T?.manda({k: 'av', s, quita: 1}); TI.apaga(); pantalla(); pinta(); }
  else if (d.h === 'olvida') { TI.apaga(); SO.olvida(); avS = null; T?.fin(); T = null; guarda(null); g = null; pinta(); }
  else if (d.h === 'atras') { chat = ''; CH = null; $('v').dataset.s = ''; traeAm(); pinta(); }
  else if (d.h === 'fija' && s) haz('fijar', {t: s.turno, c: marca}, {tarde: 'Tu turno ya pasó.', ...NOP}, () => { q = ''; if ($('bus')) $('bus').value = ''; });
  else if (d.c && s) s.aram ? tomaC(+d.c) : marcaC(+d.c);
  else if (d.p) { const r = await haz('poner', {que: d.p}, {}, () => {}); if (r?.estado === 'ok') { const m = ['runas', 'hechizos', 'objetos'].filter(k => r[k] && r[k] !== 'ok'); di(m.length ? LLENO[r.runas] || 'LoL no aceptó: ' + m.join(' y ') + '.' : (d.p === 'todo' ? 'Build puesta en LoL.' : 'Listo en LoL.') + (r.cambio ? ' No quedaba espacio, así que reemplazó tu página «' + r.cambio + '».' : '')); } }
  else if (d.k) haz('aspecto', {c: +d.k}, {no: 'LoL no dejó cambiar el aspecto.'}); else if (d.a) { chat = d.a; CH = null; traeCh(); pinta(); }
});
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.style.visibility = 'hidden'; }, true);
document.addEventListener('input', e => { if (e.target.id === 'bus') { q = e.target.value; pinta(); } });
document.addEventListener('submit', async e => { e.preventDefault(); const i = $('cx'), x = i.value.trim(), de = tab === 'c' ? 'sala' : chat; if (!x || ocup) return; const r = await haz('escribe', {id: de, x}, {no: 'LoL no envió el mensaje. Prueba otra vez.'}); if (r?.estado === 'ok') { if ($('cx')) $('cx').value = ''; if (chat) traeCh(); } });
pinta(); mira(); TI.hay().then(s => { avS = s; cuenta(); pinta(); }); abre(); usoP('mando');
return {}; })();
