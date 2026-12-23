// Se ejecuta en el perfil de un jugador en op.gg. Lee el detalle de hasta 4 partidas del equipo por llamada
// y las guarda en sessionStorage 'det'. Repetir hasta que "faltan" sea 0. 'detya' = ids que ya están en la página.
(async()=>{const TEAM={'THE C A N C E R':'T','Duck Chuzz':'T','WeedmanCR':'W','FL Kervö':'K','FL Îtry':'I','Ruî':'R','Maximus':'M'};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),num=t=>+String(t||0).replace(/[^\d.]/g,'')||0;
const until=async(f,n=24)=>{for(let i=0;i<n;i++){const x=f();if(x)return x;await wait(250)}return null};
const det=JSON.parse(sessionStorage.getItem('det')||'{}'),ya=JSON.parse(sessionStorage.getItem('detya')||'[]').map(String),cards={},fallas=[];
for(const e of document.querySelectorAll('li,div')){const t=e.innerText||'';if(!/^Ranked (Flex|5s)\n/.test(t)||t.length>900)continue;
 const l=[...e.querySelectorAll('a')].filter(a=>(a.getAttribute('href')||'').startsWith('/lol/summoners/'));if(l.length!==10)continue;
 const at=((e.querySelector('a[href*=matchId]')?.href||'').match(/createdAt=(\d+)/)||[])[1];if(!at||cards[at]||det[at]||ya.includes(at)||!/Victory|Defeat/.test(t))continue;
 const ids=l.map(a=>TEAM[a.innerText.trim()]?1:0),n=a=>a.reduce((x,y)=>x+y,0);if(Math.max(n(ids.slice(0,5)),n(ids.slice(5)))<3)continue;cards[at]=e}
const list=Object.keys(cards).sort((a,b)=>b-a);
for(const at of list.slice(0,4)){const e=cards[at];try{
 const b=[...e.querySelectorAll('button')].pop();e.scrollIntoView();b.click();
 const box=await until(()=>{let p=e;while(p&&p!==document.body){if(/\nTeam analysis\n/.test(p.innerText))return p.innerText.length<4000?p:null;p=p.parentElement}});if(!box)throw Error('no abrió');
 const tab=t=>[...box.querySelectorAll('button,[role=tab],a,li')].find(x=>x.innerText.trim()===t);
 const tbs=await until(()=>{const x=[...box.querySelectorAll('table')].filter(t=>/OP Score/.test(t.innerText));return x.length===2&&x.every(t=>t.querySelectorAll('tbody tr').length===5)?x:null});if(!tbs)throw Error('sin tablas');
 const win=/^Victory/.test(tbs[0].querySelector('thead').innerText.trim()),names=[];
 const rows=tbs.map((t,s)=>[...t.querySelectorAll('tbody tr')].map(r=>{const c=[...r.children].map(x=>x.innerText.trim().split('\n').map(y=>y.trim()).filter(Boolean)),nm=c[0].find(x=>!/^\d+$/.test(x));names.push(nm);
  const k=c[2][0].match(/(\d+)\/(\d+)\/(\d+)\s*\((\d+)%/),w=(c[4][1]||'').split('/').map(num);
  return[s?'':TEAM[nm]||'',r.children[0].querySelector('img').alt,c[1][0],c[1][1].replace('MVP','1').replace('ACE','A').replace(/\D+$/,x=>x==='A'?x:''),k?k.slice(1,4).join('/'):'0/0/0',k?k[4]:0,num(c[3][0]),num(c[3][1]),num(c[4][0]),w[0],w[1],num(c[5][0])]}));
 const obj=[...box.querySelectorAll('ul')].filter(u=>u.querySelector('[data-tooltip-content=Baron]')).slice(0,2).map(u=>['Baron','Dragon','Rift Herald','Void Grub','Tower','Inhibitor'].map(k=>num(u.querySelector('[data-tooltip-content="'+k+'"]')?.innerText)).join(','));
 const secs=((e.innerText.match(/(\d+)m (\d+)s/)||[]).slice(1).map(Number));
 tab('Team analysis').click();const G=await until(()=>{const m=box.innerText.match(/\nGold\n((?:[\d,]+\n){12})/);return m&&m[1].trim().split('\n').map(num)});if(!G)throw Error('sin oro');
 const gw=G.slice(0,5),gl=G.slice(7),mine=win?gw:gl,their=win?gl:gw;rows[0].forEach((r,i)=>r.push(mine[i]));rows[1].forEach((r,i)=>r.push(their[i]));
 const tot=win?[G[5],G[6]]:[G[6],G[5]];
 tab('Timeline').click();
 const box2=await until(()=>{const s=[...document.querySelectorAll('section')].find(s=>/Winning team/.test(s.innerText)&&s.querySelectorAll('circle').length>8&&/\n\d+m\n/.test(s.innerText));return s||null},32);
 let c='',ev=[];
 if(box2){await wait(1800);const sv=[...box2.querySelectorAll('svg')].find(s=>s.querySelectorAll('circle').length>8),ticks=[...sv.querySelectorAll('text')].map(t=>[num(t.textContent)*(/k/i.test(t.textContent)?1000:1),+t.getAttribute('y')]).filter(t=>t[0]&&/^\d/.test(String(t[0]))).sort((a,b)=>a[0]-b[0])[0];
  const pts=[...sv.querySelectorAll('circle')].map(x=>[(62-+x.getAttribute('cy'))*ticks[0]/(62-ticks[1]),/red/.test(x.getAttribute('fill'))?1:0]),last=pts.at(-1),leadMine=tot[0]>=tot[1],mineCol=leadMine?last[1]:1-last[1];
  const cv=pts.map(([v,k])=>Math.round(v)*(k===mineCol?1:-1)||0);if(Math.abs(Math.abs(cv.at(-1))-Math.abs(tot[0]-tot[1]))>60)fallas.push(at+': la gráfica de oro no cuadra');else c=cv.join(',');
  const ln=box2.innerText.split('\n').map(x=>x.trim()).filter(Boolean),st=ln.map((x,i)=>/^\d+m$/.test(x)?i:-1).filter(i=>i>=0);
  const who=t=>names.indexOf((t||'').replace(/\s*#\S+$/,''));
  st.forEach((i,k)=>{const q=ln.slice(i+1,st[k+1]??ln.length),v=q.findIndex(x=>x==='killed'||x==='destroyed');if(v<1)return;const a=who(q[v-1]),o=q[v+1]||'',m=Math.max(0,parseInt(ln[i])-1),w=who(o);
   const side=/^(Winning|Losing) team/.test(o)?((/^Winning/.test(o)===win)?'b':'a'):'';
   const ty=w>=0?'k':/Baron/.test(o)?'b':/Elder/.test(o)?'e':/Dragon/.test(o)?'d':/Herald/.test(o)?'h':/Grub/.test(o)?'g':/Inhib/.test(o)?'i':/Tower/.test(o)?'t':/Nexus/.test(o)?'n':'x';
   ev.push([m,ty,a>=0?a:side||'?',w>=0?w:''].join(','))});
  [...box2.parentElement.children].find(x=>x.tagName==='BUTTON')?.click();await wait(300)}
 else fallas.push(at+': sin línea de tiempo');
 det[at]={t:(secs[0]||0)*60+(secs[1]||0),w:win,o:obj,g:tot,a:rows[0].map(r=>r.join('|')),b:rows[1].map(r=>r.join('|')),c,ev:ev.join(';')};
 sessionStorage.setItem('det',JSON.stringify(det));b.click();await wait(200)}catch(x){fallas.push(at+': '+x.message)}}
return{leidas:Object.keys(det).length,faltan:Math.max(0,list.length-4),fallas}})()
