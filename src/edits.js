/* ---------- your replacement texts (edits.json, typed in the debug page) ---------- */
/* "Hint:", "To aid memory:" and "Fun fact:" get their own colour and are never read out; __word__ is underlined */
const LABEL=/(^|[.?!] )(Hint|To aid memory|Fun fact): */g;
const rich=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]).replace(/__(.+?)__/g,'<u>$1</u>').replace(LABEL,(m,a,l)=>`${a}<b class="lab ${l[0]}">${l}:</b> `);
const spoken=t=>String(t).replace(/__/g,'').replace(/ \((?:[A-Z][a-z]?[₀-₉]*)+\)/g,''/* formulas in brackets are not read out */).replace(LABEL,'$1');
const SCENES=D; /* D is reused as a name in the debug panel */
/* pages ticked "Remove this slide" in the debug panel (edits.json, "rm:scene-page"; "rm:scene-quiz" is its question from memory) */
const GONE=new Set();
/* what stands between a title and the first words after it */
const sep=c=>c.bare||!/[.?!]$/.test(c.q)?'. ':' ';
const TEXT={};{
const T=(id,get,set)=>TEXT[id]={get,set,was:get()};
for(const id in SC){const c=SC[id],b=c.b,card=id.startsWith('i_');T(id+'-q',()=>c.q,v=>c.q=v);if(c.qz)T(id+'-z',()=>c.qz,v=>c.qz=v);if(c.an&&!c.bare)T(id+'-a',()=>c.an,v=>c.an=v);
 c.part=b.map((x,i)=>i?x[0]:c.bare?(card?x[0].slice(c.q.length+2):x[0]):x[0].slice((c.q+sep(c)).length));
 b.forEach((x,i)=>{T(id+'-'+i,()=>c.part[i],v=>c.part[i]=v)})}
if(typeof S!=='undefined'){S.forEach((x,n)=>{const p='s'+n+'.',F=(id,o,k)=>o[k]!==undefined&&typeof o[k]==='string'&&T(p+id,()=>o[k],v=>o[k]=v);
 F('t',x,'t');F('goal',x,'goal');F('out',x.out,0);x.items.forEach(q=>F('i.'+q[0],q,1));(x.bins||[]).forEach(q=>{F('bin.'+q[0]+'.name',q,1);F('bin.'+q[0],q,2)});for(const k in x.no||{})F('no.'+k,x.no,k);for(const k in x.turn||{})F('turn.'+k,x.turn,k);
 (x.steps||[]).forEach((a,i)=>{F(i+'.ask',a,'ask');F(i+'.say',a,'say');if(a.k)['name','want','low','high'].forEach(k=>F(i+'.'+k,a.k,k))})});
 for(const o of[...Object.values(OREPIC).flat(),...Object.values(SPIC)])T('p.'+o.k,()=>o.cap,v=>o.cap=v);
 for(const g of[...GEO,...TRIP])if(g.hint)T('h.'+g.k,()=>g.hint,v=>g.hint=v);for(const k in GMSG)T('m.'+k,()=>GMSG[k],v=>GMSG[k]=v);
 for(const k in INTRO)T('n.'+k,()=>INTRO[k],v=>INTRO[k]=v);
 for(const k in U)T('u.'+k,()=>U[k],v=>U[k]=v)}
}
/* writes E ({id:{text}}) over the originals and rebuilds the narration that is made of parts */
function applyEdits(E){GONE.clear();for(const id in E)if(id.startsWith('rm:')&&E[id].rm)GONE.add(id.slice(3));
 for(const id in TEXT){const v=E[id]?.text;TEXT[id].set(typeof v==='string'?v.trim():TEXT[id].was)}
 for(const k in LAB)delete LAB[k];for(const id in E)if(id.startsWith('L:')&&typeof E[id].text==='string')LAB[id.slice(2)]=E[id].text.trim();
 for(const id in SC){const c=SC[id];c.b.forEach((x,i)=>{x[0]=(i||(c.bare&&!id.startsWith('i_'))?''/* an empty text means: show nothing */:c.q&&c.q+sep(c))+c.part[i]})}}
