/* ---------- the globe button: every line and place so far. Points with a photo open it, with a label and nothing else ----------
 The state is an ordinary globe page (list g_map); V.g.pt is the place whose photo is open. */
const MPIC={gre:'li',kol:'co',sam:'oil',chu:'cu',bof:'al',gui:'tcu',gon:'tal',nin:'tcell'},isMap=()=>V?.k==='geo'&&cid()==='g_map';
/* the lines and places the player has seen (all: everything, for the debug page) */
function mapNow(){const all=V.g.all,T=TRIP.filter(t=>all||t.n<max),dots=new Set(GEO.filter((g,i)=>all||max||i<geo).map(g=>Object.keys(MPIC).find(p=>MPIC[p]===g.k))),arcs=new Set();
 T.forEach(t=>{t.arcs.forEach(a=>{arcs.add(a);a.split('-').forEach(p=>dots.add(p))});(t.dots||[]).forEach(p=>dots.add(p))});
 return{k:'map',trip:1,map:1,arcs:[...arcs],dots:[...dots].filter(p=>PLACE[p]?.[0])}}
/* a place gets its photo once the page with that photo has been reached */
const mapPic=p=>{const g=ALLG.find(q=>q.k===MPIC[p]);return g&&(V.g.all||!g.trip||g.n<max)?g:null};
function openMap(all){open_({k:'geo',list:['g_map'],side:1,g:{lon:60,lat:15,z:1,arc:1,msg:'',bad:0,all:all?1:0}})}
/* points under a finger: one opens, several close together zoom in first */
function mapTap(x,y){const L=mapNow().dots.map(p=>{const q=proj(PLACE[p][1],PLACE[p][2]);return{p,d:q[2]>.05?Math.hypot(q[0]-x,q[1]-y):99,at:[PLACE[p][1],PLACE[p][2]]}}).filter(o=>o.d<26).sort((a,b)=>a.d-b.d);if(!L.length)return;
 if(L.length>1&&V.g.z<6&&L[1].d-L[0].d<14){const m=[0,1].map(j=>L.reduce((t,o)=>t+o.at[j],0)/L.length);return turnTo([...m,V.g.z<3?4:6])}
 mapOpen(L[0].p)}
function mapOpen(p){if(mapPic(p)){V.g.pt=p;V.g.msg='';cancelAnimationFrame(gturn)}else V.g.msg=U['at_'+p];paintGeo()}
function mapBack(){V.g.pt=0;V.g.msg='';paintGeo()}
/* names that would land on another name go to the other side of their point, or wait until you zoom in */
function mapDots(X,Y){const F=Math.max(14,Math.min(gcv.clientWidth,gcv.clientHeight)*.032),D=mapNow().dots.map(p=>({p,pic:mapPic(p),q:proj(PLACE[p][1],PLACE[p][2])})).filter(o=>o.q[2]>.05).sort((a,b)=>!!b.pic-!!a.pic),B=[],hit=b=>B.some(c=>b[0]<c[2]&&b[2]>c[0]&&b[1]<c[3]&&b[3]>c[1]);
 gx.font=`500 ${F}px Rubik,system-ui,sans-serif`;gx.textAlign='center';gx.textBaseline='middle';
 D.forEach(o=>{const r=o.pic?9:5;B.push([o.q[0]-r,o.q[1]-r,o.q[0]+r,o.q[1]+r])});
 [...D].reverse().forEach(o=>{gx.beginPath();gx.arc(o.q[0],o.q[1],o.pic?9:5,0,7);gx.fillStyle=o.pic?'#ffd43b':'#d4143c';gx.fill();gx.strokeStyle=o.pic?'#d4143c':'#fff';gx.lineWidth=o.pic?4:2;gx.stroke()});
 D.forEach(o=>{const t=PLACE[o.p][0],w=gx.measureText(t).width/2+4,x=cl(o.q[0],w,gcv.clientWidth-w);for(const d of[PLACE[o.p][3],-PLACE[o.p][3]]){const y=o.q[1]+d*(F*.6+13),b=[x-w,y-F*.6,x+w,y+F*.6];if(hit(b))continue;B.push(b);gx.lineWidth=4;gx.strokeStyle='#fff';gx.strokeText(t,x,y);gx.fillStyle='#0c1a57';gx.fillText(t,x,y);break}})}
function mapButtons(){const B=(id,t,c='')=>`<button class="go ${c}" id="${id}">${t}</button>`,on=(id,f)=>$(id)&&($(id).onclick=f),z=k=>()=>{V.g.z=cl(V.g.z*k,1,6);drawGlobe()};
 $('gb').innerHTML=V.g.pt?B('mback','Back to the map'):B('gin','Zoom in','alt')+B('gout','Zoom out','alt')+B('mclose',V.ret?'Back to the end':'Back to the workshop');
 on('mback',mapBack);on('gin',z(1.5));on('gout',z(1/1.5));on('mclose',closeV)}
