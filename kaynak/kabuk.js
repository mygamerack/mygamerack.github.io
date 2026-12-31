// Kabuk: afiş görünümünün hareketleri (yaylar, sıvı cam çubuk, sayfa kaydırma, kapak şeridi, ayrıntı paneli)
const Kabuk=is=>{
const $=i=>document.getElementById(i),az=()=>is.dur();
const SEK=['Tüm oyunlar','Yaklaşanlar','Takip','Kütüphanem'],ADR=['tum','yakinda','takip','kutuphane'],kis=(x,a,b)=>Math.max(a,Math.min(b,x)),kar=(a,b,t)=>a+(b-a)*t;
if(!Sivi)document.body.classList.add('duz');else Sivi.cv.addEventListener('webglcontextlost',()=>document.body.classList.add('duz'));
// Yay: bütün hareketler bunun üstünde; yarıda kesilince hızını korur
const yay=(x,k=170,c=22)=>({x,t:x,v:0,k,c});
const ile=(s,dt)=>{if(az()){s.x=s.t;s.v=0;return}for(let i=0;i<4;i++){const h=dt/4;s.v+=((s.t-s.x)*s.k-s.v*s.c)*h;s.x+=s.v*h}if(Math.abs(s.t-s.x)<1e-4&&Math.abs(s.v)<1e-3){s.x=s.t;s.v=0}};
// CSS tarafı için aynı yayın eğrisi
const EG=(()=>{const s=yay(0,190,17);s.t=1;const p=[];for(let i=0;i<=40;i++){p.push(s.x.toFixed(3));for(let j=0;j<4;j++){s.v+=((1-s.x)*s.k-s.v*s.c)*.0058;s.x+=s.v*.0058}}p[40]=1;const e=`linear(${p})`;return CSS.supports('transition-timing-function',e)?e:'cubic-bezier(.2,1.3,.3,1)'})();
document.documentElement.style.setProperty('--yay',EG);
const oynat=(e,k,o)=>az()?null:e.animate(k,{duration:900,easing:EG,fill:'backwards',...o});

const es=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* --- değişen yeri değiştir: aynı kalan kartlar ve çizilmiş kapaklar yerinde durur --- */
const morf=(a,b)=>{if(a.nodeName!==b.nodeName){a.replaceWith(b);return}if(a.nodeType!==1){if(a.data!==b.data)a.data=b.data;return}
 if(a.nodeName==='CANVAS'){if(a.dataset.kap!==b.dataset.kap)a.replaceWith(b);return}
 for(const x of[...a.attributes])if(!b.hasAttribute(x.name))a.removeAttribute(x.name);for(const x of b.attributes)if(a.getAttribute(x.name)!==x.value)a.setAttribute(x.name,x.value);
 cocuk(a,b);if(a.nodeName==='SELECT'&&a!==document.activeElement)a.value=b.value};
const cocuk=(a,b)=>{const kim=new Map();for(const x of a.children)if(x.id)kim.set(x.id,x);let p=a.firstChild;
 for(const n of[...b.childNodes]){const m=n.id?kim.get(n.id):p&&!p.id&&p.nodeName===n.nodeName?p:null;if(m){if(m===p)p=p.nextSibling;else a.insertBefore(m,p);morf(m,n)}else a.insertBefore(n,p)}
 while(p){const s=p.nextSibling;p.remove();p=s}};
const yaz=(el,h)=>{const t=document.createElement(el.nodeName);t.innerHTML=h;cocuk(el,t)};
// Süzülünce kartlar yeni yerlerine yaylanır
const akit=(kok,f)=>{const al=()=>[...kok.querySelectorAll('.card')].slice(0,60),o=new Map();if(!az())for(const a of al()){const r=a.getBoundingClientRect();if(r.bottom>-300&&r.top<innerHeight+300)o.set(a.id,r)}f();if(az()||!o.size)return;let y=0;
 const yn=al().map(a=>[a,a.getBoundingClientRect()]);for(const[a,q]of yn){if(q.top>innerHeight+150||q.bottom<-150)continue;const e=o.get(a.id);if(!e)oynat(a,[{transform:'translate3d(0,60px,0) scale(.6) rotate(-6deg)',opacity:0},{transform:'none',opacity:1}],{delay:Math.min(y++,12)*30});else if(e.left!==q.left||e.top!==q.top)oynat(a,[{transform:`translate3d(${e.left-q.left}px,${e.top-q.top}px,0)`},{transform:'none'}],{duration:1000})}};
const renk=yay(0),C=[.79,.64,.29],Ch=[...C];let el=0;
/* --- sıvı cam çubuk --- */
const cub=$('cubuk'),taban=$('taban'),mer=$('mercek');
taban.innerHTML=SEK.map((s,i)=>`<button data-i="${i}">${s}<sup hidden></sup></button>`).join('');$('yazi').innerHTML=mer.innerHTML=SEK.map(s=>`<span>${s}<sup hidden></sup></span>`).join('');
const TB=[...taban.children],ML=[...mer.children],YL=[...$('yazi').children];
let R={x:0,y:0,w:0,h:0},T=[],AR=[0,0,0,0],alt=0;
const mx=yay(0,210,21),mw=yay(80,260,24),bz=yay(0,46,5.5),bas=yay(0,320,20),esn=yay(0,330,11);let sur=null,aktif=0,poz=0;
const olc=()=>{const r=cub.getBoundingClientRect();R={x:r.left,y:r.top,w:r.width,h:r.height};T=TB.map(b=>({x:b.offsetLeft+b.offsetWidth/2,w:b.offsetWidth,m:b.offsetWidth-2*parseFloat(getComputedStyle(b).paddingLeft)}));const a=$('ara').getBoundingClientRect();AR=[a.left+a.width/2,a.top+a.height/2,a.width/2,a.height/2];alt=Math.max(r.bottom,a.bottom);document.documentElement.style.setProperty('--ust',alt+'px');
 if(!sur){mx.t=mx.x=T[aktif].x;mx.v=0;mw.t=mw.x=T[aktif].w}olcu();KD.forEach(k=>k.dolc())};
const pozu=x=>{if(x<=T[0].x)return(x-T[0].x)/T[0].w;for(let i=0;i<3;i++)if(x<=T[i+1].x)return i+(x-T[i].x)/(T[i+1].x-T[i].x);return 3+(x-T[3].x)/T[3].w};
const xi=p=>{const i=kis(Math.floor(p),0,2);return kar(T[i].x,T[i+1].x,p-i)};
const git=(i,h)=>{aktif=kis(i,0,3);mx.t=T[aktif].x;mw.t=T[aktif].w;if(h!==undefined)mx.v=h;TB.forEach((b,n)=>n===aktif?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));[...document.querySelectorAll('.s')].forEach((s,n)=>s.inert=n!==aktif);
 const a='#'+ADR[aktif];if(location.hash!==a&&(location.hash||aktif))history.replaceState(null,'',a);is.sayfa(aktif);bagla(aktif);gelis(aktif)};
