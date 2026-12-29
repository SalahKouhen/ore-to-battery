import sys
d=sys.argv[1]; h=open(d+'/index.html',encoding='utf8').read()
play=r'''
onerror=(m,a,b)=>document.body.dataset.err=(document.body.dataset.err||'')+m+'@'+b+';';
(async()=>{const log=[],w=ms=>new Promise(r=>setTimeout(r,ms)),until=async(f,n=400)=>{while(!f()&&n--)await w(50);if(n<0)throw Error('timeout stage '+(s+1)+' step '+i)};
const pe=(el,t,x,y)=>el.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:1,button:0}));
Element.prototype.setPointerCapture=()=>{};
const mid=e=>{const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]};
const dragTo=(id,sel)=>{const b=document.querySelector(`[data-i=${id}]`);b.scrollIntoView({block:'end'});const a=mid(b),t=mid(document.querySelector(sel));pe(b,'pointerdown',...a);pe(b,'pointermove',a[0]+20,a[1]-20);pe(b,'pointermove',...t);pe(b,'pointerup',...t)};
try{for(let n=0;n<12;n++){const x=st();if(s!==n)throw Error('on stage '+s+' not '+n);
 if(x.bins){dragTo(x.items[0][0],`.bin:not([data-bin=${x.to?.[x.items[0][0]]||x.items[0][0]}])`);if($('say').className!=='bad')throw Error('wrong bin accepted');for(const q of x.items){dragTo(q[0],`[data-bin=${x.to?.[q[0]]||q[0]}]`);await w(60)}}
 else while(i<x.steps.length){const a=step(),was=i;if(a.d){const bad=x.items.find(q=>!placed[q[0]]&&q[0]!==a.d);if(bad&&!x.any){dragTo(bad[0],'#stage');if(i!==was)throw Error('wrong item accepted '+s)}dragTo(a.d,'#stage');if(i===was)throw Error('drop refused '+s+' '+a.d)}
  else if(a.k){const k=$('knob');k.value=a.k.max;k.dispatchEvent(new Event('input'));await w(900);if(i!==was)throw Error('too hot accepted');k.value=(a.k.lo+a.k.hi)/2;k.dispatchEvent(new Event('input'));await until(()=>i>was)}
  else if(a.c){for(let e=0;e<3;e++){const g=$('stage');g.scrollIntoView();const m=g.querySelector('svg').getScreenCTM(),at=t=>{const q=wire(t);return[q[0]*m.a+m.e,q[1]*m.d+m.f]};pe(g,'pointerdown',...at(0));for(let t=0;t<=1;t+=.05)pe(g,'pointermove',...at(t));if(ion[e]<1)throw Error('electron drag failed '+e);if(e===0){if(!$('pop').open)throw Error('no skin popup');log.push('skin popup');$('ok').click()}}$('auto').click();await until(()=>i>was)}
  else await until(()=>i>was)}
 await until(()=>$('pop').open);log.push((n+1)+' ok '+$('ph').textContent+(document.documentElement.scrollWidth>innerWidth?' WIDE':''));if(n===11)log.push('lithium home '+ion.filter(t=>t===0).length);$('ok').click();await w(50)}log.push('ALL PASSED')}catch(e){log.push('FAIL '+e.message)}document.title='R:'+log.join(' | ')})();'''
def out(n,js): open(f'{d}/{n}.html','w',encoding='utf8').write(h.replace('/*TEST*/',js))
out('play',play)
out('a','load(0)')
out('b','max=4;load(1);i=2;draw();say(S[1].steps[1].say)')
out('c','max=10;load(10);ion=[1,1,1,.45,0,0,0,0];draw()')
out('d','max=11;load(11);i=1;placed.lamp=1;ion=[1,1,1,1,.6,.2,0,0];draw()')
out('e','max=3;load(3);i=3;draw();kv=60;scene()')
out('f','max=10;load(10);ion[0]=1;draw();settled(0)')
