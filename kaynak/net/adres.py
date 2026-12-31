# img/b/adres.json ve sitede kullanılacak dosyaların listesi
import json,os
B='/home/user/oyun-kaynak/net/b/';O='/home/user/oyun-sitesi/';R=json.load(open('/home/user/oyun-kaynak/net/steam.json'));A={};D=set();yok=[]
def ekle(k,i):
    if i is not None:
        v=R.get(i)or{};h=v.get('header_2x','')
        if h.endswith('_2x.jpg'):A[k]=i+'/'+h;return
        f='e'+i
    else:f=k
    if os.path.exists(B+f+'.webp'):A[k]=f;D.add(f)
    else:yok.append((k,i))
for d in range(5):
    for x in json.load(open(f'{O}hepsi/{d}.json')):
        q=x.split('|')
        if len(q)>6 and q[6]:ekle(q[6],q[0] if q[0].isdigit() else None)
for g in json.load(open(O+'games.json')):
    if 't' in g and not g.get('ni'):ekle(('e' if g.get('e') else 'k')+str(g['t']),g['id'][1:] if g['id'][0]=='s' and g['id'][1:].isdigit() else None)
os.makedirs(O+'img/b',exist_ok=True)
for f in D:
    h=O+f'img/b/{f}.webp'
    if os.path.lexists(h):os.unlink(h)
    os.link(B+f+'.webp',h)
for f in os.listdir(O+'img/b'):
    if f.endswith('.webp') and f[:-5] not in D:os.unlink(O+'img/b/'+f)
json.dump(A,open(O+'img/b/adres.json','w'),separators=(',',':'));print('steam',sum('/' in v for v in A.values()),'kendi',len(D),'yok',len(yok),yok[:6],os.path.getsize(O+'img/b/adres.json'),sum(os.path.getsize(B+f+'.webp') for f in D)>>20,'MB')
