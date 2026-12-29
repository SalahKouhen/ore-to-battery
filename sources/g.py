import sys,re,os
sys.stdout.reconfigure(encoding='utf8');sys.stdin.reconfigure(encoding='utf8');sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from fetch import path_of
def run(k,rx,n=4):
    p=path_of(k)
    if not os.path.exists(p): print('  (no)',k);return
    t=open(p,encoding='utf8').read();i=t.find('the free encyclopedia');t=t[max(i,0):]
    j=t.rfind('\nReferences\n');t=t[:j] if j>len(t)*.3 else t
    S=[x for l in t.split('\n') for x in re.split(r'(?<=[a-z\)\]%C0-9]\.)(?=(?:\[\d+\])*\s+[A-Z])',l) if len(x)>25]
    print(f'--- {k} /{rx}/');c=0
    for x in S:
        if re.search(rx,x,re.I): print('  *',x.strip()[:420]);c+=1
        if c>=int(n): break
for l in sys.stdin.read().strip().split('\n'):
    if l.strip(): q=l.split(' || ');run(q[0],q[1],*q[2:])
