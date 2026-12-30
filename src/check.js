/* checks every scene and text, and writes clips.json: the words of every page, as they are read out, in playing order */
const fs=require('fs'),read=f=>fs.readFileSync(__dirname+'/'+f,'utf8'),TX=JSON.parse(read('texts.json')),used=new Set();
const tx=id=>{if(!(id in TX))throw Error('texts.json has no '+id);used.add(id);return TX[id]},document={getElementById:()=>null};
const {SC,TEXT,World,EL,MOL,ITEM,CARD,D,FACT,TRIP,spoken}=eval('(()=>{'+['workshops.js','scenes.js','cards.js','places.js','edits.js'].map(read).join('\n')+';applyEdits({});return{SC,TEXT,World,EL,MOL,ITEM,CARD,D,FACT,TRIP,spoken}})()');
let bad=[],clips={},n=0;
for(const id in SC){const c=SC[id],w=new World();c.b.forEach((b,i)=>{n++;w.beat=i;clips[id+'-'+i]=b[0];try{b[1]&&b[1](w)}catch(e){bad.push(id+' '+i+' '+e.message)}
 for(const k in w.o){const o=w.o[k];if(!EL[o.ty]&&!MOL[o.ty])bad.push(id+' type '+o.ty);if(![o.x,o.y].every(Number.isFinite))bad.push(id+' nan '+k);if(o.a&&!o.path&&(o.x<20||o.x>980||o.y<15||o.y>550))bad.push(id+' '+i+' off '+k+' '+Math.round(o.x)+','+Math.round(o.y))}
 for(const k in w.r)if(w.r[k].length!==4)bad.push(id+' arr')});
 if(!c.bare&&c.an){clips[id+'-q']='From memory. '+(c.qz||c.q);clips[id+'-a']=c.an}}
for(const k in ITEM)if(!CARD[ITEM[k]])bad.push('card '+k);
for(const id in TX){if(!used.has(id))bad.push('text not used: '+id);if(!TEXT[id])bad.push('text that cannot be edited: '+id);if(TX[id]!==TX[id].trim())bad.push('spaces around '+id)}
/* playing order: the globe, then for each workshop its materials, scenes, fun facts and trip; the rest at the end */
const ord=Object.keys(SC).filter(k=>SC[k].geo&&!TRIP.some(t=>'g_'+t.k===k)&&k!=='g_map');
for(let s=0;s<11;s++){for(const k in ITEM)if(+k.split(':')[0]===s)ord.push('i_'+ITEM[k]);for(const k in D)if(+k.split(':')[0]===s)D[k].forEach(x=>ord.push(x[0]));(FACT[s]||[]).forEach(x=>ord.push('f_'+x[0]));TRIP.forEach(t=>t.n===s&&ord.push('g_'+t.k))}
const all=[...new Set([...ord,...Object.keys(SC).filter(k=>/^b_/.test(k)),...Object.keys(SC)])],out={};
for(const id of all)if(!/^(b_now|b_full|g_map)$/.test(id))for(const e of[...SC[id].b.map((_,i)=>i),'q','a']){const k=id+'-'+e,t=k in clips?spoken(clips[k]):'';if(t.trim())out[k]=t}
fs.writeFileSync(__dirname+'/clips.json',JSON.stringify(out));
console.log(`${n} pages, ${Object.keys(out).length} clips, ${Object.keys(TX).length} texts; problems: ${bad.join('; ')||'none'}`);if(bad.length)process.exit(1);
