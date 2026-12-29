import{open}from'./cdp.mjs';const b=await open('http://localhost:8774/?start',1920,1000,9493);await b.wait(1500);
const st=()=>b.ev(`JSON.stringify({url:location.href,globe:!document.getElementById('geo').hidden,text:document.getElementById('geo').innerText.slice(0,120),task:document.getElementById('task').innerText.slice(0,80),boxes:document.querySelectorAll('#dl textarea').length,save:localStorage.getItem('ore-to-battery-debug-2')})`);
console.log('open',await st());await b.shot(process.argv[2]+'/start.png');
await b.ev(`document.getElementById('gskip').click()`);await b.wait(500);console.log('after skip',await st());
console.log('errors',b.errs);await b.close();
