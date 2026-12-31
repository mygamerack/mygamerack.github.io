# Bütün Steam oyunlarının sahne görselleri: kütüphane afişi (yazısız), yoksa ilk ekran görüntüsü. Yetişkin içerikli oyunlar atlanır
import json,subprocess,time,re
from concurrent.futures import ThreadPoolExecutor as T
O='/home/user/oyun-sitesi/';I=set()
for d in range(5):
    for x in json.load(open(f'{O}hepsi/{d}.json')):
        i=x.split('|',1)[0]
        if i.isdigit():I.add(int(i))
for g in json.load(open(O+'games.json')):
    if g['id'][0] in'se' and g['id'][1:].isdigit():I.add(int(g['id'][1:]))
I=sorted(I);print(len(I),flush=True);R={};hata=[]
def al(l):
    j=json.dumps({"ids":[{"appid":i} for i in l],"context":{"language":"english","country_code":"US"},"data_request":{"include_assets":True,"include_screenshots":True}})
    for n in range(6):
        r=subprocess.run(['curl','-s','--compressed','-m','40','-G','https://api.steampowered.com/IStoreBrowseService/GetItems/v1/','--data-urlencode','input_json='+j],capture_output=True)
        try:
            c={}
            for x in json.loads(r.stdout)['response']['store_items']:
                if 'appid' not in x:continue
                a=x.get('assets')or{};s=(x.get('screenshots')or{}).get('all_ages_screenshots')or[]
                c[x['appid']]=[a.get('library_hero',''),a.get('library_hero_2x',''),[re.sub(r'^steam/apps/\d+/|\?.*','',q['filename']) for q in s[:2]],x.get('content_descriptorids')or[],a.get('header',''),a.get('header_2x','')]
            return c
        except Exception as e:time.sleep(5*(n+1))
    hata.append(l);return {}
t0=time.time()
with T(6) as t:
    for n,x in enumerate(t.map(al,[I[i:i+150] for i in range(0,len(I),150)])):
        R.update(x)
        if n%100==0:print(n,len(R),round(time.time()-t0),flush=True)
json.dump(R,open('/home/user/oyun-kaynak/net/sahne.json','w'));print('BİTTİ',len(R),'hata',len(hata),flush=True)
