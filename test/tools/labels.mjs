import{open}from'./cdp.mjs';const O=process.argv[2];const b=await open('http://localhost:8774/?play',1920,940,9493);await b.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
const ids=JSON.parse(await b.ev(`(()=>{const d=document.getElementById('dbg');return JSON.stringify(d.where?d.where(/(positively|negatively) charged/):[])})()`));console.log(ids.join(' '));let n=0;
for(const id of ids.filter(i=>/bolt/.test(i))){await b.ev(`document.getElementById('dbg').go('${id}')`);await b.wait(900);await b.shot(O+'/lb_'+(n++)+'.png')}
console.log("errors",b.errs);await b.close();process.exit()
