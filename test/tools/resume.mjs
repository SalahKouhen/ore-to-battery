/* leave the game and open it again: it carries on at the same page. node resume.mjs (needs test/map.html) */
import{open}from'./cdp.mjs';import path from'path';const F='file:///'+path.resolve('../map.html').replace(/\\/g,'/'),b=await open(F,1400,860,9512);let bad=0;const T=q=>b.ev(`T(${JSON.stringify(q)})`),X=(n,c,i='')=>{if(!c)bad++;console.log(c?'ok  ':'BAD ',n,c?'':i)};
const see=()=>T(`JSON.stringify([ek(hist[at]),hist.length,max,s,i,Object.keys(placed),['intro','geo','mol'].map(q=>$(q).hidden),...[['mol','mq'],['mol','mc'],['geo','gt'],['task','task'],['ctl','ctl']].map(([p,q])=>$(p).hidden?'':$(q).textContent)])`);
const again=async()=>{await b.send('Page.navigate',{url:'about:blank'});await b.wait(250);await b.send('Page.navigate',{url:F});for(let q=0;q<60&&!await b.ev('!!window.T&&document.readyState==="complete"').catch(()=>0);q++)await b.wait(80);await b.wait(250)};
await b.wait(700);await T(`localStorage.clear()`);await again();X('a new player starts at the title',await T(`!!intro&&!intro.p`));
/* as a player: title, contents, globe, find the country, its mine */
for(const q of['ts','istart','istart','gshow','gphoto','gnext']){for(let k=0;k<40&&!await T(`!!$('${q}')`);k++)await b.wait(100);await T(`$('${q}').click()`);await b.wait(q==='gshow'?1300:300);const a=await see();await again();const c=await see();X('after clicking '+q,a===c,a+'\n     '+c)}
/* and from pages of every kind all through the game */
await T(`shut();geo=5;max=11;hist=[...START(),...[-1,0,1,2,3,4,5,6,7,8,9,10].flatMap(n=>synth(n))]`);
const N=JSON.parse(await T(`JSON.stringify((()=>{const seen={},o=[];hist.forEach((e,j)=>{if(e.l&&goneP(e.k,e.l[e.n],e.b))return;const k=e.k+e.t;seen[k]=(seen[k]||0)+1;if([2,9].includes(seen[k]))o.push([j,k])});return o})())`));
for(const[j,k]of N){await T(`show(${j})`);await b.wait(150);const a=await see();await again();const c=await see();X(`page ${j}, ${k}`,a===c&&JSON.parse(c)[0]!=='',a+'\n     '+c)}
X('no errors',!b.errs.length,b.errs);console.log(bad?bad+' BAD':'ALL FINE');await b.close();process.exit()
