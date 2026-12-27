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
