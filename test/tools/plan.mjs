/* the battery outline pages: an old save without them, clicking every part with a real mouse, the baking atoms. node plan.mjs outdir (needs test/map.html, see map.mjs) */
import{open}from'./cdp.mjs';const U='file:///C:/Users/kouhen/Projects/Ore_To_Battery_Game/test/map.html',b=await open(U,1920,940,9498),T=e=>b.ev('T('+JSON.stringify(e)+')'),O=process.argv[2];
const ready=async()=>{for(let q=0;q<80&&!await b.ev('!!window.T&&document.readyState==="complete"').catch(()=>0);q++)await b.wait(80);await b.wait(300)};
/* the pages come by themselves in a game played straight through; older saves are tested in saves.mjs */
await ready();await T(`{hist=[...START()];for(let n=-1;n<7;n++)hist.push(...synth(n));max=6;hideIntro();show(hist.findIndex(e=>e.l?.[0]==='b_6'));0}`);
const click=async(x,y)=>{for(const type of['mousePressed','mouseReleased'])await b.send('Input.dispatchMouseEvent',{type,x,y,button:'left',buttons:1,clickCount:1})};
const part=async(i=0)=>{const r=JSON.parse(await b.ev(`(()=>{const r=document.querySelectorAll('#bp .part')[${i}].getBoundingClientRect();return JSON.stringify([r.x+r.width/2,r.y+r.height*.8])})()`));await click(...r);await b.wait(250)};
await part();console.log('clicked the housing ->',await T(`V?'still open':st().t`),'| battery button',await b.ev(`!document.getElementById('batt').hidden`));
for(const n of[4,5,6,7,8,9])for(let k=0;k<1;k++){await T(`{hist=hist.filter(e=>e.s<${n});at=hist.length-1;max=Math.max(max,${n});load(${n});0}`);const pg=await T(`V&&cid()+' '+V.b`);if(await T('!lastBeat()'))await T(`$('vnext').click()`);await part(k);console.log(' stage',n+1,pg,'->',await T(`V?'STILL OPEN '+cid():st().t`),'| back',await T(`(()=>{move(-1);const r=V&&cid();move(1);return r+' and forward '+(V?cid():'workshop')})()`))}
/* the battery button: hidden before the first outline, then a detour that changes nothing */
for(const n of[0,3,4,5,6,7,8,10]){await T(`{shut();max=${n};load(${n},1);0}`);const vis=await T(`$('batt').offsetWidth>0`);if(!vis){console.log(' stage',n+1,'no button');continue}
 const h0=await T('JSON.stringify([hist.length,at,s,i,max])'),r=JSON.parse(await T(`(()=>{const r=$('batt').getBoundingClientRect();return JSON.stringify([r.x+27,r.y+27])})()`));await click(...r);await b.wait(250);if(n===6||n===10)await b.shot(O+'/batt_'+n+'.png');
 const o=await T(`V&&cid()+' | filled '+[...document.querySelectorAll('#bb svg>rect')].filter(e=>e.getAttribute('fill')!=='none').length+' | to click '+document.querySelectorAll('#bp .part').length`);await T(`$('vnext').click()`);console.log(' stage',n+1,'button ->',o,'| closed',await T('!V'),'| unchanged',h0===await T('JSON.stringify([hist.length,at,s,i,max])'))}
await b.shot(O+'/batt_shop.png');
console.log('closest two atoms get while baking (12.8 is touching):',await T(`(()=>{let d=99;for(let p=0;p<=300;p++)for(let t=0;t<60;t+=1.7){const A=lensAtoms(p/300,.7,t);for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)d=Math.min(d,Math.hypot(A[i][1]-A[j][1],A[i][2]-A[j][2]))}return d.toFixed(2)})()`),'| furthest from the middle (60 is the rim):',await T(`Math.max(...lensAtoms(.5,.7,1).concat(lensAtoms(0,.7,2)).map(a=>Math.hypot(a[1],a[2])+6.4)).toFixed(1)`));
/* bake: atoms sort while the heat is right */
await T(`{load(6,1);placed={li:1,co:1,air:1};i=3;draw();kv=900;H.ok=2;H.on=0;scene();0}`);await b.shot(O+'/bake_half.png');await T(`H.ok=3.95;scene();0`);await b.shot(O+'/bake_done.png');/* the powders of stage 7 in any order, but the coating only after baking */
await T(`{load(6,1);drop('al');0}`);const h1=await T('i+$("say").textContent');await T(`{drop('co');0}`);console.log('foil first:',h1,'| then cobalt first:',await T('i'),await T(`st().steps.map(a=>a.d||'bake').join()`));
for(const[n,q]of[[5,6],[6,7]]){await T(`{shut();load(${n},1);i=${q};draw();0}`);await b.shot(O+'/coat_'+n+'.png')}
console.log(b.errs);await b.close();process.exit()
