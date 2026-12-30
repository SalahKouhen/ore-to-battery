/* the recordings: each line that has one is read with it, at the right moment. node voice.mjs outdir (needs test/map.html and voice-page/mine) */
import{open}from'./cdp.mjs';import path from'path';import fs from'fs';const b=await open('file:///'+path.resolve('../map.html').replace(/\\/g,'/'),1400,860,9511);let bad=0;const T=q=>b.ev(`T(${JSON.stringify(q)})`),X=(n,c,i='')=>{if(!c)bad++;console.log(c?'ok  ':'BAD ',n,c?'':i)};
const M=JSON.parse(fs.readFileSync('../../voice-page/mine/mine.json')),flat=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'');
/* played: the ids of what was started since the last look. Every sound "ends" at once, so a row of lines plays through */
await T(`sound=true;window.P=[];au.play=()=>{const k=Object.keys(VOICE).find(k=>VOICE[k][0]===au.src);P.push(k);const f=au.onended;setTimeout(()=>f&&au.onended===f&&f(),5);return Promise.resolve()};speechSynthesis.speak=()=>P.push('COMPUTER')`);
const heard=async()=>{await b.wait(120);const r=JSON.parse(await T(`(()=>{const p=JSON.stringify(P);P.length=0;return p})()`));return r.map(k=>Object.keys(M).find(i=>flat(M[i].words)===k)||k).join(' ')},is=async(n,w)=>{const h=await heard();X(n,h===w,h+' | wanted: '+w)};
await b.wait(500);await heard();const R=new Set(JSON.parse(fs.readFileSync('../../src/removed.json')));
await T(`max=11;geo=5;hist=START();at=0;begin()`);await is('title','n.title');
await T(`hideIntro();openGeo(0)`);await is('globe question','g_li-0');await T(`V.g.miss='';guess(1,1)`);await is('the sea, then the hint','m.sea h.li');await T(`found()`);await T(`V.b=1;paintGeo()`);await is('the mine','g_li-1');
await T(`shut();max=0;load(0,1)`);const h0=await heard();await T(`shut();hist=[...START(),...synth(-1),...synth(0)];max=1;load(0,1)`);await is('sorting stage','s0.t say0');
for(const[k,w]of[['li','spodumene'],['cu','chalcopyrite'],['al','bauxite'],['co','heterogenite'],['c','crude-oil']]){await T(`open_({k:'card',list:['i_'+ITEM['0:${k}']],item:'${k}'})`);await is('name of '+w,'name.'+w);await T(`V.then=null;closeV()`);await heard();await T(`drop('${k}','wrong')`);await is('wrong place for '+w,'s0.no.'+k)}
/* every page with a recording reads it */
const NOW=Object.fromEntries(JSON.parse(fs.readFileSync('../../voice-page/pub/lines.json')).lines.map(l=>[l.id,l.text]));let n=0,miss=[];for(const id of Object.keys(M)){const m=/^([a-z0-9_]+)-(\d|q|a)$/i.exec(id);if(!m||R.has(id)||NOW[id]&&flat(NOW[id])!==flat(M[id].words)/* the page has been reworded since: make.py lists these */)continue;if(id.startsWith('g_')){if(id==='g_tli-0'||id==='g_tli-1'||!0){await T(`shut();V={list:['${m[1]}']};open_({k:'geo',list:['${m[1]}'],n:0,g:gview(0),b:${m[2]},side:1})`)}}else await T(`shut();open_(${/\d/.test(m[2])?`{k:'sc',list:['${m[1]}'],b:${m[2]},side:1}`:`{k:'quiz',list:['${m[1]}'],rev:${m[2]==='a'?1:0},side:1}`})`);await b.wait(15);const h=await heard();n++;if(h!==id)miss.push(id+': '+h)}
X(n+' pages read with their recording',!miss.length,miss.join('\n'));
await T(`shut();load(1,1)`);await is('workshop 1','s1.t s1.goal s1.0.ask');
await T(`drop(st().steps[0].d)`);X('the why comes at once, before the filled kiln is seen',await T(`V&&V.list[0]`)==='crush');await b.wait(300);await is('and is read first','crush-0');
await T(`V.n=V.list.length-1;V.b=SC[cid()].b.length-1;closeV()`);await is('back in the workshop: what came of it, then the next thing to do','s1.0.say s1.1.ask');X('with the words on the screen',await T(`$('say').textContent===st().steps[0].say`));
await T(`say(st().steps[1].k.low)`);await is('too cold','s1.1.low');await T(`say(st().steps[1].k.high,1)`);await is('too hot','s1.1.high');
await T(`open_({k:'made',list:[],s:1,side:1})`);await is('what you made','s1.out');await T(`V.paused=0;shut()`);
await T(`open_({k:'sc',list:['glow'],side:1})`);await is('a page without a recording: the computer voice','COMPUTER');await T(`sound=false;shut();open_({k:'sc',list:['spod'],side:1})`);await is('sound off','');
if(process.argv[2]){await T(`shut();open_({k:'sc',list:['f_brine'],b:1,side:1})`);await b.wait(700);await T('step_()');for(const k of[1,2,3]){await b.wait(2300);await b.shot(`${process.argv[2]}/pond${k}.png`)}await T('step_()');await b.wait(2500);await b.shot(`${process.argv[2]}/pond4.png`)}
X('no errors',!b.errs.length,b.errs);console.log(bad?bad+' BAD':'ALL FINE');await b.close();process.exit()
