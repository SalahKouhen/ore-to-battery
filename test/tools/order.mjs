/* after every step: first the whys, then the changed workshop with what came of it, then the next thing to do. node order.mjs (needs test/map.html) */
import{open}from'./cdp.mjs';import path from'path';const b=await open('file:///'+path.resolve('../map.html').replace(/\\/g,'/'),1400,860,9517);let bad=0;const T=q=>b.ev(`T(${JSON.stringify(q)})`),X=(n,c,i='')=>{if(!c)bad++;if(!c||/^\*/.test(n))console.log(c?'ok  ':'BAD ',n,c?'':i)};
await b.wait(900);await T(`max=11;geo=5;hist=[...START(),...synth(-1)];at=hist.length-1;hideIntro()`);
/* what is read, in order, whether or not it has a recording */
await T(`{window.L=[];const o=readOut;readOut=l=>{L.push(...l.filter(Boolean));return o(l)}}`);
const N=await T('S.length');let steps=0,whys=0;
for(let s=1;s<N;s++){await T(`shut();load(${s},1)`);const n=await T('S[s].steps.length'),bar=await T('hist.length');
 for(let j=0;j<n;j++){const w=`${s+1}. step ${j+1}`;steps++;
  const r=JSON.parse(await T(`{const a=step();L.length=0;if(a.u){cancelAnimationFrame(anim);anim=0;ion.fill(1);ion.fill(0,1)}else if(a.c)ion.fill(1);if(a.d){const id=a.d;drop(id);if(held){flip();putDown()}}else advance();JSON.stringify({i,want:scenesFor(s+':'+(a.d||(a.k?'k':a.c?'c':'u'))),v:V&&V.list,t:V&&V.t,say:$('say').textContent,L})}`));
  X(w+' counted',r.i===j+1,r);if(r.want.length){whys++;X(w+': its why comes at once',JSON.stringify(r.v)===JSON.stringify(r.want)&&r.t==='p',r);X(w+': nothing said about the result yet',!r.say&&!r.L.includes(await T(`S[${s}].steps[${j}].say`)),r)}
  const e=JSON.parse(await T(`{const had=!!V;if(V){L.length=0;for(let k=0;k<60&&V;k++)step_()}const a=S[${s}].steps[${j}],nx=S[${s}].steps[${j+1}];const o={V:V&&V.k,shown:$('say').textContent===spoken(a.say)||$('say').innerHTML===rich(a.say),last:L.slice(-2),want:[a.say,nx?.ask].filter(Boolean),end:!!$('again'),had};cancelAnimationFrame(anim);anim=0;JSON.stringify(o)}`));
  X(w+': then the workshop with its result',!e.V&&e.shown,e);X(w+': the result is read, then what to do next',JSON.stringify(e.last.slice(-e.want.length))===JSON.stringify(e.want),e);if(j===n-1){X(w+': the end waits for you',e.end&&await T('!!way(1)'),e)}}
 await T(`way(1)()`);if(s===10){X('* the last workshop has the section on what to know',await T(`V&&V.t==='know'&&$('mn').textContent===U.know`));await T(`for(let k=0;k<20&&V.t==='know';k++)step_()`)}X(`${s+1}. the arrow goes on to the questions`,await T(`V&&V.k==='quiz'`));await T(`way(-1)()`);X(`${s+1}. and back to the last why`,await T(`V&&V.t==='${s===10?'know':'p'}'`),await T('JSON.stringify(V)'))}
X('* '+steps+' steps, '+whys+' with whys',steps>30);
/* the first electron: the skin's story, then its line */
await T(`shut();load(9,1);L.length=0;ion[0]=1;play(scenesFor('9:one'));for(let k=0;k<60&&V;k++)step_()`);X('* the skin is mentioned after its whys',await T(`$('say').innerHTML===rich(U.skin)&&L.at(-1)===U.skin`),await T('JSON.stringify(L.slice(-3))'));
X('* no errors',!b.errs.length,b.errs);console.log(bad?bad+' BAD':'ALL FINE');await b.close();process.exit()
