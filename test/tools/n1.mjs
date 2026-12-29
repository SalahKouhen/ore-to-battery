import{open}from'./cdp.mjs';const[,,SP,w,h,tag]=process.argv;const b=await open('file:///C:/Users/kouhen/Projects/Ore_To_Battery_Game/src/index2.html',+w,+h,+w>600?9481:9482);await b.wait(900);console.log("errs",b.errs);
const T=()=>b.ev(`[document.getElementById('geo').hidden?document.getElementById('mol').hidden?'WORKSHOP '+document.querySelector('#task h2').textContent:'MOL '+document.getElementById('mq').textContent+' :: '+document.getElementById('mc').textContent.slice(0,60):'GEO '+document.getElementById('gq').textContent+' :: '+document.getElementById('gt').textContent.slice(0,40),[...document.querySelectorAll('.arr')].find(e=>e.offsetParent)?.innerHTML.match(/disabled/g)?.length||0].join(' | off ')`);
const C=async s=>{await b.ev(`(()=>{const e=[...document.querySelectorAll('${s}')].find(e=>e.getClientRects().length&&!e.disabled);if(!e)throw Error('no ${s}');e.click()})()`);await b.wait(250)};const S=n=>b.shot(`${SP}/${tag}_${n}.png`);
const save=o=>b.ev(`speechSynthesis.cancel();localStorage.setItem('ore-to-battery-2','${JSON.stringify(o)}')`);
console.log(await T());await C('#gshow');await b.wait(1200);await C('#gphoto');await b.wait(300);await S('mine');console.log(await T());
await save({s:2,max:2,missed:[],geo:5});await b.send('Page.reload');await b.wait(900);console.log('OLD SAVE',await T());await S('shop');
for(const d of [-1,-1,1,1,-2,-2,-2,2,2,2]){await C(`.arr [data-d="${d}"]`).catch(e=>console.log('  blocked',d));console.log(d,await T())}
await S('end');await C('#trips');console.log('globe',await T());await C('#gskip');console.log(await T());
// brine photo and graphite turn through the arrows
for(let i=0;i<80;i++){if(/deserts/.test(await T()))break;await C('.arr [data-d="-1"]')}for(let i=0;i<3;i++){const t=await T();if(/Fun fact/.test(t))break;await C('.arr [data-d="-1"]')}await b.wait(300);await S('brine');console.log(await T());await C('#pback');console.log('back from fact ->',await T());
for(let i=0;i<60;i++){if(/graphite special.*Every/.test(await T()))break;await C('.arr [data-d="-1"]')}await b.wait(600);await S('g1');await b.wait(3000);await S('g2');await b.wait(2600);await S('g3');console.log(b.errs);await b.close();
