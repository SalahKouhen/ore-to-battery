/* ---------- drawing the atoms ---------- */
const partsOf=ty=>MOL[ty]?(MOL[ty].p||MOL[ty]):[[ty,0,0]];
function worldAt(id,b){const w=new World();if(b==='hint'){(HINT[id]||SC[id].b[0][1])(w);w.t={};Object.values(w.z).forEach(z=>z[5]='');return w}if(b==='a'){const L=loopOf(id),z=buildW(L,L.length-1);L.forEach((_,i)=>{const y=buildW(L,i);for(const k in y.t)z.t[k+i]=y.t[k]});return z}SC[id].b.slice(0,b+1).forEach((x,i)=>{w.beat=i;x[1]&&x[1](w)});return w}
const Stage=cv=>{const g=cv.getContext('2d');let live={},w=null,raf=0,last=0,sc='',sb=-1,t3=0,cy=null;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const along=(pts,u)=>{const L=pts.slice(1).map((p,i)=>Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1])),T=L.reduce((a,c)=>a+c,0);let d=(u%1)*T;for(let i=0;i<L.length;i++){if(d<=L[i]){const q=d/(L[i]||1);return[pts[i][0]+(pts[i+1][0]-pts[i][0])*q,pts[i][1]+(pts[i+1][1]-pts[i][1])*q]}d-=L[i]}return pts[pts.length-1]};
 const text=(s,x,y,z,c='#fff',a='center')=>{g.font=`500 ${z}px Rubik,system-ui,sans-serif`;g.textAlign=a;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)};
 const atom=(e,x,y)=>{const[c,r]=EL[e];g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill();g.lineWidth=2.5;g.strokeStyle='#0a1030';g.stroke();g.beginPath();g.arc(x-r*.48,y-r*.55,r*.17,0,7);g.fillStyle='#ffffff90';g.fill();text(e==='e'?'−':e,x,y+1,e==='e'?22:r*.95,/^(Li|C|Co|Fe|N)$/.test(e)?'#fff':'#0a1030')};
 /* one graphite sheet in three dimensions: seen from above, the camera swings down to the side, waits, and swings back */
 const HX=(()=>{const a=66,P=[],B=[];for(let j=-4;j<=4;j++)for(let k=-5;k<=5;k++){const x=k*a*1.732+(j&1?a*.866:0),y=j*a*1.5;[[x,y-a/2],[x,y+a/2]].forEach(p=>Math.abs(p[0])<400&&Math.abs(p[1])<235&&P.push(p))}P.forEach((p,i)=>P.forEach((q,j)=>j>i&&Math.hypot(p[0]-q[0],p[1]-q[1])<a*1.1&&B.push([i,j])));const n=P.map((_,i)=>B.filter(b=>b.includes(i)).length),ok=i=>n[i]>1,m=[];const Z=P.filter((p,i)=>ok(i)&&(m[i]=m.filter(x=>x!==undefined).length,1));return{P:Z,B:B.filter(b=>b.every(ok)).map(b=>b.map(i=>m[i]))}})();
 function hex3(t){const e=(t-t3)/1000,m=u=>{u=cl(u);return u*u*(3-2*u)},f=calm?+(e>3.5&&e<8.5):(m((e-2.5)/2.8)-m((e-8.3)/2.8)),a=f*Math.PI/2,C=Math.cos(a),D=Math.sin(a),Q=HX.P.map(([x,y])=>{const k=1/(1-y*D/1500);return[500+x*k,275+y*C*k,y*D,k]});
  g.strokeStyle='#e9ecf8';HX.B.forEach(([i,j])=>{g.lineWidth=8*Q[i][3];g.beginPath();g.moveTo(Q[i][0],Q[i][1]);g.lineTo(Q[j][0],Q[j][1]);g.stroke()});
  Q.slice().sort((p,q)=>p[2]-q[2]).forEach(q=>{g.save();g.translate(q[0],q[1]);g.scale(q[3]*.9,q[3]*.9);atom('C',0,0);g.restore()});
  g.globalAlpha=Math.abs(f-.5)*2;text(f<.5?'from above':'from the side',500,f<.5?545:380,24,'#ffe45c');g.globalAlpha=1}
 function light(t){const{P,T,k}=w.light,s=(t-t3)/1000,n=Math.floor(s/T)%6,D=P.slice(1).map((p,i)=>Math.hypot(p[0]-P[i][0],p[1]-P[i][1])),L=D.reduce((a,c)=>a+c,0),h=(L+130)*Math.min(1.2,(s%T)/T*k);wave(P,D,L,h,['#ff5a4d','#ff9a3c','#ffe45c','#5fd96a','#5ab4ff','#c58bff'][n])}
 function sun(t){const s=(t-t3)/1000;w.sun.forEach((P,n)=>{const L=Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1]);wave(P,[L],L,(L+130)*((s/2.6+n*.37)%1),P[2]||'#ffe45c',P[3])})}
 /* a wave of light, 130 long, that has come h along the path P */
 function wave(P,D,L,h,c,z=9){g.lineWidth=7;g.lineJoin='round';g.strokeStyle=c;g.beginPath();let on=0;for(let d=Math.max(0,h-130);d<=Math.min(L,h);d+=3){let i=0,q=d;while(i<D.length-1&&q>D[i])q-=D[i++];const a=P[i],b=P[i+1],u=q/D[i],m=Math.sin(d/z)*12,x=a[0]+(b[0]-a[0])*u-(b[1]-a[1])/D[i]*m,y=a[1]+(b[1]-a[1])*u+(b[0]-a[0])/D[i]*m;on?g.lineTo(x,y):g.moveTo(x,y);on=1}g.stroke()}
 /* a drum that turns with its front side going down on the left, through the liquid, and up on the right. The copper on it gets thicker on the way */
 function drum1({x,y,r,T,h,peel},s){if(calm)s=0;const a=-s/T*6.283,C='#d98a4e',R=q=>r+h*(Math.PI-q)/Math.PI,at=(q,d)=>[x+d*Math.cos(q),y+d*Math.sin(q)];g.lineJoin='round';
  if(h){g.beginPath();for(let k=0;k<=40;k++)g.lineTo(...at(Math.PI*(1-k/40),R(Math.PI*(1-k/40))));for(let k=40;k>=0;k--)g.lineTo(...at(Math.PI*(1-k/40),r));g.closePath();g.fillStyle=C;g.fill();g.lineWidth=2.5;g.strokeStyle='#0a1030';g.stroke()}
  if(h&&peel){const p=[[x+r+h/2,y+2],[x+r+h/2+70,30-h],[x+r+h/2+75,-40]];[[h+5,'#0a1030'],[h,C]].forEach(([w,c])=>{g.lineWidth=w;g.strokeStyle=c;g.beginPath();p.forEach(q=>g.lineTo(...q));g.stroke()})}
  g.beginPath();g.arc(x,y,r,0,7);g.fillStyle='#9aa3b0';g.fill();g.lineWidth=4;g.strokeStyle='#0a1030';g.stroke();g.lineWidth=7;g.strokeStyle='#6d7686';for(let k=0;k<3;k++){g.beginPath();g.moveTo(...at(a+k*1.047,r*.62));g.lineTo(...at(a+k*1.047+Math.PI,r*.62));g.stroke()}
  g.beginPath();g.arc(x,y,r*.16,0,7);g.fillStyle='#dfe4ea';g.fill();g.lineWidth=3;g.strokeStyle='#0a1030';g.stroke()}
 /* a big number that changes with time: at(seconds) */
 function count(t){const c=w.count;text(c.at(Math.max(0,(t-t3)/1000)).toLocaleString('en-GB'),c.x,c.y,52,'#ffe45c')}
 /* a graph: axes, the curve f, and a dot that follows at(seconds) */
 function plot(t){const{x0,y0,x1,y1,f,at}=w.plot,a=at((t-t3)/1000);g.lineWidth=5;g.lineJoin='round';g.strokeStyle='#e9ecf8';g.beginPath();g.moveTo(x0,y1);g.lineTo(x0,y0);g.lineTo(x1,y0);g.stroke();g.lineWidth=7;g.strokeStyle='#ffe45c';g.beginPath();for(let x=x0+90;x<=x1-20;x+=6)g.lineTo(x,y0-f(x));g.stroke();g.lineWidth=3;g.strokeStyle='#ffffff70';g.setLineDash([8,8]);g.beginPath();g.moveTo(a,130);g.lineTo(a,y0-f(a));g.stroke();g.setLineDash([]);g.beginPath();g.arc(a,y0-f(a),13,0,7);g.fillStyle='#ff5a4d';g.fill();g.stroke()}
 const put=nw=>{for(const q in live)live[q].wi=0;if(nw.hex||nw.tm)t3=performance.now();let n=0;for(const q in nw.o){const o=nw.o[q];if(!live[q]){const f=o.from||[o.x,o.y];live[q]={x:f[0],y:f[1],al:0,ty:o.ty,ch:o.ch,wi:0,j:0,h:(n*37)%11}}n++}w=nw;if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}};
 const turnTo=c=>{const nw=buildW(c.L,c.i);c.t=performance.now()+(nw.hex?11500:nw.hold?nw.hold:c.i===c.L.length-1?4200:2900);put(nw)};
 function frame(t){raf=requestAnimationFrame(frame);if(!w)return;if(cy&&t>=cy.t){cy.i=(cy.i+1)%cy.L.length;if(!cy.i)live={};turnTo(cy)}const dt=Math.min(.05,(t-last)/1000);last=t;const W=cv.clientWidth,H=cv.clientHeight,D=Math.min(2,devicePixelRatio||1);if(!W)return;if(cv.width!==Math.round(W*D)||cv.height!==Math.round(H*D)){cv.width=Math.round(W*D);cv.height=Math.round(H*D)}
  const k=Math.min(W/1000,H/560)*D;g.setTransform(1,0,0,1,0,0);g.fillStyle='#12267a';g.fillRect(0,0,cv.width,cv.height);g.setTransform(k,0,0,k,(cv.width-1000*k)/2,(cv.height-560*k)/2);
  for(const q in w.z){const[x,y,a,b,c,l]=w.z[q];g.fillStyle=c;g.fillRect(x,y,a,b);if(l)text(l,x+a/2,y+b-20,24,/^#(f|e|d0|c9|9a)/i.test(c)?'#0a1030':'#fff')}
  if(w.cl)w.cl.forEach(([x,y,a,b,c,ring,ry])=>{const L=Math.hypot(a,b);g.save();if(ring){g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.globalAlpha=.5;g.lineWidth=16;g.strokeStyle=c;g.stroke();g.restore();return}g.translate(x+a/2,y+b/2);g.rotate(Math.atan2(b,a));g.beginPath();g.ellipse(0,0,L/2,ry||L*.2+3,0,0,7);g.globalAlpha=.4;g.fillStyle=c;g.fill();g.globalAlpha=1;g.lineWidth=2;g.strokeStyle=c;g.stroke();g.restore()});
  if(w.dr)w.dr.forEach(d=>drum1(d,(t-t3)/1000));
  if(w.count)count(t);
  if(w.plot)plot(t);
  for(const id in live){const o=w.o[id],v=live[id];const al=o&&o.a?1:0;v.al+=(al-v.al)*Math.min(1,dt*4);if(!o&&v.al<.02){delete live[id];continue}if(o){v.ty=o.ty;v.ch=o.ch;v.j+=((calm?0:o.j)-v.j)*dt*3;let tx=o.x,ty=o.y;if(o.way&&o.wb===w.beat&&v.wi<o.way.length){[tx,ty]=o.way[v.wi];if(Math.hypot(tx-v.x,ty-v.y)<40)v.wi++}if(o.fn){let ta;[tx,ty,ta]=o.fn((t-t3)/1000);v.x=tx;v.y=ty;if(ta!=null&&o.a)v.al=ta}if(o.path&&calm&&o.ph)/* no moving pictures wanted: spread along the way, not in a heap */[tx,ty]=along(o.path,o.ph);if(o.path&&!calm){[tx,ty]=along(o.path,t/1000/o.d+(o.ph||0));const s=Math.hypot(tx-v.x,ty-v.y);if(s>260){v.x=tx;v.y=ty}}const e=1-Math.exp(-dt*(o.path?7:2.1));v.x+=(tx-v.x)*e;v.y+=(ty-v.y)*e}}
  const draw=(v,id)=>{if(v.al<.02)return;g.globalAlpha=v.al;if(w.o[id]?.cable){g.lineWidth=6;g.strokeStyle='#e9ecf8';g.beginPath();g.moveTo(v.x,0);g.lineTo(v.x,v.y-46);g.stroke()}const m=MOL[v.ty],P=partsOf(v.ty),h=v.h,jt=(i,z)=>Math.sin(t/1000*(5+(h+i*3)%4)+h+i*2+z)*v.j,to=live[w.o[id]?.face],an=to?Math.atan2(v.y-to.y,v.x-to.x)-Math.PI/2:0,ca=Math.cos(an),sa=Math.sin(an);const Q=P.map((p,i)=>[p[0],v.x+p[1]*ca-p[2]*sa+jt(i,0),v.y+p[1]*sa+p[2]*ca+jt(i,1.7),p[3]]);
   if(P.length>1){const B=m.bonds||(m.chain?P.slice(1).map((_,i)=>[i,i+1]):m.loop?P.map((_,i)=>[i,(i+1)%P.length]):v.ty==='sol'?[[0,1],[0,2],[0,3],[2,4],[3,5],[4,5]]:P.slice(1).map((_,i)=>[0,i+1]));g.lineWidth=9;g.strokeStyle='#e9ecf8';g.beginPath();B.forEach(([a,b])=>{g.moveTo(Q[a][1],Q[a][2]);g.lineTo(Q[b][1],Q[b][2])});g.stroke()}
   Q.forEach(q=>atom(q[0],q[1],q[2]));Q.forEach(q=>{if(q[3]){const r=EL[q[0]][1],x=q[1]+r*.8,y=q[2]-r*.8;g.beginPath();g.arc(x,y,14,0,7);g.fillStyle='#ffe45c';g.fill();text(q[3],x,y+1,16,'#0a1030')}});if(v.ch){const r=P.length>1?Math.max(...P.map(p=>Math.abs(p[1])))+20:EL[v.ty][1];const x=v.x+r*.85,y=v.y-(P.length>1?34:r*.85);if(v.ty!=='e'){g.beginPath();g.arc(x,y,15,0,7);g.fillStyle=/−/.test(v.ch)?'#a5ecff':'#ffe45c';g.fill();text(v.ch,x,y+1,18,'#0a1030')}}g.globalAlpha=1};
  const big=[],small=[];for(const id in live)(partsOf(live[id].ty).length>6?big:small).push(id);big.concat(small).forEach(id=>draw(live[id],id));
  if(w.hex)hex3(t);
  if(w.light)light(t);
  if(w.sun)sun(t);
  for(const q in w.r){const[a,b,c,d]=w.r[q],n=Math.atan2(d-b,c-a);g.strokeStyle=g.fillStyle='#ffe45c';g.lineWidth=7;g.beginPath();g.moveTo(a,b);g.lineTo(c-14*Math.cos(n),d-14*Math.sin(n));g.stroke();g.beginPath();g.moveTo(c,d);g.lineTo(c-26*Math.cos(n-.5),d-26*Math.sin(n-.5));g.lineTo(c-26*Math.cos(n+.5),d-26*Math.sin(n+.5));g.fill()}
  for(const q in w.t){const[s,x,y]=w.t[q];text(s,x,y,28,'#ffe45c')}}
 return{loop(id){if(cy&&cy.id===id)return;live={};sc='loop';sb=-1;cy={id,L:loopOf(id),i:0,t:0};turnTo(cy)},set(id,b){cy=null;if(id!==sc){live={};sc=id;sb=-1}sb=b;put(worldAt(id,b))},stop(){cy=null;cancelAnimationFrame(raf);raf=0;w=null;live={};sc=''}}};
/* ---------- the close-up panel: scenes, ingredient cards, memory questions ---------- */
let V=null,vt=0,missed=[],lastList=[];const cv=$('cv'),stageCv=Stage(cv),TV=!!window.SRV&&location.pathname==='/tv';
const cid=()=>V.list[V.n],quiet=()=>TV||V.paused;
const clipOf=()=>V.k==='quiz'?cid()+(V.rev?'-a':'-q'):V.k==='made'?null:cid()+'-'+V.b;
const textOf=()=>spoken(rawText());
const rawText=()=>V.k==='quiz'?(V.rev?SC[cid()].an:SC[cid()].qz||SC[cid()].q):V.k==='made'?'':SC[cid()].b[V.b][0];
const hint=()=>V?.k==='card';
const goneP=(k,id,b)=>k==='quiz'?GONE.has(id+'-quiz'):k==='sc'&&GONE.has(id+'-'+b);
/* the next page of the list that has not been removed, or null; d=-1: the one before */
const nextP=(d=1)=>{let{n,b}=V;const len=n=>V.k==='quiz'?1:SC[V.list[n]].b.length;for(;;){b+=d;if(b<0||b>=len(n)){n+=d;if(n<0||n>=V.list.length)return null;b=d>0?0:len(n)-1}if(!goneP(V.k,V.list[n],b))return{n,b}}};
/* a look at the map or the battery from the last page of the game, and back to that page */
const peek=f=>{const r=V;V=null;f();V.ret=r;paintV()};
const lastBeat=()=>{for(let b=V.b+1;b<SC[cid()].b.length;b++)if(!goneP(V.k,cid(),b))return false;return true};
function open_(v){v=Object.assign({n:0,b:0,rep:0,paused:false},v);V=v;if(!v.side&&v.list&&(v.k==='sc'||v.k==='quiz')&&goneP(v.k,v.list[v.n],v.b)){const p=nextP();if(!p)return closeV();Object.assign(V,p)}paintV()}
function shut(){clearTimeout(vt);hush();V=null;$('mol').hidden=true;$('geo').hidden=true;stageCv.stop()}
/* what came of the step that was just explained */
const result=()=>step()?.c&&ion[0]>=1?U.skin:st().steps[i-1]?.say||'';
/* what follows when a list of pages is finished, by its tag t */
/* the end of the game: back to the title slide for another round. max stays, so every workshop is still unlocked */
const CONT={p:()=>{if(st().bins){if(done())endStage();return}say(result(),0,[]);if(step()?.u)discharge()},know:()=>endStage(1),trip:()=>s===S.length-1?begin():load(s+1)};
/* ---------- fun facts: a star on the "You made" page. Claimed, it stays at the top and plays the fact again ---------- */
/* stars: the workshops whose fun fact was claimed. starT: when the last one was, for its little jump */
let stars=[],starT=0;
const STAR='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4 30 17.5 44.500 19 33.700 29 36.800 43.500 24 36 11.200 43.500 14.300 29 3.500 19 18 17.500Z" fill="#ffc933" stroke="#b97a00" stroke-width="2.500" stroke-linejoin="round"/></svg>';
const hasFact=n=>factsFor(n).some(id=>SC[id].b.some((_,b)=>!goneP('sc',id,b)));
const starBar=()=>TV||!stars.length?'':`<span class="stars">${stars.filter(hasFact).map(n=>`<button class="star${n===stars.at(-1)&&Date.now()-starT<900?' new':''}" data-star="${n}" aria-label="Fun fact again: ${SC[factsFor(n)[0]].q}" title="${SC[factsFor(n)[0]].q}">${STAR}</button>`).join('')}</span>`;
/* the fun fact is a detour: closing it at any page goes back to what was on the screen before (V.ret), or to the workshop */
function openFact(n){const r=V?.star!==undefined?V.ret:V,then=V?.star!==undefined?V.then:null;if(V?.k==='geo')cancelAnimationFrame(gturn);shut();V={k:'sc',list:factsFor(n),n:0,b:0,rep:0,paused:false,side:1,fact:1,star:n,ret:r||null,then};if(goneP('sc',V.list[0],0))Object.assign(V,nextP());paintV()}
function claim(n){if(!stars.includes(n)){stars.push(n);starT=Date.now();save()}openFact(n)}
/* pages that come by themselves after a short wait: not on top of a fun fact, but when it is closed */
const soon=f=>{if(V?.star!==undefined&&!V.ret)V.then=f;else f()};
function closeV(){if(V?.ret){const r=V.ret;shut();V=r;paintV();return}const v=V,f=v&&(v.then||CONT[v.t]);shut();f&&f();if(!V&&!intro&&v&&!v.side&&v.k!=='card'){record();readShop(v.t==='p')}arrows()}
const play=list=>{if(!list.length){CONT.p();record();arrows();readShop(1);return}lastList=list;open_({k:'sc',list,t:'p'})};
const nextUp=n=>n===S.length-1?'Start again':'Next: '+S[n+1].t;
function paintV(){clearTimeout(vt);if(!V){$('mol').hidden=true;$('geo').hidden=true;stageCv.stop();arrows();return}
 record();arrows();
 if(V.k==='geo'){$('mol').hidden=true;stageCv.stop();paintGeo();return}$('geo').hidden=true;
 $('mol').hidden=false;const S1=V.k==='made'?null:SC[cid()],bt=S1&&V.k!=='quiz'?S1.b[V.b]:null;
 $('mol').dataset.k=hint()?'hint':V.k;$('mq').textContent=V.k==='made'?'You made: '+S[V.s??s].out[0]:V.k==='quiz'?'From memory':S1.q;
 $('mn').textContent=V.t==='know'?U.know:V.k==='quiz'?`${V.n+1} of ${V.list.length}`:V.k!=='made'&&V.list?.length>1?`Why ${V.n+1} of ${V.list.length}`:'';
 const pc=bt&&SPIC[cid()+'-'+V.b];bp=!!bt&&isBat();$('bp').hidden=!bp;if(bp)paintBat();else $('bp').innerHTML='';cv.hidden=!!pc||bp||V.k==='made'||(V.k==='quiz'&&!V.rev);$('mp').hidden=!pc;if(pc){const im=$('mp').querySelector('img');im.src=PHOTO[pc.k];im.alt=pc.alt;im.style.objectFit=pc.fit?'contain':'';im.style.clipPath=pc.clip||'';$('mpc').innerHTML=rich(pc.cap)+(!pc.url?'':` ${pc.pre||'Photo'}: <a href="${pc.url}" target="_blank" rel="noopener">${pc.by}</a>, ${pc.from||'Wikimedia Commons'}`)}
 $('mc').className=bt?.[2]||'';$('mc').innerHTML=V.k==='made'||hint()?'':rich(V.k==='quiz'?(V.rev?S1.an:S1.qz||S1.q):bt[0].startsWith(S1.q+' ')?bt[0].slice(S1.q.length+1):bt[0].startsWith(S1.q+'. ')?bt[0].slice(S1.q.length+2):bt[0]);sources($('ms'),hint()?[]:pageIds());
 $('md').innerHTML=V.k==='sc'||V.k==='card'?S1.b.map((_,i)=>i!==V.b&&goneP(V.k,cid(),i)?'':`<i class="${i<=V.b?'on':''}"></i>`).join(''):'';
 if(!cv.hidden)V.k==='quiz'?stageCv.loop(cid()):stageCv.set(cid(),hint()?'hint':V.b);
 const B=(id,t,c='')=>`<button class="go ${c}" id="${id}">${t}</button>`;
 $('mb').innerHTML=TV?'':V.k==='ruin'?B('vagain','Try again'):V.k==='made'?(hasFact(V.s??s)&&!stars.includes(V.s??s)?`<span class="claim">${STAR}${B('vclaim','Claim fun fact','alt')}</span>`:'')+B('vgo',TRIP.find(t=>t.n===s)?.btn||nextUp(s)):V.k==='quiz'?(V.rev?B('vyes','I knew it')+B('vno','Ask me again later','alt'):B('vrev','Show me the answer')):hint()?B('vuse',st().bins?'Choose where it goes':'Use it')+B('vput','Put it back','alt'):B('vback','Back','alt')+B('vsay','Again','alt')+(bp&&lastBeat()?(V.side&&!TAPS[+cid().slice(2)]?B('vnext',V.ret?'Back to the end':'Back to the workshop'):''):B('vnext',lastBeat()?(nextP()?'Next why':'Got it'):'Next')+(V.fact?B('vskip','Exit','alt'):''));
 const on=(id,f)=>$(id)&&($(id).onclick=f);
 on('vclaim',()=>claim(V.s??s));on('vgo',()=>{if(V.side){V.then=null;closeV()}const n=s,t=TRIP.filter(q=>q.n===n);shut();t.length?openTrip(t,'trip',nextUp(n)):CONT.trip()});on('vrev',()=>{V.rev=1;paintV()});
 on('vyes',()=>mark(1));on('vno',()=>mark(0));on('vback',()=>move(-1));on('vsay',()=>{V.rep++;paintV()});
 on('vagain',closeV);on('vnext',step_);on('vskip',()=>closeV());
 on('vput',()=>{V.then=null;closeV();say('Back on the shelf.')});on('vuse',()=>{const id=V.item;V.then=null;closeV();if(st().bins){sel=id;document.querySelectorAll('.item').forEach(q=>q.classList.toggle('sel',q.dataset.i===id));say('Now tap where it goes.')}else drop(id)});
 speak()}
function step_(){if(!V)return;const p=nextP();if(!p)return closeV();Object.assign(V,p);paintV()}
function mark(ok){const id=cid();missed=missed.filter(x=>x!==id);if(!ok)missed.push(id);save();const p=nextP();if(p){Object.assign(V,p,{rev:0});paintV()}else closeV()}
/* ---------- voice ---------- */
const au=new Audio();let sound=true;const hush=()=>{au.onended=null;au.pause();try{speechSynthesis.cancel()}catch{}};
/* VOICE: the recordings, found by their words, so a line whose words change is never read with an old recording */
const mine=t=>VOICE[spoken(t||'').toLowerCase().replace(/[^a-z0-9]+/g,'')];
/* plays the recordings of these lines one after another, leaving out those that have none. Gives the time it takes, in ms */
function readOut(list){hush();const q=sound?list.map(mine).filter(Boolean):[],ms=q.reduce((a,c)=>a+c[1]*1000,0),go=()=>{au.onended=null;if(q.length){au.src=q.shift()[0];au.onended=go;au.play().catch(()=>{})}};go();return ms}
/* in the workshop: its name and what to do, or only the next thing to do. after: straight after the whys of a step, what came of it comes first */
function readShop(after){if(V||intro||TV)return;const x=st(),a=step();if(after&&!x.bins){readOut([result(),a?.c&&ion[0]>=1?'':a?.ask]);return}if(done())return;readOut(x.bins?(Object.keys(placed).length?[]:[x.t,x.goal,SAY0]):i?[a.ask]:[x.t,x.goal,a.ask])}
function speak(){hush();const c=clipOf(),me=V,b=V.b,n=V.n;/* the battery so far has no voice, and what went wrong is read only the first time */if(/^(b_now|b_full|g_map)$/.test(/sc|geo/.test(V.k)?cid():'')||V.k==='ruin'&&!once(textOf()).length)return;
 if(!TV&&!V.paused){const t=hint()?st().items.find(q=>q[0]===V.item)?.[1]:V.k==='made'?$('mq').textContent:(V.k==='quiz'&&!V.rev?$('mq').textContent+'. ':'')+textOf();if(readOut([t]))return}
 if(!c||hint()||V.paused||!textOf().trim())return;
 if(window.SRV){if(TV){au.src='/a/'+c+'.mp3?'+(window.DURV||'');let fb=0;const other=()=>{if(!fb&&V===me){fb=1;try{const u=new SpeechSynthesisUtterance(textOf());u.lang='en-GB';speechSynthesis.speak(u)}catch{}}};au.onerror=other;au.play().catch(()=>{})}return}
 if(sound&&window.speechSynthesis){const u=new SpeechSynthesisUtterance(textOf());const v=speechSynthesis.getVoices().filter(x=>/^en/.test(x.lang));u.voice=v.find(x=>/natural|neural|premium|enhanced/i.test(x.name)&&/GB/.test(x.lang))||v.find(x=>/natural|neural|google uk/i.test(x.name))||v.find(x=>/GB/.test(x.lang))||v[0]||null;u.rate=.95;speechSynthesis.speak(u)}}
/* ---------- end of a stage: remember it, then what you made ---------- */
function endStage(known){if(s===S.length-1&&known!==1){open_({k:'sc',list:KNOW,t:'know'});return}const list=stageList(s),old=missed.filter(x=>!list.includes(x)).slice(0,3);open_({k:'quiz',list:[...old,...list],t:'q'})}
CONT.q=()=>{max=Math.max(max,Math.min(s+1,S.length-1));if(s===S.length-1)max=S.length;save();nav();open_({k:'made',list:stageList(s)})};
