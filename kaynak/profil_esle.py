# Oyunların profil bilgisi: YouTube videosu, yapımcı, yayıncı, eleştirmen puanı → prof/profil.json = {id:[yt,fragmanmı,yapımcı,yayıncı,puan]}
import csv,json,re,unicodedata,collections,glob
csv.field_size_limit(10**9);S='/tmp/claude-0/s/812457966443/scratchpad/';B='/home/user/oyun-takip/';K=S+'sure/k/'
def duz(s):
    s=unicodedata.normalize('NFKD',s.lower().replace('&',' and ').replace('ı','i'));return re.sub(r'[\W_]','',''.join(c for c in s if not unicodedata.combining(c)))
yt=lambda u:(re.search(r'v=([\w-]{11})(?![\w-])',u or '') or [0,''])[1]
M=K+'riccardoRubei_MSR2024-Data-Showcase/final_dataset/';VA={}
for r in csv.reader(open(M+'all_videos.csv',errors='replace')):
    if yt(r[0]):VA[yt(r[0])]=r[1].lower() if len(r)>1 else ''
VI=collections.defaultdict(list)
for r in csv.reader(open(M+'video_ids.csv',errors='replace')):
    if len(r)>1:VI[r[0]]+=[yt(x) for x in r[1].split('#') if yt(x)]
frag=lambda v:bool(re.search(r'trailer|teaser|announce|reveal|launch',VA.get(v,'')))
sira=lambda v:0 if re.search('launch|release|official trailer|^trailer',VA.get(v,'')) else 1 if frag(v) else 2 if v not in VA else 3
Z=K+'datavizlouis_gnv-starter-kit/data/';PU={r['GNV_ID']:r for r in csv.DictReader(open(Z+'review_popularity.csv',errors='replace'))}
sid={};ad=collections.defaultdict(list);kul=collections.Counter();gor=set()
D=list(csv.DictReader(open(Z+'review_game_details.csv',errors='replace')));kul.update(yt(r['URL_YOUTUBE']) for r in D)
bol=lambda s:', '.join(list(dict.fromkeys(x.strip() for x in s.split('|') if x.strip()))[:2])[:70].replace('"','')
for r in D:
    v=list(dict.fromkeys(([yt(r['URL_YOUTUBE'])] if yt(r['URL_YOUTUBE']) and kul[yt(r['URL_YOUTUBE'])]<4 else [])+VI.get(r['IGDB_ID'],[])));v=min(v,key=sira) if v else ''
    p=PU.get(r['GNV_ID'],{});pu=p.get('SCORE_META','') if p.get('SCORE_META_SOURCE')=='metacritic' else '';dv,pb=bol(r['DEVELOPER']),bol(r['PUBLISHER'])
    if not(v or dv or pb or pu):continue
    y=int(r['FIRST_RELEASED'][:4]) if r['FIRST_RELEASED'][:4].isdigit() else 0
    o=(y,[v,int(frag(v)),dv,', '.join(x for x in pb.split(', ') if x not in dv),str(round(float(pu))) if pu else ''],int(float(p.get('NO_OF_CRITIC_REVIEWS') or 0)));gor.add(r['IGDB_ID'])
    i=re.search(r'\d+',r['URL_STEAMID'] or '')
    if i:sid.setdefault(i[0],o)
    ad[duz(r['GAME_TITLE'])].append(o)
ek=0
for f in glob.glob(M+'all_games_*.csv'):
    for r in csv.DictReader(open(f,errors='replace')):
        i=r.get('id') or r.get('id_game')
        if i in gor or not VI.get(i):continue
        gor.add(i);v=min(VI[i],key=sira);e=r.get('first_release_date') or '';y=[str(1970+int(int(e)/31556952))] if re.fullmatch(r'-?\d+',e) else None;ad[duz(r['name'])].append((int(y[0]) if y else 0,[v,int(frag(v)),'','',''],0));ek+=1
print('kayıt',len(D),'ek',ek,'steam',len(sid))
def bul(id,nm,yil,u):
    m=re.match(r'[es]?(\d+)$',id);a=sid.get(m[1]) if m else None
    L=ad.get(duz(re.sub(r'\((19|20)\d\d\)','',nm))) or ad.get(duz(nm)) or [];b=None
    if L:
        if yil:
            b=min(L,key=lambda o:(abs((o[0] or 2999)-yil),-o[2]))
            if abs(b[0]-yil)>(2 if u else 1) and not(b[0]==0 and len(L)==1 and u):b=None
        elif len(L)==1 and (not u or L[0][0]==0 or L[0][0]>2025):b=L[0]
    if a and b and a is not b:return[(a[1][0] or b[1][0]),a[1][1] if a[1][0] else b[1][1]]+[a[1][k] or b[1][k] for k in(2,3,4)]
    o=a or b;return o[1] if o else None
R={};T=collections.Counter();i=0;eks=[]
for k in range(len(glob.glob(B+'hepsi/[0-9].json'))):
    for s in json.load(open(f'{B}hepsi/{k}.json')):
        q=s.split('|');id=('e' if q[0][0].isdigit() else '')+q[0];p=bul(id,q[1],int(q[2][:4]) if q[2][:4].isdigit() else 0,q[2].endswith('?'))
        if p:R[id]=p
        for L in(200,1000,5000,20000,10**9):
            if i<L:T[L,'video']+=bool(p and p[0]);T[L,'fragman']+=bool(p and p[1]);T[L,'yapımcı']+=bool(p and p[2])
        if i<300 and not(p and p[0]):eks.append(q[1])
        i+=1
c=0
for g in json.load(open(B+'games.json')):
    p=bul(g['id'],g['n'],int(g['k'][:4]) if g['k'][:4]<'9' else 0,True)
    if p:R[g['id']]=p;c+=bool(p[0])
print(T);print('takvim video',c);print(eks[:70]);json.dump(R,open(S+'prof/profil.json','w'))
for k in('e1245620','kminecraft','e570','e292030','armatus'):print(k,R.get(k))
