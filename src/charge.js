/* ---------- charging and discharging ---------- */
function settled(j){ion[j]=1;scene();ctl();
 if(j===0){timer=setTimeout(()=>s===9&&soon(()=>play(scenesFor('9:one'))),900)}
 else say(['','',U.slid,U.volts][Math.min(j+1,3)]);
 if(cur()<0)advance()}
function push(n){if(anim||!step()?.c)return;let last=performance.now();const f=t=>{const j=cur();if(j<0){anim=0;return}ion[j]=Math.min(1,ion[j]+Math.min(50,t-last)/800);last=t;if(ion[j]>=1){n--;settled(j);if(n<=0||j===0||cur()<0){anim=0;return}}scene();anim=requestAnimationFrame(f)};anim=requestAnimationFrame(f)}
function discharge(){let p=0,last=performance.now();const f=t=>{p+=Math.min(50,t-last)/9000;last=t;for(let q=0;q<7;q++)ion[7-q]=1-cl((p-q*.11)/.3);scene();if(p<1)anim=requestAnimationFrame(f);else{anim=0;advance()}};anim=requestAnimationFrame(f)}
const pt=e=>{const g=$('stage').querySelector('svg'),m=g.getScreenCTM();return[(e.clientX-m.e)/m.a,(e.clientY-m.f)/m.d]};
/* a tap on the piece in your hand turns it over */
$('stage').addEventListener('click',e=>{if(held&&e.target.closest('#held'))flip()});
$('stage').addEventListener('pointerdown',e=>{if(!step()?.c||anim)return;const j=cur(),[x,y]=pt(e),q=wire(ion[j]);if(Math.hypot(x-q[0],y-q[1])<34){drag={el:j};$('stage').setPointerCapture(e.pointerId);e.preventDefault()}});
$('stage').addEventListener('pointermove',e=>{if(drag?.el===undefined)return;const j=drag.el,[x,y]=pt(e);let b=ion[j],bd=1e9;for(let d=-.12;d<=.121;d+=.01){const t=cl(ion[j]+d),q=wire(t),h=Math.hypot(x-q[0],y-q[1]);if(h<bd){bd=h;b=t}}ion[j]=Math.min(b,.999);if(b>.95){drag=null;settled(j)}else scene()});
const endE=()=>{if(drag?.el!==undefined)drag=null};$('stage').addEventListener('pointerup',endE);$('stage').addEventListener('pointercancel',endE);
/* ---------- dragging things from the tray ---------- */
let skip=0;$('trips').onclick=()=>openMap();$('batt').onclick=openBat;const target=(x,y)=>{const q=document.elementFromPoint(x,y);return st().bins?q?.closest('.bin'):q?.closest('#stage')};
const over=q=>{document.querySelectorAll('.over').forEach(z=>z.classList.remove('over'));q?.classList.add('over')};
$('ctl').addEventListener('pointerdown',e=>{const b=e.target.closest('.item');if(!b||e.button)return;skip=0;drag={id:b.dataset.i,x:e.clientX,y:e.clientY,b,p:e.pointerId}});
addEventListener('pointermove',e=>{if(!drag?.id||e.pointerId!==drag.p)return;if(!drag.fly){if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;const f=drag.fly=document.createElement('div');f.className='fly';f.innerHTML=drag.b.querySelector('svg').outerHTML;document.body.append(f);drag.b.style.opacity=.3}drag.fly.style.left=e.clientX+'px';drag.fly.style.top=e.clientY+'px';over(target(e.clientX,e.clientY));
 if(e.clientY<50)scrollBy(0,-12);else if(e.clientY>innerHeight-30)scrollBy(0,12)});
const end=e=>{if(!drag?.id||e.pointerId!==drag.p)return;const d=drag;drag=null;over();if(!d.fly)return;d.fly.remove();d.b.style.opacity='';skip=1;setTimeout(()=>skip=0,50);if(e.type==='pointerup'){const q=target(e.clientX,e.clientY);if(q)drop(d.id,q.dataset.bin)}};
addEventListener('pointerup',end);addEventListener('pointercancel',end);
$('ctl').addEventListener('click',e=>{const b=e.target.closest('.item');if(!b||skip)return;const id=b.dataset.i;open_({k:'card',list:['i_'+ITEM[s+':'+id]],item:id})});
$('stage').addEventListener('click',e=>{const b=e.target.closest('.bin');if(!b||skip)return;if(sel)drop(sel,b.dataset.bin);else say('Pick something from the tray first.')});
$('nav').addEventListener('click',e=>{const b=e.target.closest('button');if(b)load(+b.dataset.s)});
$('unote').textContent=U.note;
/* ---------- start ---------- */
function start(d){let o=d;if(o?.s===undefined)try{o=JSON.parse(localStorage.getItem(KEY))||(MODE==='play'?null:{s:1,max:1,geo:5});if(MODE!=='play'&&['?start','?play'].includes(location.search))o={...o,s:0,hist:[]};if(MODE!=='play'&&location.search==='?new'){/* debug as a new player: all locked. The old progress is kept beside it */const w=localStorage.getItem(KEY);if(w)localStorage.setItem(KEY+'-before-'+Date.now(),w);o=null}}catch{}o=upgrade(o);missed=(o?.missed||[]).filter(k=>SC[k]);geo=cl(o?.geo|0,0,GEO.length);max=cl(o?.max|0,0,S.length);stars=(o?.stars||[]).filter(n=>S[n]&&factsFor(n).length);hist=readHist(o?.hist);
 if(!o)return begin();/* a new player */
 const k=ek(o?.here);let j=k?hist.findIndex(e=>ek(e)===k):-1;while(j>=0&&hist[j]?.l&&goneP(hist[j].k,hist[j].l[hist[j].n],hist[j].b))j++;/* a page removed since */
 if(hist[j]&&hist[j].s<=max){draw();return show(j)}load(cl(o?.s|0,0,Math.min(max,S.length-1)))}
const hot=window.claude?.hot;hot?.snapshot?.(saved);hot?.ready?hot.ready(start):start(hot?.data);
