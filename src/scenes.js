/* ---------- the molecular close-ups ---------- */
const EL={Li:['#d4143c',25],O:['#7cc4f0',25],H:['#ffffff',15],C:['#59606e',21],S:['#f2d03b',28],Si:['#c8a77a',25],Al:['#c3cad4',26],Fe:['#b05a33',27],Cu:['#d98246',28],Co:['#9a6cf5',23],Na:['#ffa94d',25],P:['#ff8a3c',25],F:['#8fe388',19],N:['#5b7cfa',22],Ca:['#58c2a0',28],Au:['#ffd24a',28],Ag:['#dfe6ee',28],Se:['#e08a5a',22],Cl:['#c6e86b',22],e:['#a5ecff',15]};
const ringOf=(els,r,sq=1)=>els.map((e,i)=>[e,Math.cos(i/els.length*6.283)*r,Math.sin(i/els.length*6.283)*r*sq]);
const row=(e,n,d,z=0)=>[...Array(n).keys()].map(i=>[e,(i-(n-1)/2)*d,i%2?z:-z]);
const MOL={H2O:[['O',0,0],['H',-20,17],['H',20,17]],CO2:[['C',0,0],['O',-38,0],['O',38,0]],CO3:[['C',0,0],['O',0,-34],['O',-31,20],['O',31,20]],SO4:[['S',0,0],['O',-34,-22],['O',34,-22],['O',-26,30],['O',26,30]],SO2:[['S',0,0],['O',-34,18],['O',34,18]],O2:[['O',-18,0],['O',18,0]],H2:[['H',-12,0],['H',12,0]],OH:[['O',0,0],['H',22,14]],HF:[['F',0,0],['H',22,10]],
PF6:[['P',0,0],['F',0,-34],['F',0,34],['F',-32,-16],['F',32,-16],['F',-32,16],['F',32,16]],POF3:[['P',0,0],['O',0,-38],['F',-36,8],['F',36,8],['F',0,38]],AlOH4:[['Al',0,0],['O',-36,-20],['O',36,-20],['O',-28,30],['O',28,30]],sol:[['C',0,0],['O',0,-32],['O',-28,16],['O',28,16],['C',-18,44],['C',18,44]],
cage:{p:ringOf(['Si','O','Al','O','Si','O','Al','O'],82),loop:1},tight:{p:ringOf(['Si','O','Al','O','Si','O','Al','O'],58),loop:1},
sheet:{p:row('C',13,46,11),chain:1},short:{p:row('C',6,46,11),chain:1},CoO:{p:[].concat(...[0,1,2,3,4,5,6].map(i=>[['O',(i-3)*84-21,-34],['Co',(i-3)*84,0],['O',(i-3)*84+21,34]])),chain:1},CoO3:{p:[].concat(...[0,1,2,3,4,5,6].map(i=>[['O',(i-3)*84-21,-34],['Co',(i-3)*84,0,'3+'],['O',(i-3)*84+21,34]])),chain:1},worm:{p:row('C',11,40,26),chain:1},fworm:{p:[].concat(...[0,1,2,3,4,5,6].map(i=>[['C',(i-3)*74,0],['F',(i-3)*74,-34]])),chain:1},heme:{p:[['Fe',0,0,'2+'],['N',0,-102],['C',-56,-148],['C',-36,-212],['C',36,-212],['C',56,-148],['C',123,-123],['N',102,0],['C',148,-56],['C',212,-36],['C',212,36],['C',148,56],['C',123,123],['N',0,102],['C',56,148],['C',36,212],['C',-36,212],['C',-56,148],['C',-123,123],['N',-102,0],['C',-148,56],['C',-212,36],['C',-212,-36],['C',-148,-56],['C',-123,-123]],bonds:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,1],[5,6],[6,8],[0,7],[7,8],[8,9],[9,10],[10,11],[11,7],[11,12],[12,14],[0,13],[13,14],[14,15],[15,16],[16,17],[17,13],[17,18],[18,20],[0,19],[19,20],[20,21],[21,22],[22,23],[23,19],[23,24],[24,2]]},clawd:{p:[['C',0,-46],['C',-46,-24],['N',-44,22],['C',46,-24],['O',44,22]],bonds:[[0,1],[1,2],[0,3],[3,4]]},claw:{p:[['C',0,46],['C',-46,24],['N',-44,-22],['C',46,24],['O',44,-22]],bonds:[[0,1],[1,2],[0,3],[3,4]]},slag:[['Si',0,0],['O',-32,-18],['O',32,-18],['O',0,34]]};
const seqN=n=>[...Array(n).keys()];
MOL.Ag2Se=[['Se',0,0],['Ag',-40,-18],['Ag',40,-18]];
/* one molecule of the liquid, big enough to see its links: a ring, and the same ring with one link snapped */
{const p=[['C',0,0],['O',0,-128],['O',-112,64],['O',112,64],['C',-72,176],['C',72,176]];MOL.ring={p,bonds:[[0,1],[0,2],[0,3],[2,4],[3,5],[4,5]]};MOL.ringopen={p:p.map((q,i)=>i===4?['C',190,205]:q),bonds:[[0,1],[0,2],[0,3],[3,5],[4,5]]}}
/* the same layer when the middle cobalt has given up one more electron */
MOL.CoO4={...MOL.CoO3,p:MOL.CoO3.p.map(q=>q[0]==='Co'&&q[1]===0?['Co',0,0,'4+']:q)};
/* crumpled scraps of carbon: each bond 50 long, bent by these angles, centred */
[['bent0',[-60,0,60,0,60,120]],['bent1',[60,0,-60,0,-60,-120]],['bent2',[0,60,120,60,120,180]]].forEach(([k,A])=>{let x=0,y=0;const P=[[0,0],...A.map(a=>[x+=50*Math.cos(a*Math.PI/180),y+=50*Math.sin(a*Math.PI/180)])],c=i=>P.reduce((s,q)=>s+q[i],0)/P.length;MOL[k]={p:P.map(q=>['C',q[0]-c(0),q[1]-c(1)]),chain:1}});
/* three long molecules C6H14 snap into nine CH4 and three C3H2, which join up as C9H6: no atom gets lost */
MOL.CH4={p:[['C',0,0],['H',0,-44],['H',-44,0],['H',44,0],['H',0,44]]};
[['scrap',[30,-30],[0,2]],['coke9',[-60,0,60,0,-60,0,60,120],[0,2,3,5,6,8]]].forEach(([k,A,hs])=>{let x=0,y=0;const R=a=>a*Math.PI/180,P=[[0,0],...A.map(a=>[x+=50*Math.cos(R(a)),y+=50*Math.sin(R(a))])],n=P.length,c=i=>P.reduce((s,q)=>s+q[i],0)/n;
 const H=hs.map(i=>{let u=0,v=0;[P[i-1],P[i+1]].forEach(q=>{if(q){u-=q[0]-P[i][0];v-=q[1]-P[i][1]}});const l=Math.hypot(u,v)||1;return['H',P[i][0]+u/l*44-c(0),P[i][1]+v/l*44-c(1)]});
 MOL[k]={p:[...P.map(q=>['C',q[0]-c(0),q[1]-c(1)]),...H],bonds:[...P.slice(1).map((_,i)=>[i,i+1]),...hs.map((i,j)=>[i,n+j])]}});
/* a piece of oil: carbons in a row, two hydrogens on each and one at either end */
/* a flat net of atoms, each joined to its neighbours: aluminium with lithium's electrons, and diamond */
[['alnet','Al'],['cnet','C']].forEach(([k,e])=>{const B=[];seqN(12).forEach(i=>{if(i%4<3)B.push([i,i+1]);if(i<8)B.push([i,i+4])});MOL[k]={p:seqN(12).map(i=>[e,(i%4-1.5)*84,((i/4|0)-1)*84]),bonds:B}});
[['hchain',6],['hshort',3]].forEach(([k,n])=>{const x=i=>(i-(n-1)/2)*62;MOL[k]={p:[...seqN(n).map(i=>['C',x(i),0]),...seqN(n).map(i=>['H',x(i),-46]),...seqN(n).map(i=>['H',x(i),46]),['H',x(0)-46,0],['H',x(n-1)+46,0]],bonds:[...seqN(n-1).map(i=>[i,i+1]),...seqN(n).flatMap(i=>[[i,n+i],[i,2*n+i]]),[0,3*n],[n-1,3*n+1]]}});
const LAB={};class World{constructor(){this.o={};this.z={};this.t={};this.r={}}
 add(id,ty,x,y,ch,from){this.o[id]={ty,x,y,ch:ch||'',j:1.5,from,a:1,bt:this.beat};return this}
 mv(o){if(o.bt===this.beat&&!o.from)o.from=[o.x,o.y];o.path=null}
 sel(p){return p.endsWith('*')?Object.keys(this.o).filter(k=>k.startsWith(p.slice(0,-1))):[p]}
 each(p,f){this.sel(p).forEach((k,i)=>this.o[k]&&f(this.o[k],i));return this}
 to(p,x,y,dx=0,dy=0){return this.each(p,(o,i)=>{this.mv(o);o.x=x+i*dx;o.y=y+i*dy})}
 by(p,dx,dy){return this.each(p,o=>{this.mv(o);o.x+=dx;o.y+=dy})}
 jig(p,j){return this.each(p,o=>o.j=j)}ch(p,c){return this.each(p,o=>o.ch=c)}gone(p){return this.each(p,o=>o.a=0)}
 run(p,pts,d){return this.each(p,(o,i)=>{o.path=pts;o.d=d;o.ph=i/this.sel(p).length})}
 turn(id,list){const q=this.o[id];list.forEach(l=>this.add(l[0],l[1],l[2],l[3],l[4],[q.x,q.y]));q.a=0;return this}
 zone(k,x,y,w,h,c,l){this.z[k]=[x,y,w,h,c,LAB[l]??l];return this}noz(k){delete this.z[k];return this}
 txt(k,s,x,y){this.t[k]=[LAB[s]??s,x,y];return this}not(k){delete this.t[k];return this}
/* move there by way of the points p, to go around something */
 via(k,p,x,y){const o=this.o[k];o.way=p;o.wb=this.beat;return this.to(k,x,y)}
 /* f(seconds) gives the place; cable: hangs from the top of the picture */
 fly(k,f,cable){const o=this.o[k];o.fn=f;o.cable=cable;this.tm=1;return this}
 /* water turns its oxygen end towards the object id */
 face(p,id){return this.each(p,o=>o.face=id)}
 /* coloured light falls from y0 to y1 and stops there, one colour every T seconds */
 rays(x,y0,y1,T){this.light={P:[[x,y0],[x,y1]],T,k:2};this.tm=1;return this}
 /* sunlight, always coming in along these lines */
 shines(...L){this.sun=L;this.tm=1;return this}
 /* light that comes in and bounces off again: P is its path */
 shine(P,T){this.light={P,T,k:1};this.tm=1;return this}
 /* electron clouds: x, y where each starts, how far it reaches in x and y, colour */
 clouds(...L){this.cl=L;return this}
 /* metal drums that turn: x, y, r, T seconds a turn (minus: the other way); h thickness of the copper on it when it leaves the liquid; peel: the foil is pulled off */
 drums(...L){this.dr=L;this.tm=1;return this}
 arr(k,...p){this.r[k]=p;return this}noarr(k){delete this.r[k];return this}
 grid(p,ty,x,y,nx,ny,dx,dy,ch){for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)this.add(p+(j*nx+i),ty,x+i*dx,y+j*dy,ch);return this}
 water(p,pts){pts.forEach((q,i)=>this.add(p+i,'H2O',q[0],q[1]));return this}}
