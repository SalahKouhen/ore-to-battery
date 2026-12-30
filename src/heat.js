/* ---------- the kiln game: stoke the fire and keep the temperature between two markers ---------- */
/* H: q heat still coming from the last clicks, left seconds on the clock, ok seconds spent in the range, hot seconds spent too hot.
   The clock starts at the first click. Too hot for HOT seconds ruins the batch; too cold only means it is not done when time is up. */
let H=null;const HOT=2.5,HOLD=4,CLOCK=12;
function heatUI(k){cancelAnimationFrame(anim);anim=0;H={q:0,left:CLOCK,ok:0,hot:0,on:0,z:''};kv=20;const at=t=>(t/k.max*100).toFixed(2)+'%',m=t=>`<b style="left:${at(t)}"><span>${t.toLocaleString('en-GB')}</span></b>`;
 $('ctl').innerHTML=`<p class="hr"><span>${k.name}: <span id="kv"></span></span><span id="hl"></span></p><p>Aim for ${k.want}</p><div id="hg"><i id="hf"></i><i id="hz" style="left:${at(k.lo)};width:${at(k.hi-k.lo)}"></i>${m(k.lo)}${m(k.hi)}<i id="hn"></i></div><p id="hp"><span>${rich(U.heat)}</span><i><i id="ho"></i></i></p><button class="go" id="stoke">${k.btn||'Stoke the fire'}</button>`;
 $('stoke').onclick=stoke;$('stoke').onkeydown=e=>{if(e.repeat)e.preventDefault()};paintHeat()}
function paintHeat(){const k=step()?.k;if(!k||!H||!$('hg'))return;const p=cl(kv/k.max)*100+'%';$('kv').textContent=k.f(k.max>500?Math.round(kv/10)*10:Math.round(kv));$('hf').style.width=p;$('hn').style.left=p;$('hl').textContent=Math.ceil(H.left)+' s';$('ho').style.width=cl(H.ok/HOLD)*100+'%';$('hg').className=kv>k.hi?'hot':kv>=k.lo?'ok':''}
function stoke(){if(!H||!step()?.k)return;if(H.over){const k=step().k;heatUI(k);say('');scene();return}
 {const m=step().k.max;H.q=Math.min(H.q+m*(kv<m*.55?.06:.04),m*.12)}/* a click does less once it is hot, because more heat escapes */if(H.on)return;H.on=1;let last=performance.now();
 const f=t=>{const k=step()?.k,dt=Math.min(.05,Math.max(0,t-last)/1000);last=t;if(!H||!k)return;anim=requestAnimationFrame(f);if(V||intro)return;
  const a=Math.min(H.q,dt*k.max*.3);H.q-=a;kv=cl(kv+a-(kv-20)*.1*dt,20,k.max);H.left=Math.max(0,H.left-dt);
  const z=kv>k.hi?'hot':kv>=k.lo?'ok':'cold';if(z==='ok')H.ok+=dt;H.hot=z==='hot'?H.hot+dt:Math.max(0,H.hot-dt/2);
  if(z!==H.z){if(z!=='cold'||H.z){const m=z==='hot'?k.high:z==='ok'?'Just right. Keep it there…':k.low;say(m,z==='hot',once(m))};H.z=z}
  scene();
  if(H.hot>=HOT){draw();say('');open_({k:'ruin',list:[k.game],side:1})}
  else if(H.ok>=HOLD){cancelAnimationFrame(anim);anim=0;H=null;$('stoke').disabled=true;advance()}
  else if(!H.left){cancelAnimationFrame(anim);anim=0;H.over=1;say(U.time+' '+k.low,0,once(U.time,k.low));$('stoke').textContent='Try again'}};
 anim=requestAnimationFrame(f)}
