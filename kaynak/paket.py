# Her kapağın rengini kapak sayfalarından hepsi/renk.json dosyasına çıkarır
import os,glob,json,base64,colorsys,struct
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
B='/tmp/claude-0/s/812457966443/scratchpad/yedek-site/img/';O='/home/user/oyun-takip/img/'
T={'n':(6,300,140,'webp'),'e':(4,400,187,'jpg'),'k':(4,400,187,'jpg')}
def renk(im):
    b=[[0]*4 for _ in range(12)]
    for r,g,l in im.resize((32,18)).get_flattened_data():
        h,s,v=colorsys.rgb_to_hsv(r/255,g/255,l/255);w=s*s*v
        if v>.18:
            q=b[int(h*12)%12];q[0]+=w;q[1]+=r*w;q[2]+=g*w;q[3]+=l*w
    q=max(b,key=lambda x:x[0])
    if q[0]<11.5:r,g,l=169,180,187
    else:
        h,s,v=colorsys.rgb_to_hsv(*[x/q[0]/255 for x in q[1:]]);r,g,l=[round(x*255) for x in colorsys.hsv_to_rgb(h,min(s,.75),max(v,.82))]
    return r>>3<<11|g>>2<<5|l>>3
def is1(a):
    k,i=a;s,w,h,u=T[k];im=Image.open(f'{B}{k}/{i}.{u}').convert('RGB')
    return k,i,b''.join(struct.pack('<H',renk(im.crop((x*w,y*h,x*w+w,y*h+h)))) for y in range(im.height//h) for x in range(s))
if __name__=='__main__':
    J=[(k,i) for k in T for i in range(len(glob.glob(B+k+'/*')))];R={k:{} for k in T}
    with ProcessPoolExecutor() as p:
        for k,i,ix in p.map(is1,J,chunksize=4):R[k][i]=ix
    json.dump({k:base64.b64encode(b''.join(R[k][i] for i in range(len(R[k])))).decode() for k in T},open('/home/user/oyun-takip/hepsi/renk.json','w'),separators=(',',':'))
