// Descarga de la app de Windows: un solo aviso con los pasos, que se abre desde cualquier botón con data-baja. En la app y en el celular no sale.
import {CEL} from './celular.js?v=20261227y';
import {PC} from './lol.js?v=20261227y';
// LISTA apaga la descarga en toda la página. Encendida el 2026-12-27 por decisión del dueño, con el aviso de Defender a la vista: el instalador está en revisión de Microsoft por falso positivo. Nunca pedir que apaguen el antivirus ni que permitan la amenaza.
export const LISTA = true, BAJA = 'descargas/Instalar-Quinteto.exe', HAY = LISTA && !PC && !CEL;
let d = null;
export function abreBaja() {
  if (!d) {
    d = document.createElement('dialog'); d.id = 'bajd'; d.setAttribute('aria-labelledby', 'bajt');
    d.innerHTML = '<h3 id="bajt">Quinteto para Windows</h3><p class="note">Lee tu selección de campeón, pone tus runas y objetos, y te avisa dentro de la partida. Para Windows 10 y 11.</p>'
      + '<div class="bajv"><h4>Windows Defender puede dar una falsa alarma</h4><p>Puede decir que encontró una amenaza, con un nombre como «Wacatac». Quinteto no tiene virus. Defender desconfía de los programas nuevos, con pocas descargas y sin firma digital comprada, y los marca por parecido.</p><p>Ya enviamos el instalador a Microsoft para que lo revise, y <a href="https://github.com/DrVolibear/centro-flex-lan/tree/main/app" target="_blank" rel="noopener">el código de la app es público</a>.</p><p><b>Si Defender lo bloquea, no apagues tu antivirus.</b> Usa Quinteto en esta página mientras Microsoft termina: tu perfil, los builds y la revisión de tus partidas funcionan sin instalar nada.</p></div>'
      + '<ol class="apo"><li>Descarga el instalador y ábrelo.</li><li>Si Windows dice «Windows protegió su PC», toca «Más información» y luego «Ejecutar de todas formas». Ese aviso solo significa que no hay firma comprada.</li><li>Abre Quinteto y entra con tu Riot ID. Si te invitaron a un equipo, pega ahí la invitación.</li></ol>'
      + '<p class="note">¿Ya entraste en esta página? En <a href="#cuenta">Cuenta</a> copia tu enlace privado y pégalo en la app: así usas la misma cuenta.</p>'
      + '<div class="row"><a class="btn main" href="' + BAJA + '" download>Entendido, descargar</a><button type="button" data-cierra>Cerrar</button></div>';
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-cierra],a[href="#cuenta"]')) d.close(); });
    document.body.append(d);
  }
  if (!d.open) d.showModal();
}
document.addEventListener('click', e => { if (e.target.closest('[data-baja]')) abreBaja(); });
if (HAY) document.getElementById('bajb').hidden = false;
document.documentElement.classList.toggle('sinbaja', !LISTA);
