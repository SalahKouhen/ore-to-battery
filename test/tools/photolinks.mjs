import{open}from'./cdp.mjs';const O=process.argv[2];const b=await open('http://localhost:8774/?start',1920,1000,9493);
for(const k of['p.li_o','p.co_m','p.c_o','p.cu_m','p.al_o','p.uyuni']){await b.ev(`document.getElementById('dbg').go('${k}')`);await b.wait(700);
console.log(k,await b.ev(`JSON.stringify({cards:[...document.querySelectorAll('#dl [data-id^="p."]')].map(c=>c.dataset.id+' '+c.querySelectorAll('blockquote a').length),links:[...document.querySelectorAll('#gx a,#gc a')].map(a=>a.textContent+' '+a.href.split('File:')[1])})`));if(k==='p.co_m'||k==='p.li_o')await b.shot(O+'/ph_'+k.slice(2)+'.png')}
await b.ev(`(()=>{document.getElementById('dbg').go('p.li_o')})()`);await b.wait(500);
await b.ev(`(()=>{const t=document.querySelector('#dl [data-id="p.li_o"] .tx');t.value='TEST caption';t.dispatchEvent(new Event('input',{bubbles:true}))})()`);await b.wait(900);console.log('edited:',await b.ev(`document.querySelector('#gx figcaption').textContent`));
await b.ev(`document.querySelector('#dl [data-id="p.li_o"] .rs').click()`);await b.wait(300);console.log('put back:',await b.ev(`document.querySelector('#gx figcaption').textContent`));
await b.ev(`document.getElementById('dplay').click()`);await b.wait(500);await b.shot(O+'/ph_player.png');console.log('errors',b.errs);await b.close();
