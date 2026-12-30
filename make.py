"""One command for everything around the game. Every word of the game is in src/texts.json, by its id.
  python make.py          check, sources, all three versions, test pages, the lines of the voice page (a few seconds)
  python make.py merge edits.json [lines.txt]
                          bring texts typed in the debug panel, or on the voice page (its "lines" rows, one JSON per line), into texts.json
  python make.py voice    the computer voice for lines whose words changed (made on the Mac). Can wait: until then the voice page says which words it reads
  python make.py send     the debug game to the Mac, and what is typed there back into old/edits
  python make.py test     all browser tests: on the Mac, four at a time, except `voice` and `phone`, which need the recordings (or: test play map ...)
  python make.py testhere the same on the laptop, two at a time, for when the Mac is away (its memory is short)"""
import hashlib,json,os,re,subprocess,sys,time
from concurrent.futures import ThreadPoolExecutor
R=os.path.dirname(os.path.abspath(__file__));os.chdir(R);sys.stdout.reconfigure(encoding='utf8')
PY=sys.executable;VPY=os.path.expandvars(r'%LOCALAPPDATA%\voice-venv\Scripts\python.exe');TMP=os.environ.get('TEMP','/tmp')
load=lambda f:json.load(open(f,encoding='utf8'))
def save(f,o,**k):open(f,'w',encoding='utf8',newline='\n').write(json.dumps(o,ensure_ascii=False,**k)+('\n' if k.get('indent') else ''))
def run(cmd,cwd='.',show=lambda o:o.strip().splitlines()[-1:],ok=lambda o:True,**k):
    p=subprocess.run(cmd,cwd=cwd,capture_output=True,text=True,encoding='utf8',errors='replace',**k);o=p.stdout
    for l in show(o):print('  '+l)
    if p.returncode or not ok(o):sys.exit(f'STOPPED at {" ".join(map(str,cmd))}\n{o[-1500:]}\n{p.stderr[-1500:]}')
    return o
def mac(cmd,inp=None,tries=8):
    """the Mac's Wi-Fi drops now and then, so keep trying"""
    for n in range(tries):
        p=subprocess.run(['ssh','-o','ConnectTimeout=5','mac',cmd],input=inp,capture_output=True)
        if p.returncode!=255:break
        time.sleep(2)
    if p.returncode:sys.exit('The Mac: '+(p.stderr or p.stdout).decode('utf8','replace')[-600:])
    return p.stdout

def build():
    run(['node','check.js'],'src')
    run([PY,'verify.py'],'sources',lambda o:[l for l in o.splitlines() if 'SOURCED' in l],lambda o:'ALL TEXTS SOURCED' in o);run([PY,'links.py'],'sources',lambda o:[])
    run([PY,'build.py','play','debug','follow'],'src');run([PY,'pages.py'],'test/tools');lines()
def lines():
    """voice-page/pub: its page and lines.json. A line keeps its old computer voice until 'voice' is run, with the words that voice says"""
    new=os.path.join(TMP,'otb-lines.json');run(['node','voicelines.mjs',new],'test/tools',lambda o:[o.split(' lines;')[0]+' voice lines'])
    J=load(new);old={l['id']:l for l in load('voice-page/pub/lines.json')['lines']} if os.path.exists('voice-page/pub/lines.json') else {};late=[]
    for l in J['lines']:
        o=old.get(l['id'],{});v=o.get('v')
        if v:
            said=v[4] if len(v)>4 else o['text'];l['v']=v[:4]+([said] if said!=l['text'] else [])
        if not v or len(l['v'])>4:late.append(l['id'])
    # t: the take in the game, and whether its page still has the words it was made for
    M='voice-page/mine/mine.json';flat=lambda t:re.sub('[^a-z0-9]+','',t.lower());M=load(M) if os.path.exists(M) else {}
    for l in J['lines']:
        if l['id'] in M:m=M[l['id']];l['t']=[m['take'],int(flat(m['words'])==flat(l['text']))]
    save('voice-page/pub/lines.json',J,separators=(',',':'));open('voice-page/pub/index.html','w',encoding='utf8',newline='\n').write(open('voice-page/index.html',encoding='utf8').read())
    if M:
        W={l['id']:l['text'] for l in J['lines']}
        print('  own voice:',len(M),'lines | words changed since, so not used:',[k for k,m in M.items() if k in W and flat(m['words'])!=flat(W[k])] or 'none')
    if late:print(f"  computer voice still to be made for {len(late)}: {' '.join(late[:12])}  (python make.py voice)")
