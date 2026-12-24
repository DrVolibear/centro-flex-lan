# Quinteto

Perfiles, partidas y equipos de League of Legends: drafts, builds, errores que se repiten y qué mejorar. Antes se llamaba «Centro de Flex LAN»; la dirección es la misma.

- `index.html`, `css/`, `js/`: la página, sin compilación.
- `js/analisis.js`: reglas del review de cada partida y de las sugerencias de campeones.
- `js/celular.js`, `sw.js`, `manifest.webmanifest`: la app para celular (se instala desde el navegador y abre sin internet).
- `js/perfiles.js`: perfiles, búsqueda, cuentas y equipos por invitación. Sus datos viven en `servidor/quinteto.js`, no en Firebase. `quinteto/` solo lleva a esta misma página.
- `js/campeones.js`: nombres, fotos y aportes de cada campeón.
- `js/pl.js`: PL de cada partida. El servidor compara el rango de antes y de después; Riot no publica ese dato.
- `js/encaje.js`: cómo encaja un campeón con cada compañero y contra cada rival, con su motivo. Las parejas se leen de OP.GG al momento.
- `js/metas.js`: metas por jugador y cómo van cada semana. Las que fija el equipo se guardan con las listas (`pools/meta-<jugador>`).
- `js/opciones.js`: runas, hechizos, builds y habilidades de cada campeón por rango, cola, servidor y rival. Las lee de OP.GG al momento; `datos/builds.json` es el respaldo y trae los nombres de objetos y runas.
- `datos/datos.json`: números de OP.GG de cada jugador. Se renueva a diario.
- `js/tier.js`: tier list con números de OP.GG en vivo y letras de U.GG (`js/ugg.js`) o calculadas a su manera; de ahí salen también los roles de cada campeón. `datos/tier.json` es la copia de respaldo (`herramientas/leer-tier.mjs`).
- `datos/caos.json`: campeones, aumentos con su tier y builds de ARAM: Caos (`herramientas/leer-caos.mjs`).
- `js/plantel.js` y `js/editor.js`: jugadores y cuentas del equipo, que se editan en la página y se guardan en `pools/plantel`. El servidor y las tareas de GitHub leen las cuentas de ahí.
- `datos/partidas.json` y `datos/builds.json`: copia de respaldo. Lo más nuevo está en la rama `datos`, que renueva sola `.github/workflows/datos.yml` (partidas cada 15 minutos, builds cada día). Además, la tarea diaria del autor las renueva en `datos/`. Los nombres e íconos los lee la página de Riot cuando sale un parche nuevo (`js/catalogo.js`).
- `terminos/`, `privacidad/`: páginas legales en español e inglés. Si cambia qué se guarda o por cuánto tiempo (`alarm` en `servidor/quinteto.js`), hay que actualizarlas junto con su fecha.
- `herramientas/`: lectores que se ejecutan en el navegador (`leer-*.js`), receptor local (`recibir.mjs`) y unión de datos (`aplicar.mjs`).
- `js/config.js`: datos públicos del proyecto de Firebase donde se guardan drafts, listas y baneos.

Página de fans, sin relación con Riot Games. Fotos: Data Dragon.

Quinteto isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.

Al cambiar código, suban la versión `?v=` en `index.html` y en los `import` de `js/` (la misma en todos) para que nadie vea archivos viejos en caché.
- `app/`: la app para Windows (ventana propia y conexión con LoL). Se arma con `app/armar.ps1`; con `-Zip <archivo>` deja también el comprimido para compartir. La descarga pública está quitada mientras Riot revisa el cambio.
- `app/entrega/`: lo que bajan solas las apps ya instaladas (desde la 4.3). Se genera con `app/armar.ps1 -Salida <carpeta> -Entrega`, que firma la lista de archivos con una llave que vive solo en la PC del autor. Para sacar una versión nueva hay que subir el número en `app/Nueva.cs`, en `app/CentroDeFlex.cs` y en `app/LEEME.txt`.
- `servidor/`: servidor del historial en Cloudflare Workers. Se edita `fuente.js` y se arma `worker.js` con `node herramientas/armar-servidor.mjs`. La clave de Riot va solo como secreto `RIOT_API_KEY`, nunca en el repositorio.

## Autoría

© 2026 DrVolibear. Todos los derechos reservados; ver `LICENSE`. La página solo funciona en su dirección original (lista `CASA` en `js/app.js`).
