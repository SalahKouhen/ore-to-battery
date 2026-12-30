/* ---------- the roller game: turn the wheel to keep the foil at the right thickness ---------- */
/* It uses H too. on: 0 waiting, 1 counting down, 2 playing. th thickness in µm, ang wheel angle, rot roller angle, tr the thickness of the foil that just came out.
   One full turn of the wheel moves the rollers 10 µm. The metal pushes them apart all the time, sometimes harder.
   RHOLD of the RCLOCK seconds have to be in the range k.a to k.b, or the batch is ruined. */
const RHOLD=8,RCLOCK=12,RTOP=20,RPX=3.4;
const midOf=k=>(k.a+k.b)/2;
function rollUI(k){cancelAnimationFrame(anim);anim=0;kv=0;H={roll:1,on:0,th:26,ang:0,rot:0,ok:0,left:RCLOCK,n:3,z:'',tr:[],ph:Math.random()*6};
 $('ctl').innerHTML=`<p class="hr"><span>${k.name}: <span id="kv"></span></span><span id="hl"></span></p><p>Aim for ${k.want}</p><div id="rw"><svg id="wheel" viewBox="-100 -100 200 200" tabindex="0" role="slider" aria-label="${k.drum?'Wheel that sets the speed of the drum. Right arrow is faster, left arrow is slower.':'Wheel that moves the rollers. Right arrow squeezes, left arrow opens.'}" aria-valuemin="0" aria-valuemax="${RTOP}"><g id="wg"><circle r="80" fill="none" stroke="#15151d" stroke-width="26"/><circle r="80" fill="none" stroke="#dfe4ea" stroke-width="18"/><path d="M0 -72V72M-62 -36L62 36M-62 36L62 -36" stroke="#15151d" stroke-width="16"/><path d="M0 -72V72M-62 -36L62 36M-62 36L62 -36" stroke="#b5bdc9" stroke-width="9"/><circle r="20" fill="#dfe4ea" stroke="#15151d" stroke-width="4"/><circle cy="-80" r="17" fill="#d4143c" stroke="#15151d" stroke-width="4"/></g></svg><div><p>${rich(k.drum?U.drum:U.roll)}</p><button class="go" id="rgo">Start</button></div></div><p id="hp"><span>${rich(U.rollbar)}</span><i><i id="ho"></i></i></p>`;
 const W=$('wheel'),at=e=>{const r=W.getBoundingClientRect();return Math.atan2(e.clientY-r.y-r.height/2,e.clientX-r.x-r.width/2)*180/Math.PI};let p=null;
 W.onpointerdown=e=>{p=at(e);W.setPointerCapture(e.pointerId);e.preventDefault();W.focus({preventScroll:true})};
 W.onpointermove=e=>{if(p===null)return;const q=at(e);turnWheel(((q-p+540)%360)-180);p=q};
 W.onpointerup=W.onpointercancel=()=>p=null;
 W.onkeydown=e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();turnWheel(d*14)}};
 W.addEventListener('wheel',e=>{e.preventDefault();turnWheel(Math.max(-30,Math.min(30,e.deltaY*.3)))},{passive:false});
 $('rgo').onclick=rollGo;paintRoll()}
/* degrees, clockwise squeezes */
function turnWheel(d){if(H?.roll&&H.on===2&&!V)H.th=cl(H.th-d/36,2,RTOP)}
function paintRoll(){const k=step()?.k;if(!k||!H?.roll||!$('wg'))return;const th=Math.round(H.th);H.ang=(26-H.th)*36;$('wg').setAttribute('transform',`rotate(${H.ang})`);$('kv').textContent=th+' µm';$('wheel').setAttribute('aria-valuenow',th);$('wheel').setAttribute('aria-valuetext',th+' micrometres');$('hl').textContent=Math.ceil(H.left)+' s';$('ho').style.width=cl(H.ok/RHOLD)*100+'%'}
function rollGo(){if(!H?.roll||H.on)return;H.on=1;H.t=0;$('rgo').disabled=true;$('wheel').focus({preventScroll:true});$('hp').scrollIntoView({block:'nearest'});let last=performance.now();
 const f=t=>{const k=step()?.k,dt=Math.min(.05,Math.max(0,t-last)/1000);last=t;if(!H?.roll||!k)return;anim=requestAnimationFrame(f);if(V||intro)return;
  H.t+=dt;H.rot+=dt*70;const m=midOf(k);
  if(H.on===1){const u=cl(H.t/3);H.th=26+(m-26)*u*u*(3-2*u);H.n=3-Math.floor(H.t);if(H.t>=3){H.on=2;H.t=0;H.n=0}}
  else{H.th=cl(H.th+dt*(2.6+1.5*Math.sin(H.t*1.7+H.ph)+.8*Math.sin(H.t*3.9+H.ph*2)),2,RTOP);H.left=Math.max(0,H.left-dt);
   const z=H.th>k.b?'thick':H.th<k.a?'thin':'ok';if(z==='ok')H.ok+=dt;
   if(z!==H.z){const m=z==='thick'?k.low:z==='thin'?k.high:'Just right. Keep it there…';say(m,z!=='ok',once(m));H.z=z}}
  H.tr.unshift(H.th);H.tr.length=Math.min(H.tr.length,60);
  scene();paintRoll();
  if(H.ok>=RHOLD){cancelAnimationFrame(anim);anim=0;H=null;advance()}
  else if(!H.left){draw();say('');open_({k:'ruin',list:[k.game],side:1})}};
 anim=requestAnimationFrame(f)}
