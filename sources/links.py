# links.py : refs.json -> links.json, each with a link that opens the page scrolled to, and highlighting, the quoted sentence
import json,re,os,sys,urllib.parse
sys.stdout.reconfigure(encoding='utf8');os.chdir(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,'.')
import resolve,fetch
R=json.load(open('refs.json',encoding='utf8'));O={}
def name(k):
    if k.startswith('w:'):return 'Wikipedia: '+k[2:].replace('_',' ')
    for a,b in N:
        if a in k:return b
    return k
N=[l.rstrip('\n').split(' | ',1) for l in open('names.txt',encoding='utf8') if ' | ' in l]
enc=lambda t:urllib.parse.quote(t,safe='').replace('-','%2D')
clean=lambda w:bool(re.fullmatch(r"[A-Za-zé’'“”\"(),;:.–/%°-]+|\d+(?:[.,]\d+)?%?|\(?[A-Z]{2,5}\)?[.,;]?",w)) and not re.search(r'\[|\]',w)
def frag(q):
    w=q.split();runs=[];c=[]
    for x in w+['[']:
        if clean(x):c.append(x)
        else:
            if len(c)>=3:runs.append(c)
            c=[]
    if not runs:
        x=re.split(r'[\[(]',q)[0].split();return enc(' '.join(x[:7]).rstrip('.,;:')) if len(x)>3 else None
    a=runs[0];b=runs[-1]
    if len(runs)==1 and len(a)<=9:return enc(' '.join(a).rstrip('.,;:'))
    s=' '.join(a[:6]).rstrip('.,;:') if len(a)>=6 or a is not b else ' '.join(a[:4]);e=' '.join(b[-4:]).rstrip('.,;:')
    if re.search(r'[A-Z][a-z]?[A-Z]',e):return enc(s)  # a chemical formula at the end may be split up on the page
    return enc(s)+','+enc(e)
PG=json.load(open('pages.json',encoding='utf8')) if os.path.exists('pages.json') else {}
def page(r):
    """page of a PDF the quote is on; None when the source is not a PDF"""
    k=r['key']
    if k[:2]=='w:' or k[:4]=='pmc:': return None
    if k+'|'+r['quote'][:60] in PG: return PG[k+'|'+r['quote'][:60]]
    if k not in RAW:
        try:RAW[k]=fetch.get(r['url'])
        except Exception as e:RAW[k]=b'';print('could not look at',k,e)
    p=None
    if RAW[k][:5]==b'%PDF-':
        import subprocess,tempfile
        f=tempfile.mktemp('.pdf');open(f,'wb').write(RAW[k]);t=subprocess.run(['pdftotext','-enc','UTF-8',f,'-'],capture_output=True).stdout.decode('utf8','replace').split('\f');os.remove(f)
        z=lambda s:re.sub(r'\W','',s);q=z(r['quote']);p=next((n+1 for c in(60,30,18) for n,x in enumerate(t) if q[:c] in z(x)),0) if not r.get('table') else 2
        if not p: print('page not found',r['quote'][:60]);p=1
    if RAW[k]:PG[k+'|'+r['quote'][:60]]=p
    return p
RAW={}
AT={'ionfecu':'These tables list values of molar ionization energies','ionagau':'These tables list values of molar ionization energies','pbratio':'the metals with the ratio higher than 1 tend to be protective','oilweight':'the proportion of chemical elements varies over fairly'}  # tables: open the page at the words just above them
MK=json.load(open('marks.json')) if os.path.exists('marks.json') else {}
import papers
for i,r in R.items():
    if r['key'][:6]=='paper:':   # your PDFs: a copy with the quote in yellow, opened at that spot by the debug server
        k=r['key'][6:];m=MK[i];O[i]=dict(n=name(r['key'])+f", page {m['p']}",q=r['quote'],u='/quote/'+i,p=m['p'],d='https://doi.org/'+papers.P[k][1]);continue
    u=r['url'];p=page(r)
    if p:O[i]=dict(n=name(r['key'])+f', page {p}',q=r['quote'],u=f'{u}#page={p}',p=p)
    else:
        m=re.search('“(.+?)”',r['quote']) if r['quote'].startswith("From the photo's page") else None;w=m[1].rstrip('.').split() if m else []
        f=(enc(' '.join(w)) if len(w)<9 else enc(' '.join(w[:5]))+','+enc(' '.join(w[-3:]))) if m else frag(r['quote']);O[i]=dict(n=name(r['key']),q=r['quote'],u=u+('#:~:text='+f if f else ''))
    if r.get('table'):O[i]['t']=1
    if i in AT:O[i]['u']=u+'#:~:text='+enc(AT[i])
json.dump(PG,open('pages.json','w',encoding='utf8'))
json.dump(O,open('links.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print(len(O),'links;',sum('p' in o for o in O.values()),'to PDF pages; no fragment:',[i for i,o in O.items() if '#' not in o['u']]);print({o['n'] for o in O.values() if o['n'].startswith(('http','pmc'))})
