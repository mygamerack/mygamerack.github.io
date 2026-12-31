import sys;sys.path.insert(0,'/home/user/oyun-kaynak/net')
from buyut import *;from hizli import kur
import numpy as np
from PIL import Image
import threading;KL=threading.Lock();m=model(.7);M=kur(m,(1,3,-1,-1))
def x4(im):
    im=im.convert('RGB');a=np.asarray(im,dtype=np.float32)/255;H,W,_=a.shape;T,P=240,12;o=np.zeros((H*4,W*4,3),np.uint8)
    p=np.pad(a,((P,P),(P,P),(0,0)),'reflect')
    for y in range(0,H,T):
        for x in range(0,W,T):
            h,w=min(T,H-y),min(T,W-x);t=p[y:y+h+2*P,x:x+w+2*P].transpose(2,0,1)[None]
            with KL:r=M(t)[0][0].copy()
            r=(r+t[0].repeat(4,1).repeat(4,2)).clip(0,1).transpose(1,2,0)
            o[y*4:(y+h)*4,x*4:(x+w)*4]=(r[P*4:(P+h)*4,P*4:(P+w)*4]*255+.5).astype('uint8')
    return Image.fromarray(o)
if __name__=='__main__':
    import time
    for i in sys.argv[1:]:
        t=time.time();a,b=i.split('=');s=Image.open(a).convert('RGB');z=(s.width*2,s.height*2)
        Image.blend(x4(s).resize(z,Image.LANCZOS),s.resize(z,Image.LANCZOS),.2).save(b);print(b,z,round(time.time()-t))
