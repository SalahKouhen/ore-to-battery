/* the last page of the game: map and battery and back, then Start again: node end.mjs outdir (needs test/map.html) */
import{open}from'./cdp.mjs';import path from'path';const b=await open('file:///'+path.resolve('../map.html').replace(/\\/g,'/'),1920,940,+(process.env.PORT||9496));let bad=0;const T=q=>b.ev(`T(${JSON.stringify(q)})`),X=(n,c)=>{if(!c)bad++;console.log(c?'ok  ':'BAD ',n)},O=process.argv[2];
const click=async id=>{await T(`document.getElementById('${id}').click()`);await b.wait(700)},P=()=>T(`V?V.list?.[V.n]+'-'+V.b:intro?'intro'+intro.p:'shop'+s`);
await b.wait(900);await T(`hideIntro();max=11;geo=5;hist=[...START(),...[-1,0,1,2,3,4,5,6,7,8,9,10].flatMap(n=>synth(n))];show(hist.length-1);save()`);await b.wait(1200);
X('on the last page',await P()==='g_tend-1');if(O)await b.shot(O+'/end.png');
const n0=await T('hist.length+","+at');
await click('gtrips');X('the map opens',await P()==='g_map-0');X('its button says Back',await T(`document.getElementById('mclose').textContent`)==='Back to the end');await T(`mapOpen('sam')`);await b.wait(400);await click('mback');await click('mclose');X('back on the last page',await P()==='g_tend-1');
await click('gbatt');X('the battery opens',await P()==='b_full-0');if(O)await b.shot(O+'/end-bat.png');await click('vnext');X('back on the last page',await P()==='g_tend-1');
await click('gbatt');await T(`move(-1)`);await b.wait(500);X('back arrow returns too',await P()==='g_tend-1');X('timeline untouched',n0===await T('hist.length+","+at'));
X('button',await T(`document.getElementById('gnext').textContent`)==='Start again');await click('gnext');X('Start again: the title slide',await P()==='intro0');X('everything still unlocked',await T('max')===11);
await click('ts');X('then the contents',await P()==='intro1');await click('istart');X('then what the game is about',await P()==='intro2');await click('istart');X('then the first globe question, unanswered',await P()==='g_li-0'&&!await T('V.g.hit'));
await T(`document.getElementById('gskip').click()`);await b.wait(900);X('then the sorting, with nothing placed',await P()==='shop0'&&await T('Object.keys(placed).length')===0);
X('all 11 workshops can be opened',await T(`load(9);s`)===9);X('still unlocked in the save',JSON.parse(await T(`localStorage.getItem(KEY)`)).max===11);
X('no errors',!b.errs.length);console.log(b.errs,bad?bad+' BAD':'ALL FINE');await b.close();process.exit()
