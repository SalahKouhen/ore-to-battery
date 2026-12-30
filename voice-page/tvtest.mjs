/* the TV view (#tv): node tvtest.mjs outdir ; every line must show its page without an error, silently */
import{open}from'../test/tools/cdp.mjs';import http from'http';import fs from'fs';const O=process.argv[2],J=JSON.parse(fs.readFileSync('pub/lines.json'));
const mock=`<script>window.CB={};window.claude={use:async()=>({doc:k=>({onSnapshot:f=>{CB[k]=f;f({exists:false})}}),collection:k=>({limit:()=>({onSnapshot:f=>{CB[k]=f}})})})};window.LINE=(id,g)=>CB['now/line']({exists:true,data:()=>({id,g})});window.TEXTS=o=>CB.lines({docs:Object.entries(o).map(([id,text])=>({id,data:()=>({text})}))})</script>`;
const srv=http.createServer((q,r)=>{let p=q.url.split('?')[0];if(p==='/')p='/index.html';try{let b=fs.readFileSync('pub'+p);if(p==='/index.html')b=b.toString().replace('<script>{',mock+'<script>{');r.writeHead(200,{'content-type':p.endsWith('html')?'text/html':'application/json'});r.end(b)}catch{r.writeHead(404);r.end()}}).listen(8792);
const b=await open('http://localhost:8792/#tv',1920,1080,9520);await b.wait(3500);let bad=0;const X=(n,c,i='')=>{if(!c)bad++;console.log(c?'ok  ':'BAD ',n,c?'':i)};
const G=e=>b.ev(`document.getElementById('tv').contentWindow.eval(${JSON.stringify(e)})`),seen=()=>G(`(()=>{const v=i=>{const e=document.getElementById(i);return e&&!e.hidden?e.innerText:''};return[v('intro'),v('geo'),v('mol'),document.querySelector('main').innerText].join(' | ')})()`);
await G(`window.SPOKE=0;speechSynthesis.speak=()=>{SPOKE++};window.ERR=[];console.error=(...a)=>ERR.push(a.join(' '));addEventListener('error',e=>/ResizeObserver/.test(e.message)||ERR.push(e.message))`);
const line=async(id,g,t=60)=>{await b.ev(`LINE('${id}',${g})`);await b.wait(t)};
let miss=[];const norm=t=>t.replace(/__/g,'').replace(/[^a-z0-9]+/gi,' ').trim().toLowerCase();
for(const l of J.lines){await line(l.id,l.g,20);const t=norm(await seen());if(!t.includes(norm(l.text).slice(-40)))miss.push(l.id)}
console.log('words not on the page for',miss.length,miss.join(' '));X('no errors',!(await G('ERR')).length,await G('ERR'));X('silent',await G('SPOKE')===0);X('no debug panel',await G(`document.getElementById('dbg').hidden&&!document.getElementById('dback')`));
await line('s5.0.ask',6,200);X('finished workshops show their icon',await G(`document.querySelectorAll('#nav svg').length`)===5,await G(`document.getElementById('nav').innerText`));
await b.ev(`TEXTS({'spod-0':'What is spodumene? A new sentence from the phone.','f_brine-0':'New fun fact.'})`);await line('spod-0',1,300);X('typed words appear',/A new sentence from the phone\./.test(await seen()));X('question not doubled',!/spodumene\?\s*What is/.test(await seen()));
await b.ev(`TEXTS({'spod-0':'Changed again.'})`);await b.wait(300);X('and change live',/Changed again/.test(await seen()));await line('f_brine-0',2,300);X('untouched text is back',/two-thirds/.test(await seen()));
for(const[id,g]of[['g_al-1',0],['name.bauxite',1],['baux-3',1],['baux-4',1],['s2.0.ask',3]]){await line(id,g,3000);await b.shot(`${O}/tv_${id}.png`)}
console.log(bad?bad+' BAD':'ALL FINE',b.errs);await b.close();srv.close();process.exit()
