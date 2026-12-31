# Ulaşım simülatörü adayları: Steam etiketlerinden (IStoreQueryService, IStoreBrowseService; anahtar istemez)
import json,subprocess,time
from concurrent.futures import ThreadPoolExecutor as T
A='https://api.steampowered.com/';C={"language":"english","country_code":"US"}
def al(u,j):
    for n in range(5):
        r=subprocess.run(['curl','-s','-m','40','-G',A+u,'--data-urlencode','input_json='+json.dumps(j)],capture_output=True)
        try:return json.loads(r.stdout)['response']
        except Exception:time.sleep(3*(n+1))
    raise SystemExit('alınamadı '+u)
def etiket(t):
    I=[];b=0
    while 1:
        r=al('IStoreQueryService/Query/v1/',{"query":{"start":b,"count":1000,"filters":{"tagids_must_match":[{"tagids":[str(t)]}],"type_filters":{"include_games":True}}},"context":C})
        x=[i['appid'] for i in r.get('ids',[])];I+=x;b+=len(x);n=r['metadata']['total_matching_records']
        if not x or b>=n:return t,n,I
S=set()
with T(4) as p:
    for t,n,I in p.map(etiket,[10383,1616,1100687,15045,1644,7622,6910,13577]):print(t,n,len(I),flush=True);S|=set(I)
I=sorted(S);print('aday',len(I),flush=True)
def oge(l):return al('IStoreBrowseService/GetItems/v1/',{"ids":[{"appid":i} for i in l],"context":C,"data_request":{"include_tag_count":20}}).get('store_items',[])
R={}
with T(4) as p:
    for x in p.map(oge,[I[i:i+150] for i in range(0,len(I),150)]):
        for g in x:
            if g.get('tags'):R[g['appid']]=[g.get('name'),[[t['tagid'],t.get('weight',0)] for t in g['tags']]]
json.dump(R,open('/home/user/oyun-kaynak/net/ulasim.json','w'));print('etiketli',len(R))
