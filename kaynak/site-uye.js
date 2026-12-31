{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// Kapaksız oyunun afiş rengi; öne çıkan oyunların rengi (RK) sahne görselinden önceden çıkarıldı, kalanların rengi kapağı çizilirken bulunur
const RNK=['#d98a5f','#5fb3c4','#7f9ee0','#b98ad6','#a99bd0','#d98fb8','#7cc08a','#d9b25a','#d97f8f','#b7c46a'],RK={"amongus":"#d15e79","ananta":"#a9b4bb","apothecary":"#70add1","arizona":"#d1ae7e","armatus":"#d1795e","b4b2":"#d16178","brokensword2":"#d17b58","clutch":"#d1654d","coh":"#a9b4bb","corpseparty":"#a9b4bb","danganronpa":"#d19234","darkheresy":"#d18158","e1086940":"#c46b3c","e1091500":"#e8d92e","e1145360":"#ff5a2b","e1174180":"#d8372a","e1245620":"#c9a24a","e1593500":"#86a9c4","e2050650":"#c23a34","e220":"#e58a2e","e292030":"#7fa8b8","e367520":"#6fb4d6","e413150":"#5bbf5a","e489830":"#9aa7b0","e504230":"#d06ab0","e620":"#4ab0e8","e632470":"#d96a4a","e814380":"#e07a3a","erosion":"#a9b4bb","exodus":"#a9b4bb","fable":"#c9a06a","fateextra":"#d37d63","ff7":"#e0574f","graveseasons":"#d18969","gundam":"#d1884e","humankind2":"#34bbd1","inj3":"#d1a844","intothedead":"#a9b4bb","karia":"#a9b4bb","lotf2":"#87bcd1","megaman":"#377fda","metro":"#9fb0ba","muramasa":"#d1aa66","outward2":"#d19566","p4r":"#f0cf3a","pony2":"#34a6d1","roadkings":"#87b3d1","s2295170":"#a9b4bb","s2348250":"#d16734","s2376260":"#4581d1","s2744160":"#d1b366","s3078150":"#d1a753","s3371050":"#a9b4bb","s3517740":"#a9b4bb","s3749580":"#7488d1","saga3":"#7692d1","showa":"#5cbbd9","sod3":"#d16034","spyro":"#a77be0","squadron42":"#a9b4bb","starfinder":"#d1794f","stranger":"#d9955c","stronghold4":"#d1bb64","swordfairy":"#7bacd1","talos3":"#a9b4bb","tankrat":"#d1a66a","titanquest2":"#d1b08b","tomb":"#d08a52","trine6":"#d17349","tropico7":"#b4d154","usualjune":"#d16b34","windblown":"#a334d1","witchbrook":"#a9b4bb","witchfire":"#a9b4bb","wolong2":"#d1663c","yugioh":"#9e34d1","metroid":"#34b2d1","untildawn2":"#a9b4bb","kirby":"#4faad1","dusk":"#d14f60","wicked":"#d16b34","inzoi":"#d1ac65","gow":"#a9b4bb","turok":"#517ed1","expanse":"#6aaad1","intergalactic":"#a9b4bb","simpsons":"#3489d1","rev":"#d23449","kh4":"#a9b4bb","ac":"#a9b4bb","bloodstained":"#d13b34","clockwork":"#d1865d","crazytaxi":"#f9e33e","xenoverse3":"#d1b734","frostpunk":"#a9b4bb","got":"#d19261","homm3":"#d1744e","hitman":"#a9b4bb","judas":"#b658d1","kena2":"#a9b4bb","marvel1943":"#a9b4bb","iron":"#d13a45","phasmo":"#a9b4bb","poke":"#78d6ea","repo":"#d1825b","senua":"#d19f5c","wolfamong2":"#5634d1","biore":"#d17244","witcher":"#d16634","biomm":"#d1ab5f","gtapc":"#a9b4bb","p6":"#a9b4bb","s4534960":"#3474d1","s2692660":"#43bfd1","s3073940":"#d19773","s4258290":"#d16337","s3401960":"#d14a34","s2454980":"#a9b4bb","s2861080":"#3eb9d1","s2231020":"#a9b4bb","s2340970":"#7cb0d1","s3126410":"#a9b4bb","s1313230":"#a9b4bb","s1728620":"#e97897","s2708860":"#d19464","s2582960":"#d18951","s1940080":"#a9b4bb","s2179480":"#a9b4bb","s2956040":"#d1a849","s3642910":"#439dd1","s1952620":"#5ad1b7","s3283240":"#d15b34","s1731290":"#9e34d1","s2437390":"#d1a844","s3426150":"#a9b4bb","s2055770":"#7a94d1","s4910490":"#d1a141","s1373530":"#d16354","s1977610":"#bed14a","s3209660":"#a4d134","s2050420":"#a9b4bb","s4377440":"#deb974","s1422450":"#a9b4bb","s2719590":"#81aed1","s1774880":"#d13b42","s4199910":"#a9b4bb","s2109770":"#d1af6c","s4095380":"#a9b4bb","s2381520":"#a9b4bb","s3292470":"#a9b4bb","s2715540":"#d18a5e","s3016620":"#a9b4bb","s3978820":"#a9b4bb","s3230430":"#a9b4bb","s4743930":"#83b3d8","s1280190":"#d1834f","s2724650":"#d17b63","s4915700":"#d17a34","s2610770":"#d14a3d","s1586260":"#8eb4d1","s4228810":"#d14149","s3337850":"#6baed6","s2239770":"#a9b4bb","s1373910":"#d1b073","s3788800":"#a9b4bb","s4031890":"#d1a346","s3281420":"#a9b4bb","s1818140":"#a9b4bb","s2165810":"#3464d1","s1614330":"#a9b4bb","s2208810":"#3472d1","s4369620":"#d13542","s4614080":"#d1754e","s3669200":"#36b9da","s4210060":"#d1bc49","s1579420":"#a9b4bb","s1573550":"#3fc2fa","s1667040":"#d1715e","s2254950":"#d1896c","s4096780":"#d16f39","s2855590":"#d1b864","s4665290":"#a9b4bb","s2800370":"#d13439","s3092530":"#3a78d1","s1572000":"#a9b4bb","s1701840":"#d18e39","s1388550":"#85acdf","s2617340":"#d15e34","s4348760":"#d1b234","s1400830":"#40aaed","s2063390":"#a9b4bb","s3767320":"#d67143","s3516100":"#4dabd1","s2595260":"#d1a555","s2947860":"#d13437","s3184960":"#8ca5d1","s3352490":"#a9b4bb","s1203170":"#d17434","s4651830":"#d1343d","s4198090":"#34a5d1","s3970690":"#6c78d1","s2339840":"#a9b4bb"};
const kod=g=>g.own?'':g.nk>=0?'n'+g.nk:g.t>=0&&!g.ni?(g.e?'e':'k')+g.t:'';
const renkK=g=>RK[g.id]||(kod(g)?Kapak.renk(kod(g)):RNK[(g.y?.[0]??g.n.length)%10]),renkG=g=>renkK(g)||'#a9b4bb';
// Ad kapağa sığacak en büyük boyda yazılır (genişliğin yüzdesi)
const punto=n=>{const u=Math.max(...n.split(/\s+/).map(w=>w.length));for(let s=30;s>7;s--)if(u*s*.5<=98&&Math.ceil(n.length*s*.5/92)*s*.9<=38)return s;return 7};
const box=g=>{const k=kod(g);return k?`<canvas class="box" data-kap="${k}" width="1" height="1" aria-hidden="true"></canvas>`:`<div class="box yz" style="--c:${renkG(g)};--yb:${punto(g.n)}cqw" aria-hidden="true"><b>${esc(g.n)}</b></div>`};
// Kabuğun istediği biçim: h arka plan (sahne, yoksa kapak, yoksa renk)
const bic=g=>({id:g.id,n:g.n,c:renkG(g),ck:renkK(g)||'',kap:box(g),kod:kod(g),h:g.b?`img/hero/${g.id}.jpg`:kod(g)?'kap:'+kod(g):'renk:'+renkG(g),ust:[g.d?(gelecek(g)?fmt(g.d):g.d.slice(0,4)):g.w,g.p].filter(Boolean).join(', ')});
// Oyun listesi games.json dosyasında: id, n ad, s stüdyo, d kesin tarih, w dönem yazısı, k sıralama, p platformlar, x açıklama, h en beklenenler (üst raf), ni görseli yok, b img/hero/<id>.jpg sahnesi var, r beklenme sırası, t img/k/<t/24>.jpg içindeki kapak yeri (4×6), y tür numaraları (TUR), v Steam etiketleri (benzerlik için). Çıkmış oyunlar eski.json dosyasında (kapaklar img/e)
// ---- Arşiv: hepsi/0..n.json. Satır: id|ad|tarih|platform|tür|olumlu %|kapak|etiketler. Bilinirlik sırasındadır; 0. dosyada ilk 20 bin oyun var
// id yalnız sayıysa Steam oyunu (önüne e gelir); tarih yyyy, yyyyaa veya yyyyaagg, sonda ? varsa çıkmamış; kapak n12 → img/n, e12 → img/e
let OZ=null,yuk=-1,tumu=null,aN=48,af=L0('oyun.af',{});
function L0(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}
const APL=['PC','PS5','Xbox Series','Switch 2','PS4','Xbox One','Switch','PS3','Xbox 360','Wii U','Wii','PS2','Xbox','GameCube','PS1','N64','Dreamcast','Saturn','SNES','NES','Mega Drive','Master System','3DS','DS','GBA','GBC','Game Boy','PSP','PS Vita','Atari 2600','Android','iOS','Neo Geo','PC Engine','Game Gear','3DO','Sega CD','Diğer'];
const AGR=[['PlayStation',[1,4,7,11,14,28,27]],['Xbox',[2,5,8,12]],['Nintendo',[3,6,9,10,13,15,18,19,22,23,24,25,26]],['Sega',[16,17,20,21,34,36]],['Bilgisayar ve telefon',[0,30,31]],['Diğer',[29,32,33,35,37]]];
const HF='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKL',hi=c=>HF.indexOf(c);
const APB={'PC':'a','PS5':'b','Xbox':'cfim','Switch 2':'d'};
const duz=s=>String(s).toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]/gu,'').replace(/ı/g,'i');
const kel=s=>' '+String(s).toLowerCase().replace(/['’`.]/g,'').normalize('NFKD').replace(/\p{M}/gu,'').replace(/ı/g,'i').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const KIS={gta:'grand theft auto',cod:'call of duty',lol:'league of legends',cs:'counter strike',cs2:'counter strike 2',csgo:'counter strike 2',mgs:'metal gear solid',nfs:'need for speed',tlou:'the last of us',rdr:'red dead redemption',rdr2:'red dead redemption 2',botw:'breath of the wild',totk:'tears of the kingdom',wow:'world of warcraft',gow:'god of war',tes:'the elder scrolls',mk8:'mario kart 8',kcd:'kingdom come',bg3:'baldurs gate 3',pes:'pro evolution soccer',re4:'resident evil 4',ets2:'euro truck simulator 2'};
// Her kelime bir kelimenin başında aranır; hiç sonuç yoksa harfler bitişik aranır
const soz=s=>{const a=kel(s).trim().split(' ').filter(Boolean).flatMap(w=>(KIS[w]||w).split(' ')).map(w=>' '+w);return{a,b:a.join(''),u:z=>{for(const w of a)if(!z.includes(w))return false;return true}}};
const say3=n=>n.toLocaleString('tr');
// Arşiv deposu: 250 bin oyun metin nesneleri yerine bayt dizilerinde durur; oyun nesnesi yalnız ekrana çizilirken kurulur.
// Dosya satırı: "id|ad|tarih|platform|tür|olumlu|kapak|etiket|süre"
const Depo=(()=>{
let n=0,DT,PL,PH,GM,PQ,OF,ZO,TB,maske=0;const DB=[],DS=[],ZC=[],coz=new TextDecoder,kod=new TextEncoder,bit=new Int8Array(128).fill(-1);[...HF].forEach((c,i)=>bit[c.charCodeAt(0)]=i);
const ayir=N=>{DT=new Int32Array(N);PL=new Uint32Array(N);PH=new Uint8Array(N);GM=new Uint32Array(N);PQ=new Uint8Array(N);OF=new Uint32Array(N+1);ZO=new Uint32Array(N);let b=1;while(b<N*2)b*=2;TB=new Int32Array(b);maske=b-1};
const dos=i=>{let k=0;while(k+1<DS.length&&DS[k+1]<=i)k++;return k};
const son=(i,k)=>i+1<(DS[k+1]??n)?OF[i+1]:DB[k].length;
const kar=(b,p,e)=>{let h=2166136261;for(;p<e;p++)h=Math.imul(h^b[p],16777619);return(h^h>>>15)&maske};
const ayni=(i,b,p,e)=>{const k=dos(i),c=DB[k];let o=OF[i];for(;p<e;p++,o++)if(c[o]!==b[p])return false;return c[o]===124};
// Arama metinleri de tek bayt dizisinde, satır satır: ' ad kelimeleri\n'
const metin=(b,e)=>{const s=coz.decode(b.subarray(0,e));return kod.encode(' '+s.replace(/\\(["\\\/])/g,'$1').toLowerCase().replace(/['’`.]/g,'').normalize('NFKD').replace(/\p{M}/gu,'').replace(/ı/g,'i').replace(/[^\p{L}\p{N}\n]+/gu,' ').replace(/ ?\n ?/g,'\n ').trim()+'\n')};
return{get n(){return n},DT,
ekle(buf,top){if(!DT)ayir(top);const b=new Uint8Array(buf),k=DB.length;DS.push(n);DB.push(b);let w=0,p=b.indexOf(34);const ad=new Uint8Array(1<<17);let aw=0;const zp=[];let zt=0;
 const obek=()=>{if(aw){const s=metin(ad,aw-1);zp.push(s);zt+=s.length;aw=0}};
 while(p>=0&&p<b.length){let e=b.indexOf(10,p);if(e<0)e=b.length;const sr=e;if(b[e-1]===44)e--;e--;p++;const i=n,bas=OF[i]=w;let f=0,d=0,ds=0,pl=0,ph=0,gm=0,pq=0,id=0;
  for(;p<e;p++){const c=b[p];if(c===124){f++;if(f===1){id=w}if(f===3||f===6)continue;b[w++]=124;continue}
   if(f===2){if(c===63)ds=1;else d=d*10+c-48;continue}if(f===5){pq=pq*10+c-48;continue}
   if(f===3){const x=bit[c];if(x<32)pl|=1<<x;else ph|=1<<x-32}else if(f===4)gm|=1<<bit[c];else if(f===1)ad[aw++]=c;b[w++]=c}
  ad[aw++]=10;DT[i]=d*2+ds;PL[i]=pl;PH[i]=ph;GM[i]=gm;PQ[i]=pq;n++;
  let h=kar(b,bas,id);while(TB[h]&&!ayni(TB[h]-1,b,bas,id))h=h+1&maske;TB[h]=i+1;
  if(aw>6e4)obek();p=b.indexOf(34,sr)}
 obek();const z=ZC[k]=new Uint8Array(zt);let o=0;for(const s of zp){z.set(s,o);o+=s.length}for(let i=DS[k],q=0;i<n;i++){ZO[i]=q;q=z.indexOf(10,q)+1}DB[k]=b.slice(0,w)},
bul(id){const t=s=>{const b=kod.encode(s);let h=kar(b,0,b.length),x;while(x=TB[h]){if(ayni(x-1,b,0,b.length))return x-1;h=h+1&maske}};if(!TB)return;return/^e\d/.test(id)?t(id.slice(1)):/^\d/.test(id)?undefined:t(id)},
satir(i){const k=dos(i);let s=coz.decode(DB[k].subarray(OF[i],son(i,k)));if(s.includes('\\'))s=JSON.parse(`"${s}"`);return s.split('|')},
soru:i=>DT[i]&1,gun:i=>DT[i]>>1,yil(i){const v=DT[i]>>1;return v>1e6?v/1e4|0:v>1e4?v/100|0:v},tarih(i){const v=DT[i]>>1;return v>1e6?v:v>1e4?v*100:v*1e4},
cikmadi(i){const v=DT[i]>>1;return!!(DT[i]&1)&&!(v>1e6&&v<=BUGUN)},pl:i=>PL[i],ph:i=>PH[i],gm:i=>GM[i],pq:i=>PQ[i],
z(i){const z=ZC[dos(i)];return coz.decode(z.subarray(ZO[i],z.indexOf(10,ZO[i])))},
// Ada göre sıra: baytlar doğrudan karşılaştırılır (UTF-8 sırası harf sırasıdır). Latin harfiyle başlamayanlar sona
yer(i){return[ZC[dos(i)],ZO[i]]},kodla:s=>[kod.encode(s+'\n'),0],
anahtar(b,o){const c=b[o+1],lat=c<128?c>96&&c<123:/^\p{Script=Latin}/u.test(coz.decode(b.subarray(o+1,b.indexOf(10,o))));let x=lat?0:1,son=0;for(let j=1;j<7;j++){const v=son?0:b[o+j];if(v===10)son=1;x=x*256+(son?0:v)}return x},
kiyas(a,o,b,p){for(;;o++,p++){const x=a[o],y=b[p];if(x!==y)return x===10?-1:y===10?1:x-y;if(x===10)return 0}},
// Bütün sözcükleri (bir sözcüğün başından) içeren satırlar 1 olur; dizgi kurmadan baytlarda aranır
tara(sz){const F=new Uint8Array(n),W=sz.slice(0,30).map(w=>kod.encode(w)),L=W.length,hep=2**L-1;let i=0;for(const z of ZC){let m=0;for(let p=0;p<z.length;p++){const c=z[p];if(c===10){if(m===hep)F[i]=1;m=0;i++}else if(c===32&&m!==hep)for(let k=0;k<L;k++){const w=W[k];if(z[p+1]!==w[1])continue;let j=2;while(j<w.length&&z[p+j]===w[j])j++;if(j>=w.length)m|=1<<k}}}return F}}})();

const nob=new Map();
// Süre alanı: "ana,yan işlerle,her şeyiyle" saat; başında ~ varsa benzer oyunlardan tahmin; s120: sonu yok, ortalama oynanma
const nesne=i=>{let g=nob.get(i);if(g)return g;const[id,n,p,yy,k,v,o]=Depo.satir(i),t=Depo.gun(i)?''+Depo.gun(i):'',u=Depo.cikmadi(i),y=[...yy].map(hi),kn=+k.slice(1);
 g={id:/^\d/.test(id)?'e'+id:id,n,i,kat:1,u,s:'',x:'',d:t.length===8?`${t.slice(0,4)}-${t.slice(4,6)}-${t.slice(6)}`:'',w:t.length===6?`${AYAD[t.slice(4)-1]} ${t.slice(0,4)}`:t||(u?'Tarihi açıklanmadı':'Yılı bilinmiyor'),k:t?t.slice(0,4)+'-00':'9998',p:[...p].map(c=>APL[hi(c)]).filter(x=>x!=='Diğer').join(', '),y,v:v?v.split(',').map(Number):[],pc:Depo.pq(i),o};
 if(k[0]==='n')g.nk=kn;else if(k[0]==='e'){g.t=kn;g.e=1}else g.yz=1;if(OZ?.vit.includes(g.id))g.b=1;if(nob.size>500)nob.clear();nob.set(i,g);return g};
const AYAD='Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' ');
const arsiv=id=>{const i=Depo.bul(OZ?.es[id]||id);return i==null?undefined:nesne(i)};
const vitrin=()=>(OZ?.vit||[]).map(arsiv).filter(g=>g?.d);
const js=async u=>{const r=await fetch(u);if(!r.ok)throw 0;return r.json()};
const bayt=async u=>{const r=await fetch(u);if(!r.ok)throw 0;return r.arrayBuffer()};
const bekle=()=>tumu&&yuk<(OZ?.k??1)-1;
// İlk dosya açılışta, kalanı ilk aramada, süzmede veya kütüphanede iner
const ilk=(async()=>{const[o,a]=await Promise.all([js('hepsi/ozet.json'),bayt('hepsi/0.json')]);OZ=o;Depo.ekle(a,o.n);yuk=0})();
const await0=()=>ilk.then(()=>{if(location.hash==='#kutuphane'||Object.keys(K).length)hepsini();draw()}).catch(()=>{$('l0').innerHTML='<p class="bos">Arşiv yüklenemedi. Sayfayı yenile.</p>'});
const hepsini=()=>tumu??=ilk.then(async()=>{const al=[],iste=k=>{if(k<OZ.k)(al[k-1]=bayt(`hepsi/${k}.json`)).catch(()=>{})};for(let k=1;k<4;k++)iste(k);for(let k=1;k<OZ.k;k++){Depo.ekle(await al[k-1],OZ.n);al[k-1]=null;iste(k+3);yuk=k;$('yuk').firstElementChild.style.transform=`scaleX(${(k+1)/OZ.k})`;await new Promise(r=>setTimeout(r))}if(ready)draw();if($('kd').open)oner()}).catch(()=>{tumu=null;$('yuk').hidden=true;say('Arşivin kalanı yüklenemedi; bağlantını denetleyip yeniden dene.')});
// Takvimdeki yaklaşan oyunlar da arşivin parçasıdır; bilinirliğe göre araya girer
let gk=null;const takvim=()=>gk??=G.map((g,j)=>{g.z=kel(g.n);return{g,o:g.h?250+j:Math.min(19e3,2500+(g.r??1500)*3)}}).sort((a,b)=>a.o-b.o);
const ara=(s,n)=>{const{a,b,u}=soz(s);if(!a.length)return[];const A=[[],[],[]],ek=(g,z)=>{const l=A[z===b?0:z.startsWith(b)?1:2];if(l.length<n)l.push(typeof g==='number'?nesne(g):g)};const t=takvim(),F=Depo.tara(a);for(let i=0;i<F.length;i++)if(F[i])ek(i,Depo.z(i));for(const{g}of t)if(u(g.z))ek(g,g.z);return A.flat().slice(0,n)};
const takipVer=i=>{const g=G.find(g=>g.id===i)?null:arsiv(i);return g?{st:0,kat:1,n:g.n,p:g.p}:{st:0}};
const ASR={bil:'En bilinenler',yeni:'En yeniler',eski:'En eskiler',begen:'Steam’de en beğenilenler',ad:'Ada göre'};
const BUGUN=(d=>d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate())(new Date());
const sirala=(r,k)=>{if(k==='bil')return r;const gn=G0.length,v=new Float64Array(gn+Depo.n),T=i=>i<0?+(G0[-i-1].d?G0[-i-1].d.replaceAll('-',''):(/^\d{4}/.exec(G0[-i-1].k)?.[0]||9998)+'0000'):Depo.tarih(i),Y=i=>i<0?G0[-i-1].zb??=Depo.kodla(G0[-i-1].z):Depo.yer(i);
 for(const i of r)v[i+gn]=k==='ad'?Depo.anahtar(...Y(i)):k==='begen'?(i<0?0:i<6e3?Depo.pq(i)*1e5-i:0):T(i);
 return r.slice().sort(k==='ad'?(a,b)=>{const f=v[a+gn]-v[b+gn];if(f)return f;return Depo.kiyas(...Y(a),...Y(b))}:k==='begen'||k==='yeni'?(a,b)=>v[b+gn]-v[a+gn]:(a,b)=>(v[a+gn]||1e9)-(v[b+gn]||1e9))};
let G0=[];
// Arşiv taraması: sonuç, süzgeçler aynı kaldıkça saklanır (takibe almak 256 bin oyunu yeniden taratmaz)
let bel={};const tarat=()=>{const kr=ASR[af.s]?af.s:'bil',yl=af.y||'',dr=af.d||'',pp=af.p?HF[+af.p]:'',sz=soz(q),s=sz.a.length,suz=!!(s||pf.length||tf.length||yl||dr||pp||kr!=='bil');if(suz||aN>2000)hepsini();
 const im=JSON.stringify([suz?q:'',pf,tf,af,Depo.n,G.length]);if(bel.im===im)return bel;G0=takvim().map(x=>x.g);
const yr=yl?yl.includes('-')?yl.split('-').map(Number):[+yl,+yl]:null,mas=s=>{let a=0,b=0;for(const c of s){const x=hi(c);x<32?a|=1<<x:b|=1<<x-32}return[a,b]};
 const TM=mas(tf.map(i=>HF[i]).join(''))[0],PM=mas(pf.map(p=>APB[p]||'').join(''))[0],[Pa,Pb]=mas(pp),AM=['PC','PS5','Xbox','Switch 2'].map(k=>mas(APB[k])[0]),pn=[0,0,0,0],tc=TUR.map(()=>0),r=new Int32Array(Depo.n+G.length);let hp=0,rn=0,gev='';
 const gt=takvim(),gm=g=>g.gm??=[mas(['PC','PS5','Xbox','Switch 2'].map((k,i)=>hasP(g,k)?'abcd'[i]:'').join('')+(/PS4/.test(g.p)?'e':'')+(/Switch(?! 2)/.test(g.p)?'g':''))[0],mas((g.y||[]).map(i=>HF[i]).join(''))[0]];
 const kont=(j,y,a,b,yil,u)=>{if((y&TM)!==TM)return;if(yr&&!(yil>=yr[0]&&yil<=yr[1]))return;if(dr&&(dr==='y')!==u)return;if(pp&&!(a&Pa||b&Pb))return;
  hp++;for(let k=0;k<4;k++)if(a&AM[k])pn[k]++;if(PM&&!(a&PM))return;for(;y;y&=y-1)tc[31-Math.clz32(y&-y)]++;r[rn++]=j};
 const gk1=j=>{const g=gt[j].g;if(s&&!(gev?g.z.replaceAll(' ','').includes(gev):sz.u(g.z)))return;const[a,y]=gm(g);kont(-j-1,y,a,0,+g.k.slice(0,4)>9e3?0:+g.k.slice(0,4),gelecek(g))};
 const tara=()=>{const F=s&&!gev?Depo.tara(sz.a):null;let k=0;for(let i=0;i<Depo.n;i++){while(k<gt.length&&gt[k].o<=i)gk1(k++);if(F?F[i]:!gev||Depo.z(i).replaceAll(' ','').includes(gev))kont(i,Depo.gm(i),Depo.pl(i),Depo.ph(i),Depo.yil(i),Depo.cikmadi(i))}while(k<gt.length)gk1(k++)};tara();if(s&&!hp&&!bekle()&&duz(q).length>2){gev=duz(q);tara()}
 const pc={PC:pn[0],PS5:pn[1],Xbox:pn[2],'Switch 2':pn[3]};
 const R=r.slice(0,rn);let l=R;if(!suz)l=R.slice(0,3000);else if(kr==='yeni'){const a=R.filter(i=>i<0?!gelecek(G0[-i-1]):!Depo.soru(i)||dr==='y');l=dr==='y'?Int32Array.from([...a,...R.filter(i=>i<0&&gelecek(G0[-i-1]))]):a;l=sirala(l,kr)}else l=sirala(R,kr);
 return bel={im,l,n:rn,hp,pc,tc,suz,s,kr,yl,dr,pp,tam:suz?0:R}};
const pfHtml=(i,say)=>PF.map(([v,n,s])=>`<button data-p="${v}" aria-label="${v||n}, ${say(v)} oyun" aria-pressed="${v?pf.includes(v):!pf.length}">${s}<span>${n}<small>${say(v)} oyun</small></span></button>`).join('');
const turHtml=(say,ac)=>`<button data-y="" aria-pressed="${!tf.length}">Bütün türler</button>`+TS.map(i=>{const n=say(i);return`<button data-y="${i}" aria-pressed="${tf.includes(i)}"${n||tf.includes(i)||ac?'':' disabled'}>${TUR[i]}<small>${say3(n)}${ac||''}</small></button>`}).join('');
const arsivCiz=()=>{const b=tarat(),{suz,s,kr,yl,dr,pp,pc,tc,hp}=b,top=OZ?OZ.n+G.length:0,ek=suz&&bekle()?'+':'';
 Kabuk1.yaz($('pf0'),pfHtml(0,v=>(suz?say3(v?pc[v]:hp):say3(v?OZ?.pf[v]??0:top))+ek));Cam.kutu($('pf0'));
 Kabuk1.yaz($('tur0'),turHtml(i=>suz?tc[i]:OZ?.tur[i]??0,ek));
 const bu=new Date().getFullYear(),op=(v,n,c)=>`<option value="${v}"${v===c?' selected':''}>${n}</option>`;
 if(!$('sz').firstChild)$('sz').innerHTML=`<select id="z-p" data-z="p" aria-label="Bütün platformlar">${op('','Bütün platformlar')}${AGR.map(([a,l])=>`<optgroup label="${a}">${l.map(i=>op(''+i,i===37?'Öteki platformlar':APL[i])).join('')}</optgroup>`).join('')}</select><select id="z-y" data-z="y" aria-label="Yıl">${op('','Bütün yıllar')}<optgroup label="Dönemler">${[2020,2010,2000,1990,1980,1970].map(y=>op(`${y}-${y+9}`,`${y}–${y+9}`)).join('')}</optgroup><optgroup label="Yıllar">${Array.from({length:bu+4-1977},(_,i)=>bu+3-i).map(y=>op(''+y,y)).join('')}</optgroup></select><select id="z-d" data-z="d" aria-label="Çıkış durumu">${op('','Çıkmış ve çıkacak')}${op('c','Yalnız çıkmış')}${op('y','Yalnız çıkacak')}</select><select id="z-s" data-z="s" aria-label="Sırala">${Object.entries(ASR).map(([v,n])=>op(v,n)).join('')}</select>`;
 for(const[k,v]of[['p',af.p||''],['y',yl],['d',dr],['s',kr]]){const e=$('z-'+k);if(e.value!==v)e.value=v;e.className=v&&v!=='bil'?'dolu':''}
 $('yuk').hidden=!bekle();if(!OZ)return;
 let l=b.l;if(!suz&&aN>l.length)l=b.tam;const n=suz?b.l.length:top;
 Kabuk1.yaz($('lb'),`${s?`“${esc(q.trim())}” için`:ASR[kr]}<span class="ad">${say3(n)}${ek} oyun</span>`);
 Kabuk1.yaz($('l0'),l.length?`<div class="grid">${Array.from(l.slice(0,aN),i=>row(i<0?G0[-i-1]:nesne(i),0)).join('')}</div>${n>aN?'<button class="b more" id="ab">Daha fazla göster</button>':''}`:ek?'<p class="bos">Aranıyor…</p>':'<p class="bos">Bu aramaya uyan oyun yok.</p><button class="b more" id="at">Süzgeçleri temizle</button>')};
let G=[],ready=false;
const sure=g=>{const o=g?.o;if(!o)return null;const t=o[0]==='~',v=t?o.slice(1):o;if(v[0]==='s')return{t,son:1,x:+v.slice(1)||0};const[a,b,c]=v.split(',').map(Number);return{t,a,b,c}};
const yuv=n=>n<1?[Math.max(5,Math.round(n*12)*5),'dakika']:[tr1(n<10?Math.round(n*2)/2:Math.round(n)),'saat'],saat=n=>yuv(n).join(' ');
const sureYazi=g=>{const s=sure(g);return!s?'':s.son?(s.x?`Sonu yok, ortalama ${saat(s.x)} oynanıyor`:'Sonu olmayan bir oyun olabilir'):`Bitirme süresi ${s.t?'yaklaşık ':''}${saat(s.a)}`};
const sureBolum=g=>{const s=sure(g);if(!s)return'';const k=(n,ad)=>{const[a,b]=yuv(n);return`<div><b>${a}</b>${b}<span>${ad}</span></div>`};
 return`<h4>Kaç saatte biter?</h4>${s.son&&!s.x?'<p>Çok oyunculu ya da sürekli güncellenen bir oyuna benziyor; belli bir sonu olmayabilir.</p>':`<div class="sur">${s.son?k(s.x,'ortalama oynanma'):s.t?k(s.a,'yaklaşık, ana oyun'):k(s.a,'ana oyun')+(s.b?k(s.b,'yan görevlerle'):'')+(s.c?k(s.c,'her şeyiyle'):'')}</div>`}<p class="m">${s.t?'Bu oyun için oyuncu verisi yok. Türü, etiketleri ve serisi benzeyen oyunlardan tahmin edildi; gerçek süre yarısı ya da iki katı olabilir.':s.son?'Bu oyunun belli bir sonu yok. HowLongToBeat oyuncularının bildirdiği ortalama.':'HowLongToBeat oyuncularının bildirdiği ortalama.'}</p>`};
const TUR=['Aksiyon','Macera','RPG','Aksiyon RPG','Souls','JRPG','Açık dünya','Nişancı','Korku','Hayatta kalma','Roguelike','Metroidvania','Platform','Strateji','Simülasyon','İnşa ve yönetim','Çiftlik ve yaşam','Bulmaca','Hikâye odaklı','Görsel roman','Dövüş','Yarış','Spor','Kart','Eşli ve çok oyunculu','MMO','Gizlilik','Ritim','Yaratık toplama'];
const TS=[0,3,2,4,5,1,6,7,8,9,10,18,24,13,14,15,16,12,11,17,20,21,22,23,19,25,26,28,27];
const turs=(y,n=9)=>y?.length?`<p class="m">${y.slice(0,n).map(i=>TUR[i]||'').join(', ')}</p>`:'';
const L={get(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let S=L.get('oyun.s',{}),dirty=L.get('oyun.dirty',{}),col=null,live=false,edit=null,q='',pf=[L.get('oyun.pf',[])].flat().filter(Boolean);
let tf=[L.get('oyun.tf',[])].flat().filter(i=>TUR[i]);
const MN='Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' ');
const PF=[['','Tümü','<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M4 4h10v10H4zM18 4h10v10H18zM4 18h10v10H4zM18 18h10v10H18z"/></svg>'],['PC','PC','<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3 5h26v17H3zM6 8v11h20V8zM13 22h6v3h4v3H9v-3h4z"/></svg>'],['PS5','','<img class="lg" src="img/logo/ps5.svg" alt="" width="106" height="23">'],['Xbox','','<img class="lg" src="img/logo/xbox.png" alt="" width="83" height="30">'],['Switch 2','Switch 2','<img class="sw" src="img/logo/switch2.svg" alt="" width="44" height="44">']];
const hasP=(g,p)=>low(g.p).split(/[,/;]+/).some(x=>x.trim().startsWith(low(p)));
const okd=d=>/^\d{4}-\d\d-\d\d$/.test(d||'');
const days=d=>{const[y,m,g]=d.split('-').map(Number),n=new Date();return Math.round((Date.UTC(y,m-1,g)-Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()))/864e5)};
const fmt=d=>{const[y,m,g]=d.split('-').map(Number);return`${g} ${MN[m-1]} ${y}`};
const low=s=>String(s).toLocaleLowerCase('tr');
// Bölüm başlığı: 2027 ay ay, sonrası yıl yıl
const head=g=>{const y=g.k.slice(0,4);return g.k==='9998'?'Tarihi belirsiz':y>'2027'?y:g.d?`${MN[g.d.slice(5,7)-1]} ${g.d.slice(0,4)}`:y+', günü belli değil'};
let gms=null;const games=()=>gms??=tumOyun();
const tumOyun=()=>[...G,...Object.entries(S).filter(([,o])=>o.kat).map(([id,o])=>arsiv(id)||{id,n:o.n,s:'',d:'',w:'Tarih yok',k:'9998',p:o.p||'',x:'',y:[],yz:1}),...Object.entries(S).filter(([,o])=>o.own).map(([id,o])=>{const d=okd(o.d)?o.d:'';return{id,own:1,n:o.n,s:'Senin eklediğin',d,w:'Tarih yok',k:d||'9998',p:o.p||'',x:''}})].sort((a,b)=>{const o=g=>(g.k>'2028'&&g.k<'9'?g.k.slice(0,4)+((g.r??0)<1600?0:1)+g.k:g.d||g.k.slice(0,4)+'-99'+g.k)+(g.h?0:1);return o(a)<o(b)?-1:o(a)>o(b)?1:(a.r??0)-(b.r??0)||a.n.localeCompare(b.n,'tr')});
const cal=g=>{const c=g.d.replaceAll('-',''),e=new Date(g.d+'T12:00Z');e.setUTCDate(e.getUTCDate()+1);return'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(g.n+' çıkıyor')+'&dates='+c+'/'+e.toISOString().slice(0,10).replaceAll('-','')};
const ST=['Bekliyorum','Ön sipariş verdim','Aldım'];
const follow=g=>{const i=esc(g.id),o=S[g.id];return`<button class="b f" data-f="${i}" aria-pressed="${!!o}">${o?'Takiptesin':'Takip et'}</button>`};
const ek=g=>/^(s\d|w)/.test(g.id)?(g.x||'').split(/\. */).slice(1).filter(Boolean).join('. '):g.x;
const ART='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',TMM='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 13 4.500 4.500L19 7"/></svg>';
const krt=(g,p)=>{const c=renkK(g);return`id="g${p}-${esc(g.id)}"${c?` style="--c:${c}"`:''}`};
const kalan=g=>{if(!g.d)return`<div class="gn yz1">${esc(g.w)}</div>`;const n=days(g.d);return n>0?`<div class="gn"><b>${n}</b>gün kaldı</div>`:`<div class="gn yz1">${n?'Çıktı':'Bugün çıkıyor'}</div>`};
const row=(g,p,ned)=>{const o=S[g.id],i=esc(g.id),oz=ozet(g.id),cik=g.kat&&!g.u,yil=g.k.slice(0,4),kt=K[g.id];
 return`<article class="card" ${krt(g,p)}><div class="cr">${box(g)}${cik?`<button class="ek" data-k="${i}" aria-pressed="${!!kt}" aria-label="${esc(g.n)}: ${kt?'kütüphanende, düzenle':'kütüphaneme ekle'}">${kt?TMM:ART}</button>`:''}</div>${cik?'':kalan(g)}<div class="body"><h3><button data-o="${i}">${esc(g.n)}</button></h3>${cik?`<p class="m">${[yil==='9998'?'Yılı bilinmiyor':yil,...(g.y||[]).slice(0,3).map(x=>TUR[x])].filter(Boolean).join(', ')}</p><p class="m pl">${esc(g.p)}</p>`:`<p class="m">${[g.d?fmt(g.d):'',g.p].filter(Boolean).map(esc).join(', ')}</p>${turs(g.y,3)}`}${g.own?'':`<p class="su">${sureYazi(g)}</p>`}${g.s?`<p class="m">${esc(g.s)}</p>`:''}${ned?`<p class="ned">${esc(ned)}</p>`:''}${ek(g)?`<p class="m">${esc(ek(g))}</p>`:''}${oz.sat?`<p class="ned">${oz.sat}</p>`:''}</div>${g.pc?`<p class="pn" title="Steam yorumlarının olumlu oranı"><b>%${g.pc}</b>olumlu</p>`:''}${cik?'':`<div class="act">${g.own?`<button class="b" data-e="${i}">Düzenle</button><button class="b" data-f="${i}">Sil</button>`:follow(g)}${o?`<select data-s="${i}" aria-label="${esc(g.n)} durumu">${ST.map((t,j)=>`<option value="${j}"${j==o.st?' selected':''}>${t}</option>`).join('')}</select>`:''}${g.d&&days(g.d)>=0?`<a href="${esc(cal(g))}" target="_blank" rel="noopener">Google Takvim’e ekle</a>`:''}</div>`}</article>`};
let up=[],stop=L.get('oyun.dur',matchMedia('(prefers-reduced-motion:reduce)').matches);const lim={},N0=24;
// Geri sayım: gün, saat, dakika, saniye; değişen hane kayar
const cd=g=>`<div class="cd" role="timer" data-d="${g.d}" aria-label="${days(g.d)} gün kaldı">${['gün','saat','dakika','saniye'].map(n=>`<div aria-hidden="true"><b>00</b>${n}</div>`).join('')}</div>`;
const tick=()=>{for(const e of document.querySelectorAll('.cd[data-d]')){if(e.closest('.s')?.hidden)continue;const[y,m,d]=e.dataset.d.split('-').map(Number),s=Math.max(0,Math.floor((new Date(y,m-1,d)-Date.now())/1e3));[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].forEach((n,i)=>{const b=e.children[i].firstChild,t=i?String(n).padStart(2,'0'):''+n;if(b.textContent!==t){const ilk=b.textContent==='00'&&e.y0!==1;b.textContent=t;if(!stop&&!ilk)b.animate([{transform:'translateY(-30%) scaleY(.6)',opacity:.3},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.2,1.5,.4,1)'})}});e.y0=1}};
const bulG=id=>games().find(g=>g.id===id)||bul(id);
const mode=()=>{document.documentElement.classList.toggle('still',stop);$('play').textContent=stop?'Animasyonları başlat':'Animasyonları durdur'};mode();
// ---- Kabukla bağ: kabuk hareketi, burası içeriği bilir
const kirli=new Set([0,1,2,3]);let once=false;
const Kabuk1=Kabuk({dur:()=>stop,sayfa:i=>{if(once)cizSayfa(i)},ac:(id,el)=>detay(id,el),
 dugme:(id,no)=>{const g=bulG(id);if(!g)return'';return`${gelecek(g)&&!(g.kat&&!g.u)?follow(g):`<button class="b ana${K[id]?' var':''}" data-k="${esc(id)}">${K[id]?'Kütüphanende':'Kütüphaneme ekle'}</button>`}<button class="b ayr" id="ayr${no||''}" data-o="${esc(id)}">Ayrıntılar</button><a class="b yuv" href="${esc(ytAd(g,OZ?.yt[id]))}" target="_blank" rel="noopener" aria-label="${esc(g.n)}: fragmanı YouTube’da aç">${OYN}</a>`},
 kunye:id=>{const g=bulG(id);if(!g)return'';setTimeout(tick);return gelecek(g)&&!(g.kat&&!g.u)?(g.d?cd(g):'')+(g.x?`<p class="x">${esc(g.x)}</p>`:''):`<p class="tr">${(g.y||[]).slice(0,4).map(i=>TUR[i]).join(', ')}</p>${g.pc?`<p class="olu"><b>%${g.pc}</b>Steam’de olumlu</p>`:''}${(s=>s&&!s.son?`<p class="olu"><b>${s.t?'~':''}${yuv(s.a)[0]}</b>${yuv(s.a)[1]}te biter</p>`.replace('dakikate','dakikada'):'')(sure(g))}`},
 kapandi:()=>{acik=null;adresKapa();cizSayfa(Kabuk1.aktif)}});
const YT=innerWidth<800?['Oyun ara','Yakında ara','Takipte ara','Bende ara']:['Oyun ara','Yaklaşanlarda ara','Takip ettiklerinde ara','Kütüphanende ara'];
const cizSayfa=i=>{const a=Kabuk1.aktif;$('q').placeholder=a?YT[a]:OZ&&innerWidth>799?`${say3(OZ.n+G.length)} oyunda ara`:YT[0];if(!ready||!kirli.has(i))return;kirli.delete(i);
 if(!i)arsivCiz();else if(i===3)Kabuk1.yaz($('l3'),kutup());else takvimCiz(i);
 Kapak.bakan(Kabuk1.SY[i],$('l'+i));tick()};
const takvimCiz=i=>{const all=games(),mine=i===2,ar=low(q.trim()),r00=all.filter(g=>(!mine||S[g.id])&&low(g.n+' '+g.s).includes(ar)),r0=tf.length?r00.filter(g=>tf.every(t=>g.y?.includes(t))):r00;
 const r=pf.length?r0.filter(g=>pf.some(p=>hasP(g,p))):r0,rp=pf.length?r00.filter(g=>pf.some(p=>hasP(g,p))):r00,tc=TUR.map(()=>0);for(const g of tf.length?r:rp)for(const t of g.y||[])tc[t]++;
 Kabuk1.yaz($('pf'+i),pfHtml(i,p=>say3(p?r0.filter(g=>hasP(g,p)).length:r0.length)));Cam.kutu($('pf'+i));Kabuk1.yaz($('tur'+i),turHtml(t=>tc[t]));
 if(!mine){$('trs').textContent=tf.length?tf.slice(0,2).map(t=>TUR[t]).join(', ')+(tf.length>2?` ve ${tf.length-2} tür daha`:''):'Tür seç';$('trd').classList.toggle('dolu',!!tf.length);}
 const by=new Map();for(const g of r){const h=head(g);by.has(h)||by.set(h,[]);by.get(h).push(g)}
 Kabuk1.yaz($('mon'+i),by.size>1?[...by.keys()].map((h,m)=>`<a href="#ay${i}-${m}" data-m="${m}">${h.replace(', günü belli değil',' içinde')}</a>`).join(''):'');
 Kabuk1.yaz($('l'+i),r.length?[...by].map(([h,a],m)=>`<section class="ay" id="ay${i}-${m}"><h2>${h}<small>${say3(a.length)} oyun</small></h2><div class="grid">${a.slice(0,lim[h]||N0).map(g=>row(g,i)).join('')}</div>${a.length>(lim[h]||N0)?`<button class="b more" data-more="${h}">Daha fazla göster (${say3(a.length-(lim[h]||N0))})</button>`:''}</section>`).join(''):`<p class="bos">${mine&&!Object.keys(S).length?'Henüz takip ettiğin oyun yok. Yaklaşanlar bölümünden bir oyunu takip et, geri sayımı burada görünsün.':'Bu aramaya uyan oyun yok. Aramayı, platformu veya türleri değiştir.'}</p>`)};
const draw=()=>{if(!ready)return;gms=null;const all=games();
 up=all.filter(g=>g.d&&days(g.d)>=0&&(S[g.id]||g.h)).slice(0,12);const v=vitrin(),o=[];for(let i=0;i<Math.max(v.length,up.length);i++){if(v[i])o.push(v[i]);if(up[i])o.push(up[i])}
 if(OZ||o.length){if(OZ)Kabuk1.kur(0,o.map(bic))}
 Kabuk1.kur(1,all.filter(g=>g.b&&g.h&&g.d&&days(g.d)>0).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:(a.r??0)-(b.r??0)).slice(0,24).map(bic));
 Kabuk1.rozet([[2,Object.keys(S).length],[3,Object.keys(K).length]]);Kabuk1.ey();for(let i=0;i<4;i++)kirli.add(i);cizSayfa(Kabuk1.aktif)};
// Süzgeç değişince liste yeni yerine yaylanır
const suzul=()=>{aN=48;const s=Kabuk1.SY[Kabuk1.aktif];Kabuk1.akit(s,draw);Kabuk1.dalga(60)};
let stz=0;const say=(t,k)=>{const e=$('st'),u=k&&e.querySelector('button');e.textContent=t;if(u)e.append(u);e.classList.add('gor');clearTimeout(stz);stz=setTimeout(()=>e.classList.remove('gor'),u?6500:3200)};
const geriAl=(t,f)=>{say(t);const u=document.createElement('button');u.textContent='Geri al';u.onclick=f;$('st').append(u);say(t,1)};
// ---- Kütüphane: oynanan oyunlar. K[id] = n ad, y türler, v etiketler, h saat, s puan (1-10), l beğendi, st durum, p platform, c not, a eklenme zamanı
let K=L.get('oyun.k',{}),kdirty=L.get('oyun.kd',{}),kcol=null,klive=false,onN=12,kchain=Promise.resolve();
const KS=['Bitirdim','Oynuyorum','Ara verdim','Bıraktım'],tr1=n=>(+n).toLocaleString('tr',{maximumFractionDigits:1});
const KALP='<svg class="kal" viewBox="0 0 24 24" fill="currentColor" role="img" aria-label="Beğendin"><path d="M12 21 4 13.300A5.200 5.200 0 0 1 12 6.500a5.200 5.200 0 0 1 8 6.800z"/></svg>';
const eskiler=()=>hepsini();
const bul=id=>G.find(g=>g.id===id)||arsiv(id)||(S[id]?.own?{id,n:S[id].n,own:1}:undefined);
const kyaz=(id,o)=>{if(o)K[id]=o;else delete K[id];kdirty[id]=Date.now()+Math.random();L.set('oyun.k',K);L.set('oyun.kd',kdirty);say(klive?'Kaydediliyor…':'Bu tarayıcıya kaydedildi.');draw();kflush()};
const kflush=()=>{if(!klive)return;kchain=kchain.then(async()=>{for(const id of Object.keys(kdirty)){const t=kdirty[id],o=K[id];if(o)await kcol.doc(id).set({...o});else await kcol.doc(id).delete();if(kdirty[id]===t)delete kdirty[id];L.set('oyun.kd',kdirty)}say('Kütüphanen hesabına kaydedildi.',1)}).catch(()=>say('Hesabına kaydedilemedi; kütüphanen bu tarayıcıda duruyor.'))};
// ---- Benzerlik: ortak etiketler, az rastlanan etiket daha değerli. Etiketi olmayan (elle yazılan) oyunda yalnız türler karşılaştırılır
// Havuz (en bilinen 9000 oyun ve yaklaşanlar) sayı dizilerinde durur; her oyun için ayrı nesne kurulmaz
let HV=null,hvn='';const agir=()=>{const n=Math.min(Depo.n,9000),im=n+','+G.length;if(im===hvn)return HV;hvn=im;const no=new Map(),I=[],O=[0],E=[],TE=[],al=(i,v,y)=>{I.push(i);for(const k of v){let x=no.get(k);if(x===undefined)no.set(k,x=no.size);E.push(x)}TE.push(E.length);for(const k of y){const a='y'+k;let x=no.get(a);if(x===undefined)no.set(a,x=no.size);E.push(x)}O.push(E.length)};
 G.forEach((g,j)=>{if(g.y?.length&&gelecek(g))al(-j-1,g.v||[],g.y)});for(let i=0;i<n;i++)if(Depo.gm(i)){const[,,,y,,v]=Depo.satir(i);al(i,v?v.split(',').map(Number):[],[...y].map(hi))}
 const idf=new Float64Array(no.size);for(const x of E)idf[x]++;for(let x=0;x<idf.length;x++)idf[x]=Math.log(1+I.length/idf[x]);const ty=new Uint8Array(no.size);for(const[k,x]of no)ty[x]=typeof k==='string'?1:0;
 const W=idf.map((w,x)=>(w*(ty[x]?1:.8))**2),ut=new Float64Array(I.length),uk=new Float64Array(I.length);for(let j=0;j<I.length;j++){for(let e=O[j];e<O[j+1];e++){ut[j]+=W[E[e]];if(e>=TE[j])uk[j]+=W[E[e]]}}
 return HV={n:I.length,I:Int32Array.from(I),O:Uint32Array.from(O),TE:Uint32Array.from(TE),E:Uint16Array.from(E),W,ut,uk,no}};
const hoyun=j=>{const i=HV.I[j];return i<0?G[-i-1]:nesne(i)};
// Bir oyunun havuzdaki bütün oyunlara benzerliği tek geçişte
const benz=a=>{const H=agir(),av=!!a.v?.length,w=[new Float64Array(H.W.length),new Float64Array(H.W.length)],u=[0,0],s=new Float64Array(H.n);
 const ek=(k,y,h)=>{const x=H.no.get(y?'y'+k:k),q=x===undefined?(3*(y?1:.8))**2:H.W[x];u[h]+=q;if(x!==undefined)w[h][x]=q};for(const k of a.v||[])ek(k,0,1);for(const k of a.y||[]){ek(k,1,0);ek(k,1,1)}
 for(let j=0;j<H.n;j++){const bv=H.TE[j]>H.O[j],f=av&&bv?1:0,U=u[f],V=f?H.ut[j]:H.uk[j];if(!U||!V)continue;let t=0;const q=w[f];for(let e=f?H.O[j]:H.TE[j];e<H.O[j+1];e++)t+=q[H.E[e]];s[j]=t/Math.sqrt(U*V)*(f||!av&&!bv?1:.7)}return s};
const hunlu=j=>{const i=HV.I[j];return i<0?unlu(G[-i-1]):Depo.cikmadi(i)?.2:Math.max(0,1.3-i/5000)};
const enler=s=>{const a=new Uint32Array(s.length);let n=0;for(let j=0;j<s.length;j++)if(s[j]>0)a[n++]=j;return a.subarray(0,n).sort((x,y)=>s[y]-s[x]||x-y)};
const gelecek=g=>!g.d||days(g.d)>=0;
const unlu=g=>g.kat?(g.u?.2:Math.max(0,1.3-g.i/5000)):g.h?1:g.r==null?.6:g.r<300?.8:g.r<1600?.4:0;
// Puan, beğeni ve saat bir oyunun önerilerdeki ağırlığını belirler; düşük puan benzerlerini geri iter
const agirlik=o=>{const p=o.s?(o.s-5)/5:.35;return(p+(o.l?.6:0)-(o.st==3&&!o.l&&!o.s?.4:0))*(1+Math.log10(1+(o.h||0))/3)};
let onk=L.get('oyun.onk',''),onImza='',onSon=[];
const oneri=()=>{const im=JSON.stringify([K,Object.keys(S),G.length,Math.min(Depo.n,9000),onk]);if(im===onImza)return onSon;agir();
 const ks=Object.entries(K).map(([id,o])=>({id,n:o.n,y:o.y||[],v:o.v||[],w:agirlik(o)})).filter(k=>k.y.length).sort((a,b)=>Math.abs(b.w)-Math.abs(a.w)).slice(0,40),kad=new Set(Object.values(K).map(o=>duz(o.n)));const say={};
 onImza=im;if(!ks.some(k=>k.w>0))return onSon=[];const nh=HV.n,tp=new Float64Array(nh),eb=new Float64Array(nh),eh=new Int8Array(nh).fill(-1);ks.forEach((k,x)=>{const s=benz(k);for(let j=0;j<nh;j++){const p=k.w*s[j]*s[j];tp[j]+=p;if(p>eb[j]){eb[j]=p;eh[j]=x}}});for(let j=0;j<nh;j++)tp[j]=eh[j]<0?0:tp[j]*(1+.35*hunlu(j));
 const ad=[];for(const j of enler(tp)){const en=ks[eh[j]],i=HV.I[j];if((say[en.id]||0)>=40||onk&&onk==='c'!==(i>=0&&!Depo.cikmadi(i)))continue;const g=hoyun(j);if(K[g.id]||S[g.id]||kad.has(duz(g.n)))continue;say[en.id]=(say[en.id]||0)+1;ad.push({g,t:tp[j],en})}const sec=[],kac={};
 while(sec.length<60&&ad.length){let i=0,e=-1;ad.forEach((x,j)=>{const p=x.t*.8**(kac[x.en.id]||0);if(p>e){e=p;i=j}});const[x]=ad.splice(i,1);kac[x.en.id]=(kac[x.en.id]||0)+1;sec.push(x)}
 return onSon=sec.map(x=>{const o=x.g.y.filter(i=>x.en.y.includes(i)).slice(0,3).map(i=>TUR[i]);return{g:x.g,ned:`${x.en.n} ile benzer${o.length?': '+o.join(', '):''}`}})};
const kkart=([id,o])=>{const i=esc(id),g=bul(id)||{id,n:o.n,y:o.y,yz:1},c=renkK(g);return`<article class="card" id="k-${i}"${c?` style="--c:${c}"`:''}><div class="cr">${box(g)}</div><div class="body"><h3><button data-o="${i}">${esc(o.n)}</button></h3><p class="m">${[o.h?tr1(o.h)+' saat':'',KS[o.st]||'',o.p].filter(Boolean).map(esc).join(', ')}${o.l?KALP:''}</p>${turs(o.y,3)}${sure(g)?`<p class="su">${sureYazi(g)}</p>`:''}${o.c?`<p class="m">${esc(o.c)}</p>`:''}</div>${o.s?`<p class="pn"><b>${+o.s}</b>puan</p>`:''}<div class="act"><button class="b" data-k="${i}">Düzenle</button><button class="b" data-o="${i}">Ayrıntılar</button></div></article>`};
const KSIR={yeni:['Son eklenen',(a,b)=>(b[1].a||0)-(a[1].a||0)],puan:['Puana göre',(a,b)=>(b[1].s||0)-(a[1].s||0)],saat:['Saate göre',(a,b)=>(b[1].h||0)-(a[1].h||0)],ad:['Ada göre',(a,b)=>a[1].n.localeCompare(b[1].n,'tr')]};
const kutup=()=>{const hep=Object.entries(K),sn=KSIR[L.get('oyun.sira','yeni')]?L.get('oyun.sira','yeni'):'yeni';
 if(!hep.length)return`<p class="bos">Kütüphanen boş. Oynadığın oyunları ekle; saatini ve puanını yaz. Beğendiklerine bakıp sana benzer oyunlar önereyim.</p>${Depo.n?`<div class="ay"><h2>Bunları oynadın mı?</h2><div class="bz">${Array.from({length:Math.min(12,Depo.n)},(_,i)=>mini(nesne(i),1)).join('')}</div></div>`:''}`;
 const h=hep.reduce((t,[,o])=>t+(+o.h||0),0),p=hep.filter(([,o])=>o.s),ty={};for(const[,o]of hep)for(const i of o.y||[])ty[i]=(ty[i]||0)+1;const en=Object.entries(ty).sort((a,b)=>b[1]-a[1]).slice(0,5);
 const r=hep.filter(([,o])=>low(o.n).includes(low(q.trim()))).sort(KSIR[sn][1]),on=oneri();
 const op=(a,s)=>a.map(([v,n])=>`<option value="${v}"${v===s?' selected':''}>${n}</option>`).join('');
 return`<div id="oz"><div id="sayi"><div><b>${say3(hep.length)}</b>oyun</div><div><b id="saat" data-n="${h}">${tr1(h)}</b>saat</div><div><b>${p.length?tr1(p.reduce((t,[,o])=>t+ +o.s,0)/p.length):'–'}</b>ortalama puan</div></div><div id="cb" aria-label="En çok oynadığın türler">${en.map(([i,n])=>`<span>${TUR[i]}</span><i style="transform:scaleX(${n/en[0][1]})"></i><span>${n} oyun</span>`).join('')}</div></div>
<div class="ay" id="oynadik"><div class="bas"><h2>Oynadıklarım</h2><select id="sira" aria-label="Sırala">${op(Object.entries(KSIR).map(([k,[n]])=>[k,n]),sn)}</select></div>${r.length?`<div class="grid">${r.map(kkart).join('')}</div>`:'<p class="bos">Kütüphanende bu ada uyan oyun yok.</p>'}</div>
${q.trim()?'':`<div class="ay" id="oneri"><div class="bas"><h2>Sana göre oyunlar</h2><select id="onk" aria-label="Öneri türü">${op([['','Hepsi'],['c','Çıkmış oyunlar'],['y','Yaklaşan oyunlar']],onk)}</select></div>${on.length?`<div class="grid">${on.slice(0,onN).map(x=>row(x.g,3,x.ned)).join('')}</div>${on.length>onN?'<button class="b more" id="on">Daha fazla öneri göster</button>':''}`:'<p class="bos">Öneri için beğendiğin ya da 5’ten yüksek puan verdiğin, türü seçili bir oyun ekle.</p>'}</div>`}`};
const mini=(g,ekle)=>`<button data-${ekle?'k':'o'}="${esc(g.id)}">${box(g)}<span>${esc(g.n)}<small>${g.kat?[g.k<'9'?g.k.slice(0,4):'',...(g.y||[]).slice(0,2).map(i=>TUR[i])].filter(Boolean).join(', '):esc(g.d?fmt(g.d):g.w)}</small></span></button>`;
// ---- Kütüphane formu
let kid=null,kv=[],kys=new Set(),kpu=0,kedit=false;
const kciz=()=>{$('ky').innerHTML=TS.map(i=>`<button type="button" data-y="${i}" aria-pressed="${kys.has(i)}">${TUR[i]}</button>`).join('');puan('kp',kpu)};
const puan=(el,n,kapali)=>{$(el).innerHTML=Array.from({length:10},(_,i)=>`<button type="button" data-n="${i+1}" aria-label="${i+1} puan" aria-pressed="${n===i+1}" class="${i<n?'dolu':''}"${kapali?' disabled':''}>${i+1}</button>`).join('')};
const kform=id=>{eskiler();const o=K[id],b=id&&bul(id);kedit=!!o;kid=id||null;const g=o||b||{};kv=g.v||[];kys=new Set(g.y||[]);kpu=+o?.s||0;$('kd').style.setProperty('--c',b||o?renkG(b||{id,n:o.n,y:o.y,yz:1}):'');$('kso').textContent=o||b?sureYazi(b):'';$('kt').textContent=kedit?'Kütüphanendeki oyun':'Kütüphaneye ekle';$('kn').value=g.n||'';$('kh').value=o?.h||'';$('ks').innerHTML=KS.map((s,i)=>`<option value="${i}"${i==(o?.st??0)?' selected':''}>${s}</option>`).join('');$('kr').value=o?.p||'';$('kc').value=o?.c||'';$('kl').setAttribute('aria-pressed',!!o?.l);$('kz').hidden=!kedit;$('ko').innerHTML='';kciz();if(!$('kd').open)$('kd').showModal();$('kd').scrollTop=0;(id?$('kh'):$('kn')).focus()};
const oner=()=>{const s=duz($('kn').value);if(kedit||kid||s.length<2){$('ko').innerHTML='';return}const h=ara($('kn').value,6);$('ko').innerHTML=h.map(g=>`<button type="button" data-id="${esc(g.id)}">${esc(g.n)}<small>${K[g.id]?'Kütüphanende var':[g.k<'9'?g.k.slice(0,4):'',...(g.y||[]).slice(0,3).map(i=>TUR[i])].filter(Boolean).join(', ')}</small></button>`).join('')+(bekle()?'<p class="m">Arşivin tamamı yükleniyor…</p>':'')};
$('kn').oninput=()=>{if(!kedit)kid=null;oner()};
$('ko').onclick=e=>{const b=e.target.closest('button');if(!b)return;const id=b.dataset.id;if(K[id])return kform(id);const g=bul(id);kid=id;kv=g.v||[];kys=new Set(g.y||[]);$('kn').value=g.n;$('kso').textContent=sureYazi(g);$('ko').innerHTML='';kciz();$('kh').focus()};
$('ky').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.y;kys.has(i)?kys.delete(i):kys.add(i);b.setAttribute('aria-pressed',kys.has(i))};
$('kp').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.n;kpu=kpu===n?0:n;puan('kp',kpu);$('kp').children[n-1].focus()};
$('kl').onclick=()=>$('kl').setAttribute('aria-pressed',$('kl').getAttribute('aria-pressed')!=='true');
$('kx').onclick=()=>$('kd').close();
$('kz').onclick=()=>{const id=kid,o=K[id];$('kd').close();kyaz(id,null);geriAl('Kütüphaneden çıkarıldı.',()=>kyaz(id,o));if(acik)detay(acik)};
$('kf').onsubmit=e=>{e.preventDefault();const n=$('kn').value.trim();if(!n)return;const ay=!kedit&&!kid&&(Object.entries(K).find(([,o])=>duz(o.n)===duz(n))?.[0]||ara(n,3).find(g=>duz(g.n)===duz(n))?.id),id=kid||ay||'m'+Date.now().toString(36),b=bul(id),y=[...kys],ilk=!K[id];
 if(!y.length&&b?.y)y.push(...b.y);const h=Math.max(0,Math.min(99999,parseFloat($('kh').value)||0));
 $('kd').close();kyaz(id,{n,y,v:kv.length?kv:b?.v||[],h,s:kpu,l:$('kl').getAttribute('aria-pressed')==='true',st:+$('ks').value,p:$('kr').value.trim(),c:$('kc').value.trim(),a:K[id]?.a||Date.now()});
 if(ilk){const g=bul(id)||{id,n,y,yz:1},b=$('kf').querySelector('.ana');Kabuk1.damla(kbr||{left:innerWidth/2,top:innerHeight/2,width:0,height:0},3,kbk?.isConnected?kbk:null,renkG(g))}if(acik)detay(acik)};
// ---- Yorumlar: her ziyaretçinin tek belgesi var: yorum/<kimlik> = {a takma ad, g:{oyun:{s puan, c yorum, d nasıl denedi, f fiyat beklentisi, t zaman}}}
let Y=L.get('oyun.y',{a:'',g:{}}),ydirty=L.get('oyun.yd',{}),yhep={},ben=null,ydb=null,ylive=false,sahip=false,yazar=null,acik=null,ychain=Promise.resolve();
const DN=['Henüz denemedim','Demo','Alfa veya beta','Erken erişim','Fuar veya etkinlik','Tam sürüm'],FI=[0,10,20,30,40,50,60,70,80,90],fy=n=>n?'$'+n+(n===90?'+':''):'Ücretsiz';
const sayi=(n,a,b)=>typeof n==='number'&&n>=a&&n<=b;
const hepsi=id=>{const r=[];for(const[u,d]of Object.entries(yhep))if(u!==ben&&d?.g?.[id])r.push({u,ad:d.a,...d.g[id]});if(Y.g[id])r.unshift({u:'',ad:Y.a,...Y.g[id]});return r};
const ozet=id=>{const r=hepsi(id),p=r.filter(x=>x.d>0&&sayi(x.s,1,10)),f=r.filter(x=>FI.includes(x.f)).map(x=>x.f).sort((a,b)=>a-b),c=r.filter(x=>x.c||x.d>0&&x.s),ort=p.length?p.reduce((t,x)=>t+x.s,0)/p.length:0,orta=f.length?f[f.length-1>>1]:null;
 return{r,p,f,c,ort,orta,sat:[ort?`${tr1(ort)} puan`:'',c.length?`${c.length} yorum`:'',f.length?`Beklenen fiyat ${fy(orta)}`:''].filter(Boolean).join(' · ')}};
const ydurum=()=>ylive&&yazar!==false?'Yorumun ve fiyat beklentin kullanıcı adınla herkese görünür.':'Yorumunu herkes görsün istiyorsan giriş yap. Giriş yapmazsan yalnız bu cihazda durur.';
const yyaz=(id,o)=>{if(o)Y.g[id]=o;else delete Y.g[id];ydirty[id]=Date.now()+Math.random();L.set('oyun.y',Y);L.set('oyun.yd',ydirty);yliste();yflush();draw()};
const yflush=()=>{if(!ylive)return;ychain=ychain.then(async()=>{const d={...ydirty};if(!Object.keys(d).length)return;await ydb.doc('yorum/'+ben).set(JSON.parse(JSON.stringify(Y)));for(const k in d)if(ydirty[k]===d[k])delete ydirty[k];L.set('oyun.yd',ydirty);yazar=true;ysay('Kaydedildi, herkes görebilir.')}).catch(()=>{yazar=false;ysay('Ortak listeye yazılamadı; yazdıkların yalnız bu cihazda duruyor.')})};
const ysay=t=>{const e=$('ym');if(e)e.textContent=t;const n=$('yn');if(n)n.textContent=ydurum()};
const yliste=()=>{const id=acik;if(!id||!$('yl'))return;const o=ozet(id),m=Y.g[id],b=Math.max(1,...FI.map(f=>o.f.filter(x=>x===f).length));
 if($('fi')){$('fi').innerHTML=FI.map(f=>{const n=o.f.filter(x=>x===f).length;return`<button type="button" data-n="${f}" aria-pressed="${m?.f===f}" aria-label="${fy(f)}, ${n} kişi" style="--o:${n/b*.72}"><span>${f?fy(f):'0'}</span></button>`}).join('');
 $('fo').textContent=o.f.length?`Beklenti ${fy(o.orta)} (${o.f.length} kişi). Fiyatlar tahmindir.`:'Henüz tahmin yok. Sence çıkışta kaç dolar olur? 0, ücretsiz demek.'}
 $('yo').innerHTML=o.ort?`<b class="num">${tr1(o.ort)}</b> ${o.p.length} oyuncunun ortalaması`:'';
 $('yl').innerHTML=o.c.length?o.c.sort((a,b)=>(b.t||0)-(a.t||0)).map(x=>`<div class="yo">${x.d>0&&sayi(x.s,1,10)?`<b class="num">${x.s}</b>`:''}<b>${esc(String(x.ad||'').slice(0,30)||'Adsız oyuncu')}</b>${x.u?'':' (sen)'}<p class="m">${[DN[x.d]||DN[0],sayi(x.t,1,9e15)?new Date(x.t).toLocaleDateString('tr',{day:'numeric',month:'long',year:'numeric'}):''].filter(Boolean).join(' · ')}</p>${x.c?`<p>${esc(String(x.c).slice(0,800))}</p>`:''}${!x.u?'<button data-sil="">Yorumumu sil</button>':sahip?`<button data-sil="${esc(x.u)}">Bu yorumu kaldır</button>`:''}</div>`).join(''):'<p class="m">Henüz yorum yok. Oynadıysan ya da denediysen ilk yorumu sen yaz.</p>'};
let yp=0;const denedi=()=>{const k=+$('yd').value===0;puan('yp',k?0:yp,k)};
// Fragman: bilinen video doğrudan, yoksa YouTube araması. "?" ile başlayan videonun fragman olduğu kesin değil
const OYN='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11.3-6.8a1 1 0 0 0 0-1.72L9.5 4.34A1 1 0 0 0 8 5.2z"/></svg>';
const ytAd=(g,v)=>v?'https://www.youtube.com/watch?v='+v.replace('?',''):'https://www.youtube.com/results?search_query='+encodeURIComponent([g.n,g.k?.slice(0,4)<'9'?g.k.slice(0,4):'','game trailer'].filter(Boolean).join(' '));
const frYaz=v=>!v?['Fragmanını bul','YouTube’da bu oyunun fragmanlarını arar']:v[0]==='?'?['Videosunu izle','YouTube’da açılır']:['Fragmanı izle','YouTube’da açılır'];
const frag=(g,v)=>{const[a,b]=frYaz(v);return`<a class="frg" id="frg" href="${esc(ytAd(g,v))}" target="_blank" rel="noopener"><i>${OYN}</i><b>${a}</b><small>${b}</small></a>`};
// Profil bilgisi (video, yapımcı, tanıtım) yalnız oyun açılınca iner; bellekte son 60 oyununki kalır
const PB=new Map(),profil=async g=>{if(g.own)return[];let p=PB.get(g.id);if(p)return p;await ilk;const b=OZ.pb;let k=0;if(g.kat)while(k+1<b.length&&b[k+1]<=g.i)k++;const j=await js(`profil/${k}.json`),s=(g.kat?j.s[g.i-b[k]]:j.t[g.id])||'';p=s.split('|');if(PB.size>60)PB.clear();PB.set(g.id,p);return p};
const profilYaz=async g=>{let p;try{p=await profil(g)}catch{return}if(acik!==g.id||!$('frg'))return;const[v,yp,yy,t]=p;if(v)$('frg').outerHTML=frag(g,v);$('tnt').innerHTML=(t&&!g.x?`<p>${esc(t)}</p>`:'')+(!g.s&&(yp||yy)?`<dl>${[['Yapımcı',yp],['Yayıncı',yy]].filter(x=>x[1]).map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`:'')};
// Her oyunun adresi var: #oyun/<kimlik>. Geri tuşu profili kapatır
const OA=()=>{const m=/^#oyun\/(.+)$/.exec(location.hash);try{return m?decodeURIComponent(m[1]):''}catch{return''}};let yedekAdim=0;
const adresAc=id=>{if(OA()===id)return;const a='#oyun/'+encodeURIComponent(id);if(OA()||yedekAdim)history.replaceState(null,'',a);else history.pushState(null,'',a);yedekAdim=1};
const adresKapa=()=>{if(OA())history.replaceState(null,'',UG==='kisi'&&Kabuk1.aktif===3?'#uye/'+encodeURIComponent(uyAd):'#'+['tum','yakinda','takip','kutuphane'][Kabuk1.aktif])};
const adresten=async id=>{await ilk;if(!bulG(id))await hepsini();if(OA()===id&&bulG(id))detay(id)};
addEventListener('popstate',()=>{const id=OA();if(id){yedekAdim=1;if(id!==acik)adresten(id)}else{yedekAdim=0;if(acik)Kabuk1.kapa()}});
// Profil sekmeleri: boş bölümün sekmesi görünmez; damlayı Cam taşır
let yorumCek=null,sk=0;const sekme=(n,ilk)=>{const S=[...$('pic').children],B=[...$('sek').children],var_=B.map((b,i)=>!!S[i]?.childElementCount);if(!var_[n])n=0;const y=Math.sign(n-sk);sk=n;B.forEach((b,i)=>{b.hidden=!var_[i];b.setAttribute('aria-pressed',i===n)});S.forEach((x,i)=>x.hidden=i!==n);$('sek').parentElement.hidden=var_.filter(Boolean).length<2;Cam.kutu($('sek'));$('pic').scrollTop=0;
 if(ilk)return;const k=$('kay'),t=$('cp').offsetTop;if(k.scrollTop>t)k.scrollTop=t;if(!stop&&!matchMedia('(prefers-reduced-motion:reduce)').matches)[...S[n].children].slice(0,8).forEach((x,i)=>x.animate([{transform:`translate3d(${y*70}px,0,0)`,opacity:0},{transform:'none',opacity:1}],{duration:650,delay:i*35,easing:'cubic-bezier(.2,.9,.25,1)',fill:'backwards'}))};
$('sek').tek=(_,b)=>sekme(+b.dataset.sek);
const detay=(id,el)=>{const g=bulG(id)||(K[id]&&{id,n:K[id].n,y:K[id].y,v:K[id].v,p:K[id].p,own:1,w:'',k:'9998',yz:1});if(!g)return;adresAc(id);const ayni=acik===id;acik=id;const cik=g.kat&&!g.u,stm=/^[es]\d+$/.test(id)?id.slice(1):'';const m=Y.g[id]||{},bk=[];if(g.y?.length){const s=benz(g);for(let j=0;j<s.length;j++)s[j]*=1+.15*hunlu(j);for(const j of enler(s)){const x=hoyun(j);if(x.id!==id&&x.n!==g.n&&bk.push([s[j],x])>5)break}}yp=m.s||0;
 const s=sure(g),puan=[g.pc?`<p class="olu"><b>%${g.pc}</b>Steam’de olumlu</p>`:'',s&&(s.son?s.x:s.a)?`<p class="olu"><b>${yuv(s.son?s.x:s.a)[0]}</b>${yuv(s.son?s.x:s.a)[1]}${s.son?', ortalama oynanma':s.t?'te biter, tahmini':'te biter'}</p>`:''].join('').replace('dakikate','dakikada'),bnz=g.y?.length?bk.map(([,x])=>x):[];
 const h={sol:`<p class="plt">${[g.d?fmt(g.d):g.w,g.p].filter(Boolean).map(esc).join(', ')}</p><h2 id="ot" style="--uz:${Math.max(9,...g.n.split(/\s+/).map(x=>x.length))};--ol:${g.n.length>44?.56:g.n.length>24?.76:1}">${esc(g.n)}</h2>${gelecek(g)&&g.d&&days(g.d)>0?cd(g):''}
<div class="sr">${frag(g,PB.get(id)?.[0]||OZ?.yt[id])}${g.own||cik?'':follow(g)}<button class="b${K[id]?' var':''}" data-kk="${esc(id)}">${K[id]?'Kütüphanende, düzenle':'Kütüphaneme ekle'}</button>${stm?`<a class="b" href="https://store.steampowered.com/app/${stm}/" target="_blank" rel="noopener">Steam</a>`:''}</div>`,
sag:`<section aria-label="Bilgi">${puan?`<div class="pua">${puan}</div>`:''}${g.x?`<p>${esc(g.x)}</p>`:''}<div id="tnt"></div>${g.s||g.y?.length?`<dl>${g.s?`<div><dt>Yapımcı</dt><dd>${esc(g.s)}</dd></div>`:''}${g.y?.length?`<div><dt>Türler</dt><dd>${g.y.map(i=>TUR[i]).filter(Boolean).join(', ')}</dd></div>`:''}</dl>`:''}${g.d&&days(g.d)>=0?`<p><a class="b" href="${esc(cal(g))}" target="_blank" rel="noopener">Google Takvim’e ekle</a></p>`:''}
${g.own||cik?'':'<div><h4 id="fb">Fiyat beklentisi</h4><div class="fi" id="fi" role="group" aria-labelledby="fb"></div><p class="m" id="fo"></p></div>'}${bnz.length>1?`<div class="onz">${bnz.slice(0,4).map(x=>`<button data-o="${esc(x.id)}" aria-label="${esc(x.n)}">${box(x)}</button>`).join('')}</div>`:''}</section>
<section aria-label="Süre">${g.own?'':sureBolum(g)}</section>
<section aria-label="Yorumlar">${g.own?'':`<h4>Yorumlar ve puanlar</h4><p id="yo"></p><div id="yl"></div>
<form id="yf"><h4>${m.c||m.s?'Yorumunu düzenle':'Yorum yaz'}</h4><div class="iki uyeli"><label hidden>Takma adın<input id="ya" maxlength="30" value="${esc(Y.a)}" autocomplete="nickname"></label><label>Oyunu denedin mi?<select id="yd">${DN.map((t,i)=>`<option value="${i}"${i===(m.d??(cik?5:0))?' selected':''}>${t}</option>`).join('')}</select></label></div><p class="et" id="yb">Puanın (denediysen)</p><div class="pu" id="yp" role="group" aria-labelledby="yb"></div><label>Yorumun<textarea id="yc" maxlength="600">${esc(m.c||'')}</textarea></label><div class="sr"><button class="b ana" type="submit">Yorumu kaydet</button></div><p id="ym" role="status"></p><p class="m" id="yn">${ydurum()}</p></form>`}</section>
<section aria-label="Benzerleri">${bnz.length?`<h4>Benzer oyunlar</h4><div class="bz">${bnz.map(x=>mini(x)).join('')}</div>`:''}</section>`};
 Kabuk1.ac(bic(g),h,el||(ayni?null:undefined));sekme(ayni?sk:0,1);tick();profilYaz(g);yorumCek?.(id);
 if(!g.own){yliste();denedi();$('yd').onchange=denedi;$('yp').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.n;yp=yp===n?0:n;denedi();$('yp').children[n-1].focus()};
 $('yf').onsubmit=e=>{e.preventDefault();const c=$('yc').value.trim(),d=+$('yd').value,s=d?yp:0;if(!c&&!s){$('ym').textContent=d?'Bir puan ver ya da yorum yaz.':'Yorumunu yaz. Puan vermek için oyunu nasıl denediğini seç.';return}Y.a=$('ya').value.trim();const f=Y.g[id]?.f;$('ym').textContent=ylive?'Kaydediliyor…':'Bu cihaza kaydedildi.';yyaz(id,{s,c,d,t:Date.now(),...(f!=null?{f}:{})});Kabuk1.dalga(120)}}};
$('panel').onclick=e=>{const b=e.target.closest('button');if(!b)return;const id=acik,m=Y.g[id];
 if(b.dataset.sek)sekme(+b.dataset.sek);else if(b.dataset.o)detay(b.dataset.o,b.querySelector('.box'));else if(b.dataset.kk){kaynak(b);kform(b.dataset.kk)}
 else if(b.dataset.f){const i=b.dataset.f,o=S[i];put(i,o?null:takipVer(i));b.setAttribute('aria-pressed',!o);b.textContent=o?'Takip et':'Takiptesin';if(!o)Kabuk1.damla(b.getBoundingClientRect(),2,$('kap').querySelector('canvas'),renkG(bulG(i)))}
 else if(b.parentElement?.id==='fi'){const n=+b.dataset.n,o={s:0,c:'',d:0,t:Date.now(),...m};if(o.f===n)delete o.f;else o.f=n;yyaz(id,o.f==null&&!o.c&&!o.s?null:o);$('fi').querySelector(`[data-n="${n}"]`).focus()}
 else if('sil'in b.dataset){const u=b.dataset.sil;if(!u){const f=m?.f;yyaz(id,f!=null?{s:0,c:'',d:0,t:Date.now(),f}:null);yp=0;$('yc').value='';$('yd').value=0;denedi()}else{const d=JSON.parse(JSON.stringify(yhep[u]));delete d.g[id];ydb.doc('yorum/'+u).set(d).then(()=>ysay('Yorum kaldırıldı.'),()=>ysay('Yorum kaldırılamadı.'))}}};
const baglan=(db,user,id)=>{ben=id;ydb=db;user.isOwner?.().then(v=>{sahip=!!v;yliste()});user.can?.('data.write').then(v=>{if(v===false)yazar=false;ysay('')});
 kcol=db.collection('data/users/'+id+'/lists/kutuphane');
 kcol.onSnapshot(s=>{if(s.metadata?.fromCache)return;const n={};s.docs.forEach(d=>n[d.id]={...d.data()});for(const k in kdirty)if(K[k])n[k]=K[k];else delete n[k];const ch=JSON.stringify(n)!==JSON.stringify(K);K=n;L.set('oyun.k',K);if(ch){draw()}if(!klive){klive=true;if(Object.keys(kdirty).length)kflush()}},()=>{klive=false});
 db.collection('yorum').onSnapshot(s=>{if(s.metadata?.fromCache)return;yhep={};s.docs.forEach(d=>yhep[d.id]=d.data());const m=yhep[ben];const g={...(m?.g||{})};for(const k in ydirty)if(Y.g[k])g[k]=Y.g[k];else delete g[k];Y={a:Object.keys(ydirty).length?Y.a||m?.a||'':m?.a||Y.a||'',g};L.set('oyun.y',Y);const ilk=!ylive;ylive=true;yliste();draw();if(ilk){ysay('');if(Object.keys(ydirty).length)yflush()}},()=>{ylive=false;ysay('')})};

let chain=Promise.resolve();
const flush=()=>{if(!live)return;chain=chain.then(async()=>{for(const id of Object.keys(dirty)){const t=dirty[id],o=S[id];if(o)await col.doc(id).set({...o});else await col.doc(id).delete();if(dirty[id]===t)delete dirty[id];L.set('oyun.dirty',dirty)}say('Listen hesabına kaydedildi.',1)}).catch(()=>say('Hesabına kaydedilemedi; değişiklik bu tarayıcıda duruyor.'))};
const put=(id,o)=>{if(o)S[id]=o;else delete S[id];dirty[id]=Date.now()+Math.random();L.set('oyun.s',S);L.set('oyun.dirty',dirty);say(live?'Kaydediliyor…':'Bu tarayıcıya kaydedildi.');draw();flush()};
const form=id=>{edit=id||null;const o=S[id]||{};$('dt').textContent=id?'Oyunu düzenle':'Oyun ekle';$('fn').value=o.n||'';$('fd').value=o.d||'';$('fp').value=o.p||'';$('dlg').showModal()};
// Damlanın çıkacağı yer: basılan düğme ve kapağı
let kbr=null,kbk=null;const kaynak=b=>{kbr=b.getBoundingClientRect();kbk=b.closest('.card,.bz button')?.querySelector('canvas')||(b.closest('#panel')?$('kap').querySelector('canvas'):b.closest('#dug,#dug1')?b.closest('.s').querySelector('.kk[aria-selected=true] canvas'):null)};
$('sayfalar').addEventListener('click',e=>{const a=e.target.closest('.mon a');if(a){e.preventDefault();return glide($(`ay${Kabuk1.aktif}-${a.dataset.m}`))}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.o)return detay(d.o,b.closest('.card,.bz button')?.querySelector('.box')||(b.classList.contains('ayr')?b.closest('.s').querySelector('.kk[aria-selected=true] .box'):null));
 if(d.k){kaynak(b);return kform(d.k)}if(d.add)return d.add==='kut'?(kbr=b.getBoundingClientRect(),kbk=null,kform()):form();if(d.e)return form(d.e);
 if('p'in d){const v=d.p;pf=!v?[]:pf.includes(v)?pf.filter(x=>x!==v):[...pf,v];L.set('oyun.pf',pf);return suzul()}
 if('y'in d){const v=d.y;tf=v===''?[]:tf.includes(+v)?tf.filter(x=>x!==+v):[...tf,+v];L.set('oyun.tf',tf);return suzul()}
 if(b.id==='on'){onN+=12;return draw()}if(b.id==='ab'){aN+=48;return draw()}
 if(b.id==='at'){pf=[];tf=[];af={};q=$('q').value='';L.set('oyun.pf',pf);L.set('oyun.tf',tf);L.set('oyun.af',af);return suzul()}
 if(b.id==='play'){stop=!stop;L.set('oyun.dur',stop);mode();return Kabuk1.uyan()}
 if(d.more){const h=d.more,n=lim[h]||N0,s=b.closest('section').id;lim[h]=n+48;draw();$(s).querySelectorAll('.card h3 button')[n]?.focus({preventScroll:true});return}
 if(d.f){const i=d.f,old=S[i],r=b.getBoundingClientRect(),kn=b.closest('#dug,#dug1')?b.closest('.s').querySelector('.kk[aria-selected=true] canvas'):b.closest('.card')?.querySelector('canvas'),g=bulG(i);if(!old)Kabuk1.damla(r,2,kn,renkG(g));Kabuk1.akit(Kabuk1.SY[Kabuk1.aktif],()=>put(i,old?null:takipVer(i)));if(old)geriAl('Listeden çıkarıldı.',()=>put(i,old))}});
$('sayfalar').addEventListener('change',e=>{const t=e.target;if(t.id==='onk'){onk=t.value;L.set('oyun.onk',onk);onN=12;return draw()}if(t.id==='sira'){L.set('oyun.sira',t.value);return Kabuk1.akit(Kabuk1.SY[3],draw)}if(t.dataset.z){af[t.dataset.z]=t.value;L.set('oyun.af',af);return suzul()}const i=t.dataset.s;if(i&&S[i])put(i,{...S[i],st:+t.value})});
const glide=e=>e?.scrollIntoView({behavior:stop?'auto':'smooth',block:'start'});
let qz;$('q').oninput=e=>{q=e.target.value;clearTimeout(qz);const i=Kabuk1.aktif;qz=setTimeout(()=>{aN=48;Kabuk1.akit(Kabuk1.SY[i],draw);if(q.trim()){const s=Kabuk1.SY[i],h=i?$('l'+i):$('lb'),y=h.offsetTop-parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ust'))-28;if(s.scrollTop<y||s.scrollTop>y+innerHeight)s.scrollTo({top:y,behavior:stop?'auto':'smooth'})}},i?60:160)};
$('q').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
$('cx').onclick=()=>$('dlg').close();
$('fm').onsubmit=e=>{e.preventDefault();const n=$('fn').value.trim();if(!n)return;const id=edit||'own'+Date.now().toString(36);put(id,{st:S[id]?.st||0,own:true,n,d:$('fd').value,p:$('fp').value.trim()});$('dlg').close()};
const hot=self.claude?.hot;
hot?.snapshot?.(()=>({q,open:$('dlg').open,edit,v:[$('fn').value,$('fd').value,$('fp').value]}));
const start=d=>{if(d?.q)q=$('q').value=d.q;if(d?.open&&!$('dlg').open){form(d.edit);['fn','fd','fp'].forEach((k,i)=>$(k).value=d.v[i])}draw()};
Cam.tek=v=>{pf=v?[v]:[];L.set('oyun.pf',pf);suzul()};once=true;const ilkOyun=OA(),ilkAdres=location.href,ilkUye=/^#uye\/(.+)$/.test(location.hash)?decodeURIComponent(location.hash.slice(5)):'';Kabuk1.basla();
Promise.all([js('games.json'),js('hepsi/renk.json').then(Kapak.renkler).catch(()=>{})]).then(([j])=>{G=j;ready=true;await0();if(ilkOyun)ilk.then(()=>{history.replaceState(null,'','#oyun/'+encodeURIComponent(ilkOyun));yedekAdim=1;adresten(ilkOyun)});hot?.ready?hot.ready(start):start(hot?.data)}).catch(()=>{$('l0').innerHTML='<p class="bos">Oyun listesi yüklenemedi. Sayfayı yenile.</p>'});
let day=new Date().toDateString();setInterval(()=>{if(document.hidden)return;const t=new Date().toDateString();if(t!==day){day=t;draw()}else tick()},1e3);
// ---- Üyelik (yalnız kendi adresindeki sitede): Supabase hesabı, üyeler ve kütüphaneleri
const UA=self.AYAR||{};let sb=null,BEN=null,sbs=null,cekT=0;
const sbAl=()=>sbs??=new Promise((r,x)=>{const s=document.createElement('script');s.src='uye/supabase.js';s.onload=r;s.onerror=()=>{sbs=null;x(Error('ağ'))};document.head.append(s)}).then(()=>{
 sb=supabase.createClient(UA.url,UA.anahtar,{auth:{storageKey:'oyun.oturum'}});
 sb.auth.onAuthStateChange((o,s)=>setTimeout(()=>{if(o==='PASSWORD_RECOVERY')hesapAc(1);if(s?.user){if(ben!==s.user.id)girdi(s.user.id)}else if(o==='SIGNED_OUT')ciktim()}));return sb});
const iyi=async s=>{const r=await s;if(r.error)throw r.error;return r.data};
// PostgREST bir seferde 1000 satır verir
const hepsiCek=async(t,k,u)=>{const o=[];for(let i=0;;i+=1000){const d=await iyi(sb.from(t).select(k).eq('uye',u).order('oyun').range(i,i+999));o.push(...d);if(d.length<1000)return o}};
const parca=async(a,f)=>{for(let i=0;i<a.length;i+=200)await f(a.slice(i,i+200))};
const oylaS=(id,o)=>({uye:ben,oyun:id,s:o.s|0,c:String(o.c||'').slice(0,600),d:o.d|0,f:o.f??null,t:o.t||Date.now()});
const kutKoy=async l=>{await parca(l,async p=>{await iyi(sb.from('kutuphane').upsert(p.map(([id,o])=>{const{c,...v}=o;return{uye:ben,oyun:id,v}})));const n=p.filter(([,o])=>o.c),b=p.filter(([,o])=>!o.c).map(([id])=>id);if(n.length)await iyi(sb.from('notlar').upsert(n.map(([id,o])=>({uye:ben,oyun:id,metin:String(o.c).slice(0,500)}))));if(b.length)for(let i=0;i<b.length;i+=40)await iyi(sb.from('notlar').delete().eq('uye',ben).in('oyun',b.slice(i,i+40)))})};
const sil1=(t,id,u=ben)=>iyi(sb.from(t).delete().eq('uye',u).eq('oyun',id));
const girdi=async id=>{ben=id;try{
 const[p]=await iyi(sb.from('uyeler').select('id,ad,acik').eq('id',id));if(!p)throw Error('profil');
 const es=L.get('oyun.sahip','');
 // Cihazda başka üyenin verisi kaldıysa karışmasın; üye olmadan eklenenler ise hesaba taşınır
 if(es&&es!==id)bosalt();
 const[k,n,t,y]=await Promise.all([hepsiCek('kutuphane','oyun,v',id),hepsiCek('notlar','oyun,metin',id),hepsiCek('takip','oyun,v',id),hepsiCek('yorum','oyun,s,c,d,f,t',id)]);if(ben!==id)return;
 const nk={},ns={},ng={};for(const r of k)nk[r.oyun]=r.v;for(const r of n)if(nk[r.oyun])nk[r.oyun].c=r.metin;for(const r of t)ns[r.oyun]=r.v;for(const{oyun,f,...r}of y)ng[oyun]=f==null?r:{...r,f};
 const tasi=(yerel,uzak,kir)=>{if(es!==id)for(const i in yerel)if(!uzak[i])kir[i]=1;for(const i in kir)if(yerel[i])uzak[i]=yerel[i];else delete uzak[i];return uzak};
 const say0=Object.keys(K).length;K=tasi(K,nk,kdirty);S=tasi(S,ns,dirty);Y={a:p.ad,g:tasi(Y.g,ng,ydirty)};
 L.set('oyun.k',K);L.set('oyun.kd',kdirty);L.set('oyun.s',S);L.set('oyun.dirty',dirty);L.set('oyun.y',Y);L.set('oyun.yd',ydirty);L.set('oyun.sahip',id);
 const ilkGiris=BEN?.id!==id;BEN=p;cekT=Date.now();
 const kd=Object.keys(kdirty),sd=Object.keys(dirty),tk=kd.filter(i=>K[i]),ts=sd.filter(i=>S[i]);
 if(tk.length){const v={...kdirty};await kutKoy(tk.map(i=>[i,K[i]]));for(const i of tk)if(kdirty[i]===v[i])delete kdirty[i];L.set('oyun.kd',kdirty)}
 if(ts.length){const v={...dirty};await parca(ts,q=>iyi(sb.from('takip').upsert(q.map(i=>({uye:ben,oyun:i,v:S[i]})))));for(const i of ts)if(dirty[i]===v[i])delete dirty[i];L.set('oyun.dirty',dirty)}
 kcol={doc:i=>({set:o=>kutKoy([[i,o]]),delete:async()=>{await sil1('kutuphane',i);await sil1('notlar',i)}})};
 col={doc:i=>({set:o=>iyi(sb.from('takip').upsert({uye:ben,oyun:i,v:o})),delete:()=>sil1('takip',i)})};
 // Yorum yazarı üyenin adıdır; yönetici başkasının yorumunu yalnız silebilir
 ydb={doc:y=>({set:async()=>{const u=y.slice(6);if(u!==ben){const g=acik;await sil1('yorum',g,u);delete yhep[u];yliste();return}for(const i of Object.keys(ydirty)){const o=Y.g[i];if(o)await iyi(sb.from('yorum').upsert(oylaS(i,o)));else await sil1('yorum',i)}}})};
 klive=live=ylive=true;yazar=true;kflush();flush();yflush();
 sahip=!!await iyi(sb.rpc('yonetici_mi')).catch(()=>false);
 uyDug();draw();if(UG!=='ben')uyCiz();if(acik)detay(acik);if(ilkGiris&&es!==id&&say0)say('Bu cihazdaki kütüphanen hesabına taşındı.')
}catch(e){if(ben===id)ben=null;say('Hesabına ulaşılamadı. Değişiklikler bu cihazda duruyor, bağlantı gelince yeniden denenir.');cekT=Date.now()-1e5}};
const bosalt=()=>{K={};S={};Y={a:'',g:{}};kdirty={};dirty={};ydirty={};for(const k of['k','kd','s','dirty','y','yd','sahip'])try{localStorage.removeItem('oyun.'+k)}catch{}};
const ciktim=()=>{ben=null;BEN=null;sahip=false;kcol=col=ydb=null;klive=live=ylive=false;yazar=null;uyDug();draw();if(UG!=='ben')uyCiz()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&sb&&Date.now()-cekT>12e4)sb.auth.getSession().then(({data})=>{if(data.session)girdi(data.session.user.id)})});
addEventListener('online',()=>{if(sb)sb.auth.getSession().then(({data})=>{if(data.session)girdi(data.session.user.id)})});
yorumCek=async id=>{try{await sbAl();const d=await iyi(sb.from('yorum').select('uye,s,c,d,f,t,uyeler(ad)').eq('oyun',id).order('t',{ascending:false}).limit(300));if(acik!==id)return;yhep={};for(const{uye,uyeler:u,f,...r}of d)yhep[uye]={a:u?.ad,g:{[id]:f==null?r:{...r,f}}};yliste()}catch{}};

// Hata iletileri Supabase'in kodlarından Türkçeye çevrilir
const HT={invalid_credentials:'E-posta ya da şifre yanlış.',user_already_exists:'Bu e-postayla zaten bir hesap var. Giriş yap.',email_exists:'Bu e-postayla zaten bir hesap var. Giriş yap.',weak_password:'Bu şifre çok kolay. En az 8 karakter kullan.',email_address_invalid:'E-posta adresi geçerli görünmüyor.',validation_failed:'E-posta adresi geçerli görünmüyor.',email_not_confirmed:'Önce e-postandaki onay bağlantısına bas.',over_request_rate_limit:'Çok deneme yapıldı. Birkaç dakika sonra yeniden dene.',over_email_send_rate_limit:'Şu an e-posta gönderilemiyor. Bir saat sonra yeniden dene.',same_password:'Yeni şifre eskisiyle aynı olamaz.',signup_disabled:'Yeni üyelik şu an kapalı.'};
const hata=e=>HT[e?.code]||(/fetch|ağ|network|load/i.test(e?.message||'')?'Bağlantı kurulamadı. İnternetini kontrol edip yeniden dene.':'Olmadı. Biraz sonra yeniden dene.');
const ADK=/^[A-Za-z0-9_çğıöşüÇĞİÖŞÜ]{3,20}$/;
// Avatar: adın ilk harfi, addan çıkan sabit renk
const adR=a=>{let h=7;for(const c of a)h=(h*31+c.codePointAt(0))>>>0;return`hsl(${h%360} 55% 68%)`};
const av=(a,s='')=>`<i class="av${s}" style="background:${adR(a)}" aria-hidden="true">${esc([...a][0].toLocaleUpperCase('tr'))}</i>`;
const KISI='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4.2"/><path d="M4 20.500c.8-4 4-6 8-6s7.200 2 8 6"/></svg>';
const uyDug=()=>{const b=$('uy');b.innerHTML=BEN?av(BEN.ad)+`<span>${esc(BEN.ad)}</span>`:KISI+'<span>Giriş yap</span>';b.setAttribute('aria-label',BEN?`Hesabın: ${BEN.ad}`:'Giriş yap ya da üye ol');b.classList.toggle('var',!!BEN)};
let um='gir';const umod=m=>{um=m;const y=m==='uye',s=m==='unut';$('ut').textContent=y?'Üye ol':s?'Şifreni yenile':'Giriş yap';for(const b of $('um').children)b.setAttribute('aria-pressed',b.dataset.m===(s?'gir':m));Cam.kutu($('um'));$('ual').hidden=$('uaa').hidden=!y;$('usl').hidden=s;$('us').autocomplete=y?'new-password':'current-password';$('usn').hidden=!y;$('un').hidden=!UA.posta||m!=='gir';$('ub').textContent=y?'Üye ol':s?'Bağlantı gönder':'Giriş yap';$('uh').textContent=''};
const girisAc=(m='gir')=>{$('uf').reset();$('ud').showModal();umod(m);sbAl().catch(()=>{});$(m==='uye'?'ua':'ue').focus()};
$('um').onclick=e=>{const b=e.target.closest('button');if(b)umod(b.dataset.m)};$('um').tek=(_,b)=>umod(b.dataset.m);$('un').onclick=()=>umod('unut');$('ux').onclick=()=>$('ud').close();
const mesgul=(b,v)=>{b.disabled=v;b.classList.toggle('mes',v)};
$('uf').onsubmit=async e=>{e.preventDefault();const em=$('ue').value.trim(),s=$('us').value,a=$('ua').value.trim(),h=t=>{$('uh').textContent=t};h('');
 if(!/^\S+@\S+\.\S+$/.test(em)){h('E-posta adresini yaz.');return $('ue').focus()}
 if(um==='uye'&&!ADK.test(a)){h('Kullanıcı adı 3-20 karakter olmalı; harf, rakam ve alt çizgi kullanabilirsin.');return $('ua').focus()}
 if(um!=='unut'&&s.length<(um==='uye'?8:1)){h(um==='uye'?'Şifre en az 8 karakter olmalı.':'Şifreni yaz.');return $('us').focus()}
 mesgul($('ub'),true);try{await sbAl();
  if(um==='unut'){await iyi(sb.auth.resetPasswordForEmail(em,{redirectTo:location.href.split('#')[0]}));h('Bu adresle bir hesap varsa şifre yenileme bağlantısı gönderildi.');return}
  if(um==='uye'){if(!await iyi(sb.rpc('ad_bos',{t:a}))){h('Bu kullanıcı adı alınmış. Başka bir ad dene.');return $('ua').focus()}
   const d=await iyi(sb.auth.signUp({email:em,password:s,options:{data:{ad:a,acik:$('uc').checked},emailRedirectTo:location.href.split('#')[0]}}));if(!d.session){h('Üyeliğin açıldı. E-postana gelen onay bağlantısına bas, sonra giriş yap.');return}say(`Hoş geldin, ${a}.`)}
  else await iyi(sb.auth.signInWithPassword({email:em,password:s}));
  $('ud').close();Kabuk1.dalga(120)}catch(x){h(hata(x))}finally{mesgul($('ub'),false)}};
// Hesap penceresi
let cikUyar=0;const hesapAc=yeni=>{if(!BEN&&!yeni)return girisAc();$('hf').reset();$('ht').textContent=BEN?.ad||'Yeni şifre';$('ho').checked=!!BEN?.acik;for(const x of $('hf').querySelectorAll('.hg'))x.hidden=!!yeni;$('hh').textContent=yeni?'Yeni şifreni yaz ve kaydet.':'';$('hsd').open=false;cikUyar=0;$('hd').showModal();if(yeni)$('hs').focus()};
$('uy').onclick=()=>hesapAc();$('hx').onclick=()=>$('hd').close();
$('ho').onchange=async e=>{const v=e.target.checked;try{await iyi(sb.from('uyeler').update({acik:v}).eq('id',ben));BEN.acik=v;$('hh').textContent=v?'Kütüphaneni artık herkes görebilir.':'Kütüphaneni artık yalnız sen görürsün.'}catch(x){e.target.checked=!v;$('hh').textContent=hata(x)}};
$('hp').onclick=()=>{$('hd').close();uyeGit(BEN.ad)};
$('hf').onsubmit=async e=>{e.preventDefault();const s=$('hs').value;if(s.length<8){$('hh').textContent='Şifre en az 8 karakter olmalı.';return}try{await iyi(sb.auth.updateUser({password:s}));$('hs').value='';$('hh').textContent='Şifren değişti.'}catch(x){$('hh').textContent=hata(x)}};
$('hc').onclick=async()=>{const b=()=>Object.keys({...kdirty,...dirty,...ydirty}).length;if(b()&&!cikUyar){kflush();flush();yflush();await Promise.all([kchain,chain,ychain]);if(b()){cikUyar=1;$('hh').textContent='Bazı değişikliklerin hesabına yazılamadı. Şimdi çıkarsan silinirler. Yine de çıkmak için bir daha bas.';return}}
 $('hd').close();bosalt();await sb.auth.signOut({scope:'local'});ciktim();say('Çıkış yaptın.')};
$('hsb').onclick=async()=>{if($('hsa').value.trim()!==BEN.ad){$('hh').textContent='Silmek için kullanıcı adını aynen yaz.';return}try{await iyi(sb.rpc('hesabimi_sil'));$('hd').close();bosalt();await sb.auth.signOut({scope:'local'});ciktim();say('Hesabın ve bütün verilerin silindi.')}catch(x){$('hh').textContent=hata(x)}};

// Kütüphane bölümü: Benim kütüphanem / Üyeler. UG: 'ben', 'uye' (liste) ya da 'kisi'
let UG='ben',uyAd='',uyL=[],uyN=0,uyQ='',uyBit=true,uyD=null,uyG=48,uyS='puan',uyT=0;
const temiz=v=>{const s=(x,a,b)=>typeof x==='number'&&x>=a&&x<=b?x:0;v=v&&typeof v==='object'?v:{};return{n:String(v.n||'Adsız oyun').slice(0,120),y:Array.isArray(v.y)?v.y.filter(i=>Number.isInteger(i)&&TUR[i]).slice(0,12):[],h:s(v.h,0,99999),s:s(v.s,1,10),l:v.l===true,st:Number.isInteger(v.st)?v.st:0,p:String(v.p||'').slice(0,40),a:s(v.a,0,9e15)}};
const uyGor=g=>{UG=g;const b=g==='ben';$('l3').hidden=!b;$('l3u').hidden=b;$('bas3').querySelector('h2').textContent=b?'Kütüphanem':'Üyeler';$('bas3').querySelector('button').hidden=!b;for(const x of $('uys').children)x.setAttribute('aria-pressed',x.dataset.u===(b?'ben':'uye'));Cam.kutu($('uys'));if(!b)uyCiz()};
const uyYaz=h=>{const e=$('l3u');e.innerHTML=h;Kapak.bakan(Kabuk1.SY[3],e)};
const uyKart=u=>`<button class="uyb" data-uye="${esc(u.ad)}">${av(u.ad)}<span><b>${esc(u.ad)}</b>${u.acik||u.id===ben?u.oyun?`${say3(u.oyun)} oyun${+u.saat?`, ${tr1(u.saat)} saat`:''}`:'Kütüphanesi henüz boş':'Kütüphanesi gizli'}${u.tur?.length?`<small>${u.tur.map(i=>TUR[i]).filter(Boolean).join(', ')}</small>`:''}</span>${(u.kapak||[]).length?`<em>${u.kapak.map(i=>{const g=bul(i);return g?`<span>${box(g)}</span>`:''}).join('')}</em>`:''}</button>`;
const uyCek=async bas=>{const q=uyQ,no=++uyT;try{await Promise.all([sbAl(),hepsini()]);const d=await iyi(sb.rpc('uye_liste',{ara:q,atla:bas?0:uyL.length}));if(no!==uyT)return;uyL=bas?d:uyL.concat(d);uyBit=d.length<24;uyN=1;if(UG==='uye')uyListe()}catch(e){if(no===uyT&&UG==='uye')$('uyl').innerHTML=`<p class="bos">${hata(e)}</p>`}};
const uyListe=()=>{const e=$('uyl');if(!e)return;e.innerHTML=(uyL.length?`<div class="uyg">${uyL.map(uyKart).join('')}</div>`:uyN?`<p class="bos">${uyQ?'Bu adla bir üye yok.':'Henüz üye yok. İlk üye sen ol.'}</p>`:'<p class="bos">Üyeler yükleniyor…</p>')+(uyBit?'':'<button class="b more" data-udaha="1">Daha fazla üye göster</button>');Kapak.bakan(Kabuk1.SY[3],e)};
const uyCiz=()=>{if(UG==='kisi')return kisiCiz();if(UG!=='uye')return;uyYaz(`${BEN?'':'<div class="uyc"><p>Üye ol, kütüphanen hesabında dursun; başkaları da görebilsin.</p><button class="b ana" data-uol="1">Üye ol</button></div>'}<label class="uya">Üye ara<input id="uq" type="search" maxlength="20" autocomplete="off" value="${esc(uyQ)}"></label><div id="uyl"></div>`);uyListe();uyCek(1)};
const USR={puan:['Puana göre',(a,b)=>b[1].s-a[1].s||b[1].h-a[1].h],saat:['Saate göre',(a,b)=>b[1].h-a[1].h],yeni:['Son eklenen',(a,b)=>b[1].a-a[1].a],ad:['Ada göre',(a,b)=>a[1].n.localeCompare(b[1].n,'tr')]};
const ukart=([id,o],ortak)=>{const i=esc(id),g=bul(id)||{id,n:o.n,y:o.y,yz:1},c=renkK(g),m=ortak&&K[id];return`<article class="card"${c?` style="--c:${c}"`:''}><div class="cr">${box(g)}</div><div class="body"><h3>${bul(id)?`<button data-o="${i}">${esc(o.n)}</button>`:esc(o.n)}</h3><p class="m">${[o.h?tr1(o.h)+' saat':'',KS[o.st]||''].filter(Boolean).join(', ')}${o.l?KALP.replace('Beğendin','Beğendi'):''}</p>${turs(o.y,3)}${m?`<p class="su">Sen: ${[+m.s?m.s+' puan':'puan vermedin',+m.h?tr1(m.h)+' saat':''].filter(Boolean).join(', ')}</p>`:''}</div>${o.s?`<p class="pn"><b>${o.s}</b>puan</p>`:''}</article>`};
const kisiCiz=()=>{const d=uyD,geri='<button class="b" data-ugeri="1">Bütün üyeler</button>';if(!d)return uyYaz(`${geri}<p class="bos">Yükleniyor…</p>`);if(d.yok)return uyYaz(`${geri}<p class="bos">${d.yok}</p>`);
 const{u,l}=d,sen=u.id===ben,h=l.reduce((t,[,o])=>t+o.h,0),p=l.filter(([,o])=>o.s),ty={};for(const[,o]of l)for(const i of o.y)ty[i]=(ty[i]||0)+1;const en=Object.entries(ty).sort((a,b)=>b[1]-a[1]).slice(0,5),or=sen?[]:l.filter(([i])=>K[i]).sort(USR.puan[1]),r=[...l].sort(USR[uyS][1]);
 uyYaz(`${geri}<div class="uyp">${av(u.ad,' iri')}<div><h2>${esc(u.ad)}</h2><p class="m">${new Date(u.olus).toLocaleDateString('tr',{month:'long',year:'numeric'})} tarihinden beri üye${sen?`. ${BEN.acik?'Üyeler seni böyle görüyor.':'Kütüphanen gizli, bunu yalnız sen görüyorsun.'}`:''}</p></div></div>
${!u.acik&&!sen?'<p class="bos">Bu üye kütüphanesini gizli tutuyor.</p>':!l.length?`<p class="bos">${sen?'Kütüphanen':'Kütüphanesi'} henüz boş.</p>`:`<div class="uyo"><div class="uyn"><div><b>${say3(l.length)}</b>oyun</div><div><b>${tr1(h)}</b>saat</div><div><b>${p.length?tr1(p.reduce((t,[,o])=>t+o.s,0)/p.length):'–'}</b>ortalama puan</div></div><div class="uyt" aria-label="En çok oynadığı türler">${en.map(([i,n])=>`<span>${TUR[i]}</span><i style="transform:scaleX(${n/en[0][1]})"></i><span>${n} oyun</span>`).join('')}</div></div>
${or.length?`<div class="ay"><h2>Ortak oyunlarınız<small>${say3(or.length)} oyun</small></h2><div class="grid">${or.slice(0,12).map(x=>ukart(x,1)).join('')}</div></div>`:''}
<div class="ay"><div class="bas"><h2>${sen?'Oyunların':'Oyunları'}</h2><select id="usr" aria-label="Sırala">${Object.entries(USR).map(([k,[n]])=>`<option value="${k}"${k===uyS?' selected':''}>${n}</option>`).join('')}</select></div><div class="grid">${r.slice(0,uyG).map(x=>ukart(x)).join('')}</div>${r.length>uyG?`<button class="b more" data-ugoster="1">Daha fazla göster (${say3(r.length-uyG)})</button>`:''}</div>`}`)};
const uyeGit=async(ad,adres=1)=>{uyAd=ad;uyD=null;uyG=48;if(Kabuk1.aktif!==3)Kabuk1.git(3);const ua='#uye/'+encodeURIComponent(ad);if(location.hash!==ua)history[adres?'pushState':'replaceState'](null,'',ua);uyGor('kisi');Kabuk1.SY[3].scrollTop=0;
 try{await Promise.all([sbAl(),hepsini()]);const[u]=await iyi(sb.rpc('uye_liste',{kim:ad}));if(uyAd!==ad)return;if(!u)uyD={yok:'Bu adla bir üye yok.'};else{const l=(await hepsiCek('kutuphane','oyun,v',u.id)).map(r=>[r.oyun,temiz(r.v)]);if(uyAd!==ad)return;uyD={u,l}}}catch(e){if(uyAd!==ad)return;uyD={yok:hata(e)}}if(UG==='kisi')kisiCiz()};
const uyeListeye=()=>{uyAd='';uyD=null;if(location.hash.startsWith('#uye/'))history.replaceState(null,'','#kutuphane');uyGor('uye')};
$('uys').tek=(_,b)=>b.click();$('uys').onclick=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();uyAd='';uyD=null;if(location.hash.startsWith('#uye/'))history.replaceState(null,'','#kutuphane');uyGor(b.dataset.u)};
$('l3u').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.uye)uyeGit(d.uye);else if(d.uol)girisAc('uye');else if(d.udaha)uyCek(0);else if(d.ugeri)uyeListeye();else if(d.ugoster){uyG+=96;kisiCiz()}else return;e.stopPropagation()});
$('l3u').addEventListener('change',e=>{if(e.target.id==='usr'){uyS=e.target.value;kisiCiz()}});
let uqz=0;$('l3u').addEventListener('input',e=>{if(e.target.id!=='uq')return;uyQ=e.target.value.trim();clearTimeout(uqz);uqz=setTimeout(()=>uyCek(1),260)});
const adresUye=()=>{const m=/^#uye\/(.+)$/.exec(location.hash);if(!m)return'';try{return decodeURIComponent(m[1])}catch{return''}};
addEventListener('popstate',()=>{const a=adresUye();if(a){if(a!==uyAd)uyeGit(a,0)}else if(location.hash==='#kutuphane'&&UG==='kisi')uyeListeye()});
const uyBasla=a=>{if(!UA.url){for(const i of['uy','uyk'])$(i).hidden=true;yorumCek=null;return}uyDug();Cam.kutu($('uys'));const j=/access_token|error_description/.test(ilkAdres);let var_=null;try{var_=localStorage.getItem('oyun.oturum')}catch{}if(j)history.replaceState(null,'',ilkAdres);if(var_||j)sbAl().catch(()=>{});if(a)ilk.then(()=>uyeGit(a,0))};
uyBasla(ilkUye);
}
