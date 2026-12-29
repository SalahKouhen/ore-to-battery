import os,re
os.makedirs('../test',exist_ok=True)
h=open('index2.html',encoding='utf8').read()
old=open('mk.py',encoding='utf8').read()
play=old.split("play=r'''")[1].split("'''")[0]
def r(a,b):
    global play
    assert a in play,a[:50]; play=play.replace(a,b)
r("await w(60)}}","await w(950);await goOn()}}")
r("(async()=>{const log=[]","window.speechSynthesis.speak=()=>{};let seen=new Set(),paints=0;const w=ms=>new Promise(r=>setTimeout(r,ms));const goOn=async()=>{let g=0;while(V&&V.k!=='made'&&g++<400){if(V.k==='geo'){if(!$('gt').textContent)throw Error('empty globe text');seen.add('geo:'+cid()+V.b);if(!$('gp').hidden&&!$('gp').querySelector('img').src.startsWith('data:image/jpeg'))throw Error('no photo');if($('gnext'))$('gnext').click();else if($('gphoto'))$('gphoto').click();else if(!V.g.hit)$('gshow').click();await w(40);continue}seen.add(V.k+':'+cid());if(V.k!=='card'&&!$('mc').textContent)throw Error('empty text '+cid());paints++;if(V.k==='quiz'){if(V.rev)$(g%5?'vyes':'vno').click();else $('vrev').click()}else if(V.k==='card')$('vput').click();else $('vnext').click();await w(4)}};(async()=>{const log=[]")
r("else while(i<x.steps.length){const a=step(),was=i;if(a.d){","else while(i<x.steps.length){const a=step(),was=i;await goOn();if(a.d){const card=document.querySelector(`[data-i=${a.d}]`);card.click();if(!V||V.k!=='card')throw Error('no card '+a.d);await goOn();")
r("if(e===0){if(!$('pop').open)throw Error('no skin popup');log.push('skin popup');$('ok').click()}","if(e===0){await until(()=>V);log.push('skin '+V.list);await goOn()}")
r("else if(a.k){","else if(a.k?.game){const go=()=>$('stoke').click();for(let q=0;q<400&&!V;q++){go();await w(40)}if(V?.k!=='ruin'||$('mp').hidden===!!SPIC[a.k.game+'-0'])throw Error('overheating did not ruin it');$('vagain').click();if(V||kv!==20)throw Error('no fresh start');go();for(let q=0;q<900&&!H.over;q++)await w(50);if(!H.over||i!==was||!$('say').textContent.includes(a.k.low))throw Error('cold: '+$('say').textContent);go();for(let q=0;q<900&&i===was;q++){if(H&&kv+H.q<(a.k.lo+a.k.hi)/2)go();await w(40)}if(i===was)throw Error('kiln not won');log.push('heating game '+a.k.game)}\n  else if(a.k){")
r("else await until(()=>i>was)}\n","else await until(()=>i>was);await w(1500);await goOn()}\n")
i=play.index(" await until(()=>$('pop').open);");j=play.index("}log.push('ALL PASSED')")
play=play[:i]+" await until(()=>{if(V&&V.k!=='made')goOn();return V&&V.k==='made'});log.push((n+1)+' '+$('mq').textContent+(document.documentElement.scrollWidth>innerWidth?' WIDE':''));if(n===11)log.push('lithium home '+ion.filter(t=>t===0).length+' scenes '+[...seen].filter(x=>x.startsWith('sc')).length+' of '+Object.values(SC).filter(x=>!x.bare||x.id.startsWith('f_')).length+' paints '+paints);{const sec=h=>h.s===n&&/shop|sc/.test(h.k),A=hist.filter(sec).length,Y=synth(n).filter(sec).length,e=at,f=hist.findIndex(h=>h.s===n);if(A!==Y){const y=synth(n).filter(sec).map(ek),z=hist.filter(sec).map(ek);throw Error('timeline has '+A+' states, not '+Y+' EXTRA '+z.filter(q=>!y.includes(q)).join(' ').slice(0,700)+' MISSING '+y.filter(q=>!z.includes(q)).join(' ').slice(0,400))};let sh=0;while(at>f){const was=at;move(-1);if(at!==was-1||ek(nowAt())!==ek(hist[at]))throw Error('back is wrong at '+was);if(!V){sh++;if(document.querySelectorAll('#tray .item').length!==(step()?.k||step()?.c?0:x.items.length-Object.keys(placed).length))throw Error('tray wrong at '+at)}}while(at<e){const was=at;move(1);if(at!==was+1)throw Error('forward is wrong at '+was)}if(V?.k!=='made')throw Error('not at the end');log.push('back over '+(e-f)+' pages, '+sh+' workshop screens')}$('vgo').click();await w(50);await goOn();await w(50)"+play[j:]
r("for(let n=0;n<12;n++){const x=st();","for(let n=0;n<12;n++){const x=st();await goOn();")
raf="window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),16);window.cancelAnimationFrame=clearTimeout;"
def out(n,js): open(f'../test/{n}.html','w',encoding='utf8').write(h.replace("start(hot?.data);\n","start(hot?.data);\n"+js+"\n") if "start(hot?.data);\n" in h else 1/0)
half="for(let n=0;n<12;n++){const x=st()"
assert half in play
for k,(a,b) in enumerate([(0,4),(4,8),(8,12)]):
    out(f'q{k}',raf+play.replace(half,f"max={a};load({a});for(let n={a};n<{b};n++){{const x=st()"))
grid="""document.body.innerHTML='';document.body.style.cssText='display:grid;grid-template-columns:repeat(6,330px);gap:3px;background:#000';const ids=Object.keys(SC).slice(%d,%d);ids.forEach(id=>{const d=document.createElement('div');d.innerHTML='<canvas style="width:330px;height:172px;display:block"></canvas><small style="color:#fff;font:13px sans-serif">'+id+'</small>';document.body.append(d);let b=0;SC[id].b.forEach((x,i)=>{if(x[1])b=i});Stage(d.firstChild).set(id,b)})"""
grid="let TT=performance.now();window.requestAnimationFrame=f=>setTimeout(()=>f(TT+=0.6),4);"+grid
for k in range(3): out(f"g{k}",grid%(k*42,k*42+42))