def voice():
    J=load('voice-page/pub/lines.json');C={}
    for l in J['lines']:
        t=f"voice-page/clips/{l['id']}.txt"
        if not os.path.exists(t) or open(t).read().split()[0]!=hashlib.md5(l['text'].encode()).hexdigest()[:8]:C[l['id']]=l['text']
    print(len(C),'lines to read')
    if C:
        W='cd ~/ore-to-battery-tv/voice-page/w && ';mac(W+'cat > clips.json',json.dumps(C,ensure_ascii=False).encode())
        mac(W+'for n in 0 1 2; do ../../voice/venv/bin/python tts.py $n 3 >t$n.log 2>&1 </dev/null & done; wait; [ $(cat t0.log t1.log t2.log | grep -c DONE) = 3 ]')
        b=mac('cd ~/ore-to-battery-tv/voice-page/a && tar cf - '+' '.join(f'{k}.mp3 {k}.txt' for k in C));subprocess.run(['tar','xf','-','-C','voice-page/clips'],input=b,check=True)
    run([VPY,'pack.py'],'voice-page')
def merge(edits,rows=None):
    """texts typed in the debug panel, then those of the voice page (which win), into texts.json"""
    T=load('src/texts.json');E=load(edits);n=0;V={}
    for r in open(rows,encoding='utf8') if rows else []:
        if r.startswith('{"'):d=json.loads(r);V[d.get('id')]=d.get('data') or {}
    say=lambda k,t:print(f'  {k}\n    was: {T[k]}\n    now: {t}')
    for k,e in E.items():
        t=e.get('text')
        if t is None or k not in T:
            if t is not None:print('  BY HAND',k,'|',t)
            continue
        t=t.strip()
        if t==T[k] or e.get('was')!=T[k]:continue # already in, or typed over older words
        if any(k_!='r1' for k_ in V.get(k,{}).get('takes',{})):print('  recorded on the voice page, so the debug wording is left out:',k);continue
        say(k,t);T[k]=t;n+=1
    plain=lambda t:re.sub(r'(^|[.?!] )(Hint|To aid memory|Fun fact): *',r'\1',re.sub(r' \((?:[A-Z][a-z]?[₀-₉]*)+\)','',t.replace('__',''))).strip()
    for k,d in V.items():
        t=d.get('text')
        if not t:continue
        if k not in T:print('  BY HAND',k,'|',t);continue
        t=t.strip();q=T.get(k[:-2]+'-q','');lab=re.match(r'(Hint|To aid memory|Fun fact): ',T[k])
        if k.endswith('-0') and not lab:
            for e in(' ','. '):
                if t.startswith(q+e):t=t[len(q+e):]
        if t==plain(T[k]):continue
        if '__' in T[k]:print('  underlining lost in',k)
        t=(lab[0] if lab else '')+t;say(k,t);T[k]=t;n+=1
    rm=[k[3:] for k in E if k.startswith('rm:') and not k.startswith('rm:g_')];was=load('src/removed.json')
    if set(rm)!=set(was):print('  removed slides:',set(rm)^set(was));save('src/removed.json',rm)
    save('src/texts.json',T,indent=1);print(n,'texts changed')
def send():
    J='old/edits/edits-'+time.strftime('%Y-%m-%d-%H%M')+'.json';os.makedirs('old/edits',exist_ok=True)
    open(J,'wb').write(mac('cat ~/ore-to-battery-tv/debug/src/edits.json'));T=load('src/texts.json')
    for k,e in load(J).items():
        if e.get('note'):print('  NOTE',k,'|',e['note'])
        if 'text' in e and e.get('was')==T.get(k)!=e['text'].strip():print('  typed there, not merged yet:',k)
    b=subprocess.run(['tar','cf','-','-C','src',*[f for f in os.listdir('src') if f.endswith(('.js','.css','.py','.html')) or f in('texts.json','removed.json','clips.json')],'-C','../sources','refs.txt','map.txt','refs.json','map.json','links.json'],capture_output=True,check=True).stdout
    o=mac('rm -rf /tmp/otb && mkdir /tmp/otb && cd /tmp/otb && tar xf - && D=~/ore-to-battery-tv/debug && mv refs.txt map.txt refs.json map.json links.json $D/sources/ && mv * $D/src/ && md5 -q $D/src/debug.html; curl -s -o /dev/null -w "%{http_code}" localhost:8770/',b).decode().split()
    print('  on the Mac:','same file' if o[0]==hashlib.md5(open('src/debug.html','rb').read()).hexdigest() else 'DIFFERENT FILE','| server',o[1],'| edits saved in',J)
