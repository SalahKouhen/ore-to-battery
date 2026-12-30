/* ---------- back and forward through one timeline of the whole game ---------- */
/* hist: every state the player has been in, in the order of the game; at: the one on show.
   An entry holds the workshop (s stage, i step, p what has been placed and in which order, e lithium ions, o order of the steps)
   and the page over it (k kind, l list, n and b place in it, t what comes after). Section s=-3 title, -2 contents and (b 1) what the game is about, -1 globe, 0 to 11 workshops.
   Going back really puts the game back in that state. Doing the same again walks along the timeline; doing something else
   replaces what came after it in that workshop. Ingredient cards and replays (V.side) are detours and are not on it. */
let hist=[],at=-1;
const BASE=S.map(x=>x.any?x.steps.map(a=>a.d):0),NIL=Array(8).fill(0);
const stageKeys=n=>S[n].bins?S[n].items.map(q=>q[0]):n===9?['one','c','seal']:S[n].steps.map(a=>a.d||(a.k?'k':'u'));
const stageList=n=>[...stageKeys(n).flatMap(k=>scenesFor(n+':'+k)),...(n===S.length-1?scenesFor('know'):[])];
const ent=(w,k,l,n,b,t)=>({s:w.s,i:w.i,p:w.p.map(q=>[...q]),e:w.e.some(x=>x)?[...w.e]:0,o:w.o,k,l,n,b,t:t||0});
const GLOBE={s:-1,i:0,p:[],e:NIL,o:0};
const ek=e=>e?JSON.stringify([e.s,e.i,e.p,e.e,e.o,e.k,e.l,e.n,e.b,e.t]):'';
const shopNow=()=>({s,i,p:Object.entries(placed),e:ion,o:BASE[s]?S[s].steps.map(a=>a.d):0});
/* the state on show, or null in between two states and on detours */
function nowAt(){if(intro)return intro.real?ent({...GLOBE,s:intro.p?-2:-3},intro.p?'c':'t',0,0,intro.p>1?1:0):null;
 if(!V)return done()||step()?.u?null:ent(shopNow(),'shop',0,0,0);
 if(V.side||V.k==='card')return null;
 const g=V.k==='geo'&&!gOf().trip,e=ent(g?GLOBE:shopNow(),V.k,V.list||0,V.n,V.b,V.t);if(V.k==='geo'&&V.g?.hit)e.h=1;return e}
const settledAt=()=>{const e=nowAt();return!!e&&ek(e)===ek(hist[at])};
function record(){if(TV)return;const e=nowAt();if(!e)return;const k=ek(e);
 if(ek(hist[at])===k){if(e.h&&!hist[at].h){hist[at].h=1;save()}return}
 let j=ek(hist[at+1])===k?at+1:hist.findIndex(h=>ek(h)===k);
 if(j<0){hist=hist.filter((h,q)=>q<=at||h.s!==e.s);j=at+1;hist.splice(j,0,e)}at=j;save()}
/* a stage as it goes when played straight through */
function synth(n,order){const o=[],pages=(w,k,l,t)=>l.forEach((id,q)=>(k==='quiz'?[0]:SC[id].b).forEach((_,b)=>o.push(ent(w,k,l,q,b,t))));
 if(n<0){pages(GLOBE,'geo',GEO.map(g=>'g_'+g.k));o.forEach(e=>e.h=1);return o}
 const x=S[n],w={s:n,i:0,p:[],e:Array(8).fill(n===10?1:0),o:BASE[n]},shop=()=>o.push(ent(w,'shop',0,0,0));if(SC['b_'+n])pages(w,'sc',['b_'+n],'b');shop();
 if(x.bins){const L=order||x.items.map(q=>q[0]);L.forEach((id,q)=>{w.p.push([id,x.to?.[id]||id]);pages(w,'sc',scenesFor(n+':'+id),'p');if(q<L.length-1)shop()})}
 else x.steps.forEach((a,q)=>{const d=BASE[n]?BASE[n][q]:a.d;if(n===9&&a.c){w.e[0]=1;pages(w,'sc',scenesFor('9:one'),'p');shop();w.e.fill(1)}
  if(a.u)w.e.fill(0,1);w.i++;if(d)w.p.push([d,1]);pages(w,'sc',scenesFor(n+':'+(d||(a.k?'k':a.c?'c':'u'))),'p');if(x.steps[q+1]&&!x.steps[q+1].u)shop()});
 if(n===S.length-1)pages(w,'sc',KNOW,'know');pages(w,'quiz',stageList(n),'q');o.push(ent(w,'made',stageList(n),0,0));pages(w,'geo',TRIP.filter(t=>t.n===n).map(t=>'g_'+t.k),'trip');return o}
