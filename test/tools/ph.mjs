import{open}from'./cdp.mjs';const SP=process.argv[2];const b=await open('file:///C:/Users/kouhen/Projects/Ore_To_Battery_Game/src/index2.html',390,800,9361,true);
await b.shot(SP+'/m1.png');
/* real taps on small Guinea, 4 px off, after turning the globe there by code */
const r=await b.ev(`(()=>{const c=document.getElementById('gcv').getBoundingClientRect();return[c.x,c.y,c.width,c.height]})()`);
await b.drag(r[0]+60,r[1]+r[3]/2,r[0]+300,r[1]+r[3]/2);await b.wait(200);await b.shot(SP+'/m2.png');
await b.ev(`document.getElementById('gshow').click()`);await b.wait(1300);await b.ev(`document.getElementById('gphoto').click()`);await b.wait(500);await b.shot(SP+'/m3.png');
/* reload keeps the place on the globe */await b.ev(`document.getElementById('gnext').click()`);await b.send('Page.reload');await b.wait(2000);console.log('after reload:',await b.ev(`document.getElementById('gq').textContent`));
/* an existing player (stage 3, no globe seen) is not disturbed */await b.ev(`localStorage.setItem('ore-to-battery-2','{"s":2,"max":2,"missed":[]}')`);await b.send('Page.reload');await b.wait(2000);console.log('old save:',await b.ev(`document.querySelector('#task h2').textContent+' globe hidden '+document.getElementById('geo').hidden`));console.log(b.errs);await b.close();