TESTS={**{f'play{k}':(['node','play.mjs',str(k)],'ALL PASSED') for k in range(6)},'overlap':(['node','overlap.mjs'],'21 overlaps'),'saves':(['node','saves.mjs'],'ALL SAVES FINE'),
 'resume':(['node','resume.mjs'],'ALL FINE'),'facts':(['node','facts.mjs',TMP],'ALL FINE'),'order':(['node','order.mjs'],'ALL FINE'),'letgo':(['node','letgo.mjs'],'ALL FINE'),'end':(['node','end.mjs',TMP],'ALL FINE'),'water':(['node','water.mjs',TMP],'ALL FINE'),'plan':(['node','plan.mjs',TMP],''),
 'voice':(['node','voice.mjs',TMP],'ALL FINE'),'phone':(['node','test.mjs',TMP],'ALL FINE'),'tv':(['node','tvtest.mjs',TMP],'ALL FINE'),
 'remove':(['node','remove.mjs'],'ALL FINE'),**{f'timeline{k}':(['node','timeline.mjs',str(k)],'ALL RIGHT') for k in(1,2,3,4)}}
def test(*names):
    N=[n for n in TESTS if not names or any(n.startswith(x) for x in names)];far=[n for n in N if n not in('voice','phone')];bad=0
    if far:
        sys.path.insert(0,'test/tools');import sync;G=lambda d,*e:[f'{d}/{f}' for f in sorted(os.listdir(d)) if f.endswith(e)]
        M,B=sync.plan(['make.py','test/map.html','test/map-old.html','test/map-v2.html',*[f'test/q{k}.html' for k in range(6)],*G('src','.js','.css','.py','.html','.json'),*G('test/tools','.mjs','.py'),*G('voice-page/pub','.html','.json','.mp3'),*G('voice-page','.mjs'),*G('sources','.txt','.json')])
        D='mkdir -p ~/ore-to-battery-tv/tests && cd ~/ore-to-battery-tv/tests && ';mac(D+'cat > sync.py',open('test/tools/sync.py','rb').read())
        need=json.loads(mac(D+'python3 sync.py missing',json.dumps(list(B)).encode()));b=sync.pack(B,need,M);print(f'  to the Mac: {len(b)/1e6:.1f} MB',flush=True)
        o=mac(D+'python3 sync.py build && cd game && export PATH=$HOME/ore-to-battery-tv/tests/node/bin:$PATH && { LANES=4 python3 -u make.py testhere '+' '.join("'="+n+"'" for n in far)+' 2>&1 | tee ../last.txt; }',b).decode('utf8','replace');print(o.rstrip());bad='ALL TESTS FINE' not in o
    if len(far)<len(N):testhere(*['='+n for n in N if n not in far])
    sys.exit(bool(bad))
def testhere(*names):
    N=[n for n in TESTS if not names or any(n==x[1:] if x[0]=='=' else n.startswith(x) for x in names)];srv=None
    if any(n[:4] in('remo','time') for n in N):srv=subprocess.Popen([PY,'debug_server.py','8774',os.path.join(TMP,'otb-test-edits.json')],cwd='src',stdout=subprocess.DEVNULL);time.sleep(2)
    def one(n):
        t=time.time()
        try:o=subprocess.run(TESTS[n][0],cwd='voice-page' if n in('phone','tv') else 'test/tools',capture_output=True,text=True,encoding='utf8',errors='replace',timeout=240);o=o.stdout+o.stderr
        except subprocess.TimeoutExpired:o='took too long'
        ok=TESTS[n][1] in o;print(('  ok   ' if ok else '  BAD  ')+f'{n} {time.time()-t:.0f} s'+('' if ok else '\n'+o[-900:]),flush=True);return ok
    try:
        with ThreadPoolExecutor(int(os.environ.get('LANES',2))) as P:bad=list(P.map(one,N)).count(False)
    finally:
        if srv:srv.kill()
    print('ALL TESTS FINE' if not bad else f'{bad} BAD')
    if bad:sys.exit(1)
if __name__=='__main__':
    a=sys.argv[1:];t=time.time();{'build':build,'merge':merge,'voice':voice,'send':send,'test':test,'testhere':testhere}[a[0] if a else 'build'](*a[1:]);print(f'{time.time()-t:.0f} s')
