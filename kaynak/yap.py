import sys;sys.path.insert(0,'/home/user/oyun-kaynak')
# Kaynaklardan tek index.html üretir: python3 -I yap.py
import json,re,os
os.chdir('/home/user/oyun-kaynak')
eski=open('/tmp/claude-0/s/812457966443/scratchpad/yedek-site/index.html').read()
k=eski.index('<script>');J=eski[k+8:eski.rindex('</script>')].split('\n')
def bul(p,n=0):
    i=[x for x,l in enumerate(J) if l.startswith(p)]
    assert len(i)==1,(p,i);return J[i[0]:i[0]+n+1]
def ic(p,a,b=None):
    t='\n'.join(bul(p,6));i=t.index(a);j=t.index(b,i) if b else len(t);return t[i:j]
def d(t,*L):
    for a,b in L:
        assert t.count(a)==1,(t.count(a),a);t=t.replace(a,b)
    return t
i0=[x for x,l in enumerate(J) if l.startswith('const arsivCiz')][0]
ars=J[i0:i0+12]
oz={
'tm':'const '+ [l for l in ars if l.startswith(' const tm=')][0][7:],
'kont':'\n'.join(ars[[x for x,l in enumerate(ars) if l.startswith(' const kont=')][0]:][:3]),
'gp':'\n'.join(l for l in ars if l.startswith((' const pc=',' const gp=',' const gt='))),
'tara':[l for l in ars if l.startswith(' const tara=')][0],
'games':d(bul('const games=')[0],('const games=','const tumOyun=')),
}
kp=[x for x,l in enumerate(J) if l.startswith('const kutup=')][0]
oz['kh']=[l for l in J[kp:kp+8] if l.startswith(' const h=hep')][0]
oz['kr']=[l for l in J[kp:kp+8] if l.startswith(' const r=hep')][0]
oz['kform']=d(bul('const kform=')[0],("$('kt').textContent=","$('kd').style.setProperty('--c',b||o?renkG(b||{id,n:o.n,y:o.y,yz:1}):'');$('kso').textContent=o||b?sureYazi(b):'';$('kt').textContent="))
ks='\n'.join(bul("$('kf').onsubmit",2));oz['ksub']=ks
oz['yliste']='\n'.join(bul('const yliste=',4)).replace('<span class="num">','<b class="num">').replace('</span> ${o.p.length}','</b> ${o.p.length}').replace("${x.s}</span>","${x.s}</b>")
dt=[x for x,l in enumerate(J) if l.startswith('const detay=')][0]
son=[l for l in J[dt:dt+14] if l.startswith(' if(!g.own){')][0];sub=[l for l in J[dt:dt+14] if l.startswith(" $('yf').onsubmit")][0]
oz['dson']=son+'\n'+d(sub,("const r=e.submitter?.getBoundingClientRect();if(r)burst(r.left+r.width/2,r.top,22)","Kabuk1.dalga(120)"))+'};'
od=[x for x,l in enumerate(J) if l.startswith("$('od').onclick")][0]
oz['fi']=[l for l in J[od:od+6] if l.startswith(" else if(b.parentElement?.id==='fi')")][0]
oz['sil']=[l for l in J[od:od+6] if l.startswith(" else if('sil'in")][0]
db=[x for x,l in enumerate(J) if l.startswith('(async()=>{try{const[db')][0]
e=[x for x,l in enumerate(J) if l.startswith('}catch{}})();')][0];oz['db']='\n'.join(J[db:e+1])
out=[]
for l in open('site.src.js').read().split('\n'):
    if l.startswith('//@@'):out.append(oz[l[4:]])
    elif l.startswith('//@'):
        m=re.match(r'(.*?)(?:\+(\d))?$',l[3:]);out+=bul(m[1],int(m[2] or 0))
    else:out.append(l)