/* stages that were jumped over get their pages too, so that back never skips one */
function fill(n){for(let q=-1;q<n;q++)if(!hist.some(h=>h.s===q)){const j=hist.findIndex(h=>h.s>q);hist.splice(j<0?hist.length:j,0,...synth(q))}}
/* the pages of a workshop's fun fact; they are not on the timeline */
const factPages=n=>factsFor(n).flatMap((id,q,l)=>SC[id].b.map((_,b)=>({k:'sc',l,n:q,b})));
const START=()=>[ent({...GLOBE,s:-3},'t',0,0,0),ent({...GLOBE,s:-2},'c',0,0,0),ent({...GLOBE,s:-2},'c',0,0,1)];
const okE=e=>e&&typeof e==='object'&&Array.isArray(e.p)&&e.s>=-1&&e.s<S.length&&['shop','sc','quiz','made','geo'].includes(e.k)&&(e.k==='shop'||Array.isArray(e.l)&&e.l.every(x=>SC[x])&&(e.k==='made'||e.n<e.l.length&&e.b<SC[e.l[e.n]].b.length))&&(e.s<0||e.i<=(S[e.s].steps?.length||0));
/* games saved while there were 12 workshops (no v): coating the foils was the 8th, and is now the end of the 6th and 7th. A workshop that was finished gets its new pages */
function upgrade(o){return factSave(oilSave(coatSave(o)))}
/* v 4: fun facts were pages of the timeline, between the questions and "You made" */
function factSave(o){if(!o||o.v>3||o.s===undefined)return o;let h=Array.isArray(o.hist)?o.hist:[],here=o.here,max_=o.max|0;const f=e=>e&&e.t==='f';
 if(f(here)){here={...here,k:'made',l:stageList(here.s),n:0,b:0,t:0};max_=Math.max(max_,here.s===S.length-1?S.length:here.s+1);if(!h.some(e=>e&&e.k==='made'&&e.s===here.s))h=h.toSpliced(h.findLastIndex(e=>e&&e.s===here.s)+1,0,here)}
 return{...o,v:4,max:max_,here,hist:h.filter(e=>!f(e))}}
/* v 2: carbon came from a graphite mine, and stages 1 and 6 were about the ore. Finished ones get the oil pages, an unfinished one starts again */
function oilSave(o){if(!o||o.v>2||o.s===undefined)return o;const max_=o.max|0,H=Array.isArray(o.hist)?o.hist:[];let h=H;
 if(typeof H[0]!=='string'){h=H.filter(e=>e);
  if(h.some(e=>e.s===-1)){const old=h.filter(e=>e.s===-1),n=old.length;h=h.filter(e=>e.s!==-1);h.unshift(...synth(-1).slice(0,n))}
  for(const n of[0,5])if(h.some(e=>e.s===n)){const j=h.findIndex(e=>e.s===n),mine=h.filter(e=>e.s===n),p=(mine.findLast(e=>e.p?.length>4)?.p||[]).map(q=>q[0]);h=h.filter(e=>e.s!==n);if(max_>n)h.splice(j,0,...synth(n,n===0&&p.length===5?p:0))}}
 return{...o,v:3,hist:h}}
