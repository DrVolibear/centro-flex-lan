// El quinteto del día: el campeón más fuerte de cada línea ahora mismo, dentro de los cinco rombos. Lógica pura.
const LK = ['top', 'jungla', 'mid', 'adc', 'soporte'], R = ['Top', 'Jungla', 'Mid', 'ADC', 'Soporte'], esc = t => String(t).replace(/[&<>"']/g, m => '&#' + m.charCodeAt(0) + ';');
/* el nombre con que Riot guarda las ilustraciones de cada campeón */
const RARO = {Wukong: 'MonkeyKing', 'Nunu & Willump': 'Nunu', 'Renata Glasc': 'Renata', LeBlanc: 'Leblanc', "Cho'Gath": 'Chogath', "Kai'Sa": 'Kaisa', "Kha'Zix": 'Khazix', "Vel'Koz": 'Velkoz', "Bel'Veth": 'Belveth'};
export const interno = c => RARO[c] || c.replace(/[^A-Za-z]/g, '');
export const arte = (c, tipo = 'tiles') => 'https://ddragon.leagueoflegends.com/cdn/img/champion/' + tipo + '/' + interno(c) + '_0.jpg';
/* uno por línea, sin repetir y con partidas suficientes */
export function cinco(L) {
  const ya = new Set(); return L.map(l => { const x = l.find(y => !ya.has(y.c) && y.n >= 2000 && y.w >= 50) || l.find(y => !ya.has(y.c)); if (x) ya.add(x.c); return x; });
}
const norm = t => t.toLowerCase().replace(/[^a-z0-9]/g, '');
export const dia = t => '<figure class="qd"><div>' + cinco(t.L).map((x, r) => x ? '<a class="r' + r + '" href="#builds/' + LK[r] + '/' + norm(x.c) + '" aria-label="' + esc(x.c) + ', ' + R[r] + ', gana el ' + x.w.toFixed(1).replace('.', ',') + '%. Ver su build"><i><img src="' + arte(x.c) + '" alt="" decoding="async" onerror="this.remove()"></i><span><b>' + esc(x.c) + '</b><small>' + R[r] + ' ' + x.w.toFixed(1).replace('.', ',') + '%</small></span></a>' : '').join('') + '</div>';
export const pieDia = (t, cola) => '<figcaption>El quinteto del día en ' + cola + ': lo más fuerte de cada línea en el parche ' + esc(t.p) + '. <a href="#tier">Ver el tier list</a></figcaption></figure>';