s='\n'.join(out)
s=d(s,("$('kn').value=g.n;$('ko').innerHTML='';","$('kn').value=g.n;$('kso').textContent=sureYazi(g);$('ko').innerHTML='';"))
s=d(s,('/*DEPO*/',open('depo.js').read()));R=json.load(open('renk.json'));s=d(s,('/*RENK*/',json.dumps(R,separators=(',',':'))))
f=eski[eski.index('<footer'):];dip=re.search(r'<p>(.*?)</p>',f,re.S)[1];dip=dip.replace('Yorumları ve fiyat','Tamamlama süreleri 41 bin oyunda HowLongToBeat oyuncularının ortalamasıdır (açık veri dosyaları, 2025 ve 2026); “yaklaşık” yazanlar benzer oyunlardan tahmindir. Yorumları ve fiyat');assert 'HowLongToBeat' in dip;kay='<a href="https://howlongtobeat.com/">HowLongToBeat: oyun süreleri</a>'+''.join(re.findall(r'<a .*?</a>',f[:f.index('</footer>')]))
css=open('stil.css').read()+open('ek.css').read()
for fn in('sivi.js','kabuk.js','cam.js'):assert '</script' not in open(fn).read()
h=open('kabuk.html').read()
h=h.replace('@IMZA@',open('imza.txt').read()) # imza yalnız eski sayfada; imza.txt depoya konmaz
h=d(h,('/*CSS*/',css),('/*DIPNOT*/',dip),('/*KAYNAK*/',kay),('/*SIVI*/',open('kapak.js').read().replace('/*ODAK*/',open('odak.json').read())+open('sivi.js').read()),('/*KABUK*/',open('cam.js').read()+open('kabuk.js').read()),('/*SITE*/',s))
open('site.js','w').write(s)
os.makedirs('/home/user/oyun-takip',exist_ok=True);open('/home/user/oyun-takip/index.html','w').write(h);print(len(h.encode()))

# ---- Kendi adresindeki üyelikli site: aynı sayfa + uye.* (claude.ai sürümü bunları içermez)
SITE='/home/user/oyun-sitesi/'
i=s.index('(async()=>{try{const[db,user]');j=s.index('}catch{}})();',i)+len('}catch{}})();')
u=s[:i]+open('uye.js').read()+open('topluluk.js').read()+'/*DILJS*/uyBasla(ilkUye);'+s[j:]
u=d(u,('const ilkOyun=OA();',"const ilkOyun=OA(),ilkAdres=location.href,ilkUye=/^#uye\\/(.+)$/.test(location.hash)?decodeURIComponent(location.hash.slice(5)):'';"),
 ("const ydurum=()=>ylive&&yazar!==false?'Yorumun ve fiyat beklentin takma adınla herkese görünür.':'Buradan ortak yorum gönderilemiyor; yazdıkların yalnız bu cihazda durur.';",
  "const ydurum=()=>ylive&&yazar!==false?'Yorumun ve fiyat beklentin kullanıcı adınla herkese görünür.':'Yorumunu herkes görsün istiyorsan giriş yap. Giriş yapmazsan yalnız bu cihazda durur.';"),
 ('<div class="iki"><label>Takma adın<input id="ya"','<div class="iki uyeli"><label hidden>Takma adın<input id="ya"'),
 ("const adresKapa=()=>{if(OA())history.replaceState(null,'','#'+","const adresKapa=()=>{if(OA())history.replaceState(null,'',UG==='kisi'&&Kabuk1.aktif===3?'#uye/'+encodeURIComponent(uyAd):UG==='yon'&&Kabuk1.aktif===3?'#yonetim':(UG==='msj'||UG==='sohbet')&&Kabuk1.aktif===3?'#mesajlar'+(SK?'/'+encodeURIComponent(SK.ad):''):'#'+"))
