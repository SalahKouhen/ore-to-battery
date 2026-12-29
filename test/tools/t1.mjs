import{open}from'./cdp.mjs';import fs from'fs';const SP=process.argv[2];const b=await open('http://localhost:8771/');
const T=s=>b.ev(`document.getElementById('${s}').textContent`);const btn=async id=>{await b.ev(`document.getElementById('${id}').click()`);await b.wait(300)};
console.log('start:',await T('gq'),'|',await T('gt'),'|',await T('dst'));await b.shot(SP+'/a1.png');
await b.ev(`document.getElementById('df').value='';1`);
const box=await b.ev(`(()=>{const r=document.getElementById('gcv').getBoundingClientRect();return[r.x,r.y,r.width,r.height]})()`);const cx=box[0]+box[2]/2,cy=box[1]+box[3]/2;
await b.click(cx,cy);await b.wait(300);console.log('wrong tap:',await T('gt'));
await b.drag(cx+120,cy,cx-120,cy);await b.wait(200);await b.drag(cx+120,cy+40,cx-60,cy-90);await b.wait(300);await b.shot(SP+'/a2.png');
for(let n=0;n<5;n++){ if(n===0){await btn('gshow')}else await btn('gshow');await b.wait(1300);if(n===4)await b.shot(SP+'/a3.png');await btn('gphoto');await b.wait(500);console.log(n,(await T('gt')).slice(0,90),'|',await T('gc'));await b.shot(SP+`/p${n}.png`);await btn('gnext')}
console.log('after:',await T('say'),'| geo hidden',await b.ev(`document.getElementById('geo').hidden`));await b.shot(SP+'/a4.png');
await btn('dall');console.log(await b.ev(`document.querySelectorAll('.dt[data-id]').length`),'texts listed; without any source line:',await b.ev(`[...document.querySelectorAll('.dt[data-id]')].filter(d=>!d.querySelector('blockquote,.soft,.none')).length`),'unconfirmed:',await b.ev(`[...document.querySelectorAll('.dt[data-id]')].filter(d=>d.querySelector('.none')).map(d=>d.dataset.id).join()`));
await b.ev(`[...document.querySelectorAll('.dt')].find(d=>d.dataset.id==='rule.size').querySelector('.gt').click()`);await b.wait(900);await b.shot(SP+'/a5.png');
await b.ev(`(()=>{const c=[...document.querySelectorAll('.dt')].find(d=>d.dataset.id==='rule.size');const t=c.querySelector('.tx');t.focus();t.value='TEST rule words.';t.dispatchEvent(new Event('input',{bubbles:true}));c.querySelector('.ck').click()})()`);await b.wait(1200);
console.log('game now:',await T('mc'),'| saved:',JSON.stringify(JSON.parse(fs.readFileSync(SP+'/edits-test.json'))),'|',await T('dst'));
await b.send('Page.reload');await b.wait(2500);await btn('dall');console.log('after reload:',await b.ev(`[...document.querySelectorAll('.dt')].find(d=>d.dataset.id==='rule.size').querySelector('.tx').value`));
/* every "show it in the game" button must end with that text on screen */
console.log('jumps:',await b.ev(`(async()=>{const D=document.getElementById('dbg'),bad=[];document.getElementById('dall').click();const ids=[...D.querySelectorAll('.dt[data-id]')].map(d=>d.dataset.id);for(const id of ids){document.getElementById('dall').click();[...D.querySelectorAll('.dt')].find(d=>d.dataset.id===id).querySelector('.gt').click();if(![...D.querySelectorAll('.dt')].some(d=>d.dataset.id===id))bad.push(id)}return ids.length+' tried, not on screen: '+bad.length+' '+bad.slice(0,30).join(' ')})()`));
console.log('errors:',b.errs);await b.close();
