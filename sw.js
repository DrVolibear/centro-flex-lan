/* © 2026 DrVolibear. Abre la app aunque falle internet: primero busca lo publicado y, si no llega, usa la última copia. */
const N='flex-2',deCopia=async(k)=>(await caches.open(N)).match(k);
async function guarda(k,r){if(r.ok&&r.type==='basic'){const c=r.clone();try{await(await caches.open(N)).put(k,c)}catch{}}return r}
/* los archivos con ?v= nunca cambian: van directo de la copia */
const fijo=async q=>await deCopia(q)||guarda(q,await fetch(q));
async function fresco(e,k,op){const red=fetch(e.request.url,op).then(r=>guarda(k,r));e.waitUntil(red.catch(()=>{}));
 const c=await deCopia(k);if(!c)return red;
 return Promise.race([red.then(r=>r.ok?r:c,()=>c),new Promise(f=>setTimeout(f,5000,c))])}
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('flex-')&&k!==N).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||!q.url.startsWith(registration.scope)||u.pathname.includes('/quinteto/')||u.pathname.includes('/descargas/')||/^\/(partidas|vivos|vivo|q)(\/|$)/.test(u.pathname))return;
 if(u.searchParams.has('v'))e.respondWith(fijo(q));
 else if(q.mode==='navigate'){if(q.url.split(/[?#]/)[0].replace(/index\.html$/,'')===registration.scope)e.respondWith(fresco(e,registration.scope,{cache:'no-cache'}))} // términos y privacidad no reemplazan la copia de la principal
 else if(q.cache!=='reload')e.respondWith(fresco(e,u.origin+u.pathname,{cache:q.cache==='default'?'default':'no-cache'}))});
/* el aviso del control desde el celular (js/timbre.js). Llega cifrado y aquí se lee; solo hay cuatro textos posibles */
const AV={partida:['Partida encontrada','Toca para aceptar. Tienes unos segundos.'],ban:['Te toca banear','Toca para elegir a quién.'],pick:['Te toca elegir','Toca para bloquear tu campeón.'],prueba:['Así te vamos a avisar','Llega aunque la pantalla esté apagada.']};
addEventListener('push',e=>e.waitUntil((async()=>{let k='',o='',v='';try{({k,o,v}=e.data.json())}catch{}const x=AV[k]||AV.partida,R=registration,si=k==='partida';
 await R.showNotification(x[0],{body:x[1],tag:'quinteto-lol',renotify:true,requireInteraction:k!=='prueba',icon:'img/icono-192.png',badge:'img/icono-192.png',vibrate:[350,150,350,150,350],data:{k,o,v},actions:si?[{action:'si',title:'Aceptar'}]:[]});
 if(si){await new Promise(f=>setTimeout(f,14e3));for(const n of await R.getNotifications({tag:'quinteto-lol'}))if(n.data?.k==='partida')n.close()}})()));
/* tocar «Partida encontrada» acepta desde aquí, sin esperar a que abra la página. El permiso (v) venía cifrado en el aviso y sirve una sola vez */
async function acepta({o,v}){if(!v||!/^https?:\/\/[^\s]+\/cel\/[a-z0-9]{20}\/si$/.test(o||''))return;let r='',t=Date.now();
 for(let i=0;!r&&i<4&&Date.now()-t<9e3;i++){if(i)await new Promise(f=>setTimeout(f,400));try{const x=await fetch(o,{method:'POST',body:v,signal:AbortSignal.timeout(6e3)});if(x.ok)r=(await x.json()).estado}catch{}}
 if(r==='ok'||r==='tarde')await(await caches.open('quinteto-aviso')).delete('si');
 const x=r==='ok'?['Aceptaste la partida','Faltan los demás. Si alguien no acepta, la búsqueda sigue sola.']:r==='tarde'?['Esa partida ya no está','Se aceptó en la PC o se acabó el tiempo.']:['No se pudo aceptar','Tu PC no contestó. Prueba en Quinteto.'],R=registration;
 await R.showNotification(x[0],{body:x[1],tag:'quinteto-lol',silent:true,icon:'img/icono-192.png',badge:'img/icono-192.png',data:{k:'hecho'}});
 await new Promise(f=>setTimeout(f,7e3));for(const n of await R.getNotifications({tag:'quinteto-lol'}))if(n.data?.k==='hecho')n.close()}
addEventListener('notificationclick',e=>{e.notification.close();const D=e.notification.data||{};if(D.k==='partida')e.waitUntil(acepta(D));e.waitUntil((async()=>{if(D.k==='partida')await(await caches.open('quinteto-aviso')).put('si',new Response(String(Date.now())));
 const u=new URL(location.hostname==='quinteto.app'?'celular':'celular.html',registration.scope).href,w=(await clients.matchAll({type:'window',includeUncontrolled:true})).find(c=>/\/celular(\.html)?([?#]|$)/.test(c.url));
 if(w){w.postMessage('toco');try{return await w.focus()}catch{}}return clients.openWindow(u)})())});
