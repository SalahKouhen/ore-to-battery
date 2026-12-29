# verify.py : every text in the game must have an entry in map.txt, and every quote must be word for word in its saved source
import json,re,sys
sys.stdout.reconfigure(encoding='utf8')
import resolve,fetch
clips=json.load(open('../src/clips.json',encoding='utf8'));R=json.load(open('refs.json',encoding='utf8'));bad=[];M={};used=set()
for l in open('map.txt',encoding='utf8'):
    l=l.strip()
    if not l or l[0]=='#': continue
    p=[x.strip() for x in l.split('|')]
    for b in p[1:]:
        n,*r=b.split();k=(p[0]+('.' if re.fullmatch(r's\d+',p[0]) else '-')+n) if n!='=' else p[0];M[k]=r
        for x in r:
            if x[0] in '~?': continue
            used.add(x)
            if x not in R: bad.append(f'{k}: unknown ref {x}')
        if not r: bad.append(k+' empty')
for c in clips:
    if c[-2:] in('-q','-a'): 
        M[c]=[x for x in dict.fromkeys(x for k in M if k.rsplit('-',1)[0]==c[:-2] and k[-2:] not in('-q','-a') for x in M[k]) if x[0] not in '~?'][:4]
    if c not in M: bad.append('no map: '+c)
for k in M:
    if re.search(r'-\d+$',k) and k not in clips and not k.startswith('s') : bad.append('map entry for a text that is not in the game: '+k)
for i,r in R.items():
    if r.get('table'):
        t=open(fetch.path_of(r['key']),encoding='utf8').read();bad+=[f'{i}: {n} is not in the table' for n in re.findall(r'\d+,\d+',r['quote']) if n not in t]
    elif r['quote'] not in open(fetch.path_of(r['key']),encoding='utf8').read(): bad.append('not verbatim: '+i)
print('unused refs:',*sorted(set(R)-used));print('\n'.join(bad) or 'ALL TEXTS SOURCED');print(len(clips),'clips',len(used),'refs used')
json.dump(M,open('map.json','w',encoding='utf8'),ensure_ascii=False)
