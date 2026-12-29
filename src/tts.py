import json,sys,os,hashlib
import soundfile as sf, onnxruntime as ort
from kokoro_onnx import Kokoro
n,m=int(sys.argv[1]),int(sys.argv[2])
o=ort.SessionOptions(); o.intra_op_num_threads=2
k=Kokoro.from_session(ort.InferenceSession('kokoro.onnx',o,providers=['CPUExecutionProvider']),'voices.bin')
os.makedirs('../a',exist_ok=True)
for i,(c,t) in enumerate(json.load(open('clips.json',encoding='utf8')).items()):
    if i%m!=n: continue
    h=hashlib.md5(t.encode()).hexdigest()[:8]; tag=f'../a/{c}.txt'; f=f'../a/{c}.mp3'
    if os.path.exists(tag) and open(tag).read().split()[0]==h: continue
    a,sr=k.create(t,voice='bf_emma',speed=0.95,lang='en-gb')
    sf.write(f+'.part',a,sr,format='MP3'); os.replace(f+'.part',f); open(tag,'w').write(f'{h} {len(a)/sr:.2f}')
print('DONE',n)