cub.addEventListener('pointerdown',e=>{if(e.button)return;cub.setPointerCapture(e.pointerId);sur={x0:e.clientX,x:e.clientX,t:e.timeStamp,v:0,o:0,uz:Math.abs(e.clientX-R.x-mx.x)<mw.x/2?mx.x-(e.clientX-R.x):0};bas.t=1});
cub.addEventListener('pointermove',e=>{if(!sur)return;const d=e.timeStamp-sur.t;if(d>0){sur.v=kar(sur.v,(e.clientX-sur.x)/d*1000,.5);sur.x=e.clientX;sur.t=e.timeStamp}if(Math.abs(e.clientX-sur.x0)>6)sur.o=1;
 if(sur.o){let x=e.clientX-R.x+sur.uz,a=T[0].x,b=T[3].x;if(x<a)x=a-(a-x)*.25;if(x>b)x=b+(x-b)*.25;mx.t=x;const p=kis(pozu(x),0,3),i=Math.min(2,p|0);mw.t=kar(T[i].w,T[i+1].w,p-i)}});
const birak=e=>{if(!sur)return;const s=sur;sur=null;bas.t=0;if(!s.o){const x=e.clientX-R.x;git(T.reduce((m,t,i)=>Math.abs(t.x-x)<Math.abs(T[m].x-x)?i:m,0));return}git(Math.round(pozu(mx.t+(e.timeStamp-s.t<80?s.v*.14:0))))};
cub.addEventListener('pointerup',birak);cub.addEventListener('pointercancel',birak);
taban.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!e.detail)git(+b.dataset.i)}); // klavye
taban.addEventListener('keydown',e=>{const y={ArrowRight:1,ArrowLeft:-1}[e.key];if(y){e.preventDefault();e.stopPropagation();git(aktif+y);TB[aktif].focus()}});

/* --- sayfalar: merceği izler, parmakla da kayar --- */
const SY=[...document.querySelectorAll('.s')];let kay=null;
$('sayfalar').addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||e.target.closest('#kadran,#kadran1,.cb,.yatay,input,select,textarea'))return;kay={x:e.clientX,y:e.clientY,b:aktif,o:0,t:e.timeStamp,lx:e.clientX,v:0,id:e.pointerId}});
addEventListener('pointermove',e=>{if(!kay||e.pointerId!==kay.id)return;const dx=e.clientX-kay.x,dy=e.clientY-kay.y;if(!kay.o){if(Math.abs(dy)>10){kay=null;return}if(Math.abs(dx)<10)return;kay.o=1;sur={o:1,x:0}}
 const d=e.timeStamp-kay.t;if(d>0){kay.v=kar(kay.v,(e.clientX-kay.lx)/d*1000,.5);kay.t=e.timeStamp;kay.lx=e.clientX}
 let p=kay.b-dx/innerWidth;p=p<0?p*.3:p>3?3+(p-3)*.3:p;mx.t=xi(p);mx.x=mx.t;mx.v=0;const i=kis(p|0,0,2);mw.t=kar(T[i].w,T[i+1].w,kis(p-i,0,1))});
