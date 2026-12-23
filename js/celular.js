// App para celular: instalación desde el navegador y copia para abrir sin internet.
const UA=navigator.userAgent;
export const IOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),CEL=IOS||/Android/.test(UA);
export const puesta=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
// navegadores dentro de otra app (Discord, Instagram…): desde ahí no se puede instalar
const DENTRO=/FBAN|FBAV|Instagram|Discord|WhatsApp|; wv\)|Line\//.test(UA)||(IOS&&!/Safari\//.test(UA));
const pasos=l=>'<ol class="apo">'+l.map(x=>'<li>'+x+'</li>').join('')+'</ol>';
const AND=['Abran esta página en <b>Chrome</b>.','Toquen el menú de tres puntos, arriba a la derecha.','Elijan <b>Instalar app</b> o <b>Agregar a la pantalla principal</b>.'],
 IPH=['Abran esta página en <b>Safari</b>.','Toquen <b>Compartir</b>, el cuadro con una flecha hacia arriba.','Elijan <b>Agregar a inicio</b> y luego <b>Agregar</b>.'];
let pide=null;
export function pinta(caja){
  if(puesta()){caja.innerHTML='<h3>Ya la tienen instalada</h3><p class="note">Se actualiza sola: no hay que descargarla otra vez.</p>';return}
  if(!CEL){caja.innerHTML='<div class="ce"><img src="img/qr.svg" width="180" height="180" alt="Código QR con la dirección de la página"><div><h3>Escaneen el código con la cámara</h3><p class="note">O abran en el celular <b>drvolibear.github.io/centro-flex-lan</b></p><button type="button" data-cel="copia">Copiar el enlace</button></div></div><div class="ce2"><div><h4>Android</h4>'+pasos(AND)+'</div><div><h4>iPhone</h4>'+pasos(IPH)+'</div></div>';return}
  caja.innerHTML=pide?'<h3>Lista para instalar</h3><p class="note">Queda con su ícono, junto a sus otras apps.</p><button type="button" class="main" data-cel="pone">Instalar en este celular</button>'
    :(DENTRO?'<h3>Ábranla en '+(IOS?'Safari':'Chrome')+'</h3><p class="note">La abrieron dentro de otra app y desde aquí no se puede instalar.</p><button type="button" data-cel="copia">Copiar el enlace</button>':'<h3>Cómo se instala</h3>')+pasos(IOS?IPH:AND)}
export async function instala(){if(!pide)return false;const p=pide;pide=null;await p.prompt();return(await p.userChoice).outcome==='accepted'}
export function prepara(alCambiar){
  addEventListener('beforeinstallprompt',e=>{if(!CEL)return;e.preventDefault();pide=e;alCambiar()});
  addEventListener('appinstalled',()=>{pide=null;alCambiar()})}
/* guarda una copia de lo que usa esta versión y borra la de versiones viejas */
export async function sinInternet(ver){if(!('serviceWorker'in navigator)||!window.caches)return;
  try{await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;const c=await caches.open('flex-1'),aqui=new URL('./',location.href).href;
    for(const q of await c.keys()){const v=new URL(q.url).searchParams.get('v');if(v&&v!==ver)await c.delete(q)}
    const usa=new Set([aqui,...['datos/datos.json','datos/builds.json','datos/partidas.json','img/icono-192.png'].map(x=>aqui+x),...performance.getEntriesByType('resource').map(x=>x.name).filter(u=>u.startsWith(aqui)&&!u.includes('sw.js'))]);
    await Promise.all([...usa].map(async u=>{const x=new URL(u),k=x.searchParams.has('v')?u:x.origin+x.pathname;if(!await c.match(k)){const r=await fetch(u);if(r.ok)await c.put(k,r)}}))}catch(e){console.warn('sin copia',e)}}