u=d(u,("<b>${esc(String(x.ad||'').slice(0,30)||'Adsız oyuncu')}</b>${x.u?'':' (sen)'}","${(k=>k?`<button type=\"button\" class=\"yok\" data-yk=\"${esc(x.ad)}\">${av(String(x.ad||'?'),'',k)}<b>${esc(x.ad)}</b></button><span data-rz=\"${k}\"></span>`:`<b>${esc(String(x.ad||'').slice(0,30)||'Adsız oyuncu')}</b>`)(x.u||ben)}${x.u?'':' (sen)'}"),
 ("if(b.dataset.sek)sekme(+b.dataset.sek);","if(b.dataset.yk){const a=b.dataset.yk;Kabuk1.kapa();setTimeout(()=>uyeGit(a),420)}else if(b.dataset.sek)sekme(+b.dataset.sek);"))
# Kütüphane durumları: 0-3 eski kayıtlardaki anlamını korur. 4 ve 5 oynanmamış oyundur; saate, puana, türlere ve rozetlere katılmaz
u=d(u,("const KS=['Bitirdim','Oynuyorum','Ara verdim','Bıraktım'],","const KS=['Bitirdim','Oynuyorum','Ara verdim','Bıraktım','Oynayacağım','Henüz başlamadım','Her şeyiyle bitirdim','Yeniden oynuyorum','Ara sıra oynuyorum'],KSG=[4,5,1,8,7,2,0,6,3],oynS=o=>o.st!==4&&o.st!==5,bolum=l=>{const b=[[],[],[]];for(const x of l)b[oynS(x[1])?[1,7,8].includes(x[1].st)?1:2:0].push(x);return b},"),
 ("const agirlik=o=>{const p=","const agirlik=o=>{if(!oynS(o))return .3;const p="),
 ("KS.map((s,i)=>`<option value=\"${i}\"${i==(o?.st??0)?' selected':''}>${s}</option>`).join('')","KSG.map(i=>`<option value=\"${i}\"${i==(o?.st??0)?' selected':''}>${KS[i]}</option>`).join('');ksGor()"),
 ("(id?$('kh'):$('kn')).focus()}","(!id?$('kn'):$('kh').closest('label').hidden?$('ks'):$('kh')).focus()}"),
 ("$('kx').onclick=","const ksGor=()=>{const y=!oynS({st:+$('ks').value});for(const e of[$('kh').closest('label'),$('pe'),$('kp'),$('kl').parentElement])e.hidden=y};$('ks').addEventListener('change',ksGor);\n$('kx').onclick="),
 ("${[o.h?tr1(o.h)+' saat':'',KS[o.st]||'',o.p]","${[o.h&&oynS(o)?tr1(o.h)+' saat':'',KS[o.st]||'',o.p]"),
 ("</div>${o.s?`<p class=\"pn\"><b>${+o.s}</b>puan</p>`:''}<div class=\"act\">","</div>${o.s&&oynS(o)?`<p class=\"pn\"><b>${+o.s}</b>puan</p>`:''}<div class=\"act\">"),
 (" const h=hep.reduce((t,[,o])=>t+(+o.h||0),0),p=hep.filter(([,o])=>o.s),ty={};for(const[,o]of hep)"," const oyn=hep.filter(([,o])=>oynS(o)),h=oyn.reduce((t,[,o])=>t+(+o.h||0),0),p=oyn.filter(([,o])=>o.s),ty={};for(const[,o]of oyn)"),
 (".sort(KSIR[sn][1]),on=oneri();",".sort(KSIR[sn][1]),B=bolum(r),on=oneri();"),
 ("<div><b>${say3(hep.length)}</b>oyun</div>","<div><b>${say3(hep.length)}</b>oyun</div>${hep.length>oyn.length?`<div><b>${say3(hep.length-oyn.length)}</b>oynanacak</div>`:''}"),
 ("""<div class="ay" id="oynadik"><div class="bas"><h2>Oynadıklarım</h2><select id="sira" aria-label="Sırala">${op(Object.entries(KSIR).map(([k,[n]])=>[k,n]),sn)}</select></div>${r.length?`<div class="grid">${r.map(kkart).join('')}</div>`:'<p class="bos">Kütüphanende bu ada uyan oyun yok.</p>'}</div>""",
  """${[['Oynayacaklarım','Oynamak istediğin oyunlar burada durur.'],['Şu an oynadıklarım','Oynamaya başladığın oyunlar burada durur.'],['Bitirdiklerim / Oynadıklarım','Bitirdiğin, ara verdiğin ve bıraktığın oyunlar burada durur.']].map(([ba,bo],i)=>`<div class="ay kb" data-kb="${i}"><div class="bas"><h2>${ba}</h2><span class="ks">${say3(B[i].length)} oyun</span>${i?'':`<select id="sira" aria-label="Sırala">${op(Object.entries(KSIR).map(([k,[n]])=>[k,n]),sn)}</select>`}</div>${B[i].length?`<div class="grid">${B[i].map(kkart).join('')}</div>`:`<p class="bos">${q.trim()?'Bu bölümde bu ada uyan oyun yok.':bo}</p>`}</div>`).join('')}"""),
 ("<p class=\"m\">${[o.h?tr1(o.h)+' saat':'',KS[o.st]||'']","<p class=\"m\">${[o.h&&oynS(o)?tr1(o.h)+' saat':'',KS[o.st]||'']"),
 ("Sen: ${[+m.s?m.s+' puan':'puan vermedin',+m.h?tr1(m.h)+' saat':'']","Sen: ${(oynS(m)?[+m.s?m.s+' puan':'puan vermedin',+m.h?tr1(m.h)+' saat':'']:[KS[m.st]])"),
 ("</div>${o.s?`<p class=\"pn\"><b>${o.s}</b>puan</p>`:''}</article>`","</div>${o.s&&oynS(o)?`<p class=\"pn\"><b>${o.s}</b>puan</p>`:''}</article>`"),
 ("sen=u.id===ben,h=l.reduce((t,[,o])=>t+o.h,0),p=l.filter(([,o])=>o.s),ty={};for(const[,o]of l)","sen=u.id===ben,lo=l.filter(([,o])=>oynS(o)),h=lo.reduce((t,[,o])=>t+o.h,0),p=lo.filter(([,o])=>o.s),ty={};for(const[,o]of lo)"),
 ("r=[...l].sort(USR[uyS][1]);","[r2,r3,r]=bolum([...l].sort(USR[uyS][1]));"),
 ("<div><b>${say3(l.length)}</b>oyun</div>","<div><b>${say3(l.length)}</b>oyun</div>${r2.length?`<div><b>${say3(r2.length)}</b>oynanacak</div>`:''}"),
 ("""<div class="ay"><div class="bas"><h2>${sen?'Oyunların':'Oyunları'}</h2><select id="usr" aria-label="Sırala">${Object.entries(USR).map(([k,[n]])=>`<option value="${k}"${k===uyS?' selected':''}>${n}</option>`).join('')}</select></div><div class="grid">${r.slice(0,uyG).map(x=>ukart(x)).join('')}</div>""",
  """${[[sen?'Oynayacakların':'Oynayacakları',r2],[sen?'Şu an oynadıkların':'Şu an oynadıkları',r3],[sen?'Bitirdiklerin / Oynadıkların':'Bitirdikleri / Oynadıkları',r]].filter(x=>x[1].length).map(([ba,x],i)=>`<div class="ay kb"><div class="bas"><h2>${ba}</h2><span class="ks">${say3(x.length)} oyun</span>${i?'':`<select id="usr" aria-label="Sırala">${Object.entries(USR).map(([k,[n]])=>`<option value="${k}"${k===uyS?' selected':''}>${n}</option>`).join('')}</select>`}</div><div class="grid">${x.slice(0,uyG).map(y=>ukart(y)).join('')}</div></div>`).join('')}<div>"""),
 ("${r.length>uyG?`<button class=\"b more\" data-ugoster=\"1\">Daha fazla göster (${say3(r.length-uyG)})</button>`:''}","${(k=>k>0?`<button class=\"b more\" data-ugoster=\"1\">Daha fazla göster (${say3(k)})</button>`:'')([r2,r3,r].reduce((t,x)=>t+Math.max(0,x.length-uyG),0))}"),
 ("kazan(l)","kazan(lo)"))
