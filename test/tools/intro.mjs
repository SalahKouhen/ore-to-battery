import{open}from'./cdp.mjs';const O=process.argv[2],[name,url,w,h,port,mob]=process.argv[3]==='d'?['tv','http://localhost:8774/?play',1920,1000,9493]:['phone','file:///C:/Users/kouhen/Projects/Ore_To_Battery_Game/src/index2.html',390,844,9494,true];
const b=await open(url,w,h,port,mob);await b.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
if(mob){await b.ev('localStorage.clear()');await b.send('Page.navigate',{url:url+'?x'});await b.wait(1500)}
const Q=()=>b.ev(`JSON.stringify({title:!!document.getElementById('ts'),contents:!!document.getElementById('iw'),intro:!document.getElementById('intro').hidden,globe:!document.getElementById('geo').hidden,debugPanel:!!document.getElementById('dbg')&&!document.getElementById('dbg').hidden,overflow:document.getElementById('intro').scrollWidth-document.getElementById('intro').clientWidth,below:document.getElementById('intro').scrollHeight-innerHeight})`);
const C=i=>b.ev(`document.getElementById('${i}').click()`);
console.log(name,await Q());await b.shot(O+`/ti_${name}0.png`);await C('ts');await b.wait(450);await b.shot(O+`/ti_${name}1.png`);await b.wait(1300);console.log(name,await Q());await b.shot(O+`/ti_${name}2.png`);
await C('istart');await b.wait(300);await b.shot(O+`/ti_${name}3.png`);await C('istart');await b.wait(500);console.log(name,await Q());
if(!mob){const ids=()=>b.ev(`[...document.querySelectorAll('#dl [data-id]')].map(x=>x.dataset.id).join(' ')`);await C('dback');await b.wait(400);console.log('debug again:',await Q(),await ids());await b.ev(`document.getElementById('dbg').go('n.title')`);await b.wait(400);console.log('title texts:',await ids());await C('ts');await b.wait(500);console.log('contents texts:',await ids())}
else{await C('gskip');await b.wait(400);await C('contents');await b.wait(300);console.log('contents button:',await Q());await C('istart');await b.wait(200);console.log(await Q())}
console.log('errors',b.errs);await b.close();
