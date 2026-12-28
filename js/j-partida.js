// Generado por herramientas/armar-junto.mjs. No editar: los cambios van en los archivos sueltos de js/.
const $m = {};
/*» config.js */
$m.config = (() => { // Datos públicos del proyecto de Firebase (no son secretos: lo que protege la base son sus reglas).
const firebaseConfig = {
  apiKey: 'AIzaSyAnIyyxjWb5VbKFhiWLSV4Q-4GzpK44OQY',
  authDomain: 'centro-flex-lan.firebaseapp.com',
  projectId: 'centro-flex-lan',
  appId: '1:764843590759:web:c7826188f63019c4c000c2'
};
// true solo para probar en esta computadora con el simulador de Firebase
const emulador = false;
// servidor que le pregunta a Riot al momento (carpeta servidor/); vacío = solo lo publicado
// en quinteto.app contesta la misma dirección
const SERVIDOR = globalThis.location?.hostname === 'quinteto.app' ? 'https://quinteto.app' : 'https://centro-flex-lan.drvolibear.workers.dev';
return {SERVIDOR, emulador, firebaseConfig}; })();
/*» fallos.js */
$m.fallos = (() => { // Avisos de fallos propios: si algo se rompe en la página, llega al servidor de Quinteto qué fue, en qué archivo y con qué versión.
// Sin cuenta, sin nombres y sin dirección IP. Lo escrito entre comillas se borra, por si trae algo de la persona.
const {SERVIDOR} = $m.config;
const V = import.meta.url.match(/v=(\w+)/)?.[1] || '', dentro = location.pathname.includes('overlay'), local = /^(localhost|127\.)/.test(location.hostname);
/* sin internet, pedidos cortados y bloqueos del navegador no son fallos de la página */
const COMUN = /failed to fetch|load failed|networkerror|network request|importing a module|dynamically imported|resizeobserver|script error|the operation was aborted|signal timed out|the play\(\) request|not allowed by the user|document is not focused/i;
const limpia = t => String(t ?? '').replace(/"[^"]*"|«[^»]*»|“[^”]*”|`[^`]*`/g, '"…"').replace(/'(?![\w$.]{1,40}')[^']*'/g, "'…'").replace(/\S+#[\p{L}\p{N}]{2,5}/gu, '…').replace(/https?:\/\/\S+/g, 'enlace').replace(/\s+/g, ' ').trim().slice(0, 200);
/* solo los archivos propios: js/app.js:12:30 */
const lugares = s => [...String(s || '').matchAll(/\/(js\/[\w-]+\.js)(?:\?[^:\s)]*)?:(\d+):(\d+)/g)].slice(0, 3).map(m => m[1] + ':' + m[2] + ':' + m[3]);
const nave = () => { const u = navigator.userAgent, n = u.match(/(Edg|Firefox|Chrome|Version)\/(\d+)/), s = /Android/.test(u) ? 'Android' : /iPhone|iPad/.test(u) ? 'iPhone' : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : 'otro'; return (n ? {Edg: 'Edge', Version: 'Safari'}[n[1]] || n[1] : 'otro') + ' ' + (n?.[2] || '') + ', ' + s; };
let van = 0;
function informa(e, donde) {
  try {
    if (van >= 3 || local && !localStorage['quinteto-prueba']) return false; const m = limpia((e?.name && e.name !== 'Error' ? e.name + ': ' : '') + (e?.message ?? e)), p = lugares(e?.stack); if (!p.length && donde) p.push(...lugares(donde));
    if (!m || !p.length || e?.name === 'AbortError' || e?.name === 'TimeoutError' || COMUN.test(m)) return false;
    /* el mismo, una vez al día por dispositivo */
    const hoy = new Date().toISOString().slice(0, 10), k = m.slice(0, 60) + p[0]; let y = {}; try { y = JSON.parse(localStorage['quinteto-fallo'] || '{}'); } catch { } if (y.d !== hoy) y = {d: hoy, l: []}; if (y.l.includes(k)) return false; y.l.push(k); try { localStorage['quinteto-fallo'] = JSON.stringify(y); } catch { }
    van++; fetch(SERVIDOR + '/q/fallo', {method: 'POST', headers: {'content-type': 'application/json'}, keepalive: true, body: JSON.stringify({m, p, v: V, a: new URLSearchParams(location.search).get('app') || '', w: dentro ? 'juego' : (location.hash.match(/^#([a-z]+)/)?.[1] || 'portada'), n: nave()})}).catch(() => {}); return true;
  } catch { return false; }
}
addEventListener('error', e => { if (e instanceof ErrorEvent) informa(e.error || e.message, e.filename + ':' + e.lineno + ':' + e.colno); });
addEventListener('unhandledrejection', e => informa(e.reason));
return {informa, limpia, lugares, nave}; })();
/*» campeones.js */
$m.campeones = (() => { // Campeones: nombres, fotos, líneas en que se juegan y qué aporta cada uno. Lo usan la página del equipo y Quinteto.
const L=t=>t.split('|');
const ALL=L("Aatrox|Ahri|Akali|Akshan|Alistar|Ambessa|Amumu|Anivia|Annie|Aphelios|Ashe|Aurelion Sol|Aurora|Azir|Bard|Bel'Veth|Blitzcrank|Brand|Braum|Briar|Caitlyn|Camille|Cassiopeia|Cho'Gath|Corki|Darius|Diana|Dr. Mundo|Draven|Ekko|Elise|Evelynn|Ezreal|Fiddlesticks|Fiora|Fizz|Galio|Gangplank|Garen|Gnar|Gragas|Graves|Gwen|Hecarim|Heimerdinger|Hwei|Illaoi|Irelia|Ivern|Janna|Jarvan IV|Jax|Jayce|Jhin|Jinx|K'Sante|Kai'Sa|Kalista|Karma|Karthus|Kassadin|Katarina|Kayle|Kayn|Kennen|Kha'Zix|Kindred|Kled|Kog'Maw|LeBlanc|Lee Sin|Leona|Lillia|Lissandra|Locke|Lucian|Lulu|Lux|Malphite|Malzahar|Maokai|Master Yi|Mel|Milio|Miss Fortune|Mordekaiser|Morgana|Naafiri|Nami|Nasus|Nautilus|Neeko|Nidalee|Nilah|Nocturne|Nunu & Willump|Olaf|Orianna|Ornn|Pantheon|Poppy|Pyke|Qiyana|Quinn|Rakan|Rammus|Rek'Sai|Rell|Renata Glasc|Renekton|Rengar|Riven|Rumble|Ryze|Samira|Sejuani|Senna|Seraphine|Sett|Shaco|Shen|Shyvana|Singed|Sion|Sivir|Skarner|Smolder|Sona|Soraka|Swain|Sylas|Syndra|Tahm Kench|Taliyah|Talon|Taric|Teemo|Thresh|Tristana|Trundle|Tryndamere|Twisted Fate|Twitch|Udyr|Urgot|Varus|Vayne|Veigar|Vel'Koz|Vex|Vi|Viego|Viktor|Vladimir|Volibear|Warwick|Wukong|Xayah|Xerath|Xin Zhao|Yasuo|Yone|Yorick|Yunara|Yuumi|Zaahen|Zac|Zed|Zeri|Ziggs|Zilean|Zoe|Zyra");
// cada foto está en campeones.webp en la misma posición que su campeón en ALL, 14 por fila
const pic=(c,s=44)=>{const i=ALL.indexOf(c);return i<0?`<ch-pic class="no" style="--s:${s}px"></ch-pic>`:`<ch-pic style="--s:${s}px;--x:${i%14};--y:${i/14|0}"></ch-pic>`};
/* el emblema de LoL de cada rango: 'PLATINUM II', 'Platinum' o 'platinum_plus'. Están en rangos.webp, en este orden */
const EMBL=L('iron|bronze|silver|gold|platinum|emerald|diamond|master|grandmaster|challenger');
const emblema=(t,s=40)=>{const i=EMBL.indexOf(String(t||'').toLowerCase().split(/[ _]/)[0]);return`<lol-rg aria-hidden="true"${i<0?' class="no"':''} style="--s:${s}px;--x:${Math.max(i,0)}"></lol-rg>`};
// campeones que se juegan en cada rol según OP.GG, parche 26.24
const ROL=["Malphite|Garen|Zaahen|Kayle|Camille|Sett|Fiora|Gangplank|Darius|Mordekaiser|Ornn|Shen|Aatrox|Teemo|Irelia|Sion|Renekton|Olaf|Singed|Nasus|Yone|Jax|Dr. Mundo|Urgot|Warwick|Cho'Gath|Illaoi|Pantheon|Akali|Kled|Gwen|Kennen|Tryndamere|Volibear|Anivia|Gragas|Gnar|Riven|Zed|Tahm Kench|Quinn|Yasuo|Yorick|Poppy|Ambessa|Zac|Jayce|Ryze|Vladimir|Vayne|Aurora|Lissandra|Sylas|K'Sante|Trundle","Sion|Jarvan IV|Lillia|Lee Sin|Wukong|Viego|Cho'Gath|Nocturne|Naafiri|Graves|Sylas|Bel'Veth|Shyvana|Zyra|Talon|Kayn|Ekko|Warwick|Zac|Kha'Zix|Shaco|Zaahen|Hecarim|Elise|Master Yi|Briar|Rek'Sai|Kindred|Vi|Taliyah|Evelynn|Xin Zhao|Sejuani|Fiddlesticks|Rammus|Diana|Ivern|Nidalee|Nunu & Willump|Darius|Udyr|Amumu|Aatrox|Gwen|Qiyana|Rengar|Skarner|Gragas|Dr. Mundo|Trundle|Volibear|Zed|Quinn|Karthus|Jax","Ahri|Ekko|Fizz|Katarina|Annie|Twisted Fate|Yasuo|Yone|Lissandra|Vex|Vladimir|Galio|Viktor|Xerath|Zed|Hwei|Akali|Lux|Diana|LeBlanc|Malzahar|Syndra|Sylas|Kassadin|Aurora|Locke|Veigar|Zoe|Akshan|Aurelion Sol|Gwen|Vel'Koz|Anivia|Taliyah|Talon|Ryze|Riven|Orianna|Irelia|Naafiri|Gragas|Pantheon|Mel|Qiyana|Swain|Kayle|Azir|Malphite|Ziggs|Sion|Cassiopeia|Ezreal|Brand","Jhin|Smolder|Jinx|Twitch|Zeri|Kog'Maw|Corki|Xayah|Vel'Koz|Kai'Sa|Yunara|Sivir|Miss Fortune|Hwei|Yasuo|Swain|Vayne|Karthus|Tristana|Ashe|Draven|Varus|Lucian|Aurelion Sol|Caitlyn|Aphelios|Samira|Mel|Viktor|Ezreal|Ziggs|Veigar|Kalista|Nilah|Katarina|Lux|Taliyah|Xerath|Syndra|Kennen","Thresh|Nami|Blitzcrank|Alistar|Senna|Leona|Braum|Lulu|Janna|Rell|Nautilus|Sona|Milio|Soraka|Zilean|Seraphine|Rakan|Vel'Koz|Taric|Pyke|Galio|Bard|Karma|Morgana|Poppy|Maokai|Zyra|Lux|Neeko|Renata Glasc|Elise|Yuumi|Amumu|Tahm Kench|Xerath|Brand|Swain|Hwei|Pantheon|Camille|LeBlanc|Sylas|Shaco|Zoe|Shen|Ashe"].map(L);
const BOTH=L("Kai'Sa|Kog'Maw|Corki|Jax|Volibear|Udyr|Warwick"),NONE=L("Locke|Dr. Mundo|Shen|Ornn|Tahm Kench|Alistar|Taric|Rell"),
PHYS=L("Aatrox|Akshan|Ambessa|Aphelios|Ashe|Bel'Veth|Briar|Caitlyn|Camille|Darius|Draven|Ezreal|Fiora|Gangplank|Garen|Gnar|Graves|Hecarim|Illaoi|Irelia|Jarvan IV|Jayce|Jhin|Jinx|K'Sante|Kalista|Kayn|Kha'Zix|Kindred|Kled|Lee Sin|Lucian|Master Yi|Miss Fortune|Naafiri|Nasus|Nilah|Nocturne|Olaf|Pantheon|Poppy|Pyke|Qiyana|Quinn|Rek'Sai|Renekton|Rengar|Riven|Samira|Senna|Sett|Shaco|Sion|Sivir|Skarner|Smolder|Talon|Tristana|Trundle|Tryndamere|Twitch|Urgot|Varus|Vayne|Vi|Viego|Wukong|Xayah|Xin Zhao|Yasuo|Yone|Yorick|Yunara|Zaahen|Zed|Zeri").concat(BOTH),
FRONT=L("Aatrox|Alistar|Ambessa|Amumu|Blitzcrank|Braum|Cho'Gath|Darius|Dr. Mundo|Galio|Garen|Gnar|Gragas|Hecarim|Illaoi|Jarvan IV|Jax|K'Sante|Kled|Leona|Malphite|Maokai|Mordekaiser|Nasus|Nautilus|Nunu & Willump|Olaf|Ornn|Poppy|Rammus|Rell|Renekton|Sejuani|Sett|Shen|Shyvana|Singed|Sion|Skarner|Swain|Tahm Kench|Taric|Trundle|Udyr|Urgot|Vi|Volibear|Warwick|Wukong|Xin Zhao|Yorick|Zaahen|Zac"),
INIT=L("Ahri|Alistar|Amumu|Anivia|Annie|Ashe|Bard|Blitzcrank|Briar|Camille|Diana|Elise|Fiddlesticks|Galio|Gnar|Gragas|Hecarim|Jarvan IV|K'Sante|Kennen|Kled|Lee Sin|Leona|Lillia|Lissandra|Lux|Malphite|Malzahar|Maokai|Morgana|Nami|Nautilus|Neeko|Nocturne|Nunu & Willump|Ornn|Pantheon|Pyke|Qiyana|Rakan|Rammus|Rek'Sai|Rell|Sejuani|Seraphine|Sett|Shen|Shyvana|Sion|Skarner|Sona|Syndra|Thresh|Twisted Fate|Varus|Vi|Warwick|Wukong|Xin Zhao|Zac|Zoe|Zyra"),
HOOK=L("Blitzcrank|Thresh|Nautilus|Pyke"),DIVE=L("Nocturne|Kayn|Camille|Vi|Hecarim|Diana|Kha'Zix|Zed|Rengar|Talon|Akali|Irelia|Briar|Jarvan IV|Wukong|Fizz|Qiyana|Katarina|Naafiri|Evelynn"),STILL=L("Twitch|Ashe|Varus|Kog'Maw|Jhin|Jinx|Miss Fortune|Senna|Aphelios");
const phys=c=>PHYS.includes(c),mag=c=>BOTH.includes(c)||(ALL.includes(c)&&!PHYS.includes(c)&&!NONE.includes(c));
/* íconos propios de las cinco líneas */
const LI=['<path d="M4 20V4h16l-4 4H8v8z"/><path d="M12 12h8v8h-8z" opacity=".35"/>','<path d="M12 3c2 4 2 10 0 18C9 16 9 8 12 3zM5 7c3 3 4 6 4 11C6 16 4 12 5 7zM19 7c1 5-1 9-4 11 0-5 1-8 4-11z"/>','<path d="M4 20l1-5L15 5l5-1-1 5L9 19z"/><path d="M4 4h8l-3 3H7v5l-3 3zM20 20h-8l3-3h2v-5l3-3z" opacity=".35"/>','<path d="M20 4v16H4l4-4h8V8z"/><path d="M4 4h8v8H4z" opacity=".35"/>','<path d="M12 3l3 4-3 3-3-3zM2 8h6l3 3-1 3-3-1 1-1zM22 8h-6l-3 3 1 3 3-1-1-1zM11 14h2l1 5-2 3-2-3z"/>'].map(p=>'<svg class="li" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>');
return {ALL, BOTH, DIVE, FRONT, HOOK, INIT, L, LI, NONE, PHYS, ROL, STILL, emblema, mag, phys, pic}; })();
/*» lol.js */
$m.lol = (() => { // Conexión con el cliente de LoL: dentro de la app de PC, directo con ella; en el navegador, con el programa «Conectar LoL» (solo lectura).
const DIR = 'http://localhost:21337/draft';
// número de cada campeón en el cliente, en el mismo orden que ALL
const NUM = [266,103,84,166,12,799,32,34,1,523,22,136,893,268,432,200,53,63,201,233,51,164,69,31,42,122,131,36,119,245,60,28,81,9,114,105,3,41,86,150,79,104,887,120,74,910,420,39,427,40,59,24,126,202,222,897,145,429,43,30,38,55,10,141,85,121,203,240,96,7,64,89,876,127,805,236,117,99,54,90,57,11,800,902,21,82,25,950,267,75,111,518,76,895,56,20,2,61,516,80,78,555,246,133,497,33,421,526,888,58,107,92,68,13,360,113,235,147,875,35,98,102,27,14,15,72,901,37,16,50,517,134,223,163,91,44,17,412,18,48,23,4,29,77,6,110,67,45,161,711,254,234,112,8,106,19,62,498,101,5,157,777,83,804,350,904,154,238,221,115,26,142,143];
const POS = {top: 0, jungle: 1, middle: 2, bottom: 3, utility: 4};
const linea = p => POS[p] ?? -1;

/* dentro de la app de PC se habla directo con ella, sin pasar por la red */
const W = window.chrome?.webview, esperan = new Map();
let turno = 0, avisa = null;
const PC = !!W;
/* versión de la app: la 2 avisa sola de los cambios, viene al frente y permite el modo automático */
const AV = PC ? +new URLSearchParams(location.search).get('app') || 1 : 0;
const alAvisar = f => { avisa = f; };
W?.addEventListener('message', e => { const {id, r, ev, d} = e.data || {}; if (ev) { avisa?.(ev, d); return; } const f = esperan.get(id); if (f) { esperan.delete(id); f(r); } });
const app = (op, d, espera) => new Promise((ok, no) => {
  const id = ++turno; esperan.set(id, ok);
  setTimeout(() => { if (esperan.delete(id)) no(Error('sin respuesta')); }, espera);
  W.postMessage({id, op, d});
});
/* con muchas listas guardadas LoL corta la conexión en vez de decir que no caben: eso es falta de espacio, no un fallo pasajero */
const poner = d => app('poner', d, 20000).then(j => j?.objetos === 'error' && j.listas >= 30 ? {...j, objetos: 'lleno'} : j);
/* que: 'ver', 'borrar' (con n, las que la persona vio) o 'devolver' */
const listas = (que, n) => app('listas', {que, n}, 30000);
const paginas = () => app('paginas', null, 9000), ajustes = d => app('ajustes', d, 9000), quien = () => app('quien', null, 9000), actualiza = () => app('actualiza', null, 90000), reinicia = () => app('reinicia', null, 9000), parpadea = () => app('parpadea', null, 9000), repeticion = d => app('repeticion', d, 25000), celular = d => app('celular', d, 12000), jugador = (n, t, que) => app('jugador', {n, t, que}, 60000);
async function pedir(espera) {
  if (W) return app('draft', null, Math.min(espera, 8000));
  const r = await fetch(DIR, {cache: 'no-store', signal: AbortSignal.timeout(espera)});
  if (!r.ok) throw Error(r.status);
  const j = await r.json();
  if (j?.v !== 1) throw Error('formato');
  return j;
}
/* en una personalizada LoL no da línea a las personas, solo a los bots. Si a una sola persona le falta y queda una sola libre, esa es la suya */
function completa(j) {
  if (j?.estado !== 'seleccion' || j.banca || !Array.isArray(j.nos) || j.nos.length !== 5) return j; const sin = j.nos.filter(x => linea(x.r) < 0), libre = Object.keys(POS).filter(k => !j.nos.some(x => x.r === k));
  if (sin.length !== 1 || libre.length !== 1) return j; const r = libre[0], yo = linea(j.yo) < 0;
  return {...j, nos: j.nos.map(x => x === sin[0] ? {...x, r} : x), ...(yo ? {yo: r, mio: j.mio && {...j.mio, r}, grupo: j.grupo?.map(g => g.yo ? {...g, r} : g)} : {})};
}
/* pasa al draft solo lo que cambió en el cliente desde la última lectura; lo que ustedes movieron a mano se respeta */
function aplicar(s, j, nombre, repartir) {
  // al arrancar la partida LoL vacía la selección un momento: lo que quedó elegido se queda en pantalla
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
return {AV, NUM, PC, actualiza, ajustes, alAvisar, aplicar, celular, completa, jugador, linea, listas, paginas, parpadea, pedir, poner, quien, reinicia, repeticion}; })();
/*» partidas.js */
$m.partidas = (() => { // Historial de partidas de OP.GG. Lógica pura: la usan la página y herramientas/leer-partidas.mjs.
// los renueva sola la tarea .github/workflows/datos.yml. En quinteto.app los entrega su propio servidor
const VIVO = globalThis.location?.hostname === 'quinteto.app' ? '/vivo/' : 'https://raw.githubusercontent.com/DrVolibear/centro-flex-lan/datos/';
async function leerVivo(archivo, sirve) {
  try { const r = await fetch(VIVO + archivo, {cache: 'no-cache', signal: AbortSignal.timeout(8000)}); if (!r.ok) throw Error(r.status); const j = await r.json(); if (!sirve(j)) throw Error('incompleto'); return j; }
  catch { const r = await fetch('datos/' + archivo, {cache: 'no-cache', signal: AbortSignal.timeout(20000)}); if (!r.ok) throw Error(r.status); return r.json(); }
}
const CUENTAS = [['W', 'WeedmanCR', '4545'], ['T', 'THE C A N C E R', 'seak'], ['T', 'Duck Chuzz', 'PATOS'], ['K', 'FL Kervö', 'FEAR'], ['I', 'FL Îtry', 'FEAR'], ['R', 'Ruî', 'sago'], ['M', 'Maximus', '2304']];
const TOPE = 40; // partidas que se guardan por jugador
const QUIEN = {};
/* cambia las cuentas que se leen; las letras de antes se conservan para las partidas viejas */
const ponCuentas = l => { CUENTAS.splice(0, CUENTAS.length, ...l); for (const [p, n, t] of l) QUIEN[n + '#' + t] = p; };
ponCuentas([...CUENTAS]);
const dueno = (n, t) => QUIEN[n + '#' + t] || '';
const CAMPOS = ['data.game_detail.{created_at,game_length_second,game_type,id}', 'data.game_detail.teams[].key',
  'data.game_detail.teams[].game_stat.{baron_kill,dragon_kill,gold_earned,horde_kill,inhibitor_kill,is_win,rift_herald_kill,tower_kill}',
  'data.game_detail.teams[].participants[].{champion_name,position,items[]}', 'data.game_detail.teams[].participants[].summoner.{game_name,tagline}',
  'data.game_detail.teams[].participants[].stats.{assist,champion_level,death,gold_earned,kill,minion_kill,neutral_minion_kill,op_score,op_score_rank,result,total_damage_dealt_to_champions,total_damage_taken,vision_wards_bought_in_game,ward_place}'];
// OP.GG repite la misma respuesta un buen rato si se pide igual: el límite cambia cada 5 minutos para ver lo recién jugado
const cuantas = (t = Date.now()) => 15 + Math.floor(t / 3e5) % 6;
const pideLista = (n, t) => ['lol_list_summoner_matches', {game_name: n, tag_line: t, region: 'LAN', limit: cuantas(), desired_output_fields: ['data.game_history']}];
const pideDetalle = (id, at) => ['lol_get_summoner_game_detail', {region: 'LAN', game_id: id, created_at: new Date(at).toISOString().replace('.000', ''), desired_output_fields: CAMPOS}];

/* OP.GG responde con texto del tipo Clase("a",1,[…]) y, arriba, los campos de cada clase */
function texto(crudo) { const j = JSON.parse(crudo.replace(/^[^{]*?data: /, '')); if (j.error || j.result?.isError) throw Error('OP.GG: ' + (j.error?.message || j.result?.content?.[0]?.text || '').slice(0, 120)); return j.result.content[0].text; }
function objeto(t) {
  const corte = t.search(/\n\s*\n/), K = {}; for (const m of t.slice(0, corte).matchAll(/^class (\w+): (.*)$/gm)) K[m[1]] = m[2].split(',');
  const s = t.slice(corte).trim(); let i = 0; const nada = () => { while (/\s/.test(s[i])) i++; };
  const lista = fin => { const r = []; for (nada(); s[i] !== fin; nada()) { if (i >= s.length) throw Error('texto cortado'); r.push(valor()); nada(); if (s[i] === ',') i++; } i++; return r; };
  function valor() {
    nada(); const c = s[i];
    if (c === '"' || c === "'") { let j = i + 1, r = ''; while (s[j] !== c) { if (j >= s.length) throw Error('texto cortado'); if (s[j] === '\\') { j++; if (s[j] === 'u') { r += String.fromCharCode(parseInt(s.substr(j + 1, 4), 16)); j += 5; continue; } r += {n: '\n', t: '\t'}[s[j]] ?? s[j]; j++; } else r += s[j++]; } i = j + 1; return r; }
    if (c === '[') { i++; return lista(']'); }
    const m = /^[\w.+-]+/.exec(s.slice(i, i + 80)); if (!m) throw Error('texto inesperado'); i += m[0].length;
    if (s[i] === '(') { i++; const v = lista(')'), k = K[m[0]]; if (!k) throw Error('clase ' + m[0]); return Object.fromEntries(k.map((x, n) => [x, v[n] ?? null])); }
    return {null: null, None: null, true: true, True: true, false: false, False: false}[m[0]] ?? (isNaN(m[0]) ? null : +m[0]);
  }
  return valor();
}
const indice = t => (objeto(t).data.game_history || []).map(g => ({id: g.id, at: Date.parse(g.created_at), q: g.game_type}));

const LIN = {TOP: 0, JUNGLE: 1, MID: 2, MIDDLE: 2, ADC: 3, BOTTOM: 3, SUPPORT: 4, UTILITY: 4}, n0 = x => +x || 0;
/* una partida: o = "ganó,barón,dragón,heraldo,larvas,torres,inhibidores,oro" por equipo;
   p = 10 filas "jugador|campeón|línea|K/D/A|cs|oro|daño|recibido|control|centinelas|nota|puesto|nivel|objetos". De los desconocidos no se guarda el nombre. */
function partida(t) {
  const g = objeto(t).data.game_detail, T = g.teams, at = Date.parse(g.created_at);
  if (!at || T?.length !== 2) throw Error('partida incompleta');
  const orden = T.map(e => ({e, p: [...e.participants].sort((a, b) => (LIN[a.position] ?? 9) - (LIN[b.position] ?? 9))}));
  return [at, {i: g.id, q: g.game_type, d: n0(g.game_length_second), r: T.some(e => e.participants.some(x => !/^(WIN|LOSE)$/.test(x.stats.result))) ? 1 : 0,
    o: orden.map(({e: {game_stat: s}}) => [s.is_win ? 1 : 0, ...[s.baron_kill, s.dragon_kill, s.rift_herald_kill, s.horde_kill, s.tower_kill, s.inhibitor_kill, s.gold_earned].map(n0)].join(',')),
    p: orden.flatMap(({p}) => p.map(x => { const s = x.stats; return [QUIEN[x.summoner.game_name + '#' + x.summoner.tagline] || '', x.champion_name, LIN[x.position] ?? '', [s.kill, s.death, s.assist].map(n0).join('/'), n0(s.minion_kill) + n0(s.neutral_minion_kill), n0(s.gold_earned), n0(s.total_damage_dealt_to_champions), n0(s.total_damage_taken), n0(s.vision_wards_bought_in_game), n0(s.ward_place), n0(s.op_score), n0(s.op_score_rank), n0(s.champion_level), (x.items || []).filter(Boolean).join('+')].join('|'); }))}];
}
/* minuto a minuto visto desde nuestro equipo (n = 1 si somos el segundo) */
const giro = (g, n) => !g.c ? {c: '', ev: ''} : !n ? {c: g.c, ev: g.ev || ''} : {c: g.c.split(',').map(v => -v || 0).join(), ev: (g.ev || '').split(';').filter(Boolean).map(e => { const [m, t, q, v] = e.split(','), f = x => /\d/.test(x) ? (+x + 5) % 10 : {a: 'b', b: 'a'}[x] || x; return [m, t, f(q), v === '' ? '' : f(v)].join(); }).join(';')};
/* lo que guarda el servidor de los equipos (fondo, en js/riot.js) en el formato del review: oro por minuto y sucesos */
const alReview = t => ({c: t.c, ev: [...t.k.map(([s, q, v]) => [s, 'k', q < 0 ? '?' : q, v]), ...t.o.map(([s, q, l]) => [s, q, l ? 'b' : 'a', '']), ...t.t.map(([s, l]) => [s, 't', l ? 'b' : 'a', '']), ...(t.ih || []).map(([s, l]) => [s, 'i', l ? 'b' : 'a', ''])].sort((a, b) => a[0] - b[0]).map(([s, ...x]) => [Math.floor(s / 60), ...x].join()).join(';')});
/* la misma partida leída de dos lugares: OP.GG y Riot no le ponen la misma hora exacta */
const misma = ([a, g], [b, h]) => Math.abs(a - b) < 15 * 6e4 && Math.abs(g.d - h.d) <= 5 && (l => l(g) === l(h))(x => x.p.map(y => { const z = y.split('|'); return z[1] + z[3]; }).sort().join());
function abrir(at, g) {
  const eq = [0, 5].map((k, n) => { const [w, b, d, h, l, t, i, oro] = g.o[n].split(',').map(Number); return {w: !!w, b, d, h, l, t, i, oro, p: g.p.slice(k, k + 5).map(x => { const [p, c, r, kda, cs, o, dm, tk, cw, wa, s, pos, nv, it] = x.split('|'), [a, m, z] = kda.split('/').map(Number); return {p, c, r: r === '' ? -1 : +r, k: a, d: m, a: z, cs: +cs, g: +o, dm: +dm, tk: +tk, cw: +cw, wa: +wa, s: +s, pos: +pos, nv: +nv, it: (it || '').split('+').filter(Boolean).map(Number)}; })}; });
  if (g.wk) { const w = g.wk.split(','); eq.forEach((e, k) => e.p.forEach((x, i) => x.wk = w[k * 5 + i] ?? '')); }
  eq.forEach(e => { e.k = e.p.reduce((s, x) => s + x.k, 0); e.p.forEach(x => { x.kp = e.k ? Math.round((x.k + x.a) / e.k * 100) : 0; x.cm = g.d ? x.cs / (g.d / 60) : 0; }); });
  const n = eq.map(e => e.p.filter(x => x.p).length), s = n[1] > n[0] ? 1 : 0;
  return {id: +at, q: g.q, d: g.d, r: !!g.r, nc: !!g.nc, ...giro(g, s), nos: eq[s], riv: eq[1 - s], n: n[s], quien: [...new Set(eq.flatMap(e => e.p.map(x => x.p)).filter(Boolean))], de: p => eq.find(e => e.p.some(x => x.p === p))};
}
/* para el review: mismo formato que "detalle", con minuto a minuto y centinelas limpiados solo si vino de Riot */
const esEquipo = x => x.n >= 3 && !x.r && (x.q === 'FLEXRANKED' || x.q === 'RANKED') && x.nos.p.every((y, i) => y.r === i) && x.riv.p.every((y, i) => y.r === i);
function aDetalle(x) {
  const f = e => { const as = Math.min(...e.p.map(y => y.pos || 99)); return e.p.map(y => [e === x.nos ? y.p : '', y.c, y.s.toFixed(1), y.pos === 1 ? 1 : !e.w && y.pos === as ? 'A' : y.pos, y.k + '/' + y.d + '/' + y.a, y.kp, y.dm, y.tk, y.cw, y.wa, y.wk ?? '', y.cs, y.g].join('|')); };
  return {t: x.d, w: x.nos.w, o: [x.nos, x.riv].map(e => [e.b, e.d, e.h, e.l, e.t, e.i].join(',')), g: [x.nos.oro, x.riv.oro], a: f(x.nos), b: f(x.riv), c: x.c, ev: x.ev, rap: x.c ? 0 : 1, nc: x.nc ? 1 : 0};
}
/* deja las últimas TOPE de cada jugador */
function recortar(G) {
  const c = {}, r = {}; for (const at of Object.keys(G).sort((a, b) => b - a)) { const q = [...new Set(G[at].p.map(x => x.split('|')[0]).filter(Boolean))]; if (q.some(p => (c[p] = (c[p] || 0) + 1) <= TOPE)) r[at] = G[at]; } return r;
}
return {CUENTAS, TOPE, VIVO, aDetalle, abrir, alReview, cuantas, dueno, esEquipo, indice, leerVivo, misma, objeto, partida, pideDetalle, pideLista, ponCuentas, recortar, texto}; })();
/*» confianza.js */
$m.confianza = (() => { // Qué tan seguro es un porcentaje de victorias según cuántas partidas tiene. Lógica pura: n = partidas, w = ganadas.
const Z = 1.96;
/* lo que gana como mínimo, con 95% de confianza (límite inferior de Wilson), de 0 a 100: 8 de 10 vale menos que 560 de 1000 */
function seguro(w, n) {
  if (!(n > 0)) return 0; const p = Math.min(1, w / n), z = Z * Z / n;
  return (p + z / 2 - Z * Math.sqrt(Math.max(0, p * (1 - p)) / n + z / n / 4)) / (1 + z) * 100;
}
/* a gana más que b y la diferencia no es casualidad. a y b: [n, w] */
function claro([a, x], [b, y]) {
  if (!a || !b) return false; const p = x / a, q = y / b;
  return p - q > Z * Math.sqrt(p * (1 - p) / a + q * (1 - q) / b);
}
/* de mejor a peor por lo que gana como mínimo. Lo que casi nadie usa (min) va después; bono: puntos que suma el rival.
   Si la primera empata con otra que se usa bastante más, manda la más usada */
function ordenar(l, n, w, min = 0, bono = () => 0) {
  const raro = x => n(x) < min ? 1 : 0, r = l.map(x => ({x, r: raro(x), b: bono(x), s: seguro(w(x), n(x))})).sort((a, c) => a.r - c.r || c.s + c.b - a.s - a.b);
  if (r.length > 1 && !r[0].r) {
    const t = r[0], i = r.findIndex((y, k) => k && !y.r && t.b - y.b < .5 && n(y.x) > n(t.x) * 1.5 && !claro([n(t.x), w(t.x)], [n(y.x), w(y.x)]) && !r.some((q, j) => j && j !== k && !q.r && t.b - q.b < .5 && n(q.x) > n(y.x) && !claro([n(t.x), w(t.x)], [n(q.x), w(q.x)])));
    if (i > 0) r.unshift(...r.splice(i, 1));
  }
  return r.map(y => y.x);
}
/* la etiqueta de una opción frente a las demás. e: la elegida, l: todas, cada una [n, w] */
function fe(e, l) {
  if (!e || !e[0]) return null; if (e[0] < 150) return ['po', 'Pocas partidas', 'Tiene menos de 150 partidas: el porcentaje todavía puede cambiar mucho.'];
  const o = l.filter(y => y !== e && y[0] >= 150); if (!o.length) return null;
  if (o.some(y => claro(y, e))) return ['ot', 'Otra gana más', 'Hay otra opción que gana más, y la diferencia no es casualidad.'];
  return o.every(y => claro(e, y)) ? ['si', 'Segura', 'Gana más que las demás y tiene partidas de sobra para asegurarlo.'] : ['pa', 'Pareja', 'Empata con otra opción: la diferencia es tan pequeña que puede ser casualidad.'];
}

/* ---------- el cruce exacto sumado a lo general ---------- */
/* cuántas partidas «pesa» lo general: con menos que eso en el cruce manda lo general, con más manda el cruce */
const PESO = 600, tot = l => l.reduce((a, x) => [a[0] + x.play, a[1] + x.win], [0, 0]);
const idR = x => [x.id, x.primary_page_id, x.secondary_page_id].join(), idV = x => [x.primary_rune_ids, x.secondary_rune_ids, x.stat_mod_ids].join('/'), idL = x => (x.ids || []).join();
/* v = las partidas contra ese rival, g = todas. Las partidas quedan las generales y las victorias se mueven según lo que diga el cruce */
function suma(v, g, id, hondo) {
  if (!g?.length) return v || []; if (!v?.length) return g; const [vn, vw] = tot(v), [gn, gw] = tot(g), pg = gw / gn, base = (vw + 300 * pg) / (vn + 300) - pg, V = new Map(v.map(x => [id(x), x]));
  const mez = (x, y) => { const p = x.win / x.play + base, q = Math.max(.02, Math.min(.98, ((y?.win || 0) + PESO * p) / ((y?.play || 0) + PESO))); return Math.round(q * x.play); };
  const r = g.filter(x => x.play).map(x => { const y = V.get(id(x)); V.delete(id(x)); const s = {...x, win: mez(x, y)}; if (hondo && x.builds) { const B = new Map((y?.builds || []).map(z => [idV(z), z])); s.builds = x.builds.map(z => z.play ? {...z, win: mez(z, B.get(idV(z)))} : z); } return s; });
  // lo que solo aparece en el cruce entra si tiene partidas
  for (const y of V.values()) if (y.play >= 30) r.push({...y, win: Math.round((y.win + PESO * (pg + base)) / (y.play + PESO) * y.play)});
  return r;
}
function mezcla(v, g) {
  if (!v) return g; const r = {...v, counters: g.counters};
  r.rune_pages = suma(v.rune_pages, g.rune_pages, idR, true); for (const k of ['summoner_spells', 'starter_items', 'boots', 'core_items', 'last_items', 'skill_masteries']) r[k] = suma(v[k], g[k], idL);
  r.cruce = {ru: tot(v.rune_pages || [])[0], co: tot(v.core_items || [])[0]}; return r;
}

/* ---------- runas pieza por pieza ---------- */
/* cuánto gana cada runa menor comparada con las de su misma fila, siempre con la misma runa clave y el mismo árbol, y dentro de la misma página */
const fila = (arb, t, i) => arb?.[t]?.findIndex((f, k) => k && f.includes(i)) ?? -1;
function paginas(ru, v, lado) { return ru.filter(x => x.v[0]?.[1][0] === v[1][0] && x.a === v[0] && (!lado || x.b === v[2])); }
const lleva = (q, lado, i) => q[lado ? 3 : 1].includes(i), junta = (P, lado, i) => P.reduce((a, x) => { for (const q of x.v) if (lleva(q, lado, i)) { a[0] += q[5]; a[1] += q[6]; } return a; }, [0, 0]);
/* se comparan muchas runas a la vez y alguna sale mejor por suerte: por eso aquí se pide 99% de confianza y 500 partidas */
const ZR = 2.58;
/* b le gana a a: se compara página por página y se promedia, para no premiar a una runa por venir en una página mejor */
function mejor(P, lado, a, b) {
  let s = 0, d = 0, e = 0, m = 0; for (const x of P) { const [n, w] = junta([x], lado, a), [k, y] = junta([x], lado, b); if (n < 20 || k < 20) continue; const h = n * k / (n + k), p = w / n, q = y / k; s += h; d += h * (q - p); e += h * h * (p * (1 - p) / n + q * (1 - q) / k); m += k; }
  return s && m >= 500 && d / s >= .01 && d > ZR * Math.sqrt(e) ? d / s * 100 : 0;
}
function piezaRuna(ru, v, arb, lado, i) {
  const P = paginas(ru, v, lado), f = fila(arb, v[lado ? 2 : 0], i); if (f < 1) return null; const [n, w] = junta(P, lado, i); let o = null;
  for (const j of arb[v[lado ? 2 : 0]][f]) if (j !== i && !lleva(v, lado, j)) { const g = mejor(P, lado, i, j); if (g > (o?.g || 0)) o = {i: j, g}; }
  return {n, w, o};
}
/* cambia hasta dos runas menores de cada página por la de su fila que gana más, solo si la diferencia es clara */
function pulir(ru, arb) {
  if (!arb) return ru;
  return ru.map(x => {
    let v = x.v[x.m ?? 0], hechos = []; if (!v || !v[5]) return x;
    for (let k = 0; k < 2; k++) {
      let c = null; for (const lado of [0, 1]) for (const i of lado ? v[3] : v[1].slice(1)) { const q = piezaRuna(ru, v, arb, lado, i)?.o; if (q && !hechos.some(h => h[0] === q.i) && q.g > (c?.g || 0)) c = {lado, i, j: q.i, g: q.g}; }
      if (!c) break; const s = l => l.map(i => i === c.i ? c.j : i); v = c.lado ? [v[0], v[1], v[2], s(v[3]), v[4], v[5], v[6]] : [v[0], s(v[1]), v[2], v[3], v[4], v[5], v[6]]; hechos.push([c.i, c.j, c.g]);
    }
    if (!hechos.length) return x; const id = q => [q[1], [...q[3]].sort(), q[4]].join('/'), ya = x.v.findIndex(q => id(q) === id(v)); if (ya >= 0) return {...x, m: ya, pul: hechos};
    return {...x, v: [...x.v, v], m: x.v.length, pul: hechos};
  });
}
return {claro, fe, mezcla, ordenar, piezaRuna, pulir, seguro}; })();
/*» adaptar.js */
$m.adaptar = (() => { // Cómo cambian runas, hechizos, botas y objetos según los cinco rivales, no solo el de la línea. Lógica pura.
// Las opciones salen siempre de partidas reales; aquí solo se decide cuál conviene más contra este rival y por qué.
const {ordenar, seguro, claro} = $m.confianza;
const L = t => t.split('|');
const AMENAZAS = {
  explota: L("Zed|Talon|Kha'Zix|Rengar|Akali|Katarina|Fizz|LeBlanc|Evelynn|Qiyana|Naafiri|Ekko|Nocturne|Shaco|Pyke|Diana|Syndra|Veigar|Annie|Kassadin|Kayn|Camille|Pantheon|Elise|Nidalee|Vi|Ahri"),
  molesta: L("Xerath|Ziggs|Vel'Koz|Lux|Jayce|Nidalee|Ezreal|Varus|Zoe|Karma|Hwei|Mel|Corki|Caitlyn|Zyra|Brand|Teemo|Gangplank|Heimerdinger|Kennen|Vladimir|Cassiopeia|Orianna|Viktor|Syndra|Ashe|Sona|Seraphine|Nami|Senna|Lulu|Quinn|Vayne|Rumble|Anivia"),
  // solo lo que se puede limpiar o acortar: levantar por el aire no cuenta
  control: L("Alistar|Amumu|Annie|Ashe|Bard|Braum|Cassiopeia|Elise|Fiddlesticks|Galio|Gnar|Leona|Lissandra|Lux|Malzahar|Maokai|Morgana|Nami|Nautilus|Neeko|Nocturne|Pantheon|Rakan|Rammus|Rell|Sejuani|Seraphine|Sion|Skarner|Sona|Syndra|Taric|Thresh|Twisted Fate|Udyr|Varus|Veigar|Warwick|Zoe|Zyra"),
  suprime: L('Malzahar|Skarner|Warwick'),
  curaMucho: L('Soraka|Yuumi|Aatrox|Dr. Mundo|Vladimir|Briar|Swain|Warwick|Sylas|Illaoi'),
  curaAlgo: L("Sona|Nami|Seraphine|Olaf|Samira|Trundle|Volibear|Fiora|Bel'Veth|Fiddlesticks|Nasus|Kayn|Taric|Milio|Zaahen|Gwen"),
  escudo: L("Lulu|Janna|Karma|Ivern|Sett|Sion|Mordekaiser|Shen|Seraphine|Orianna|Riven|Milio|Renata Glasc|Udyr|Tahm Kench|Rumble|Kai'Sa|Nautilus"),
  basicos: L("Aphelios|Ashe|Bel'Veth|Caitlyn|Draven|Fiora|Irelia|Jax|Jinx|Kai'Sa|Kalista|Kindred|Kog'Maw|Lucian|Master Yi|Nilah|Quinn|Samira|Sivir|Smolder|Tristana|Trundle|Tryndamere|Twitch|Vayne|Viego|Xayah|Yasuo|Yone|Yunara|Zeri|Gnar|Akshan|Jhin|Miss Fortune|Graves|Xin Zhao"),
  critico: L("Aphelios|Ashe|Caitlyn|Draven|Jhin|Jinx|Lucian|Miss Fortune|Nilah|Samira|Sivir|Smolder|Tristana|Tryndamere|Twitch|Xayah|Yasuo|Yone|Yunara|Zeri|Akshan|Quinn"),
  oculto: L("Akali|Evelynn|Kha'Zix|Pyke|Rengar|Senna|Shaco|Teemo|Twitch|Vayne|Wukong|Akshan"),
};
const y = l => l.length > 1 ? l.slice(0, -1).join(', ') + (/^h?i(?!e)/i.test(l.at(-1)) ? ' e ' : ' y ') + l.at(-1) : l[0] || '', pl = (l, uno, mas) => l.length > 1 ? mas : uno;
const n = l => l?.length || 0, tope = (v, m) => Math.max(-m, Math.min(m, v)), suave = (w, j, k) => (w + k * .5) / (j + k) * 100;

/* las amenazas de una composición, para sumarlas a su perfil */
function amenazas(e) {
  const de = k => e.filter(c => AMENAZAS[k].includes(c));
  return {explota: de('explota'), molesta: de('molesta'), control: de('control'), suprime: de('suprime'), curaMucho: de('curaMucho'), curaAlgo: de('curaAlgo'), escudo: de('escudo'), basicos: de('basicos'), critico: de('critico'), oculto: de('oculto')};
}
/* qué parte de su daño es físico: el soporte, los de frente y quien pega de los dos tipos pesan la mitad */
function reparto(p) {
  const pega = l => l.reduce((a, c) => a + (c === p.sop || p.frente.includes(c) || p.fis.includes(c) && p.mag.includes(c) ? .5 : 1), 0), f = pega(p.fis), m = pega(p.mag);
  return {f, m, fis: p.casiFis || f >= 2.5 && f > m * 1.6 || f >= 1.5 && !m, mag: p.casiMag || m >= 2.5 && m > f * 1.6 || m >= 1.5 && !f};
}

/* ---------- objetos ---------- */
const AGUANTA = [3157, 3026, 6673, 3053, 3156, 3110, 3143], PORVIDA = [3153, 6653, 3302], CORTAHECHIZO = [3102, 3814];
/* cuánto conviene un objeto contra este rival, de -.4 a .8, y el motivo que más pesa */
function pide(i, tag, p) {
  const m = [], si = (v, t) => m.push([v, t]), {fis, mag} = reparto(p), cu = n(p.cura), fr = n(p.frente), g = tag(i, 'g');
  if (g && cu > 1) si(cu > 2 ? .65 : .55, 'Corta las curaciones de ' + y(p.cura));
  else if (g && n(p.curaMucho)) si(.34, 'Corta las curaciones de ' + y(p.curaMucho));
  if (fis && tag(i, 'a')) si(p.casiFis ? .45 : .38, 'Da armadura: el rival pega sobre todo físico');
  if (mag && tag(i, 'm')) si(p.casiMag ? .45 : .38, 'Da resistencia mágica: el rival pega sobre todo mágico');
  if (tag(i, 'p') || i === 3135 || i === 3137) fr > 1 ? si(fr > 2 ? .48 : .35, 'Atraviesa las defensas de ' + y(p.frente.slice(0, 3))) : p.sinFrente && si(-.12, '');
  else if (PORVIDA.includes(i) && fr > 1) si(fr > 2 ? .35 : .25, 'Quita según la vida: sirve contra ' + y(p.frente.slice(0, 3)));
  if (AGUANTA.includes(i)) {
    // Fauces solo sirve contra daño mágico; Corazón de Hielo y Randuin, contra físico
    const q = [...new Set([...p.salto, ...(p.explota || [])])].filter(c => i === 3156 ? p.mag.includes(c) : i === 3110 || i === 3143 ? p.fis.includes(c) : true);
    if (q.length) si([.14, .32, .42, .48][Math.min(3, q.length - 1)], 'Ayuda a aguantar a ' + y(q.slice(0, 3)));
  }
  if (i === 3143 && n(p.critico) > 1) si(.35, 'Reduce los críticos de ' + y(p.critico));
  if (i === 3110 && n(p.basicos) > 1) si(.3, 'Frena los ataques de ' + y(p.basicos.slice(0, 3)));
  if (i === 3075 && n(p.basicos) > 1) si(.18, 'Devuelve daño a ' + y(p.basicos.slice(0, 3)));
  if (i === 3139) n(p.suprime) ? si(.5, 'Quita la definitiva de ' + y(p.suprime)) : n(p.control) > 2 && si(.3, 'Quita el control de ' + y(p.control.slice(0, 3)));
  if (CORTAHECHIZO.includes(i)) { const q = [...new Set([...p.gancho, ...(p.suprime || [])])]; if (q.length) si(.2, 'Bloquea una habilidad de ' + y(q)); }
  if (i === 6695 && n(p.escudo) > 1) si(.4, 'Rompe los escudos de ' + y(p.escudo.slice(0, 3)));
  if (fis && (tag(i, 'm') && !tag(i, 'a') || i === 3156) || mag && tag(i, 'a') && !tag(i, 'm') && i !== 3157) si(p.casiFis || p.casiMag ? -.4 : -.2, '');
  m.sort((a, b) => b[0] - a[0]);
  // si hay un motivo con nombres, se muestra ese y no el general
  const v = m.filter(q => q[0] >= .12 && q[1]), t = (v.find(q => !q[1].startsWith('Da ')) || v[0])?.[1] || '';
  return [Math.min(.8, m.reduce((a, q, k) => a + (k && q[0] > 0 ? q[0] * .4 : q[0]), 0)), t];
}

/* ---------- runas, hechizos y botas ---------- */
/* puntos de porcentaje que se suman a lo que gana cada cosa, con su motivo. yo: {c, r, quieto, blando}; en: los cinco por línea */
function pesos(p, yo, en) {
  const W = {ru: {}, sp: {}, bo: {}, st: {}, fr: {}}, si = (g, i, v, t) => { const x = W[g][i] ??= {v: 0, t: '', m: 0}; x.v += v; if (v > x.m) { x.m = v; x.t = t; } };
  const linea = (yo.r === 1 ? [] : yo.r > 2 ? [en[3], en[4]] : [en[yo.r]]).filter(Boolean), aqui = k => (p[k] || []).filter(c => linea.includes(c)), {fis, mag} = reparto(p);
  const asalto = [...new Set([...p.salto, ...p.explota])], pk = aqui('molesta'), ex = asalto.filter(c => linea.includes(c)), ct = p.control, fr = p.frente, medio = y(asalto.slice(0, 3));
  // aguantar la línea y los asesinos
  if (ex.length) si('ru', 8473, 1.3 * ex.length, 'Reduce el daño del primer golpe de ' + y(ex));
  if (asalto.length > ex.length) si('ru', 8473, .4 * (asalto.length - ex.length), 'Reduce el daño del primer golpe de ' + medio);
  if (pk.length) { si('ru', 8444, 1.2 * pk.length, 'Recupera vida cuando ' + y(pk) + pl(pk, ' molesta', ' molestan') + ' de lejos'); si('ru', 8345, .7 * pk.length, 'Ayuda a aguantar la línea contra ' + y(pk)); si('st', 1054, 1.6 * pk.length, 'Recupera vida en línea contra ' + y(pk)); si('sp', 12, .7 * pk.length, 'Permite volver a la línea contra ' + y(pk)); }
  if (asalto.length > 1) { si('ru', 8465, .7 * asalto.length, 'Protege a un compañero de ' + medio); si('ru', 8439, .4 * asalto.length, 'Aguanta la entrada de ' + medio); si('ru', 8351, .3 * asalto.length, 'Frena a ' + medio); }
  // mucho control
  if (ct.length > 2) { const t = y(ct.slice(0, 3)); si('ru', 8242, .6 * (ct.length - 1), 'Da tenacidad contra ' + t); si('fr', 5013, .6 * (ct.length - 1), 'Reduce el control de ' + t); }
  // contra tanques, daño sostenido; contra blandos, explosión
  if (fr.length > 1) { const t = y(fr.slice(0, 3)), k = fr.length - 1; si('ru', 8017, .9 * k, 'Pega más a los que tienen mucha vida: ' + t); for (const i of [8010, 8008]) si('ru', i, .7 * k, 'Daño sostenido contra ' + t); for (const i of [8112, 9923, 8128]) si('ru', i, -.5 * k, ''); }
  if (p.sinFrente) { si('ru', 8014, 1, 'Remata rápido: el rival no tiene frente'); for (const i of [8112, 9923, 8128]) si('ru', i, .8, 'Explota a un rival sin frente'); }
  // hechizos
  const cu = ct.filter(c => !p.suprime.includes(c));
  if (cu.length > 2 && (yo.blando || yo.quieto)) si('sp', 1, .9 * (cu.length - 1), 'Quita el control de ' + y(cu.slice(0, 3)));
  if (asalto.length) { const k = asalto.length + ex.length * .5; if (yo.blando) si('sp', 21, .8 * k, 'Absorbe la explosión de ' + medio); si('sp', 3, (yo.r === 4 ? 1.1 : .7) * k, 'Frena a ' + medio); }
  { const h = [...new Set([...aqui('curaMucho'), ...aqui('curaAlgo')])]; if (h.length) si('sp', 14, 1.1 * h.length, 'Corta las curaciones de ' + y(h) + ' en línea'); else if (n(p.curaMucho) > 1) si('sp', 14, .8, 'Corta las curaciones de ' + y(p.curaMucho)); }
  if (ct.length > 2) si('sp', 6, -.5 * (ct.length - 2), '');
  // botas
  if (ct.length > 1) si('bo', 3111, .7 * (ct.length - 1), 'Reducen el control de ' + y(ct.slice(0, 3)));
  if (mag) si('bo', 3111, 1.3, 'El rival pega sobre todo mágico');
  if (n(p.basicos) > 1) si('bo', 3047, .8 * (n(p.basicos) - 1), 'Reducen los ataques básicos de ' + y(p.basicos.slice(0, 3)));
  if (fis) { si('bo', 3047, 1.4, 'El rival pega sobre todo físico'); si('bo', 3111, -.8, ''); }
  if (mag) si('bo', 3047, -1.4, '');
  return W;
}

/* reordena las opciones leídas; cada una guarda su motivo. gana: false respeta el orden de «Más usadas» */
// el ajuste tiene tope: decide entre opciones parecidas, no tapa a la que gana claramente más
function adaptar(o, p, yo, en, gana = true) {
  if (!o || !p.n) return o;
  const W = pesos(p, yo, en), val = (g, i) => W[g][i]?.v || 0, mot = (g, i) => W[g][i]?.v >= .6 && W[g][i].t || '';
  const lista = (l, g, min) => {
    const max = Math.max(...l.map(x => x[1]), 1), b = x => tope(x[0].reduce((a, i) => a + val(g, i), 0), 2.5);
    const r = l.map(x => { const i = [...x[0]].sort((a, c) => val(g, c) - val(g, a))[0], t = mot(g, i); return [x[0], x[1], x[2], t ? [i, t] : null]; });
    return gana || g === 'bo' ? ordenar(r, x => x[1], x => x[2], Math.max(5, max * min), b) : r;
  };
  // runas: primero la página entera, después el cambio más usado y, si hace falta, una runa por otra de la misma fila
  const bru = v => tope([...v[1], ...v[3]].reduce((a, i) => a + val('ru', i), 0) + val('fr', v[4][2]), 3);
  let ru = o.ru.map(x => {
    const v = x.v.map(q => [...q]), max = Math.max(...v.map(q => q[5]), 1), pt = (q, i) => i && q[5] < Math.max(40, max * .05) ? -99 : seguro(q[6], q[5]) + bru(q);
    let m = x.m ?? 0; if (gana) v.forEach((q, i) => { if (pt(q, i) > pt(v[m], m) + .3 && (bru(q) > bru(v[m]) || claro([q[5], q[6]], [v[m][5], v[m][6]]))) m = i; });
    let q = v[m], A = [...q[1]], C = [...q[3]], S = [...q[4]], toca = false;
    for (const [a, b] of [[8473, 8444], [8444, 8473], [8014, 8017], [8017, 8014]]) for (const l of [A, C]) { const i = l.indexOf(a); if (i >= 0 && !toca && val('ru', b) - val('ru', a) >= 1) { l[i] = b; toca = true; } }
    if (S[2] !== 5013 && val('fr', 5013) >= 1.8) { S[2] = 5013; toca = true; }
    if (toca) { q = [q[0], A, q[2], C, S, q[5], q[6]]; const ya = v.findIndex(z => z[1].join() === A.join() && z[3].join() === C.join() && z[4].join() === S.join()); if (ya >= 0) m = ya; else { v.push(q); m = v.length - 1; } }
    v.forEach(z => { z[7] = [...z[1], ...z[3]].map(i => [i, mot('ru', i)]).concat([[z[4][2], mot('fr', z[4][2])]]).filter(z => z[1]); });
    return {...x, v, m, b: x.b, pt: bru(v[m])};
  });
  if (gana && ru.length) { const max = Math.max(...ru.map(x => x.n), 1), min = Math.max(max * .04, Math.min(60, max * .12)); ru = ordenar(ru, x => x.n, x => x.w, min, x => x.pt); }
  const pocas = Math.max(8, Math.max(...o.st.map(x => x[1]), 1) * .02);
  let st = lista(o.st, 'st', .02); if (st.length && !W.st[1054]) st = o.st; else st = [...st].sort((a, c) => (c[3] ? 1 : 0) * (c[1] >= pocas) - (a[3] ? 1 : 0) * (a[1] >= pocas) || c[1] - a[1]);
  return {...o, ad: 1, ru, sp: lista(o.sp, 'sp', .03), bo: lista(o.bo, 'bo', .04), st};
}
/* las rutas de objetos y su tercer objeto, con lo que pide el rival */
function adaptarRutas(G, tag, p, gana = true) {
  if (!p.n || !G.length) return G;
  const pt = l => l.reduce((a, i) => a + pide(i, tag, p)[0], 0);
  const r = G.map(g => { const top = Math.max(...g.v.map(v => v.n), 1), s = v => (v.n < Math.max(5, top * .08) ? -99 : 0) + 2 * Math.log(v.n / top) + (suave(v.w, v.n, 60) - 50) * .2 + pt(v.fin) * 10; return {...g, v: g.v.length > 1 ? [...g.v].sort((a, b) => s(b) - s(a)) : g.v}; });
  if (!gana) return r;
  const max = Math.max(...r.map(g => g.n), 1), bono = new Map(r.map(g => [g, tope(pt(g.gr.slice(0, 2)) * 6, 3)]));
  return ordenar(r, g => g.n, g => g.w, Math.max(max * .04, Math.min(60, max * .12)), g => bono.get(g));
}

/* ---------- lo que la persona eligió a mano se conserva aunque cambie el orden ---------- */
const id = {ru: x => [x.a, x.b, x.v[0][1][0]].join(), sp: x => [...x[0]].sort().join(), bo: x => x[0].join(), st: x => x[0].join(), sk: x => x.mx}, rv = v => [v[1], v[3], v[4]].join('/');
function conserva(e, a, Ga, o, G) {
  const r = {}; if (!a || !o) return r;
  for (const k in id) if (k in e) { const x = a[k][e[k]], i = x ? o[k].findIndex(z => id[k](z) === id[k](x)) : -1; if (i >= 0) r[k] = i; }
  if ('rv' in e) { const x = a.ru[e.ru || 0], z = x && o.ru.findIndex(q => id.ru(q) === id.ru(x)); if (z >= 0) { const i = x.v[e.rv] ? o.ru[z].v.findIndex(q => rv(q) === rv(x.v[e.rv])) : -1; if (i >= 0) { r.ru = z; r.rv = i; } } }
  if (e.hz) r.hz = e.hz;
  if ('g' in e || 'v' in e) { const g = Ga.find(q => q.id === e.g) || Ga[0], h = g && G.find(q => q.id === g.id); if (h) { r.g = h.id; const v = g.v[e.v], i = v && !('g' in e && !e.v) ? h.v.findIndex(q => q.fin.join() === v.fin.join()) : -1; if (i > 0) r.v = i; } }
  return r;
}
return {AMENAZAS, adaptar, adaptarRutas, amenazas, conserva, pesos, pide, reparto}; })();
/*» catalogo.js */
$m.catalogo = (() => { // Nombres e íconos de objetos, runas y hechizos, sacados de los datos públicos de Riot (Data Dragon). Lógica pura: la usan la página y herramientas/leer-builds.mjs.
const limpiar = t => t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
/* nombre, oro, marcas y receta de cada objeto de la Grieta que se puede comprar, más los que usen las builds.
   Marcas: a armadura, m resistencia mágica, g corta curaciones, p penetración, l letalidad, v vida, f daño físico, h poder, c crítico, s velocidad de ataque, b botas. Al final, si aplica: [armadura, resistencia mágica, vida, oro al venderlo] */
function catalogo(D, usados = new Set()) {
  const mal = [], obj = {}, corta = i => /Heridas Graves/i.test(limpiar(D[i]?.description || '')) || (D[i]?.from || []).some(corta);
  for (const [i, x] of Object.entries(D)) if (x.maps?.['11'] && x.gold.purchasable && x.gold.total && +i < 10000 && !x.requiredChampion && !x.requiredAlly) usados.add(+i);
  for (const i of [...usados]) (D[i]?.from || []).forEach(f => usados.add(+f));
  for (const i of usados) { const x = D[i]; if (!x) { mal.push('objeto ' + i); continue; } const s = x.stats || {}, t = [], des = limpiar(x.description);
    if (s.FlatArmorMod) t.push('a'); if (s.FlatSpellBlockMod) t.push('m'); if (corta(i)) t.push('g'); if (/% de Penetración/i.test(des)) t.push('p'); if (/\d de Letalidad/i.test(des)) t.push('l'); if (s.FlatHPPoolMod) t.push('v'); if (s.FlatPhysicalDamageMod) t.push('f'); if (s.FlatMagicDamageMod) t.push('h'); if (s.FlatCritChanceMod) t.push('c'); if (s.PercentAttackSpeedMod) t.push('s'); if (x.tags.includes('Boots')) t.push('b');
    obj[i] = [x.name, x.gold.total, t.join(''), (x.from || []).map(Number)]; const e = [s.FlatArmorMod || 0, s.FlatSpellBlockMod || 0, s.FlatHPPoolMod || 0, x.gold.sell || 0]; if (e[0] || e[1] || e[2] || x.gold.total >= 2000) obj[i].push(e); }
  return {obj, mal};
}
/* run: nombre, ícono y qué hace; arb: las filas de cada árbol */
function runasDe(runas) {
  const run = {}; runas.forEach(p => { run[p.id] = [p.name, p.icon]; p.slots.forEach(s => s.runes.forEach(x => run[x.id] = [x.name, x.icon, limpiar(x.shortDesc).slice(0, 170)])); });
  return {run, arb: Object.fromEntries(runas.map(p => [p.id, p.slots.map(s => s.runes.map(x => x.id))]))};
}
const hechizosDe = D => Object.fromEntries(Object.values(D).map(x => [x.key, [x.name, x.image.full]]));
/* la mascota de jungla cuesta 450 y se empieza con 500: lo que sobra es una Poción de Vida. OP.GG a veces solo anota la mascota */
const MASCOTA = [1101, 1102, 1103];
const conPocion = l => l?.some(i => MASCOTA.includes(i)) && !l.some(i => i === 2003 || i === 2031) ? [...l, 2003] : l;
/* [[ids, partidas, ganadas]] con la poción puesta; las que quedan iguales se suman */
const inicios = L => { const m = new Map(); for (const y of L) { const i = conPocion(y[0]), k = [...i].sort().join(), a = m.get(k); if (a) { a[1] += y[1]; a[2] += y[2]; } else m.set(k, [i, y[1], y[2]]); } return [...m.values()]; };
return {catalogo, conPocion, hechizosDe, inicios, runasDe}; })();
/*» builds.js */
$m.builds = (() => { // Builds de OP.GG por campeón y línea, y cómo se ajustan al equipo rival. Lógica pura.
const {leerVivo} = $m.partidas;
const {pide, reparto} = $m.adaptar;
const {catalogo, runasDe, hechizosDe} = $m.catalogo;
let datos = null, viaje = null;
const listo = () => datos;
const DD = 'https://ddragon.leagueoflegends.com/', riot = async (u, ms) => { const r = await fetch(DD + u, {signal: AbortSignal.timeout(ms)}); if (!r.ok) throw Error(r.status); return r.json(); };
/* si Riot ya sacó un parche más nuevo que el de la copia, los nombres e íconos se leen de Riot; si falla, sirve la copia */
async function alDia(j, v) {
  if (!v || v === j.v) return j;
  try {
    const [it, ru, he] = await Promise.all(['item', 'runesReforged', 'summoner'].map(x => riot(`cdn/${v}/data/es_MX/${x}.json`, 9000)));
    const {obj} = catalogo(it.data, new Set()), {run, arb} = runasDe(ru);
    if (Object.keys(obj).length < 100 || Object.keys(run).length < 40) throw Error('incompleto');
    return {...j, v, obj: {...j.obj, ...obj}, run: {...j.run, ...run}, arb, hz: {...j.hz, ...hechizosDe(he.data)}};
  } catch { return j; }
}
function cargar() {
  return viaje ||= Promise.all([leerVivo('builds.json', j => j?.v && j.b?.length === 5 && Object.keys(j.obj || {}).length > 50), riot('api/versions.json', 3000).then(l => l[0], () => '')]).then(([j, v]) => alDia(j, v)).then(j => datos = j).catch(e => { viaje = null; throw e; });
}
/* cuánta armadura, resistencia y vida da cada objeto. Si la copia guardada todavía no lo trae, se lee de Riot una sola vez, y solo dentro de la partida */
let pedidas = 0;
function conMedidas(al) {
  if (!datos || pedidas || Object.values(datos.obj).some(o => o[4])) return; pedidas = 1; const B = datos;
  riot(`cdn/${B.v}/data/es_MX/item.json`, 12000).then(j => { const {obj} = catalogo(j.data, new Set()); for (const i in obj) if (obj[i][4] && B.obj[i]) B.obj[i][4] = obj[i][4]; al(); }, () => setTimeout(() => pedidas = 0, 60000));
}
// objetos que no se pueden tener juntos o que cumplen lo mismo
const GRUPOS = [[3036, 3033, 6694], [3135, 3137], [3156, 6673, 3053], [3074, 3748, 6698], [3078, 3100, 6662, 3508], [3003, 3004, 3119], [3068, 6664]];
const choca = (i, l) => l.includes(i) || GRUPOS.some(g => g.includes(i) && l.some(x => g.includes(x)));
const y = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l.at(-1) : l[0] || '';

/* compra final: los tres principales y, para el resto, lo que más gana con el campeón más lo que pide el rival */
function armar(set, otro, p) {
  const B = datos, tag = (i, t) => !!B.obj[i]?.[2].includes(t), por = {}, nuc = set.co?.[0] || [], pronto = nuc.filter(i => (B.obj[i]?.[1] || 0) < 1500).map(i => [i, '']), ruta = nuc.filter(i => (B.obj[i]?.[1] || 0) >= 1500), botas = set.bo?.[0]?.[0] || 0;
  const cu = p.cura.length > 1, {f, m, fis, mag} = reparto(p), quiere = i => { const [v, t] = pide(i, tag, p), q = parejo(i); return [v + q[0], q[1] || t]; };
  // si pegan de los dos tipos, un tanque no puede llevar solo armadura o solo resistencia: lo que falta sube
  const de = l => y(l.filter(c => c !== p.sop && !(p.fis.includes(c) && p.mag.includes(c))).slice(0, 2)), solo = (a, b) => [...ruta, botas].filter(i => tag(i, a) && !tag(i, b)).length;
  const parejo = i => {
    if (fis || mag || f < 1 || m < 1) return [0, '']; const d = solo('a', 'm') - solo('m', 'a'), [t, u, l, n] = d > 0 ? ['m', 'a', p.mag, 'resistencia mágica'] : ['a', 'm', p.fis, 'armadura'];
    if (Math.abs(d) < 2 || ruta.filter(j => tag(j, 'a') || tag(j, 'm')).length < 2) return [0, '']; const k = de(l);
    return tag(i, t) ? [.25 + .1 * (Math.abs(d) - 2), k && !ruta.includes(i) ? 'Da ' + n + ' contra ' + k : ''] : tag(i, u) ? [-.15, ''] : [0, ''];
  };
  const op = {}, suma = (l, k) => { const t = (l || []).reduce((a, x) => a + (x?.[1] || 0), 0); for (const x of l || []) { if (!x) continue; const i = x[0][0]; if (tag(i, 'b') || B.obj[i]?.[1] < 1500 || i === 3041) continue; // Robaalmas solo se compra cuando ya van ganando: su porcentaje engaña
      const v = x[1] / t * k + ((x[2] + 15) / (x[1] + 30) - .5) * 1.5; (op[i] ??= {})[k === 1 ? 'a' : 'b'] = v; } };
  for (const i of ruta) { const t = quiere(i)[1]; if (t) por[i] = t; }
  const af = set.af || (() => 0), pasos = [set.i4, set.i5, set.i6], extra = otro ? [otro.i4, otro.i5, otro.i6] : [];
  const lista = [];
  pasos.forEach((l, n) => {
    if (ruta.length > 5) return;
    for (const k in op) delete op[k];
    suma(set.ult, .4); suma(l, 1); suma(extra[n], .5); if (n) suma(pasos[n - 1], .5);
    const v = Object.entries(op).map(([i, o]) => { i = +i; const [b, t] = quiere(i); return {i, t, v: Math.max(o.a ?? -9, o.b ?? -9) + b + af(i)}; }).filter(o => !choca(o.i, ruta)).sort((a, b) => b.v - a.v);
    if (!v.length) return; ruta.push(v[0].i); if (v[0].t) por[v[0].i] = v[0].t; lista.push(v.slice(1, 3).map(o => o.i));
  });
  // si se curan mucho y nada de la build lo corta, entra uno acorde a lo que ya compra
  if (cu && !ruta.some(i => tag(i, 'g'))) {
    const n = t => ruta.filter(i => tag(i, t)).length, clase = n('h') > n('f') ? 'h' : n('c') > 1 ? 'c' : n('f') ? 'f' : 'a';
    const g = Object.keys(B.obj).map(Number).filter(i => B.obj[i][1] > 1500 && tag(i, 'g') && tag(i, clase) && (clase !== 'f' || !tag(i, 'c')))[0];
    if (g) { const ya = x => ruta.includes(x); let k = ya(g) ? -1 : ruta.findIndex(x => GRUPOS.some(q => q.includes(g) && q.includes(x))); const cambia = k >= 0; if (!cambia) k = Math.min(3, ruta.length); const v = ruta[k]; delete por[v]; ruta[k] = g; por[g] = 'Corta las curaciones de ' + y(p.cura) + (v ? '. Entra en lugar de ' + B.obj[v][0] : ''); }
    else { const m = Object.keys(B.obj).map(Number).find(i => B.obj[i][1] <= 1500 && tag(i, 'g') && tag(i, clase === 'c' ? 'f' : clase)); if (m) pronto.push([m, 'Corta las curaciones de ' + y(p.cura) + ' por poco oro']); }
  }
  // uno solo que se cura mucho: alcanza con el objeto barato
  else if (!cu && p.curaMucho?.length && !ruta.some(i => tag(i, 'g'))) {
    const k = ruta.filter(i => tag(i, 'h')).length > ruta.filter(i => tag(i, 'f')).length ? 'h' : ruta.some(i => tag(i, 'f')) ? 'f' : 'a', m = Object.keys(B.obj).map(Number).find(i => B.obj[i][1] <= 1500 && tag(i, 'g') && tag(i, k));
    if (m) pronto.push([m, 'Corta las curaciones de ' + y(p.curaMucho) + ' por poco oro, si se cura demasiado']);
  }
  let bota = null;
  // si las botas ya se eligieron contando a los cinco rivales, no se cambian aquí
  if (botas && !set.ad) { if (fis && !mag && botas !== 3047) bota = [3047, 'El rival pega sobre todo físico']; else if ((mag && !fis || p.inicio.length > 3) && botas !== 3111) bota = [3111, mag && !fis ? 'El rival pega sobre todo mágico' : 'El rival tiene mucho control: ' + y(p.inicio.slice(0, 3))]; }
  return {ruta, pronto, por, otras: lista, botas, bota};
}
/* los 18 niveles: OP.GG da 15; los tres últimos salen de lo que falta subir */
function niveles(set) {
  const a = [...(set.sk?.[0] || '')].filter(k => 'QWER'.includes(k)).slice(0, 18), b = a.includes('R') ? 5 : 6, tope = {Q: b, W: b, E: b, R: b > 5 ? 0 : 3}, // Jayce no sube la R
    n = k => a.filter(x => x === k).length;
  if (!a.length) return a;
  // la evolución de Kha'Zix llega mezclada con los niveles: se rehace con sus tres primeros y su prioridad
  if ((set.sk[0]).includes('-')) {
    a.length = 3;
    while (a.length < 18) { const v = a.length + 1; a.push(v % 5 === 1 ? 'R' : [...set.mx].find(q => n(q) < Math.min(5, Math.ceil(v / 2)))); }
  }
  while (a.length < 18) { const k = (a.length >= 15 && n('R') < tope.R ? ['R'] : [...(set.mx || 'QWE')]).find(q => n(q) < tope[q]) || 'QWER'.split('').find(q => n(q) < tope[q]); if (!k) break; a.push(k); }
  return a;
}
return {armar, cargar, choca, conMedidas, listo, niveles}; })();
/*» lectura.js */
$m.lectura = (() => { // Lo que compran los rivales, leído cada segundo, y qué objeto tuyo le responde. Lógica pura.
// Solo usa los objetos, el nivel y el KDA que LoL ya enseña con Tab. Solo propone objetos que tu campeón ya compra en partidas reales, nunca más de uno a la vez, y nada cambia sin aceptarlo.
const {choca} = $m.builds;
/* se curan al pegar o al pelear */
const CURAN = [3072, 3074, 3153, 2517, 3146, 4633, 6610], PORVIDA = [3153, 6653, 3302], PENF = [3071], PENM = [3135, 3137];
const une = l => l.length > 1 ? l.slice(0, -1).join(', ') + (/^h?i(?!e)/i.test(l.at(-1)) ? ' e ' : ' y ') + l.at(-1) : l[0] || '', mil = v => String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g, '.');
const tag = (O, i, t) => !!O[i]?.[2].includes(t), oro = (O, i) => O[i]?.[1] || 0;
/* un objeto terminado, sin contar botas */
const hecho = (O, i) => oro(O, i) >= 2000 && !tag(O, i, 'b');

/* un rival: cuánta armadura, resistencia mágica y vida le dan sus objetos, y cuánto oro lleva en daño físico (f) y mágico (h) */
function deRival(p, O) {
  const r = {c: p.c, p, a: 0, m: 0, v: 0, f: 0, h: 0, cura: 0, crit: 0, vel: 0};
  for (const [i, n = 1] of p.it || []) {
    const o = O[i]; if (!o) continue; const e = o[4] || [0, 0, 0]; r.a += e[0] * n; r.m += e[1] * n; r.v += e[2] * n;
    if (oro(O, i) < 350 || tag(O, i, 'b')) continue; const h = tag(O, i, 'h'), f = /[fclp]/.test(o[2]) || tag(O, i, 's') && !h; if (f) r.f += o[1] * n / (h ? 2 : 1); if (h) r.h += o[1] * n / (f ? 2 : 1);
    if (CURAN.includes(+i)) r.cura = +i; if (tag(O, i, 'c') && hecho(O, i)) r.crit++; if (tag(O, i, 's') && hecho(O, i)) r.vel++;
  }
  return r;
}
/* el perfil de los rivales corregido con lo que de verdad compran: una Neeko con objetos de ataque deja de contar como mágica */
function real(pf, L) {
  if (!pf) return pf; const ad = L.filter(r => r.f >= 2500 && r.f > r.h * 3).map(r => r.c), ap = L.filter(r => r.h >= 2500 && r.h > r.f * 3).map(r => r.c); if (!ad.length && !ap.length) return pf;
  const pone = (l, si, no) => [...new Set([...l.filter(c => !no.includes(c)), ...si])]; return {...pf, fis: pone(pf.fis, ad, ap), mag: pone(pf.mag, ap, ad)};
}
/* cómo viene el equipo rival. dano: qué parte de su oro de ataque es físico, o null si todavía es poco; giro: quién se arma distinto a lo normal */
function lectura(riv, O, pf) {
  const L = riv.map(p => deRival(p, O)), f = L.reduce((a, r) => a + r.f, 0), h = L.reduce((a, r) => a + r.h, 0);
  const giro = L.filter(r => pf && (r.f >= 2500 && r.f > r.h * 3 && pf.mag.includes(r.c) && !pf.fis.includes(r.c) || r.h >= 2500 && r.h > r.f * 3 && pf.fis.includes(r.c) && !pf.mag.includes(r.c))).map(r => [r.c, r.f > r.h ? 'f' : 'h']);
  return {L, f, h, dano: f + h >= 4000 ? f / (f + h) : null, giro};
}
/* objetos terminados que llevas, sin botas ni el de soporte */
const hechos = (l, O) => [...new Set(l.filter(i => hecho(O, i)))];
/* ya no cabe nada: seis espacios con algo terminado (siete en la línea de abajo, si las botas van aparte) */
function lleno(l, O, adc) { const n = l.filter(i => hecho(O, i) || tag(O, i, 'b') && oro(O, i) >= 900 || SOPORTE.includes(+i)).length; return n >= 7 || n >= 6 && (!adc || hechos(l, O).length >= 6); }
const SOPORTE = [3869, 3870, 3871, 3876, 3877];
/* p: la build en orden; mas: lo terminado que no estaba en ella. Cada uno entra después de lo último que ya tienes y saca lo último que faltaba. fija(i): lo que aceptaste cambiar no sale */
function conMios(p, mas, tengo, fija = () => false) {
  const l = [...p]; for (const i of mas) { const f = l.findLastIndex(y => !tengo(y) && !fija(y)); if (f < 0) { l.push(i); continue; } l.splice(f, 1); l.splice(l.findLastIndex(y => tengo(y)) + 1, 0, i); } return l;
}
/* si tu daño es físico (f) o mágico (h), según tu build y lo que ya llevas. '' si vas de tanque */
function miDano(l, O) {
  const s = t => l.reduce((a, i) => a + (hecho(O, i) && tag(O, i, t) ? 1 : 0), 0), f = l.filter(i => hecho(O, i) && !tag(O, i, 'h') && /[fcs]/.test(O[i][2]) && !/[am]/.test(O[i][2])).length, h = s('h');
  return Math.max(f, h) < 2 ? '' : f >= h ? 'f' : 'h';
}
/* d = {LE: lectura, O, l: tus objetos en orden, la: [[id, partidas, ganadas]] lo que tu campeón compra, bos: sus botas, tengo(i), botasYa, aliados: cuántos ya cortan curaciones, corto: si tú ya las cortas, t}
   Devuelve las razones, de la que más pesa a la que menos: {k, q: quiénes, t: qué pasa, por: qué hace el objeto, i, sale: el tuyo que menos sirve ahora} */
function razones(d) {
  const {LE, O, l, la, bos = [], tengo, t} = d, {L, dano} = LE, S = [], mio = miDano(l, O), puestos = l.filter(tengo), falta = l.filter(i => !tengo(i));
  if (t < 480) return S; const top = (k, min) => L.filter(r => r[k] >= min).sort((a, b) => b[k] - a[k]), nom = r => une(r.slice(0, 2).map(y => y.c));
  const max = Math.max(...la.map(y => y[1]), 1), listos = puestos.filter(i => hecho(O, i)).length, nota = ([, n, w]) => ((w + 40) / (n + 80) - .5) * 5 + Math.log10(n / max) * .35, lleva = q => l.some(i => tag(O, i, q)) || la.some(y => y[1] >= max * .3 && tag(O, y[0], q)), magia = lleva('h'), ataque = lleva('f') || lleva('c');
  /* nada raro: lo compra al menos 1 por cada 65 de lo más usado, y sin perder más de la cuenta */
  const sirve = y => hecho(O, y[0]) && y[1] >= Math.max(30, max * .015) && y[2] / y[1] >= .47 && !tengo(y[0]) && !choca(y[0], puestos) && !(tag(O, y[0], 'h') && !magia) && !(!tag(O, y[0], 'h') && /[fc]/.test(O[y[0]][2]) && !ataque);
  /* primero algo que ya va en tu build; si no, lo que mejor le va a tu campeón entre lo que cumple */
  const elige = f => falta.find(i => hecho(O, i) && f(i)) || la.filter(y => f(y[0]) && sirve(y)).sort((a, b) => nota(b) - nota(a))[0]?.[0];
  /* lo que menos rinde contra ellos: la defensa del tipo de daño que casi no tienen */
  const sobra = i => dano !== null && (dano >= .75 && tag(O, i, 'm') && !tag(O, i, 'a') || dano <= .25 && tag(O, i, 'a') && !tag(O, i, 'm'));
  const di = (k, peso, q, t, por, f, ya = f) => { if (puestos.some(ya)) return; const i = elige(f); if (i) S.push({k, peso, q, t, por, i, sale: falta.find(j => j !== i && sobra(j)) || 0}); };
  if (mio) {
    const [k, nk, F] = mio === 'f' ? ['a', 'armadura', i => tag(O, i, 'p') || PENF.includes(i)] : ['m', 'resistencia mágica', i => PENM.includes(i)], r = top(k, 40), s = Math.round(r.slice(0, 2).reduce((a, y) => a + y[k], 0));
    if (r.length > 1 || r[0]?.[k] >= 100) di('pen', r.length + r[0][k] / 100, nom(r), nom(r) + (r.length > 1 ? ' compraron ' : ' compró ') + s + ' de ' + nk, 'atraviesa la ' + nk, F);
    const v = top('v', 800); if (v.length > 1 || v[0]?.v >= 1500) di('vid', v.length + .4, nom(v), nom(v) + (v.length > 1 ? ' llevan ' : ' lleva ') + mil(v.slice(0, 2).reduce((a, y) => a + y.v, 0)) + ' de vida en objetos', 'pega más a quien tiene mucha vida', i => PORVIDA.includes(i));
  }
  // curación comprada: la de quien va bien, o la de dos. Si dos compañeros ya la cortan, no hace falta
  const c = L.filter(r => r.cura && (r.p.k || 0) >= 3).sort((a, b) => (b.p.k || 0) - (a.p.k || 0)); if ((c.length > 1 || (c[0]?.p.k || 0) >= 4 && c[0].p.k >= (c[0].p.d || 0)) && d.aliados < 2 && !d.corto) di('cur', 1.6 + c.length * .5 + (c[0].p.k >= 6 ? .8 : 0), nom(c), nom(c) + (c.length > 1 ? ' se curan' : ' se cura') + ' con sus objetos', 'baja sus curaciones', i => tag(O, i, 'g'));
  // quien hace daño no adelanta defensa antes de tener dos objetos, salvo que ya fuera a comprar la del tipo equivocado
  if (dano !== null && (dano >= .72 || dano <= .28)) {
    const f = dano >= .72, k = f ? 'a' : 'm', pc = Math.round((f ? dano : 1 - dano) * 100), r = [...L].sort((a, b) => f ? b.f - a.f : b.h - a.h), giro = LE.giro.filter(g => (g[1] === 'f') === f).map(g => g[0]), tit = giro.length ? une(giro) + (giro.length > 1 ? ' van' : ' va') + (f ? ' de ataque' : ' de magia') + ': ' + pc + '% ' + (f ? 'físico' : 'mágico') : 'Su daño es ' + pc + '% ' + (f ? 'físico' : 'mágico');
    if (!mio || listos > 1 && t >= 900 || falta.some(sobra)) di('dan', 1.5 + (pc - 70) / 15 + giro.length * .5, nom(r), tit, f ? 'da armadura' : 'da resistencia mágica', i => tag(O, i, k), i => hecho(O, i) && tag(O, i, k));
    const b = f ? 3047 : 3111; if (!d.botasYa && t < 1200 && !l.includes(b) && pc >= 80 && bos.some(y => y[0][0] === b && y[1] >= 20)) S.push({k: 'bot', peso: 2.4, q: nom(r), t: tit, por: f ? 'dan armadura' : 'dan resistencia mágica', i: b, sale: 0});
  }
  if (mio) return S.sort((a, b) => b.peso - a.peso); // lo que sigue son objetos de tanque
  const cr = L.filter(r => r.crit).sort((a, b) => b.crit - a.crit); if (cr.length && cr.reduce((a, r) => a + r.crit, 0) > 2) di('cri', 1.7, nom(cr), nom(cr) + (cr.length > 1 ? ' van' : ' va') + ' a críticos', 'reduce los críticos', i => i === 3143);
  const ve = L.filter(r => r.vel).sort((a, b) => b.vel - a.vel); if (ve.length > 1 && ve.reduce((a, r) => a + r.vel, 0) > 2) di('vel', 1.5, nom(ve), nom(ve) + ' pegan muy rápido', 'frena sus ataques', i => i === 3110);
  return S.sort((a, b) => b.peso - a.peso);
}
/* con la build completa: cuál vender. Sale lo que no se puede llevar junto, la defensa que ya no hace falta o, si no, lo último que compraste que no cumpla ninguna razón. null: mejor dejarla igual */
function vende(i, l, O, dano) {
  const v = l.filter(j => hecho(O, j)), jun = v.find(j => choca(i, [j])), nada = j => dano !== null && (dano >= .75 && tag(O, j, 'm') && !tag(O, j, 'a') || dano <= .25 && tag(O, j, 'a') && !tag(O, j, 'm'));
  const j = jun || v.find(nada) || (v.length > 3 ? v.at(-1) : 0); if (!j || j === i) return null; const da = O[j][4]?.[3] ?? Math.round(O[j][1] * .7); return {j, cuesta: Math.max(0, O[i][1] - da), nada: nada(j)};
}
return {conMios, deRival, hechos, lectura, lleno, miDano, razones, real, vende}; })();
/*» opciones.js */
$m.opciones = (() => { // Opciones de cada campeón (runas, hechizos, builds y habilidades), leídas de OP.GG al momento por rango, cola, servidor y rival. Lógica pura.
const {ordenar, mezcla} = $m.confianza;
const {conPocion, inicios} = $m.catalogo;
const API = 'https://lol-api-champion.op.gg/api/', LIN = ['top', 'jungle', 'mid', 'adc', 'support', 'none']; // none: ARAM, que no tiene líneas
/* rangos del menú: los que terminan en _plus suman ese rango y los de arriba */
const RANGOS = [['Sumando los de arriba', {master_plus: 'Maestro o más', diamond_plus: 'Diamante o más', emerald_plus: 'Esmeralda o más', platinum_plus: 'Platino o más', gold_plus: 'Oro o más', all: 'Todos los rangos'}],
  ['Un solo rango', {challenger: 'Retador', grandmaster: 'Gran Maestro', master: 'Maestro', diamond: 'Diamante', emerald: 'Esmeralda', platinum: 'Platino', gold: 'Oro', silver: 'Plata', bronze: 'Bronce', iron: 'Hierro'}]];
const RN = Object.assign({}, ...RANGOS.map(x => x[1]));
const REG = {global: 'Todo el mundo', lan: 'LAN', las: 'LAS', br: 'Brasil', na: 'Norteamérica', euw: 'Europa Oeste', eune: 'Europa Este', kr: 'Corea'};
/* cuántas partidas hacen falta para fiarse de cada parte */
const MIN = {ru: 100, sp: 120, st: 60, bo: 100, co: 30, sk: 60, la: 200, cu: 1};
/* a un rango suelto con pocas partidas lo completa el grupo que lo incluye */
const SUBE = {gold: 'gold_plus', platinum: 'platinum_plus', emerald: 'emerald_plus', diamond: 'diamond_plus', master: 'master_plus', grandmaster: 'master_plus', challenger: 'master_plus'};
const suma = l => (l || []).reduce((a, x) => a + x.play, 0);
const CAMPO = {ru: 'rune_pages', sp: 'summoner_spells', st: 'starter_items', bo: 'boots', co: 'core_items', sk: 'skill_masteries', la: 'last_items', cu: 'counters'};
const basta = (d, k) => k === 'co' ? (d.core_items?.[0]?.play || 0) >= MIN.co && suma(d.core_items) >= 400 : k === 'cu' ? (d.counters || []).filter(x => x.play >= 40).length > 5 : suma(d[CAMPO[k]]) >= MIN[k];

const guarda = new Map();
const clave = p => [p.reg, p.cola, p.c, p.r, p.k, p.vs || 0].join('/');
async function bajar(reg, cola, c, r, k, vs) {
  const u = API + `${reg}/champions/${cola}/${c}/${LIN[r]}?tier=${k}` + (vs ? '&target_champion=' + vs : '');
  for (let n = 0; ; n++) try {
    const x = await fetch(u, {signal: AbortSignal.timeout(9000), referrerPolicy: 'no-referrer', credentials: 'omit'});
    if (!x.ok) throw Error(x.status);
    const j = await x.json(); if (!j?.data?.rune_pages) throw Error('formato'); return j.data;
  } catch (e) { if (n) throw e; }
}
/* lo pedido y, si a una parte le faltan partidas, esa parte se toma de un grupo más grande y se avisa en «de» */
async function leer(p) {
  // contra un rival se leen las dos cosas: el cruce y lo general; el cruce mueve los números según cuántas partidas tenga
  const [cr, ge] = await Promise.all([bajar(p.reg, p.cola, p.c, p.r, p.k, p.vs).catch(e => { if (!p.vs) throw e; return null; }), p.vs ? bajar(p.reg, p.cola, p.c, p.r, p.k).catch(() => null) : null]);
  if (!cr && !ge) throw Error('sin datos'); const d = p.vs && ge ? mezcla(cr, ge) : cr, de = {}, P = Object.keys(CAMPO), falta = () => P.filter(k => !basta(de[k]?.d || d, k));
  const pasos = p.cola === 'aram' ? [] : [p.cola === 'flex' && [p.reg, 'ranked', p.k, 'SoloQ'], p.reg !== 'global' && ['global', 'ranked', p.k, 'todo el mundo'], SUBE[p.k] && ['global', 'ranked', SUBE[p.k], RN[SUBE[p.k]]], p.k !== 'all' && ['global', 'ranked', 'all', RN.all]].filter(Boolean);
  const hecho = new Set([[p.reg, p.cola, p.k, 0].join()]);
  for (const [reg, cola, k, t] of pasos) {
    if (!falta().length) break;
    const id = [reg, cola, k, 0].join(); if (hecho.has(id)) continue; hecho.add(id);
    const e = await bajar(reg, cola, p.c, p.r, k).catch(() => null); if (!e) continue;
    for (const q of falta()) if (basta(e, q) || suma(e[CAMPO[q]]) > suma((de[q]?.d || d)[CAMPO[q]])) de[q] = {d: e, t};
  }
  const v = (k, piso) => porVictorias((de[k]?.d || d)[CAMPO[k]] || [], x => x.play, x => x.win, piso), uso = k => (de[k]?.d || d)[CAMPO[k]] || [], s = d.summary?.positions?.find(x => x.name === LIN[p.r].toUpperCase())?.stats || (p.cola === 'aram' ? d.summary?.average_stats : null);
  return {cruce: d.cruce || null, de: Object.fromEntries(Object.entries(de).map(([k, x]) => [k, x.t])), n: s?.play || 0, w: s ? s.win_rate * 100 : 0, uso: s ? s.pick_rate * 100 : 0, ban: s ? s.ban_rate * 100 : 0, du: (d.game_lengths || []).map(x => [x.game_length, x.rate * 100]), puesto: s?.tier_data?.rank || 0, tam: d.trends?.total_position_rank || 0,
    ru: v('ru').map(x => { const l = x.builds.map(y => [y.primary_page_id, y.primary_rune_ids, y.secondary_page_id, y.secondary_rune_ids, y.stat_mod_ids, y.play, y.win]);
      return {a: x.primary_page_id, b: x.secondary_page_id, n: x.play, w: x.win, v: l, m: l.indexOf(porVictorias(l.filter((y, i) => !i || y[5] >= 50), y => y[5], y => y[6], .08)[0])}; }).filter(x => x.v.length),
    sp: v('sp', .15).slice(0, 5).map(x => [x.ids, x.play, x.win]), st: inicios(uso('st').map(x => [x.ids, x.play, x.win])), bo: v('bo', .1).map(x => [x.ids, x.play, x.win]), co: uso('co').map(x => [x.ids, x.play, x.win]), la: v('la', .02).map(x => [x.ids[0], x.play, x.win]), lo: uso('la').map(x => [x.ids[0], x.play, x.win]),
    sk: v('sk', .1).filter(x => x.builds?.[0]?.order?.length).map(x => ({mx: x.ids.join(''), n: x.play, w: x.win, o: [x.builds[0].order.join(''), x.builds[0].play, x.builds[0].win]})), cu: uso('cu').map(x => [x.champion_id, x.play, x.win])};
}
/* lo que ya se leyó se devuelve al instante; si no, se pide y «al» avisa cuando llega. null: en camino; false: no se pudo */
function opciones(p, al) {
  const id = clave(p), g = guarda.get(id); if (g) { if (!('v' in g) && al) g.al.add(al); return g.v ?? null; }
  const x = {al: new Set(al ? [al] : [])}; guarda.set(id, x); if (guarda.size > 80) guarda.delete(guarda.keys().next().value);
  leer(p).then(v => x.v = v, () => { x.v = false; setTimeout(() => guarda.delete(id), 20000); }).then(() => x.al.forEach(f => f()));
  return null;
}
/* si OP.GG no responde: lo que haya en la copia diaria, juntando las runas y builds de todos los rangos guardados */
function deCopia(S, x) {
  const unicos = (f, id) => { const m = new Map(); for (const y of [x, ...S]) { const v = f(y); if (v && !m.has(id(v))) m.set(id(v), v); } return [...m.values()]; }, l = k => unicos(y => y[k], v => v[0].join());
  return {de: {}, n: x.n, w: x.w, uso: 0, ban: 0, puesto: 0, tam: 0, copia: true, ru: unicos(y => y.ru, v => v[1][0] + '/' + v[2]).map(v => ({a: v[0], b: v[2], n: v[5], w: v[6], v: [v]})), sp: l('sp'), st: inicios(l('st')), bo: l('bo'), co: l('co'), la: [],
    sk: unicos(y => y.sk && {mx: y.mx, n: y.sk[1], w: y.sk[2], o: y.sk}, v => v.mx), cu: []};
}

/* ---------- builds distintas ---------- */
/* de qué va un objeto: h poder, l letalidad, c crítico, s velocidad de ataque, f daño físico, t aguante */
function clase(t) { return t.includes('h') ? 'h' : t.includes('l') ? 'l' : t.includes('c') ? 'c' : t.includes('f') ? 'f' : t.includes('s') ? 's' : /[amv]/.test(t) ? 't' : 'u'; }
/* nombre de la build según lo que compra */
function estilo(ids, O) {
  const T = ids.map(i => O[i]?.[2] || ''), n = f => T.filter(f).length, m = ids.length / 2, k = T.map(clase), q = c => k.filter(x => x === c).length;
  if (q('t') > m) return 'Tanque';
  if (q('h') && !q('c') && ids.filter(i => O[i] && O[i][1] <= 2500).length > m && !n(t => t.includes('f'))) return 'Utilidad';
  if (q('h') + q('t') === ids.length && n(t => t.includes('f')) < m) return q('t') ? 'AP resistente' : 'AP';
  if (n(t => t.includes('l')) >= m) return 'Letalidad';
  if (n(t => t.includes('c')) >= m) return n(t => t.includes('s')) === ids.length ? 'Al impacto' : 'Crítico';
  if (n(t => t.includes('s')) >= m) return 'Al impacto';
  if (n(t => /[amv]/.test(t)) >= m) return 'Peleador';
  return q('h') ? 'Mixta' : 'Daño físico';
}
/* primero lo que gana más como mínimo; lo que casi nadie usa va después */
function porVictorias(l, n, w, piso = .03) {
  const max = Math.max(...l.map(n), 1), min = Math.max(max * piso, Math.min(100, max * .15));
  return ordenar(l, n, w, min);
}
/* las rutas que empiezan con los mismos dos objetos grandes son la misma build con otro tercero */
function rutas(co, O, orden = 'gana') {
  const G = [], grande = i => (O[i]?.[1] || 0) >= 1500, tot = co.reduce((a, x) => a + x[1], 0) || 1;
  for (const x of co) {
    if (x[0].some(i => !O[i])) continue;
    const g = x[0].filter(grande); if (g.length < 2) continue;
    const id = g.slice(0, 2).sort((a, b) => a - b).join('-'), y = G.find(z => z.id === id), v = {ids: x[0], fin: g.slice(2), n: x[1], w: x[2]};
    if (y) { y.n += v.n; y.w += v.w; const o = y.v.find(z => z.fin.join() === v.fin.join()); if (o) { o.n += v.n; o.w += v.w; } else y.v.push(v); }
    else G.push({id, v: [v], n: v.n, w: v.w, gr: g});
  }
  const max = Math.max(...G.map(g => g.n), 0), l = G.filter(g => g.n >= Math.max(max > 400 ? 20 : 5, max * .01));
  l.forEach(g => { g.est = estilo(g.gr, O); g.pct = g.n / tot * 100; });
  l.sort((a, b) => b.n - a.n); if (orden === 'gana') l.splice(0, l.length, ...porVictorias(l, g => g.n, g => g.w));
  // que las primeras no sean todas del mismo estilo: si hay otro, siempre sale
  const r = l.slice(0, 6), vis = new Set(r.map(g => g.est)); for (const g of l.slice(6)) if (!vis.has(g.est) && r.length < 8) { vis.add(g.est); r.push(g); }
  // el nombre es el estilo; si se repite, con el objeto (o los dos) que la distingue
  const ya = {}, nom = new Set(); r.forEach(g => { g.v.sort((a, b) => b.n - a.n); const o = ya[g.est] ||= [], x = g.gr.find(i => !o.includes(i)); g.con = !o.length ? [] : x && !nom.has(g.est + x) ? [x] : g.gr.slice(0, 2); nom.add(g.est + g.con[0]); o.push(...g.gr); });
  return r;
}
/* runas clave que no van con cada estilo de build; se usa solo para no mezclar una página de daño mágico con una compra de tanque, o al revés */
const EXPLOTA = [8229, 8214, 8112, 8128, 8369, 9923], AGUANTE = [8437, 8439, 8465];
const NOVA = {Tanque: EXPLOTA, AP: [8437, 8439, 8008, 8005], Letalidad: AGUANTE, 'Crítico': [8439, 8465, 8229], 'Al impacto': [8439, 8465, 8229, 8214], Peleador: [8439, 8465, 8229, 8214]};
/* la primera página que va con la build y que se juega de verdad; si no hay otra, se queda la que estaba */
function paginaDe(ru, g, G) {
  const no = NOVA[g?.est]; if (!no) return 0;
  // con segundo árbol de Valor, una runa de daño sigue siendo página de tanque; en quien se juega de las dos formas, esa no es la de AP
  const mixto = G.some(x => x.est === 'Tanque'), va = x => { const k = x.v[0][1][0]; return g.est === 'Tanque' ? !no.includes(k) || x.b === 8400 : !no.includes(k) && !(g.est === 'AP' && mixto && x.b === 8400); };
  const min = Math.max(50, Math.max(...ru.map(x => x.n), 0) * .03), i = ru.findIndex((x, i) => va(x) && (!i || x.n >= min));
  return Math.max(0, i);
}
/* las opciones con la página de esa build de primera; la favorita guardada no se toca */
function conRuna(o, g, G, f) {
  if (!o?.ru.length || !g || f?.ru && (g.fav || !f.g)) return o;
  const i = paginaDe(o.ru, g, G); return i ? {...o, ru: alFrente(o.ru, i)} : o;
}
/* cuánto pega un objeto con el estilo de la ruta elegida, para completar los últimos espacios sin mezclar */
function afin(ids, O) {
  const g = ids.filter(i => (O[i]?.[1] || 0) >= 1500), c = {}; g.forEach(i => { const k = clase(O[i][2]); c[k] = (c[k] || 0) + 1 / g.length; });
  return i => { const k = clase(O[i]?.[2] || ''); return .45 * (c[k] || 0) - (c[k] ? 0 : k === 't' || k === 'u' ? .05 : .25); };
}
/* lo mismo, con lo más jugado primero */
const usadas = o => { const n = x => x.n ?? x[1], f = l => [...l].sort((a, b) => n(b) - n(a)); return {...o, ru: f(o.ru).map(x => ({...x, m: 0})), sp: f(o.sp), bo: f(o.bo), sk: f(o.sk)}; };
/* de la copia guardada, la que toca según la cola y el rango del menú */
const DE = {all: /^(all|silver|bronze|iron)$/, gold_plus: /^gold/, platinum_plus: /^plat/, emerald_plus: /^emer/, diamond_plus: /^diam/, master_plus: /^(master|grand|chall)/};
const copiaDe = (S, cola, k) => S.find(y => cola === 'flex' && y.k === 'flex') || S.find(y => DE[y.k]?.test(k)) || S.find(y => y.k !== 'flex') || S[0];
/* un juego de datos como los de la copia diaria, con lo que eligieron */
function juego(o, e, base, G) {
  const g = G.find(x => x.id === e.g) || G[0], v = g?.v[e.v] || g?.v[0], p = o.ru[e.ru] || o.ru[0], sk = o.sk[e.sk] || o.sk[0];
  const ult = o.la.filter(x => x[1] >= 20).slice(0, 20).map(x => [[x[0]], x[1], x[2]]);
  return {...base, ad: o.ad, sp: e.hz?.length === 2 ? [e.hz, 0, 0] : o.sp[e.sp] || o.sp[0] || base.sp, st: o.st[e.st] || o.st[0] || base.st, bo: o.bo[e.bo] || o.bo[0] || base.bo, co: v ? [v.ids, v.n, v.w] : base.co, ru: p ? p.v[e.rv ?? p.m ?? 0] || p.v[0] : base.ru, sk: sk ? sk.o : base.sk, mx: sk ? sk.mx : base.mx, ult, g, v};
}

/* ---------- favorita: lo que cada quien guardó de un campeón ---------- */
const iguales = (a, b) => (a || []).join() === (b || []).join(), alFrente = (l, i, nuevo) => i < 0 ? [nuevo, ...l] : [l[i], ...l.slice(0, i), ...l.slice(i + 1)];
const mismaRuna = (a, b) => !!a && !!b && a[0] === b[0] && a[2] === b[2] && iguales(a[1], b[1]) && iguales(a[3], b[3]) && iguales(a[4], b[4]), parIgual = (a, b) => iguales([...(a || [])].sort(), [...(b || [])].sort());
/* lo elegido, en pequeño, para guardarlo */
const paraGuardar = x => ({ru: x.ru?.slice(0, 5) || null, sp: x.sp?.[0] || null, st: x.st?.[0] || null, bo: x.bo?.[0] || null, sk: x.sk ? [x.mx, x.sk[0]] : null, g: x.g ? [x.g.id, x.g.gr] : null, co: x.co?.[0] || null});
const esFavorita = (x, f) => !!f && (!f.ru || mismaRuna(x.ru, f.ru)) && (!f.sp || parIgual(x.sp?.[0], f.sp)) && (!f.bo || iguales(x.bo?.[0], f.bo)) && (!f.st || iguales(conPocion(x.st?.[0]), conPocion(f.st))) && (!f.co || iguales(x.co?.[0], f.co)) && (!f.sk || f.sk[0] === x.mx);
/* pone la favorita de primera; si con esos filtros nadie la jugó, sale igual, sin porcentaje (0 partidas) */
function conFavorita(o, f) {
  if (!f || !o) return o; const r = {...o};
  if (f.ru) {
    const [a, A, b] = f.ru, i = o.ru.findIndex(x => x.a === a && x.b === b && x.v[0][1][0] === A[0]), x = o.ru[i], nueva = [...f.ru, 0, 0]; let y = {a, b, n: 0, w: 0, v: [nueva], m: 0};
    if (x) { const k = x.v.findIndex(v => mismaRuna(v, f.ru)); y = {...x, v: k < 0 ? [...x.v, nueva] : x.v, m: k < 0 ? x.v.length : k}; }
    r.ru = [y, ...o.ru.filter((_, k) => k !== i)];
  }
  if (f.sp) r.sp = alFrente(o.sp, o.sp.findIndex(x => parIgual(x[0], f.sp)), [f.sp, 0, 0]);
  for (const k of ['st', 'bo']) if (f[k]) r[k] = alFrente(o[k], o[k].findIndex(x => iguales(x[0], f[k])), [f[k], 0, 0]);
  if (f.sk) r.sk = alFrente(o.sk, o.sk.findIndex(x => x.mx === f.sk[0]), {mx: f.sk[0], n: 0, w: 0, o: [f.sk[1], 0, 0]});
  return r;
}
function rutaFavorita(G, f, O) {
  if (!f?.g || !f.co || f.co.some(i => !O[i])) return G;
  const i = G.findIndex(g => g.id === f.g[0]), g = G[i], fin = f.co.filter(k => (O[k]?.[1] || 0) >= 1500).slice(2), v = {ids: f.co, fin, n: 0, w: 0};
  const y = g ? {...g, fav: 1, v: alFrente(g.v, g.v.findIndex(z => iguales(z.fin, fin)), v)} : {id: f.g[0], gr: f.g[1], v: [v], n: 0, w: 0, pct: 0, est: estilo(f.g[1], O), con: [], fav: 1};
  return [y, ...G.filter((_, k) => k !== i)];
}
return {RANGOS, REG, RN, afin, clase, clave, conFavorita, conRuna, copiaDe, deCopia, esFavorita, estilo, juego, opciones, paginaDe, paraGuardar, porVictorias, rutaFavorita, rutas, usadas}; })();
/*» puesta.js */
$m.puesta = (() => { // La build que se puso en LoL, para que dentro de la partida salga esa misma y no otra calculada aparte. Se guarda solo en esta PC.
/* una por campeón y línea (caos aparte), las 10 más nuevas */
let txt = null, ult = {}; // se lee varias veces por segundo: solo se vuelve a armar si cambió
const lee = () => { try { const t = localStorage.getItem('flex-puesta'); if (t !== txt) { const g = JSON.parse(t); txt = t; ult = g && typeof g === 'object' && !Array.isArray(g) ? g : {}; } } catch { ult = {}; } return {...ult}; }, sitio = p => p.c + '/' + (p.caos ? 'caos' : p.r);
const guarda = g => { try { localStorage.setItem('flex-puesta', JSON.stringify(Object.fromEntries(Object.entries(g).sort((a, b) => b[1].at - a[1].at).slice(0, 10)))); } catch {} };
const olvida = () => { try { localStorage.removeItem('flex-puesta'); } catch {} };
/* p = lo que se mandó, q = lo que LoL aceptó. Los objetos dicen cuál es la build; si solo cambiaron runas o hechizos, se cambian en la que ya estaba */
function anotaP(p, q, ahora = Date.now()) {
  if (!p) return; const g = lee(), k = sitio(p), a = g[k];
  if (q.includes('objetos')) g[k] = {...p, at: ahora}; else if (a?.x && p.x) g[k] = {...a, x: {...a.x, ...(q.includes('runas') && p.x.ru ? {ru: p.x.ru} : {}), ...(q.includes('hechizos') && p.x.sp ? {sp: p.x.sp} : {})}}; else return;
  guarda(g);
}
/* la de este campeón en esta línea, de los últimos doce días; si LoL no dice la línea o se jugó otra, la última puesta en estas tres horas */
function puesta({c, r, caos}, ahora = Date.now()) {
  const g = lee(), sirve = p => p?.c === c && ahora - p.at < 10368e5 && Array.isArray(p.z?.ruta) && p.z.ruta.length > 0, a = g[sitio({c, r, caos})]; if (sirve(a)) return a; if (caos || r === 5) return null;
  return Object.values(g).filter(p => sirve(p) && !p.caos && p.r !== 5 && ahora - p.at < 108e5).sort((a, b) => b.at - a.at)[0] || null;
}
const ordenP = z => { const f = [...z.ruta]; f.splice(1, 0, z.bota?.[0] || z.botas || 0); return f.filter(Boolean); };
return {anotaP, olvida, ordenP, puesta}; })();
/*» maestria.js */
$m.maestria = (() => { // Maestría de campeones y partida en vivo (Champion-Mastery y Spectator de Riot). Lógica pura; la usan el servidor y la página.
/* [número del campeón, nivel, puntos], de más a menos puntos */
const maestrias = l => (Array.isArray(l) ? l : []).filter(x => x.championPoints > 0).sort((a, b) => b.championPoints - a.championPoints).slice(0, 180).map(x => [x.championId, x.championLevel || 0, x.championPoints]);
/* la partida de ahora: cola, mapa, inicio y los diez. Riot no da el identificador de quien esconde su nombre: aquí tampoco se muestra */
function partidaViva(j, pu) {
  const P = j?.participants || []; if (!P.length || !P.some(x => x.puuid === pu)) return null;
  const nom = x => { const [n = '', e = ''] = x.puuid && !x.bot ? String(x.riotId || '').split('#') : []; return n && e ? [n.slice(0, 16), e.slice(0, 5)] : ['', '']; };
  return {g: j.gameId || 0, q: j.gameQueueConfigId || 0, mapa: j.mapId || 0, ini: j.gameStartTime || 0, p: P.map(x => ({c: x.championId, e: x.teamId === 200 ? 1 : 0, n: nom(x), h: [x.spell1Id || 0, x.spell2Id || 0], ru: [x.perks?.perkIds?.[0] || 0, x.perks?.perkSubStyle || 0], ...(x.puuid === pu ? {yo: 1} : {})}))};
}
/* Riot no dice la línea de cada uno: se deduce de dónde se juega cada campeón y de quién lleva Aplastar (11). parte(campeón, línea) va de 0 a 1 */
function lineasDe(l, parte) {
  if (l.length !== 5) return l.map((_, i) => i);
  let best = null; const go = (i, a, v) => { if (i === 5) { if (!best || v > best.v) best = {v, a}; return; } for (let r = 0; r < 5; r++) if (!a.includes(r)) go(i + 1, [...a, r], v + Math.log(parte(l[i].c, r) + .01) + (r === 1 ? l[i].h.includes(11) ? 4 : -4 : 0)); };
  go(0, [], 0); return best.a;
}
const COLAVIVA = {420: 'SoloQ', 440: 'Flex', 400: 'Reclutamiento', 490: 'Normal', 710: '5 contra 5', 450: 'ARAM', 2400: 'ARAM: Caos', 2401: 'ARAM: Caos', 2403: 'ARAM: Caos', 2405: 'ARAM: Caos', 2410: 'ARAM: Caos', 2450: 'ARAM: Caos', 3240: 'ARAM: Caos', 3270: 'ARAM: Caos', 3280: 'ARAM: Caos', 700: 'Clash'};
const puntos = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' millones' : n >= 1000 ? Math.round(n / 1000) + ' mil' : String(n);
return {COLAVIVA, lineasDe, maestrias, partidaViva, puntos}; })();
/*» mesa.js */
$m.mesa = (() => { // Draft en vivo: qué se está jugando y, en ARAM y ARAM: Caos, lo que hay a mano (el tuyo, las cartas y la banca) del más fuerte al menos. Lógica pura.
const {COLAVIVA} = $m.maestria;
const CAOS = 'ARAM: Caos';
/* '' es la Grieta; 'aram' y 'caos' no tienen líneas */
const modoDe = j => !j || !(j.banca || j.mapa === 12) ? '' : COLAVIVA[j.cola] === CAOS ? 'caos' : 'aram';
/* el nombre de lo que se juega, para decirlo en pantalla */
function colaDe(j) {
  if (!j) return ''; const q = +j.cola || 0; if (j.propia || !q || q >= 3100 && q < 3200) return 'Personalizada';
  return COLAVIVA[q] || (modoDe(j) ? 'ARAM' : q === 480 ? 'Partida rápida' : j.mapa && j.mapa !== 11 ? 'Otro modo' : 'Grieta del Invocador');
}
/* lo que mandó LoL: {yo, eq: los otros cuatro, mano: [[campeón, de dónde]]} */
function deLol(j, nombre) {
  const yo = nombre(j.mio?.c || 0), eq = (j.nos || []).map(x => nombre(x.c)).filter(Boolean), i = eq.indexOf(yo); if (i >= 0) eq.splice(i, 1);
  const vis = new Set(), mano = []; for (const [l, d] of [[[j.mio?.c || 0], 'yo'], [j.cartas || [], 'carta'], [j.banco || [], 'banca']]) for (const n of l) { const c = nombre(n); if (c && !vis.has(c)) { vis.add(c); mano.push([c, d]); } }
  return {yo, eq, mano};
}
const MIL = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' millones' : Math.round(n / 1e3) + ' mil';
/* lo que le falta al equipo, cuando ya se ven al menos cuatro */
function falta(l, T) { if (l.length < 4) return {}; return {fr: !l.some(c => T.FRONT.includes(c)), mag: !l.some(T.mag), fis: !l.some(T.phys)}; }
/* mano: [[campeón, de dónde]]; ch(c): {t, n, w} del modo; ma(c): puntos de maestría. Con el otro equipo de la mano se mira qué aporta cada uno */
function orden(mano, eq, ch, ma, T) {
  const f = falta([...eq, '-'].slice(0, 4).filter(c => c !== '-'), T);
  return mano.map(([c, d]) => { const x = ch(c), pro = [], p = ma(c) || 0; if (f.fr && T.FRONT.includes(c)) pro.push('Aguanta al frente: al equipo le falta'); if (f.mag && T.mag(c)) pro.push('Pega mágico: al equipo le falta'); if (f.fis && T.phys(c)) pro.push('Pega físico: al equipo le falta'); if (p >= 2e4) pro.push('Lo conoces: ' + MIL(p) + ' puntos de maestría'); return {c, d, x, pro}; }).sort((a, b) => (a.x?.n || 999) - (b.x?.n || 999));
}
/* la frase de arriba: compara lo tuyo con lo más fuerte que hay a mano */
function frase(l, yo) {
  const a = l.find(x => x.x); if (!a) return '';
  if (!yo) return 'Lo más fuerte a mano: ' + a.c + '.'; if (a.c === yo) return l.length > 1 ? yo + ' es lo más fuerte que tienes a mano.' : 'Vas con ' + yo + '.';
  return 'Lo más fuerte a mano: ' + a.c + '. Tú tienes ' + yo + '.';
}
return {colaDe, deLol, falta, frase, modoDe, orden}; })();
/*» recomendar.js */
$m.recomendar = (() => { // Qué elegir según el draft rival. Lógica pura: recibe datos ya leídos y devuelve puntos con sus motivos.
const {amenazas} = $m.adaptar;
const L = t => t.split('|');
const TANQUES = L("Kog'Maw|Vayne|Fiora|Gwen|Trundle|Cassiopeia|Brand|Lillia|Bel'Veth|Master Yi|Varus");
const PROTEGE = L('Lulu|Janna|Milio|Braum|Thresh|Alistar|Poppy|Taric|Renata Glasc|Tahm Kench|Shen|Karma|Morgana');
const CORTA = L('Janna|Gragas|Poppy|Milio|Xayah|Morgana|Anivia|Vex|Cassiopeia|Taliyah');
const ARMADURA = L('Malphite|Rammus|Shen|Jax'), MAGICA = L('Galio|Kassadin|Dr. Mundo');
const CURA = L('Soraka|Yuumi|Sona|Nami|Seraphine|Aatrox|Dr. Mundo|Vladimir|Sylas|Warwick|Swain|Briar|Illaoi');
const adj = (w, l) => (w + 5) / (w + l + 10), y = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l.at(-1) : l[0] || '';

/* cómo es la composición rival; T trae las etiquetas de campeones que ya usa la página */
function perfil(en, T) {
  const e = en.filter(Boolean), de = k => e.filter(c => T[k].includes(c));
  const p = {n: e.length, frente: de('FRONT'), inicio: de('INIT'), gancho: de('HOOK'), salto: de('DIVE'), quieto: de('STILL'), cura: e.filter(c => CURA.includes(c)), fis: e.filter(T.phys), mag: e.filter(T.mag), sop: en[4] || '', ...amenazas(e)};
  p.casiFis = e.length >= 3 && p.fis.length >= e.length - 1 && p.mag.length <= 1;
  p.casiMag = e.length >= 3 && p.mag.length >= e.length - 1 && p.fis.length <= 1;
  p.sinFrente = e.length >= 3 && !p.frente.length;
  return p;
}
function consejos(p) {
  const l = [];
  if (p.salto.length > 1) l.push(y(p.salto) + ' saltan encima: elijan a alguien que proteja al tirador y no se separen.');
  if (p.gancho.length) l.push(y(p.gancho) + (p.gancho.length > 1 ? ' traen' : ' trae') + ' gancho: quédense detrás de los súbditos y eviten tiradores sin escape.');
  if (p.frente.length > 1) l.push('Tienen frente (' + y(p.frente) + '): hace falta daño sostenido, no solo explosión.');
  if (p.sinFrente) l.push('No tienen frente: quien entre rápido llega directo a sus carries.');
  if (p.casiFis) l.push('Casi todo su daño es físico: armadura pronto.');
  if (p.casiMag) l.push('Casi todo su daño es mágico: resistencia mágica pronto.');
  if (p.suprime.length) l.push(y(p.suprime) + (p.suprime.length > 1 ? ' inmovilizan' : ' inmoviliza') + ' a uno solo con su definitiva: no dejen solo a su carry.');
  else if (p.control.length > 2) l.push('Mucho control (' + y(p.control.slice(0, 4)) + '): sepárense en las peleas y piensen en Botas de Mercurio.');
  if (p.cura.length > 1) l.push(y(p.cura) + ' se curan mucho: alguien compra cortacuraciones.');
  if (p.molesta.length > 2) l.push(y(p.molesta.slice(0, 4)) + ' pegan de lejos: entren rápido o no se queden mirando.');
  if (p.oculto.length > 1) l.push(y(p.oculto) + ' se hacen invisibles: compren Centinelas de Control.');
  return l.slice(0, 5);
}
/* cuánto ayuda conocer un campeón de antes: cuenta menos mientras más partidas tenga esta temporada */
const deAntes = (ma, tot) => !ma || ma[1] < 2e4 ? 0 : Math.min(10, 2 + Math.log2(ma[1] / 2e4) * 2) * (1 - Math.min(tot, 15) / 15);
/* x = {c, r, ma: [nivel, puntos] de maestría, solo, flex, jun, tier, rival, rivalTier, duelo, libres, otros, parejas, p, T, nombre, linea, S} */
function puntuar(x) {
  const {c, r, p, T, S} = x, m = [], n = a => a ? a[0] + a[1] : 0, si = (v, t, k = '') => m.push({v, t, k});
  const s = n(x.solo), f = n(x.flex), j = n(x.jun), cola = x.junta ? 'clasificatoria' : 'SoloQ'; // de quien no es del equipo, OP.GG da SoloQ y Flex juntos
  // 1. con qué es bueno cada uno
  if (s) { const v = (adj(...x.solo) - .5) * 70; si(v, s < 3 ? '' : v >= 0 ? 'Le va bien en ' + cola + ': ' + x.solo.join('-') : 'En ' + cola + ' pierde más: ' + x.solo.join('-')); }
  if (f) { const v = (adj(...x.flex) - .5) * 80; si(v, f < 3 ? '' : v >= 0 ? 'Le va bien en Flex: ' + x.flex.join('-') : 'En Flex pierde más: ' + x.flex.join('-')); }
  if (j > 1) { const v = (adj(...x.jun) - .5) * 30; si(v, 'Jugando con ustedes va ' + x.jun.join('-')); }
  const tot = s + f; if (!x.ajeno) si(tot ? Math.min(tot, 15) / 15 * 13 - 10 : -14, tot ? tot < 5 ? 'Lo ha jugado muy poco esta temporada' : tot >= 20 ? 'Lo domina: ' + tot + ' partidas' : '' : x.junta ? 'No está entre sus más jugados' : 'No lo ha jugado esta temporada');
  if (!x.ajeno) { const v = deAntes(x.ma, tot); si(v, v >= 1 ? 'Lo conoce de antes: maestría ' + x.ma[0] : ''); }
  // 2. parche
  if (x.tier) si(x.pts * 7, 'Tier ' + x.tier.t + ' en ' + x.linea + ' este parche', 'tier');
  // 3. rival directo
  if (x.rival) {
    // con el dato exacto de la línea se usa ese; si no, las listas de quién le gana a quién
    if (x.cara?.n >= 100) { const {w, n} = x.cara, v = Math.max(-14, Math.min(14, (w - 50) * n / (n + 150) * 2.6)), d = w.toFixed(1).replace('.', ','); si(v, Math.abs(v) < 2 ? '' : v > 0 ? 'Le gana a ' + x.rival + ' en línea: ' + d + '%' : x.rival + ' le gana en línea: solo gana el ' + d + '%', 'rival'); }
    else { if (x.rivalTier?.g.includes(c)) si(11, 'Le gana a ' + x.rival + ' en ' + x.linea, 'rival');
      if (x.tier?.g.includes(x.rival)) si(-11, x.rival + ' le gana en ' + x.linea, 'rival'); }
    if (x.duelo) { const v = (adj(x.duelo.w, x.duelo.l) - .5) * 25; if (Math.abs(v) > 1) si(v, x.nombre + ' va ' + x.duelo.w + '-' + x.duelo.l + ' contra ' + x.rival + ' en SoloQ', 'duelo'); }
  } else if (x.libres.length > 2) si(-4, 'Todavía le pueden responder con ' + y(x.libres.slice(0, 2)), 'libres');
  // 4. composición rival
  if (T.STILL.includes(c)) {
    if (p.gancho.length) si(-6, 'No tiene escape contra el gancho de ' + y(p.gancho), 'gancho');
    if (p.salto.length) si(-3.5 * Math.min(3, p.salto.length), 'Sufre contra ' + y(p.salto) + (p.salto.length > 1 ? ', que le saltan encima' : ', que le salta encima'), 'salto');
  }
  if (PROTEGE.includes(c) && p.salto.length) si([4, 8, 10][Math.min(2, p.salto.length - 1)], 'Protege de ' + y(p.salto), 'protege');
  if (CORTA.includes(c) && p.inicio.length > 1) si(2 * Math.min(4, p.inicio.length - 1), 'Frena las entradas de ' + y(p.inicio.slice(0, 2)), 'corta');
  if (TANQUES.includes(c) && p.frente.length) si([2.5, 7, 10][Math.min(2, p.frente.length - 1)], 'Derrite a ' + y(p.frente.slice(0, 3)), 'derrite');
  if (T.FRONT.includes(c) && T.phys(c) && TANQUES.includes(x.rival)) si(-4, x.rival + ' derrite a los de frente', 'derretido');
  if (T.DIVE.includes(c) && p.sinFrente) si(6, 'Entra fácil: el rival no tiene frente', 'entra');
  else if (T.DIVE.includes(c) && p.quieto.length && r !== 4) si(4, 'Llega a ' + y(p.quieto) + ', que no tiene escape'.replace('tiene', p.quieto.length > 1 ? 'tienen' : 'tiene'), 'llega');
  if (ARMADURA.includes(c) && p.casiFis) si(7, 'Aguanta muy bien: el rival es casi todo físico', 'casi');
  else if (ARMADURA.includes(c) && p.basicos.length > 1) si(2.5 * Math.min(3, p.basicos.length), 'Castiga los ataques básicos de ' + y(p.basicos.slice(0, 3)), 'basicos');
  if (MAGICA.includes(c) && p.casiMag) si(7, 'Aguanta muy bien: el rival es casi todo mágico', 'casi');
  if (p.molesta.length > 2 && T.DIVE.includes(c)) si(4, 'Llega rápido a los que pegan de lejos', 'lejos');
  if (p.molesta.length > 2 && r === 4 && T.INIT.includes(c)) si(4, 'Puede iniciar contra los que pegan de lejos', 'lejos');
  // 5. lo que le falta a nuestro equipo
  const o = x.otros.filter(Boolean);
  if (o.length > 1) {
    if (T.INIT.includes(c) && !o.some(k => T.INIT.includes(k))) si(6, 'Les falta quien inicie', 'inicia');
    if (T.FRONT.includes(c) && !o.some(k => T.FRONT.includes(k))) si(6, 'Les falta frente', 'frente');
    if (r !== 4) { const d = x.otros.slice(0, 4).filter(Boolean), F = d.filter(T.phys).length, M = d.filter(T.mag).length;
      if (F > 1 && !M) T.mag(c) ? si(6, 'Les falta daño mágico', 'dano') : si(-5, 'Sería casi todo daño físico', 'dano');
      if (M > 1 && !F) T.phys(c) ? si(6, 'Les falta daño físico', 'dano') : si(-5, 'Sería casi todo daño mágico', 'dano'); }
  }
  for (const j of x.juntos || []) si(Math.max(-5, Math.min(5, j.v * 1.6)), Math.abs(j.v) < .8 ? '' : 'Con ' + j.c + (j.v > 0 ? ' gana más de lo normal: ' : ' gana menos de lo normal: ') + j.p.toFixed(1).replace('.', ',') + '%', 'con ' + j.c);
  if (x.parejas.length) si(4, 'Ya ganaron juntos con ' + y(x.parejas.slice(0, 2)), 'parejas');
  const v = 50 + m.reduce((a, b) => a + b.v, 0), t = m.filter(b => b.t);
  return {c, v: Math.max(1, Math.min(99, Math.round(v))), bruto: v, det: m, pro: t.filter(b => b.v >= 1).sort((a, b) => b.v - a.v).map(b => b.t), con: t.filter(b => b.v <= -1).sort((a, b) => a.v - b.v).map(b => b.t)};
}
/* por qué subió o bajó la nota de un campeón entre dos momentos del draft (dos resultados de puntuar): solo lo que de verdad cambió, lo que más pesa primero.
   sube = se buscan las razones para subir (true) o para bajar (false) */
const SEFUE = {libres: 'Quedan menos campeones que le respondan', inicia: 'Ya tienen quien inicie', frente: 'Ya tienen frente', entra: 'El rival ya tiene frente', casi: 'El rival ya reparte mejor su daño'};
function cambios(a, b, sube) {
  if (!a?.det || !b?.det) return []; const A = {}, B = {}; for (const [o, l] of [[A, a.det], [B, b.det]]) for (const q of l) if (q.k) { const z = o[q.k] ??= {v: 0, t: ''}; z.v += q.v; z.t ||= q.t; }
  return [...new Set([...Object.keys(A), ...Object.keys(B)])].map(k => { const p = A[k], q = B[k], d = (q?.v || 0) - (p?.v || 0); return {d, t: q ? q.t && (q.v > 0) === sube ? q.t : '' : k === 'dano' ? p.v > 0 ? 'Ya tienen ese tipo de daño' : 'Ya no sería todo un mismo daño' : SEFUE[k] || ''}; })
    .filter(q => q.t && (sube ? q.d >= 1 : q.d <= -1)).sort((x, z) => Math.abs(z.d) - Math.abs(x.d)).slice(0, 2).map(q => q.t);
}
/* reparte a los rivales en su línea más probable; los que ya estaban puestos pesan para quedarse */
function repartir(en, nuevo, share, fijos = []) {
  const E = en.map((c, r) => ({c, r})).filter(x => x.c); E.push({c: nuevo, r: -1});
  let best = null; const go = (i, used, v, a) => { if (i === E.length) { if (!best || v > best.v) best = {v, a}; return; }
    for (let r = 0; r < 5; r++) if (!used.includes(r) && !(E[i].r >= 0 && E[i].r !== r && fijos.includes(E[i].c))) go(i + 1, [...used, r], v + Math.log(share(E[i].c, r) + .01) + (E[i].r === r ? .9 : 0), [...a, r]); };
  go(0, [], 0, []); const out = ['', '', '', '', '']; best.a.forEach((r, i) => out[r] = E[i].c); return out;
}
return {cambios, consejos, deAntes, perfil, puntuar, repartir}; })();
/*» opcionales.js */
$m.opcionales = (() => { // Objetos opcionales de una partida: qué comprar si algo del rival se complica, y en lugar de qué. Lógica pura.
// Solo propone objetos que ese campeón ya compra en partidas reales; aquí se decide cuál sirve contra estos cinco y por qué.
const {choca} = $m.builds;
const {pide} = $m.adaptar;
const SOPORTE = 'Leona|Nautilus|Alistar|Braum|Rell|Taric|Thresh|Blitzcrank|Rakan|Janna|Lulu|Milio|Soraka|Yuumi|Sona|Nami|Renata Glasc|Bard|Tahm Kench'.split('|');
const AGUANTA = [3157, 3026, 6673, 3053, 3156], PORVIDA = [3153, 6653, 3302];
const une = (l, c) => l.length > 1 ? l.slice(0, -1).join(', ') + (c === 'o' ? (/^h?o/i.test(l.at(-1)) ? ' u ' : ' o ') : /^h?i(?!e)/i.test(l.at(-1)) ? ' e ' : ' y ') + l.at(-1) : l[0] || '';

/* lo mismo, desde lo que ya leyó la página: o = opciones del campeón, x = lo elegido, z = la compra armada */
function deBuild(O, o, x, z, p, tope = 3) {
  const fin = [...z.ruta]; fin.splice(1, 0, z.bota?.[0] || z.botas || 0);
  return opcionales({O, la: [...(o.lo || o.la), ...(x.i4 || []), ...(x.i5 || []), ...(x.i6 || [])].filter(Boolean).map(y => [[y[0]].flat()[0], y[1], y[2]]), bo: o.bo, fin: fin.filter(Boolean), p, af: x.af}, tope);
}
/* q = {O: objetos, la: [[id, partidas, ganadas]], bo: botas, fin: la compra final, p: perfil del rival, af: cuánto pega con la build} */
function opcionales({O, la, bo, fin, p, af}, tope = 3) {
  const tag = (i, t) => !!O[i]?.[2].includes(t), M = new Map(), hay = p.n > 0, dos = l => l.slice(0, 2), v = (l, uno, mas) => l.length > 1 ? mas : uno;
  for (const [i, n, w] of la) if (O[i] && O[i][1] >= 2000 && !tag(i, 'b') && i !== 3041 && !fin.includes(i) && n >= 30 && !(M.get(i)?.[1] >= n)) M.set(i, [i, n, w]);
  // ni objetos de mago para quien no lleva ninguno, ni de ataque para quien no pega con ataques
  const lleva = t => fin.some(i => tag(i, t)), magia = lleva('h'), ataque = lleva('f') || lleva('c'); for (const i of [...M.keys()]) if (tag(i, 'h') && !magia || !tag(i, 'h') && (tag(i, 'f') || tag(i, 'c')) && !ataque) M.delete(i);
  const max = Math.max(...[...M.values()].map(x => x[1]), 1);
  // quién pega de verdad: el soporte y quien mezcla los dos tipos solo cuentan si no hay otro
  const pega = l => { const q = l.filter(c => c !== p.sop && !SOPORTE.includes(c)), r = q.filter(c => !(p.fis.includes(c) && p.mag.includes(c))); const d = (r.length ? r : q), s = d.filter(c => !p.frente.includes(c)); return s.length ? s : d; };
  const mag = pega(p.mag), fis = pega(p.fis), cura = [...new Set([...(p.curaMucho || []), ...p.cura])], asalto = [...new Set([...p.salto, ...(p.explota || [])])].filter(c => c !== p.sop && !SOPORTE.includes(c)), S = [];
  const si = (k, peso, t, f, c = []) => S.push({k, peso, t, f, c});
  if (!hay || mag.length) si('mag', hay ? mag.length + (fin.some(i => tag(i, 'm')) ? 0 : 1.5) : 3, hay ? `Si ${une(dos(mag), 'o')} ${v(mag, 'va', 'van')} ganando` : 'Si pegan mágico', i => tag(i, 'm'), mag);
  if (!hay || fis.length) si('fis', hay ? fis.length + (fin.some(i => tag(i, 'a')) ? 0 : 1.5) : 2.9, hay ? `Si ${une(dos(fis), 'o')} ${v(fis, 'va', 'van')} ganando` : 'Si pegan físico', i => tag(i, 'a'), fis);
  if ((!hay || cura.length) && !fin.some(i => tag(i, 'g'))) si('cur', hay ? 2.6 + cura.length * .4 : 2.8, hay ? `Si ${une(dos(cura))} se ${v(cura, 'cura', 'curan')} mucho` : 'Si se curan mucho', i => tag(i, 'g'), cura);
  if (!hay || p.frente.length > 1) si('tan', hay ? p.frente.length - .1 : 2.7, hay ? `Si ${une(dos(p.frente))} aguantan demasiado` : 'Contra tanques', i => tag(i, 'p') || i === 3135 || i === 3137 || PORVIDA.includes(i), p.frente);
  if (asalto.length) si('sal', 1.4 + asalto.length * .3, `Si ${une(dos(asalto), 'o')} te ${v(asalto, 'salta', 'saltan')} encima`, i => AGUANTA.includes(i), asalto);
  if ((p.escudo || []).length > 1) si('esc', 1.8, `Si los escudos de ${une(dos(p.escudo))} estorban`, i => i === 6695, p.escudo);
  const r = [], ya = new Set(), botas = fin.find(i => tag(i, 'b')), puede = i => i !== botas && (bo || []).find(x => x[0][0] === i && x[1] >= 20);
  // las botas: tenacidad contra mucho control, armadura contra muchos básicos
  const b = botas && hay && ((p.control || []).length > 2 && puede(3111) ? [3111, `Si el control de ${une(dos(p.control))} no te deja jugar`, p.control.length * .75, p.control] : (p.basicos || []).length > 1 && puede(3047) ? [3047, `Si ${une(dos(p.basicos))} te pegan mucho`, p.basicos.length * .75, p.basicos] : null);
  if (b) { const x = puede(b[0]); r.push({k: 'bot', t: b[1], i: b[0], por: botas, n: x[1], w: x[2], peso: b[2], mas: [], c: b[3]}); }
  for (const s of S.sort((a, c) => c.peso - a.peso)) {
    const nota = ([i, n, w]) => ((w + 40) / (n + 80) - .5) * 5 + Math.log10(n / max) * .35 + (af ? af(i) : 0) + (hay ? pide(i, (j, t) => tag(j, t), p)[0] : 0);
    const l = [...M.values()].filter(x => s.f(x[0]) && !ya.has(x[0]) && !fin.some(j => choca(x[0], [j]) && s.f(j))).sort((a, c) => nota(c) - nota(a)); if (!l.length) continue;
    const [i, n, w] = l[0]; ya.add(i);
    // sale lo que no se puede tener junto; si no, de los últimos, el que menos hace falta
    const gr = fin.filter(j => !tag(j, 'b') && (O[j]?.[1] || 0) >= 1500), jun = gr.find(j => choca(i, [j])), tarde = gr.slice(Math.min(3, Math.max(1, gr.length - 2))), falta = j => (s.k === 'mag' && tag(j, 'm') || s.k === 'fis' && tag(j, 'a') ? 2 : 0) + (tag(j, 'g') && cura.length ? 1 : 0) + (hay ? pide(j, (q, t) => tag(q, t), p)[0] : 0) - gr.indexOf(j) * .03;
    r.push({k: s.k, t: s.t, i, por: jun || [...tarde].sort((a, c) => falta(a) - falta(c))[0] || 0, n, w, peso: s.peso, mas: l.slice(1, 3).map(x => x[0]), c: s.c});
  }
  // si hay pocos, la alternativa que mejor le va a este campeón con esta forma de armarlo
  if (r.length < 2) {
    const sirve = ([i, n, w]) => !ya.has(i) && n >= Math.max(60, max * .02) && w / n >= .5 && !fin.some(j => choca(i, [j])) && (!af || af(i) >= 0);
    const l = [...M.values()].filter(sirve).map(x => [((x[2] + 40) / (x[1] + 80) - .5) * 5 + Math.log10(x[1] / max) * .35 + (af ? af(x[0]) : 0) + (hay ? pide(x[0], (j, t) => tag(j, t), p)[0] : 0), x]).sort((a, c) => c[0] - a[0]).map(x => x[1]);
    for (const [i, n, w] of l.slice(0, 2 - r.length)) r.push({k: 'otra', t: 'Otra opción que le funciona', i, por: fin.filter(j => !tag(j, 'b') && (O[j]?.[1] || 0) >= 1500).at(-1) || 0, n, w, peso: 0, mas: []});
  }
  return r.sort((a, c) => c.peso - a.peso).slice(0, tope);
}
return {deBuild, opcionales}; })();
/*» soporte.js */
$m.soporte = (() => { // La mejora del objeto de soporte: cuál de las cinco conviene y por qué. Lógica pura.
// Manda lo que ese campeón compra y gana en partidas reales; lo que pasa en la partida solo decide entre las que van parejas.
const {ordenar} = $m.confianza;
const {AMENAZAS} = $m.adaptar;
const INICIAL = 3865, LISTO = 3867, CAMINO = [3865, 3866], MEJORAS = [3869, 3870, 3871, 3876, 3877];
/* qué hace cada una, según LoL, y cuándo pensar en ella */
const HACE = {3869: 'recibes menos daño al entrar', 3870: 'tus curaciones y escudos protegen y hacen pegar más', 3871: 'tus habilidades hacen más daño', 3876: 'al frenar a alguien, corren más tú y un aliado', 3877: 'a quien golpeas le duele más todo'};
const CUANDO = {3869: 'Si te enfocan al entrar', 3870: 'Si tu equipo pega con básicos', 3871: 'Si falta daño', 3876: 'Para alcanzar o escapar', 3877: 'Contra quienes aguantan mucho'};
const CUIDA = 'Janna|Karma|Lulu|Milio|Nami|Renata Glasc|Seraphine|Sona|Soraka|Yuumi|Taric|Ivern|Lux|Senna'.split('|');
const une = l => l.length > 1 ? l.slice(0, -1).join(', ') + (/^h?i(?!e)/i.test(l.at(-1)) ? ' e ' : ' y ') + l.at(-1) : l[0] || '', pl = (l, a, b) => l.length > 1 ? b : a;
/* sin partidas leídas: por lo que es el campeón. T = los grupos de campeones */
const porTipo = (c, T) => CUIDA.includes(c) && c !== 'Lux' && c !== 'Senna' ? [3870, 3876] : T.FRONT.includes(c) ? [3869, 3876] : T.phys(c) ? [3877, 3869] : [3871, 3876];
/* puntos que suma la partida a cada una, con su motivo. nos = tus aliados [{c, k, d}], riv = [{c, k, d}], va(p) = va fuerte */
function pesos({c, nos, riv, T, va}) {
  const W = {}, si = (i, v, t) => { if (!W[i]) W[i] = [0, '']; W[i][0] += v; if (!W[i][1]) W[i][1] = t; };
  const entran = riv.filter(p => T.DIVE.includes(p.c) || AMENAZAS.explota.includes(p.c)).sort((a, b) => va(b) - va(a)), duros = riv.filter(p => T.FRONT.includes(p.c)), n = l => une(l.slice(0, 2).map(p => p.c));
  const pegan = nos.filter(p => p.c !== c && AMENAZAS.basicos.includes(p.c)).sort((a, b) => va(b) - va(a)), bien = pegan.filter(va), fe = entran.filter(va);
  if (fe.length || entran.length > 1) { const l = fe.length ? fe : entran; si(3869, .5 * entran.length + fe.length, 'aguantas mejor contra ' + n(l)); si(3876, .3 * entran.length + .5 * fe.length, 'ayuda a escapar de ' + n(l)); }
  if (pegan.length && CUIDA.includes(c)) si(3870, .6 * pegan.length + bien.length, 'protege a ' + n(bien.length ? bien : pegan) + ' y hace que ' + pl(bien.length ? bien : pegan, 'pegue', 'peguen') + ' más');
  if (duros.length > 1) si(3877, .8 * duros.length, n(duros) + ' ' + 'reciben más daño de tu equipo');
  if (nos.length > 3 && nos.filter(p => T.mag(p.c)).length < 2 && T.mag(c)) si(3871, 1.2, 'tu equipo casi no tiene daño mágico');
  return W;
}
/* d = {la: [[id, partidas, ganadas]], c: tu campeón, nos, riv, T, va(p)}. Devuelve hasta dos: {i, pc: % de victorias o 0, n, por} */
function mejoras(d) {
  const l = (d.la || []).filter(y => MEJORAS.includes(+y[0])).map(y => [+y[0], y[1], y[2]]), tot = l.reduce((a, y) => a + y[1], 0), va = d.va || (() => false), W = pesos({...d, nos: d.nos || [], riv: d.riv || [], va}), b = i => Math.min(2.5, W[i]?.[0] || 0);
  const r = tot < 60 ? porTipo(d.c, d.T).map(i => [i, 0, 0]).sort((x, y) => b(y[0]) - b(x[0]) > 1 ? 1 : 0) : (() => { const max = Math.max(...l.map(y => y[1])), min = Math.max(30, max * .1); return ordenar(l.filter(y => y[1] >= min), y => y[1], y => y[2], min, y => b(y[0])); })();
  return r.slice(0, 2).map(([i, n, w]) => ({i, n, pc: n >= 100 ? Math.round(w / n * 100) : 0, por: W[i]?.[1] || HACE[i], hay: !!W[i]}));
}
/* en qué punto va: 'va' (todavía no se puede), 'ya' (se cambia gratis en la tienda), 'fin' (ya la eligió) o '' (no lleva objeto de soporte) */
const punto = it => { const t = i => it.some(y => +y[0] === i); return MEJORAS.some(t) ? 'fin' : t(LISTO) ? 'ya' : CAMINO.some(t) ? 'va' : ''; };
/* el que lleva y ya da centinelas */
const conCentinelas = it => it.map(y => +y[0]).find(i => i === 3866 || i === LISTO || MEJORAS.includes(i)) || 0;
/* lo que se compra al empezar: OP.GG no cuenta el objeto de soporte */
const inicioS = (l, r) => r === 4 && l && !l.some(i => i === INICIAL) ? [INICIAL, ...l] : l;
return {CAMINO, CUANDO, HACE, INICIAL, LISTO, MEJORAS, conCentinelas, inicioS, mejoras, punto}; })();
/*» roles.js */
$m.roles = (() => { // Qué mejorar en cada línea: lo que de verdad cambia al subir de rango, comparado con la persona, su rival y su rango. Lógica pura.
// Medido en 1.421 clasificatorias de LAN de 15 minutos o más (más de 100 por rango, de Hierro a Gran Maestro), según OP.GG, 24 de diciembre de 2026.
const MUESTRA = '1.421 clasificatorias de LAN', RAN = ['IRON', 'BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'EMERALD', 'DIAMOND', 'MASTER', 'GRANDMASTER'];
/* promedios de Hierro a Gran Maestro y Retador. cs: CS por minuto; mu: muertes, wa: centinelas puestos y cw: de control, cada 30 minutos; kp: % de las bajas del equipo; pd: % del daño del equipo */
const NOR = [
  {cs: [5.4, 5.5, 5.9, 6.2, 6.6, 6.6, 7.0, 7.1, 7.3], mu: [6.6, 6.5, 6.7, 6.8, 6.2, 6.6, 6.2, 6.1, 5.4], cw: [.2, .5, .7, .7, .7, 1.0, 1.0, 1.0, 1.2], wa: [8.5, 9.8, 9.8, 9.9, 10.0, 10.2, 10.0, 10.2, 10.8]},
  {cs: [5.5, 5.8, 6.2, 6.1, 6.4, 6.6, 6.8, 7.2, 7.3], kp: [43.5, 43.3, 48.1, 47.3, 48.4, 48.0, 52.7, 53.3, 55.7], mu: [7.1, 6.6, 6.5, 7.0, 6.4, 6.4, 6.0, 5.8, 5.5], cw: [.6, .5, 1.4, 1.3, 1.7, 1.9, 2.3, 2.3, 2.6], wa: [8.4, 8.4, 8.2, 8.0, 7.1, 5.9, 6.4, 6.0, 5.8]},
  {cs: [4.9, 5.4, 5.7, 5.9, 6.2, 6.8, 6.8, 7.2, 7.3], mu: [7.0, 7.1, 6.8, 7.2, 6.7, 6.4, 6.2, 5.9, 5.9], kp: [43.6, 42.8, 45.3, 42.2, 43.3, 42.6, 44.5, 46.0, 48.5], cw: [.4, .6, .7, 1.0, 1.1, 1.2, 1.4, 1.4, 1.4], wa: [9.5, 10.1, 10.8, 10.7, 10.7, 10.3, 11.0, 10.4, 10.0]},
  {cs: [5.1, 5.6, 6.0, 6.4, 6.8, 7.2, 7.3, 7.8, 8.0], pd: [20.7, 21.3, 21.4, 22.9, 23.1, 23.9, 24.5, 24.5, 24.5], mu: [7.1, 7.3, 6.8, 7.2, 7.2, 6.8, 6.5, 6.4, 6.1], kp: [44.5, 45.1, 46.3, 47.5, 47.8, 49.4, 49.3, 49.9, 50.6], cw: [.5, .6, .9, .9, .9, 1.0, 1.0, 1.1, 1.3], wa: [9.1, 9.4, 10.0, 10.3, 10.4, 9.9, 9.7, 9.8, 10.2]},
  {wa: [21.8, 22.5, 25.3, 26.8, 27.7, 30.9, 33.7, 35.2, 38.0], cw: [3.2, 3.6, 4.8, 5.8, 6.6, 7.4, 9.2, 9.9, 11.3], kp: [45.8, 48.0, 50.3, 51.0, 52.3, 55.0, 56.8, 57.6, 59.2], mu: [6.9, 7.1, 6.7, 7.3, 7.1, 6.5, 6.8, 6.2, 6.0]}
];
/* cuánto manda cada número en cada línea, según lo que cambia entre rangos y entre ganar y perder. 0 = se enseña pero no se juzga: en jungla el amuleto se cambia por el lente */
const PESO = [{cs: 1, mu: .9, cw: .5, wa: .3}, {cs: 1, kp: .8, mu: .9, cw: .8, wa: 0}, {cs: 1, mu: .9, kp: .5, cw: .45, wa: .25}, {cs: 1.1, pd: .7, mu: .9, kp: .5, cw: .35, wa: .2}, {wa: 1.1, cw: 1, kp: .9, mu: .8}];
/* diferencia desde la que importa. En soporte la visión se cuenta en otra escala */
const UMB = {cs: .4, mu: .8, kp: 4, pd: 2, wa: 1.5, cw: .7}, umb = (k, r) => r === 4 && k === 'wa' ? 4 : r === 4 && k === 'cw' ? 1.5 : UMB[k];
const NOM = {cs: 'CS por minuto', mu: 'Muertes', kp: 'Participación en bajas', pd: 'Tu parte del daño', wa: 'Centinelas puestos', cw: 'Centinelas de control'}, UNI = {kp: '%', pd: '%'};
/* los textos llevan «[tuyo|de otra persona]», como en mejorar.js */
const FALTA = {cs: '[Te|Le] falta farmear', mu: 'Muere[s|] de más', kp: 'Llega[s|] a pocas peleas', pd: 'Hace[s|] poco daño para la línea', wa: 'Pone[s|] pocos centinelas', cw: 'Compra[s|] pocos centinelas de control'};
const BIEN = {cs: 'el farmeo', mu: 'morir poco', kp: 'estar en las peleas', pd: 'el daño', wa: 'los centinelas', cw: 'los centinelas de control'};
const QUE = [
  {cs: 'Empuja la oleada antes de volver a base y no la sueltes por una pelea que no ganas: en top, el farmeo pesa más que ir a todas las peleas.', mu: 'Si avanzas sin ver al jungla rival, quien pierde eres tú. Pon visión en el río y quédate de tu lado hasta verlo.', cw: 'Compra uno en cada vuelta a base y ponlo en el río: así ves venir al jungla rival.', wa: 'Usa el amuleto cada vez que se carga: con dos guardados ya estás perdiendo uno.'},
  {cs: 'Entre un gank y otro, limpia siempre el campamento más cercano. Si nadie pelea, estás limpiando.', kp: 'Al terminar cada campamento mira el mapa: si una línea puede pelear, ve hacia allá antes de que empiece.', mu: 'No entres a su jungla ni a un gank sin saber dónde está el otro jungla. Una muerte tuya les regala el objetivo.', cw: 'Compra uno en cada vuelta a base y ponlo en el próximo objetivo.', wa: ''},
  {cs: 'Empuja tu oleada antes de moverte. Después del minuto 15, toma la de mid y la oleada lateral más cercana.', mu: 'Juega del lado donde tienes visión. Si falta el jungla rival, retrocede a tu torre.', kp: 'Con la oleada empujada, camina hacia el río y llega antes que el mid rival.', cw: 'Compra uno al volver a base y ponlo en una entrada del río.', wa: 'Usa el amuleto cada vez que se carga, de un lado y del otro de tu línea.'},
  {cs: 'Es lo que más separa a los rangos en ADC. Después de la línea, si nadie pelea, ve a la oleada más cercana con tu equipo a la vista.', pd: 'Pega desde que empieza la pelea a quien tengas más cerca. Esperar el blanco perfecto es daño que no haces.', mu: 'Deja que otra persona vaya al frente y nunca empujes a solas una línea lateral sin ver a tres rivales.', kp: 'Cuando caiga la primera torre de bot, muévete a mid con tu equipo.', cw: 'Compra uno cuando te sobren 75 de oro: ayuda a que tu soporte no cuide solo la línea.', wa: 'Usa el amuleto cada vez que se carga, sobre todo antes del dragón.'},
  {wa: 'Vacía tu objeto de soporte antes de volver a base y deja la visión un minuto antes de cada objetivo.', cw: 'Ten siempre uno puesto y otro en la bolsa. Al volver a base, lo primero es reponerlo.', kp: 'Con tu ADC a salvo en la torre o en base, acompaña a tu jungla o a tu mid.', mu: 'No vayas a solas a poner visión si faltan rivales en el mapa: camina con tu jungla.'}
];
const KR = t => { const k = String(t || '').split(' ')[0].toUpperCase(); return k === 'CHALLENGER' ? 'GRANDMASTER' : k; };
const dano = o => { const t = l => l.reduce((a, y) => a + (y.dm || 0), 0); return [o.nos, o.riv].map((e, i) => { const y = i ? o.e : o.y, s = t(e.p); return y && s ? y.dm / s * 100 : NaN; }); };
const SACA = {cs: o => [o.y.cs, o.e?.cs], mu: o => [o.y.d, o.e?.d], wa: o => [o.y.wa, o.e?.wa], cw: o => [o.y.cw, o.e?.cw], kp: o => [o.y.kp, o.e?.kp], pd: dano};
/* O = sus partidas (resumen.js suyas); r = la línea; rango: «Emerald 4» o vacío. Con menos de cinco partidas en esa línea no se juzga: queda la guía de su rango */
function rol(O, r, rango) {
  const g = O.filter(o => o.y.r === r && o.m >= 15), n = g.length, i = RAN.indexOf(KR(rango)), hay = n >= 5, U = n ? Math.max(1, Math.sqrt(10 / n)) : 1;
  const L = Object.keys(PESO[r]).map(k => {
    const s = k === 'mu' ? -1 : 1, f = q => { const v = g.map(o => [SACA[k](o)[q], o.m]).filter(x => Number.isFinite(x[0])); if (v.length < 5) return null; return k === 'kp' || k === 'pd' ? v.reduce((a, x) => a + x[0], 0) / v.length : v.reduce((a, x) => a + x[0], 0) / v.reduce((a, x) => a + x[1], 0) * (k === 'cs' ? 1 : 30); };
    const yo = f(0), el = f(1), T = NOR[r][k], nor = i < 0 ? null : T[i], base = nor ?? el, u = umb(k, r) * U, falta = yo === null || base === null ? 0 : (base - yo) * s, p = PESO[r][k];
    /* el próximo rango en el que ya se nota la diferencia con lo suyo; si está por debajo de lo normal, con lo de su rango */
    const de = i < 0 ? 0 : yo !== null && (yo - T[i]) * s > 0 ? yo : T[i], j = i < 0 ? -1 : T.findIndex((v, q) => q > i && (v - de) * s >= umb(k, r) * .5);
    return {k, yo, el, nor, v: yo === null || !p ? 0 : falta >= u ? -1 : falta <= -u ? 1 : 0, pesa: falta / u * p, meta: j < 0 ? null : {r: RAN[j], v: T[j]}, sube: (T[8] - T[0]) * s / umb(k, r) * p};
  });
  const peor = L.filter(x => x.v < 0).sort((a, b) => b.pesa - a.pesa)[0] || null, bien = L.filter(x => x.v > 0).sort((a, b) => a.pesa - b.pesa), clave = [...L].sort((a, b) => b.sube - a.sube)[0];
  /* sin nada por debajo, toca lo que falta para el rango que sigue */
  const sigue = peor ? null : L.filter(x => x.meta && PESO[r][x.k] >= .45 && x.yo !== null).sort((a, b) => PESO[r][b.k] - PESO[r][a.k])[0] || null;
  return {n, r, hay, k: i < 0 ? null : RAN[i], L, peor, sigue, clave, t: !hay ? '' : peor ? FALTA[peor.k] : bien[0] ? 'Lo mejor en esta línea: ' + BIEN[bien[0].k] : 'Va[s|] parejo en todo'};
}
return {MUESTRA, NOM, NOR, QUE, RAN, UNI, rol}; })();
/*» mision.js */
$m.mision = (() => { // La misión de cada línea: cuánto lleva cada quien de tu equipo. Lógica pura.
// LoL no entrega ese número: se calcula con sus reglas (súbditos, bajas, torres, objetivos y tiempo) y lo que se ve en la tabla. Solo tu equipo: del rival no se calcula nada.
// Medido con 71 partidas de la 16.24 (142 jugadores por línea): el momento de completarla falla 0,9 minutos de media en top, 1,2 en mid y 0,7 en ADC. En la jungla coincide con cuándo desaparece la mascota.
const {INICIAL} = $m.soporte;
/* tot = puntos para completarla; cs, ba = por súbdito y por baja o asistencia; s = por segundo desde 1:05, ya con el tiempo que se pasa fuera de la línea */
const REG = [{tot: 1200, cs: 2, ba: 15, s: 1.35, ln: 'L'}, {tot: 35}, {tot: 1350, cs: 2, ba: 25, s: 1.3, ln: 'C'}, {tot: 1350, cs: 3, ba: 15, s: 1.3, ln: 'R'}];
const PREMIO = ['600 de experiencia y tu nivel máximo sube a 20', 'tu mascota crece del todo y mejora tu Castigo', 'puedes mejorar tus botas una vez más', '300 de oro y tus botas pasan a su propia casilla', 'tu mejora de soporte es gratis y el centinela de control baja a 40 de oro'];
const COMO = ['Súbditos, placas y torre de tu línea. Lejos de ella avanza más lento.', 'Cada campamento y cada objetivo suman.', 'Súbditos y bajas. Lejos de tu línea avanza más lento.', 'Súbditos y torre de tu línea. Lejos de ella avanza más lento.', 'Golpea a campeones y torres, o remata súbditos con tu objeto.'];
const MASCOTA = [1101, 1102, 1103, 1105, 1106, 1107], BOTA3 = [3168, 3170, 3171, 3173, 3174, 3175, 3176], EPICO = /^(Dragon|Baron|Herald|Horde)Kill$/;
const puntos = (p, r, t, ev) => {
  const q = REG[r], es = n => p.n === n || p.n + '#' + p.t === n, mio = ev.filter(e => es(e.k) || (e.as || []).some(es)), ep = mio.filter(e => EPICO.test(e.n)).length, cs = p.ce ?? p.cs ?? 0;
  // jungla: un bocado por campamento (4 CS) y por objetivo, y uno guardado cada minuto que se gasta con el siguiente campamento
  if (r === 1) return cs / 4 + ep + Math.min(cs / 4, Math.max(0, t - 90) / 60);
  return cs * q.cs + ((p.k || 0) + (p.a || 0)) * q.ba + ep * 30 + mio.filter(e => e.n === 'TurretKilled' && new RegExp('T(1|2|Order|Chaos)_' + q.ln, 'i').test(e.q || '')).length * 50 + Math.max(0, t - 65) * q.s + 44 * Math.min(1, t / 720);
};
/* M = memoria de la partida; nos = tu equipo por línea; bota(i) = si ese objeto son botas. Cada quien: {r, c, yo, pc, si: confirmada por sus objetos, ya: por cálculo ya la tiene de sobra, mit: soporte, 1 o 2, falta: minutos que le quedan, lis: por cálculo, con margen, ya debería tenerla} */
function misiones(M, nos, x, bota = () => false) {
  const t = x.t || 0; if (M.t !== undefined && t < M.t - 5) for (const k in M) delete M[k]; M.t = t; M.si ??= {}; M.vio ??= {};
  return nos.filter(p => p.lin && p.r >= 0 && p.r < 5).map(p => {
    const k = p.r + p.c, it = (p.it || []).map(i => i[0]), o = {r: p.r, c: p.c, yo: !!p.yo, pc: 0, si: false, ya: false, mit: 0, falta: null, lis: false};
    if (p.r === 4) { const s = it.find(i => i >= INICIAL && i <= 3877 && i !== 3868); if (s > 3866) M.si[k] = 1; else o.mit = s ? s - INICIAL + 1 : 0; o.si = !!M.si[k]; o.pc = o.si ? 100 : o.mit ? o.mit * 50 - 25 : 0; return o; }
    const v = puntos(p, p.r, t, x.ev || []), q = v / REG[p.r].tot;
    if (p.r === 1) { if (it.some(i => MASCOTA.includes(i))) M.vio[k] = 1; else if (M.vio[k] || q > .8) M.si[k] = 1; }
    if (p.r === 2 && it.some(i => BOTA3.includes(i))) M.si[k] = 1;
    if (p.r === 3 && q > .8) { if (it.some(bota)) M.vio[k] = 1; else if (M.vio[k]) M.si[k] = 1; }
    o.si = !!M.si[k]; o.ya = !o.si && p.r !== 1 && q >= 1.3; o.lis = !o.si && q >= 1.1; o.pc = o.si || o.ya ? 100 : Math.min(97, Math.floor(q * 100));
    if (!o.si && !o.ya && t > 180) { const f = (1 - q) * (t - 65) / 60 / Math.max(.05, q); o.falta = f > 20 ? null : Math.max(0, f); }
    return o;
  });
}
return {COMO, PREMIO, misiones, puntos}; })();
/*» misaum.js */
$m.misaum = (() => { // Los aumentos de ARAM: Caos que traen misión: qué piden, qué dan y qué se puede marcar como hecho. LoL no da el avance: solo se marca lo que se ve en tus objetos y en tus bajas.
/* p: qué hacer. g: qué ganas. o: objetos que pide [id, nombre]. da: objeto del premio. n: niveles. b: bajas y asistencias. w: los números vienen de la wiki de LoL, porque el juego no los publica */
const MIS = {
  1152: {p: 'Junta 300 acumulaciones de Corazón de Acero. El número sale en el ícono del objeto.', g: 'tus acumulaciones se multiplican por 3', o: [[3084, 'Corazón de Acero']]},
  1154: {p: 'Participa en 18 bajas, matando o asistiendo.', g: 'la Espátula Dorada', da: 4403, b: 18, w: 1},
  1156: {p: 'Ten los dos objetos a la vez.', g: 'se unen en el Sombrero de Wooglet', o: [[3089, 'Sombrero Mortífero de Rabadon'], [3157, 'Reloj de Arena de Zhonya']], da: 8002},
  1343: {p: 'Completa la misión del calzado. LoL no publica qué pide: pasa el ratón sobre el aumento para verlo.', g: 'los Jarvan Primero en lugar de tus botas', da: 1111},
  1361: {p: 'Ten los dos objetos a la vez.', g: 'se unen en la Inmolación del Vacío', o: [[3068, 'Égida de Fuego Solar'], [6664, 'Resplandor Vacío']], da: 3069},
  2055: {p: 'Acierta a campeones con la habilidad que mejoraste. Entre más corto su enfriamiento, más aciertos pide.', g: 'un proyectil más por nivel, hasta 7', n: ['Con 10 s de enfriamiento: 5, 25, 70, 200, 400 y 800 aciertos'], w: 1},
  2100: {p: 'Acierta a campeones con la habilidad que mejoraste.', g: 'esa habilidad vuelve mucho más rápido', n: ['Nivel 1: 10 aciertos', 'Nivel 2: 20 más'], w: 1},
  2102: {p: 'Haz daño a campeones con la quemadura: quédate cerca de ellos.', g: 'una quemadura más grande y más fuerte', n: ['Nivel 1: 1.500 de daño', 'Nivel 2: 12.000 más', 'Nivel 3: 15.000 más'], w: 1},
  2103: {p: 'Acierta 15 habilidades a campeones desde lejos (600 de distancia o más).', g: 'cada acierto de lejos hace caer un meteorito', w: 1},
  2116: {p: 'Acierta 10 veces a campeones con la habilidad que mejoraste.', g: 'esa habilidad hace 30% más de daño', w: 1},
  2141: {p: 'Ten las tres hidras a la vez.', g: 'se unen en la Ultrahidra', o: [[3074, 'Hidra Voraz'], [6698, 'Hidra Profana'], [3748, 'Hidra Titánica']], da: 6668},
  3048: {p: 'Usa una habilidad y después ataca: la abeja tiene que rebotar en otro campeón.', g: '+30 de daño de ataque y un rebote más por nivel', n: ['Nivel 1: 10 rebotes', 'Nivel 2: 30 más', 'Nivel 3: 123 más'], w: 1},
};
/* en este modo un mismo objeto puede llevar un número delante: 223089 y 3089 son el mismo */
const base = i => i % 10000;
/* e: {i, b} lo elegido y las bajas que llevaba. it: lo que lleva encima. kda: bajas y asistencias de ahora */
function avance(e, it, kda) { const m = MIS[e.i]; if (!m) return null; const T = new Set((it || []).map(q => base(q[0]))), fin = !!m.da && T.has(m.da); return {m, fin, o: (m.o || []).map(([i, n]) => ({i, n, ya: fin || T.has(i)})), b: m.b && !fin ? Math.max(0, kda - (e.b || 0)) : null}; }
/* lo que se enseña: las misiones elegidas y las que se ofrecieron sin estar seguros de cuál se tomó, o hace menos de dos minutos por si hay que corregir */
function lista(L, t) { const si = [], dud = []; (L || []).forEach((e, r) => { if (MIS[e.i]) si.push({...e, r}); else if (!e.i || t - e.t < 120) for (const i of e.de) if (MIS[i]) dud.push({i, r}); }); return {si, dud}; }
return {MIS, avance, lista}; })();
/*» aumentos.js */
$m.aumentos = (() => { // La letra de cada aumento en ARAM: Caos, encima de las cartas que LoL ofrece. Lógica pura: qué cartas son, qué letra llevan con tu campeón y cuándo hay que mirar.
// La app (desde la 6.0) lee las palabras del centro de la pantalla; aquí se buscan los nombres. No se guarda nada y nunca se dice cuál elegir ni porcentajes.
const NIV = [3, 7, 11, 15];
const LET = ['S+', 'S', 'A', 'B', 'C', 'D'], CLA = ['SS', 'S', 'A', 'B', 'C', 'D', 'n'];
const limpio = t => String(t || '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
/* cuántas letras cambian de un texto a otro; deja de contar al pasar de «tope» */
function dista(a, b, tope) {
  if (Math.abs(a.length - b.length) > tope) return tope + 1; let f = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const g = [i]; let m = i; for (let j = 1; j <= b.length; j++) { g[j] = Math.min(f[j] + 1, g[j - 1] + 1, f[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); m = Math.min(m, g[j]); } if (m > tope) return tope + 1; f = g; }
  return f[b.length];
}
/* todos los nombres de cada aumento: primero el de la página (es el del LoL de Latinoamérica) y después los de otros idiomas, sin quitarle el suyo a nadie: «A tope» es uno aquí y otro en España */
function nombres(au, no = {}) { const M = new Map(), pon = (n, i) => { const k = limpio(n), l = M.get(k) || M.set(k, []).get(k); if (!l.includes(+i)) l.push(+i); }; for (const i in au) if (limpio(au[i][0]).length > 2) pon(au[i][0], i); const ya = new Set(M.keys()); for (const i in no) if (au[i]) for (const n of no[i]) { const k = limpio(n); if (k.length > 2 && !ya.has(k)) pon(n, i); } return M; }
function quien(t, N) {
  const k = limpio(t); if (k.length < 3) return null; if (N.has(k)) return {ids: N.get(k), d: 0};
  const tope = k.length < 6 ? 0 : k.length < 10 ? 1 : Math.floor(k.length * .18); let m = null, igual = false; if (!tope) return null;
  for (const [n, ids] of N) { const d = dista(k, n, tope); if (d > tope) continue; if (!m || d < m.d) { m = {ids, d}; igual = false; } else if (d === m.d) igual = true; } return igual ? null : m;
}
/* palabras [texto, x, y, ancho, alto] → trozos de renglón. Las tres cartas quedan a la misma altura, por eso un hueco grande separa una de otra */
function trozos(P) {
  const l = P.filter(w => w[3] > 0 && w[4] > 0).map(([t, x, y, w, h]) => ({t, x, y: y + h / 2, w, h})).sort((a, b) => a.y - b.y), F = [];
  for (const w of l) { const f = F.find(f => Math.abs(f.y - w.y) < Math.max(f.h, w.h) * .55); if (f) { f.l.push(w); f.h = Math.max(f.h, w.h); } else F.push({y: w.y, h: w.h, l: [w]}); }
  return F.flatMap(f => { const R = []; let r = null; for (const w of f.l.sort((a, b) => a.x - b.x)) { if (r && w.x - r.b < f.h * 1.3) { r.t += ' ' + w.t; r.b = w.x + w.w; } else R.push(r = {t: w.t, a: w.x, b: w.x + w.w, y: f.y, h: f.h}); } return R.map(q => ({t: q.t, x: (q.a + q.b) / 2, y: q.y, h: q.h})); });
}
/* las cartas a la vista: [{ids, x, y}] de izquierda a derecha. Hacen falta dos a la misma altura para creerlo: así una frase suelta nunca pone una letra */
function cartas(P, N, ancho) {
  const T = trozos(P || []), c = []; for (const a of T) { const q = quien(a.t, N); if (q) c.push({...q, x: a.x, y: a.y, h: a.h}); for (const b of T) if (b.y > a.y && b.y - a.y < a.h * 2.1 && Math.abs(b.x - a.x) < a.h * 2) { const z = quien(a.t + ' ' + b.t, N); if (z) c.push({...z, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, h: a.h, dos: 1}); } }
  let m = []; for (const a of c) { const g = []; for (const b of [...c].sort((p, q) => p.d - q.d)) if (Math.abs(b.y - a.y) < a.h * 1.7 && !g.some(q => Math.abs(q.x - b.x) < a.h * 5)) g.push(b); if (g.length > m.length) m = g; }
  if (m.length < 2 || m.length > 3) return []; m.sort((a, b) => a.x - b.x); const cx = ancho / 2, lejos = m.map(q => Math.abs(q.x - cx)), L = Math.max(...lejos);
  /* paso: de una carta a la siguiente. La del medio siempre va al centro de la pantalla */
  const paso = m.length === 3 ? (m[2].x - m[0].x) / 2 : Math.abs(lejos[0] - lejos[1]) < L * .3 ? (m[1].x - m[0].x) / 2 : m[1].x - m[0].x, y = m.reduce((a, q) => a + q.y, 0) / m.length;
  return paso > m[0].h * 5 && m.every(q => { const v = (q.x - cx) / paso; return Math.abs(v - Math.round(v)) < .2 && Math.abs(v) < 1.3; }) ? m.map(q => ({ids: q.ids, x: q.x, y, paso})) : [];
}
/* la letra con ese campeón. Hay aumentos con el mismo nombre y distinto tipo: vale el tipo de las otras dos cartas, porque LoL siempre ofrece las tres iguales */
function letras(C, ta, au) {
  const de = i => ta.findIndex(l => l.includes(i)), V = {}; for (const c of C) if (c.ids.length === 1) V[au[c.ids[0]][2]] = (V[au[c.ids[0]][2]] || 0) + 1; const r = +Object.entries(V).sort((a, b) => b[1] - a[1])[0]?.[0];
  return C.map(c => { const i = c.ids.find(i => au[i][2] === r && de(i) >= 0) ?? c.ids.find(i => de(i) >= 0) ?? c.ids[0], t = de(i); return {i, t: t < 0 ? 6 : t, x: c.x, y: c.y, paso: c.paso}; });
}
/* cuándo mirar. E: memoria de la partida. LoL abre las cartas en los niveles 3, 7, 11 y 15, pero solo al empezar, con la persona muerta o recién vuelta a la base */
function toca(E, x, yo) {
  if (!yo || x.t < (E.t ?? 0) - 5) { for (const k in E) delete E[k]; if (!yo) return false; } E.t = x.t; if (yo.mu) E.mu = x.t;
  if (E.van === undefined) { E.van = 0; if (x.t > 200) E.van = Math.max(0, NIV.filter(n => n <= yo.nv).length - 1); }
  const falta = NIV.filter(n => n <= yo.nv).length > E.van; return !!E.vio || E.fue !== undefined && x.t - E.fue < 10 || falta && (x.t < 150 || yo.mu || E.mu !== undefined && x.t - E.mu < 25);
}
const pasa = (E, a) => { E.van++; E.ult = a; E.fue = E.t; };
/* lo que se leyó: al irse las cartas, o al cambiar las tres de golpe, ya se eligió una */
function anota(E, C) {
  const k = C.map(c => c.ids.join()), a = E.vio;
  /* volvieron las mismas: no se había elegido, solo las tapó la tienda o el marcador */
  if (C.length && !a && E.ult && E.t - E.fue < 10 && k.filter(i => E.ult.includes(i)).length > 1) { E.van--; E.ult = null; delete E.fue; }
  if (C.length) { E.nada = 0; if (a && C.length > 2 && a.length > 2 && !k.some(i => a.includes(i))) pasa(E, a); E.vio = C.length > 2 || !a ? k : a; return true; }
  if (a && ++E.nada >= 2) { E.vio = null; E.nada = 0; pasa(E, a); } return !!E.vio;
}
/* LoL no dice cuál se eligió: se toma la carta donde estaba el ratón cuando se fueron. m: [x, y] en la misma medida que las cartas */
const carta = (L, m) => !L || !m ? -1 : L.findIndex(a => Math.abs(m[0] - a.x) < a.paso * .47 && m[1] > a.y - a.paso * .9 && m[1] < a.y + a.paso * 1.1);
/* igual que anota, y además lleva en E.el lo elegido: {i: aumento o 0 si no se sabe, de: los tres ofrecidos, b: bajas y asistencias de ese momento, t} */
function sigue(E, C, L, m, b) {
  const v = E.van, ant = E.lis, r = anota(E, C); E.el ??= []; if (E.van < v) E.el.pop();
  else if (E.van > v && ant) { let q = C.length ? -1 : carta(ant, E.pm); if (q < 0) q = carta(ant, E.um); E.el.push({i: q < 0 ? 0 : ant[q].i, de: ant.map(a => a.i), b, t: E.t}); }
  if (C.length) { E.lis = L; E.um = m; } else if (E.nada === 1) E.pm = m; return r;
}
return {CLA, LET, NIV, anota, carta, cartas, letras, limpio, nombres, sigue, toca, trozos}; })();
/*» aram.js */
$m.aram = (() => { // ARAM y ARAM: Caos en Builds: la lista de campeones con su tier y, en Caos, los aumentos y objetos que lee herramientas/leer-caos.mjs cada día.
const {leerVivo} = $m.partidas;
const LETRA = ['S+', 'S', 'A', 'B', 'C', 'D'], letra = t => LETRA[Math.max(0, Math.min(5, t ?? 5))];
const viaje = {}, hecho = {};
const caos = () => viaje.datos ||= leerVivo('caos.json', j => Object.keys(j?.c || {}).length > 100 && !!j.au && !!j.c['14']?.ta).catch(e => { viaje.datos = null; throw e; });
/* la lista de ARAM de OP.GG, al momento: tier, puesto, victorias, uso y partidas de cada campeón */
function listaAram(j) {
  return Object.fromEntries(j.data.filter(x => x.average_stats?.play).map(({id, average_stats: a}) => [id, {t: letra(a.tier), n: a.rank, w: a.win_rate * 100, p: a.pick_rate * 100, j: a.play, d: a.tier_data?.rank_prev_patch ? a.tier_data.rank_prev_patch - a.rank : 0}]));
}
async function leer(m) {
  if (m === 'caos') { const j = await caos(); return {ch: Object.fromEntries(Object.entries(j.c).map(([i, x]) => [i, {...x, t: letra(x.t)}])), au: j.au, no: j.no || {}, obj: j.obj || {}, at: j.at, p: j.p}; }
  const [r, k] = await Promise.all([fetch('https://lol-api-champion.op.gg/api/global/champions/aram?tier=all', {signal: AbortSignal.timeout(12000), referrerPolicy: 'no-referrer', credentials: 'omit'}), caos().catch(() => null)]);
  if (!r.ok) throw Error(r.status); const ch = listaAram(await r.json()); if (Object.keys(ch).length < 100) throw Error('incompleto');
  return {ch, au: {}, obj: k?.obj || {}, at: Date.now()};
}
/* undefined: en camino («al» avisa); false: no se pudo */
function modo(m, al) {
  if (m in hecho) return hecho[m];
  viaje[m] ||= leer(m).then(v => hecho[m] = v, () => hecho[m] = false).then(() => { viaje[m] = null; }); viaje[m].then(al); return undefined;
}
const otraVez = m => { delete hecho[m]; };
const RAREZA = {1: 'Plata', 4: 'Oro', 8: 'Prismático'};
return {RAREZA, listaAram, modo, otraVez}; })();
/*» envivo.js */
$m.envivo = (() => { // La partida que se está jugando: convierte lo que da el juego en esta PC en equipos, oro, objetivos y etiquetas. Lógica pura, sin pantalla.
const {ALL, FRONT, INIT, HOOK, DIVE, STILL, phys, mag} = $m.campeones;
const {objeto} = $m.partidas;
const {perfil, repartir} = $m.recomendar;
const {reparto} = $m.adaptar;
const TG = {FRONT, INIT, HOOK, DIVE, STILL, phys, mag};
const POS = {TOP: 0, JUNGLE: 1, MIDDLE: 2, BOTTOM: 3, UTILITY: 4};
const plano = t => String(t || '').toLowerCase().replace(/[^a-z0-9]/g, '');
let NOM = null;
/* el juego da el nombre interno del campeón (game_character_displayname_LeeSin); pas = las pasivas de builds.json, que lo traen */
function campeon(bruto, visible, pas) {
  if (!NOM && pas) { NOM = {}; for (const c of ALL) { NOM[plano(c)] = c; if (pas[c]) NOM[plano(pas[c][2])] = c; } }
  const m = NOM || Object.fromEntries(ALL.map(c => [plano(c), c]));
  return m[plano(String(bruto || '').split('_').pop())] || m[plano(visible)] || visible || '';
}

/* ---------- equipos ---------- */
/* x = lo que manda la app; B = builds.json. Devuelve los dos equipos ordenados por línea, con el tuyo primero */
/* LoL dice el campeón del disfraz: con Neeko aparece otro por un rato. El campeón de cada persona no cambia en la partida, así que vale el que más tiempo ha tenido.
   Q = memoria de la partida, x = lo que manda la app. Devuelve los diez, cada quien con el suyo */
function quienes(Q, x) {
  const t = x.t || 0; if (Q.t !== undefined && t < Q.t - 5) for (const k in Q) delete Q[k]; Q.t = t; Q.de ??= {};
  return (x.j || []).map(p => { const V = Q.de[p.n ? p.n + '#' + p.t : p.eq + p.pos] ??= {}, v = V[p.raw || p.c] ??= {n: 0, c: p.c, raw: p.raw}; v.n++; const m = Object.values(V).reduce((a, b) => b.n > a.n ? b : a); return m.raw === p.raw && m.c === p.c ? p : {...p, c: m.c, raw: m.raw}; });
}
function ordenar(x, B, share = () => 0) {
  const grieta = x.mapa === 11 || x.modo === 'CLASSIC', j = (x.j || []).map((p, i) => ({...p, i, c: campeon(p.raw, p.c, B?.pas), r: POS[p.pos] ?? -1, id: p.t ? p.n + '#' + p.t : '', yo: !!x.yo && (p.n + '#' + p.t === x.yo || p.n === x.yo), oro: valor(p.it, B?.obj)}));
  const yo = j.find(p => p.yo), mio = yo?.eq || 'ORDER', lado = eq => {
    const l = j.filter(p => p.eq === eq); if (!grieta) return l.map((p, i) => ({...p, r: i, lin: false}));
    // sin líneas del juego (partidas personalizadas), cada quien va a la suya más probable
    if (l.length <= 5 && new Set(l.map(p => p.r)).size !== l.length || l.some(p => p.r < 0)) { let a = ['', '', '', '', '']; for (const p of l.slice(0, 5)) a = repartir(a, p.c, share); l.forEach(p => { p.r = a.indexOf(p.c); }); }
    return l.sort((a, b) => a.r - b.r).map(p => ({...p, lin: true}));
  };
  const nos = lado(mio), riv = lado(mio === 'ORDER' ? 'CHAOS' : 'ORDER');
  return {grieta, clasica: normal(x) && grieta, azul: mio === 'ORDER', nos, riv, yo: nos.find(p => p.yo) || null, t: x.t || 0};
}
/* la Grieta de siempre; la Herramienta de práctica tiene los mismos tiempos */
const normal = x => x.modo === 'CLASSIC' || x.modo === 'PRACTICETOOL' && x.mapa === 11;
/* lo que cuestan los objetos que lleva encima: es lo único del oro que el juego enseña de los diez */
const valor = (it, O) => (it || []).reduce((a, [i, n]) => a + (O?.[i]?.[1] || 0) * (n || 1), 0);
function oro(E) {
  const s = l => l.reduce((a, p) => a + p.oro, 0), a = s(E.nos), b = s(E.riv);
  return {a, b, d: a - b, filas: parejas(E)};
}
/* quién va contra quién: por línea y, si no coinciden (en práctica el juego no manda los roles), en orden. Nadie se queda sin fila: [nuestro o null, rival o null, línea o -1] */
function parejas(E) {
  if (!E.grieta) return [...Array(Math.max(E.nos.length, E.riv.length)).keys()].map(i => [E.nos[i] || null, E.riv[i] || null, -1]);
  const F = [], ya = new Set(); for (let r = 0; r < 5; r++) { const a = E.nos.find(p => p.r === r), b = E.riv.find(p => p.r === r); if (a && b) { F.push([a, b, r]); ya.add(a).add(b); } }
  const A = E.nos.filter(p => !ya.has(p)), B = E.riv.filter(p => !ya.has(p)); for (let i = 0; i < Math.max(A.length, B.length); i++) F.push([A[i] || null, B[i] || null, -1]);
  const l = f => f[2] >= 0 ? f[2] : f[0]?.r ?? f[1].r; return F.sort((x, y) => l(x) - l(y));
}
/* el juego da los CS de 10 en 10, y así se enseñan. Solo para el ritmo por minuto se supone que entre un cambio y otro siguen al mismo paso: si no, bajaría y saltaría sin motivo. Nunca pasa de 9 más. M = memoria de la partida */
const PASIVO = 2.04;
function cuentaCS(M, p, t) {
  const k = p.eq + p.i, n = p.cs || 0; let q = M[k]; if (!q || n !== q.n) q = M[k] = {n, t: q || t < 30 ? t : 0};
  return !n ? 0 : q.t ? Math.min(n + 9, n * t / q.t) : n + 4.5;
}
/* LoL no cuenta lo que un rival farmea sin que lo vean, sobre todo en la jungla, y después no lo corrige. Se nota porque sus objetos valen mucho más de lo que explican esos CS:
   lo que lleva encima, menos el oro que llega solo y el de bajas y asistencias. Un CS da unos 20 de oro; con más de 34 por cada uno, faltan. Medido en una partida entera: solo salta con quien de verdad le faltaban. Una vez que falta, falta hasta el final: por eso se recuerda durante la partida, porque se nota justo después de que compra y en otros ratos no */
function faltanCS(M, p, t) {
  const k = 'f' + p.eq + p.i; if (M[k]) return true; if (t < 420 || p.cs === undefined || p.lin && p.r > 3) return false;
  const g = (p.oro || 0) - (500 + (t - 65) * PASIVO + (p.k || 0) * 300 + (p.a || 0) * 150); return M[k] = g > 600 && g / (p.cs + 5) > 34;
}
/* a quién le faltan CS en esta partida, por si el panel se abre o se recarga a la mitad. k = qué partida es, t = hasta qué segundo iba: si el reloj retrocede, es otra. Solo campeones, sin nombres */
const leeF = (k, t) => { try { const g = JSON.parse(localStorage.getItem('flex-falta')); return g && g.k === k && Array.isArray(g.l) && t >= g.t - 60 ? g.l : []; } catch { return []; } };
function marcaFalta(M, L, k, t) {
  const ya = leeF(k, t), l = L.filter(p => { if (ya.includes(p.eq + p.c)) M['f' + p.eq + p.i] = true; return p.falta = faltanCS(M, p, t); }).map(p => p.eq + p.c);
  if (l.some(c => !ya.includes(c))) try { localStorage.setItem('flex-falta', JSON.stringify({k, t: Math.round(t), l})); } catch {}
}
/* LoL tarda en decir los CS de un rival que no se ve. Segundos desde el último cambio, si ya son demasiados: 10 CS tardan menos de dos minutos y medio en cualquier línea. 0 = al día, o no se sabe */
const sinDato = (M, p, t) => { const q = M[p.eq + p.i], h = q?.si ? t - Math.max(q.t, 90) : 0; return h > 150 ? h : 0; };
/* CS por minuto; antes de los dos minutos todavía no dice nada */
const porMin = (p, t) => p && !p.falta && t >= 120 && p.cs !== undefined ? (p.ce ?? p.cs) / (t / 60) : null;
/* CS por minuto que se lleva en cada rango: top, jungla, mid y ADC. Promedio de 972 clasificatorias de LAN de 15 minutos o más, según OP.GG, 23 de diciembre de 2026 */
const CSR = {IRON: [5.5, 5.7, 5.1, 5.2], BRONZE: [6.0, 6.0, 5.1, 5.7], SILVER: [6.0, 6.1, 5.9, 6.4], GOLD: [6.2, 6.1, 6.0, 6.4], PLATINUM: [6.5, 6.5, 6.3, 6.8], EMERALD: [6.8, 6.8, 6.7, 7.2], DIAMOND: [6.9, 7.0, 6.8, 7.6], MASTER: [7.2, 7.1, 7.2, 7.8], GRANDMASTER: [7.5, 7.3, 7.4, 8.0]};
/* esos promedios son de partidas enteras (28 minutos), y el primer minuto no hay súbditos: temprano la meta tiene que ser más baja */
const metaYa = (v, t) => t >= 1680 ? v : Math.max(0, v * 28 / 27 * (t - 60) / t);
function metaCS(p, f, cola, el, t = 1680) {
  const pf = f?.pf, g = pf && (cola === 440 ? pf.flex || pf.solo : pf.solo || pf.flex), k0 = el || g?.k, k = k0 === 'CHALLENGER' ? 'GRANDMASTER' : k0, r = (p.hz || []).some(q => /Smite/i.test(q)) ? 1 : p.r, v = CSR[k]?.[r];
  return v ? {v: metaYa(v, t), fin: v, n: RCS[k], k, mio: !el} : null;
}
/* cómo vas tú: contra tu rival y contra lo tuyo de siempre. Con menos de 5 partidas de este campeón se mira tu línea en tus últimas partidas; nunca se mezclan líneas */
function ritmo(E, f, cola, el) {
  const p = E.yo; if (!p) return null; const riv = parejas(E).find(q => q[0] === p)?.[1] || null, K = E.nos.reduce((a, q) => a + (q.k || 0), 0), c = (f?.pf?.ch || []).find(y => y.c === p.c && y.n >= 5 && y.min);
  const L = E.grieta && !c ? (f?.ul || []).filter(g => g.r === p.r && g.min >= 15) : [], m = L.reduce((a, g) => a + g.min, 0), s = c ? c.cs / c.min : L.length > 2 ? L.reduce((a, g) => a + g.cs, 0) / m : null;
  return {p, riv, me: E.clasica ? metaCS(p, f, cola, el, E.t) : null, m: porMin(p, E.t), mr: riv?.hace ? (riv.cs || 0) / ((E.t - riv.hace) / 60) : porMin(riv, E.t), mio: s && E.clasica ? metaYa(s, E.t) : s, conEl: !!c, kp: K ? Math.min(100, Math.round(((p.k || 0) + (p.a || 0)) / K * 100)) : null, vi: p.vi};
}
/* mientras carga la partida LoL ya dice «nivel 1, sin habilidades», con el reloj quieto. Empezó cuando LoL lo anuncia (d.ini, desde la app 6.0) y el reloj avanza */
function empezo() { let u = null, si = false; return d => { if (!d) { u = null; return si = false; } const t = d.t || 0; if (!si) si = t > 60 || d.ini !== false && u !== null && t >= 1 && t > u; u = t; return si; }; }
/* puntos de habilidad que ya se gastaron. Elise, Jayce, Karma y Nidalee empiezan con la R puesta, y esa no cuenta */
const RGRATIS = ['Elise', 'Jayce', 'Karma', 'Nidalee'];
function gastados(x, p) { const h = x.hab || {}, n = p.nv || x.nivel || 1, v = ['Q', 'W', 'E', 'R'].map(k => h[k]); if (v.some(y => y === undefined)) return n; const s = v.reduce((a, y) => a + y, 0) - (RGRATIS.includes(p.c) && h.R > 0 ? 1 : 0); return Math.max(0, Math.min(18, s)); }
/* cuál toca subir: el primer punto del orden que todavía no se ha puesto, aunque la persona se haya salido del plan. ya = casillas puestas; hay = le queda un punto por gastar */
function toca(x, p, nivs) {
  const h = {...x.hab}, ya = nivs.map(() => false), n = gastados(x, p); if (['Q', 'W', 'E', 'R'].some(k => h[k] === undefined)) return {v: n, q: nivs[n] || '', ya: nivs.map((_, v) => v < n), hay: false};
  if (RGRATIS.includes(p.c) && h.R > 0) h.R--; let v = -1; nivs.forEach((q, i) => { if (h[q] > 0) { h[q]--; ya[i] = true; } else if (v < 0) v = i; });
  return {v, q: nivs[v] || '', ya, hay: v >= 0 && (p.nv || x.nivel || 1) > n && !(nivs[v] === 'R' && (p.nv || 1) < 6)};
}

/* ---------- piezas de un objeto ---------- */
/* it = lo que lleva encima [[id, cantidad]]. Cada pieza: {i, ya, falta (oro que falta, descontando lo que ya tiene), h: piezas} */
function piezas(i, it, O) {
  const hay = new Map(); for (const [k, n] of it || []) hay.set(k, (hay.get(k) || 0) + (n || 1));
  const nodo = k => { if (hay.get(k) > 0) { hay.set(k, hay.get(k) - 1); return {i: k, ya: true, falta: 0, h: []}; } const h = (O[k]?.[3] || []).map(nodo), p = O[k]?.[1] || 0; return {i: k, ya: false, h, falta: Math.max(0, p - h.reduce((a, y) => a + (O[y.i]?.[1] || 0), 0)) + h.reduce((a, y) => a + y.falta, 0)}; };
  return nodo(i);
}
/* lo más completo que alcanza con el oro que tiene */
function alcanza(n, oro) { const l = []; (function ve(y) { if (y.ya) return; if (y.falta <= oro) { l.push(y); return; } y.h.forEach(ve); })(n); return l.sort((a, b) => b.falta - a.falta)[0] || null; }

/* todo lo que se puede comprar de una vez hacia los objetos de la build, en orden y sin pasar de seis casillas. En ARAM solo se compra al morir, así que importa cada moneda. it = lo que lleva */
function compra(van, it, O, oro) {
  const l = []; let m = (it || []).map(y => [y[0], y[1] || 1]), g = oro;
  for (const i of van) while (l.length < 4) {
    const n = piezas(i, m, O), a = n.ya ? null : alcanza(n, g); if (!a) break; const quedan = k => m.filter(y => O[y[0]]?.[1] > 0).length - k; let usa = 0; (function cuenta(y) { if (y.ya) usa++; else y.h.forEach(cuenta); })(a); if (quedan(usa) >= 6) return {l, resta: Math.max(0, Math.floor(g))}; g -= a.falta; l.push(a.i); (function quita(y) { if (y.ya) { const q = m.find(z => z[0] === y.i); if (q && !--q[1]) m = m.filter(z => z !== q); } else y.h.forEach(quita); })(a); m.push([a.i, 1]); if (a.i === i) break;
  }
  return {l, resta: Math.max(0, Math.floor(g))};
}

/* ---------- objetivos ---------- */
/* de qué equipo es quien mató: el juego da solo el nombre */
const equipoDe = (x, e) => { const q = n => (x.j || []).find(p => p.n === n || p.n + '#' + p.t === n)?.eq; return q(e.k) || (e.as || []).map(q).find(Boolean) || ''; };
/* faltan: segundos para que salga; 0 = ya está; null = no vuelve o no se sabe */
function objetivos(x) {
  if (!normal(x)) return null;
  const t = x.t || 0, ev = x.ev || [], ult = l => l.length ? l.at(-1).t : null, f = v => v === null ? null : Math.max(0, v - t);
  const D = ev.filter(e => e.n === 'DragonKill'), n = {ORDER: 0, CHAOS: 0, '': 0}, cual = {ORDER: [], CHAOS: [], '': []}; let anc = false, sale = 300;
  for (const e of D) { const eq = equipoDe(x, e); if (/elder/i.test(e.dr || '')) { anc = true; sale = e.t + 360; continue; } n[eq]++; cual[eq].push(e.dr || ''); anc = n.ORDER > 3 || n.CHAOS > 3; sale = e.t + (anc ? 360 : 300); }
  const bar = ult(ev.filter(e => e.n === 'BaronKill')), her = ult(ev.filter(e => e.n === 'HeraldKill')), lar = ev.filter(e => e.n === 'HordeKill').length;
  return {dragon: {n: anc ? 'Dragón Anciano' : 'Dragón', en: f(sale)}, baron: {n: 'Barón', en: f(bar === null ? 1200 : bar + 360)},
    larvas: {n: 'Larvas', en: lar >= 3 || t >= 885 ? null : f(480)}, heraldo: {n: 'Heraldo', en: her !== null || t >= 1185 ? null : f(900)}, drag: n, cual};
}
/* lo que toca en la fosa de arriba: larvas, después heraldo y después barón */
const arriba = o => !o ? null : o.larvas.en > 0 ? o.larvas : o.heraldo.en !== null && o.larvas.en === null ? o.heraldo : o.larvas.en === 0 ? o.larvas : o.baron;
/* lo que lleva cada equipo: Barón 3 minutos y Dragón Anciano 2:30. Se pierde al morir: van = cuántos siguen con vida desde entonces (0: ya nadie lo lleva, y se dice) */
function mejoras(x, muertos = {}) {
  if (!normal(x)) return []; const t = x.t || 0, ev = x.ev || [], es = (p, n) => p.n === n || p.n + '#' + p.t === n, sabe = ev.some(e => e.n === 'ChampionKill') || (x.j || []).some(p => p.mu !== undefined);
  return [['BaronKill', 'Barón', 180, 'ba'], ['DragonKill', 'Dragón Anciano', 150, 'dr']].flatMap(([n, nom, dura, k]) => { const e = ev.filter(e => e.n === n && (n === 'BaronKill' || /elder/i.test(e.dr || ''))).at(-1); if (!e || t - e.t >= dura) return []; const eq = equipoDe(x, e); if (!eq) return [{n: nom, eq, en: e.t + dura - t, van: null, k}];
    const quien = !sabe ? [] : (x.j || []).filter(p => p.eq === eq && !p.mu && !(muertos[n + e.t] || []).includes(p.n + p.raw) && !ev.some(m => m.n === 'ChampionKill' && m.t >= e.t && es(p, m.v))).map(p => p.n + p.raw); return [{n: nom, eq, en: e.t + dura - t, van: sabe ? quien.length : null, quien, k}]; });
}
/* quién estaba muerto cuando cayó el Barón o el Anciano: hay que anotarlo en ese momento */
function anota(M, x) { for (const e of x.ev || []) if ((e.n === 'BaronKill' || e.n === 'DragonKill') && x.t - e.t < 5) M[e.n + e.t] ??= (x.j || []).filter(p => p.mu).map(p => p.n + p.raw); }
/* inhibidores (5 minutos) y torres del nexo (3 minutos) que van a volver. l = línea: L arriba, C medio, R abajo */
const LUGAR = {ORDER: {L: [.076, .76], C: [.216, .785], R: [.233, .917]}, CHAOS: {L: [.76, .081], C: [.783, .216], R: [.918, .24]}}, TORRE = {ORDER: [[.118, .847], [.147, .879]], CHAOS: [[.851, .121], [.881, .152]]};
function vuelven(x) {
  if (!normal(x)) return []; const t = x.t || 0, l = new Map();
  for (const e of x.ev || []) {
    const m = /T(1|2|Order|Chaos)_([LCR])/i.exec(e.q || ''); if (!m) continue; const eq = /1|order/i.test(m[1]) ? 'ORDER' : 'CHAOS', ln = m[2].toUpperCase();
    if (e.n === 'InhibKilled') l.set(eq + ln, {n: 'Inhibidor de ' + {L: 'top', C: 'mid', R: 'bot'}[ln], eq, en: e.t + 300 - t, p: LUGAR[eq][ln]});
    else if (e.n === 'TurretKilled') { const k = /_C_0?([12])(_|$)/.exec(e.q); if (k) l.set(eq + 'T' + k[1], {n: 'Torre del nexo', eq, en: e.t + 180 - t, p: TORRE[eq][k[1] - 1]}); }
  }
  return [...l.values()].filter(q => q.en > 0).sort((a, b) => a.en - b.en);
}
const reloj = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

/* ---------- cada jugador, con sus partidas públicas en OP.GG ---------- */
const TI = {IRON: 'Hierro', BRONZE: 'Bronce', SILVER: 'Plata', GOLD: 'Oro', PLATINUM: 'Platino', EMERALD: 'Esmeralda', DIAMOND: 'Diamante', MASTER: 'Maestro', GRANDMASTER: 'Gran Maestro', CHALLENGER: 'Retador'};
/* los rangos que se pueden elegir como meta */
const RCS = {...TI, GRANDMASTER: 'Gran Maestro o Retador'}; delete RCS.CHALLENGER;
const LIN = {TOP: 0, JUNGLE: 1, MID: 2, ADC: 3, SUPPORT: 4}, n0 = v => +v || 0;
function leerPerfil(t) {
  const s = objeto(t).data.summoner, L = s.league_stats || [], liga = k => { const q = L.find(y => y.game_type === k), i = q?.tier_info; return i?.tier ? {t: TI[i.tier] || i.tier, k: i.tier, d: /MASTER|CHALL/.test(i.tier) ? '' : i.division, lp: n0(i.lp), w: n0(q.win), l: n0(q.lose)} : null; };
  return {solo: liga('SOLORANKED'), flex: liga('FLEXRANKED'), ch: (s.ranked_most_champions?.my_champion_stats || []).map(m => { const b = m.basic || {}, e = m.extend || {}, n = n0(m.play) || 1; return {c: m.champion_name, n: n0(m.play), w: n0(m.win), l: n0(m.lose), min: n0(m.game_second) / 60 / n, k: n0(b.kill) / n, d: n0(b.death) / n, a: n0(b.assist) / n, cs: n0(b.cs) / n, kp: n0(b.kill_participation) / n, dm: n0(b.damage_participation) / n, vi: n0(b.vision_score) / n, solo: n0(e.solo_kill) / n, robo: n0(e.epic_monster_steal_no_smite) + n0(e.object_steal)}; })};
}
function leerUltimas(t, nombre, tag) {
  const G = objeto(t).data.game_history || [], q = plano2(nombre + '#' + tag);
  return G.map(g => { const p = (g.participants || []).find(y => plano2(y.summoner?.game_name + '#' + y.summoner?.tagline) === q); return p && /^(WIN|LOSE)$/.test(p.stats?.result) ? {at: Date.parse(g.created_at), w: p.stats.result === 'WIN', c: p.champion_name, cs: n0(p.stats.minion_kill) + n0(p.stats.neutral_minion_kill), min: n0(g.game_length_second) / 60, r: g.game_map === 'SUMMONERS_RIFT' ? LIN[p.position] ?? -1 : -1} : null; }).filter(Boolean);
}
const plano2 = t => String(t).normalize('NFC').toLowerCase().replace(/\s/g, '');
/* junta lo de sus campeones para tener una idea cuando juega poco el de hoy */
const promedio = l => { const n = l.reduce((a, y) => a + y.n, 0); if (!n) return null; const o = {n}; for (const k of ['min', 'k', 'd', 'a', 'cs', 'kp', 'dm', 'vi', 'solo']) o[k] = l.reduce((a, y) => a + y[k] * y.n, 0) / n; o.robo = l.reduce((a, y) => a + y.robo, 0); return o; };
/* p = jugador de «ordenar»; f = {pf, ul}. Etiquetas: b bueno, m malo, n dato, r rol */
function ficha(p, f, cola) {
  const {pf, ul = []} = f || {}, ch = pf?.ch.find(y => y.c === p.c), liga = pf ? cola === 440 ? pf.flex || pf.solo : pf.solo || pf.flex : null, tot = pf?.ch.reduce((a, y) => a + y.n, 0) || 0;
  const o = {ch, liga, ul: ul.slice(0, 10).map(g => g.w), rec: ul.length ? [ul.filter(g => g.w).length, ul.filter(g => !g.w).length] : null, et: []}, dato = [], b = [], m = [];
  if (p.yo) dato.push(['Tú', 'r']);
  if (pf) {
    const max = Math.max(...pf.ch.map(y => y.n), 0), con = ul.filter(g => g.r >= 0), aqui = con.filter(g => g.r === p.r).length;
    if (ch && ch.n >= 15 && ch.n === max) dato.push(['Su principal', 'r']); else if (!ch || ch.n < 5) dato.push(['Lo juega poco', 'n']);
    if (p.lin && con.length >= 8 && aqui / con.length < .1) dato.push(['No es su línea', 'n']);
  }
  let r = 0; while (r < ul.length && ul[r].w === ul[0].w) r++;
  if (r >= 3) dato.push(ul[0].w ? ['Racha de ' + r + ' victorias', 'b'] : [r + ' derrotas seguidas', 'm']);
  // con menos de 8 partidas de este campeón se mira cómo juega en general
  const s = ch?.n >= 8 ? ch : promedio(pf?.ch || []);
  if (s && s.n >= 8) {
    const mn = s.min || 28, m30 = s.d / mn * 30, cs = s.cs / mn, vi = s.vi / mn, sop = p.r === 4 && p.lin, jg = p.r === 1 && p.lin, si = (l, c, t, v) => { if (c) l.push([t, v]); };
    si(b, m30 < 4.4, 'Muere poco', 4.4 - m30); si(m, m30 > 6.6, 'Muere mucho', m30 - 6.6);
    if (!sop) { si(b, s.dm > (jg ? .24 : .265), 'Mucho daño', (s.dm - .24) * 20); si(m, s.dm < (jg ? .15 : .175) && !FRONT.includes(p.c), 'Poco daño', (.19 - s.dm) * 20);
      si(b, cs > (jg ? 6 : 7.4), 'Buen farmeo', (cs - 6) / 1.5); si(m, cs < (jg ? 4.7 : 5.9), 'Farmea poco', (6 - cs) / 1.5); }
    si(b, vi > (sop ? 2 : jg ? 1 : .85), 'Mucha visión', vi / (sop ? 2 : 1)); si(m, vi < (sop ? 1.35 : jg ? .6 : .48), 'Poca visión', .9);
    si(b, s.kp > .58, 'En casi todas las peleas', (s.kp - .5) * 9); si(m, s.kp < (p.r === 0 ? .34 : .41), 'Pelea poco con su equipo', 1);
    si(b, s.solo >= .9 && !sop, 'Mata solo', s.solo); si(b, jg && s.robo >= 2 && s.robo / s.n > .04, 'Roba objetivos', 1.2);
  }
  const f2 = (l, k) => l.sort((x, y) => y[1] - x[1]).slice(0, 2).map(y => [y[0], k]);
  o.et = [...dato.slice(0, 2), ...f2(b, 'b'), ...f2(m, 'm')].slice(0, 5); return o;
}

/* ---------- los dos equipos ---------- */
/* du(c) = victorias por duración de OP.GG [[0,%],[25,%],[30,%],[35,%],[40,%]] */
function equipo(l, du) {
  const c = ['', '', '', '', '']; l.forEach((p, i) => { c[p.lin ? p.r : i] = p.c; });
  const p = perfil(c, TG), {f, m} = reparto(p), D = l.map(j => du(j.c)).filter(d => d?.length > 3), v = q => { const x = D.flatMap(d => d.filter(y => q(y[0])).map(y => y[1])); return x.length >= D.length && D.length > 2 ? x.reduce((a, y) => a + y, 0) / x.length : null; };
  const o = {ini: v(t => t < 25), med: v(t => t >= 25 && t < 35), fin: v(t => t >= 35), frente: p.frente.length, control: new Set([...p.inicio, ...p.control]).size, magia: f + m ? Math.round(m / (f + m) * 100) : 50, p, et: []}, e = o.et;
  if (o.ini !== null) { const d = o.fin - o.ini; if (d < -1) e.push(['Gana temprano', 'b']); else if (d > 1) e.push(['Fuerte al final', 'b']); }
  if (o.frente > 1) e.push(['Aguanta al frente', 'b']); else if (!o.frente) e.push(['Nadie al frente', 'm']);
  if (o.control > 3) e.push(['Mucho control', 'b']); else if (o.control < 2) e.push(['Poco control', 'm']);
  if (p.casiFis || o.magia < 21) e.push(['Casi todo físico', 'm']); else if (p.casiMag || o.magia > 79) e.push(['Casi todo mágico', 'm']); else if (o.magia >= 35 && o.magia <= 65) e.push(['Daño mixto', 'b']);
  if (p.salto.length > 1) e.push(['Entra a la línea de atrás', 'b']); if (p.molesta.length > 2) e.push(['Pega de lejos', 'b']);
  o.et = [...e.filter(y => y[1] === 'b').slice(0, 3), ...e.filter(y => y[1] === 'm').slice(0, 2)]; return o;
}
/* «A favor», «Parejo» o «Difícil» en la línea, con las partidas de OP.GG detrás */
const cruce = q => !q || q[1] < 60 ? null : (w => ({w, n: q[1], t: w >= 51.5 ? 'A favor' : w <= 48.5 ? 'Difícil' : 'Parejo', k: w >= 51.5 ? 'b' : w <= 48.5 ? 'm' : 'n'}))(q[2] / q[1] * 100);
return {CSR, RCS, TG, TI, alcanza, anota, arriba, campeon, compra, cruce, cuentaCS, empezo, equipo, equipoDe, faltanCS, ficha, gastados, leerPerfil, leerUltimas, marcaFalta, mejoras, metaCS, metaYa, normal, objetivos, ordenar, oro, parejas, piezas, porMin, quienes, reloj, ritmo, sinDato, toca, valor, vuelven}; })();
/*» avisos.js */
$m.avisos = (() => { // Avisos cortos dentro del juego: ya te alcanza un objeto, un rival va muy fuerte, sale un objetivo, falta visión o conviene volver a base. Lógica pura.
// Reglas: cada cosa se avisa una vez, solo con datos que LoL ya enseña (lo propio, y del rival el KDA y los objetos), y nunca sobre cuándo el rival tiene listos sus hechizos o su definitiva.
const {reloj} = $m.envivo;
const ANTES = 30, PREPARA = 80, CADA = 180, GUARDA = 1500;
const SUENA = {'Dragón': 'dr', 'Dragón Anciano': 'an', 'Larvas': 'la', 'Heraldo': 'he', 'Barón': 'ba'};
/* va muy fuerte: ya sacó ventaja de verdad. Se mira desde el minuto 6 */
const fuerte = (p, t) => t >= 360 && (p.k || 0) >= 4 && (p.k || 0) - (p.d || 0) >= 3;
/* ya saca ventaja, antes de ir muy fuerte: lo que lleva ganado contra quien juega en su misma línea. LoL no dice el oro del rival; se calcula con lo que sí enseña (bajas, asistencias y súbditos) y falla por unos 140.
   En 100 personas de partidas reales, a quien llega aquí le sigue yendo muy bien al minuto 20 en 77 de cada 100 veces, igual que con la regla de arriba, pero se nota unos cuatro minutos y medio antes */
const ganado = p => 300 * (p.k || 0) + 100 * (p.a || 0) + 200 * Math.floor((p.cs || 0) / 10);
const adelante = (p, q, t) => !!q && t >= 240 && t < 840 && (p.k || 0) > (p.d || 0) && (p.nv || 0) >= (q.nv || 0) && ganado(p) - ganado(q) >= 900;
/* 'f' va muy fuerte, 'v' ya saca ventaja. En los primeros diez minutos solo cuenta quien puede pelear contigo: tu línea y su jungla */
function amenaza(p, nos, yo, t) {
  if (fuerte(p, t)) return 'f'; const r = yo?.r, cerca = t >= 600 || r === 1 || p.r === 1 || p.r === r || r > 2 && p.r > 2;
  return cerca && p.r >= 0 && adelante(p, nos.find(q => q.r === p.r), t) ? 'v' : '';
}
const VA = {f: 'va muy fuerte', v: 'ya saca ventaja'};
const POR = {mag: 'da resistencia mágica', fis: 'da armadura', cur: 'baja sus curaciones', tan: 'le pega más a quien aguanta', sal: 'te salva si te salta encima', bot: 'aguanta mejor lo que hace', esc: 'rompe sus escudos'};
/* contra ese rival: primero algo que ya va en su build y todavía no tiene; si no, un opcional. d = {O, fin: build, opc: opcionales con .c, pf, tengo(i)} */
function contra(p, d) {
  const c = p.c, {O, fin, opc, pf, tengo} = d, tag = (i, t) => !!O[i]?.[2].includes(t), dos = pf.mag.includes(c) && pf.fis.includes(c), mag = pf.mag.includes(c) && !(dos && p.r === 3), fis = pf.fis.includes(c) && !(dos && p.r !== 3), t = mag ? 'm' : fis ? 'a' : '';
  const l = t ? fin.filter(i => tag(i, t) && !tag(i, 'b') && (O[i]?.[1] || 0) >= 2000) : [], ya = l.some(tengo), va = !ya && l.find(i => !tengo(i));
  if (va) return {i: va, por: POR[mag ? 'mag' : 'fis'], tuyo: true};
  const sirve = opc.filter(q => !tengo(q.i) && !(ya && /^(mag|fis)$/.test(q.k))), o = sirve.find(q => q.c?.includes(c)) || sirve.find(q => q.k === (mag ? 'mag' : fis ? 'fis' : '')); return o ? {i: o.i, por: POR[o.k] || 'le sirve a tu build', tuyo: false} : null;
}
const mil = v => Math.floor(v).toLocaleString('es-MX').replace(/,/g, '.'), VAR = n => n === 'Larvas';
/* Para corregir a tiempo. Dice el dato y qué opciones hay; no manda. LoL no entrega en qué parte del mapa estás: nunca decir que vas adelantado */
const BAJA = .3, SECO = .1;
function corrige(M, d, di, ob) {
  const t = d.t, v = d.vida, m = d.mana, pct = x => Math.max(1, Math.round(x * 100)) + '%';
  // vida o maná bajos, ya fuera de la pelea: la vida lleva cinco segundos quieta (ni baja por golpes ni sube en la base)
  if (Number.isFinite(v)) {
    if (d.muerto || M.v1 === undefined || Math.abs(v - M.v1) > .02) M.vq = t; M.v1 = v; if (v >= .65) M.vb = 0; if (m === null || m >= .4) M.mb = 0; M.mq = d.muerto || m === null || m > SECO ? undefined : M.mq ?? t;
    const baja = v <= BAJA && !M.vb, seco = v > BAJA && !M.mb && M.mq !== undefined && t - M.mq >= 8 && t >= 180;
    if (!d.muerto && t >= 90 && t - M.vq >= 5 && t - (M.uv0 ?? -999) >= 90 && (baja || seco)) {
      if (baja) M.vb = 1; M.mb = m !== null && m <= .25 ? 1 : M.mb; M.uv0 = t; if (d.oro >= GUARDA) M.ab = 1; const o = ob.filter(q => q.en >= 40 && q.en <= 100).sort((a, b) => a.en - b.en)[0];
      di('aq', {so: 'ab', i: d.alc?.i || 2003, t: baja ? 'Vida al ' + pct(v) + (m !== null && m <= .25 ? ' y maná al ' + pct(m) : '') : 'Maná al ' + pct(m), s: o ? o.n + ' en ' + reloj(o.en) + ': si vuelves ya, llegas a tiempo' : d.alc ? 'Buen momento para volver: te alcanza ' + d.alc.n : baja ? 'Volver a base cuesta menos que una muerte' : 'Vuelve a base o quédate cerca de tu equipo', hasta: t + 12, dura: 5000});
    }
  }
  // al volver de una muerte: lo que se puede corregir de ella. Uno solo, el más útil, y cada cosa dos veces como mucho
  M.mue ??= {}; for (const q of d.mue || []) M.mue[q.t] ??= q.c || ''; const K = Object.keys(M.mue).map(Number).sort((a, b) => a - b), u = K.at(-1);
  if (d.muerto && !M.mm) M.om = d.oro; const vuelve = !d.muerto && M.mm; M.mm = d.muerto ? 1 : 0; M.ny ??= {}; const puede = k => (M.ny[k] || 0) < 2 && t - (M.uy ?? -999) >= 90, dice = (k, a) => { M.ny[k] = (M.ny[k] || 0) + 1; M.uy = t; di('ay', {so: 'ab', bajo: 1, hasta: t + 20, dura: 6000, ...a}); };
  if (vuelve && u !== undefined && t - u < 120) {
    const c = M.mue[u], n = c ? K.filter(k => M.mue[k] === c).length : 0, p = (d.per || []).filter(q => q.t >= u && q.t <= t).at(-1), dos = K.filter(k => u - k <= 240);
    if (p && puede('p')) dice('p', {ob: p.n, t: 'Perdieron ' + p.n + ' mientras volvías', s: 'Para el próximo: base un minuto antes y llegar con vida'});
    else if (M.om >= 1200 && puede('o')) dice('o', {i: d.sig?.i || 0, t: 'Moriste con ' + mil(M.om) + ' de oro', s: 'Con eso comprado, esa pelea era distinta'});
    else if (n >= 2 && puede('c' + c)) dice('c' + c, {i: 0, t: c + ' ya te mató ' + n + ' veces', s: t < 840 ? 'Espera cerca de tu torre o pide ayuda antes de pelear' : 'Mira dónde está en el mapa antes de avanzar'});
    else if (dos.length >= 2 && puede('d')) dice('d', {i: 0, t: dos.length + ' muertes en ' + Math.max(2, Math.ceil((u - dos[0]) / 60)) + ' minutos', s: 'Juega cerca de tu torre hasta comprar lo que sigue'});
  }
  // faltan dos o más de tu equipo: todavía no es momento de pelear
  const [a, b] = d.viv || [5, 5]; M.pq = !d.muerto && t >= 840 && b - a >= 2 && d.vue >= 8 ? M.pq ?? t : undefined;
  if (M.pq !== undefined && t - M.pq >= 2 && t - (M.up ?? -999) >= 150 && t - (M.uy ?? -999) >= 30) { M.up = M.uy = t; di('ay', {so: 'ab', bajo: 1, i: 0, t: a === 1 ? 'Solo quedas tú contra ' + b : 'Son ' + a + ' contra ' + b, s: 'Tu equipo vuelve en ' + reloj(d.vue) + ': limpia oleadas o espera en torre', hasta: t + Math.min(12, d.vue), dura: 5000}); }
}
/* M = memoria de la partida. d = {t, oro, muerto, sig: {i, n, falta}, elx: con la build completa, {i, n, c: lo que cuesta}, sop: la mejora de soporte si ya se puede {i, n, por}, mi: tu misión {r: línea, si: completa, lis: por cálculo ya debería, i: tus botas}, obs: el objeto de soporte que ya da centinelas, ob: [{n, en}], drag: [ustedes, ellos], inh: inhibidores y torres del nexo [{n, en, mio}], cs: {y, m}, riv, contra(p), cambia: {k, i, t, s} la razón que se ofrece por lo que compran, nom(i), vi: visión, ctl: centinelas de control que lleva, lente, cada: segundos, clasica, mej: buffs de Barón y Anciano [{n, en, mio, van}], vida y mana: de 0 a 1 (null: no se sabe o no usa), alc: lo que ya podría comprar, mue: tus muertes [{t, c: quién}], per: lo que tomó el rival [{n, t}], viv: [ustedes, ellos] con vida, vue: segundos para que vuelva tu equipo, plan: {t, s, ob} con los diez ya en su línea, lin: {t, s, c, h} tu línea contra el rival directo}; on(k) = encendido
   Devuelve lo nuevo: {k, i | ob, so: su sonido, t: título, s: detalle, hasta: segundo en que ya no sirve} */
function revisa(M, d, on) {
  const t = d.t || 0, r = []; if (M.t !== undefined && t < M.t - 5) for (const k in M) delete M[k];
  M.t = t; M.ya ??= {}; const nuevo = k => M.ya[k] ? false : (M.ya[k] = 1, true), di = (k, a) => { if (on(k)) r.push({k, so: k, ...a}); };
  if (d.sig && t >= 90 && d.sig.falta > 0 && d.oro >= d.sig.falta && nuevo('o' + d.sig.i)) { M.uo = t; di('ao', {i: d.sig.i, t: 'Ya te alcanza', s: d.sig.n, hasta: t + 25}); }
  // build completa: el elixir, cuando alcanza. Se vuelve a avisar solo si ya gastaste ese oro y pasaron los tres minutos que dura
  if (!d.elx || d.oro < d.elx.c) M.el = 0; else if (!M.el && t - (M.ue ?? -999) >= 180) { M.el = 1; M.ue = t; di('ao', {i: d.elx.i, t: 'Build completa: compra elixir', s: d.elx.n + ', dura 3 minutos', hasta: t + 40, dura: 6000}); }
  // la mejora del objeto de soporte: una vez, cuando ya se puede cambiar
  if (d.sop && nuevo('sop')) di('ao', {i: d.sop.i, t: 'Mejora tu objeto de soporte', s: 'Gratis: ' + d.sop.n + ', ' + d.sop.por, hasta: t + 60, dura: 7000});
  // tu misión, una vez y solo si deja algo que hacer: en ADC queda una casilla libre, en mid se pueden mejorar las botas. En la jungla, el Castigo mejora. Si ya estaba lista al abrir Quinteto, no se dice
  if (d.mi) { M.mi ??= d.mi.si ? 1 : 0; if (!M.mi && (d.mi.si || d.mi.r === 2 && d.mi.lis)) { M.mi = 1; if (d.mi.r === 3) di('ao', {i: d.sig?.i || 0, t: 'Misión completa', s: 'Tus botas ya no ocupan casilla: te cabe un objeto más', hasta: t + 40, dura: 7000}); else if (d.mi.r === 1) di('ao', {i: 0, t: 'Misión completa', s: 'Tu mascota creció y tu Castigo mejoró', hasta: t + 40, dura: 6000}); else if (!d.mi.si) di('ao', {i: d.mi.i, t: 'Revisa tus botas', s: 'Tu misión ya debería estar lista: puedes mejorarlas en la tienda', hasta: t + 60, dura: 7000}); } }
  for (const p of d.riv || []) if ((d.va ? d.va(p) : fuerte(p, t)) && !M.ya['r' + p.c] && t - (M.ur ?? -999) >= 180) { const q = d.contra(p); if (!q) continue; nuevo('r' + p.c); M.ur = t; di('ar', {i: q.i, t: p.c + ' ' + VA[d.va?.(p) || 'f'] + ', ' + [p.k || 0, p.d || 0, p.a || 0].join('/'), s: q.listo ? d.nom(q.i) + ' ya va en tu build, ' + q.por : (q.tuyo ? 'Puedes adelantar ' : 'Opcional: ') + d.nom(q.i) + (q.pri && d.va?.(p) === 'v' ? '. Empieza por ' + d.nom(q.pri) : ', ' + q.por) + (q.ac ? '. ' + q.ac : ''), hasta: t + 30, dura: q.ac ? 6000 : 5000}); break; }
  // el rival compró algo que cambia la partida: una vez por razón, y nunca pegado al aviso de un rival fuerte
  if (d.cambia && !M.ya['x' + d.cambia.k] && t - (M.ur ?? -999) >= 180 && !d.muerto) { nuevo('x' + d.cambia.k); M.ur = t; di('ae', {so: 'ar', i: d.cambia.i, t: d.cambia.t, s: d.cambia.s, hasta: t + 30, dura: 6000}); }
  if (!d.clasica) return r; // lo que sigue solo existe en la Grieta
  if (d.plan && t >= 15 && t < 85 && nuevo('plan')) di('al', {so: '', ob: d.plan.ob, t: d.plan.t, s: d.plan.s, hasta: 95, dura: 7000});
  if (d.lin && t >= 40 && t < 120 && nuevo('lin')) di('ah', {so: '', hab: d.lin, t: d.lin.t, s: d.lin.s, hasta: 130, dura: 8000});
  const [a, b] = d.drag || [0, 0], ob = (d.ob || []).filter(q => q.en > 5), alma = Math.max(a, b) === 3;
  for (const q of ob) {
    const v = q.n + Math.floor(t + q.en + .013), dra = /^Dragón/.test(q.n), da = alma && q.n === 'Dragón', x = {ob: q.n, so: SUENA[q.n] || 'dr', hasta: t + q.en - 3};
    if (q.en <= PREPARA && q.en > ANTES + 8 && nuevo('p' + v)) di('ap', {...x, hasta: t + q.en - ANTES - 5, bajo: 1, t: 'Prepárate: ' + (VAR(q.n) ? 'larvas' : q.n) + ' en ' + reloj(q.en), s: da ? 'Este da el alma. Vuelve a base y compra' : 'Vuelve a base, compra y lleva visión'});
    if (q.en <= ANTES && nuevo('d' + v)) di('ad', {...x, t: (VAR(q.n) ? 'Las larvas salen' : 'El ' + q.n + ' sale') + ' en ' + reloj(q.en), s: da ? 'Este dragón da el alma' : dra && d.drag ? 'Dragones: ustedes ' + a + ', ellos ' + b : 'Buen momento para acercarse'});
  }
  const dr = ob.find(q => q.n === 'Dragón'); if (alma && dr && nuevo('alma' + (a === 3) + (b === 3))) di('as', {ob: 'Dragón', t: 'Punto de alma ' + (a === b ? 'para los dos equipos' : a === 3 ? 'para ustedes' : 'para el rival'), s: 'El próximo dragón la decide. Sale en ' + reloj(dr.en), hasta: t + 40});
  // si las dos torres del nexo vuelven casi juntas, es un solo aviso
  const tn = (d.inh || []).filter(q => /^Torre/.test(q.n)); M.tn ??= {};
  for (const q of tn) { const v = t + q.en, u = M.tn[q.mio]; if (q.en > ANTES || q.en <= 5 || u !== undefined && Math.abs(v - u) < 25) continue; M.tn[q.mio] = v; const dos = tn.some(y => y !== q && y.mio === q.mio && Math.abs(y.en - q.en) < 25); di('ai', {ob: 'Torre', t: (dos ? 'Vuelven ' + (q.mio ? 'tus' : 'sus') + ' torres' : 'Vuelve ' + (q.mio ? 'tu' : 'su') + ' torre') + ' del nexo en ' + reloj(q.en), s: q.mio ? 'Aguanten un poco más en el nexo' : 'Queda poco para cerrar la partida', hasta: t + q.en - 3}); }
  for (const q of d.inh || []) if (/^I/.test(q.n) && q.en <= ANTES && q.en > 5 && nuevo('i' + q.n + q.mio + Math.floor(t + q.en + .013))) di('ai', {ob: 'Inhibidor', t: (q.mio ? 'Vuelve tu i' : 'Vuelve su i') + q.n.slice(1) + ' en ' + reloj(q.en), s: q.mio ? 'Aguanten un poco más en esa línea' : 'Se acaban sus supersúbditos: aprovechen ya', hasta: t + q.en - 3});
  // el buff de Barón o de Anciano está por acabar
  for (const q of d.mej || []) if (q.en <= ANTES && q.en > 5 && q.van !== 0 && nuevo('k' + q.n + Math.round((t + q.en) / 3))) di('ak', {so: q.n === 'Barón' ? 'ba' : 'an', bajo: 1, ob: q.n, t: (q.mio ? 'Tu buff' : 'Su buff') + ' de ' + q.n + ' acaba en ' + reloj(q.en), s: q.mio ? 'Terminen lo que empezaron o retírense a tiempo' : 'Aguanten un poco más antes de pelear', hasta: t + q.en - 3, dura: 5000});
  corrige(M, d, di, ob);
  // mucho oro guardado un buen rato, sin un objetivo a punto de salir
  if (d.oro < 700) M.ab = 0; if (d.oro < GUARDA || d.muerto) M.go = undefined; else M.go ??= t;
  if (d.sig && !M.ab && M.go !== undefined && t - M.go >= 45 && t - (M.uo ?? -999) >= 45 && !ob.some(q => q.en < 60)) { M.ab = 1; di('ab', {i: d.sig.i, t: 'Buen momento para volver a base', s: 'Llevas ' + mil(d.oro) + ' de oro sin gastar', hasta: t + 25}); }
  for (const m of [5, 10, 15]) if (d.cs && t >= m * 60 && t < m * 60 + 20 && nuevo('c' + m)) { const y = Math.round(d.cs.y), w = Math.round(d.cs.m), f = w - y; di('ac', {i: 1083, t: 'Minuto ' + m + ': ' + y + ' CS', s: f > 0 ? 'Te faltan ' + f + ' para tu meta de ' + w : 'Vas bien, tu meta era ' + w, hasta: t + 25}); }
  // visión: mientras hay un centinela tuyo puesto, tu puntuación de visión sube. Si deja de subir, ya no tienes ninguno
  const vi = d.vi || 0, ctl = d.ctl || 0; if (M.vi === undefined || vi > M.v0 + .04 || ctl < M.c0) { M.vi = M.vi === undefined ? Math.max(t, 60) : t; M.v0 = vi; } M.v0 = Math.min(M.v0, vi); M.c0 = ctl;
  const cada = d.cada || CADA, va = t - M.vi; if (!d.muerto && t >= 180 && va >= cada && t - (M.uv ?? -9999) >= cada) { M.uv = t; di('av', {i: ctl ? 2055 : d.obs || (d.lente ? 2055 : 3340), t: 'Pon un centinela', s: Math.floor(va / 60) + ' minutos sin visión. ' + (ctl ? 'Traes uno de control' : d.obs ? 'Usa los de tu objeto de soporte' : d.lente ? 'Compra uno de control' : 'Usa tu amuleto'), hasta: t + 40}); }
  return r;
}
return {ANTES, BAJA, CADA, GUARDA, PREPARA, SECO, VA, adelante, amenaza, contra, fuerte, revisa}; })();
/*» cambio.js */
$m.cambio = (() => { // Cambiar un objeto de tu build a media partida, solo cuando la persona lo acepta. Vale para esa partida y se puede deshacer.
const {choca} = $m.builds;
/* l = tus objetos en orden, i = el que entra. Queda como lo siguiente que compras; si ya empezaste a pagar el que sigue, o es el primero de tu build, va justo después de ese.
   Si ya era parte de tu build solo se adelanta; si no, sale uno que todavía no tienes: el que no se puede llevar junto, el que decía la opción (por) o el último.
   Devuelve {l, sale, tras} o null si no hay nada que cambiar */
function entra(l, i, {por = 0, tengo, empezado}) {
  const sig = l.find(j => !tengo(j)); if (!sig || tengo(i)) return null;
  const libre = j => l.includes(j) && !tengo(j) && !(j === sig && empezado(j)); let sale = 0;
  if (!l.includes(i)) { const c = l.filter(j => choca(i, [j])); if (c.length > 1 || c[0] && !libre(c[0])) return null; sale = c[0] || (libre(por) ? por : [...l].reverse().find(libre)); if (!sale) return null; }
  const n = l.filter(j => j !== i && j !== sale), p = n.findIndex(j => !tengo(j)), tras = p >= 0 && n[p] === sig && (p === 0 || empezado(sig)) ? sig : 0; n.splice(p < 0 ? n.length : p + (tras ? 1 : 0), 0, i);
  return n.join() === l.join() ? null : {l: n, sale, tras};
}
/* lo aceptado en esta partida. k = qué partida es, t = hasta qué segundo iba: si el reloj retrocede, es otra */
const vacio = (k, t) => ({k, t, c: [], no: []}), lee = () => { try { return JSON.parse(localStorage.getItem('flex-cambio')); } catch { return null; } };
const huella = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.charCodeAt()) >>> 0; return h.toString(36); };
function cambiosDe(k, t) { const g = lee(); return g && g.k === k && Array.isArray(g.c) && Array.isArray(g.no) && t >= g.t - 60 ? g : vacio(k, t); }
const guardaC = g => { try { localStorage.setItem('flex-cambio', JSON.stringify(g)); } catch {} };
return {cambiosDe, entra, guardaC, huella}; })();
/*» vision.js */
$m.vision = (() => { // Dónde conviene poner centinelas: pocos puntos fijos del mapa según la línea, el lado, el minuto y el objetivo que viene. Lógica pura.
// Nunca usa dónde está el rival ni qué centinelas hay puestos: es un mapa de estudio que se conoce antes de jugar.
const {objetivos, arriba} = $m.envivo;
/* en unidades del juego. f: Luxfeérica (4: solo cuando el mapa ya cambió con los dragones). Las doce salen de los archivos públicos del mapa de LoL */
const P = {rb: [11531, 3854, 1], rt: [3345, 11379, 1], wb: [10059, 6066, 1], wt: [4914, 8548, 1], ga: [4972, 3095, 1], gb: [2901, 5082, 1], ra: [9824, 11830, 1], rc: [11822, 9900, 1], kb: [9270, 2148, 4], kr: [5295, 13022, 4], tb: [2337, 9714, 4], tr: [12963, 5903, 4],
  mb: [8300, 6450], mt: [6550, 8450], db: [8750, 3520], bb: [6120, 11460], eb: [10450, 3150], et: [4350, 11800], ja: [4750, 6800], jb: [6400, 4600], qa: [10120, 8180], qb: [8470, 10380]};
/* el mapa es el mismo girado: lo que sirve al lado azul en un punto le sirve al rojo en su pareja */
const PAR = {rb: 'rt', wb: 'wt', ga: 'ra', gb: 'rc', kb: 'kr', tb: 'tr', mb: 'mt', db: 'bb', eb: 'et', ja: 'qa', jb: 'qb'}, GIRA = {...PAR, ...Object.fromEntries(Object.entries(PAR).map(([a, b]) => [b, a]))};
const L = t => t.split(' '), PRONTO = [L('rt tb wt'), L('wt wb rt rb'), L('wt wb mt mb'), L('rb eb wb'), L('rb eb wb db')], TARDE = [L('rt tb wt gb'), L('wt wb ja jb ga gb'), L('wt wb ja jb ga gb'), L('rb eb wb kb'), L('wt wb ja jb ga gb')];
const DRAGON = L('rb wb mb db eb'), FOSA = L('rt wt mt bb tb'), OTRA = [3, 1, 2, 0, 0], de = (T, r, azul) => azul ? T[r] : (r === 4 ? T[4] : T[OTRA[r]]).map(k => GIRA[k]);
/* el soporte rojo juega abajo, igual que el azul: su lista de abajo sale de la del que va arriba en el otro lado */
const lista = (T, r, azul) => !azul && r === 4 && T === PRONTO ? L('rb tr wb db') : de(T, r, azul);
/* t: segundos; r: línea (0 a 4); azul: lado; o: objetivos(). Devuelve [{id, x, y, f}] con x, y de 0 a 1 en el minimapa */
function puntos({t, r, azul, o}, tope = 6) {
  if (!o || !(r >= 0 && r < 5)) return []; const pronto = t < 840, up = arriba(o), va = q => q && q.en !== null && q.en !== undefined && q.en <= 90;
  const d = va(o.dragon) && !(pronto && r === 0), u = va(up) && !(pronto && r === 3), mio = lista(pronto ? PRONTO : TARDE, r, azul), dr = azul ? DRAGON : FOSA.map(k => GIRA[k]), fo = azul ? FOSA : DRAGON.map(k => GIRA[k]);
  const l = d && u ? L('rb wb db rt wt bb') : d ? [...dr.slice(0, 5), ...mio] : u ? [...fo.slice(0, 5), ...mio] : mio, ya = o.drag.ORDER + o.drag.CHAOS >= 2;
  return [...new Set(l)].slice(0, tope).map(id => { const [x, y, f] = P[id]; return {id, x: x / 14870, y: 1 - y / 14980, f: f === 1 || f === 4 && ya ? 1 : 0}; });
}
/* E: lo que da ordenar(); x: la partida. chapas: los tiempos que ya están sobre el minimapa, para no taparlos */
const deVivo = (E, x, chapas = [], letra = 1) => !E?.grieta || !E.yo ? [] : puntos({t: x.t || 0, r: E.yo.r, azul: E.yo.e !== 'CHAOS', o: objetivos(x)}).filter(p => !chapas.some(c => Math.abs(c[0] - p.x) < (String(c[2]).length > 5 ? .14 : .068) * letra + .018 && Math.abs(c[1] - p.y) < .031 * letra + .018));
const TODOS = P;
return {TODOS, deVivo, puntos}; })();
/*» analisis.js */
$m.analisis = (() => { // Análisis puro, sin tocar la página: detalle de partidas, tendencias y sugerencias de campeones.
const L=t=>t.split('|'),ROL=['top','jungla','mid','ADC','soporte'];
const de=(n,d=1)=>Number(n).toFixed(d).replace('.',','),mil=n=>Math.round(n).toLocaleString('es',{useGrouping:'always'}),sg=n=>(n>0?'+':n<0?'−':'')+mil(Math.abs(n));
const META=[7,6,7,7.5,0];// CS por minuto que debería tener cada línea
const ORO_CS=20,ORO_BAJA=300;// valores aproximados del juego
const OBJ={b:'el Barón',e:'el dragón anciano',d:'un dragón',h:'el Heraldo'};
const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' y '+a.at(-1),veces=n=>n===1?'1 vez':n+' veces';

/* detalle.<id>: a y b = filas "jugador|campeón|puntaje|puesto|K/D/A|participación|daño|recibido|control|centinelas|limpiados|cs|oro";
   o = "barón,dragón,heraldo,larvas,torres,inhibidores"; c = ventaja de oro por minuto; ev = "minuto,tipo,quién,víctima" (0-4 nosotros, 5-9 rival) */
function leer(id,d){
 const mn=d.t/60,fila=(x,i)=>{const[p,c,s,pos,kda,kp,dm,tk,cw,wa,wk,cs,g]=L(x),[k,dd,a]=kda.split('/').map(Number);return{p,c,r:i,s:+s,pos,k,d:dd,a,kp:+kp,dm:+dm,tk:+tk,cw:+cw,wa:+wa,wk:wk===''?NaN:+wk,cs:+cs,cm:+cs/mn,g:+g}};
 const ob=t=>{const[b,d,h,g,t2,i]=t.split(',').map(Number);return{b,d,h,g,t:t2,i}};
 const ev=(d.ev||'').split(';').filter(Boolean).map(x=>{const[m,t,q,v]=x.split(',');return{m:+m,t,q:/\d/.test(q)?+q:-1,us:/\d/.test(q)?+q<5:t==='k'?+v>4:q==='a',v:v===''||v===undefined?-1:+v}});
 const A=d.a.map(fila),B=d.b.map(fila);A.forEach((x,i)=>{const e=B[i];x.e=e;x.dg=x.g-e.g;x.t14=ev.filter(y=>y.t==='k'&&y.v===i&&y.m<14).length});
 return{id:+id,rap:!!d.rap,nc:!!d.nc,w:d.w,mn,A,B,o:d.o.map(ob),g:d.g,c:d.c?d.c.split(',').map(Number):[],ev}}
/* la misma partida vista desde el rival: así sus cinco reciben el mismo análisis */
function alReves(x){const A=x.B.map(y=>({...y})),B=x.A.map(({e,dg,t14,...y})=>y),ev=x.ev.map(e=>({...e,us:!e.us,q:e.q<0?-1:(e.q+5)%10,v:e.v<0?-1:(e.v+5)%10}));
 A.forEach((y,i)=>{y.e=B[i];y.dg=y.g-B[i].g;y.t14=ev.filter(e=>e.t==='k'&&e.v===i&&e.m<14).length});
 return{...x,w:!x.w,A,B,ev,o:[x.o[1],x.o[0]],g:[x.g[1],x.g[0]],c:x.c.map(v=>-v)}}
const baja=t=>/ lo mató |^KDA/.test(t)?t:t[0].toLowerCase()+t.slice(1);
const suma=(a,k)=>a.reduce((s,x)=>s+x[k],0);
const pico=c=>{let i=0;c.forEach((v,k)=>{if(v>c[i])i=k});return i},valle=c=>{let i=0;c.forEach((v,k)=>{if(v<c[i])i=k});return i};
/* los 4 minutos donde más oro se ganó (signo 1) o se perdió (signo -1) */
function tramo(c,s){let b=null;for(let i=0;i<c.length-1;i++){const j=Math.min(i+4,c.length-1),v=(c[j]-c[i])*s;if(!b||v>b.v)b={v,i,j}}return b}
const faltaCS=x=>META[x.r]&&x.cm<META[x.r]-.3?Math.round((META[x.r]-x.cm)*x.mn):0;

function revisar(x,P){
 const n=i=>P[x.A[i].p]||x.A[i].c,{c,w,o:[o,q],ev,A,B}=x,mal=[],bien=[],oro=[],add=(l,peso,t)=>l.push({peso,t}),fin=c.at(-1)??x.g[0]-x.g[1];
 A.forEach(y=>y.mn=x.mn);
 const mu=(a,b,us)=>ev.filter(e=>e.t==='k'&&e.m>=a&&e.m<b&&e.us===us),i1=pico(c),i0=valle(c);
 /* historia */
 let titulo,hist;
 if(!c.length){titulo=w?'Victoria':'Derrota';hist=x.rap?'Lectura rápida, recién traída. El oro minuto a minuto y lo que pasó en cada momento llegan con la lectura completa del día.':'OP.GG no dio la línea de tiempo de esta partida.'}
 else if(!w){
  const p=c.findLastIndex(v=>v>-2000);
  if(c[i1]>=2500){titulo='La tenían ganada y la soltaron';hist=`Iban ${mil(c[i1])} de oro arriba al minuto ${i1} y ${fin<0?`terminaron ${mil(-fin)} abajo`:'aun así perdieron'}.`}
  else if(c[15]<=-2000&&Math.max(...c.slice(15))<0){titulo='Se perdió desde el inicio';hist=`Al minuto 15 ya iban ${mil(-c[15])} de oro abajo y nunca lo recuperaron.`}
  else{titulo=`Pareja hasta el minuto ${p}`;hist=`En ese minuto la diferencia todavía era de menos de 2.000 de oro. Después se rompió y cerraron ${mil(-fin)} abajo.`}
 }else{
  const p=c.findLastIndex(v=>v<2000);
  if(c[i0]<=-1500){titulo='Remontada';hist=`Iban ${mil(-c[i0])} de oro abajo al minuto ${i0} y ganaron ${mil(fin)} arriba.`}
  else if(c[15]>=2000&&Math.min(...c.slice(15))>0){titulo='Ganada desde temprano';hist=`Al minuto 15 ya iban ${mil(c[15])} de oro arriba y no la soltaron.`}
  else{titulo=`Se decidió en el minuto ${Math.min(p+1,c.length-1)}`;hist=`Hasta ahí iba pareja. Desde entonces no bajaron de 2.000 de ventaja y cerraron ${mil(fin)} arriba.`}}
 /* momento clave */
 let clave=null;
 if(c.length>6){const z=tramo(c,w?1:-1),dentro=ev.filter(e=>e.m>=z.i&&e.m<z.j),ks=dentro.filter(e=>e.t==='k'),mm=ks.filter(e=>!e.us),km=ks.filter(e=>e.us),cu={};mm.forEach(e=>cu[e.v]=(cu[e.v]||0)+1);
  const cae=(us)=>{const t=dentro.filter(e=>e.t==='t'&&e.us===us).length;return[...dentro.filter(e=>OBJ[e.t]&&e.us===us).map(e=>OBJ[e.t]),t&&(t===1?'una torre':t+' torres')].filter(Boolean)};
  const obj=cae(w);clave={i:z.i,j:z.j,v:w?z.v:-z.v,t:w?`Ganaron ${mil(z.v)} de oro: ${km.length} bajas a favor y ${mm.length} en contra${obj.length?', y tomaron '+lista(obj):''}.`
   :`Perdieron ${mil(z.v)} de oro: murieron ${veces(mm.length)}${mm.length?' ('+Object.entries(cu).sort((a,b)=>b[1]-a[1]).map(([i,k])=>n(i)+(k>1?' '+k:'')).join(', ')+')':''}${obj.length?' y el rival tomó '+lista(obj):''}.`}}
 /* equipo */
 if(!w&&c[i1]>=2500){const m=mu(i1,99,false).length,t=ev.filter(e=>e.t==='t'&&e.us&&e.m>=i1).length;add(mal,20,`Con ${mil(c[i1])} de oro a favor murieron ${veces(m)} más y tumbaron ${t} torre${t===1?'':'s'}. Con ventaja se cierra tomando torres, no buscando peleas.`)}
 if(c[15]<=-1500)add(mal,12,`Salieron de la fase de líneas ${mil(-c[15])} de oro abajo (minuto 15).`);if(c[15]>=1500)add(bien,12,`Salieron de la fase de líneas ${mil(c[15])} de oro arriba (minuto 15).`);
 const e0=mu(0,14,false).length,e1=mu(0,14,true).length;if(e0>=9&&e0>=e1)add(mal,9,`Murieron ${veces(e0)} antes del minuto 14.`);else if(e0<=6&&ev.length)add(bien,7,`Solo murieron ${veces(e0)} antes del minuto 14.`);
 if(q.d-o.d>=2)add(mal,10,`Perdieron los dragones ${o.d} a ${q.d}.`);if(o.d-q.d>=2)add(bien,10,`Ganaron los dragones ${o.d} a ${q.d}.`);
 const reg=ev.filter(e=>!e.us&&'dbe'.includes(e.t)).filter(e=>mu(e.m-1,e.m+1,false).length>=2);
 if(reg.length)add(mal,8+reg.length*2,`Regalaron objetivos: ${lista(reg.map(e=>OBJ[e.t].replace('un ','el ')+' del '+e.m))} ${reg.length===1?'cayó':'cayeron'} justo después de 2 o más muertes de ustedes (el número es el minuto).`);
 if(q.b>o.b)add(mal,9,`El Barón fue del rival (${o.b} a ${q.b}).`);if(o.b>q.b)add(bien,9,`Se llevaron el Barón (${o.b} a ${q.b}).`);
 if(q.t-o.t>=4)add(mal,8,`Tumbaron ${o.t} torres y el rival ${q.t}.`);if(o.t-q.t>=4)add(bien,8,`Tumbaron ${o.t} torres contra ${q.t}.`);
 const va=suma(A,'wk'),vb=suma(B,'wk'),ca=suma(A,'cw'),cb=suma(B,'cw');if(va<vb*.75)add(mal,6,`Quitaron poca visión: ${va} centinelas limpiados contra ${vb}.`);if(ca>=cb*1.5&&ca>=15)add(bien,5,`Compraron más centinelas de control (${ca} contra ${cb}).`);
 if(w&&c.length>6){const z=tramo(c,-1);if(z.v>=4000)add(mal,14,`Casi la sueltan: del minuto ${z.i} al ${z.j} perdieron ${mil(z.v)} de oro.`)}
 /* jugadores */
 const jug=A.map((y,i)=>{const m=[],b=[],h=[],e=y.e,nm=P[y.p],kill={};ev.forEach(z=>{if(z.t==='k'&&z.v===i&&z.q>4)kill[z.q]=(kill[z.q]||0)+1});const[k0,kn]=Object.entries(kill).sort((a,b)=>b[1]-a[1])[0]||[];
  const f=faltaCS(y),dg=y.dg;
  if(y.d>=8)add(m,8+y.d-8,`Murió ${y.d} veces`);else if(y.d<=3)add(b,7,`Solo murió ${veces(y.d)}`.replace('Solo murió 0 veces','No murió'));
  if(y.t14>=3)add(m,8+y.t14-3,`Murió ${y.t14} veces antes del minuto 14`);
  if(kn>=4)add(m,7+kn-4,`${B[k0-5].c} lo mató ${kn} veces`);
  if(dg<=-1500)add(m,7+(-dg)/1000,`Quedó ${mil(-dg)} de oro debajo de su rival, ${e.c}`);if(dg>=1500)add(b,8+dg/1000,`Sacó ${mil(dg)} de oro más que su rival, ${e.c}`);
  if(f>=25)add(m,5+f/20,`Farmeó ${de(y.cm)} por minuto; en ${ROL[i]} hay que pasar de ${de(META[i],META[i]%1?1:0)}`);else if(META[i]&&y.cm>=META[i]+.5)add(b,6,`Farmeó bien: ${de(y.cm)} por minuto`);
  if(i!==4&&y.kp<40&&i!==0)add(m,6,`Estuvo en solo el ${y.kp}% de las bajas`);else if(y.kp>=65)add(b,6,`Estuvo en el ${y.kp}% de las bajas`);
  if((i===2||i===3)&&y.dm<e.dm*.65)add(m,8,`Hizo ${mil(y.dm)} de daño contra ${mil(e.dm)} de su rival`);if(i!==4&&y.dm>=e.dm*1.35)add(b,7,`Hizo ${mil(y.dm)} de daño contra ${mil(e.dm)} de su rival`);
  if(i===4){const v=y.wa+y.wk,z=e.wa+e.wk;if(v<z*.75)add(m,6,`Puso y quitó menos visión que ${e.c} (${v} contra ${z})`);else if(v>=z*1.15)add(b,6,`Ganó la visión (${v} contra ${z})`)}
  else if(y.cw<=1&&x.mn>25)add(m,3,`Compró ${y.cw||'cero'} centinela${y.cw===1?'':'s'} de control en toda la partida`);
  if(f>=15&&f*ORO_CS>=(y.d-4)*ORO_BAJA*.6)add(h,f*ORO_CS,`Recoger ${f} CS más (llegar a ${de(META[i],META[i]%1?1:0)} por minuto): unos ${mil(f*ORO_CS)} de oro.`);
  if(y.t14>=3)add(h,y.t14*ORO_BAJA,'Jugar más atrás hasta el minuto 14: cada muerte ahí también cuesta la oleada y experiencia.');
  if(y.d>=7)add(h,(y.d-4)*ORO_BAJA,`Bajar de ${y.d} a 4 muertes: unos ${mil((y.d-4)*ORO_BAJA)} de oro menos para el rival.`);
  if(i===4&&!h.length)add(h,1,'Dejar visión en el objetivo un minuto antes de que salga.');
  if(!h.length&&y.cw<=1&&i!==4)add(h,1,'Comprar un centinela de control cada vez que vuelva a base.');
  if(!h.length&&dg<=-1500)add(h,1,'Farmeó y murió normal, pero su rival sacó más oro de bajas y torres: pegarle a la torre cada vez que su rival vuelva a base.');
  if(!h.length)add(h,1,w?'Repetir esta partida: no hay nada que corregir en los números.':'Sus números no explican la derrota: buscar cómo pasar su ventaja al resto.');
  const ord=l=>l.sort((a,b)=>b.peso-a.peso).map(z=>z.t);
  /* pros y contras de su nota: lo de arriba más cómo quedó frente a los otros nueve */
  const pro=[...b],con=[...m],todos=[...A,...B],pd=y.dm/Math.max(1,suma(A,'dm')),kda=(y.k+y.a)/Math.max(1,y.d);
  if(kda>=4)add(pro,6.5,`KDA de ${de(kda)}: ${y.k+y.a} bajas y asistencias por ${y.d===1?'1 muerte':y.d+' muertes'}`);else if(kda<1.5)add(con,7.5,`KDA de ${de(kda)}: ${y.k+y.a} bajas y asistencias por ${y.d===1?'1 muerte':y.d+' muertes'}`);
  if(y.d>=6&&todos.every(z=>z===y||z.d<y.d))add(con,8.5,'Fue quien más murió de los diez');
  if(todos.every(z=>z===y||z.dm<y.dm))add(pro,8,`Hizo más daño que nadie en la partida (${mil(y.dm)})`);else if(i!==4&&pd>=.27)add(pro,6,`Hizo el ${Math.round(pd*100)}% del daño del equipo`);else if(i!==4&&pd<=(i===1?.12:.15))add(con,5.5,`Hizo solo el ${Math.round(pd*100)}% del daño del equipo`);
  if((i<2||i===4)&&y.tk&&todos.every(z=>z===y||z.tk<y.tk))add(pro,5,`Fue quien más daño aguantó (${mil(y.tk)})`);
  if(dg>=500&&dg<1500)add(pro,4,`Sacó ${mil(dg)} de oro más que ${e.c}`);else if(dg<=-500&&dg>-1500)add(con,4,`Quedó ${mil(-dg)} de oro debajo de ${e.c}`);
  if(i===0&&y.kp<30)add(con,4,`Estuvo en el ${y.kp}% de las bajas`);
  /* si un lado queda vacío: su mejor o su peor número frente a su rival directo */
  if(!pro.length||!con.length){const met=[['daño',y.dm,e.dm],['bajas y asistencias',y.k+y.a,e.k+e.a],['oro',y.g,e.g],['centinelas puestos',y.wa,e.wa],...(i===4?[]:[['CS',y.cs,e.cs]])].map(([t,u,v])=>({t:`${t} (${mil(u)} contra ${mil(v)})`,r:(u+1)/(v+1)})).concat([{t:`muertes (${y.d} contra ${e.d})`,r:(e.d+1)/(y.d+1),d:1}]).sort((a,b)=>b.r-a.r),hi=met[0],lo=met.at(-1);
   if(!pro.length&&hi.r>1.02)add(pro,1,`Lo mejor: ${hi.d?'menos':'más'} ${hi.t} que ${e.c}`.replace(/ \((.*)\) que (.*)$/,' que $2 ($1)'));
   if(!con.length&&lo.r<.98)add(con,1,`Lo más flojo: ${lo.d?'más':'menos'} ${lo.t} que ${e.c}`.replace(/ \((.*)\) que (.*)$/,' que $2 ($1)'))}
  if(nm){m.filter(z=>z.peso>=9).slice(0,1).forEach(z=>add(mal,z.peso-1,nm+': '+baja(z.t)+'.'));b.filter(z=>z.peso>=9.5).slice(0,1).forEach(z=>add(bien,z.peso-2,nm+': '+baja(z.t)+'.'))}
  /* qué hacer la próxima, con el dato y el cómo. Si no hubo fallos: lo que menos le salió frente a su rival y lo que hay que repetir */
  const meta=de(META[i],META[i]%1?1:0),pasos=[],paso=(id,peso,t,c)=>pasos.push({id,peso,t,c,k:'mej'});
  if(f>=15)paso('cs',f*ORO_CS,`Recoger ${f} CS más`,`Farmeó ${de(y.cm)} por minuto y la meta es ${meta}. Son unos ${mil(f*ORO_CS)} de oro. ${i===1?'Entre un gank y otro, limpiar los campamentos que ya salieron.':'Después de cada pelea, limpiar la oleada más cercana antes de volver a base.'}`);
  if(y.t14>=3)paso('t14',y.t14*ORO_BAJA,'Morir menos en la fase de líneas',`Murió ${y.t14} veces antes del minuto 14${kn>=2?`, y ${B[k0-5].c} lo mató ${kn} en total`:''}. Sin visión del jungla rival, quedarse de su lado del río.`);
  if(y.d>=6)paso('mue',(y.d-4)*ORO_BAJA,`Bajar de ${y.d} a 4 muertes`,`Le dio al rival unos ${mil((y.d-4)*ORO_BAJA)} de oro de más. ${kn>=3?`${B[k0-5].c} lo mató ${kn} veces: revisar dónde está antes de avanzar.`:'Antes de avanzar, contar cuántos rivales se ven en el mapa.'}`);
  if(i!==4&&y.cw<=1&&x.mn>20)paso('ctl',350,'Comprar un centinela de control en cada vuelta a base',`Compró ${y.cw||'cero'} en ${Math.round(x.mn)} minutos. Cuesta 75 de oro y avisa por dónde llega el rival.`);
  if(i===4&&y.wa+y.wk<(e.wa+e.wk)*.75)paso('vis',700,'Poner más visión',`Puso y quitó ${y.wa+y.wk} contra ${e.wa+e.wk} de ${e.c}. Un minuto antes de cada dragón, dejar dos centinelas en su entrada.`);
  if(i!==0&&i!==4&&y.kp<40)paso('kp',500,'Llegar a más peleas',`Estuvo en el ${y.kp}% de las bajas. Si ve una pelea cerca, empujar la oleada y moverse.`);
  if(dg<=-1500&&f<15&&y.d<6)paso('oro',450,'Convertir en oro el tiempo libre',`Quedó ${mil(-dg)} de oro debajo de ${e.c}, aunque farmeó y murió normal. Cuando su rival vuelva a base, pegarle a la torre.`);
  pasos.sort((a,b)=>b.peso-a.peso);
  if(!pasos.length){const fl=[['wa',y.wa,e.wa,`Poner más centinelas`,`Puso ${y.wa} y ${e.c} puso ${e.wa}. Con usar el amuleto cada vez que carga, lo alcanza.`],['dm',y.dm,e.dm,'Pegar más en las peleas',`Hizo ${mil(y.dm)} de daño y ${e.c} hizo ${mil(e.dm)}. Buscar a quien tenga cerca sin arriesgarse, y no guardar habilidades.`],['ka',y.k+y.a,e.k+e.a,'Entrar en más bajas',`Tuvo ${y.k+y.a} entre bajas y asistencias y ${e.c} tuvo ${e.k+e.a}. Moverse con el equipo cuando sale un dragón o el Barón.`],...(i===4?[]:[['cs',y.cs,e.cs,'Ganarle en farmeo a su rival',`Sacó ${y.cs} CS y ${e.c} sacó ${e.cs}. Es lo más fácil de subir: no dejar perder las oleadas de su línea.`]]),['g',y.g,e.g,'Sacar más oro que su rival',`Terminó con ${mil(y.g)} de oro y ${e.c} con ${mil(e.g)}. Torres y placas son la forma más segura.`]].map(q=>({r:(q[1]+1)/(q[2]+1),q})).filter(q=>i!==4||q.q[0]!=='dm').sort((a,b)=>a.r-b.r)[0];
   pasos.push(fl.r<.95?{t:fl.q[3],c:'No hubo fallos graves; esto fue lo menos fuerte. '+fl.q[4],k:'mej'}:{t:'Usar esa ventaja antes',c:`Superó a ${e.c} en todos los números. Con esa ventaja, ir a ayudar a otra línea o a tomar torres apenas la tenga.`,k:'mej'})}
  const re=ord([...pro]).slice(0,2);if(!pasos.some(q=>q.peso)&&re.length)pasos.push({t:'Repetir lo que salió bien',c:re[0]+(re[1]?(/^hi/i.test(re[1])?' e ':' y ')+baja(re[1]):'')+'. '+(w?'Así ayudó a ganar.':'No alcanzó esta vez, pero es el camino.'),k:'rep'});
  return{...y,nm,f,pasos:pasos.slice(0,2),todos:pasos,mal:ord(m).slice(0,3),bien:ord(b).slice(0,2),pro:ord(pro).slice(0,4),con:ord(con).slice(0,4),hacer:ord(h)[0]}});
 /* oro */
 jug.filter(y=>y.nm&&y.f>=20).forEach(y=>add(oro,y.f*ORO_CS,`${y.nm} farmeó ${de(y.cm)} por minuto. Con ${de(META[y.r],META[y.r]%1?1:0)} habría sumado ${y.f} CS, unos ${mil(y.f*ORO_CS)} de oro.`));
 const md=suma(A,'d'),mr=suma(B,'d');if(md>mr)add(oro,(md-mr)*ORO_BAJA,`Murieron ${md-mr} veces más que el rival: unos ${mil((md-mr)*ORO_BAJA)} de oro regalados, sin contar rachas.`);
 {const t=jug.filter(y=>y.nm&&y.d>=8).sort((a,b)=>b.d-a.d)[0];if(t)add(oro,(t.d-4)*ORO_BAJA,`${t.nm} murió ${t.d} veces. Con 4, el rival recibe unos ${mil((t.d-4)*ORO_BAJA)} de oro menos.`)}
 if(q.t-o.t>=3)add(oro,1500,`El rival tumbó ${q.t-o.t} torres más. Después de ganar una pelea, vayan por la torre más cercana antes de volver a base.`);
 if(!w&&c[i1]>=2500)add(oro,2500,`Desde el minuto ${i1}, con ventaja: agrupar, visión en Barón y dragón, y nadie solo en una línea lateral.`);
 if(!oro.length)add(oro,1,'En esta partida no dejaron oro claro sobre la mesa: farmeo, muertes y torres estuvieron en orden.');
 const top=(l,k)=>l.sort((a,b)=>b.peso-a.peso).slice(0,k).map(z=>z.t);
 return{titulo,hist,clave,mal:top(mal,6),bien:top(bien,5),oro:top(oro,4),jug,vs:[['Oro',x.g[0],x.g[1]],['Daño a campeones',suma(A,'dm'),suma(B,'dm')],['Bajas',suma(A,'k'),suma(B,'k')],['Torres',o.t,q.t],['Dragones',o.d,q.d],['Barones',o.b,q.b],['CS',suma(A,'cs'),suma(B,'cs')],['Centinelas de control',ca,cb],['Centinelas limpiados',va,vb]].filter(z=>!isNaN(z[1]))}}

/* qué pasa en un minuto, para la gráfica */
function minuto(x,m,P){const nom=i=>i<5?P[x.A[i].p]||x.A[i].c:x.B[i-5].c,e=x.ev.filter(y=>y.m===m),t=[];
 const N={b:'Barón',e:'Dragón anciano',d:'Dragón',h:'Heraldo',g:'Larvas',t:'Torre',i:'Inhibidor'};
 for(const us of[true,false]){const c={};e.filter(y=>y.us===us&&N[y.t]).forEach(y=>c[y.t]=(c[y.t]||0)+1);const s=Object.entries(c).map(([k,v])=>N[k]+(v>1?' x'+v:''));if(s.length)t.push([us,s.join(', ')])}
 const k=e.filter(y=>y.t==='k');if(k.length)t.push([null,k.map(y=>y.q<0?nom(y.v)+' murió por una torre o un monstruo':nom(y.q)+' mató a '+nom(y.v)).join('; ')]);return t}

/* todas las partidas con detalle */
function tendencias(X,P){
 const lo=X.filter(x=>!x.w),con=X.filter(x=>x.c.length>15),soltadas=lo.filter(x=>x.c.length&&Math.max(...x.c)>=3000),pr=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:0;
 const ab=con.filter(x=>x.c[15]>0),jug={};
 X.forEach(x=>x.A.forEach(y=>{if(!P[y.p])return;const j=jug[y.p]??=[];j.push({...y,mn:x.mn,w:x.w,rap:!x.ev.length})}));
 return{n:X.length,lo:lo.length,soltadas,arriba15:[ab.filter(x=>x.w).length,ab.length],v15:pr(con.filter(x=>x.w).map(x=>x.c[15])),d15:pr(con.filter(x=>!x.w).map(x=>x.c[15])),
  jug:Object.entries(jug).map(([p,a])=>{const con=a.filter(y=>META[y.r]),cs=con.length?pr(con.map(y=>y.cm)):null,f=pr(con.map(y=>Math.max(0,META[y.r]-y.cm)*y.mn*ORO_CS)),d=pr(a.map(y=>y.d)),lee=a.filter(y=>!y.rap),md=Math.max(0,d-4)*ORO_BAJA,s=a.filter(y=>y.r===4).length>a.length/2,t=pr(lee.map(y=>y.t14));
   const sub=s?(d>=5?['mu','Morir menos: cada muerte de más es oro y visión que pierde el equipo']:['ok','Va bien: mantener visión y pocas muertes']):f<500&&md<500?['ok','Va bien: convertir su ventaja en torres']:f>=md?['cs',`Farmear: le faltan unos ${mil(f)} de oro por partida en súbditos`]:['mu',`Morir menos: regala unos ${mil(md)} de oro por partida`];
   return{p,n:a.length,gm:pr(a.map(y=>y.dg/y.mn)),cs,meta:con.length?pr(con.map(y=>META[y.r])):null,d,t14:t,sub:sub[1],k:sub[0]}}).sort((a,b)=>b.n-a.n)}}

/* ---------- estilos de campeón ---------- */
const E={
 T:['tanques',"Amumu|Cho'Gath|Dr. Mundo|Galio|Gragas|K'Sante|Malphite|Maokai|Nautilus|Nunu & Willump|Ornn|Poppy|Rammus|Sejuani|Shen|Singed|Sion|Skarner|Tahm Kench|Zac|Jarvan IV|Udyr|Leona|Alistar|Braum|Rell"],
 L:['luchadores de pelea',"Aatrox|Ambessa|Briar|Darius|Garen|Gangplank|Gnar|Hecarim|Illaoi|Jarvan IV|Kled|Lee Sin|Mordekaiser|Nasus|Olaf|Pantheon|Rek'Sai|Renekton|Rumble|Sett|Shyvana|Skarner|Trundle|Udyr|Urgot|Vi|Volibear|Warwick|Wukong|Xin Zhao|Yorick|Zaahen"],
 D:['duelistas',"Bel'Veth|Camille|Fiora|Graves|Gwen|Irelia|Jax|Kayn|Lee Sin|Master Yi|Nilah|Nocturne|Quinn|Riven|Sylas|Tryndamere|Viego|Yasuo|Yone|Kindred|Aatrox|Vayne"],
 A:['asesinos',"Akali|Akshan|Diana|Ekko|Elise|Evelynn|Fizz|Kassadin|Katarina|Kayn|Kha'Zix|LeBlanc|Locke|Naafiri|Nidalee|Nocturne|Pyke|Qiyana|Rengar|Shaco|Talon|Zed"],
 R:['magos que atrapan',"Ahri|Annie|Aurora|Ekko|Fiddlesticks|LeBlanc|Lissandra|Lux|Neeko|Sylas|Syndra|Twisted Fate|Veigar|Vex|Zoe|Galio|Mel"],
 C:['magos de control',"Anivia|Aurelion Sol|Azir|Brand|Cassiopeia|Fiddlesticks|Heimerdinger|Hwei|Karthus|Kayle|Kennen|Lillia|Malzahar|Mel|Morgana|Orianna|Rumble|Ryze|Swain|Syndra|Taliyah|Teemo|Viktor|Vladimir|Zyra"],
 P:['campeones de alcance',"Brand|Corki|Ezreal|Hwei|Jayce|Karma|Lux|Vel'Koz|Xerath|Ziggs|Zoe|Caitlyn|Zyra"],
 H:['tiradores que escalan',"Aphelios|Jinx|Kai'Sa|Kog'Maw|Sivir|Smolder|Tristana|Twitch|Vayne|Xayah|Yunara|Zeri|Kayle|Kindred"],
 U:['tiradores de utilidad',"Ashe|Caitlyn|Corki|Ezreal|Jhin|Miss Fortune|Senna|Sivir|Varus"],
 M:['tiradores de pelea corta',"Akshan|Draven|Graves|Kai'Sa|Kalista|Kindred|Lucian|Nilah|Quinn|Samira|Tristana"],
 S:['encantadores',"Ivern|Janna|Karma|Lulu|Milio|Nami|Renata Glasc|Senna|Seraphine|Sona|Soraka|Taric|Yuumi|Zilean"],
 I:['soportes que inician',"Alistar|Bard|Blitzcrank|Braum|Leona|Maokai|Morgana|Nautilus|Neeko|Poppy|Pyke|Rakan|Rell|Tahm Kench|Taric|Thresh"]};
const ESTILO=Object.fromEntries(Object.entries(E).map(([k,[n,c]])=>[k,{n,c:L(c)}]));
const estilos=c=>Object.keys(ESTILO).filter(k=>ESTILO[k].c.includes(c));
const EN={T:[0,1,2,4],L:[0,1],D:[0,1,2],A:[0,1,2],R:[2,4],C:[0,1,2,4],P:[2,3,4],H:[3],U:[3],M:[1,3],S:[4],I:[4]};// líneas donde cuenta cada estilo
const PTS={'S+':1,S:.75,A:.45,B:.1,C:-.4,D:-.8},adj=(w,l)=>(w+5)/(w+l+10);
/* tier.actual.r[línea] = "campeón/tier/victorias/uso/baneo/partidas/counter+counter|…" */
const lineas=t=>t?.L||(t?.r||[]).map(r=>L(r).map(x=>{const[c,k,w,p,b,n,q]=x.split('/');return{c,t:k,w:+w,p:+p,b:+b,n:+n,q:(q||'').split('+').filter(Boolean)}}));
/* juega = [{c,w,l}] campeones que usa en esa línea; fila = tier list de la línea; lista = su lista de Flex; muere = muertes por partida */
function sugerir({juega,fila,lista,muere,r:linea,sabe=()=>0}){
 const est=c=>estilos(c).filter(k=>EN[k].includes(linea));
 const tot=juega.reduce((s,x)=>s+x.w+x.l,0),st={};
 juega.forEach(x=>est(x.c).forEach(k=>{const y=st[k]??={k,w:0,l:0,c:[]};y.w+=x.w;y.l+=x.l;y.c.push(x)}));
 const per=Object.values(st).map(y=>({...y,n:y.w+y.l,sh:(y.w+y.l)/Math.max(1,tot),c:y.c.sort((a,b)=>b.w+b.l-a.w-a.l)})).sort((a,b)=>b.n-a.n);
 const T=Object.fromEntries(fila.map(x=>[x.c,x])),R=Object.fromEntries(juega.map(x=>[x.c,x])),nuevos=[];
 if(tot>=8)for(const x of fila){
  if(lista.includes(x.c)||x.p<1||(PTS[x.t]??-1)<.4)continue;const r=R[x.c],n=r?r.w+r.l:0;if(n>=4&&adj(r.w,r.l)<.5)continue;
  const f=est(x.c).map(k=>per.find(y=>y.k===k)).filter(y=>y&&y.n>=6&&adj(y.w,y.l)>=.47&&y.c.some(z=>z.c!==x.c)).map(y=>({y,v:Math.min(1,y.sh*1.4)+(adj(y.w,y.l)-.5)*4})).sort((a,b)=>b.v-a.v)[0];if(!f||f.v<.25)continue;
  const dura=muere>=7&&est(x.c).some(k=>k==='T'||k==='L'),fragil=muere>=7&&!dura&&adj(f.y.w,f.y.l)<.55;
  nuevos.push({...x,e:f.y,r:n?r:null,dura,v:f.v+PTS[x.t]+(x.w-50)*.1+(n>=4?(adj(r.w,r.l)-.5)*5:0)+(dura?.25:0)-(fragil?.6:0)+sabe(x.c,n)*.06})}
 nuevos.sort((a,b)=>b.v-a.v);
 const pts=x=>PTS[x.t]??0;
 return{tot,per,mal:tot>=8&&!per.some(y=>y.n>=6&&adj(y.w,y.l)>=.47),nuevos:nuevos.slice(0,4),suyos:lista.map(c=>({c,x:T[c]||null,r:R[c]||null})).sort((a,b)=>(b.x?pts(b.x)+b.x.w/100:-2)-(a.x?pts(a.x)+a.x.w/100:-2))}}
return {ESTILO, META, PTS, adj, alReves, de, estilos, leer, lineas, mil, minuto, revisar, sg, sugerir, tendencias}; })();
/*» encaje.js */
$m.encaje = (() => { // Cómo encaja un campeón con cada compañero y contra cada rival, siempre con su motivo. Lógica pura, salvo la lectura de parejas en OP.GG.
const API = 'https://lol-api-champion.op.gg/api/global/champions/ranked/', LIN = ['top', 'jungle', 'mid', 'adc', 'support'], POS = ['TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT'];
const L = t => t.split('|');
const TANQUES = L("Kog'Maw|Vayne|Fiora|Gwen|Trundle|Cassiopeia|Brand|Lillia|Bel'Veth|Master Yi|Varus");
const PROTEGE = L('Lulu|Janna|Milio|Braum|Thresh|Alistar|Poppy|Taric|Renata Glasc|Tahm Kench|Shen|Karma|Morgana');
const CORTA = L('Janna|Gragas|Poppy|Milio|Xayah|Morgana|Anivia|Vex|Cassiopeia|Taliyah');
const LEVANTA = L("Malphite|Gragas|Alistar|Rakan|Nautilus|Wukong|Zac|Ornn|Jarvan IV|Vi|Cho'Gath|Janna|Gnar|Poppy|Sion|Rell|K'Sante|Orianna");
const ARMADURA = L('Malphite|Rammus|Shen|Jax'), MAGICA = L('Galio|Kassadin|Dr. Mundo');
const PAREJAS = {'Rakan|Xayah': 'Sus habilidades se potencian entre sí', 'Lucian|Nami': 'Nami potencia los dos disparos de Lucian', 'Braum|Lucian': 'Lucian activa rápido la pasiva de Braum', "Kog'Maw|Lulu": "Lulu protege y acelera a Kog'Maw", 'Master Yi|Taric': 'Taric vuelve invulnerable a Yi mientras pelea'};
const de = (n, d = 0) => n.toFixed(d).replace('.', ','), mil = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
const NIVEL = v => v >= 2.5 ? ['Muy bien', 'mb'] : v >= .8 ? ['Bien', 'mb'] : v > -.8 ? ['Parejo', ''] : v > -2.5 ? ['Cuesta', 'mm'] : ['Mal', 'mm'];

/* parejas de un campeón en su línea: las diez más jugadas con cada rol, en todos los rangos (por rango hay muy pocas partidas) */
const guarda = new Map();
function parejas(num, r, al) {
  const id = num + '/' + r, g = guarda.get(id); if (g) { if (!('v' in g) && al) g.al.add(al); return g.v ?? null; }
  const x = {al: new Set(al ? [al] : [])}; guarda.set(id, x);
  const baja = async n => { try { const q = await fetch(API + num + '/' + LIN[r] + '/synergies?tier=all', {signal: AbortSignal.timeout(9000), referrerPolicy: 'no-referrer', credentials: 'omit'}); if (!q.ok) throw Error(q.status); return (await q.json()).data; } catch (e) { if (n) return baja(n - 1); throw e; } };
  baja(1).then(d => { const l = d.map(y => ({c: y.synergy_champion_id, r: POS.indexOf(y.synergy_position), n: y.play, w: y.win})).filter(y => y.r >= 0 && y.n > 0), n = l.reduce((a, y) => a + y.n, 0); x.v = {l, m: n ? l.reduce((a, y) => a + y.w, 0) / n : .5}; }, () => { x.v = false; setTimeout(() => guarda.delete(id), 30000); }).then(() => x.al.forEach(f => f()));
  return null;
}
/* cuánto ganan juntos por encima de lo que se espera de los dos, en puntos; con pocas partidas pesa menos */
function dato(na, ra, nb, rb, A, B) {
  const y = A && A.l.find(q => q.c === nb && q.r === rb) || B && B.l.find(q => q.c === na && q.r === ra); if (!y || y.n < 100) return null;
  const esp = (A ? A.m : .5) + (B ? B.m : .5) - .5; return {v: (y.w - y.n * esp) / (y.n + 400) * 100, p: y.w / y.n * 100, n: y.n};
}
const orden = m => m.sort((a, b) => Math.abs(b.v) - Math.abs(a.v)), junta = m => ({v: m.reduce((a, b) => a + b.v, 0), t: orden(m).slice(0, 2).map(b => b.t)});
/* a y b: {c, r, num}; A y B: sus parejas leídas; eq: [ganadas, perdidas] de ustedes con esa pareja; T: etiquetas de campeones */
function sinergia(a, b, A, B, eq, T) {
  const m = [], si = (v, t) => m.push({v, t}), d = dato(a.num, a.r, b.num, b.r, A, B), k = [a.c, b.c].sort().join('|');
  if (d) si(d.v, `Juntos ganan ${de(d.p)}% en ${mil(d.n)} partidas` + (Math.abs(d.v) >= .8 ? d.v > 0 ? ', más de lo normal' : ', menos de lo normal' : ''));
  if (eq && eq[0] + eq[1] > 1) si(((eq[0] + 3) / (eq[0] + eq[1] + 6) - .5) * 12, `Ustedes van ${eq[0]}-${eq[1]} con esta pareja`);
  if (PAREJAS[k]) si(1.6, PAREJAS[k]);
  for (const [x, y] of [[a, b], [b, a]]) {
    if (PAREJAS[k]) break;
    if (y.c === 'Yasuo' && LEVANTA.includes(x.c)) si(1.8, `${x.c} levanta y Yasuo puede usar su definitiva`);
    else if (PROTEGE.includes(x.c) && T.STILL.includes(y.c)) si(1.3, `${x.c} protege a ${y.c}, que no tiene escape`);
    else if (T.HOOK.includes(x.c) && T.DIVE.includes(y.c)) si(1, `Si ${x.c} agarra a alguien, ${y.c} llega a rematar`);
    else if (T.INIT.includes(x.c) && T.DIVE.includes(y.c) && !T.INIT.includes(y.c)) si(1, `${x.c} inicia y ${y.c} entra detrás`);
    else if (T.FRONT.includes(x.c) && T.STILL.includes(y.c)) si(.8, `${x.c} le hace frente a ${y.c}`);
  }
  if (a.r + b.r === 7 && a.r > 2 && b.r > 2 && T.STILL.includes(a.c) && T.STILL.includes(b.c)) si(-1.5, 'Ninguno de los dos tiene escape en la línea de bot');
  return {...junta(m), n: d?.n || 0, sin: !m.length};
}
/* con quién le va mejor de ese rol; libre dice si todavía se puede elegir */
function mejores(a, r, A, nom, libre) {
  if (!A) return []; return A.l.filter(y => y.r === r && y.n >= 200).map(y => ({c: nom(y.c), v: (y.w - y.n * A.m) / (y.n + 400), p: y.w / y.n * 100})).filter(y => y.c && y.v > 0 && libre(y.c)).sort((x, y) => y.v - x.v).slice(0, 2);
}
/* a contra el rival e. duelo: {w: %, n} de la línea, mio: {w, l} del jugador contra ese campeón, solo si van a la misma línea */
function contra(a, e, duelo, mio, nombre, T) {
  const m = [], si = (v, t) => m.push({v, t}), linea = a.r === e.r, x = linea ? .6 : 1;
  if (duelo) si((duelo.w - 50) * duelo.n / (duelo.n + 150), `En línea gana ${de(duelo.w)}% de ${mil(duelo.n)} partidas`);
  if (mio) si(((mio.w + 3) / (mio.w + mio.l + 6) - .5) * 12, `${nombre} va ${mio.w}-${mio.l} contra ${e.c} en SoloQ`);
  if (T.STILL.includes(a.c)) { if (T.HOOK.includes(e.c)) si(-1.6 * x, `No tiene escape contra el gancho de ${e.c}`); else if (T.DIVE.includes(e.c)) si(-1.6 * x, `${e.c} le salta encima y no tiene escape`); }
  if (T.STILL.includes(e.c)) { if (T.HOOK.includes(a.c)) si(1.4 * x, `Su gancho agarra a ${e.c}, que no tiene escape`); else if (T.DIVE.includes(a.c)) si(1.4 * x, `Llega fácil a ${e.c}, que no tiene escape`); }
  if (PROTEGE.includes(a.c) && T.DIVE.includes(e.c)) si(1.3 * x, `Protege a los suyos de ${e.c}`);
  else if (CORTA.includes(a.c) && T.INIT.includes(e.c)) si(1 * x, `Frena la entrada de ${e.c}`);
  if (PROTEGE.includes(e.c) && T.DIVE.includes(a.c)) si(-1 * x, `${e.c} protege de sus entradas`);
  else if (CORTA.includes(e.c) && T.INIT.includes(a.c)) si(-1 * x, `${e.c} frena su entrada`);
  if (TANQUES.includes(a.c) && T.FRONT.includes(e.c)) si(1.3 * x, `Derrite a ${e.c}`);
  if (TANQUES.includes(e.c) && T.FRONT.includes(a.c)) si(-1.3 * x, `${e.c} lo derrite`);
  if (ARMADURA.includes(a.c) && T.phys(e.c)) si(1 * x, `Aguanta bien el daño físico de ${e.c}`);
  if (MAGICA.includes(a.c) && T.mag(e.c)) si(1 * x, `Aguanta bien el daño mágico de ${e.c}`);
  return {...junta(m), sin: !m.length};
}
return {NIVEL, PROTEGE, contra, dato, mejores, parejas, sinergia}; })();
/*» plan.js */
$m.plan = (() => { // El plan corto de un draft completo: quién inicia, a quién cuidar y qué objetivo buscar primero. Lógica pura: sale de los diez campeones.
const {FRONT, INIT, HOOK, DIVE, STILL} = $m.campeones;
const {estilos} = $m.analisis;
const {PROTEGE} = $m.encaje;
const L = t => t.split('|'), yy = l => l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + (/^h?i(?!e)/i.test(l.at(-1)) ? ' e ' : ' y ') + l.at(-1);
/* con estos se empieza una pelea de cinco: control en grupo o una entrada que no se puede ignorar */
const FUERTE = L("Alistar|Amumu|Diana|Fiddlesticks|Galio|Gnar|Gragas|Hecarim|Jarvan IV|Kennen|Leona|Malphite|Maokai|Nautilus|Neeko|Nocturne|Nunu & Willump|Ornn|Rakan|Rammus|Rell|Sejuani|Shyvana|Sion|Skarner|Vi|Wukong|Zac");
/* empiezan desde lejos: si aciertan, el resto entra */
const LEJOS = L('Ahri|Ashe|Bard|Lissandra|Lux|Morgana|Nami|Neeko|Seraphine|Sona|Syndra|Twisted Fate|Varus|Zoe|Zyra|Elise|Anivia|Annie');
const fuerza = (c, r) => (FUERTE.includes(c) ? 4 : HOOK.includes(c) ? 3 : INIT.includes(c) ? LEJOS.includes(c) ? 1.5 : 2.5 : 0) + (FUERTE.includes(c) && FRONT.includes(c) ? .6 : 0) + (r === 1 ? .3 : r === 3 ? -.8 : r === 2 ? -.2 : 0);
/* cuánto le conviene a un campeón que la partida sea corta (+) o larga (−) */
const pronto = c => { const e = estilos(c); return (e.includes('L') || e.includes('A') || e.includes('M') || e.includes('D') ? 1 : 0) - (e.includes('H') ? 1.5 : 0); };
const LARVAS = 'Larvas y Heraldo', DRAGON = 'Dragones';

/* ch y en: campeones por línea ('' si falta). duelo(r): {w: % que gana nuestro campeón en su línea, n: partidas} o null */
function planear({ch, en = [], duelo = () => null}) {
  if (ch.length !== 5 || ch.some(c => !c)) return null; const E = en.filter(Boolean);
  const l = ch.map((c, r) => ({c, r, v: fuerza(c, r)})).filter(x => x.v > 0).sort((a, b) => b.v - a.v);
  /* a quién cuidar: el tirador; si en esa línea no va uno que pegue desde atrás, el mago de mid */
  const pega = c => estilos(c).some(k => 'HUM'.includes(k)), atras = c => estilos(c).some(k => 'HUCPR'.includes(k)), d = pega(ch[3]) || !atras(ch[2]) ? 3 : 2, a = l.find(x => x.r !== d) || l[0] || null;
  const salta = E.filter(c => DIVE.includes(c)), gancho = E.filter(c => HOOK.includes(c)), de = [...salta, ...gancho].slice(0, 2), otros = [4, 0, 1, 2, 3].filter(r => r !== d);
  const con = otros.find(r => PROTEGE.includes(ch[r])) ?? (a?.r !== 4 ? 4 : otros.find(r => r !== 4 && FRONT.includes(ch[r])) ?? -1);
  /* quién entra detrás de quien inicia */
  const sigue = a ? [1, 0, 2, 4, 3].find(r => r !== a.r && r !== d && r !== con && DIVE.includes(ch[r])) ?? l.find(x => x.r !== a.r && x.r !== d && x.r !== con && x.v >= 2)?.r ?? -1 : -1;
  return {ini: a && {r: a.r, c: a.c, lejos: a.v < 2.2, sigue}, cuida: {r: d, c: ch[d], con, de, quieto: STILL.includes(ch[d])}, obj: primero(ch, en, duelo)};
}
/* qué lado del mapa conviene primero: manda la línea con ventaja clara; si no hay, si conviene una partida corta o larga */
function primero(ch, en, duelo) {
  const v = [0, 3].map(r => { const q = en[r] && duelo(r); return q && q.n >= 200 ? {r, d: (q.w - 50) * q.n / (q.n + 200), w: q.w} : null; }).filter(Boolean).sort((a, b) => b.d - a.d), m = v[0];
  if (m && m.d >= 1.5) return m.r ? {k: DRAGON, r: 3, por: ch[3] + ' le gana el ' + Math.round(m.w) + '% a ' + en[3] + ' en su línea: usen esa ventaja abajo'} : {k: LARVAS, r: 0, por: ch[0] + ' le gana el ' + Math.round(m.w) + '% a ' + en[0] + ' en su línea: usen esa ventaja arriba'};
  const s = ch.reduce((a, c) => a + pronto(c), 0), E = en.filter(Boolean), z = E.length === 5 ? E.reduce((a, c) => a + pronto(c), 0) : null, crece = l => l.filter(c => estilos(c).includes('H')), su = crece(E), mio = crece(ch);
  if (z !== null && s - z >= 1.5) return {k: LARVAS, r: 0, por: 'Pegan antes que el rival' + (su.length ? ', y ' + su[0] + ' crece con los minutos' : '') + ': conviertan eso en torres'};
  if (z !== null && z - s >= 1.5) return {k: DRAGON, r: 3, por: 'El rival pega antes: aguanten la línea y sumen dragones' + (mio.length ? ' hasta que ' + mio[0] + ' tenga sus objetos' : '')};
  if (HOOK.includes(ch[4]) || FUERTE.includes(ch[4])) return {k: DRAGON, r: 3, por: ch[4] + ' puede abrir una jugada abajo antes de que salga'};
  if (mio.length) return {k: DRAGON, r: 3, por: mio[0] + ' crece con los minutos, y el alma se gana con tiempo'};
  if (s >= 3) return {k: LARVAS, r: 0, por: 'Casi todos pegan fuerte temprano: conviertan eso en torres'};
  return {k: DRAGON, r: 3, por: 'Ninguna línea saca ventaja clara: lleguen juntos y un minuto antes'};
}
/* las tres frases. quien(r): el nombre de quien va en esa línea, o ''. yo: la línea de quien mira, o -1 */
function frases(p, ch, quien = () => '', yo = -1) {
  const n = r => { const q = quien(r); return q ? q + ' con ' + ch[r] : ch[r]; }, i = p.ini, d = p.cuida, uno = !!i && i.r === d.r;
  return [
    i ? {t: i.r === yo ? 'Inicias tú con ' + ch[i.r] : 'Inicia ' + n(i.r), c: ch[i.r], s: (i.lejos ? 'Desde lejos: si acierta, entran todos.' : 'Entra primero cuando estén los cinco cerca.').replace('acierta', i.r === yo ? 'aciertas' : 'acierta') + (i.sigue === yo && yo >= 0 ? ' Tú vas justo detrás.' : i.sigue >= 0 ? ' ' + ch[i.sigue] + ' va justo detrás.' : '')} : {t: 'Nadie inicia', c: '', s: 'Dejen que entre el rival y respondan. Peleen solo si son más.'},
    {t: d.r === yo ? 'Te cuidan a ti' : 'Cuiden a ' + n(d.r), c: d.c, s: (d.de.length ? yy(d.de) + (d.de.length > 1 ? ' van' : ' va') + (d.r === yo ? ' por ti.' : ' por ' + d.c + '.') : uno ? 'Si cae, no hay quien inicie.' : d.quieto ? 'No tiene escape.' : 'Pega desde atrás: si cae, se pierde ese daño.') + (d.con < 0 ? ' Peleen a su lado.' : d.con === yo ? ' Tú te quedas cerca.' : d.r === yo ? ' Juega cerca de ' + ch[d.con] + '.' : ' ' + ch[d.con] + ' se queda cerca.')},
    {t: 'Primero, ' + p.obj.k[0].toLowerCase() + p.obj.k.slice(1), c: '', o: p.obj.k === DRAGON ? 'Dragón' : 'Larvas', s: p.obj.por + '.'}
  ];
}
/* el aviso de los primeros segundos de la partida, en dos renglones */
const corto = (p, ch) => ({t: 'Su plan: ' + (p.ini?.r === p.cuida.r ? 'todo pasa por ' + p.cuida.c : (p.ini ? 'inicia ' + ch[p.ini.r] + ', ' : '') + 'cuidar a ' + p.cuida.c), s: 'Primero, ' + p.obj.k[0].toLowerCase() + p.obj.k.slice(1), ob: p.obj.k === DRAGON ? 'Dragón' : 'Larvas'});
const copia = l => 'Plan: ' + l.map(x => x.t + '. ' + x.s).join('\n');
return {DRAGON, LARVAS, copia, corto, frases, planear}; })();
/*» linea.js */
$m.linea = (() => { // «Tu línea»: tres frases contra el rival directo. Lógica pura: sale de los datos del enfrentamiento, de lo que Riot dice de cada habilidad y del historial propio.
// Regla: habla de qué hace una habilidad, nunca de si el rival la tiene lista. Sin datos, la frase no sale.
/* lo que hace cada control, del más peligroso al menos */
const HACE = {supr: 'te deja sin poder hacer nada', trae: 'te arrastra', duer: 'te duerme', atur: 'te aturde', raiz: 'te inmoviliza', enc: 'te hace caminar hacia quien la lanza', prov: 'te obliga a atacar', miedo: 'te hace huir', aire: 'te lanza por el aire', emp: 'te empuja', sil: 'te silencia', cieg: 'te ciega y fallan tus ataques básicos', salta: 'le sirve para llegar a ti', lento: 'te frena', ejec: 'remata a quien tiene poca vida'}, PESO = Object.keys(HACE);
const MURO = 'te aturde si te empuja contra un muro', QUIETO = 'no pelees pegado a un muro', TRAS = 'ponte detrás de tus súbditos, que la frenan';
/* campeón: la habilidad básica que hay que cuidar y su definitiva. «Q:atur» usa la frase de arriba; «Q:peso=frase» lleva la suya. + al final: la frenan los súbditos */
const T = `Aatrox|W:trae
Ahri|E:enc+
Akali|E:salta|R:salta
Akshan||R:ejec=pega más mientras menos vida tengas
Alistar|Q:aire
Ambessa|E:lento|R:supr
Amumu|Q:atur+|R:atur
Anivia|Q:atur|R:lento
Annie|P:atur=cada cuatro habilidades, la siguiente te aturde
Ashe||R:atur
Aurelion Sol|E:trae=te atrae hacia su centro|R:atur
Aurora|E:lento|R:lento
Azir|Q:lento|R:emp
Bard|Q:atur=te aturde si detrás de ti hay un muro u otro enemigo
Bel'Veth|W:aire
Blitzcrank|Q:trae+|R:sil
Brand|Q:atur=te aturde si ya estás en llamas+
Braum|Q:lento|R:aire
Briar|Q:atur|R:miedo
Caitlyn|W:raiz=es una trampa: si la pisas, te inmoviliza
Camille|E:aire|R:raiz=te encierra en un área pequeña
Cassiopeia|W:lento|R:atur=te aturde si estás de frente
Cho'Gath|Q:aire|R:ejec=te quita mucha vida de una mordida
Darius|E:trae|R:ejec
Diana|E:salta|R:trae
Draven|E:emp
Dr. Mundo|Q:lento+
Ekko|W:atur
Elise|E:atur+
Evelynn|W:enc|R:ejec=pega mucho más si tienes poca vida
Fiddlesticks|Q:miedo
Fiora|W:atur=bloquea tu golpe y, si era un control, te aturde
Fizz|Q:salta|R:aire
Galio|W:prov|R:aire
Gangplank|E:lento=son barriles que explotan y te frenan: no te quedes cerca
Garen|Q:sil|R:ejec
Gnar|Q:lento|R:atur=te aturde si te lanza contra un muro
Gragas|E:atur|R:emp
Graves|W:lento
Gwen||R:lento
Hecarim|E:emp|R:miedo
Heimerdinger|E:atur
Hwei|E:miedo=tiene tres versiones, y todas te controlan|R:lento
Illaoi|E:trae=te arranca el espíritu, y el daño que él recibe te llega a ti+
Irelia|E:atur|R:lento
Ivern|Q:raiz+
Janna|Q:aire
Jarvan IV|Q:aire=te lanza por el aire si la une con su estandarte|R:raiz=te encierra
Jax|E:atur=esquiva tus ataques básicos y al terminar te aturde|
Jayce|E:emp
Jhin|W:raiz=te inmoviliza si te pegaron hace poco|R:lento
Jinx|E:raiz
Kai'Sa||R:salta
Kalista|E:lento
Karma|W:raiz
Karthus|W:lento|R:ejec=te alcanza en cualquier parte del mapa
Kassadin|E:lento|R:salta
Katarina|E:salta
Kayle|Q:lento
Kayn|W:lento
Kennen|P:atur=te aturde cuando sus habilidades te dan tres veces
Kha'Zix|E:salta
Kindred|E:lento
Kled|Q:trae|R:salta
Kog'Maw|E:lento
K'Sante|W:emp|R:emp
LeBlanc|E:raiz+
Lee Sin|Q:salta+|R:emp
Leona|E:raiz|R:atur
Lillia|E:lento|R:duer
Lissandra|W:raiz|R:atur
Locke|E:salta|R:ejec
Lulu|W:supr=te transforma, y así no puedes atacar ni usar habilidades
Lux|Q:raiz
Malphite||R:aire
Malzahar|Q:sil|R:supr
Maokai|W:raiz|R:raiz
Master Yi|Q:salta
Mel|E:raiz
Milio|Q:emp
Miss Fortune|E:lento
Mordekaiser|E:trae|R:trae=te lleva a pelear a solas
Morgana|Q:raiz|R:atur
Naafiri|E:salta|R:salta
Nami|Q:atur|R:aire
Nasus|W:lento
Nautilus|Q:trae|R:aire
Neeko|E:raiz|R:atur
Nidalee|Q:ejec=pega más mientras más lejos te da+
Nilah|E:salta|R:trae
Nocturne|E:miedo|R:salta
Nunu & Willump|W:aire
Olaf|Q:lento
Orianna|W:lento|R:trae=te lanza hacia su Bola
Ornn|E:aire|R:aire
Pantheon|W:atur
Poppy|E:atur=${MURO}|R:emp
Pyke|Q:trae|R:ejec
Qiyana|E:salta|R:atur=te aturde contra los muros
Quinn|E:lento
Rakan|W:aire|R:enc
Rammus|E:prov|R:aire
Rek'Sai|W:aire|R:salta
Rell|W:aire|R:trae
Renata Glasc|Q:raiz+|R:prov=te hace atacar a tu propio equipo
Renekton|W:atur
Rengar|E:lento
Riven|W:atur
Rumble|E:lento|R:lento
Ryze|W:raiz=te frena, o te inmoviliza si ya tenías su marca
Samira|E:salta
Sejuani|Q:aire|R:atur
Senna|W:raiz
Seraphine|E:lento|R:enc
Sett|E:trae|R:trae=te agarra y te estrella más adelante
Shaco|W:miedo=es una caja escondida que te hace huir
Shen|E:prov
Shyvana|E:lento|R:miedo
Singed|E:aire=te lanza a su espalda
Sion|Q:aire=si la carga, te levanta y te aturde|R:aire
Skarner|E:atur=te aturde si te estrella contra un muro|R:supr
Smolder||R:lento
Sona||R:atur
Soraka|E:sil
Swain|E:raiz
Sylas|E:salta|R:ejec=copia tu definitiva
Syndra|E:emp=te empuja, y te aturde si te da con una esfera
Tahm Kench|Q:atur=te frena, y te aturde si ya te pegó tres veces|R:supr=te traga unos segundos
Taliyah|W:emp=te lanza hacia donde quiera
Talon|W:lento
Taric|E:atur
Teemo|Q:cieg|R:lento
Thresh|Q:trae+|R:lento
Tristana|W:salta|R:emp
Trundle|E:lento
Tryndamere|E:salta|R:salta=evita que muera durante unos segundos
Twisted Fate|W:atur=con la carta dorada te aturde
Twitch|Q:salta=le permite acercarse sin que se vea
Udyr|E:atur
Urgot|E:aire=te lanza hacia atrás|R:ejec
Varus|E:lento|R:raiz
Vayne|E:atur=${MURO}
Veigar|E:atur=es una jaula: te aturde si tocas el borde
Vel'Koz|E:aire
Vex|P:miedo=cada cierto tiempo, su siguiente habilidad te hace huir|R:salta
Vi|Q:emp|R:aire
Viego|W:atur|R:salta
Viktor|W:atur=te aturde si te quedas dentro
Vladimir|W:lento=evita todo tu daño mientras la usa
Volibear|Q:atur|R:salta=apaga la torre un momento: no te confíes ahí
Warwick|E:miedo|R:supr
Wukong|E:salta|R:aire
Xayah|E:raiz=te inmoviliza si te dan varias plumas al volver
Xerath|E:atur+
Xin Zhao|Q:aire=al tercer golpe te lanza por el aire
Yasuo|Q:aire=a la tercera te lanza por el aire
Yone|Q:aire=a la tercera te lanza por el aire|R:trae
Yorick|W:raiz=te encierra con un muro que se puede romper
Yunara|W:lento
Yuumi|Q:lento
Zaahen|W:trae
Zac|E:aire|R:aire
Zed||R:salta
Zeri|W:lento
Ziggs|W:emp
Zilean|Q:atur=si te pone dos bombas, te aturde
Zoe|E:duer+
Zyra|E:raiz|R:aire`;
const lee = t => { if (!t) return null; const m = t.match(/^([PQWER]):(\w+)(?:=(.*?))?(\+)?$/); return {k: m[1], q: m[2], t: m[3] || HACE[m[2]], tras: !!m[4]}; };
const CUIDA = Object.fromEntries(T.split('\n').map(l => { const [c, a, r] = l.split('|'); return [c, {a: lee(a), r: lee(r)}]; }));
/* alcance de los que atacan de lejos. Los demás pegan de cerca */
const LEJOS = Object.fromEntries('Ahri 550|Akshan 500|Anivia 600|Annie 625|Aphelios 550|Ashe 600|Aurelion Sol 550|Aurora 550|Azir 550|Bard 500|Brand 550|Caitlyn 650|Cassiopeia 550|Corki 550|Draven 550|Elise 550|Ezreal 550|Fiddlesticks 480|Graves 425|Heimerdinger 550|Hwei 550|Ivern 475|Janna 550|Jhin 550|Jinx 525|Kai\'Sa 525|Kalista 525|Karma 525|Karthus 450|Kennen 550|Kindred 500|Kog\'Maw 500|LeBlanc 525|Lillia 325|Lissandra 550|Lucian 500|Lulu 550|Lux 550|Malzahar 500|Mel 550|Milio 525|Miss Fortune 550|Morgana 450|Nami 550|Neeko 550|Nidalee 525|Orianna 525|Quinn 525|Rakan 300|Renata Glasc 550|Ryze 550|Samira 500|Senna 600|Seraphine 525|Sivir 500|Smolder 550|Sona 550|Soraka 550|Swain 525|Syndra 550|Taliyah 525|Teemo 500|Thresh 450|Tristana 550|Twisted Fate 525|Twitch 550|Urgot 350|Varus 575|Vayne 550|Veigar 550|Vel\'Koz 525|Vex 550|Viktor 525|Vladimir 450|Xayah 525|Xerath 525|Yunara 575|Yuumi 425|Zeri 550|Ziggs 550|Zilean 550|Zoe 550|Zyra 575'.split('|').map(t => { const i = t.lastIndexOf(' '); return [t.slice(0, i), +t.slice(i + 1)]; }));
const alcance = c => LEJOS[c] || 0;
const ent = v => Math.round(v) + '%', MAY = t => t[0].toUpperCase() + t.slice(1);
/* cuánto gana en partidas cortas (menos de 25 min) y largas (35 o más). du = [[minuto, % de victorias]] */
const tramo = du => { const m = f => { const l = (du || []).filter(([t]) => f(t)); return l.length ? l.reduce((a, y) => a + y[1], 0) / l.length : null; }, a = m(t => t < 25), b = m(t => t >= 35); return a === null || b === null ? null : {a, b}; };

/* yo, riv: campeones de la misma línea r. q: {w, n} lo que gana el mío contra ese rival. duY, duR: victorias por duración. dos: en la línea de abajo, el otro rival. his: {w, l, d, m} lo tuyo contra ese campeón (d: muertes por partida, m: tus muertes de siempre). nom(c, letra): nombre de la habilidad
   Devuelve hasta tres {k, t, s, c} */
function linea({yo, riv, r, q, duY, duR, dos = '', his, nom = () => ''}) {
  if (!yo || !riv) return []; const l = [];
  // 1. quién lleva la ventaja y desde dónde pega cada uno
  const v = q && q.n >= 60 ? q.w : null, a = alcance(yo), b = alcance(riv), s = [];
  if (v !== null) s.push(yo + ' gana el ' + ent(v) + ' contra ' + riv + '.');
  if (r !== 1) { if (b >= 425 && a < 350) s.push(riv + ' pega de lejos: ' + (r === 4 ? 'no te quedes a su alcance.' : 'no regales vida por un súbdito.')); else if (a >= 425 && b < 350) s.push('Tú pegas de lejos: pégale cuando se acerque' + (r === 4 ? '.' : ' por un súbdito.')); else if (a && b && b - a >= 50) s.push(riv + ' llega más lejos que tú.'); else if (a && b && a - b >= 50) s.push('Tú llegas más lejos.'); }
  if (s.length) l.push({k: 'ini', c: yo, t: v === null ? 'Al inicio' : v >= 51.5 ? 'Tienes ventaja' : v <= 48.5 ? 'Va a costar' : 'Van parejos', s: s.join(' ')});
  // 2. la habilidad que hay que cuidar: en la línea de abajo, la peor de los dos rivales
  const op = [riv, dos].filter(c => CUIDA[c]).map((c, i) => ({c, i, x: CUIDA[c].a})).filter(o => o.x).sort((m, n) => PESO.indexOf(m.x.q) - PESO.indexOf(n.x.q) || m.i - n.i)[0], c = op?.c || (CUIDA[riv]?.r ? riv : ''), f = c && CUIDA[c].r;
  const di = (z, x) => { const n = nom(z, x.k).split(' / ')[0]; return n ? n + ': ' + x.t : x.t; };
  if (op) { const x = op.x, tip = x.tras ? MAY(TRAS) + '.' : /muro$/.test(x.t) && !/detrás/.test(x.t) ? MAY(QUIETO) + '.' : ''; l.push({k: 'cui', c, h: x.k, t: 'Cuidado con ' + (x.k === 'P' ? 'la pasiva' : 'la ' + x.k) + ' de ' + c, s: MAY(di(c, x)) + '.' + (tip ? ' ' + tip : '') + (f ? ' Desde el nivel 6, ' + di(c, f) + '.' : '')}); }
  else if (f) l.push({k: 'cui', c, h: 'R', t: 'Cuidado desde el nivel 6', s: 'La definitiva de ' + c + ', ' + di(c, f) + '.'});
  // 3. lo tuyo contra ese campeón; si nunca se cruzaron, a quién le conviene que dure
  const cor = (z, x) => z + ' gana el ' + ent(x.a) + ' de las partidas cortas y el ' + ent(x.b) + ' de las largas. ';
  const n = his ? his.w + his.l : 0, Y = tramo(duY), R = tramo(duR), y = Y ? Y.b - Y.a : 0, z = R ? R.b - R.a : 0, d = Y && R ? y - z : 0, uno = v => v.toFixed(1).replace('.', ',').replace(',0', '');
  // solo cuenta si alguno de los dos cambia de verdad con los minutos
  const mi = d >= 2 && y >= 1.5 ? {c: yo, t: 'El tiempo te ayuda', s: cor(yo, Y) + 'No fuerces peleas temprano.'} : d >= 2 && z <= -1.5 ? {c: riv, t: riv + ' pierde fuerza con el tiempo', s: cor(riv, R) + 'Aguanta el inicio.'} : d <= -2 && z >= 1.5 ? {c: riv, t: 'El tiempo ayuda a ' + riv, s: cor(riv, R) + 'Aprovecha el inicio.'} : d <= -2 && y <= -1.5 ? {c: yo, t: 'Te conviene cerrar temprano', s: cor(yo, Y) + 'Aprovecha el inicio.'} : null;
  if (n) l.push({k: 'his', mal: his.w < his.l, c: riv, t: 'Contra ' + riv + ' vas ' + his.w + '\u2011' + his.l, s: n >= 3 && his.d >= his.m + 1.5 ? 'Mueres ' + uno(his.d) + ' veces por partida, y lo tuyo es ' + uno(his.m) + '. Aquí, morir menos es la meta.' : n < 3 ? mi?.s || 'Todavía son pocas para sacar conclusiones.' : his.w > his.l ? 'Ya sabes cómo ganarle: repite lo que te funcionó.' : his.w < his.l ? 'Te ha costado: juega seguro hasta tu primer objeto.' : 'Van a la par: cualquiera puede llevársela.'});
  else if (mi) l.push({k: 'min', ...mi});
  return l;
}
/* el aviso del juego, en dos renglones cortos */
const breve = (l, riv) => { const c = l.find(x => x.k === 'cui'), a = l.find(x => x.k === 'ini'), o = c || a || l[0]; return o ? {t: c ? c.t : 'Contra ' + riv + ': ' + o.t[0].toLowerCase() + o.t.slice(1), s: o.s.split('. ')[0].replace(/\.$/, ''), c: o.c, h: o.h || ''} : null; };
/* lo tuyo contra cada campeón: g = tus partidas {r, e, w, d}; v = lo que suma OP.GG {c, w, l} */
function historial(g, v, c, r) { const l = (g || []).filter(x => x.e === c && x.r === r), o = (v || []).find(x => x.c === c), w = l.filter(x => x.w).length, m = a => a.length ? a.reduce((s, x) => s + (x.d || 0), 0) / a.length : 0, mi = (g || []).filter(x => x.r === r); if (!l.length && !o) return null; const G = o && o.w + o.l > l.length ? {w: o.w, l: o.l} : {w, l: l.length - w}; return {...G, d: l.length >= 3 ? m(l) : 0, m: m(mi)}; }
/* la página le deja al juego lo tuyo contra los rivales de este draft: solo campeones y números, en esta PC */
const deja = o => { try { const t = JSON.stringify(o); if (localStorage.getItem('flex-linea') !== t) localStorage.setItem('flex-linea', t); } catch {} };
const dejado = (c, riv) => { try { const o = JSON.parse(localStorage.getItem('flex-linea')); return o && o.c === c && Date.now() - o.at < 36e5 * 3 && o.h?.[riv] || null; } catch { return null; } };
return {CUIDA, alcance, breve, deja, dejado, historial, linea}; })();
/*» metas.js */
$m.metas = (() => { // Metas por jugador y cómo van semana a semana. Lógica pura.
const {META, de} = $m.analisis;
const media = l => l.length ? l.reduce((a, x) => a + x, 0) / l.length : 0, entre = (v, a, b) => Math.max(a, Math.min(b, v));
/* de cada tipo: qué se mide en una partida, si se cumplió y los valores que se pueden elegir */
const TIPOS = {
  mu: {n: 'Morir menos', t: v => `${v} muertes o menos por partida`, f: y => y.d, ok: (x, v) => x <= v, pr: x => `${de(x)} muertes por partida`, op: [2, 3, 4, 5, 6, 7, 8]},
  cs: {n: 'Farmear más', t: v => `${de(v, v % 1 ? 1 : 0)} CS por minuto o más`, f: y => y.cm, ok: (x, v) => x >= v - .05, pr: x => `${de(x)} CS por minuto`, op: [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9]},
  kp: {n: 'Estar en las peleas', t: v => `Estar en el ${v}% de las bajas o más`, f: y => y.kp, ok: (x, v) => x >= v, pr: x => `estuvo en el ${de(x, 0)}% de las bajas`, op: [35, 40, 45, 50, 55, 60, 65, 70, 75]},
  vi: {n: 'Poner visión', t: v => `${v} centinelas o más por partida`, f: y => y.wa, ok: (x, v) => x >= v, pr: x => `${de(x, 0)} centinelas por partida`, op: [6, 8, 10, 12, 15, 18, 20, 25, 30, 35, 40, 45]}
};
const valida = m => !!m && !!TIPOS[m[0]] && TIPOS[m[0]].op.includes(m[1]);
const COLAS = ['FLEXRANKED', 'RANKED', 'SOLORANKED'];
/* sus clasificatorias completas, de la más nueva a la más vieja: x es la partida, y lo que hizo */
const suyas = (PX, p) => PX.filter(x => !x.r && x.d >= 300 && COLAS.includes(x.q)).map(x => ({x, y: x.de(p)?.p.find(z => z.p === p)})).filter(o => o.y && o.y.r >= 0).sort((a, b) => b.x.id - a.x.id);
/* el lunes a las 0:00 de esa semana, en la hora de esta PC */
function lunes(t) { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return +d; }
const cerca = (v, op) => op.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a);
/* la meta sugerida sale de lo jugado antes de esta semana, para que no se mueva mientras la cumplen */
function sugerida(l, ahora = Date.now()) {
  const antes = l.filter(o => o.x.id < lunes(ahora)), g = (antes.length >= 5 ? antes : l).slice(0, 20); if (g.length < 3) return null;
  const d = media(g.map(o => o.y.d)), sin = g.filter(o => o.y.r !== 4), sop = sin.length < g.length / 2;
  if (d >= 5.5) return ['mu', entre(Math.round(d) - 1, 4, 8)];
  if (sop) return ['vi', cerca(media(g.filter(o => o.y.r === 4).map(o => o.y.wa)) * 1.1, TIPOS.vi.op)];
  const cs = media(sin.map(o => o.y.cm)), tope = media(sin.map(o => META[o.y.r]));
  if (cs < tope - .4) return ['cs', cerca(Math.min(tope, cs + .5), TIPOS.cs.op)];
  return ['kp', cerca(Math.min(70, media(g.map(o => o.y.kp)) + 5), TIPOS.kp.op)];
}
/* el CS no cuenta cuando jugó de soporte */
const cuenta = (m, y) => m[0] !== 'cs' || y.r !== 4;
const cumple = (m, y) => cuenta(m, y) ? TIPOS[m[0]].ok(TIPOS[m[0]].f(y), m[1]) : null;
/* las últimas n semanas, desde la primera con partidas: cuántas cumplió y su promedio */
function semanas(l, m, ahora = Date.now(), n = 6) {
  const T = TIPOS[m[0]], g = l.filter(o => cuenta(m, o.y)), r = []; let i = lunes(ahora);
  for (let k = 0; k < n; k++) { const fin = lunes(i + 8 * 864e5), q = g.filter(o => o.x.id >= i && o.x.id < fin); r.push({ini: i, n: q.length, ok: q.filter(o => T.ok(T.f(o.y), m[1])).length, pr: q.length ? T.pr(media(q.map(o => T.f(o.y)))) : ''}); i = lunes(i - 3 * 864e5); }
  while (r.length > 1 && !r.at(-1).n) r.pop();
  return r;
}
return {TIPOS, cumple, lunes, semanas, sugerida, suyas, valida}; })();
/*» mejorar.js */
$m.mejorar = (() => { // Qué mejorar, según las partidas de un jugador. Lógica pura.
// Todo se mide contra quien tuvo enfrente en su misma línea: Riot empareja por nivel, así que esa es la medida de su rango.
// Una diferencia solo cuenta si se repite: promedio, cuántas partidas y qué tan pareja es (t de Student de la diferencia).
const media = l => l.length ? l.reduce((a, x) => a + x, 0) / l.length : 0, de = (n, d = 1) => n.toFixed(d).replace('.', ','), mil = n => Math.round(n).toLocaleString('es', {useGrouping: 'always'});
const MINIMO = 5, LINEA = 840; // partidas para opinar, y fin de la fase de líneas (minuto 14)
/* «[tuyo|de otra persona]»: el mismo texto sirve para el perfil propio y el ajeno */
const voz = (t, mia) => t.replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, a, b) => mia ? a : b);

/* cada partida con su minuto a minuto (T[hora] de js/riot.js fondo). i y j: su lugar y el de su rival entre los diez */
const filas = (O, T) => O.map(o => { const b = o.x.base || 0, t = T?.[o.x.id]; return {...o, t: t || null, i: b + o.nos.p.indexOf(o.y), j: o.e ? 5 - b + o.riv.p.indexOf(o.e) : -1}; });
const en = (o, c, q) => { const f = o.t?.m[c]; return f && o.j >= 0 ? [f[o.i][q], f[o.j][q]] : null; };
const lado = i => i < 5 ? 0 : 1, muertes = (o, i) => o.t.k.filter(k => k[2] === i), dos = (o, f) => o.t && o.j >= 0 ? [o.i, o.j].map(i => muertes(o, i).filter(k => f(o, k, i)).length) : null;
const temprana = (o, k) => k[0] < LINEA;
/* a solas: nadie más murió 15 segundos antes ni después, así que no fue una pelea */
const sola = (o, k) => k[0] >= LINEA && k[1] >= 0 && o.t.k.every(z => z === k || Math.abs(z[0] - k[0]) > 15);
/* en el minuto antes de que el otro equipo tomara un dragón, el Heraldo o el Barón */
const antesObj = (o, k, i) => o.t.o.some(([s, m, l]) => m !== 'g' && l !== lado(i) && s >= k[0] && s - k[0] <= 60);
/* el mapa visto siempre desde abajo a la izquierda, sin cambiar las líneas de lugar */
const girar = (x, y, i) => i < 5 ? [x, y] : [100 - y, 100 - x];
const pasaRio = (k, i) => { const [x, y] = girar(k[4], k[5], i); return x + y > 105; };

const r5 = n => Math.ceil(n / 5) * 5;
/* f: [lo suyo, lo del rival]; menos: gana quien tiene menos; min: diferencia desde la que importa; imp: cuánto pesa; de cada grupo sale uno solo */
const REGLAS = [
  {k: 'cs10', g: 'farm', imp: 1.1, min: 4, d: 0, u: 'CS al minuto 10', va: r => r !== 4, f: o => en(o, 10, 2),
    t: 'Llega[s|] al minuto 10 con menos CS', si: 'Gana[s|] el farmeo de los primeros 10 minutos',
    c: x => x.r === 1 ? 'Después de cada gank, limpia el campamento más cercano antes de volver a base.' : 'En la Herramienta de práctica, haz 10 minutos solo contra súbditos y sin objetos. En partida, primero el último golpe y después el golpe al rival.', m: x => r5(x.b) + ' CS al minuto 10'},
  {k: 'cst', g: 'farm', imp: 1, min: .4, d: 1, u: 'CS por minuto desde el 15', va: r => r !== 4, f: o => { const f = en(o, 15, 2); return f && o.m >= 21 ? [(o.y.cs - f[0]) / (o.m - 15), (o.e.cs - f[1]) / (o.m - 15)] : null; },
    t: 'Deja[s|] de farmear después del minuto 15', si: 'Sigue[s|] farmeando después de la línea',
    c: x => x.r === 1 ? 'Entre un objetivo y otro, pasa por tus campamentos. Si nadie pelea, estás limpiando.' : 'Al terminar una pelea o un objetivo, limpia la oleada más cercana antes de volver a base.', m: x => de(x.b) + ' CS por minuto desde el 15'},
  {k: 'csm', g: 'farm', imp: x => x === 3 ? 1.1 : 1, min: .3, d: 1, u: 'CS por minuto', va: r => r !== 4, f: o => o.e && [o.y.cm, o.e.cm],
    t: 'Farmea[s|] menos que [tu|su] rival', pd: 'En las derrotas farmea[s|] menos', si: 'Farmea[s|] más que [tu|su] rival',
    c: x => x.r === 1 ? 'Si no hay un gank claro, sigue limpiando: un campamento seguro vale más que un paseo.' : 'Llega a cada oleada antes de que toque tu torre y no la sueltes por una pelea que no ganas.', m: x => de(x.b) + ' CS por minuto'},
  {k: 'tem', g: 'linea', imp: 1.3, min: .3, d: 1, u: 'muertes antes del minuto 14', menos: 1, f: o => dos(o, temprana),
    t: 'Muere[s|] de más en la fase de líneas', pd: '[Tus|Sus] derrotas empiezan en la línea', si: 'Muere[s|] poco en la fase de líneas', x: tempranas,
    c: x => x.r !== 1 && x.det.jg >= .4 ? 'El jungla rival estuvo en ' + x.det.jgn + ' de esas ' + x.det.n + ' muertes. Pon tu centinela en el río antes de avanzar. Si no ves al jungla rival en el mapa, quédate de tu lado.' : x.det.rio >= .45 ? Math.round(x.det.rio * 10) + ' de cada 10 de esas muertes fueron pasando el río. Entra ahí solo cuando veas a tu rival y a su jungla.' : 'Si te queda menos de media vida y la oleada ya chocó, vuelve a base. Perder una oleada cuesta menos que morir.', m: x => (x.b < 1 ? 'una muerte como máximo' : Math.floor(x.b) + (x.b < 2 ? ' muerte' : ' muertes') + ' como máximo') + ' antes del 14'},
  {k: 'oro', g: 'linea', imp: 1, min: 250, d: 0, u: 'de oro al minuto 15', f: o => en(o, 15, 0),
    t: 'Sale[s|] de la línea con menos oro', si: 'Sale[s|] de la línea con más oro', x: q => ({cs: media(q.map(o => { const f = en(o, 15, 2); return f ? f[1] - f[0] : 0; })) * 20}),
    c: x => x.r !== 4 && x.det.cs >= (x.b - x.a) * .5 ? 'Más de la mitad de esa diferencia es CS. Empieza por no perder súbditos cuando vuelves a base: empuja la oleada antes de irte.' : 'La diferencia viene más de bajas, torres y placas que de CS. Pega a la torre cada vez que tu rival vuelva a base.', m: x => 'quedar a menos de ' + mil(Math.max(200, Math.round((x.b - x.a) / 200) * 100)) + ' de oro de tu rival'},
  {k: 'sola', g: 'muertes', imp: 1.2, min: .35, d: 1, u: 'muertes a solas por partida', menos: 1, f: o => dos(o, sola),
    t: 'Muere[s|] a solas después de la línea', si: 'Casi no [te|le] agarran a solas',
    c: () => 'Son muertes fuera de una pelea. Si faltan dos o más rivales en el mapa, no pases del río ni empujes una línea lateral sin visión.', m: x => 'una menos por partida'},
  {k: 'obj', g: 'muertes', imp: 1.25, min: .2, d: 1, u: 'muertes justo antes de un objetivo rival', menos: 1, f: o => dos(o, antesObj),
    t: 'Muere[s|] justo antes de los objetivos', si: 'Llega[s|] con vida a los objetivos',
    c: () => 'Un minuto antes del dragón o del Barón, vuelve a base, compra y camina con tu equipo. Ahí no se busca pelea.', m: () => 'cero muertes en el minuto antes del dragón'},
  {k: 'mue', g: 'muertes', imp: .95, min: .5, d: 1, u: 'muertes por partida', menos: 1, f: o => o.e && [o.y.d, o.e.d],
    t: 'Muere[s|] más que [tu|su] rival', pd: 'En las derrotas muere[s|] mucho más', si: 'Muere[s|] menos que [tu|su] rival',
    c: () => 'Antes de avanzar, cuenta cuántos rivales ves en el mapa. Si faltan tres, retrocede.', m: x => Math.max(2, Math.round(x.b)) + ' muertes o menos'},
  /* de Hierro a Gran Maestro (1.421 partidas, ver roles.js): en top la participación no cambia; en jungla y soporte es de lo que más sube */
  {k: 'kp', g: 'peleas', imp: x => [.35, 1.15, .9, .9, 1.15][x], min: 5, d: 0, u: '% de las bajas del equipo', f: o => o.e && [o.y.kp, o.e.kp],
    t: 'Llega[s|] a menos peleas que [tu|su] rival', pd: 'En las derrotas llega[s|] a menos peleas', si: 'Está[s|] en más peleas que [tu|su] rival',
    c: x => x.r === 4 ? 'Con tu ADC a salvo en la torre, acompaña a tu jungla o a tu mid.' : 'Empuja tu oleada y muévete con tu equipo antes de que empiece la pelea, no cuando ya empezó.', m: x => Math.round(x.b) + '% de las bajas'},
  /* en jungla el amuleto se cambia por el lente: poner menos centinelas ahí no es un error */
  {k: 'vis', g: 'vision', imp: x => x === 4 ? 1.25 : .6, va: r => r !== 1, min: 1.2, d: 0, u: 'centinelas por partida', f: o => o.e && [o.y.wa, o.e.wa],
    t: 'Pone[s|] menos visión que [tu|su] rival', si: 'Pone[s|] más visión que [tu|su] rival',
    c: x => x.r === 4 ? 'Vacía tu objeto de soporte cada vez que vuelves a base y deja la visión un minuto antes de cada objetivo.' : 'Usa el amuleto cada vez que se carga: si lleva dos guardados, ya se perdió uno.', m: x => Math.ceil(x.b) + ' centinelas por partida'},
  {k: 'ctl', g: 'vision', imp: x => [.75, 1, .75, .65, 1.15][x], min: .5, d: 1, u: 'centinelas de control', f: o => o.e && [o.y.cw, o.e.cw],
    t: 'Compra[s|] pocos centinelas de control', si: 'Compra[s|] más centinelas de control',
    c: () => 'Cuestan 75 de oro. Compra uno cada vez que vuelvas a base y no tengas otro puesto.', m: x => Math.max(2, Math.ceil(x.b)) + ' por partida'},
  {k: 'dan', g: 'dano', imp: x => x === 3 ? 1.05 : .75, min: 40, d: 0, u: 'de daño por minuto', va: r => r === 2 || r === 3, f: o => o.e && [o.y.dm / o.m, o.e.dm / o.m],
    t: 'Hace[s|] menos daño que [tu|su] rival', pd: 'En las derrotas hace[s|] menos daño', si: 'Hace[s|] más daño que [tu|su] rival',
    c: () => 'Pega a quien tengas más cerca sin arriesgarte y no guardes habilidades para un blanco perfecto.', m: x => mil(Math.round(x.b / 10) * 10) + ' de daño por minuto'}
];
/* de sus muertes tempranas: en cuántas estuvo el jungla rival y cuántas fueron pasando el río */
function tempranas(q) {
  let n = 0, jg = 0, rio = 0; for (const o of q) for (const k of muertes(o, o.i)) if (temprana(o, k)) { n++; const b = o.i < 5 ? 5 : 0, x = o.riv.p.findIndex(z => z.r === 1) + b; if (k[1] === x || k[3].includes(x)) jg++; if (pasaRio(k, o.i)) rio++; }
  return {n, jgn: jg, jg: n ? jg / n : 0, rio: n ? rio / n : 0};
}
const moda = l => { const c = {}; l.forEach(x => c[x] = (c[x] || 0) + 1); return +Object.keys(c).sort((a, b) => c[b] - c[a])[0]; };

/* F = filas(...). mal y bien: lo que se repite, de más a menos importante */
function mejorar(F) {
  const g = F.filter(o => o.e), mal = [], bien = [], der = [];
  for (const R of REGLAS) {
    const q = [], v = []; for (const o of g) if (!R.va || R.va(o.y.r)) { const z = R.f(o); if (z && z.every(Number.isFinite)) { q.push(o); v.push(z); } } if (v.length < MINIMO) continue;
    const s = R.menos ? -1 : 1, D = v.map(([a, b]) => (a - b) * s), m = media(D), sd = Math.sqrt(D.reduce((a, x) => a + (x - m) ** 2, 0) / (D.length - 1)), tt = sd ? m / (sd / Math.sqrt(D.length)) : m ? Math.sign(m) * 9 : 0;
    const peor = D.filter(x => x < 0).length, mejor = D.filter(x => x > 0).length; if (Math.abs(m) < R.min || Math.abs(tt) < 1.3 || (m < 0 ? peor <= mejor : mejor <= peor)) continue;
    const r = moda(q.map(o => o.y.r)), a = media(v.map(z => z[0])), b = media(v.map(z => z[1])), x = {r, a, b, n: v.length}; x.det = R.x ? R.x(q) : {};
    const G = v.filter((_, i) => q[i].w).map(z => z[0]), P = v.filter((_, i) => !q[i].w).map(z => z[0]), wl = G.length > 2 && P.length > 2 && (media(G) - media(P)) * s > 0 ? [media(G), media(P)] : null;
    const it = {k: R.k, g: R.g, a, b, d: R.d, u: R.u, n: v.length, ve: m < 0 ? peor : mejor, claro: Math.abs(tt) >= 2, peso: Math.min(Math.abs(tt), 4) * (typeof R.imp === 'function' ? R.imp(r) : R.imp), wl, det: x.det};
    if (m < 0) { const i = D.reduce((k, z, i) => (z - (q[i].w ? 0 : .001)) < (D[k] - (q[k].w ? 0 : .001)) ? i : k, 0); mal.push({...it, t: R.t, c: R.c(x), m: R.m(x), ej: q[i]}); } else bien.push({...it, t: R.si});
  }
  /* lo que cambia de sus victorias a sus derrotas: sale si contra el rival no hay tres cosas claras. Perder también empeora los números, así que pesa menos */
  for (const R of REGLAS) if (R.pd) {
    const G = [], P = [], q = []; for (const o of g) if (!R.va || R.va(o.y.r)) { const z = R.f(o); if (z && Number.isFinite(z[0])) { (o.w ? G : P).push(z[0]); if (!o.w) q.push([z[0], o]); } } if (G.length < 4 || P.length < 4) continue;
    const s = R.menos ? -1 : 1, a = media(P), b = media(G), va = l => { const m = media(l); return l.reduce((x, y) => x + (y - m) ** 2, 0) / (l.length - 1) / l.length; }, tt = (b - a) * s / (Math.sqrt(va(G) + va(P)) || 1e9); if (tt < 1.7 || Math.abs(b - a) < R.min * 1.5) continue;
    const x = {r: moda(g.map(o => o.y.r)), a, b, n: P.length}; x.det = R.x ? R.x(q.map(z => z[1])) : {};
    der.push({k: R.k, g: R.g, a, b, d: R.d, u: R.u, n: P.length, ve: 0, der: 1, claro: tt >= 2.5, peso: Math.min(tt, 4) * .3, det: x.det, t: R.pd, c: R.c(x), m: R.m(x), ej: q.sort((x, y) => (y[0] - x[0]) * -s)[0][1]});
  }
  /* sacar ventaja en la línea y no ganar */
  const V = g.filter(o => { const f = en(o, 15, 0); return f && f[0] - f[1] >= 400; }), w = V.filter(o => o.w).length;
  if (V.length >= MINIMO && w / V.length < .45) mal.push({k: 'ven', g: 'ven', n: V.length, ve: V.length - w, claro: V.length >= 8, peso: 3.2, rec: [w, V.length - w], t: 'Saca[s|] ventaja y no se convierte en victorias', c: 'Con ventaja, empuja tu línea y ve a la torre o al objetivo más cercano. Otra pelea a solas solo la devuelve.', m: 'una torre o un dragón por cada pelea ganada', ej: V.find(o => !o.w)});
  if (V.length >= MINIMO && w / V.length >= .7) bien.push({k: 'ven', g: 'ven', n: V.length, ve: w, claro: V.length >= 8, peso: 3, rec: [w, V.length - w], t: 'Con ventaja en la línea, gana[s|]'});
  const uno = l => { const h = new Set(); return l.sort((a, b) => b.peso - a.peso).filter(x => !h.has(x.g) && h.add(x.g)); };
  return {n: g.length, con: g.filter(o => o.t).length, mal: uno([...mal, ...der]).slice(0, 3), bien: uno(bien).slice(0, 3)};
}
/* ventaja media de oro sobre su rival en cada corte */
const etapas = F => [5, 10, 15, 20, 25, 30].map(c => { const l = F.map(o => en(o, c, 0)).filter(Boolean).map(([a, b]) => a - b); return {c, n: l.length, v: media(l)}; }).filter(x => x.n >= MINIMO);
/* dónde murió, con el mapa siempre desde su base abajo a la izquierda */
function mapa(F) {
  const l = F.filter(o => o.t).flatMap(o => muertes(o, o.i).map(k => { const [x, y] = girar(k[4], k[5], o.i); return {x, y, tem: k[0] < LINEA, rio: pasaRio(k, o.i), s: k[0], c: k[1] >= 0 ? o.riv.p[k[1] % 5]?.c : '', w: o.w}; }));
  return {n: l.length, juegos: F.filter(o => o.t).length, rio: l.filter(k => k.rio).length, tem: l.filter(k => k.tem).length, l};
}
/* quién le mata más y a quién mata más, por campeón rival */
function cazas(F) {
  const A = {}, B = {}, mas = (C, c, id) => { const x = C[c] ??= {c, n: 0, p: new Set()}; x.n++; x.p.add(id); };
  for (const o of F) if (o.t) for (const k of o.t.k) { if (k[2] === o.i && k[1] >= 0 && lado(k[1]) !== lado(o.i)) mas(A, o.riv.p[k[1] % 5].c, o.x.id); if (k[1] === o.i) mas(B, o.riv.p[k[2] % 5].c, o.x.id); }
  const top = C => Object.values(C).map(x => ({c: x.c, n: x.n, p: x.p.size})).sort((a, b) => b.n - a.n || a.p - b.p).slice(0, 4); return {le: top(A), a: top(B)};
}
return {LINEA, MINIMO, antesObj, cazas, dos, en, etapas, filas, girar, lado, mapa, mejorar, muertes, pasaRio, sola, temprana, voz}; })();
/*» objetivo.js */
$m.objetivo = (() => { // Una meta por partida: sale de su error principal, se sigue mientras juega y se revisa al terminar. Lógica pura.
const {de, mil} = $m.analisis;
const {en, muertes, sola, temprana, antesObj, mejorar, girar, LINEA} = $m.mejorar;
const {lunes, sugerida, valida} = $m.metas;
const {porMin, metaYa} = $m.envivo;
const media = l => l.length ? l.reduce((a, x) => a + x, 0) / l.length : 0, cu = (n, a, b) => n + ' ' + (n === 1 ? a : b), una = (n, a, b) => n === 1 ? 'Una ' + a : n + ' ' + b;
const lado5 = i => i < 5 ? 0 : 1, cuenta = (o, f) => o.t ? muertes(o, o.i).filter(k => f(o, k, o.i)).length : null, farm = o => o.y.r !== 4;
/* t: la meta en palabras; va: lo que hizo en una partida (null: no se puede saber o no aplica); menos: se cumple con ese número o menos; q: lo que hizo, dicho corto; e: ejercicio de la semana */
const TIPO = {
  mu: {menos: 1, t: v => una(v, 'muerte o ninguna', 'muertes o menos'), va: o => o.y.d, q: x => cu(x, 'muerte', 'muertes'), n: 'Muertes', e: 'Al terminar cada partida, abre tus tres primeras muertes en el mapa y busca a qué rival no estabas viendo.'},
  tem: {menos: 1, t: v => (v ? una(v, 'muerte o ninguna', 'muertes o menos') : 'Ninguna muerte') + ' antes del minuto 14', va: o => o.t ? cuenta(o, temprana) : o.t14 ?? null, q: x => cu(x, 'muerte', 'muertes') + ' antes del 14', n: 'Muertes antes del 14', e: 'En las próximas tres partidas, vuelve a base en cuanto tengas menos de media vida, aunque pierdas esa oleada.'},
  sola: {menos: 1, t: v => v ? una(v, 'muerte a solas o ninguna', 'muertes a solas o menos') : 'Ninguna muerte a solas', va: o => cuenta(o, sola), q: x => cu(x, 'muerte a solas', 'muertes a solas'), n: 'Muertes a solas', e: 'Desde el minuto 14, mira el mapa antes de cada oleada lateral. Si faltan dos rivales, no pases de tu mitad.'},
  obj: {menos: 1, t: () => 'Ninguna muerte justo antes de un dragón o del Barón', va: o => cuenta(o, antesObj), q: x => x ? cu(x, 'muerte', 'muertes') + ' justo antes de un objetivo rival' : 'llegaste con vida a los objetivos', n: 'Muertes antes de un objetivo', e: 'Cuando falte un minuto para el dragón, deja lo que estés haciendo, vuelve a base y camina con tu equipo.'},
  c10: {t: v => v + ' CS al minuto 10', va: o => farm(o) ? en(o, 10, 2)?.[0] ?? null : null, q: x => x + ' CS al minuto 10', n: 'CS al minuto 10', e: 'Dos veces esta semana: Herramienta de práctica, 10 minutos sin objetos. Anota tus CS y supera ese número la segunda vez.', j: 'Dos veces esta semana: Herramienta de práctica, tus campamentos completos dos vueltas. Anota el tiempo y bájalo la segunda vez.'},
  cs: {t: v => de(v) + ' CS por minuto', va: o => farm(o) ? o.y.cm : null, tol: .05, q: x => de(x) + ' CS por minuto', n: 'CS por minuto', e: 'Al terminar cada pelea, limpia la oleada más cercana antes de volver a base. Hazlo en todas las de esta semana.', j: 'Después de cada gank, salga bien o mal, limpia el campamento más cercano. Hazlo en todas las de esta semana.'},
  cst: {t: v => de(v) + ' CS por minuto después del 15', va: o => { const f = farm(o) && o.m >= 21 ? en(o, 15, 2) : null; return f ? (o.y.cs - f[0]) / (o.m - 15) : null; }, tol: .05, q: x => de(x) + ' CS por minuto después del 15', n: 'CS por minuto desde el 15', e: 'Desde el minuto 15, entre un objetivo y otro pasa por una oleada o un campamento. Si nadie pelea, estás limpiando.'},
  oro: {t: v => 'Llegar al minuto 15 a menos de ' + mil(v) + ' de oro de tu rival', va: o => { const f = en(o, 15, 0); return f ? f[0] - f[1] : null; }, ok: (x, v) => x >= -v, q: x => mil(Math.abs(x)) + ' de oro ' + (x < 0 ? 'menos' : 'más') + ' que tu rival al 15', n: 'Oro contra tu rival al 15', e: 'Antes de cada vuelta a base, empuja la oleada hasta la torre rival. Así no pierdes súbditos en el camino.'},
  kp: {t: v => 'Estar en el ' + v + '% de las bajas', va: o => o.y.kp, q: x => Math.round(x) + '% de las bajas', n: 'Participación', e: 'Un minuto antes de cada objetivo, empuja tu línea y camina con tu equipo. Llega antes de que empiece la pelea.'},
  vi: {t: v => cu(v, 'centinela puesto', 'centinelas puestos'), va: o => o.y.wa, q: x => cu(x, 'centinela puesto', 'centinelas puestos'), n: 'Centinelas', e: 'Nunca vuelvas a base con el amuleto lleno: pon el centinela de camino, en el río o en su jungla.'},
  ctl: {t: v => cu(v, 'centinela de control', 'centinelas de control'), va: o => o.y.cw, q: x => cu(x, 'centinela de control', 'centinelas de control'), n: 'Centinelas de control', e: 'Compra el de control antes que cualquier otra cosa en cada vuelta a base, si no tienes uno puesto.'},
  dan: {t: v => mil(v) + ' de daño por minuto', va: o => o.y.dm / o.m, q: x => mil(x) + ' de daño por minuto', n: 'Daño por minuto', e: 'En cada pelea, pega primero a quien tengas más cerca. No esperes a su tirador.'},
  med: {menos: 1, t: v => (v ? una(v, 'muerte o ninguna', 'muertes o menos') : 'Ninguna muerte') + ' del minuto 14 al 25', va: o => o.m >= 20 ? cuenta(o, media2) : null, q: x => cu(x, 'muerte', 'muertes') + ' del 14 al 25', n: 'Muertes del 14 al 25', e: 'Del minuto 14 al 25, antes de salir de tu lado del mapa cuenta a cuántos rivales ves. Con menos de tres, no pases.'},
  pos: {menos: 1, t: v => v ? 'Caer primero ' + (v === 1 ? 'una vez' : v + ' veces') + ' o menos' : 'No caer primero', va: o => cuenta(o, primera), q: x => x ? 'caíste primero ' + (x === 1 ? 'una vez' : x + ' veces') : 'nunca caíste primero', n: 'Veces que caes primero', e: 'En cada pelea, entra después de tu compañero más resistente. Si tú eres esa persona, entra solo cuando los demás estén a un paso.'},
  est: {t: v => 'Estar en el ' + v + '% de los dragones, Heraldos y Barones', va: o => { const l = grandes(o); return l && l.length >= 3 ? l.filter(z => z.yo).length / l.length * 100 : null; }, q: x => 'estuviste en el ' + Math.round(x) + '% de los objetivos', n: 'Presencia en objetivos', e: 'Un minuto antes de cada dragón o Barón, empuja la oleada que tengas y camina hacia allá. No esperes a que lo empiecen.'}
};
/* del minuto 14 al 25 es cuando se pelean los objetivos y se separan las partidas */
const media2 = (o, k) => k[0] >= LINEA && k[0] < 1500;
/* cayó antes que nadie de su equipo y no se llevaron a nadie a cambio: lo agarraron mal puesto. En partidas reales pasa el doble al perder; morir a cambio de una baja casi no cambia el resultado */
const primera = (o, k, i) => k[1] >= 0 && !o.t.k.some(z => z !== k && (lado5(z[2]) !== lado5(i) ? z[0] >= k[0] - 15 && z[0] - k[0] <= 20 : z[0] < k[0] && k[0] - z[0] <= 20));
/* dragones, Heraldos y Barones de los dos equipos, y si estuvo: participó o andaba cerca en ese minuto. null si falta el detalle por minuto */
const FOSA = {d: [66, 30], e: [66, 30], b: [34, 70], h: [34, 70]};
const donde = (o, s, i = o.i) => { const p = o.t?.d?.[i]?.p; if (!p) return null; const m = Math.min(p.length / 2 - 1, Math.round(s / 60)); return m < 0 ? null : [parseInt(p[m * 2], 36) / .35, parseInt(p[m * 2 + 1], 36) / .35]; };
const grandes = o => { if (!o.t?.d?.[o.i]) return null; const l = o.t.o.filter(z => FOSA[z[1]] && z[3]); return l.map(z => { const p = donde(o, z[0]), [a, b] = FOSA[z[1]]; return {s: z[0], m: z[1], mio: z[2] === lado5(o.i), yo: z[3].includes(o.i) || !!p && Math.hypot(p[0] - a, p[1] - b) <= 22}; }); };
/* la línea que más juega */
const rolDe = F => { const n = [0, 0, 0, 0, 0]; F.slice(0, 40).forEach(o => n[o.y.r]++); return n.indexOf(Math.max(...n)); };
const ENVIVO = ['mu', 'tem', 'sola', 'obj', 'c10', 'cs', 'cst', 'kp', 'med'];
const DE = {cs10: 'c10', csm: 'cs', cst: 'cst', tem: 'tem', oro: 'oro', sola: 'sola', obj: 'obj', mue: 'mu', kp: 'kp', vis: 'vi', ctl: 'ctl', dan: 'dan'};
const ok = (k, x, v) => TIPO[k].ok ? TIPO[k].ok(x, v) : TIPO[k].menos ? x <= v : x >= v - (TIPO[k].tol || 0);
const red = {mu: x => Math.max(2, Math.round(x)), tem: x => Math.max(1, Math.floor(x)), sola: x => Math.max(0, Math.round(x)), obj: () => 0, c10: x => Math.ceil(x / 5) * 5, cs: x => Math.round(x * 10) / 10, cst: x => Math.round(x * 10) / 10, kp: x => Math.round(x), vi: x => Math.ceil(x), ctl: x => Math.max(1, Math.ceil(x)), dan: x => Math.round(x / 10) * 10, med: x => Math.max(1, Math.floor(x)), pos: x => Math.max(1, Math.round(x)), est: x => Math.round(x / 5) * 5};
const cumplidas = (F, k, v) => { const l = F.map(o => TIPO[k].va(o)).filter(x => x !== null && Number.isFinite(x)); return l.length ? l.filter(x => ok(k, x, v)).length / l.length : 0; };

/* la meta que pide un error. Si llegar a lo de su rival casi nunca le sale, esta semana se va a la mitad del camino */
function desde(x, F) {
  const k = DE[x.k]; if (!k) return null;
  if (k === 'oro') return {k, v: Math.max(200, Math.round((x.b - x.a) / 200) * 100)};
  if (k === 'sola') return {k, v: red.sola(x.a - 1)};
  const v = red[k](x.b); if (k === 'obj' || cumplidas(F, k, v) >= .25) return {k, v};
  // cada vez más cerca de lo que ya hace, hasta que le salga una de cada cinco
  let m = v; for (const f of [.5, .25, 0]) { m = red[k](x.a + (x.b - x.a) * f); if (cumplidas(F, k, m) >= .2) break; } return m === v || !ok(k, x.b, m) ? {k, v} : {k, v: m, fin: v};
}
/* F = filas(...) de la persona. fija = la meta que eligió a mano. Sale de lo jugado antes de esta semana, para que no cambie a mitad de camino */
function elige(F, fija, ahora = Date.now(), peor = null) {
  const sem = lunes(ahora), g = F.filter(o => o.e); if (valida(fija)) return {k: fija[0], v: fija[1], de: 'tuya', sem};
  if (peor) return {...peor, sem, mn: 1}; // lo que empeoró va primero (js/avances.js)
  const antes = g.filter(o => o.x.id < sem), B = antes.length >= 8 ? antes : g, m = mejorar(B), mn = B.some(o => o.t) ? 1 : 0;
  const l = m.mal.map(x => ({x, q: desde(x, B)})).filter(({q}) => q && cumplidas(B, q.k, q.v) < .85);
  // si el primero no se puede seguir mientras juega y otro pesa casi lo mismo, va ese: la meta sirve más cuando se ve
  const z = l.find(({x, q}) => ENVIVO.includes(q.k) && x.peso >= l[0].x.peso * .6) || l[0];
  if (z) { const {x, q} = z; return {...q, de: 'error', sem, mn, e: x.k, t: x.t, a: x.a, b: x.b, der: x.der ? 1 : 0}; }
  const s = sugerida(B); return s ? {k: s[0], v: s[1], de: 'sugerida', sem, mn} : null;
}
const texto = g => TIPO[g.k].t(g.v), ejercicio = (g, r) => r === 1 && TIPO[g.k].j || TIPO[g.k].e;
const sirve = g => !!g && !!TIPO[g.k] && Number.isFinite(g.v);
/* una partida ya jugada: {si, x, t}, o null si no aplica o falta el minuto a minuto */
function revisa(g, o) { const x = TIPO[g.k].va(o); return x === null || x === undefined || !Number.isFinite(x) ? null : {si: ok(g.k, x, g.v), x, t: TIPO[g.k].q(x)}; }
/* esta semana contra las 20 partidas de antes */
function avance(g, F, ahora = Date.now()) {
  const L = F.map(o => ({o, z: revisa(g, o)})).filter(q => q.z).sort((a, b) => b.o.x.id - a.o.x.id), i = lunes(ahora), lado = l => ({n: l.length, ok: l.filter(q => q.z.si).length, pr: media(l.map(q => q.z.x)), l: l.map(q => [q.z.si, q.z.t, q.o.x.id, q.o.y.c])}), hoy = lado(L.filter(q => q.o.x.id >= i)), an = lado(L.filter(q => q.o.x.id < i).slice(0, 20));
  const d = hoy.n && an.n ? hoy.ok / hoy.n - an.ok / an.n : 0, s = TIPO[g.k].menos ? -1 : 1, mj = (hoy.pr - an.pr) * s;
  return {hoy, an, va: hoy.n < 3 || an.n < 5 ? '' : d >= .12 && mj >= 0 ? 'mejor' : d <= -.12 && mj <= 0 ? 'peor' : 'igual'};
}

/* ---------- mientras juega ---------- */
/* M = memoria de la partida. El juego solo recuerda las bajas de los últimos cinco minutos, y los CS de los minutos 10 y 15 hay que anotarlos cuando pasan */
function anota(M, E, x) {
  const p = E.yo, t = x.t || 0; if (!p) return M; if (M.t !== undefined && t < M.t - 5) for (const k in M) delete M[k];
  M.de ??= t; M.k ??= []; const cs = p.ce ?? p.cs, es = n => n && (n === p.n || n === p.n + '#' + p.t);
  if (t < LINEA) M.tem = p.d || 0; if (t < 1500) M.med = p.d || 0; if (t <= 603) M.c10 = cs; if (t <= 903) M.c15 = cs;
  for (const e of x.ev || []) if (e.n === 'ChampionKill' && !M.k.some(q => q.t === e.t && q.v === e.v)) M.k.push({t: e.t, v: e.v, k: e.k, mia: es(e.v)});
  M.t = t; return M;
}
const nombres = E => new Set([...E.nos, ...E.riv].flatMap(p => [p.n, p.n + '#' + p.t]));
/* {v: lo que lleva, m: lo que dice, p: de 0 a 1, s: b va bien, n justo, m no se cumple, '' todavía no se sabe, fin: ya no cambia} */
function enVivo(g, E, x, M) {
  const p = E.yo, t = x.t || 0, T = TIPO[g.k]; if (!p || !E.clasica || /^c(10|s|st)$/.test(g.k) && p.lin && p.r === 4) return null;
  const luego = {v: '', m: 'Se revisa al terminar', p: 0, s: ''}, margen = (n, fin) => n > g.v ? {v: n + ' de ' + g.v, m: 'Esta vez no salió. Que no sean más', p: 1, s: 'm', fin: 1} : fin ? {v: n + ' de ' + g.v, m: 'Cumplida', p: g.v ? n / g.v : 0, s: 'b', fin: 1} : {v: n + ' de ' + g.v, m: n === g.v ? g.v ? 'Ya sin margen' : 'Va bien' : 'Margen: ' + (g.v - n), p: g.v ? n / g.v : 0, s: n === g.v && g.v ? 'n' : 'b'};
  const paso = (y, m, v) => ({v, m: y >= m * .97 ? 'Vas a buen ritmo' : 'A buen ritmo serían ' + (g.k === 'c10' ? Math.round(m) : de(m)), p: Math.min(1, m ? y / m : 0), s: y >= m * .97 ? 'b' : y >= m * .85 ? 'n' : 'm'});
  if (g.k === 'mu') return margen(p.d || 0);
  if (g.k === 'tem') return t < LINEA ? margen(p.d || 0) : M.de > LINEA ? luego : margen(M.tem, true);
  if (g.k === 'med') return t < LINEA ? {...luego, m: 'Empieza a contar en el minuto 14'} : M.de > LINEA ? luego : margen(Math.max(0, M.med - M.tem), t >= 1500);
  if (g.k === 'c10') { const y = p.ce ?? p.cs; if (t < 600) return t < 120 ? {...luego, m: 'Empieza a contar en el minuto 2'} : paso(y, g.v * (t - 60) / 540, (p.cs || 0) + ' CS'); return M.de > 600 ? luego : {v: 'Unos ' + Math.round(M.c10) + ' CS', m: M.c10 >= g.v ? 'Cumplida' : 'Esta vez no salió', p: Math.min(1, M.c10 / g.v), s: M.c10 >= g.v ? 'b' : 'm', fin: 1}; }
  if (g.k === 'cs') { const y = porMin(p, t); return y === null ? {...luego, m: 'Empieza a contar en el minuto 2'} : paso(y, metaYa(g.v, t), de(y)); }
  if (g.k === 'cst') { if (t < 1080) return {...luego, m: 'Empieza a contar en el minuto 18'}; if (M.de > 900) return luego; const y = ((p.ce ?? p.cs) - M.c15) / (t - 900) * 60; return paso(y, g.v, de(y)); }
  if (g.k === 'kp') { const K = E.nos.reduce((a, q) => a + (q.k || 0), 0); if (K < 5) return {...luego, m: 'Todavía hay pocas bajas'}; const y = Math.min(100, Math.round(((p.k || 0) + (p.a || 0)) / K * 100)); return {v: y + '%', m: y >= g.v ? 'Vas bien' : 'Vas por debajo', p: Math.min(1, y / g.v), s: y >= g.v ? 'b' : y >= g.v * .8 ? 'n' : 'm'}; }
  if (g.k === 'sola' || g.k === 'obj') {
    if (M.de > (g.k === 'sola' ? LINEA + 290 : 590)) return luego; const N = nombres(E), mias = M.k.filter(k => k.mia);
    // una muerte reciente todavía puede ser parte de una pelea: se espera un poco antes de contarla
    if (g.k === 'sola') return margen(mias.filter(k => k.t >= LINEA && t - k.t > 15 && N.has(k.k) && M.k.every(z => z === k || Math.abs(z.t - k.t) > 15)).length);
    const riv = new Set(E.riv.flatMap(q => [q.n, q.n + '#' + q.t])), ob = (x.ev || []).filter(e => /^(Dragon|Baron|Herald)Kill$/.test(e.n) && (riv.has(e.k) || (e.as || []).some(a => riv.has(a))));
    return margen(mias.filter(k => ob.some(e => e.t >= k.t && e.t - k.t <= 60)).length);
  }
  return {...luego, m: g.h || T.n + ': se revisa al terminar'};
}

/* la meta se guarda en esta PC con las cuentas de la persona: la ventana del juego la lee de ahí */
const plano = t => String(t || '').normalize('NFC').toLowerCase().replace(/\s/g, '');
const guardada = () => { try { const g = JSON.parse(localStorage.getItem('flex-obj')); return sirve(g) ? g : null; } catch { return null; } };
/* se cambia al empezar la semana, al elegir otra a mano o cuando llega el minuto a minuto, que afina la primera */
/* con «Tu camino», cada línea tiene su paso: en la partida se sigue el de la línea que tocó */
const deLinea = (g, r) => { if (!g || g.de !== 'camino') return g; const x = g.R?.[r]; return r >= 0 && r !== g.r ? x && TIPO[x.k] && Number.isFinite(x.v) ? {...g, k: x.k, v: x.v, h: x.h} : null : g; };
function guarda(g, ids) {
  const a = guardada(), sus = [...new Set((ids || []).map(plano).filter(Boolean))], suya = !!a && (a.ids || []).some(i => sus.includes(i)); if (!g) return suya ? a : null;
  if (suya && a.de === 'camino' && g.de !== 'tuya' && g.de !== 'camino') return a;
  // la que eligieron en su perfil y la que fijó el equipo no se pisan entre sí
  if (suya && a.de === 'tuya' && a.por !== g.por) return a;
  const misma = suya && a.sem === g.sem && (a.de === 'tuya') === (g.de === 'tuya');
  const n = {...(misma && g.de !== 'tuya' && g.de !== 'camino' && (a.mn || !g.mn) ? a : g), ids: misma ? [...new Set([...a.ids, ...sus])] : sus}; try { if (JSON.stringify(n) !== JSON.stringify(a)) localStorage.setItem('flex-obj', JSON.stringify(n)); } catch {} return n;
}

/* ---------- repaso de muertes ---------- */
const MON = {d: 'dragón', e: 'Dragón Anciano', b: 'Barón', h: 'Heraldo'};
/* o = una fila con su minuto a minuto. Cada muerte: cuándo, dónde (su base abajo a la izquierda), quién, con cuántos y qué tuvo de particular */
function repaso(o) {
  if (!o?.t) return null; const i = o.i, b = i < 5 ? 5 : 0, jg = o.riv.p.findIndex(z => z.r === 1) + b;
  const l = muertes(o, i).map((k, n) => {
    const [x, y] = girar(k[4], k[5], i), con = k[3].filter(q => lado5(q) !== lado5(i)).length, por = [], ob = o.t.o.find(([s, m, e]) => m !== 'g' && e !== lado5(i) && s >= k[0] && s - k[0] <= 60);
    if (k[1] < 0) por.push(['tor', 'Torre, súbditos o monstruos']); if (ob) por.push(['obj', 'Después cayó el ' + MON[ob[1]]]); if (sola(o, k)) por.push(['sola', con ? 'A solas contra ' + (con + 1) : 'A solas']);
    if (temprana(o, k) && i % 5 !== 1 && o.y.r !== 1 && k[1] >= 0 && (k[1] === jg || k[3].includes(jg))) por.push(['jg', 'Con su jungla']); if (x + y > 105) por.push(['rio', 'Pasando el río']);
    return {n: n + 1, s: k[0], x, y, c: k[1] >= 0 ? o.riv.p[k[1] % 5]?.c || '' : '', con, tem: temprana(o, k), por: por.slice(0, 2), todo: por.map(q => q[0])};
  });
  const cuantos = k => l.filter(q => q.todo.includes(k)).length, F = [['obj', 2, n => n + ' fueron justo antes de que el rival tomara un objetivo. Un minuto antes, vuelve a base y camina con tu equipo.'], ['sola', 2, n => n + ' fueron a solas, fuera de una pelea. Si faltan dos rivales en el mapa, no avances.'], ['jg', 2, n => 'En ' + n + ' estuvo el jungla rival. Pon el centinela en el río antes de avanzar.'], ['rio', 3, n => n + ' fueron pasando el río. Entra ahí con visión o con tu equipo.']];
  const C = {}; l.forEach(q => q.c && (C[q.c] = (C[q.c] || 0) + 1)); const [cz, cn] = Object.entries(C).sort((a, b) => b[1] - a[1])[0] || [], f = F.filter(([k, m]) => cuantos(k) >= m).sort((a, b) => cuantos(b[0]) - cuantos(a[0]))[0];
  return {l, f: !l.length ? '' : f ? 'De ' + l.length + ', ' + f[2](cuantos(f[0])).replace(/^En/, 'en') : cn >= 3 ? cz + ' te mató ' + cn + ' veces: mira dónde está antes de avanzar.' : ''};
}

/* ---------- lo que se dice de una partida, hablándole a quien la jugó ---------- */
const TU = [['Terminó con', 'Terminaste con'], ['de su línea', 'de tu línea'], ['Solo murió', 'Solo moriste'], ['No murió', 'No moriste'], ['Fue quien', 'Fuiste quien'], ['Puso y quitó', 'Pusiste y quitaste'], ['Farmeó y murió', 'Farmeaste y moriste'], ['aunque farmeó y murió', 'aunque farmeaste y moriste'], ['Murió', 'Moriste'], ['Farmeó', 'Farmeaste'], ['Estuvo', 'Estuviste'], ['Hizo', 'Hiciste'], ['Quedó', 'Quedaste'], ['Sacó', 'Sacaste'], ['Compró', 'Compraste'], ['Ganó', 'Ganaste'], ['Tuvo', 'Tuviste'], ['Puso', 'Pusiste'], ['Superó', 'Superaste'], ['Le dio', 'Le diste'], ['Así ayudó', 'Así ayudaste'], ['Si ve ', 'Si ves '], ['apenas la tenga', 'apenas la tengas'], ['cada vez que vuelva a base', 'cada vez que vuelvas a base'], ['a quien tenga cerca', 'a quien tengas cerca'], ['Sus números', 'Tus números'], ['su ventaja', 'tu ventaja'], ['que su rival', 'que tu rival'], ['de su rival', 'de tu rival'], ['Cuando su rival', 'Cuando tu rival'], ['que su rival vuelva', 'que tu rival vuelva'], [' lo mató ', ' te mató '], ['de su lado', 'de tu lado'], ['pero su rival', 'pero tu rival']];
const tuteo = t => { let r = String(t).replace(/ (y|e) (solo murió|no murió|hizo|sacó|estuvo|farmeó|ganó|puso|fue quien|tuvo) /g, (_, y, v) => ' ' + y + ' ' + ({'solo murió': 'solo moriste', 'no murió': 'no moriste', hizo: 'hiciste', 'sacó': 'sacaste', estuvo: 'estuviste', 'farmeó': 'farmeaste', 'ganó': 'ganaste', puso: 'pusiste', 'fue quien': 'fuiste quien', tuvo: 'tuviste'})[v] + ' '); for (const [a, b] of TU) r = r.split(a).join(b); return r.replace(/^(\S.*?) el amuleto cada vez que carga, lo alcanza/, '$1 el amuleto cada vez que carga, lo alcanzas'); };
/* y = jugador de revisar(...): lo mejor, lo que más costó y un solo paso para la próxima. Si la meta no se cumplió, el paso es la meta */
function tres(y, w, g, z) {
  const p = y.pasos?.[0];
  return {bien: tuteo(y.pro[0] || 'Ningún número destacó esta vez'), mal: tuteo(y.con[0] || 'Ningún número quedó flojo').replace(/^Lo más flojo: (.)/, (_, l) => l.toUpperCase()), malT: w ? 'Lo que pudo costarla' : 'Lo que más costó', paso: z && !z.si ? [texto(g), ejercicio(g, y.r)] : p ? [tuteo(p.t), tuteo(p.c)] : null};
}
return {ENVIVO, TIPO, anota, avance, deLinea, desde, donde, ejercicio, elige, enVivo, grandes, guarda, guardada, media2, ok, plano, primera, red, repaso, revisa, rolDe, sirve, texto, tres, tuteo}; })();
/*» practica.js */
$m.practica = (() => { // Dos lecturas para practicar: qué pasa después de dos derrotas seguidas y una sola cosa por corregir. Lo de cada línea está en roles.js. Lógica pura.
const cu = (n, a, b) => n + ' ' + (n === 1 ? a : b), pc = (w, n) => Math.round(w / n * 100), HORA = 36e5;

/* l = [{at, d, w}]: clasificatorias de una persona (at en milisegundos, d en segundos). Cada quien se mide solo contra sí mismo:
   baja solo es true cuando, con partidas suficientes, gana claramente menos después de dos derrotas seguidas. Más de hora y media sin jugar ya es otra sesión */
function racha(l) {
  const s = {n: 0, w: 0}, r = {n: 0, w: 0}; let k = 0, fin = 0;
  for (const g of [...l].sort((a, b) => a.at - b.at)) { if (g.at - fin > 1.5 * HORA) k = 0; const q = k >= 2 ? s : r; q.n++; q.w += g.w ? 1 : 0; k = g.w ? 0 : k + 1; fin = g.at + g.d * 1000; }
  const n = s.n + r.n, p = n ? (s.w + r.w) / n : 0, dif = s.n && r.n ? r.w / r.n - s.w / s.n : 0, z = p > 0 && p < 1 && s.n && r.n ? dif / Math.sqrt(p * (1 - p) * (1 / s.n + 1 / r.n)) : 0;
  return {k, fin, s, r, baja: s.n >= 8 && r.n >= 15 && dif >= .15 && z >= 1.64, igual: s.n >= 5 && r.n >= 10 && dif <= .05};
}
/* lo que se dice al terminar: solo con dos derrotas o más encima y solo lo que dicen sus propios números */
function descanso(q, ahora) {
  if (q.k < 2 || ahora - q.fin > 1.5 * HORA) return null;
  const va = 'Llevas ' + q.k + ' clasificatorias perdidas seguidas';
  if (q.baja) return {para: true, t: va + ': conviene parar aquí', c: 'Cuando sigues después de dos derrotas ganas el ' + pc(q.s.w, q.s.n) + '% (' + q.s.w + ' de ' + q.s.n + '). El resto del tiempo, el ' + pc(q.r.w, q.r.n) + '%.'};
  return q.igual ? {para: false, t: va, c: 'En tus partidas, seguir no te ha ido peor: ganaste ' + q.s.w + ' de las ' + q.s.n + ' que jugaste después de dos derrotas.'} : null;
}

/* las clasificatorias del diario propio (js/progreso.js). Los apuntes viejos no traen la duración: se cuenta media hora */
const RANK = ['SOLORANKED', 'FLEXRANKED', 'RANKED'];
const deDiario = L => L.filter(x => RANK.includes(x.q)).map(x => ({at: x.i, d: x.d || 1800, w: x.w}));
/* lo mismo para el informe: también dice cuándo todavía no se sabe. Null si nunca siguió después de dos derrotas */
function pausa(q) {
  if (!q.s.n) return null; const s = [q.s.w, q.s.n, q.s.n ? pc(q.s.w, q.s.n) : 0], r = [q.r.w, q.r.n, q.r.n ? pc(q.r.w, q.r.n) : 0], falta = Math.max(0, 8 - q.s.n, 15 - q.r.n);
  return {s, r, k: q.baja ? 'para' : falta ? 'falta' : q.igual ? 'igual' : 'duda', t: q.baja ? 'Después de dos derrotas seguidas, te conviene parar.' : falta ? 'Todavía son pocas partidas para saberlo.' : q.igual ? 'Seguir después de dos derrotas no te ha ido peor.' : 'La diferencia todavía puede ser casualidad.'};
}

/* una sola cosa: de lo que falló en esta partida, lo que más se repite en las últimas. ahora = pasos de esta; ult = [[ids], …] de las últimas, con esta incluida */
function unaCosa(ahora, ult) {
  const cuenta = id => ult.filter(l => l.includes(id)).length, g = ahora.filter(x => x.peso).map(x => ({...x, n: cuenta(x.id)})).sort((a, b) => b.n - a.n || b.peso - a.peso);
  return g[0] ? {...g[0], de: ult.length} : ahora[0] ? {...ahora[0], n: 0, de: ult.length} : null;
}
const ids = pasos => pasos.filter(x => x.peso).map(x => x.id);
return {deDiario, descanso, ids, pausa, racha, unaCosa}; })();
/*» informe.js */
$m.informe = (() => { // El review y el informe de una sola persona: qué se repite en sus partidas, qué le sale bien y sus mejores marcas. Lógica pura: recibe partidas ya leídas.
const {leer, revisar, META, de, mil} = $m.analisis;
const {aDetalle} = $m.partidas;
const {ids} = $m.practica;
const {muertes, temprana, sola, antesObj} = $m.mejorar;
const {primera} = $m.objetivo;

/* solo las partidas completas y con las cinco líneas se pueden revisar; en ARAM no hay rival directo */
const conLineas = x => !x.r && x.d >= 300 && [x.nos, x.riv].every(e => e.p.length === 5 && e.p.every((y, i) => y.r === i));
const YA = new WeakMap();
/* una partida, vista desde quien la jugó */
function mira(x) {
  let v = YA.get(x); if (v) return v; const i = x.nos.p.findIndex(z => z.p === 'Y'); if (i < 0 || !conLineas(x)) return null;
  const X = leer(x.id, aDetalle(x)), y = revisar(X, {Y: 'Y'}).jug[i]; v = {x, y, w: !!x.nos.w, mn: X.mn, ids: ids(y.todos), otros: [...X.A, ...X.B].filter(z => z.c !== y.c)}; YA.set(x, v); return v;
}
/* [nombre, a qué partidas se les puede pedir, qué se midió, cómo corregirlo] */
const FALLOS = {
  mue: ['Morir de más', () => true, 'Seis muertes o más', 'Antes de avanzar, cuenta cuántos rivales se ven en el mapa. Si faltan dos, quédate de tu lado.'],
  cs: ['Dejar farmeo en el mapa', v => META[v.y.r] > 0, 'Lejos de la meta de CS de tu línea', 'Después de cada pelea, limpia la oleada o el campamento más cercano antes de volver a base.'],
  ctl: ['Jugar sin centinelas de control', v => v.y.r !== 4 && v.mn > 20, 'Uno o ninguno en toda la partida', 'Compra uno en cada vuelta a base. Cuesta 75 de oro y avisa por dónde llega el rival.'],
  vis: ['Poca visión', v => v.y.r === 4, 'Bastante menos que el soporte rival', 'Un minuto antes de cada dragón, deja dos centinelas en su entrada.'],
  kp: ['Llegar tarde a las peleas', v => v.y.r !== 0 && v.y.r !== 4, 'En menos del 40% de las bajas', 'Si ves una pelea cerca, empuja tu oleada y muévete antes de que empiece.'],
  oro: ['Quedarte atrás en oro', () => true, 'Con 1.500 de oro menos que tu rival, aun farmeando y muriendo normal', 'Cuando tu rival vuelva a base, pégale a la torre.']
};
const ACIERTOS = [
  ['Mueres poco', v => v.y.d <= 3, 'Tres muertes o menos'], ['Le sacas oro a tu rival', v => v.y.dg >= 1500, '1.500 de oro o más por encima'],
  ['Estás en las peleas', v => v.y.kp >= 65, 'En el 65% de las bajas o más'], ['Farmeas bien', v => META[v.y.r] > 0 && v.y.cm >= META[v.y.r] + .5, 'Por encima de la meta de tu línea'],
  ['Pegas más que tu rival', v => v.y.r !== 4 && v.y.dm >= v.y.e.dm * 1.35, 'Al menos un 35% más de daño'], ['Ganas la visión', v => v.y.r === 4 && v.y.wa + v.y.wk >= (v.y.e.wa + v.y.e.wk) * 1.15, 'Más que el soporte rival'],
  ['Pesas en las peleas', v => (v.y.k + v.y.a) / Math.max(1, v.y.d) >= 4, 'KDA de 4 o más']
];
const marca = l => [l.filter(v => v.w).length, l.filter(v => !v.w).length];
/* con doce partidas o más: en cuántas pasó en la mitad más nueva y en cuántas en la de antes */
const antes = l => { if (l.length < 12) return {}; const k = Math.min(10, l.length >> 1), a = l.slice(0, k), b = l.slice(k, k * 2), n = q => q.filter(Boolean).length; return {hoy: [n(a), k], ayer: [n(b), k]}; };
/* lo que falla en al menos dos partidas y en tres de cada diez. con / sin: cómo termina cuando pasa y cuando no */
function repite(V, k = 4) {
  return Object.entries(FALLOS).map(([id, [t, vale, q, c]]) => { const l = V.filter(vale), si = l.filter(v => v.ids.includes(id)), no = l.filter(v => !v.ids.includes(id)); return {id, t, q, c, n: si.length, de: l.length, con: marca(si), sin: marca(no), ej: si[0]?.x, ...antes(l.map(v => v.ids.includes(id)))}; })
    .filter(f => f.de >= 3 && f.n >= 2 && f.n / f.de >= .3).sort((a, b) => b.n / b.de - a.n / a.de || b.n - a.n).slice(0, k);
}
const aciertos = (V, k = 3) => ACIERTOS.map(([t, f, q]) => ({t, q, n: V.filter(f).length, de: V.length})).filter(a => a.de >= 3 && a.n >= 2 && a.n / a.de >= .3).sort((a, b) => b.n - a.n).slice(0, k);
/* sus mejores marcas de lo leído. Una marca en cero no se presume */
function marcas(V) {
  const kda = y => (y.k + y.a) / Math.max(1, y.d);
  return [['Mejor KDA', v => kda(v.y), v => v.y.k + '/' + v.y.d + '/' + v.y.a], ['Más daño a campeones', v => v.y.dm, v => mil(v.y.dm)], ['Más bajas', v => v.y.k, v => String(v.y.k)], ['Más CS por minuto', v => v.y.r === 4 ? 0 : v.y.cm, v => de(v.y.cm)], ['Más oro sobre tu rival', v => v.y.dg, v => '+' + mil(v.y.dg)], ['Más asistencias', v => v.y.a, v => String(v.y.a)]]
    .map(([t, f, m]) => { const v = V.reduce((a, b) => !a || f(b) > f(a) ? b : a, null); return v && f(v) > 0 ? {t, v: m(v), x: v.x, c: v.y.c} : null; }).filter(Boolean);
}
/* ---------- qué se repite al perder ---------- */
/* [paso de «Tu camino» que lo corrige, cómo se dice, si pasó]. Con null no se puede saber en esa partida */
const van = f => o => o.t ? muertes(o, o.i).filter(k => f(o, k, o.i)).length : null, si = (f, n) => (o, v) => { const q = f(o, v); return q === null ? null : q >= n; };
const PIERDE = [
  ['tem', '[moriste|murió] tres veces o más antes del minuto 14', si(van(temprana), 3)],
  ['obj', '[moriste|murió] justo antes de que el rival tomara un objetivo', si(van(antesObj), 1)],
  ['pos', '[caíste|cayó] primero dos veces o más, sin nada a cambio', si(van(primera), 2)],
  ['sola', '[moriste|murió] a solas dos veces o más', si(van(sola), 2)],
  ['', 'iban ganando al minuto 15', o => { const c = String(o.t?.c ?? '').split(',')[15]; return c === undefined || c === '' ? null : +c * (o.i < 5 ? 1 : -1) >= 1500; }],
  ['mu', '[moriste|murió] seis veces o más', (o, v) => v.ids.includes('mue')],
  ['cs', '[quedaste|quedó] lejos de la meta de CS de esa línea', (o, v) => META[v.y.r] > 0 ? v.ids.includes('cs') : null],
  ['ctl', '[compraste|compró] uno o ningún centinela de control', (o, v) => v.y.r !== 4 && v.mn > 20 ? v.ids.includes('ctl') : null],
  ['vi', '[pusiste|puso] bastante menos visión que el soporte rival', (o, v) => v.y.r === 4 ? v.ids.includes('vis') : null],
  ['kp', '[estuviste|estuvo] en menos del 40% de las bajas', (o, v) => v.y.r !== 0 && v.y.r !== 4 ? v.ids.includes('kp') : null]
];
/* F = filas con su minuto a minuto, de la más nueva a la más vieja. Solo se señala lo que pasa en tres de cada cinco derrotas y bastante menos al ganar */
function derrotas(F) {
  const Q = F.filter(o => o.m >= 15).map(o => ({o, v: mira(o.x)})).filter(q => q.v), L = Q.filter(q => !q.v.w).slice(0, 5), G = Q.filter(q => q.v.w).slice(0, 10); if (L.length < 3) return null;
  const mide = (l, f) => l.map(q => f(q.o, q.v)), n = l => l.filter(Boolean).length;
  const R = PIERDE.map(([paso, t, f]) => { const l = mide(L, f), a = l.filter(z => z !== null), b = mide(G, f).filter(z => z !== null), p = a.length ? n(a) / a.length : 0, g = b.length ? n(b) / b.length : 0; return {paso, t, l, n: n(a), de: a.length, w: n(b), wd: b.length, p, d: p - g}; })
    .filter(z => z.n >= 3 && z.p >= .6 && (z.wd >= 3 ? z.d >= .2 : z.p >= .8)).sort((a, b) => b.d - a.d || b.n - a.n)[0];
  return {de: L.length, q: R || null, l: L.map((q, i) => ({id: q.o.x.id, c: q.v.y.c, si: !!R?.l[i]}))};
}
return {aciertos, conLineas, derrotas, marcas, mira, repite}; })();
/*» progreso.js */
$m.progreso = (() => { // ¿Está mejorando? Compara sus últimas partidas con las de antes, en la misma línea. También recuerda qué error se repite con cada campeón.
// El diario guarda en este dispositivo solo los números propios de cada partida, sin nombres: así la comparación sigue creciendo aunque Riot ya no muestre las partidas viejas.
const {TIPO, plano} = $m.objetivo;
const {mira} = $m.informe;
const {de, mil, ESTILO} = $m.analisis;
const {DIVE} = $m.campeones;
const {amenazas} = $m.adaptar;

/* NV: los números que se guardan en v. Los que llegaron después van aparte, en n, para que un diario viejo siga sirviendo */
const KS = Object.keys(TIPO), NV = 12, TOPE = 120, media = l => l.reduce((a, x) => a + x, 0) / l.length, vari = l => { const m = media(l); return l.reduce((a, x) => a + (x - m) ** 2, 0) / Math.max(1, l.length - 1); };
/* cómo era el equipo rival, en letras: tanques, asesinos y gente que salta encima, control y daño de lejos. No se guarda qué campeones eran */
const SALTAN = [...new Set([...ESTILO.A.c, ...DIVE])];
const tipoRival = l => { const n = q => l.filter(c => q.includes(c)).length; return (n(ESTILO.T.c) >= 2 ? 'T' : '') + (n(SALTAN) >= 2 ? 'A' : '') + (amenazas(l).control.length >= 3 ? 'C' : '') + (n(ESTILO.P.c) >= 2 ? 'P' : ''); };
/* oro del equipo contra el rival al minuto 15 */
const oro15 = o => { const f = o.t?.m[15]; if (!f || o.i < 0) return null; const s = b => f.slice(b, b + 5).reduce((a, x) => a + x[0], 0), b = o.i < 5 ? 0 : 5; return Math.round(s(b) - s(5 - b)); };
/* una partida en números: hora, línea, si ganó, cola, campeón, errores y lo que mide cada meta (null: no se sabe) */
function apunte(o) {
  const v = mira(o.x); if (!v || !o.e) return null;
  return {i: o.x.id, d: o.x.d, r: o.y.r, w: o.w ? 1 : 0, q: o.x.q, c: o.y.c, f: v.ids, k: [o.y.k, o.y.d, o.y.a], s: o.y.s || null, g: oro15(o), e: tipoRival(o.riv.p.map(z => z.c)), v: KS.map(k => { const z = TIPO[k].va(o); return Number.isFinite(z) ? Math.round(z * 100) / 100 : null; })};
}
/* lo nuevo se suma a lo guardado. Un número que ya se sabía no se pierde si esta vez falta el minuto a minuto */
function junta(viejo, nuevo) {
  const M = new Map(viejo.map(x => [x.i, x])); for (const n of nuevo) { const a = M.get(n.i); M.set(n.i, a ? {...n, s: n.s ?? a.s ?? null, g: n.g ?? a.g ?? null, v: n.v.map((z, k) => z ?? a.v[k] ?? null)} : n); }
  return [...M.values()].sort((a, b) => b.i - a.i).slice(0, TOPE);
}
const llaveD = j => 'quinteto-diario-' + j.reg + '-' + plano(j.n + '#' + j.t);
const bien = x => x && Number.isFinite(x.i) && x.r >= 0 && x.r < 5 && typeof x.c === 'string' && Array.isArray(x.f) && Array.isArray(x.v) && x.v.length === NV;
const abreV = ({n, ...x}) => ({...x, v: [...x.v, ...KS.slice(NV).map((_, i) => Array.isArray(n) && Number.isFinite(n[i]) ? n[i] : null)]}), cierraV = x => ({...x, v: x.v.slice(0, NV), n: x.v.slice(NV)});
const diario = j => { try { const l = JSON.parse(localStorage.getItem(llaveD(j))); return Array.isArray(l) ? l.filter(bien).map(abreV) : []; } catch { return []; } };
function apunta(j, F) { const a = diario(j), l = junta(a, F.map(apunte).filter(Boolean)); try { const t = JSON.stringify(l.map(cierraV)); if (l.length && t !== JSON.stringify(a.map(cierraV))) localStorage.setItem(llaveD(j), t); } catch {} return l; }
const olvidaD = j => { try { localStorage.removeItem(llaveD(j)); localStorage.removeItem('flex-vas'); } catch {} };

/* n: nombre; min: cambio desde el que se nota; g: de cada grupo sale uno, para no decir lo mismo dos veces */
const MIDE = {
  mu: {n: 'Muertes por partida', g: 'mu', min: .8}, tem: {n: 'Muertes antes del minuto 14', g: 'tem', min: .5}, sola: {n: 'Muertes a solas', g: 'sola', min: .5}, obj: {n: 'Muertes justo antes de un objetivo', g: 'obj', min: .35},
  c10: {n: 'CS al minuto 10', g: 'cs', min: 5, d: 0}, cs: {n: 'CS por minuto', g: 'cs', min: .4}, cst: {n: 'CS por minuto desde el 15', g: 'cs', min: .5}, oro: {n: 'Oro contra tu rival al minuto 15', g: 'oro', min: 350, d: 0, sg: 1},
  kp: {n: 'Participación en las bajas', g: 'kp', min: 6, d: 0, u: '%'}, vi: {n: 'Centinelas puestos', g: 'vi', min: 1.5}, ctl: {n: 'Centinelas de control', g: 'ctl', min: .5}, dan: {n: 'Daño por minuto', g: 'dan', min: 70, d: 0},
  med: {n: 'Muertes del minuto 14 al 25', g: 'mu', min: .6}, pos: {n: 'Veces que caes primero', g: 'sola', min: .5}, est: {n: 'Presencia en dragones, Heraldos y Barones', g: 'obj', min: 15, d: 0, u: '%'}
};
/* en jungla el amuleto se cambia por el lente, y de soporte no se farmea ni se mide el daño */
const vale = (k, r) => !(k === 'vi' && r === 1) && !(r === 4 && /^(c10|cs|cst|dan)$/.test(k));
const num = (k, x) => { const m = MIDE[k], t = m.d === 0 ? mil(Math.abs(x)) : de(Math.abs(x)); return (m.sg ? x < -.5 ? '\u2212' : x > .5 ? '+' : '' : '') + t + (m.u || ''); };
const MINP = 7;
/* un solo número: a = las partidas de ahora, b = las de antes. null: no aplica o faltan datos */
function cotejo(A, B, k, r) {
  const i = KS.indexOf(k), m = MIDE[k]; if (!vale(k, r)) return null; const s = TIPO[k].menos ? -1 : 1, si = l => l.filter(x => x.v[i] !== null), a = si(A), b = si(B); if (a.length < MINP || b.length < MINP) return null;
  const T = [...a, ...b], G = T.filter(x => x.w).map(x => x.v[i]), P = T.filter(x => !x.w).map(x => x.v[i]), ef = G.length > 2 && P.length > 2 ? media(G) - media(P) : 0, aj = l => l.map(x => x.v[i] - (x.w ? ef : 0));
  const x = media(a.map(q => q.v[i])), y = media(b.map(q => q.v[i])), p = aj(a), q = aj(b), d = (media(p) - media(q)) * s, e = Math.sqrt(vari(p) / p.length + vari(q) / q.length), t = e ? d / e : d ? Math.sign(d) * 9 : 0, cr = (x - y) * s;
  const va = Math.abs(t) >= 1.9 && Math.abs(cr) >= m.min && Math.abs(d) >= m.min * .6 && Math.sign(cr) === Math.sign(d) ? Math.sign(d) : 0;
  return {k, x, y, g: m.g, n: m.n, ahora: num(k, x), antes: num(k, y), va, claro: Math.abs(t) >= 2.8, t: Math.abs(t), e: TIPO[k].e};
}
/* L = apuntes de una misma línea, de lo más nuevo a lo más viejo. Compara las últimas (hasta 10) con las anteriores (hasta 20).
   Ganar mejora casi todos los números: ese efecto se descuenta antes de decidir, para no confundir una buena racha con jugar mejor.
   claro: probado barajando partidas reales, sale por pura suerte muy pocas veces; lo demás se dice como «por confirmar» */
function compara(L, r) {
  if (L.length < MINP * 2) return {falta: MINP * 2 - L.length, n: L.length}; const k0 = Math.min(10, L.length >> 1), A = L.slice(0, k0), B = L.slice(k0, k0 + 20), R = [];
  for (const k of KS) { const c = cotejo(A, B, k, r); if (c) R.push(c); }
  const uno = l => { const h = new Set(); return l.sort((x, y) => y.t - x.t).filter(x => !h.has(x.g) && h.add(x.g)); }, mejor = uno(R.filter(x => x.va > 0)), peor = uno(R.filter(x => x.va < 0)), ya = new Set([...mejor, ...peor].map(x => x.g));
  return {a: A.length, b: B.length, wa: A.filter(x => x.w).length, wb: B.filter(x => x.w).length, mejor, peor, igual: uno(R.filter(x => !x.va)).filter(x => !ya.has(x.g)), n: L.length};
}
/* la línea que más juega entre lo reciente */
const suLinea = L => { const n = [0, 0, 0, 0, 0]; L.slice(0, 30).forEach(x => n[x.r]++); return n.indexOf(Math.max(...n)); };

/* ---------- antes de jugar ---------- */
/* [cuándo pasa en una partida, qué se dice, qué hacer]. Lo más costoso va primero: gana los empates */
const val = (x, k) => x.v[KS.indexOf(k)], una = (x, k, n) => { const z = val(x, k); return z === null ? null : z >= n; };
const CUIDA = [
  ['tem', x => una(x, 'tem', 2), 'mueres dos veces o más antes del minuto 14', 'Con menos de media vida, vuelve a base aunque pierdas la oleada.', 'Tus primeras muertes suelen llegar limpiando o yendo a un gank: mira dónde está su jungla antes de entrar al río.'],
  ['obj', x => una(x, 'obj', 1), 'mueres justo antes de un dragón o del Barón', 'Un minuto antes, vuelve a base y camina con tu equipo.'],
  ['sola', x => una(x, 'sola', 2), 'mueres a solas dos veces o más', 'Si faltan dos rivales en el mapa, no pases del río.'],
  ['mue', x => x.f.includes('mue'), 'mueres seis veces o más', 'Antes de avanzar, cuenta cuántos rivales se ven en el mapa.'],
  ['cs', x => x.r === 4 ? null : x.f.includes('cs'), 'dejas farmeo en el mapa', 'Después de cada pelea, limpia lo más cercano antes de volver a base.'],
  ['oro', x => x.f.includes('oro'), 'te quedas atrás en oro', 'Cuando tu rival vuelva a base, pégale a la torre.'],
  ['kp', x => x.r === 0 || x.r === 4 ? null : x.f.includes('kp'), 'llegas tarde a las peleas', 'Empuja tu oleada y muévete antes de que empiece.'],
  ['ctl', x => x.r === 4 ? null : x.f.includes('ctl'), 'juegas casi sin centinelas de control', 'Compra uno en cada vuelta a base.'],
  ['vis', x => x.r === 4 ? x.f.includes('vis') : null, 'pones menos visión que el soporte rival', 'Un minuto antes de cada dragón, deja dos centinelas en su entrada.']
];
const mas = L => CUIDA.map(([k, f, t, c, j], i) => { const l = L.map(f).filter(z => z !== null), n = l.filter(Boolean).length; return {k, t, c, j, n, de: l.length, i}; }).filter(z => z.de >= 4 && z.n >= 3 && z.n / z.de >= .5).sort((a, b) => b.n / b.de - a.n / a.de || a.i - b.i)[0];
/* lo que más se repite con ese campeón en esa línea; con menos de cuatro partidas, lo que más se repite en la línea. {t, s, de} o null */
function repaso(L, c, r) {
  const l = L.filter(x => x.r === r), m = l.filter(x => x.c === c).slice(0, 12), solo = m.length >= 4, z = mas(solo ? m : l.slice(0, 15)); if (!z) return null;
  return {k: z.k, camp: solo, t: z.t, n: z.n, de: z.de, s: r === 1 && z.j || z.c};
}
return {MIDE, MINP, apunta, apunte, compara, cotejo, diario, junta, num, olvidaD, repaso, suLinea, tipoRival, una, val, vale}; })();
/*» avances.js */
$m.avances = (() => { // Lo que ayuda a mejorar y a adaptarse, sacado del diario de quien juega (js/progreso.js): la semana, sus campeones, qué hacer según cómo va la partida y contra qué equipos le cuesta más. Lógica pura.
const {de} = $m.analisis;
const {lunes} = $m.metas;
const {MIDE, vale, val, num, suLinea, repaso, compara} = $m.progreso;
const {TIPO, red, ok} = $m.objetivo;

const media = l => l.reduce((a, x) => a + x, 0) / l.length, vari = l => { const m = media(l); return l.reduce((a, x) => a + (x - m) ** 2, 0) / Math.max(1, l.length - 1); };
const gana = l => l.filter(x => x.w).length, sabe = (l, k) => l.map(x => val(x, k)).filter(z => z !== null), peso = k => TIPO[k].menos ? -1 : 1;
/* distancia entre dos grupos, en veces lo que varía de una partida a otra */
const lejos = (a, b) => { const e = Math.sqrt(vari(a) / a.length + vari(b) / b.length); return e ? (media(a) - media(b)) / e : 0; };

/* antes de jugar: si ese tipo de equipo le cuesta más, cómo jugarle. Null si no se nota */
function avisaE(L, tipos, tq, r) { if (!tipos) return null; const q = contraE(L.filter(x => x.r === r), tq).l.filter(x => tipos.includes(x.k) && x.n >= 5 && x.p <= .45 && x.q - x.p >= .12).sort((a, b) => a.t - b.t)[0]; return q || null; }

/* ---------- la semana ---------- */
const semanaDe = (t, n = 0) => { let i = lunes(t); while (n--) i = lunes(i - 3 * 864e5); return [i, lunes(i + 8 * 864e5)]; };
/* n: 0 esta semana, 1 la pasada. Los números se comparan en la línea que más jugó, contra hasta 20 partidas de antes */
function semana(L, n = 0, ahora = Date.now()) {
  const [ini, fin] = semanaDe(ahora, n), S = L.filter(x => x.i >= ini && x.i < fin); if (!S.length) return {ini, n: 0};
  const r = suLinea(S), A = S.filter(x => x.r === r), B = L.filter(x => x.i < ini && x.r === r).slice(0, 20), C = [], h = new Set();
  if (A.length >= 4 && B.length >= 5) for (const k in MIDE) {
    if (!vale(k, r)) continue; const a = sabe(A, k), b = sabe(B, k); if (a.length < 4 || b.length < 5) continue; const x = media(a), y = media(b), d = (x - y) * peso(k) / MIDE[k].min; if (Math.abs(d) >= 1) C.push({k, g: MIDE[k].g, n: MIDE[k].n, ahora: num(k, x), antes: num(k, y), d});
  }
  C.sort((a, b) => Math.abs(b.d) - Math.abs(a.d)); const uno = C.filter(x => !h.has(x.g) && h.add(x.g)), mejor = S.filter(x => x.s).sort((a, b) => b.s - a.s || b.w - a.w)[0] || null;
  return {ini, n: S.length, w: gana(S), r, a: A.length, b: B.length, sube: uno.filter(x => x.d > 0).slice(0, 3), baja: uno.filter(x => x.d < 0).slice(0, 3), mejor};
}

/* la meta de la semana sale de lo que más empeoró: volver a lo que ya hacía antes. Si hoy casi nunca le sale, primero la mitad del camino */
function metaPeor(L, ahora = Date.now()) {
  const ini = lunes(ahora), B = L.filter(x => x.i < ini), r = suLinea(B), A = B.filter(x => x.r === r), q = compara(A, r).peor?.[0]; if (!q) return null;
  const {k, x, y} = q, a = k === 'oro' ? z => Math.max(200, Math.round(-z / 100) * 100) : red[k], u = sabe(A.slice(0, 20), k), sale = v => u.filter(z => ok(k, z, v)).length / Math.max(1, u.length); let v = a(y), fin = null;
  if (sale(v) < .2 && k !== 'obj') { const m = a((x + y) / 2); if (m !== v) { fin = v; v = m; } } if (sale(v) >= .85) return null;
  return {k, v, ...(fin === null ? {} : {fin}), de: 'peor', antes: q.antes, hoy: q.ahora, n: q.n, claro: q.claro ? 1 : 0};
}

/* ---------- sus campeones ---------- */
/* ganar sube la nota: se descuenta, para comparar cómo juega con cada uno y no solo cuánto gana */
function camps(L) {
  const N = L.filter(x => x.s), G = N.filter(x => x.w).map(x => x.s), P = N.filter(x => !x.w).map(x => x.s), ef = G.length > 2 && P.length > 2 ? media(G) - media(P) : 0, aj = x => x.s - (x.w ? ef : 0), M = new Map();
  L.forEach(x => M.set(x.c, [...(M.get(x.c) || []), x])); const R = {rinde: [], practica: [], deja: [], n: L.length};
  for (const [c, l] of M) {
    if (l.length < 5) continue; const a = l.filter(x => x.s).map(aj), b = N.filter(x => x.c !== c).map(aj), w = gana(l), t = a.length >= 5 && b.length >= 5 ? lejos(a, b) : 0, r = suLinea(l), z = repaso(L, c, r), p = w / l.length, m = L.length - l.length, g = gana(L) / L.length, zw = m >= 5 && g > 0 && g < 1 ? (p - (gana(L) - w) / m) / Math.sqrt(g * (1 - g) * (1 / l.length + 1 / m)) : 0;
    const y = {c, r, n: l.length, w, s: a.length ? media(l.filter(x => x.s).map(x => x.s)) : null, o: b.length ? media(N.filter(x => x.c !== c).map(x => x.s)) : null, z: z?.camp ? z : null, t, v: (w + 3) / (l.length + 6)};
    if (l.length >= 6 && p <= .4 && (t <= -1.3 || zw <= -1.9)) R.deja.push(y); else if ((p > .5 || p === .5 && t >= .5) && (t >= -.5 || y.v >= .57)) R.rinde.push(y); else R.practica.push(y);
  }
  R.rinde.sort((a, b) => b.v - a.v || b.t - a.t); R.practica.sort((a, b) => b.n - a.n); R.deja.sort((a, b) => a.v - b.v); return R;
}

/* ---------- según cómo va la partida ---------- */
/* oro del equipo contra el rival: desde aquí se nota */
const VENTAJA = 1500, estadoOro = g => g >= VENTAJA ? 'g' : g <= -VENTAJA ? 'p' : 'i';
const FRASE = {mu: v => 'mueres ' + v + ' veces', sola: v => 'mueres a solas ' + v + ' veces', obj: v => 'mueres ' + v + ' veces justo antes de un objetivo', cst: v => 'haces ' + v + ' CS por minuto desde el 15', kp: v => 'estás en el ' + v + ' de las bajas', ctl: v => 'pones ' + v + ' centinelas de control'};
const QUE = {
  g: {mu: 'Con ventaja, cada muerte tuya les devuelve oro. Pelea junto a tu equipo.', sola: 'Con ventaja, no entres a solas en su jungla: es lo que buscan.', obj: 'Un minuto antes de cada objetivo, vuelve a base y llega con tu equipo.', cst: 'No sueltes las oleadas por perseguir una baja: así crece la ventaja.', kp: 'Usa la ventaja con los demás: camina con quien vaya más fuerte.', ctl: 'Con ventaja, pon visión en su jungla antes de cada objetivo.'},
  i: {mu: 'Va parejo: una muerte tuya puede decidir el próximo objetivo.', sola: 'Si faltan dos rivales en el mapa, quédate de tu lado.', obj: 'El próximo objetivo decide: llega un minuto antes y con vida.', cst: 'Entre un objetivo y otro, limpia lo más cercano.', kp: 'Empuja tu oleada y muévete antes de que empiece la pelea.', ctl: 'Pon un centinela de control en el próximo objetivo.'},
  p: {mu: 'Yendo atrás, no pelees sin ver a los cinco. Gana tiempo cerca de tus torres.', sola: 'Yendo atrás, limpia solo las oleadas que lleguen a tu lado.', obj: 'Si no llegan con vida a un objetivo, déjenlo y tomen algo del otro lado.', cst: 'Limpia las oleadas que lleguen a tu lado: ese oro es seguro.', kp: 'Espera a pelear juntos: una buena pelea recupera la partida.', ctl: 'Cuida con visión la entrada de tu jungla.'}
}, GEN = {g: ['Convertir la ventaja', 'Después de ganar una pelea, toma una torre o un dragón antes de volver a base.'], i: ['Llegar primero', 'Un minuto antes del próximo objetivo, empuja tu oleada y camina con tu equipo.'], p: ['Ganar tiempo', 'Limpia cerca de tus torres y pelea solo cuando ellos se separen.']};
/* de cada estado: cómo termina y, de lo que pasa después del minuto 15, qué cambia más entre ganar y perder */
function vas(L) {
  const T = L.filter(x => Number.isFinite(x.g));
  return ['g', 'i', 'p'].map(k => {
    const l = T.filter(x => estadoOro(x.g) === k), G = l.filter(x => x.w), P = l.filter(x => !x.w); let m = null;
    if (G.length >= 3 && P.length >= 3) for (const q in FRASE) { const a = sabe(G.filter(x => vale(q, x.r)), q), b = sabe(P.filter(x => vale(q, x.r)), q); if (a.length < 3 || b.length < 3) continue; const d = (media(a) - media(b)) * peso(q), t = lejos(a, b) * peso(q); if (d >= MIDE[q].min && t >= 2 && (!m || t > m.t)) m = {q, t, a: media(a), b: media(b)}; }
    return {k, n: l.length, w: G.length, t: m ? 'Al ganar así, ' + FRASE[m.q](num(m.q, m.a)) + '; al perder, ' + num(m.q, m.b) + '.' : '', c: m ? QUE[k][m.q] : GEN[k][1], q: m?.q || '', gen: GEN[k][0]};
  });
}

/* lo mismo, corto, para la ventana del juego: V = lo que dejó el perfil en «flex-vas»; d = oro de más que llevan */
function vaAhora(V, d) {
  const k = estadoOro(d), x = V?.l?.find?.(z => z.k === k); if (typeof x?.c !== 'string') return null;
  const c = x.c.replace(/^(Con ventaja, |Yendo atrás, |Va parejo: )/, '').split(/\. |: es lo que/)[0].replace(/\.$/, ''); return {k, c: c[0].toUpperCase() + c.slice(1), n: x.n, w: x.w};
}

/* ---------- según el equipo rival ---------- */
const TIPR = {
  T: {n: 'Muchos tanques', x: 'Dos tanques o más', c: 'Pega a quien tengas más cerca y guarda oro para un objeto que baje armadura, resistencia o vida máxima.', s: 'No gastes tu control en el tanque: guárdalo para quien proteja a tu tirador.', f: 'No choques contra su frente: ayuda a cuidar a tu tirador.'},
  A: {n: 'Asesinos', x: 'Dos o más que saltan encima', c: 'Guarda tu escape o tu control para cuando te salten, y no camines a solas después del minuto 14.', s: 'Quédate junto a tu tirador y guarda tu control para cuando le salten.', f: 'Quédate cerca de tu tirador en las peleas: quien le salte te encuentra a ti.'},
  C: {n: 'Mucho control', x: 'Tres o más que inmovilizan', c: 'Botas de Mercurio pronto, y entra a la pelea después de que gasten su control.', s: 'No se junten: un solo control no puede atrapar a dos.', f: 'Botas de Mercurio pronto. Haz que gasten su control en ti y que tu equipo entre después.'},
  P: {n: 'Daño de lejos', x: 'Dos o más de alcance', c: 'No te quedes frente a ellos esperando: pelea rápido o vete a otra oleada.', s: 'Busca iniciar de costado, con visión, antes de que bajen la vida de tu equipo.', f: 'Entra pronto y de costado: esperar de frente les conviene a ellos.'}
};
/* tq: si juega de tanque o luchador, el consejo es otro */
function contraE(L, tq = () => false) {
  const S = L.filter(x => typeof x.e === 'string'), l = Object.keys(TIPR).map(k => {
    const a = S.filter(x => x.e.includes(k)), b = S.filter(x => !x.e.includes(k)), n = a.length, w = gana(a), wb = gana(b), p = n ? w / n : 0, q = b.length ? wb / b.length : 0, g = S.length ? gana(S) / S.length : 0, ee = Math.sqrt(g * (1 - g) * (1 / Math.max(1, n) + 1 / Math.max(1, b.length))), t = ee ? (p - q) / ee : 0; let m = null;
    if (n >= 5 && b.length >= 5) for (const c of ['mu', 'tem', 'oro', 'kp', 'cs']) { const f = z => sabe(z.filter(x => vale(c, x.r)), c), i = f(a), j = f(b); if (i.length < 5 || j.length < 5) continue; const d = (media(i) - media(j)) * peso(c) / MIDE[c].min, u = lejos(i, j) * peso(c); if (d <= -1 && u <= -1.5 && (!m || u < m.u)) m = {u, n: MIDE[c].n, a: num(c, media(i)), b: num(c, media(j))}; }
    const ap = suLinea(a), con = a.filter(x => tq(x.c)).length > n / 2;
    return {k, ...TIPR[k], nom: TIPR[k].n, n, w, de: b.length, wb, p, q, t, m, c: ap === 4 && n ? TIPR[k].s : con ? TIPR[k].f : TIPR[k].c};
  }).filter(x => x.n >= 3);
  const peor = l.filter(x => x.n >= 6 && x.de >= 6 && x.q - x.p >= .15 && x.t <= -1.6).sort((a, b) => a.t - b.t)[0] || null;
  return {n: S.length, l: l.sort((a, b) => a.p - b.p || b.n - a.n), peor, claro: !!peor && peor.t <= -2.2};
}
return {TIPR, VENTAJA, avisaE, camps, contraE, estadoOro, metaPeor, semana, semanaDe, vaAhora, vas}; })();
/*» ugg.js */
$m.ugg = (() => { // Letras del tier list de U.GG (https://u.gg/lol/tier-list): SoloQ, Esmeralda o más, todo el mundo. Copia hecha el 22 de diciembre de 2026.
// Solo valen para su parche; en los demás casos la letra la calcula js/tier.js.
const UGG = {p: '26.24', at: 1797985117889, L: [
  "Anivia/A|Kayle/S|Zac/A|Warwick/A|Quinn/A|Lissandra/A|Singed/A|Malphite/S+|Shen/S|Zaahen/S|Kled/A|Urgot/A|Ornn/A|Camille/S|Ryze/A|Maokai/B|Fiora/S+|Olaf/S|Poppy/A|Teemo/S|Aurora/B|Garen/S+|Gangplank/S+|Nasus/S|Zed/A|Kennen/A|Cho'Gath/S|Illaoi/S|Gwen/S|Sion/A|Irelia/S+|Mordekaiser/S+|Dr. Mundo/A|Sett/S|Gragas/A|Pantheon/A|Tryndamere/A|Tahm Kench/A|Akali/A|Riven/B|Renekton/B|Darius/B|Aatrox/B|Vladimir/B|Sylas/B|Jax/D|Wukong/B|Swain/B|Heimerdinger/B|Gnar/D|Yone/D|Vayne/C|Volibear/D|Trundle/C|Yorick/D|Yasuo/D|Ambessa/D|Rumble/D|Jayce/D|K'Sante/D|Varus/B|Udyr/C",
  "Sion/S+|Rek'Sai/A|Zaahen/A|Zyra/S|Ivern/A|Darius/S|Bel'Veth/S+|Lillia/S+|Zac/S|Rammus/S|Aatrox/A|Kindred/S|Cho'Gath/S|Taliyah/A|Elise/S|Trundle/A|Shyvana/S|Wukong/S|Skarner/A|Gwen/A|Warwick/A|Sejuani/A|Fiddlesticks/A|Evelynn/S|Udyr/A|Naafiri/S+|Nidalee/A|Jarvan IV/S|Gragas/A|Xin Zhao/A|Nunu & Willump/A|Dr. Mundo/A|Nocturne/S+|Amumu/A|Talon/S+|Briar/S|Ekko/B|Quinn/B|Shaco/A|Hecarim/A|Jax/B|Kha'Zix/B|Master Yi/B|Viego/B|Diana/B|Sylas/B|Kayn/C|Graves/D|Fizz/B|Volibear/B|Vi/D|Lee Sin/D|Karthus/C|Rengar/D|Pantheon/B|Qiyana/D|Malphite/C|Ambessa/C|Teemo/B|Zed/D|Locke/D|Jayce/D",
  "Gwen/A|Annie/S|Gragas/A|Riven/A|Vex/S+|Kayle/A|Vel'Koz/A|Fizz/S+|Ekko/S+|Vladimir/S+|Ahri/S+|Aurelion Sol/A|Xerath/S|Diana/S|Katarina/S+|Aurora/A|Swain/A|Hwei/S|Naafiri/A|Pantheon/A|Twisted Fate/S|Lissandra/S|Galio/S|Kassadin/S|Talon/A|Anivia/A|Lux/A|Zoe/S|Ziggs/B|Yone/S|LeBlanc/S+|Veigar/A|Taliyah/A|Malphite/B|Akshan/B|Yasuo/B|Malzahar/B|Viktor/C|Sion/B|Akali/D|Ryze/C|Locke/D|Qiyana/B|Zed/D|Jayce/B|Brand/B|Mel/C|Syndra/D|Sylas/D|Irelia/D|Azir/D|Orianna/D|Cassiopeia/C|Smolder/C|Ezreal/D",
  "Karthus/A|Vel'Koz/A|Hwei/A|Aurelion Sol/A|Swain/A|Kog'Maw/S|Veigar/A|Viktor/A|Mel/S|Lux/A|Vladimir/A|Taliyah/A|Xerath/A|Zeri/S|Katarina/A|Yasuo/S+|Smolder/S+|Twitch/S+|Nilah/A|Jinx/S|Sivir/S|Xayah/S|Ziggs/A|Draven/S+|Corki/S|Varus/A|Miss Fortune/A|Syndra/A|Vayne/S|Jhin/S|Tristana/A|Samira/A|Ashe/B|Yunara/B|Kalista/B|Aphelios/B|Lucian/D|Kai'Sa/D|Kennen/B|Caitlyn/D|Ezreal/D",
  "Taric/A|Galio/A|Braum/S+|Rell/S|Janna/S|Senna/S|Zilean/S|Amumu/A|Sona/S|Elise/A|Alistar/S+|Maokai/A|Blitzcrank/S+|Poppy/S|Thresh/S+|Nami/S+|Leona/S+|Soraka/S|Vel'Koz/A|Hwei/A|Milio/S|Rakan/A|Neeko/A|Renata Glasc/A|Zyra/A|Lulu/A|Seraphine/B|Bard/B|Morgana/B|Nautilus/D|Tahm Kench/B|Pyke/D|LeBlanc/B|Yuumi/D|Karma/D|Lux/D|Shen/B|Brand/C|Xerath/D|Zoe/B|Camille/C|Swain/D|Pantheon/D|Sylas/D|Shaco/D|Ashe/D"
].map(l => Object.fromEntries(l.split('|').map(x => x.split('/'))))};
return {UGG}; })();
/*» tier.js */
$m.tier = (() => { // Tier list por cola, rango y servidor: números en vivo de OP.GG y letras de U.GG (o calculadas a su manera), y la mezcla que usan las recomendaciones de los equipos. Lógica pura, salvo la lectura.
const {ALL} = $m.campeones;
const {NUM} = $m.lol;
const {leerVivo} = $m.partidas;
const {UGG} = $m.ugg;
const API = 'https://lol-api-champion.op.gg/api/', POS = ['TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT'], LETRA = ['S+', 'S', 'A', 'B', 'C', 'D'];
const slug = c => c.toLowerCase().replace(/[^a-z]/g, ''), nom = n => ALL[NUM.indexOf(n)];
/* Riot cuenta los parches desde 2009 y los publica con el año: 16.24 es el 26.24 */
const parche = v => { const [a, b] = String(v || '').split('.'); return a ? (+a + 10) + '.' + b : ''; };
/* cada fila: campeón, tier, puesto, cambio de puesto desde el parche anterior, victorias, uso, baneo, partidas y quién le gana */
function tabla(j) {
  const L = [[], [], [], [], []];
  for (const x of j.data || []) {
    const c = nom(x.id); if (!c) continue;
    for (const p of x.positions || []) {
      const r = POS.indexOf(p.name), s = p.stats, d = s?.tier_data; if (r < 0 || !s?.play || !d?.rank) continue;
      L[r].push({c, t: LETRA[Math.max(0, Math.min(5, d.tier ?? 5))], k: d.rank, d: d.rank_prev_patch ? d.rank_prev_patch - d.rank : 0, w: s.win_rate * 100, p: s.pick_rate * 100, b: s.ban_rate * 100, n: s.play, a: s.kda || 0,
        q: (p.counters || []).filter(y => y.play && y.win / y.play < .5).map(y => nom(y.champion_id)).filter(Boolean).map(slug)});
    }
  }
  L.forEach(l => l.sort((a, b) => a.k - b.k));
  return {p: parche(j.meta?.version), at: Date.parse(j.meta?.analyzed_at) || Date.now(), n: Math.round(L.flat().reduce((a, x) => a + x.n, 0) / 10), L};
}
/* La letra y el puesto. En la vista de U.GG (SoloQ, Esmeralda o más, todo el mundo, su mismo parche) son sus letras. En las demás se calculan:
   cuánto gana el campeón frente al promedio de su línea, multiplicado por cuánto se juega, y se reparten en la misma proporción que U.GG.
   Comprobado con sus 263 campeones del parche 26.24: 61% da la misma letra y 97% queda a una como mucho (con las letras de OP.GG eran 22% y 68%).
   Con pocas partidas el porcentaje baila: se apoya en el de Esmeralda o más, como si fueran APOYO partidas extra. Los porcentajes que se ven no cambian. */
const CORTE = [.12, .32, .64, .80, .87, 1], APOYO = 5000;
const medio = l => l.reduce((a, x) => a + x.w * x.n, 0) / Math.max(1, l.reduce((a, x) => a + x.n, 0));
function letras(v, base, ugg) {
  const U = ugg && UGG.p === v.p ? UGG.L : null;
  return {...v, de: U ? 'ugg' : 'calc', L: v.L.map((l, r) => {
    const m = medio(l), b = base?.L[r], mb = b && medio(b), B = b && Object.fromEntries(b.map(x => [x.c, x.w - mb]));
    const o = l.map(x => { const e = B?.[x.c], g = x.w - m; return {x, s: ((e === undefined ? g : (g * x.n + e * APOYO) / (x.n + APOYO)) + .25) * (x.p + .3)}; }).sort((a, z) => z.s - a.s)
      .map(({x}, i) => ({x, t: U?.[r][x.c] || LETRA[CORTE.findIndex(c => (i + .5) / l.length <= c)]}));
    o.sort((a, z) => LETRA.indexOf(a.t) - LETRA.indexOf(z.t)); // el orden de cada letra se conserva
    /* el cambio de puesto es el de OP.GG: si no cabe en este puesto, no se muestra */
    return o.map(({x, t}, i) => ({...x, t, k: i + 1, d: i + 1 + x.d >= 1 && i + 1 + x.d <= l.length ? x.d : 0}));
  })};
}
/* cuánto puede moverse un porcentaje por la suerte, con 95% de confianza */
const margen = (w, n) => 1.96 * Math.sqrt(Math.max(1, w * (100 - w)) / Math.max(1, n));
/* para equipos de cinco mandan los números de Flex; donde hay pocas partidas se usan los de SoloQ */
const POCAS = 600;
function mezcla(flex, solo) {
  if (!flex || !solo) return flex || solo || null;
  return {...flex, L: flex.L.map((l, r) => { const si = l.filter(x => x.n >= POCAS), ya = new Set(si.map(x => x.c)); return [...si, ...solo.L[r].filter(x => !ya.has(x.c)).map(x => ({...x, sq: 1}))]; })};
}
const hecho = {}, viaje = {}, HORAS = 6 * 36e5, llave = id => 'quinteto-tier2/' + id;
const guardado = id => { try { const x = JSON.parse(localStorage.getItem(llave(id))); return x?.v?.L?.length === 5 ? x : null; } catch { return null; } };
async function bajar(cola, k, reg) {
  for (let n = 0; ; n++) try {
    const r = await fetch(`${API}${reg}/champions/${cola}?tier=${k}`, {signal: AbortSignal.timeout(12000), referrerPolicy: 'no-referrer', credentials: 'omit'}); if (!r.ok) throw Error(r.status);
    const v = tabla(await r.json()); if (v.L.some(l => l.length < 5)) throw Error('incompleto'); return v;
  } catch (e) { if (n) throw e; }
}
const esBase = (k, reg) => k === 'emerald_plus' && reg === 'global';
function leer(cola, k, reg) { const id = [reg, cola, k].join('/');
  return viaje[id] ||= Promise.all([bajar(cola, k, reg), esBase(k, reg) ? null : hecho['global/' + cola + '/emerald_plus'] || leer(cola, 'emerald_plus', 'global').catch(() => null)])
    .then(([v, b]) => hecho[id] = letras(v, b, cola === 'ranked' && esBase(k, reg))).finally(() => { viaje[id] = null; }); }
/* undefined: en camino («al» avisa cuando llega); false: no se pudo, y a los 30 segundos se puede volver a pedir */
function tier(cola, k, reg, al) {
  const id = [reg, cola, k].join('/'); if (id in hecho) return hecho[id];
  leer(cola, k, reg).catch(() => { hecho[id] = false; setTimeout(() => delete hecho[id], 3e4); }).then(al); return undefined;
}
/* la última copia guardada del tier list de OP.GG (Flex, SoloQ y ARAM), por si no responde: la renueva cada día herramientas/leer-tier.mjs */
let cop = null;
const copia = () => cop ||= leerVivo('tier.json', j => j?.flex?.L?.length === 5 && j.solo?.L?.length === 5).then(j => ({...j, flex: letras(j.flex), solo: letras(j.solo, null, true)})).catch(e => { cop = null; throw e; });
/* lo que usan los equipos: Esmeralda o más, todo el mundo. Se guarda seis horas para que la página abra con los números ya puestos */
async function deEquipo() {
  const uno = async cola => { const id = 'global/' + cola + '/emerald_plus', g = guardado(id); if (g && Date.now() - g.t < HORAS) return hecho[id] = g.v;
    try { const v = await leer(cola, 'emerald_plus', 'global'); try { localStorage.setItem(llave(id), JSON.stringify({t: Date.now(), v})); } catch {} return v; } catch (e) { if (g) return g.v; throw e; } };
  const [flex, solo] = await Promise.all([uno('flex').catch(() => null), uno('ranked').catch(() => null)]);
  if (!flex && !solo) { const c = await copia(); return {solo: c.solo, mix: mezcla(c.flex, c.solo), copia: c.at}; }
  return {solo: solo || flex, mix: mezcla(flex, solo), sinFlex: !flex};
}
return {POCAS, copia, deEquipo, letras, margen, mezcla, parche, tabla, tier}; })();
/*» traer.js */
$m.traer = (() => { // Los datos públicos de cada jugador, pedidos a la app. Desde la 5.5 el rango y los campeones llegan solos y se enseñan de una vez; las partidas recientes vienen después.
const {leerPerfil, leerUltimas} = $m.envivo;
const {texto} = $m.partidas;
/* f = ficha {st: 'va', …}: se llena con st, pf (rango y campeones) y ul (últimas partidas). jugador(n, t, que): que = 'p', 'm' o nada para las dos juntas; vale(): si esta ficha sigue en uso; solo: sin partidas recientes */
function traer(f, p, {jugador, vale, cambio, partes, solo, esperas = [2000, 6000]}) {
  const pide = (que, bien, mal) => {
    let veces = 0; const otra = st => { if (!vale()) return; if (veces < esperas.length) setTimeout(ir, esperas[veces++]); else { mal(st); cambio(); } };
    const ir = () => { if (vale()) jugador(p.n, p.t, que).then(r => { if (!vale()) return; if (r?.estado === 'ok') { bien(r); cambio(); } else if (r?.estado === 'nohay') { mal('no'); cambio(); } else otra('mal'); }, () => otra('mal')); }; ir();
  };
  const pf = r => { try { f.pf = r.pf || leerPerfil(texto(r.p)); f.st = 'ok'; } catch { f.st = 'no'; } }, ul = r => { try { f.ul = r.ul || leerUltimas(texto(r.m), p.n, p.t); } catch { f.ul = []; } }, sin = st => { f.st = st; };
  if (!partes) { pide('', r => { pf(r); ul(r); }, sin); return; }
  // un momento después, para que los diez rangos vayan primero
  pide('p', pf, sin); if (solo) return; setTimeout(() => pide('m', ul, () => { f.ul = []; }), 60);
}
return {traer}; })();
/*» sobreop.js */
$m.sobreop = (() => { // Las opciones de la ventana dentro del juego. Se eligen en «Ajustes de la app» o en la pestaña Ajustes de la propia ventana, y se guardan en esta PC.
const {RCS} = $m.envivo;

const TABS = [['j', 'Jugadores'], ['b', 'Mi build'], ['o', 'Oro y objetivos']], LINEAS = ['Top', 'Jungla', 'Mid', 'ADC'];
/* [clave, nombre, qué es, tipo]: tecla = con su atajo; panel = oculto, con Tab o siempre; si = encendido o apagado */
const SOB = [['vj', 'Jugadores', '', 'tecla'], ['vb', 'Mi build', '', 'tecla'], ['vo', 'Oro y objetivos', '', 'tecla'],
  ['cs', 'CS por minuto', 'Arriba a la derecha, con tu meta. En soporte, tu visión', 'panel'], ['una', 'Meta de la partida', 'Al empezar, cuando cambia y con Tab', 'panel'], ['ritmo', 'Tu partida', 'CS contra tu rival, KDA y visión', 'panel'], ['oro', 'Oro de cada jugador', '', 'panel'], ['obj', 'Objetivos', 'Dragón, Barón e inhibidores', 'panel'], ['mis', 'Misión de cada línea', 'Cuánto lleva cada quien de tu equipo y qué gana al completarla', 'panel'], ['orden', 'Orden de habilidades', '', 'panel'], ['build', 'Tu build', 'Con sus piezas', 'panel'],
  ['pv', 'Puntos de visión', 'Dónde poner centinelas, según tu línea y el objetivo que viene. En dorado, las Luxfeéricas de LoL', 'panel'],  ['mapa', 'Tiempos en el minimapa', 'Dragón, Barón, inhibidores y torres del nexo', 'si'], ['nivel', 'Aviso de habilidad', 'Al subir de nivel, señala el botón que toca', 'si'],
  ['mu', 'Mientras vuelves', 'Qué te alcanza y qué objetivo sigue', 'mu'], ['fin', 'Cierre de partida', 'Tu KDA, tus CS y si cumpliste la meta', 'si'],
  ['al', 'Plan del equipo', 'Al empezar: quién inicia, a quién cuidar y qué objetivo va primero', 'si'], ['ah', 'Tu línea', 'Al empezar: qué cuidar de tu rival directo', 'si'], ['ap', 'Prepárate', '1 minuto y 20 segundos antes de cada objetivo', 'si'], ['ad', 'Objetivo por salir', '30 segundos antes: dragón, larvas, Heraldo y Barón', 'si'], ['as', 'Punto de alma', 'Cuando el próximo dragón decide el alma', 'si'], ['ai', 'Inhibidores y torres del nexo', '30 segundos antes de que vuelvan', 'si'],
  ['av', 'Centinelas', 'Cuando llevas rato sin visión puesta', 'si'], ['ab', 'Volver a base', 'Llevas más de 1.500 de oro sin gastar', 'si'], ['ao', 'Ya te alcanza', 'Tu oro alcanza para lo que sigue, o tu misión te da algo nuevo', 'si'], ['ar', 'Rival con ventaja', 'Desde el minuto 4, qué objeto te sirve contra quien se está adelantando. Es opcional', 'si'], ['ae', 'Se adapta al rival', 'Si compran armadura, resistencia, vida o curación, o cambian de tipo de daño: qué objeto responde. Es opcional', 'si'], ['ac', 'Tus CS', 'Cómo vas con tu meta en los minutos 5, 10 y 15', 'si'],
  ['aq', 'Vida o maná bajos', 'Al salir de una pelea con poca vida o sin maná: si te alcanza algo o si da tiempo antes del objetivo', 'si'], ['ay', 'Corregir a tiempo', 'Al volver de una muerte, qué cambiar. Y cuando faltan dos o más de tu equipo', 'si'], ['ak', 'Buff por acabar', '30 segundos antes de que se acabe el de Barón o el de Anciano', 'si'],
  ['tus', 'Tus aumentos', 'Los que llevas con su letra, qué pide su misión y en qué nivel toca el próximo', 'panel'], ['caos', 'Letra de cada aumento', 'Qué tan bueno es con tu campeón, en cada carta. La app lee los nombres en tu pantalla y no guarda nada', 'si'],
  ['vm', 'Modo mínimo', 'Esconde todo menos los avisos, hasta que la aprieten otra vez', 'tecla']];
/* lo que dibuja la app desde la versión 5.0 */
const DE5 = /^(fin|a[a-z]|vm|son)$/, desde = k => k === 'caos' || k === 'tus' ? 6 : k === 'aq' ? 5.9 : k === 'pv' ? 5.1 : DE5.test(k) ? 5 : 0, AVI = /^a[a-z]$/;
/* cada aviso tiene su sonido, y cada objetivo el suyo */
const SONIDOS = [['dr', 'Dragón'], ['la', 'Larvas'], ['he', 'Heraldo'], ['ba', 'Barón'], ['an', 'Dragón Anciano'], ['as', 'Punto de alma'], ['ai', 'Inhibidor o torre del nexo'], ['av', 'Centinelas'], ['ab', 'Volver a base'], ['ao', 'Ya te alcanza'], ['ar', 'Rival con ventaja'], ['ac', 'Tus CS'], ['n', 'Subir de nivel']];
const VOLS = [[1, 'Bajo'], [2, 'Medio'], [3, 'Alto']], CADAS = [[2, '2 min'], [3, '3 min'], [5, '5 min']];
/* encendidos si no se dice otra cosa */
const suenaS = (q, k) => (q.son ?? 's') !== '' && !q.mudo?.[k];
/* el sonido de subir de nivel: el del estilo (con uno más grande para la R) o el de siempre, que es el mismo para todos */
const NSON = [['', 'El de tu estilo'], ['x', 'El de siempre']], sonN = (q, gran) => q.nson === 'x' ? 'n' : 'n' + estilo(q) + (gran ? 'r' : '');
/* con el estilo Arcade los avisos suenan a máquina de 8 bits; con «El de siempre», como en los demás */
const sonA = (q, k) => estilo(q) === 'R' && q.nson !== 'x' && /^a[a-z]$|^(dr|la|he|ba|an)$/.test(k) ? k + 'R' : k;
/* dos juegos de ajustes: el de la Grieta y el de ARAM: Caos, que se pone solo al entrar a ese mapa. Cada uno guarda qué se ve, dónde y de qué tamaño; el estilo, las letras, los sonidos y las teclas son los mismos en los dos */
const MODOS = [['', 'Grieta'], ['caos', 'ARAM: Caos']], modoP = x => x?.mapa === 12 || /^(ARAM|KIWI)/i.test(x?.modo || '') ? 'caos' : '';
const SUYO = ['no', 'fijo', 'pos', 'tam', 'mio', 'abre', 'avi', 'z'], DCAOS = /^(v.|oro|orden|build|tus|nivel|mu|fin|ao|ar|ae|caos)$/, SOLOC = /^(tus|caos)$/, tiene = (m, k) => m ? DCAOS.test(k) : !SOLOC.test(k);
const DICE = {vo: ['Oro y aumentos', ''], mu: ['Al morir', 'Todo lo que te alcanza para comprar y si te toca aumento'], ao: ['Ya te alcanza', 'Tu oro alcanza para lo que sigue: lo compras al morir'], fin: ['Cierre de partida', 'Tu KDA y los aumentos que llevaste']};
/* las piezas de cada modo, con el nombre que les toca ahí */
const sobM = (m = '') => sobM[m] ||= SOB.filter(y => tiene(m, y[0])).map(y => m && DICE[y[0]] ? [y[0], ...DICE[y[0]], y[3]] : y);
const pestM = m => m ? [TABS[0], TABS[1], ['o', DICE.vo[0]]] : TABS;
let MO = '';
const ponModo = m => { const c = m !== MO; MO = m; return c; };
const lee1 = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, pon1 = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
/* avisos que llegaron después: quien ya estaba en Básico no los recibe sin pedirlos */
const NUE = ['aq', 'ay', 'ak'];
const leeG = () => { let q = lee1('flex-sobre') || {}; q = {claro: 100, z: 1, letra: 1, vol: 2, cada: 3, ...q, pos: q.pos || {}, no: q.no || {}, fijo: q.fijo || {}, tam: q.tam || {}, tec: q.tec || {}, lin: q.lin || {}}; if (NUE.some(k => !(k in q.no)) && sobM().every(([k]) => NUE.includes(k) || estado(q, k) === (PRE.b[k] || ''))) q.no = {...Object.fromEntries(NUE.map(k => [k, 1])), ...q.no}; return q; };
/* la primera vez, el de ARAM: Caos empieza igual de lleno que el de la Grieta */
const leeS = (m = MO) => { const q = leeG(); if (!m) return q; const c = lee1('flex-sobre-caos'), de = o => Object.fromEntries(Object.entries(o).filter(([k]) => DCAOS.test(k))); return c ? {...q, mio: undefined, abre: undefined, avi: undefined, ...c, no: c.no || {}, fijo: c.fijo || {}, pos: c.pos || {}, tam: c.tam || {}, modo: m} : {...q, no: de(q.no), fijo: de(q.fijo), pos: {}, tam: {}, mio: undefined, modo: m}; };
const guardaS = q => { const {modo, ...r} = q; if (!modo) return pon1('flex-sobre', r); const b = lee1('flex-sobre') || {}, c = {}, t = {}; for (const k in r) (SUYO.includes(k) ? c : t)[k] = r[k]; for (const k of SUYO) if (k in b) t[k] = b[k]; pon1('flex-sobre-caos', c); pon1('flex-sobre', t); };
/* «Tus CS» empieza apagado: la tarjeta de CS ya lo dice. '' oculto, 't' con Tab, 's' siempre. La tarjeta de CS sale siempre si no se dice otra cosa */
const estado = (q, k) => !tiene(q.modo, k) ? '' : k === 'mapa' ? q.chapas === false ? '' : 's' : (k === 'ac' ? q.no[k] !== 0 : q.no[k]) ? '' : k === 'cs' ? q.cst || 's' : /^(v.|nivel|fin|caos|a[a-z])$/.test(k) || q.fijo[k] ? 's' : 't';
/* las líneas donde se apagó la tarjeta de CS: hay que decirlo junto a «Siempre», o parece un fallo */
const sinCS = q => LINEAS.filter((_, i) => q.lin?.[i]).join(', ').replace(/, ([^,]*)$/, ' y $1');
/* si la tarjeta de CS salió en la última partida y, si no, por qué: así se sabe si fue un ajuste o un fallo. si = desde qué minuto; por = motivo. Sin nombres ni datos de la partida */
const PORQ = {o: 'estaba en «Oculto»', t: 'estaba en «Con Tab» y no se apretó', m: 'se escondió todo con el modo mínimo', p: 'jugaste de soporte', f: 'no se pudo dibujar'};
const guardaT = d => { try { localStorage.setItem('flex-tarjeta', JSON.stringify(d)); } catch {} };
const dijoT = () => { let d; try { d = JSON.parse(localStorage.getItem('flex-tarjeta')); } catch {} if (!d) return ''; if (d.si) return 'En tu última partida salió desde el minuto ' + d.si + '.'; const p = /^l[0-3]$/.test(d.por) ? LINEAS[d.por[1]] + ' estaba apagada en esta tarjeta' : PORQ[d.por]; return p ? 'En tu última partida no salió: ' + p + '.' : ''; };
/* cuánto se ve dentro del juego, de una sola vez. Completo es todo lo de siempre; cada pieza se sigue pudiendo cambiar aparte */
const CUANG = [['b', 'Básico', 'Aviso antes de cada dragón y Barón, y tu build con Tab. Nada fijo en la pantalla.'], ['n', 'Normal', 'Tus CS, qué habilidad subir y los objetivos. Lo que más ayuda, sin tapar el juego.'], ['c', 'Completo', 'Todos los paneles y avisos: oro de cada jugador, misiones, visión y rivales.']], CUANC = [['b', 'Básico', 'La letra de cada aumento, y con Tab tu build y tus aumentos. Nada fijo en la pantalla.'], ['n', 'Normal', 'Además, qué habilidad subir y todo lo que te alcanza al morir.'], ['c', 'Completo', 'Todos los paneles y avisos: también el oro de cada jugador y qué comprar contra los rivales.']];
const cuantoM = m => m ? CUANC : CUANG;
const BAS = {vj: 's', vb: 's', vo: 's', vm: 's', una: 't', build: 't', fin: 's', ad: 's', ao: 's', caos: 's'}, PRE = {b: BAS, n: {...BAS, cs: 's', nivel: 's', mapa: 's', mu: 't', ritmo: 't', obj: 't', av: 's', ai: 's', aq: 's', ay: 's', ak: 's'}, c: Object.fromEntries(SOB.map(([k, , , t]) => [k, k === 'ac' ? '' : /^(panel|mu)$/.test(t) && k !== 'cs' ? 't' : 's']))};
const pre = (m, k) => k === 'tus' ? 't' : PRE[m][k] || '';
/* en cuál va; '' si cambió algo a mano */
const cuanto = q => ['c', 'n', 'b'].find(m => sobM(q.modo).every(([k]) => estado(q, k) === pre(m, k))) || '';
/* lo que alguien eligió pieza por pieza se guarda antes de cambiar, para poder volver */
function ponCuanto(q, m) {
  const de = () => ({no: {...q.no}, fijo: {...q.fijo}, ...(q.modo ? {} : {cst: q.cst, chapas: q.chapas})}); if (m === '') { if (q.mio && cuanto(q)) Object.assign(q, JSON.parse(JSON.stringify({...(q.modo ? {} : {cst: null, chapas: null}), ...q.mio}))); for (const k of ['cst', 'chapas']) if (q[k] === null) delete q[k]; return q; }
  if (!PRE[m]) return q; if (!cuanto(q)) q.mio = de(); for (const [k] of sobM(q.modo)) cambia(q, k, pre(m, k)); return q;
}
function cambia(q, k, v) {
  if (k === 'cuanto') return ponCuanto(q, v);
  if (k === 'lint') q.lin = {}; else if (k === 'temaE' || k === 'pag') { const p = enPagina(q), j = estilo(q); q.pag = k === 'pag' ? v : p; q.tema = k === 'pag' ? j : v; delete q.temaj; delete q.temaq; } else if (k === 'mapa') q.chapas = !!v; else if (SOB.some(y => y[0] === k)) { if (!v) q.no[k] = 1; else if (k === 'ac' || NUE.includes(k)) q.no[k] = 0; else delete q.no[k]; if (k === 'cs') { if (v) q.cst = v; } else if (v === 's') q.fijo[k] = 1; else delete q.fijo[k]; }
  else if (/^mudo/.test(k)) { q.mudo ||= {}; if (v) delete q.mudo[k.slice(4)]; else q.mudo[k.slice(4)] = 1; }
  else if (/^lin\d$/.test(k)) { if (v) delete q.lin[k[3]]; else q.lin[k[3]] = 1; } else if (/^tec[jbom]$/.test(k)) q.tec[k[3]] = v; else q[k] = v;
  return q;
}
/* Alt + una letra. Las que LoL ya usa con Alt no se ofrecen */
const VALE = /^Key[ACG-PSTU-Z]$/, teclas = q => { const t = {j: q.tec?.j || 'I', b: q.tec?.b || 'O', o: q.tec?.o || 'P'}, l = Object.values(t); return {...t, m: [q.tec?.m, 'M', 'U', 'L', 'N'].find(y => y && !l.includes(y))}; };
const cual = (q, e) => { if (!e.altKey || e.ctrlKey) return ''; const T = teclas(q); return ['j', 'b', 'o'].find(k => e.code === 'Key' + T[k] && !q.no['v' + k]) || ''; };
/* los estilos: la ventana del juego usa siempre uno de los cinco; la página usa los tres primeros o el suyo, el original. «transparente»: desde esa versión de la app se aclara solo el fondo */
const ESTILOS = [['C', 'Constelación', 'Noche violeta y estrellas'], ['A', 'Hextech', 'Marcos dorados y verde azulado, como la tienda de LoL'], ['B', 'Competitivo', 'Bloques azul y rojo, como un torneo en vivo'], ['T', 'Tinta', 'Pincel, papel rasgado y flores de cerezo'], ['R', 'Arcade', 'Píxeles y monedas, como una máquina de los 80']], TRANS = 5.2;
/* tema: el del juego. pag: el de Quinteto, '' = original. No dependen uno del otro. temaj y temaq son de antes, cuando era uno solo con dos interruptores: se leen para no perder lo elegido */
const uno = t => /^[ABCR]$/.test(t) ? t : '';
const estilo = q => q.temaj === '' ? 'C' : /^[ABCTR]$/.test(q.tema) ? q.tema : 'C', enPagina = q => uno(q.pag ?? (q.temaq === '' ? '' : q.tema));
const CLAROS = [0, 25, 40, 55, 70, 85, 100], TAMS = [[.8, '80%'], [.9, '90%'], [1, '100%'], [1.15, '115%'], [1.3, '130%']], LETRAS = [[1, 'Normal'], [1.25, 'Grande'], [1.5, 'Enorme']], ABRE = [['', 'Nada'], ...TABS], VERP = [['', 'Oculto'], ['t', 'Con Tab'], ['s', 'Siempre']], VERM = [['', 'Oculto'], ['t', 'Al morir'], ['s', 'Siempre']];
return {ABRE, AVI, CADAS, CLAROS, DE5, ESTILOS, LETRAS, LINEAS, MODOS, NSON, RCS, SOB, SONIDOS, TABS, TAMS, TRANS, VALE, VERM, VERP, VOLS, cambia, cual, cuanto, cuantoM, desde, dijoT, enPagina, estado, estilo, guardaS, guardaT, leeS, modoP, pestM, ponModo, sinCS, sobM, sonA, sonN, suenaS, teclas}; })();
/*» tablero.js */
$m.tablero = (() => { // Lo que se ve de la partida en vivo: las tres pestañas y los paneles. Lo usan la ventana dentro del juego (overlay.html) y «En partida» de la app.
const {ALL, LI, pic, emblema} = $m.campeones;
const {NUM} = $m.lol;
const {listo, cargar, armar, niveles, conMedidas} = $m.builds;
const {conPocion} = $m.catalogo;
const {lectura, razones, miDano, real, vende, hechos, lleno, conMios} = $m.lectura;
const {RN, REG, opciones, clave, deCopia, copiaDe, rutas, afin, juego, usadas, conFavorita, rutaFavorita, conRuna} = $m.opciones;
const {adaptar, adaptarRutas, pide: pideO} = $m.adaptar;
const {puesta} = $m.puesta;
const {modoDe} = $m.mesa;
const {perfil} = $m.recomendar;
const {deBuild} = $m.opcionales;
const {mejoras: mejorasS, punto, conCentinelas, inicioS, CUANDO} = $m.soporte;
const {NOR, RAN} = $m.roles;
const {misiones, PREMIO, COMO} = $m.mision;
const {avance: avanceAu, lista: listaAu} = $m.misaum;
const {NIV: NAU, LET, CLA} = $m.aumentos;
const {modo, RAREZA} = $m.aram;
const {contra, fuerte, amenaza, VA} = $m.avisos;
const {entra, huella, cambiosDe, guardaC} = $m.cambio;
const {pulir} = $m.confianza;
const {deVivo} = $m.vision;
const {planear, corto} = $m.plan;
const {linea, breve, dejado} = $m.linea;
const {lineas} = $m.analisis;
const {vaAhora} = $m.avances;
const {copia} = $m.tier;
const {traer} = $m.traer;
const {enVivo, anota: anotaM, guardada, deLinea, texto: metaT, plano} = $m.objetivo;
const {sobM, pestM, modoP, VERM, desde, AVI, VOLS, CADAS, cuantoM, cuanto, RCS, LINEAS, TAMS, LETRAS, ABRE, VERP, ESTILOS, TRANS, estilo, leeS, estado, teclas, sinCS, NSON} = $m.sobreop;
const {TG, quienes, ordenar, oro, parejas, porMin, cuentaCS, sinDato, marcaFalta, ritmo, metaCS, toca, piezas, alcanza, compra, objetivos, arriba, mejoras, equipoDe: deEquipo, anota, vuelven, reloj, ficha, equipo, cruce} = $m.envivo;
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';'), lee = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const mil = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.'), LADO = ['top', 'jungla', 'mid', 'ADC', 'soporte'], num = c => NUM[ALL.indexOf(c)];
const CR = {IRON: '#8a8078', BRONZE: '#c08457', SILVER: '#c2cade', GOLD: '#e3bd6a', PLATINUM: '#4fcfd6', EMERALD: '#35d08c', DIAMOND: '#8fbcff', MASTER: '#c06bff', GRANDMASTER: '#ff5d6c', CHALLENGER: '#ffd873'};
const dd = (t, f) => 'https://ddragon.leagueoflegends.com/cdn/' + (t === 'img' ? 'img/' : listo().v + '/img/' + t + '/') + f;
const im = (u, s, n, k = '') => `<img src="${esc(u)}" width="${s}" height="${s}" alt="${esc(n)}" title="${esc(n)}"${k ? ` class="${k}"` : ''}>`;
const vacia = (s, k = '') => `<i class="va ${k}" style="width:${s}px;height:${s}px"></i>`;
const it = (i, s, k) => { const o = listo()?.obj[i]; return o ? im(dd('item', i + '.png'), s, o[0], k) : vacia(s, k); }, onom = i => listo()?.obj[i]?.[0] || 'Objeto';
const ru = (i, s) => { const o = listo()?.run[i]; return o ? im(dd('img', o[1]), s, o[0], 're') : vacia(s, 're'); };
const hzn = (i, s) => { const o = listo()?.hz[i]; return o ? im(dd('spell', o[1]), s, o[0]) : vacia(s); };
/* el juego da el nombre interno del hechizo; las mejoras de Castigo y las variantes se muestran como el normal */
const hzj = (q, s) => { const B = listo(), n = /Smite/i.test(q) ? 'SummonerSmite' : (/Summoner[A-Za-z_]+/.exec(String(q).replace(/^.*?_SummonerSpell_/, '')) || [''])[0].replace(/_(DisplayName|Description).*$/, ''), o = B && Object.values(B.hz).find(x => x[1] === n + '.png'); return o ? im(dd('spell', o[1]), s, o[0]) : vacia(s); };
const et = ([t, k]) => `<span class="et ${k}">${k === 'b' ? '+ ' : k === 'm' ? '− ' : ''}${esc(t)}</span>`, ets = l => l.length ? `<div class="ets">${l.map(et).join('')}</div>` : '';
const rombo = (c, s, k) => `<span class="rb ${k}" style="--t:${s}px" role="img" aria-label="${esc(c)}">${pic(c, s - 8)}</span>`;
const uno = v => v.toFixed(1).replace('.', ','), cp = v => v >= 54 ? 'b' : v < 48 ? 'm' : 'n';
/* los íconos del minimapa de LoL, en este orden en objetivos.webp */
const OBJ = ['Dragón', 'Fire', 'Earth', 'Water', 'Air', 'Hextech', 'Chemtech', 'Dragón Anciano', 'Barón', 'Heraldo', 'Larvas', 'Inhibidor', 'Torre'], ELEM = {Fire: 'infernal', Earth: 'de montaña', Water: 'de océano', Air: 'de nube', Hextech: 'hextech', Chemtech: 'tecnoquímico'};
const iob = (n, s, t = '') => `<lol-ob${t ? ` role="img" aria-label="${t}" title="${t}"` : ' aria-hidden="true"'} style="--s:${s}px;--x:${Math.max(0, OBJ.findIndex(k => n.startsWith(k) && (k !== 'Dragón' || n !== 'Dragón Anciano')))}"></lol-ob>`;
const LOGO = '<svg class="lg" aria-hidden="true" viewBox="0 0 34 40"><path d="M17 1L33 20 17 39 1 20Z" fill="none" stroke="#e3bd6a" stroke-width="3"/><path d="M17 8L26 20H8Z" fill="#6fb1ff"/><path d="M17 32L26 20H8Z" fill="#a98bff"/></svg>';
const FL = '<svg class="fl" aria-hidden="true" width="9" height="14" viewBox="0 0 9 14"><path d="M1 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

/* cambia solo lo que es distinto: así un clic no se pierde aunque los relojes se muevan cada segundo */
function pintaEn(e, h) { if (e.dataset.h === h) return; e.dataset.h = h; const t = document.createElement('template'); t.innerHTML = h; iguala(e, t.content); }
function iguala(a, b) {
  const A = [...a.childNodes], B = [...b.childNodes];
  B.forEach((n, i) => { const o = A[i]; if (!o) a.append(n); else if (o.nodeName !== n.nodeName) o.replaceWith(n); else if (n.nodeType !== 1) { if (o.data !== n.data) o.data = n.data; } else { for (const q of [...o.attributes]) if (!n.hasAttribute(q.name)) o.removeAttribute(q.name); for (const q of n.attributes) if (o.getAttribute(q.name) !== q.value) o.setAttribute(q.name, q.value); iguala(o, n); } });
  A.slice(B.length).forEach(n => n.remove());
}
/* jugador(n, t) lo da la app: pregunta a OP.GG desde esta PC. cambio() avisa que llegó algo y hay que pintar otra vez */
function crear({jugador, cambio, partes = () => false}) {
  let QU = {}, MI = {}, ms = [], MM = {}, mt = null, mt0 = '', mtA = 0, x = null, E = null, U = null, ses = '', F = {}, CM = {}, MU = {}, ini = false; const pide = () => cambio(), share = (c, r) => { const y = U?.[c]; return y ? y[r] / y.reduce((a, b) => a + b, 0) : 0; };
  const base = () => { if (ini) return; ini = true; cargar().then(() => { if (x) pon(x); cambio(); }, () => { ini = false; }); copia().then(T => { U = {}; lineas(T.solo).forEach((l, r) => l.forEach(y => (U[y.c] ??= [0, 0, 0, 0, 0])[r] = y.n)); if (x) pon(x); cambio(); }, () => {}); };
  function pon(d) {
    x = d; if (!d) { QU = {}; MI = {}; ms = []; E = null; F = {}; CM = {}; MU = {}; MM = {}; mt = null; mt0 = ''; ses = ''; return; }
    x = d = {...d, j: quienes(QU, d)}; base(); const id = d.j.map(p => p.n + p.raw).sort().join(); if (id !== ses) { ses = id; F = {}; CM = {}; MU = {}; MI = {}; }
    E = ordenar(d, listo(), share); for (const p of [...E.nos, ...E.riv]) p.ce = cuentaCS(CM, p, d.t || 0); if (E.grieta) marcaFalta(CM, E.riv, huella(id), d.t || 0); for (const p of E.riv) { p.hace = p.r > 3 && p.lin || p.falta ? 0 : sinDato(CM, p, d.t || 0); } ms = E.clasica ? misiones(MI, E.nos, d, i => !!listo()?.obj[i]?.[2]?.includes('b')) : []; anota(MU, d); meta_(); mia(); // la build se pide desde el inicio, para que ya esté al abrirla
    for (const p of [...E.nos, ...E.riv]) if (p.id && !p.bot && !F[p.id]) {
      const f = F[p.id] = {st: 'va'}; traer(f, p, {jugador, partes: partes(), cambio, vale: () => F[p.id] === f});
    }
  }
  /* lo que OP.GG sabe de un campeón en su línea: victorias por rival y por duración */
  const datoC = p => { const c = num(p.c); if (!c || !E) return null; return opciones(E.grieta ? {c, r: p.r, k: 'emerald_plus', cola: 'ranked', reg: 'global', vs: 0} : {c, r: 5, k: 'all', cola: 'aram', reg: 'global', vs: 0}, pide) || null; };
  const cruza = (a, b) => { if (!E.grieta || !a || !b) return null; const q = datoC(a)?.cu.find(y => y[0] === num(b.c)); if (q?.[1] >= 60) return cruce(q); const z = datoC(b)?.cu.find(y => y[0] === num(a.c)); return z ? cruce([0, z[1], z[1] - z[2]]) : null; };

  /* ---------- Alt + I: frente a frente ---------- */
  function lado(p, der) {
    if (!p) return `<div class="ld ${der ? 'r' : 'a'}"></div>`;
    const f = F[p.id], y = f?.st === 'ok' ? ficha(p, f, x.cola) : null, k = der ? 'r' : 'a'; let h;
    if (p.bot) h = '<p class="nt">Es un bot.</p>';
    else if (!p.id) h = '<p class="nt">Tiene el nombre oculto. No mostramos sus datos.</p>';
    else if (!f || f.st === 'va') h = '<p class="nt cg">Buscando sus partidas…</p>';
    else if (!y) h = `<p class="nt">${f.st === 'no' ? 'Sin partidas públicas en OP.GG.' : 'OP.GG no respondió.'}</p>`;
    else {
      const c = y.ch, v = c ? Math.round(c.w / c.n * 100) : 0;
      h = `<div class="l2">${c ? `<b class="pc ${cp(v)}">${v}%</b><span>en ${c.n} ${c.n === 1 ? 'partida' : 'partidas'}, KDA ${((c.k + c.a) / Math.max(1, c.d)).toFixed(1).replace('.', ',')}</span>` : '<span>Sin clasificatorias recientes con este campeón</span>'}${y.ul.length ? `<span class="ul" role="img" aria-label="Últimas partidas, de la más nueva a la más vieja: ${y.ul.map(w => w ? 'ganó' : 'perdió').join(', ')}">${y.ul.map(w => `<i class="${w ? 'g' : 'p'}"></i>`).join('')}</span>` : ''}${y.rec ? `<span class="sv rc">Últimas ${y.rec[0] + y.rec[1]}: ${y.rec[0]}-${y.rec[1]}</span>` : ''}</div>${ets(y.et)}`;
    }
    const g = y?.liga, rg = y ? `<span class="rg" style="--c:${CR[g?.k] || '#8b95b8'}">${emblema(g?.k, 30)}${g ? esc(g.t + (g.d ? ' ' + g.d : '')) : 'Sin rango'}</span>` : '';
    return `<div class="ld ${k}${p.yo ? ' yo' : ''}">${rombo(p.c, 108, k)}<div class="hz">${(p.hz || []).map(q => hzj(q, 28)).join('')}${ru(p.ru?.[0], 28)}</div><div class="tx"><div class="l1"><b class="cn">${esc(p.c)}</b>${p.id ? `<span class="nm">${esc(p.n)}</span>` : ''}${rg}</div>${p.cs === undefined ? '' : `<p class="ah">${p.k || 0}/${p.d || 0}/${p.a || 0}, ${porMin(p, x.t) === null ? (p.falta ? 'Más de ' : '') + p.cs + ' CS' : `<b>${csDe(p)} CS</b>, ${uno(porMin(p, x.t))} por minuto`}</p>`}${h}</div></div>`;
  }
  const med = (p, a, b) => { const q = cruza(a, b); return `<div class="md">${LI[p] || ''}${q ? `<b class="${q.k}">${q.t}</b><span>${Math.round(q.w)}% en esta línea</span>` : `<span>${E.grieta ? 'Pocas partidas entre los dos' : 'Todos juntos'}</span>`}</div>`; };
  const eqs = () => { const du = p => c => datoC(p.find(y => y.c === c))?.du; return [equipo(E.nos, du(E.nos)), equipo(E.riv, du(E.riv))]; };
  function jugadores() {
    const [a, b] = eqs();
    return `<div class="fs">${parejas(E).map(([p, q, i]) => `<div class="fr">${lado(p, 0)}${med(i, p, q)}${lado(q, 1)}</div>`).join('')}</div><div class="pie"><div class="a"><b>Tu equipo</b>${ets(a.et)}</div><span>Como equipo</span><div class="r"><b>Equipo rival</b>${ets(b.et)}</div></div>`;
  }

  /* ---------- Alt + O: mi build ---------- */
  /* tu build, ya con lo que hayas aceptado cambiar en esta partida */
  const cambiosP = () => cambiosDe(huella(ses), x.t || 0);
  /* lo que compraste por tu cuenta también es tu build: toma el lugar de lo último que faltaba, para no pedirte algo que ya no cabe */
  function mia() {
    const M = miaAc(); if (!M || M.esp) return M; const O = listo().obj, van = M.van || [], salen = cambiosP().c.map(q => q.sale), p = [...M.tres, ...M.fin.slice(0, 2)], mas = hechos(E.yo.it.map(y => y[0]), O).filter(i => !p.includes(i) && !salen.includes(i)), bo = E.yo.it.map(y => y[0]).find(i => O[i]?.[2].includes('b') && O[i][1] >= 900), lle = llena(), otra = bo && bo !== (M.z.bota?.[0] || M.z.botas); if (!mas.length && !lle && !otra) return M;
    const k = [mas, p.filter(tengo), bo, lle].join('/'); if (mia.m === M && mia.k === k) return mia.v; mia.m = M; mia.k = k;
    const l = conMios(p, mas, tengo, i => van.includes(i)).filter(i => !lle || tengo(i) || van.includes(i)); return mia.v = {...M, ...(otra && {z: {...M.z, botas: bo, bota: null}}), tres: l.slice(0, 3), fin: [...l.slice(3), ...(lle ? [] : M.fin.slice(2).filter(i => !l.includes(i)))], opc: M.opc.filter(q => !l.includes(q.i)), g: l.slice(0, 3).join() === M.tres.join() ? M.g : 0};
  }
  function miaAc() {
    const M = miaBase(); if (!M || M.esp) return M; const g = cambiosP(), u = g.c.at(-1); if (!u) return M; if (miaAc.m === M && miaAc.k === g.c.length + '/' + u.i) return miaAc.v;
    const l = u.l, z = {...M.z, por: {...M.z.por}}, van = []; for (const q of g.c) { z.por[q.i] = 'Contra ' + q.q; van.push(q.i); if (q.bota) z.bota = [q.i, 'La cambiaste contra ' + q.q]; }
    const salen = g.c.map(q => q.sale), resto = M.fin.filter(i => !l.includes(i) && !salen.includes(i)); miaAc.m = M; miaAc.k = g.c.length + '/' + u.i;
    return miaAc.v = {...M, z, tres: l.slice(0, 3), fin: [...l.slice(3), ...resto], opc: M.opc.filter(q => !van.includes(q.i)), g: l.slice(0, 3).join() === M.tres.join() ? M.g : 0, van};
  }
  /* la que se puso en LoL: la misma compra, en el mismo orden. Lo único que se calcula aquí es lo que depende de estos cinco rivales */
  function dePuesta(P, p, B, en) {
    if (miaBase.id === P.at + en.join() + p.c) return miaBase.v; const pf = perfil(en, TG), hay = en.filter(Boolean), igual = hay.length === P.en.length && hay.every(c => P.en.includes(c)), tag = (i, t) => !!B.obj[i]?.[2].includes(t), s = P.x, z = igual ? P.z : {...P.z, botas: P.z.bota?.[0] || P.z.botas, bota: null, por: Object.fromEntries(P.z.ruta.map(i => [i, pideO(i, tag, pf)[1]]).filter(q => q[1]))};
    if (s.co) s.af = afin(s.co[0], B.obj); const ops = n => deBuild(B.obj, P.o, s, z, pf, n), opc = igual ? P.opc : ops(3), tres = z.ruta.slice(0, 3), fin = z.ruta.slice(3), otras = [...new Set(z.otras.flat())].filter(i => !z.ruta.includes(i) && !opc.some(q => q.i === i)).slice(0, Math.max(0, 4 - fin.length));
    miaBase.id = P.at + en.join() + p.c; return miaBase.v = {p, r: P.r, s, z, opc, opT: ops(12), pf, tres, fin: [...fin, ...otras], pct: porObj(s, s), nivs: niveles(s), la: compran(P.o, s), bos: P.o.bo || [], g: s.v?.n ? Math.round(s.v.w / s.v.n * 100) : 0, n: P.n, k: P.k, copia: P.copia, lol: 1};
  }
  /* todo lo que este campeón compra en partidas reales, con sus números: [[id, partidas, ganadas]] */
  const compran = (o, s) => { const m = new Map(); for (const y of [...(o.lo || o.la || []), ...(s.i4 || []), ...(s.i5 || []), ...(s.i6 || [])]) { if (!y) continue; const i = [y[0]].flat()[0]; if (!(m.get(i)?.[1] >= y[1])) m.set(i, [i, y[1], y[2]]); } return [...m.values()]; };
  const porObj = (a, s) => i => { const w = [...(a.i4 || []), ...(a.i5 || []), ...(s.ult || [])].filter(y => y?.[0][0] === i && y[1] >= 40), n = w.reduce((a, y) => a + y[1], 0); return n ? Math.round(w.reduce((a, y) => a + y[2], 0) / n * 100) : 0; };
  function miaBase() {
    const B = listo(), p = E?.yo; if (!B || !p || !num(p.c)) return null;
    const ar = !E.grieta, lin = [0, 1, 2, 3, 4].filter(r => B.b[r][p.c]), r = ar ? 5 : B.b[p.r]?.[p.c] ? p.r : lin[0] ?? p.r, S = ar ? [] : B.b[r]?.[p.c] || [], k0 = lee('flex-rango', ''), k = ar ? 'all' : RN[k0] ? k0 : 'emerald_plus', cola = ar ? 'aram' : lee('flex-cola', '') === 'flex' || k0 === 'flex' ? 'flex' : 'ranked', reg0 = lee('flex-servidor', ''), gana = lee('flex-orden', 'gana') !== 'usada';
    const en = ['', '', '', '', '']; E.riv.slice(0, 5).forEach((z, i) => { en[E.grieta && z.r >= 0 ? z.r : i] = z.c; });
    const caos = ar && modoDe({mapa: 12, cola: x.cola}) === 'caos', P = puesta({c: p.c, r, caos}); if (P?.obj) for (const i in P.obj) B.obj[i] ??= P.obj[i]; if (P && !P.caos && P.o && P.z.ruta.every(i => B.obj[i])) return dePuesta(P, p, B, en);
    // sin una puesta en LoL, se calcula con los mismos ajustes que la página de Builds
    const q = {c: num(p.c), r, k, cola, reg: !ar && REG[reg0] ? reg0 : 'global', vs: ar || !en[r] ? 0 : num(en[r]) || 0}, x0 = copiaDe(S, cola, k) || {k: 'aram', n: 0, w: 0, i4: [], i5: [], i6: [], mx: ''};
    let o = opciones(q, pide); if (o === null) return {esp: true}; if (!o) { if (!S.length) return null; o = deCopia(S, x0); }
    const id = clave(q) + en.join() + (o.copia ? 1 : 0) + gana + (P?.at || ''); if (miaBase.id === id) return miaBase.v;
    const pf = perfil(en, TG), fv = lee('flex-fav', {})[p.c + '/' + r]; o = conFavorita(adaptar(gana ? {...o, ru: pulir(o.ru, B.arb)} : usadas(o), pf, {c: p.c, r, quieto: TG.STILL.includes(p.c), blando: !TG.FRONT.includes(p.c)}, en, gana), fv);
    let G = rutas(o.co, B.obj, gana && !(ar && o.co.reduce((a, y) => a + y[1], 0) < 600) ? 'gana' : 'usada'); G = rutaFavorita(adaptarRutas(G, (i, t) => !!B.obj[i]?.[2].includes(t), pf, gana), fv, B.obj); o = conRuna(o, G[0], G, fv);
    const s = juego(o, {}, x0, G); if (s.co) s.af = afin(s.co[0], B.obj); if (!s.co) return null;
    const z = armar(s, S.find(y => y !== x0 && y.k !== 'flex'), pf); if (P?.caos) { Object.assign(z, {por: {}}, P.z); Object.assign(s, {st: P.x.st, sp: P.x.sp || s.sp, v: null}); }
    const opc = deBuild(B.obj, o, s, z, pf), tres = z.ruta.slice(0, 3), fin = z.ruta.slice(3), otras = [...new Set(z.otras.flat())].filter(i => !z.ruta.includes(i) && !opc.some(q => q.i === i)).slice(0, Math.max(0, 4 - fin.length));
    miaBase.id = id; return miaBase.v = {p, r, s, z, opc, opT: deBuild(B.obj, o, s, z, pf, 12), pf, tres, fin: [...fin, ...otras], pct: porObj(x0, s), nivs: niveles(s), la: compran(o, s), bos: o.bo || [], g: s.v?.n ? Math.round(s.v.w / s.v.n * 100) : 0, n: P?.caos ? 0 : o.n, k, copia: o.copia, lol: P?.caos};
  }
  const tengo = i => E.yo.it.some(y => y[0] === i), botasYa = () => E.yo.it.some(([i]) => listo().obj[i]?.[2].includes('b') && listo().obj[i][1] >= 900);
  const orden = (M, s = 30) => { const n = toca(x, E.yo, M.nivs), H = listo().hab[M.p.c] || []; return `<div class="od" role="img" aria-label="Orden de habilidades: ${M.nivs.join(', ')}">${['Q', 'W', 'E', 'R'].map((k, i) => `<div>${H[i] ? im(dd('spell', H[i][1]), s, k + ', ' + H[i][0]) : vacia(s)}<b class="kq">${k}</b>${M.nivs.map((q, v) => `<i class="${q !== k ? '' : (k === 'R' ? 'on r' : 'on') + (n.ya[v] ? ' ya' : '') + (v === n.v ? ' sg' : '')}">${q === k ? v + 1 : ''}</i>`).join('')}</div>`).join('')}</div>`; };
  /* al subir de nivel: qué habilidad toca, mientras quede un punto por gastar */
  const sube = () => { const M = E?.yo && mia(); if (!M || M.esp || !M.nivs.length) return ''; const n = toca(x, E.yo, M.nivs); return n.hay ? n.q : ''; };
  /* la R de los niveles 6, 11 y 16 se anuncia en grande. Quien la sube como una más, como Udyr, no */
  const granR = (q, nv = E?.yo?.nv || 1) => q === 'R' && nv >= 6 && (mia()?.nivs || []).filter(k => k === 'R').length < 4;
  /* la que va a tocar en el próximo nivel, para tener su animación lista */
  const proxima = () => { const M = E?.yo && mia(); if (!M || M.esp || !M.nivs.length || (E.yo.nv || 1) > 17) return null; const n = toca(x, E.yo, M.nivs); return n.hay || !n.q ? null : {q: n.q, esp: granR(n.q, (E.yo.nv || 1) + 1)}; };
  const fuente = M => (M.lol ? 'La que está en tu LoL. ' : '') + (M.copia ? 'Copia de hoy de OP.GG' : 'OP.GG, ' + (M.k === 'all' ? 'todos los rangos' : RN[M.k] || '') + (M.n ? ', ' + mil(M.n) + ' partidas' : ''));
  const espera = t => `<p class="nt cg gr">${t}</p>`, sinB = M => M?.esp || !listo() ? espera('Buscando tu build…') : espera(E.yo ? 'Todavía no hay builds de este campeón.' : 'Estás de espectador: aquí sale la build de quien juega.');
  const prim = M => { const a = []; for (const q of M.nivs) if (!a.includes(q)) a.push(q); return a.filter(q => q !== 'R').slice(0, 3); };
  /* el objeto que sigue y sus piezas, con lo que ya tiene y lo que le alcanza */
  const lista = M => [...M.tres, ...M.fin.slice(0, 2)], sigue = M => lista(M).find(i => !tengo(i) && (!llena() || M.van?.includes(i)));
  /* el cambio que se ofrece: el rival que va más fuerte y el objeto que sirve contra esa persona. Nada se mueve hasta aceptarlo */
  const pagado = i => { const O = listo().obj; return 1 - piezas(i, E.yo.it, O).falta / (O[i]?.[1] || 1); };
  const paraC = (M, c) => { if (!c || c.listo) return null; if (listo().obj[c.i]?.[2].includes('b')) { const b = M.z.bota?.[0] || M.z.botas; return b && b !== c.i && !botasYa() ? {l: lista(M), sale: b, tras: 0, bota: 1} : null; } return entra(lista(M), c.i, {por: M.opT.find(q => q.i === c.i)?.por, tengo, empezado: i => pagado(i) >= .35}); };
  /* cuánto pesa cada rival ahora. Lo de la ventaja se recuerda dos minutos, para que lo que se ofrece no aparezca y desaparezca */
  const VT = {}; const va = p => { const t = x.t || 0, a = amenaza(p, E.nos, E.yo, t), v = VT[p.id + p.c]; if (a === 'v') VT[p.id + p.c] = t; return a || (v !== undefined && t >= v && t - v <= 120 ? 'v' : ''); };
  /* la pieza defensiva más barata de ese objeto que todavía no tiene: con eso se empieza */
  const primera = i => { const O = listo().obj, d = ['a', 'm'].filter(k => O[i]?.[2].includes(k)), l = []; if (!d.length) return 0; (function ve(y) { if (y.ya) return; if (y.i !== i && d.some(k => O[y.i]?.[2].includes(k))) l.push(y.i); y.h.forEach(ve); })(piezas(i, E.yo.it, O)); return l.sort((a, b) => O[a][1] - O[b][1])[0] || 0; };
  function ofrece() {
    const M = mia(); if (!M || M.esp || termino()) return null; const g = cambiosP(), S = leeS();
    if (estado(S, 'ar')) for (const p of E.riv.filter(p => va(p) && !g.no.includes(p.c) && !g.c.some(q => q.q === p.c)).sort((a, b) => (b.k || 0) - (b.d || 0) - (a.k || 0) + (a.d || 0))) { const c = contraE(p), n = paraC(M, c); if (n) return {p, c, n}; }
    return estado(S, 'ae') ? porCompras(M, g) : null;
  }
  /* lo que compran los rivales, leído de nuevo cada segundo */
  const compras = M => { if (compras.e === E && compras.m === M) return compras.v; const O = listo().obj; conMedidas(cambio); compras.e = E; compras.m = M; return compras.v = lectura(E.riv, O, M?.pf); };
  /* sin espacio para otro objeto: seis terminados, contando botas y el de soporte */
  const llena = () => lleno(E.yo.it.map(y => y[0]), listo().obj, E.grieta && E.yo.r === 3);
  const completa = () => { const O = listo().obj, l = E.yo.it.map(y => y[0]).filter(i => (O[i]?.[1] || 0) >= 2000 || O[i]?.[2].includes('b') && O[i][1] >= 900); return llena() ? l : null; };
  /* la razón que más pesa y todavía no aceptaste ni rechazaste, con lo que cambiaría en tu build */
  function porCompras(M, g) {
    if ((x.t || 0) - (g.u ?? -999) < 120) return null; /* entre una decisión y la siguiente, dos minutos de calma */ const O = listo().obj, l = lista(M), LE = compras(M), ll = completa(M), R = razones({LE, O, l: ll ? [...new Set([...ll, ...l])] : l, la: M.la || [], bos: M.bos, tengo, corto: E.yo.it.some(([i]) => O[i]?.[2].includes('g')), botasYa: botasYa(), t: x.t || 0, aliados: E.nos.filter(p => !p.yo && p.it.some(([i]) => O[i]?.[2].includes('g'))).length});
    for (const r of R) {
      if (g.no.includes(r.k) || g.c.some(q => q.k === r.k || q.i === r.i)) continue; const c = {i: r.i, por: r.por};
      if (ll) { const v = /^(pen|cur|dan)$/.test(r.k) && vende(r.i, ll, O, LE.dano); if (v) { const q = ll.filter(i => i !== v.j && !O[i][2].includes('b')); q.splice(4, 0, r.i); return {r, c, n: {l: q, sale: v.j, tras: 0, vende: v.cuesta}}; } continue; }
      if (r.i === sigue(M)) continue; // ya es lo que sigue: no hay nada que cambiar
      const n = r.k === 'bot' ? paraC(M, c) : entra(l, r.i, {por: r.sale || M.opT.find(q => q.i === r.i)?.por, tengo, empezado: i => pagado(i) >= .35}); if (n) return {r, c, n};
    }
    return null;
  }
  /* si = aceptar, no = ahora no, des = deshacer el último */
  function cambio1(que) {
    if (!E) return; const g = cambiosP(); g.t = g.u = x.t || 0;
    if (que === 'des') g.no.push(...g.c.splice(-1).map(q => q.k || q.q)); else { const o = ofrece(); if (!o) return; if (que === 'no') g.no.push(o.r?.k || o.p.c); else g.c.push({i: o.c.i, q: o.r?.q || o.p.c, ...(o.r && {k: o.r.k}), ...o.n}); }
    guardaC(g);
  }
  const boC = (k, t) => `<button type="button" data-cam="${k}">${t}</button>`, flechaC = (a, b) => `<div class="cbi">${a ? it(a, 38, 'fue') + '<i aria-hidden="true"></i>' : ''}${it(b, 46)}</div>`;
  function franjaC() {
    const o = ofrece(); if (o) { const {p, c, n, r} = o; return `<div class="cbo">${flechaC(n.sale, c.i)}<p><b>${r ? esc(r.t) : `${esc(p.c)} ${VA[va(p) || 'f']}, ${[p.k || 0, p.d || 0, p.a || 0].join('/')}`}</b><span>${n.vende !== undefined ? `Vende ${esc(onom(n.sale))} y compra ${esc(onom(c.i))} por ${mil(n.vende)} más` : n.sale ? `Cambia ${esc(onom(n.sale))} por ${esc(onom(c.i))}` : `Adelanta ${esc(onom(c.i))}`}${n.tras ? `, después de ${esc(onom(n.tras))}` : ''}: ${esc(c.por)}. ${!r && va(p) === 'v' && primera(c.i) ? `Empieza por ${esc(onom(primera(c.i)))}. ` : ''}Es opcional.</span></p><div>${boC('si', 'Aceptar')}${boC('no', 'Ahora no')}</div></div>`; }
    const u = cambiosP().c.at(-1), M = u && mia(); if (!u || !M || M.esp || tengo(u.i)) return ''; return `<div class="cbo ya">${flechaC(u.sale, u.i)}<p><b>Tu build ya cambió</b><span>${u.sale ? `${u.vende !== undefined ? `Vende ${esc(onom(u.sale))} para comprar ${esc(onom(u.i))}` : `${esc(onom(u.i))} en lugar de ${esc(onom(u.sale))}`}` : `Adelantaste ${esc(onom(u.i))}`}, contra ${esc(u.q)}.</span></p><div>${boC('des', 'Deshacer')}</div></div>`;
  }
  /* la mejora del objeto de soporte. f: 'ya' si se cambia gratis en la tienda; 'va' o '' si todavía no. null: no es soporte o ya la eligió */
  function sopM() {
    const p = E?.yo, M = p && E.grieta && mia(); if (!M || M.esp || termino()) return null; const f = punto(p.it); if (f === 'fin' || !f && !(p.lin && p.r === 4)) return null;
    const l = mejorasS({la: M.la, c: p.c, nos: E.nos, riv: E.riv, T: TG, va: q => fuerte(q, x.t || 0)}).filter(q => listo().obj[q.i]); return l.length ? {f, l} : null;
  }
  const franjaS = () => { const s = sopM(); if (s?.f !== 'ya') return ''; const [a, b] = s.l; return `<div class="cbo mso">${flechaC(0, a.i)}<p><b>Mejora tu objeto de soporte, es gratis</b><span>${esc(onom(a.i))}: ${esc(a.por)}.${b ? ` ${CUANDO[b.i]}, ${esc(onom(b.i))}.` : ''}</span></p></div>`; };
  const sopH = (s, t) => `<h4>Mejora del objeto de soporte</h4><div class="ops">${s.l.map((q, n) => `<div>${it(q.i, t)}<span><small>${n ? CUANDO[q.i] : 'La que más conviene'}</small><b>${esc(onom(q.i))}</b><small>${esc(q.por[0].toUpperCase() + q.por.slice(1))}</small></span></div>`).join('')}</div><p class="sv">Sale gratis en la tienda cuando tu objeto llegue a Recompensa Mundial.</p>`;
  /* con la build completa, lo que queda por comprar es un elixir: el de tu tipo de daño, o el de aguante */
  const cualE = () => { const O = listo()?.obj, d = O && miDano(E.yo.it.map(y => y[0]), O), i = d === 'h' ? 2139 : d === 'f' ? 2140 : 2138; return !O?.[i] || (E.yo.nv || 0) < 9 ? null : {i, c: O[i][1] || 500, n: onom(i)}; };
  const elixir = () => { const e = cualE(), i = e?.i, c = e?.c, g = Math.floor(x.oro || 0); return !e ? '' : `<div class="pz elx">${it(i, 38)}<span><b>${esc(onom(i))}</b><small>${tengo(i) ? 'Lo tienes' : g >= c ? mil(c) + ', te alcanza' : 'Faltan ' + mil(c - g)}</small></span></div>`; };
  /* qué armadura, resistencia y daño compró cada rival. Sale cuando ya hay algo que contar */
  function rivales(M) {
    const LE = compras(M), l = LE.L.filter(r => r.a >= 20 || r.m >= 20 || r.f + r.h >= 1000); if (!l.length) return ''; const fi = (n, k) => { const mx = Math.max(...LE.L.map(r => r[k])); return `<small>${n}</small>${LE.L.map(r => `<b class="${r[k] >= 40 && r[k] === mx ? 'mas' : ''}">${r[k] ? Math.round(r[k]) : '–'}</b>`).join('')}`; }, dan = r => r.f + r.h < 1000 ? '<em>–</em>' : r.f > r.h * 3 ? '<em class="f">Físico</em>' : r.h > r.f * 3 ? '<em class="h">Mágico</em>' : '<em class="x">Mixto</em>', pc = LE.dano === null ? 0 : Math.round(LE.dano * 100);
    return `<section class="riv"><h3>Lo que compran</h3><div class="lrv" style="--n:${LE.L.length}"><small></small>${LE.L.map(r => pic(r.c, 30)).join('')}${fi('Armadura', 'a')}${fi('Res. mágica', 'm')}<small>Daño</small>${LE.L.map(dan).join('')}</div>${LE.dano === null ? '' : `<p class="sv">Su oro de ataque: ${pc}% físico, ${100 - pc}% mágico.</p>`}</section>`;
  }
  function arbol(i, cual) {
    if (!i) return `<p class="sv">Ya tienes la build completa.</p>${elixir()}`; const O = listo().obj, n = piezas(i, E.yo.it, O), g = Math.floor(x.oro || 0), a = alcanza(n, g);
    const fi = (y, s) => `<div class="pz${y.ya ? ' ya' : y === a ? ' sg' : ''}">${it(y.i, s)}<span><b>${esc(onom(y.i))}</b><small>${y.ya ? 'Lo tienes' : y.falta <= g ? mil(y.falta) + ', te alcanza' : mil(y.falta)}</small></span></div>`;
    return `<div class="arb"><p>${n.ya ? `<b>${esc(onom(i))}</b> ya está.` : a === n ? `Ya te alcanza <b>${esc(onom(i))}</b>.` : `${cual ? 'Sigue' : 'Para'} <b>${esc(onom(i))}</b>: te ${n.falta - g === 1 ? 'falta' : 'faltan'} ${mil(n.falta - g)} de oro.${a ? ` Ahora te alcanza <b>${esc(onom(a.i))}</b>.` : ''}`}</p>${n.ya || !n.h.length ? '' : `<div class="pzs">${n.h.map(y => `<div>${fi(y, 38)}${y.h.length ? `<div class="sub">${y.h.map(q => fi(q, 26)).join('')}</div>` : ''}</div>`).join('')}</div>`}</div>`;
  }
  /* los opcionales de esta partida: cuándo y en lugar de qué. Los que ya lleva salen marcados */
  const opcs = (M, s) => M.opc.length ? `<div class="ops">${M.opc.map(q => `<div>${it(q.i, s, tengo(q.i) ? 'ya' : '')}<span><small>${esc(q.t)}</small><b>${esc(onom(q.i))}</b>${tengo(q.i) ? '<small>Ya lo tienes</small>' : q.por ? `<small>En lugar de ${esc(onom(q.por))}</small>` : ''}</span></div>`).join('')}</div>` : '';
  /* tu línea: tres frases contra el rival directo. Lo tuyo contra ese campeón lo dejó el Draft */
  const nomH = (c, k) => (k === 'P' ? listo()?.pas?.[c]?.[0] : listo()?.hab[c]?.['QWER'.indexOf(k)]?.[0]) || '';
  const tuL = () => { const p = E?.yo, riv = p && E.grieta && E.riv.find(q => q.r === p.r); if (!riv) return null; const q = cruza(p, riv); return {riv: riv.c, l: linea({yo: p.c, riv: riv.c, r: p.r, q, duY: datoC(p)?.du, duR: datoC(riv)?.du, dos: p.r === 3 || p.r === 4 ? E.riv.find(z => z.r === 7 - p.r)?.c : '', his: dejado(p.c, riv.c), nom: nomH})}; };
  /* en el panel de Tab, en una fila: el objeto y cuándo; el nombre sale al pasar el mouse */
  const opcM = M => { const s = sopM(), g = s && s.f !== 'ya' ? s.l[0] : null; return M.opc.length || g ? `<div class="ops">${g ? `<div title="${esc(onom(g.i) + ': ' + g.por)}">${it(g.i, 34)}<span><small>Mejora de soporte</small></span></div>` : ''}${M.opc.slice(0, g ? 2 : 3).map(q => `<div title="${esc(onom(q.i) + (q.por ? ', en lugar de ' + onom(q.por) : ''))}">${it(q.i, 34, tengo(q.i) ? 'ya' : '')}<span><small>${tengo(q.i) ? 'Ya lo tienes' : esc(q.t)}</small></span></div>`).join('')}</div>` : ''; };
  function build() {
    const M = mia(); if (!M || M.esp) return sinB(M);
    const {s, z, p} = M, R0 = s.ru, riv = E.grieta ? E.riv.find(q => q.r === p.r) : null, q = cruza(p, riv), [a, b] = eqs();
    const pq = i => z.por[i] ? `<small>${esc(z.por[i])}</small>` : '', ob = i => `<div class="ob">${it(i, 54, tengo(i) ? 'ya' : i === sigue(M) ? 'sg' : '')}<span>${esc(onom(i))}</span>${tengo(i) ? '<b class="b">Listo</b>' : pq(i)}</div>`;
    const ci = i => { const v = M.pct(i); return `<div>${it(i, 44, tengo(i) ? 'ya' : i === sigue(M) ? 'sg' : '')}<span><b>${esc(onom(i))}</b>${pq(i)}${tengo(i) ? '<small class="b">Listo</small>' : v ? `<small>Gana el <em class="${cp(v)}">${v}%</em></small>` : ''}</span></div>`; };
    const barra = (n, u, v, t) => u === null || v === null ? '' : `<div class="br"><div><b class="${u >= v ? 'g' : ''}">${t(u)}</b><span>${n}</span><b class="${v >= u ? 'h' : ''}">${t(v)}</b></div><div class="bb"><i style="width:${Math.max(4, u / (u + v) * 100 || 50)}%"></i><u></u></div></div>`, por = v => v.toFixed(1).replace('.', ',') + '%', ent = v => String(v), mg = v => v + '%';
    const bo = z.bota?.[0] || z.botas;
    return `<div class="tb"><section><h3>Tu build de ${esc(p.c)}</h3>${franjaS()}${franjaC()}<div class="ff"><div><h4>Para empezar</h4><div class="fi">${(inicioS(conPocion(s.st?.[0]), M.r) || []).map(i => it(i, 44)).join('')}</div></div>${bo ? `<div><h4>Botas</h4><div class="fi">${it(bo, 44, botasYa() ? 'ya' : '')}</div></div>` : ''}<div><h4>Hechizos</h4><div class="fi">${(s.sp?.[0] || []).map(i => hzn(i, 44)).join('')}</div></div></div>${z.bota ? `<p class="sv">${esc(z.bota[1])}.</p>` : ''}
<h4>Los tres primeros${M.g ? ', ' + M.g + '% de victorias' : ''}</h4><div class="ru">${M.tres.map(i => ob(i)).join(FL)}</div><h4>Qué comprar ahora</h4>${arbol(sigue(M), 1)}${(z => z && z.f !== 'ya' ? sopH(z, 44) : '')(sopM())}<p class="sv">${fuente(M)}</p></section>
<div class="c2"><section><h3>Habilidades</h3><p class="sv">Empieza con ${prim(M).join(', ').replace(/, ([^,]*)$/, ' y $1')}. Después sube al máximo ${[...(s.mx || 'QWE')].join(', ').replace(/, ([^,]*)$/, ' y $1')}.</p>${M.nivs.length ? orden(M) : ''}</section>${R0 ? `<section><h3>Runas</h3><div class="rs">${[...R0[1], ...R0[3]].map((i, n) => `<div>${ru(i, n ? 32 : 42)}<span>${esc(listo().run[i]?.[0] || '')}</span></div>`).join('')}</div></section>` : ''}${rivales(M)}</div>
<div class="c2">${riv ? `<section><h3>${esc(p.c)} contra ${esc(riv.c)}</h3><div class="vs">${rombo(p.c, 84, 'a')}<div>${q ? `<b class="${q.k}">${q.t}</b><span>${por(q.w)} en ${mil(q.n)} partidas</span>` : '<span>Pocas partidas entre los dos</span>'}</div>${rombo(riv.c, 84, 'r')}</div>${/* arriba ya sale quién gana la línea: de la primera frase queda solo desde dónde pega cada uno */(tuL()?.l || []).filter(y => y.k !== 'ini').map(y => `<p class="tul"><b>${esc(y.t)}</b>${esc(y.s)}</p>`).join('')}</section>` : ''}<section><h3>Los dos equipos</h3>${barra('Hasta 25 minutos', a.ini, b.ini, por)}${barra('De 25 a 35', a.med, b.med, por)}${barra('Más de 35', a.fin, b.fin, por)}${barra('Al frente', a.frente, b.frente, ent)}${barra('Con control', a.control, b.control, ent)}${barra('Daño mágico', a.magia, b.magia, mg)}<p class="sv">Las tres primeras son victorias de sus campeones según cuánto dura la partida, en OP.GG.</p></section></div>${M.opc.length ? `<section class="sop"><h3>Opcionales para esta partida</h3>${opcs(M, 44)}</section>` : ''}${M.fin.length ? `<section class="scie"><h3>Para cerrar</h3><div class="ops">${M.fin.slice(0, 4).map(ci).join('')}</div></section>` : ''}</div>`;
  }

  /* ---------- Alt + P: oro y objetivos ---------- */
  const pico = (iz, n) => `<svg class="pi" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">${[...Array(n).keys()].map(k => `<path d="M${iz ? 17 - k * 8 : 3 + k * 8} 2l${iz ? -7 : 7} 8 ${iz ? 7 : -7} 8" fill="none" stroke="currentColor" stroke-width="3"/>`).join('')}</svg>`;
  const cara = p => p ? pic(p.c, 42) : vacia(42), suyo = (p, k) => { const m = p && porMin(p, x.t); return `<span class="${k}">${p ? mil(p.oro) : ''}<small>${m === null || !p ? '' : uno(m) + '/min'}</small></span>`; };
  function escalera(mango = '') {
    const G = oro(E), d = G.d, s = G.a + G.b;
    return `<div class="or">${mango}<div class="ot"><div><b class="a">${mil(G.a)}</b><span>Oro global</span><b class="r">${mil(G.b)}</b></div><div class="ob2"><i style="flex:${G.a || 1}"></i><u style="flex:${G.b || 1}"></u></div><strong>${!s ? 'Todavía no hay compras' : Math.abs(d) < 150 ? 'Van parejos' : d > 0 ? 'Van ganando por ' + mil(d) : 'Van perdiendo por ' + mil(-d)}</strong></div><div class="es">${G.filas.map(([a, b]) => { const v = (a?.oro || 0) - (b?.oro || 0), n = Math.abs(v) >= 400 ? 2 : Math.abs(v) >= 100 ? 1 : 0; return `<div class="${v > 0 ? 'ga' : v < 0 ? 'gr1' : ''}${a && a.id === E.yo?.id ? ' yo' : ''}" style="--d:${v ? Math.max(.12, Math.min(1, Math.abs(v) / 4300)).toFixed(3) : 0}">${cara(a)}${suyo(a, 'ad')}<em class="a">${pico(1, v > 0 ? n : 0)}</em><span class="rg2 ${v > 0 ? 'a' : v < 0 ? 'r' : ''}"><b>${mil(Math.abs(v))}</b></span><em class="r">${pico(0, v < 0 ? n : 0)}</em>${suyo(b, '')}${cara(b)}</div>`; }).join('')}</div><p class="sv pd">Oro: lo que cuestan los objetos que lleva cada quien.</p></div>`;
  }
  function objs(mango = '') {
    const o = objetivos(x); if (!o) return `<div class="jg">${mango}<p class="nt">Los tiempos salen en la Grieta del Invocador, en partidas normales y clasificatorias.</p></div>`;
    const mio = E.azul ? 'ORDER' : 'CHAOS', g = (q, k) => `<div class="gr ${k}${q.en === null ? '' : q.en <= 0 ? ' vivo' : q.en <= 60 ? ' ya' : ''}">${iob(q.n, 34)}<span>${q.n}</span><b>${q.en === null ? 'No vuelve' : q.en <= 0 ? 'Vivo' : reloj(q.en)}</b></div>`, B = mejoras(x, MU), V = vuelven(x), su = E.azul ? 'CHAOS' : 'ORDER', tuy = q => o.cual[q].map(d => iob(d || 'Dragón', 24, 'Dragón' + (ELEM[d] ? ' ' + ELEM[d] : ''))).join('') || `<small>Sin dragones</small>`;
    return `<div class="jg">${mango}${B.map(b => `<div class="mj ${b.eq === mio ? 'a' : b.eq ? 'r' : ''}${b.van === 0 ? ' fin' : ''}">${iob(b.n, 34)}<span>Buff de ${b.k === 'ba' ? 'Barón' : 'Dragón Anciano'}<small>${b.eq ? b.eq === mio ? 'Tu equipo' : 'Rival' : 'Le queda'}${b.van === 0 ? ', ya nadie lo lleva' : b.van ? `<i class="qn">${(b.eq === mio ? E.nos : E.riv).map(p => `<i${b.quien.includes(p.n + p.raw) ? '' : ' class="x"'}>${pic(p.c, 24)}</i>`).join('')}</i>` : ''}</small></span>${b.van === 0 ? '<b>Fin</b>' : `<b role="timer">${reloj(b.en)}</b>`}</div>`).join('')}<div class="gs">${g(o.dragon, 'dr')}${g(arriba(o), 'ba')}</div><p class="dg"><span class="el">${tuy(mio)}</span><b class="a">${o.drag[mio]}</b><i></i><b class="r">${o.drag[su]}</b><span class="el z">${tuy(su)}</span></p>${V.map(v => `<div class="vv">${iob(v.n, 22)}<span>${v.n}, ${v.eq === mio ? 'nuestro lado' : 'su lado'}</span><b>${reloj(v.en)}</b></div>`).join('')}</div>`;
  }
  /* la misión de cada línea de tu equipo. Con ~ va lo calculado; sin él, lo que ya confirman los objetos */
  const conMis = () => ms.length > 0;
  /* para el aviso de misión: solo donde hay algo que hacer. ico = lo que se enseña */
  const misA = () => { const m = ms.find(q => q.yo), B = listo()?.obj, b = m && E.yo.it.map(q => q[0]).find(i => B?.[i]?.[2]?.includes('b') && (B[i][1] || 0) >= 900); return !m || m.r < 1 || m.r > 3 ? null : {r: m.r, si: m.si, lis: m.lis && !!b, i: m.r === 2 ? b : 0}; };
  /* las misiones de los aumentos de ARAM: Caos. La lista la lleva la ventana del juego, que es la que ve las cartas */
  let AU = null, AUN = {}, AUV = 0; const ponAu = (l, n, v) => { AU = l; if (n) AUN = n; AUV = v || 0; }, misAu = () => AU ? listaAu(AU, x?.t || 0) : {si: [], dud: []}, conAu = () => { const q = misAu(); return !!E?.yo && q.si.length + q.dud.length > 0; };
  /* las letras de Caos con tu campeón. Mientras llegan, null */
  const datC = () => { const c = caos(), M = c && modo('caos', cambio); if (M && M.au) AUN = M.au; return M && M.ch[c] ? M.ch[c].ta : null; };
  const icA = (i, s) => im('https://opgg-static.akamaized.net/meta/images/lol/latest/aram-augment/' + (AUN[i]?.[1] || ''), s, AUN[i]?.[0] || 'Aumento'), nmA = i => esc(AUN[i]?.[0] || 'Aumento'), leA = (ta, i) => { const t = ta ? ta.findIndex(l => l.includes(i)) : -1; return LET[t] === undefined ? '' : `<em class="lt t${CLA[t]}">${LET[t]}</em>`; };
  /* las cuatro rondas: la que ya eligió, la que le toca y las que faltan. fuera: las de antes de abrir Quinteto, que no se vieron */
  const rondas = () => { const nv = E.yo?.nv || 1, f = AU ? AUV - AU.length : 0; return [...Array(Math.max(4, AUV)).keys()].map(r => r < f ? {r, fuera: 1} : AU && r < AUV ? {r, k: r - f, e: AU[r - f]} : {r, nv: NAU[r], toca: AU ? NAU[r] <= nv : false}); };
  const tocaAu = () => !!E?.yo && !!caos() && !!AU && rondas().find(q => q.toca) || null;
  const filaA = R => `<div class="aus">${R.map(q => q.e ? q.e.i ? `<div class="au1 r${AUN[q.e.i]?.[2] || 1}">${icA(q.e.i, 52)}${leA(datC(), q.e.i)}</div>` : '<div class="au1 no" title="No se vio cuál elegiste"><b>?</b></div>' : q.fuera ? '<div class="au1 no" title="Fue antes de abrir Quinteto"><b>–</b></div>' : `<div class="au1 ${q.toca ? 'va' : 'no'}"><b>${q.nv}</b><small>nivel</small></div>`).join('')}</div>`;
  function pAum(mango = '') {
    if (!caos()) return ''; const ta = datC(), R = rondas(), t = tocaAu(), s = R.find(q => q.nv > (E.yo.nv || 1)), sin = R.filter(q => q.e && !q.e.i).at(-1);
    return `<div class="jg ja">${mango}${AU ? filaA(R) : ''}<p class="aup">${t ? '<b>Te toca elegir uno.</b> Las cartas salen en la base, al morir.' : s ? `El próximo llega en el <b>nivel ${s.nv}</b>.` : R.every(q => q.e || q.fuera) || !AU ? 'Ya no quedan aumentos por elegir.' : ''}</p>${sin ? `<div class="qd"><span>¿Cuál elegiste en la ronda ${sin.r + 1}?</span>${sin.e.de.map(i => `<button type="button" data-aum="${sin.k},${i}">${icA(i, 24)}${nmA(i)}${leA(ta, i)}</button>`).join('')}</div>` : ''}${conAu() ? pMisAu('') : ''}</div>`;
  }
  /* los que mejor le van, sin los que ya lleva. Solo la letra: nunca porcentajes */
  const mejA = () => { const ta = datC(); if (!ta) return modo('caos', cambio) === false ? '' : espera('Buscando sus aumentos…'); const ya = (AU || []).map(e => e.i), L = ta.flatMap((l, t) => t < 6 ? l : []).filter(i => AUN[i] && !ya.includes(i)); return `<div class="jg"><h3>Los que mejor le van a ${esc(E.yo.c)}</h3>${[8, 4, 1].map(r => [r, L.filter(i => AUN[i][2] === r).slice(0, 4)]).filter(q => q[1].length).map(([r, l]) => `<h4 class="ar${r}">${RAREZA[r]}</h4><div class="aum">${l.map(i => `<div>${icA(i, 34)}<span>${nmA(i)}</span>${leA(ta, i)}</div>`).join('')}</div>`).join('')}</div>`; };
  function pMisAu(mango) {
    const {si, dud: d0} = misAu(), dud = d0.filter(q => AU[q.r]?.i), O = listo()?.obj || {}, ic = icA, nm = nmA, A = si.map(e => [e, avanceAu(e, E.yo.it, (E.yo.k || 0) + (E.yo.a || 0))]);
    return `<div class="jg">${mango}${A.map(([e, a]) => `<div class="qa${a.fin ? ' ok' : ''}">${ic(e.i, 38)}<div><b>${nm(e.i)}</b>${a.fin ? '<p>Misión completa.</p>' : `<p>${a.m.p}</p>${a.o.length ? `<ul>${a.o.map(q => { const f = q.ya || !O[q.i] ? 0 : piezas(q.i, E.yo.it, O).falta; return `<li class="${q.ya ? 'ok' : ''}">${im(dd('item', q.i + '.png'), 24, q.n)}<span>${esc(q.n)}</span><em>${q.ya ? 'Listo' : f ? 'Faltan ' + mil(f) : 'Falta'}</em></li>`; }).join('')}</ul>` : ''}${a.m.n ? `<ul>${a.m.n.map(q => `<li><span>${q}</span></li>`).join('')}</ul>` : ''}${a.b === null ? '' : `<p class="qb">Llevas ${a.b} desde que lo elegiste.</p>`}<p class="qg">Ganas: ${a.m.g}.</p>`}</div><button type="button" class="qx" data-aum="${e.r},${e.i}" title="No elegí este" aria-label="No elegí ${nm(e.i)}">×</button></div>`).join('')}${dud.length ? `<div class="qd"><span>¿Elegiste ${dud.length > 1 ? 'alguno de estos' : 'este'}?</span>${dud.map(e => `<button type="button" data-aum="${e.r},${e.i}">${ic(e.i, 24)}${nm(e.i)}</button>`).join('')}</div>` : ''}${A.some(([, a]) => a.m.w && !a.fin) ? '<p class="sv">Los números vienen de la wiki de LoL y pueden cambiar con un parche.</p>' : ''}</div>`;
  }
  function pMision(mango = '') {
    if (!ms.length) return ''; const y = ms.find(o => o.yo), t = o => o.si || o.ya ? '100%' : o.mit ? (o.mit < 2 ? '<50%' : '>50%') : o.r > 3 ? '–' : '~' + o.pc + '%', f = y?.falta;
    return `<div class="jg">${mango}<div class="msn">${ms.map(o => `<div class="rl mq ${o.si || o.ya ? 'ok' : o.yo ? 'g' : 'a'}${o.yo ? ' yo' : ''}" role="img" aria-label="${LADO[o.r]}, ${esc(o.c)}: ${esc(t(o))}" title="${esc(o.c)}">${LI[o.r]}<i style="--w:${o.pc}%"></i><b>${esc(t(o))}</b></div>`).join('')}</div>${y ? `<p class="mst"><b>${y.si || y.ya ? 'Tu misión está lista' : y.r > 3 ? 'Tu misión de soporte' : f === null ? 'Tu misión' : f < 1 ? 'Tu misión está por completarse' : `A tu misión le ${Math.round(f) === 1 ? 'falta cerca de 1 minuto' : 'faltan unos ' + Math.round(f) + ' minutos'}`}</b>Premio: ${PREMIO[y.r]}.</p>${y.si || y.ya || /mueve/.test(mango) ? '' : `<p class="mst c">${COMO[y.r]}</p>`}` : ''}${/mueve/.test(mango) || !ms.some(o => o.r < 4 && !o.si && !o.ya) ? '' : '<p class="sv">Con ~ va lo que calcula Quinteto: LoL no da el número.</p>'}</div>`;
  }
  /* los CS que lleva alguien hasta este segundo. Los del rival también avanzan: antes solo se veía su promedio, que casi no se mueve */
  const csDe = p => p.cs || 0;
  /* a un soporte no se le miden los súbditos: se le enseña la visión, en cuántas bajas estuvo y si trae centinela de control */
  const esSop = p => !!p && E.grieta && p.lin && p.r === 4;
  function ritmoS(R, mango) {
    const pf = F[R.p.id]?.pf, S = leeS(), g = pf && (x.cola === 440 ? pf.flex || pf.solo : pf.solo || pf.flex), k0 = S.meta || g?.k, k = k0 === 'CHALLENGER' ? 'GRANDMASTER' : k0, nor = E.clasica ? NOR[4].kp[RAN.indexOf(k)] : 0, c = R.conEl && pf.ch.find(y => y.c === R.p.c), mio = c?.kp ? Math.round(c.kp * 100) : 0, m = (x.t || 0) / 60, ctl = R.p.it.reduce((a, y) => a + (y[0] === 2055 ? y[1] || 1 : 0), 0);
    const b = (n, v, k) => v ? `<div class="rl ${k}"><span>${n}</span><i style="--w:${Math.min(100, v)}%"></i><b>${Math.round(v)}%</b></div>` : '';
    return `<div class="rt">${mango}<div class="rg3"><b>${Math.round(R.vi || 0)}</b><span>Puntos de visión<small>${m >= 2 ? uno((R.vi || 0) / m) + ' por minuto' : ''}${c?.vi && c.min ? `${m >= 2 ? '. ' : ''}Con ${esc(R.p.c)} terminas en ${uno(c.vi / c.min)}` : ''}</small></span></div>${R.kp === null ? '<p class="sv">Tu participación sale con la primera baja de tu equipo.</p>' : `<div class="rls">${b('Bajas en las que estás', R.kp, 'a')}${nor ? b(emblema(k, 26) + esc(RCS[k]), nor, 'g') : ''}${b('Tú, con ' + esc(R.p.c), mio, 'p')}</div>`}<p class="dcs ${ctl ? 'b' : ''}">${ctl ? `Traes ${ctl} ${ctl === 1 ? 'centinela' : 'centinelas'} de control` : 'No traes centinela de control: compra uno al volver a base'}</p><div class="rx"><div><b>${R.p.k || 0}/${R.p.d || 0}/${R.p.a || 0}</b><span>KDA</span></div><div><b>${csDe(R.p)}</b><span>CS</span></div></div></div>`;
  }
  /* tu partida: súbditos por minuto contra tu rival y contra lo tuyo de siempre */
  const nota = (m, v) => m === null || !v ? '' : m >= v - .15 ? 'b' : m >= v * .85 ? 'n' : 'm';
  function pRitmo(mango = '', cambiar = false) {
    const R = E && ritmo(E, F[E.yo?.id], x.cola, leeS().meta); if (!R) return `<div class="rt">${mango}<p class="nt">Estás de espectador.</p></div>`; if (esSop(R.p)) return ritmoS(R, mango);
    const top = Math.max(R.me?.v || 0, R.m || 0, R.mr || 0, R.mio || 0, 1), b = (n, v, k, cs) => v === null ? '' : `<div class="rl ${k}"><span>${n}${cs === undefined ? '' : `<small>${cs} CS${k === 'r' && vj ? ', hace ' + vj : ''}</small>`}</span><i style="--w:${Math.round(v / top * 100)}%"></i><b>${uno(v)}</b></div>`;
    const mis = csDe(R.p), sus = R.riv ? csDe(R.riv) : 0, dif = mis - sus, vj = R.riv?.hace ? Math.floor(R.riv.hace / 60) + ' min' : '';
    return `<div class="rt">${mango}<div class="rg3"><b class="${nota(R.m, R.me?.v)}">${R.m === null ? '–' : uno(R.m)}</b>${R.me ? `<em>/ ${uno(R.me.v)}</em>` : ''}<span>CS por minuto<small>${mis} CS${R.me ? ', meta de este minuto' : ''}</small></span></div>${R.m === null ? '<p class="sv">Sale desde el minuto 2.</p>' : `<div class="rls">${b('Tú', R.m, 'a', mis)}${R.riv ? b(esc(R.riv.c), R.mr, 'r', sus) : ''}${R.me ? b(emblema(R.me.k, 26) + esc(R.me.n), R.me.v, 'g') : ''}${b(R.conEl ? 'Tú, con ' + esc(R.p.c) : 'Tú, en esta línea', R.mio, 'p')}</div>${R.riv?.falta ? `<p class="dcs">${esc(R.riv.c)} lleva más de ${R.riv.cs} CS. LoL no cuenta los que hace sin que lo vean</p>` : vj ? `<p class="dcs">Último dato de ${esc(R.riv.c)}: hace ${vj}. Cambia al tener visión</p>` : R.riv && !(R.p.lin && R.p.r > 3) ? `<p class="dcs ${Math.abs(dif) < 4 ? '' : dif > 0 ? 'b' : 'm'}">${Math.abs(dif) < 4 ? 'Van parejos en CS' : dif > 0 ? `Llevas ${dif} CS más que ${esc(R.riv.c)}` : `${esc(R.riv.c)} te lleva ${-dif} CS`}</p>` : ''}`}${R.me ? `<p class="mt"><span>Meta: ${esc(R.me.n)}, ${uno(R.me.fin)} al terminar</span>${cambiar ? '<button type="button" data-pest="a">Cambiar</button>' : ''}</p>` : ''}<div class="rx"><div><b>${R.p.k || 0}/${R.p.d || 0}/${R.p.a || 0}</b><span>KDA</span></div>${R.kp === null ? '' : `<div><b>${R.kp}%</b><span>Participación</span></div>`}${!R.vi ? '' : `<div><b>${Math.round(R.vi)}</b><span>Visión</span></div>`}</div></div>`;
  }
  /* la meta de esta partida: la que guardó la página para esta cuenta. En el ejemplo sale una inventada */
  function meta_() {
    const g = E.yo?.id === 'Tú#EJEM' ? {k: 'mu', v: 6} : deLinea(guardada(), E.yo?.r ?? -1), mia = g && (!g.ids || g.ids.includes(plano(E.yo?.id))); anotaM(MM, E, x); const z = mia ? enVivo(g, E, x, MM) : null; mt = z && {g, ...z};
    const k = mt ? mt.s + mt.fin + (/^(mu|tem|sola|obj)$/.test(g.k) ? mt.v : '') : ''; if (k !== mt0) { mt0 = k; mtA = x.t || 0; }
  }
  /* se asoma sola al empezar la partida y ocho segundos cuando algo cambia */
  const avisa = () => !!mt && ((x.t || 0) < 75 || (x.t || 0) - mtA < 8);
  const pMeta = (mango = '') => !mt ? '' : `<div class="um ${mt.s}">${mango}<b>${mango ? '' : 'Meta: '}${esc(mango ? metaT(mt.g) : metaT(mt.g).replace(/^[A-ZÉ](?=[a-zé])/, c => c.toLowerCase()))}</b>${mt.v ? `<i style="--w:${Math.round(mt.p * 100)}%"></i>` : ''}<p>${mt.v ? `<strong>${mt.v}</strong>` : ''}<span>${mt.m}</span></p></div>`;
  /* la tarjeta de CS: {m, v, n, k}. Solo en la Grieta y en las líneas elegidas */
  const contador = () => { const p = E?.yo, S = leeS(), m = E?.grieta ? porMin(p, x?.t || 0) : null; if (esSop(p)) return (x?.t || 0) < 120 || !Number.isFinite(p.vi) ? null : {m: String(Math.round(p.vi)), v: '', n: uno(p.vi / x.t * 60) + '/min', k: '', w: 1, t: 'Visión'}; if (m === null || p.lin && (p.r > 3 || S.lin[p.r])) return null; const g = E.clasica && metaCS(p, F[p.id], x.cola, S.meta, x.t); return {m: uno(m), v: g ? uno(g.v) : '', n: p.cs + ' CS', k: nota(m, g?.v), w: g ? Math.min(1, m / g.v) : 1}; };
  /* lo que va sobre el minimapa: [x, y, texto, fondo, tinta], con x e y de 0 a 1 */
  function chapas() {
    const o = x && objetivos(x); if (!o) return []; const l = [], q = arriba(o), mio = E?.azul ? 'ORDER' : 'CHAOS';
    if (o.dragon.en > 0) l.push([.665, .70, reloj(o.dragon.en), '#ffb36b', '#0b1026']); if (q.en > 0) l.push([.335, .295, reloj(q.en), '#c9a2ff', '#0b1026']);
    // lo que le queda a la mejora del Barón o del Anciano, debajo de su fosa y con el color del equipo que la lleva
    for (const b of mejoras(x, MU)) if (b.van !== 0) l.push([b.k === 'ba' ? .335 : .665, b.k === 'ba' ? .375 : .78, 'Buff ' + reloj(b.en), b.eq === mio ? '#2b6fe0' : b.eq ? '#c42b45' : '#0b1026', '#ffffff']);
    for (const v of vuelven(x)) l.push([...v.p, reloj(v.en), '#060a16', v.eq === mio ? '#8fc4ff' : '#ff9aa5']);
    return l;
  }

  /* dónde poner centinelas ahora, sin tapar los tiempos que ya están sobre el minimapa */
  const vision = (hay, letra) => E && x && !E.yo?.mu ? deVivo(E, x, hay ? chapas() : [], letra) : [];

  /* ---------- con Tab: build y habilidades, cada una en su panel ---------- */
  /* cuánto oro le falta para el objeto que sigue */
  const falta = i => { const n = piezas(i, E.yo.it, listo().obj).falta - Math.floor(x.oro || 0); return n > 0 ? 'Faltan ' + mil(n) : 'Te alcanza'; };
  /* cuánto del objeto ya está pagado, entre las piezas que lleva y el oro que tiene: de 0 a 100 */
  const avance = i => { const c = listo().obj[i]?.[1] || 1; return Math.round(Math.max(0, Math.min(1, (c - piezas(i, E.yo.it, listo().obj).falta + Math.floor(x.oro || 0)) / c)) * 100); };
  function pBuild(mango = '', ab = null) {
    const M = mia(); if (!M || M.esp) return `<div class="pb1">${mango}${sinB(M)}</div>`; const l = lista(M), sig = sigue(M), bo = M.z.bota?.[0] || M.z.botas, v = ab && l.concat(bo || []).includes(ab) ? ab : sig;
    // cada objeto es una estrella: apagada mientras falta, encendida al completarlo, y entonces se une con la anterior. Las botas van después del primero
    const N = [l[0], bo, ...l.slice(1)].filter(Boolean), ya = i => i === bo ? botasYa() : tengo(i), an = 84, X = n => 46 + n * an, Y = n => [64, 38, 70, 34, 66, 42][n % 6];
    const nodo = (i, n) => { const si = ya(i), es = i === sig; return `<button type="button" class="nd${si ? ' si' : es ? ' es' : ''}${ab !== null && i === v ? ' ve' : ''}" data-pieza="${i}" aria-label="Ver las piezas de ${esc(onom(i))}" style="left:${X(n)}px;top:${Y(n)}px${es ? `;--p:${avance(i)}%` : ''}"><span>${it(i, es ? 52 : 42)}</span><b>${si ? 'Listo' : es ? falta(i) : i === bo ? 'Botas' : M.pct(i) ? M.pct(i) + '%' : ''}</b></button>`; };
    const ini = (x.t || 0) < 100 && inicioS(conPocion(M.s.st?.[0]), M.r) || []; return `<div class="pb1">${mango}${franjaS()}${franjaC()}${ini.length ? `<div class="ini1"><h4>Para empezar</h4>${ini.map(i => it(i, 34)).join('')}</div>` : ''}<div class="cons" style="width:${N.length * an + 8}px"><svg viewBox="0 0 ${N.length * an + 8} 136" aria-hidden="true">${N.slice(1).map((i, n) => `<path class="${ya(i) ? 'si' : i === sig ? 'es' : ''}" pathLength="100" d="M${X(n)} ${Y(n)}L${X(n + 1)} ${Y(n + 1)}"/>`).join('')}</svg>${N.map(nodo).join('')}</div><div class="oph"><h4>${ab === null ? M.opc.length || sopM()?.f === 'va' ? 'Opcionales' : '' : 'Piezas'}</h4><button type="button" class="abr" data-pieza="${ab === null ? 0 : ''}" aria-expanded="${ab !== null}">${ab === null ? 'Ver piezas' : 'Cerrar piezas'}</button></div>${ab === null ? (sig ? '' : `<div class="fulb"><p>Build completa. Ahora, el elixir:</p>${elixir()}</div>`) + opcM(M) : arbol(v, v === sig)}</div>`;
  }
  const pOrden = (mango = '') => { const M = mia(); return `<div class="po1">${mango}${M && !M.esp && M.nivs.length ? orden(M) : sinB(M)}</div>`; };

  /* ---------- mientras vuelves, cierre y avisos ---------- */
  const fila = (ic, a, b) => `<div class="mf">${ic}<span><small>${a}</small><b>${b}</b></span></div>`, muerto = () => !!E?.yo?.mu && !termino();
  const contraE = p => { const M = mia(); if (!M || M.esp) return null; const c = contra(p, {O: listo().obj, fin: [...M.tres, ...M.fin], opc: M.opT, pf: real(M.pf, compras(M).L), tengo}); return c && (c.i === sigue(M) || M.van?.includes(c.i)) ? {...c, listo: true} : c; };
  /* desde el minuto 14, lo que a la persona le sirve según van ganando, parejos o perdiendo. Sale de sus partidas (js/avances.js) */
  const vasH = () => { if (!E.clasica || (x.t || 0) < 840) return ''; let V = null; try { V = JSON.parse(localStorage.getItem('flex-vas')); } catch {} const ej = E.yo?.id === 'Tú#EJEM'; if (!ej && (!V || V.id !== plano(E.yo?.id))) return ''; const d = oro(E).d, z = vaAhora(ej ? EJV : V, d); return z ? `<div class="mf vs1 ${z.k}"><i aria-hidden="true"></i><span><small>${z.k === 'g' ? 'Van ganando por ' + mil(d) : z.k === 'p' ? 'Van perdiendo por ' + mil(-d) : 'Van parejos'}</small><b>${esc(z.c)}</b></span></div>` : ''; };
  const EJV = {l: [{k: 'g', n: 9, w: 7, c: 'Con ventaja, no entres a solas en su jungla'}, {k: 'i', n: 8, w: 4, c: 'Llega un minuto antes al próximo objetivo'}, {k: 'p', n: 7, w: 2, c: 'No pelees sin ver a los cinco'}]};
  /* en ARAM se compra todo de una vez: lo que cabe además de lo primero, y cuánto queda */
  const masC = (sig, a, g) => { if (E.grieta || !a || !sig) return ''; const l0 = lista(mia()), c = compra(l0.slice(l0.indexOf(sig)).filter(i => !tengo(i)), E.yo.it, listo().obj, g), l = c.l.slice(1); return l.length ? fila(`<span class="mas2">${l.slice(0, 3).map(i => it(i, l.length > 1 ? 30 : 46)).join('')}</span>`, `También te alcanza, quedan ${mil(c.resta)}`, [...new Set(l)].map(i => { const n = l.filter(x => x === i).length; return (n > 1 ? n + ' × ' : '') + esc(onom(i)); }).join(', ').replace(/, ([^,]*)$/, ' y $1')) : ''; };
  function pMuerte(mango = '') {
    const M = mia(), g = Math.floor(x.oro || 0), sig = M && !M.esp && sigue(M), n = sig && piezas(sig, E.yo.it, listo().obj), a = n && alcanza(n, g), o = objetivos(x), q = o && [o.dragon, arriba(o)].filter(y => y.en !== null).sort((y, z) => y.en - z.en)[0], f = E.riv.filter(p => va(p)).sort((y, z) => z.k - z.d - y.k + y.d)[0], c = f && contraE(f), rt = E.yo.rt;
    return `<div class="pm">${mango}${rt > 0 ? `<p class="rt0"><b>${reloj(rt)}</b><span>para volver</span></p>` : ''}${(s => s?.f === 'ya' ? fila(it(s.l[0].i, 46), 'Mejora gratis en la tienda', esc(onom(s.l[0].i))) : '')(sopM())}${!n ? M && !M.esp && !sig && cualE() ? (e => g >= e.c ? fila(it(e.i, 46), `Con ${mil(g)} de oro te alcanza`, esc(e.n)) : fila(it(e.i, 46), 'Build completa', `Te faltan ${mil(e.c - g)} para ${esc(e.n)}`))(cualE()) : '' : a ? fila(it(a.i, 46), `Con ${mil(g)} de oro te alcanza`, esc(onom(a.i))) : fila(it(sig, 46), `Tienes ${mil(g)} de oro`, `Te faltan ${mil(n.falta - g)} para ${esc(onom(sig))}`)}${masC(sig, a, g)}${(t => t ? fila(`<i class="nva">${t.nv || ''}</i>`, 'Nivel ' + t.nv, 'Te toca elegir aumento') : '')(tocaAu())}${q ? fila(iob(q.n, 44), 'Lo que sigue', q.en > 0 ? `${q.n} en ${reloj(q.en)}` : /s$/.test(q.n) ? `${q.n}: ya están` : `${q.n}: ya está`) : ''}${vasH()}${c ? fila(it(c.i, 46), `${esc(f.c)} ${VA[va(f) || 'f']}. ${c.listo ? 'Ya va en tu build' : 'Opcional'}`, esc(onom(c.i))) : ''}</div>`;
  }
  const termino = () => (x?.ev || []).find(e => e.n === 'GameEnd') || null, FALLOS = /^(mu|tem|sola|obj)$/;
  function pFin(mango = '') {
    const e = termino(), R = ritmo(E, F[E.yo?.id], x.cola, leeS().meta); if (!e || !R) return ''; const gana = /win/i.test(e.r || ''), ok = mt && (FALLOS.test(mt.g.k) ? mt.s !== 'm' : mt.p >= 1), d = (n, v, k = '') => `<div><b class="${k}">${v}</b><span>${n}</span></div>`;
    return `<div class="pfi">${mango}<div class="fc">${rombo(R.p.c, 78, 'a')}<p><strong class="${e.r ? gana ? 'b' : 'm' : ''}">${e.r ? gana ? 'Victoria' : 'Derrota' : 'Fin de la partida'}</strong><span>${esc(R.p.c)}, ${reloj(x.t)}</span></p></div><div class="rx">${d('KDA', [R.p.k || 0, R.p.d || 0, R.p.a || 0].join('/'))}${R.m === null || esSop(R.p) || !E.grieta ? '' : d(csDe(R.p) + ' CS', uno(R.m) + '/min', nota(R.m, R.me?.v))}${R.kp === null ? '' : d('Participación', R.kp + '%')}${R.vi && E.grieta ? d('Visión', Math.round(R.vi)) : ''}</div>${caos() && AU?.some(e => e.i) ? filaA(rondas().filter(q => q.e?.i)) : ''}${mt ? `<p class="fm ${mt.v ? ok ? 'b' : 'm' : ''}"><b>${mt.v ? ok ? 'Meta cumplida' : 'Esta vez no salió' : 'Meta'}</b><span>${esc(metaT(mt.g))}.${mt.v ? ` Quedó en ${mt.v}.` : ' Se revisa en tu perfil.'}</span></p>` : ''}</div>`;
  }
  /* el plan sale de los diez campeones, que no cambian: se calcula una vez */
  let pl0 = '', pl1 = null; const planV = () => { if (!E.clasica || E.nos.length !== 5 || !E.nos.every(p => p.lin)) return null; const k = [...E.nos, ...E.riv].map(p => p.c).join(); if (k !== pl0) { pl0 = k; const ch = E.nos.map(p => p.c), p = planear({ch, en: E.riv.map(q => q.c)}); pl1 = p && corto(p, ch); } return pl1; };
  /* la misma sugerencia que sale con Tab, en corto para el aviso */
  const aviE = S => { const o = ofrece(); if (!o?.r) return null; const {r, c, n} = o; return {k: r.k, i: c.i, t: r.t, s: 'Opcional: ' + onom(c.i) + ', ' + r.por + '. ' + (estado(S, 'build') ? 'Acéptalo con Tab' : S.no.vb ? '' : 'Acéptalo con Alt + ' + teclas(S).b)}; };
  /* dragones, Heraldo y Barón que tomó un equipo */
  const tomo = q => (x.ev || []).filter(e => /^(Dragon|Baron|Herald)Kill$/.test(e.n) && deEquipo(x, e) === q).map(e => ({t: e.t, n: e.n === 'BaronKill' ? 'Barón' : e.n === 'HeraldKill' ? 'Heraldo' : /elder/i.test(e.dr || '') ? 'Dragón Anciano' : 'Dragón'}));
  /* lo que js/avisos.js necesita saber cada segundo */
  const paraAvisos = () => {
    if (!E?.yo || termino()) return null; const M = mia(), O = listo()?.obj, i = M && !M.esp && sigue(M), o = objetivos(x), mio = E.azul ? 'ORDER' : 'CHAOS', su = E.azul ? 'CHAOS' : 'ORDER', S = leeS(), c = E.clasica && !(E.yo.lin && E.yo.r > 3) ? metaCS(E.yo, F[E.yo.id], x.cola, S.meta, x.t || 0) : null;
    return {t: x.t || 0, oro: Math.floor(x.oro || 0), sig: i ? {i, n: onom(i), falta: piezas(i, E.yo.it, O).falta} : null, elx: M && !M.esp && !i ? cualE() : null, sop: (s => s?.f === 'ya' ? {i: s.l[0].i, n: onom(s.l[0].i), por: s.l[0].por} : null)(sopM()), mi: misA(), obs: conCentinelas(E.yo.it), ob: o ? [o.dragon, o.larvas, o.heraldo, o.baron].filter(q => q.en > 0) : [], drag: o && [o.drag[mio], o.drag[su]], inh: vuelven(x).map(q => ({n: q.n, en: q.en, mio: q.eq === mio})), cs: c && {y: E.yo.ce ?? E.yo.cs, m: c.v * (x.t || 0) / 60}, riv: M && !M.esp ? E.riv : [], va, contra: p => { const c0 = contraE(p), c = c0 && {...c0, pri: primera(c0.i)}; return c && paraC(M, c) ? {...c, ac: estado(S, 'build') ? 'Acéptalo con Tab' : S.no.vb ? '' : 'Acéptalo con Alt + ' + teclas(S).b} : c; }, cambia: M && !M.esp ? aviE(S) : null, nom: onom, mej: mejoras(x, MU).filter(b => b.eq).map(b => ({n: b.n, en: b.en, mio: b.eq === mio, van: b.van})), vida: x.vd >= 0 ? x.vd : null, mana: x.mn >= 0 ? x.mn : null, alc: i ? (a => a && a.i !== i ? {i: a.i, n: onom(a.i)} : a && {i, n: onom(i)})(alcanza(piezas(i, E.yo.it, O), Math.floor(x.oro || 0))) || null : null,
      mue: (x.ev || []).filter(e => e.n === 'ChampionKill' && (e.v === E.yo.n || e.v === E.yo.n + '#' + E.yo.t)).map(e => ({t: e.t, c: E.riv.find(p => p.n && (p.n === e.k || p.n + '#' + p.t === e.k))?.c || ''})), per: tomo(su), viv: [E.nos, E.riv].map(l => l.filter(p => !p.mu).length), vue: Math.max(0, ...E.nos.filter(p => p.mu).map(p => p.rt || 0)), vi: E.yo.vi || 0, ctl: E.yo.it.reduce((a, y) => a + (y[0] === 2055 ? y[1] || 1 : 0), 0), lente: E.yo.it.some(y => y[0] === 3364), cada: S.cada * 60, muerto: !!E.yo.mu, clasica: E.clasica, plan: (x.t || 0) < 90 ? planV() : null, lin: E.clasica && E.yo.lin && (x.t || 0) < 130 ? (y => y && breve(y.l, y.riv))(tuL()) : null};
  };
  const imagen = a => a.hab ? {u: a.hab.h && nomH(a.hab.c, a.hab.h) ? dd(a.hab.h === 'P' ? 'passive' : 'spell', a.hab.h === 'P' ? listo().pas[a.hab.c][1] : listo().hab[a.hab.c]['QWER'.indexOf(a.hab.h)][1]) : 'img/icono-192.png'} : a.ob ? {u: 'img/objetivos.webp', x: Math.max(0, OBJ.findIndex(k => a.ob.startsWith(k) && (k !== 'Dragón' || a.ob !== 'Dragón Anciano')))} : {u: a.i ? dd('item', a.i + '.png') : 'img/icono-192.png'};
  /* nombre e imagen de la habilidad del aviso de nivel */
  const habil = q => { const h = listo()?.hab[E?.yo?.c]?.['QWER'.indexOf(q)]; return h ? {nom: h[0], img: dd('spell', h[1])} : {nom: '', img: ''}; };

  /* ---------- las opciones, sin salir de la partida ---------- */
  function ajustes(av = 9) {
    const S = leeS(), no5 = k => av < desde(k), seg = (k, l, v, n) => `<div class="sgm" role="group" aria-label="${n}">${l.map(([i, y]) => `<button type="button" data-op="${k}" data-v="${i}" aria-pressed="${String(v) === String(i)}">${y}</button>`).join('')}</div>`, f = (n, d, c) => `<div class="fa"><span><b>${n}</b>${d ? `<small>${d}</small>` : ''}</span>${c}</div>`, K = teclas(S), si = (k, v) => seg(k, [['', 'No'], ['s', 'Sí']], v, k);
    return `<div class="ajg"><section>${S.modo ? '<p class="sv">Estos son los ajustes de ARAM. Los de la Grieta quedan como están; el estilo y los sonidos son los mismos.</p>' : ''}<h3>Aspecto</h3>${f('Estilo', '', seg('temaE', ESTILOS.map(q => [q[0], q[1]]), estilo(S), 'Estilo')).replace('"fa"', '"fa ap"')}${av >= 5 ? `<div class="fa"><span><b>Ver y oír</b></span><div class="sgm" role="group" aria-label="Ver y oír">${[['Q', 'Subir la Q'], ['R', 'Subir la R'], ['a', 'Un aviso']].map(([k, n]) => `<button type="button" data-ver="${k}">${n}</button>`).join('')}</div></div>` : ''}<label class="opa"><span><b>${av >= TRANS ? 'Fondo' : 'Opacidad'}</b><output>${S.claro}%</output></span><input type="range" min="${av >= TRANS ? 0 : 30}" max="100" step="5" value="${S.claro}" data-op="claro" aria-label="${av >= TRANS ? 'Opacidad del fondo' : 'Opacidad'}" style="--p:${av >= TRANS ? S.claro : (S.claro - 30) / .7}%"></label>${f('Tamaño', '', seg('z', TAMS, S.z, 'Tamaño'))}${S.modo ? '' : `${f('Texto del minimapa', '', seg('letra', LETRAS, S.letra, 'Texto del minimapa'))}
<h3>Meta de CS por minuto</h3><div class="rks" role="group" aria-label="Rango de la meta">${[['', 'La de mi rango'], ...Object.entries(RCS)].map(([k, n]) => `<button type="button" data-op="meta" data-v="${k}" aria-pressed="${(S.meta || '') === k}" style="--c:${CR[k] || '#f6f3ea'}">${emblema(k, 26)}${n}</button>`).join('')}</div>${f('Líneas con tarjeta', sinCS(S) ? 'No sale en ' + sinCS(S) : 'En soporte enseña tu visión', `<div class="sgm" role="group" aria-label="Líneas">${LINEAS.map((n, i) => `<button type="button" data-op="lin${i}" data-v="${S.lin[i] ? 's' : ''}" aria-pressed="${!S.lin[i]}" aria-label="${n}" title="${n}">${LI[i]}</button>`).join('')}</div>`)}`}</section>
<section><h3>Qué se ve</h3>${f('Cuánto ver', (cuantoM(S.modo).find(y => y[0] === cuanto(S)) || [, , 'Como lo dejaste, pieza por pieza'])[2], seg('cuanto', [...cuantoM(S.modo).map(y => [y[0], y[1]]), ...(S.mio || !cuanto(S) ? [['', 'A tu manera']] : [])], cuanto(S), 'Cuánto ver'))}${sobM(S.modo).filter(y => y[3] === 'panel' && !no5(y[0])).map(([k, n]) => f(n, '', seg(k, VERP, estado(S, k), n))).join('')}${(n => f(n, '', seg('mu', VERM, estado(S, 'mu'), n)))(S.modo ? 'Al morir' : 'Mientras vuelves')}${sobM(S.modo).filter(y => y[3] === 'si' && /^(mapa|nivel|fin|caos)$/.test(y[0]) && !no5(y[0])).map(([k, n]) => f(n, '', si(k, estado(S, k)))).join('')}${f('Abrir al empezar', '', seg('abre', ABRE.map(([k, n]) => [k, k ? 'Alt + ' + K[k] : n]), S.abre || '', 'Abrir al empezar'))}<div class="aj"><button type="button" id="aMapa">${S.modo ? 'Acomodar avisos y botones' : 'Acomodar minimapa y tarjetas'}</button><button type="button" id="aLugar">Todo a su lugar</button></div></section>
<section><h3>Avisos</h3>${av < 5 ? '<p class="sv">Llegan con la versión 5.0 de la app. Se instala sola al reiniciarla.</p>' : `<p class="sv">Salen unos segundos, dos a la vez como mucho.</p>${sobM(S.modo).filter(y => AVI.test(y[0])).map(([k, n]) => f(n, '', si(k, estado(S, k)))).join('')}${S.modo ? '' : f('Repetir el de centinelas', '', seg('cada', CADAS, S.cada, 'Repetir el de centinelas'))}${f('Sonidos', 'Uno por aviso', si('son', S.son ?? 's'))}${f('Volumen', '', seg('vol', VOLS, S.vol, 'Volumen'))}${f('Al subir de nivel', estilo(S) === 'R' ? 'En Arcade, también los avisos' : '', seg('nson', NSON, S.nson || '', 'Sonido al subir de nivel'))}${f('Modo mínimo', `Alt + ${K.m} esconde todo menos los avisos`, si('vm', estado(S, 'vm')))}`}${f('Animaciones', 'Cortas, al abrir y al avisar', seg('anim', [['x', 'No'], ['', 'Sí']], S.anim || '', 'Animaciones'))}</section></div>`;
  }

  const cuerpo = (t, av) => !E ? '' : t === 'a' ? ajustes(av) : t === 'j' ? jugadores() : t === 'b' ? build() : !E.grieta && E.yo ? `<div class="dos">${escalera()}<div class="col">${caos() ? pAum('<h3>Tus aumentos</h3>') : pRitmo('<h3>Tu partida</h3>')}</div>${caos() ? `<div class="col">${mejA()}</div>` : ''}</div>` : `<div class="dos">${escalera()}${E.yo ? `<div class="col">${pMeta('<h3>Meta de la partida</h3>')}${pRitmo('<h3>Tu partida</h3>')}</div>` : ''}<div class="col">${objs('<h3>Objetivos</h3>')}${pMision('<h3>Misión de cada línea</h3>')}</div></div>`;
  const cabeza = (t, cierra) => { const S = leeS(), K = teclas(S); return `<div class="cab">${LOGO}<b class="qn">Quinteto</b>${pestM(modoP(x)).filter(([k]) => !cierra || !S.no['v' + k]).map(([k, n]) => `<button type="button" data-pest="${k}" aria-pressed="${k === t}">${n}<kbd>Alt + ${K[k]}</kbd></button>`).join('')}<span class="hu"></span>${cierra ? `<button type="button" data-pest="a" aria-pressed="${t === 'a'}">Ajustes</button><button type="button" class="cx" data-pest="" aria-label="Ocultar">×</button>` : ''}</div>`; };
  /* en ARAM: Caos, el número de tu campeón: con él se sabe la letra de cada aumento */
  const caos = () => E?.yo && !E.grieta && (modoDe({mapa: 12, cola: x.cola}) === 'caos' || /kiwi/i.test(x.modo || '')) ? num(E.yo.c) : 0;
  return {ponAu, pAum, caos, cambio1, ofrece, pMuerte, pFin, muerto, termino, paraAvisos, imagen, habil, pon, cuerpo, cabeza, escalera, objs, pMision, conMis, chapas, vision, pRitmo, pMeta, meta: () => mt, avisa, contador, sube, granR, proxima, pBuild, pOrden, hay: () => !!E, E: () => E, x: () => x};
}
return {crear, pintaEn}; })();
/*» lienzo.js */
$m.lienzo = (() => { // Las herramientas con las que se dibuja lo que va suelto encima del juego: letras, degradados, marcos, píxeles y pinceles. Los avisos y los niveles se arman con esto en laminas.js y niveles.js.
const LETRA = '"Segoe UI Variable Display","Segoe UI",Arial,sans-serif', ORO = '#f0cd83', CLARA = '#ffe9b8', SUAVE = '#cfc8f5';
/* los estilos: C Constelación, A Hextech, B Competitivo, T Tinta y R Arcade. fa (0 a 1) aclara solo el fondo: las letras quedan igual, y con poco fondo llevan sombra */
const TIT = {A: '"Palatino Linotype",Palatino,Georgia,serif', B: 'Bahnschrift,"Arial Narrow",Arial,sans-serif', T: '"Shippori Mincho",Georgia,serif', R: '"Quinteto 8",Consolas,monospace'}, TEX = '"Segoe UI",Arial,sans-serif';
/* Arcade lee con Jersey, también de píxeles: es chica para su medida, así que va agrandada */
const texR = tam => `400 ${tam * 1.24}px "Jersey 15",${TEX}`;
const letra = (g, e, peso, tam, tit) => { g.font = e === 'R' && !tit ? texR(tam) : `${peso} ${tam}px ${tit ? TIT[e] : TEX}`; g.fontStretch = tit && e === 'B' ? 'condensed' : 'normal'; }, mide = (e, peso, tam, tit, t) => { const g = new OffscreenCanvas(1, 1).getContext('2d'); letra(g, e, peso, tam, tit); return g.measureText(t).width; }, cabeE = (e, peso, tam, tit, t, tope) => { let q = tam; while (q > 8 && mide(e, peso, q, tit, t) > tope) q -= .5; return q; };
const sombra = (g, fa, z) => { if (fa < .8) { g.shadowColor = '#000'; g.shadowBlur = 5 * z; g.shadowOffsetY = z; } }, sinS = g => { g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0; };
/* letra con sombra: se pinta dos veces para que el borde quede firme sobre cualquier fondo */
const pon = (g, fa, z, t, x, y) => { sombra(g, fa, z); g.fillText(t, x, y); if (fa < .8) g.fillText(t, x, y); sinS(g); };
const lineal = (g, x0, y0, x1, y1, a, b) => { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q; };
const inclinado = (g, x, y, w, h, d) => { g.beginPath(); g.moveTo(x + d, y); g.lineTo(x + w, y); g.lineTo(x + w - d, y + h); g.lineTo(x, y + h); g.closePath(); };
/* marco de Hextech: borde dorado doble y las cuatro esquinas */
const marcoA = (g, x, y, w, h, z, fa) => { g.save(); g.globalAlpha *= fa; g.fillStyle = lineal(g, x, y, x, y + h, '#143f3e', '#041314'); g.fillRect(x, y, w, h); g.restore(); g.strokeStyle = '#b08d4a'; g.lineWidth = 2 * z; g.strokeRect(x, y, w, h); g.strokeStyle = 'rgba(91,74,39,.9)'; g.lineWidth = z; g.strokeRect(x + 4 * z, y + 4 * z, w - 8 * z, h - 8 * z); g.fillStyle = '#e8cf8d'; for (const [a, b, i, j] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(a + 10 * z * i, b); g.lineTo(a, b + 10 * z * j); g.closePath(); g.fill(); } };
/* la imagen de un aviso: si viene de una tira se dibuja más chica, porque es una silueta */
const pieza = async ico => { const im = await foto(ico?.u), tira = !!im && ico.x !== undefined; return {im: tira ? await createImageBitmap(im, ico.x * im.height, 0, im.height, im.height) : im, tira}; };
const fotos = new Map();
const foto = u => { if (!u) return Promise.resolve(null); if (!fotos.has(u)) fotos.set(u, fetch(u).then(r => r.ok ? r.blob() : Promise.reject()).then(createImageBitmap).catch(() => { fotos.delete(u); return null; })); return fotos.get(u); };
const b64 = b => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result.slice(f.result.indexOf(',') + 1)); f.onerror = no; f.readAsDataURL(b); });
const tramo = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))), sale = v => 1 - (1 - v) ** 3, rebota = v => v <= 0 ? 0 : v >= 1 ? 1 : 1 + 2.4 * (v - 1) ** 3 + 1.4 * (v - 1) ** 2;
const rombo = (g, x, y, r) => { g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y); g.lineTo(x, y + r); g.lineTo(x - r, y); g.closePath(); };
const estrella = (g, x, y, r) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, q = i % 2 ? r * .32 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.fill(); };
const gema = (g, img, x, y, r) => { g.save(); g.shadowColor = 'rgba(240,205,131,.85)'; g.shadowBlur = r * .5; g.fillStyle = ORO; rombo(g, x, y, r); g.fill(); g.restore(); g.save(); rombo(g, x, y, r * .91); g.clip(); g.fillStyle = '#160f45'; g.fillRect(x - r, y - r, r * 2, r * 2); if (img) g.drawImage(img, x - r * .91, y - r * .91, r * 1.82, r * 1.82); g.restore(); };
const pildora = (g, x, y, w, h) => { g.beginPath(); g.roundRect(x, y, w, h, h / 2); };
/* un degradado por escalones, sin el grano que pone el navegador: así cada cuadro pesa mucho menos. de(x, y) devuelve [r, g, b, a] */
const fondo = (w, h, de) => { w = Math.ceil(w); h = Math.ceil(h); const c = new OffscreenCanvas(w, h), g = c.getContext('2d'), d = g.createImageData(w, h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) d.data.set(de(x / w, y / h), i); g.putImageData(d, 0, 0); return c; };
const mezcla = (a, b, v, al = 255) => { v = Math.round(Math.max(0, Math.min(1, v)) * 20) / 20; return [0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * v)).concat(al); };
/* pinta(g, t) con t de 0 a 1. Devuelve los cuadros en PNG, y en ms cada cuánto cambian.
   El reloj de la app avanza de 15,6 en 15,6 milisegundos: si se le piden 33 tarda 47. Con 31 va a 32 cuadros por segundo de verdad y queda junto con el sonido; los dibujos muy grandes van a 21 para no llenar la memoria */
async function cuadros(w, h, seg, anima, pinta) {
  w = Math.ceil(w); h = Math.ceil(h); const pesa = w * h * 4 * seg * 32 > 9e7, n = anima ? Math.min(90, Math.round(seg * (pesa ? 21.33 : 32))) : 0, c = new OffscreenCanvas(w, h), g = c.getContext('2d'), l = []; l.ms = pesa ? 46 : 31;
  for (let i = n ? 1 : 0; i <= n; i++) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, w, h); g.save(); pinta(g, n ? i / n : 1); g.restore(); l.push(c.convertToBlob({type: 'image/png'}).then(b64)); }
  return Object.assign(await Promise.all(l), {ms: l.ms});
}
const medir = (f, t) => { const g = new OffscreenCanvas(1, 1).getContext('2d'); g.font = f; return g.measureText(t).width; };
const cabe = (peso, tam, t, tope) => { let s = tam; while (s > 8 && medir(`${peso} ${s}px ${LETRA}`, t) > tope) s -= .5; return s; };

/* las letras de Tinta y Arcade se traen antes de dibujar; si no llegan, se dibuja con las de la computadora */
const TIPOS = {T: [['Shippori Mincho', 'shippori-800.woff2', '800']], R: [['Quinteto 8', 'quinteto-8.woff', '400'], ['Jersey 15', 'jersey-15.woff2', '400']]}, traen = {};
const letras = e => { const q = TIPOS[e]; if (!q) return Promise.resolve(); return traen[e] ||= Promise.all(q.map(([n, u, w]) => new FontFace(n, `url(${new URL(`../letras/${u}`, import.meta.url)})`, {weight: w}).load().then(f => { document.fonts.add(f); }))).catch(() => { traen[e] = null; }); };
/* la R de los niveles 6, 11 y 16: la misma animación con margen alrededor (mx a los lados, ma arriba), más tiempo, y capas encima. R.s: segundos desde el principio */
const cuadrosR = (w, h, seg, anima, pinta, R) => !R ? cuadros(w, h, seg, anima, pinta) : cuadros(w + R.mx * 2, h + R.ma + (R.ab || 0), R.seg, anima, (g, p) => { R.s = p * R.seg; g.translate(R.mx, R.ma); g.save(); pinta(g, Math.max(0, Math.min(1, (R.s - (R.tras || 0)) / seg))); g.restore(); g.save(); R.capa(g, R.s, p === 1); g.restore(); });
const azar = s => () => (s = s * 16807 % 2147483647) / 2147483647;
const texto = (g, f, t, x, y, col, som = 0, sc = '#000') => { g.save(); g.font = f; g.textAlign = 'center'; if (som) { g.shadowColor = sc; g.shadowBlur = som; g.fillStyle = col; g.fillText(t, x, y); } g.fillStyle = col; g.fillText(t, x, y); g.restore(); };
const ajusta = (f, tam, t, tope) => { const g = new OffscreenCanvas(1, 1).getContext('2d'); let q = tam; do { g.font = f(q); if (g.measureText(t).width <= tope) break; q -= .5; } while (q > 8); return q; };
const sitioN = (b, z, ancho) => { const w = Math.max(ancho * z, b.p * 4 + 80 * z); return {w, cx: w / 2}; };

/* ---- Hextech ---- */
const hexa = (g, x, y, r) => { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 - Math.PI / 2; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); };
const oroR = (g, x, y, r) => { const q = g.createLinearGradient(x - r, y - r, x + r, y + r); [[0, '#fff3c9'], [.28, '#a87b34'], [.52, '#f0d088'], [.76, '#7a5420'], [1, '#f3dc9d']].forEach(([a, c]) => q.addColorStop(a, c)); return q; };
const engrane = (g, x, y, r, giro) => { g.save(); g.translate(x, y); g.rotate(giro); g.beginPath(); const n = 12; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n, d = Math.PI / n; for (const [k, q] of [[-.62, .87], [-.4, 1], [.4, 1], [.62, .87]]) g.lineTo(Math.cos(a + d * k) * r * q, Math.sin(a + d * k) * r * q); } g.closePath(); g.fillStyle = oroR(g, 0, 0, r); g.fill(); g.lineWidth = r * .03; g.strokeStyle = '#2c1c08'; g.stroke(); g.restore(); };

/* ---- Tinta ---- */
/* pincel de verdad: muchas cerdas, unas se quedan sin tinta antes que otras. pts: puntos seguidos; v: hasta dónde va */
const pincel = (g, pts, w, col, sem, v = 1, seco = .5, punta = 0) => { if (v <= 0) return; const a = azar(sem), n = Math.max(7, Math.round(w / 1.7)), N = pts.length - 1; g.save(); g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round';
  for (let i = 0; i < n; i++) { const o = (i / (n - 1) - .5) * w, bo = Math.abs(i / (n - 1) - .5) * 2, ini = a() * .05 * (.3 + bo), fin = 1 - a() * a() * seco * (.35 + bo), f = 3 + a() * 5, ph = a() * 6, gr = w / n * (1.6 + a() * 1.3), hasta = Math.min(fin, v), roto = a() < seco * .55 ? .45 + a() * .45 : 2, hueco = .02 + a() * .07; g.lineWidth = gr; g.beginPath(); let abre = 0;
    for (let j = Math.ceil(ini * N); j <= hasta * N; j++) { const t = j / N, p = pts[j], q = pts[Math.min(N, j + 1)], r = pts[Math.max(0, j - 1)], dx = q[0] - r[0], dy = q[1] - r[1], L = Math.hypot(dx, dy) || 1, pr = (.72 + .28 * Math.sin(Math.PI * Math.min(1, t * 1.25 + .12))) * (punta ? 1 - t * punta : 1), d = o * pr + Math.sin(t * f * 6 + ph) * Math.min(w * .018, .9); if (t > roto && t < roto + hueco) { abre = 0; continue; } const X = p[0] - dy / L * d, Y = p[1] + dx / L * d; abre ? g.lineTo(X, Y) : g.moveTo(X, Y); abre = 1; } g.stroke(); } g.restore(); };
const curva = (P, n = 70) => { const l = []; for (let i = 0; i <= n; i++) { const u = i / n * (P.length - 1), j = Math.min(P.length - 2, Math.floor(u)), t = u - j, a = P[Math.max(0, j - 1)], b = P[j], c = P[j + 1], d = P[Math.min(P.length - 1, j + 2)]; l.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3))); } return l; };
const flor = (g, x, y, r, giro = 0, claro = '#ffc4bd', osc = '#ef7f7c') => { if (r <= 0) return; g.save(); g.translate(x, y); g.rotate(giro); for (let i = 0; i < 5; i++) { g.save(); g.rotate(i * Math.PI * 2 / 5); const q = g.createLinearGradient(0, 0, 0, -r); q.addColorStop(0, osc); q.addColorStop(.6, claro); g.fillStyle = q; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-r * .72, -r * .35, -r * .5, -r * 1.05, -r * .1, -r * .96); g.lineTo(0, -r * .82); g.lineTo(r * .1, -r * .96); g.bezierCurveTo(r * .5, -r * 1.05, r * .72, -r * .35, 0, 0); g.fill(); g.restore(); } g.fillStyle = '#cf3a22'; g.strokeStyle = '#a4240f'; g.lineWidth = r * .06; for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5 - Math.PI / 2 + .6; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * r * .36, Math.sin(a) * r * .36); g.stroke(); g.beginPath(); g.arc(Math.cos(a) * r * .38, Math.sin(a) * r * .38, r * .07, 0, 7); g.fill(); } g.beginPath(); g.arc(0, 0, r * .13, 0, 7); g.fill(); g.restore(); };
const suave = v => v <= 0 ? 0 : v >= 1 ? 1 : v * v * (3 - 2 * v);
const ruido = sem => { const r = azar(sem), T = Float32Array.from({length: 1024}, r), q = (i, j) => { let h = Math.imul(i, 374761393) + Math.imul(j, 668265263); h = Math.imul(h ^ h >>> 13, 1274126177); return T[(h ^ h >>> 16) & 1023]; }; return (x, y, P = 0, Q = 0) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), m = (n, p) => p ? (n % p + p) % p : n, i0 = m(i, P), i1 = m(i + 1, P), j0 = m(j, Q), j1 = m(j + 1, Q), s = q(i0, j0), t = q(i0, j1); return (s + (q(i1, j0) - s) * u) * (1 - v) + (t + (q(i1, j1) - t) * u) * v; }; };
/* una pasada de brocha. u: avance de 0 a 1. v: a lo ancho de 0 a 1. N: cerdas. s0, s1: qué tan seca empieza y termina */
const brocha = (R, u, v, N, s0, s1, punta = .16, largo = 8, arranque = .03) => { if (u < 0 || u > 1 || v < 0 || v > 1) return 0; const b = R(v * N, u * largo * .4) * .62 + R(v * N * 2.4 + 40, u * largo) * .38, d = s0 + (s1 - s0) * u ** 2.4, fin = 1 - punta * R(v * N * .7 + 9, 1.5), ini = arranque * R(v * N * .5 + 70, 2.5), o = Math.min(v, 1 - v), ca = .02 + .055 * R(u * largo, v > .5 ? 3.5 : 7.5) + .03 * R(u * largo * 4, v > .5 ? 13.5 : 17.5); return suave((b - d) / .15 + .5) * suave((fin - u) / .025) * suave((u - ini) / .012) * suave((o - ca) / .02); };
/* capa que se va mojando: cada punto guarda cuánta tinta lleva y en qué momento le toca */
const mojada = (w, h, de) => { w = Math.ceil(w); h = Math.ceil(h); const A = new Uint8Array(w * h), T = new Float32Array(w * h), C = new Uint8Array(w * h * 3), c = new OffscreenCanvas(w, h), g = c.getContext('2d'), d = g.createImageData(w, h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const [a, t, col] = de(x + .5, y + .5); A[i] = Math.round(a * 17) * 15; T[i] = t; C.set(col, i * 3); } let ya = -1; return (g2, v, x = 0, y = 0) => { if (v <= 0) return; if (v !== ya) { for (let i = 0, j = 0; i < A.length; i++, j += 4) { const q = v >= 1 ? 1 : suave((v * 1.08 - T[i]) / .06); d.data[j] = C[i * 3]; d.data[j + 1] = C[i * 3 + 1]; d.data[j + 2] = C[i * 3 + 2]; d.data[j + 3] = A[i] * q; } g.putImageData(d, 0, 0); ya = v; } g2.drawImage(c, x, y); }; };
/* aro de pincel (ensō): sale cargado de tinta y termina seco. forma 2 es círculo; más, se va haciendo cuadro */
const ensoDe = (R, S, r, an, de, col, col2, {N = 22, vu = .955, seco = .66, forma = 2} = {}) => (x, y) => { const X = x - S / 2, Y = y - S / 2, a = Math.atan2(Y, X), u = ((a - de) / (2 * Math.PI) % 1 + 1) % 1 / vu, rr = forma === 2 ? Math.hypot(X, Y) : (Math.abs(X) ** forma + Math.abs(Y) ** forma) ** (1 / forma); if (u > 1) return [0, 2, col]; const W = an * (1.12 - .42 * u) * (.86 + .28 * R(u * 7, 5.5)), v = (rr - r * (1 + .035 * (R(u * 5, 2.5) - .5))) / W + .5, k = brocha(R, u, v, N, -.15, seco, .2, 16, .02); return [k, u, R(v * N, u * 5) > .62 ? col2 : col]; };
const gotas = (g, x, y, r, n, sem, col, v = 1, abre = 6.28, hacia = 0) => { const a = azar(sem); g.fillStyle = col; for (let i = 0; i < n; i++) { const an = hacia + (a() - .5) * abre, d = r * (1 + a() ** 2 * 1.1), t = r * (.025 + a() ** 3 * .1), q = sale(v), X = x + Math.cos(an) * d * (.55 + .45 * q), Y = y + Math.sin(an) * d * (.55 + .45 * q); g.save(); g.translate(X, Y); g.rotate(an); g.beginPath(); g.ellipse(0, 0, t * (1.2 + a() * 1.1) * q, t * q, 0, 0, 7); g.fill(); g.restore(); } };
/* flor de cerezo a la acuarela: cada pétalo se abre por su cuenta */
const flor3 = (g, x, y, r, giro = 0, v = 1) => { if (v <= 0 || r <= 0) return; g.save(); g.translate(x, y); g.rotate(giro - (1 - Math.min(1, v)) * .9); for (let i = 0; i < 5; i++) { const s = rebota(tramo(v, i * .07, .62 + i * .07)); if (s <= 0) continue; const R = r * s; g.save(); g.rotate(i * Math.PI * 2 / 5); const q = g.createRadialGradient(0, 0, R * .08, 0, 0, R); q.addColorStop(0, '#e2596a'); q.addColorStop(.38, '#f7a3a4'); q.addColorStop(.78, '#ffdcd6'); q.addColorStop(1, '#fff1ea'); g.fillStyle = q; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-R * .78, -R * .3, -R * .56, -R * 1.06, -R * .12, -R * .98); g.lineTo(0, -R * .82); g.lineTo(R * .12, -R * .98); g.bezierCurveTo(R * .56, -R * 1.06, R * .78, -R * .3, 0, 0); g.fill(); g.strokeStyle = 'rgba(190,52,60,.38)'; g.lineWidth = r * .045; g.beginPath(); g.moveTo(0, -R * .12); g.lineTo(0, -R * .5); g.moveTo(0, -R * .1); g.lineTo(-R * .16, -R * .44); g.moveTo(0, -R * .1); g.lineTo(R * .16, -R * .44); g.stroke(); g.restore(); } if (v > .6) { g.strokeStyle = '#a4240f'; g.lineWidth = r * .055; for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7 + .3, L = r * (i % 2 ? .3 : .4); g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * L, Math.sin(a) * L); g.stroke(); g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(Math.cos(a) * L, Math.sin(a) * L, r * .07, 0, 7); g.fill(); } g.fillStyle = '#b92c16'; g.beginPath(); g.arc(0, 0, r * .12, 0, 7); g.fill(); } g.restore(); };
const petalo3 = (g, x, y, r, a, vu = 1) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(1, .45 + .55 * Math.abs(vu)); const q = g.createLinearGradient(0, r, 0, -r); q.addColorStop(0, '#ee8088'); q.addColorStop(1, '#ffe3dc'); g.fillStyle = q; g.beginPath(); g.moveTo(0, r); g.bezierCurveTo(-r * .95, r * .1, -r * .55, -r, -r * .1, -r * .86); g.lineTo(0, -r * .66); g.lineTo(r * .1, -r * .86); g.bezierCurveTo(r * .55, -r, r * .95, r * .1, 0, r); g.fill(); g.restore(); };
const NEG = [12, 16, 17], NEG2 = [27, 36, 38], ROJ = [216, 60, 34], ROJ2 = [240, 92, 58];

/* ---- Arcade ---- */
const BOT = ['...1111111...', '..122222221..', '.12233333221.', '1223333333221', '1233333333321', '1233333333321', '1233333333321', '1233333333321', '1223333333221', '1422333332241', '.14422222441.', '..144444441..', '...1111111...'];
const MONEDA = ['..1111..', '.133221.', '13322221', '13244221', '13244221', '12222251', '.122551.', '..1111..'], GEMA = ['...11...', '..1331..', '.133221.', '13322221', '12222251', '.122251.', '..1251..', '...11...'];
const sprite = (g, S, x, y, u, C) => S.forEach((f, j) => [...f].forEach((c, i) => { if (C[c]) { g.fillStyle = C[c]; g.fillRect(x + i * u, y + j * u, u + .4, u + .4); } }));
const caja = (g, x, y, w, h, u, col, rel) => { g.fillStyle = col; g.fillRect(x + 2 * u, y, w - 4 * u, h); g.fillRect(x, y + 2 * u, w, h - 4 * u); g.fillRect(x + u, y + u, w - 2 * u, h - 2 * u); if (rel) { g.fillStyle = rel; g.fillRect(x + 2 * u, y + u, w - 4 * u, h - 2 * u); g.fillRect(x + u, y + 2 * u, w - 2 * u, h - 4 * u); } };
const TONO = [['#0b0d22', '#1c8fd6', '#46d3ff', '#0e5a94'], ['#0b0d22', '#d99a12', '#ffe04a', '#8f5f06'], ['#0b0d22', '#33b53a', '#7dff78', '#1a6d24'], ['#0b0d22', '#cf2456', '#ff5c86', '#861138']];
const COMETA = ['..11111..', '.1223321.', '122333321', '123333331', '123333331', '122333321', '.1223321.', '..11111..'];
return {BOT, CLARA, COMETA, GEMA, LETRA, MONEDA, NEG, NEG2, ORO, ROJ, ROJ2, SUAVE, TEX, TIT, TONO, ajusta, azar, b64, brocha, cabe, cabeE, caja, cuadros, cuadrosR, curva, engrane, ensoDe, estrella, flor, flor3, fondo, foto, fotos, gema, gotas, hexa, inclinado, letra, letras, lineal, marcoA, medir, mezcla, mide, mojada, oroR, petalo3, pieza, pildora, pincel, pon, rebota, rombo, ruido, sale, sinS, sitioN, sombra, sprite, suave, texR, texto, tramo}; })();
/*» niveles.js */
$m.niveles = (() => { // El aviso al subir de nivel: qué habilidad subir, y dónde está su botón. Cada estilo tiene el suyo, y la R de los niveles 6, 11 y 16 trae más.
const {BOT, CLARA, COMETA, LETRA, MONEDA, NEG, NEG2, ORO, ROJ, ROJ2, SUAVE, TEX, TIT, TONO, ajusta, azar, brocha, cabe, caja, cuadros, cuadrosR, curva, engrane, ensoDe, estrella, flor3, fondo, foto, gema, gotas, hexa, inclinado, letra, letras, lineal, mide, mojada, oroR, petalo3, pincel, pon, rebota, rombo, ruido, sale, sitioN, sprite, suave, texR, texto, tramo} = $m.lienzo;

/* b = {x, y, p}: centro de los cuatro botones de LoL, y lo que hay de uno a otro. z = tamaño. Todo en puntos de la pantalla. esp: es la R de 6, 11 o 16 */
async function nivel({e = 'C', fa = 1, z, b, ...o}) { await letras(e); z = Math.min(z, 1380 / 640); return ({A: nivelA, B: nivelB, T: nivelT, R: nivelR}[e] || nivelC)({fa, z, b, ...o}); }

/* ---- Constelación: las cuatro estrellas son Q, W, E y R; de la que toca baja una línea fina hasta el botón ---- */
async function nivelC({q, nom, img, b, z, anima, fa, esp}) {
  const k = 'QWER'.indexOf(q), bx = (k - 1.5) * b.p, w = Math.max(440 * z, b.p * 4 + 60 * z), h = 232 * z, cx = w / 2, P = [[-150, 128], [-50, 100], [50, 100], [150, 128]].map(([x, y]) => [cx + x * z, y * z]), [px, py] = P[k], fx = cx + bx, fy = h - 9 * z, im = await foto(img), T = 'Sube ' + q;
  const f1 = 28 * z, f2 = cabe(600, 16 * z, nom || '', 400 * z), largo = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), tot = largo.reduce((a, v) => a + v, 0);
  const bru = fondo(w, 184 * z, (x, y) => { const r = Math.hypot(x * 2 - 1, y * 2 - 1), a = r < .6 ? .94 - .22 * r / .6 : r < 1 ? .72 * (1 - r) / .4 : 0; return [20, 13, 62, Math.round(a * 28) / 28 * 255]; });
  const R = esp ? superC(px, py, fx, fy, z) : null, l = await cuadrosR(w, h, 1.1, anima, (g, t) => {
    g.globalAlpha = tramo(t, 0, .2) * fa; g.drawImage(bru, 0, 0); g.globalAlpha = 1;
    // la constelación se traza de Q a R
    let queda = sale(tramo(t, .02, .42)) * tot; g.strokeStyle = 'rgba(240,205,131,.75)'; g.lineWidth = 1.6 * z; g.beginPath(); g.moveTo(...P[0]); for (let i = 0; i < 3 && queda > 0; i++) { const v = Math.min(1, queda / largo[i]); g.lineTo(P[i][0] + (P[i + 1][0] - P[i][0]) * v, P[i][1] + (P[i + 1][1] - P[i][1]) * v); queda -= largo[i]; } g.stroke();
    P.forEach((p, i) => { if (i === k) return; const v = rebota(tramo(t, .05 + i * .08, .25 + i * .08)); if (v <= 0) return; g.save(); g.fillStyle = '#fff'; g.shadowColor = '#cfc4ff'; g.shadowBlur = 10 * z; estrella(g, p[0], p[1], 11 * z * v); g.restore(); g.globalAlpha = Math.min(1, v); g.fillStyle = '#b9b4e2'; g.font = `700 ${16 * z}px ${LETRA}`; g.textAlign = 'center'; g.fillText('QWER'[i], p[0], p[1] + 29 * z); g.globalAlpha = 1; });
    // la línea baja de la estrella al botón
    const v = sale(tramo(t, .52, .78)); if (v > 0) { const y0 = py + 40 * z, x1 = px + (fx - px) * v, y1 = y0 + (fy - y0) * v, gr = g.createLinearGradient(px, y0, fx, fy); gr.addColorStop(0, 'rgba(240,205,131,.35)'); gr.addColorStop(1, CLARA); g.save(); g.strokeStyle = gr; g.lineWidth = 2 * z; g.lineCap = 'round'; g.shadowColor = ORO; g.shadowBlur = 8 * z; g.beginPath(); g.moveTo(px, y0); g.lineTo(x1, y1); g.stroke(); g.restore(); }
    const e = rebota(tramo(t, .74, .94)); if (e > 0) { g.save(); g.fillStyle = '#fff'; g.shadowColor = ORO; g.shadowBlur = 12 * z; estrella(g, fx, fy, 8.5 * z * e); g.restore(); }
    // chispas y la habilidad
    const s = tramo(t, .34, .95); if (s > 0 && s < 1) { g.fillStyle = CLARA; g.globalAlpha = 1 - s; for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4 + .39, d = (34 + sale(s) * 58) * z; rombo(g, px + Math.cos(an) * d, py + Math.sin(an) * d, 5.5 * z * (1 - s * .8)); g.fill(); } g.globalAlpha = 1; }
    const o = rebota(tramo(t, .22, .55)); if (o > 0) gema(g, im, px, py, 43 * z * o);
    const x = sale(tramo(t, .32, .6)); if (x > 0) { g.globalAlpha = x; g.textAlign = 'center'; g.shadowColor = '#0b0a2a'; g.shadowBlur = 8 * z; g.fillStyle = CLARA; g.font = `700 ${f1}px ${LETRA}`; g.fillText(T, cx, 27 * z); g.fillStyle = SUAVE; g.font = `600 ${f2}px ${LETRA}`; g.fillText(nom || '', cx, 47 * z); g.shadowBlur = 0; g.globalAlpha = 1; }
  }, R);
  return {x: Math.round(b.x - w / 2 - (R?.mx || 0)), y: Math.round(b.y - b.p / 2 - h - (R?.ma || 0)), ms: l.ms, q: l};
}

/* ---- Hextech: riel de oro con cuatro engastes; el que toca es un cristal montado en su engranaje, y la energía baja hasta el botón ---- */
async function nivelA({q, nom, img, b, z, anima, fa, esp}) {
  const k = 'QWER'.indexOf(q), {w, cx} = sitioN(b, z, 470), m = b.p * .86, base = 226 * z, h = base + m + 22 * z, fx = cx + (k - 1.5) * b.p, by = base + m / 2 + 4 * z, y = 122 * z, X = [-153, -51, 51, 153].map(v => cx + v * z), px = X[k], im = await foto(img), F = s => `600 ${s}px ${TIT.A}`, f2 = ajusta(s => `600 ${s}px ${TEX}`, 16 * z, nom || '', 380 * z);
  const bru = fondo(w, 196 * z, (a, c) => { const r = Math.hypot(a * 2 - 1, c * 2 - 1), o = r < .55 ? .9 : r < 1 ? .9 * (1 - r) / .45 : 0; return [3, 22, 25, Math.round(o * 28) / 28 * 255]; });
  const cod = 192 * z, ruta = [[px, y + 50 * z], [px, cod - 12 * z], [px + Math.sign(fx - px) * Math.min(12 * z, Math.abs(fx - px)), cod], [fx - Math.sign(fx - px) * Math.min(12 * z, Math.abs(fx - px)), cod], [fx, cod + 12 * z], [fx, by - m / 2 - 3 * z]], tr = ruta.slice(1).map((p, i) => Math.hypot(p[0] - ruta[i][0], p[1] - ruta[i][1])), tot = tr.reduce((a, v) => a + v, 0);
  const cano = (g, v) => { let s = tot * v; g.beginPath(); g.moveTo(...ruta[0]); for (let i = 0; i < tr.length && s > 0; i++) { const u = Math.min(1, s / (tr[i] || 1)); g.lineTo(ruta[i][0] + (ruta[i + 1][0] - ruta[i][0]) * u, ruta[i][1] + (ruta[i + 1][1] - ruta[i][1]) * u); s -= tr[i]; } };
  const R = esp ? superA(px, y, fx, by, m, z) : null, l = await cuadrosR(w, h, 1.1, anima, (g, t) => {
    g.lineJoin = 'round'; g.globalAlpha = tramo(t, 0, .2) * fa; g.drawImage(bru, 0, 8 * z); g.globalAlpha = 1;
    /* riel */
    const r = sale(tramo(t, .02, .3)); if (r > 0) { const a = 176 * z * r; g.fillStyle = '#1a1005'; g.fillRect(cx - a, y - 7 * z, a * 2, 14 * z); g.fillStyle = lineal(g, 0, y - 6 * z, 0, y + 6 * z, '#f7e2a4', '#7a5420'); g.fillRect(cx - a, y - 5.5 * z, a * 2, 11 * z); g.fillStyle = '#062b2e'; g.fillRect(cx - a + 4 * z, y - 2 * z, a * 2 - 8 * z, 4 * z); g.fillStyle = oroR(g, cx, y, 176 * z); for (const s of [-1, 1]) { rombo(g, cx + s * a, y, 12 * z); g.fill(); g.lineWidth = z; g.strokeStyle = '#2c1c08'; g.stroke(); } }
    X.forEach((x, i) => { if (i === k) return; const v = rebota(tramo(t, .1 + i * .05, .34 + i * .05)); if (v <= 0) return; hexa(g, x, y, 25 * z * v); g.fillStyle = oroR(g, x, y, 25 * z); g.fill(); g.lineWidth = 1.4 * z; g.strokeStyle = '#2c1c08'; g.stroke(); hexa(g, x, y, 19.5 * z * v); g.fillStyle = lineal(g, x, y - 20 * z, x, y + 20 * z, '#11555a', '#04191b'); g.fill(); if (v > .6) texto(g, F(18 * z), 'QWER'[i], x, y + 6.2 * z, '#e6d3a0'); });
    /* conducto y energía */
    const c = sale(tramo(t, .5, .74)); if (c > 0) { g.save(); g.lineCap = 'butt'; cano(g, c); g.lineWidth = 9 * z; g.strokeStyle = '#1a1005'; g.stroke(); g.lineWidth = 6.5 * z; g.strokeStyle = '#d0a552'; g.stroke(); g.lineWidth = 3 * z; g.strokeStyle = '#c9fffb'; g.shadowColor = '#35d8d0'; g.shadowBlur = 9 * z; g.stroke(); g.stroke(); g.restore(); }
    /* marco del botón de LoL */
    const d = tramo(t, .68, .92); if (d > 0) { const s = m / 2 * (1 + (1 - sale(d)) * .7); g.save(); g.globalAlpha = d; g.shadowColor = '#35d8d0'; g.shadowBlur = 16 * z; g.lineWidth = 6 * z; g.strokeStyle = '#1a1005'; g.strokeRect(fx - s, by - s, s * 2, s * 2); g.shadowBlur = 0; g.lineWidth = 4 * z; g.strokeStyle = oroR(g, fx, by, s); g.strokeRect(fx - s, by - s, s * 2, s * 2); g.fillStyle = 'rgba(90,240,230,.1)'; g.fillRect(fx - s, by - s, s * 2, s * 2); g.fillStyle = '#c9fffb'; for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { rombo(g, fx + i * s, by + j * s, 6 * z); g.fill(); } g.restore(); }
    R?.medio(g, R.s);
    /* cristal */
    const o = rebota(tramo(t, .24, .56)); if (o > 0) { g.save(); g.shadowColor = '#35d8d0'; g.shadowBlur = 20 * z; g.fillStyle = '#0a6f78'; g.beginPath(); g.arc(px, y, 56 * z * o, 0, 7); g.fill(); g.restore(); engrane(g, px, y, 63 * z * o, (1 - sale(tramo(t, .24, .7))) * 1.6 + .13); g.save(); g.shadowColor = '#021012'; g.shadowBlur = 8 * z; hexa(g, px, y, 51 * z * o); g.fillStyle = '#2c1c08'; g.fill(); g.restore(); hexa(g, px, y, 50 * z * o); g.fillStyle = oroR(g, px, y, 50 * z); g.fill(); hexa(g, px, y, 45 * z * o); g.fillStyle = '#041314'; g.fill(); g.save(); hexa(g, px, y, 43 * z * o); g.clip(); const s = 43 * z * o; if (im) g.drawImage(im, px - s, y - s, s * 2, s * 2); /* faceta de luz */ g.fillStyle = 'rgba(210,255,252,.2)'; g.beginPath(); g.moveTo(px - s, y - s * .5); g.lineTo(px, y - s); g.lineTo(px + s * .4, y - s * .78); g.lineTo(px - s, y + s * .1); g.fill(); g.restore(); g.lineWidth = 1.6 * z; g.strokeStyle = '#8ff5ee'; hexa(g, px, y, 43 * z * o); g.stroke(); }
    const e = tramo(t, .5, .95); if (e > 0 && e < 1) { g.save(); g.globalAlpha = 1 - e; g.lineWidth = 3 * z; g.strokeStyle = '#b9fffa'; hexa(g, px, y, (54 + 34 * sale(e)) * z); g.stroke(); g.restore(); }
    const x = sale(tramo(t, .3, .58)); if (x > 0) { g.globalAlpha = x; texto(g, F(31 * z), 'Sube ' + q, cx, 29 * z, '#fff0c8', 8 * z, '#021012'); texto(g, `600 ${f2}px ${TEX}`, nom || '', cx, 49 * z, '#dff3ef', 6 * z, '#021012'); g.globalAlpha = 1; }
  }, R);
  return {x: Math.round(b.x - cx - (R?.mx || 0)), y: Math.round(b.y - by - (R?.ma || 0)), ms: l.ms, q: l};
}

/* ---- Competitivo: una franja con la habilidad, y una flecha amarilla hacia su botón ---- */
async function nivelB({q, nom, img, b, z, anima, fa, esp}) {
  const k = 'QWER'.indexOf(q), T = 'Sube ' + q, im = await foto(img), an = Math.max(mide('B', 700, 40 * z, 1, T), mide('B', 600, 16 * z, 0, nom || '')) + 190 * z, w = Math.max(an + 8 * z, b.p * 4 + 60 * z), al = 88 * z, h = al + 34 * z, cx = w / 2, fx = cx + (k - 1.5) * b.p, x = cx - an / 2, d = 20 * z;
  const R = esp ? superB(x, an, al, d, w, fx, h, z) : null, l = await cuadrosR(w, h, .8, anima, (g, t) => {
    const v = sale(tramo(t, 0, .4)); g.save(); g.beginPath(); g.rect(x, 0, an * v, al); g.clip(); g.save(); g.globalAlpha = fa; g.fillStyle = '#0c0e12'; inclinado(g, x, 0, an, al, d); g.fill(); g.restore();
    g.save(); inclinado(g, x, 0, 124 * z, al, d); g.clip(); g.fillStyle = '#ffe14d'; g.fillRect(x, 0, 124 * z, al); if (im) { const s = (1 + (1 - sale(tramo(t, .1, .6))) * .6) * 124 * z; g.drawImage(im, x + 62 * z - s / 2, al / 2 - s / 2, s, s); } g.restore();
    g.fillStyle = '#ffe14d'; inclinado(g, x + 116 * z, 0, 28 * z, al, d); g.fill(); g.textAlign = 'left'; letra(g, 'B', 700, 40 * z, 1); g.fillStyle = '#fff'; pon(g, fa, z, T, x + 152 * z, 46 * z); letra(g, 'B', 600, 16 * z, 0); g.fillStyle = '#d5dae2'; pon(g, fa, z, nom || '', x + 150 * z, 70 * z); g.restore();
    const o = tramo(t, .45, .9); if (o > 0 && o < 1) { g.save(); inclinado(g, x, 0, an, al, d); g.clip(); const y = x + an * 1.3 * o - 60 * z; g.fillStyle = 'rgba(255,255,255,.5)'; inclinado(g, y, 0, 46 * z, al, d); g.fill(); g.restore(); }
    const f = rebota(tramo(t, .4, .8)); if (f > 0) { const y = h - 3 * z - (1 - f) * 14 * z; g.save(); g.globalAlpha = Math.min(1, f); g.shadowColor = '#000'; g.shadowBlur = 5 * z; g.fillStyle = '#ffe14d'; g.beginPath(); g.moveTo(fx - 16 * z, y - 21 * z); g.lineTo(fx + 16 * z, y - 21 * z); g.lineTo(fx, y); g.closePath(); g.fill(); g.restore(); }
  }, R);
  return {x: Math.round(b.x - w / 2 - (R?.mx || 0)), y: Math.round(b.y - b.p / 2 - h - (R?.ma || 0)), ms: l.ms, q: l};
}

/* ---- Tinta: un brochazo negro cruza, la rama crece y florece, el pincel rojo encierra tu habilidad, baja y pinta un aro en el botón ---- */
async function nivelT({q, nom, img, b, z, anima, fa, esp}) {
  const k = 'QWER'.indexOf(q), {w, cx} = sitioN(b, z, 520), m = b.p * .86, base = 236 * z, h = base + m + 24 * z, fx = cx + (k - 1.5) * b.p, by = base + m / 2 + 4 * z, P = [[-164, 142], [-60, 121], [48, 132], [150, 112]].map(([x, y]) => [cx + x * z, y * z]), [px, py] = P[k], im = await foto(img), F = s => `800 ${s}px "Shippori Mincho",serif`, tx = cx + [34, 92, -92, -44][k] * z, f2 = ajusta(s => `600 ${s}px ${TEX}`, 16 * z, nom || '', [330, 214, 214, esp ? 236 : 330][k] * z);
  const RU = ruido(29), x0 = 6 * z, L = w - 12 * z, alto = 172 * z, S = 154 * z, bot = m * 1.62;
  const papel = mojada(w, 206 * z, (x, y) => { const u = (x - x0) / L, c = (100 + 7 * Math.sin(u * 3.4 + .4)) * z, v = (y - c) / alto + .5, a = brocha(RU, u, v, 46, -.12, .63, .13, 9, .035); return [a * .95, u * .9 + RU(v * 40, 8.5) * .1, RU(v * 46, u * 3.6) > .64 ? NEG2 : NEG]; });
  const enso = mojada(S, S, ensoDe(ruido(83), S, 52 * z, 19 * z, -2.35, ROJ, ROJ2)), sombraE = mojada(S, S, ensoDe(ruido(83), S, 52 * z, 25 * z, -2.35, NEG, NEG, {seco: .5}));
  const marco = mojada(bot, bot, ensoDe(ruido(51), bot, m * .6, 10.5 * z, -Math.PI / 2 + .12, ROJ, ROJ2, {N: 13, forma: 5, vu: .97, seco: .58})), marcoN = mojada(bot, bot, ensoDe(ruido(51), bot, m * .6, 15.5 * z, -Math.PI / 2 + .12, NEG, NEG, {N: 13, forma: 5, vu: .97, seco: .4}));
  /* la habilidad aparece como tinta que se abre en el agua */
  const D = Math.ceil(92 * z), N2 = ruido(7), ico = new OffscreenCanvas(D, D), gi = ico.getContext('2d'), nace = new Float32Array(D * D); let dat = null; if (im) { gi.save(); gi.beginPath(); gi.arc(D / 2, D / 2, D / 2 - .5, 0, 7); gi.clip(); gi.drawImage(im, 0, 0, D, D); gi.restore(); dat = gi.getImageData(0, 0, D, D); for (let y = 0; y < D; y++) for (let x = 0; x < D; x++) nace[y * D + x] = Math.hypot(x / D - .5, y / D - .5) * 1.5 + .3 * N2(x / D * 9, y / D * 9) + .14 * N2(x / D * 26, y / D * 26); } const alfa = dat && Uint8Array.from({length: D * D}, (_, i) => dat.data[i * 4 + 3]);
  const rama = curva([[cx - 236 * z, 160 * z], P[0], P[1], P[2], P[3], [cx + 232 * z, 92 * z]], 120), hacia = fx - px, baja = curva([[px + 4 * z, py + 58 * z], [px + hacia * .22 + 9 * z, py + 58 * z + (base - py - 58 * z) * .42], [fx + 3 * z, by - m * .6 - 2 * z]], 40);
  const HIJ = [[.2, -1, 25], [.46, 1, 23], [.58, -1, 27], [.9, 1, 20]].filter(([u]) => Math.abs(rama[Math.round(u * 120)][0] - px) > 88 * z), A = azar(31), PET = Array.from({length: 11}, (_, i) => ({x: px + (A() - .62) * 150 * z, y: py - (10 + A() * 40) * z, a: A() * 6, r: (4.4 + A() * 2.6) * z, d: i * .028, X: fx + (i < 6 ? (A() - .5) * 176 : (A() - .35) * 250) * z, Y: i < 6 ? by - m * .5 - (4 + A() * 34) * z : (168 + A() * 40) * z, g: 2 + A() * 5}));
  const R = esp ? superT(px, py, z) : null, l = await cuadrosR(w, h, 1.5, anima, (g, t) => {
    g.save(); g.globalAlpha = fa; papel(g, sale(tramo(t, 0, .24)) * .55 + tramo(t, 0, .24) * .45); if (t > .16) { gotas(g, cx + 206 * z, 92 * z, 34 * z, 10, 8, '#0c1011', tramo(t, .16, .3), 1.5, -.1); gotas(g, cx - 236 * z, 150 * z, 26 * z, 5, 15, '#0c1011', tramo(t, .1, .26), 2, 2.6); } g.restore();
    R?.medio(g, R.s);
    const r = sale(tramo(t, .1, .4)); pincel(g, rama, 11 * z, '#5d4f3e', 17, r, .2, .6); pincel(g, rama.map(([x, y]) => [x, y - 1.6 * z]), 5.5 * z, '#c9b491', 18, r, .45, .6);
    HIJ.forEach(([u, s, Lg], i) => { if (r < u) return; const p = rama[Math.round(u * 120)], e = [p[0] + Lg * z, p[1] + s * Lg * 1.05 * z]; pincel(g, curva([p, [p[0] + Lg * .5 * z, p[1] + s * Lg * .4 * z], e], 14), 4.4 * z, '#a8957a', 60 + i, tramo(r, u, u + .22), .2, .6); flor3(g, ...e, 8 * z, i * 1.3, tramo(t, .36 + i * .03, .6 + i * .03)); });
    P.forEach((p, i) => { if (i === k) return; const v = tramo(t, .18 + i * .05, .46 + i * .05); if (v <= 0) return; flor3(g, p[0], p[1], 20 * z, i * .55 + .2, v); g.globalAlpha = tramo(v, .3, .8); texto(g, F(20 * z), 'QWER'[i], p[0], p[1] + 41 * z, '#fff3dc', 5 * z, '#0c1011'); g.globalAlpha = 1; });
    /* el pincel rojo baja y encierra el botón */
    const v = suave(tramo(t, .58, .74)); pincel(g, baja, 17 * z, '#0c1011', 23, v, .08, .35); pincel(g, baja, 11 * z, '#d83c22', 23, v, .3, .35);
    const e = tramo(t, .7, .9), eb = bot / 2; if (e > 0) { marcoN(g, e, fx - eb, by - eb); marco(g, e, fx - eb, by - eb); gotas(g, fx, by, m * .74, 8, 44, '#d83c22', tramo(t, .82, .94), 6.28); }
    /* tu habilidad y su aro */
    const o = tramo(t, .28, .54); if (o > 0) { g.save(); g.globalAlpha = Math.min(1, o * 4); g.fillStyle = '#0c1011'; g.beginPath(); g.arc(px, py, 47 * z * rebota(Math.min(1, o * 1.6)), 0, 7); g.fill(); g.restore(); if (dat) { for (let i = 0; i < nace.length; i++) dat.data[i * 4 + 3] = alfa[i] * (o >= 1 ? 1 : suave((o * 1.3 - nace[i]) / .1)); gi.putImageData(dat, 0, 0); g.drawImage(ico, px - D / 2, py - D / 2); } }
    const an = suave(tramo(t, .32, .6)); sombraE(g, an, px - S / 2, py - S / 2); enso(g, an, px - S / 2, py - S / 2); if (t > .5) gotas(g, px, py, 60 * z, 7, 71, '#d83c22', tramo(t, .52, .66), 1.5, k < 2 ? -2.3 : -1.2);
    flor3(g, px + 43 * z, py - 39 * z, 17 * z, .3, tramo(t, .56, .8)); flor3(g, px + 60 * z, py - 15 * z, 10.5 * z, 1, tramo(t, .62, .86));
    /* el viento se lleva los pétalos hacia el botón */
    PET.forEach(p => { const c = tramo(t, .5 + p.d, .88 + p.d * .4); if (c <= 0) return; const s = suave(c), x = p.x + (p.X - p.x) * s + Math.sin(s * Math.PI) * 46 * z, y = p.y + (p.Y - p.y) * s - Math.sin(s * Math.PI) * 26 * z; g.globalAlpha = Math.min(1, c * 5) * .96; petalo3(g, x, y, p.r, p.a + s * p.g, Math.cos(s * p.g * 1.6 + p.a)); g.globalAlpha = 1; });
    /* las letras se escriben de izquierda a derecha */
    const x = tramo(t, .26, .5); if (x > 0) { const an = 150 * z; g.save(); g.beginPath(); g.rect(tx - an * 1.15, 0, an * 2.3 * suave(x), 84 * z); g.clip(); texto(g, F(37 * z), 'Sube ' + q, tx, 56 * z, '#fff3dc', 5 * z, '#0c1011'); texto(g, `600 ${f2}px ${TEX}`, nom || '', tx, 76 * z, '#efe5d0', 5 * z, '#0c1011'); g.restore(); }
  }, R);
  return {x: Math.round(b.x - cx - (R?.mx || 0)), y: Math.round(b.y - by - (R?.ma || 0)), ms: l.ms, q: l};
}

/* ---- Arcade: se enciende la pantalla, el cursor salta de botón en botón, frena en el que toca, revienta en píxeles y un cometa sale hacia el botón de LoL ---- */
async function nivelR({q, nom, img, b, z, anima, fa, esp}) {
  const SEG = 1.7, k = 'QWER'.indexOf(q), u = Math.max(2, Math.round(4 * z)), {w, cx} = sitioN(b, z, 480), m = b.p * .9, base = 244 * z, h = base + m + 24 * z, fx = cx + (k - 1.5) * b.p, by = base + m / 2 + 4 * z, y = 130 * z, X = [-150, -50, 50, 150].map(v => cx + v * z), px = X[k], im = await foto(img), F = s => `400 ${s}px ${TIT.R}`, f2 = ajusta(texR, 17 * z, nom || '', 380 * z), [, c1, c2, c3] = TONO[k];
  /* el dibujo aparece de 3 cuadros gordos a 26 finos */
  const pix = Object.fromEntries([3, 6, 12, 26].map(n => { const c = new OffscreenCanvas(n, n), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; if (im) g.drawImage(im, 0, 0, n, n); return [n, c]; }));
  const cod = 206 * z, D = []; { const pa = 15 * z; for (let s = y + 62 * z; s < cod - 4 * z; s += pa) D.push([px, s]); const n = Math.max(1, Math.round(Math.abs(fx - px) / pa)); for (let i = 0; i <= n; i++) D.push([px + (fx - px) * i / n, cod]); }
  /* saltos del cursor: una vuelta entera y frena en la suya */
  const SAL = Array.from({length: 5 + k}, (_, i) => i % 4), tS = SAL.map((_, i) => .28 + .47 * (i / (SAL.length - 1)) ** 1.55), A = azar(9), trozos = Array.from({length: 26}, (_, i) => { const a = -Math.PI * (.04 + .92 * A()), f = 130 + A() * 210; return [Math.cos(a) * f, Math.sin(a) * f, ['#ffe04a', '#fff', c2, c1, '#ff5c86'][i % 5], 5 + Math.floor(A() * 3) * 2]; }), cuadra = v => Math.round(v / (u / 2)) * (u / 2);
  const marcoP = (g, X0, Y0, s, col, gr = 5) => { const L = Math.max(12 * z, s * .3), G = gr * z; for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) for (const [c, e] of [['#0b0d22', 2 * z], [col, 0]]) { g.fillStyle = c; const a = X0 + i * s / 2, d = Y0 + j * s / 2; g.fillRect(Math.min(a, a - i * L) - e, d - G / 2 - e, L + 2 * e, G + 2 * e); g.fillRect(a - G / 2 - e, Math.min(d, d - j * L) - e, G + 2 * e, L + 2 * e); } };
  const X2 = esp ? superR(px, y, cx, w, h, z, marcoP) : null, l = await cuadrosR(w, h, SEG, anima, (g, p) => {
    const t = p * SEG, fin = p === 1, en = tS.filter(v => v <= t).length - 1, cae = t > 1.22 && t < 1.32 ? [3, -3, 2, 0][Math.floor((t - 1.22) / .033)] * z : 0; g.imageSmoothingEnabled = false; g.translate(0, cae || 0);
    /* la pantalla se enciende como un tubo viejo: raya, y se abre */
    const an = 430 * z * Math.min(1, t / .07), al = t < .07 ? 5 * z : t < .1 ? 26 * z : t < .13 ? 92 * z : 78 * z; g.save(); g.globalAlpha = t < .13 ? 1 : fa; if (t < .1) { g.fillStyle = '#e9fdff'; g.fillRect(cx - an / 2, y - al / 2, an, al); } else caja(g, cx - an / 2, y - al / 2, an, al, u, '#ffe04a', t < .13 ? '#3a4390' : '#141838'); g.restore();
    if (t >= .13) { g.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 9; i++) g.fillRect(cx - 209 * z, y - 33 * z + i * 8 * z, 418 * z, 2 * z); if (t < .8) { /* barrido */ g.fillStyle = 'rgba(180,230,255,.12)'; g.fillRect(cx - 209 * z, y - 33 * z + (t * 3 % 1) * 56 * z, 418 * z, 10 * z); } }
    /* botones: se hunden cuando pasa el cursor */
    X.forEach((x, i) => { const n0 = .13 + i * .035; if (t < n0 || i === k && t > .84) return; const e = 4.2 * z, s = 13 * e, C = TONO[i], pisa = t < .8 && en >= 0 && SAL[en] === i && t - tS[en] < .06, nace = t < n0 + .035, dy = (pisa ? 4 : 0) * z, luz = pisa || nace; if (i === k && t > .78) { /* apretón */ sprite(g, BOT.slice(3), x - s / 2, y - s / 2 + 5 * e, e, {1: C[0], 2: '#fff', 3: '#fff', 4: C[2]}); return; } sprite(g, BOT, x - s / 2, y - s / 2 + dy, e, {1: C[0], 2: luz ? '#fff' : C[1], 3: luz ? '#fff' : C[2], 4: C[3]}); if (!nace) texto(g, F(24 * z), 'QWER'[i], x + 1.5 * z, y + 9 * z + dy, '#0b0d22'); });
    if (en >= 0 && t < .84) marcoP(g, X[SAL[en]], y, (t - tS[en] < .035 ? 78 : 68) * z, '#fff', 5);
    /* camino de puntos: el cometa los va dejando */
    const co = tramo(t, 1.02, 1.22), n = Math.round(co * D.length); for (let i = 0; i < n; i++) { const [x, s] = D[i], nu = !fin && t < 1.3 && n - i < 4; g.fillStyle = '#0b0d22'; g.fillRect(x - 5 * z, s - 5 * z, 10 * z, 10 * z); g.fillStyle = nu ? '#fff' : '#ffe04a'; g.fillRect(x - 3 * z, s - 3 * z, 6 * z, 6 * z); }
    if (co > 0 && co < 1) { const [x, s] = D[Math.min(D.length - 1, n)], e = 3 * z; sprite(g, COMETA, x - 4.5 * e, s - 4 * e, e, {1: '#0b0d22', 2: '#ff9a2e', 3: '#fff6b8'}); }
    /* llega: estallido, marco y flecha */
    if (t > 1.22) { const q0 = t - 1.22, sa = q0 < .04 ? 1.8 : q0 < .08 ? 1.35 : q0 < .12 ? .92 : 1, ti = !fin && q0 < .36 && Math.floor(q0 / .06) % 2; if (q0 < .04) { g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(fx - m / 2, by - m / 2, m, m); } marcoP(g, fx, by, m * sa, ti ? '#fff' : '#7dff78'); if (q0 < .3) { const r = m * (.55 + Math.floor(q0 / .05) * .1); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + .2, tz = (8 - Math.floor(q0 / .08) * 2) * z; g.fillStyle = i % 3 ? '#ffe04a' : '#7dff78'; g.fillRect(cuadra(fx + Math.cos(a) * r) - tz / 2, cuadra(by + Math.sin(a) * r) - tz / 2, tz, tz); } }
      const e = 4 * z, s = fin ? 0 : [0, 3, 6, 3][Math.floor(q0 * 12) % 4] * z, R = ['1111111', '1222221', '.12221.', '..121..', '...1...']; sprite(g, R, fx - 3.5 * e, by - m / 2 - 25 * z - s, e, {1: '#0b0d22', 2: '#ffe04a'}); }
    /* el bloque revienta hacia afuera y el dibujo se enfoca */
    if (t > .84) { const q0 = t - .84, i = Math.min(7, Math.floor(q0 / .034)), d = [64, 132, 122, 98, 108, 102, 104, 104][i] * z, s = [0, 16, 24, 20, 10, 2, 4, 0][i] * z, x0 = px - d / 2, y0 = y - d / 2 - s, cu = q0 < .1 ? 3 : q0 < .18 ? 6 : q0 < .27 ? 12 : 26; caja(g, x0, y0, d, d, u, '#0b0d22'); caja(g, x0 + u, y0 + u, d - 2 * u, d - 2 * u, u, i < 2 ? '#fff' : c1, i < 2 ? '#fff' : c2); g.fillStyle = c3; g.fillRect(x0 + 3 * u, y0 + d - 3.2 * u, d - 6 * u, 1.2 * u); g.fillStyle = '#0b0d22'; g.fillRect(x0 + 3 * u, y0 + 3 * u, d - 6 * u, d - 6.6 * u); g.drawImage(pix[cu], x0 + 3.6 * u, y0 + 3.6 * u, d - 7.2 * u, d - 7.8 * u);
      /* brillo que cruza */ const br = tramo(t, 1.3, 1.5); if (br > 0 && br < 1) { g.fillStyle = 'rgba(255,255,255,.55)'; const a = x0 + 3.6 * u, L = d - 7.2 * u, al = d - 7.8 * u; for (let j = 0; j < 12; j++) { const X0 = a + cuadra(L * (br * 1.5 - .25) - j * al / 24); if (X0 >= a && X0 + 2 * u <= a + L) g.fillRect(X0, y0 + 3.6 * u + j * al / 12, 2 * u, al / 12 + .5); } }
      /* pedazos con peso */ if (q0 < .62) for (const [vx, vy, col, tz] of trozos) { const x = px + vx * q0 * z * 1.25, s2 = y + (vy * q0 * 1.25 + 520 * q0 * q0) * z, e = Math.max(2, tz - Math.floor(q0 * 8)) * z; if (s2 > h) continue; g.fillStyle = '#0b0d22'; g.fillRect(cuadra(x) - e / 2 - 1.5 * z, cuadra(s2) - e / 2 - 1.5 * z, e + 3 * z, e + 3 * z); g.fillStyle = col; g.fillRect(cuadra(x) - e / 2, cuadra(s2) - e / 2, e, e); } }
    /* letrero: cae letra por letra y cambia de color */
    if (t > .86) { const T = 'Sube ' + q, f = F(32 * z), g0 = new OffscreenCanvas(1, 1).getContext('2d'); g0.font = f; const tot = g0.measureText(T).width; g.save(); g.font = f; g.textAlign = 'left'; [...T].forEach((c, i) => { const q0 = t - .86 - i * .035; if (q0 < 0 || c === ' ') return; const dy = [-9, -6, 6, -3, 0][Math.min(4, Math.floor(q0 / .034))] * z, x = cx - tot / 2 + g0.measureText(T.slice(0, i)).width, col = fin || q0 > .55 ? '#ffe04a' : ['#fff', '#ffe04a', '#ff5c86', '#46d3ff'][(Math.floor(q0 / .06) + i) % 4]; g.fillStyle = '#0b0d22'; for (const [a, d] of [[-3, 0], [3, 0], [0, -3], [0, 3], [3, 3], [5, 5]]) g.fillText(c, x + a * z, 42 * z + dy + d * z); g.fillStyle = col; g.fillText(c, x, 42 * z + dy); }); g.restore(); if (t > 1.06) texto(g, texR(f2), nom || '', cx, 64 * z, '#fff', 6 * z, '#0b0d22'); }
  }, X2);
  return {x: Math.round(b.x - cx - (X2?.mx || 0)), y: Math.round(b.y - by - (X2?.ma || 0)), ms: l.ms, q: l};
}

/* ======== la R de 6, 11 y 16: lo que cada estilo agrega ======== */
/* Constelación: la estrella estalla. Destello, dos anillos, rayos y estrellas que salen volando; al final queda una corona */
function superC(px, py, fx, fy, z) {
  const A = azar(23), V = Array.from({length: 18}, (_, i) => ({a: i * Math.PI / 9 + (A() - .5) * .22, d: (62 + A() * 62) * z, r: (5 + A() * 6) * z, i: .5 + A() * .16, c: ['#fff', ORO, '#cfc4ff'][i % 3]}));
  return {mx: 88 * z, ma: 40 * z, ab: 48 * z, seg: 2.1, capa(g, s, fin) {
    g.lineCap = 'round';
    const f = tramo(s, .44, .94); if (f > 0 && f < 1) { const r = (50 + 120 * sale(f)) * z, q = g.createRadialGradient(px, py, 0, px, py, r); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.3, 'rgba(255,233,184,.85)'); q.addColorStop(.62, 'rgba(150,112,255,.4)'); q.addColorStop(1, 'rgba(150,112,255,0)'); g.save(); g.globalAlpha = (1 - f) ** 1.3; g.fillStyle = q; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); g.restore(); }
    for (const [de, col, an] of [[.48, CLARA, 5], [.66, '#a893ff', 3.5]]) { const o = tramo(s, de, de + .7); if (o > 0 && o < 1) { g.save(); g.globalAlpha = 1 - o; g.strokeStyle = col; g.lineWidth = an * z * (1 - o * .6); g.beginPath(); g.arc(px, py, (46 + 98 * sale(o)) * z, 0, 7); g.stroke(); g.restore(); } }
    const y = tramo(s, .46, 1.25); if (y > 0 && y < 1) { g.save(); g.translate(px, py); g.rotate(.12 + y * .22); g.globalAlpha = 1 - y; for (let i = 0; i < 12; i++) { const L = (i % 2 ? 66 : 104) * z * sale(tramo(y, 0, .55)); g.rotate(Math.PI / 6); g.fillStyle = i % 2 ? '#cfc4ff' : CLARA; g.beginPath(); g.moveTo(48 * z, -4 * z); g.lineTo((48 * z) + L, 0); g.lineTo(48 * z, 4 * z); g.fill(); } g.restore(); }
    for (const p of V) { const c = tramo(s, p.i, p.i + 1.15); if (c <= 0 || c >= 1) continue; const d0 = 46 * z, d = d0 + p.d * sale(c), t = Math.max(d0, d - 40 * z * (1 - c)), cae = 34 * z * c * c, X = px + Math.cos(p.a) * d, Y = py + Math.sin(p.a) * d + cae; g.save(); g.globalAlpha = Math.min(1, (1 - c) * 2); g.strokeStyle = p.c; g.lineWidth = 2 * z * (1 - c); g.beginPath(); g.moveTo(px + Math.cos(p.a) * t, py + Math.sin(p.a) * t + cae * .6); g.lineTo(X, Y); g.stroke(); g.fillStyle = p.c; g.shadowColor = ORO; g.shadowBlur = 8 * z; estrella(g, X, Y, p.r * (1 - c * .5) * (.8 + .3 * Math.sin(s * 22 + p.a * 5))); g.restore(); }
    /* corona: ocho estrellitas que se quedan */ for (let i = 0; i < 8; i++) { const v = rebota(tramo(s, .95 + i * .045, 1.2 + i * .045)); if (v <= 0) continue; const a = i * Math.PI / 4 + Math.PI / 8, r = 57 * z; g.save(); g.fillStyle = i % 2 ? '#fff' : CLARA; g.shadowColor = ORO; g.shadowBlur = 7 * z; estrella(g, px + Math.cos(a) * r, py + Math.sin(a) * r, 7 * z * v * (fin ? 1 : 1 + .25 * Math.sin(s * 14 + i))); g.restore(); }
    /* el botón también responde */ const o = tramo(s, .92, 1.5); if (o > 0 && o < 1) { g.save(); g.globalAlpha = 1 - o; g.strokeStyle = CLARA; g.lineWidth = 3 * z; g.beginPath(); g.arc(fx, fy - 2 * z, (8 + 36 * sale(o)) * z, Math.PI * 1.02, Math.PI * 1.98); g.stroke(); g.restore(); }
  }};
}
/* Hextech: un segundo engranaje gira al revés, saltan esquirlas, sube un rayo de luz y el botón cierra con doble marco */
function superA(px, y, fx, by, m, z) {
  const A = azar(41), V = Array.from({length: 12}, (_, i) => ({a: i * Math.PI / 6 + (A() - .5) * .3, d: (80 + A() * 80) * z, r: (6 + A() * 7) * z, g: (A() - .5) * 9}));
  return {mx: 46 * z, ma: 34 * z, seg: 2.1,
    medio(g, s) { const v = rebota(tramo(s, .5, .92)); if (v <= 0) return; g.save(); g.shadowColor = '#35d8d0'; g.shadowBlur = 16 * z; engrane(g, px, y, 86 * z * v, -(1 - sale(tramo(s, .5, 1.5))) * 2.4 + .1); g.shadowBlur = 0; g.fillStyle = '#062b2e'; g.beginPath(); g.arc(px, y, 71 * z * v, 0, 7); g.fill(); g.lineWidth = 2 * z; g.strokeStyle = '#35d8d0'; g.stroke(); g.restore(); },
    capa(g, s) {
      const f = tramo(s, .5, .9); if (f > 0 && f < 1) { g.save(); g.globalAlpha = (1 - f) * .9; const q = g.createRadialGradient(px, y, 0, px, y, 110 * z); q.addColorStop(0, '#f2fffe'); q.addColorStop(.45, 'rgba(120,250,240,.7)'); q.addColorStop(1, 'rgba(53,216,208,0)'); g.fillStyle = q; g.beginPath(); g.arc(px, y, 110 * z, 0, 7); g.fill(); g.restore(); }
      for (const p of V) { const c = tramo(s, .55, 1.45); if (c <= 0 || c >= 1) continue; const d = 60 * z + p.d * sale(c); g.save(); g.globalAlpha = Math.min(1, (1 - c) * 1.8); g.translate(px + Math.cos(p.a) * d, y + Math.sin(p.a) * d + 60 * z * c * c); g.rotate(p.a + p.g * c); g.fillStyle = '#c9fffb'; g.strokeStyle = '#0a6f78'; g.lineWidth = z; g.beginPath(); g.moveTo(-p.r * .5, -p.r); g.lineTo(p.r * .6, -p.r * .3); g.lineTo(p.r * .1, p.r); g.closePath(); g.fill(); g.stroke(); g.restore(); }
      /* rayo: del botón hacia arriba */ const r = tramo(s, .98, 1.75); if (r > 0 && r < 1) { const an = m * (.3 + .62 * sale(tramo(r, 0, .25))) * (1 - tramo(r, .45, 1) * .7), al = sale(tramo(r, 0, .3)) * (by + 30 * z), q = g.createLinearGradient(fx - an / 2, 0, fx + an / 2, 0); [[0, 'rgba(53,216,208,0)'], [.25, 'rgba(120,250,240,.55)'], [.5, 'rgba(255,255,255,.95)'], [.75, 'rgba(120,250,240,.55)'], [1, 'rgba(53,216,208,0)']].forEach(([a, c]) => q.addColorStop(a, c)); g.save(); g.fillStyle = q; for (let i = 0, n = 26, p = al / n; i < n; i++) { g.globalAlpha = (1 - r) ** .8 * .8 * Math.min(1, (i + .5) / 11); g.fillRect(fx - an / 2, by - al + i * p, an, p); } g.restore(); }
      /* segundo marco: encaja por fuera */ const d = tramo(s, 1, 1.2); if (d > 0) { const q = m / 2 + (7 + (1 - sale(d)) * 34) * z; g.save(); g.globalAlpha = d; g.lineWidth = 4.5 * z; g.strokeStyle = '#1a1005'; g.strokeRect(fx - q, by - q, q * 2, q * 2); g.lineWidth = 2.5 * z; g.strokeStyle = oroR(g, fx, by, q); g.strokeRect(fx - q, by - q, q * 2, q * 2); g.fillStyle = '#c9fffb'; for (const [i, j] of [[0, -1], [-1, 0], [1, 0]]) { rombo(g, fx + i * q, by + j * q, 5 * z); g.fill(); } g.restore(); }
    }};
}
/* Competitivo: una placa amarilla con la R enorme cruza la pantalla, se va, y deja la franja con su línea */
function superB(x, an, al, d, w, fx, h, z) {
  const x0 = x - 30 * z, L = an + 60 * z, y0 = -34 * z, H = al + 44 * z;
  return {mx: 40 * z, ma: 40 * z, seg: 1.9, tras: .5, capa(g, s) {
    const lin = sale(tramo(s, 1.02, 1.28)); if (lin > 0) { g.save(); inclinado(g, x, 0, an, al, d); g.clip(); g.fillStyle = '#ffe14d'; g.fillRect(x, al - 6 * z, an * lin, 6 * z); g.restore(); }
    const en = sale(tramo(s, 0, .2)), va = tramo(s, .46, .74) ** 2; if (va < 1) { g.save(); inclinado(g, x0, y0, L, H, 28 * z); g.clip(); const ini = x0 + (L + 40 * z) * va; for (const [q, c] of [[0, '#fff'], [16, '#1f5bff'], [32, '#ffe14d']]) { const a = ini + q * z * (va > 0 ? 1 : 0), b = x0 + (L + 60 * z) * en - (32 - q) * z * (en < 1 ? 1 : 0); if (b > a) { inclinado(g, a - 28 * z, y0, b - a + 56 * z, H, 28 * z); g.fillStyle = c; g.fill(); } }
      const t = tramo(s, .1, .26); if (t > 0) { const e = 1 + (1 - sale(t)) * 1.1 - .04 * tramo(s, .26, .46), X = x0 + L / 2 + va * L; g.globalAlpha = t; g.save(); g.translate(X, y0 + H / 2); g.scale(e, e); letra(g, 'B', 700, 158 * z, 1); g.textAlign = 'center'; g.fillStyle = '#0a0c10'; g.fillText('R', 0, 56 * z); g.restore(); g.fillStyle = 'rgba(10,12,16,.16)'; for (let i = -3; i < 4; i++) { if (!i) continue; inclinado(g, X + i * 74 * z - 14 * z, y0, 40 * z, H, 28 * z); g.fill(); } }
      g.restore(); }
    const o = tramo(s, 1.05, 1.5); if (o > 0 && o < 1) { g.save(); g.globalAlpha = 1 - o; g.strokeStyle = '#ffe14d'; g.lineWidth = 4 * z; const q = 18 * z * (1 + sale(o)); g.beginPath(); g.moveTo(fx - q, h - 24 * z - q * .2); g.lineTo(fx + q, h - 24 * z - q * .2); g.stroke(); g.restore(); }
  }};
}
/* Tinta: un segundo aro, crema y más grande, y la rama entera se deshoja */
function superT(px, py, z) {
  const S = 196 * z, CR = [244, 236, 216], aro = mojada(S, S, ensoDe(ruido(37), S, 77 * z, 15 * z, 1.1, CR, [255, 249, 235], {N: 18, seco: .72})), A = azar(57), V = Array.from({length: 40}, (_, i) => ({a: A() * 6.28, d: (70 + A() * 130) * z, r: (4.6 + A() * 4.6) * z, i: .72 + A() * .34, g: 3 + A() * 7, v: (30 + A() * 60) * z, l: A() * 6}));
  return {mx: 58 * z, ma: 34 * z, seg: 2.25,
    medio(g, s) { aro(g, suave(tramo(s, .62, 1.12)), px - S / 2, py - S / 2); },
    capa(g, s, fin) {
      gotas(g, px, py, 44 * z, 16, 19, '#d83c22', tramo(s, .74, .96), 6.28);
      const f = tramo(s, .7, 1.05); if (f > 0 && f < 1) { g.save(); g.globalAlpha = (1 - f) * .8; const r = (54 + 70 * sale(f)) * z, q = g.createRadialGradient(px, py, 20 * z, px, py, r); q.addColorStop(0, 'rgba(255,226,220,.95)'); q.addColorStop(1, 'rgba(255,170,160,0)'); g.fillStyle = q; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); g.restore(); }
      if (!fin) for (const p of V) { const c = tramo(s, p.i, p.i + 1.2); if (c <= 0 || c >= 1) continue; const d = 30 * z + p.d * sale(c), X = px + Math.cos(p.a) * d - 46 * z * c * c + Math.sin(c * 7 + p.l) * 8 * z, Y = py + Math.sin(p.a) * d * .72 + p.v * c * c; g.globalAlpha = Math.min(1, c * 9, (1 - c) * 3.4); petalo3(g, X, Y, p.r, p.a + c * p.g, Math.cos(c * p.g * 1.5 + p.l)); }
      g.globalAlpha = 1;
    }};
}
/* Arcade: «¡Power up!», el marco parpadea de colores, saltan monedas y cae confeti */
function superR(px, y, cx, w, h, z, marcoP) {
  const A = azar(77), COL = ['#ffe04a', '#ff5c86', '#46d3ff', '#7dff78', '#fff'], u = v => Math.round(v / (2 * z)) * 2 * z, V = Array.from({length: 46}, (_, i) => ({x: cx + (A() - .5) * (w + 40 * z), y: -(44 + A() * 90) * z, v: (150 + A() * 150) * z, i: 1.22 + A() * .3, c: COL[i % 5], t: (5 + Math.floor(A() * 3) * 2) * z})), T = '¡Power up!', f = `400 ${30 * z}px ${TIT.R}`;
  return {mx: 28 * z, ma: 46 * z, seg: 2.25, capa(g, s, fin) {
    g.imageSmoothingEnabled = false;
    if (s > 1.22) { const q = s - 1.22, c = fin || q > .8 ? '#ffe04a' : COL[Math.floor(q / .07) % 5]; marcoP(g, px, y, (q < .05 ? 150 : q < .1 ? 132 : 124) * z, c, 6);
      for (const [vx, i] of [[-120, 0], [-38, .05], [44, .1], [128, .15]]) { const k = q - i; if (k <= 0 || k > .86) continue; const X = px + vx * k * z, Y = y - 50 * z + (-330 * k + 520 * k * k) * z, e = 3 * z, gi = Math.floor(k / .06) % 4; g.save(); g.translate(u(X), 0); g.scale([1, .6, .2, .6][gi], 1); sprite(g, MONEDA, -4 * e, u(Y) - 4 * e, e, {1: '#0b0d22', 2: '#ffc928', 3: '#fff3a8', 4: '#c47f0a', 5: '#e09a12'}); g.restore(); }
      if (!fin) for (const p of V) { const k = s - p.i; if (k <= 0) continue; const Y = p.y + p.v * k + 110 * z * k * k; if (Y > h || s > 2.12 && (p.x / z | 0) % 2) continue; const X = u(p.x + Math.sin(k * 9 + p.x) * 7 * z), a = Math.floor(k / .08) % 2; g.fillStyle = '#0b0d22'; g.fillRect(X - 1.5 * z, u(Y) - 1.5 * z, p.t + 3 * z, p.t * (a ? .5 : 1) + 3 * z); g.fillStyle = p.c; g.fillRect(X, u(Y), p.t, p.t * (a ? .5 : 1)); }
      g.font = f; g.textAlign = 'left'; const an = g.measureText(T).width; [...T].forEach((c, i) => { const k = q - i * .028; if (k < 0 || c === ' ') return; const dy = [14, 6, -8, -4, 0][Math.min(4, Math.floor(k / .034))] * z, X = cx - an / 2 + g.measureText(T.slice(0, i)).width, col = fin || q > .8 ? '#ff5c86' : COL[(Math.floor(q / .07) + i) % 5]; g.fillStyle = '#0b0d22'; for (const [a, b] of [[-3, 0], [3, 0], [0, -3], [0, 3], [3, 3], [5, 5]]) g.fillText(c, X + a * z, -8 * z + dy + b * z); g.fillStyle = col; g.fillText(c, X, -8 * z + dy); }); }
  }};
}
return {nivel}; })();
/*» sonidos8.js */
$m.sonidos8 = (() => { // Los avisos del estilo Arcade, como los haría una máquina de 8 bits: dos ondas cuadradas, una triangular y ruido. Se arman aquí, sin grabaciones. Melodías propias.
/* una voz. f: tono, lista de notas que se van tocando (paso = segundos por nota) o [de, a] con liso = 1; w: ancho de la onda cuadrada (.125, .25, .5), 't' triangular o 'r' ruido; k: qué tan rápido se apaga; vib: [veces por segundo, cuánto] */
function voz(v, R, {a = 0, d, f, paso = .06, liso = 0, w = .5, g = 1, k = 0, vib, at = .002}) {
  const n = Math.round(d * R), i0 = Math.round(a * R); let fa = 0, reg = 0x4A35, rn = 1; f = [f].flat();
  for (let i = 0; i < n && i0 + i < v.length; i++) {
    const t = i / R, p = i / n, q = liso ? p * (f.length - 1) : Math.min(f.length - 1, t / paso | 0), j = q | 0; let h = liso ? f[j] + ((f[j + 1] ?? f[j]) - f[j]) * (Math.floor((q - j) * 24) / 24) : f[j];
    if (vib) h *= 1 + vib[1] * (Math.sin(t * vib[0] * 6.283) > 0 ? 1 : -1); if (!h) { fa = 0; continue; }
    fa += h / R; if (fa >= 1) { fa -= fa | 0; if (w === 'r') { const b = (reg ^ reg >> 1) & 1; reg = reg >> 1 | b << 14; rn = reg & 1 ? 1 : -1; } }
    const y = w === 'r' ? rn : w === 't' ? Math.round((fa < .5 ? 4 * fa - 1 : 3 - 4 * fa) * 7.5) / 7.5 : fa < w ? 1 : -1;
    /* la fuerza baja por escalones, como en esas máquinas */
    const e = Math.ceil((k ? Math.exp(-t * k) : 1) * 15) / 15; v[i0 + i] += y * g * e * Math.min(1, t / at) * Math.min(1, (d - t) / .012);
  }
}
const bum = (V, a, g = 1, d = .5, f = 5200) => { V({a, d, w: 'r', f: [f, f * .5, f * .2, f * .08], liso: 1, g, k: 5 / d * .9}); V({a, d: d * .6, w: 't', f: [150, 60, 38], liso: 1, g: g * 1.1, k: 6}); };
const paso = (V, a, g = 1) => { V({a, d: .11, w: 't', f: [190, 70, 45], liso: 1, g: g * 1.2, k: 10}); V({a, d: .05, w: 'r', f: 1800, g: g * .45, k: 30}); };
/* rugido de jefe: ruido grave a tirones y una onda que baja temblando */
const ruge = (V, a, d, f, g = 1) => { V({a, d, w: 'r', f: [f * 14, f * 22, f * 16, f * 7], liso: 1, g: g * .7, vib: [27, .35], k: 1.2}); V({a, d, w: .25, f: [f, f * 1.5, f * 1.25, f * .6], liso: 1, g: g * .5, vib: [21, .09], k: 1}); V({a, d, w: 't', f: [f * .5, f * .75, f * .6, f * .3], liso: 1, g: g * .8, k: .8}); };
/* [cuánto dura, cómo se hace] */
const SON8 = {
  // ya te alcanza: tres monedas, la última brilla
  ao: [.75, V => { V({d: .06, f: 784, g: .5}); V({a: .07, d: .06, f: 1174.7, g: .5}); V({a: .14, d: .55, f: 1568, w: .25, g: .6, k: 6}); V({a: .17, d: .5, f: 2349.3, w: .125, g: .3, k: 8}); }],
  // tus CS: golpe y punto
  ac: [.42, V => { V({d: .07, w: 'r', f: [6000, 1500], liso: 1, g: .7, k: 25}); V({d: .08, f: [620, 210], liso: 1, g: .5, k: 12}); V({a: .1, d: .3, f: [987.8, 1318.5, 1975.5], paso: .045, w: .25, g: .5, k: 8}); }],
  // dragón: dos aletazos y ruge
  dr: [1.35, V => { for (const a of [0, .2]) V({a, d: .15, w: 'r', f: [900, 3200, 700], liso: 1, g: .7, k: 7}); ruge(V, .42, .85, 130); }],
  // Dragón Anciano: tambor, fanfarria oscura y un rugido más largo
  an: [2.05, V => { bum(V, 0, .8, .45); V({a: .12, d: .6, f: [164.8, 196, 233.1, 329.6], paso: .15, w: .5, g: .4}); V({a: .12, d: .6, f: [82.4, 82.4, 116.5, 82.4], paso: .15, w: 't', g: .9}); ruge(V, .74, 1.25, 88, 1.1); }],
  // larvas: bichitos que corren
  la: [.95, V => { [1320, 1760, 1480, 1980, 1660, 2220, 1480, 1980].forEach((f, i) => V({a: i * .075, d: .05, f: [f, f * 1.35], liso: 1, w: .125, g: .5, k: 9})); V({a: .64, d: .28, f: [1200, 2100, 1500, 900], liso: 1, w: .25, g: .5, vib: [38, .08], k: 4}); for (let i = 0; i < 10; i++) V({a: i * .06, d: .02, w: 'r', f: 9000, g: .3, k: 60}); }],
  // Heraldo: pasos que aceleran y la embestida
  he: [1.55, V => { [0, .24, .43, .57, .67, .75].forEach((a, i) => paso(V, a, .7 + i * .07)); V({a: .3, d: .55, f: [90, 130, 300], liso: 1, w: .25, g: .35}); bum(V, .87, 1.3, .65); V({a: .87, d: .3, f: [420, 90], liso: 1, g: .45, k: 6}); }],
  // Barón: alarma de jefe final y rugido hondo
  ba: [2.1, V => { V({d: .72, f: [233.1, 329.6, 233.1, 329.6, 233.1, 329.6], paso: .12, w: .25, g: .5}); V({d: .72, f: [58.3, 82.4], paso: .36, w: 't', g: 1}); ruge(V, .74, 1.15, 66, 1.2); bum(V, 1.45, .7, .6, 3400); }],
  // punto de alma: sube como al ganar un poder
  as: [1.5, V => { const n = [220, 277.2, 329.6, 440, 554.4, 659.3, 880, 1108.7, 1318.5, 1760]; V({d: .75, f: n, paso: .072, w: .5, g: .45}); V({a: .036, d: .75, f: n.map(x => x * 1.5), paso: .072, w: .125, g: .25}); V({a: .76, d: .7, f: [1760, 2217.5, 2637, 2217.5], paso: .045, w: .25, g: .4, k: 3.5}); V({a: .76, d: .7, f: 220, w: 't', g: .8, k: 3}); }],
  // inhibidor o torre del nexo: se carga y encaja
  ai: [1.2, V => { V({d: .55, f: [110, 180, 340, 720], liso: 1, w: .25, g: .45, vib: [24, .05]}); V({d: .55, f: [55, 90, 170, 360], liso: 1, w: 't', g: .8}); bum(V, .57, .45, .2); V({a: .6, d: .16, f: 1244.5, g: .45, k: 5}); V({a: .74, d: .44, f: 932.3, g: .5, k: 5}); }],
  // centinelas: se clava y el radar hace pip, pip
  av: [.95, V => { V({d: .13, f: [1500, 320], liso: 1, w: .25, g: .5}); paso(V, .13, .7); V({a: .3, d: .2, f: 1174.7, w: .5, g: .45, k: 9}); V({a: .52, d: .4, f: 1174.7, w: .5, g: .32, k: 7}); V({a: .52, d: .4, f: 1762, w: .125, g: .18, k: 7}); }],
  // volver a base: el teletransporte
  ab: [1.25, V => { const n = []; for (let i = 0; i < 8; i++) for (const m of [1, 1.25, 1.5]) n.push(196 * Math.pow(2, i / 5) * m); V({d: .8, f: n, paso: .033, w: .25, g: .42}); V({d: .8, w: 'r', f: [700, 1800, 5200], liso: 1, g: .18}); V({a: .82, d: .4, f: 1046.5, g: .45, k: 6}); V({a: .82, d: .4, f: 523.3, w: 't', g: .8, k: 5}); }],
  // rival muy fuerte: sirena de peligro
  ar: [1.15, V => { for (const a of [0, .34, .68]) { V({a, d: .15, f: 698.5, w: .5, g: .5}); V({a: a + .15, d: .15, f: 493.9, w: .5, g: .5}); paso(V, a, .9); } V({a: .98, d: .14, f: 349.2, w: .25, g: .4, k: 8}); }]
};
const hace8 = (k, v, R) => SON8[k][1](q => voz(v, R, q));
return {SON8, hace8}; })();
/*» sonidos.js */
$m.sonidos = (() => { // Los sonidos de los avisos. Los de GRAB son grabaciones libres (CC0) mezcladas, en son/ (de dónde sale cada una: son/FUENTES.md). Si una no carga, suena la versión hecha aquí con ondas y ruido. Ninguno sale de LoL.
const {SON8, hace8} = $m.sonidos8;
const R = 32000, TAU = Math.PI * 2;
/* valor en el momento p (de 0 a 1) de una lista de puntos repartidos por igual */
const en = (l, p) => { if (!Array.isArray(l)) return l; const x = Math.min(.9999, Math.max(0, p)) * (l.length - 1), i = x | 0; return l[i] + (l[i + 1] - l[i]) * (x - i); };
/* ruido siempre igual para el mismo sonido */
const dado = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 2147483648 - 1; };
/* una capa: a empieza, d dura, g fuerza, o onda (seno, sierra o ruido), f tono, at subida en segundos, k qué tan rápido se apaga, forma: dibuja la fuerza,
   tem [veces por segundo, cuánto] tiembla, ron ronquido, fi [[tipo, tono, estrechez, fuerza]] filtros a la vez: b banda, l graves, h agudos, sat aprieta */
function capa(v, z, {a = 0, d, g = 1, o = 'seno', f = 440, at = .004, k = 0, forma, tem, ron = 0, fi, sat = 0}) {
  const n = Math.round(d * R), i0 = Math.round(a * R), m = fi ? fi.map(() => [0, 0]) : null; let fa = 0, rl = 0;
  for (let i = 0; i < n && i0 + i < v.length; i++) {
    const t = i / R, p = i / n, r = o === 'ruido' || ron ? z() : 0; if (ron) rl += (r - rl) * .004;
    const h = en(f, p) * (1 + (ron ? rl * ron * 4 : 0)); fa += h / R; if (fa > 1) fa -= fa | 0;
    let y = o === 'ruido' ? r : o === 'sierra' ? 2 * fa - 1 : Math.sin(TAU * fa);
    if (fi) { let s = 0; for (let j = 0; j < fi.length; j++) { const [q, c, e, w = 1] = fi[j], u = m[j], G = Math.tan(Math.PI * Math.min(.46, en(c, p) / R)), K = 1 / e, D = 1 / (1 + G * (G + K)), v3 = y - u[1], v1 = D * (u[0] + G * v3), v2 = u[1] + G * v1; u[0] = 2 * v1 - u[0]; u[1] = 2 * v2 - u[1]; s += w * (q === 'b' ? v1 * K : q === 'l' ? v2 : y - K * v1 - v2); } y = s; }
    if (sat) y = Math.tanh(y * sat); if (tem) y *= 1 - tem[1] * (.5 + .5 * Math.sin(TAU * tem[0] * t)); if (ron) y *= 1 + rl * ron * 12;
    v[i0 + i] += y * g * Math.min(1, t / at) * Math.min(1, (d - t) / .03) * (k ? Math.exp(-t * k) : 1) * (forma ? en(forma, p) : 1);
  }
}
/* metal chico: una moneda. Sus tonos no son notas, por eso suena a metal */
const moneda = (v, z, a, f, g = 1, k = 9) => { for (const [m, w, q] of [[1, 1, 1], [1.51, .7, 1.3], [2.13, .55, 1.8], [2.87, .3, 2.6]]) capa(v, z, {a, d: .55, f: f * m, g: g * w, k: k * q, at: .001}); capa(v, z, {a, d: .02, o: 'ruido', g: g * .9, k: 160, at: .0005, fi: [['h', 5000, .8]]}); };
const golpe = (v, z, a, f, g = 1, d = .4) => { capa(v, z, {a, d, f: [f * 2.6, f * 1.15, f, f * .9], g: g * .65, k: 7, at: .002}); capa(v, z, {a, d: .13, o: 'ruido', g: g * 1.5, k: 26, at: .001, fi: [['b', 420, 1.3, 1.3], ['b', 1150, 1.5, .55]]}); capa(v, z, {a, d: .14, f: [f * 7, f * 3.4, f * 3], g: g * .5, k: 24, at: .001}); };
const campana = (v, z, a, f, g = 1, d = .9, k = 4.5) => { for (const [m, w, q] of [[1, 1, 1], [2.01, .45, 1.6], [3.02, .2, 2.4], [5.4, .1, 4]]) capa(v, z, {a, d, f: f * m, g: g * w, k: k * q}); };
/* una garganta: cuerdas ásperas y aire, con la boca que se abre y se cierra */
const rugido = (v, z, a, d, f, boca, g = 1, forma = [0, .8, 1, .9, .6, 0]) => {
  const B = q => boca.map(x => x * q);
  capa(v, z, {a, d, o: 'sierra', f, g, ron: .7, forma, sat: 3, at: .03, tem: [31, .5], fi: [['b', B(1), 3.5, 2.6], ['b', B(2.3), 5, 1.9], ['b', B(4.2), 6, 1], ['l', 200, .8, .35]]});
  capa(v, z, {a, d, o: 'sierra', f: f.map(x => x * .507), g: g * .6, ron: 1.4, forma, sat: 2, at: .03, fi: [['b', B(.8), 2.5, 1.5]]});
  capa(v, z, {a, d, o: 'ruido', g: g * .3, forma, at: .04, tem: [27, .6], fi: [['b', B(1.6), 2.4, 1], ['b', B(4.4), 3, .5]]});
};
const aleteo = (v, z, a, g = 1) => capa(v, z, {a, d: .26, o: 'ruido', g, forma: [0, 1, .35, 0], at: .02, fi: [['b', [260, 680, 200], 2.2, 2], ['l', 230, .9, .8]]});
/* [cuánto dura, cómo se hace, cuánto eco] */
const SON = {
  // ya te alcanza: caen monedas en la bolsa y tintinea la última
  ao: [1.05, (v, z) => { moneda(v, z, 0, 2350, .7, 14); moneda(v, z, .085, 2790, .75, 13); moneda(v, z, .15, 2210, .6, 15); moneda(v, z, .235, 3130, 1, 6); capa(v, z, {a: .02, d: .22, o: 'ruido', g: .25, k: 14, fi: [['b', 1500, 1.2]]}); }, .1],
  // tus CS: espadazo al súbdito y su moneda
  ac: [.75, (v, z) => { capa(v, z, {d: .13, o: 'ruido', g: .55, forma: [0, .5, 1, .1], fi: [['b', [900, 3800, 1700], 1.6, 1.2]]}); golpe(v, z, .11, 140, 1.1, .2); capa(v, z, {a: .11, d: .06, o: 'ruido', g: .9, k: 45, fi: [['b', 1300, 1]]}); moneda(v, z, .21, 2640, .55, 10); }, .06],
  // dragón: dos aletazos y un rugido
  dr: [1.75, (v, z) => { aleteo(v, z, 0, 1.3); aleteo(v, z, .27, 1.5); rugido(v, z, .5, 1.2, [105, 150, 142, 118, 84], [330, 620, 700, 540, 300], 1); }, .3],
  // Dragón Anciano: retumba, ruge más grave y largo, y queda el fuego
  an: [2.05, (v, z) => { golpe(v, z, 0, 48, .9, .9); rugido(v, z, .16, 1.75, [70, 104, 110, 98, 80, 56], [260, 480, 610, 560, 420, 230], 1.1, [0, .7, 1, 1, .8, .4, 0]); capa(v, z, {a: .3, d: 1.7, o: 'ruido', g: .32, forma: [0, .5, 1, .8, .3, 0], fi: [['b', [500, 1100, 800, 500], .9, .9]]}); for (let i = 0; i < 26; i++) capa(v, z, {a: .7 + i * .049 + z() * .02, d: .02, o: 'ruido', g: .5 + z() * .3, k: 150, at: .0005, fi: [['b', 2600 + z() * 1300, 2, 2]]}); }, .35],
  // larvas: patitas que corren y chillidos de bicho
  la: [1.15, (v, z) => { for (let i = 0; i < 17; i++) capa(v, z, {a: .01 + i * .058 + z() * .011, d: .022, o: 'ruido', g: .75 + z() * .25, k: 130, at: .0006, fi: [['b', 2100 + z() * 700, 4, 2.4]]}); for (const [a, f, d, g] of [[.12, 1050, .17, .5], [.4, 1320, .15, .5], [.64, 1180, .36, .75]]) capa(v, z, {a, d, o: 'sierra', f: [f, f * 1.5, f * 1.25, f * .8], g, forma: [0, 1, .8, 0], tem: [62, .8], fi: [['b', [f * 1.6, f * 2.4, f * 1.5], 3, 1.5]]}); }, .12],
  // Heraldo: embiste. Pasos que aceleran y el choque contra la torre
  he: [1.7, (v, z) => { for (const [a, g] of [[0, .65], [.27, .75], [.49, .85], [.66, .95], [.79, 1]]) golpe(v, z, a, 66, g, .22); capa(v, z, {a: .3, d: .64, o: 'sierra', f: [58, 74, 120], g: .5, ron: 1, forma: [0, .4, 1, .3], sat: 2, fi: [['b', [240, 380, 760], 2, 1.4]]}); golpe(v, z, .94, 50, 1.9, .7); capa(v, z, {a: .94, d: .6, o: 'ruido', g: 1.3, k: 7, at: .001, fi: [['l', [3200, 900, 400], .8, 1]]}); for (let i = 0; i < 9; i++) capa(v, z, {a: 1.05 + i * .058 + z() * .02, d: .05, o: 'ruido', g: .6 - i * .05, k: 60, at: .001, fi: [['b', 700 + z() * 380, 3, 2]]}); }, .25],
  // Barón: tiembla el suelo, sale el gusano y escupe ácido
  ba: [2.1, (v, z) => { capa(v, z, {d: 1, o: 'ruido', g: 1.5, forma: [0, .6, 1, .3], tem: [13, .6], fi: [['l', [110, 220, 150], 1.2, 1.5]]}); rugido(v, z, .3, 1.35, [48, 62, 88, 80, 46], [190, 300, 470, 400, 200], 1.25); capa(v, z, {a: .5, d: 1, f: [310, 420, 350, 210], g: .28, forma: [0, 1, .7, 0], tem: [19, .7], ron: .8}); capa(v, z, {a: 1.35, d: .7, o: 'ruido', g: .6, forma: [0, 1, .5, .2, 0], fi: [['h', [3600, 5200, 4200], .8, .7]]}); }, .28],
  // punto de alma: un soplo que sube, voces y cristales
  as: [1.9, (v, z) => { capa(v, z, {d: .8, o: 'ruido', g: .55, forma: [0, .4, 1, 0], fi: [['b', [350, 900, 2600], 2.5, 1.5]]}); for (const [f, g] of [[220, .5], [277.2, .4], [329.6, .4], [440, .3]]) for (const q of [.996, 1.005]) capa(v, z, {a: .3, d: 1.5, o: 'sierra', f: f * q, g: g * .6, forma: [0, .7, 1, .7, 0], at: .1, fi: [['b', 700, 5, 1.4], ['b', 1150, 7, .9], ['b', 2700, 8, .3]]}); [1318.5, 1760, 2217.5, 2637].forEach((f, i) => campana(v, z, .62 + i * .1, f, .22, .9, 4)); }, .4],
  // inhibidor o torre del nexo: el cristal se carga, encaja y brilla
  ai: [1.45, (v, z) => { for (const [m, g] of [[1, .8], [1.5, .45], [2.01, .35]]) capa(v, z, {d: .8, o: 'sierra', f: [92 * m, 130 * m, 330 * m], g: g * .6, forma: [.05, .4, 1, .7], tem: [23, .4], fi: [['l', [300, 900, 3200], 1.6, 1]]}); golpe(v, z, .8, 95, 1.2, .3); capa(v, z, {a: .8, d: .05, o: 'ruido', g: .9, k: 60, at: .0005, fi: [['b', 2300, 2, 1.6]]}); campana(v, z, .81, 1244.5, .5, .62, 5); campana(v, z, .81, 1864.7, .3, .62, 6); }, .22],
  // centinelas: se clava en el suelo y se enciende el ojo
  av: [1.15, (v, z) => { capa(v, z, {d: .16, o: 'ruido', g: .5, forma: [0, .4, 1, 0], fi: [['b', [700, 1500, 2600], 1.8, 1]]}); golpe(v, z, .15, 118, 1.2, .2); capa(v, z, {a: .15, d: .05, f: 610, g: .6, k: 50}); capa(v, z, {a: .3, d: .8, f: [590, 1174.7, 1174.7, 1174.7, 1174.7, 1174.7], g: .5, k: 3.6, at: .02, tem: [9, .5]}); capa(v, z, {a: .34, d: .75, f: 1762, g: .22, k: 4, at: .02, tem: [9, .5]}); }, .28],
  // volver a base: el remolino que sube, y llegas
  ab: [1.7, (v, z) => { capa(v, z, {d: 1.2, o: 'ruido', g: .8, forma: [0, .35, .7, 1, 0], tem: [7, .55], fi: [['b', [420, 760, 1500, 3400], 4, 1.8]]}); [392, 523.3, 659.3, 784, 1046.5].forEach((f, i) => capa(v, z, {a: .12 + i * .2, d: .5, f: [f, f * 1.015, f], g: .2 + i * .035, k: 4, at: .04})); golpe(v, z, 1.16, 110, .4, .25); campana(v, z, 1.16, 1046.5, .45, .54, 6); capa(v, z, {a: 1.16, d: .35, o: 'ruido', g: .5, k: 11, fi: [['b', [4200, 1500], 1, 1]]}); }, .25],
  // rival muy fuerte: dos tambores de guerra y una espada que se desenvaina
  ar: [1.5, (v, z) => { golpe(v, z, 0, 74, 1.4, .34); golpe(v, z, .27, 74, 1.6, .5); capa(v, z, {a: .5, d: .3, o: 'ruido', g: .8, forma: [0, .5, 1, .5], fi: [['b', [2600, 4300, 7800], 5, 2]]}); for (const [f, g, k] of [[2093, .3, 5], [3170, .42, 5], [4710, .34, 6], [6330, .24, 7], [8240, .14, 9]]) capa(v, z, {a: .72, d: .74, f: [f * .985, f, f], g, k, at: .012, tem: [11, .25]}); }, .2],
  // subir de nivel: sube y destella
  n: [1.15, (v, z) => { [523.3, 659.3, 784].forEach((f, i) => { campana(v, z, i * .085, f, .5, .35, 8); capa(v, z, {a: i * .085, d: .3, o: 'sierra', f, g: .16, k: 7, fi: [['l', 2600, .8]]}); }); for (const f of [1046.5, 1318.5, 1568]) campana(v, z, .27, f, .34, .85, 4.5); capa(v, z, {a: .2, d: .5, o: 'ruido', g: .22, forma: [0, 1, .4, 0], fi: [['h', [4000, 8000], .8, 1]]}); }, .25]};
/* un cuarto con algo de eco, para que no suene seco */
function eco(v, w) {
  const s = new Float32Array(v.length); for (const [d, g] of [[1187, .74], [1423, .72], [1777, .69]]) { const c = new Float32Array(d); let p = 0, lp = 0; for (let i = 0; i < v.length; i++) { const y = c[p]; lp += (y - lp) * .45; c[p] = v[i] + lp * g; if (++p === d) p = 0; s[i] += y / 3; } }
  for (let i = 0; i < v.length; i++) v[i] += s[i] * w;
}
/* todos igual de fuertes al oído: se mide el tramo más fuerte sin contar los graves, que casi no se oyen en parlantes chicos */
function fuerza(v) { const L = R * .15 | 0, q = new Float32Array(v.length); let x = 0, y = 0, s = 0, m = 0; for (let i = 0; i < v.length; i++) { y = .955 * (y + v[i] - x); x = v[i]; q[i] = (y * y) + v[i] * v[i] * .08; s += q[i]; if (i >= L) s -= q[i - L]; if (s > m) m = s; } return Math.sqrt(m / L) || .001; }
/* subir de nivel tiene uno por estilo, y otro más grande para la R (n + estilo + r). Si no cargan, suena el de siempre */
const NIV = [...'CABTR'].flatMap(e => ['n' + e, 'n' + e + 'r']); for (const k of NIV) SON[k] = SON.n;
/* los avisos del estilo Arcade: el mismo aviso con R al final */
for (const k in SON8) SON[k + 'R'] = [SON8[k][0], v => hace8(k, v, R), 0];
const BASE = 'ao ar dr an la he ba as ai av ab ac n'.split(' '), GRAB = [...BASE, ...NIV], VER = 1, hechos = new Map(), cintas = new Map();
/* una grabación, lista en muestras. Si falla se intenta otra vez la próxima */
const cinta = k => { if (!GRAB.includes(k) || typeof OfflineAudioContext === 'undefined') return Promise.resolve(null); if (!cintas.has(k)) cintas.set(k, fetch(new URL(`../son/${k}.mp3?v=${VER}`, import.meta.url)).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => new OfflineAudioContext(1, 1, R).decodeAudioData(b)).then(a => a.getChannelData(0).slice(0, R * 2.3)).catch(() => { cintas.delete(k); return null; })); return cintas.get(k); };
/* las trae antes de que hagan falta, para que el aviso y su sonido salgan juntos. mas: los de subir de nivel del estilo que se usa */
const prepara = (mas = []) => Promise.all([...BASE, ...mas].map(cinta));
/* k: qué sonido; vol: 1 bajo, 2 medio, 3 alto; bajo: la mitad de fuerte, para el primer aviso. Devuelve una promesa con un WAV en base64; cada uno se arma una sola vez */
async function sonido(k, vol = 2, bajo = 0) {
  if (!SON[k]) k = 'n'; const id = k + vol + (bajo ? 'b' : ''); if (hechos.has(id)) return hechos.get(id);
  const c = await cinta(k), [d, arma, w] = SON[k], n = c ? c.length : Math.round(R * (d + .1)), v = c ? c.slice() : new Float32Array(n), b = new DataView(new ArrayBuffer(44 + n * 2)), s = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt()));
  if (!c) { arma(v, dado([...k].reduce((a, c) => a * 31 + c.charCodeAt() | 0, 7))); eco(v, w); } const g = [0, .034, .066, .125][vol] * (bajo ? .55 : 1) / fuerza(v), fin = .12 * R;
  s(0, 'RIFF'); b.setUint32(4, 36 + n * 2, true); s(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, R, true); b.setUint32(28, R * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); s(36, 'data'); b.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) b.setInt16(44 + i * 2, Math.tanh(v[i] * g / .9) * .9 * Math.min(1, (n - i) / fin) * 32767, true);
  const u = new Uint8Array(b.buffer); let t = ''; for (let i = 0; i < u.length; i += 8192) t += String.fromCharCode(...u.subarray(i, i + 8192)); t = btoa(t); if (c || !GRAB.includes(k)) hechos.set(id, t); return t;
}
return {prepara, sonido}; })();
/*» laminas.js */
$m.laminas = (() => { // Lo que se dibuja suelto encima del juego: los avisos cortos, la tarjeta de CS y los puntos de visión. El de subir de nivel está en niveles.js.
// Aquí se dibuja cada cuadro y la app solo los va mostrando: así la animación no le cuesta nada al juego, y el diseño se cambia desde la página.
const {CLARA, GEMA, LETRA, MONEDA, NEG, NEG2, ORO, azar, brocha, caja, cuadros, estrella, flor, fondo, foto, gema, gotas, hexa, inclinado, letra, letras, lineal, medir, mezcla, mide, mojada, oroR, pieza, pildora, pon, rebota, rombo, ruido, sale, sprite, suave, tramo} = $m.lienzo;

const TXT = 15.5, propia = u => new URL('../' + u, import.meta.url).href;
/* ---------- avisos ----------
   Cada estilo arma su pieza: w y h con su margen, al alto del cuerpo, y pinta(g, v) con v de 0 (entra) a 1 (quieto). ico = {u, x}: imagen y, si viene de una tira, qué cuadro es */
const PIEZA = {
  /* Constelación: un trazo dorado dibuja el borde, la gema se enciende y pasa un destello */
  async C({t, s, ico, z, fa}) {
    const f1 = 21 * z, f2 = TXT * z, m = Math.max(medir(`700 ${f1}px ${LETRA}`, t), medir(`500 ${f2}px ${LETRA}`, s)), al = 66 * z, izq = 88 * z, an = izq + m + 32 * z, ma = 16 * z, w = an + ma * 2, h = al + ma * 2, {im, tira} = await pieza(ico), fo = fondo(an, al, (x, y) => mezcla([74, 54, 168], [13, 10, 50], Math.hypot(x * .95, y * .55) * 1.15)), largo = 2 * (an - al) + Math.PI * al;
    return {w, h, al, seg: .55, pinta(g, v) {
      const a = tramo(v, .1, .5), e = .86 + .14 * rebota(tramo(v, 0, .55)); g.translate(w / 2, h / 2); g.scale(e, e); g.translate(-w / 2, -h / 2);
      g.save(); g.globalAlpha = a * fa; g.shadowColor = 'rgba(150,112,255,.8)'; g.shadowBlur = 15 * z; g.fillStyle = '#1f1758'; pildora(g, ma, ma, an, al); if (fa === 1) g.fill(); g.restore(); g.save(); g.globalAlpha = a * fa; pildora(g, ma, ma, an, al); g.clip(); g.drawImage(fo, ma, ma); g.restore();
      g.save(); const b = sale(tramo(v, 0, .7)); if (b < 1) { g.shadowColor = ORO; g.shadowBlur = 9 * z; g.setLineDash([largo * b, largo]); } g.strokeStyle = b < 1 ? CLARA : ORO; g.lineWidth = 1.6 * z; pildora(g, ma, ma, an, al); g.stroke(); g.restore();
      const r = 36 * z * rebota(tramo(v, .2, .7)), x = ma + 44 * z, y = h / 2; if (r > 0) { if (tira) { g.save(); g.fillStyle = ORO; g.shadowColor = ORO; g.shadowBlur = 12 * z; rombo(g, x, y, r); g.fill(); g.restore(); g.fillStyle = '#1b1452'; rombo(g, x, y, r * .91); g.fill(); g.drawImage(im, x - r / 2, y - r / 2, r, r); } else gema(g, im, x, y, r); }
      g.globalAlpha = tramo(v, .35, .75); g.textAlign = 'left'; g.fillStyle = CLARA; g.font = `700 ${f1}px ${LETRA}`; pon(g, fa, z, t, ma + izq, ma + 29 * z); g.fillStyle = '#f7f3ff'; g.font = `500 ${f2}px ${LETRA}`; pon(g, fa, z, s, ma + izq, ma + 50 * z);
      const d = tramo(v, .45, 1); if (d > 0 && d < 1) { g.globalAlpha = Math.sin(d * Math.PI); g.fillStyle = '#fff'; g.shadowColor = ORO; g.shadowBlur = 8 * z; estrella(g, ma + al / 2 + (an - al) * d, ma, 8 * z); }
    }};
  },
  /* Hextech: las dos mitades del marco llegan de los lados y encajan */
  async A({t, s, ico, z, fa}) {
    const f1 = 23 * z, m = Math.max(mide('A', 700, f1, 1, t), mide('A', 600, TXT * z, 0, s)), al = 68 * z, izq = 86 * z, an = izq + m + 28 * z, ma = 12 * z, sep = 40 * z, w = an + (ma + sep) * 2, h = al + ma * 2, {im, tira} = await pieza(ico), x0 = ma + sep, y0 = ma, cx = x0 + izq * .5 + 1 * z, cy = y0 + al / 2;
    const cuerpo = g => { placaA(g, x0, y0, an, al, z, fa); hexa(g, cx, cy, 30 * z); g.fillStyle = oroR(g, cx, cy, 30 * z); g.fill(); hexa(g, cx, cy, 26.5 * z); g.fillStyle = '#062b2e'; g.fill(); if (im) { g.save(); hexa(g, cx, cy, 26.5 * z); g.clip(); const r = (tira ? 17 : 27) * z; g.drawImage(im, cx - r, cy - r, r * 2, r * 2); g.restore(); } g.textAlign = 'left'; letra(g, 'A', 700, f1, 1); g.fillStyle = '#fff0c8'; pon(g, fa, z, t, x0 + izq, y0 + 31 * z); letra(g, 'A', 600, TXT * z, 0); g.fillStyle = '#e8efe9'; pon(g, fa, z, s, x0 + izq, y0 + 52 * z); };
    return {w, h, al, seg: .5, pinta(g, v) {
      const c = tramo(v, 0, .5), d = sep * (1 - c * c), md = w / 2; if (d > 0) { g.globalAlpha = Math.min(1, c * 3); for (const i of [-1, 1]) { g.save(); g.translate(i * d, 0); g.beginPath(); g.rect(i < 0 ? 0 : md, 0, md, h); g.clip(); cuerpo(g); g.restore(); } } else { const k = v < .62 ? 1.5 * z : 0; g.translate(0, k); cuerpo(g); }
      const l = tramo(v, .5, 1); if (l > 0 && l < 1) { g.globalAlpha = 1 - l; g.save(); g.shadowColor = '#35d8d0'; g.shadowBlur = 12 * z; g.fillStyle = '#c9fffb'; const r = (3 + 9 * sale(l)) * z; for (const y of [y0, y0 + al]) { rombo(g, md - sale(l) * an * .42, y, r * .6); g.fill(); rombo(g, md + sale(l) * an * .42, y, r * .6); g.fill(); rombo(g, md, y, r); g.fill(); } g.restore(); }
    }};
  },
  /* Competitivo: entra el bloque amarillo, tira de la franja negra y cierra con su línea */
  async B({t, s, ico, z, fa}) {
    const f1 = 28 * z, m = Math.max(mide('B', 700, f1, 1, t), mide('B', 600, TXT * z, 0, s)), al = 66 * z, izq = 104 * z, an = izq + m + 36 * z, ma = 6 * z, w = an + ma * 2, h = al + ma * 2, {im, tira} = await pieza(ico), d = 18 * z, y = ma;
    return {w, h, al, seg: .45, pinta(g, v) {
      const q = sale(tramo(v, .12, .7)), bl = sale(tramo(v, 0, .35)), x0 = ma - (1 - bl) * 100 * z;
      g.save(); inclinado(g, ma, y, an, al, d); g.clip(); g.beginPath(); g.rect(0, 0, ma + an * q, h); g.clip(); g.globalAlpha = fa; g.fillStyle = '#0a0c10'; g.fillRect(0, 0, w, h); g.globalAlpha = 1; g.translate((1 - q) * -26 * z, 0); g.textAlign = 'left'; letra(g, 'B', 700, f1, 1); g.fillStyle = '#fff'; pon(g, fa, z, t, ma + izq, y + 30 * z); letra(g, 'B', 600, TXT * z, 0); g.fillStyle = '#d5dae2'; pon(g, fa, z, s, ma + izq, y + 51 * z); g.restore();
      g.save(); inclinado(g, ma, y, an, al, d); g.clip(); g.fillStyle = '#ffe14d'; g.fillRect(ma, y + al - 4 * z, an * sale(tramo(v, .45, 1)), 4 * z); g.fillStyle = tira ? '#1f5bff' : '#ffe14d'; inclinado(g, x0, y, 92 * z, al, d); g.fill(); if (im) { const r = 46 * z * (1 + .35 * (1 - sale(tramo(v, .2, .7)))); g.drawImage(im, x0 + 46 * z - r / 2, y + al / 2 - r / 2, r, r); } const o = tramo(v, .4, 1); if (o > 0 && o < 1) { g.fillStyle = 'rgba(255,255,255,.4)'; inclinado(g, ma + an * 1.25 * o - 40 * z, y, 34 * z, al, d); g.fill(); } g.restore();
    }};
  },
  /* Tinta: un brochazo cruza el papel, cae el sello rojo y asoma la rama */
  async T({t, s, ico, z, fa}) {
    const f1 = 24 * z, m = Math.max(mide('T', 800, f1, 1, t), mide('T', 600, TXT * z, 0, s)), al = 72 * z, izq = 92 * z, an = izq + m + 104 * z, ma = 10 * z, w = an + ma * 2, h = al + ma * 2, {im, tira} = await pieza(ico), ra = await foto(propia('img/tinta/cerezo.webp')), RU = ruido(61), hb = al + 14 * z, sx = ma + 47 * z, sy = h / 2, A = azar(17);
    const br = mojada(w, h, (x, y) => { const u = (x - ma * .4) / (w - ma * .8), q = (y - h / 2 - 2 * z * Math.sin(u * 4)) / hb + .5, a = brocha(RU, u, q, 26, -.2, .5, .11, 7 * w / (420 * z), .02); return [a * .96, u * .92 + RU(q * 30, 8.5) * .08, RU(q * 28, u * 4) > .66 ? NEG2 : NEG]; }), BO = Array.from({length: 26}, (_, i) => { const l = i / 26 * 4, k = l % 1 * 2 - 1, r = 1 + (A() - .5) * .1; return [[k, -1], [1, k], [-k, 1], [-1, -k]][l | 0].map(q => q * r); });
    return {w, h, al, seg: .65, pinta(g, v) {
      g.save(); g.globalAlpha = fa; br(g, sale(tramo(v, 0, .55)) * .5 + tramo(v, 0, .55) * .5); g.restore();
      const c = tramo(v, .42, .62); if (c > 0) { const e = (1 + (1 - c) ** 2 * .9) * (v > .62 && v < .74 ? .95 : 1), r = 29 * z; g.save(); g.globalAlpha = Math.min(1, c * 2); g.translate(sx, sy); g.rotate(-.06); g.scale(e, e); const q = g.createLinearGradient(-r, -r, r, r); q.addColorStop(0, '#e2492e'); q.addColorStop(1, '#bd2c17'); g.fillStyle = q; g.beginPath(); BO.forEach(([x, y]) => g.lineTo(x * r, y * r)); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,232,214,.55)'; g.lineWidth = 1.2 * z; g.strokeRect(-r + 4 * z, -r + 4 * z, r * 2 - 8 * z, r * 2 - 8 * z); if (im) { const k = (tira ? 17 : 21) * z; g.drawImage(im, -k, -k, k * 2, k * 2); } g.restore(); if (v > .6 && v < 1) gotas(g, sx, sy, 34 * z, 6, 27, '#d83c22', tramo(v, .6, .9), 6.28); }
      const x = tramo(v, .2, .62); if (x > 0) { g.save(); g.beginPath(); g.rect(0, 0, ma + izq + (m + 8 * z) * suave(x), h); g.clip(); g.textAlign = 'left'; letra(g, 'T', 800, f1, 1); g.fillStyle = '#fbeed2'; pon(g, fa, z, t, ma + izq, ma + 33 * z); letra(g, 'T', 600, TXT * z, 0); g.fillStyle = '#efe5d0'; pon(g, fa, z, s, ma + izq, ma + 55 * z); g.restore(); }
      const f = tramo(v, .5, 1); if (f > 0 && ra) { const aw = 112 * z, ah = aw * ra.height / ra.width; g.save(); g.beginPath(); g.rect(w - aw * suave(f), 0, aw, h); g.clip(); g.drawImage(ra, w - aw, 1 * z, aw, ah); g.restore(); }
    }};
  },
  /* Arcade: la caja se abre a saltos y el título se escribe letra por letra */
  async R({t, s, ico, z, fa}) {
    const f1 = Math.max(13, Math.min(18, 430 / t.length)) * z, m = Math.max(mide('R', 400, f1, 1, t), mide('R', 600, TXT * z, 0, s)), al = 72 * z, izq = 84 * z, an = izq + m + 26 * z, ma = 6 * z, w = an + ma * 2, h = al + ma * 2, {im, tira} = await pieza(ico), u = Math.max(2, Math.round(3 * z)), x = ma + 18 * z, r = 50 * z, y = ma + (al - r) / 2;
    return {w, h, al, seg: .6, pinta(g, v) {
      const fin = v === 1, i = fin ? 9 : Math.floor(v * 18), a = [[.5, .08], [1, .08], [1, .4], [1, 1.06]][i] || [1, 1], cw = an * a[0], ch = al * Math.min(1, a[1]), luz = i < 4, bo = luz || i === 5 ? '#fff' : '#ffe04a';
      g.save(); g.globalAlpha = luz ? 1 : fa; g.fillStyle = luz ? '#3a4390' : '#141838'; const X = ma + (an - cw) / 2, Y = ma + (al - ch) / 2; if (ch > 6 * u) caja(g, X + u, Y + u, cw - 2 * u, ch - 2 * u, u, g.fillStyle); g.restore(); if (ch > 6 * u) bordeR(g, X, Y, cw, ch, u, bo); else { g.fillStyle = '#fff'; g.fillRect(X, Y, cw, ch); } if (i < 4) return;
      g.fillStyle = 'rgba(255,255,255,.045)'; for (let k = 0; k < 8; k++) g.fillRect(ma + 2 * u, ma + 8 * z + k * 8 * z, an - 4 * u, 2 * z);
      const q = i === 4 ? 1.3 : i === 5 ? .9 : 1; g.imageSmoothingEnabled = !(i < 6); g.fillStyle = '#ff4f7b'; const e = r * q / 2, X2 = x + r / 2, Y2 = y + r / 2; g.fillRect(X2 - e, Y2 - e, e * 2, e * 2); g.fillStyle = '#0b0d22'; g.fillRect(X2 - e + u, Y2 - e + u, e * 2 - 2 * u, e * 2 - 2 * u); if (im) { const k = (tira ? .33 : .5) * r * q - (tira ? 0 : u); g.drawImage(im, X2 - k, Y2 - k, k * 2, k * 2); } g.imageSmoothingEnabled = true;
      const n = fin ? t.length : Math.ceil(t.length * tramo(v, .25, .8)), T = t.slice(0, n); g.textAlign = 'left'; letra(g, 'R', 400, f1, 1); g.fillStyle = '#0b0d22'; g.fillText(T, ma + izq + 2.5 * z, ma + 34.5 * z); g.fillStyle = '#ffe04a'; pon(g, fa, z, T, ma + izq, ma + 32 * z); if (!fin && n < t.length) { g.fillStyle = '#fff'; g.fillRect(ma + izq + g.measureText(T).width + 2 * z, ma + 32 * z - f1 * .875, f1 * .75, f1 * .875); } if (v > .55) { letra(g, 'R', 600, TXT * z, 0); g.fillStyle = '#fff'; pon(g, fa, z, s, ma + izq, ma + 55 * z); }
    }};
  }
};
/* placa de Hextech: brillo turquesa arriba y marco de oro grueso */
function placaA(g, x, y, w, h, z, fa) {
  g.save(); g.globalAlpha *= fa; g.fillStyle = lineal(g, 0, y, 0, y + h, '#0c3335', '#031011'); g.fillRect(x, y, w, h); g.beginPath(); g.rect(x, y, w, h); g.clip(); const q = g.createRadialGradient(x + w * .2, y, 0, x + w * .2, y, w * .55); q.addColorStop(0, 'rgba(38,170,170,.6)'); q.addColorStop(1, 'rgba(38,170,170,0)'); g.fillStyle = q; g.fillRect(x, y, w, h); g.restore();
  g.lineWidth = 5 * z; g.strokeStyle = '#1a1005'; g.strokeRect(x, y, w, h); const o = g.createLinearGradient(x, y, x + w, y + h); [[0, '#fff0bf'], [.25, '#8a6428'], [.5, '#e8c877'], [.72, '#6e4c1c'], [1, '#f3dc9d']].forEach(([a, c]) => o.addColorStop(a, c)); g.lineWidth = 3 * z; g.strokeStyle = o; g.strokeRect(x, y, w, h); g.fillStyle = '#c9fffb'; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { rombo(g, x + i * w, y + j * h, 4.5 * z); g.fill(); }
}
/* borde de píxeles, con las esquinas en escalera */
function bordeR(g, x, y, w, h, u, col) { g.fillStyle = col; for (const [a, b, c, d] of [[2, 0, -4, 0], [2, -1, -4, 1]]) g.fillRect(x + a * u, b ? y + h - u : y, w + c * u, u); g.fillRect(x, y + 2 * u, u, h - 4 * u); g.fillRect(x + w - u, y + 2 * u, u, h - 4 * u); for (const X of [x + u, x + w - 2 * u]) for (const Y of [y + u, y + h - 2 * u]) g.fillRect(X, Y, u, u); }

/* l: uno o dos avisos, cada uno en su puesto (null si ese puesto está vacío). Solo los que traen nuevo entran con animación, y los que traen sale se desvanecen. c: centro del primero; el segundo va debajo, o encima si abajo es true */
async function aviso({l, c, z, anima, e = 'C', fa = 1, abajo = false}) {
  await letras(e); const P = await Promise.all(l.map(a => a && (PIEZA[e] || PIEZA.C)({...a, z, fa}))), hay = P.filter(Boolean), paso = (hay[0].al + 9 * z) * (abajo ? -1 : 1), R = P.map((p, i) => p && {p, n: l[i].nuevo, f: l[i].sale, x: -p.w / 2, y: i * paso - p.h / 2}), Q = R.filter(Boolean);
  const x0 = Math.min(...Q.map(q => q.x)), y0 = Math.min(...Q.map(q => q.y)), w = Math.max(...Q.map(q => q.x + q.p.w)) - x0, h = Math.max(...Q.map(q => q.y + q.p.h)) - y0, seg = Math.max(...Q.map(q => q.n ? q.p.seg : q.f ? .2 : 0));
  const f = await cuadros(w, h, seg, anima && seg > 0, (g, v) => { for (const q of Q) { g.save(); g.translate(q.x - x0, q.y - y0); if (q.f) { if (!q.c) { q.c = new OffscreenCanvas(Math.ceil(q.p.w), Math.ceil(q.p.h)); q.p.pinta(q.c.getContext('2d'), 1); } g.globalAlpha = Math.max(0, 1 - v * seg / .2); g.drawImage(q.c, 0, 0); } else q.p.pinta(g, q.n ? Math.min(1, v * seg / q.p.seg) : 1); g.restore(); } });
  return {x: Math.round(c[0] + x0), y: Math.round(c[1] + y0), ms: f.ms, q: f};
}

/* ---------- tarjeta de CS ---------- d = {m, v, n, k, w}: lo tuyo, la meta, cuántos llevas, bien o mal, y cuánto de la meta */
const TJ = {
  C: {f: [27, 16], x: 22, fin: 22, y: [30, 34], b: '#5fe6c0', m: '#ff9db0', t2: ORO, t3: '#b9b4e2'}, A: {f: [30, 18], x: 17, fin: 19, y: [32, 36], b: '#4fd6a8', m: '#ff8a80', t2: '#f3dd9c', t3: '#b3c6c1'}, B: {f: [36, 21], x: 21, fin: 16, y: [32, 36], b: '#2be08d', m: '#ff7684', t2: '#fff', t3: '#bcc2cc'},
  T: {f: [29, 18], x: 24, fin: 30, y: [32, 36], b: '#a9dc94', m: '#ff9c86', t2: '#f0c07c', t3: '#c9c6b8'}, R: {f: [23, 13], x: 18, fin: 18, y: [32, 37], b: '#6dff6a', m: '#ff6f92', t2: '#ffe04a', t3: '#b9c0ee'}};
async function tarjeta({d, c, z, e = 'C', fa = 1}) {
  await letras(e); const q = TJ[e] || TJ.C, Cc = !TJ[e] || e === 'C', T = e === 'T', R = e === 'R', h = (R ? 56 : T ? 58 : 50) * z, dy = (R ? 2 : T ? 3 : 0) * z, F = (g, i) => { if (Cc) g.font = `${i < 2 ? 700 : 600} ${(i < 2 ? q.f[i] : 12.5) * z}px ${LETRA}`; else letra(g, e, i > 1 ? 600 : T ? 800 : R ? 400 : 700, (i < 2 ? q.f[i] : 12.5) * z, i < 2); }, g0 = new OffscreenCanvas(1, 1).getContext('2d'), an = (i, t) => { F(g0, i); return g0.measureText(t).width; };
  const a1 = an(0, d.m), t2 = d.v ? '/ ' + d.v : '', a2 = t2 ? an(1, t2) : 0, a3 = Math.max(an(2, d.t || 'CS/min'), an(2, d.n)), x1 = q.x * z, x2 = x1 + a1 + 6 * z, x3 = x2 + a2 + (t2 ? 12 : 4) * z, w = x3 + a3 + q.fin * z, col = {b: q.b, m: q.m, n: '#ffd58a'}[d.k] || '#fff', ma = (Cc || T ? 9 : 4) * z, u = Math.max(2, Math.round(2.6 * z));
  const fo = Cc && fondo(w, h, (x, y) => mezcla([84, 62, 184], [13, 10, 50], Math.hypot(x * .95, y * .5) * 1.15, 245)), RU = T && ruido(47), br = T && mojada(w + ma * 2, h + ma * 2, (x, y) => { const U = x / (w + ma * 2), V = (y - ma - h / 2) / (h + 10 * z) + .5; return [brocha(RU, U, V, 20, -.2, .42, .1, 5, .03) * .96, 0, RU(V * 24, U * 4) > .66 ? NEG2 : NEG]; }), RB = T && ruido(13), bw = w - x1 - q.fin * z, pb = T && mojada(bw, 9 * z, (x, y) => [brocha(RB, x / bw, y / (9 * z), 6, -.2, .3, .06, 9, .02), 0, [255, 255, 255]]);
  const l = await cuadros(w + ma * 2, h + ma * 2, 0, false, g => {
    if (T) { g.save(); g.globalAlpha = fa; br(g, 1); g.restore(); } g.translate(ma, ma);
    if (Cc) { g.save(); g.globalAlpha = fa; if (fa === 1) { g.save(); g.shadowColor = 'rgba(150,112,255,.75)'; g.shadowBlur = 8 * z; g.fillStyle = '#1f1758'; pildora(g, 0, 0, w, h); g.fill(); g.restore(); } pildora(g, 0, 0, w, h); g.clip(); g.drawImage(fo, 0, 0); g.restore(); pildora(g, 0, 0, w, h); g.strokeStyle = ORO; g.lineWidth = 1.5 * z; g.stroke(); }
    else if (e === 'A') placaA(g, 0, 0, w, h, z * .85, fa); else if (e === 'B') { g.save(); g.globalAlpha = fa; g.fillStyle = '#0a0c10'; g.fillRect(0, 0, w, h); g.restore(); g.fillStyle = col; g.fillRect(0, 0, 7 * z, h); }
    else if (R) { g.save(); g.globalAlpha = fa; caja(g, u, u, w - 2 * u, h - 2 * u, u, '#141838'); g.restore(); bordeR(g, 0, 0, w, h, u, col === '#fff' ? '#ffe04a' : col); }
    if (d.v) { const p = Math.max(0, Math.min(1, d.w)), by = h - (R ? 14 : T ? 14 : 9) * z, bh = (R ? 6 : T ? 9 : 3) * z, b0 = {C: '#38306e', A: '#020a0a', B: '#3d434c', T: '#39474a', R: '#2b3160'}[e] || '#38306e';
      if (T) { const cp = new OffscreenCanvas(Math.ceil(bw), Math.ceil(bh)), k = cp.getContext('2d'); pb(k, 1); k.globalCompositeOperation = 'source-in'; k.fillStyle = b0; k.fillRect(0, 0, bw, bh); k.globalCompositeOperation = 'source-atop'; k.fillStyle = col; k.fillRect(0, 0, bw * p, bh); g.drawImage(cp, x1, by); }
      else if (R) { const n = 14, s = bw / n; for (let i = 0; i < n; i++) { g.fillStyle = i < Math.round(p * n) ? col : b0; g.fillRect(x1 + i * s, by, s - 2 * z, bh); } }
      else { g.fillStyle = b0; g.fillRect(x1, by, bw, bh); g.fillStyle = col; g.fillRect(x1, by, bw * p, bh); if (Cc) { g.fillStyle = '#fff'; rombo(g, x1 + bw * p, by + 1.5 * z, 4 * z); g.fill(); } } }
    const y = q.y[d.v ? 0 : 1] * z + dy; F(g, 0); if (R) { g.fillStyle = '#0b0d22'; g.fillText(d.m, x1 + 2.5 * z, y + 2.5 * z); } g.fillStyle = col; pon(g, fa, z, d.m, x1, y); if (t2) { F(g, 1); g.fillStyle = q.t2; pon(g, fa, z, t2, x2, y); } F(g, 2); g.fillStyle = q.t3; pon(g, fa, z, d.t || 'CS/min', x3, y - 13 * z); g.fillStyle = '#fff'; pon(g, fa, z, d.n, x3, y + 2 * z);
  });
  return {x: Math.round(c[0] - w / 2 - ma), y: Math.round(c[1] - h / 2 - ma), ms: 0, q: l};
}

/* ---------- los puntos para centinelas sobre el minimapa, que mide s y empieza en x, y ----------
   Cada estilo tiene su marca. Grande: Luxfeérica. Chica: buen punto de control */
async function vision({l, x, y, s, e = 'C'}) {
  const u = s / 100, q = await cuadros(s, s, 0, false, g => { g.lineJoin = 'round'; for (const p of l) { const a = p.x * s, b = p.y * s; g.save();
    if (e === 'C') { g.shadowColor = p.f ? ORO : '#b9a8ff'; g.shadowBlur = 2.4 * u; if (p.f) { g.beginPath(); for (let i = 0; i < 8; i++) { const n = i * Math.PI / 4 - Math.PI / 2, r = (i % 2 ? 1.7 : 4.2) * u; g.lineTo(a + Math.cos(n) * r, b + Math.sin(n) * r); } g.closePath(); } else rombo(g, a, b, 2.5 * u); g.strokeStyle = '#0b0a2a'; g.lineWidth = 1.5 * u; g.stroke(); g.fillStyle = p.f ? '#ffdc86' : '#f1ecff'; g.fill(); }
    else if (e === 'A') { /* cristal en oro / engaste vacío */ const r = (p.f ? 5 : 3.5) * u; g.shadowColor = p.f ? '#35d8d0' : '#000'; g.shadowBlur = 3 * u; hexa(g, a, b, r + .7 * u); g.fillStyle = '#1a1005'; g.fill(); g.shadowBlur = 0; hexa(g, a, b, r); g.fillStyle = oroR(g, a, b, r); g.fill(); hexa(g, a, b, r * .66); g.fillStyle = p.f ? '#23c9c2' : '#062b2e'; g.fill(); if (p.f) { g.fillStyle = '#d6fffc'; g.beginPath(); g.moveTo(a - r * .57, b - r * .33); g.lineTo(a, b - r * .66); g.lineTo(a, b); g.closePath(); g.fill(); } }
    else if (e === 'B') { if (p.f) { /* alfiler de transmisión, la punta en el lugar */ const r = 4 * u, c = b - 6.2 * u; g.beginPath(); g.arc(a, c, r, Math.PI * .82, Math.PI * 2.18); g.lineTo(a, b); g.closePath(); g.lineWidth = 1.6 * u; g.strokeStyle = '#0a0c10'; g.stroke(); g.fillStyle = '#ffe14d'; g.fill(); g.beginPath(); g.arc(a, c, r * .42, 0, 7); g.fillStyle = '#0a0c10'; g.fill(); } else { inclinado(g, a - 3.4 * u, b - 2.6 * u, 6.8 * u, 5.2 * u, 1.8 * u); g.lineWidth = 1.6 * u; g.strokeStyle = '#0a0c10'; g.stroke(); g.fillStyle = '#fff'; g.fill(); } }
    else if (e === 'T') { if (p.f) { g.shadowColor = '#0d1112'; g.shadowBlur = 2 * u; g.beginPath(); g.arc(a, b, 5.4 * u, 0, 7); g.fillStyle = 'rgba(13,17,18,.75)'; g.fill(); g.shadowBlur = 0; flor(g, a, b, 5.6 * u, p.x * 6, '#ffd3cd', '#f28a86'); } else { g.shadowColor = '#0d1112'; g.shadowBlur = 1.6 * u; for (const [c, w] of [['#0d1112', 2.6], ['#f4ecd8', 1.4]]) { g.beginPath(); g.arc(a, b, 2.9 * u, -.9, 4.7); g.lineCap = 'round'; g.lineWidth = w * u; g.strokeStyle = c; g.stroke(); } g.beginPath(); g.arc(a, b, .95 * u, 0, 7); g.fillStyle = '#e2553a'; g.fill(); } }
    else { const v = Math.max(1, Math.round((p.f ? 1.25 : .85) * u)), S = p.f ? MONEDA : GEMA; sprite(g, S, Math.round(a - 4 * v), Math.round(b - 4 * v), v, p.f ? {1: '#0b0d22', 2: '#ffc928', 3: '#fff3a8', 4: '#c47f0a', 5: '#e09a12'} : {1: '#0b0d22', 2: '#2bd0ff', 3: '#d8f8ff', 5: '#0e7fb8'}); }
    g.restore(); } });
  return {x, y, ms: 0, q};
}
return {aviso, nivel: $m.niveles.nivel, prepara: $m.sonidos.prepara, sonido: $m.sonidos.sonido, tarjeta, vision}; })();
/*» sobre.js */
$m.sobre = (() => { // La ventana que va encima del juego. La app avisa las teclas y manda la partida; aquí se decide qué se ve y dónde.

const {crear, pintaEn} = $m.tablero;
const {leeS, guardaS, modoP, ponModo, estado, cambia, teclas, cual, suenaS, sonN, sonA, estilo, TRANS, guardaT} = $m.sobreop;
const {revisa} = $m.avisos;
const {pic} = $m.campeones;
const {modo} = $m.aram;
const {nombres, cartas, letras, toca, sigue, LET, CLA} = $m.aumentos;
const {empezo} = $m.envivo;
const {nivel, aviso, tarjeta, vision, sonido, prepara} = $m.laminas;
const W = window.chrome?.webview, $ = i => document.getElementById(i), AV = +new URLSearchParams(location.search).get('app') || 4.1, ANCHO = {j: 1420, b: 1420, o: 1262, a: 1330};
if (!W) { $('fuera').hidden = false; $('capa').hidden = true; } else if (AV >= TRANS) document.documentElement.classList.add('tr');
/* pos y tam: lugar y tamaño de cada panel; claro: opacidad del fondo en % (antes de la 5.2, de todo); tema: el estilo; z: tamaño de todo; meta: rango para la meta de CS; cs y sub: centro de la tarjeta de CS y del aviso de habilidad. Lo demás, en sobreop.js */
const esperan = new Map(); let turno = 0, E = 'C', FA = 1, S = leeS(), ver = '', tab = false, ajusta = false, mini = false, mueve = null, z0 = '', K = 1;
/* qué se ve se elige en «Ajustes de la app», que es otra ventana: se vuelve a leer al cambiar y al abrir algo */
let k0 = '', c0 = null, p0 = null; const relee = () => { if (mueve) return; S = leeS(); if (S.no['v' + ver]) ver = '';
  E = estilo(S); FA = AV >= TRANS ? S.claro / 100 : 1; const c = document.body.classList; c.remove('sA', 'sB', 'sC', 'sT', 'sR'); c.add('s' + E); c.toggle('fijas', S.anim === 'x'); c.toggle('lee', FA < .8); document.body.style.setProperty('--fa', FA);
  const T0 = teclas(S), on = Object.keys(T0).filter(q => !S.no['v' + q] && (q !== 'm' || AV >= 5)), k = AV < 4.2 ? on.join('') : on.map(q => q + T0[q]).join(); if (W && k !== k0) { k0 = k; W.postMessage(AV < 4.2 ? {op: 'teclas', d: on} : {op: 'atajos', d: Object.fromEntries(on.map(q => [q, T0[q].charCodeAt()]))}); }
  if (W && S.claro !== c0) { c0 = S.claro; W.postMessage(AV >= TRANS ? {op: 'fondo', d: c0} : {op: 'claro', d: Math.max(30, c0)}); } escala(); };
const guarda = () => guardaS(S);
const app = (op, d, ms) => new Promise((ok, no) => { const id = 's' + ++turno; esperan.set(id, ok); if (ms) setTimeout(() => { if (esperan.delete(id)) no(Error('sin respuesta')); }, ms); W.postMessage({id, op, d}); });
const T = crear({jugador: (n, t, que) => app('jugador', {n, t, que}, 60000), partes: () => AV >= 5.5, cambio: () => pinta()});
let pz = null; // la pieza abierta en «Tu build»: null cerrado, 0 la que sigue
const PAN = {oro: ['Oro', m => T.escalera(m)], obj: ['Objetivos', m => T.objs(m)], mis: ['Misiones', m => T.pMision(m)], tus: ['Tus aumentos', m => T.pAum(m)], orden: ['Orden de habilidades', m => T.pOrden(m)], build: ['Tu build', m => T.pBuild(m, pz)], ritmo: ['Tu partida', m => T.pRitmo(m, true)], una: ['Meta de la partida', m => T.pMeta(m)], mu: [() => S.modo ? 'Al morir' : 'Mientras vuelves', m => T.pMuerte(m)], fin: ['Cierre de partida', m => T.pFin(m)]}, SOLOS = {mu: () => !T.termino() && (T.muerto() || !!S.fijo.mu), fin: () => !!T.termino()};
/* el tamaño acompaña al alto de la pantalla, para que se lea igual en 1080 y en 1440 */
const escala = () => { K = Math.max(.66, Math.min(1.3, innerHeight / 1000, innerWidth / 1450)); $('capa').style.zoom = 1; for (const e of document.querySelectorAll('.v')) agranda(e, mide(e.id.replace('p-', ''))); };
let AJ = 1, sinO = false, cl0 = ''; // cuánto se achican los paneles para no pisarse, y si «Orden de habilidades» deja su lugar a las piezas de la build
const mide = k => { const q = K * S.z * (S.tam[k] || (k === 'ven' || SOLOS[k] ? 1 : AJ)); return k === 'ven' ? Math.min(q, (innerWidth - 16) / (ANCHO[ver] || 1420), (innerHeight - 40) / (ver === 'a' ? 810 : 640)) : q; };
const pon = pintaEn;
/* el tamaño de un panel, con un mínimo de 11 píxeles reales para sus letras chicas aunque se haya encogido */
const agranda = (e, z) => { e.style.zoom = z; e.style.setProperty('--mn', z < 1 ? Math.round(1100 / z) / 100 + 'px' : '0px'); };
function lugar(k) {
  const e = $('p-' + k), r = e.getBoundingClientRect(), w = innerWidth, h = innerHeight, p = S.pos[k], o = $('p-oro').getBoundingClientRect(), d = $('p-orden').getBoundingClientRect(), b = $('p-build').getBoundingClientRect();
  const iz = Math.max(o.width ? w * .008 + o.width + 8 : 0, (w - d.width - b.width - 8) / 2);
  // que ninguno de los dos llegue a los botones de habilidades de LoL
  const abajo = Math.min(h * .68, h * .86 - Math.max(d.height, b.height));
  // de fábrica: oro y objetivos a la izquierda; tu partida a la derecha; habilidades y build juntas, debajo de la tabla del juego
  const fab = {oro: [w * .008, h * .05], obj: [w * .008, h * .05 + o.height + 8], orden: [iz, abajo], build: [iz + d.width + 8, abajo], ritmo: [w * .992 - r.width, h * .15], mis: [w * .992 - r.width, h * .15 + (t0 => t0.width ? t0.height + 8 : 0)($('p-ritmo').getBoundingClientRect())], una: [(w - r.width) / 2, h * .012], tus: [w * .992 - r.width, h * .15], mu: [w * .992 - r.width, h * .15], fin: [(w - r.width) / 2, h * .16]}[k], q = p ? [p[0] * w, p[1] * h] : fab;
  // «Mientras vuelves» y «Tu partida» comparten lugar de fábrica: si salen juntos, va debajo, o al lado si no cabe
  if (k === 'mu' && !p) { for (const n of ['p-ritmo', 'p-mis', 'p-tus']) { const t = $(n).getBoundingClientRect(); if (t.width && t.right > q[0] && t.left < q[0] + r.width && t.top < q[1] + r.height && t.bottom > q[1]) { if (t.bottom + 8 + r.height < h * .74) q[1] = t.bottom + 8; else q[0] = t.left - r.width - 8; } } }
  const x = Math.max(0, Math.min(w - r.width, q[0])), y = Math.max(0, Math.min(h - r.height, q[1])); const z = mide(k); e.style.left = x / z + 'px'; e.style.top = y / z + 'px';
}
/* los paneles que siguen en su lugar de fábrica no se pisan: primero cede el orden de habilidades si están abiertas las piezas, y si no alcanza se achican todos un poco */
function pisan() {
  const l = Object.keys(PAN).filter(k => !SOLOS[k] && !S.pos[k] && !$('p-' + k).hidden).map(k => $('p-' + k).getBoundingClientRect());
  return l.some((a, i) => l.some((b, j) => j > i && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1));
}
function acomoda(sale) {
  const pone = () => { for (const k in PAN) if (sale(k)) { agranda($('p-' + k), mide(k)); lugar(k); } }, cl = [Object.keys(PAN).filter(sale), pz === null, S.z, JSON.stringify([S.pos, S.tam]), innerWidth, innerHeight].join();
  if (cl !== cl0) { cl0 = cl; AJ = 1; sinO = false; $('p-orden').hidden = !sale('orden'); } pone();
  if (pz !== null && !sinO && !S.pos.orden && !$('p-build').hidden && !$('p-orden').hidden && pisan()) { sinO = $('p-orden').hidden = true; pone(); }
  for (let i = 0; i < 9 && pisan(); i++) { AJ *= .95; pone(); }
}
const esq = k => `<i class="tz" data-tam="${k}" title="Arrastra para cambiar el tamaño"></i>`;
function pinta() {
  if (!W) return; if (ver && T.hay() && T.termino()) ver = ''; const hay = T.hay(), v = $('ven'), libre = hay && !ver && !ajusta, sale = k => k === 'mu' && ajusta ? hay && !!estado(S, k) && !T.termino() : SOLOS[k] ? hay && !ajusta && !mini && (!ver || k === 'fin') && !!estado(S, k) && SOLOS[k]() : libre && !mini && !T.termino() && (k !== 'una' || T.meta()) && (k !== 'mis' || T.conMis()) && (k !== 'tus' || !!T.caos()) && (q => q === 's' || q && (tab || k === 'una' && T.avisa()))(estado(S, k));
  v.hidden = !hay || !ver || ajusta; if (v.hidden || ver !== 'a') cierraM();
  if (!v.hidden) { pon(v, T.cabeza(ver, true) + T.cuerpo(ver, AV) + esq('ven')); v.style.width = ANCHO[ver] + 'px'; let z = mide('ven'); agranda(v, z); /* si con todo lo que trae no cabe de alto, se achica lo justo */ for (let i = 0; i < 4; i++) { const b = v.getBoundingClientRect(), sobra = b.bottom - innerHeight + 8; if (sobra <= 0 || b.height < 200) break; agranda(v, z *= Math.max(.8, (b.height - sobra) / b.height)); } }
  for (const k in PAN) { const e = $('p-' + k); e.hidden = !sale(k) || k === 'orden' && sinO; e.classList.toggle('quieto', !tab && !ajusta); if (!e.hidden && !(mueve && mueve.k === k)) pon(e, PAN[k][1](`<div class="mg" data-mueve="${k}"><span>${PAN[k][0].call ? PAN[k][0]() : PAN[k][0]}</span>${k === 'fin' ? '' : `<button type="button" data-fija="${k}" aria-pressed="${!!S.fijo[k]}">${S.fijo[k] ? 'Fijo' : 'Fijar'}</button>`}</div>${esq(k)}`)); }
  if (hay && !ajusta && !mueve) acomoda(sale); else if (ajusta && !mueve && !$('p-mu').hidden) { agranda($('p-mu'), mide('mu')); lugar('mu'); }
  pintaAu(); const ps = libre && !tab; if (ps !== p0) { p0 = ps; W.postMessage({op: 'pasa', d: ps}); } // sin Tab, los clics pasan de largo al juego
  $('mapa').hidden = !hay || !ajusta; if (hay && ajusta) marco();
  zonas(); chapas();
}
/* ---------- ARAM: Caos: la letra de cada aumento con tu campeón, sobre las cartas que LoL enseña ---------- */
/* LoL no dice cuáles ofrece: la app mira el centro de la pantalla solo cuando toca elegir, y aquí se reconocen los nombres */
let NM = null, NMde = null, MC = {}, AUL = [], auR = 0, auY = false;
function pintaAu() {
  const ch = T.hay() && T.caos(), p = devicePixelRatio || 1, hay = AUL.length && ch && !ver && !ajusta && !tab && estado(S, 'caos');
  for (let i = 0; i < 3; i++) { const e = $('au' + i), a = hay && AUL[i]; e.hidden = !a; if (!a) continue; const s = a.paso / p, h = Math.max(30, s * .135), t = LET[a.t]; e.className = 'v au t' + CLA[a.t]; e.style.cssText = `--h:${h}px;left:${a.x / p}px;top:${a.y / p + s * .752}px`; e.setAttribute('aria-label', t ? 'Aumento de letra ' + t : 'Aumento sin datos'); const c = T.E().yo.c, k = c + (t || '?'); if (e.dataset.k !== k) { e.dataset.k = k; e.innerHTML = `${pic(c, 40)}<b>${t || 'Sin datos'}</b>`; } }
}
async function miraAu() {
  auR = 0; const ch = T.hay() && !T.termino() && (estado(S, 'caos') || estado(S, 'tus')) && T.caos(), x = T.x(), yo = T.E()?.yo, va = ch && toca(MC, x, yo); if (ch) T.ponAu(MC.el ||= [], null, MC.van); if (!va) { if (AUL.length) { AUL = []; pintaAu(); zonas(); } if (!T.hay()) { MC = {}; T.ponAu(null); } return; }
  if (tab || ver || ajusta) { auR = setTimeout(miraAu, 500); return; } // el marcador y las ventanas tapan las cartas: no se lee
  const M = modo('caos', () => {}), m = M && M.ch[ch]; if (m && !auY) { auY = true; try { if (NMde !== M) { NM = nombres(M.au, M.no); NMde = M; } const r = await app('lee', null, 4000), l = Array.isArray(r?.l) ? r.l : null; if (l) { const C = cartas(l, NM, r.w), Z = letras(C, m.ta, M.au), n = MC.el?.length; sigue(MC, C, Z, r.m, (yo.k || 0) + (yo.a || 0)); if (n !== MC.el.length) T.ponAu(MC.el, M.au, MC.van); if (n !== MC.el.length) pinta(); if (C.length || !MC.vio) { AUL = Z; pintaAu(); zonas(); } } } catch {} auY = false; }
  if (!auR) auR = setTimeout(miraAu, MC.vio ? 450 : 1000);
}
/* la app recorta su ventana a estas zonas: fuera de ellas se ve y se toca el juego */
function zonas() {
  const p = devicePixelRatio || 1, l = []; for (const e of document.querySelectorAll('.v:not([hidden]),#mapa:not([hidden])>*')) { const r = e.getBoundingClientRect(); if (r.width && r.height) { const o = E === 'T' && e.classList.contains('v') ? 20 * (e.currentCSSZoom || 1) : 0, i = Math.max(0, Math.floor((r.left - o) * p)), s = Math.max(0, Math.floor((r.top - o) * p)); l.push([i, s, Math.ceil((r.right + o) * p) - i, Math.ceil((r.bottom + o) * p) - s]); } } // el papel de Tinta sobresale de su panel
  const s = JSON.stringify(l); if (s !== z0) { z0 = s; W.postMessage({op: 'zonas', d: l}); }
}

/* ---------- minimapa ---------- */
/* el juego guarda el tamaño del minimapa en su configuración, pero no en puntos: esto es un estimado que se puede acomodar a mano */
function cuadro() {
  const g = T.x()?.cfg || {}, h = innerHeight, w = innerWidth, k = [w, h, g.mm, g.flip].join(); if (S.mapa?.k === k) { const [x, y, l] = S.mapa.r; return [x * w, y * h, l * h]; }
  const l = h * (.105 + .085 * (g.mm || 1)), m = h * .008; return [g.flip ? m : w - l - m, h - l - m, l];
}
const ponCuadro = r => { const g = T.x()?.cfg || {}, w = innerWidth, h = innerHeight; S.mapa = {k: [w, h, g.mm, g.flip].join(), r: [r[0] / w, r[1] / h, r[2] / h]}; };
/* el centro de la tarjeta de CS (arriba a la derecha, debajo de los números del juego) y el del aviso de habilidad (encima de la barra de habilidades) */
const sitio = () => { const q = S.cs || [1 - 110 * K / innerWidth, .095]; return [q[0] * innerWidth, q[1] * innerHeight]; }, sitioS = () => { const q = S.sub || [.5, .83]; return [q[0] * innerWidth, q[1] * innerHeight]; };
const yaVa = empezo(); let corre = false; // nada sale encima del juego mientras carga
const manda0 = {}, manda = (op, d) => { const t = JSON.stringify(d); if (t !== manda0[op]) { manda0[op] = t; W.postMessage({op, d}); } };
/* anota una vez por partida si la tarjeta de CS llegó a salir; si no, el último motivo. Antes del minuto 2 todavía no toca */
let TJ = ''; const porQ = () => { const y = T.E()?.yo; return y?.lin ? y.r > 3 ? 'p' : S.lin[y.r] ? 'l' + y.r : '' : ''; };
function apunta(si, por) { const t = T.x()?.t || 0; if (TJ === 'si' || !T.E()?.grieta || !si && (t < 130 || !por)) return; const q = si ? 'si' : por; if (q === TJ) return; TJ = q; guardaT(si ? {si: Math.floor(t / 60)} : {por}); }
/* esto lo dibuja la app aparte, muy liviano: así el juego no carga con una página encima todo el tiempo */
function chapas() {
  const viva = T.hay() && corre && !ajusta && !T.termino(), hay = viva && !mini, l = hay && S.chapas !== false ? T.chapas() : [], [x, y, s] = cuadro(), p = devicePixelRatio || 1, n = v => Math.round(v * p), d = {f: n(Math.max(11, s * .05) * (S.letra || 1)), l: l.map(c => [n(x + c[0] * s), n(y + c[1] * s), c[2], c[3], c[4]])};
  const e = estado(S, 'cs'), c = hay && (e === 's' || e && tab) ? (c => c?.t && AV < 5 ? null : c)(T.contador()) : null, q = viva && estado(S, 'nivel') && !((tab || ver) && AV >= 5) ? T.sube() : '', [a, b] = sitio(), [f, g] = sitioS(), z = K * S.z;
  if (AV < 4.2) { if (c) d.l.push([n(a), n(b), c.m + (c.v ? ' / ' + c.v : '') + ' CS/min', '#0b1230', '#f6dfa4']); if (q) d.l.push([n(f), n(g), 'Sube ' + q, '#e3bd6a', '#0b1026']); }
  else if (AV >= 5) {
    const zp = z * p; lamina('cs', c && [c.t, c.m, c.v, c.n, c.k, Math.round(c.w * 60), a, b, zp, E, FA].join(), () => tarjeta({d: c, c: [a * p, b * p], z: zp, e: E, fa: FA}).then(d => (apunta(1), d), x => { apunta(0, 'f'); throw x; })); if (viva && !c) apunta(0, mini ? 'm' : !e ? 'o' : porQ() || (e === 't' ? 't' : ''));
    const h = barra(), h5 = {x: h.x * p, y: h.y * p, p: h.p * p}; const kn = q + T.E()?.yo?.nv, nuevo = kn !== nivYa, mueveN = nuevo && S.anim !== 'x', hazN = (q, esp, anima) => nivel({q, ...T.habil(q), b: h5, z: zp, anima, e: E, fa: FA, esp}), claveN = (q, esp) => [q, esp, h.x, h.y, h.p, zp, E, FA, T.habil(q).img].join();
    if (lamina('nivel', q && [q, h.x, h.y, h.p, zp, E, FA].join(), () => { const esp = T.granR(q), k = claveN(q, esp), l = lista; if (!mueveN || l.k !== k) return hazN(q, esp, mueveN); lista = {k: ''}; return l.p; }, d => { if (nuevo && T.x().t > 20) suena(sonN(S, T.granR(q)), 0, 'n', abre(d)); }) && q) { nivYa = kn; nivT = Date.now(); }
    // la del próximo nivel se dibuja con calma mientras tanto: al subir sale al momento, con su sonido
    if (viva && !q && !ver && !tab && S.anim !== 'x' && estado(S, 'nivel') && Date.now() - nivT > 4000) { const x = T.proxima(), k = x && T.habil(x.q).img ? claveN(x.q, x.esp) : ''; if (k && lista.k !== k) { const l = lista = {k, p: hazN(x.q, x.esp, true)}; l.p.catch(() => { if (lista === l) lista = {k: ''}; }); } } else if (!viva) lista = {k: ''};
    if (AV >= 5.1) { const v = estado(S, 'pv'), u = hay && (v === 's' || v && tab) ? T.vision(S.chapas !== false, Math.max(11, s * .05) / (s * .05) * (S.letra || 1)) : [], g = [n(x), n(y), n(s)]; lamina('vision', u.length && [...u.map(q => q.id + q.f), ...g, E].join(), () => vision({l: u, x: g[0], y: g[1], s: g[2], e: E})); }
    avisos(viva);
  } else { manda('tarjeta', c && {x: n(a), y: n(b), h: n(50 * z), ...c, w: Math.round(c.w * 100)}); manda('sube', q && {x: n(f), y: n(g), h: n(46 * z), q}); }
  manda('chapas', d);
}
/* cada lámina es una ventanita que la app muestra encima del juego. Solo se dibuja otra vez si cambió algo */
const abre = d => Math.round(d.q.reduce((a, t) => a + t.length, 0) * 28e-6); // lo que tarda la app en abrir los cuadros, en milisegundos: el sonido espera lo mismo
const lam = {}, lamina = (id, clave, hace, ok) => { clave ||= ''; if ((lam[id] || '') === clave) return false; lam[id] = clave; if (!clave) W.postMessage({op: 'lamina', d: {id}}); else hace().then(d => { if (lam[id] !== clave) return; W.postMessage({op: 'lamina', d: {id, ...d}}); ok?.(d); /* al terminar, la app se queda solo con el último cuadro: los demás ocupaban memoria */ if (d.q.length > 1) { const u = {id, x: d.x, y: d.y, ms: 0, q: [d.q.at(-1)]}; setTimeout(() => { if (lam[id] === clave) W.postMessage({op: 'lamina', d: u}); }, d.q.length * (d.ms * 1.04) + abre(d) + 500); } }, () => { if (lam[id] === clave) lam[id] = ''; }); return true; };
if (W && AV >= 5) setTimeout(() => prepara([sonN(S), sonN(S, true)]), 2500); // las grabaciones, antes de la primera partida
const suena = (k, bajo, llave = k, espera = 0) => { if (!k || !suenaS(S, llave) || AV < 5) return; const t = Date.now(); sonido(sonA(S, k), S.vol, bajo).then(d => setTimeout(() => W.postMessage({op: 'suena', d}), Math.max(0, espera - (Date.now() - t)))); };
/* los cuatro botones para subir habilidades: su centro y cuánto hay de uno a otro. LoL no dice dónde están; se calcula con el tamaño de su interfaz y se puede acomodar a mano */
const claveB = () => { const g = T.x()?.cfg || {}; return [innerWidth, innerHeight, g.gs].join(); };
function barra() { const w = innerWidth, h = innerHeight; if (S.hud?.k === claveB()) { const [x, y, p] = S.hud.r; return {x: x * w, y: y * h, p: p * h}; } const f = 1 + .5 * (T.x()?.cfg?.gs ?? .5); return {x: w / 2 - .0604 * h * f, y: h - .092 * h * f, p: .0415 * h * f}; }
/* los avisos esperan su turno: dos a la vez como mucho, cada uno en su puesto, y con unos segundos entre uno y otro */
let nivYa = '', nivT = 0, lista = {k: ''};
let MA = {}, cola = [], nA = 0, entro = 0, pu = [null, null], libre = [0, 0]; /* de fábrica van pegados arriba, lejos de tu campeón; si ahí está el panel de tu meta, justo debajo */
const sitioA = () => { if (S.avi) return [S.avi[0] * innerWidth, S.avi[1] * innerHeight]; const r = $('p-una').getBoundingClientRect(), z = K * S.z, arriba = r.height && r.top < innerHeight * .1 && r.left < innerWidth * .62 && r.right > innerWidth * .38 ? r.bottom + 4 : innerHeight * .015; return [innerWidth / 2, arriba + 42 * z]; };
function avisos(viva) {
  const d = viva && T.paraAvisos(); if (!d) { cola = []; if (pu[0] || pu[1]) { pu = [null, null]; lamina('aviso', ''); } if (!T.hay()) MA = {}; return; }
  if (MA.u !== d.t) { cola.push(...revisa(MA, d, k => !!estado(S, k))); MA.u = d.t; } const ya = Date.now();
  cola = cola.filter(a => a.hasta > d.t).sort((a, b) => a.hasta - b.hasta); const i = pu.findIndex((a, i) => !a && ya >= libre[i]); if (i < 0 || ya - entro < 1500 || !cola.length || ver) return; /* con una ventana abierta, esperan; y sus sonidos no se pisan */ const a = cola.shift(); saca(a, T.imagen(a), i); suena(a.so, a.bajo, a.so, 120);
}
/* se dibujan juntos en la misma lámina: solo se mueve el que entra o el que se va; el otro se queda quieto en su puesto */
const pinA = () => { const p = devicePixelRatio || 1, c = sitioA(), l = pu.map(a => a && {...a, nuevo: a.va === 0}), k = pu.map(a => a ? a.n + ':' + a.va : '').join(); if (!l.some(a => a && !a.sale)) { pu = [null, null]; lamina('aviso', ''); return; } for (const a of pu) if (a) a.va = 1; pu = pu.map(a => a?.sale ? null : a);
  lamina('aviso', 'a' + k, () => aviso({l, c: [c[0] * p, c[1] * p], z: K * S.z * p, anima: S.anim !== 'x', e: E, fa: FA, abajo: c[1] > innerHeight * .6})); };
const saca = (a, ico, i = 0) => { const n = ++nA; entro = Date.now(); pu[i] = {t: a.t, s: a.s, ico, n, va: 0}; pinA(); setTimeout(() => { if (pu[i]?.n !== n) return; pu[i].sale = true; libre[i] = Date.now() + 4000; pinA(); }, a.dura || 3000); };
/* la muestra de Ajustes: el estilo que se toca se ve y se oye al momento, sin salir de ahí */
let nM = 0; const cierraM = () => { nM++; $('mst').hidden = true; };
async function ensena(k) {
  const n = ++nM, m = $('mst'), r = $('ven').getBoundingClientRect(), w = Math.min(r.width - 40, 760 * K); if (!r.width) return; m.style.cssText = `left:${r.left + (r.width - w) / 2}px;top:${r.top + Math.max(60 * K, (r.height - w * 330 / 640) / 2)}px;width:${w}px`; m.hidden = false; m.className = 'v s' + E; zonas();
  const {muestra} = await import('./j-partida-muestra.js?v=20261228c').then(x => x.default($m)); if (n !== nM) return; await muestra(m, {e: E, k, fa: FA, anima: S.anim !== 'x', hab: T.habil, suena: () => k === 'a' ? suena('dr') : suena(sonN(S, k === 'R'), 0, 'n')}); if (n === nM) { m.hidden = true; zonas(); }
}
const em = (k, [x, y], t, w, h) => t ? `<em data-mapa="${k}" style="left:${x - w * K * S.z / 2}px;top:${y - h * K * S.z / 2}px;width:${w * K * S.z}px;height:${h * K * S.z}px">${t}</em>` : '';
/* la fila de botones de LoL: se arrastra encima de los suyos y se estira desde la esquina */
const botones = () => { if (!estado(S, 'nivel')) return ''; const {x, y, p} = barra(), l = x - p * 2, t = y - p / 2; return `<em data-mapa="h" class="fb" style="left:${l}px;top:${t}px;width:${p * 4}px;height:${p}px">${[...'QWER'].map(q => `<span>${q}</span>`).join('')}</em><b class="g" data-mapa="e" style="left:${l + p * 4}px;top:${t + p - 9}px;width:18px;height:18px"></b>`; };
function marco() {
  const [x, y, s] = cuadro(), q = (l, t, w, h, k = '') => `<b class="${k}" data-mapa="${k ? 't' : 'm'}" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px"></b>`, a = x > innerWidth / 2;
  const h = q(x, y, s, 5) + q(x, y + s - 5, s, 5) + q(x, y, 5, s) + q(x + s - 5, y, 5, s) + q(a ? x : x + s - 26, y, 26, 26, 'g') + `<p style="left:${a ? x - 372 : x + s + 14}px;top:${Math.max(8, y)}px"><span>Arrastra el borde hasta que cubra el minimapa. La esquina clara cambia el tamaño. ${AV < 5 ? 'Las dos tarjetas también se arrastran.' : 'La fila Q W E R va encima de los botones con los que subes habilidades en LoL. Lo demás también se arrastra.'}</span><button type="button" id="mListo">Listo</button></p>` + em('c', sitio(), estado(S, 'cs') && 'Tarjeta de CS', 150, 50) + (AV < 5 ? em('s', sitioS(), estado(S, 'nivel') && 'Sube Q', 104, 46) : em('a', sitioA(), 'Avisos', 330, 66) + botones());
  const e = $('mapa'); if (mueve && e.childElementCount) { const t = document.createElement('div'); t.innerHTML = h; [...e.children].forEach((n, i) => n.style.cssText = t.children[i].style.cssText); } else e.innerHTML = h;
}

/* ---------- mover ---------- */
addEventListener('pointerdown', e => {
  const m = e.target.closest('[data-mueve]'), q = e.target.closest('[data-mapa]'), z = e.target.closest('[data-tam]'); if (!m && !q && !z || e.target.closest('button')) return; e.preventDefault(); e.target.setPointerCapture(e.pointerId);
  if (z) { const k = z.dataset.tam, r = $(k === 'ven' ? k : 'p-' + k).getBoundingClientRect(); mueve = {tam: k, x0: k === 'ven' ? r.left + r.width / 2 : r.left, d: Math.max(20, e.clientX - (k === 'ven' ? r.left + r.width / 2 : r.left)), t: S.tam[k] || 1}; return; }
  if (m) { const r = $('p-' + m.dataset.mueve).getBoundingClientRect(); mueve = {k: m.dataset.mueve, dx: e.clientX - r.left, dy: e.clientY - r.top}; } else mueve = {map: q.dataset.mapa, x: e.clientX, y: e.clientY, r: cuadro(), h: barra(), c: q.dataset.mapa === 's' ? sitioS() : q.dataset.mapa === 'a' ? sitioA() : sitio()};
});
addEventListener('pointermove', e => {
  if (!mueve) return;
  if (mueve.tam) { const k = mueve.tam; S.tam[k] = Math.round(Math.max(.55, Math.min(2, mueve.t * (e.clientX - mueve.x0) / mueve.d)) * 100) / 100; agranda($(k === 'ven' ? k : 'p-' + k), mide(k)); if (k !== 'ven') lugar(k); zonas(); return; }
  if (mueve.k) { S.pos[mueve.k] = [(e.clientX - mueve.dx) / innerWidth, (e.clientY - mueve.dy) / innerHeight]; lugar(mueve.k); zonas(); return; }
  const [x, y, s] = mueve.r, dx = e.clientX - mueve.x, dy = e.clientY - mueve.y; if (mueve.map === 'h' || mueve.map === 'e') { const b = mueve.h, p = mueve.map === 'h' ? b.p : Math.max(18, b.p + dx / 4), iz = b.x - b.p * 2, ar = b.y - b.p / 2, X = mueve.map === 'h' ? b.x + dx : iz + p * 2, Y = mueve.map === 'h' ? b.y + dy : ar + p / 2; S.hud = {k: claveB(), r: [X / innerWidth, Y / innerHeight, p / innerHeight]}; } else if (/^[csa]$/.test(mueve.map)) S[{c: 'cs', s: 'sub', a: 'avi'}[mueve.map]] = [Math.max(.03, Math.min(.97, (mueve.c[0] + dx) / innerWidth)), Math.max(.02, Math.min(.98, (mueve.c[1] + dy) / innerHeight))]; else if (mueve.map === 'm') ponCuadro([x + dx, y + dy, s]); else { const a = x > innerWidth / 2, n = Math.max(120, s - (a ? dx + dy : dy - dx) / 2); ponCuadro([a ? x + s - n : x, y + s - n, n]); }
  marco(); zonas(); chapas();
});
const suelta = () => { if (!mueve) return; if (mueve.k) { const r = $('p-' + mueve.k).getBoundingClientRect(); S.pos[mueve.k] = [r.left / innerWidth, r.top / innerHeight]; } mueve = null; guarda(); pinta(); };
addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta);
addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.ver) { ensena(b.dataset.ver); return; }
  if (b.dataset.aum) { const [r, i] = b.dataset.aum.split(',').map(Number), e = MC.el?.[r]; if (e) e.i = e.i === i ? 0 : i; } else if (b.dataset.cam) T.cambio1(b.dataset.cam); else if ('pest' in b.dataset) { ver = b.dataset.pest; pasa(); } else if (b.dataset.fija) { const k = b.dataset.fija; cambia(S, k, S.fijo[k] ? 't' : 's'); guarda(); } else if ('pieza' in b.dataset) pz = b.dataset.pieza === '' ? null : pz === +b.dataset.pieza && pz ? 0 : +b.dataset.pieza;
  else if (b.dataset.op) { const k = b.dataset.op, v = b.dataset.v; cambia(S, k, /^lin/.test(k) ? !v : /^(z|letra|vol|cada)$/.test(k) ? +v : v); guarda(); relee(); if (k === 'son' && v || k === 'vol') suena('dr'); if (k === 'nson') suena(sonN(S), 0, 'n'); if (k === 'temaE' && AV >= 5) { pinta(); ensena('Q'); return; } }
  else if (b.id === 'aMapa') ajusta = true; else if (b.id === 'mListo') { ponCuadro(cuadro()); ajusta = false; guarda(); } else if (b.id === 'aLugar') { S.pos = {}; S.tam = {}; S.z = 1; delete S.avi; if (!S.modo) { delete S.cs; delete S.sub; delete S.hud; } guarda(); escala(); }
  pinta();
});
$('mst').addEventListener('click', () => { cierraM(); zonas(); });
addEventListener('input', e => { if (e.target.dataset.op !== 'claro') return; cambia(S, 'claro', +e.target.value); guarda(); relee(); pinta(); });
addEventListener('resize', () => { escala(); pinta(); });
addEventListener('storage', e => { if (/^flex-sobre/.test(e.key) || e.key === 'flex-obj' || e.key === 'flex-cambio' || e.key === 'flex-puesta') { relee(); pinta(); } else if (e.key === 'flex-pest' && ver && e.newValue && !S.no['v' + e.newValue]) { ver = e.newValue; pinta(); } });
const tecla = k => { relee(); if (k === 'm') { if (S.no.vm || !T.hay()) return; mini = !mini; if (mini) { ver = ''; ajusta = false; } pinta(); const Q = 'Alt + ' + teclas(S).m; saca(mini ? {t: 'Modo mínimo', s: 'Solo quedan los avisos. ' + Q + ' para volver'} : {t: 'Todo a la vista', s: Q + ' para esconderlo'}, {u: 'img/icono-192.png'}); return; } if (S.no['v' + k]) return; ajusta = false; ver = ver === k ? '' : k; pasa(); pinta(); };
/* la pestaña abierta va junta con «En partida» de la app */
const pasa = () => { if (ver && ver !== 'a') try { localStorage.setItem('flex-pest', ver); } catch {} };
addEventListener('keydown', e => { const k = cual(S, e); if (k) { e.preventDefault(); tecla(k); } });
W?.addEventListener('message', e => {
  const {id, r, ev, d} = e.data || {}; if (id) { const f = esperan.get(id); if (f) { esperan.delete(id); f(r); } return; }
  if (ev === 'partida') { const nueva = d && !T.hay(); corre = yaVa(d); if (d && ponModo(modoP(d))) relee(); T.pon(d); if (AV >= 6 && !auR && !auY) miraAu(); if (nueva) { pz = null; mini = false; MA = {}; cola = []; TJ = ''; if (S.abre && d.t < 90 && !S.no['v' + S.abre]) ver = S.abre; } if (!d) { ver = ''; tab = ajusta = false; mueve = null; } pinta(); }
  else if (ev === 'tab') { relee(); tab = !!d; if (!tab && (mueve?.k || mueve?.tam && mueve.tam !== 'ven')) suelta(); pinta(); }
  else if (ev === 'tecla') tecla(d);
});
if (W) { escala(); W.postMessage({op: 'lista'}); relee(); }
return {}; })();
