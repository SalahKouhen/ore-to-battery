import{open}from'./cdp.mjs';const O=process.argv[2];const b=await open('http://localhost:8774/?start',1920,1000,9493);await b.wait(1200);
const st=()=>b.ev(`(()=>{const q=x=>document.getElementById(x),R=x=>{const r=q(x).getBoundingClientRect();return[r.left,r.top,r.right,r.bottom].map(Math.round).join()};return JSON.stringify({panel:!q('dbg').hidden,back:!q('dback').hidden,geo:!q('geo').hidden&&R('geo'),gcv:R('gcv'),task:R('task'),main:Math.round(document.querySelector('main').getBoundingClientRect().width),txt:q('geo').innerText.slice(0,45)})})()`);
const c=async id=>{await b.ev(`document.getElementById('${id}').click()`);await b.wait(600)};
console.log('debug ',await st());await c('dplay');console.log('player',await st());await b.shot(O+'/p1.png');
await c('gskip');console.log('player, stage 1',await st());await b.shot(O+'/p2.png');
await b.ev(`document.querySelector('.item').click()`);await b.wait(800);await b.shot(O+'/p3.png');
await c('dback');console.log('back  ',await st(),'boxes',await b.ev(`document.querySelectorAll('#dl textarea').length`));await b.shot(O+'/p4.png');
console.log('errors',b.errs);await b.close();
