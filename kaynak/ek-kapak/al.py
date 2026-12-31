import json,urllib.request,urllib.parse,urllib.error,time,os
T0=time.time()
def G(u,s=100):
    while time.time()-T0<s:
        try:return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'cover-fetch/1.0'}),timeout=15).read()
        except urllib.error.HTTPError as e:
            if e.code!=429:print(e.code,u[:90]);return
            w=e.headers.get('Retry-After') or '';w=int(w) if w.isdigit() else 12;print('bekle',w,flush=True);time.sleep(w+1)
M=dict(l.split('=',1) for l in '''kgenshinimpact=Genshin Impact
kpubgmobile=PUBG Mobile
kminecraft=Minecraft
cpc-fortnitebattleroyale=Fortnite Battle Royale
kroblox=Roblox
kfortnite=Fortnite
candroid-mobilelegendsbangbang=Mobile Legends: Bang Bang
cps2-granturismo4=Gran Turismo 4
cpc-needforspeedundercover=Need for Speed: Undercover
csnes-streetfighter2worldwarrior=Street Fighter II: The World Warrior
cps3-granturismo=Gran Turismo (2009 video game)
cds-pokemonmysterydungeonexplorersof=Pokémon Mystery Dungeon: Explorers of Time and Explorers of Darkness
cxbox360-ghostbustersvideogamedsversion=Ghostbusters: The Video Game
cps2-rockstargamesdoublepackgrandthef=Grand Theft Auto: Double Pack
c3ds-nintendogscats=Nintendogs + Cats
cwii-highschoolmusicalsingit=High School Musical: Sing It!
cpc-sleepingdogs=Sleeping Dogs (video game)
cps2-transformersgamexbox360ps2ps3wii=Transformers: The Game
cpc-hearthstone=Hearthstone
candroid-clashroyale=Clash Royale
candroid-pubgmobile=PUBG Mobile
kmetroidprime4beyond=Metroid Prime 4: Beyond
c3ds-yokaiwatch2gansohonke=Yo-kai Watch 2
c3ds-yokaiwatch2shinuchi=Yo-kai Watch 2
cwii-soniccolors=Sonic Colors
cnes-disneysducktales=DuckTales (video game)
cpc-simslivinlarge=The Sims: Livin' Large
cps3-transformersrevengeoffallenxbox3=Transformers: Revenge of the Fallen (video game)
cpc-kingdomsofamalurreckoning=Kingdoms of Amalur: Reckoning
cpc-farmingsimulator2015=Farming Simulator 15
cps3-easportsactive2=EA Sports Active 2
cwii-supermarioallstarslimitededition=Super Mario All-Stars
cmegadrive-mortalkombat2usandotherssales=Mortal Kombat II
cpc-f12010=F1 2010 (video game)
c3ds-yokaiwatchbusters=Yo-kai Watch Blasters
cps2-starwarsbattlefront2ussales=Star Wars: Battlefront II (2005 video game)
cps3-amazingspidermanconsoleversion=The Amazing Spider-Man (2012 video game)
cpc-devilmaycry3dantesawakeningspeci=Devil May Cry 3: Dante's Awakening
cpc-walkingdeadatelltalegamesseries=The Walking Dead (video game)
cgba-pokemonmysterydungeonredblueresc=Pokémon Mystery Dungeon: Blue Rescue Team and Red Rescue Team
cxbox360-pgr4projectgothamracing4=Project Gotham Racing 4
cps3-ncaafootball13=NCAA Football 13
cn64-1080teneightysnowboarding=1080° Snowboarding
cpc-sniperelitev2=Sniper Elite V2
cps2-medalofhonoreuropeanassaultallre=Medal of Honor: European Assault
cpc-proevolutionsoccer2015=Pro Evolution Soccer 2015
cps3-kingdomhearts=Kingdom Hearts HD 1.5 Remix
cxbox360-crackdown=Crackdown (video game)
cps4-sakurawars=Sakura Wars (2019 video game)
cpc-sims3latenightexpansionpack=The Sims 3: Late Night
cxbox-pgrprojectgothamracing2=Project Gotham Racing 2
cwii-hannahmontanaspotlightworldtour=Hannah Montana: Spotlight World Tour
cps2-nbalive06allregionsales=NBA Live 06
cps2-tonyhawksamericanwastelandoldall=Tony Hawk's American Wasteland
cps2-tonyhawksamericanwastelandweekly=Tony Hawk's American Wasteland
cpc-midnightclub3dubeditionamericaot=Midnight Club 3: Dub Edition
cwii-callofdutymodernwarfarereflexedi=Call of Duty 4: Modern Warfare
cps3-sonicrivals2=Sonic Rivals 2
c3ds-puzzleanddragons=Puzzle & Dragons
cpc-xmenoriginswolverineuncagedediti=X-Men Origins: Wolverine (video game)
cxbox360-spongebobstruthorsquareussales=SpongeBob's Truth or Square
cpc-fortnitesaveworld=Fortnite: Save the World
cpc-fortnitefestival=Fortnite Festival
cpc-legofortnite=Lego Fortnite'''.split('\n'))
if __name__=='__main__':
    t=sorted(set(M.values()));P=json.load(open('p.json')) if os.path.exists('p.json') else {}
    for i in range(0,len(t),50):
        if str(i) in P:continue
        r=G('https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&piprop=original&pilimit=50&pilicense=any&redirects=1&titles='+urllib.parse.quote('|'.join(t[i:i+50])))
        if r:P[str(i)]=json.loads(r)['query'];json.dump(P,open('p.json','w'))
    R={}
    for q in P.values():
        a={x['from']:x['to'] for x in q.get('normalized',[])+q.get('redirects',[])};pg={p['title']:p.get('original',{}).get('source') for p in q['pages'].values()}
        for x in t:
            y=x
            for _ in range(3):y=a.get(y,y)
            if y in pg:R[x]=pg[y]
    json.dump(R,open('r.json','w'));print(len(t),len(R),'görselsiz',[x for x in t if not R.get(x)])
