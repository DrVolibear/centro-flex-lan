// Se ejecuta en u.gg (top-lane, jungle, mid-lane, adc y support -tier-list) DESPUÉS de bajar hasta el final de la tabla.
// Junta las líneas leídas en sessionStorage 'tier'.
(()=>{const r={top:0,jungle:1,mid:2,adc:3,support:4}[location.pathname.split('/').pop().split('-')[0]],S=JSON.parse(sessionStorage.getItem('tier')||'{"r":{}}');
const slug=a=>((a.getAttribute('href')||'').match(/champions\/([^/]+)/)||[])[1]||'';
const f=[...document.querySelectorAll('.rt-tbody .rt-tr')].map(x=>{const c=[...x.querySelectorAll('.rt-td')],t=c.map(y=>y.innerText.trim());if(t.length<10||!/%/.test(t[4]))return null;
 return[t[2],t[3],parseFloat(t[4]),parseFloat(t[6]),parseFloat(t[7]),+t[9].replace(/\D/g,''),[...new Set([...c[8].querySelectorAll('a')].map(slug).filter(Boolean))].slice(0,5).join('+')].join('/')}).filter(Boolean);
S.p=(document.title.match(/Patch ([\d.]+)/)||[])[1];S.r[r]=f.join('|');sessionStorage.setItem('tier',JSON.stringify(S));
return{linea:r,parche:S.p,campeones:f.length,primero:f[0],ultimo:f.at(-1)}})()
