"""Debug mode of the game: python debug_server.py, then open http://localhost:8770
Only this computer can reach it. What you type is saved in edits.json, with older versions kept in old/edits."""
import http.server,json,os,subprocess,sys,time,threading
os.chdir(os.path.dirname(os.path.abspath(__file__)))
PORT=int(sys.argv[1]) if len(sys.argv)>1 else 8770
F=sys.argv[2] if len(sys.argv)>2 and sys.argv[2]!='open' else 'edits.json';BAK='../old/edits';LOCK=threading.Lock();OKHOST={f'localhost:{PORT}',f'127.0.0.1:{PORT}'}
# the Mac has no copy of the recordings: building there would make a game without them, so it uses the one make.py sent
if os.path.exists('../voice-page/mine/mine.json') or not os.path.exists('debug.html'):subprocess.run([sys.executable,'build.py','debug'],check=True)
QUOTE='''<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Quoted passage, page {p}</title><style>body{{margin:0 0 50vh;background:#33363b;font:16px sans-serif}}nav{{position:sticky;top:0;background:#1b1a22;padding:12px 16px}}a{{color:#9cc0ff}}img{{display:block;width:min(100%,1100px);margin:0 auto}}</style>
<nav><a href="/papers/{k}.pdf#page={p}">Open the whole paper at page {p}</a></nav><img id="g" src="/quote/{i}.png" alt="Page {p} of the paper, with the quoted passage in yellow">
<script>const g=document.getElementById('g'),f=()=>scrollTo(0,g.offsetTop+g.offsetHeight*{top}-innerHeight*.3);g.complete?f():g.onload=f</script>'''
class H(http.server.BaseHTTPRequestHandler):
    def log_message(self,*a):pass
    def out(self,b,t='application/json',c=200):
        self.send_response(c);self.send_header('Content-Type',t+('' if 'pdf' in t else '; charset=utf-8'));self.send_header('Content-Length',str(len(b)));self.send_header('Cache-Control','no-store');self.end_headers();self.wfile.write(b)
    def do_GET(self):
        if self.headers.get('Host') not in OKHOST:return self.out(b'{}',c=403)
        p=self.path.split('?')[0]
        if p=='/':return self.out(open('debug.html','rb').read(),'text/html')
        if p.startswith('/quote/'):
            M=json.load(open('../sources/marks.json'));i=p[7:].removesuffix('.png')
            if i not in M:return self.out(b'{}',c=404)
            if p.endswith('.png'):return self.out(open(f'../sources/papers_marked/{i}.png','rb').read(),'image/png')
            m=M[i];return self.out(QUOTE.format(i=i,k=m['k'],p=m['p'],top=m['top']).encode(),'text/html')
        if p.startswith('/papers/') and p[8:-4] in ('zhu','zhang','antolini','peled','xu') and os.path.exists('../sources/papers_marked/'+p[8:]):return self.out(open('../sources/papers_marked/'+p[8:],'rb').read(),'application/pdf')
        if p=='/edits':
            with LOCK:return self.out(open(F,'rb').read() if os.path.exists(F) else b'{}')
        self.out(b'{}',c=404)
    def do_POST(self):
        n=int(self.headers.get('Content-Length') or 0)
        if self.path!='/edits' or self.headers.get('Host') not in OKHOST or self.headers.get('Origin') not in {'http://'+h for h in OKHOST} or not 0<n<5_000_000:self.close_connection=True;return self.out(b'{}',c=403)
        try:
            o=json.loads(self.rfile.read(n));assert isinstance(o,dict) and all(isinstance(v,dict) for v in o.values())
        except Exception:return self.out(b'{}',c=400)
        with LOCK:
            if os.path.exists(F):
                os.makedirs(BAK,exist_ok=True);b=f'{BAK}/{os.path.basename(F)[:-5]}-{time.strftime("%Y-%m-%d-%H%M")}.json'
                if not os.path.exists(b):open(b,'wb').write(open(F,'rb').read())
            open(F+'.tmp','w',encoding='utf8').write(json.dumps(o,ensure_ascii=False,indent=1));os.replace(F+'.tmp',F)
        self.out(b'{"ok":1}')
class Server(http.server.ThreadingHTTPServer):allow_reuse_address=False
import webbrowser
show=lambda:'open' in sys.argv and webbrowser.open(f'http://localhost:{PORT}')
try:s=Server(('127.0.0.1',PORT),H)
except OSError:print('Debug mode is already running.');show();sys.exit()
print(f'Debug mode: http://localhost:{PORT}  (close this window to stop it)',flush=True);show();s.serve_forever()
