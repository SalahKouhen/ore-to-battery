import sys
h=open(sys.argv[1],encoding='utf8').read()
def r(a,b):
    global h
    assert h.count(a)==1,(a,h.count(a)); h=h.replace(a,b)
r('</style>','''
.tv main{max-width:none;padding:1.5vh 2vw}.tv .note,.tv #ctl .go{display:none}.tv h1{font-size:3.6vh}.tv #game{height:82vh;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);grid-template-rows:auto 1fr}
.tv #stage{grid-row:1/3}.tv #task{grid-column:2;grid-row:1}.tv #side{grid-column:2}.tv #stage svg{max-height:82vh}.tv #nav{overflow:hidden}.tv{overflow:hidden;cursor:none}
.tv body{font-size:2.3vh}.tv h2{font-size:3.4vh}.tv h3{font-size:2.5vh}.tv .item{font-size:1.9vh}.tv #tray{grid-template-columns:repeat(3,minmax(0,1fr))}.tv .bin{font-size:2.6vh;min-height:26vh}.tv .bin small{font-size:2vh}.tv .bin svg{width:9vh!important}
.tv #mol{padding:2vh 3vw 3vh;gap:1.6vh}.tv #mol h2{font-size:4.4vh}.tv #mn{font-size:2.4vh}.tv #cv{max-height:none;min-height:0}.tv #mc{font-size:3.7vh;max-width:none;min-height:15.6vh}.tv #mol[data-k=quiz] #mc,.tv #mol[data-k=made] #mc{font-size:5vh;min-height:0}.tv #trips,.tv #batt,.tv .arr,.tv .srcs{display:none}.tv #mp figcaption,.tv #gx figcaption{font-size:2vh}.tv #md i{width:3vw;height:1vh}.tv #geo{padding:2vh 3vw}.tv #geo h2{font-size:4.4vh}.tv #gt{font-size:3.7vh;max-width:none;min-height:10vh}.tv #gcv,.tv #gp img{max-height:none}.tv #gc{font-size:1.8vh}.tv .fly{width:15vh;height:15vh;margin:-7.5vh 0 0 -7.5vh}
</style>''')
r('<script>{\n','<script>window.SRV=1;{\n')
r("const hot=window.claude?.hot;hot?.snapshot?.(()=>({v:3,s,max,missed,geo,hist}));hot?.ready?hot.ready(start):start(hot?.data);",r'''
let fly=null;const dur=()=>fetch('/dur').then(q=>{const b=q.headers.get('X-Boot');if(!TV&&dur.b&&b!==dur.b)location.reload();dur.b=b;return q.json()}).then(d=>window.DUR=d).catch(()=>{});dur();setInterval(dur,8000);
if(!TV){
 start();let prev='',busy=0;
 const box=()=>(st().bins?$('bins'):$('stage')).getBoundingClientRect();
 const snap=()=>{const f=document.querySelector('.fly');let fl=null;if(f&&drag?.id){const g=$('stage').getBoundingClientRect();const over=document.querySelector('.bin.over');fl={id:drag.id,x:(parseFloat(f.style.left)-g.x)/g.width,y:(parseFloat(f.style.top)-g.y)/g.height,o:over?over.dataset.bin:document.querySelector('#stage.over')?1:0}}
  return JSON.stringify({s,max,i,placed,ion,kv,H,sel,geo,m:$('say').textContent,bad:$('say').className,v:V&&{k:V.k,list:V.list,n:V.n,b:V.b,rep:V.rep,rev:V.rev,paused:V.paused,s:V.s,g:V.g},fl})};
 setInterval(async()=>{if(busy)return;const j=snap();if(j===prev)return;busy=1;try{await fetch('/state',{method:'POST',body:j});prev=j}catch{}busy=0},50);
}else{
 document.documentElement.classList.add('tv');s=0;draw();say('Open the game on your phone to begin.');
 const show=o=>{const was=[s,i,JSON.stringify(placed),max,ion.filter(t=>t>=1).length].join();s=o.s;max=o.max;i=o.i;placed=o.placed;ion=o.ion;
  if(was!==[s,i,JSON.stringify(placed),max,ion.filter(t=>t>=1).length].join())draw();
  kv=o.kv;if(H&&o.H)H=o.H;const k=$('knob');if(k&&step()?.k){k.value=kv;$('kv').textContent=step().k.f(kv)}scene();say(o.m,o.bad);
  const vk=JSON.stringify(o.v);if(vk!==show.v){show.v=vk;if(o.v){V=o.v;paintV()}else if(V){V=null;hush();paintV()}}
  document.querySelectorAll('.over').forEach(z=>z.classList.remove('over'));
  if(!o.fl){fly?.remove();fly=null;document.querySelectorAll('.item').forEach(q=>{q.style.opacity='';q.classList.toggle('sel',q.dataset.i===o.sel)})}
  else{const it=st().items.find(q=>q[0]===o.fl.id),g=$('stage').getBoundingClientRect(),b=document.querySelector(`[data-i="${o.fl.id}"]`);if(!fly){fly=document.createElement('div');fly.className='fly';fly.innerHTML=ic(it[2]);document.body.append(fly)}
   if(b)b.style.opacity=.3;let x=g.x+cl(o.fl.x)*g.width,y=g.y+cl(o.fl.y)*g.height;const bin=document.querySelector(`.bin[data-bin="${o.fl.o}"]`);
   if(bin){const q=bin.getBoundingClientRect();x=q.x+q.width/2;y=q.y+q.height/2;bin.classList.add('over')}else if(o.fl.o===1)$('stage').classList.add('over');fly.style.left=x+'px';fly.style.top=y+'px'}};
 (async()=>{let n=-1,boot='';for(;;){try{const q=await fetch('/state?'+n),b=q.headers.get('X-Boot');if(boot&&b!==boot)location.reload();boot=b;const t=await q.text(),k=t.indexOf('\n');n=+t.slice(0,k);const o=JSON.parse(t.slice(k+1));if(o.placed)show(o)}catch{n=-1;await new Promise(z=>setTimeout(z,1000))}}})();
}''')
open(sys.argv[2],'w',encoding='utf8',newline='\n').write(h)
