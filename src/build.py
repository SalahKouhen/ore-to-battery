"""Puts the game together, each version one HTML file:
  python build.py          index2.html                 the game
  python build.py debug    debug.html                  with the debug panel (debug_server.py)
  python build.py follow   ../voice-page/pub/game.html silent, follows the phone (the voice page on the TV)
page.html is the page, style.css its looks, texts.json every word of the game by its id, removed.json the slides ticked away."""
import base64,json,os,re,sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
DATA=['workshops.js','scenes.js','cards.js','places.js']                                                # what is in the game
CODE=['game.js','viewer.js','map.js','geo.js','nav.js','intro.js','heat.js','roll.js','plan.js','charge.js']  # what it does
OUT={'play':'index2.html','debug':'debug.html','follow':'../voice-page/pub/game.html'}
read=lambda f:open(f,encoding='utf8').read()
js=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
MIME={'jpg':'image/jpeg','gif':'image/gif','svg':'image/svg+xml'}
def photos():
    F=[f.rsplit('.',1) for f in sorted(os.listdir('../photos')) if f!='c.jpg'] # c.jpg: not used
    return{n:f'data:{MIME[e]};base64,'+base64.b64encode(open(f'../photos/{n}.{e}','rb').read()).decode() for n,e in F}
def sources():
    """SRC: the numbers of the links under each page. LINK: [name, address]"""
    M=json.loads(read('../sources/map.json'));R=json.loads(read('../sources/links.json'));L=[];seen={}
    def num(x):
        q=R[x];k=(q['n'].replace('"','&quot;'),(q.get('d') if q['u'][0]=='/' else q['u']).replace('"','%22'))
        if k not in seen:seen[k]=len(L);L.append(k)
        return seen[k]
    S={k:list(dict.fromkeys(num(x) for x in v if x[0] not in '~?')) for k,v in M.items()}
    return M,R,{k:v for k,v in S.items() if v},L
def voice(mode):
    """the recorded voice (voice-page/mine.py): the words they say, without spaces and signs -> [sound, seconds]. Not on GitHub: without them the computer voice reads"""
    D='../voice-page/mine/'
    if mode=='follow' or not os.path.exists(D+'mine.json'):return{}
    return{re.sub('[^a-z0-9]+','',m['words'].lower()):['data:audio/mpeg;base64,'+base64.b64encode(open(f'{D}{k}.mp3','rb').read()).decode(),m['dur']] for k,m in json.loads(read(D+'mine.json')).items()}
def build(mode):
    M,R,SRC,LINK=sources();dev=mode!='play'
    p=[f"const MODE='{mode}',TX={js(json.loads(read('texts.json')))},REMOVED={js(json.loads(read('removed.json')))},SRC={js(SRC)},LINK={js(LINK)};",
       "const tx=id=>{if(!(id in TX))throw Error('texts.json has no '+id);return TX[id]};",
       *map(read,DATA),read('land.js'),f'const PHOTO={js(photos())},VOICE={js(voice(mode))};',read('edits.js'),
       f"applyEdits({'{}' if dev else 'Object.fromEntries(REMOVED.map(k=>[`rm:${k}`,{rm:1}]))'});",*map(read,CODE)]
    if dev:p+=[f'const MAP={js(M)},REF={js(R)};',read('debug.js')]
    h=read('page.html')
    for a,b in(('{{style.css}}',read('style.css')+(read('debug.css') if dev else '')),('{{script}}','{\n'+'\n'.join(p)+'\n}')):
        assert h.count(a)==1,a;h=h.replace(a,b)
    os.makedirs(os.path.dirname(OUT[mode]) or '.',exist_ok=True);open(OUT[mode],'w',encoding='utf8',newline='\n').write(h)
if __name__=='__main__':
    for m in sys.argv[1:] or ['play']:build(m)
