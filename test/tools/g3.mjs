import{open}from'./cdp.mjs';const SP=process.argv[2];const b=await open('file:///C:/Users/kouhen/Projects/Ore_To_Battery_Game/src/debug.html',1300,820,9486);await b.wait(900);
await b.send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});await b.send('Page.reload');await b.wait(1200);console.log(await b.ev(`matchMedia('(prefers-reduced-motion:reduce)').matches`));const go=async id=>{await b.ev(`document.getElementById('dbg').go('${id}')`)};
await go('grap-0');for(const[n,t]of[['a',800],['b',3100],['c',2700],['d',3600],['e',2500]]){await b.wait(t);await b.shot(`${SP}/t_${n}.png`)}
await go('hete-1');await b.wait(1600);await b.shot(SP+'/t_f.png');console.log(b.errs);await b.close();
