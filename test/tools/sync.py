"""Puts the files of a test run together on the Mac (make.py test). A file goes as a list of blocks: every long line (photos, sound) is a block of
its own, the short lines between them make up others. The Mac keeps the blocks, so each is sent only once, however many pages it is in.
  missing: the list on stdin -> the blocks the Mac lacks;  build: the list and those blocks (tar on stdin) -> game/"""
import hashlib,io,json,os,shutil,sys,tarfile
def blocks(b):
    out=[];run=[]
    for l in b.splitlines(True):
        if len(l)>50000:
            if run:out.append(b''.join(run));run=[]
            out.append(l)
        else:run.append(l)
    return out+([b''.join(run)] if run else [])
def plan(files):
    M={};B={}
    for f in files:
        with open(f,'rb') as h:L=blocks(h.read())
        M[f]=[hashlib.md5(x).hexdigest() for x in L];B.update(zip(M[f],L))
    return M,B
def pack(B,names,M):
    o=io.BytesIO()
    with tarfile.open(fileobj=o,mode='w:gz',compresslevel=3) as t:
        for n,x in [('list.json',json.dumps(M).encode())]+[(k,B[k]) for k in names]:i=tarfile.TarInfo(n);i.size=len(x);t.addfile(i,io.BytesIO(x))
    return o.getvalue()
if __name__=='__main__':
    os.makedirs('blocks',exist_ok=True)
    if sys.argv[1]=='missing':print(json.dumps([k for k in json.load(sys.stdin) if not os.path.exists('blocks/'+k)]))
    else:
        with tarfile.open(fileobj=sys.stdin.buffer,mode='r|gz') as t:
            for i in t:
                with open('blocks/'+os.path.basename(i.name),'wb') as h:h.write(t.extractfile(i).read())
        M=json.load(open('blocks/list.json'));keep={k for v in M.values() for k in v};shutil.rmtree('game',ignore_errors=True)
        for f,v in M.items():
            p='game/'+f;os.makedirs(os.path.dirname(p),exist_ok=True)
            with open(p,'wb') as h:
                for k in v:
                    with open('blocks/'+k,'rb') as b:h.write(b.read())
        for k in os.listdir('blocks'):
            if k not in keep:os.remove('blocks/'+k)