u=d(u,("$('kt').textContent=kedit?'Kütüphanendeki oyun':'Kütüphaneye ekle';",""),("kciz();if(!$('kd').open)$('kd').showModal();$('kd').scrollTop=0;","kciz();$('knk').hidden=!!b;kGiy(id,b);if(!$('kd').open)$('kd').showModal();$('kd').scrollTop=$('kf').querySelector('.gic').scrollTop=0;ksDur();"),
 ("(!id?$('kn'):$('kh').closest('label').hidden?$('ks'):$('kh')).focus()}","(b?$('kdp').querySelector('[aria-pressed=true]'):$('kn')).focus({preventScroll:true})}"),
 ("$('kn').oninput=()=>{if(!kedit)kid=null;oner()};","$('kn').oninput=()=>{if(!kedit&&kid){kid=null;kGiy()}oner()};"),
 ("$('ko').innerHTML='';kciz();$('kh').focus()}","$('ko').innerHTML='';kciz();kGiy(id,g);$('kd').scrollTop=0}"),
 ("$('hd').showModal();","hesapGiy(yeni);$('hd').showModal();"),
 ("$('hek').hidden=$('hml').hidden=!v;","$('hek').hidden=$('hml').hidden=$('hmb').hidden=!v;"),
 ("$('kx').onclick=",open('pencere.js').read()+"$('kx').onclick="))
