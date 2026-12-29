"""Download source pages as plain text (visible text, footnote marks kept) into cache/.
python -I fetch.py w:Spodumene pmc:PMC123 https://...   -> cache/<key>.txt"""
import sys,os,re,hashlib,html,subprocess,tempfile,time,urllib.request,urllib.parse
from html.parser import HTMLParser
D=os.path.dirname(os.path.abspath(__file__));C=os.path.join(D,'cache')
UA='Mozilla/5.0 (compatible; source-check/1.0)'
BLOCK={'p','div','li','tr','td','th','h1','h2','h3','h4','h5','section','table','br','dd','dt','figcaption','caption','ul','ol','sec','title','abstract','fig'}
class T(HTMLParser):
    def __init__(s): super().__init__(convert_charrefs=True);s.o=[];s.k=0
    def handle_starttag(s,t,a):
        if t in('script','style','noscript'): s.k+=1
        if t in BLOCK: s.o.append('\n')
    def handle_startendtag(s,t,a):
        if t in BLOCK: s.o.append('\n')
    def handle_endtag(s,t):
        if t in('script','style','noscript'): s.k=max(0,s.k-1)
        if t in BLOCK: s.o.append('\n')
    def handle_data(s,d):
        if not s.k: s.o.append(d)
def url_of(k):
    if k.startswith('w:'): return 'https://en.wikipedia.org/wiki/'+urllib.parse.quote(k[2:].replace(' ','_'),safe="_(),'-/")
    if k.startswith('pmc:'): return f'https://pmc.ncbi.nlm.nih.gov/articles/{k[4:]}/'
    return k
def path_of(k): return os.path.join(C,(re.sub(r'\W+','_',k)[:60]+'_'+hashlib.md5(k.encode()).hexdigest()[:6]+'.txt'))
def get(u):
    r=urllib.request.Request(u,headers={'User-Agent':UA,'Accept':'*/*'})
    for i in range(3):
        try: return urllib.request.urlopen(r,timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code in(429,503) and i<2: time.sleep(8*(i+1));continue
            raise
def fetch(k):
    p=path_of(k)
    if os.path.exists(p): return open(p,encoding='utf8').read()
    if k.startswith('pmc:'): b=get(f'https://www.ebi.ac.uk/europepmc/webservices/rest/{k[4:]}/fullTextXML')
    else: b=get(url_of(k))
    if b[:4]==b'%PDF':
        f=os.path.join(tempfile.mkdtemp(),'a.pdf');open(f,'wb').write(b)
        t=subprocess.run(['pdftotext','-enc','UTF-8',f,'-'],capture_output=True).stdout.decode('utf8','replace')
    else:
        s=b.decode('utf8','replace')
        if k.startswith('w:'):
            i=s.find('mw-content-text');s=s[s.rfind('<',0,i):] if i>0 else s
        x=T();x.feed(s);t=''.join(x.o)
    t='\n'.join(q for q in(re.sub(r'\s+',' ',l).strip() for l in t.split('\n')) if q)
    open(p,'w',encoding='utf8',newline='\n').write(t);time.sleep(.4);return t
if __name__=='__main__':
    sys.stdout.reconfigure(encoding='utf8')
    from concurrent.futures import ThreadPoolExecutor
    def one(k):
        try: return f'{len(fetch(k))} {k}'
        except Exception as e: return f'FAIL {k} {e}'
    with ThreadPoolExecutor(6) as p:
        for r in p.map(one,sys.argv[1:]): print(r)
