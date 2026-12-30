/* ---------- the opening: a title slide, the contents, then what the game is about ---------- */
/* intro.p: 0 = title slide, 1 = contents, 2 = the world's rechargeable batteries. The title slide only moves when it is clicked. */
let intro=null;
const titleSlide=c=>{const o=S[0].items.map(q=>ic(q[0]==='c'?['rock','#2f8f83','#ffd27a']:q[2]))/* a green and gold rock instead of the oil barrel */,pile=(side,a)=>`<span class="pile ${side}">${a.map((n,j)=>`<i class="o${j}">${o[n]}</i>`).join('')}</span>`;
 return`<button id="ts" class="${c}"><span id="it">${rich(INTRO.title)}</span><span id="tr">${pile('pl',[0,1,2,3,4])}<span id="tb">${ic(['can'])}</span>${pile('pr',[3,4,0,2,1])}</span><span id="tt">${rich(INTRO.tap)}</span></button>`};
const contents=c=>`<div id="iw" class="${c}"><div class="arr" role="group" aria-label="Go back or forward"></div><h2>${rich(INTRO.head)}</h2><ul>${INTROPIC.map((a,n)=>{const t=INTRO['l'+(n+1)],m=/^([^:]{1,14}): *([^]*)$/.exec(t);return t?`<li>${ic(a)}<div>${m?`<b>${rich(m[1])}:</b> ${rich(m[2])}`:rich(t)}</div></li>`:''}).join('')}</ul><button class="go" id="istart">${intro.real?'Next':intro.then?rich(INTRO.go):'Back to the game'}</button></div>`;
/* a pie: lithium-ion 70 %, lead-acid 30 %, clockwise from the top. The labels stand beside it, each with its colour */
const about=()=>{const at=u=>[100+96*Math.sin(u*2*Math.PI),100-96*Math.cos(u*2*Math.PI)].map(v=>v.toFixed(1)).join(' '),cut=(a,b,c)=>`<path d="M100 100L${at(a)}A96 96 0 ${b-a>.5?1:0} 1 ${at(b)}Z" fill="${c}" stroke="#0c1a57" stroke-width="3"/>`,li=(c,h,t)=>`<li><i style="background:${c}"></i><div><b>${rich(h)}</b><br>${rich(t)}</div></li>`;
 return`<div id="iw" class="ab"><div class="arr" role="group" aria-label="Go back or forward"></div><h2>${rich(INTRO.wt)}</h2><p>${rich(INTRO.wy)}</p><div id="pie"><svg viewBox="0 0 200 200" role="img" aria-label="Pie chart. ${INTRO.wc}. ${INTRO.wl}. ${INTRO.wb}.">${cut(0,.7,'#38a37a')}${cut(.7,1,'#8f7fd6')}</svg><div><p>${rich(INTRO.wc)}</p><ul>${li('#38a37a',INTRO.wl,INTRO.wm)}${li('#8f7fd6',INTRO.wb,INTRO.wd)}</ul></div></div><button class="go" id="istart">${rich(INTRO.go)}</button><div id="is" class="srcs"></div></div>`};
function paintIntro(slide){if(!intro)return;record();const el=$('intro');el.innerHTML=intro.p>1?about():intro.p?(slide?titleSlide('out'):'')+contents(slide?'in':''):titleSlide('');
 if(intro.p){arrows();if(intro.p>1)sources($('is'),['n.wy']);$('istart').onclick=closeIntro;if(slide){$('ts').disabled=true;setTimeout(()=>el.querySelector('#ts.out')?.remove(),1100)}}else $('ts').onclick=()=>{intro.p=1;paintIntro(1);$('istart').focus({preventScroll:true})};
 readOut(introSay())}
const introSay=()=>[[INTRO.title],[INTRO.head]/* the recording reads the whole page */,[INTRO.wy]][intro.p];
/* real: part of the timeline (the opening of the game). Otherwise it is a look at the contents from the middle of the game */
function openIntro(p=1,real=0,then){intro={p,real,then};$('intro').hidden=false;paintIntro();$('intro').scrollTop=0;$(p?'istart':'ts').focus({preventScroll:true})}
const hideIntro=()=>{hush();intro=null;$('intro').hidden=true};
function closeIntro(){if(intro?.real){const f=way(1);hideIntro();f();return}const f=intro?.then;hideIntro();f?f():$('contents').focus({preventScroll:true})}
/* the very start of the game */
function begin(){shut();halt();held=null;s=0;i=0;placed={};ion=[...NIL];draw();hist=START();at=-1;openIntro(0,1)}
$('contents').onclick=()=>openIntro();
