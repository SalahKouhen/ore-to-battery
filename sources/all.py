import sys,re,glob
sys.stdout.reconfigure(encoding='utf8')
# all.py regex [n] : search every cached source
for l in sys.stdin.reconfigure(encoding='utf8') or sys.stdin.read().strip().split('\n'):
    rx,_,n=l.partition(' || ');n=int(n or 6);print('###',rx);c=0
    for f in sorted(glob.glob('cache/*.txt')):
        t=open(f,encoding='utf8').read();k=0
        for x in re.split(r'\n|(?<=[a-z\)\]%C0-9]\.)(?=(?:\[\d+\])*\s+[A-Z])',t):
            if len(x)>40 and re.search(rx,x): 
                m=re.search(rx,x);a=max(0,m.start()-170);print('  *',f[6:40],'|',x[a:m.end()+170].strip());c+=1;k+=1
                if k>=2 or c>=n: break
        if c>=n: break
