// Análisis puro, sin tocar la página: detalle de partidas, tendencias y sugerencias de campeones.
const L=t=>t.split('|'),ROL=['top','jungla','mid','ADC','soporte'];
export const de=(n,d=1)=>Number(n).toFixed(d).replace('.',','),mil=n=>Math.round(n).toLocaleString('es',{useGrouping:'always'}),sg=n=>(n>0?'+':n<0?'−':'')+mil(Math.abs(n));
export const META=[7,6,7,7.5,0];// CS por minuto que debería tener cada línea
const ORO_CS=20,ORO_BAJA=300;// valores aproximados del juego
const OBJ={b:'el Barón',e:'el dragón anciano',d:'un dragón',h:'el Heraldo'};
const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' y '+a.at(-1),veces=n=>n===1?'1 vez':n+' veces';

/* detalle.<id>: a y b = filas "jugador|campeón|puntaje|puesto|K/D/A|participación|daño|recibido|control|centinelas|limpiados|cs|oro";
   o = "barón,dragón,heraldo,larvas,torres,inhibidores"; c = ventaja de oro por minuto; ev = "minuto,tipo,quién,víctima" (0-4 nosotros, 5-9 rival) */
export function leer(id,d){
 const mn=d.t/60,fila=(x,i)=>{const[p,c,s,pos,kda,kp,dm,tk,cw,wa,wk,cs,g]=L(x),[k,dd,a]=kda.split('/').map(Number);return{p,c,r:i,s:+s,pos,k,d:dd,a,kp:+kp,dm:+dm,tk:+tk,cw:+cw,wa:+wa,wk:wk===''?NaN:+wk,cs:+cs,cm:+cs/mn,g:+g}};
 const ob=t=>{const[b,d,h,g,t2,i]=t.split(',').map(Number);return{b,d,h,g,t:t2,i}};
 const ev=(d.ev||'').split(';').filter(Boolean).map(x=>{const[m,t,q,v]=x.split(',');return{m:+m,t,q:/\d/.test(q)?+q:-1,us:/\d/.test(q)?+q<5:t==='k'?+v>4:q==='a',v:v===''||v===undefined?-1:+v}});
 const A=d.a.map(fila),B=d.b.map(fila);A.forEach((x,i)=>{const e=B[i];x.e=e;x.dg=x.g-e.g;x.t14=ev.filter(y=>y.t==='k'&&y.v===i&&y.m<14).length});
 return{id:+id,rap:!!d.rap,nc:!!d.nc,w:d.w,mn,A,B,o:d.o.map(ob),g:d.g,c:d.c?d.c.split(',').map(Number):[],ev}}
/* la misma partida vista desde el rival: así sus cinco reciben el mismo análisis */
export function alReves(x){const A=x.B.map(y=>({...y})),B=x.A.map(({e,dg,t14,...y})=>y),ev=x.ev.map(e=>({...e,us:!e.us,q:e.q<0?-1:(e.q+5)%10,v:e.v<0?-1:(e.v+5)%10}));
 A.forEach((y,i)=>{y.e=B[i];y.dg=y.g-B[i].g;y.t14=ev.filter(e=>e.t==='k'&&e.v===i&&e.m<14).length});
 return{...x,w:!x.w,A,B,ev,o:[x.o[1],x.o[0]],g:[x.g[1],x.g[0]],c:x.c.map(v=>-v)}}
const baja=t=>/ lo mató |^KDA/.test(t)?t:t[0].toLowerCase()+t.slice(1);
const suma=(a,k)=>a.reduce((s,x)=>s+x[k],0);
const pico=c=>{let i=0;c.forEach((v,k)=>{if(v>c[i])i=k});return i},valle=c=>{let i=0;c.forEach((v,k)=>{if(v<c[i])i=k});return i};
/* los 4 minutos donde más oro se ganó (signo 1) o se perdió (signo -1) */
function tramo(c,s){let b=null;for(let i=0;i<c.length-1;i++){const j=Math.min(i+4,c.length-1),v=(c[j]-c[i])*s;if(!b||v>b.v)b={v,i,j}}return b}
const faltaCS=x=>META[x.r]&&x.cm<META[x.r]-.3?Math.round((META[x.r]-x.cm)*x.mn):0;