function coatSave(o){if(!o||o.v||o.s===undefined)return o;const c=k=>k>7?k-1:k,max_=c(o.max|0),H=Array.isArray(o.hist)?o.hist:[];let h;
 if(typeof H[0]==='string')h=H.filter(x=>+x.split('|')[0]!==7).map(x=>{const q=x.split('|');q[0]=c(+q[0]);return q.join('|')});
 else{h=H.filter(e=>e&&e.s!==7&&e.t!=='b').map(e=>({...e,s:c(e.s)}));for(const n of[5,6])if(h.some(e=>e.s===n)){const j=h.findIndex(e=>e.s===n),mine=h.filter(e=>e.s===n&&(e.k==='shop'||e.t==='p')).map(e=>e.o?{...e,o:[...e.o,...BASE[n].slice(e.o.length)]}:e);h=h.filter(e=>e.s!==n);h.splice(j,0,...(max_>n?synth(n):mine))}}
 return{...o,v:2,s:c(o.s|0),max:max_,hist:h}}
/* older saves were a list of "section|kind|scene|page": keep the finished stages, and the order in which the ores were sorted */
function readHist(h){h=Array.isArray(h)?h:[];if(typeof h[0]==='string'){const sc=h.filter(x=>x.startsWith('0|sc|')).map(x=>x.split('|')[2]),pos=q=>{const j=sc.indexOf(scenesFor('0:'+q)[0]);return j<0?99:j},have=new Set(h.map(x=>+x.split('|')[0]));
  h=[];if(max||geo)h.push(...synth(-1).filter(e=>max||e.n<geo));for(let n=0;n<max;n++)if(have.has(n))h.push(...synth(n,n?0:stageKeys(0).sort((a,b)=>pos(a)-pos(b))))}
 h=h.filter(okE);/* games saved before the battery pages existed get them too */for(let n=0;n<S.length;n++){const j=h.findIndex(e=>e.s===n);if(SC['b_'+n]&&j>=0&&!h.some(e=>e.l?.[0]==='b_'+n))h.splice(j,0,...synth(n).filter(e=>e.t==='b'))}
 return[...START(),...h]}
/* put the game into the state of entry j */
function show(j){const e=hist[j];shut();hideIntro();halt();at=j;
 if(e.s<-1){openIntro(e.k==='c'?1+e.b:0,1);save();return}
 held=null;s=Math.max(e.s,0);i=e.i;placed=Object.fromEntries(e.p);ion=e.e?[...e.e]:[...NIL];if(e.o)S[s].steps.forEach((a,q)=>a.d=e.o[q]);draw();
 const x=st(),p=e.p[e.p.length-1];say(x.bins?(p?yesSay(p[0]):SAY0):i?x.steps[i-1].say:'');save();
 if(e.k==='shop'){arrows();readShop();return}
 V={k:e.k,list:e.l,n:e.n,b:e.b,rep:0,paused:false,t:e.t};if(e.t==='trip')V.end=nextUp(s);if(e.k==='geo')V.g=geoView(e.h);if(e.t==='p')lastList=e.l;paintV()}
