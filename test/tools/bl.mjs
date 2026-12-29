import{open}from'./cdp.mjs';const SP=process.argv[2];const b=await open('http://localhost:8774/',1400,860,9471);await b.wait(900);
const go=async id=>{await b.ev(`document.getElementById('dbg').go('${id}')`);await b.wait(400)};
const q=id=>`document.querySelector('#dl [data-id="${id}"]')`,clr=async id=>{await b.ev(`(()=>{const t=${q(id)}.querySelector('.tx');t.focus();t.value='';t.dispatchEvent(new Event('input',{bubbles:true}));t.blur()})()`);await b.wait(700)};
const T=id=>b.ev(`document.getElementById('${id}').textContent`);
const L=[['spod-3','mc'],['spod-q','mq'],['g_tal-1','gt'],['g_tal-q','gq'],['g_tal-2','gt'],['s4.goal','task'],['rule.opp.name','mc'],['rule.opp','mc']];
for(const[id,el]of L){await go(id);const a=await T(el);await clr(id);console.log(id,'|',a.slice(0,50),'->',JSON.stringify((await T(el)).slice(0,70)),'button',await b.ev(`!!${q(id)}.querySelector('.rs')`))}
await b.send('Page.reload');await b.wait(1300);await go('spod-3');console.log('after reload:',JSON.stringify(await T('mc')),'|',await T('dst'));await b.shot(SP+'/bl.png');
await b.ev(`${q('spod-3')}.querySelector('.rs').click()`);await b.wait(700);console.log('restored:',(await T('mc')).slice(0,60),'|',await T('dst'));console.log(b.errs);await b.close();
