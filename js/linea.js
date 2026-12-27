// «Tu línea»: tres frases contra el rival directo. Lógica pura: sale de los datos del enfrentamiento, de lo que Riot dice de cada habilidad y del historial propio.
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
export const CUIDA = Object.fromEntries(T.split('\n').map(l => { const [c, a, r] = l.split('|'); return [c, {a: lee(a), r: lee(r)}]; }));
/* alcance de los que atacan de lejos. Los demás pegan de cerca */
const LEJOS = Object.fromEntries('Ahri 550|Akshan 500|Anivia 600|Annie 625|Aphelios 550|Ashe 600|Aurelion Sol 550|Aurora 550|Azir 550|Bard 500|Brand 550|Caitlyn 650|Cassiopeia 550|Corki 550|Draven 550|Elise 550|Ezreal 550|Fiddlesticks 480|Graves 425|Heimerdinger 550|Hwei 550|Ivern 475|Janna 550|Jhin 550|Jinx 525|Kai\'Sa 525|Kalista 525|Karma 525|Karthus 450|Kennen 550|Kindred 500|Kog\'Maw 500|LeBlanc 525|Lillia 325|Lissandra 550|Lucian 500|Lulu 550|Lux 550|Malzahar 500|Mel 550|Milio 525|Miss Fortune 550|Morgana 450|Nami 550|Neeko 550|Nidalee 525|Orianna 525|Quinn 525|Rakan 300|Renata Glasc 550|Ryze 550|Samira 500|Senna 600|Seraphine 525|Sivir 500|Smolder 550|Sona 550|Soraka 550|Swain 525|Syndra 550|Taliyah 525|Teemo 500|Thresh 450|Tristana 550|Twisted Fate 525|Twitch 550|Urgot 350|Varus 575|Vayne 550|Veigar 550|Vel\'Koz 525|Vex 550|Viktor 525|Vladimir 450|Xayah 525|Xerath 525|Yunara 575|Yuumi 425|Zeri 550|Ziggs 550|Zilean 550|Zoe 550|Zyra 575'.split('|').map(t => { const i = t.lastIndexOf(' '); return [t.slice(0, i), +t.slice(i + 1)]; }));
export const alcance = c => LEJOS[c] || 0;
const ent = v => Math.round(v) + '%', MAY = t => t[0].toUpperCase() + t.slice(1);
/* cuánto gana en partidas cortas (menos de 25 min) y largas (35 o más). du = [[minuto, % de victorias]] */
const tramo = du => { const m = f => { const l = (du || []).filter(([t]) => f(t)); return l.length ? l.reduce((a, y) => a + y[1], 0) / l.length : null; }, a = m(t => t < 25), b = m(t => t >= 35); return a === null || b === null ? null : {a, b}; };

/* yo, riv: campeones de la misma línea r. q: {w, n} lo que gana el mío contra ese rival. duY, duR: victorias por duración. dos: en la línea de abajo, el otro rival. his: {w, l, d, m} lo tuyo contra ese campeón (d: muertes por partida, m: tus muertes de siempre). nom(c, letra): nombre de la habilidad
   Devuelve hasta tres {k, t, s, c} */
export function linea({yo, riv, r, q, duY, duR, dos = '', his, nom = () => ''}) {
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
export const breve = (l, riv) => { const c = l.find(x => x.k === 'cui'), a = l.find(x => x.k === 'ini'), o = c || a || l[0]; return o ? {t: c ? c.t : 'Contra ' + riv + ': ' + o.t[0].toLowerCase() + o.t.slice(1), s: o.s.split('. ')[0].replace(/\.$/, ''), c: o.c, h: o.h || ''} : null; };
/* lo tuyo contra cada campeón: g = tus partidas {r, e, w, d}; v = lo que suma OP.GG {c, w, l} */
export function historial(g, v, c, r) { const l = (g || []).filter(x => x.e === c && x.r === r), o = (v || []).find(x => x.c === c), w = l.filter(x => x.w).length, m = a => a.length ? a.reduce((s, x) => s + (x.d || 0), 0) / a.length : 0, mi = (g || []).filter(x => x.r === r); if (!l.length && !o) return null; const G = o && o.w + o.l > l.length ? {w: o.w, l: o.l} : {w, l: l.length - w}; return {...G, d: l.length >= 3 ? m(l) : 0, m: m(mi)}; }
/* la página le deja al juego lo tuyo contra los rivales de este draft: solo campeones y números, en esta PC */
export const deja = o => { try { const t = JSON.stringify(o); if (localStorage.getItem('flex-linea') !== t) localStorage.setItem('flex-linea', t); } catch {} };
export const dejado = (c, riv) => { try { const o = JSON.parse(localStorage.getItem('flex-linea')); return o && o.c === c && Date.now() - o.at < 36e5 * 3 && o.h?.[riv] || null; } catch { return null; } };
