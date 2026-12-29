// «Novedades»: qué cambió en Quinteto, con imagen y dónde encontrarlo. Sale una vez cuando hay algo que la persona no ha visto, y se repite desde Cuenta y el pie de página.
// Al publicar algo que se note: agregar un bloque ARRIBA de NOV con un id nuevo. Cada cosa lleva {t: título, x: qué hace, d: dónde está, ve: a qué pestaña lleva, img: [archivo de img/novedades, ancho, alto, ancho y alto de su versión «-cel» para el celular (0 y 0 si no hace falta), qué se ve]}; img y ve son opcionales.
const VER = '?v=20261229e';
export const NOV = [
  {id: '2026-12-29-5', f: '29 de diciembre', l: [
    {t: 'Modo liviano, para que LoL no pierda FPS', x: 'Quinteto deja de usar tu tarjeta gráfica y se la deja a LoL. Se ve y funciona igual. En Windows 10 viene encendido. En Windows 11 se enciende solo si tus partidas van mucho más lentas con Quinteto abierta que con ella cerrada.', d: 'En Cuenta, en los ajustes de la app. Desde la versión 7.0.', ve: '#cuenta', img: ['liviano', 1200, 560, 800, 860, 'Los ajustes de la app con «Modo liviano» encendido y «Pantalla de LoL» en «Sin bordes»']},
    {t: '¿Juegas en pantalla completa? Un toque y ves las ventanas', x: 'En pantalla completa, LoL no deja ver nada encima. Quinteto te avisa una vez y lo cambia a «Sin bordes», que se ve igual. Puedes volver cuando quieras.', d: 'En Cuenta, en «Pantalla de LoL», con LoL abierto y sin partida en marcha.', ve: '#cuenta'},
    {t: 'Quinteto descansa mientras juegas', x: 'Si el juego tapa la ventana de Quinteto, deja de redibujarse y se pone al día en cuanto vuelves a ella.', d: 'Sola, en cada partida.'}
  ]},
  {id: '2026-12-29-4', f: '29 de diciembre', l: [
    {t: 'Arreglado: elegir y banear desde el celular', x: 'Al tocar «Bloquear» salía que LoL no lo dejaba, en cualquier modo. Ya bloquea y banea bien en todos. Y si de verdad no se puede, te dice por qué: ya está baneado, ya lo eligió otra persona o no lo tienes en esa cuenta.', d: 'En tu celular, durante la selección. Desde la versión 6.9 de la app.', ve: '#cuenta/celular'}
  ]},
  {id: '2026-12-29-2', f: '29 de diciembre', l: [
    {t: 'Acepta la partida tocando el aviso', x: 'Antes, tocar el aviso solo abría la página, y muchas veces la partida ya se había ido. Ahora un toque la acepta en ese momento, aunque la pantalla estuviera apagada, y te dice si alcanzó.', d: 'En tu celular. Primero toca «Avisarme con la pantalla apagada».', ve: '#cuenta/celular', img: ['aviso-acepta', 1200, 560, 800, 860, 'El aviso de partida encontrada en la pantalla bloqueada y, después del toque, «Aceptaste la partida»']},
    {t: 'La página de runas se reemplaza sola', x: 'Si LoL no tiene espacio para otra, Quinteto usa la que tienes puesta y te dice cuál fue. Pasa una sola vez: después siempre cambia esa misma y no toca las demás.', d: 'En «Poner en LoL», en el automático y en tu celular.', ve: '#builds'},
    {t: 'La misma letra en Tier list y en Draft', x: 'Antes el Draft usaba siempre las letras de Flex, aunque tú miraras la tier list de SoloQ, y no coincidían. Ahora el Draft, Builds y las sugerencias usan la cola, el rango y el servidor que elijas en Tier list, y el Draft te dice cuál es.', d: 'En Draft, encima de tus mejores opciones.', ve: '#vivo', img: ['misma-letra', 1200, 640, 800, 860, 'Las mejores opciones del Draft, con la tier list que usan escrita arriba']},
    {t: 'Arreglado: los botones de cola de Tier list', x: 'SoloQ, Flex, ARAM, Caos y Arena no respondían al tocarlos. Ya cambian, y la cola que elijas se queda guardada.', d: 'En Tier list.', ve: '#tier'}
  ]},
  {id: '2026-12-29-1', f: '29 de diciembre', l: [
    {t: 'Cuánto gana cada jugador en cada cola', x: 'Al lado de cada rango ves su porcentaje de victorias de toda la temporada, en SoloQ, Flex y 5 contra 5, y en cuántas partidas. El de cada campeón también es de toda la temporada: si el jugador solo juega una cola, dice cuál; si juega varias, van juntas.', d: 'En la ventana de jugadores, con Alt + I. Desde la versión 6.7 de la app.', ve: '#cuenta', img: ['victorias-cola', 1200, 727, 800, 860, 'Diez cartas de jugadores; debajo de cada rango, su porcentaje de victorias en esa cola']},
    {t: 'Arreglado: el sonido de la primera habilidad', x: 'Al empezar la partida, el aviso de subir tu primera habilidad ya suena como los demás.', d: 'Dentro de la partida.'}
  ]},
  {id: '2026-12-28-11', f: '28 de diciembre', l: [
    {t: 'La ventana de jugadores, con el arte de cada campeón', x: 'Una carta por jugador, frente a su rival de línea, con los mismos datos de siempre: victorias, KDA, CS, hechizos, runa, etiquetas y últimas partidas. La lista de antes sigue ahí: cambias de una a otra con el botón de abajo.', d: 'Dentro de la partida, con Alt + I. También en Cuenta, en los estilos del overlay.', ve: '#cuenta', img: ['jugadores-arte', 1200, 727, 800, 860, 'Diez cartas con el arte de cada campeón: tu equipo arriba y el rival abajo']},
    {t: 'Los tres rangos de cada jugador', x: 'SoloQ, Flex y 5 contra 5, con el de la cola que estás jugando marcado en dorado. Quien tiene el nombre oculto sigue sin mostrar nada.', d: 'En la ventana de jugadores. El de 5 contra 5 llega con la versión 6.6 de la app.', ve: '#cuenta', img: ['tres-rangos', 1200, 500, 800, 860, 'Tres jugadores frente a frente, cada uno con su rango de SoloQ, Flex y 5 contra 5']}
  ]},
  {id: '2026-12-28-10', f: '28 de diciembre', l: [
    {t: 'Pasa el mouse por un objeto y mira qué hace', x: 'Sale su ficha como en LoL: cuánto cuesta, qué estadísticas da, su pasiva y su activa. En el celular, toca el objeto o mantenlo apretado.', d: 'En Builds, y en cualquier parte donde veas la imagen de un objeto.', ve: '#builds', img: ['ficha', 1200, 620, 800, 860, 'La ficha de un objeto con lo que da y su pasiva']},
    {t: 'El chat del celular dice quién escribe', x: 'En la sala y en la selección, cada mensaje lleva el nombre de quien lo mandó. Si LoL esconde los nombres, dice su línea.', d: 'En tu celular, en el chat. Desde la versión 6.5 de la app.', ve: '#cuenta/celular', img: ['chat', 1400, 736, 686, 728, 'Dos pantallas del celular: el chat de la sala con el nombre de cada persona y el botón «Elegir otro» al lado de «Bloquear»']},
    {t: 'Elige otro campeón aunque ya marcaras uno en la PC', x: 'Al lado de «Bloquear» siempre sale «Elegir otro». Marques donde marques, en la PC o en el celular, puedes cambiar de idea hasta que bloquees.', d: 'En tu celular, durante la selección.', ve: '#cuenta/celular'},
    {t: 'Los inhibidores, cada uno en su línea', x: 'LoL cambió cómo los llama y Quinteto los juntaba todos en top. Ahora ves cada inhibidor caído, y las torres del nexo, con su línea y el tiempo que les falta para volver. Las posiciones están comprobadas con el mapa de LoL.', d: 'Dentro de la partida, en Objetivos y en el minimapa.', ve: '#cuenta', img: ['inhibidores', 1000, 620, 0, 0, 'El panel de Objetivos con una torre del nexo, el inhibidor de bot y el de mid, cada uno con su tiempo']},
    {t: 'Tu misión, en puntos', x: 'El panel de misiones ya dice cuántos puntos llevas y cuál es la meta: 1.200 en top y 1.350 en mid y ADC. Es un cálculo muy cercano; el número exacto lo ves en LoL, al pasar el cursor por el ícono de tu misión.', d: 'Dentro de la partida, en Misiones.', ve: '#cuenta', img: ['misiones-puntos', 1000, 520, 0, 0, 'El panel de Misiones con los puntos que llevas y la meta de tu línea']},
    {t: 'Runas mejor escogidas', x: 'La recomendada ya no puede ser una página que casi nadie usa. Si dos ganan parecido, sale primero la que tiene más partidas detrás. Se nota, por ejemplo, con Galio.', d: 'En Builds, en el Draft y en tu build dentro de la partida.', ve: '#builds'}
  ]},
  {id: '2026-12-28-9', f: '28 de diciembre', l: [
    {t: 'Arena, completo', x: 'Tier list de campeones y de aumentos, builds con los yunques que le sirven a cada uno y un Draft que te dice quién combina con tus compañeros. Dentro de la partida, cada aumento lleva su letra con tu campeón y el panel cambia solo.', d: 'En Tier list, Builds y Draft. Dentro de la partida, desde la versión 6.4 de la app.', ve: '#tier/arena', img: ['arena', 1200, 620, 800, 860, 'La tier list de Arena, con los campeones del mejor al peor']},
    {t: 'Los yunques también llevan su letra', x: 'Al comprar un yunque de estadísticas, cada opción sale con una letra según lo que le sirve a tu campeón. Y cuando ya no te cabe nada, te dice cuántos yunques te alcanzan. En Arena también te enseña el legendario y el prismático que te convienen.', d: 'Dentro de la partida, en ARAM: Caos y en Arena.', ve: '#builds/caos', img: ['yunques', 1200, 540, 0, 0, 'Tres opciones de un yunque con Aatrox: daño de ataque S+, vida A y poder de habilidad D']},
    {t: 'Tu celular suena como LoL', x: 'La música de la cola, el sonido de partida encontrada, el aviso de tu turno y la música de la selección. Salen de tu propio LoL y suenan solo en el celular. Con el botón del parlante quitas la música, los avisos o cambias el volumen.', d: 'En tu celular, arriba a la derecha. Desde la versión 6.4 de la app.', ve: '#cuenta/celular', img: ['sonidos', 1400, 736, 686, 728, 'Dos pantallas del celular: el panel de sonido, con música, avisos y volumen, y la selección con el botón del parlante arriba']},
    {t: 'Si vendes las botas, te dice qué comprar', x: 'Quinteto ya nota cuando vendes las botas y te da otro objeto para esa casilla, sin decir «build completa» antes de tiempo. Y si ya tienes todo y te sobra oro, te ofrece venderlas para comprar un objeto más. Tú decides.', d: 'Dentro de la partida, en todos los modos.', ve: '#cuenta', img: ['botas', 1200, 620, 800, 860, 'El panel de tu build: con las botas vendidas sigue otro objeto, y con todo lleno ofrece venderlas']},
    {t: 'Cambia de campeón en ARAM desde tu celular', x: 'Después de bloquear, los campeones de la banca se quedan a la vista. Toca uno y es tuyo, y puedes volver a cambiar mientras quede tiempo.', d: 'En tu celular, en ARAM y ARAM: Caos.', ve: '#cuenta/celular', img: ['cambiar', 1400, 736, 686, 728, 'Tres pantallas del celular: tus cartas, los campeones de la banca y el cambio hecho']},
    {t: 'Las letras de los aumentos salen más rápido', x: 'Antes podían tardar más de un segundo; ahora salen casi al instante. Además, Quinteto ya conoce 70 aumentos que le faltaban, y la ventana que se abre al empezar espera a que elijas el primero para no tapar las cartas.', d: 'Al elegir aumento, dentro de la partida.', ve: '#builds/caos'}
  ]},
  {id: '2026-12-28-8', f: '28 de diciembre', l: [
    {t: 'Invita a tus amigos desde el celular', x: 'En la sala, toca «Invitar amigos». Salen los que tienen LoL abierto en la PC, con lo que hacen ahora. Ves a quién invitaste, quién ya entró y quién dijo que no.', d: 'En tu celular, en la sala. Desde la versión 6.3 de la app.', ve: '#cuenta/celular', img: ['invitar', 1046, 736, 686, 728, 'Tres pantallas del celular: el botón para invitar en la sala, la lista de amigos y la sala con una invitación enviada']},
    {t: 'Arreglado: las cartas de campeón en ARAM', x: 'Los campeones que te ofrece LoL al empezar un ARAM ahora sí le llegan a Quinteto, en la PC y en el celular.', d: 'En Draft y en tu celular. Desde la versión 6.3 de la app.', ve: '#vivo'}
  ]},
  {id: '2026-12-28-7', f: '28 de diciembre', l: [
    {t: 'Busca partida desde tu celular', x: 'Elige SoloQ, Flex, reclutamiento, casual, ARAM, ARAM: Caos o Arena, pon tus líneas y busca. También cancelas, cambias de modo o vuelves a la sala al terminar. Si LoL pone cola de baja prioridad, ves a quién hace esperar y cuánto falta.', d: 'En tu celular, desde la versión 6.2 de la app.', ve: '#cuenta/celular', img: ['cola', 1400, 736, 686, 728, 'Cuatro pantallas del celular: los modos de juego, la sala con tus líneas, la cola de baja prioridad y el chat del equipo']},
    {t: 'El chat de la sala y el de tu equipo, en el celular', x: 'Lee y escribe mientras buscas partida y durante la selección. Te marca los mensajes nuevos y, si te toca elegir, un botón te lleva al Draft. Si LoL esconde un nombre, dice «Tu jungla» o la línea que sea.', d: 'En tu celular, en «Sala» y «Equipo». Desde la versión 6.2 de la app.', ve: '#cuenta/celular'}
  ]},
  {id: '2026-12-28-6', f: '28 de diciembre', l: [
    {t: 'La mejor build lleva la etiqueta «Recomendada»', x: 'Las otras dicen «Segunda mejor», «Tercera mejor» u «Opcional», también en runas y hechizos. Si escribes contra quién juegas, la recomendada se ajusta a esos rivales y te explica por qué.', d: 'En Builds, en el Draft y en tu celular.', ve: '#builds', img: ['recom', 1200, 400, 800, 860, 'Lux contra asesinos: la recomendada empieza con Reloj de Arena de Zhonya, y debajo dice por qué']}
  ]},
  {id: '2026-12-28-5', f: '28 de diciembre', l: [
    {t: 'Builds sin números que confunden', x: 'Runas, builds, hechizos y habilidades salen igual y en el mismo orden, pero sin cantidad de partidas ni porcentajes. La primera siempre es la más recomendada.', d: 'Todo viene de OP.GG y U.GG: nunca de tus partidas ni de las de tu equipo.', ve: '#builds', img: ['sinnum', 1200, 860, 800, 860, 'Builds de Rek\'Sai: dos builds, runas y hechizos, sin porcentajes ni partidas']},
    {t: 'Lo del equipo, solo en Equipos', x: 'Perfil, Draft, Builds y Tier list ahora son solo tuyos. El draft de los cinco, el historial, el review y el informe del equipo están juntos en Equipos.', d: 'No se borró nada: el draft de los cinco ahora se llama «Draft en vivo».', ve: '#equipos'}
  ]},
  {id: '2026-12-28-4', f: '28 de diciembre', l: [
    {t: 'Builds abre antes', x: 'Las builds se piden desde el primer instante, y si no han cambiado no se bajan otra vez. Se nota más con internet lento y cuando vuelves a entrar.', d: 'En la página y en la app. Las builds son las mismas de siempre.', ve: '#builds', img: ['buildsya', 1200, 560, 0, 0, 'Con internet lento: la primera vez baja de 6,2 a 4,6 segundos, y al volver, de 2,4 a 1,2']}
  ]},
  {id: '2026-12-28-3', f: '28 de diciembre', l: [
    {t: 'Buscar y aceptar partida se ve épico en tu celular', x: 'Tus campeones más jugados salen a pantalla completa mientras esperas, con el tiempo que llevas buscando y tu meta para la partida. Al encontrarla, el botón «Aceptar» queda grande y cinco gemas se apagan para marcar cuánto te queda.', d: 'En tu celular, con la versión 6.0 de la app o más nueva. No tienes que actualizar nada.', ve: '#cuenta/celular', img: ['espera', 1200, 860, 800, 860, 'Tres pantallas del celular: en la sala, buscando partida y partida encontrada con el botón Aceptar']}
  ]},
  {id: '2026-12-28-2', f: '28 de diciembre', l: [
    {t: 'Quinteto abre más rápido', x: 'La página ya no pide decenas de archivos para empezar, y cada pestaña se prepara cuando la abres. Antes, a veces se quedaba cargando sin terminar. Se nota más en celulares.', d: 'En la página, en la app y en el celular. No tienes que actualizar nada.', img: ['rapido', 1200, 560, 0, 0, 'Antes y ahora al abrir: de 87 archivos a 5, y de 1,2 a 0,9 segundos de trabajo en un celular lento']}
  ]},
  {id: '2026-12-28-1', f: '28 de diciembre', l: [
    {t: 'El Draft completo, ahora en tu celular', x: 'Es el mismo Draft de la PC: recomendados, tu equipo, el rival y la build entera, con todas las opciones de runas, hechizos y objetos. Lo que tocas en el celular cambia en la PC, y al revés.', d: 'En tu celular, durante la selección. Desde la versión 6.1 de la app sale todo.', ve: '#cuenta/celular', img: ['celdraft', 1400, 736, 686, 728, 'Cuatro pantallas del celular: los recomendados, un cambio de orden, las runas y el equipo']},
    {t: 'Acepta o pide cambios desde el celular', x: 'Orden de selección, línea y campeón. Si un compañero te lo pide, suena y salen los botones para aceptar o rechazar. En ARAM también eliges tu carta, tomas de la banca y relanzas.', d: 'En tu celular, en «Equipo». Desde la versión 6.1 de la app.', ve: '#cuenta/celular'},
    {t: 'El celular estrena diseño', x: 'Tu campeón a pantalla completa con el aspecto que llevas, los diez jugadores en rombos y el tiempo siempre a la vista. Usa los colores del tema que tengas en la PC. Y si se corta el internet, se pone al día solo.', d: 'En tu celular.', ve: '#cuenta/celular'}
  ]},
  {id: '2026-12-27-26', f: '27 de diciembre', l: [
    {t: 'Maneja LoL desde tu celular', x: 'Acepta la partida, elige o banea, cambia de aspecto, pon las runas y la build, y escribe a tus amigos aunque no estés frente a la PC. Te avisa cuando hay partida aunque tengas la pantalla apagada. Lee el código con la cámara y listo. Quinteto y LoL se quedan abiertos en la PC, y nada pasa si no lo tocas tú.', d: 'En la app, en Cuenta, en «LoL desde tu celular». Desde la versión 6.0.', ve: '#cuenta/celular', img: ['celular', 1400, 734, 686, 728, 'Aceptar la partida, elegir campeón, poner la build con su aspecto y escribir a un amigo']},
    {t: 'ARAM: Caos ya tiene su propio overlay', x: 'Se pone solo al entrar a ese mapa y quita lo que ahí no sirve: dragones, centinelas y CS. Ves tus aumentos y en qué nivel llega el próximo, tu build, y al morir todo lo que te alcanza para comprar. El de la Grieta queda igual, y cada uno guarda sus ajustes.', d: 'En la partida, con Tab y con Alt + P. Se ajusta en Cuenta, en «Overlay de cada mapa». Desde la versión 6.0.', ve: '#cuenta', img: ['ocaos', 1200, 675, 0, 0, 'Ejemplo en ARAM: Caos: el oro, tus aumentos con su letra, las habilidades y la build']},
    {t: 'ARAM: Caos: qué tan bueno es cada aumento', x: 'Cuando eliges aumento, cada carta lleva su letra con tu campeón, de S+ a D. Son las mismas letras de Builds. Si no hay datos, lo dice.', d: 'En la partida, desde la versión 6.0 de la app. Se apaga en Ajustes, en «Letra de cada aumento».', ve: '#cuenta', img: ['aumentos', 1200, 540, 0, 0, 'Ejemplo con Jinx: tres cartas con sus letras S+, A y B']},
    {t: 'ARAM: Caos: qué pide la misión de tu aumento', x: 'Con Tab ves qué hacer, qué objetos te faltan y qué ganas. Quinteto toma la carta donde estaba tu ratón al elegir; si se equivoca, la cambias con un clic.', d: 'En la partida, en «Tus aumentos» con Tab, desde la versión 6.0 de la app.', ve: '#cuenta', img: ['misaum', 700, 720, 0, 0, 'Ejemplo: el Sombrero de Wooglet pide dos objetos y ya tienes uno']},
    {t: 'Primera vez en Quinteto: una sola cosa', x: 'Quien entra por primera vez ve lo primero que le conviene corregir y qué hacer en su próxima partida. Después sale el perfil completo.', d: 'En Perfil, solo la primera vez.', img: ['primera', 681, 425, 0, 0, 'Ejemplo: pones poca visión, tu meta y qué hacer en la próxima partida']}
  ]},
  {id: '2026-12-27-25', f: '27 de diciembre', l: [
    {t: 'Reportar o sugerir', x: '¿Algo falla, un dato está mal o tienes una idea? Escríbelo y, si quieres, agrega una captura. Ves en qué va y, cuando quede listo, te avisamos aquí mismo.', d: 'En Cuenta y al final de todas las pantallas.', ve: '#cuenta'},
    {t: 'Actualizar la app con un toque', x: 'Cuando haya una versión nueva sale el botón «Actualizar»: la app se instala, se cierra y se abre sola en la misma pantalla. Si estás jugando, espera a que termine la partida.', d: 'Arriba, en la app de Windows.'}
  ]},
  {id: '2026-12-27-24', f: '27 de diciembre', l: [
    {t: 'Aviso cuando estás bajo de vida o de maná', x: 'Sale cuando ya terminó la pelea, no en medio. Te dice cuánta vida te queda y si te alcanza para comprar algo o si llegas a tiempo al próximo objetivo.', d: 'En la partida, desde la versión 5.9 de la app.'},
    {t: 'Corregir a tiempo', x: 'Al volver de una muerte, un solo consejo: si el mismo rival ya te mató dos veces, si moriste con mucho oro o si perdieron un objetivo mientras volvías. También avisa cuando faltan dos o más de tu equipo.', d: 'En la partida.'},
    {t: 'El rival que se adelanta, desde el minuto 4', x: 'Ya no espera a que lleve cuatro bajas: compara sus bajas, súbditos y nivel con los de quien juega en su línea. Te dice qué objeto sirve y con qué pieza empezar. Tu build no cambia hasta que lo aceptes.', d: 'En la partida, con Tab.'},
    {t: 'Aviso antes de que acabe un buff', x: '30 segundos antes de que se termine el de Barón o el de Anciano, tuyo o del rival.', d: 'En la partida.'},
    {t: 'Qué ganaron con cada Barón', x: 'Cuántas torres, inhibidores y oro sacaron mientras duró el buff, y cuándo no lo aprovecharon.', d: 'En Review, en «Qué pasó en la partida».', ve: '#yo/review'}
  ]},
  {id: '2026-12-27-23', f: '27 de diciembre', l: [
    {t: 'Review: una sola cosa para corregir', x: 'Arriba queda un solo consejo, con los dos momentos que más costaron. Lo demás sigue ahí, cerrado con su título: tus números, dónde moriste, los diez jugadores y el draft.', d: 'En Perfil, en «Review».', ve: '#yo/review'},
    {t: 'Cuánto costó cada muerte', x: 'Al lado de tus muertes más caras ves lo que el rival ganó después: dragón, torres u oro. No todo es por esa muerte, pero te dice cuál evitar primero.', d: 'En Review, en «Dónde moriste».', ve: '#yo/review'},
    {t: 'Mi progreso, en un solo lugar', x: 'Junta Informe y Estadísticas: si estás mejorando, tu paso de ahora y qué se repite en tus últimas derrotas y casi no cuando ganas.', d: 'En Perfil, en «Mi progreso».', ve: '#yo/informe'},
    {t: 'Básico, Normal o Completo', x: 'Elige con un toque cuánto quieres ver dentro del juego. Si ya usabas la app, todo sigue como lo tenías.', d: 'En Cuenta, en «Cuánto quieres ver en el juego». También en los ajustes de la partida.', ve: '#cuenta'},
    {t: 'Cuánto le queda al buff de Barón y de Anciano', x: 'La cuenta sale también sobre el minimapa, sin tocar Tab: azul si es de tu equipo, rojo si es del rival. En Objetivos sale arriba con la cara de los campeones que lo llevan, de tu equipo o del rival; quien muere lo pierde y se apaga.', d: 'En la partida, en el minimapa y arriba en «Objetivos».'},
    {t: 'Los CS, como los da LoL', x: 'LoL los entrega de 10 en 10 y así salen ahora. Ya no se calcula el número de en medio.', d: 'En la partida.'}
  ]},
  {id: '2026-12-27-22', f: '27 de diciembre', l: [
    {t: 'Tu camino: un error a la vez', x: 'Quinteto revisa tus partidas minuto a minuto y elige lo que más te conviene corregir en tu línea: farmeo, muertes, posición, visión, objetivos o peleas. Las metas salen de lo que hacen los jugadores de Maestro. Con 7 de 10 partidas cumplidas pasas al siguiente paso.', d: 'En Perfil, arriba. También antes de jugar y durante la partida, con la app.', ve: '#yo', img: ['camino', 1163, 724, 343, 547, 'El primer paso, qué hacer en la próxima partida y cómo juega por tramos']},
    {t: 'Dónde se fue tu paso', x: 'Después de cada partida ves si lo cumpliste, en qué minutos falló, lo que sí hiciste bien y qué hacer en la próxima.', d: 'En Review, en cada partida tuya.', ve: '#yo/review'},
    {t: 'La app de Windows se puede descargar', x: 'Windows Defender puede dar una falsa alarma: el aviso explica por qué y qué hacer.', d: 'En la computadora, con la flecha de descarga de arriba.'}
  ]},
  {id: '2026-12-27-21', f: '27 de diciembre', l: [
    {t: 'Consejos para los diez jugadores', x: 'Cada jugador de la partida trae sus pros, sus contras y qué hacer la próxima. Antes solo salían para ti y tu equipo guardado. También puedes ver a los cinco rivales.', d: 'En Review, en «Jugador por jugador». Arriba eliges tu equipo o el rival.', ve: '#yo/review'}
  ]},
  {id: '2026-12-27-20', f: '27 de diciembre', l: [
    {t: 'Tu perfil, más corto en el celular', x: 'Cada partida ocupa tres renglones y se abre al tocarla. Lo demás queda cerrado con su título y un resumen. Lo que abras se queda abierto la próxima vez.', d: 'En Perfil, desde el celular. En la computadora sigue igual.', ve: '#yo'}
  ]},
  {id: '2026-12-27-19', f: '27 de diciembre', l: [
    {t: 'Objetivos que se llevó el rival', x: 'En cada partida ves qué dragones, larvas, Heraldo o Barón perdieron y si alguien de tu equipo acababa de morir. Con la app, «Ver» abre la repetición en ese momento.', d: 'En Perfil, al abrir una partida del historial, debajo de tus muertes.', ve: '#yo'},
    {t: 'Aviso al completar tu misión', x: 'Solo cuando te deja algo nuevo: al ADC le cabe un objeto más, a la jungla le mejora el Castigo y en mid puedes mejorar tus botas.', d: 'Sale en la partida junto con «Ya te alcanza».'},
    {t: 'Repaso general de la página', x: 'Builds ya no salta al cargar en el celular, la página descarga menos y la Tier list ya no enseña secciones de equipo a quien no tiene uno.', d: 'Ya está puesto.'}
  ]},
  {id: '2026-12-27-18', f: '27 de diciembre', l: [
    {t: 'La misión de cada línea, en un panel', x: 'Cuánto lleva cada quien de tu equipo, cuánto te falta y qué ganas al completarla. LoL no da ese número: Quinteto lo calcula con súbditos, bajas y objetivos, y por eso lleva una ~. Suele acertar con cerca de un minuto de diferencia.', d: 'En la partida, con Tab, debajo de «Tu partida». En Ajustes eliges si sale siempre o nunca.', ve: '#ajustes', img: ['misiones', 1460, 540, 0, 0, 'El panel de misiones en los estilos Constelación y Arcade']},
    {t: 'Antes de jugar, lo que más se repite', x: 'Al buscar partida, además de tu meta, ves dónde o cuándo estás muriendo de más en los últimos 7 días y qué hacer. Sale solo si de verdad se repite.', d: 'En la app, al entrar en cola.', img: ['antes-semana', 444, 326, 0, 0, 'Ejemplo: 8 de 14 muertes fueron cerca del dragón']},
    {t: '¿Qué harías distinto?', x: 'Debajo de tus muertes marcas con un toque lo que cambiarías. Si se repite en la semana, te lo recordamos antes de jugar. Se guarda solo en tu dispositivo.', d: 'En Perfil, al abrir una partida tuya del historial.', ve: '#yo', img: ['distinto', 940, 174, 0, 0, 'Los seis botones para anotar qué harías distinto']},
    {t: 'Tarjeta de visión para soportes', x: 'Donde las demás líneas ven sus CS por minuto, un soporte ve ahora sus puntos de visión y cuántos lleva por minuto.', d: 'Se mueve o se quita como la de CS.'}
  ]},
  {id: '2026-12-27-17', f: '27 de diciembre', l: [
    {t: 'Quinteto también se viste de Arcade', x: 'Un tema nuevo para la página y la ventana de la app: letras de máquina de videojuegos, marcos de píxeles y botones amarillos. Los demás temas siguen igual.', d: 'En Cuenta, en «Tema de Quinteto».', ve: '#cuenta', img: ['arcade-pagina', 1000, 590, 0, 0, 'La pantalla de Builds con el tema Arcade']}
  ]},
  {id: '2026-12-27-16', f: '27 de diciembre', l: [
    {t: 'Si juegas soporte, qué mejora elegir', x: 'Cuando tu objeto de soporte ya se puede mejorar, sale un aviso con la que más te conviene en esa partida y por qué. También está en «Tu build», en «Mientras vuelves», en Builds y en la lista de objetos de LoL.', d: 'En la partida sale solo. Para verlo antes, en Builds, con un campeón de soporte.', ve: '#builds/soporte', img: ['soporte', 584, 440, 0, 0, 'Ejemplo: con Nami, el panel sugiere Tejesueños']},
    {t: '«Tu partida» para soportes', x: 'En lugar de CS por minuto, un soporte ve sus puntos de visión, en cuántas bajas participa comparado con su rango y si trae centinela de control.'},
    {t: 'El estilo Arcade, mucho más arcade', x: 'Letras de máquina de videojuegos en todos los paneles y avisos, y los doce avisos con su propia versión en 8 bits. Los sonidos de los demás estilos no cambian.', d: 'En la app, en Ajustes, en «Estilo dentro del juego».', ve: '#ajustes', img: ['arcade', 1114, 544, 0, 0, 'El panel de oro y el de build con el estilo Arcade']}
  ]},
  {id: '2026-12-27-15', f: '27 de diciembre', l: [
    {t: 'Tus muertes de la semana, en un mapa', x: 'Debajo de tus mejores peleas ves dónde moriste. Si algo se repite más de lo normal, sale en rojo con un consejo para evitarlo. Así tienes juntas la jugada que te conviene buscar y la que te conviene evitar.', d: 'En Perfil, en «Mi progreso», dentro de «Tu semana».', ve: '#yo/informe', img: ['muertes', 490, 357, 0, 0, 'Ejemplo: siete de ocho mejores peleas y cincuenta de noventa muertes cerca del dragón']}
  ]},
  {id: '2026-12-27-14', f: '27 de diciembre', l: [
    {t: 'Qué tienen en común tus mejores peleas', x: 'El resumen de la semana junta hasta ocho de tus mejores peleas en un mapa. Si algo se repite, te dice qué jugada buscar más. Si no, te lo dice también.', d: 'En Perfil, en «Mi progreso», dentro de «Tu semana». Con tres peleas ya sale.', ve: '#yo/informe', img: ['peleas', 490, 435, 0, 0, 'Ejemplo: ocho peleas en el mapa; seis fueron antes del minuto 14']}
  ]},
  {id: '2026-12-27-13', f: '27 de diciembre', l: [
    {t: 'Tu mejor momento', x: 'Cada partida te enseña la pelea en la que más pesaste: a quién mataste, dónde fue, qué ganó tu equipo después y qué hiciste bien. Si no hubo ninguna que destacar, no sale.', d: 'En Perfil, al abrir una partida del historial, y en «Review» al terminar. En la app puedes verlo en la repetición.', ve: '#yo', img: ['momento', 863, 297, 623, 321, 'Ejemplo: dos bajas en una pelea, el lugar en el mapa y la torre que cayó después']}
  ]},
  {id: '2026-12-27-12', f: '27 de diciembre', l: [
    {t: 'Dos estilos nuevos para el juego: Tinta y Arcade', x: 'Se suman a Constelación, Hextech y Competitivo. Cada estilo tiene ahora su propio sonido al subir de nivel, y la R lleva una animación más grande en los niveles 6, 11 y 16. Tu estilo no cambia solo.', d: 'En Ajustes, en «Estilo dentro del juego». Con «Ver y oír» lo pruebas antes de elegir.', ve: '#cuenta', img: ['estilos5', 880, 776, 626, 700, 'La animación de la R en los cinco estilos y dos avisos a la vez']},
    {t: 'Dos avisos a la vez', x: 'Si dos avisos llegan juntos, el segundo sale debajo del primero y ya no tiene que esperar. Nunca hay más de dos.', d: 'Dentro de la partida. No hay que activar nada.'}
  ]},
  {id: '2026-12-27-11', f: '27 de diciembre', l: [
    {t: 'Cuándo parar', x: 'Si tus partidas muestran que ganas menos después de dos derrotas seguidas, Quinteto te lo dice al buscar otra. Si te va igual, no te avisa.', d: 'En la app, abajo a la izquierda, mientras esperas en cola. Tus números están en Perfil, en «Mi progreso».', ve: '#yo/informe', img: ['parar', 880, 560, 626, 710, 'Ejemplo: tres clasificatorias perdidas seguidas y cuánto gana esa persona cuando sigue']}
  ]},
  {id: '2026-12-27-10', f: '27 de diciembre', l: [
    {t: 'Ver esta muerte', x: 'Toca «Ver» junto a una de tus muertes: LoL baja la repetición de esa partida y Quinteto la abre 20 segundos antes. Sirve para las partidas del parche actual.', d: 'En la app 5.8, en Perfil, al abrir una partida del historial.', ve: '#yo', img: ['muerte', 928, 520, 614, 836, 'Ejemplo: cinco muertes en el mapa y, al lado de cada una, el botón para verla en la repetición']}
  ]},
  {id: '2026-12-27-9', f: '27 de diciembre', l: [
    {t: '¿Te sirvió practicar?', x: 'Haz el ejercicio de tu meta y toca «Ya lo practiqué». Diez partidas después, Quinteto compara ese número con el de antes y te dice si cambió. Si no cambió, te propone otro ejercicio.', d: 'En Perfil, dentro de «Tu plan de la semana».', ve: '#yo/informe', img: ['practica', 880, 682, 656, 1384, 'Ejemplo: un ejercicio practicado y, debajo, el número de antes y el de ahora']}
  ]},
  {id: '2026-12-27-8', f: '27 de diciembre', l: [
    {t: 'Antes de jugar', x: 'Al buscar partida, Quinteto te recuerda tu meta, lo que más se te repite y qué hacer. Se quita solo al empezar la selección. Con «Hoy no» descansa hasta mañana.', d: 'En la app, abajo a la izquierda, mientras esperas en cola. Se apaga en «Ajustes de la app».', ve: '#yo', img: ['antes', 880, 550, 656, 688, 'Ejemplo: la meta de cinco muertes o menos y, debajo, el error que más se repite']}
  ]},
  {id: '2026-12-27-7', f: '27 de diciembre', l: [
    {t: 'Tu meta sale de lo que empeoró', x: 'Si algo bajó claramente, esa pasa a ser tu única meta de la semana. Al abrir el review de una partida, te dice si la cumpliste. Si elegiste una meta a mano, se respeta.', d: 'En Perfil, en «Mi progreso» y en «Review».', ve: '#yo/informe'},
    {t: 'Resumen de la semana', x: 'Cómo te fue, qué salió mejor, qué salió peor y tu mejor partida. También puedes ver la semana pasada.', d: 'En Perfil, en la pestaña «Mi progreso».', ve: '#yo/informe', img: ['semana', 905, 589, 686, 918, 'Ejemplo: la meta de la semana y, al lado, qué salió mejor y qué salió peor']},
    {t: 'En quién apoyarte', x: 'Con qué campeones rindes, cuáles practicar y cuáles dejar por ahora. Siempre con la razón en números y con cinco partidas o más de cada uno.', d: 'En Perfil, en la pestaña «Campeones».', ve: '#yo', img: ['tuscamp', 905, 400, 686, 1136, 'Ejemplo: un campeón que rinde, uno para practicar y uno para dejar por ahora']},
    {t: 'Cómo adaptarte', x: 'Qué cambia en tus partidas cuando van ganando, parejos o perdiendo, y contra qué equipos te cuesta más: tanques, asesinos, mucho control o daño de lejos.', d: 'En Perfil, en «Mi progreso». En la partida sale una línea en «Mientras vuelves» y, en el Draft, un aviso si ese tipo de equipo te cuesta.', ve: '#yo/informe', img: ['adapta', 905, 593, 686, 830, 'Ejemplo: qué cambia entre ganar y perder según cómo va la partida, y el historial contra cada tipo de equipo']}
  ]},
  {id: '2026-12-27-6', f: '27 de diciembre', l: [
    {t: '¿Estás mejorando?', x: 'Compara tus últimas partidas con las de antes, en la misma línea: qué mejoraste, qué empeoraste y cómo corregirlo. Si el cambio todavía es pequeño, dice «Por confirmar».', d: 'En Perfil, en la pestaña «Mi progreso».', ve: '#yo/informe', img: ['progreso', 905, 416, 686, 1040, 'Ejemplo: menos muertes y más CS que antes, y menos centinelas']},
    {t: 'Tu error más repetido, antes de jugar', x: 'Al elegir campeón, una línea te recuerda lo que más se te repite con ese campeón y qué hacer. Si nada se repite, no sale.', d: 'En el Draft, junto a «La línea».', ve: '#vivo'},
    {t: '«Mientras vuelves», a tu gusto', x: 'Ese panel ya se mueve, cambia de tamaño y se puede fijar para verlo siempre.', d: 'En la partida, con Tab mientras vuelves. También en Alt+O, con «Acomodar minimapa y tarjetas».', img: ['vuelves', 360, 248, 0, 0, 'El panel con el botón Fijar arriba y la esquina para cambiar el tamaño']},
    {t: 'Quinteto sigue tu cuenta de LoL', x: 'Si entras a LoL con otra de tus cuentas guardadas, Quinteto cambia solo a esa. Nunca lo hace en la selección ni en la partida, y si eliges otra a mano, la respeta.', d: 'En la app de Windows. Tus cuentas están en Cuenta.', ve: '#cuenta'}
  ]},
  {id: '2026-12-27-5', f: '27 de diciembre, app 5.7', l: [
    {t: 'Cambia entre tus cuentas', x: 'Si tienes más de una cuenta de LoL, guárdalas todas en este dispositivo y pasa de una a otra con un toque. Cada una tiene su perfil, su review, su informe y sus equipos. Hasta cuatro por persona, sin otra invitación.', d: 'En Cuenta, con «Agregar otra cuenta». Después también sale arriba en tu perfil.', ve: '#cuenta', img: ['cuentas', 720, 269, 0, 0, 'Ejemplo con nombres inventados: dos cuentas guardadas y el botón para cambiar']},
    {t: 'Quinteto ya vive en quinteto.app', x: 'La página y la app de Windows usan su propia dirección. Tu cuenta, tus ajustes y tus equipos pasan solos: no hay que entrar otra vez.', d: 'La app cambia al reiniciarla con la versión 5.7.'}
  ]},
  {id: '2026-12-27-4', f: '27 de diciembre', l: [
    {t: 'Tu review, sin necesidad de equipo', x: 'Cada partida con líneas tiene su propio review, centrado en ti: qué falló, qué salió bien, qué hacer la próxima vez y tus números contra tu rival. También están los momentos clave, los diez jugadores y el draft.', d: 'En Perfil, en la pestaña «Review», o con «Ver review» en cualquier partida.', ve: '#yo/review', img: ['mireview', 905, 434, 0, 0, 'Ejemplo de review: lo que falló, lo que salió bien y qué hacer la próxima partida']},
    {t: 'Tu informe', x: 'Los errores que más se repiten en tus últimas partidas, cómo terminas cuando pasan y cuando no, lo que ya haces bien y tus mejores marcas.', d: 'En Perfil, en la pestaña «Mi progreso».', ve: '#yo/informe'},
    {t: 'Equipos solo para sus miembros', x: 'En Equipos ves únicamente los tuyos. Si todavía no tienes, ahí mismo creas uno e invitas a tus amigos.', d: 'En la pestaña «Equipos».', ve: '#equipos'}
  ]},
  {id: '2026-12-27-3', f: '27 de diciembre, app 5.6', l: [
    {t: 'Tus compañeros, con su nombre', x: 'El Draft ya no dice «Compañero»: muestra el nombre de quien va en cada línea y qué campeón le conviene, según lo que juega. Donde LoL esconde los nombres, como en SoloQ, no se buscan.', d: 'En el Draft, en «Nuestro equipo». Hace falta la app 5.6, que se instala sola al reiniciarla.', ve: '#vivo', img: ['companeros', 582, 466, 0, 0, 'Ejemplo con nombres inventados: quién va en cada línea y su mejor campeón']}
  ]},
  {id: '2026-12-27-2', f: '27 de diciembre', l: [
    {t: 'Counters de lo que elige el rival', x: 'Debajo de cada campeón rival salen los que mejor le ganan en su línea y su porcentaje. Los que ya juega quien va en esa línea llevan borde dorado, y no salen los baneados ni los tomados.', d: 'En el Draft, en la columna «Rival».', ve: '#vivo', img: ['counters', 540, 262, 0, 0, 'Malphite en el rival, con los tres campeones que mejor le ganan y su porcentaje']}
  ]},
  {id: '2026-12-27-1', f: '27 de diciembre, app 5.5', l: [
    {t: 'Conoce a tus rivales en Clasificatorias de 5', x: 'Donde LoL enseña los nombres de los rivales, el Draft muestra su rango y los campeones que más juegan. Si LoL esconde un nombre, no se busca.', d: 'En el Draft, en la columna «Rival». Hace falta la app 5.5, que se instala sola al reiniciarla.', ve: '#vivo', img: ['rivales', 802, 598, 0, 0, 'Ejemplo con nombres inventados: rango y campeones más jugados de cada rival']},
    {t: 'Reconoce tu build completa', x: 'Lo que compras por tu cuenta también cuenta como tu build. Con todos los espacios llenos, te dice qué elixir comprar y te avisa cuando te alcanza.', d: 'Durante la partida, en «Tu build» (con Tab) y en «Mi build» (Alt + O).'},
    {t: 'Los jugadores cargan más rápido', x: 'El rango y los campeones de cada quien salen primero, y las partidas recientes llegan después.', d: 'Al empezar la partida, en «Jugadores» (Alt + I).'}
  ]},
  {id: '2026-12-26-2', f: '26 de diciembre', l: [
    {t: 'Tu línea', x: 'Tres frases contra tu rival directo: quién lleva la ventaja, qué habilidad cuidar y cómo te ha ido contra ese campeón.', d: 'En el Draft y en «Mi build» (Alt + O). Al empezar la partida sale también un aviso corto, sin sonido.', ve: '#vivo', img: ['tu-linea', 1320, 394, 634, 824, 'Ejemplo de Shyvana contra Jarvan IV: van parejos, cuidado con su Q, y vas 1-3 contra ese campeón']},
    {t: 'Pide cambiar de turno', x: 'Si te toca elegir antes que tu rival y a tu campeón todavía le pueden responder, te dice con quién conviene cambiar. El cambio lo haces tú en LoL.', d: 'En el Draft, en Flex, SoloQ y reclutamiento.', ve: '#vivo', img: ['turno', 1320, 216, 634, 560, 'Aviso: pide cambiar de turno con quien va de soporte']},
    {t: 'Tu build se adapta al rival', x: 'Mira lo que compran los rivales y te sugiere un objeto para responder. Es opcional: aceptas o dices «Ahora no», y puedes deshacerlo.', d: 'Durante la partida, en «Tu build» (con Tab) y en «Mi build» (Alt + O).', img: ['rival', 1174, 690, 0, 0, 'Dos rivales compraron 265 de armadura y Quinteto sugiere Recuerdos de Lord Dominik']},
    {t: 'La poción de la jungla y el elixir', x: 'En jungla, la build ya incluye la poción del inicio. Y cuando completas tus objetos, te sugiere el elixir que te sirve.', d: 'La poción, en Builds. El elixir, durante la partida.', ve: '#builds', img: ['jungla', 1130, 370, 700, 370, 'Build de jungla que empieza con la mascota y una poción']}
  ]},
  {id: '2026-12-26-1', f: '26 de diciembre, app 5.4', l: [
    {t: 'La misma build en todos lados', x: 'La que pones en LoL es la que ves con Tab, en «Mi build» y en la página.'},
    {t: 'CS del rival', x: 'Te avisa cuando LoL no cuenta todos los CS de un rival, en vez de comparar con un número falso.'},
    {t: 'Listas de objetos', x: 'La app hace espacio sola cuando LoL se llena de listas.'},
    {t: 'Review para todos los equipos', x: 'Los equipos creados en Quinteto también tienen el Review visual.'},
    {t: 'El Draft explica sus cambios', x: 'Cuando cambia el consejo, te dice por qué.'}
  ]},
  {id: '2026-12-25-1', f: '25 de diciembre', l: [
    {t: 'Sonidos nuevos', x: 'Cada aviso suena a lo que avisa.'},
    {t: 'Torres del nexo', x: 'Un aviso cuando están por volver.'},
    {t: 'Buscar jugadores', x: 'Ahora en todas las regiones.'}
  ]}
];
const K = 'quinteto-nov', lee = () => { try { return localStorage.getItem(K); } catch { return NOV[0].id; } }, pon = () => { try { localStorage.setItem(K, NOV[0].id); } catch {} };
/* cuántos bloques no ha visto. Sin registro o con uno que ya no está en la lista, solo el último */
export const faltan = v => { const i = NOV.findIndex(n => n.id === v); return i < 0 ? 1 : i; };
let e = null, C = {ocupado: () => false}, reloj = 0, espera = 0;
const foto = ([f, w, h, cw, ch, alt]) => '<picture>' + (cw ? '<source media="(max-width:560px)" srcset="img/novedades/' + f + '-cel.webp' + VER + '" width="' + cw + '" height="' + ch + '">' : '') + '<img src="img/novedades/' + f + '.webp' + VER + '" width="' + w + '" height="' + h + '" alt="' + alt + '" decoding="async"></picture>';
const cosa = c => '<li><h4>' + c.t + '</h4><p>' + c.x + '</p>' + (c.img ? foto(c.img) : '') + (c.d ? '<p class="nvd"><b>Dónde:</b> ' + c.d + '</p>' : '') + (c.ve ? '<a href="' + c.ve + '" aria-label="Ver ' + c.t + '">Verlo</a>' : '') + '</li>';
const bloque = (n, h) => '<section>' + (h ? '<p class="nvf">' + n.f + '</p>' : '') + '<ul' + (n.l.some(c => c.img) ? '' : ' class="nvs"') + '>' + n.l.map(cosa).join('') + '</ul></section>';
/* n: cuántos bloques van abiertos. Los demás quedan guardados abajo */
function abre(n) {
  if (e?.open) return; clearTimeout(espera); espera = 0;
  if (!e) {
    e = document.createElement('dialog'); e.id = 'novd'; e.setAttribute('aria-labelledby', 'novt'); document.body.append(e);
    e.addEventListener('click', x => { if (x.target === e || x.target.closest('[data-nvx],a[href]')) cierra(); });
    e.addEventListener('cancel', () => pon());
    e.addEventListener('close', () => clearInterval(reloj)); // no marca nada: quien lo cierra es cierra() o Escape
  }
  const ya = NOV.slice(0, n), mas = NOV.slice(n);
  e.innerHTML = '<div class="nv0"><h3 id="novt" tabindex="-1">Novedades de Quinteto</h3><button type="button" class="tux" data-nvx aria-label="Cerrar">×</button></div><div class="nv1">' + ya.map(b => bloque(b, true)).join('')
    + (mas.length ? '<details><summary>Cambios anteriores</summary>' + mas.map(b => bloque(b, true)).join('') + '</details>' : '')
    + '</div><div class="nv2"><small>Las vuelves a ver en Cuenta.</small><button type="button" class="main" data-nvx>Entendido</button></div>';
  e.showModal(); e.querySelector('.nv1').scrollTop = 0; e.querySelector('h3').focus({preventScroll: true});
  // si empieza una selección o una partida se quita, y queda pendiente
  reloj = setInterval(() => { if (C.ocupado()) { e.close(); if (lee() !== NOV[0].id) avisa(C, 15000); } }, 1000);
}
function cierra() { pon(); e.close(); }
const libre = () => !C.ocupado() && !document.hidden && !document.querySelector('dialog[open],#tuto') && !document.documentElement.hasAttribute('data-tour');
/* se llama al cambiar de pestaña. A quien llega por primera vez le toca el tutorial, no esto */
export function avisa(c, ms = 2500) {
  C = c; const v = lee(); if (v === null && !c.conocida) return pon(); if (v === NOV[0].id || espera || e?.open) return;
  espera = setTimeout(() => { espera = 0; if (lee() === NOV[0].id) return; if (libre() && !/^#(unirse|beta|equipo|buscar)\b/.test(location.hash)) abre(faltan(lee())); else avisa(C, 15000); }, ms);
}
document.addEventListener('click', x => { if (x.target.closest('[data-nov]')) abre(1); });
