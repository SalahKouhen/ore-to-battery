/* ---------- the globe: where each ore is dug up, then a real photo of a mine ---------- */
/* the rock and what comes out of it, beside each mine photo */
const OREPIC={
li:[{k:'li_o',cap:tx('p.li_o'),alt:'A pale brown, splintery lump of spodumene',by:'Robert M. Lavinsky, CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Spodumene-usa59abg.jpg'},{k:'li_m',cap:tx('p.li_m'),alt:'Three grey slabs of lithium metal',by:'Dnn87, CC BY 3.0',url:'https://commons.wikimedia.org/wiki/File:Limetal.JPG'}],
co:[{k:'co_o',cap:tx('p.co_o'),alt:'A black, bubbly lump of heterogenite with green patches',by:'Robert M. Lavinsky, CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Heterogenite-Chrysocolla-131666.jpg'},{k:'co_m',cap:tx('p.co_m'),alt:'A small shiny block of cobalt above a ruler',by:'Alchemist-hp, CC BY-SA 3.0 DE',url:'https://commons.wikimedia.org/wiki/File:Kobalt_13g.jpg'}],
oil:[{k:'oil_o',cap:tx('p.oil_o'),alt:'A brown glass bottle and a small beaker of thick black oil',by:'Nefronus, CC0, cropped',url:'https://commons.wikimedia.org/wiki/File:Petroleum_sample.jpg'},{k:'coke_o',cap:tx('p.coke_o'),alt:'Rough black lumps, from the size of a grain to the size of a pebble',by:'Roman M., CC BY-SA 2.5 SI, cropped',url:'https://commons.wikimedia.org/wiki/File:Petrolkoks_IMG_6160.jpg'}],
cu:[{k:'cu_o',cap:tx('p.cu_o'),alt:'Brassy gold crystals of chalcopyrite on grey rock',by:'Robert M. Lavinsky, CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Chalcopyrite-199453.jpg'},{k:'cu_m',cap:tx('p.cu_m'),alt:'A round slice of copper with long crystals pointing to the middle',by:'Alchemist-hp, CC BY-SA 3.0 DE',url:'https://commons.wikimedia.org/wiki/File:Cu-Scheibe.JPG'}],
al:[{k:'al_o',cap:tx('p.al_o'),alt:'A rust red lump of bauxite',by:'saphon, CC BY-SA 1.0',url:'https://commons.wikimedia.org/wiki/File:Bauxite_h%C3%A9rault.JPG'},{k:'al_m',cap:tx('p.al_m'),alt:'A silvery bar of aluminium',by:'Romary, CC BY 2.5',url:'https://commons.wikimedia.org/wiki/File:Lingot_aluminium.jpg'}]};
/* pages that show a photo in place of the atoms */
const SPIC={'f_brine-4':{k:'ponds',fit:1,cap:tx('p.ponds'),alt:'Hundreds of rectangular ponds in white, pale blue and green, on a brown salt flat, seen from above',by:'NASA, public domain, cropped',url:"https://commons.wikimedia.org/wiki/File:Lithium_Ponds_of_Chile%27s_Salar_de_Atacama_(SVS15006).jpg"},
'f_brine-0':{k:'uyuni',cap:tx('p.uyuni'),alt:'A flooded salt flat that mirrors a blue sky with white clouds, all the way to the horizon',by:'Otávio Nogueira, CC BY 2.0',url:'https://commons.wikimedia.org/wiki/File:Salar_de_Uyuni-5_(53641294827).jpg'},
'x_sep-0':{k:'shrunk',fit:1,cap:tx('p.shrunk'),alt:'A small wrinkled white square of plastic film above a ruler, inside a larger red outline',by:'Hwang and others 2024, CC BY 4.0, cropped',from:'Polymers',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11436061/#polymers-16-02627-f003'},
'x_kiln-0':{fit:1,k:'glass',cap:tx('p.glass'),alt:'Grey microscope picture: cracked grains held together by a smooth grey mass that has flowed around them',by:'Fosu and others 2021, CC BY 4.0, cropped',from:'Materials',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8658623/#materials-14-07423-f007'}};
/* what a ruined batch looks like */
const ruin=(id,f)=>SC[id]={id,q:tx(id+'-q'),bare:1,b:[[tx(id+'-0'),f]]};
ruin('x_kiln',w=>w);
ruin('x_coo',w=>{seqN(3).forEach(j=>seqN(6).forEach(i=>w.add('a'+j+i,(i+j)%2?'O':'Co',330+i*66,270+j*68,(i+j)%2?'2−':'2+')));w.add('g0','O2',300,70,'',[400,270]).add('g1','O2',560,50,'',[530,270]).add('g2','O2',780,90,'',[660,270]).jig('g*',5)});
ruin('x_lco',w=>w.add('a','CoO',500,250).add('b','CoO',500,470).add('l0','Li',395,360,'+').add('l1','Li',290,60,'',[290,360]).add('l2','Li',500,40,'',[500,360]).add('l3','Li',640,100,'',[605,360]).add('l4','Li',800,60,'',[710,360]).jig('l*',5));
ruin('x_sep',w=>w);
const GEO=[
{k:'li',c:'Australia',at:[134,-25],go:[60,10],hint:tx('h.li'),by:'Calistemon, CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Open_pit_of_the_Greenbushes_mine,_January_2026_05.jpg',alt:'A huge open pit cut into grey rock in steps, with green trees at the edge',
 q:tx('g_li-q'),ask:tx('g_li-0'),a:tx('g_li-1')},
{k:'co',c:'the Democratic Republic of the Congo',at:[23.5,-3],go:[-40,15],hint:tx('h.co'),by:'International Institute for Environment and Development, CC BY 2.5',url:'https://commons.wikimedia.org/wiki/File:Artisanal_cobalt_miners_in_the_Democratic_Republic_of_Congo.jpg',alt:'Two miners loading and carrying sacks of cobalt ore by hand',
 q:tx('g_co-q'),ask:tx('g_co-0'),a:tx('g_co-1')},
{k:'oil',it:'c',pic:'Oil pump photo: ',see:'See an oil field',c:'Russia',at:[95,62],go:[20,30],hint:tx('h.oil'),by:'Roman Kudryavtsev, CC0, cropped',url:'https://commons.wikimedia.org/wiki/File:Nizhnevartovsk,_lake_Kymyl_area.jpg',alt:'Two oil pumps shaped like nodding hammers, black against a yellow evening sky',
 q:tx('g_oil-q'),ask:tx('g_oil-0'),a:tx('g_oil-1')},
{k:'cu',c:'Chile',at:[-70,-27],go:[20,10],hint:tx('h.cu'),by:'Diego Delso, CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Mina_de_Chuquicamata,_Calama,_Chile,_2016-02-01,_DD_110-112_PAN.JPG',alt:'A very large open pit copper mine in a desert, with roads winding down its steps',
 q:tx('g_cu-q'),ask:tx('g_cu-0'),a:tx('g_cu-1')},
{k:'al',c:'Guinea',at:[-11,10.5],go:[70,10],hint:tx('h.al'),by:'Aboubacarkhoraa, CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Transport_de_Bauxite_a_Boffa.jpg',alt:'A long conveyor belt crossing red earth, carrying bauxite',
 q:tx('g_al-q'),ask:tx('g_al-0'),a:tx('g_al-1')}];
GEO.forEach(g=>SC['g_'+g.k]={id:'g_'+g.k,q:g.q,bare:1,geo:1,b:[[g.ask,null],[g.a,null]]});
/* ---------- the supply chain: after a stage, follow the metal to where most of that work is done ----------
 n: the stage it comes after; arcs: lines [from,to]; at: where the globe ends up [lon,lat,zoom]; tap: ask for the country first */
const PLACE={gre:['Greenbushes',116.1,-33.9,1],kol:['Congo',25.5,-10.7,1],chu:['Chuquicamata',-68.9,-22.3,1],bof:['Boffa',-14,10.2,1],sam:['Samotlor',76.7,61.1,-1],bao:['Inner Mongolia',110,41,1],
 xin:['Xinyu',114.9,27.8,1],quz:['Quzhou',118.9,28.9,-1],gui:['Guixi',117.2,28.3,1],gon:['Gongyi',113,34.8,-1],nin:['Ningde',119.5,26.7,1],eu:['Europe',10,51,-1],us:['United States',-98,39,-1],af:['',0,0,0]};
const TRIP=[
{k:'tli',n:1,tap:1,c:'China',hint:tx('h.tli'),go:[125,-15,1.2],at:[116,3,1.15],arcs:['gre-xin'],btn:'Follow the lithium',
 q:tx('g_tli-q'),a:[tx('g_tli-0'),tx('g_tli-1')]},
{k:'tco',n:2,tap:1,c:'China',hint:tx('h.tco'),go:[35,-5,1.2],at:[75,12,1.1],arcs:['kol-quz'],btn:'Follow the cobalt',
 q:tx('g_tco-q'),a:[tx('g_tco-0'),tx('g_tco-1')]},
{k:'tcu',n:3,tap:1,c:'China',hint:tx('h.tcu'),go:[-70,-15,1.2],at:[165,22,1.05],arcs:['chu-gui'],btn:'Follow the copper',by:'MNXANL, CC BY-SA 4.0, cropped',url:'https://commons.wikimedia.org/wiki/File:201612_Guixi_Smelter_of_Jiangxi_Copper_Corporation.jpg',alt:'Tall striped chimneys and thick white smoke behind blocks of flats',
 q:tx('g_tcu-q'),a:[tx('g_tcu-0'),tx('g_tcu-1'),tx('g_tcu-2')]},
{k:'tal',n:4,tap:1,c:'China',hint:tx('h.tal'),go:[5,10,1.2],at:[50,25,1.05],arcs:['bof-gon'],btn:'Follow the aluminium',by:'Ischek, CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:%D0%A6%D0%B5%D1%85_%D1%8D%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%BE%D0%BB%D0%B8%D0%B7%D0%BD%D1%8B%D1%85_%D0%B2%D0%B0%D0%BD%D0%BD_%D0%B4%D0%BB%D1%8F_%D0%B2%D1%8B%D0%BF%D0%BB%D0%B0%D0%B2%D0%BA%D0%B8_%D0%B0%D0%BB%D1%8E%D0%BC%D0%B8%D0%BD%D0%B8%D1%8F_%D1%81_%D1%81%D0%B8%D0%BB%D0%BE%D0%B9_%D1%82%D0%BE%D0%BA%D0%B0_400_%D0%9A%D0%90_%D0%B2_%D0%BF%D1%80%D0%BE%D0%BC%D1%8B%D1%88%D0%BB%D0%B5%D0%BD%D0%BD%D0%BE-%D0%B8%D0%BD%D0%BD%D0%BE%D0%B2%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D0%BE%D0%BC_%D0%BF%D0%B0%D1%80%D0%BA%D0%B5_%22%D0%AE%D0%B9%D0%BB%D1%8F%D0%BD%D1%8C%22_%D0%B2_%D0%B3._%D0%93%D1%83%D0%BD%D1%8A%D0%B8_(%D0%9A%D0%B8%D1%82%D0%B0%D0%B9).jpg',alt:'A very long white factory shed with a blue roof, beside a road and lawns',
 q:tx('g_tal-q'),a:[tx('g_tal-0'),tx('g_tal-1'),tx('g_tal-2')]},
{k:'tc',n:5,tap:1,c:'China',hint:tx('h.tc'),go:[70,45,1.2],at:[95,50,1.5],arcs:['sam-bao'],btn:'Follow the oil',
 q:tx('g_tc-q'),a:[tx('g_tc-0'),tx('g_tc-1')]},
{k:'tox',n:6,tap:1,c:'China',hint:tx('h.tox'),go:[105,20,1.3],at:[117,28.6,6],arcs:['xin-quz'],btn:'Follow the powders',
 q:tx('g_tox-q'),a:[tx('g_tox-0'),tx('g_tox-1')]},
{k:'tcell',n:7,tap:1,c:'China',hint:tx('h.tcell'),go:[105,20,1.1],at:[118,33,2.8],mute:['gui','xin'],arcs:['xin-quz','quz-nin','gui-nin','gon-nin','bao-nin'],btn:'Follow all the parts',by:'Giorno2, CC BY-SA 4.0, cropped',url:'https://commons.wikimedia.org/wiki/File:CATL_Arnstadt.jpg',alt:'A long grey factory with the letters CATL on its wall, behind a mown field',
 q:tx('g_tcell-q'),a:[tx('g_tcell-0'),tx('g_tcell-1'),tx('g_tcell-2')]},
{k:'tend',n:10,tap:1,c:'China',hint:tx('h.tend'),go:[118,30,2],at:[60,35,1],arcs:['gre-xin','kol-quz','sam-bao','chu-gui','bof-gon','xin-quz','quz-nin','gui-nin','gon-nin','bao-nin','nin-eu','nin-us'],btn:'Follow the finished battery',
 q:tx('g_tend-q'),a:[tx('g_tend-0'),tx('g_tend-1')]}];
TRIP.forEach(g=>{g.trip=1;SC['g_'+g.k]={id:'g_'+g.k,q:g.q,bare:1,geo:1,b:g.a.map(x=>[x,null])}});
/* the opening: title slide and contents */
const INTRO={title:tx('n.title'),tap:tx('n.tap'),head:tx('n.head'),
l1:tx('n.l1'),
l2:tx('n.l2'),
l3:tx('n.l3'),
l4:tx('n.l4'),
l5:tx('n.l5'),go:tx('n.go'),
wt:tx('n.wt'),wy:tx('n.wy'),wc:tx('n.wc'),wl:tx('n.wl'),wm:tx('n.wm'),wb:tx('n.wb'),wd:tx('n.wd')};
const INTROPIC=[['rock','#cbd8c4','#f3c9de'],['roll','#d07a43'],['pile','#565a63'],['can'],['lamp']];
/* what the globe says after a tap; * is the country */
const GMSG={wrong:tx('m.wrong'),sea:tx('m.sea'),yes:tx('m.yes')};
/* tapping a material shows only what it is made of: no text, no voice. Materials not listed here show the first picture of their card, without its labels */
const HINT={
/* a cell with a pump over its hole: the gas goes up the pipe, then two aluminium atoms close the hole, and again */
i_seal:w=>{w.zone('l',280,370,440,120,'#fbe9a9','').zone('a',250,200,30,320,'#c9d0da','').zone('b',720,200,30,320,'#c9d0da','').zone('c',250,490,500,30,'#c9d0da','').zone('d',250,200,180,30,'#c9d0da','').zone('e',570,200,180,30,'#c9d0da','').zone('p',418,0,12,180,'#8b95a8','').zone('q',570,0,12,180,'#8b95a8','').add('s0','sol',355,425).add('s1','sol',645,425);
 seqN(3).forEach(i=>w.add('g'+i,'CO2',500,300).fly('g'+i,t=>{const u=(t%7-i*.9)/2.2;return u<0||u>1?[500,-90,0]:[500,410-500*u,1]}));
 seqN(2).forEach(i=>w.add('k'+i,'Al',466+i*68,215).fly('k'+i,t=>{const u=t%7;return u<4.4?[466+i*68,-60,0]:[466+i*68,-60+275*Math.min(1,(u-4.4)/.9),1]}))},
i_water:w=>w.water('w',[[250,190],[430,350],[610,190],[770,350]]),
i_air:w=>w.add('o0','O2',280,190).add('o1','O2',520,340).add('o2','O2',740,200),
i_spod:w=>[330,500,670].forEach((x,i)=>w.add('c'+i,'tight',x,280).add('l'+i,'Li',x,280,'+')),
i_hete:w=>w.add('r0','CoO3',500,205).add('r1','CoO3',500,355).grid('h','H',290,280,6,1,84,0),
i_grap:w=>w.add('s0','sheet',500,160).add('s1','sheet',500,280).add('s2','sheet',500,400),
i_chal:w=>seqN(3).forEach(j=>seqN(7).forEach(i=>w.add('a'+j+i,(i+j)%2?'S':(i+2*j)%4<2?'Cu':'Fe',230+i*90,170+j*110))),
i_baux:w=>{w.add('a','Al',500,280,'3+');around(500,280,78,6).forEach((q,i)=>w.add('o'+i,'OH',q[0],q[1],'−'));w.add('f0','Fe',180,200).add('f1','Fe',820,360).add('p0','O',228,210).add('p1','O',772,350)}};
/* pictures for the last two pages of the claw: haem, and the arcade machine */
SC.claw.b[4][1]=w=>w.gone('*').noz('w').noz('o').add('hm','heme',500,280).jig('hm',.6).txt('hl','haem, the part of haemoglobin that holds the iron',500,543);
SC.claw.b[5][1]=w=>{const E=(t,a,b)=>{const u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u)},X=t=>200+300*E(t,.6,2),Y=t=>120+288*E(t,2.2,3.7)-288*E(t,4.3,6);
 w.gone('hm').not('hl').zone('w',0,300,1000,260,'#7c3d6b','water').zone('o',0,0,1000,300,'#8a5a22','oil').add('t0','Co',220,440,'2+').add('t1','Co',360,440,'2+').add('t3','Co',640,440,'2+').add('t4','Co',780,440,'2+').add('t2','Cu',500,440,'2+').add('kc','clawd',200,120).jig('*',.6);
 w.fly('t2',t=>[500,440-288*E(t,4.3,6)]).fly('kc',t=>[X(t),Y(t)],1)};

/* limestone and quicklime, for the page after the roasting */
SC.breathe.b[4][1]=w=>{w.gone('*').add('ca','Ca',150,270,'2+').add('cc','CO3',250,270,'2−').arr('a',360,270,470,270).add('cb','Ca',560,270,'2+').add('co','O',628,270,'2−').add('cg','CO2',850,200).fly('cg',t=>[850,320-(t%3)*93]).txt('t0','limestone, CaCO₃',200,400).txt('t1','quicklime, CaO',594,400).txt('t2','carbon dioxide, CO₂',850,470);w.light=null};
/* ---------- the picture on an answer page: the pages of the scene, played over and over ---------- */
/* a scene can have its own list in .loop, when the pages alone do not show what matters */
const loopOf=id=>SC[id].loop||SC[id].b.filter(x=>x[1]&&!x[2]).map(x=>x[1]);
const buildW=(L,n)=>{const w=new World();L.slice(0,n+1).forEach((f,i)=>{w.beat=i;f(w)});return w};
SC.breathe.loop=[
 w=>w.add('a','Co',330,330,'2+').add('b','Co',600,330,'2+').add('c','CO3',420,330).add('d','CO3',690,330).jig('*',6),
 w=>w.turn('c',[['g0','CO2',420,120],['o0','O',395,330]]).turn('d',[['g1','CO2',690,120],['o1','O',665,330]]).txt('t0','carbon dioxide leaves',555,40),
 w=>w.not('t0').to('g0',420,-90).to('g1',690,-90).add('x','O2',500,170,'',[500,-60]).txt('t1','oxygen comes in',500,90),
 w=>w.not('t1').turn('x',[['y0','O',462,330],['y1','O',533,330]]).ch('b','3+')];
SC.swim.loop=[
 w=>w.add('l','Li',200,270,'+').add('s','SO4',300,280,'2−').add('k','cage',790,270).add('v0','H2O',60,80).add('v1','H2O',200,60).add('v2','H2O',60,470).add('v3','H2O',210,490).add('v4','H2O',350,80).face('v*','l').add('x0','H2O',620,70).add('x1','H2O',950,70).add('x2','H2O',620,480).add('x3','H2O',950,480).jig('*',2.5),
 w=>{[[2.3],[3.3],[4.3],[1.35],[5.25]].forEach(([a],i)=>w.to('v'+[2,0,1,3,4][i],200+Math.cos(a)*88,270+Math.sin(a)*88));w.to('x0',680,160).to('x1',900,160).to('x2',680,380).to('x3',900,380)},
 w=>w.by('v*',-50,0).to('l',150,270).to('s',430,280).jig('x*',6).jig('k',5).txt('t0','pulled apart',270,520).txt('t1','nothing moves',790,520)];
SC.gift.loop=[
 w=>{w.add('b','Co',300,270,'3+');around(300,270,64,6).forEach((q,i)=>w.add('q'+i,'O',q[0],q[1],'−'));w.add('s','SO2',720,270).add('e','e',650,230,'−').txt('t0','sulfur dioxide, SO₂',720,370);seqN(12).forEach(i=>w.add('h'+i,'H',90+i*75,520,'+'));w.txt('t1','hydrogen from the acid',720,470)},
 w=>w.to('e',300,270).ch('b','2+'),
 w=>{w.gone('e').not('t1');around(300,270,122,12,.26).forEach((q,i)=>w.to('h'+[2,1,0,3,4,5,6,7,8,9,10,11][i],q[0],q[1]))},
 w=>{w.gone('h*').each('q*',(o,i)=>{w.mv(o);const q=around(300,270,175,6)[i];o.x=q[0];o.y=q[1];o.ty='H2O';o.ch=''}).txt('t2','water, H₂O',300,520)},
 w=>w.to('b',560,430).gone('s').add('t','SO4',720,270,'2−').txt('t0','sulfate, SO₄',720,370)];
/* light bouncing off the free electrons of a metal */
SC.slide.b[3][1]=w=>w.gone('*').not('a').grid('q','Cu',150,330,8,3,100,80).grid('z','e',200,300,7,1,100,0,'−').jig('z*',5).shine([[250,20],[500,270],[750,20]],2.4);
{const foil=(id,ty)=>ruin(id,w=>[3,3,2,1,1,2,4,4,3,1,0,1,2,3].forEach((n,i)=>seqN(n).forEach(j=>w.add('f'+i+'_'+j,ty,110+i*60,280+(j-(n-1)/2)*58))));
foil('x_cufoil','Cu');foil('x_alfoil','Al')}
/* two more pages after the aluminium question: how much energy, how much carbon dioxide */
SC.hall.b.push([tx('hall-5'),null],
 [tx('hall-6'),
 w=>{w.gone('*').noarr('u').noz('n').noz('c');[0,1,2,3].forEach(j=>w.add('b'+j,'Al',230+(j%2)*84,230+(j>>1)*84));[0,1,2].forEach(j=>w.add('d'+j,'CO2',700,170+j*105));w.txt('a','4 aluminium',272,410).txt('b','3 carbon dioxide',700,470)}]);
SPIC['hall-5']={fit:1,k:'kettle',cap:'',alt:'A cartoon person sits waiting beside a steaming kettle while the hands of the clock on the wall spin round'};
SPIC['lift-3']={fit:1,k:'kilo',cap:'',alt:'A one kilogram weight is lifted by one metre'};
SPIC['lift-4']={fit:1,k:'elephant',cap:'',alt:'A phone battery runs empty while it lifts an elephant of 6,000 kilograms by one metre'};
/* the answer page: the acid at work, then the whole round of water and acid */
SC.eats.loop=[0,1,3].map(i=>SC.eats.b[i][1]);
SPIC['i_mill-0']={fit:1,k:'mill',cap:'',alt:'A drum with a spinning rotor inside, and grains tumbling between the two'};
/* the question round asks this instead of the title */
SC.grap.qz=tx('grap-z');SC.f_drum.qz=tx('f_drum-z');
/* the map behind the globe button (map.js) */
SC.g_map={id:'g_map',q:tx('g_map-q'),bare:1,geo:1,b:[[tx('g_map-0'),null]]};
/* the pages with the outline of the battery, before the stages that make its parts (plan.js) */
for(const[n,q,...b]of[
 [4,tx('b_4-q'),tx('b_4-0'),tx('b_4-1')],
 [5,tx('b_5-q'),tx('b_5-0')],
 [6,tx('b_6-q'),tx('b_6-0')],
 [7,tx('b_7-q'),tx('b_7-0'),tx('b_7-1')],
 [8,tx('b_8-q'),tx('b_8-0')],
 [9,tx('b_9-q'),tx('b_9-0')]
])SC['b_'+n]={id:'b_'+n,q,bare:1,b:b.map(x=>[x,null])};
/* what the battery button shows */
SC.b_now={id:'b_now',q:tx('b_now-q'),bare:1,b:[[tx('b_now-0'),null]]};
SC.b_full={id:'b_full',q:tx('b_full-q'),bare:1,b:[[tx('b_full-0'),null]]};
SPIC['f_dug-0']={k:'c_o',cap:tx('p.c_o'),alt:'A dark grey, shiny lump of graphite',by:'Robert M. Lavinsky, CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Graphite-233436.jpg'};
ruin('x_graph',w=>{w.add('s0','sheet',500,430).add('s1','short',330,330);seqN(9).forEach(i=>w.add('c'+i,'C',120+i*95,90+(i*67)%130,'',[300+i*50,330]));w.jig('c*',6)});
SPIC['f_gold-0']={fit:1,k:'gold_discs',cap:tx('p.gold_discs'),alt:'Six round discs of graphite: grey, blue-grey, plum, orange, gold and bright gold',by:'Bolsinger and others 2025, CC BY 4.0, cropped, labels added',from:'Advanced Energy and Sustainability Research',url:'https://doi.org/10.1002/aesr.202500181'};
SPIC['f_gold-13']={fit:1,k:'gold_grains',cap:tx('p.gold_grains'),alt:'Grains of graphite under a microscope: grey, then blue and pink, then pink, then gold',by:'Bolsinger and others 2025, CC BY 4.0, cropped, labels added',from:'Advanced Energy and Sustainability Research',url:'https://doi.org/10.1002/aesr.202500181'};
SPIC['glow-2']={k:'dipole',fit:1,clip:'inset(4.4% 0 0 0)',pre:'Animation',cap:tx('p.dipole'),alt:'Glowing green rings spreading out from two small dots',by:'Jacopo Bertolotti, CC0, cropped',url:'https://commons.wikimedia.org/wiki/File:Electric_dipole_radiation.gif'};
/* salty water put into the cell */
SC.x_hf={id:'x_hf',q:tx('x_hf-q'),b:[
 [tx('x_hf-q')+' '+tx('x_hf-0'),null],
 [tx('x_hf-1'),w=>w.zone('k',0,190,1000,80,'#f5cba9','skin').zone('u',0,270,1000,290,'#a8413f','inside your body').grid('h','HF',230,440,4,1,175,0).each('h*',(o,i)=>{o.from=[o.x,70];o.y=i%2?440:360})],
 [tx('x_hf-2'),w=>w.noz('k').zone('u',0,0,1000,560,'#a8413f','your blood').gone('h*').add('c0','Ca',300,280,'2+').add('c1','Ca',700,280,'2+').add('f0','F',252,280,'−',[230,360]).add('f1','F',348,280,'−',[405,440]).add('f2','F',652,280,'−',[580,360]).add('f3','F',748,280,'−',[755,440])]]};
SPIC['x_hf-0']={fit:1,k:'fumes',cap:'',alt:'White fumes with a skull and crossbones, labelled hydrogen fluoride, rise out of a battery full of water'};

/* where else for bauxite: the pull between two charges against their distance, with the graph right under them */
SC.baux.b[3][1]=w=>{const X=t=>405-215*Math.cos(t*.8);w.gone('*').add('g0','Al',100,90,'3+').add('g1','OH',190,90,'−').fly('g1',t=>[X(t),90]).txt('t0','pull',62,190).txt('t1','distance',500,530).txt('t2','pull ∝ 1 ÷ distance²',800,250);w.plot={x0:100,y0:490,x1:900,y1:165,f:x=>300*(90/(x-100))**2,at:X}};
SC.baux.b[4][1]=w=>{w.o={};w.t={};w.plot=null;SC.baux.b.slice(0,3).forEach(x=>x[1](w))};