const kbit=e=>{if(!kay||e.pointerId!==kay.id)return;const k=kay;kay=null;if(!k.o)return;sur=null;const p=k.b-(e.clientX-k.x)/innerWidth-k.v/innerWidth*.16;git(kis(Math.round(p),k.b-1,k.b+1),-k.v/innerWidth*(T[1].x-T[0].x))};
addEventListener('pointerup',kbit);addEventListener('pointercancel',kbit);
const gelis=i=>{if(i===el)return;const y=i>el?1:-1;el=i;const s=SY[i];if(Math.abs(i-poz)<.6)return;
 [...s.querySelectorAll('h2,.orn,#oz,.cb,.tur,.buyuk,article')].slice(0,innerWidth<800?6:14).forEach((e,n)=>oynat(e,[{transform:`translate3d(${y*(90+n*26)}px,0,0) rotate(${y*2}deg) scale(.94)`},{transform:'none'}],{duration:1000,delay:n*28}));
 if(i===3){s.querySelectorAll('#cb i').forEach((b,n)=>oynat(b,[{transform:'scaleX(0)'},{transform:b.style.transform}],{duration:1300,delay:150+n*70}));const e=$('saat');if(e&&!az()){const n=+e.dataset.n,yz=x=>x.toLocaleString('tr',{maximumFractionDigits:1}),t0=performance.now(),f=t=>{if(!e.isConnected)return;const k=kis((t-t0)/1100,0,1);e.textContent=yz(k<1?Math.round(n*(1-(1-k)**4)):+e.dataset.n);k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}}};

/* --- kadran: sonsuz dönen kapaklar; Tüm oyunlar (0) ve Yaklaşanlar (1) sahnelerinin her birinde ayrı bir tane var --- */
let KW=300,KS=.6,KB=0,KP0=0,sonDar=0,SA=0; // SA: arka planı veren sahne
// Geniş ekranda sıra sol ve sağ sayfa boşluğuna tam oturur: araya sığan kapak sayısı bulunur, boy ona göre ayarlanır
const olcu=()=>{const w=innerWidth,dar=w<800,ke=Math.max(w*.04,20),W=w-2*ke;KS=dar?.56:.6;KP0=dar?0:ke;KW=dar?Math.min(250,w*.62):kis(w*.21,240,330);if(!dar){const n=Math.max(1,Math.round((W-KW)/(KW*KS+14)));KW=(W-n*14)/(1+n*KS)}KB=dar?w/2:ke+KW/2;sonDar=dar};
const Kadran=no=>{const id=s=>$(s+(no||''));let bn=[0,0],sonD=NaN;
const kd=id('kadran'),HL=document.createElement('div');HL.className='hale';kd.append(HL);
let DL=[],KP=[],N=0,sec=-1,kl=new Float32Array(0);
const dn=yay(0,120,19);let ds=null,KO=3,dokun=0;
const dolc=()=>{KO=sonDar?N/2:Math.min(3,N/2);kd.style.height=KW*215/460+20+'px';[HL,...KP].forEach(k=>{k.style.width=KW+'px'});yer()},yer=()=>{const r=id('raf');if(r.offsetHeight)bn=[r.offsetTop,r.offsetHeight]};
// Şeridi kurar; seçili oyun listede kalıyorsa seçim bozulmaz
const kur=l=>{const im=l.map(g=>g.id+g.kap).join();if(im===kd.im)return;kd.im=im;const es=DL[sec]?.id;KP.forEach(k=>k.remove());DL=l;N=l.length;kl=new Float32Array(N);
 KP=l.map((g,i)=>{const b=document.createElement('div');b.className='kk';b.id=`kk${no||''}_${i}`;b.style.setProperty('--c',g.c);b.setAttribute('role','option');b.setAttribute('aria-label',g.n);b.innerHTML=g.kap;b.hidden=true;kd.append(b);return b});
 const y=Math.max(0,l.findIndex(g=>g.id===es)),ayni=es===l[y]?.id;sec=-1;dn.x=dn.t=y;dn.v=0;dolc();sonD=NaN;if(N)secim(y,1,ayni);uyan()};
const mod=(a,n)=>((a%n)+n)%n,fark=i=>mod(i-dn.x+KO,N)-KO;
const kx=d=>{const a=Math.abs(d),k=KW*KS,g=14;return Math.sign(d)*(a<1?a*(KW/2+g+k/2):KW/2+g+k/2+(a-1)*(k+g))};
const don=(t,h)=>{dn.t=t;if(h!==undefined)dn.v=h;secim(mod(Math.round(t),N))};
const bul=i=>{const d=mod(i-Math.round(dn.t)+N/2,N)-N/2;don(Math.round(dn.t)+d)};
kd.addEventListener('pointerdown',e=>{if(e.button)return;kd.setPointerCapture(e.pointerId);acsin=0;ds={x0:e.clientX,x:e.clientX,b:dn.x,t:e.timeStamp,v:0,o:0};dn.t=dn.x;dn.v=0;dokun=1});
kd.addEventListener('pointermove',e=>{if(!ds)return;const d=e.timeStamp-ds.t,b=KW*KS+14;if(d>0){ds.v=kar(ds.v,-(e.clientX-ds.x)/d*1000/b,.5);ds.x=e.clientX;ds.t=e.timeStamp}if(Math.abs(e.clientX-ds.x0)>6)ds.o=1;if(ds.o)dn.t=ds.b-(e.clientX-ds.x0)/b});
const dbit=e=>{if(!ds)return;const s=ds;ds=null;if(e.type==='pointercancel'||s.o){const v=e.timeStamp-s.t<80?s.v:0;don(Math.round(dn.x+v*.26),v);return}
 const x=e.clientX,i=KP.findIndex((k,n)=>{const d=fark(n),c=KB+kx(d),w=KW*(Math.abs(d)<.5?1:KS)/2;return x>c-w&&x<c+w});if(i<0){dn.t=Math.round(dn.x);return}if(i===sec)acsin=1;else bul(i)};
let acsin=0;kd.addEventListener('click',()=>{if(acsin){acsin=0;is.ac(DL[sec].id,KP[sec].firstElementChild)}});
kd.addEventListener('pointerup',dbit);kd.addEventListener('pointercancel',dbit);
let tek=0;kd.addEventListener('wheel',e=>{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:0;if(!d)return;e.preventDefault();dokun=1;tek+=d;if(Math.abs(tek)>60){don(Math.round(dn.t)+Math.sign(tek));tek=0}},{passive:false});
const tus=e=>{if(!N||SY[no].scrollTop>innerHeight*.7)return;if(e.key==='ArrowRight'){dokun=1;don(Math.round(dn.t)+1)}if(e.key==='ArrowLeft'){dokun=1;don(Math.round(dn.t)-1)}if(e.key==='Enter'&&e.target===kd&&N)is.ac(DL[sec].id,KP[sec].firstElementChild)};
const harf=s=>s.split(' ').map(w=>`<span class="w">${[...w].map(c=>`<i>${es(c)}</i>`).join('')}</span>`).join(' ');
const ey=()=>{const g=DL[sec];if(g)yaz(id('dug'),is.dugme(g.id,no))};
// Arka planı ve sayfanın rengini bu sahnenin seçili oyununa geçirir; geçiş (x,y) noktasından yayılır
const boya=(ilk,ayni,x,y)=>{if(!N||sec<0)return;const i=sec,g=DL[i],rk=KP[i].style.getPropertyValue('--c').trim()||g.c,n=parseInt(rk.slice(1),16);[n>>16,n>>8&255,n&255].forEach((x,k)=>Ch[k]=x/255);document.documentElement.style.setProperty('--c',rk);
 if(!Sivi||document.body.classList.contains('duz')){if(g.h.startsWith('img/')){$('yedek').src=g.h;$('yedek').style.objectPosition=odak(g.h).map(x=>x*100+'%').join(' ')}else $('yedek').removeAttribute('src')}
 if(Sivi&&!ayni)Sivi.goster(g.h,ilk?innerWidth/2:x,y,ilk||az()).then(f=>{f(()=>sec===i&&SA===no);uyan()}).catch(()=>{})};
const secim=(i,ilk,ayni)=>{if(i===sec||!N)return;sec=i;const g=DL[i],r=KP[i].getBoundingClientRect();if(SA===no)boya(ilk,ayni,kis(r.left+r.width/2,0,innerWidth),r.top+r.height/2);
 KP.forEach((x,m)=>x.setAttribute('aria-selected',m===i));kd.setAttribute('aria-activedescendant',KP[i].id);if(ayni){ey();return}
 const b=id('baslik'),eh=b.querySelector('h1:not(.git)');b.querySelectorAll('.git').forEach(x=>x.remove());
 if(eh&&!az()){eh.className='git';eh.setAttribute('aria-hidden','true');eh.querySelectorAll('i').forEach((h,m)=>h.animate([{transform:'none',opacity:1},{transform:`translate3d(${-14-m*2}px,-90%,0) rotate(-14deg) scale(.7)`,opacity:0}],{duration:330,delay:m*9,easing:'cubic-bezier(.6,0,.9,.4)',fill:'forwards'}));setTimeout(()=>eh.remove(),700)}else eh?.remove();
 const h=document.createElement('h1');h.setAttribute('aria-label',g.n);h.innerHTML=harf(g.n);b.append(h);const wt=document.createElement('span');wt.className='when';wt.textContent=g.ust;b.querySelector('.when')?.remove();b.prepend(wt);oynat(wt,[{transform:'translate3d(-60px,0,0)',opacity:0},{transform:'none',opacity:1}],{delay:60});h.querySelectorAll('i').forEach((x,m)=>oynat(x,[{transform:'translate3d(30px,120%,0) rotate(24deg) scale(.5)',opacity:0},{opacity:1,offset:.25},{transform:'none',opacity:1}],{duration:1050,delay:ilk?m*24:90+m*20}));
 id('kunye').innerHTML=is.kunye(g.id);[...id('kunye').children].forEach((x,m)=>oynat(x,[{transform:'translate3d(50px,0,0)',opacity:0},{transform:'none',opacity:1}],{delay:160+m*70}));ey();yer();bz.v+=ilk?0:95};
const adim=dt=>{if(ds?.o){dn.v=kar(dn.v,(dn.t-dn.x)/dt,.4);dn.x=az()?dn.t:kar(dn.x,dn.t,1-Math.exp(-dt*38))}else ile(dn,dt)};
const ciz=dt=>{let kh=0;for(let i=0;i<N;i++){const h=i===hov.i&&hov.no===no&&!az()?1:0;if(kl[i]!==h){kl[i]+=(h-kl[i])*(1-Math.exp(-dt*11));if(Math.abs(h-kl[i])<.004)kl[i]=h;kh=1}}
 if(N&&Math.abs(poz-no)<1&&(dn.v||dn.x!==dn.t||ds||sonD!==dn.x||kh||pa.hidden===false)){const sk=kis(dn.v*-1.5,-13,13);
  KP.forEach((k,i)=>{const d=fark(i),a=Math.abs(d),m=1-Math.min(a,1),x=KB+kx(d)-KW/2,gz=x>innerWidth+260||x<-KW-260;if(k.hidden!==gz){k.hidden=gz;const c=!gz&&k.querySelector('canvas');c&&Kapak.ciz(c)}if(gz){if(a>innerWidth/(KW*KS)+5){const c=k.querySelector('canvas');c?.dolu&&Kapak.sil(c)}return}const z=kar(KS,1,m*m*(3-2*m));
   const L=kl[i],tr=`translate3d(${x}px,${-L*(10-m*5)}px,0) skewX(${sk}deg) scale(${z*(1+L*.05)*(1+Math.min(.05,Math.abs(dn.v)*.004))},${z*(1+L*.05)*(1-Math.min(.07,Math.abs(dn.v)*.006))})`,gb=0;k.style.transform=tr;const yg=KW*z/2,ox=x+KW/2,ds2=KP0?kis(1-Math.max(KP0-ox+yg,ox+yg-innerWidth+KP0)/(KP0*.8),0,1):1;k.style.opacity=Math.max(L,kar(.62,1,m))*ds2;k.style.pointerEvents=ds2<.1?'none':'';if(a<=.5){HL.style.transform=tr;HL.style.opacity=m}});
  sonD=dn.x}
 return kh};
return{kd,dn,kur,dolc,yer,boya,ey,bul,tus,adim,ciz,ayar(){sonD=NaN},dur(){dokun=1},hedef:e=>KP.findIndex(k=>k.contains(e.target)),don1(){if(N>1&&!dokun&&SY[no].scrollTop<80){don(Math.round(dn.t)+1);uyan()}},get ds(){return ds},get N(){return N},get bn(){return bn},get secili(){return DL[sec]?.id}}};
const KD=[Kadran(0),Kadran(1)];
const bagla=(i,ilk)=>{if(i>1||i===SA)return;SA=i;KD[i].yer();KD[i].boya(ilk,0,R.x+T[i].x,R.y+R.h/2);uyan()};
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;if(e.key==='Escape'){kapa();return}if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||aktif>1||pn.t)return;KD[aktif].tus(e)});