u=d(u,("'Ritim','Yaratık toplama'];","'Ritim','Yaratık toplama','Ulaşım simülatörü'];"),("13,14,15,16,12","13,14,29,15,16,12"))
open('site-uye.js','w').write(u)
w=open('kabuk.html').read()
i=w.index('<dialog id="kd"');j=w.index('</dialog>',i)+9;w=w[:i]+open('pencere.html').read().strip()+w[j:]
w=d(w,('<meta name="claude:search"','<meta name="description"'),('<style>/*CSS*/</style>','<style>/*CSS*/</style><script src="ayar.js"></script>'),
 (' <label id="ara">',' <div id="sag"><label id="ara">'),('</label></header>','</label><button id="uy" aria-label="Giriş yap ya da üye ol"></button></div></header>'),
 ('<div class="bas"><h2>Kütüphanem</h2>','<div class="bas" id="bas3"><h2>Kütüphanem</h2>'),
 ('<div id="l3"></div>','<div class="cb" id="uyk"><div class="pf" id="uys" role="group" aria-label="Kütüphane bölümü"><button data-u="ben" aria-pressed="true">Kütüphanem</button><button data-u="uye" aria-pressed="false">Üyeler</button><button data-u="msj" aria-pressed="false">Mesajlar<em class="say" data-ok1 hidden></em></button></div></div><div id="l3"></div><div id="l3u" hidden></div>'),
 ('<dialog id="dlg"',open('uye.html').read()+'<dialog id="dlg"'))
