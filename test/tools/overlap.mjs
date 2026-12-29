/* finds things that come to rest on top of each other, on every page and in every answer animation (no browser needed):
   atoms on atoms, atoms across the edge of a box, atoms on words, words on words */
import fs from'fs';const H=fs.readFileSync('../../src/index2.html','utf8'),a=H.indexOf('<script>{\n')+10;
const pre=H.slice(a,H.indexOf('/* ---------- state ---------- */')),wa="const partsOf=ty=>MOL[ty]?(MOL[ty].p||MOL[ty]):[[ty,0,0]];const worldAt=(id,b)=>buildW(SC[id].b.map(x=>x[1]||(()=>{})),b);";
const fake={style:{},dataset:{},classList:{add(){},toggle(){},remove(){}},querySelector:()=>fake,addEventListener(){},getContext:()=>fake,getElementById:()=>fake};
const run=new Function('document','window','_','localStorage',pre+wa+`;const out=[];
const check=(name,w)=>{const K=Object.keys(w.o).filter(k=>w.o[k].a&&!w.o[k].path&&!w.o[k].fn),A=k=>partsOf(w.o[k].ty).map(p=>[w.o[k].x+p[1],w.o[k].y+p[2],EL[p[0]][1]]).filter(p=>p[1]>-20);
 for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++){let m=0;for(const p of A(K[i]))for(const q of A(K[j])){const d=Math.hypot(p[0]-q[0],p[1]-q[1]);m=Math.max(m,1-d/Math.max(p[2],q[2]))}if(m>.2)out.push(name+' '+K[i]+':'+w.o[K[i]].ty+' on '+K[j]+':'+w.o[K[j]].ty+' '+m.toFixed(2))}
 for(const q in w.z){const[x,y,W,h]=w.z[q];if(W>=1000&&h>200)continue;for(const k of K){let e=0;for(const[px,py,r]of A(k)){const s=r*.75,In=px>x&&px<x+W&&py>y&&py<y+h,dx=Math.max(x-px,0,px-x-W),dy=Math.max(y-py,0,py-y-h);const ed=In?Math.min(x>0?px-x:99,x+W<1000?x+W-px:99,y>0?py-y:99,y+h<560?y+h-py:99):Math.hypot(dx,dy);if(ed<s)e=1}if(e)out.push(name+' '+k+':'+w.o[k].ty+' across the edge of box '+q+' "'+w.z[q][5]+'"')}}
 const T=[...Object.values(w.t).map(t=>[t[0],t[1],t[2],28]),...Object.values(w.z).filter(z=>z[5]).map(z=>[z[5],z[0]+z[2]/2,z[1]+z[3]-20,24])].map(([s,x,y,z])=>[s,x-s.length*z*.25,y-z*.45,s.length*z*.5,z*.9]);
 T.forEach(([s,x,y,W,h],i)=>{for(const k of K)if(A(k).some(([px,py,r])=>Math.hypot(Math.max(x-px,0,px-x-W),Math.max(y-py,0,py-y-h))<r*.8))out.push(name+' '+k+':'+w.o[k].ty+' on the words "'+s+'"');T.slice(i+1).forEach(([s2,x2,y2,W2,h2])=>{if(x<x2+W2&&x2<x+W&&y<y2+h2&&y2<y+h)out.push(name+' words on words "'+s+'" "'+s2+'"')});if(x<0||x+W>1000)out.push(name+' words off the picture "'+s+'"')})};
for(const id in SC){if(SC[id].geo)continue;SC[id].b.forEach((x,b)=>x[1]&&check(id+'-'+b,worldAt(id,b)));if(SC[id].loop)SC[id].loop.forEach((x,b)=>check(id+'-a'+b,buildW(SC[id].loop,b)))}return out`);
const o=run(fake,{},()=>fake,{});console.log(o.length+' overlaps\n'+o.join('\n'));