/* --- damla: eklenen oyun sekmesine akar --- */
let dam=null;const uc=$('ucan');
const damla=(r,i,kay,c)=>{if(az()){return}uc.style.background=c;const x=uc.getContext('2d');x.clearRect(0,0,136,136);if(kay?.dolu){const h=kay.height,w=Math.min(kay.width,h);x.drawImage(kay,(kay.width-w)/2,0,w,h,0,0,136,136)}uc.hidden=false;dam={t:0,i,x0:r.left+r.width/2,y0:r.top+r.height/2};uyan()};

/* --- ayrıntı paneli: kapak yerinden kopup gelir, aşağı çekince döner --- */
const pn=yay(0,150,20),pa=$('panel'),kap=$('kap');let pk=null,ph=600,on=null,kyn=null;
// Zemin: sahne görseli odağından oturtulur; yoksa kapağın 96×54'lük yumuşak hâli büyütülür (bellekte 20 KB)
const kay2=$('kay'),ark=$('ark'),tekSut=()=>innerWidth<=720;let zk='';
const otur=()=>{const m=ark.querySelector('img');if(!m?.naturalWidth)return;const W=ark.offsetWidth,H=m.offsetHeight,o=m.naturalWidth/m.naturalHeight,s=Math.max(W/o,H),w=s*o,[x,y]=odak(m.getAttribute('src')),yz=(f,b,k,h)=>b-k<1?50:kis((f*b-h)/(b-k)*100,0,100);m.style.objectPosition=`${yz(x,w,W,W*(tekSut()?.5:.3))}% ${yz(y,s,H,H*.4)}%`};
const zemin=async g=>{if(zk===g.h)return;const k=zk=g.h;if(k.startsWith('img/')){const m=new Image;m.alt='';m.decoding='async';m.src=k;try{await m.decode()}catch{}if(zk!==k)return;ark.replaceChildren(m);otur();oynat(m,[{opacity:0,transform:'scale(1.08)'},{opacity:1,transform:'none'}],{duration:900});return}
 ark.replaceChildren();try{const b=await Kapak.sahne(k);if(zk!==k){b.close();return}const c=document.createElement('canvas');c.width=96;c.height=54;const x=c.getContext('2d');x.filter='blur(3px)';x.drawImage(b,-5,-3,106,60);b.close();ark.replaceChildren(c);oynat(c,[{opacity:0},{opacity:1}],{duration:700})}catch{}};
