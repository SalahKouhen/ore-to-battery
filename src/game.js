/* ---------- state ---------- */
/* held: a piece over the stack that is not down yet. up: it has been turned the right way */
let held=null,s=0,max=0,i=0,placed={},ion=Array(8).fill(0),kv=0,sel=null,timer=0,anim=0,drag=null;
const KEY=MODE==='play'?'ore-to-battery-2':'ore-to-battery-debug-2',st=()=>S[s],step=()=>st().steps?.[i];
/* here: the page on show, so that a game that is closed opens at the same page again */
const saved=()=>({v:4,s,max,missed,stars,geo,hist,here:hist[at]}),save=()=>{try{localStorage.setItem(KEY,JSON.stringify(saved()))}catch{}};
/* shows a line in the workshop and reads it, if it is recorded. parts: the recorded lines it is made of. Gives the time the reading takes */
const say=(m,bad,parts)=>{$('say').innerHTML=rich(m);$('say').className=bad?'bad':'';return V?0:readOut(parts||[m])};
/* lines that come up again and again in the timed games are read only the first time */
const told=new Set(),once=(...L)=>L.filter(t=>!told.has(t)&&told.add(t));
/* ---------- workshop scenes ---------- */
const room=x=>`<svg viewBox="0 0 400 310" role="img" aria-label="${st().t}"><rect width="400" height="310" fill="#1f49c7"/><path d="M0 60H400M0 130H400M0 200H400" stroke="#2f5ade" stroke-width="3"/><rect y="262" width="400" height="48" fill="#132c80"/>${x}</svg>`;
function look(){let f=[0,'#fff'],p,g=0;const a=st().steps||[];for(let j=0;j<i;j++){if(a[j].f)f=a[j].f;p=a[j].p;g=a[j].g||0}return{f,p,g}}
function tank({f:[h,c],p}){const y=250-h*160;return room(`<ellipse cx="200" cy="264" rx="128" ry="12" fill="#0b1c57"/><path d="M90 70H310V236Q310 258 288 258H112Q90 258 90 236Z" fill="#dfe8f7"/>${h?`<path d="M96 ${y}H304V236Q304 252 288 252H112Q96 252 96 236Z" fill="${c}"/><path d="M96 ${y}H304" stroke="#fff9" stroke-width="5"/>`:''}${p?`<path d="M98 238Q150 214 200 226T302 234V240Q300 252 288 252H112Q98 252 98 238Z" fill="${p}" stroke="#15151d44"/>`:''}${h>.5?seq(6).map(j=>`<circle class="up" style="animation-delay:-${j*.37}s" cx="${125+j*31}" cy="${y+50+j%3*18}" r="${4+j%3*2}" fill="#ffffff90"/>`).join(''):''}<path d="M90 70H310V236Q310 258 288 258H112Q90 258 90 236Z" fill="none" stroke="#15151d" stroke-width="4"/><path d="M80 70H320" stroke="#15151d" stroke-width="8" stroke-linecap="round"/><path d="M108 88V226" stroke="#ffffffb0" stroke-width="8" stroke-linecap="round"/>`)}
function kiln({f:[h,c],g}){const k=step()?.k&&step().v!=='rollers'?cl(kv/step().k.hi):g;return room(`<path d="M280 70V14H322V90Z" fill="#7d3a2c" stroke="#15151d" stroke-width="3"/><path d="M60 262V120Q60 62 200 62T340 120V262Z" fill="#c96a4d" stroke="#15151d" stroke-width="4"/><path d="M62 130H338M60 170H340M60 215H340M110 85V130M170 64V130M240 64V130M300 90V130M80 130V170M320 130V170M85 170V215M318 170V215M75 215V262M325 215V262" stroke="#9e4b35" stroke-width="3"/><path d="M104 262V170Q104 112 200 112T296 170V262Z" fill="#231418" stroke="#15151d" stroke-width="4"/><path d="M106 262V170Q106 114 200 114T294 170V262Z" fill="#ff6a1f" opacity="${k*.9}"/><path d="M130 262V190Q140 140 200 140T270 190V262Z" fill="#ffd257" opacity="${k*.75}"/>${h?`<path d="M118 262Q160 ${256-h*50} 200 ${250-h*160} 240 ${256-h*50} 282 262Z" fill="${c}" stroke="#15151d" stroke-width="3"/>`:''}${lens()}`)}
function mill({f:[h,c]}){const r=i>1,B=j=>{const t=(j*360/16+(j%2?6:0))/57.3,R=j%2?80:69;return[200+R*Math.cos(t),146+R*Math.sin(t)]};
 return room(`<path d="M120 262L200 146 280 262" fill="none" stroke="#15151d" stroke-width="14"/><circle cx="200" cy="146" r="108" fill="#9aa3b0" stroke="#15151d" stroke-width="4"/><circle cx="200" cy="146" r="92" fill="#231f2b" stroke="#15151d" stroke-width="3"/>${seq(36).map(j=>`<path d="M196 54L200 60 204 54Z" fill="#9aa3b0" transform="rotate(${j*10} 200 146)"/>`).join('')}<g class="${r?'spin':''}"><circle cx="200" cy="146" r="56" fill="none"/>${seq(6).map(j=>`<path d="M193 90H207V120H193Z" fill="#dfe4ea" stroke="#15151d" stroke-width="3" transform="rotate(${j*60} 200 146)"/>`).join('')}<circle cx="200" cy="146" r="34" fill="#b5bdc9" stroke="#15151d" stroke-width="4"/><circle cx="200" cy="146" r="8" fill="#15151d"/></g>${h?seq(r?16:13).map(j=>{if(r){const[x,y]=B(j);return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${c}" stroke="#c3c7cf"/>`}const t=(48+j*7)/57.3,R=j%2?82:71,x=200+R*Math.cos(t),y=146+R*Math.sin(t);return`<path d="M${(x-8).toFixed(1)} ${y.toFixed(1)}l6-4 10 3-6 4z" fill="${c}" stroke="#c3c7cf"/>`}).join(''):''}`)}
/* the paste on its foil: the little grains are still there, held in one layer */
function coat({f:[,c]}){const m=st().steps[i-1].m;return room(`<rect x="30" y="232" width="340" height="30" fill="#0b1c57"/><rect x="44" y="216" width="312" height="16" fill="${m}" stroke="#15151d" stroke-width="3"/><rect x="64" y="150" width="272" height="66" fill="#26262e" stroke="#15151d" stroke-width="3"/>${seq(4).map(r=>seq(r%2?16:17).map(q=>`<circle cx="${(72+q*16+(r%2?8:0)).toFixed(1)}" cy="${(208.5-r*14.5).toFixed(1)}" r="7" fill="${c}" stroke="#c3c7cf" stroke-width="1"/>`).join('')).join('')}`)}
function stack(){const L=[[[210,14,'#d07a43','Copper'],[176,34,'#565a63','Graphite']],[[164,12,'#fff','']],[[130,34,'#6f6390','Metal oxide'],[116,14,'#c9d0da','']]];return room(`<rect x="50" y="228" width="300" height="34" fill="#0b1c57"/>${i>3?'<rect x="66" y="92" width="268" height="146" rx="10" fill="#dfe4ea" stroke="#15151d" stroke-width="4"/>':''}${L.slice(0,i).flat().map(([y,h,c,n])=>`<rect x="90" y="${y}" width="220" height="${h}" fill="${c}" stroke="#15151d" stroke-width="2"/>${n?`<text x="200" y="${y+h/2+5}" ${h<20?'style="font-size:13px;fill:#15151d"':''}>${n}</text>`:''}`).join('')}${i>1&&i<4?'<text x="355" y="175" style="font-size:13px;text-anchor:end">film</text>':''}${held?heldPiece():''}`)}
/* the piece in your hand: neg needs its graphite on top, pos its oxide underneath */
function heldPiece(){const L={neg:[[14,'#d07a43','Copper'],[34,'#565a63','Graphite']],pos:[[34,'#6f6390','Metal oxide'],[14,'#c9d0da','Aluminium']]}[held.id];if(held.up)L.reverse();let y=40;return`<g id="held" class="${held.turned?'over':''}">${L.map(([h,c,n])=>{const q=y;y+=h;return`<rect x="90" y="${q}" width="220" height="${h}" fill="${c}" stroke="#15151d" stroke-width="2"/>${n?`<text x="200" y="${q+h/2+5}" ${h<20?'style="font-size:13px;fill:#15151d"':''}>${n}</text>`:''}`}).join('')}</g>`}
function flip(){if(!held)return;held.up=!held.up;held.turned=1;say('',0,[]);scene();held.turned=0}
function putDown(){if(!held)return;const{id,up}=held;if(!up){say(st().turn[id],1);return}held=null;placed[id]=1;advance()}
/* the cell: t=0 lithium in oxide, t=1 lithium in graphite */
const P=[[345,100],[345,42],[55,42],[55,100]],SEG=[58,290,58],LEN=406;
const wire=t=>{let d=cl(t)*LEN;for(let j=0;j<3;j++){if(d<=SEG[j]){const a=P[j],b=P[j+1],q=d/SEG[j];return[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q]}d-=SEG[j]}return P[3]};
const cur=()=>ion.findIndex(x=>x<1);
function cell(){const a=step(),chargeStage=s>=9,liq=s>8||i>1,lampOn=s===10&&i>=1,moving=ion.some(x=>x>0&&x<1),n=ion.filter((x,j)=>j&&x>=1).length;
 const skin=ion[0],gas=s===9&&i===0?ion.filter(x=>x>=1).length:0,ys=[126,164,202,240];
 const v=!chargeStage?0:ion.every(x=>x===0)?0:3+1.2*Math.sqrt(ion.slice(1).reduce((p,q)=>p+q,0)/7);
 const heat=a?.k?cl(kv/a.k.hi):0;
 return room(`${chargeStage?`<path d="M55 100V42H345V100" fill="none" stroke="#fff" stroke-width="5" ${s===10&&!i?'stroke-dasharray="170 66 170"':''}/>`:''}
 ${lampOn?`<circle cx="200" cy="42" r="38" fill="#ffd43b" opacity="${moving?.45:0}"/><circle cx="200" cy="42" r="22" fill="${moving?'#ffe27a':'#dfe4ea'}" stroke="#15151d" stroke-width="3"/><path d="M190 40l10 10 10-10" fill="none" stroke="#15151d" stroke-width="3"/>`:''}
 <text x="200" y="${chargeStage?92:80}" style="font-size:20px;font-weight:700">${v.toFixed(1)} V</text>
 <rect x="30" y="100" width="340" height="166" rx="8" fill="${liq?'#fbe9a9':'#0b1c57'}" stroke="#15151d" stroke-width="4"/>${heat?`<rect x="30" y="100" width="340" height="166" rx="8" fill="#ff6a1f" opacity="${heat*.7}"/>`:''}
 <rect x="38" y="106" width="12" height="154" fill="#d07a43"/><rect x="50" y="106" width="96" height="154" fill="#565a63"/><path d="M50 145H146M50 183H146M50 221H146" stroke="#8b909b" stroke-width="2"/>
 <rect x="254" y="106" width="96" height="154" fill="#6f6390"/><path d="M254 145H350M254 183H350M254 221H350" stroke="#9c90bd" stroke-width="2"/><rect x="350" y="106" width="12" height="154" fill="#c9d0da"/>
 <path d="M200 106V260" stroke="${liq?'#15151d':'#fff'}" stroke-width="5" stroke-dasharray="13 7"/>
 ${skin>=1?`<path d="M146 106H156Q161 125 155 145T158 185 155 222 157 260H146Z" fill="#e8a50c" stroke="#15151d" stroke-width="1.5"/>`:''}
 ${seq(gas).map(j=>`<circle cx="${172+j*17%74}" cy="${244-j*17}" r="${4+j%3*2}" fill="#fff" stroke="#15151d" stroke-width="1.5"/>`).join('')}
 ${(s>7?ion:[]).map((t,j)=>{const c=j>>2,x0=275+c*50,x1=j?72+c*46:152,x=x0+(x1-x0)*t;return`<g transform="translate(${x} ${ys[j%4]})"><circle r="10" fill="#d4143c" stroke="#fff" stroke-width="2"/><path d="M-4 0H4M0-4V4" stroke="#fff" stroke-width="2"/></g>`}).join('')}
 ${chargeStage?ion.map((t,j)=>{const on=t>0&&t<1||(a?.c&&j===cur());if(!on)return'';const[x,y]=wire(t);return`<g transform="translate(${x} ${y})"><circle r="${a?.c?16:11}" fill="#8fe0ff" stroke="#15151d" stroke-width="2.5"/><path d="M-6 0H6" stroke="#15151d" stroke-width="3"/></g>`}).join(''):''}
 <text x="92" y="288">Graphite (−)</text><text x="200" y="288" style="font-size:13px">Separator</text><text x="306" y="288">Metal oxide (+)</text>${skin>=1?'<path d="M151 262V297" stroke="#ffc94a" stroke-width="2"/><text x="151" y="307" style="font-size:13px;fill:#ffd56b">Protective skin</text>':''}`)}
function scene(){if(st().bins)return;if(step()?.k?.game)paintHeat();const a=step(),prev=st().steps[i-1];const v=(a?.k&&a.v)||prev?.v||st().v;const L=look();$('stage').innerHTML={tank,kiln,mill,rollers,drum,stack,cell,coat}[v](L)}
/* ---------- controls ---------- */
function nav(){$('nav').innerHTML=S.map((x,j)=>`<button data-s="${j}" ${j>max?'disabled':''} ${j===s?'aria-current="step"':''} aria-label="Stage ${j+1}${j>max?', not reached yet':': '+x.t}" title="${j>max?'Not reached yet':x.t}">${j<max?ic(x.out[1]):`<b>${j>max?'?':j+1}</b>`}</button>`).join('');$('nav').children[s].scrollIntoView({block:'nearest',inline:'center'})}
function ctl(){$('ctl').inert=false;const a=step(),x=st();
 $('task').innerHTML=`<h2>${s+1}. ${x.t}</h2>${x.goal?`<p>${x.goal}</p>`:''}`+(a&&!x.bins?`<p><strong>${held?U.turn:a.ask}</strong></p>`:'');
 if(held){$('ctl').innerHTML=`<button class="go alt" id="flip">${U.flip}</button><button class="go" id="put">${U.put}</button>`;$('flip').onclick=flip;$('put').onclick=putDown;return}
 $('stage').style.touchAction=a?.c?'none':'';
 if(done()){$('ctl').innerHTML='<button class="go" id="again">Remember it, then move on</button>';$('again').onclick=endStage;return}
 if(a?.k?.game){(a.k.roll?rollUI:heatUI)(a.k);return}
 if(a?.k){const k=a.k;$('ctl').innerHTML=`<label for="knob">${k.name}: <span id="kv"></span><br>Aim for ${k.want}<input id="knob" type="range" min="0" max="${k.max}" step="${k.max>100?5:1}" value="0"></label>`;kv=0;$('kv').textContent=k.f(0);$('knob').oninput=knob;return}
 if(a?.c){const n=ion.filter(t=>t>=1).length;$('ctl').innerHTML=`<p>${n} of 8 pushed across</p><button class="go" id="one">Push one for me</button><button class="go alt" id="auto" ${n<3?'disabled':''}>Switch on the charger</button>${n<3?'<p>Do three by hand to unlock the charger.</p>':''}`;$('one').onclick=()=>push(1);$('auto').onclick=()=>push(8);return}
 if(a?.u){$('ctl').innerHTML='';return}
 $('ctl').innerHTML=`<div id="tray">${x.items.filter(q=>!placed[q[0]]).map(q=>`<button class="item" data-i="${q[0]}">${ic(q[2])}${q[1]}</button>`).join('')}</div>`}
function bins(){const x=st();if(!x.bins)return;$('stage').innerHTML=`<div id="bins">${x.bins.map(b=>`<button class="bin" data-bin="${b[0]}">${b[1]}<small>${b[2]}</small>${x.items.filter(q=>placed[q[0]]===b[0]).map(q=>ic(q[2])).join('')}</button>`).join('')}</div>`}
const done=()=>st().bins?Object.keys(placed).length===st().items.length:i>=st().steps.length;
function draw(){nav();ctl();bins();scene();batBtn();arrows();sources($('ss'),shopIds());fit(1)}
function load(n,quiet){lastList=[];shut();if(intro)hideIntro();if(BASE[n])S[n].steps.forEach((a,q)=>a.d=BASE[n][q]);cancelAnimationFrame(anim);anim=0;clearTimeout(timer);drag=null;held=null;s=n;i=0;placed={};sel=null;kv=0;ion=Array(8).fill(n===10?1:0);draw();say(st().bins?SAY0:'',0,[]);save();if(TV)return;fill(n);if(n===0&&max===0&&geo<GEO.length){if(!geo&&hist.length<3)begin();else openGeo(geo);return}at=hist.findLastIndex(h=>h.s<n);if(!quiet&&SC['b_'+n]&&!hist.some(h=>h.s===n)){open_({k:'sc',list:['b_'+n],t:'b'});return}record();arrows();readShop()}
/* a step is done: first its whys, and only then the changed workshop with what came of it (CONT.p) */
function advance(){const a=step(),k=s+':'+(a.d||(a.k?'k':a.c?'c':'u'));i++;say('',0,[]);draw();soon(()=>play(scenesFor(k)))}
function drop(id,bin){const x=st();sel=null;
 if(x.bins){const want=x.to?.[id]||id;if(bin!==want){say(x.no[id],1);ctl();return}placed[id]=bin;say(yesSay(id));draw();const n=s;timer=setTimeout(()=>s===n&&soon(()=>play(scenesFor(n+':'+id))),900);return}
 const a=step();if(!a?.d)return;
 /* any: the first that many steps can be done in any order */if(i<x.any&&x.steps.findIndex(q=>q.d===id)<x.any){const j=x.steps.findIndex((q,j)=>j>=i&&q.d===id);if(j<0)return;const keep=x.steps[i];if(j!==i){const A=x.steps;[A[i].d,A[j].d]=[A[j].d,A[i].d]}placed[id]=1;advance();return}
 if(a.d!==id){const early=s===7&&id==='pos'&&i===1?U.short:x.no?.[id]||'Hint: '+a.ask;say(early,1);if(s===8&&id==='water')open_({k:'sc',list:['x_hf'],side:1});return}
 if(x.turn?.[id]){held={id,up:false};draw();say('',0,[U.turn]);return}
 placed[id]=1;advance()}
function knob(e){const k=step().k;kv=+e.target.value;$('kv').textContent=k.f(kv);clearTimeout(timer);scene();if(kv<k.lo)say(k.low,0,once(k.low));else if(kv>k.hi)say(k.high,1,once(k.high));else{say('Just right. Hold it there…');timer=setTimeout(()=>{e.target.disabled=true;advance()},800)}}
