# Kapaklı Steam oyunlarının en büyük yatay kapağının adresi: IStoreBrowseService (anahtar istemez)
import json,subprocess,sys,time
from concurrent.futures import ThreadPoolExecutor as T
O='/home/user/oyun-sitesi/';I=set()
for d in range(5):
    for x in json.load(open(f'{O}hepsi/{d}.json')):
        q=x.split('|')
        if len(q)>6 and q[6] and q[0].isdigit():I.add(int(q[0]))
for g in json.load(open(O+'games.json')):
    if g['id'][0]=='s' and g['id'][1:].isdigit():I.add(int(g['id'][1:]))
    if g['id'][0]=='e' and g['id'][1:].isdigit():I.add(int(g['id'][1:]))
I=sorted(I);print(len(I),flush=True)
def al(l):
    j=json.dumps({"ids":[{"appid":i} for i in l],"context":{"language":"english","country_code":"US"},"data_request":{"include_assets":True}})
    for n in range(5):
        r=subprocess.run(['curl','-s','-m','40','-G','https://api.steampowered.com/IStoreBrowseService/GetItems/v1/','--data-urlencode','input_json='+j],capture_output=True)
        try:return {str(x['appid']):x.get('assets') or {} for x in json.loads(r.stdout)['response']['store_items'] if 'appid' in x}
        except Exception as e:time.sleep(4*(n+1))
    return {}
R={}
with T(4) as t:
    for x in t.map(al,[I[i:i+150] for i in range(0,len(I),150)]):R.update(x)
json.dump(R,open('/home/user/oyun-kaynak/net/steam.json','w'));print('alınan',len(R),'boş',sum(not v for v in R.values()))
