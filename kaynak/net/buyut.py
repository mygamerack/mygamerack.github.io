# Büyük kapağı olmayan Steam oyunları: 460×215 özgün kapak Real-ESRGAN (realesr-general-x4v3) ile netleştirilip 920×430 yazılır
import json,sys,os,io,subprocess,time
import torch,numpy as np
from torch import nn
from torch.nn import functional as F
from PIL import Image
E='/tmp/claude-0/s/812457966443/scratchpad/esr/'
class Ag(nn.Module):
    def __init__(s,f=64,n=32,u=4):
        super().__init__();s.u=u;b=[nn.Conv2d(3,f,3,1,1),nn.PReLU(f)]
        for _ in range(n):b+=[nn.Conv2d(f,f,3,1,1),nn.PReLU(f)]
        b.append(nn.Conv2d(f,3*u*u,3,1,1));s.body=nn.ModuleList(b)
    def forward(s,x):
        o=x
        for k in s.body:o=k(o)
        return F.pixel_shuffle(o,s.u)+F.interpolate(x,scale_factor=s.u,mode='nearest')
def model(dn=.6):
    a,b=[torch.load(E+f,map_location='cpu',weights_only=True)['params'] for f in('realesr-general-x4v3.pth','realesr-general-wdn-x4v3.pth')]
    m=Ag();m.load_state_dict({k:a[k]*dn+b[k]*(1-dn) for k in a});return m.eval().to(memory_format=torch.channels_last)
def buyut(m,im,w=920,h=430):
    x=torch.from_numpy(np.asarray(im.convert('RGB'),dtype=np.float32)/255).permute(2,0,1)[None].to(memory_format=torch.channels_last)
    with torch.inference_mode():y=m(x)[0].clamp(0,1).permute(1,2,0).numpy()
    b=Image.fromarray((y*255+.5).astype('uint8')).resize((w,h),Image.LANCZOS)
    # Yüz ve yazılarda yapaylık kalmasın diye özgün kapaktan biraz karıştırılır
    return Image.blend(b,im.convert('RGB').resize((w,h),Image.LANCZOS),.15)
B='/home/user/oyun-kaynak/net/b/';K='/tmp/claude-0/s/812457966443/scratchpad/hep/kp/'
if __name__=='__main__':
    R=json.load(open('/home/user/oyun-kaynak/net/steam.json'));H=json.load(open('/home/user/oyun-sitesi/hepsi/0.json'))
    S=[];G=set()
    for x in H:
        q=x.split('|')
        if len(q)<7 or not q[6]:continue
        if q[0].isdigit():
            v=R.get(q[0])or{};G.add(q[0])
            if v.get('header') and not v.get('header_2x','').endswith('_2x.jpg'):S.append(('e'+q[0],v['header']))
        else:S.append((q[6],K+q[0]))
    S+=[('e'+i,v['header']) for i,v in R.items() if i not in G and v.get('header') and not v.get('header_2x','').endswith('_2x.jpg')]
    from hizli import *;from concurrent.futures import ThreadPoolExecutor as T;import threading
    os.nice(10);m=model();M={'e':kur(m),'k':kur(m,(1,3,-1,-1))};yer=threading.local();say=[0,0];t0=time.time()
    def hesap(tur,im):
        x=np.asarray(im,dtype='f').transpose(2,0,1)[None]/255;r=getattr(yer,tur,None)
        if r is None:r=M[tur].create_infer_request();setattr(yer,tur,r)
        y=np.clip(r.infer({0:x})[0]+x.repeat(4,2).repeat(4,3),0,1)[0].transpose(1,2,0);return Image.fromarray((y*255+.5).astype('uint8'))
    def tek(a):
        k,h=a;c=B+k+'.webp';tamam=B+'.t/'+k
        if os.path.exists(tamam):return
        try:
            if k[0]=='e':
                b=b''
                for _ in range(3):
                    b=subprocess.run(['curl','-sf','-m','25',f'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/{k[1:]}/{h}'],capture_output=True).stdout
                    if len(b)>1500:break
                    time.sleep(3)
                im=Image.open(io.BytesIO(b)).convert('RGB').resize((460,215),Image.LANCZOS);w,y,tur=920,430,'e'
            else:
                if not os.path.exists(c) or not os.path.exists(h):return
                im=Image.open(h).convert('RGB');w,y=im.size;tur='k'
                if w/y>1.7 or y>=330:return
                f=min(2,440/y);w,y=round(w*f),round(y*f)
            o=Image.blend(hesap(tur,im).resize((w,y),Image.LANCZOS),im.resize((w,y),Image.LANCZOS),.15)
            o.save(c+'.tmp','WEBP',quality=77,method=4);os.replace(c+'.tmp',c);open(tamam,'w').close();say[0]+=1
            if say[0]%200==0:print(say[0],round(time.time()-t0),'sn',flush=True)
        except Exception as e:print(k,h,repr(e)[:120],flush=True)
    with T(8) as t:list(t.map(tek,S))
    print('BİTTİ',say[0],flush=True)
