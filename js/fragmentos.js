// Las opciones de los yunques de estadísticas («Fragmento de vida»…), en Arena y en ARAM: Caos: cómo se llaman y qué letra lleva cada una con tu campeón. Lógica pura.
// La letra la calcula Quinteto con las estadísticas de lo que ese campeón compra en ese modo (herramientas/fragmentos.mjs). No es un dato de victorias.
/* en este orden van las letras guardadas de cada campeón: 0 es S+ y 5 es D. «no» son las que no dependen del campeón, como las que salen al azar */
export const FRA = {
  ad: ['Daño de ataque', 'Fragmento de daño de ataque', 'Attack Damage Shard', 'Fragmento de Dano de Ataque', "Fragment de dégâts d'attaque", 'Angriffsschadensplitter', 'Frammento di attacco fisico'],
  ap: ['Poder de habilidad', 'Fragmento de poder de habilidad', 'Ability Power Shard', 'Fragmento de Poder de Habilidade', 'Fragment de puissance', 'Fähigkeitsstärkesplitter', 'Frammento di potere magico'],
  as: ['Velocidad de ataque', 'Fragmento de velocidad de ataque', 'Attack Speed Shard', 'Fragmento de Velocidade de Ataque', "Fragment de vitesse d'attaque", 'Angriffstemposplitter', "Frammento di velocità d'attacco"],
  ah: ['Aceleración de habilidad', 'Fragmento de aceleración de habilidad', 'Fragmento de velocidad de habilidades', 'Ability Haste Shard', 'Fragmento de Aceleração de Habilidade', "Fragment d'accélération de compétence", 'Fähigkeitstemposplitter', 'Frammento di velocità abilità'],
  hp: ['Vida', 'Fragmento de Vida', 'Health Shard', 'Fragment de PV', 'Lebenssplitter', 'Frammento di salute', 'Fragmento de vida y tamaño', 'Health and Size Shard', 'Fragmento de Vida e Tamanho', 'Fragment de PV et taille', 'Lebens- und Größesplitter', 'Frammento di salute e dimensioni'],
  ar: ['Armadura', 'Fragmento de armadura', 'Armor Shard', "Fragment d'armure", 'Rüstungssplitter', 'Frammento di armatura'],
  mr: ['Resistencia mágica', 'Fragmento de resistencia mágica', 'Magic Resist Shard', 'Fragmento de Resistência Mágica', 'Fragment de résistance magique', 'Magieresistenzsplitter', 'Frammento di resistenza magica', 'Magic Resistance Shard'],
  cr: ['Golpe crítico', 'Fragmento de golpe crítico', 'Fragmento de impacto crítico', 'Critical Shard', 'Fragmento de Crítico', 'Fragment de chances de coup critique', 'Kritischer Splitter', 'Frammento di critico', 'Critical Strike Shard', 'Fragmento de Acerto Crítico', 'Kritischer Treffer-Splitter', 'Frammento di colpo critico'],
  le: ['Letalidad', 'Fragmento de letalidad', 'Lethality Shard', 'Fragmento de Letalidade', 'Fragment de létalité', 'Tödlichkeitsfaktorsplitter', 'Frammento di letalità'],
  mp: ['Penetración de magia', 'Fragmento de penetración de magia', 'Fragmento de penetración mágica', 'Magic Penetration Shard', 'Fragmento de Penetração Mágica', 'Fragment de pénétration magique', 'Magiedurchdringungssplitter', 'Frammento di penetrazione magica'],
  ms: ['Velocidad de movimiento', 'Fragmento de velocidad de movimiento', 'Move Speed Shard', 'Fragmento de Velocidade de Movimento', 'Fragment de vitesse de déplacement', 'Lauftemposplitter', 'Frammento di velocità di movimento'],
  om: ['Omnivampirismo', 'Fragmento de omnivampirismo', 'Fragmento de omnisucción', 'Omnivamp Shard', 'Fragmento de Vampirismo Universal', "Fragment d'omnivampirisme", 'Omnivampirsplitter', 'Frammento di rubavita globale'],
  te: ['Tenacidad', 'Fragmento de tenacidad', 'Tenacity Shard', 'Fragmento de Tenacidade', 'Fragment de ténacité', 'Zähigkeitssplitter', 'Frammento di tenacia'],
  he: ['Curaciones y escudos', 'Fragmento de poder de curaciones y escudo', 'Fragmento de poder de curaciones y escudos', 'Heal & Shield Power Shard', 'Fragmento de Resistência do Escudo e Cura', "Fragment d'efficacité des soins et boucliers", 'Heil- und Schildkraftsplitter', 'Frammento di guarigione e potere dello scudo'],
  h1: ['Velocidad', 'Fragmento de velocidad', 'Fragmento de rapidez', 'Swiftness Shard', 'Fragment de célérité', 'Schnelligkeitssplitter', 'Frammento di rapidità'],
  h2: ['Poder', 'Fragmento de poder', 'Fragmento de fuerza', 'Might Shard', 'Fragment de pouvoir', 'Machtsplitter', 'Frammento di potenza'],
  h3: ['Inquebrantable', 'Fragmento Inquebrantable', 'Unbreakable Shard', 'Fragmento Inquebrável', 'Éclat incassable', 'Unverwüstlicher Splitter', 'Frammento indistruttibile', 'Fragment incassable'],
  pa: ['Penetración de armadura', 'Fragmento de penetración de armadura', 'Armor Penetration Shard', 'Fragmento de Penetração de Armadura', "Fragment de pénétration d'armure", 'Rüstungsdurchdringung-Splitter', 'Frammento di penetrazione armatura'],
  cd: ['Daño crítico', 'Fragmento de daño de golpe crítico', 'Fragmento de daño crítico', 'Critical Damage Shard', 'Fragmento de Dano Crítico', 'Fragment de dégâts critiques', 'Krit.-Schadensplitter', 'Frammento di danni critici'],
  no: ['', 'Dos fragmentos aleatorios', 'Two Random Shards', 'Dois fragmentos aleatórios', 'Deux fragments aléatoires', 'Zwei zufällige Splitter', 'Due frammenti casuali', 'Fragmento de valor del portafragmento', 'Fragmento de valor para acaparadores', 'Shardholder Value Shard', 'Fragmento de Valor do Usuário do Fragmento', 'Valeur des fragments de stat', 'Splitterwerte', 'Frammento valore accumulato', 'Fragmento de Fortuna', 'Fragmento de la fortuna', 'Fortune Shard', 'Fragmento de Sorte', 'Fragment de fortune', 'Glückssplitter', 'Frammento di fortuna', 'Paquete de Cuidados', 'Provisiones', 'Care Package', 'Pacote de Suprimentos', 'Ravitaillement', 'Hilfspaket', 'Pacchetto di aiuti']
};
export const KF = Object.keys(FRA).filter(k => k !== 'no');
/* como los aumentos, para buscarlos en la pantalla: el número es su lugar en la lista */
const LISTA = [...KF, 'no'];
export const NOMF = [Object.fromEntries(LISTA.map((k, i) => [i, [FRA[k][1]]])), Object.fromEntries(LISTA.map((k, i) => [i, FRA[k].slice(2)]))];
/* las letras de las cartas a la vista. fr: '01234…', una cifra por opción */
export const letrasF = (C, fr) => C.map(c => { const i = c.ids[0], t = +(fr?.[i] ?? 6); return {t: LISTA[i] === 'no' ? 6 : t, x: c.x, y: c.y, paso: c.paso, fr: 1}; });
/* las que más le sirven, de mejor a peor: [[clave, nombre, letra]] */
export const mejoresF = (fr, k = 6) => fr ? KF.map((q, i) => [q, FRA[q][0], +fr[i]]).filter(q => !/^h\d$/.test(q[0]) && q[2] < 4).sort((a, b) => a[2] - b[2]).slice(0, k) : [];
