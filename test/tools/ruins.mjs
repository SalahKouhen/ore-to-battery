/* overheats every furnace and photographs the result */
import{open}from'./cdp.mjs';const O=process.argv[2];const b=await open('http://localhost:8774/?play',1920,940,9498);
for(const[id,n]of[['s1.1.ask','kiln'],['s2.4.ask','coo'],['s6.3.ask','lco'],['s9.0.ask','sep']]){await b.ev(`document.getElementById('dbg').go('${id}')`);await b.wait(300);console.log(n,await b.ev(`document.getElementById('ctl').textContent`),'scroll',await b.ev(`document.documentElement.scrollHeight-innerHeight`));
 const t0=Date.now();for(let i=0;i<120;i++){if(await b.ev(`!document.getElementById('mol').hidden`))break;await b.ev(`document.getElementById('stoke')?.click()`);await b.wait(60);if(i===12)await b.shot(O+'/r_'+n+'_play.png')}
 await b.wait(2500);console.log('  ',await b.ev(`document.getElementById('mq').textContent+' | '+document.getElementById('mc').textContent`));await b.shot(O+'/r_'+n+'.png');await b.ev(`document.getElementById('vagain').click()`)}
console.log(b.errs);await b.close();process.exit()
