# bright.py [0..1]: show or set the built-in screen's brightness
import ctypes as c, sys
cg=c.CDLL('/System/Library/Frameworks/CoreGraphics.framework/CoreGraphics')
ds=c.CDLL('/System/Library/PrivateFrameworks/DisplayServices.framework/DisplayServices')
a=(c.c_uint32*8)(); n=c.c_uint32(); cg.CGGetOnlineDisplayList(8,a,c.byref(n))
ds.DisplayServicesSetBrightness.argtypes=[c.c_uint32,c.c_float]
for d in a[:n.value]:
    if cg.CGDisplayIsBuiltin(d):
        f=c.c_float(); ds.DisplayServicesGetBrightness(d,c.byref(f)); print('was',round(f.value,3))
        if len(sys.argv)>1:
            print('rc',ds.DisplayServicesSetBrightness(d,float(sys.argv[1]))); ds.DisplayServicesGetBrightness(d,c.byref(f)); print('now',round(f.value,3))
