"""lines.json + a folder of <id>.mp3/.txt (computer voice) -> pub/lines.json and pub/v<group>.mp3 (all clips of a workshop, one after another)
usage: python pack.py lines.json clipfolder"""
import sys,json,os,hashlib
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__)));from enc import load,mp3
J=json.load(open(sys.argv[1],encoding='utf8'));D=sys.argv[2];os.makedirs('pub',exist_ok=True);miss=[]
def one(l):
    t=f"{D}/{l['id']}.txt"
    if not os.path.exists(t) or open(t).read().split()[0]!=hashlib.md5(l['text'].encode()).hexdigest()[:8]:return None
    a=load(f"{D}/{l['id']}.mp3",24000);return mp3(a,24000,40),len(a)/24000
with ThreadPoolExecutor(6) as P:R=list(P.map(one,J['lines']))
B={}
for l,r in zip(J['lines'],R):
    if not r:miss.append(l['id']);continue
    b=B.setdefault(l['g'],bytearray());l['v']=[f"v{l['g']}.mp3",len(b),len(r[0]),round(r[1],1)];b+=r[0]
for g,b in B.items():open(f'pub/v{g}.mp3','wb').write(b)
json.dump(J,open('pub/lines.json','w',encoding='utf8',newline='\n'),ensure_ascii=False,separators=(',',':'))
print(len(J['lines']),'lines, no computer voice for',len(miss),miss[:12],{g:len(b)//1000 for g,b in B.items()})