import hashlib
AA=SITE+'img/b/adres.json';KNET=open('kapak.js').read()
if os.path.exists(AA):KNET=open('net.js').read().replace('@A@',hashlib.sha256(open(AA,'rb').read()).hexdigest()[:10])+d(KNET,('o.w,o.h);c.dolu=1;','o.w,o.h);c.dolu=1;Net.iste(c);'),('const sil=c=>{c.iste=0;','const sil=c=>{c.iste=c.net=0;'),('drawImage(a,0,0);b.dolu=1}','drawImage(a,0,0);b.dolu=1;Net.iste(b)}'))
SN=sorted(__import__('glob').glob(SITE+'sahne/*.json'));SV=hashlib.sha256(b''.join(open(x,'rb').read() for x in SN)).hexdigest()[:10]
KNET+=open('sahne.js').read().replace('@N@',SV).replace('/*DEPOLAR*/',json.dumps(open('net/depo.txt').read().split(),separators=(',',':')))
KBK=d(open('kabuk.js').read(),('const zemin=async g=>{if(zk===g.h)return;','''let zid='';const zemin=async g=>{if(zid===g.id)return;zid=g.id;if(g.h.startsWith('img/'))return zemin1(g);zk='';const on=zemin1(g),m=await Sahne.bul(g,()=>zid===g.id);await on;if(zid!==g.id||!m)return;
 const alt=[...ark.children];m.style.position='absolute';m.style.top=m.style.left=0;ark.append(m);otur();oynat(m,[{opacity:0,transform:'scale(1.08)'},{opacity:1,transform:'none'}],{duration:900});setTimeout(()=>alt.forEach(x=>x.remove()),1000)};
const zemin1=async g=>{if(zk===g.h)return;'''))
KBK=d(KBK,("[x,y]=odak(m.getAttribute('src'))","[x,y]=m.odk||odak(m.getAttribute('src'))"))
# Büyütülen pencerede fare ve ekran ölçüleri pencerenin kendi ölçüsüne çevrilir
CAM=d(open('cam.js').read(),("const r=pf.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;","const r=pf.getBoundingClientRect(),z=r.width/pf.offsetWidth||1,x=(e.clientX-r.left)/z,y=(e.clientY-r.top)/z;"),
 ("const r=s.getBoundingClientRect(),w=","const r0=s.getBoundingClientRect(),z=r0.width/s.offsetWidth||1,innerWidth=self.innerWidth/z,innerHeight=self.innerHeight/z,r={left:r0.left/z,top:r0.top/z,bottom:r0.bottom/z,width:r0.width/z},w="))
# Büyük afişler: 3840 genişliğe kadar görsel, ekranın gerçek çözünürlüğünde çizim (img/afis; telefona ve düşük bellekli aygıta afis/k)
KNET=d(KNET,('/hero\\/(.+)\\.jpg/','/afis\\/(?:k\\/)?(.+)\\.webp/'))
SV2=d(open('sivi.js').read(),('k=Math.min(1,1440/hw)','k=olcek(hw,mh,dik)'),
 # Küçültme düzeyi elle hesaplanır: cam kenarında komşu piksel farkı yanıltıp tırtık yapıyordu
 ('return texture(t,q,b).rgb;','return textureLod(t,q,max(0.,log2(z.x*float(textureSize(t,0).x)/R.x)-.25)+b).rgb;'),
 ('const kasa=new Map()','const olcek=(w,h,dik)=>{gen=innerWidth*oran;const k=Math.max(gen/w,innerHeight*oran*(dik?DH:.95)/h)*1.08;return k>.85?1:k};let gen=0;const kasa=new Map()'),
 ('Math.sqrt(1.35e6/(innerWidth*innerHeight))','enc(innerWidth>900&&matchMedia("(pointer:fine)").matches?4e6:1.35e6)'),
 ('const boy=()=>{','const enc=n=>Math.sqrt(n/(innerWidth*innerHeight)),enaz=()=>Math.min(.9,enc(1.35e6)),boy=()=>{'),
 ('oran>.9){tavan=Math.max(.9,oran*.8)','oran>enaz()+.01){tavan=Math.max(enaz(),oran*.8)'),
 ('if(dik!==(dik=innerWidth<innerHeight)&&simdi)','if((dik!==(dik=innerWidth<innerHeight)||innerWidth*oran>gen*1.3)&&simdi)'))
