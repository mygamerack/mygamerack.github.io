// Kapaklar: img/n 6×16, img/e ve img/k 4×6 kapaklık sayfalardır. Sayfanın tamamı bellekte tutulmaz: yalnız
// ekrana yaklaşan kartın kapağı kendi tuvaline kesilir, uzaklaşınca tuval boşalır. Kartın rengi kapağından çıkar.
// Sahne görselinin odağı (0-1): her ekran oranında görünür kalması gereken nokta
const ODK=/*ODAK*/,odak=u=>(ODK[/hero\/(.+)\.jpg/.exec(u)?.[1]]||[50,45]).map(x=>x/100);
const Kapak=(()=>{
const BIC={n:[96,6,300,140,'webp'],e:[24,4,400,187,'jpg'],k:[24,4,400,187,'jpg']},ac=new Map();let bos=0;
const yer=k=>{const[a,s,w,h,u]=BIC[k[0]],n=+k.slice(1),i=n%a;return{url:`img/${k[0]}/${n/a|0}.${u}`,x:i%s*w,y:(i/s|0)*h,w,h}};
// Görseller sırayla açılır. Kare, tarayıcının sıkışık renk biçiminde durur (piksel başına 4 yerine 1,5 bayt); inen dosya iş biter bitmez bırakılır
let kuy=Promise.resolve(),RGBA=1;const coz=async r=>{const tur=r.headers.get('content-type')?.split(';')[0]||'';if(!RGBA||!self.ImageDecoder||!/^image\//.test(tur)||!await ImageDecoder.isTypeSupported(tur))return createImageBitmap(await r.blob());
 const ham=await r.arrayBuffer(),d=new ImageDecoder({data:ham,type:tur});try{const b=(await d.decode()).image;try{await piksel(b,0,0,2,2);return b}catch{b.close();RGBA=0;return createImageBitmap(new Blob([ham],{type:tur}))}}finally{d.close()}};
// Dikdörtgenin pikselleri doğrudan kopyalanır: drawImage kullanılsa tarayıcı koca sayfayı ayrıca önbelleğine alırdı. Kopya çift koordinattan başlar
const piksel=async(b,x,y,w,h)=>{const X=x&~1,Y=y&~1,W=Math.min(en(b)-X,w+(x-X)+1&~1),H=Math.min(boyu(b)-Y,h+(y-Y)+1&~1),v=new Uint8ClampedArray(W*H*4);await b.copyTo(v,{rect:{x:X,y:Y,width:W,height:H},format:'RGBA'});return{d:new ImageData(v,W,H),x:x-X,y:y-Y}};
const kare=b=>!!b.copyTo;
const en=b=>b.displayWidth||b.width,boyu=b=>b.displayHeight||b.height;
const indir=async u=>{const r=await fetch(u);if(!r.ok)throw Error(r.status);const s=kuy.then(()=>coz(r));kuy=s.catch(()=>{});return s};
// Açılmış en çok iki sayfa kalır; iş bitince onlar da kapanır
const sayfa=u=>{let p=ac.get(u);if(p)ac.delete(u);else{p=indir(u);p.catch(()=>ac.delete(u))}ac.set(u,p);while(ac.size>2)at(ac.keys().next().value);clearTimeout(bos);bos=setTimeout(()=>{for(const k of[...ac.keys()])at(k)},1200);return p};
const at=k=>{const p=ac.get(k);ac.delete(k);p.then(b=>setTimeout(()=>b.close(),300)).catch(()=>{})};
const birak=()=>{for(const k of[...ac.keys()])at(k)};
// Kapak renkleri önceden çıkarıldı (hepsi/renk.json, kapak başına 16 bit): kart, kapağı inmeden kendi rengini alır
let RK={};const renkler=j=>{for(const k in j){const s=atob(j[k]),a=new Uint16Array(s.length/2);for(let i=0;i<a.length;i++)a[i]=s.charCodeAt(i*2)|s.charCodeAt(i*2+1)<<8;RK[k]=a}};
const renk=k=>{const v=RK[k[0]]?.[+k.slice(1)];return v==null?undefined:'#'+[(v>>11)*255/31,(v>>5&63)*255/63,(v&31)*255/31].map(x=>Math.round(x).toString(16).padStart(2,'0')).join('')};
const bas=async(c,b,k,o)=>{const p=kare(b)?await piksel(b,o.x,o.y,o.w,o.h):0;if(c.dataset.kap!==k||!c.iste||c.dolu)return;c.width=o.w;c.height=o.h;const x=c.getContext('2d',{alpha:false});if(p)x.putImageData(p.d,-p.x,-p.y);else x.drawImage(b,o.x,o.y,o.w,o.h,0,0,o.w,o.h);c.dolu=1;if(!hareketsiz())c.animate([{opacity:0},{opacity:1}],260)};
const hareketsiz=()=>document.documentElement.classList.contains('still');
// Aynı sayfadaki kapaklar tek açılışta çizilir
const sira=new Map();let is=0;
// En çok üç sayfa aynı anda iner; sıra beklerken ekrandan çıkan kapaklar atlanır
const yur=async()=>{if(is>2)return;is++;await 0;while(sira.size){const[u,S]=sira.entries().next().value;sira.delete(u);if(![...S].some(c=>c.isConnected&&c.iste&&!c.dolu))continue;try{const b=await sayfa(u);for(const c of S)if(c.isConnected&&!c.dolu&&c.iste)await bas(c,b,c.dataset.kap,yer(c.dataset.kap))}catch{}}is--};
const ciz=c=>{c.iste=1;if(c.dolu)return;const u=yer(c.dataset.kap).url;sira.has(u)||sira.set(u,new Set());sira.get(u).add(c);yur()};
const sil=c=>{c.iste=0;if(c.dolu){c.width=c.height=1;c.dolu=0}};
const gorenler=new Map(),bakan=(kok,el)=>{let io=gorenler.get(kok);if(!io){io=new IntersectionObserver(es=>{for(const e of es){const c=e.target.querySelector('canvas');e.target.yakin=e.isIntersecting;if(c)e.isIntersecting?ciz(c):sil(c)}},{root:kok,rootMargin:'350px 0px'});io.g=new WeakSet;gorenler.set(kok,io)}
 for(const k of el.querySelectorAll('.card,.bz button,.onz button,.uyb em>span')){if(!io.g.has(k)){io.g.add(k);io.observe(k)}else if(k.yakin){const c=k.querySelector('canvas');c&&!c.dolu&&ciz(c)}}};
// Arka plan: sahne görseli, yoksa kapağın yumuşatılmış hâli, o da yoksa düz renk
const sahne=async k=>{if(k.startsWith('img/'))return indir(k);const c=document.createElement('canvas');c.width=96;c.height=54;const x=c.getContext('2d');
 if(k.startsWith('kap:')){const o=yer(k.slice(4)),t=document.createElement('canvas');t.width=o.w;t.height=o.h;t.iste=1;t.dataset.kap=k.slice(4);await bas(t,await sayfa(o.url),t.dataset.kap,o);x.drawImage(t,0,o.h*.03,o.w,o.h*.94,0,0,96,54);x.filter='blur(2px)';x.drawImage(c,0,0)}
 else{const g=x.createLinearGradient(20,0,96,54);g.addColorStop(0,'#1a181c');g.addColorStop(1,k.slice(5));x.fillStyle=g;x.fillRect(0,0,96,54)}
 return createImageBitmap(c)};
return{birak,kare,piksel,en,boyu,ciz,sil,bakan,sahne,renk,renkler,kopya(a,b){if(a?.dolu){b.width=a.width;b.height=a.height;b.getContext('2d',{alpha:false}).drawImage(a,0,0);b.dolu=1}else ciz(b)}}})();