/* the drum in its bath: the copper on it gets thicker while it is in the liquid, and is peeled off on the right. The same game as the rollers: a faster drum gives thinner foil */
function drum(){const a=step(),e=a?.k?a:st().steps[i-1],k=e.k,on=a?.k&&H?.roll,th=on?H.th:midOf(k),cx=135,cy=172,r=78,y=70,L=v=>v*RPX/2,h=th*1.15,C=e.m,tr=on&&H.tr.length>1?H.tr:[th,th],X=j=>232+j*164/59,pts=tr.map((v,j)=>[X(j),L(v)]);if(X(tr.length-1)<396)pts.push([396,L(tr[tr.length-1])]);
 if(on&&H.on)H.da=(H.da||0)+Math.min(9,26/Math.max(2,H.th));const rot=on?H.da||0:0,pt=(q,d)=>`${(cx+d*Math.cos(q)).toFixed(1)} ${(cy+d*Math.sin(q)).toFixed(1)}`,arc=seq(25).map(j=>Math.PI*(1-j/24));
 const line=v=>['#15151d" stroke-width="4.5','#fff" stroke-width="2'].map(q=>[-1,1].map(d=>`<path d="M236 ${y+d*L(v)}H396" stroke="${q}" stroke-dasharray="9 6"/>`).join('')).join('');
 return room(`<path d="M30 ${cy}H240V262H30Z" fill="#2b7fb5"/><path d="M30 ${cy-22}V262H240V${cy-22}" fill="none" stroke="#15151d" stroke-width="5"/>${a?.k?[-1,1].map(d=>`<rect x="236" y="${d<0?y-L(k.b):y+L(k.a)}" width="160" height="${L(k.b)-L(k.a)}" fill="#5fd38a" opacity=".55"/>`).join(''):''}
 <path d="M${arc.map(q=>pt(q,r+h*(Math.PI-q)/Math.PI)).join('L')}L${arc.reverse().map(q=>pt(q,r)).join('L')}Z" fill="${C}" stroke="#15151d" stroke-width="2"/><path d="M${cx+r} ${cy}L232 ${y-L(th)}${pts.map(q=>`L${q[0].toFixed(1)} ${(y-q[1]).toFixed(1)}`).join('')}${pts.reverse().map(q=>`L${q[0].toFixed(1)} ${(y+q[1]).toFixed(1)}`).join('')}L${cx+r+h} ${cy}Z" fill="${C}" stroke="#15151d" stroke-width="2"/>
 <circle cx="${cx}" cy="${cy}" r="${r}" fill="#dfe4ea" stroke="#15151d" stroke-width="4"/><g transform="rotate(${-rot} ${cx} ${cy})"><circle cx="${cx}" cy="${cy}" r="${r-16}" fill="#b5bdc9"/><path d="M${cx-54} ${cy}H${cx+54}M${cx} ${cy-54}V${cy+54}" stroke="#15151d" stroke-width="5"/></g>${a?.k?line(k.a)+line(k.b):''}${on&&H.on===1?`<text x="200" y="190" text-anchor="middle" style="font-size:120px;font-weight:700;fill:#ffe45c;stroke:#15151d;stroke-width:5;paint-order:stroke">${Math.max(1,H.n)}</text>`:''}`)}
/* the rollers, the metal between them, and the dashed lines the foil has to stay between */
function rollers(){const a=step(),e=a?.k?a:st().steps[i-1],k=e.k,on=a?.k&&H?.roll,th=on?H.th:midOf(k),y=150,h=th*RPX/2,L=v=>v*RPX/2,tr=on&&H.tr.length>1?H.tr:[th,th],X=j=>200+j*196/59,pts=tr.map((v,j)=>[X(j),L(v)]);if(X(tr.length-1)<396)pts.push([396,L(tr[tr.length-1])]);
 const line=(v,d)=>['#15151d" stroke-width="4.5','#fff" stroke-width="2'].map(q=>`<path d="M204 ${y+d*L(v)}H396" stroke="${q}" stroke-dasharray="9 6"/>`).join(''),rot=on?H.rot:0;
 return room(`${a?.k?[-1,1].map(d=>`<rect x="204" y="${d<0?y-L(k.b):y+L(k.a)}" width="192" height="${L(k.b)-L(k.a)}" fill="#5fd38a" opacity=".55"/>`).join(''):''}<path d="M4 ${y-46}H150Q180 ${y-h-6} 200 ${y-h}${pts.map(q=>`L${q[0].toFixed(1)} ${(y-q[1]).toFixed(1)}`).join('')}${pts.reverse().map(q=>`L${q[0].toFixed(1)} ${(y+q[1]).toFixed(1)}`).join('')}L200 ${y+h}Q180 ${y+h+6} 150 ${y+46}H4Z" fill="${e.m}" stroke="#15151d" stroke-width="2"/><path d="M8 ${y-38}H140" stroke="#fff8" stroke-width="5"/>${a?.k?line(k.a,-1)+line(k.b,-1)+line(k.a,1)+line(k.b,1):''}${[-1,1].map(d=>`<g transform="translate(200 ${y+d*(h+52)})"><circle r="51" fill="#dfe4ea" stroke="#15151d" stroke-width="4"/><g transform="rotate(${-d*rot})"><circle r="40" fill="#b5bdc9"/><path d="M-34 0H34M0-34V34" stroke="#15151d" stroke-width="5"/></g></g>`).join('')}${on&&H.on===1?`<text x="200" y="190" text-anchor="middle" style="font-size:120px;font-weight:700;fill:#ffe45c;stroke:#15151d;stroke-width:5;paint-order:stroke">${Math.max(1,H.n)}</text>`:''}`)}