// Telefonda sekmeler tepeye yapışınca kapat düğmesine yer açar
const yapis=()=>{const v=tekSut()&&$('cp').getBoundingClientRect().top-pa.getBoundingClientRect().top<62;if($('cp').classList.toggle('yap',v)!==yapis.v){yapis.v=v;Cam.kutu($('sek'))}};
kay2.addEventListener('scroll',yapis,{passive:true});addEventListener('resize',()=>{if(!pa.hidden){ph=pa.offsetHeight;otur();yapis()}});
const ac=(g,h,el)=>{const acikti=pn.t;if(kyn)kyn.style.opacity='';kyn=el&&el.isConnected?el:null;pa.style.setProperty('--c',g.c);$('kim').innerHTML=h.sol;$('pic').innerHTML=h.sag;zemin(g);
 kap.innerHTML=`<div class="uc1">${g.kap}${g.h.startsWith('img/')&&!g.kod?`<img src="${g.h}" alt="" decoding="async" style="opacity:0;transition:opacity .5s .5s" onload="this.style.opacity=1">`:''}</div>`;const c=kap.querySelector('canvas');if(c){c.iste=1;Kapak.kopya(kyn,c)}
 pa.hidden=$('perde').hidden=false;kay2.scrollTop=0;yapis();ph=pa.offsetHeight;pn.t=1;KD.forEach(k=>k.dur());if(!acikti){on=document.activeElement;$('ust').inert=$('sayfalar').inert=true}$('kapat').focus({preventScroll:true});Kapak.bakan(pa,$('pic'));
 [...$('kim').children,$('cp'),...$('pic').querySelectorAll('section:not([hidden])>*')].slice(0,12).forEach((x,n)=>oynat(x,[{transform:`translate3d(0,${70+n*22}px,0)`,opacity:0},{transform:'none',opacity:1}],{delay:90+n*45,duration:1000}));uyan()};
