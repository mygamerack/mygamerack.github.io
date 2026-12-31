import json,os
S='/tmp/claude-0/s/812457966443/scratchpad/sure/sure_son.json';O=json.load(open(S));B='/home/user/oyun-takip/'
for k in range(8):
    a=json.load(open(f'{B}hepsi/{k}.json'));o=[]
    for s in a:
        q=(s.split('|')+['']*8)[:8];o.append('|'.join(q+[O[('e' if q[0][0].isdigit() else '')+q[0]]]))
    open(f'{B}hepsi/{k}.json','w').write('[\n'+',\n'.join(json.dumps(x,ensure_ascii=False) for x in o)+'\n]')
G=json.load(open(B+'games.json'))
for g in G:g['o']=O[g['id']]
open(B+'games.json','w').write('[\n'+',\n'.join(json.dumps(g,ensure_ascii=False,separators=(',',':')) for g in G)+'\n]')
print([round(os.path.getsize(f'{B}hepsi/{k}.json')/1e6,2) for k in range(8)],len(G))
