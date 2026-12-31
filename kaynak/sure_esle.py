# Oyun sürelerini eşler: çıktı sure.json = {id: "ana,yan,hepsi" | "s120"(sonu yok, ort. oynanma)}
import csv,json,re,unicodedata,collections
csv.field_size_limit(10**9);S='/tmp/claude-0/s/812457966443/scratchpad/sure/';B='/home/user/oyun-takip/'
def duz(s):
    s=unicodedata.normalize('NFKD',s.lower().replace('&',' and ').replace('ı','i'));return re.sub(r'[^\w]','',''.join(c for c in s if not unicodedata.combining(c))).replace('_','')
def f1(x):return f'{x:.1f}'.rstrip('0').rstrip('.')
P={'PC':'a','PlayStation 5':'b','Xbox Series X/S':'c','Nintendo Switch 2':'d','PlayStation 4':'e','Xbox One':'f','Nintendo Switch':'g','PlayStation 3':'h','Xbox 360':'i','Wii U':'j','Wii':'k','PlayStation 2':'l','Xbox':'m','Nintendo GameCube':'n','PlayStation':'o','Nintendo 64':'p','Dreamcast':'q','Sega Saturn':'r','Super Nintendo':'s','NES':'t','Sega Mega Drive/Genesis':'u','Sega Master System':'v','Nintendo 3DS':'w','Nintendo DS':'x','Game Boy Advance':'y','Game Boy Color':'z','Game Boy':'A','PlayStation Portable':'B','PlayStation Vita':'C','Atari 2600':'D','Mobile':'EF'}
on=collections.defaultdict(list)
ATI={'and','ve','the','version','soccer','ea','sports','remastered'}
def duz2(s):return '~'+''.join(duz(w) for w in re.split(r'[^\w]+',s.replace('’','').replace("'",'')) if w and w.lower() not in ATI)
sid={};ad=collections.defaultdict(list);n=0
for r in csv.DictReader(open(S+'k/morganjyoung_Steambacklogstore/hltb_data.csv',errors='replace',newline='')):
    g=lambda k:float(r['game_'+k] or 0)
    m,p,h,a=[g(k)/3600 for k in('comp_main','comp_plus','comp_100','comp_all')];mc=int(g('comp_main_count'));nm,nc=g('invested_mp_count'),g('invested_co_count');mp=(g('invested_mp')*nm+g('invested_co')*nc)/3600/((nm+nc) or 1);sonsuz=mp and g('comp_lvl_mp') and (not g('comp_lvl_sp') or nm+nc>=.4*g('comp_all_count'))
    y=int(min([r['game_release_'+z][:4] for z in('world','na','eu','jp') if r['game_release_'+z][:4]>'1950'] or ['0']))
    # ana süre yoksa her tür oynanışın ortalaması; hiçbiri yoksa ve çok oyunculuysa sonu yok
    if not m:m=p or a
    if m and not sonsuz:v=[m,max(p,m) if p else 0,max(h,m) if h else 0];d=','.join(f1(max(x,.1)) if x else '' for x in v).rstrip(',')
    elif mp:d='s'+str(max(1,round(mp)))
    else:continue
    n+=1;o=(y,d,int(g('count_total')),set(''.join(P.get(x.strip(),'') for x in r['game_profile_platform'].split(','))),r['game_game_type'])
    for k in('game_profile_steam','game_profile_steam_alt'):
        i=r[k]
        if i not in('','0') and (i not in sid or sid[i][2]<o[2]):sid[i]=o
    if r['game_game_type'] in('game','multi'):
        for s in{duz(r['game_game_name']),duz2(r['game_game_name']),*[duz(x) for x in r['game_game_alias'].split(',')[:3]]}:
            if len(s)>1:ad[s].append(o)
        for h in re.finditer(r'(?::| [-–]) ',r['game_game_name']):on[duz(r['game_game_name'][:h.start()])].append(o)