const SAY0='Tap an item to look inside it, or drag it to where it goes.',yesSay=id=>'Yes. '+st().items.find(q=>q[0]===id)[1]+' goes there.';
const halt=()=>{cancelAnimationFrame(anim);anim=0;cancelAnimationFrame(gturn);clearTimeout(timer);drag=null;sel=null;kv=0};
const geoView=h=>{const g=gOf();return g.trip?(V.b?tripEnd(g):gview(V.n)):V.b||h?{...gview(V.n),lon:g.at[0],lat:g.at[1],z:Math.max(gview(V.n).z,1.5),hit:g.c,msg:V.b?'':yes()}:gview(V.n)};
/* a page whose own button says to go on, with nothing left to answer */
const canNext=()=>V&&(V.k==='sc'||V.k==='made'||V.k==='geo'&&(V.b>0||!gOf().trip&&!!V.g?.hit));
const press=()=>{const b=(V.k==='geo'?['gphoto','gnext']:['vnext','vgo']).map(q=>$(V.k==='geo'?'gb':'mol').querySelector('#'+q)).find(b=>b);b?.click()};
/* what an arrow does now: a function, or null when there is nowhere to go. d: -2 back a stage, -1 back a page, 1 on a page, 2 on a stage */
function way(d){
 if(intro&&!intro.real)return d<0?(intro.p?()=>{intro.p=0;paintIntro()}:null):intro.p?closeIntro:()=>{intro.p=1;paintIntro()};
 if(V&&(V.side||V.k==='card')){const off=()=>{if(V.star===undefined)V.then=null;closeV()};if(isMap()&&V.g.pt&&d===-1)return mapBack;if(Math.abs(d)===2)return()=>{off();way(d)?.()};if(V.k==='card')return d<0?off:null;
  const to=(n,b)=>()=>{V.n=n;V.b=b;V.rev=0;if(V.k==='geo')V.g=geoView();paintV()},len=n=>V.k==='quiz'||V.k==='made'?1:SC[V.list[n]].b.length;
  if(V.k==='sc'||V.k==='quiz'){const p=nextP(d);return p?to(p.n,p.b):off}
  if(d<0)return V.k==='made'?off:V.b>0?to(V.n,V.b-1):V.n>0?to(V.n-1,len(V.n-1)-1):off;
  return V.k==='made'?off:V.b<len(V.n)-1?to(V.n,V.b+1):V.n<V.list.length-1?to(V.n+1,0):off}
 if(d===1&&!V&&!intro&&done()&&!st().bins)return endStage;
 if(!hist.length||at<0)return null;const ok=settledAt(),c=hist[at].s,skip=(j,d)=>{while(hist[j]?.l&&goneP(hist[j].k,hist[j].l[hist[j].n],hist[j].b))j+=d;return j},go=j=>j>=0&&j<hist.length?()=>show(j):null,first=q=>hist.findIndex(h=>h.s===q);
 if(d===-1)return go(skip(ok?at-1:at,-1));
 if(d===-2)return go(at>first(c)||!ok?first(c):at?first(hist[at-1].s):-1);
 if(d===1){const q=skip(at+1,1);if(ok&&hist[q]?.s===c)return go(q);if(canNext())return press;if(ok&&q<hist.length)return go(q);return c===-2?()=>openGeo(0):null}
 const q=c+1;if(first(q)>=0)return go(first(q));if(q===-1)return()=>{hideIntro();openGeo(0)};
 if(q<S.length&&q<=max&&(q||max||geo>=GEO.length))return()=>{hideIntro();load(q)};
 return at<hist.length-1?go(hist.length-1):null}
const move=d=>{const f=way(d);f&&f()};
const AR={'-2':['Back a whole stage','M30 10 14 24 30 38M46 10 30 24 46 38'],'-1':['Back one page','M32 10 16 24 32 38'],1:['Forward one page','M16 10 32 24 16 38'],2:['Forward a whole stage','M2 10 18 24 2 38M18 10 34 24 18 38']};
function arrows(){document.querySelectorAll('.arr').forEach(el=>{const f=el.contains(document.activeElement)&&document.activeElement.dataset.d;el.innerHTML=TV?'':(!el.closest('#intro')&&el.closest('#top')?starBar():'')+[-2,-1,1,2].map(d=>`<button data-d="${d}" aria-label="${AR[d][0]}" title="${AR[d][0]}" ${way(d)?'':'disabled'}><svg viewBox="0 0 48 48" aria-hidden="true"><path d="${AR[d][1]}" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`).join('')+(el.closest('#mol,#geo')?starBar():'');if(f)el.querySelector(`[data-d="${f}"]:not(:disabled)`)?.focus()})}
document.addEventListener('click',e=>{const b=e.target.closest('.arr button');if(b?.dataset.star)openFact(+b.dataset.star);else if(b)move(+b.dataset.d)});
/* ---------- small numbered links to the sources ---------- */
/* a bug report: opens a filled-in page on GitHub, where the player sees all of it and decides whether to send it */
const ERR=[];addEventListener('error',e=>{if(e.message&&ERR.length<5)ERR.push(e.message+' (line '+e.lineno+')')});
function bugUrl(){const p=V?(V.k==='made'?'made':cid()+'-'+(V.k==='quiz'?'quiz':V.b)):'workshop '+(s+1)+', step '+(i+1),q=V?$(V.k==='geo'?'gt':'mq').textContent:S[s].t;
 return'https://github.com/SalahKouhen/ore-to-battery/issues/new?title='+encodeURIComponent('Bug: '+q)+'&body='+encodeURIComponent(`What went wrong?\n\n\n---\nPage: ${p}\nErrors: ${ERR.join('; ')||'none'}\nScreen: ${innerWidth} x ${innerHeight}\nBrowser: ${navigator.userAgent}`)}
