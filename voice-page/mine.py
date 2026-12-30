"""Recordings made on the voice page, into the game. They are never put on GitHub (voice-page/mine and old/ are ignored).
python mine.py rows.txt audio1.txt audio2.txt ...   (the "lines" and "audio" rows of the voice page, one JSON per line)
Keeps every original in ../old/voice-mine, and writes the takes in use to mine/<id>.mp3: silence trimmed, all equally loud."""
import base64,glob,json,os,sys
import numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)));from enc import load,mp3
sys.stdout.reconfigure(encoding='utf8')
def rows(f):
    for r in open(f,encoding='utf8'):
        if r.startswith('{"'):
            d=json.loads(r)
            if 'id' in d:yield d['id'],d['data']
OLD='../old/voice-mine';R=24000;L=dict(rows(sys.argv[1]));P={}
for f in sys.argv[2:]:
    for i,d in rows(f):P[i]=d['b']
os.makedirs('mine',exist_ok=True);M={};bad=[]
for i,d in L.items():
    for t,m in (d.get('takes') or {}).items():
        n=f'{OLD}/{i}~{t}.'+{'audio/mpeg':'mp3','audio/webm':'webm'}.get(m['mime'],'m4a')
        K=[f'{i}~{t}~{q}' for q in range(m['parts'])]
        if not os.path.exists(n):
            if not all(k in P for k in K):bad.append(f'{i} {t}: sound missing');continue
            open(n,'wb').write(base64.b64decode(''.join(P[k] for k in K)))
        if d.get('use')!=t:continue
        a=load(n,R);w=R//50;e=np.sqrt(np.convolve(a**2,np.ones(w)/w,'same'));top=np.percentile(e,95)
        # speech: louder than 6 % of the loud parts for at least 60 ms, so a click of the button does not count
        on=e>max(top*.06,1e-4);idx=np.flatnonzero(np.diff(np.concatenate(([0],on.astype(int),[0]))));S=[(x,y) for x,y in zip(idx[::2],idx[1::2]) if y-x>R*.06]
        if not S:bad.append(f'{i}: no speech found');continue
        x=max(0,S[0][0]-int(R*.1));y=min(len(a),S[-1][1]+int(R*.18));b=a[x:y].copy()
        s=b[np.abs(b)>top*.1];b*=.11/np.sqrt(np.mean(s**2));k=np.max(np.abs(b))
        if k>.95:b=np.tanh(b/.95*1.0)*.95 if k<2.5 else b*.95/k
        r=int(R*.02);b[:r]*=np.linspace(0,1,r);b[-r:]*=np.linspace(1,0,r)
        open(f'mine/{i}.mp3','wb').write(mp3(b.astype('f4'),R,48));M[i]=dict(take=t,said=m['said'].strip(),dur=round(len(b)/R,2),was=round(len(a)/R,2),cut=[round(x/R,2),round((len(a)-y)/R,2)])
for f in glob.glob('mine/*.mp3'):
    if os.path.basename(f)[:-4] not in M:os.remove(f) # no longer in use; the original stays in old/voice-mine
# words: the words of the page a recording goes with. Some things are said a little differently on purpose, so a new recording
# goes with whatever its page says on the day it is brought in. It is left out only if the page's words are changed after that.
if os.path.exists('mine/mine.json'):WAS=json.load(open('mine/mine.json',encoding='utf8'))
else:WAS={}
NOW={l['id']:l['text'] for l in json.load(open('pub/lines.json',encoding='utf8'))['lines']}
for i,m in M.items():
    o=WAS.get(i);m['words']=o['words'] if o and o['take']==m['take'] and 'words' in o else (L[i].get('text') or NOW.get(i) or m['said']).strip()
# a slip of the keyboard on the page, put right
if 'breathe-3' in M:M['breathe-3']['words']=M['breathe-3']['words'].replace('is the new powder is black','is the new powder black')
json.dump(M,open('mine/mine.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print(len(M),'recordings,',round(sum(m['dur'] for m in M.values())/60,1),'minutes; problems:',bad or 'none')
