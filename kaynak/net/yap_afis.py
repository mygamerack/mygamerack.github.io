# Ana ekranın büyük görselleri: resmî Steam afişi (3840×1240); 2 katı olmayanlar ve seçilmiş sahneler Real-ESRGAN ile 2 katına çıkarılır
import json,os,sys
sys.path.insert(0,'.')
from sr import *
from concurrent.futures import ThreadPoolExecutor as T
C='/home/user/oyun-sitesi/img/';pass
G=[g['id'] for g in json.load(open('/home/user/oyun-sitesi/games.json')) if g.get('b')]
V=json.load(open('/home/user/oyun-sitesi/hepsi/ozet.json'))['vit']
ESKI={'armatus','clutch','danganronpa','ff7','s3749580','sod3','pony2'}
for k in('afis','afis/k'):os.makedirs(C+k,exist_ok=True)
def kaynak(i):
    if i in ESKI:return C+f'hero/{i}.jpg',2
    b=f'{i}.library_hero_2x.jpg' if i in G else f'{i[1:]}_library_hero_2x.jpg'
    return (b,1) if os.path.exists(b) else (f'{i[1:]}_library_hero.jpg',2)
def is_(i):
    f,k=kaynak(i);im=Image.open(f).convert('RGB')
    if k==2:
        z=(im.width*2,im.height*2);im=Image.blend(x4(im).resize(z,Image.LANCZOS),im.resize(z,Image.LANCZOS),.2)
    im=im.crop((0,0,im.width//2*2,im.height//2*2));im.save(C+f'afis/{i}.webp',quality=82,method=5)
    h=820 if im.width/im.height>2.5 else 1080
    im.resize((round(im.width*h/im.height)//2*2,h),Image.LANCZOS).save(C+f'afis/k/{i}.webp',quality=80,method=5);return i,f,im.size
if __name__=='__main__':
    L=sys.argv[1:] or [i for i in V+G if not os.path.exists(C+f'afis/k/{i}.webp')]
    with T(4) as p:
        for r in p.map(is_,L):print(*r,flush=True)