export function revisar(x,P){
 const n=i=>P[x.A[i].p]||x.A[i].c,{c,w,o:[o,q],ev,A,B}=x,mal=[],bien=[],oro=[],add=(l,peso,t)=>l.push({peso,t}),fin=c.at(-1)??x.g[0]-x.g[1];
 A.forEach(y=>y.mn=x.mn);
 const mu=(a,b,us)=>ev.filter(e=>e.t==='k'&&e.m>=a&&e.m<b&&e.us===us),i1=pico(c),i0=valle(c);
 /* historia */
 let titulo,hist;
 if(!c.length){titulo=w?'Victoria':'Derrota';hist=x.rap?'Lectura rápida, recién traída. El oro minuto a minuto y lo que pasó en cada momento llegan con la lectura completa del día.':'OP.GG no dio la línea de tiempo de esta partida.'}
 else if(!w){
  const p=c.findLastIndex(v=>v>-2000);
  if(c[i1]>=2500){titulo='La tenían ganada y la soltaron';hist=`Iban ${mil(c[i1])} de oro arriba al minuto ${i1} y ${fin<0?`terminaron ${mil(-fin)} abajo`:'aun así perdieron'}.`}
  else if(c[15]<=-2000&&Math.max(...c.slice(15))<0){titulo='Se perdió desde el inicio';hist=`Al minuto 15 ya iban ${mil(-c[15])} de oro abajo y nunca lo recuperaron.`}
  else{titulo=`Pareja hasta el minuto ${p}`;hist=`En ese minuto la diferencia todavía era de menos de 2.000 de oro. Después se rompió y cerraron ${mil(-fin)} abajo.`}
 }else{
  const p=c.findLastIndex(v=>v<2000);
  if(c[i0]<=-1500){titulo='Remontada';hist=`Iban ${mil(-c[i0])} de oro abajo al minuto ${i0} y ganaron ${mil(fin)} arriba.`}
  else if(c[15]>=2000&&Math.min(...c.slice(15))>0){titulo='Ganada desde temprano';hist=`Al minuto 15 ya iban ${mil(c[15])} de oro arriba y no la soltaron.`}
  else{titulo=`Se decidió en el minuto ${Math.min(p+1,c.length-1)}`;hist=`Hasta ahí iba pareja. Desde entonces no bajaron de 2.000 de ventaja y cerraron ${mil(fin)} arriba.`}}
 /* momento clave */
 let clave=null;
 if(c.length>6){const z=tramo(c,w?1:-1),dentro=ev.filter(e=>e.m>=z.i&&e.m<z.j),ks=dentro.filter(e=>e.t==='k'),mm=ks.filter(e=>!e.us),km=ks.filter(e=>e.us),cu={};mm.forEach(e=>cu[e.v]=(cu[e.v]||0)+1);
  const cae=(us)=>{const t=dentro.filter(e=>e.t==='t'&&e.us===us).length;return[...dentro.filter(e=>OBJ[e.t]&&e.us===us).map(e=>OBJ[e.t]),t&&(t===1?'una torre':t+' torres')].filter(Boolean)};
  const obj=cae(w);clave={i:z.i,j:z.j,v:w?z.v:-z.v,t:w?`Ganaron ${mil(z.v)} de oro: ${km.length} bajas a favor y ${mm.length} en contra${obj.length?', y tomaron '+lista(obj):''}.`
   :`Perdieron ${mil(z.v)} de oro: murieron ${veces(mm.length)}${mm.length?' ('+Object.entries(cu).sort((a,b)=>b[1]-a[1]).map(([i,k])=>n(i)+(k>1?' '+k:'')).join(', ')+')':''}${obj.length?' y el rival tomó '+lista(obj):''}.`}}
 /* equipo */
 if(!w&&c[i1]>=2500){const m=mu(i1,99,false).length,t=ev.filter(e=>e.t==='t'&&e.us&&e.m>=i1).length;add(mal,20,`Con ${mil(c[i1])} de oro a favor murieron ${veces(m)} más y tumbaron ${t} torre${t===1?'':'s'}. Con ventaja se cierra tomando torres, no buscando peleas.`)}
 if(c[15]<=-1500)add(mal,12,`Salieron de la fase de líneas ${mil(-c[15])} de oro abajo (minuto 15).`);if(c[15]>=1500)add(bien,12,`Salieron de la fase de líneas ${mil(c[15])} de oro arriba (minuto 15).`);
 const e0=mu(0,14,false).length,e1=mu(0,14,true).length;if(e0>=9&&e0>=e1)add(mal,9,`Murieron ${veces(e0)} antes del minuto 14.`);else if(e0<=6&&ev.length)add(bien,7,`Solo murieron ${veces(e0)} antes del minuto 14.`);
 if(q.d-o.d>=2)add(mal,10,`Perdieron los dragones ${o.d} a ${q.d}.`);if(o.d-q.d>=2)add(bien,10,`Ganaron los dragones ${o.d} a ${q.d}.`);
 const reg=ev.filter(e=>!e.us&&'dbe'.includes(e.t)).filter(e=>mu(e.m-1,e.m+1,false).length>=2);
 if(reg.length)add(mal,8+reg.length*2,`Regalaron objetivos: ${lista(reg.map(e=>OBJ[e.t].replace('un ','el ')+' del '+e.m))} ${reg.length===1?'cayó':'cayeron'} justo después de 2 o más muertes de ustedes (el número es el minuto).`);
 if(q.b>o.b)add(mal,9,`El Barón fue del rival (${o.b} a ${q.b}).`);if(o.b>q.b)add(bien,9,`Se llevaron el Barón (${o.b} a ${q.b}).`);
 if(q.t-o.t>=4)add(mal,8,`Tumbaron ${o.t} torres y el rival ${q.t}.`);if(o.t-q.t>=4)add(bien,8,`Tumbaron ${o.t} torres contra ${q.t}.`);
 const va=suma(A,'wk'),vb=suma(B,'wk'),ca=suma(A,'cw'),cb=suma(B,'cw');if(va<vb*.75)add(mal,6,`Quitaron poca visión: ${va} centinelas limpiados contra ${vb}.`);if(ca>=cb*1.5&&ca>=15)add(bien,5,`Compraron más centinelas de control (${ca} contra ${cb}).`);
 if(w&&c.length>6){const z=tramo(c,-1);if(z.v>=4000)add(mal,14,`Casi la sueltan: del minuto ${z.i} al ${z.j} perdieron ${mil(z.v)} de oro.`)}
 /* jugadores */
 const jug=A.map((y,i)=>{const m=[],b=[],h=[],e=y.e,nm=P[y.p],kill={};ev.forEach(z=>{if(z.t==='k'&&z.v===i&&z.q>4)kill[z.q]=(kill[z.q]||0)+1});const[k0,kn]=Object.entries(kill).sort((a,b)=>b[1]-a[1])[0]||[];
  const f=faltaCS(y),dg=y.dg;
  if(y.d>=8)add(m,8+y.d-8,`Murió ${y.d} veces`);else if(y.d<=3)add(b,7,`Solo murió ${veces(y.d)}`.replace('Solo murió 0 veces','No murió'));
  if(y.t14>=3)add(m,8+y.t14-3,`Murió ${y.t14} veces antes del minuto 14`);
  if(kn>=4)add(m,7+kn-4,`${B[k0-5].c} lo mató ${kn} veces`);
  if(dg<=-1500)add(m,7+(-dg)/1000,`Quedó ${mil(-dg)} de oro debajo de su rival, ${e.c}`);if(dg>=1500)add(b,8+dg/1000,`Sacó ${mil(dg)} de oro más que su rival, ${e.c}`);
  if(f>=25)add(m,5+f/20,`Farmeó ${de(y.cm)} por minuto; en ${ROL[i]} hay que pasar de ${de(META[i],META[i]%1?1:0)}`);else if(META[i]&&y.cm>=META[i]+.5)add(b,6,`Farmeó bien: ${de(y.cm)} por minuto`);
  if(i!==4&&y.kp<40&&i!==0)add(m,6,`Estuvo en solo el ${y.kp}% de las bajas`);else if(y.kp>=65)add(b,6,`Estuvo en el ${y.kp}% de las bajas`);
  if((i===2||i===3)&&y.dm<e.dm*.65)add(m,8,`Hizo ${mil(y.dm)} de daño contra ${mil(e.dm)} de su rival`);if(i!==4&&y.dm>=e.dm*1.35)add(b,7,`Hizo ${mil(y.dm)} de daño contra ${mil(e.dm)} de su rival`);
  if(i===4){const v=y.wa+y.wk,z=e.wa+e.wk;if(v<z*.75)add(m,6,`Puso y quitó menos visión que ${e.c} (${v} contra ${z})`);else if(v>=z*1.15)add(b,6,`Ganó la visión (${v} contra ${z})`)}
  else if(y.cw<=1&&x.mn>25)add(m,3,`Compró ${y.cw||'cero'} centinela${y.cw===1?'':'s'} de control en toda la partida`);
  if(f>=15&&f*ORO_CS>=(y.d-4)*ORO_BAJA*.6)add(h,f*ORO_CS,`Recoger ${f} CS más (llegar a ${de(META[i],META[i]%1?1:0)} por minuto): unos ${mil(f*ORO_CS)} de oro.`);
  if(y.t14>=3)add(h,y.t14*ORO_BAJA,'Jugar más atrás hasta el minuto 14: cada muerte ahí también cuesta la oleada y experiencia.');
  if(y.d>=7)add(h,(y.d-4)*ORO_BAJA,`Bajar de ${y.d} a 4 muertes: unos ${mil((y.d-4)*ORO_BAJA)} de oro menos para el rival.`);
  if(i===4&&!h.length)add(h,1,'Dejar visión en el objetivo un minuto antes de que salga.');
  if(!h.length&&y.cw<=1&&i!==4)add(h,1,'Comprar un centinela de control cada vez que vuelva a base.');
  if(!h.length&&dg<=-1500)add(h,1,'Farmeó y murió normal, pero su rival sacó más oro de bajas y torres: pegarle a la torre cada vez que su rival vuelva a base.');
  if(!h.length)add(h,1,w?'Repetir esta partida: no hay nada que corregir en los números.':'Sus números no explican la derrota: buscar cómo pasar su ventaja al resto.');
  const ord=l=>l.sort((a,b)=>b.peso-a.peso).map(z=>z.t);
  /* pros y contras de su nota: lo de arriba más cómo quedó frente a los otros nueve */
  const pro=[...b],con=[...m],todos=[...A,...B],pd=y.dm/Math.max(1,suma(A,'dm')),kda=(y.k+y.a)/Math.max(1,y.d);
  if(kda>=4)add(pro,6.5,`KDA de ${de(kda)}: ${y.k+y.a} bajas y asistencias por ${y.d===1?'1 muerte':y.d+' muertes'}`);else if(kda<1.5)add(con,7.5,`KDA de ${de(kda)}: ${y.k+y.a} bajas y asistencias por ${y.d===1?'1 muerte':y.d+' muertes'}`);
  if(y.d>=6&&todos.every(z=>z===y||z.d<y.d))add(con,8.5,'Fue quien más murió de los diez');
  if(todos.every(z=>z===y||z.dm<y.dm))add(pro,8,`Hizo más daño que nadie en la partida (${mil(y.dm)})`);else if(i!==4&&pd>=.27)add(pro,6,`Hizo el ${Math.round(pd*100)}% del daño del equipo`);else if(i!==4&&pd<=(i===1?.12:.15))add(con,5.5,`Hizo solo el ${Math.round(pd*100)}% del daño del equipo`);
  if((i<2||i===4)&&y.tk&&todos.every(z=>z===y||z.tk<y.tk))add(pro,5,`Fue quien más daño aguantó (${mil(y.tk)})`);
  if(dg>=500&&dg<1500)add(pro,4,`Sacó ${mil(dg)} de oro más que ${e.c}`);else if(dg<=-500&&dg>-1500)add(con,4,`Quedó ${mil(-dg)} de oro debajo de ${e.c}`);
  if(i===0&&y.kp<30)add(con,4,`Estuvo en el ${y.kp}% de las bajas`);
  /* si un lado queda vacío: su mejor o su peor número frente a su rival directo */
  if(!pro.length||!con.length){const met=[['daño',y.dm,e.dm],['bajas y asistencias',y.k+y.a,e.k+e.a],['oro',y.g,e.g],['centinelas puestos',y.wa,e.wa],...(i===4?[]:[['CS',y.cs,e.cs]])].map(([t,u,v])=>({t:`${t} (${mil(u)} contra ${mil(v)})`,r:(u+1)/(v+1)})).concat([{t:`muertes (${y.d} contra ${e.d})`,r:(e.d+1)/(y.d+1),d:1}]).sort((a,b)=>b.r-a.r),hi=met[0],lo=met.at(-1);
   if(!pro.length&&hi.r>1.02)add(pro,1,`Lo mejor: ${hi.d?'menos':'más'} ${hi.t} que ${e.c}`.replace(/ \((.*)\) que (.*)$/,' que $2 ($1)'));
   if(!con.length&&lo.r<.98)add(con,1,`Lo más flojo: ${lo.d?'más':'menos'} ${lo.t} que ${e.c}`.replace(/ \((.*)\) que (.*)$/,' que $2 ($1)'))}
  if(nm){m.filter(z=>z.peso>=9).slice(0,1).forEach(z=>add(mal,z.peso-1,nm+': '+baja(z.t)+'.'));b.filter(z=>z.peso>=9.5).slice(0,1).forEach(z=>add(bien,z.peso-2,nm+': '+baja(z.t)+'.'))}
  /* qué hacer la próxima, con el dato y el cómo. Si no hubo fallos: lo que menos le salió frente a su rival y lo que hay que repetir */
  const meta=de(META[i],META[i]%1?1:0),pasos=[],paso=(id,peso,t,c)=>pasos.push({id,peso,t,c,k:'mej'});
  if(f>=15)paso('cs',f*ORO_CS,`Recoger ${f} CS más`,`Farmeó ${de(y.cm)} por minuto y la meta es ${meta}. Son unos ${mil(f*ORO_CS)} de oro. ${i===1?'Entre un gank y otro, limpiar los campamentos que ya salieron.':'Después de cada pelea, limpiar la oleada más cercana antes de volver a base.'}`);
  if(y.t14>=3)paso('t14',y.t14*ORO_BAJA,'Morir menos en la fase de líneas',`Murió ${y.t14} veces antes del minuto 14${kn>=2?`, y ${B[k0-5].c} lo mató ${kn} en total`:''}. Sin visión del jungla rival, quedarse de su lado del río.`);
  if(y.d>=6)paso('mue',(y.d-4)*ORO_BAJA,`Bajar de ${y.d} a 4 muertes`,`Le dio al rival unos ${mil((y.d-4)*ORO_BAJA)} de oro de más. ${kn>=3?`${B[k0-5].c} lo mató ${kn} veces: revisar dónde está antes de avanzar.`:'Antes de avanzar, contar cuántos rivales se ven en el mapa.'}`);
  if(i!==4&&y.cw<=1&&x.mn>20)paso('ctl',350,'Comprar un centinela de control en cada vuelta a base',`Compró ${y.cw||'cero'} en ${Math.round(x.mn)} minutos. Cuesta 75 de oro y avisa por dónde llega el rival.`);
  if(i===4&&y.wa+y.wk<(e.wa+e.wk)*.75)paso('vis',700,'Poner más visión',`Puso y quitó ${y.wa+y.wk} contra ${e.wa+e.wk} de ${e.c}. Un minuto antes de cada dragón, dejar dos centinelas en su entrada.`);
  if(i!==0&&i!==4&&y.kp<40)paso('kp',500,'Llegar a más peleas',`Estuvo en el ${y.kp}% de las bajas. Si ve una pelea cerca, empujar la oleada y moverse.`);
  if(dg<=-1500&&f<15&&y.d<6)paso('oro',450,'Convertir en oro el tiempo libre',`Quedó ${mil(-dg)} de oro debajo de ${e.c}, aunque farmeó y murió normal. Cuando su rival vuelva a base, pegarle a la torre.`);
  pasos.sort((a,b)=>b.peso-a.peso);
  if(!pasos.length){const fl=[['wa',y.wa,e.wa,`Poner más centinelas`,`Puso ${y.wa} y ${e.c} puso ${e.wa}. Con usar el amuleto cada vez que carga, lo alcanza.`],['dm',y.dm,e.dm,'Pegar más en las peleas',`Hizo ${mil(y.dm)} de daño y ${e.c} hizo ${mil(e.dm)}. Buscar a quien tenga cerca sin arriesgarse, y no guardar habilidades.`],['ka',y.k+y.a,e.k+e.a,'Entrar en más bajas',`Tuvo ${y.k+y.a} entre bajas y asistencias y ${e.c} tuvo ${e.k+e.a}. Moverse con el equipo cuando sale un dragón o el Barón.`],...(i===4?[]:[['cs',y.cs,e.cs,'Ganarle en farmeo a su rival',`Sacó ${y.cs} CS y ${e.c} sacó ${e.cs}. Es lo más fácil de subir: no dejar perder las oleadas de su línea.`]]),['g',y.g,e.g,'Sacar más oro que su rival',`Terminó con ${mil(y.g)} de oro y ${e.c} con ${mil(e.g)}. Torres y placas son la forma más segura.`]].map(q=>({r:(q[1]+1)/(q[2]+1),q})).filter(q=>i!==4||q.q[0]!=='dm').sort((a,b)=>a.r-b.r)[0];
   pasos.push(fl.r<.95?{t:fl.q[3],c:'No hubo fallos graves; esto fue lo menos fuerte. '+fl.q[4],k:'mej'}:{t:'Usar esa ventaja antes',c:`Superó a ${e.c} en todos los números. Con esa ventaja, ir a ayudar a otra línea o a tomar torres apenas la tenga.`,k:'mej'})}
  const re=ord([...pro]).slice(0,2);if(!pasos.some(q=>q.peso)&&re.length)pasos.push({t:'Repetir lo que salió bien',c:re[0]+(re[1]?(/^hi/i.test(re[1])?' e ':' y ')+baja(re[1]):'')+'. '+(w?'Así ayudó a ganar.':'No alcanzó esta vez, pero es el camino.'),k:'rep'});
  return{...y,nm,f,pasos:pasos.slice(0,2),todos:pasos,mal:ord(m).slice(0,3),bien:ord(b).slice(0,2),pro:ord(pro).slice(0,4),con:ord(con).slice(0,4),hacer:ord(h)[0]}});
 /* oro */
 jug.filter(y=>y.nm&&y.f>=20).forEach(y=>add(oro,y.f*ORO_CS,`${y.nm} farmeó ${de(y.cm)} por minuto. Con ${de(META[y.r],META[y.r]%1?1:0)} habría sumado ${y.f} CS, unos ${mil(y.f*ORO_CS)} de oro.`));
 const md=suma(A,'d'),mr=suma(B,'d');if(md>mr)add(oro,(md-mr)*ORO_BAJA,`Murieron ${md-mr} veces más que el rival: unos ${mil((md-mr)*ORO_BAJA)} de oro regalados, sin contar rachas.`);
 {const t=jug.filter(y=>y.nm&&y.d>=8).sort((a,b)=>b.d-a.d)[0];if(t)add(oro,(t.d-4)*ORO_BAJA,`${t.nm} murió ${t.d} veces. Con 4, el rival recibe unos ${mil((t.d-4)*ORO_BAJA)} de oro menos.`)}
 if(q.t-o.t>=3)add(oro,1500,`El rival tumbó ${q.t-o.t} torres más. Después de ganar una pelea, vayan por la torre más cercana antes de volver a base.`);
 if(!w&&c[i1]>=2500)add(oro,2500,`Desde el minuto ${i1}, con ventaja: agrupar, visión en Barón y dragón, y nadie solo en una línea lateral.`);
 if(!oro.length)add(oro,1,'En esta partida no dejaron oro claro sobre la mesa: farmeo, muertes y torres estuvieron en orden.');
 const top=(l,k)=>l.sort((a,b)=>b.peso-a.peso).slice(0,k).map(z=>z.t);
 return{titulo,hist,clave,mal:top(mal,6),bien:top(bien,5),oro:top(oro,4),jug,vs:[['Oro',x.g[0],x.g[1]],['Daño a campeones',suma(A,'dm'),suma(B,'dm')],['Bajas',suma(A,'k'),suma(B,'k')],['Torres',o.t,q.t],['Dragones',o.d,q.d],['Barones',o.b,q.b],['CS',suma(A,'cs'),suma(B,'cs')],['Centinelas de control',ca,cb],['Centinelas limpiados',va,vb]].filter(z=>!isNaN(z[1]))}}

