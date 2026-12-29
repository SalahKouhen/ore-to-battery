"""papers.py : the PDFs in ../papers as sources, keys "paper:zhu" etc.
python papers.py text   -> cache/ text for resolve.py (one line per page)
python papers.py mark   -> papers_marked/<ref>.png, the page with that quote in yellow; <key>.pdf, the paper with all of them; and marks.json (page and height of each quote)"""
import os,re,sys,json
os.chdir(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,'lib');sys.path.insert(0,'.')
sys.stdout.reconfigure(encoding='utf8')
import pymupdf,fetch
P={'zhu':('1-s2.0-S0378775320316098-main.pdf','10.1016/j.jpowsour.2020.229321'),
'zhang':('1-s2.0-S0378775306022452-main.pdf','10.1016/j.jpowsour.2006.10.065'),
'antolini':('1-s2.0-S0167273804001493-main.pdf','10.1016/j.ssi.2004.04.003'),
'peled':('Peled_2017_J._Electrochem._Soc._164_A1703.pdf','10.1149/2.1441707jes'),
'xu':('cr030203g.pdf','10.1021/cr030203g')}
FIX=[('ﬁ','fi'),('ﬂ','fl'),('ﬀ','ff'),('ﬃ','ffi'),('␮','µ'),('⬚',''),('◦','°')]
def pages(k):
    """for each page: its text on one line, and which word box each character belongs to"""
    d=pymupdf.open('../papers/'+P[k][0])
    for pg in d:
        t='';own=[];W=pg.get_text('words')
        for i,w in enumerate(W):
            s=w[4]
            for a,b in FIX:s=s.replace(a,b)
            if k=='antolini':s=re.sub(r'^jC(?=\W|$)','°C',s)
            if k=='zhang' and s in('m','m.') and i and re.fullmatch(r'[\d.]+',W[i-1][4]):s='µ'+s   # the PDF drops this letter
            nl=i+1<len(W) and W[i+1][1]>w[1]+4
            if s[-1:] in '-\xad' and nl and W[i+1][4][:1].islower():s=s[:-1];sp=''
            else:sp=' '
            t+=s+sp;own+=[i]*len(s+sp)
        yield pg,W,t,own
def text():
    for k in P:
        o='\n'.join(t.strip() for _,_,t,_ in pages(k));open(fetch.path_of('paper:'+k),'w',encoding='utf8',newline='\n').write(o);print(k,len(o))
def mark():
    R=json.load(open('refs.json',encoding='utf8'));os.makedirs('papers_marked',exist_ok=True);M={}
    for k in P:
        Q={i:r['quote'] for i,r in R.items() if r['key']=='paper:'+k}
        doc=None;todo=[]
        for pg,W,t,own in pages(k):
            doc=pg.parent
            for i,q in Q.items():
                a=t.find(q)
                if a<0 or i in M:continue
                B={}
                for n in sorted(set(own[a:a+len(q)])):
                    w=W[n];B.setdefault((w[5],w[6]),[]).append(pymupdf.Rect(w[:4]))
                L=[]
                for r in B.values():
                    x=r[0]
                    for y in r[1:]:x=x|y
                    L.append(x)
                h=pg.add_highlight_annot(L);h.set_colors(stroke=(1,.85,0));h.update();todo.append((pg.number,L,i))
                M[i]=dict(p=pg.number+1,y=round(min(x.y0 for x in L)),x=round(min(x.x0 for x in L)),lines=len(L),top=round(min(x.y0 for x in L)/pg.rect.height,4),k=k,q=q)
        clean=pymupdf.open('../papers/'+P[k][0])   # one picture per quote, with only that quote in yellow
        for n,L,i in todo:
            pg=clean[n];h=pg.add_highlight_annot(L);h.set_colors(stroke=(1,.85,0));h.update();pg.get_pixmap(dpi=140).save(f'papers_marked/{i}.png');pg.delete_annot(h)
        for i in Q:
            if i not in M:print('!! not found in',k,i)
        doc.save(f'papers_marked/{k}.pdf',garbage=3,deflate=True)
    json.dump(M,open('marks.json','w'),indent=1);print(len(M),'quotes marked')
if __name__=='__main__':{'text':text,'mark':mark}[sys.argv[1]]()
