/* the "Remove this slide" tick: node remove.mjs (debug server on 8774 with a throwaway edits file) */
import{open}from'./cdp.mjs';import fs from'fs';const b=await open('http://localhost:8774/',1920,940,+(process.env.PORT||9495));let bad=0;
const X=(n,c)=>{if(!c)bad++;console.log(c?'ok  ':'BAD ',n)},T=e=>b.ev(e),at=()=>T(`document.getElementById('mc').textContent.slice(0,60)`),name=()=>T(`document.querySelector('.rmc')&&document.querySelector('.rm').dataset.rm`);
const tick=async()=>{await T(`document.querySelector('.rmc').click()`);await b.wait(150)},arrow=async d=>{await T(`document.querySelector('.arr button[data-d="${d}"]:not(:disabled)')?.click()`);await b.wait(500)};
await b.wait(1200);await T(`document.getElementById('dbg').go('crude-0')`);await b.wait(400);await T(`(document.querySelector('.arr button'),1)`);
X('the tick is there',await name()==='crude-0');await arrow(1);X('on page 2',await name()==='crude-1');await tick();
X('still on show after ticking',await name()==='crude-1'&&/skips it/.test(await T(`document.querySelector('.rm').textContent`)));
if(process.argv[2])await b.shot(process.argv[2]+'/remove.png');
await arrow(1);X('on page 3',await name()==='crude-2');await arrow(-1);X('back skips the removed page',await name()==='crude-0');await T(`document.getElementById('vnext').click()`);await b.wait(400);X('Next skips it too',await name()==='crude-2');
await b.wait(900);const E=JSON.parse(await T(`fetch('/edits').then(r=>r.text())`));X('saved in edits.json',E['rm:crude-1']?.rm===1);
await T(`document.getElementById('dall').click();document.getElementById('df').value='rm';document.getElementById('df').dispatchEvent(new Event('change',{bubbles:true}))`);await b.wait(300);X('listed under Removed slides',/1 removed/.test(await T(`document.getElementById('dl').textContent`)));
await tick();await b.wait(900);X('unticking brings it back',!JSON.parse(await T(`fetch('/edits').then(r=>r.text())`))['rm:crude-1']);
await T(`document.getElementById('dbg').go('coat-0')`);await b.wait(500);await arrow(1);X('no page skipped any more',await name()==='coat-1');
X('no errors',!b.errs.length);console.log(b.errs,bad?bad+' BAD':'ALL FINE');await b.close();process.exit()
