# "Ulaşım simülatörü" türünü (29, harfi D) yalnız üyelikli sitenin verisine yazar. deneme: python3 -I net/ulasim_yaz.py ; yazmak için: yaz
import json,re,sys,os,random
S='/home/user/oyun-sitesi/';R={int(k):v for k,v in json.load(open('/home/user/oyun-kaynak/net/ulasim.json')).items()}
GUC={10383,1616};ARAC={1100687,15045,7622,6910,13577};YOL={1644}
# Savaş, yarış, korku ve benzeri ağır basıyorsa ulaşım simülatörü sayılmaz
YOK={37799,4168,11104,1678,4994,1774,1663,4255,4885,1667,122,3814,1716,1625,1659,4637,4026,9551,3799,12095,9130,5613,1665,1664,1721,1645,16598,701,15564,87918,4520,5900,1684,1755,7208,5900,220585,22602,1743,3916,84,1445}
AD=re.compile(r"\b(euro|american|german|world|heavy|cargo|garbage|farm|city|fire)?\s*(truck|trucker|bus|coach|train|tram|metro|subway|railway|railroad|rail|taxi|cab|flight|ferry|ship|boat|airport|airline|airliner|helicopter|plane|airplane|ambulance|delivery|driving|driver|transport|trucking|limousine|submarine|tow truck|tractor|van|forklift|crane|bike|motorcycle|car driving|truck driving|bus driver)\s*(driving|driver|parking|cargo)?\s*(sim|simulator|simulation|simulatör)\b|\b(train sim|trainz|omsi|train simulator|flight simulator|bus simulator|truck simulator|transport fever|transport tycoon|openttd|railroad tycoon|densha de go|x-plane|flight unlimited|18 wheels of steel|ship simulator|microsoft flight)\b",re.I)
ADYOK=re.compile(r"redneck|economicon|fire crew|mechanic|repair|detailing|dealer|wash|tuning|junkyard|flipper|combat|zombie|attack|war\b|warfare|horror|shooter|racing|race\b|for sale|car sale|auto sale|fish|star wars|domino|food truck|recycl|graveyard|renovation|thought exp|pigeon|\bpigs?\b|eagle|dragon|track and field|coach sim|rip n ship|gift stream|squadron|stealth|\bf-?\d+|tomcat|jaws|\baery\b|sales|lumberjack|police|birchian|parking lot|gas station|bridge constructor|toy|vampire|warrior",re.I)
def uy(i,ad):
    if ADYOK.search(ad):return False
    if AD.search(ad):return True
    if i not in R:return False
    t=[a for a,_ in R[i][1]];b=t[:8]
    if 599 not in t[:9] or YOK&set(t[:12]):return False
    if 699 in t[:7] and not GUC&set(t[:4]):return False
    if GUC&set(t[:5]):return True
    # Yalnız uçuş, sürüş ya da deniz etiketi olanlarda gerçekçilik etiketi de aranır
    return bool(ARAC&set(t[:5])) and 4175 in t[:10] and (15045 in t[:5] or 1644 in t[:9] or 6910 in t[:4] or 13577 in t[:4])
if __name__=='__main__':
    yaz='yaz' in sys.argv;L=[];n=0
    for d in range(5):
        p=f'{S}hepsi/{d}.json';A=json.load(open(p));de=0
        for j,x in enumerate(A):
            q=x.split('|');i=int(q[0]) if q[0].isdigit() else -1
            if uy(i,q[1]):
                L.append((d,j,q[0],q[1],q[4],i in R and [a for a,_ in R[i][1]][:6]))
                y='D'+q[4].replace('D','').replace('o','')[:3];y=y[:2]+'o'+y[2:] if len(y)<4 else y
                q[4]=y;A[j]='|'.join(q);de+=1
            elif 'D' in q[4]:q[4]=q[4].replace('D','');A[j]='|'.join(q);de+=1
        n+=de
        if yaz:os.path.lexists(p) and os.remove(p);open(p,'w').write('[\n'+',\n'.join(json.dumps(x,ensure_ascii=False) for x in A)+'\n]')
    # Yaklaşan oyunlar (games.json) ve tür sayıları (ozet.json)
    G=json.load(open(S+'games.json'));Y=[]
    for g in G:
        i=int(g['id'][1:]) if re.fullmatch(r's\d+',g['id']) else -1;y=[x for x in g.get('y') or [] if x!=29]
        if uy(i,g['n']):Y.append(g['n']);y=[29]+y
        if 'y' in g:g['y']=y
    print('yaklaşan',len(Y),Y)
    if yaz:
        p=S+'games.json';os.remove(p);open(p,'w').write('[\n'+',\n'.join(json.dumps(g,ensure_ascii=False,separators=(',',':')) for g in G)+'\n]')
        T=[0]*30
        for g in G:
            for t in g.get('y') or []:T[t]+=1
        for d in range(5):
            for x in json.load(open(f'{S}hepsi/{d}.json')):
                for c in x.split('|')[4]:T['abcdefghijklmnopqrstuvwxyzABCD'.index(c)]+=1
        p=S+'hepsi/ozet.json';o=json.load(open(p));print('eski',o['tur'],'yeni',T);o['tur']=T;os.remove(p);open(p,'w').write(json.dumps(o,ensure_ascii=False,separators=(',',':')))
    print('ulaşım',len(L),[sum(x[0]==d for x in L) for d in range(5)]);json.dump(L,open('/tmp/claude-0/s/812457966443/scratchpad/ulasim_l.json','w'),ensure_ascii=False)
    print('ünlüler',[x[3] for x in L if x[0]==0]);random.seed(4)
    print('ada göre',[x[3] for x in random.sample([x for x in L if not x[5]],40)]);print('etikete göre',[x[3] for x in random.sample([x for x in L if x[5] and not AD.search(x[3])],150)])
