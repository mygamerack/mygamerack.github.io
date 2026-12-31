# Profil dosyaları: profil/0.json en bilinen 8000 oyun + takvim, 1..5 kalanlar. Satır: "yt|yapımcı|yayıncı|tanıtım"; yt başında ? varsa fragman olduğu kesin değil
import unicodedata,json,os,glob,html,re
S='/tmp/claude-0/s/812457966443/scratchpad/prof/';B='/home/user/oyun-takip/';P=json.load(open(S+'profil.json'));T=json.load(open(S+'steam.json'));OE=json.load(open(S+'oembed.json')) if os.path.exists(S+'oembed.json') else {}
# hepsi/1..7 → 1..4 (yayında en çok 512 dosya olabiliyor)
F=sorted(glob.glob(B+'hepsi/[0-9].json'));A=[json.load(open(f)) for f in F]
if len(A)==8:
    r=[x for a in A[1:] for x in a];q=-(-len(r)//4);A=[A[0]]+[r[i*q:(i+1)*q] for i in range(4)]
    for k in range(1,8):
        if k<5:open(f'{B}hepsi/{k}.json','w').write('[\n'+',\n'.join(json.dumps(x,ensure_ascii=False) for x in A[k])+'\n]')
        else:os.remove(f'{B}hepsi/{k}.json')
temiz=lambda s:re.sub(r'\s+',' ',html.unescape(s or '')).replace('|','/').strip()
turkce=lambda s:bool(re.search(r'[ğışİŞĞ]|\b(ve|bir|için|ile|bu|oyun\w*)\b',s))
AD={}
sade=lambda s:unicodedata.normalize('NFKD',s.lower().replace('ı','i')).encode('ascii','ignore').decode()
ROM=dict(ii='2',iii='3',iv='4',v='5',vi='6',vii='7',viii='8',ix='9');GEN={'the','and','for','game','edition','trailer','official','of','a'}
soz=lambda s:{ROM.get(w,w) for w in re.findall(r'[a-z0-9]+',sade(s.replace('’','').replace("'",'')))}-GEN
def baska(ad,bas): # video başlığında oyunun adından hiçbir iz yoksa yanlış eşleşmiştir (Latin dışı başlıklara karışılmaz)
    if len(re.findall(r'[^\x00-\u024f\u2000-\u2fff]',bas))>3:return False
    a=soz(ad);b=soz(bas);bb=re.sub(r'[^a-z0-9]','',sade(bas))
    return bool(a) and not a&b and not any(len(w)>3 and w in bb for w in a) and re.sub(r'[^a-z0-9]','',sade(ad)) not in bb
DUS=[]
def satir(id):
    p=P.get(id) or['',0,'','',''];v=p[0];o=OE.get(v)
    if v and o is not None:
        if not o:v=''
        elif o[0]!='?' and baska(AD.get(id,''),o):DUS.append((AD[id],o));v=''
        elif not re.search(r'trailer|teaser|reveal|announc|launch|fragman|official|intro|cinematic|opening|commercial|\bcm\b|\bad\b',o,re.I):v='?'+v
    elif v and not p[1]:v='?'+v
    t=temiz(T.get(id[1:],'')) if id[0]=='e' else ''
    return'|'.join([v,temiz(p[2]),temiz(p[3]),t if turkce(t) else '']).rstrip('|')
I=[('e' if s[0].isdigit() else '')+s.split('|',1)[0] for a in A for s in a];G=json.load(open(B+'games.json'))
AD.update((g['id'],g['n']) for g in G);AD.update((('e' if s[0].isdigit() else '')+s.split('|',1)[0],s.split('|',2)[1]) for a in A for s in a)
os.makedirs(B+'profil',exist_ok=True);q=-(-(len(I)-8000)//5);S0=[0,8000]+[8000+q*k for k in range(1,5)]+[len(I)]
for k in range(6):
    o={'s':[satir(i) for i in I[S0[k]:S0[k+1]]]}
    if not k:o['t']={g['id']:satir(g['id']) for g in G if satir(g['id'])}
    json.dump(o,open(f'{B}profil/{k}.json','w'),ensure_ascii=False,separators=(',',':'))
Z=json.load(open(B+'hepsi/ozet.json'));Z['k']=len(A);Z['pb']=S0[:6];Z['yt']={i:satir(i).split('|')[0] for i in Z['vit']+[g['id'] for g in G if g.get('b')] if satir(i).split('|')[0] and satir(i)[0]!='?'};json.dump(Z,open(B+'hepsi/ozet.json','w'),ensure_ascii=False)
print([round(os.path.getsize(f'{B}profil/{k}.json')/1e6,2) for k in range(6)],[len(a) for a in A],len(Z['yt']),len(Z['vit']),sum(turkce(x) for x in T.values()),len(T))
print('yanlış eşleşme diye atılan',len(DUS),DUS[::max(1,len(DUS)//25)])
x=[satir(i).split('|')[0] for i in I];print('doğrudan fragman',sum(bool(v) and v[0]!='?' for v in x),'başka video',sum(v[:1]=='?' for v in x),'ilk 1000:',sum(bool(v) for v in x[:1000]))
