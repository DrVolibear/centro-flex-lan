# Centro de Flex LAN

Página de un equipo de Flex de League of Legends: drafts, mejores campeones de cada jugador y análisis de partidas.

- `index.html`, `css/`, `js/`: la página, sin compilación.
- `js/analisis.js`: reglas del review de cada partida y de las sugerencias de campeones.
- `datos/datos.json`: números de OP.GG y tier list de U.GG. Se renueva a diario. Los roles de cada campeón salen de ese tier list (más la lista de OP.GG en `js/app.js`).
- `herramientas/`: lectores que se ejecutan en el navegador (`leer-*.js`), receptor local (`recibir.mjs`) y unión de datos (`aplicar.mjs`).
- `js/config.js`: datos públicos del proyecto de Firebase donde se guardan drafts, listas y baneos.

Página de fans, sin relación con Riot Games. Fotos: Data Dragon.

Al cambiar código, suban la versión `?v=` en `index.html` y en los `import` de `js/` (la misma en todos) para que nadie vea archivos viejos en caché.

## Autoría

© 2026 DrVolibear. Todos los derechos reservados; ver `LICENSE`. La página solo funciona en su dirección original (lista `CASA` en `js/app.js`).
