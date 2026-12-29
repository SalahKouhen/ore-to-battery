"""small mp3s with PyAV (venv: %LOCALAPPDATA%\\voice-venv)"""
import av,io,numpy as np
def load(F,rate):
    c=av.open(F);st=c.streams.audio[0];r=av.AudioResampler('flt','mono',rate);out=[]
    for p in c.demux(st):
        try:fr=p.decode()
        except av.error.InvalidDataError:continue
        for f in fr:
            f.pts=None;out+=[q.to_ndarray().ravel() for q in r.resample(f)]
    return np.concatenate(out)
def mp3(A,rate,kb):
    b=io.BytesIO();c=av.open(b,'w',format='mp3');s=c.add_stream('mp3',rate=rate);s.bit_rate=kb*1000;s.layout='mono'
    f=av.AudioFrame.from_ndarray((np.clip(A,-1,1)*32767).astype(np.int16)[None],format='s16',layout='mono');f.sample_rate=rate
    r=av.AudioResampler(s.format,'mono',rate,frame_size=s.frame_size or 1152)
    for q in r.resample(f)+r.resample(None):
        for p in s.encode(q):c.mux(p)
    for p in s.encode(None):c.mux(p)
    c.close();return b.getvalue()