/* qué pasa en un minuto, para la gráfica */
export function minuto(x,m,P){const nom=i=>i<5?P[x.A[i].p]||x.A[i].c:x.B[i-5].c,e=x.ev.filter(y=>y.m===m),t=[];
 const N={b:'Barón',e:'Dragón anciano',d:'Dragón',h:'Heraldo',g:'Larvas',t:'Torre',i:'Inhibidor'};
 for(const us of[true,false]){const c={};e.filter(y=>y.us===us&&N[y.t]).forEach(y=>c[y.t]=(c[y.t]||0)+1);const s=Object.entries(c).map(([k,v])=>N[k]+(v>1?' x'+v:''));if(s.length)t.push([us,s.join(', ')])}
 const k=e.filter(y=>y.t==='k');if(k.length)t.push([null,k.map(y=>y.q<0?nom(y.v)+' murió por una torre o un monstruo':nom(y.q)+' mató a '+nom(y.v)).join('; ')]);return t}

/* todas las partidas con detalle */
export function tendencias(X,P){
 const lo=X.filter(x=>!x.w),con=X.filter(x=>x.c.length>15),soltadas=lo.filter(x=>x.c.length&&Math.max(...x.c)>=3000),pr=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:0;
 const ab=con.filter(x=>x.c[15]>0),jug={};
 X.forEach(x=>x.A.forEach(y=>{if(!P[y.p])return;const j=jug[y.p]??=[];j.push({...y,mn:x.mn,w:x.w,rap:!x.ev.length})}));
 return{n:X.length,lo:lo.length,soltadas,arriba15:[ab.filter(x=>x.w).length,ab.length],v15:pr(con.filter(x=>x.w).map(x=>x.c[15])),d15:pr(con.filter(x=>!x.w).map(x=>x.c[15])),
  jug:Object.entries(jug).map(([p,a])=>{const con=a.filter(y=>META[y.r]),cs=con.length?pr(con.map(y=>y.cm)):null,f=pr(con.map(y=>Math.max(0,META[y.r]-y.cm)*y.mn*ORO_CS)),d=pr(a.map(y=>y.d)),lee=a.filter(y=>!y.rap),md=Math.max(0,d-4)*ORO_BAJA,s=a.filter(y=>y.r===4).length>a.length/2,t=pr(lee.map(y=>y.t14));
   const sub=s?(d>=5?['mu','Morir menos: cada muerte de más es oro y visión que pierde el equipo']:['ok','Va bien: mantener visión y pocas muertes']):f<500&&md<500?['ok','Va bien: convertir su ventaja en torres']:f>=md?['cs',`Farmear: le faltan unos ${mil(f)} de oro por partida en súbditos`]:['mu',`Morir menos: regala unos ${mil(md)} de oro por partida`];
   return{p,n:a.length,gm:pr(a.map(y=>y.dg/y.mn)),cs,meta:con.length?pr(con.map(y=>META[y.r])):null,d,t14:t,sub:sub[1],k:sub[0]}}).sort((a,b)=>b.n-a.n)}}

