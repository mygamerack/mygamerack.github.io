# sahne/<0-511>.json: oyun kimliği → arka plan görselinin yolu. S: Steam yolu, Y: fragman (YouTube), N: oyun içi görüntü (libretro)
import json,os,collections,re
O='/home/user/oyun-sitesi/';S='/tmp/claude-0/s/812457966443/scratchpad/';R=json.load(open('/home/user/oyun-kaynak/net/sahne.json'))
D=open(S+'snap/depo.txt').read().split();V={b:set(open(f'{S}snap/{b}.txt').read().split('\n')) for b in D};A={o['id']:o['art'] for o in json.load(open(S+'hep/O.json')) if o.get('art')}
P=[json.load(open(f'{O}profil/{k}.json')) for k in range(6)];yt=lambda s:(s or'').split('|')[0]
# Sahne görseli yalnız renk ve ışık olanlar: ekran görüntüsü öne geçer
SOYUT={'1328670'}
def sh(s):
    h=0
    for c in s:h=(h*31+ord(c))&0xffffffff
    return h%512
C=collections.Counter();B=[{} for _ in range(512)]
def ekle(id,app,v,art,kap):
    y=[]
    if app:
        r=R.get(app)
        if r and 3 in r[3]:C['yetişkin']+=1;return
        if r:
            a,b,ss=r[0],r[1],r[2]
            e=''
            if ss:m=re.fullmatch(r'(?:([0-9a-f]{40})/)?ss_([0-9a-f]{40})\.jpg',ss[0]);e='S'+('*'+m[2] if m and m[1]==m[2] else '-'+m[2] if m and not m[1] else ss[0])
            if a and not(app in SOYUT and e):
                p=a.replace('library_hero.jpg','~')
                if b:p+='+' if b==a.replace('.jpg','_2x.jpg') else '|'+b
                y.append('S'+p)
            if e:y.append(e)
    if not y:
        n=next((f'N{D.index(b)}/{x[:-4]}' for b,x in art if x in V[b] and x.endswith('.png')),None)
        if v and v[0]!='?':y.append('Y'+v)
        if n:y.append(n)
        if v and v[0]=='?':y.append('Y'+v[1:])
    C[('steam' if app else 'konsol',''.join(x[0] for x in y) or ('kapak' if kap else 'yok'))]+=1
    if y:B[sh(id)][id]='\n'.join(y)
i=0;s=[x for p in P for x in p['s']]
for d in range(5):
    for x in json.load(open(f'{O}hepsi/{d}.json')):
        q=x.split('|');n=q[0].isdigit();ekle('e'+q[0] if n else q[0],q[0] if n else None,yt(s[i]),A.get(q[0],[]),len(q)>6 and q[6]);i+=1
for g in json.load(open(O+'games.json')):
    if not g.get('b'):n=g['id'][0]=='s' and g['id'][1:].isdigit();ekle(g['id'],g['id'][1:] if n else None,yt(P[0]['t'].get(g['id'])),[],'t' in g)
os.makedirs(O+'sahne',exist_ok=True)
for k,b in enumerate(B):json.dump(b,open(f'{O}sahne/{k}.json','w'),ensure_ascii=False,separators=(',',':'))
print(i,len(s),C.most_common());z=[os.path.getsize(f'{O}sahne/{k}.json') for k in range(512)];print(sum(z)>>20,'MB, en çok',max(z))