/* an electron waits at the first cobalt, light arrives (rays, same period of 2 s), and it hops across */
const HOP=t=>{const u=(t%2)/2,q=Math.min(1,Math.max(0,(u-.5)/.32));return[330+270*q,285-90*Math.sin(q*3.1416)]};
/* the i-th of three electrons that rush from one side to the other, vanish there, and start again at the first side */
const RUSH=i=>t=>{const u=(t/1.5+i/3)%1;return u<.8?[270+590*u/.8,252]:[-100,-100]};
const around=(x,y,r,n,s=0)=>seqN(n).map(i=>[x+Math.cos(i/n*6.283+s)*r,y+Math.sin(i/n*6.283+s)*r]);
const cellBase=w=>w.zone('g',60,70,250,420,'#3b4150','graphite').zone('o',690,70,250,420,'#4b4270','metal oxide').zone('s',488,70,24,420,'#ffffff','');
const metal=(w,ty,n=5)=>w.grid('m',ty,190,170,8,3,90,100).each('m*',o=>o.j=.8)&&seqN(n).forEach(i=>w.add('e'+i,'e',240+i*130,220+(i%2)*100,'−'));
/* key: stage:step -> list of scenes. id, question, answer, where else it applies, memory line, beats */
/* falls from (x,y) to (X,Y) after t0 seconds */
const FALL=(x,y,X,Y,t0)=>t=>{const u=Math.min(1,Math.max(0,(t-t0)/1.1));return[x+(X-x)*Math.min(1,u*1.6),y+(Y-y)*u*u]};
/* n electrons going round at distance r; n outer electrons standing on the right, below, above and left */
const PAIR=(w,k,x,y,n,r)=>seqN(n).forEach(i=>w.add(k+i,'e',x+r,y,'−').fly(k+i,t=>{const a=t*.9+i*6.283/n;return[x+r*Math.cos(a),y+r*Math.sin(a)]}));
const OUT=(w,k,x,y,n)=>{[[65,0],[0,-65],[0,65],[-65,0]].slice(0,n).forEach(([a,b],i)=>w.add(k+i,'e',x+a,y+b,'−'));return w};
/* a bar standing on y=450, h high */
const BAR=(w,k,x,h,c,l)=>w.zone(k,x-65,450-h,130,h,c,l);
/* six neighbours around a metal at x: four in a flat square seen from the side, one above, one below. CLOUD: the electron clouds that point at them */
/* n electrons in a ring of m seats */
const RING=(w,k,x,y,r,n,m=n,s=0)=>{around(x,y,r,m,s).slice(0,n).forEach((q,i)=>w.add(k+i,'e',q[0],q[1],'−'));return w};
const ringTo=(w,k,x,y,r,m,s=0)=>{around(x,y,r,m,s).forEach((q,i)=>w.to(k+i,q[0],q[1]));return w};
const SIX=(x,a,b,v)=>[[x-a,265-b],[x+a,265-b],[x-a,265+b],[x+a,265+b],[x,265-v],[x,265+v]];
const CLOUD=(x,a,b)=>[[x,265,0,-100,'#ffd43b'],[x,265,0,100,'#ffd43b'],...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([p,q])=>[x,265,p*a*.8,q*b*.8,'#5fd9c4'])];
/* copper ions around the drum (centre 420,230, radius 170, one turn in 12 s). Each drifts to the drum, lands at angle DA(i), and rides along on it until it is out of the liquid */
const DROP=[[130,330],[120,480],[290,490],[560,490],[720,330],[740,480]],DA=i=>2.1,DU=(i,t)=>(t+i*8/6)%8;
const TODRUM=(i,t)=>{const u=DU(i,t),k=350-158*Math.min(1,u/3),a=DA(i);return[420+k*Math.cos(a),230+k*Math.sin(a),u<3?Math.min(1,u*2):0]};
const RIDE=(i,t)=>{const u=DU(i,t)-3,a=DA(i)-Math.max(0,u)*.5236;return[420+192*Math.cos(a),230+192*Math.sin(a),u<0?0:cl01(a*4)]};
const cl01=x=>Math.min(1,Math.max(0,x));
const D={
'0:li':[['spod',tx('spod-q'),tx('spod-a'),tx('spod-2'),tx('spod-3'),[
 [tx('spod-0'),w=>w.add('c0','tight',330,280).add('c1','tight',500,280).add('c2','tight',670,280)],
 [tx('spod-1'),w=>w.add('l0','Li',330,280,'+').add('l1','Li',500,280,'+').add('l2','Li',670,280,'+')]]]],
'0:co':[['hete',tx('hete-q'),tx('hete-a'),tx('hete-3'),tx('hete-4'),[
 [tx('hete-0'),w=>w.add('r0','CoO',500,220).add('r1','CoO',500,370).grid('h','H',290,295,6,1,84,0)],
 [tx('hete-1'),w=>w.txt('a','cobalt: 3 plus',500,130).each('r*',o=>o.ty='CoO3')],
 [tx('hete-2'),w=>w.add('u0','Cu',416,220,'2+').add('u1','Cu',584,370,'2+')]]]],
'0:c':[['crude',tx('crude-q'),tx('crude-a'),'','',[
 [tx('crude-0'),w=>w.add('a','hchain',300,120).add('b','hchain',660,280).add('c','hchain',340,440).jig('*',4)],
 [tx('crude-1'),w=>w.jig('*',2)],
 [tx('crude-2'),w=>w]]]],
'0:cu':[['chal',tx('chal-q'),tx('chal-a'),tx('chal-2'),tx('chal-3'),[
 [tx('chal-0'),w=>seqN(3).forEach(j=>seqN(7).forEach(i=>w.add('a'+j+i,(i+j)%2?'S':(i+2*j)%4<2?'Cu':'Fe',230+i*90,170+j*110)))],
 [tx('chal-1'),w=>w.txt('a','sulfur: slightly negatively charged',500,485).txt('b','metals: slightly positively charged',500,525)]]]],
'0:al':[['baux',tx('baux-q'),tx('baux-a'),tx('baux-3'),tx('baux-4'),[
 [tx('baux-0'),w=>w.add('a','Al',500,280,'3+')],
 [tx('baux-1'),w=>around(500,280,78,6).forEach((q,i)=>w.add('o'+i,'OH',q[0],q[1],'−',around(500,280,330,6)[i]))],
 [tx('baux-2'),w=>w.add('f0','Fe',180,200).add('f1','Fe',820,360).add('p0','O',228,210).add('p1','O',772,350)]]]],
'1:ore':[['crush',tx('crush-q'),tx('crush-a'),tx('crush-3'),'',[
 [tx('crush-0'),w=>w.grid('a','Si',350,130,6,5,62,62).each('a*',o=>o.j=.5)],
 [tx('crush-1'),w=>w.each('a*',(o,i)=>{o.x+=(i%6<3?-150:150);o.y+=(i<15?-25:25)})],
 [tx('crush-2'),w=>seqN(8).forEach(i=>w.add('h'+i,'H',400+(i%4)*66,i<4?200:350,'+',[500,20]))]]]],
'1:k':[['roast',tx('roast-q'),tx('roast-a'),tx('roast-3'),tx('roast-4'),[
 [tx('roast-0'),w=>w.add('c0','tight',330,280).add('c1','tight',500,280).add('c2','tight',670,280).add('l0','Li',330,280,'+').add('l1','Li',500,280,'+').add('l2','Li',670,280,'+')],
 [tx('roast-1'),w=>w.jig('*',9)],
 [tx('roast-2'),w=>{w.jig('*',2.5);[0,1,2].forEach(i=>{w.add('d'+i,'cage',250+i*250,280,'',[330+i*170,280]);w.gone('c'+i);w.to('l'+i,250+i*250,280)});w.arr('a',160,470,840,470)}]]]],
'1:acid':[['trade',tx('trade-q'),tx('trade-a'),tx('trade-3'),tx('trade-4'),[
 [tx('trade-0'),w=>w.add('c0','cage',330,280).add('c1','cage',670,280).add('l0','Li',330,280,'+').add('l1','Li',670,280,'+').add('h0','H',120,110,'+').add('h1','H',880,110,'+').add('s0','SO4',120,450,'2−')],
 [tx('trade-1'),w=>w.to('h0',330,226).to('h1',670,226)],
 [tx('trade-2'),w=>w.to('l0',70,400).to('l1',185,505)]]]],
'1:water':[['swim',tx('swim-q'),tx('swim-a'),tx('swim-4'),tx('swim-5'),[
 [tx('swim-0'),w=>w.add('w','H2O',500,240).txt('a','slightly negatively charged',500,190).txt('b','slightly positively charged',500,310)],
 [tx('swim-1'),w=>{w.not('a').not('b').gone('w').add('l','Li',420,280,'+').add('s','SO4',520,290,'2−');[2.3,3.3,4.3,1.35,5.25].forEach((a,i)=>w.add('v'+i,'H2O',420+Math.cos(a)*88,280+Math.sin(a)*88,'',[420+Math.cos(a)*300,280+Math.sin(a)*300]));w.face('v*','l')}],
 [tx('swim-2'),w=>{w.by('v*',-190,0).to('l',230,280).to('s',700,280)}],
 [tx('swim-3'),w=>w.gone('*').add('k0','cage',420,280).add('k1','cage',600,280).water('x',[[250,180],[250,380],[780,180],[780,380]])]]]],
'1:soda':[['snow',tx('snow-q'),tx('snow-a'),tx('snow-3'),tx('snow-4'),[
 [tx('snow-0'),w=>w.add('l0','Li',200,180,'+').add('l1','Li',300,400,'+').add('s','SO4',180,300,'2−').add('n0','Na',760,160,'+').add('n1','Na',840,400,'+').add('c','CO3',760,290,'2−')],
 [tx('snow-1'),w=>w.to('n0',250,130).to('n1',120,430).to('c',560,280).to('l0',470,200).to('l1',470,370)],
 [tx('snow-2'),w=>w.to('c',560,440).via('l0',[[650,190]],620,440).to('l1',500,440).add('d','CO3',740,450,'2−').add('l2','Li',680,450,'+').add('l3','Li',800,450,'+').zone('z',400,500,500,40,'#ffffff','lithium carbonate')]]]],
'2:ore':[['tight3',tx('tight3-q'),tx('tight3-a'),tx('tight3-2'),tx('tight3-3'),[
 [tx('tight3-0'),w=>{w.add('a','Co',280,280,'2+');around(280,280,92,4,.8).forEach((q,i)=>w.add('p'+i,'O',q[0],q[1],'−'))}],
 [tx('tight3-1'),w=>{w.add('b','Co',700,280,'3+');around(700,280,62,6).forEach((q,i)=>w.add('q'+i,'O',q[0],q[1],'−'))}]]]],
'2:acid':[['gift',tx('gift-q'),tx('gift-a'),tx('gift-4'),tx('gift-5'),[
 [tx('gift-0'),w=>{w.add('b','Co',400,280,'3+');around(400,280,64,6).forEach((q,i)=>w.add('q'+i,'O',q[0],q[1],'−'));w.add('s','SO2',760,270).add('e','e',700,240,'−');[[560,470],[430,510],[270,500],[130,440],[80,310],[90,180],[170,70],[310,60],[450,50],[590,80],[620,390],[230,390]].forEach((q,i)=>w.add('h'+i,'H',q[0],q[1],'+'))}],
 [tx('gift-1'),w=>w.to('e',400,280).ch('b','2+')],
 [tx('gift-2'),w=>{around(400,280,122,12,.785).forEach((q,i)=>w.to('h'+i,q[0],q[1]));w.gone('h*').gone('e').each('q*',(o,i)=>{const q=around(400,280,170,6)[i];o.x=q[0];o.y=q[1];o.ty='H2O';o.ch=''})}],
 [tx('gift-3'),w=>w.to('b',650,425).gone('s').add('t','SO4',800,280,'2−',[760,270])]]]],
'2:oil':[['claw',tx('claw-q'),tx('claw-a'),tx('claw-4'),tx('claw-5'),[
 [tx('claw-0'),w=>w.zone('w',0,300,1000,260,'#7c3d6b','water').zone('o',0,0,1000,300,'#8a5a22','oil').add('u','Cu',330,430,'2+').add('c','Co',680,430,'2+')],
 [tx('claw-1'),w=>w.add('k0','clawd',250,130).add('k1','claw',420,130)],
 [tx('claw-2'),w=>w.to('k0',330,252).via('k1',[[520,240],[520,400]],330,348).to('u',330,300)],
 [tx('claw-3'),w=>w.to('k0',330,92).to('k1',330,188).to('u',330,140)]]],
 ['shape',tx('shape-q'),tx('shape-a'),'','',[
 [tx('shape-0'),w=>{[['c','Co',250],['u','Cu',750]].forEach(([k,e,x])=>{w.add(k,e,x,265,'2+');SIX(x,125,52,150).forEach((q,i)=>w.add(k+'w'+i,'H2O',q[0],q[1]));w.face(k+'w*',k)});w.clouds(...CLOUD(250,125,52),...CLOUD(750,125,52))}],
 [tx('shape-1'),w=>w.add('e0','e',250,195,'−').add('e1','e',314,292,'−').txt('t0','the same push every way',250,525)],
 [tx('shape-2'),w=>{SIX(750,94,42,205).forEach((q,i)=>w.to('uw'+i,q[0],q[1]));w.add('e2','e',750,195,'−').add('e3','e',750,335,'−').add('e4','e',805,290,'−').clouds(...CLOUD(250,125,52),...CLOUD(750,94,42)).txt('t1','pushed away above and below',750,525)}],
 [tx('shape-3'),w=>w.gone('uw*').gone('e2').gone('e3').gone('e4').clouds(...CLOUD(250,125,52)).not('t0').not('t1').add('k0','clawd',750,217,'',[750,40]).add('k1','claw',750,313,'',[750,500]).txt('t2','six neighbours',250,525).txt('t3','four, in a flat square',750,525)]]],
['ring',tx('ring-q'),tx('ring-a'),'','',[
 [tx('ring-0'),w=>{w.add('c','Co',500,265,'2+');SIX(500,125,52,150).forEach((q,i)=>w.add('w'+i,'H2O',q[0],q[1]));w.face('w*','c').clouds(...CLOUD(500,125,52).slice(0,2),[500,265,66,27,'#ffd43b',1]).txt('t','the ring',650,265)}],
 [tx('ring-1'),w=>w.not('t').add('e','e',500,195,'−').txt('a','strong push',665,115).txt('b','a quarter as strong',830,265)],
 [tx('ring-2'),w=>{w.gone('*').not('a').not('b').clouds();BAR(w,'p',250,300,'#ffd43b','');w.zone('q',685,375,130,75,'#ffd43b','').zone('r',685,150,130,225,'#5fd9c4','').txt('t0','above and below',250,490).txt('t1','the four around',750,490).txt('t2','up and down cloud',250,125).txt('t3','square cloud, plus the ring',750,125)}]]]],
'2:soda':[['pinkfall',tx('pinkfall-q'),tx('pinkfall-a'),tx('pinkfall-2'),tx('pinkfall-3'),[
 [tx('pinkfall-0'),w=>w.add('a','Co',260,200,'2+').add('b','Co',300,380,'2+').add('c','CO3',740,200,'2−').add('d','CO3',740,380,'2−').water('w',[[180,290],[380,120],[400,300]]).add('n0','Na',870,110,'+').add('n1','Na',900,290,'+').add('n2','Na',870,480,'+').add('n3','Na',620,80,'+')],
 [tx('pinkfall-1'),w=>w.to('w2',500,80).to('a',420,430).via('c',[[600,200],[490,250]],490,430).to('b',580,430).to('d',650,430)]]]],
'2:k':[['breathe',tx('breathe-q'),tx('breathe-a'),tx('breathe-4'),'',[
 [tx('breathe-0'),w=>w.add('a','Co',330,330,'2+').add('b','Co',600,330,'2+').add('c','CO3',420,330).add('d','CO3',690,330).jig('*',6)],
 [tx('breathe-1'),w=>w.turn('c',[['g0','CO2',420,60],['o0','O',395,330]]).turn('d',[['g1','CO2',690,60],['o1','O',665,330]])],
 [tx('breathe-2'),w=>w.gone('g*').add('x','O2',500,320,'',[500,20]).ch('b','3+')],
 [tx('breathe-3'),w=>w.gone('x').add('e','e',330,285,'−').fly('e',HOP).rays(330,20,262,2)]]]],
'3:ore':[['hold',tx('hold-q'),tx('hold-a'),tx('hold-2'),'',[
 [tx('hold-0'),w=>['Cu','S','Fe','S','Cu','S','Fe','S'].forEach((e,i)=>w.add('a'+i,e,220+i*80,290,{Cu:'+',Fe:'3+',S:'2−'}[e]))],
 [tx('hold-1'),w=>w.add('o0','O2',300,90).add('o1','O2',500,90).add('o2','O2',700,90)]]]],
'3:sand':[['smelt',tx('smelt-q'),tx('smelt-a'),tx('smelt-4'),'',[
 [tx('smelt-0'),w=>w.add('s0','S',300,300).add('u','Cu',230,300).add('f','Fe',390,300).add('v','Cu',480,300).add('s1','S',630,300).add('g','Fe',720,300).add('o0','O2',300,90).add('o1','O2',630,90).add('o2','O2',500,60).jig('*',5)],
 [tx('smelt-1'),w=>w.gone('s*').gone('o0').gone('o1').add('g0','SO2',300,70,'',[300,300]).add('g1','SO2',630,70,'',[630,300])],
 [tx('smelt-2'),w=>w.gone('g0').gone('g1').gone('o2').zone('z',520,150,440,180,'#6b4a35','slag, light, floats').add('q0','slag',600,220).add('q1','slag',790,220).via('f',[[420,110],[695,110]],695,220).via('g',[[885,350]],885,220).to('v',430,300)],
 [tx('smelt-3'),w=>w.to('u',400,430).to('v',470,430).add('x0','Cu',540,430).add('x1','Cu',610,430).jig('*',3)]]]],
'3:bolt':[['plate',tx('plate-q'),tx('plate-a'),tx('plate-4'),'',[
 [tx('plate-0'),w=>w.zone('l',60,80,122,400,'#8a5230','dirty').zone('r',830,80,90,400,'#e0915a','pure').grid('c','Cu',150,120,1,4,0,90).add('i','Fe',92,390).add('y','S',92,210).add('ag','Ag',92,120).add('au','Au',92,300)],
 [tx('plate-1'),w=>w.ch('c1','2+').ch('c2','2+').to('c1',330,220).to('c2',380,340).add('e0','e',170,50,'−').add('e1','e',300,30,'−').run('e*',[[125,80],[125,28],[875,28],[875,80]],3)],
 [tx('plate-2'),w=>w.to('c1',805,230).to('c2',805,330).ch('c1','').ch('c2','')],
 [tx('plate-3'),w=>{w.by('y',20,0).zone('l',60,80,20,400,'#8a5230','').ch('c0','2+').ch('c3','2+').to('c0',680,130).to('c3',680,430).to('i',500,300).ch('i','2+').fly('au',FALL(92,300,250,520,1)).fly('ag',FALL(92,120,330,520,1.4))}]]],
 ['sludge',tx('sludge-q'),tx('sludge-a'),'','',[
 [tx('sludge-0'),w=>{w.zone('l',110,70,370,310,'#8a5230','').grid('m','Cu',150,115,5,4,72,72);[['m7','Au'],['m16','Ag']].forEach(([k,e])=>{w.o[k].ty=e})}],
 [tx('sludge-1'),w=>{w.noz('l');seqN(20).filter(i=>i!==7&&i!==16).forEach((i,n)=>w.to('m'+i,560+(n%6)*72,100+(n/6|0)*105).ch('m'+i,'2+'))}],
 [tx('sludge-2'),w=>w.fly('m7',FALL(294,187,294,505,.5)).fly('m16',FALL(222,331,222,505,.9))],
 [tx('sludge-3'),w=>w.add('g0','Au',366,505,'',[366,-40]).add('g1','Ag',438,505,'',[438,-40]).add('g2','Ag',150,505,'',[150,-40]).add('g3','Au',258,450,'',[258,-40]).add('g4','Ag',330,450,'',[330,-40]).txt('t0','anode slime',294,390)]]],
 ['silver',tx('silver-q'),tx('silver-a'),'','',[
 [tx('silver-0'),w=>{w.zone('l',110,70,226,310,'#8a5230','').grid('m','Cu',150,115,3,4,72,72);w.o.m4.ty='Ag';w.add('c0','Cu',620,130,'2+',[222,115]).add('c1','Cu',830,250,'2+',[294,331]).add('g','Ag',520,300,'+',[294,187]).add('h','Ag',760,410,'+',[294,259])}],
 [tx('silver-1'),w=>w.noz('l').gone('m*').add('s','Se',640,330,'',[180,330]).to('g',600,312).to('h',680,312).ch('g','').ch('h','').txt('t','a solid grain',640,400)],
 [tx('silver-2'),w=>w.gone('g').gone('h').gone('s').not('t').add('k','Ag2Se',640,500,'',[640,330]).add('u','Au',360,505).add('v','Au',420,505)]]],
 ['tug',tx('tug-q'),tx('tug-a'),'','',[
 [tx('tug-0'),w=>[['Fe','26 protons'],['Cu','29 protons'],['Ag','47 protons'],['Au','79 protons']].forEach(([e,l],i)=>{const x=130+i*247;w.add('a'+i,e,x,250);PAIR(w,'e'+i,x,250,e==='Fe'?2:1,78);w.txt('t'+i,l,x,400)})],
 [tx('tug-1'),w=>{w.gone('*');seqN(4).forEach(i=>w.not('t'+i));BAR(w,'p',300,258,'#b05a33','iron');BAR(w,'q',700,300,'#d98246','copper');w.add('b0','Fe',300,150).add('b1','Cu',700,108).txt('u','energy to pull two electrons off',500,525)}],
 [tx('tug-2'),w=>{w.noz('p').noz('q').not('u').gone('*').add('d0','Cu',260,270,'2+').add('d1','Ag',740,270,'+').water('h',around(260,270,78,4,.785)).water('k',around(740,270,122,4,.785)).face('h*','d0').face('k*','d1').txt('v0','small, 2 plus: held tightly',260,470).txt('v1','big, 1 plus: held loosely',740,470)}],
 [tx('tug-3'),w=>{w.gone('*').not('v0').not('v1');BAR(w,'p',250,251,'#d98246','copper');BAR(w,'q',500,246,'#9aa3b5','silver');BAR(w,'r',750,300,'#b8860b','gold');w.add('f0','Cu',250,157).add('f1','Ag',500,162).add('f2','Au',750,108).txt('u','energy to pull the first electron off',500,525)}]]]],
'3:k':[['f_drum',tx('f_drum-q'),tx('f_drum-a'),'','',[
 [tx('f_drum-0'),w=>w.zone('w',-900,230,2800,330,'#2b7fb5','').drums({x:420,y:230,r:170,T:12})],
 [tx('f_drum-1'),w=>{seqN(10).forEach(i=>w.add('e'+i,'e',560,230,'−').fly('e'+i,t=>{const a=i*.628-t*.5236;return[420+138*Math.cos(a),230+138*Math.sin(a)]}));DROP.forEach((q,i)=>w.add('c'+i,'Cu',q[0],q[1],'2+'))}],
 [tx('f_drum-2'),w=>DROP.forEach((q,i)=>{if(i!==1&&i!==2)w.add('d'+i,'Cu',q[0],q[1],'2+',[...q]);w.fly('c'+i,t=>TODRUM(i,t)).add('r'+i,'Cu',420,430).fly('r'+i,t=>RIDE(i,t))})],
 [tx('f_drum-3'),w=>w.gone('r*').gone('e*').drums({x:420,y:230,r:170,T:12,h:30,peel:1})],
 [tx('f_drum-4'),w=>w.gone('c*').gone('d*').drums({x:240,y:230,r:125,T:5,h:9,peel:1},{x:690,y:230,r:125,T:15,h:34,peel:1}).txt('t0','fast: thin foil',240,480).txt('t1','slow: thick foil',690,480)]]]],
/* not in a workshop's questions: shown as a fun fact after the drum */
'fact:slide':[['slide',tx('slide-q'),tx('slide-a'),tx('slide-3'),'',[
 [tx('slide-0'),w=>{metal(w,'Cu');seqN(5).forEach(i=>w.run('e'+i,[[200+i*60,220],[760,320],[300,220],[200+i*60,220]],7+i))}],
 [tx('slide-1'),w=>w.each('m*',(o,i)=>{o.x+=[-60,0,60][i/8|0]})],
 [tx('slide-2'),w=>w.each('m*',(o,i)=>{o.x=70+i*37;o.y=i%2?300:262}).txt('a','flatter and longer, still one piece',500,400)]]]],
'4:ore':[['mixed',tx('mixed-q'),tx('mixed-a'),tx('mixed-2'),'',[
 [tx('mixed-0'),w=>{w.add('a','Al',300,280,'3+').add('f','Fe',700,280,'3+');around(300,280,66,6).forEach((q,i)=>w.add('p'+i,'O',q[0],q[1]));around(700,280,72,6).forEach((q,i)=>w.add('q'+i,'O',q[0],q[1]))}],
 [tx('mixed-1'),w=>w.jig('*',7)]]]],
'4:lye':[['lye',tx('lye-q'),tx('lye-a'),tx('lye-4'),'',[
 [tx('lye-0'),w=>{w.add('a','Al',300,280,'3+').add('f','Fe',720,280,'3+');around(300,280,74,3,.5).forEach((q,i)=>w.add('p'+i,'OH',q[0],q[1]));around(720,280,72,6).forEach((q,i)=>w.add('q'+i,'O',q[0],q[1]));w.add('h0','OH',120,90,'−').add('h1','OH',540,90,'−')}],
 [tx('lye-1'),w=>w.gone('p*').gone('a').gone('h0').add('k','AlOH4',300,280,'−',[300,280])],
 [tx('lye-2'),w=>{around(300,280,120,5).forEach((q,i)=>w.add('w'+i,'H2O',q[0],q[1],'',around(300,280,330,5)[i]))}],
 [tx('lye-3'),w=>w.to('h1',560,430).by('f',0,150).by('q*',0,150).txt('t','red mud',720,540)]]]],
'4:cryo':[['cryo',tx('cryo-q'),tx('cryo-a'),tx('cryo-3'),'',[
 [tx('cryo-0'),w=>seqN(3).forEach(j=>seqN(6).forEach(i=>w.add('a'+j+i,(i+j)%2?'O':'Al',120+i*62,200+j*66,(i+j)%2?'2−':'3+')))],
 [tx('cryo-1'),w=>{[[570,110],[720,60],[850,130],[900,250]].forEach((q,i)=>w.add('n'+i,'Na',q[0],q[1],'+'));[[870,350],[820,480],[650,500],[540,470],[610,240],[760,260]].forEach((q,i)=>w.add('f'+i,'F',q[0],q[1],'−'))}],
 [tx('cryo-2'),w=>{w.to('a05',680,150).to('a15',680,400);around(680,150,64,4,.785).forEach((q,i)=>w.to('n'+[3,0,1,2][i],q[0],q[1]));around(680,400,62,6).forEach((q,i)=>w.to('f'+i,q[0],q[1]));w.jig('*',3)}]]]],
'4:bolt':[['hall',tx('hall-q'),tx('hall-a'),tx('hall-4'),'',[
 [tx('hall-0'),w=>w.zone('n',60,470,880,60,'#5b6472','negatively charged plate, crowded with electrons').zone('c',300,20,400,60,'#33363f','carbon block, positively charged').add('a','Al',350,280,'3+').add('o0','O',560,250,'2−').add('o1','O',650,320,'2−').grid('e','e',310,455,3,1,40,0,'−')],
 [tx('hall-1'),w=>w.to('a',350,420).to('e0',330,410).to('e1',350,440).to('e2',372,410)],
 [tx('hall-2'),w=>w.gone('e*').ch('a','').to('a',350,450).add('a1','Al',420,450).add('a2','Al',490,450)],
 [tx('hall-3'),w=>w.gone('o0').gone('o1').add('g','CO2',600,130,'',[600,280]).arr('u',720,150,720,40)]]]],
'4:k':[['skinal',tx('skinal-q'),tx('skinal-a'),tx('skinal-3'),tx('skinal-4'),[
 [tx('skinal-0'),w=>w.grid('m','Al',220,300,8,3,80,72).add('o0','O2',300,80).add('o1','O2',500,60).add('o2','O2',700,80)],
 [tx('skinal-1'),w=>{w.gone('o*');seqN(8).forEach(i=>w.add('p'+i,'O',255+i*80,250,'',[300+i*50,80]))}],
 [tx('skinal-2'),w=>w.add('x0','O2',380,150,'',[380,20]).add('x1','O2',620,150,'',[620,20]).txt('t','cannot get in',500,110)]]],
 ['flake',tx('flake-q'),tx('flake-a'),'','',[
 [tx('flake-0'),w=>w.zone('a',90,290,150,150,'#c9d0da','aluminium').zone('b',290,248,150,192,'#eef2f7','its oxide').zone('c',560,290,150,150,'#b05a33','iron').zone('d',760,119,150,321,'#8a3b1c','rust').arr('p',248,365,284,365).arr('q',718,365,754,365)],
 [tx('flake-1'),w=>{w.noz('a').noz('b').noz('c').noz('d').noarr('p').noarr('q').grid('m','Al',96,410,5,2,72,72).grid('f','Fe',616,410,5,2,72,72);seqN(9).forEach(i=>w.add('s'+i,i%2?'Al':'O',80+i*40,338).add('r'+i,i%2?'Fe':'O',600+i*40,338));w.add('o0','O2',160,235,'',[160,30]).add('o1','O2',330,235,'',[330,30]).txt('t0','cannot get in',245,160)}],
 [tx('flake-2'),w=>{[0,1,2,3].forEach(i=>w.to('r'+i,570+i*36,330-i*30).to('r'+(8-i),950-i*36,330-i*30));w.to('r4',760,130)}],
 [tx('flake-3'),w=>w.gone('r4').add('o2','O2',760,340,'',[760,30]).arr('u',760,150,760,270)]]]],
'5:oil':[['coking',tx('coking-q'),tx('coking-a'),'','',[
 [tx('coking-0'),w=>w.add('a','hchain',300,120).add('b','hchain',660,280).add('c','hchain',340,440)],
 [tx('coking-1'),w=>{w.gone('*');[['a',300,120],['b',660,280],['c',340,440]].forEach((q,k)=>{w.add(q[0],'scrap',200+k*300,450,'',[q[1],q[2]]);seqN(3).forEach(i=>{const n=k*3+i;w.add('g'+n,'CH4',n<5?100+n*200:200+(n-5)*200,n<5?80:225,'',[q[1]+i*60-60,q[2]])})});w.jig('g*',4)}],
 [tx('coking-2'),w=>w.by('g*',0,-420).gone('g*').gone('a').gone('b').gone('c').add('d','coke9',500,280,'',[500,420])]]]],
'5:mill':[['tiny',tx('tiny-q'),tx('tiny-a'),'','',[
 [tx('tiny-0'),w=>w.add('a','bent2',300,200).add('b','short',620,170).add('c','bent1',500,360)],
 [tx('tiny-1'),w=>w.to('a',250,280).to('c',500,280).gone('b').add('d','bent2',750,280,'',[620,170]).jig('*',6)],
 [tx('tiny-2'),w=>w.jig('*',1.5)]]]],
'5:k':[['coke',tx('coke-q'),tx('coke-a'),'',tx('coke-3'),[
 [tx('coke-0'),w=>w.add('a','bent2',240,180).add('b','short',530,120).add('c','bent1',790,180).add('d','short',400,440).add('e','bent2',700,430)],
 [tx('coke-1'),w=>w.jig('*',12)],
 [tx('coke-2'),w=>w.gone('*').add('s0','sheet',500,190,'',[500,280]).add('s1','sheet',500,280,'',[260,220]).add('s2','sheet',500,370,'',[740,330])]]],
['grap',tx('grap-q'),tx('grap-a'),tx('grap-3'),tx('grap-4'),[
 [tx('grap-0'),w=>{w.hex=1}],
 [tx('grap-1'),w=>(w.hex=0,w).add('s1','sheet',500,280).add('s0','sheet',500,160).add('s2','sheet',500,400)],
 [tx('grap-2'),w=>w.by('s0',70,0).by('s2',-70,0).add('l0','Li',330,220,'+',[60,220]).add('l1','Li',600,340,'+',[940,340])]]],
['doors',tx('doors-q'),tx('doors-a'),'','',[
 [tx('doors-0'),w=>w.add('s0','sheet',500,220).add('s1','sheet',500,320).add('s2','sheet',500,420).add('l','Li',500,150,'+',[500,20])],
 [tx('doors-1'),w=>w.via('l',[[140,150]],150,270)],
 [tx('doors-2'),w=>w.to('l',430,270)]]]],
'5:pitch':[['coat',tx('coat-q'),tx('coat-a'),tx('coat-3'),'',[
 [tx('coat-0'),w=>w.add('s0','short',330,190).add('s1','short',330,290).add('s2','short',330,390).txt('t','spare bonds here',620,140).arr('a',560,150,470,185)],
 [tx('coat-1'),w=>w.not('t').noarr('a').add('m0','sol',560,230).add('m1','sol',560,350).jig('m*',8)],
 [tx('coat-2'),w=>{seqN(7).forEach(i=>w.add('c'+i,'C',480+(i%2)*20,120+i*53));w.jig('m*',1.5).to('m0',650,170).to('m1',650,400).add('l','Li',400,240,'+',[990,290])}]]]],
'6:li':[['bring',tx('bring-q'),tx('bring-a'),'','',[
 [tx('bring-0'),w=>w.add('c','CO3',500,300,'2−').add('l0','Li',420,320,'+').add('l1','Li',580,320,'+')],
 [tx('bring-1'),w=>w.jig('*',6).turn('c',[['g','CO2',500,60],['o','O',500,320,'2−']])],
 [tx('bring-2'),w=>w.gone('g').jig('*',2)]]]],
'6:co':[['host',tx('host-q'),tx('host-a'),tx('host-3'),tx('host-4'),[
 [tx('host-0'),w=>w.add('r','CoO3',500,150).add('q','CoO3',500,410).txt('t','a gap for lithium',500,280)],
 [tx('host-1'),w=>{w.each('r',o=>o.ty='CoO4');seqN(4).forEach(i=>w.add('l'+i,'Li',290+i*140,280,'+'));w.add('e','e',500,150,'−').to('l3',930,280).to('e',500,60).txt('t','cobalt: 3 plus becomes 4 plus',500,520)}],
 [tx('host-2'),w=>w.each('r',o=>o.ty='CoO3').to('l3',710,280).to('e',500,150).gone('e').txt('t','and back to 3 plus',500,520)]]]],
'6:air':[['balance',tx('balance-q'),tx('balance-a'),'','',[
 [tx('balance-0'),w=>w.add('l','Li',230,230).add('o0','O',410,230).add('o1','O',530,230).add('c','Co',760,230)],
 [tx('balance-1'),w=>w.ch('o*','2−').ch('l','+').txt('a','4 minus',470,330).txt('b','1 plus',230,330)],
 [tx('balance-2'),w=>w.ch('c','3+').txt('c','3 plus',760,330).txt('d','1 plus and 3 plus balance 4 minus',500,450)]]],
['o2',tx('o2-q'),tx('o2-a'),tx('o2-3'),tx('o2-4'),[
 [tx('o2-0'),w=>w.add('a','Co',260,340,'2+').add('b','Co',420,340,'2+').add('c','Co',580,340,'2+').add('d','Co',740,340,'2+').add('o','O2',500,110).grid('e','e',260,300,4,1,160,0,'−')],
 [tx('o2-1'),w=>w.to('e0',460,90).to('e1',480,140).to('e2',520,140).to('e3',540,90).ch('a','3+').ch('b','3+').ch('c','3+').ch('d','3+')],
 [tx('o2-2'),w=>w.gone('e*').gone('o').add('p','O',340,340,'2−',[480,110]).add('q','O',660,340,'2−',[520,110])]]]],
'6:k':[['layers',tx('layers-q'),tx('layers-a'),tx('layers-4'),tx('layers-5'),[
 [tx('layers-0'),w=>seqN(4).forEach(j=>seqN(8).forEach(i=>w.add('a'+j+i,j%2?'O':(i*3+j)%4<2?'Li':'Co',185+i*90,130+j*95)))],
 [tx('layers-1'),w=>w.jig('*',10)],
 [tx('layers-2'),w=>{w.gone('*').add('r0','CoO',500,150).add('r1','CoO',500,420);seqN(6).forEach(i=>w.add('l'+i,'Li',250+i*100,285,'+'));w.arr('a',830,285,960,285)}],
 [tx('layers-3'),w=>w.noarr('a').txt('t','comfortable: no charge yet',500,520)]]],
['sizes',tx('sizes-q'),tx('sizes-a'),'','',[
 [tx('sizes-0'),w=>{w.add('l','Li',270,260).add('c','Co',730,260);PAIR(w,'le',270,260,1,120);PAIR(w,'ce',730,260,2,88);w.txt('t0','3 protons',270,440).txt('t1','27 protons',730,440)}],
 [tx('sizes-1'),w=>{w.gone('le*').gone('ce*').ch('l','+').ch('c','3+').not('t0').not('t1');around(270,260,150,4).forEach((q,i)=>w.add('p'+i,'O',q[0],q[1],'2−'));around(730,260,150,4).forEach((q,i)=>w.add('q'+i,'O',q[0],q[1],'2−'))}],
 [tx('sizes-2'),w=>{around(270,260,135,4).forEach((q,i)=>w.to('p'+i,q[0],q[1]));around(730,260,106,4).forEach((q,i)=>w.to('q'+i,q[0],q[1]));w.txt('t0','held loosely: more room',270,490).txt('t1','held close: less room',730,490)}]]]],
'5:cu':[['cufoil',tx('cufoil-q'),tx('cufoil-a'),'','',[
 [tx('cufoil-0'),w=>w.grid('m','Al',220,300,4,3,72,72).grid('n','Cu',610,300,4,3,72,72).add('l0','Li',290,130,'+').add('l1','Li',690,130,'+').add('l2','Li',380,130,'+')],
 [tx('cufoil-1'),w=>w.to('l0',330,336).to('l2',400,408).each('m*',(o,i)=>{o.x+=(i%4-1.5)*26;o.y+=((i/4|0)-1)*24}).jig('m*',5)],
 [tx('cufoil-2'),w=>w.to('l1',720,232)]]],
 ['four',tx('four-q'),tx('four-a'),'','',[
 [tx('four-0'),w=>{w.add('a','Al',230,270).add('l','Li',560,270);OUT(w,'ae',230,270,3);w.add('le','e',560,205,'−')}],
 [tx('four-1'),w=>w.ch('a','−').ch('l','+').to('le',165,270).add('c','C',830,270)&&OUT(w,'ce',830,270,4).txt('t0','four outer electrons',230,400).txt('t1','carbon: also four',830,400)],
 [tx('four-2'),w=>w.gone('*').not('t0').not('t1').add('n0','alnet',250,250).add('n1','cnet',750,250).txt('t2','aluminium, drawn flat',250,420).txt('t3','diamond, drawn flat',750,420)],
 [tx('four-3'),w=>w.gone('n1').not('t3').not('t2').to('n0',500,250)&&seqN(6).forEach(i=>w.add('g'+i,'Li',416+(i%3)*84,208+(i/3|0)*84,'+',[416+(i%3)*84,-40]))]]],
 ['pair',tx('pair-q'),tx('pair-a'),'','',[
 [tx('pair-0'),w=>w.add('a','C',200,280).add('b','C',800,280).add('e0','e',300,280,'−').add('e1','e',700,280,'−').arr('p',280,280,232,280).arr('q',720,280,768,280)],
 [tx('pair-1'),w=>w.to('a',370,280).to('b',630,280).to('e0',500,245).to('e1',500,315).arr('p',478,245,405,265).arr('q',522,245,595,265).arr('r',478,315,405,295).arr('s',522,315,595,295)],
 [tx('pair-2'),w=>w.txt('t','the pull wins, so the atoms stay linked',500,420)]]],
['bond4',tx('bond4-q'),tx('bond4-a'),'','',[
 [tx('bond4-0'),w=>w.add('a','C',415,280).add('b','C',585,280).add('e0','e',480,280,'−',[415,200]).add('e1','e',520,280,'−',[585,200]).txt('t','one from each',500,370)],
 [tx('bond4-1'),w=>{w.not('t').gone('*').add('m','C',500,280);[[1,0],[0,1],[-1,0],[0,-1]].forEach(([x,y],i)=>w.add('n'+i,'C',500+x*185,280+y*185).add('i'+i,'e',500+x*72,280+y*72,'−',[500+x*45,280+y*45]).add('o'+i,'e',500+x*112,280+y*112,'−',[500+x*140,280+y*140]))}],
 [tx('bond4-2'),w=>w.txt('t','eight: a full set',790,130)],
 [tx('bond4-3'),w=>w.not('t').gone('*').add('k','cnet',500,280)]]],
['eight',tx('eight-q'),tx('eight-a'),'','',[
 [tx('eight-0'),w=>w.add('m','C',500,280).clouds(...[[1,0],[0,1],[-1,0],[0,-1]].map(([x,y])=>[500+x*20,280+y*20,x*150,y*150,'#5fd9c4']))&&[[1,0],[0,1],[-1,0],[0,-1]].forEach(([x,y],i)=>w.add('i'+i,'e',500+x*72,280+y*72,'−'))],
 [tx('eight-1'),w=>{[[1,0],[0,1],[-1,0],[0,-1]].forEach(([x,y],i)=>w.add('o'+i,'e',500+x*125,280+y*125,'−',[500+x*330,280+y*330]));w.txt('t','eight: every space is filled',790,130)}],
 [tx('eight-2'),w=>{w.not('t').clouds(...w.cl,[500,280,225,225,'#8fa0d8',1]);PAIR(w,'n',500,280,1,225);w.txt('t9','the next shell',835,130)}]]],
['nofour',tx('nofour-q'),tx('nofour-a'),'','',[
 [tx('nofour-0'),w=>{w.add('a','Al',280,270).add('u','Cu',720,270);OUT(w,'ae',280,270,3);OUT(w,'ue',720,270,1);w.txt('t0','three to share',280,400).txt('t1','one to share',720,400)}],
 [tx('nofour-1'),w=>w.add('l0','Li',470,130,'+').add('l1','Li',910,130,'+').add('x0','e',215,270,'−',[470,130]).add('x1','e',720,335,'−',[910,130]).txt('t0','now four',280,400).txt('t1','now two',720,400)],
 [tx('nofour-2'),w=>{w.gone('*').not('t0').not('t1').grid('m','Cu',260,280,7,3,80,80).each('m*',o=>o.j=.8);seqN(6).forEach(i=>w.add('f'+i,'e',300+i*80,i%2?400:320,'−'));seqN(3).forEach(i=>w.add('g'+i,'Li',340+i*160,170,'+',[340+i*160,30]))}],
 [tx('nofour-3'),w=>{w.gone('*').zone('p',180,70,640,70,'#9aa3b5','').zone('q',180,410,640,70,'#9aa3b5','').grid('k','Cu',290,190,7,1,70,0).grid('r','Li',290,255,7,1,70,0).grid('s','Cu',290,320,7,1,70,0).arr('d',500,20,500,64).arr('e',500,540,500,486)}]]]],
'5:sbr':[['rub',tx('rub-q'),tx('rub-a'),tx('rub-3'),'',[
 [tx('rub-0'),w=>w.add('w0','worm',500,160).jig('w0',4)],
 [tx('rub-1'),w=>w.add('s0','short',300,380).add('s1','short',700,380).to('w0',500,320).add('w1','worm',500,440)],
 [tx('rub-2'),w=>w.by('s0',-40,0).by('s1',40,0)]]]],
'6:cb':[['wire',tx('wire-q'),tx('wire-a'),tx('wire-3'),tx('wire-4'),[
 [tx('wire-0'),w=>w.add('r0','CoO',500,160).add('r1','CoO',500,400).add('e','e',290,160,'−').run('e',[[250,160],[340,160]],3)],
 [tx('wire-1'),w=>w.add('b0','short',330,280).add('b1','short',610,280)],
 [tx('wire-2'),w=>{seqN(3).forEach(i=>w.add('f'+i,'e',200,280,'−'));w.run('f*',[[200,262],[760,262],[900,280]],3).zone('z',900,80,50,420,'#c9d0da','foil')}]]]],
'6:al':[['sides',tx('sides-q'),tx('sides-a'),'','',[
 [tx('sides-0'),w=>{cellBase(w);seqN(6).forEach(i=>w.add('c'+i,'Co',760+(i%2)*110,140+(i>>1)*130,'3+'));w.add('l0','Li',815,205,'+').add('l1','Li',815,335,'+').run('l0',[[815,205],[185,205]],5).run('l1',[[815,335],[185,335]],5);seqN(3).forEach(i=>w.add('x'+i,'e',815,40,'−'));w.run('x*',[[815,40],[185,40]],5)}],
 [tx('sides-1'),w=>{w.gone('l*').gone('x*');seqN(12).forEach(i=>w.add('g'+i,'Li',110+(i%3)*75,125+(i/3|0)*95,'+'));w.txt('t','crammed full',185,525)}],
 [tx('sides-2'),w=>w.ch('c0','4+').ch('c3','4+').ch('c4','4+').txt('u','short of electrons',815,525)],
 [tx('sides-3'),w=>{w.not('t').not('u').gone('g*').ch('c*','3+').add('b0','Li',185,205,'+').add('b1','Li',185,335,'+').run('b0',[[185,205],[815,205]],5).run('b1',[[185,335],[815,335]],5);seqN(3).forEach(i=>w.add('y'+i,'e',185,40,'−'));w.run('y*',[[185,40],[815,40]],5)}]]],
['alfoil',tx('alfoil-q'),tx('alfoil-a'),tx('alfoil-3'),tx('alfoil-4'),[
 [tx('alfoil-0'),w=>w.grid('n','Cu',160,300,4,3,72,72).grid('m','Al',600,300,4,3,72,72).txt('t','strong pull on electrons',500,90).arr('a',270,240,270,120).arr('b',710,240,710,120)],
 [tx('alfoil-1'),w=>w.ch('n1','+').ch('n2','+').to('n1',200,170).to('n2',330,190).add('e','e',270,60,'−')],
 [tx('alfoil-2'),w=>seqN(4).forEach(i=>w.add('k'+i,i%2?'O':'F',600+i*72,248))]]]],
'6:pvdf':[['used',tx('used-q'),tx('used-a'),'','',[
 [tx('used-0'),w=>{w.add('r','CoO3',500,140).add('q','CoO3',500,420);seqN(5).forEach(i=>w.add('l'+i,'Li',250+i*125,280,'+'))}],
 [tx('used-1'),w=>w.each('r',o=>o.ty='CoO4').each('q',o=>o.ty='CoO4').add('e0','e',500,40,'−',[500,140]).add('e1','e',500,525,'−',[500,420]).to('l4',930,240).to('l3',930,330)],
 [tx('used-2'),w=>w.gone('e*').gone('l3').gone('l4').txt('t','pulling on electrons',770,280)]]],
['pvdf',tx('pvdf-q'),tx('pvdf-a'),tx('pvdf-3'),tx('pvdf-4'),[
 [tx('pvdf-0'),w=>w.add('r','CoO4',500,440).add('w0','short',290,190,'',[362,170]).add('w1','short',710,190,'',[638,170]).add('e','e',500,345,'−',[500,170]).txt('t','the housing takes an electron',500,60)],
 [tx('pvdf-1'),w=>w.not('t').gone('w*').gone('e').add('f','fworm',500,200)],
 [tx('pvdf-2'),w=>w.txt('t','electrons locked in',500,300)]]],
['fluor',tx('fluor-q'),tx('fluor-a'),'','',[
 [tx('fluor-0'),w=>{w.add('c','C',250,270).add('f','F',750,270);RING(w,'ci',250,270,50,2);RING(w,'co',250,270,120,4,4,.785);RING(w,'fi',750,270,50,2);RING(w,'fo',750,270,120,7,8);w.txt('t0','6 protons',250,460).txt('t1','9 protons',750,460)}],
 [tx('fluor-1'),w=>{ringTo(w,'fo',750,270,88,8);w.txt('t1','pulled in close',750,460).txt('t0','pulled less',250,460)}],
 [tx('fluor-2'),w=>{w.gone('c*').add('k','Cl',250,270);RING(w,'ka',250,270,44,2);RING(w,'kb',250,270,88,8);RING(w,'kc',250,270,145,7,8);w.txt('t0','17 protons, one more shell',250,490)}],
 [tx('fluor-3'),w=>{w.gone('k*').not('t0').add('z','e',750+88*Math.cos(5.498),270+88*Math.sin(5.498),'−',[330,120]).txt('t1','eight: a full shell',750,460)}]]]],
'7:neg':[['face',tx('face-q'),tx('face-a'),'',tx('face-3'),[
 [tx('face-0'),w=>w.zone('c',150,430,700,60,'#d07a43','copper').add('s0','sheet',500,300).add('s1','sheet',500,390)],
 [tx('face-1'),w=>{seqN(3).forEach(i=>w.add('e'+i,'e',200,460,'−'));w.run('e*',[[170,460],[830,460]],3).add('l','Li',160,345,'+',[160,60])}],
 [tx('face-2'),w=>{w.gone('*').noz('c').zone('c0',120,480,300,40,'#d07a43','').zone('c1',580,480,300,40,'#d07a43','');[430,360].forEach((y,i)=>w.add('a'+i,'short',285,y));[430,360,290,220,150].forEach((y,i)=>w.add('b'+i,'short',745,y));w.add('m0','Li',110,300,'+').add('m1','Li',570,90,'+').run('m0',[[110,300],[110,430]],1.2).run('m1',[[570,90],[570,430]],3.2).txt('t0','short journey',285,60).txt('t1','long journey',745,60)}]]]],
'7:sep':[['holes',tx('holes-q'),tx('holes-a'),tx('holes-3'),tx('holes-4'),[
 [tx('holes-0'),w=>w.add('w0','worm',290,280).add('w1','worm',770,280).add('e0','e',250,100,'−').jig('w*',1)],
 [tx('holes-1'),w=>w.to('e0',250,225).txt('t','no way through',250,170)],
 [tx('holes-2'),w=>w.add('l0','Li',530,120,'+',[530,40]).run('l0',[[530,90],[530,480]],3)]]]],
'7:pos':[['wait',tx('wait-q'),tx('wait-a'),tx('wait-3'),tx('wait-4'),[
 [tx('wait-0'),w=>{cellBase(w);seqN(6).forEach(i=>w.add('l'+i,'Li',760+(i%2)*110,150+(i>>1)*120,'+'))}],
 [tx('wait-1'),w=>w.txt('t','the film keeps them apart',500,40)],
 [tx('wait-2'),w=>w.txt('t','0 volts',500,40)]]]],
'7:can':[['seal',tx('seal-q'),tx('seal-a'),tx('seal-2'),tx('seal-3'),[
 [tx('seal-0'),w=>w.add('w0','worm',280,250).add('w1','worm',280,330).add('h','H2O',280,120).run('h',[[280,100],[230,200],[330,290],[280,470]],5)],
 [tx('seal-1'),w=>w.grid('m','Al',580,220,6,3,54,50).add('g','H2O',710,90)&&w.to('g',710,168)]]]],
'8:k':[['dry',tx('dry-q'),tx('dry-a'),tx('dry-4'),tx('dry-5'),[
 [tx('dry-0'),w=>w.add('r','CoO',500,420).water('w',[[300,340],[460,340],[640,340]])],
 [tx('dry-1'),w=>w.add('p','PF6',640,150,'−')&&w.to('w2',560,200)],
 [tx('dry-2'),w=>w.gone('w2').add('h0','HF',430,120,'',[560,200]).add('h1','HF',430,220,'',[560,200]).each('p',o=>{o.ty='POF3';o.ch=''}).add('f0','F',770,200,'−',[672,166]).jig('h*',5)],
 [tx('dry-3'),w=>w.gone('p').gone('f0').gone('h*').to('w0',300,40).to('w1',460,30).jig('w*',7)]]],
['eats',tx('eats-q'),tx('eats-a'),'','',[
 [tx('eats-0'),w=>{seqN(7).forEach(i=>w.add('o'+i,'O',200+i*100,380).add('c'+i,'Co',200+i*100,460,'3+'));w.add('h0','HF',400,270,'',[300,90]).add('h1','HF',600,270,'',[700,90]).txt('t','the housing',500,530)}],
 [tx('eats-1'),w=>w.gone('h*').gone('o3').add('w','H2O',500,90,'',[500,380]).to('c3',500,260).ch('c3','2+').add('f0','F',430,260,'−',[400,270]).add('f1','F',570,260,'−',[600,270])],
 [tx('eats-2'),w=>w.gone('*').zone('g',0,430,1000,130,'#3b4150','graphite').txt('t','the skin breaks up',500,390).add('l0','Li',200,300,'+',[440,300]).add('k0','F',255,300,'−',[330,120]).add('l1','Li',745,300,'+',[560,300]).add('k1','F',800,300,'−',[670,120]).add('g','CO2',400,130,'',[500,300]).add('u','H2O',620,150,'',[520,270])],
 [tx('eats-3'),w=>{w.gone('*').noz('g').not('t');w.hold=9000;const T=8,go=(a,b,A,B,dx)=>t=>{const p=(t%T)/T,u=Math.min(1,Math.max(0,(p-a)/(b-a))),q=(A+(B-A)*u*u*(3-2*u))*Math.PI/180;return[500+dx+330*Math.cos(q),275+125*Math.sin(q),+(p>=a&&p<b+.04)]};
 /* water breaks up the salt at the top, which makes two hydrogen fluorides; those take an oxygen from the housing at the bottom, which makes water again */
 w.add('salt','PF6',500,70,'−').jig('salt',4);seqN(7).forEach(i=>w.add('o'+i,'O',200+i*100,460).add('c'+i,'Co',200+i*100,525,'3+'));
 w.add('v','H2O',500,400).fly('v',go(0,.42,90,270,0)).add('y0','HF',500,150).fly('y0',go(.48,.92,-90,90,-32)).add('y1','HF',500,150).fly('y1',go(.48,.92,-90,90,32)).txt('s','the salt',330,70).txt('t1','water makes acid',500,245).txt('t2','acid makes water',500,305).txt('t','the housing',82,560-67)}]]]],
'8:ely':[['salt',tx('salt-q'),tx('salt-a'),tx('salt-4'),tx('salt-5'),[
 [tx('salt-0'),w=>w.grid('s','sol',160,130,5,3,170,140).each('s*',(o,i)=>o.x+=(i/5|0)%2*50)],
 [tx('salt-1'),w=>w.gone('s*').add('l','Li',430,280,'+').add('p','PF6',540,280,'−')],
 [tx('salt-2'),w=>{w.to('p',800,280).to('l',330,280);around(330,280,105,4,.8).forEach((q,i)=>w.add('v'+i,'sol',q[0],q[1],'',around(330,280,340,4,.8)[i]))}],
 [tx('salt-3'),w=>w.by('v*',160,0).to('l',490,280).arr('a',600,280,720,280)]],
 ],['nowalk',tx('nowalk-q'),tx('nowalk-a'),tx('nowalk-3'),tx('nowalk-4'),[
 [tx('nowalk-0'),w=>{w.grid('m','Cu',90,110,11,1,82,0);seqN(4).forEach(i=>w.add('e'+i,'e',90,70,'−'));w.run('e*',[[60,65],[950,65]],4)}],
 [tx('nowalk-1'),w=>w.grid('s','sol',200,300,4,2,190,150).add('x','e',60,330,'−')&&w.to('x',120,330)],
 [tx('nowalk-2'),w=>w.add('l','Li',100,440,'+').run('l',[[60,420],[290,400],[480,430],[680,400],[940,430]],6)]]]],
'9:one':[['follow',tx('follow-q'),tx('follow-a'),tx('follow-3'),tx('follow-4'),[
 [tx('follow-0'),w=>{cellBase(w);w.add('l0','Li',760,280,'+').add('l1','Li',870,180,'+').add('l2','Li',870,380,'+').add('e','e',760,240,'−')&&w.to('e',200,240)}],
 [tx('follow-1'),w=>w.arr('a',720,280,540,280)],
 [tx('follow-2'),w=>w.noarr('a').to('l0',250,240)]]],
 ['skin',tx('skin-q'),tx('skin-a'),tx('skin-3'),tx('skin-4'),[
 [tx('skin-0'),w=>{w.zone('g',0,0,260,560,'#3b4150','graphite').grid('e','e',200,120,1,4,0,110,'−').add('m0','sol',420,170).add('m1','sol',430,380).add('l','Li',560,280,'+')}],
 [tx('skin-1'),w=>w.to('e1',420,170).to('e2',430,380).jig('m*',10)],
 [tx('skin-2'),w=>{w.gone('m*').gone('e1').gone('e2').zone('k',260,0,120,560,'#e8a50c','').add('c0','CO3',320,170,'',[420,170]).add('c1','CO3',320,390,'',[430,380]).to('l',320,280).add('g0','CO2',700,60,'',[430,200])}]]],
 ['snap',tx('snap-q'),tx('snap-a'),'','',[
 [tx('snap-0'),w=>w.add('m','ring',500,230).add('a','e',403,335,'−').add('b','e',413,365,'−').txt('t','a full link',250,345)],
 [tx('snap-1'),w=>w.add('x','e',350,350,'−',[60,350]).jig('m',7).txt('t','one too many',210,345)],
 [tx('snap-2'),w=>{w.each('m',o=>{o.ty='ringopen';o.j=2});w.to('a',338,310).to('x',352,350).to('b',742,445).txt('t','the link snaps',200,430)}]]],
['stop',tx('stop-q'),tx('stop-a'),tx('stop-3'),tx('stop-4'),[
 [tx('stop-0'),w=>w.zone('g',0,0,260,560,'#3b4150','graphite').zone('k',260,0,120,560,'#e8a50c','').add('e0','e',150,180,'−').add('e1','e',150,380,'−').add('m0','sol',460,180).add('m1','sol',460,380)&&w.to('e0',235,180).to('e1',235,380)],
 [tx('stop-1'),w=>w.txt('t','liquid is safe',560,60)],
 [tx('stop-2'),w=>w.add('l','Li',620,280,'+',[700,280])&&w.run('l',[[640,280],[400,280],[300,260],[180,285],[60,285]],5)]]]],
'9:c':[['hill',tx('hill-q'),tx('hill-a'),tx('hill-3'),tx('hill-4'),[
 [tx('hill-0'),w=>w.zone('a',60,220,330,340,'#3b4150','graphite, high').zone('b',610,420,330,140,'#4b4270','oxide, low').grid('l','Li',670,385,4,1,70,0,'+')],
 [tx('hill-1'),w=>w.to('l*',120,185,70,0).arr('u',600,380,420,200)],
 [tx('hill-2'),w=>w.noarr('u').txt('t','about 4 volts high',690,300).arr('h',500,410,500,230)]]],
/* the energy, step by step: coulombs, times volts, is joules; and what that would lift. Its last two pages are drawings (SPIC in places.js) */
['lift',tx('lift-q'),tx('lift-a'),'','',[
 [tx('lift-0'),w=>w.grid('e','e',230,110,10,5,60,64,'−').txt('t','1 coulomb: about 6,000,000,000,000,000,000 electrons',500,480)],
 [tx('lift-1'),w=>{w.gone('*').not('t');[[387,77,6,153],[387,77,366,6],[747,77,6,153]].forEach((r,j)=>w.zone('w'+j,...r,'#8fa0d8',''));w.zone('p',490,35,160,90,'#15151d','').zone('b',505,45,130,70,'#2b7fb5','phone').zone('g',240,230,300,290,'#3b4150','graphite').zone('s',540,230,60,290,'#ffffff','').zone('o',600,230,300,290,'#4b4270','cobalt oxide').txt('t','coulombs left',118,400);
 /* 15 electrons, 1,000 coulombs each: they cross the wire once, one after the other, and stay on the other side. Then it starts again full */
 const T=15,q=t=>t%(T+3),N=t=>Math.min(15,Math.max(0,Math.floor(q(t)-.5)+1));w.hold=17500;w.count={at:t=>(15-N(t))*1000,x:118,y:350};w.tm=1;
 seqN(15).forEach(i=>{const n=i%5,r=i/5|0,x=290+[2,1,3,0,4][n]*50,y=280+r*65,P=[[x,y],[390,230],[390,80],[750,80],[750,230],[650+[0,4,1,3,2][n]*50,410-r*65]],L=P.slice(1).map((b,k)=>Math.hypot(b[0]-P[k][0],b[1]-P[k][1])),D=L.reduce((a,c)=>a+c,0);
  w.add('r'+i,'e',x,y,'−').fly('r'+i,t=>{let d=D*Math.min(1,Math.max(0,(q(t)-.5-i)/2)),k=0;while(k<4&&d>L[k])d-=L[k++];const u=Math.min(1,d/L[k]);return[P[k][0]+(P[k+1][0]-P[k][0])*u,P[k][1]+(P[k+1][1]-P[k][1])*u,1]})})}],
 [tx('lift-2'),w=>{w.count=w.hold=null;w.gone('*').noz('p').noz('b').noz('g').noz('s').noz('o').not('t');seqN(3).forEach(j=>w.noz('w'+j));w.zone('g',60,230,300,330,'#3b4150','').zone('h',640,430,300,130,'#4b4270','').arr('v',800,205,800,375).txt('v','4 volts',880,300).txt('t','15,000 coulombs × 4 joules each = 60,000 joules',500,60);seqN(4).forEach(i=>w.add('f'+i,'e',100,205,'−'));w.run('f*',[[100,205],[355,205],[640,405],[900,405]],3.5)}],
 [tx('lift-3'),w=>w.gone('*').noarr('v').not('v').not('t').noz('g').noz('h')],
 [tx('lift-4'),w=>w]]]],
'9:seal':[['gas',tx('gas-q'),tx('gas-a'),tx('gas-4'),tx('gas-5'),[
 [tx('gas-0'),w=>{cellBase(w);w.zone('b',328,180,154,210,'#0b1440','gas').add('g0','CO2',405,240).add('g1','CO2',405,320).add('l0','Li',600,280,'+').add('l1','Li',600,130,'+')}],
 [tx('gas-1'),w=>w.to('l0',550,280).to('l1',200,130)],
 [tx('gas-2'),w=>w.noz('b').to('g0',405,30).to('g1',540,30)],
 [tx('gas-3'),w=>w.gone('g*').to('l0',230,280)]]]],
'10:lamp':[['open',tx('open-q'),tx('open-a'),tx('open-2'),tx('open-3'),[
 [tx('open-0'),w=>{cellBase(w);w.grid('l','Li',120,170,2,2,110,200,'+').add('e','e',230,120,'−')&&w.to('l1',360,170)}],
 [tx('open-1'),w=>w.to('l1',820,170).run('e',[[200,70],[200,24],[800,24],[800,70]],3)]]]],
'10:u':[['glow',tx('glow-q'),tx('glow-a'),tx('glow-4'),tx('glow-5'),[
 [tx('glow-0'),w=>{w.grid('m','Cu',140,240,9,2,90,100);seqN(6).forEach(i=>w.add('e'+i,'e',100,290,'−'));w.run('e*',[[60,290],[940,290]],4)}],
 [tx('glow-1'),w=>w.jig('m*',9)],
 [tx('glow-2'),w=>w],
 [tx('glow-3'),w=>w.zone('z',60,170,880,240,'#ffb30066','light')]]],
 ['lost',tx('lost-q'),tx('lost-a'),tx('lost-4'),tx('lost-5'),[
 [tx('lost-0'),w=>{cellBase(w);w.zone('k',310,70,118,420,'#e8a50c','').grid('l','Li',735,130,2,4,110,95,'+').gone('l7').add('x','Li',369,280,'+')}],
 [tx('lost-1'),w=>w.add('c0','CO3',369,200).add('c1','CO3',369,366)],
 [tx('lost-2'),w=>w.gone('*').noz('g').noz('o').noz('s').noz('k').add('s0','sheet',400,145,'',[400,220]).add('s1','sheet',400,280).add('s2','sheet',400,415,'',[400,340]).grid('i','Li',230,212,3,2,170,135,'+').each('i*',o=>o.from=[860,o.y])],
 [tx('lost-3'),w=>w.zone('k0',740,60,90,170,'#e8a50c','').zone('k1',740,330,90,170,'#e8a50c','').add('y','Li',785,280,'+',[950,280]).txt('t','a crack in the skin',785,535)]]]
 ],
/* a section of its own at the end of the last workshop, together with x_hf */
'know':[['drain',tx('drain-q'),tx('drain-a'),tx('drain-4'),tx('drain-5'),[
 [tx('drain-0'),w=>w.grid('m','Cu',90,140,2,5,70,75).zone('g',200,90,130,400,'#3b4150','graphite').zone('s',560,90,24,400,'#ffffff','').zone('o',780,90,160,400,'#4b4270','metal oxide').add('e','e',150,60,'−')&&w.run('e',[[150,90],[150,30],[860,30],[860,80]],3)],
 [tx('drain-1'),w=>w.ch('m1','+').ch('m5','+').ch('m7','+').to('m1',420,180).to('m5',470,300).to('m7',420,420)],
 [tx('drain-2'),w=>w.gone('e').ch('m*','').to('m1',400,300).to('m5',455,300).to('m7',510,300)],
 [tx('drain-3'),w=>{seqN(4).forEach(i=>w.add('n'+i,'Cu',565+i*55,300));seqN(3).forEach(i=>w.add('f'+i,'e',300,252,'−').fly('f'+i,RUSH(i)))}]]]]
};
[0,1,2].forEach(k=>MOL['cur'+k]={p:seqN(18-k*4).map(i=>{const n=18-k*4,a=i/n*5.2+k*1.9,r=118-k*36;return['C',Math.cos(a)*r,Math.sin(a)*r]}),chain:1});
const SC={};for(const k in D)for(const [id,q,an,g,h,b] of D[k])SC[id]={id,q,an,h,b:[...b.map((x,i)=>[(i?'':q+(/[.?!]$/.test(q)?' ':'. '))+x[0],x[1]]),...(g?[[g,null,'rule']]:[]),...(h?[[h,null,'hook']]:[])]};
const scenesFor=k=>(D[k]||[]).map(x=>x[0]);
const KNOW=['drain','x_hf'];
