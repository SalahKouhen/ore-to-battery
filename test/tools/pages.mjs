/* pictures of whole pages as a player sees them, big and phone sized: node pages.mjs outdir WxH id ... (debug server on 8774) */
import{open}from'./cdp.mjs';const[,,O,Z,...L]=process.argv,[W,H]=Z.split('x').map(Number);const b=await open('http://localhost:8774/?play',W,H,+(process.env.PORT||9493));
for(const id of L){await b.ev(`document.getElementById('dbg').go('${id}')`);await b.wait(2600);await b.shot(`${O}/pg_${W}_${id}.png`);console.log(W,id,'scroll',await b.ev(`(m=>m.scrollHeight-m.clientHeight)(document.getElementById('mol'))`))}
console.log(b.errs);await b.close();process.exit()