# İkinci kaynak: Temmuz 2026 (yeni çıkanlar); yalnız ilkinde olmayan oyunlar için
Z=S+'k/datavizlouis_gnv-starter-kit/data/';GP={r['GNV_ID']:r for r in csv.DictReader(open(Z+'review_playtime.csv',errors='replace'))};y2=0
for r in csv.DictReader(open(Z+'review_game_details.csv',errors='replace')):
    q=GP.get(r['GNV_ID']);
    if not q:continue
    g=lambda k:float(q['PLAYTIME_'+k] or 0)
    m=g('MAIN') or g('EXTRA') or g('AVG');mpc=g('MP_COUNT')+g('COOP_COUNT')
    if not m or m>1500:continue
    if mpc>=.4*max(1,g('AVG_COUNT')):d='s'+str(round((g('MP')*g('MP_COUNT')+g('COOP')*g('COOP_COUNT'))/mpc) or 1)
    else:d=','.join(f1(max(x,.1)) if x else '' for x in(m,max(g('EXTRA'),m) if g('EXTRA') else 0,max(g('FULL'),m) if g('FULL') else 0)).rstrip(',')
    y=int(r['FIRST_RELEASED'][:4] or 0) if r['FIRST_RELEASED'][:4].isdigit() else 0
    o=(y,d,int(g('AVG_COUNT')),set(),'game');i=re.search(r'\d+',r['URL_STEAMID'] or '')
    if i and i[0] not in sid:sid[i[0]]=o;y2+=1
    for s in{duz(r['GAME_TITLE']),duz2(r['GAME_TITLE'])}:
        if len(s)>1 and not any(abs(o[0]-x[0])<=1 for x in ad[s]):ad[s].append(o)
print('ikinci kaynaktan yeni steam',y2)
print('süreli kayıt',n,'steam',len(sid))
def bul(id,nm,yil,pl,cikmadi):
    m=re.match(r'[es]?(\d+)$',id)
    if m and m[1] in sid and not(cikmadi and sid[m[1]][0]<2015 and sid[m[1]][0]):return sid[m[1]][1],1
    ny=re.sub(r'\((19|20)\d\d\)','',nm);pl=set(pl)
    if nm in EL:ny=EL[nm]
    for k,(kay,esik) in enumerate([(ad.get(duz(ny)),3),(ad.get(duz2(ny)),2),(on.get(duz(ny)),1)]):
        if not kay:continue
        c=[o for o in kay if cikmadi or not o[3] or o[3]&pl] or ([] if k else kay)
        if not c:continue
        if yil:
            b=min(c,key=lambda o:(abs((o[0] or 3000)-yil),-o[2]))
            if k==2:
                if len(c)==1 and abs(b[0]-yil)<=1 and b[3]&pl and len(duz(ny))>4 and not cikmadi:return b[1],2
                continue
            if abs(b[0]-yil)<=1:return b[1],2
            if cikmadi:return None,0
            u=max(c,key=lambda o:o[2]);tek=all(o is u or o[2]*5<u[2] for o in c)
            if tek and u[3]&pl and (abs(u[0]-yil)<=esik or u[0]<=yil and len(duz(nm))>6 and k==0):return u[1],3
        elif not cikmadi and k<2 and len(c)==1 and c[0][3]&pl:return c[0][1],3
    return None,0
EL={'Fortnite Battle Royale':'Fortnite','Pokémon Red / Blue':'Pokémon Red and Blue','Metal Gear Solid 4':'Metal Gear Solid 4: Guns of the Patriots','Osu!':'osu!'}
R={};say=collections.Counter();top=collections.Counter()
i=0
for k in range(8):
    for s in json.load(open(f'{B}hepsi/{k}.json')):
        q=(s.split('|')+['']*8)[:8];u=q[2].endswith('?');d,t=bul(q[0],q[1],int(re.sub(r'\D','',q[2][:4]) or 0),q[3],u);say[t]+=1
        if d:R[('e' if q[0][0].isdigit() else '')+q[0]]=d
        for L in(200,1000,5000,20000):
            if i<L:top[L]+=bool(d)
        i+=1
print(i,say,'ilk N içinde verisi olan',dict(top));gs=0
for g in json.load(open(B+'games.json')):
    y=int(g['k'][:4]) if g['k'][:4]<'9' else 0;d,t=bul(g['id'],g['n'],y,'',True)
    if d:R[g['id']]=d;gs+=1
print('takvim',gs);json.dump(R,open(S+'sure.json','w'))
A={}
for k in range(3):
    for s in json.load(open(f'{B}hepsi/{k}.json')):
        q=s.split('|');A.setdefault(q[1],[]).append((q[2],R.get(('e' if q[0][0].isdigit() else '')+q[0])))
for z in['Resident Evil 4','Counter-Strike 2','Minecraft','League of Legends','World of Warcraft','Hollow Knight: Silksong','Clair Obscur: Expedition 33','Super Mario World','PEAK','ARC Raiders','Donkey Kong Bananza','VALORANT','FIFA 14','Pokémon X/Y','Tomb Raider']:print(z,A.get(z))
