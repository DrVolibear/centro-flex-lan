// Los aumentos de ARAM: Caos que traen misión: qué piden, qué dan y qué se puede marcar como hecho. LoL no da el avance: solo se marca lo que se ve en tus objetos y en tus bajas.
/* p: qué hacer. g: qué ganas. o: objetos que pide [id, nombre]. da: objeto del premio. n: niveles. b: bajas y asistencias. w: los números vienen de la wiki de LoL, porque el juego no los publica */
export const MIS = {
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
export function avance(e, it, kda) { const m = MIS[e.i]; if (!m) return null; const T = new Set((it || []).map(q => base(q[0]))), fin = !!m.da && T.has(m.da); return {m, fin, o: (m.o || []).map(([i, n]) => ({i, n, ya: fin || T.has(i)})), b: m.b && !fin ? Math.max(0, kda - (e.b || 0)) : null}; }
/* lo que se enseña: las misiones elegidas y las que se ofrecieron sin estar seguros de cuál se tomó, o hace menos de dos minutos por si hay que corregir */
export function lista(L, t) { const si = [], dud = []; (L || []).forEach((e, r) => { if (MIS[e.i]) si.push({...e, r}); else if (!e.i || t - e.t < 120) for (const i of e.de) if (MIS[i]) dud.push({i, r}); }); return {si, dud}; }