/* ---------- estilos de campeón ---------- */
const E={
 T:['tanques',"Amumu|Cho'Gath|Dr. Mundo|Galio|Gragas|K'Sante|Malphite|Maokai|Nautilus|Nunu & Willump|Ornn|Poppy|Rammus|Sejuani|Shen|Singed|Sion|Skarner|Tahm Kench|Zac|Jarvan IV|Udyr|Leona|Alistar|Braum|Rell"],
 L:['luchadores de pelea',"Aatrox|Ambessa|Briar|Darius|Garen|Gangplank|Gnar|Hecarim|Illaoi|Jarvan IV|Kled|Lee Sin|Mordekaiser|Nasus|Olaf|Pantheon|Rek'Sai|Renekton|Rumble|Sett|Shyvana|Skarner|Trundle|Udyr|Urgot|Vi|Volibear|Warwick|Wukong|Xin Zhao|Yorick|Zaahen"],
 D:['duelistas',"Bel'Veth|Camille|Fiora|Graves|Gwen|Irelia|Jax|Kayn|Lee Sin|Master Yi|Nilah|Nocturne|Quinn|Riven|Sylas|Tryndamere|Viego|Yasuo|Yone|Kindred|Aatrox|Vayne"],
 A:['asesinos',"Akali|Akshan|Diana|Ekko|Elise|Evelynn|Fizz|Kassadin|Katarina|Kayn|Kha'Zix|LeBlanc|Locke|Naafiri|Nidalee|Nocturne|Pyke|Qiyana|Rengar|Shaco|Talon|Zed"],
 R:['magos que atrapan',"Ahri|Annie|Aurora|Ekko|Fiddlesticks|LeBlanc|Lissandra|Lux|Neeko|Sylas|Syndra|Twisted Fate|Veigar|Vex|Zoe|Galio|Mel"],
 C:['magos de control',"Anivia|Aurelion Sol|Azir|Brand|Cassiopeia|Fiddlesticks|Heimerdinger|Hwei|Karthus|Kayle|Kennen|Lillia|Malzahar|Mel|Morgana|Orianna|Rumble|Ryze|Swain|Syndra|Taliyah|Teemo|Viktor|Vladimir|Zyra"],
 P:['campeones de alcance',"Brand|Corki|Ezreal|Hwei|Jayce|Karma|Lux|Vel'Koz|Xerath|Ziggs|Zoe|Caitlyn|Zyra"],
 H:['tiradores que escalan',"Aphelios|Jinx|Kai'Sa|Kog'Maw|Sivir|Smolder|Tristana|Twitch|Vayne|Xayah|Yunara|Zeri|Kayle|Kindred"],
 U:['tiradores de utilidad',"Ashe|Caitlyn|Corki|Ezreal|Jhin|Miss Fortune|Senna|Sivir|Varus"],
 M:['tiradores de pelea corta',"Akshan|Draven|Graves|Kai'Sa|Kalista|Kindred|Lucian|Nilah|Quinn|Samira|Tristana"],
 S:['encantadores',"Ivern|Janna|Karma|Lulu|Milio|Nami|Renata Glasc|Senna|Seraphine|Sona|Soraka|Taric|Yuumi|Zilean"],
 I:['soportes que inician',"Alistar|Bard|Blitzcrank|Braum|Leona|Maokai|Morgana|Nautilus|Neeko|Poppy|Pyke|Rakan|Rell|Tahm Kench|Taric|Thresh"]};
