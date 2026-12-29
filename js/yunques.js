// Los yunques: en ARAM: Caos, estadísticas permanentes cuando ya no cabe nada; en Arena, además, objetos al azar de tu tipo. Lógica pura.
// Precios y modos, de los datos de LoL (parche 16.24). En la tienda, el de estadísticas se llama «Estadística adicional».
import {miDano} from './lectura.js?v=20261228j';
export const YC = 6032, YE = 220000, YP = 220007, LEG = 2250;
const TIPO = {peleador: [220001, 'Peleador'], tirador: [220002, 'Tirador'], asesino: [220003, 'Asesino'], mago: [220004, 'Mago'], tanque: [220005, 'Tanque'], soporte: [220006, 'Soporte']};
/* objetos que solo existen en ARAM: Caos, como los que se unen con un aumento. Ocupan casilla: sin contarlos, parecería que te cabe otro */
export const SOLOCAOS = {3039: ['Juicio de Atma', 2900, 'vc', []], 4004: ['Sable Espectral', 2800, 'lf', []], 123430: ['Rito de Ruina', 3000, 'h', []], 124011: ['Espada del Amanecer Floreciente', 2350, 'h', []], 126697: ['Arrogancia', 2950, 'lf', []], 223069: ['Inmolación del Vacío', 6000, 'av', []], 223084: ['Corazón de Acero', 2500, 'v', []], 226668: ['Ultrahidra', 6000, 'f', []], 228002: ['Sombrero de Wooglet', 6000, 'ha', []], 994403: ['Espátula Dorada', 2500, 'fh', []]};
/* objetos de quien cura y protege */
const CUIDA = [2065, 3107, 3190, 3222, 3504, 6616, 6617, 6620, 6621];
/* los de Arena llevan un 22 delante del número de siempre; los prismáticos empiezan por 44 */
export const deBase = i => i > 220999 && i < 230000 ? i - 220000 : i;
const de = (i, O) => O[i] || O[deBase(i)], esBota = (i, O) => !!de(i, O)?.[2].includes('b');
const hechoA = (i, O) => i >= 440000 && i < 450000 || i >= 4010 && i <= 4017 || (de(i, O)?.[1] || 0) >= 2000 && !esBota(i, O);
export const llenoA = (l, O) => l.filter(i => hechoA(i, O) || esBota(i, O)).length >= 6;
/* qué tipo de campeón es, según lo que compra */
export function tipo(l, O, frente) {
  const q = l.filter(i => O[i]), n = f => q.filter(f).length, t = k => n(i => O[i][2].includes(k)); if (!q.length) return '';
  if (n(i => CUIDA.includes(deBase(i))) > 1) return 'soporte'; const d = miDano(q, O); if (d === 'h' || t('h') > q.length / 2) return 'mago'; const def = n(i => /[am]/.test(O[i][2])), ata = t('f') + n(i => !O[i][2].includes('f') && /[cs]/.test(O[i][2]));
  return t('c') > 1 ? frente ? 'peleador' : 'tirador' : def > ata || !ata ? 'tanque' : t('l') > 1 ? 'asesino' : def || t('v') > 1 ? 'peleador' : 'asesino';
}
/* qué estadística buscar cuando el yunque te da a elegir */
export const busca = d => d === 'f' ? 'Busca la que suba tu daño físico' : d === 'h' ? 'Busca la que suba tu daño mágico' : 'Busca vida o resistencias';
/* el nombre del yunque legendario que le toca a un campeón */
export const yunDe = (l, O, frente) => TIPO[tipo(l, O, frente)]?.[1] || '';
/* lo que compra en Arena, en orden: su mejor grupo, las botas y lo que más usa después. Prismáticos aparte */
export function rutaArena(x, O, k = 0) { const b = x.bo.find(i => O[i]), nuc = (x.co[k] || x.co[0] || []).filter(i => O[i]); return [...new Set([...nuc.slice(0, 1), ...(b ? [b] : []), ...nuc.slice(1), ...x.la.filter(i => O[i])])].slice(0, 6); }
/* qué da la tienda en cada ronda de Arena (wiki de LoL) y con qué nivel se juega */
const NVR = [3, 5, 7, 9, 11, 12, 13, 14, 15, 16, 17, 18], AU = 'Un aumento', ORO = '2.500 de oro', DA = ['500 de oro y un aumento', 'Un yunque prismático gratis', AU, ORO, AU, ORO, AU, '500 de oro y eliges una mejora', ORO, 'Un aumento o un yunque de estadísticas', ORO, 'Un aumento o un yunque de estadísticas'];
export const ronda = nv => NVR.filter(n => n <= nv).length;
/* las que vienen: [{r, da}] */
export const vienen = (nv, k = 3) => { const r = ronda(nv); return r >= 12 ? [] : DA.map((da, i) => ({r: i + 1, da})).slice(r, r + k); };
/* en ARAM: Caos, con la build completa: cuántos te alcanzan */
export const deCaos = oro => ({i: YC, c: 750, k: Math.floor(oro / 750), falta: Math.max(0, 750 - Math.floor(oro))});
/* en Arena: qué yunque conviene con este oro. l = lo que llevas, b = lo que compra tu campeón */
export function deArena({oro, l, b, O, frente}) {
  const g = Math.floor(oro), T = TIPO[tipo(b, O, frente)], lle = llenoA(l, O), f = (i, n, c, por) => ({i, n, c, por, falta: Math.max(0, c - g)}), est = f(YE, 'Yunque de estadísticas', 750, lle ? 'es permanente y no ocupa casilla' : 'cuando ya no quepa nada más');
  if (lle) return {lle, k: Math.floor(g / 750), l: [est]};
  const leg = T && f(T[0], 'Legendario de ' + T[1], LEG, 'al azar entre los de tu tipo, 250 menos que comprarlo directo'), pri = f(YP, 'Prismático', 4000, 'solo existen en Arena, también al azar'), s = !leg || g >= 4000 ? [pri, leg] : [leg, pri]; return {lle, k: 0, l: [...s.filter(Boolean), est]};
}