document.addEventListener('click',e=>{const a=e.target.closest?.('.bug');if(a)a.href=bugUrl()},true);
function sources(el,ids){if(TV||MODE==='follow'){el.innerHTML='';return}const L=[...new Set(ids.flatMap(i=>SRC[i]||[]))];el.innerHTML=L.length?'Sources: '+L.map((r,j)=>`<a href="${LINK[r][1]}" target="_blank" rel="noopener" title="${LINK[r][0]}" aria-label="Source ${j+1}: ${LINK[r][0]}">${j+1}</a>`).join(' '):'';el.insertAdjacentHTML('beforeend',`<a class="bug" href="https://github.com/SalahKouhen/ore-to-battery/issues/new" target="_blank" rel="noopener">${U.bug}</a>`)}
const pageIds=()=>{const id=V.k==='made'?null:cid();return!id?[`s${V.s??s}.out`]:V.k==='quiz'?(V.rev?[id+'-a']:[]):[id+'-'+V.b]};
const shopIds=()=>{const p='s'+s+'.',x=st();return x.bins?Object.keys(x.no).map(k=>p+'no.'+k):[p+'goal',...(i?[p+(i-1)+'.say']:[]),...['ask','want','low','high'].map(k=>p+i+'.'+k)]};
/* the workshop is laid out for 1160 px and grows to fill a bigger window (a TV), text and all, but never so much that the page has to scroll.
   Within one workshop it can only shrink, so that the size does not jump about. */
function fit(same){if(TV)return;const R=document.documentElement,lo=innerWidth<860?1:.9,p=document.getElementById('dbg'),w=innerWidth-(p&&!p.hidden?p.offsetWidth:0),set=z=>{fit.z=z;R.style.setProperty('--z',z.toFixed(3))};
 if(same!==1||fit.s!==s){fit.s=s;set(cl(Math.min(w/1160,innerHeight/620),1,2.4))}
 const over=()=>R.scrollHeight>innerHeight;if(fit.z>lo&&over()){let a=lo,b=fit.z;for(let k=0;k<7;k++){const m=(a+b)/2;set(m);over()?b=m:a=m}set(a)}
 const n=document.querySelector('main .note'),l=n.getBoundingClientRect().left;R.style.setProperty('--gl',Math.max(0,($('batt').hidden?78:142)-l)/fit.z+'px')}
addEventListener('resize',fit);new ResizeObserver(()=>fit(1)).observe(document.querySelector('main'));
/* The mouse button can come up where the game does not hear it, for instance outside the window. As soon as the mouse is seen again with no button down,
   or another window takes over, whatever was being dragged is let go: the globe, a material, the roller wheel, an electron */
const DOWN=new Map(),letGo=p=>{const el=DOWN.get(p)?.el;if(!el)return;DOWN.delete(p);(el.isConnected?el:document.body).dispatchEvent(new PointerEvent('pointercancel',{pointerId:p,bubbles:true}))};
addEventListener('pointerdown',e=>DOWN.set(e.pointerId,{el:e.target,x:e.clientX,y:e.clientY,seen:0,off:0}),true);
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>DOWN.delete(e.pointerId),true);
/* Browsers also send moves of their own with no button in them while the button is down (when the page changes under a still mouse), and some mice never report the button.
   So it only counts as let go after the button was seen down in this drag, and then three real moves in a row without it */
addEventListener('pointermove',e=>{const d=DOWN.get(e.pointerId);if(!d||e.pointerType==='touch')return;if(e.buttons){d.seen=1;d.off=0}else if(d.seen&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>1&&++d.off>2)return letGo(e.pointerId);d.x=e.clientX;d.y=e.clientY},true);
/* the browser's own dragging of a picture or of marked text would take the mouse away from the game */
document.addEventListener('dragstart',e=>{if(e.target.nodeType!==1||!e.target.closest('#dbg'))e.preventDefault()});
addEventListener('blur',e=>{if(e.target===window)[...DOWN.keys()].forEach(letGo)});