export const ESTILO=Object.fromEntries(Object.entries(E).map(([k,[n,c]])=>[k,{n,c:L(c)}]));
export const estilos=c=>Object.keys(ESTILO).filter(k=>ESTILO[k].c.includes(c));
const EN={T:[0,1,2,4],L:[0,1],D:[0,1,2],A:[0,1,2],R:[2,4],C:[0,1,2,4],P:[2,3,4],H:[3],U:[3],M:[1,3],S:[4],I:[4]};// líneas donde cuenta cada estilo
export const PTS={'S+':1,S:.75,A:.45,B:.1,C:-.4,D:-.8},adj=(w,l)=>(w+5)/(w+l+10);
/* tier.actual.r[línea] = "campeón/tier/victorias/uso/baneo/partidas/counter+counter|…" */
export const lineas=t=>t?.L||(t?.r||[]).map(r=>L(r).map(x=>{const[c,k,w,p,b,n,q]=x.split('/');return{c,t:k,w:+w,p:+p,b:+b,n:+n,q:(q||'').split('+').filter(Boolean)}}));
/* juega = [{c,w,l}] campeones que usa en esa línea; fila = tier list de la línea; lista = su lista de Flex; muere = muertes por partida */
export function sugerir({juega,fila,lista,muere,r:linea,sabe=()=>0}){
 const est=c=>estilos(c).filter(k=>EN[k].includes(linea));
 const tot=juega.reduce((s,x)=>s+x.w+x.l,0),st={};
 juega.forEach(x=>est(x.c).forEach(k=>{const y=st[k]??={k,w:0,l:0,c:[]};y.w+=x.w;y.l+=x.l;y.c.push(x)}));
 const per=Object.values(st).map(y=>({...y,n:y.w+y.l,sh:(y.w+y.l)/Math.max(1,tot),c:y.c.sort((a,b)=>b.w+b.l-a.w-a.l)})).sort((a,b)=>b.n-a.n);
 const T=Object.fromEntries(fila.map(x=>[x.c,x])),R=Object.fromEntries(juega.map(x=>[x.c,x])),nuevos=[];
 if(tot>=8)for(const x of fila){
  if(lista.includes(x.c)||x.p<1||(PTS[x.t]??-1)<.4)continue;const r=R[x.c],n=r?r.w+r.l:0;if(n>=4&&adj(r.w,r.l)<.5)continue;
  const f=est(x.c).map(k=>per.find(y=>y.k===k)).filter(y=>y&&y.n>=6&&adj(y.w,y.l)>=.47&&y.c.some(z=>z.c!==x.c)).map(y=>({y,v:Math.min(1,y.sh*1.4)+(adj(y.w,y.l)-.5)*4})).sort((a,b)=>b.v-a.v)[0];if(!f||f.v<.25)continue;
  const dura=muere>=7&&est(x.c).some(k=>k==='T'||k==='L'),fragil=muere>=7&&!dura&&adj(f.y.w,f.y.l)<.55;
  nuevos.push({...x,e:f.y,r:n?r:null,dura,v:f.v+PTS[x.t]+(x.w-50)*.1+(n>=4?(adj(r.w,r.l)-.5)*5:0)+(dura?.25:0)-(fragil?.6:0)+sabe(x.c,n)*.06})}
 nuevos.sort((a,b)=>b.v-a.v);
 const pts=x=>PTS[x.t]??0;
 return{tot,per,mal:tot>=8&&!per.some(y=>y.n>=6&&adj(y.w,y.l)>=.47),nuevos:nuevos.slice(0,4),suyos:lista.map(c=>({c,x:T[c]||null,r:R[c]||null})).sort((a,b)=>(b.x?pts(b.x)+b.x.w/100:-2)-(a.x?pts(a.x)+a.x.w/100:-2))}}
