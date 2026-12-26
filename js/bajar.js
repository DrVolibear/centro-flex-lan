// Descarga de la app de Windows: un solo aviso con los pasos, que se abre desde cualquier botón con data-baja. En la app y en el celular no sale.
import {CEL} from './celular.js?v=20261226f';
import {PC} from './lol.js?v=20261226f';
// LISTA apaga la descarga en toda la página. Apagada desde el 2026-12-24: Windows Defender marca el instalador por parecido. Encender solo cuando Microsoft lo haya revisado o lleve firma.
export const LISTA = false, BAJA = 'descargas/Instalar-Quinteto.exe', HAY = LISTA && !PC && !CEL;
let d = null;
export function abreBaja() {
  if (!d) {
    d = document.createElement('dialog'); d.id = 'bajd'; d.setAttribute('aria-labelledby', 'bajt');
    d.innerHTML = '<h3 id="bajt">Quinteto para Windows</h3><p class="note">Lee tu selección de campeón, pone tus runas y objetos, y te avisa dentro de la partida. Para Windows 10 y 11.</p>'
      + '<ol class="apo"><li>Descarga el instalador y ábrelo.</li><li>Si Windows dice «Windows protegió su PC», toca «Más información» y luego «Ejecutar de todas formas». Sale porque el instalador todavía no tiene una firma digital comprada. Si en cambio dice que encontró un virus, no lo abras y avísale a quien te invitó.</li><li>Abre Quinteto y entra con tu Riot ID. Si te invitaron a un equipo, pega ahí la invitación.</li></ol>'
      + '<p class="note">¿Ya entraste en esta página? En <a href="#cuenta">Cuenta</a> copia tu enlace privado y pégalo en la app: así usas la misma cuenta.</p>'
      + '<div class="row"><a class="btn main" href="' + BAJA + '" download>Descargar</a><button type="button" data-cierra>Cerrar</button></div>';
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-cierra],a[href="#cuenta"]')) d.close(); });
    document.body.append(d);
  }
  if (!d.open) d.showModal();
}
document.addEventListener('click', e => { if (e.target.closest('[data-baja]')) abreBaja(); });
if (HAY) document.getElementById('bajb').hidden = false;
document.documentElement.classList.toggle('sinbaja', !LISTA);