w=d(w,('/*CSS*/',css+open('uye.css').read()+open('pencere.css').read()),('/*DIPNOT*/',dip.replace('ziyaretçiler yazar','üyeler yazar')),('/*KAYNAK*/',kay),('/*SIVI*/',KNET.replace('/*ODAK*/',open('odak-uye.json').read())+SV2),('/*KABUK*/',CAM+KBK),('/*SITE*/',u))
w=d(w,('`img/hero/${g.id}.jpg`','`img/afis/${AFK}${g.id}.webp`'),('const bic=g=>',"const AFK=screen.width*(devicePixelRatio||1)>=1700&&Math.min(screen.width,screen.height)>600&&!(navigator.deviceMemory<4)&&!navigator.connection?.saveData?'':'k/';const bic=g=>"))
assert w.count('Oyun Arşivi')==4;w=w.replace('Oyun Arşivi','Gamerack')
LG=open('logo/satir.svg').read()
w=d(w,('<div id="marka"><b id="logo">','<div id="marka">'+LG+'<b id="logo">'),('<footer><b>Gamerack</b>','<footer><b class="altlg">'+LG+'Gamerack</b>'),('<title>Gamerack</title>','<title>Gamerack</title><link rel="icon" href="logo/simge.svg" type="image/svg+xml"><link rel="icon" href="logo/simge-64.png" sizes="64x64"><link rel="apple-touch-icon" href="logo/simge-180.png">'))
# İmza kaldırıldı; yasal sayfalar ve bağlantıları (yasal.py)
YB=lambda c:'<nav class="'+c+'" aria-label="Yasal bilgiler"><a href="yasal.html#kosullar">Kullanım koşulları</a><a href="yasal.html#gizlilik">Gizlilik ve KVKK</a><a href="yasal.html#telif">Telif bildirimi</a><a href="yasal.html#iletisim">İletişim</a></nav>'
w=d(w,('</b><span class="by">@IMZA@</span></div>','</b></div>'),('<div><span class="by">@IMZA@</span>','<div>'),('</p></div></div></footer>','</p>'+YB('ysl')+'<p class="tlf">© 2026 Gamerack. Oyun görselleri, adları ve logoları hak sahiplerine aittir.</p></div></div></footer>'),
 ('Oyunlarına yazdığın kişisel notları da yalnız sen görürsün.</p>','Oyunlarına yazdığın kişisel notları da yalnız sen görürsün.</p><p class="m" id="usk">Üye olarak <a href="yasal.html#kosullar" target="_blank" rel="noopener">kullanım koşullarını</a> kabul edersin. Verilerini nasıl kullandığımızı <a href="yasal.html#gizlilik" target="_blank" rel="noopener">gizlilik metninde</a> okuyabilirsin.</p>'),
 ("$('usn').hidden=!y;","$('usn').hidden=$('usk').hidden=!y;"))
from yasal import yaz as yasal_yaz
yasal_yaz(SITE,LG)
for x in('games.json','hepsi','img','profil'):
    if not os.path.lexists(SITE+x):os.symlink('/home/user/oyun-takip/'+x,SITE+x)
import hashlib,glob
H=hashlib.sha256()
for f in['games.json']+sorted(glob.glob('hepsi/*',root_dir=SITE)+glob.glob('profil/*',root_dir=SITE)):H.update(open(SITE+f,'rb').read())
D=H.hexdigest()[:10];w=d(w,('<script src="ayar.js"></script>','<script>'+open('surum.js').read().replace('@D@',D)+'</script><script src="ayar.js"></script>'))

# Yazı tipi: başlıklar Gabarito, geri kalan her yer Onest. Dosyalar sitenin kendisinde (yazi/)
import shutil
os.makedirs(SITE+'yazi',exist_ok=True)
for f in glob.glob('yazi/*.woff2')+glob.glob('yazi/*.txt'):shutil.copy(f,SITE+f)
i,j=w.index('<style>')+7,w.index('</style>');c=w[i:j]
c=re.sub(r'font-family:Archivo[^;}]*','font-family:Gabarito,Onest,sans-serif',c);c=re.sub(r'font-stretch:\d+%;?','',c);c=re.sub(r'font-weight:8[58]0','font-weight:800',c)
c=c.replace('letter-spacing:-.008em;word-spacing:.07em','letter-spacing:-.02em;word-spacing:-.04em').replace('Archivo','Onest');w=w[:i]+open('yazi/yazi.css').read()+c+w[j:]
w,n=re.subn(r'<link[^>]*fonts\.g[^>]*>\s*','',w);assert n>=2,n;assert 'Archivo' not in w
w=d(w,('<style>','<link rel="preload" href="yazi/gabarito-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="yazi/onest-latin.woff2" as="font" type="font/woff2" crossorigin><style>'))

