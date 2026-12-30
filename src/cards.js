/* ---------- look inside an ingredient before using it ---------- */
const CARD={
acid:[tx('i_acid-q'),tx('i_acid-0'),w=>w.add('s','SO4',500,280,'2−').add('h0','H',400,280,'+').add('h1','H',600,280,'+'),tx('i_acid-1'),w=>w.to('h0',200,160).to('h1',800,400).add('o','O',200,215,'−')],
water:[tx('i_water-q'),tx('i_water-0'),w=>w.add('w','H2O',500,280).txt('a','slightly negatively charged',500,215).txt('b','slightly positively charged',500,360),tx('i_water-1'),w=>{w.not('a').not('b').gone('w').add('l','Li',500,280,'+');around(500,280,88,5).forEach((q,i)=>w.add('v'+i,'H2O',q[0],q[1],'',around(500,280,300,5)[i]))}],
soda:[tx('i_soda-q'),tx('i_soda-0'),w=>w.add('c','CO3',500,280,'2−').add('n0','Na',410,300,'+').add('n1','Na',590,300,'+'),tx('i_soda-1'),w=>w.to('n0',150,150).to('n1',850,420).arr('a',560,280,700,280)],
so2:[tx('i_so2-q'),tx('i_so2-0'),w=>w.add('h0','H',250,200,'+').add('h1','H',250,360,'+').add('s','SO2',650,280),tx('i_so2-1'),w=>w.add('e','e',650,220,'−')&&w.to('e',430,280).add('c','Co',400,320,'3+')],
oil:[tx('i_oil-q'),tx('i_oil-0'),w=>w.add('k0','claw',350,280).add('k1','claw',650,280),tx('i_oil-1'),w=>w.add('u','Cu',350,235,'2+',[350,20])],
sand:[tx('i_sand-q'),tx('i_sand-0'),w=>w.add('o0','O2',300,200).add('o1','O2',300,360).add('q0','slag',620,220).add('q1','slag',740,340),tx('i_sand-1'),w=>w.add('f','Fe',680,280,'2+',[500,280]).add('s','SO2',300,80,'',[300,280]).gone('o0')],
bolt:[tx('i_bolt-q'),tx('i_bolt-0'),w=>{w.zone('a',120,120,80,320,'#c9d0da','').zone('b',800,120,80,320,'#c9d0da','').txt('p','positively charged',160,475).txt('n','negatively charged',840,475);seqN(4).forEach(i=>w.add('e'+i,'e',160,120,'−'));w.run('e*',[[160,150],[160,60],[840,60],[840,150]],3)},tx('i_bolt-1'),w=>w.add('u','Cu',740,300,'2+',[260,300])],
lye:[tx('i_lye-q'),tx('i_lye-0'),w=>w.add('n','Na',400,280,'+').add('o','OH',540,280,'−'),tx('i_lye-1'),w=>w.to('n',150,420).add('a','Al',640,280,'3+',[900,280])],
cryo:[tx('i_cryo-q'),tx('i_cryo-0'),w=>seqN(12).forEach(i=>w.add('f'+i,i%4?'F':'Na',240+(i%6)*100,200+(i/6|0)*150,i%4?'−':'+')),tx('i_cryo-1'),w=>w.jig('f*',6).add('a','Al',500,275,'3+')],
mill:[tx('i_mill-q'),tx('i_mill-0'),w=>w.add('s','bent0',500,280),tx('i_mill-1'),w=>w.jig('s',6)],
pitch:[tx('i_pitch-q'),tx('i_pitch-0'),w=>w.add('s0','short',340,220).add('s1','short',660,340).grid('h','H',210,180,3,1,90,0).grid('g','H',540,385,3,1,90,0),tx('i_pitch-1'),w=>w.gone('h*').gone('g*').to('s0',380,280).to('s1',630,280)],
air:[tx('i_air-q'),tx('i_air-0'),w=>w.add('o','O2',500,280),tx('i_air-1'),w=>w.add('c','Co',700,280,'2+').add('e','e',700,240,'−')&&w.to('e',560,280).ch('c','3+')],
li2co3:[tx('i_li2co3-q'),tx('i_li2co3-0'),w=>w.add('c','CO3',500,280,'2−').add('a','Li',420,300,'+').add('b','Li',580,300,'+'),tx('i_li2co3-1'),w=>w.turn('c',[['g','CO2',500,80],['o','O',500,300,'2−']])],
co3o4:[tx('i_co3o4-q'),tx('i_co3o4-0'),w=>w.add('r','CoO',500,280),tx('i_co3o4-1'),w=>w.add('l','Li',500,400,'+',[500,540])],
cuf:[tx('i_cuf-q'),tx('i_cuf-0'),w=>w.grid('m','Cu',284,208,7,3,72,72),tx('i_cuf-1'),w=>w.add('e','e',200,440,'−').run('e',[[200,440],[800,440]],2)],
alf:[tx('i_alf-q'),tx('i_alf-0'),w=>w.grid('m','Al',284,208,7,3,72,72),tx('i_alf-1'),w=>w.add('e','e',200,440,'−').run('e',[[200,440],[800,440]],2)],
cb:[tx('i_cb-q'),tx('i_cb-0'),w=>w.add('a','short',320,240).add('b','short',620,320).add('e','e',200,220,'−').run('e',[[200,220],[430,220]],2),tx('i_cb-1'),w=>w.to('b',560,240)],
pvdf:[tx('i_pvdf-q'),tx('i_pvdf-0'),w=>w.add('f','fworm',500,280),tx('i_pvdf-1'),w=>w.txt('t','electrons locked in',500,400)],
sbr:[tx('i_sbr-q'),tx('i_sbr-0'),w=>w.add('w','worm',500,280).jig('w',5),tx('i_sbr-1'),w=>w.add('w2','worm',500,360)],
neg:[tx('i_neg-q'),tx('i_neg-0'),w=>w.zone('c',150,400,700,60,'#d07a43','copper').add('a','sheet',500,250).add('b','sheet',500,340),tx('i_neg-1'),w=>w.add('e','e',200,430,'−').run('e',[[170,430],[830,430]],2)],
pos:[tx('i_pos-q'),tx('i_pos-0'),w=>{w.zone('c',150,90,700,60,'#c9d0da','aluminium').add('a','CoO',500,230).add('b','CoO',500,420);seqN(5).forEach(i=>w.add('l'+i,'Li',290+i*105,325,'+'))},tx('i_pos-1'),w=>w.jig('l*',5)],
sep:[tx('i_sep-q'),tx('i_sep-0'),w=>w.add('w0','worm',280,280).add('w1','worm',760,280),tx('i_sep-1'),w=>w.add('l','Li',520,120,'+')&&w.run('l',[[520,80],[520,490]],3)],
can:[tx('i_can-q'),tx('i_can-0'),w=>w.grid('m','Al',300,200,8,4,56,54),tx('i_can-1'),w=>w.add('h','H2O',500,60)&&w.to('h',500,140)],
salty:[tx('i_salty-q'),tx('i_salty-0'),w=>w.water('w',[[250,200],[420,380],[600,180],[760,360]]).add('n','Na',360,250,'+').add('m','Na',680,270,'+'),tx('i_salty-1'),w=>w.gone('w*').add('h0','H2',250,120).add('h1','H2',420,120).add('o','O2',680,120).jig('*',5)],
ely:[tx('i_ely-q'),tx('i_ely-0'),w=>w.add('l','Li',400,280,'+').add('p','PF6',540,280,'−'),tx('i_ely-1'),w=>{w.to('p',820,280).to('l',320,280);around(320,280,105,4,.8).forEach((q,i)=>w.add('v'+i,'sol',q[0],q[1],'',[500,540]))}],
seal:[tx('i_seal-q'),tx('i_seal-0'),w=>w.add('g0','CO2',400,350).add('g1','CO2',600,320).add('m','sol',250,420).add('n','sol',760,430),tx('i_seal-1'),w=>w.to('g0',400,30).to('g1',600,20)],
lamp:[tx('i_lamp-q'),tx('i_lamp-0'),w=>w.grid('m','Cu',180,270,9,1,80,0),tx('i_lamp-1'),w=>{seqN(4).forEach(i=>w.add('e'+i,'e',100,270,'−'));w.run('e*',[[90,250],[920,250]],3);w.jig('m*',7)}],
spod:[tx('i_spod-q'),tx('i_spod-0'),w=>w.add('c','tight',500,280),tx('i_spod-1'),w=>w.add('l','Li',500,280,'+')],
hete:[tx('i_hete-q'),tx('i_hete-0'),w=>w.add('r','CoO',500,280),tx('i_hete-1'),w=>w.add('u','Cu',584,280,'2+')],
crude:[tx('i_crude-q'),tx('i_crude-0'),w=>w.add('a','hchain',380,190).add('b','hchain',620,370),tx('i_crude-1'),w=>w.jig('*',5)],
heavy:[tx('i_heavy-q'),tx('i_heavy-0'),w=>w.add('a','hchain',300,120).add('b','hchain',660,280).add('c','hchain',340,440),tx('i_heavy-1'),w=>w.jig('*',6)],
chal:[tx('i_chal-q'),tx('i_chal-0'),w=>w.add('u','Cu',420,280),tx('i_chal-1'),w=>w.add('s','S',500,280).add('f','Fe',580,280)],
baux:[tx('i_baux-q'),tx('i_baux-0'),w=>w.add('f','Fe',300,280).add('o','O',350,280),tx('i_baux-1'),w=>{w.add('a','Al',600,280,'3+');around(600,280,78,6).forEach((q,i)=>w.add('p'+i,'OH',q[0],q[1]))}]};
const ITEM={'0:cu':'chal','0:li':'spod','0:c':'crude','0:al':'baux','0:co':'hete','1:ore':'spod','1:acid':'acid','1:water':'water','1:soda':'soda','2:ore':'hete','2:acid':'so2','2:oil':'oil','2:soda':'soda','3:ore':'chal','3:sand':'sand','3:bolt':'bolt','4:ore':'baux','4:lye':'lye','4:cryo':'cryo','4:bolt':'bolt','5:oil':'heavy','5:mill':'mill','5:pitch':'pitch','5:sbr':'sbr','5:cu':'cuf','6:li':'li2co3','6:co':'co3o4','6:air':'air','6:cb':'cb','6:pvdf':'pvdf','6:al':'alf','7:pos':'pos','7:can':'can','7:neg':'neg','7:sep':'sep','8:water':'salty','8:ely':'ely','9:seal':'seal','10:lamp':'lamp'};
for(const k in CARD){const c=CARD[k];SC['i_'+k]={id:'i_'+k,q:c[0],bare:1,b:[[c[0]+'. '+c[1],c[2]],[c[3],c[4]]]}}
/* ---------- fun facts, one page each ---------- */
/* the n-th water molecule leaves the pond and drifts off, again and again */
const RISE=n=>t=>{const u=(t/6+n*.41)%1;return[[215,325,610,705,800][n]+12*Math.sin(t*1.3+n*2),345-400*u,Math.min(1,u*7)]};
/* helpers for the clouds of a row of carbons. pat: the clouds of n carbons d apart from x on, at height y; p says how many neighbours each piece covers, so [2,2] has one gap; above and below by o, ry high */
const wipe=w=>{w.gone('*');w.z={};w.t={};w.r={};w.cl=null;w.light=w.sun=null},
pat=(x,d,y,p,o,ry,r=48)=>{let i=0;return p.flatMap(n=>{const a=x+i*d-r,b=x+(i+n-1)*d+r;i+=n;return[-o,o].map(q=>[a,y+q,b-a,0,'#a5ecff',0,ry])})},
crow=(w,r,y,n)=>{const x=560-60*n;seqN(n).forEach(i=>w.add('c'+r+i,'C',x+i*120,y));seqN(n-1).forEach(i=>w.zone('b'+r+i,x+28+i*120,y-3,64,6,'#e9ecf8',''))},
scale=w=>w.arr('up',215,500,215,70).txt('u','more',120,270).txt('u1','energy',120,302);
const FACT={
0:[['brine',tx('f_brine-q'),tx('f_brine-0'),'',[
 [tx('f_brine-1'),w=>w.zone('w',0,220,1000,340,'#2b7fb5','').add('l0','Li',300,350,'+').add('l1','Li',650,430,'+').add('n0','Na',200,460,'+').add('n1','Na',450,330,'+').add('n2','Na',560,480,'+').add('n3','Na',800,350,'+').water('v',[[150,290],[380,450],[520,280],[740,480],[880,290]])],
 [tx('f_brine-2'),w=>w.to('n*',250,520,160,0).to('l0',330,440).shines([[110,-20],[110,375]],[[500,-20],[500,375]],[[895,-20],[895,375]]).zone('w',0,380,1000,180,'#2b7fb5','').each('v*',(o,n)=>o.fn=RISE(n))],
 [tx('f_brine-3'),w=>{w.sun=null;w.gone('v*').to('l0',430,440).to('l1',580,440).zone('x',0,488,1000,72,'#ffffff','').jig('n*',.3)}],
 [tx('f_brine-4'),w=>w]]]],
3:[['rolled',tx('f_rolled-q'),tx('f_rolled-0'),'',[
 [null,w=>w.grid('a','Cu',60,205,5,3,64,70).grid('b','Cu',384,275,9,1,64,0).drums({x:480,y:115,r:125,T:9},{x:480,y:435,r:125,T:-9})]]],['slime',tx('f_slime-q'),tx('f_slime-0'),'',[
 [null,w=>{w.zone('l',110,70,370,310,'#8a5230','').grid('m','Cu',150,115,5,3,72,72).zone('f',80,535,840,10,'#9aa3b5','').txt('t0','anode slime',640,470);[['Ag',150],['Au',222],['Ag',294],['Au',366],['Ag',438]].forEach(([e,x],i)=>w.add('g'+i,e,x,505,'',[x,350]))}]]]],
4:[['recyc',tx('f_recyc-q'),tx('f_recyc-0'),'',[
 [tx('f_recyc-1'),w=>{w.add('a','Al',250,280,'3+');around(250,280,64,6).forEach((q,i)=>w.add('o'+i,'O',q[0],q[1],'−'));w.arr('u',400,460,400,90).txt('t','tearing from oxygen: a long climb',560,60)}],
 [tx('f_recyc-2'),w=>w.not('t').grid('m','Al',610,230,5,3,62,60)],
 [tx('f_recyc-3'),w=>w.jig('m*',9).arr('v',560,460,560,430).txt('t2','melting: a small step',740,420)],
 [tx('f_recyc-4'),w=>w.txt('t3','about 100',400,500).txt('t4','about 5',560,500)]]]],
5:[['dug',tx('f_dug-q'),tx('f_dug-0'),'',[
 [tx('f_dug-1'),w=>w.add('s0','sheet',500,300).add('s1','sheet',500,360).add('s2','sheet',500,420).add('l0','Li',350,120,'+').add('l1','Li',650,120,'+').arr('a',350,160,350,250).arr('b',650,160,650,250)],
 [tx('f_dug-2'),w=>w.gone('s*').noarr('a').noarr('b').add('r0','cur0',500,340,'',[500,360]).add('r1','cur1',500,340,'',[500,360]).add('r2','cur2',500,340,'',[500,360]).to('l0',395,250).to('l1',610,255)],
 [tx('f_dug-3'),w=>w.gone('*').add('s3','sheet',500,190).add('s4','sheet',500,390).add('a','Al',430,290,'3+').add('f','Fe',580,290,'3+').add('o0','O',380,300,'−').add('o1','O',500,290,'−').add('o2','O',635,290,'−')],
 [tx('f_dug-4'),w=>w.each('o*',o=>{o.ty='H2O';o.ch=''}).to('a',830,250).to('f',930,200).to('o0',750,300).to('o1',850,360).to('o2',950,330)]]],['press',tx('f_press-q'),tx('f_press-0'),'',[
 [null,w=>w.zone('p',180,70,640,70,'#9aa3b5','').zone('q',180,410,640,70,'#9aa3b5','').grid('k','Cu',290,190,7,1,70,0).grid('r','Li',290,255,7,1,70,0).grid('s','Cu',290,320,7,1,70,0).arr('d',500,20,500,64).arr('e',500,540,500,486)]]]],
9:[['thin',tx('f_thin-q'),tx('f_thin-0'),tx('f_thin-3'),[
 [tx('f_thin-1'),w=>w.zone('g',0,0,250,560,'#3b4150','graphite').zone('k',250,0,300,560,'#e8a50c','').grid('c','CO3',310,90,3,5,90,95).add('l','Li',800,280,'+')],
 [tx('f_thin-2'),w=>w.run('l',[[800,280],[560,280],[440,230],[340,330],[180,280]],5)]]],
['gold',tx('f_gold-q'),tx('f_gold-0'),'',[
 ['',w=>w],
 /* a sheet from the side: the fourth electron's cloud above and below each carbon, and the wide clouds they merge into */
 [tx('f_gold-1'),w=>{seqN(7).forEach(i=>w.zone('b'+i,176+i*100,296,48,8,'#e9ecf8',''));w.zone('p',90,130,820,95,'#38c17255','').zone('q',90,375,820,95,'#38c17255','').txt('t','shared cloud',500,95).txt('u','the same cloud, below the sheet',500,505);
  seqN(8).forEach(i=>w.add('c'+i,'C',150+i*100,300).add('e'+i,'e',150+i*100,i%2?395:205,'−'));w.clouds(...seqN(8).flatMap(i=>[[150+i*100,285,0,-125,'#a5ecff'],[150+i*100,315,0,125,'#a5ecff']]))}],
 /* two carbons, one cloud each */
 [tx('f_gold-2'),w=>{wipe(w);w.zone('b',428,296,144,8,'#e9ecf8','').add('c0','C',400,300).add('c1','C',600,300).add('e0','e',400,190,'−').add('e1','e',600,410,'−').txt('t','two carbons, one cloud each',500,515);w.clouds(...[400,600].flatMap(x=>[[x,283,0,-150,'#a5ecff'],[x,317,0,150,'#a5ecff']]))}],
 /* the clouds join up: one wide cloud above and below, and the electrons are mostly between the carbons */
 [tx('f_gold-3'),w=>{w.txt('t','joined up: less energy',500,515).to('e0',470,190).to('e1',530,190);w.clouds(...pat(400,200,300,[2],95,52))}],
 /* the clouds cancel in the middle: a gap */
 [tx('f_gold-4'),w=>{w.txt('t','a gap in the middle: more energy',500,515).txt('g','gap',500,190).gone('e1').to('e0',345,190);w.clouds(...pat(370,260,300,[1,1],95,52,60))}],
 /* both on a scale of energy */
 [tx('f_gold-5'),w=>{wipe(w);scale(w);[[415,[2]],[150,[1,1]]].forEach(([y,p],r)=>crow(w,r,y,2,p));w.add('e0','e',470,381,'−').add('e1','e',530,381,'−').txt('n0','joined up, full',790,415).txt('n1','a gap, empty',790,150);w.clouds(...pat(440,120,415,[2],34,20),...pat(440,120,150,[1,1],34,20))}],
 /* four carbons: four ways, with 0, 1, 2 and 3 gaps (the pi clouds of butadiene) */
 [tx('f_gold-6'),w=>{wipe(w);scale(w);const P=[[4],[2,2],[1,2,1],[1,1,1,1]],Y=[485,355,225,95];P.forEach((p,r)=>crow(w,r,Y[r],4,p));['no gaps, full','1 gap, full','2 gaps, empty','3 gaps, empty'].forEach((s,r)=>w.txt('n'+r,s,830,Y[r]));
  [0,1].forEach(r=>[380,620].forEach((x,k)=>w.add('e'+r+k,'e',x,Y[r]-34,'−')));w.clouds(...P.flatMap((p,r)=>pat(320,120,Y[r],p,34,20)))}],
 /* the shared clouds, one line each: the higher the line, the more energy it takes to be in it. Eight carbons: eight clouds and eight electrons, two in each of the lower four */
 [tx('f_gold-7'),w=>{wipe(w);seqN(8).forEach(r=>w.zone('r'+r,270,490-r*60,520,5,r<4?'#e9ecf8':'#7f8fd0',''));seqN(3).forEach(r=>[430,625].forEach((x,k)=>w.add('s'+r+k,'e',x,466-r*60,'−')));
  w.add('a','e',430,286,'−').add('b','e',625,286,'−').arr('up',215,490,215,70).txt('u','more',130,260).txt('u1','energy',130,292).txt('f','fewer gaps,',895,392).txt('f1','full',895,424).txt('g','more gaps,',895,152).txt('g1','empty',895,184).txt('n','8 carbons, so 8 clouds and 8 electrons',530,535)}],
 [tx('f_gold-8'),w=>{const hop=h=>t=>h*Math.min(1,Math.max(0,(t%3-.6)/.7));w.not('n').zone('lr',424,255,12,55,'#ff5a4d','').zone('lb',619,75,12,235,'#5ab4ff','').txt('t','red light',430,530).txt('t2','blue light',625,530).fly('a',t=>[430,286-hop(60)(t)]).fly('b',t=>[625,286-hop(240)(t)])}],
 /* the electrons from lithium fill the next cloud: red light can no longer reach an empty one, blue light can */
 [tx('f_gold-9'),w=>{w.not('f').not('g').not('f1').not('g1').zone('r4',270,250,520,5,'#e9ecf8','');w.add('n0','e',480,226,'−',[930,200]).add('n1','e',575,226,'−',[930,200]);
  w.add('l0','Li',900,140,'+').add('l1','Li',900,240,'+').fly('a',t=>[430,286-22*Math.max(0,Math.sin(t%3/3*Math.PI*1.4))])}],
 /* free electrons: they follow the slow light and send it back; the fast light gets in */
 [tx('f_gold-10'),w=>{w.gone('*');w.z={};w.t={};w.r={};w.zone('g',500,0,500,560,'#3b4150','').add('a','e',545,150,'−').fly('a',t=>[545,150+48*Math.sin(t*2.6)]).add('b','e',545,420,'−').fly('b',t=>[545,420+5*Math.sin(t*13)]).txt('t','red bounces back',760,150).txt('t2','blue gets in',760,350);w.sun=[[[20,60],[500,150],'#ff5a4d',16],[[500,150],[20,240],'#ff5a4d',16],[[20,420],[860,420],'#5ab4ff',5]];w.tm=1}],
 [tx('f_gold-11'),w=>{w.sun=null;w.gone('*').not('t').not('t2');w.z={};['#ff5a4d','#ff9a3c','#ffe45c','#5fd96a','#5ab4ff','#a06bff'].forEach((c,i)=>[[0,1],[2,3,4],[4,5]].forEach((L,r)=>{const x=L.includes(i);w.zone('c'+r+i,250+i*80,70+r*150,76,100,x?'#0a1030':c,x?'lost':'')}));['a little lithium','more lithium','full'].forEach((s,r)=>w.txt('n'+r,s,125,120+r*150))}],
 [tx('f_gold-12'),w=>['#4f86c6','#c0504d','#e3b23c'].forEach((c,r)=>w.arr('a'+r,745,120+r*150,800,120+r*150).zone('s'+r,820,70+r*150,140,100,c,['blue','red','gold'][r]))],
 [tx('f_gold-13'),w=>{w.gone('*');w.z={};w.t={};w.r={}}],
 [tx('f_gold-14'),w=>w.zone('h',90,120,700,330,'#8a5a3b','a hair').zone('k',880,120,1.5,330,'#ffd24a','').txt('t','the skin',880,490)]]]],
10:[['lfp',tx('f_lfp-q'),tx('f_lfp-0'),tx('f_lfp-4'),[
 [tx('f_lfp-1'),w=>w.add('r','CoO',500,280).jig('r',5).add('o','O2',760,100,'',[640,250])],
 [tx('f_lfp-2'),w=>w.gone('*').add('f0','Fe',330,280,'2+').add('f1','Fe',670,280,'2+').add('p','P',500,280)&&around(500,280,58,4,.8).forEach((q,i)=>w.add('q'+i,'O',q[0],q[1]))],
 [tx('f_lfp-3'),w=>w.add('l','Li',330,400,'+').add('e','e',330,235,'−')&&w.to('l',330,515).to('e',330,70).ch('f0','3+').txt('t','iron: 2 plus becomes 3 plus',670,170)]]]]};
const factsFor=k=>[...(FACT[k]||[]).map(x=>'f_'+x[0]),...(k===3?['slide']:[])];
for(const k in FACT)for(const [id,q,an,h,b] of FACT[k])SC['f_'+id]={id:'f_'+id,q,bare:1,b:[[an,b[0][1]],...b.filter(x=>x[0]),...(h?[[h,null,'hook']]:[])]};
