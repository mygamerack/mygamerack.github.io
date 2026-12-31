# Verisi olmayan oyunlara benzer oyunlardan tahmin: çıktı sure_son.json (tahminler ~ ile başlar)
import json,re,sys,collections,numpy as np
from scipy.sparse import csr_matrix
from sklearn.ensemble import HistGradientBoostingRegressor as HR,HistGradientBoostingClassifier as HC
from sklearn.model_selection import KFold
S='/tmp/claude-0/s/812457966443/scratchpad/sure/';B='/home/user/oyun-takip/';HF='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKL'
R=json.load(open(S+'sure.json'));EL=json.load(open(S+'elle.json'));X=[]
for k,v in R.items():
    if v[0]!='s' and float(v.split(',')[0] or 0)>=500:R[k]='s'+str(round(float(v.split(',')[0])))
i=0
for k in range(8):
    for s in json.load(open(f'{B}hepsi/{k}.json')):
        q=(s.split('|')+['']*8)[:8];X.append((('e' if q[0][0].isdigit() else '')+q[0],q[1],int(re.sub(r'\D','',q[2][:4]) or 0),q[3],q[4],q[5],[int(t) for t in q[7].split(',') if t],i,q[2].endswith('?')));i+=1
PG={'PC':'a','PS5':'b','Xbox':'c','Switch 2':'d'}
for j,g in enumerate(json.load(open(B+'games.json'))):
    X.append((g['id'],g['n'],int(g['k'][:4]) if g['k'][:4]<'9' else 0,''.join(c for p,c in PG.items() if p in g['p']),''.join(HF[t] for t in g.get('y',[])),'',g.get('v',[])[:7],250+j if g.get('h') else min(19000,2500+(g.get('r') or 1500)*3),True))
for r in X:
    if r[1] in EL and r[0] not in R and r[2]>=EL[r[1]][0]-6:R[r[0]]=EL[r[1]][1]
tc=collections.Counter(t for r in X if r[0] in R for t in r[6]);T={t:n for n,(t,c) in enumerate(tc.most_common(230))}
def oz(r):
    v=np.zeros(5+29+38+len(T),np.float32);v[0]=r[2] or np.nan;v[1]=float(r[5]) if r[5] else np.nan;v[2]=np.log1p(r[7]);v[3]=len(r[3]);v[4]=len(r[1])
    for c in r[4]:v[5+HF.index(c)]=1
    for c in r[3]:v[34+HF.index(c)]=1
    for t in r[6]:
        if t in T:v[72+T[t]]=1
    return v
M=np.stack([oz(r) for r in X]);var=np.array([r[0] in R for r in X]);son=np.array([r[0] in R and R[r[0]][0]=='s' for r in X])
ana=np.array([float(R[r[0]].split(',')[0] or 1) if r[0] in R and R[r[0]][0]!='s' else np.nan for r in X]);I=np.where(var&~son)[0];y=np.log(np.clip(ana[I],.1,500))
# Aynı serinin (adın ilk 1, 2, 3 sözcüğü) öteki oyunlarının ortalaması; oyunun kendisi sayılmaz
KW=[[w for w in re.split(r'[^\w]+',r[1].lower()) if w and w not in('the','a','of')] for r in X];la=np.full(len(X),np.nan);la[I]=y;EK=np.full((len(X),6),np.nan,np.float32)
for h in(1,2,3):
    G=collections.defaultdict(lambda:[0.,0])
    for j in I:
        if len(KW[j])>=h:k=tuple(KW[j][:h]);G[k][0]+=la[j];G[k][1]+=1
    for j in range(len(X)):
        if len(KW[j])<h:continue
        s,n=G.get(tuple(KW[j][:h]),(0,0))
        if la[j]==la[j]:s-=la[j];n-=1
        if n>0:EK[j,h*2-2]=s/n;EK[j,h*2-1]=n
M=np.hstack([M,EK])
K=dict(max_iter=260,learning_rate=.07,max_leaf_nodes=31,min_samples_leaf=25,l2_regularization=2,loss='absolute_error')
tr,te=next(KFold(5,shuffle=True,random_state=1).split(I));m=HR(**K).fit(M[I[tr]],y[tr]);p=m.predict(M[I[te]]);f=np.exp(np.abs(p-y[te]));b=np.exp(np.abs(np.median(y[tr])-y[te]))
print('sınama',len(te),'ortanca kat',round(float(np.median(f)),2),'2 kat içinde %',round(float((f<2).mean()*100)),'hep aynı sayı desek %',round(float((b<2).mean()*100)))
z=I[te]>20000;print('az bilinenlerde 2 kat içinde %',round(float((f[z]<2).mean()*100)))
V=np.where(var)[0];tr,te=next(KFold(5,shuffle=True,random_state=1).split(V));c=HC(max_iter=150).fit(M[V[tr]],son[V[tr]]);q=c.predict_proba(M[V[te]])[:,1]>.6;print('sonu yok: isabet %',round(float(son[V[te]][q].mean()*100)),'adet',q.sum(),'/',son[V[te]].sum())
m=HR(**K).fit(M[I],y);c=HC(max_iter=150).fit(M[V],son[V]);Y=np.where(~var)[0];P=np.exp(m.predict(M[Y]));Q=c.predict_proba(M[Y])[:,1]
import unicodedata
duz=lambda s:re.sub(r'\W','',re.sub(r'\((19|20)\d\d\)','',s).lower());ad={}
for r in X:
    if r[0] in R and R[r[0]][0]!='s':
        d=duz(r[1]);
        if len(d)>5:ad.setdefault(d,R[r[0]])
L=[.5,1,1.5,2,3,4,5,6,8,10,12,15,20,25,30,40,50,60,80,100,150];O=dict(R);kd=dv=0
SR=collections.defaultdict(list)
for j in sorted(I,key=lambda j:X[j][7]):
    if X[j][7]<20000 and not X[j][8]:
        for n in range(1,min(5,len(KW[j]))+1):SR[tuple(KW[j][:n])].append(la[j])
for a,j in enumerate(Y):
    r=X[j];s=ad.get(duz(r[1])) if not r[8] else None;h=P[a]
    if s:h=float(s.split(',')[0] or h);kd+=1
    elif r[8]:  # çıkmamış devam oyunu: serinin en bilinen üç oyununun ortalaması
        w=[x for x in re.split(r'[^\w]+',r[1].split(':')[0].lower()) if x and x not in('the','a','of')]
        if len(w)>1 and re.fullmatch(r'\d{1,2}|[ivx]+',w[-1]):
            w=w[:-1];e=SR.get(tuple(w),[])[:3] if len(''.join(w))>4 else []
            if len(e)>1:h=float(np.exp(np.mean(e)));dv+=1
    O[r[0]]='~s' if Q[a]>.6 and not s else '~'+f'{min(L,key=lambda x:abs(np.log(x/h))):g}'
print('devam oyunu',dv,'kardeş sürümden',kd,'toplam',len(O),'gerçek',len(R));print(collections.Counter(v for v in O.values() if v[0]=='~').most_common(24))
json.dump(O,open(S+'sure_son.json','w'))
for n in['Grand Theft Auto VI','The Witcher 4','State of Decay 3','Mega Man: Dual Override','Metro 2039','FIFA 13','Super Mario 64','Fable','Citrus Summer','Danganronpa 2×2','Persona 4 Revival','Namco Museum','Pac-Man']:print(n,[O[r[0]] for r in X if r[1]==n])
