/* the fun fact is offered with a star on the "You made" page; a claimed star stays at the top and plays it again. node facts.mjs [folder for pictures] (needs test/map.html) */
import{open}from'./cdp.mjs';import path from'path';const F='file:///'+path.resolve('../map.html').replace(/\\/g,'/'),b=await open(F,1400,860,9516);let bad=0;const T=q=>b.ev(`T(${JSON.stringify(q)})`),X=(n,c,i='')=>{if(!c)bad++;console.log(c?'ok  ':'BAD ',n,c?'':i)};
const ready=async()=>{for(let q=0;q<80&&!await b.ev('!!window.T&&document.readyState==="complete"').catch(()=>0);q++)await b.wait(80);await b.wait(300)},again=async()=>{await b.send('Page.navigate',{url:'about:blank'});await b.wait(200);await b.send('Page.navigate',{url:F});await ready()};
const shot=async n=>{if(process.argv[2]){await b.wait(900);await b.shot(process.argv[2]+'/fact-'+n+'.png')}},click=async q=>{const r=await T(`(()=>{const e=[...document.querySelectorAll('${q}')].find(x=>x.getBoundingClientRect().width);if(!e)return'missing';e.click();return''})()`);await b.wait(80);return r},has=q=>T(`!![...document.querySelectorAll('${q}')].find(x=>x.getBoundingClientRect().width)`);
const see=()=>T(`JSON.stringify([V&&[V.k,V.list,V.n,V.b,V.rev,V.star],s,i,Object.keys(placed),ek(hist[at]),hist.length])`);
await ready();await T(`localStorage.clear()`);await again();
await T(`max=3;geo=5;hist=[...START(),...synth(-1)];at=hist.length-1;hideIntro();load(0,1);CONT.q()`);
X('the questions are followed by what you made',await T(`V.k`)==='made');X('no star before it is claimed',!await has('.star'));X('it offers the fun fact',await has('#vclaim')&&await has('#vgo'));await shot('offer');
const made=await see();await click('#vclaim');X('claiming opens the fact',await T(`V.list[0]`)==='f_brine');X('and adds the star',await has('#mol .star'));await shot('claimed');
await click('#vnext');await click('#vskip');X('leaving half way goes back to what you made',await see()===made,[await see(),made]);X('it is not offered twice',!await has('#vclaim'));
await again();X('the star is still there after opening the game again',await T(`stars.join()`)==='0'&&await has('.star'));
await T(`shut();load(3,1)`);await b.wait(200);const shop=await see();X('star in the workshop',await has('#top .star'));await shot('shop');await click('#top .star');X('it plays the fact',await T(`V.star`)===0);await click('#vnext');await click('#vnext');await click('#vskip');X('back in the workshop',await see()===shop,[await see(),shop]);
await click('#top .star');for(let k=0;k<12&&await T('!!V');k++)await click('#vnext');X('watched to the end: back in the workshop',await see()===shop,[await see(),shop]);
await click('#top .star');for(let k=0;k<2;k++)await click('#mol .arr [data-d="1"]');for(let k=0;k<4&&await T('!!V');k++)await click('#mol .arr [data-d="-1"]');X('backing out of it: back in the workshop',await see()===shop,[await see(),shop]);
await T(`open_({k:'quiz',list:stageList(3),t:'q'})`);await click('#vrev');const quiz=await see();await click('#mol .star');await click('#vskip');X('back to a question with its answer open',await see()===quiz,[await see(),quiz]);
await T(`shut();open_({k:'sc',list:scenesFor('1:ore'),t:'p',b:1})`);const page=await see();await click('#mol .star');await click('#mol .star');await click('#vskip');X('star pressed twice: still back to the page',await see()===page,[await see(),page]);
await T(`shut();openMap()`);await b.wait(200);await click('#geo .star');await click('#vskip');X('back to the map',await T(`isMap()`));await T(`closeV()`);
/* an ingredient has just been put in, and its explanation is about to come */
await T(`shut();max=5;load(1,1);drop('ore')`);await b.wait(150);await click('#top .star');X('fact on top of the wait',await T(`V.star`)===0);await b.wait(9000);X('the next page does not push the fact away',await T(`V.star`)===0);await click('#vskip');await b.wait(200);X('and comes when it is closed',await T(`V&&V.t`)==='p',await see());
X('each workshop with a fact offers it',await T(`S.every((x,n)=>{shut();s=n;V={k:'made',list:stageList(n),n:0,b:0};stars=[];paintV();return!!$('vclaim')===!!factsFor(n).length})`));
/* a game saved in the middle of a fun fact, when those were on the way */
await T(`shut();stars=[];max=2;hist=[...START(),...synth(-1),...synth(0).filter(e=>e.k!=='made'&&e.t!=='trip')];at=hist.length-1;save();const o=saved();o.v=3;delete o.stars;const f={...o.hist.at(-1),k:'sc',l:['f_brine'],n:0,b:2,t:'f'};o.hist.push(f);o.here=f;o.max=0;localStorage.setItem(KEY,JSON.stringify(o))`);await again();
X('an older game left in a fun fact opens at what you made',await T(`V&&V.k`)==='made'&&await T('max')===1&&await has('#vclaim'),await see());
X('no errors',!b.errs.length,b.errs);console.log(bad?bad+' BAD':'ALL FINE');await b.close();process.exit()
