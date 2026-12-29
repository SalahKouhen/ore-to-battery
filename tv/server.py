# Serves the game to the phone and mirrors it to the TV. Home network only.
import http.server, threading, sys, os, re, json, glob
D=os.path.dirname(os.path.abspath(__file__)); C=threading.Condition(); N=0; LAST=b'{}'; BOOT=str(os.getpid())
class H(http.server.BaseHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(self,*a): pass
    def out(self,b,t='text/plain',c=200):
        self.send_response(c); self.send_header('Content-Type',t); self.send_header('Content-Length',str(len(b)))
        self.send_header('Cache-Control','no-store'); self.send_header('X-Boot',BOOT); self.end_headers(); self.wfile.write(b)
    def do_GET(self):
        p,_,q=self.path.partition('?')
        if p in('/','/tv'): return self.out(open(os.path.join(D,'game.html'),'rb').read(),'text/html; charset=utf-8')
        if p=='/state':
            try: n=int(q)
            except ValueError: n=-1
            with C:
                if n==N: C.wait(20)
                b=str(N).encode()+b'\n'+LAST
            return self.out(b)
        m=re.fullmatch(r'/a/([a-z0-9_-]+)\.mp3',p)
        if m and os.path.exists(os.path.join(D,'a',m[1]+'.txt')):
            return self.out(open(os.path.join(D,'a',m[1]+'.mp3'),'rb').read(),'audio/mpeg')
        if p=='/dur':
            r={os.path.basename(f)[:-4]:float((open(f).read().split()+['0','0'])[1]) for f in glob.glob(os.path.join(D,'a','*.txt'))}
            return self.out(json.dumps(r).encode(),'application/json')
        self.out(b'no',c=404)
    def do_POST(self):
        global N,LAST
        n=int(self.headers.get('Content-Length') or 0)
        if self.path!='/state' or n>20000: self.close_connection=True; return self.out(b'no',c=400)
        b=self.rfile.read(n)
        with C: LAST=b; N+=1; C.notify_all()
        self.out(b'ok')
s=http.server.ThreadingHTTPServer(('0.0.0.0',int(sys.argv[1])),H); s.daemon_threads=True; s.serve_forever()
