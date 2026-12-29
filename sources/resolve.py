# resolve.py : turns refs.txt fragments into whole verbatim sentences (refs.json) and reports what is missing
import re,json,sys
sys.stdout.reconfigure(encoding='utf8');sys.path.insert(0,'.')
import fetch
def sents(t):
    o=[]
    for l in t.split('\n'): o+=re.split(r'(?<=[a-z0-9\)\]%°CVA-Z]\.)(?:(?=\[)|\s+(?=[A-Z\[(]))',l)
    return [re.sub(r'^(\[[^\]]{1,20}\]:?\s*\d*\s*)+','',x).strip() for x in o]
READ={}
def source(k):
    if k not in READ:t=open(fetch.path_of(k),encoding='utf8').read();READ[k]=[x for x in sents(t) if 34<len(x)<1300]
    return READ[k]
out={};bad=[]
for l in open('refs.txt',encoding='utf8'):
    l=l.strip()
    if not l or l[0]=='#': continue
    i,k,f=[x.strip() for x in l.split(' | ',2)]
    try:t=source(k)
    except Exception as e: bad.append((i,'NO SOURCE',k));continue
    if f[0]=='=': out[i]=dict(key=k,url=fetch.url_of(k),quote=f[1:],n=1,alts=[],table=1);continue
    st=en=''   # "fragment >> start << end" keeps only that part of the sentence
    if ' << ' in f: f,en=f.split(' << ')
    if ' >> ' in f: f,st=f.split(' >> ')
    pick=0
    m=re.match(r'(\d+)@(.*)',f)
    if m: pick,f=int(m[1]),m[2]
    c=[x for x in t if any(p in x for p in f.split('|'))]
    if len(c)<=pick: bad.append((i,'NO MATCH',k,f));continue
    if i in out: bad.append((i,'DUPLICATE'))
    x=c[pick]
    if st: x=x[x.index(st):]
    if en: x=x[:x.index(en)+len(en)]
    out[i]=dict(key=k,url=fetch.url_of(k),quote=x,n=len(c),alts=c[:6])
json.dump(out,open('refs.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
if __name__=='__main__':
    for b in bad: print('!!',*b)
    print(len(out),'resolved')
    if '-v' in sys.argv:
        for i,r in out.items(): print(i,r['n'],'|',r['quote'][:210])