const kapa=h=>{if(!pn.t)return;pn.t=0;if(typeof h==='number')pn.v=h;$('ust').inert=$('sayfalar').inert=false;if(on?.isConnected)on.focus({preventScroll:true});is.kapandi();uyan()};
$('kapat').onclick=()=>kapa();$('perde').onclick=()=>kapa();
pa.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=[...pa.querySelectorAll('button:not(:disabled),a,input,select,textarea')].filter(x=>x.offsetWidth),i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}});
$('tut').addEventListener('pointerdown',e=>{$('tut').setPointerCapture(e.pointerId);pk={y:e.clientY,ly:e.clientY,t:e.timeStamp,v:0}});
// Parmakla: içerik en üstteyken aşağı çekmek de profili kapatır
let ck=null;pa.addEventListener('touchstart',e=>{const t=e.touches[0],h=e.target;ck=e.touches.length>1||h.closest('#tut,.cb,input,textarea,select')||kay2.scrollTop>0||!tekSut()&&h.closest('#cp')?null:{x:t.clientX,y:t.clientY}},{passive:true});
pa.addEventListener('touchmove',e=>{if(!ck)return;const t=e.touches[0],y=t.clientY-ck.y;if(!pk){if(Math.hypot(y,t.clientX-ck.x)<8)return;if(y<=Math.abs(t.clientX-ck.x)||e.touches.length>1){ck=null;return}pk={y:t.clientY,ly:t.clientY,t:e.timeStamp,v:0}}e.preventDefault();cek({clientY:t.clientY,timeStamp:e.timeStamp});uyan()},{passive:false});
for(const n of['touchend','touchcancel'])pa.addEventListener(n,()=>{if(ck){ck=null;pbit();uyan()}});
const cek=e=>{if(!pk)return;const d=e.timeStamp-pk.t;if(d>0){pk.v=kar(pk.v,(e.clientY-pk.ly)/d*1000,.5);pk.ly=e.clientY;pk.t=e.timeStamp}const y=e.clientY-pk.y;pn.x=1-Math.max(0,y)/ph;pn.v=0};$('tut').addEventListener('pointermove',cek);
const pbit=e=>{if(!pk)return;const k=pk;pk=null;const v=-k.v/ph;if(pn.x+v*.2<.72)kapa(v);else pn.v=v};
$('tut').addEventListener('pointerup',pbit);$('tut').addEventListener('pointercancel',pbit);

/* --- işaretçi: görseli bükmez, ışık ve derinlik verir --- */
const ix=yay(innerWidth/2,60,15),iy=yay(innerHeight/2,60,15),ig=yay(0,40,12);let hov={no:0,i:-1};
const isik=e=>{const h=e.pointerType==='mouse'||e.pressure>0;if(ig.x<.02){ix.x=e.clientX;iy.x=e.clientY;ix.v=iy.v=0}ix.t=e.clientX;iy.t=e.clientY;ig.t=h?1:0;
 const no=aktif===1?1:0;hov={no,i:e.pointerType==='mouse'&&!KD[no].ds?KD[no].hedef(e):-1}};
addEventListener('pointermove',isik,{passive:true});addEventListener('pointerdown',isik,{passive:true});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerType!=='mouse')ig.t=0});document.documentElement.addEventListener('pointerleave',()=>{ig.t=0;hov={no:0,i:-1};uyan()});

