/* © 2026 DrVolibear. Todos los derechos reservados (ver LICENSE). Quinteto: la sección de perfiles y equipos de Centro de Flex, en su propia página. */
import {C,ir,cierra} from '../js/perfiles.js?v=20261223k';
if(!['drvolibear.github.io','localhost','127.0.0.1'].includes(location.hostname)||window.top!==window.self){document.body.innerHTML='<main style="padding:15vh 24px"><h1>Esta es una copia</h1><p><a href="https://drvolibear.github.io/centro-flex-lan/quinteto/">Ir a la página original</a></p></main>';throw Error('Copia no autorizada')}
C.nav=d=>{document.getElementById('nav').hidden=!d;document.body.classList.toggle('dentro',d)};
addEventListener('hashchange',()=>{cierra();ir()});ir();
