/* ---------- the battery as dashed outlines that fill in as the game goes on ----------
 One page (b_<stage>, in places.js) comes before each stage that makes a part. On its last page the part to make next is a button.
 The foils touch their powders, so that no liquid shows between them. A part is [x,y,w,h, the stage that makes it, colour], in a 600 by 300 drawing. */
const PARTS={can:[20,16,560,268,7,'#dfe4ea'],liq:[36,32,528,236,8,'#fbe9a9'],cu:[33,32,25,236,3,'#d07a43'],c:[58,32,176,236,5,'#565a63'],sep:[293,32,14,236,7,'#ffffff'],ox:[366,32,176,236,6,'#6f6390'],al:[542,32,25,236,4,'#c9d0da']};
const TAPS={4:['al'],5:['c'],6:['ox'],7:['sep'],8:['liq'],9:['can']},BATQ=/^b_/,isBat=()=>V?.k==='sc'&&BATQ.test(cid());
/* n: the stage about to start. o.fresh: the newest part fades in. o.go: which parts are buttons. o.move: lithium travels between the housings */
function batSVG(n,o={}){const f=k=>PARTS[k][4]<n,box=k=>{const[x,y,w,h,m,c]=PARTS[k],r=k==='can'?16:3,now=o.go?.includes(k)&&k!=='can';if(f(k))return`<rect class="${o.fresh&&m===n-1?'new':''}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="#15151d" stroke-width="3"/>`;return k==='liq'||now?'':`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>`};
 const T=(x,t)=>!t?'':`<text x="${x}" y="60">${rich(t)}</text>`,Li=(x,y,j)=>`<g class="${o.move?'go':''}" style="animation-delay:${-(j*.55).toFixed(2)}s"><g transform="translate(${x} ${y})"><circle r="15" fill="#d4143c" stroke="#fff" stroke-width="3"/><path d="M-7 0H7M0-7V7" stroke="#fff" stroke-width="3"/></g></g>`;
 const slots=[[410,105],[498,105],[410,160],[498,160],[410,215],[498,215]],lines=k=>{const[x,y,w]=PARTS[k];return f(k)?`<path d="M${x} 132H${x+w}M${x} 187H${x+w}" stroke="#ffffff40" stroke-width="3"/>`:''};
 return`<svg viewBox="0 0 600 300" aria-hidden="true">${['can','liq','cu','c','ox','al','sep'].map(box).join('')}${lines('c')}${lines('ox')}${T(146,f('c')?U.bc:U.bh)}${T(454,f('ox')?U.bo:U.bh)}${(o.move||n>6)?slots.map((p,j)=>Li(p[0],p[1],j)).join(''):''}</svg>`}
function paintBat(){const side=/^b_[nf]/.test(cid()),n0=side?batAt():+cid().slice(2),first=!side&&n0===4,n=first&&!V.b?3:n0,go=!side&&lastBeat()?TAPS[n0]:[];
 $('bp').innerHTML=`<div id="bb">${batSVG(n,{fresh:!side&&(first?V.b===1:!V.b),go,move:first&&!V.b||cid()==='b_full'})}${go.map((k,j)=>{let[x,y,w,h]=PARTS[k];if(k==='sep'){x-=22;w+=44}if(k==='liq'){x=236;w=128}if(w<30){x-=9;w+=18}return`<button ${j?'data-part':'id="vnext"'} class="part" style="left:${x/6}%;top:${y/3}%;width:${w/6}%;height:${h/3}%" aria-label="${U.bnext}" title="${U.bnext}"></button>`}).join('')}</div>`;
 $('bp').querySelectorAll('[data-part]').forEach(b=>b.onclick=step_)}
/* the battery button beside the globe: it appears once the player has reached the first outline, and its two housings fill in too */
const batAt=()=>Math.max(max,s),batSeen=()=>!TV&&(max>=4||s>=4);
const batIcon=n=>{const b=(x,k)=>`<rect x="${x}" y="17" width="12" height="16" rx="1.5" fill="${PARTS[k][4]<n?PARTS[k][5]:'none'}" stroke="#fff" stroke-width="2" ${PARTS[k][4]<n?'':'stroke-dasharray="3 2"'}/>`;return`<rect x="4" y="11" width="37" height="28" rx="4" fill="none" stroke="#fff" stroke-width="3" ${PARTS.can[4]<n?'':'stroke-dasharray="5 3"'}/><path d="M44.5 20V30" stroke="#fff" stroke-width="4"/>${b(8.5,'c')}${b(24.5,'ox')}`};
function batBtn(){const el=$('batt'),n=batAt();el.hidden=!batSeen();document.documentElement.classList.toggle('bat',!el.hidden);if(el.hidden)return;
 el.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${batIcon(n)}</svg>`}
/* a detour like the globe (V.side): what is made so far, with nothing to click in it */
function openBat(){open_({k:'sc',list:[batAt()>8?'b_full':'b_now'],side:1})}
/* lithium, cobalt and oxygen under a magnifying glass while they bake: mixed up at first, in layers once it has baked long enough.
   In a mixed-up column the lithium and the cobalt swap places by going round the oxygen between them, one column after another, so no two atoms ever touch. */
const MIXED=[1,3,0];
function lensAtoms(p,hot,t){const A=[],put=(l,x,y)=>{const k=A.length;A.push([l,x+Math.sin(t+k*2.3)*hot,y+Math.cos(t*1.2+k*1.7)*hot])};
 for(let c=0;c<4;c++){const x=-45+c*30,m=MIXED.indexOf(c),q=m<0?1:cl(p*MIXED.length-m),a=Math.PI*(1-q*q*(3-2*q)),dx=16*Math.sin(a),dy=16*Math.cos(a);put('Co',x+dx,-8-dy);put('Li',x-dx,-8+dy);put('O',x,-8);put('O',x,24)}return A}
function lens(){if(s!==6||i<3)return'';const p=i>3?1:cl((H?.ok||0)/HOLD),hot=i>3?0:cl((kv-300)/700)*.7;
 return`<path d="M214 240L276 226" stroke="#fff" stroke-width="3"/><g transform="translate(332 226)"><circle r="60" fill="#12267a" stroke="#fff" stroke-width="4"/><g transform="scale(.84)">${lensAtoms(p,hot,performance.now()/70).map(([l,x,y])=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="6" fill="${{O:'#7cc4f0',Co:'#8a5ae0',Li:'#d4143c'}[l]}" stroke="#15151d" stroke-width=".8"/><text y="2.5" style="font-size:7px;fill:${l==='O'?'#15151d':'#fff'};font-weight:700">${l}</text></g>`).join('')}</g></g>`}