/* --- tek döngü --- */
const V=self.V={is:[]};let sky=0,faz=0;let son=0,vw=yay(0,120,20);
// Hiçbir şey kımıldamıyorsa döngü uyur; ilk dokunuşta uyanır
let calis=0,bosk=0;const YY=[bz,mx,mw,bas,esn,KD[0].dn,KD[1].dn,pn,ix,iy,ig];
const uyan=()=>{bosk=0;if(!calis&&!document.hidden){calis=1;son=0;requestAnimationFrame(dongu)}};
const dongu=t=>{if(document.hidden){calis=0;return}const w0=performance.now();const dt=son?Math.min(.034,(t-son)/1000):.016;son=t;ile(ix,dt);ile(iy,dt);ile(ig,dt);
 ile(mx,dt);ile(mw,dt);ile(bas,dt);ile(esn,dt);KD[0].adim(dt);KD[1].adim(dt);if(!pk)ile(pn,dt);
 for(let k=0;k<3;k++)C[k]+=(Ch[k]-C[k])*(az()?1:1-Math.exp(-dt*4));
 poz=pozu(mx.x);
 // mercek: hızla uzar, basınca şişer ama çubuğun dışına çıkmaz; kenara dayanınca duvara yaslanıp ezilir
 const hz=Math.abs(mx.v),uz=Math.min(46,hz*.045),bh=R.h+esn.x*9,bw=R.w+esn.x*14-bas.x*3,ic=(R.w-bw)/2+4,gn=Math.min(mw.x+uz+bas.x*16,R.w-ic*2),yas=Math.max(0,ic+gn/2-mx.x,mx.x+gn/2-R.w+ic),lw=gn-Math.min(gn*.16,yas*.3),lh=Math.min(R.h-8-uz*.16+bas.x*18+esn.x*3,bh-5);
 const lx=kis(mx.x,ic+lw/2,R.w-ic-lw/2),L=lx-lw/2,tp=(R.h-lh)/2;mer.style.clipPath=`inset(${tp}px ${R.w-L-lw}px ${tp}px ${L}px round ${lh/2}px)`;
 {const q=lh/2,a=L+q,b=L+lw-q,e=tp+lh;$('yazi').style.clipPath=`path(evenodd,"M-40 -40H${R.w+40}V${R.h+40}H-40ZM${a} ${tp}H${b}A${q} ${q} 0 0 1 ${b} ${e}H${a}A${q} ${q} 0 0 1 ${a} ${tp}Z")`}
 ML.forEach((m,i)=>{const d=kis(1-Math.abs(T[i].x-lx)/(T[i].w*.8),0,1);m.style.transform=`translateX(${(lx-T[i].x)*d*Math.min(1,yas/6)}px) scale(${Math.min(1+d*(.05+bas.x*.17),Math.max(1,(lw-14)/T[i].m))})`});
 if(document.body.classList.contains('duz')){cub.style.setProperty('--lx',L+'px');cub.style.setProperty('--lw',lw+'px')}
 // sayfalar
 SY.forEach((s,i)=>{const d=i-poz,a=Math.abs(d);if(a>=1){if(!s.hidden)s.hidden=true;return}if(s.hidden){s.hidden=false;is.sayfa(i);if(i<2){KD[i].yer();KD[i].ayar()}Cam.olc()}s.style.willChange=a?'transform':'';s.style.transform=`translate3d(${d*104}%,0,0) scale(${(1-a*.1)*(1-pn.x*.05)}) rotate(${d*-2.4}deg)`;s.style.opacity=1-a*a*.6});
 // kadran
 const kh=KD[0].ciz(dt)|KD[1].ciz(dt);
 // panel ve uçan kapak
 if(!pa.hidden){const yol=Math.max(0,1-pn.x)*ph;pa.style.transform=yol?`translate3d(0,${yol}px,0)`:'none';ark.style.borderRadius=`${Math.min(38,yol*.4)}px ${Math.min(38,yol*.4)}px 0 0`;pa.classList.toggle('ucus',(pn.x!==1||!!pn.v)&&kay2.scrollTop<1);$('perde').style.opacity=kis(pn.x,0,1);if(kyn)kyn.style.opacity=0;
  const h=kap.getBoundingClientRect(),kr=kyn?.isConnected?kyn.getBoundingClientRect():null,a=kr&&kr.width?{x:kr.left,y:kr.top,w:kr.width}:{x:h.left,y:h.top,w:h.width},p=kis(pn.x,0,1.1),im=kap.firstChild;if(im){const uk=kr?1:0,x=kar(a.x,h.left,p),y=kar(a.y,h.top,p)-uk*Math.sin(kis(p,0,1)*Math.PI)*50,w=kar(a.w,h.width,p);im.style.transform=`translate3d(${x-h.left}px,${y-h.top}px,0) scale(${w/h.width}) rotate(${uk*Math.sin(kis(p,0,1)*Math.PI)*-5}deg)`}
  if(!pn.t&&pn.x<.004&&!pk){pn.x=0;pn.v=0;pa.hidden=$('perde').hidden=true;KD.forEach(k=>k.ayar());if(kyn)kyn.style.opacity='';kyn=null;kap.innerHTML=$('kim').innerHTML=$('pic').innerHTML='';ark.replaceChildren();zk=''}}
 // Profil ekranı bütünüyle örterken arkadaki sıvı çizilmez
 const ortulu=pn.t===1&&pn.x===1&&!pn.v&&!pk&&!pa.hidden;
 // damla
 let DM=[-999,-999,0,0];if(dam){dam.t+=dt/.95;const q=kis(dam.t,0,1),e=q*q*(3-2*q),X=R.x+T[dam.i].x,Yy=R.y+R.h/2,x=kar(dam.x0,X,e)+Math.sin(q*Math.PI)*-70,y=kar(dam.y0,Yy,q*q*.7+q*.3),r=kar(34,15,q);DM=[x,y,r+7,0];uc.style.transform=`translate3d(${x-34}px,${y-34}px,0) scale(${r/34*(q<.15?q/.15:1)}) rotate(${q*-200}deg)`;uc.style.opacity=q>.9?(1-q)*10:1;
  if(q>=1){const i=dam.i;dam=null;uyan();uc.hidden=true;esn.v=16;oynat(ML[i],[{transform:'scale(1.25,.8)'},{transform:'none'}])}}
 // bant: şerit savruldukça ve sayfa kaydıkça çalkalanır; başka bölüme geçince aşağı akar
 const k0=SY[0].scrollTop,k1=SY[1].scrollTop,p1=kis(poz,0,1),p2=kis(poz-1,0,1),ky=kar(k0,k1,Math.round(p1)),hk=(KD[0].dn.v+KD[1].dn.v)*1.1+(poz===p1&&p1%1===0?ky-sky:0)*.35;sky=ky;ile(bz,dt);if(!az())bz.v+=hk*dt*60*.55;const am=az()?0:Math.min(13,Math.abs(bz.x)*.55+Math.abs(bz.v)*.045);faz+=dt*(2+am*.55);
 const sk0=1-pn.x*.05,oy=innerHeight/2,b0=KD[0].bn,b1=KD[1].N?KD[1].bn:b0,bt=oy+(kar(b0[0]-k0,b1[0]-k1,p1)-oy)*sk0+p2*(innerHeight*1.15),bh2=kar(b0[1],b1[1],p1)*sk0;
 vw.x=Math.max(p2,kar(kis(k0/(innerHeight*.75),0,1),kis(k1/(innerHeight*.75),0,1),p1));
 if(Sivi&&!ortulu&&(KD[0].N||KD[1].N)&&!document.body.classList.contains('duz'))Sivi.ciz(az()?0:t/1000%600,dt,{q:[bt,bt+bh2,am,faz],s:SY[kis(Math.round(poz),0,3)].scrollTop,is:az()?[0,0,0]:[ix.x,iy.x,ig.x],v:vw.x,k:kis(pn.x,0,1),c:C,bas:bas.x,bar:V.bar=[R.x+R.w/2,R.y+R.h/2,bw/2,bh/2],len:V.len=[R.x+lx,R.y+R.h/2,lw/2,lh/2],ara:AR,dam:DM,h:kar(b0[0],b1[0],Math.round(p1))});V.is.push(performance.now()-w0);V.is.length>200&&V.is.shift();V.n=(V.n||0)+1;
 const hr=sur||KD[0].ds||KD[1].ds||pk||kay||dam||kh||(Sivi&&Sivi.canli&&!ortulu&&(poz<2||pn.x))||YY.some(s=>s.v||s.x!==s.t)||C.some((x,k)=>Math.abs(x-Ch[k])>.002);
 if(hr)bosk=0;if(!hr&&++bosk>3)calis=0;else requestAnimationFrame(dongu)};
