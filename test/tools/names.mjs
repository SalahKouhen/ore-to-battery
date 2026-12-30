import{open}from'./cdp.mjs';const b=await open('http://localhost:8774/?play',1920,1000,9493);const c=i=>b.ev(`document.getElementById('${i}').click()`);await c('ts');await b.wait(300);await c('istart');await c('istart');await b.wait(500);await c('dback');
const r=JSON.parse(await b.ev(`(()=>{const q=document.getElementById('gcv').getBoundingClientRect();return JSON.stringify([q.left+q.width/2,q.top+q.height/2])})()`));
await b.ev(`document.getElementById('dbg').go('h.al')`);await b.wait(500);
/* drag the globe until each place is under the middle is slow, so scan a grid of taps and collect the names */
const seen=new Set();await c('gin');await b.wait(200);for(let y=-300;y<=300;y+=60)for(let x=-300;x<=300;x+=60){await b.click(r[0]+x,r[1]+y);seen.add((await b.ev(`document.getElementById('gt').innerText`)).split(/\. |\.$/)[0])}
console.log([...seen].join(' | '));console.log('errors',b.errs);await b.close();
