# Steam dışındaki oyunların net kapakları: img/b/<kapak kodu>.webp. Kutu resmi en çok 440 piksel boy, yatay resim 840×393
import json,os,sys
from PIL import Image,ImageOps
from concurrent.futures import ProcessPoolExecutor as P
S='/tmp/claude-0/s/812457966443/scratchpad/';O='/home/user/oyun-sitesi/';D='/home/user/oyun-kaynak/net/b/';os.makedirs(D,exist_ok=True);sys.path.insert(0,S+'eks')
def yap(a):
    k,f=a;c=D+k+'.webp'
    if os.path.exists(c):return 1
    try:
        im=Image.open(f);im=im.convert('RGBA');z=Image.new('RGBA',im.size,(24,22,26,255));z.alpha_composite(im);im=z.convert('RGB')
        if im.width/im.height>1.7:
            w=min(840,im.width);im=ImageOps.fit(im,(w,round(w*187/400)),Image.LANCZOS)
        elif im.height>440:im=im.resize((round(440*im.width/im.height),440),Image.LANCZOS)
        im.save(c,quality=80,method=5);return 1
    except Exception as e:return f'{k} {f} {e}'
if __name__=='__main__':
    L=[];yok=[]
    for x in json.load(open(O+'hepsi/0.json')):
        q=x.split('|')
        if len(q)<7 or q[6][:1]!='n' or q[0].isdigit():continue
        f=S+'hep/kp/'+q[0]
        (L.append((q[6],f)) if os.path.exists(f) and int(q[6][1:])<10944 else yok.append((q[0],q[6])))
    for g in json.load(open(O+'games.json')):
        if 't' in g and not(g['id'][0]=='s' and g['id'][1:].isdigit()):
            f=S+f"tek/{g['id']}.jpg";(L.append((f"k{g['t']}",f)) if os.path.exists(f) else yok.append((g['id'],g['t'])))
    print(len(L),'yok',yok[:50],flush=True)
    with P(max(1,os.cpu_count()-1)) as p:r=list(p.map(yap,L,chunksize=20))
    print('bitti',sum(x==1 for x in r),[x for x in r if x!=1][:9])
