import json,re,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor as T
def G(u):
    try:return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0','Accept-Language':'en'}),timeout=15).read()
    except Exception as e:return b''
Q={'robl':'Roblox official trailer','fnbr':'Fortnite Battle Royale official gameplay trailer','fn':'Fortnite official trailer chapter','mc':'Minecraft official trailer','mlbb':'Mobile Legends Bang Bang official cinematic trailer','gen':'Genshin Impact official launch trailer'}
def s(kv):
    k,q=kv;h=G('https://www.youtube.com/results?hl=en&search_query='+urllib.parse.quote(q)).decode('utf8','ignore');r=[]
    for m in re.finditer(r'"videoRenderer":\{"videoId":"([\w-]{11})".*?"title":\{"runs":\[\{"text":"(.*?)"\}.*?"ownerText":\{"runs":\[\{"text":"(.*?)"',h):r.append(m.groups())
    r=r[:9];
    for i,(v,t,c) in enumerate(r):
        b=G(f'https://i.ytimg.com/vi/{v}/maxresdefault.jpg') or G(f'https://i.ytimg.com/vi/{v}/hqdefault.jpg')
        if b:open(f'y/{k}{i}.jpg','wb').write(b)
    return k,r
with T(3) as p:
    for k,r in p.map(s,Q.items()):
        for i,x in enumerate(r):print(k,i,*x)
