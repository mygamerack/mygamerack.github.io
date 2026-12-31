import json,base64,struct,sys,shutil,os,colorsys
from PIL import Image,ImageFilter,ImageEnhance
sys.path.insert(0,'/home/user/oyun-kaynak');from paket import renk
O='/home/user/oyun-sitesi/';W,H=300,140
# id: (dosya, x, y, genişlik) 1280×720 üstünde kırpma; None: ortala
S={'kroblox':('y/robl0',200,86,880),'kfortnite':('y/fn0',0,175,1050),'cpc-fortnitebattleroyale':('y/fnbr6',50,150,1180),'kgenshinimpact':('y/gen2',75,100,1130),'kminecraft':('y/mc1',70,0,1150),
'candroid-mobilelegendsbangbang':('y/mlbb2',150,0,1130),'candroid-pubgmobile':('y/pubg8',178,145,920),'candroid-clashroyale':('y/clash4',30,0,1220),'cpc-hearthstone':('y/hs8',0,40,1280),
'cpc-legofortnite':('y/lego0',0,40,1280),'cpc-fortnitefestival':('y/fest3',0,122,1280),'cpc-fortnitesaveworld':('y/stw1',0,90,1280),'cps5-fortniteballistic':('y/ball5',0,122,1280),
'cpc-sleepingdogs':('s_sd',),'cpc-farmingsimulator2015':('s_fs',),'cpc-kingdomsofamalurreckoning':('s_amalur',),'cps2-starwarsbattlefront2ussales':('s_bf2',),'cpc-walkingdeadatelltalegamesseries':('s_twd',),'cpc-sniperelitev2':('s_sniper',),'cpc-sims3latenightexpansionpack':('s_late',),'cpc-devilmaycry3dantesawakeningspeci':('s_dmc3',),'cwii-soniccolors':('s_sonic',),'cps3-kingdomhearts':('s_kh',),
'cpc-f12010':('i/F1_2010_video_game_',),'cn64-1080teneightysnowboarding':('i/1080_Snowboarding',),'cxbox360-crackdown':('i/Crackdown_video_game_',),'cnes-disneysducktales':('i/DuckTales_video_game_',),'cwii-callofdutymodernwarfarereflexedi':('i/Call_of_Duty_4_Modern_Warfare',),'cps3-easportsactive2':('i/EA_Sports_Active_2',)}
def kes(v):
    f=v[0];im=Image.open(f+('.jpg' if f[0] in'ys' else '')).convert('RGB')
    if len(v)>1:
        k=im.width/1280;_,x,y,w=v;return im.resize((W,H),Image.LANCZOS,box=(x*k,y*k,(x+w)*k,min((y+w*H/W)*k,im.height)))
    if im.width/im.height>1.7:
        h=im.width*H/W;y=max(0,(im.height-h)/2);return im.resize((W,H),Image.LANCZOS,box=(0,y,im.width,y+min(h,im.height)))
    b=ImageEnhance.Brightness(im.resize((W,int(W*im.height/im.width))).crop((0,0,W,int(W*im.height/im.width)))).enhance(.55)
    t=(b.height-H)//2;b=b.crop((0,t,W,t+H)).filter(ImageFilter.GaussianBlur(14));w=round(H*im.width/im.height);b.paste(im.resize((w,H),Image.LANCZOS),((W-w)//2,0));return b
if __name__=='__main__':
    # Bu sitenin kendi kopyası: claude.ai sürümünün dosyaları değişmesin
    for x in('hepsi','img'):
        if os.path.islink(O+x):
            k=os.path.realpath(O+x);os.unlink(O+x);shutil.copytree(k,O+x,copy_function=os.link)
    s=Image.new('RGB',(6*W,16*H),'#1a181c');no={};B=114*96;ren=b''
    for i,(id,v) in enumerate(S.items()):
        c=kes(v);s.paste(c,(i%6*W,i//6*H));no[id]=B+i;ren+=struct.pack('<H',renk(c))
    s.crop((0,0,6*W,-(-len(S)//6)*H)).save('n114.png');s.save('114.webp',quality=86,method=6)
    os.path.exists(O+'img/n/114.webp') and os.unlink(O+'img/n/114.webp');shutil.copy('114.webp',O+'img/n/114.webp')
    no['kpubgmobile']=no['candroid-pubgmobile'];say=0
    for d in range(5):
        f=f'{O}hepsi/{d}.json';T=open(f).read().split('\n');deg=0
        for j,l in enumerate(T):
            i=l[1:l.find('|')] if l[:1]=='"' else ''
            if i in no:
                son=',' if l.endswith(',') else '';p=json.loads(l.rstrip(',')).split('|');p+=['']*(7-len(p));p[6]='n%d'%no[i];T[j]=json.dumps('|'.join(p),ensure_ascii=False)+son;say+=1;deg=1
        if deg:os.unlink(f);open(f,'w').write('\n'.join(T))
    f=O+'hepsi/renk.json';R=json.load(open('/home/user/oyun-takip/hepsi/renk.json'));n=base64.b64decode(R['n']);assert len(n)==B*2,len(n)
    R['n']=base64.b64encode(n+ren).decode();os.unlink(f);json.dump(R,open(f,'w'),separators=(',',':'));print(len(no),say)