# Dil: Türkçe sayfa index.html, ondan üretilen İngilizce sayfa en.html. Yeni bir yazı dil/en.json'da yoksa üretim durur
import subprocess
DB=lambda k:'<nav class="dil'+k+'" aria-label="Dil / Language"><a href="./" lang="tr" hreflang="tr" data-dil="tr" title="Türkçe" aria-current="true">TR</a><a href="en.html" lang="en" hreflang="en" data-dil="en" title="English">EN</a></nav>'
w=d(w,('<div id="sag">','<div id="sag">'+DB(' ust')),('<div id="sahne">','<div id="sahne">'+DB(' orta')),('<div class="ic"><h2 id="lb">','<div class="ic">'+DB(' liste')+'<h2 id="lb">'),('<button class="b" id="play">',DB('')+'<button class="b" id="play">'),
 ('<title>Gamerack</title>','<title>Gamerack</title><link rel="alternate" hreflang="tr" href="https://mygamerack.github.io/"><link rel="alternate" hreflang="en" href="https://mygamerack.github.io/en.html">'),
 ('/*DILJS*/',"document.addEventListener('click',e=>{const a=e.target.closest('[data-dil]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();try{localStorage['oyun.dil']=a.dataset.dil}catch{}if(!a.hasAttribute('aria-current'))location.href=a.getAttribute('href')+location.hash});"))
tr=w;yl=json.load(open('dil/yamalar-en.json'));en=w
for a,b in yl:
    assert a in en,('yama',a);en=en.replace(a,b)
open('/tmp/en-once.html','w').write(en)
subprocess.run(['node','dil/cevir.js','/tmp/en-once.html','dil/en.json','/tmp/en.html'],check=True);en=open('/tmp/en.html').read()
en=re.sub(r"toLocale(Date|Time|)String\('tr'",r"toLocale\1String('en'",en)
en=d(en,('<html lang="tr">','<html lang="en">'),('<script src="ayar.js"></script>','<script src="ayar.js"></script><script>'+open('dil/calisma-en.js').read().replace('/*OYUN*/',json.dumps(json.load(open('dil/oyun-en.json')),ensure_ascii=False,separators=(',',':')))+'</script>'))
for a,b in(('kosullar','terms'),('gizlilik','privacy'),('telif','copyright'),('iletisim','contact')):en=en.replace('yasal.html#'+a,'legal.html#'+b)
assert 'yasal.html' not in en
assert en.count('</a> .')==2;en=en.replace('</a> .','</a>.')
en=en.replace(' title="Türkçe" aria-current="true">',' title="Türkçe">').replace(' title="English">',' title="English" aria-current="true">')
# İlk gelişte tarayıcı dilleri arasında Türkçe yoksa İngilizce sayfa açılır; elle yapılan seçim hep önce gelir
w=d(w,('<meta charset="utf-8">','''<meta charset="utf-8"><script>try{const d=localStorage['oyun.dil'];if(d?d==='en':!/bot|crawl|spider/i.test(navigator.userAgent)&&![].concat(navigator.languages||navigator.language).some(x=>/^tr/i.test(x)))location.replace('en.html'+location.search+location.hash)}catch{}</script>'''))
AC=open('dil/acik-en.json').read()
assert '@IMZA@' not in w+en and open('imza.txt').read() not in w+en
V=hashlib.sha256((w+en+AC).encode()).hexdigest()[:10];w=w.replace('@S@',V);en=en.replace('@S@',V)
os.makedirs(SITE+'dil',exist_ok=True);open(SITE+'dil/en.json','w').write(AC);open(SITE+'en.html','w').write(en)
os.makedirs(SITE+'uye',exist_ok=True);open(SITE+'index.html','w').write(w);open(SITE+'surum.txt','w').write(V)
print('üyelikli',V,D,len(w.encode()))
