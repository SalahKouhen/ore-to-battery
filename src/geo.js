/* ---------- the globe ---------- */
const RAD=Math.PI/180,SHAPES=Object.entries(LAND).map(([n,R])=>({n,r:R.map(o=>{let x=0,y=0;const p=[];for(let i=0;i<o.length;i+=2){x+=o[i];y+=o[i+1];p.push([x/10,y/10])}return p})}));
const gcv=$('gcv'),gx=gcv.getContext('2d',{willReadFrequently:true}/* drawn without the graphics chip: from some angles Chrome's chip drawing failed and left the globe blank */);let geo=0,gturn=0,gdown=null,gpts={};
const ALLG=[...GEO,...TRIP],gOf=()=>isMap()?(V.g.pt?{...mapPic(V.g.pt),map:1}:mapNow()):ALLG.find(g=>'g_'+g.k===cid()),gPic=()=>isMap()?!!V.g.pt:V.b===(gOf().trip?2:1);
const gR=()=>Math.min(gcv.clientWidth,gcv.clientHeight)*.47*V.g.z;
function proj(lon,lat){const g=V.g,a=(lon-g.lon)*RAD,p=lat*RAD,q=g.lat*RAD,c=Math.cos(p),R=gR();return[gcv.clientWidth/2+R*c*Math.sin(a),gcv.clientHeight/2-R*(Math.cos(q)*Math.sin(p)-Math.sin(q)*c*Math.cos(a)),Math.sin(q)*Math.sin(p)+Math.cos(q)*c*Math.cos(a)]}
function unproj(x,y){const g=V.g,R=gR(),u=(x-gcv.clientWidth/2)/R,v=(gcv.clientHeight/2-y)/R,h=Math.hypot(u,v);if(h>1)return null;const c=Math.asin(h),q=g.lat*RAD;if(!h)return[g.lon,g.lat];const lat=Math.asin(Math.cos(c)*Math.sin(q)+v*Math.sin(c)*Math.cos(q)/h),lon=g.lon+Math.atan2(u*Math.sin(c),h*Math.cos(c)*Math.cos(q)-v*Math.sin(c)*Math.sin(q))/RAD;return[((lon+540)%360+360)%360-180,lat/RAD]}
const inside=(r,x,y)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const[a,b]=r[i],[d,e]=r[j];if(b>y!==e>y&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
function countryAt(x,y){const p=unproj(x,y);if(!p)return p;const L=SHAPES.filter(s=>s.r.some(r=>inside(r,p[0],p[1])));return(L.find(s=>s.n==='Lesotho')/* it lies inside South Africa's outline */||L[0])?.n}
/* a finger is wider than a small country: near enough on the screen counts */
function near(n,x,y,px){return SHAPES.find(s=>s.n===n).r.some(r=>r.some(p=>{const q=proj(...p);return q[2]>0&&Math.hypot(q[0]-x,q[1]-y)<px}))}
function drawGlobe(){if(!V||V.k!=='geo'||gPic())return;const W=gcv.clientWidth,H=gcv.clientHeight,D=Math.min(2,devicePixelRatio||1);if(!W)return;gcv.width=W*D;gcv.height=H*D;gx.setTransform(D,0,0,D,0,0);const R=gR(),X=W/2,Y=H/2;
 gx.beginPath();gx.arc(X,Y,R,0,7);gx.fillStyle='#2b7fb5';gx.fill();gx.save();gx.clip();
 gx.strokeStyle='#ffffff2e';gx.lineWidth=1;const line=f=>{gx.beginPath();let on=0;for(let t=0;t<=72;t++){const q=proj(...f(t));if(q[2]>0){on?gx.lineTo(q[0],q[1]):gx.moveTo(q[0],q[1]);on=1}else on=0}gx.stroke()};
 for(let a=-180;a<180;a+=30)line(t=>[a,-90+t*2.5]);for(let a=-60;a<=60;a+=30)line(t=>[-180+t*5,a]);
 for(const s of SHAPES){gx.fillStyle=s.n===V.g.hit?'#ffd43b':s.n===V.g.miss?'#f08a6c':'#cfe0a6';for(const r of s.r){let any=0;gx.beginPath();r.forEach((p,i)=>{let[x,y,z]=proj(...p);if(z<0){const h=Math.hypot(x-X,y-Y)||1;x=X+(x-X)/h*R;y=Y+(y-Y)/h*R}else any=1;i?gx.lineTo(x,y):gx.moveTo(x,y)});if(any){gx.closePath();gx.fill();gx.strokeStyle='#12267a';gx.lineWidth=.8;gx.stroke()}}}
 gx.restore();gx.beginPath();gx.arc(X,Y,R,0,7);gx.strokeStyle='#fff';gx.lineWidth=2;gx.stroke();
 drawTrip(X,Y,R);
 if(V.g.key){gx.strokeStyle='#d4143c';gx.lineWidth=3;gx.beginPath();gx.moveTo(X-14,Y);gx.lineTo(X+14,Y);gx.moveTo(X,Y-14);gx.lineTo(X,Y+14);gx.stroke()}}
/* lines between places, lifted off the ground a little so they read as journeys */
function drawTrip(X,Y,R){const g=gOf(),u=V.g.arc;if(!g.trip)return;const vec=(a,b)=>{const p=b*RAD,q=a*RAD;return[Math.cos(p)*Math.cos(q),Math.cos(p)*Math.sin(q),Math.sin(p)]};const on=new Set(g.dots||[]);
 g.arcs.forEach(s=>{const[f,t]=s.split('-'),A=vec(PLACE[f][1],PLACE[f][2]),B=vec(PLACE[t][1],PLACE[t][2]),w=Math.acos(cl(A[0]*B[0]+A[1]*B[1]+A[2]*B[2],-1,1));on.add(f);if(u>=1)on.add(t);if(!u)return;let tip=null;gx.beginPath();let pen=0;
  for(let i=0;i<=60*u;i++){const e=i/60,a=Math.sin((1-e)*w)/Math.sin(w),b=Math.sin(e*w)/Math.sin(w),v=[0,1,2].map(j=>a*A[j]+b*B[j]),h=1+.16*w*Math.sin(Math.PI*e)/Math.PI*1.4,q=proj(Math.atan2(v[1],v[0])/RAD,Math.asin(cl(v[2],-1,1))/RAD),x=X+(q[0]-X)*h,y=Y+(q[1]-Y)*h,see=q[2]>0||Math.hypot(x-X,y-Y)>R;if(see){pen?gx.lineTo(x,y):gx.moveTo(x,y);tip=[x,y]}else tip=null;pen=see}
  gx.strokeStyle='#d4143c';gx.lineWidth=3;gx.stroke();if(tip&&u<1){gx.beginPath();gx.arc(tip[0],tip[1],7,0,7);gx.fillStyle='#d4143c';gx.fill();gx.strokeStyle='#fff';gx.lineWidth=2;gx.stroke()}});
 if(g.map)return mapDots(X,Y);
 const F=Math.max(14,Math.min(gcv.clientWidth,gcv.clientHeight)*.032),crowd=V.g.z<2;gx.font=`500 ${F}px Rubik,system-ui,sans-serif`;gx.textAlign='center';gx.textBaseline='middle';
 on.forEach(k=>{const P=PLACE[k],q=proj(P[1],P[2]);if(q[2]<.05)return;gx.beginPath();gx.arc(q[0],q[1],5,0,7);gx.fillStyle='#d4143c';gx.fill();gx.strokeStyle='#fff';gx.lineWidth=2;gx.stroke();
  if(g.mute?.includes(k)||crowd&&g.arcs.length>4&&/^(xin|quz|gui|gon|bao)$/.test(k))return;const x=cl(q[0],gx.measureText(P[0]).width/2+4,gcv.clientWidth-gx.measureText(P[0]).width/2-4),y=q[1]+P[3]*(F*.6+10);gx.lineWidth=4;gx.strokeStyle='#fff';gx.strokeText(P[0],x,y);gx.fillStyle='#0c1a57';gx.fillText(P[0],x,y)});}
const gview=n=>{const g=ALLG.find(q=>'g_'+q.k===V.list[n]);return{lon:g.go[0],lat:g.go[1],z:g.go[2]||1,msg:'',bad:0}};
const tripEnd=g=>({lon:g.at[0],lat:g.at[1],z:g.at[2],hit:g.c,arc:1,msg:'',bad:0});
function openTrip(T,t,end,side){V={list:T.map(g=>'g_'+g.k)};const g=gview(0);open_({k:'geo',list:V.list,n:0,g,t,end,side})}
/* turn the globe and draw the lines; the words change at once, the next page waits for a tap */
function follow(){const g=gOf(),me=V,a={...V.g},d=((g.at[0]-a.lon+540)%360+360)%360-180,t0=performance.now(),T=matchMedia('(prefers-reduced-motion:reduce)').matches?1:2600;cancelAnimationFrame(gturn);Object.assign(V.g,{hit:g.c,miss:'',bad:0,msg:'',key:0,arc:.01});V.b=1;paintGeo();
 const f=t=>{if(V!==me||V.b!==1||V.g.arc>=1)return;const u=cl((t-t0)/T,.01,1),e=u*u*(3-2*u);V.g.lon=a.lon+d*e;V.g.lat=a.lat+(g.at[1]-a.lat)*e;V.g.z=a.z+(g.at[2]-a.z)*e;V.g.arc=u;drawGlobe();if(u<1)gturn=requestAnimationFrame(f)};gturn=requestAnimationFrame(f)}
function openGeo(n=0,side){V={list:GEO.map(g=>'g_'+g.k)};const g=gview(n);open_({k:'geo',list:V.list,n,g,side})}
function turnTo(at,then){cancelAnimationFrame(gturn);const me=V,a={...V.g},d=((at[0]-a.lon+540)%360+360)%360-180,z=at[2]||a.z,t0=performance.now();const f=t=>{if(V!==me)return;const u=cl((t-t0)/900),e=u*u*(3-2*u);V.g.lon=a.lon+d*e;V.g.lat=a.lat+(at[1]-a.lat)*e;V.g.z=a.z+(z-a.z)*e;drawGlobe();if(u<1)gturn=requestAnimationFrame(f);else then&&then()};gturn=requestAnimationFrame(f)}
function found(){hush();const g=gOf();if(g.trip)return follow();V.g.hit=g.c;V.g.miss='';V.g.bad=0;V.g.msg=yes();gmsg();turnTo([...g.at,Math.max(V.g.z,1.5)],()=>gbtn())}
const yes=()=>GMSG.yes.replace('*',gOf().c),wrong=()=>[V.g.miss?GMSG.wrong.replace('*',V.g.miss):GMSG.sea,gOf().hint].filter(Boolean).join(' ');
function guess(x,y){if(isMap())return mapTap(x,y);if(V.g.hit||(gOf().trip&&!gOf().tap))return;const g=gOf(),n=countryAt(x,y);if(n===g.c||near(g.c,x,y,12))return found();V.g.miss=n||'';V.g.bad=1;V.g.msg=wrong();gmsg();drawGlobe();readOut([V.g.miss?'':GMSG.sea,g.hint])}
function gmsg(){const t=V.g.pt?U['at_'+V.g.pt]:V.b?rawText():V.g.msg||rawText();$('gt').innerHTML=rich(t);sources($('gs'),V.g.pt?['u.at_'+V.g.pt]:V.b?pageIds():[]);$('gt').className=!V.b&&V.g.bad?'bad':''}
function gbtn(){if(TV){$('gb').innerHTML='';return}record();arrows();if(isMap())return mapButtons();const B=(id,t,c='')=>`<button class="go ${c}" id="${id}">${t}</button>`,last=V.n>=V.list.length-1,g=gOf();if(g.trip){tripBtn(B,g,last);return}
 $('gb').innerHTML=V.b?B('gback','Back','alt')+B('gsay','Again','alt')+B('gnext',last?(V.side?'Back to the workshop':'Sort them'):'Next one'):V.g.hit?B('gphoto',g.see||'See a mine'):B('gsay','Again','alt')+B('gin','Zoom in','alt')+B('gout','Zoom out','alt')+B('gshow','Show me','alt')+B('gskip',V.side?'Back to the workshop':'Skip to sorting','alt');
 const on=(id,f)=>$(id)&&($(id).onclick=f);
 on('gsay',()=>{V.g.msg='';V.g.bad=0;V.rep++;paintGeo()});on('gin',()=>{V.g.z=cl(V.g.z*1.5,1,6);drawGlobe()});on('gout',()=>{V.g.z=cl(V.g.z/1.5,1,6);drawGlobe()});on('gshow',found);
 on('gphoto',()=>{V.b=1;paintGeo()});on('gback',()=>move(-1));on('gskip',()=>{geo=GEO.length;save();closeV()});
 on('gnext',()=>{geo=Math.max(geo,V.n+1);save();if(last)return closeV();V.n++;V.b=0;V.g=gview(V.n);paintGeo()})}
function tripBtn(B,g,last){const more=V.b===1&&SC[cid()].b.length>2;
 $('gb').innerHTML=V.b?B('gback','Back','alt')+B('gsay','Again','alt')+(more?B('gphoto','See the place'):(g.k==='tend'?`<button class="go alt pic" id="gtrips">${$('trips').innerHTML}Your journey</button><button class="go alt pic" id="gbatt"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="10" width="38" height="28" rx="4" fill="#12267a"/>${batIcon(S.length)}</svg>Your battery</button>`:'')+B('gnext',last?V.end||'Back to the workshop':'Next stop')):B('gsay','Again','alt')+(g.tap?B('gin','Zoom in','alt')+B('gout','Zoom out','alt')+B('gshow','Show me','alt'):B('gshow','Follow it'))+B('gskip','Skip','alt');
 const on=(id,f)=>$(id)&&($(id).onclick=f);on('gsay',()=>{V.g.msg='';V.g.bad=0;V.rep++;paintGeo()});on('gin',()=>{V.g.z=cl(V.g.z*1.5,1,6);drawGlobe()});on('gout',()=>{V.g.z=cl(V.g.z/1.5,1,6);drawGlobe()});on('gshow',follow);on('gtrips',()=>peek(openMap));on('gbatt',()=>peek(openBat));on('gphoto',()=>{V.b=2;paintGeo()});on('gskip',closeV);
 on('gback',()=>move(-1));on('gnext',()=>{if(last)return closeV();V.n++;V.b=0;V.g=gview(V.n);paintGeo()})}
function paintGeo(){record();arrows();const g=gOf(),me=V;$('geo').hidden=false;$('gq').textContent=SC[cid()].q;$('gn').textContent=V.list.length>1?`${V.n+1} of ${V.list.length}`:'';$('gi').innerHTML=ic(g.map?['can']:g.trip?S[g.n].out[1]:S[0].items.find(q=>q[0]===(g.it||g.k))[2]);$('geo').setAttribute('aria-label',g.map?'Your journey so far':g.trip?'Where it goes next':'Where the raw materials come from');
 gcv.hidden=gPic();$('gp').hidden=!gPic();if(gPic()){const im=$('gpi');if(im.dataset.k!==g.k){im.src=PHOTO[g.k];im.dataset.k=g.k;im.alt=g.alt}const A=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`,X=OREPIC[g.k]||[];$('gx').innerHTML=X.map(o=>`<figure><img alt="${o.alt}" src="${PHOTO[o.k]}"><figcaption>${rich(o.cap)} <span>${A(o.url,'Photo page')}, ${o.by}</span></figcaption></figure>`).join('');$('gx').hidden=!X.length;$('gc').innerHTML=(X.length?g.pic||'Mine photo: ':'Photo: ')+A(g.url,g.by)+', Wikimedia Commons'}
 gmsg();gbtn();requestAnimationFrame(drawGlobe);
 const k=[cid(),V.b,V.rep,V.paused].join();if(!TV||paintGeo.k!==k){paintGeo.k=k;speak()}}
gcv.addEventListener('pointerdown',e=>{if(!V?.g||(V.g.hit&&!(V.g.arc>=1)))return;cancelAnimationFrame(gturn);V.g.key=0;gpts[e.pointerId]=[e.offsetX,e.offsetY];gdown={x:e.offsetX,y:e.offsetY,m:0};try{gcv.setPointerCapture(e.pointerId)}catch{}});
gcv.addEventListener('pointermove',e=>{const p=gpts[e.pointerId];if(!p||!V?.g)return;const ids=Object.keys(gpts);if(ids.length>1){const o=gpts[ids.find(q=>+q!==e.pointerId)],a=Math.hypot(p[0]-o[0],p[1]-o[1]),b=Math.hypot(e.offsetX-o[0],e.offsetY-o[1]);V.g.z=cl(V.g.z*b/(a||1),1,6);if(gdown)gdown.m=99}else{if(gdown)gdown.m=Math.max(gdown.m,Math.hypot(e.offsetX-gdown.x,e.offsetY-gdown.y));if(gdown?.m>8){const k=1/gR()/RAD;V.g.lon=((V.g.lon-(e.offsetX-p[0])*k+540)%360+360)%360-180;V.g.lat=cl(V.g.lat+(e.offsetY-p[1])*k,-85,85)}else return}gpts[e.pointerId]=[e.offsetX,e.offsetY];drawGlobe()});
const gup=e=>{if(!gpts[e.pointerId])return;delete gpts[e.pointerId];const d=gdown;if(Object.keys(gpts).length)return;gdown=null;if(d&&d.m<=8&&e.type==='pointerup'&&V?.k==='geo'&&!V.b)guess(e.offsetX,e.offsetY)};
gcv.addEventListener('pointerup',gup);gcv.addEventListener('pointercancel',gup);
gcv.addEventListener('wheel',e=>{if(!V?.g||(V.g.hit&&!(V.g.arc>=1)))return;e.preventDefault();V.g.z=cl(V.g.z*(e.deltaY<0?1.15:1/1.15),1,6);drawGlobe()},{passive:false});
gcv.addEventListener('keydown',e=>{if(!V?.g||(V.g.hit&&!(V.g.arc>=1)))return;const d={ArrowLeft:[-6,0],ArrowRight:[6,0],ArrowUp:[0,6],ArrowDown:[0,-6]}[e.key];if(d){V.g.lon=((V.g.lon+d[0]/V.g.z+540)%360+360)%360-180;V.g.lat=cl(V.g.lat+d[1]/V.g.z,-85,85)}else if(e.key==='Enter'||e.key===' ')guess(gcv.clientWidth/2,gcv.clientHeight/2);else if(e.key==='+'||e.key==='=')V.g.z=cl(V.g.z*1.3,1,6);else if(e.key==='-')V.g.z=cl(V.g.z/1.3,1,6);else return;e.preventDefault();V.g.key=1;drawGlobe()});
addEventListener('resize',drawGlobe);
/* a browser short of memory may throw a canvas away and hand it back empty */
gcv.addEventListener('contextrestored',()=>requestAnimationFrame(drawGlobe));