for(const n of['pointerdown','pointermove','pointerup','keydown','click','input','resize','hashchange','wheel','focusin'])addEventListener(n,uyan,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){Sivi?.uyku();Kapak.birak()}else{Sivi?.uyan();uyan()}});
addEventListener('resize',()=>{olc();KD.forEach(k=>k.ayar())});SY.forEach(s=>s.addEventListener('scroll',()=>uyan(),{passive:true}));

return{yaz,akit,kur:(i,l)=>KD[i].kur(l),ac,kapa,damla,ey(){KD.forEach(k=>k.ey())},uyan,olc,git,SY,bul:i=>KD[SA].bul(i),get acik(){return!!pn.t},get aktif(){return aktif},get secili(){return KD[SA].secili},get poz(){return poz},
 rozet(a){a.forEach(([i,n])=>[TB[i],ML[i],YL[i]].forEach(e=>{const s=e.querySelector('sup');s.hidden=!n;s.textContent=n}));olc();uyan()},dalga(v){bz.v+=v;uyan()},
 basla(){const i=Math.max(0,ADR.indexOf(location.hash.slice(1)));olc();git(i);mx.x=mx.t;mw.x=mw.t;KD.forEach(k=>k.ayar());document.fonts?.ready.then(()=>{olc();uyan()});uyan();
  addEventListener('hashchange',()=>{const i=ADR.indexOf(location.hash.slice(1));if(i>=0&&i!==aktif){git(i);uyan()}});
  setInterval(()=>{if(aktif<2&&!pn.t&&!document.hidden&&!az()&&!document.querySelector(`dialog[open],#s${aktif} :focus-visible`))KD[aktif].don1()},7000)}}};
