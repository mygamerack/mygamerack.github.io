{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
// Kapaksız oyunun afiş rengi; öne çıkan oyunların rengi (RK) sahne görselinden önceden çıkarıldı, kalanların rengi kapağı çizilirken bulunur
const RNK=['#d98a5f','#5fb3c4','#7f9ee0','#b98ad6','#a99bd0','#d98fb8','#7cc08a','#d9b25a','#d97f8f','#b7c46a'],RK=/*RENK*/;
const kod=g=>g.own?'':g.nk>=0?'n'+g.nk:g.t>=0&&!g.ni?(g.e?'e':'k')+g.t:'';
const renkK=g=>RK[g.id]||(kod(g)?Kapak.renk(kod(g)):RNK[(g.y?.[0]??g.n.length)%10]),renkG=g=>renkK(g)||'#a9b4bb';
// Ad kapağa sığacak en büyük boyda yazılır (genişliğin yüzdesi)
const punto=n=>{const u=Math.max(...n.split(/\s+/).map(w=>w.length));for(let s=30;s>7;s--)if(u*s*.5<=98&&Math.ceil(n.length*s*.5/92)*s*.9<=38)return s;return 7};
const box=g=>{const k=kod(g);return k?`<canvas class="box" data-kap="${k}" width="1" height="1" aria-hidden="true"></canvas>`:`<div class="box yz" style="--c:${renkG(g)};--yb:${punto(g.n)}cqw" aria-hidden="true"><b>${esc(g.n)}</b></div>`};
// Kabuğun istediği biçim: h arka plan (sahne, yoksa kapak, yoksa renk)
const bic=g=>({id:g.id,n:g.n,c:renkG(g),ck:renkK(g)||'',kap:box(g),kod:kod(g),h:g.b?`img/hero/${g.id}.jpg`:kod(g)?'kap:'+kod(g):'renk:'+renkG(g),ust:[g.d?(gelecek(g)?fmt(g.d):g.d.slice(0,4)):g.w,g.p].filter(Boolean).join(', ')});
//@// Oyun listesi games.json
//@// ---- Arşiv: hepsi
//@// id yalnız sayıysa
let OZ=null,yuk=-1,tumu=null,aN=48,af=L0('oyun.af',{});
//@function L0
//@const APL=
//@const AGR=
//@const HF=
//@const APB=
//@const duz=
//@const kel=
//@const KIS=
//@// Her kelime bir
//@const soz=
//@const say3=
/*DEPO*/
const nob=new Map();
// Süre alanı: "ana,yan işlerle,her şeyiyle" saat; başında ~ varsa benzer oyunlardan tahmin; s120: sonu yok, ortalama oynanma
const nesne=i=>{let g=nob.get(i);if(g)return g;const[id,n,p,yy,k,v,o]=Depo.satir(i),t=Depo.gun(i)?''+Depo.gun(i):'',u=Depo.cikmadi(i),y=[...yy].map(hi),kn=+k.slice(1);
 g={id:/^\d/.test(id)?'e'+id:id,n,i,kat:1,u,s:'',x:'',d:t.length===8?`${t.slice(0,4)}-${t.slice(4,6)}-${t.slice(6)}`:'',w:t.length===6?`${AYAD[t.slice(4)-1]} ${t.slice(0,4)}`:t||(u?'Tarihi açıklanmadı':'Yılı bilinmiyor'),k:t?t.slice(0,4)+'-00':'9998',p:[...p].map(c=>APL[hi(c)]).filter(x=>x!=='Diğer').join(', '),y,v:v?v.split(',').map(Number):[],pc:Depo.pq(i),o};
 if(k[0]==='n')g.nk=kn;else if(k[0]==='e'){g.t=kn;g.e=1}else g.yz=1;if(OZ?.vit.includes(g.id))g.b=1;if(nob.size>500)nob.clear();nob.set(i,g);return g};
//@const AYAD=
const arsiv=id=>{const i=Depo.bul(OZ?.es[id]||id);return i==null?undefined:nesne(i)};
//@const vitrin=
//@const js=
const bayt=async u=>{const r=await fetch(u);if(!r.ok)throw 0;return r.arrayBuffer()};
//@const bekle=
//@// İlk dosya açılışta
const ilk=(async()=>{const[o,a]=await Promise.all([js('hepsi/ozet.json'),bayt('hepsi/0.json')]);OZ=o;Depo.ekle(a,o.n);yuk=0})();
const await0=()=>ilk.then(()=>{if(location.hash==='#kutuphane'||Object.keys(K).length)hepsini();draw()}).catch(()=>{$('l0').innerHTML='<p class="bos">Arşiv yüklenemedi. Sayfayı yenile.</p>'});
const hepsini=()=>tumu??=ilk.then(async()=>{const al=[],iste=k=>{if(k<OZ.k)(al[k-1]=bayt(`hepsi/${k}.json`)).catch(()=>{})};for(let k=1;k<4;k++)iste(k);for(let k=1;k<OZ.k;k++){Depo.ekle(await al[k-1],OZ.n);al[k-1]=null;iste(k+3);yuk=k;$('yuk').firstElementChild.style.transform=`scaleX(${(k+1)/OZ.k})`;await new Promise(r=>setTimeout(r))}if(ready)draw();if($('kd').open)oner()}).catch(()=>{tumu=null;$('yuk').hidden=true;say('Arşivin kalanı yüklenemedi; bağlantını denetleyip yeniden dene.')});
//@// Takvimdeki yaklaşan
//@let gk=null
const ara=(s,n)=>{const{a,b,u}=soz(s);if(!a.length)return[];const A=[[],[],[]],ek=(g,z)=>{const l=A[z===b?0:z.startsWith(b)?1:2];if(l.length<n)l.push(typeof g==='number'?nesne(g):g)};const t=takvim(),F=Depo.tara(a);for(let i=0;i<F.length;i++)if(F[i])ek(i,Depo.z(i));for(const{g}of t)if(u(g.z))ek(g,g.z);return A.flat().slice(0,n)};
//@const takipVer=
//@const ASR=
//@const BUGUN=
const sirala=(r,k)=>{if(k==='bil')return r;const gn=G0.length,v=new Float64Array(gn+Depo.n),T=i=>i<0?+(G0[-i-1].d?G0[-i-1].d.replaceAll('-',''):(/^\d{4}/.exec(G0[-i-1].k)?.[0]||9998)+'0000'):Depo.tarih(i),Y=i=>i<0?G0[-i-1].zb??=Depo.kodla(G0[-i-1].z):Depo.yer(i);
 for(const i of r)v[i+gn]=k==='ad'?Depo.anahtar(...Y(i)):k==='begen'?(i<0?0:i<6e3?Depo.pq(i)*1e5-i:0):T(i);
 return r.slice().sort(k==='ad'?(a,b)=>{const f=v[a+gn]-v[b+gn];if(f)return f;return Depo.kiyas(...Y(a),...Y(b))}:k==='begen'||k==='yeni'?(a,b)=>v[b+gn]-v[a+gn]:(a,b)=>(v[a+gn]||1e9)-(v[b+gn]||1e9))};
//@let G0=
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
//@const TUR=
//@const TS=
const turs=(y,n=9)=>y?.length?`<p class="m">${y.slice(0,n).map(i=>TUR[i]||'').join(', ')}</p>`:'';
//@const L=
//@let S=
//@let tf=
//@const MN=
const PF=[['','Tümü','<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M4 4h10v10H4zM18 4h10v10H18zM4 18h10v10H4zM18 18h10v10H18z"/></svg>'],['PC','PC','<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3 5h26v17H3zM6 8v11h20V8zM13 22h6v3h4v3H9v-3h4z"/></svg>'],['PS5','','<img class="lg" src="img/logo/ps5.svg" alt="" width="106" height="23">'],['Xbox','','<img class="lg" src="img/logo/xbox.png" alt="" width="83" height="30">'],['Switch 2','Switch 2','<img class="sw" src="img/logo/switch2.svg" alt="" width="44" height="44">']];
//@const hasP=
//@const okd=
//@const days=
//@const fmt=
//@const low=
//@// Bölüm başlığı
//@const head=
let gms=null;const games=()=>gms??=tumOyun();
//@@games
//@const cal=
const ST=['Bekliyorum','Ön sipariş verdim','Aldım'];
const follow=g=>{const i=esc(g.id),o=S[g.id];return`<button class="b f" data-f="${i}" aria-pressed="${!!o}">${o?'Takiptesin':'Takip et'}</button>`};
//@const ek=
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
//@// ---- Kütüphane: oynanan
//@let K=
//@const KS=
//@const KALP=
//@const eskiler=
//@const bul=
//@const kyaz=
//@const kflush=
//@// ---- Benzerlik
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
//@const gelecek=
//@const unlu=
//@// Puan, beğeni
//@const agirlik=
//@let onk=
const oneri=()=>{const im=JSON.stringify([K,Object.keys(S),G.length,Math.min(Depo.n,9000),onk]);if(im===onImza)return onSon;agir();
 const ks=Object.entries(K).map(([id,o])=>({id,n:o.n,y:o.y||[],v:o.v||[],w:agirlik(o)})).filter(k=>k.y.length).sort((a,b)=>Math.abs(b.w)-Math.abs(a.w)).slice(0,40),kad=new Set(Object.values(K).map(o=>duz(o.n)));const say={};
 onImza=im;if(!ks.some(k=>k.w>0))return onSon=[];const nh=HV.n,tp=new Float64Array(nh),eb=new Float64Array(nh),eh=new Int8Array(nh).fill(-1);ks.forEach((k,x)=>{const s=benz(k);for(let j=0;j<nh;j++){const p=k.w*s[j]*s[j];tp[j]+=p;if(p>eb[j]){eb[j]=p;eh[j]=x}}});for(let j=0;j<nh;j++)tp[j]=eh[j]<0?0:tp[j]*(1+.35*hunlu(j));
 const ad=[];for(const j of enler(tp)){const en=ks[eh[j]],i=HV.I[j];if((say[en.id]||0)>=40||onk&&onk==='c'!==(i>=0&&!Depo.cikmadi(i)))continue;const g=hoyun(j);if(K[g.id]||S[g.id]||kad.has(duz(g.n)))continue;say[en.id]=(say[en.id]||0)+1;ad.push({g,t:tp[j],en})}const sec=[],kac={};
 while(sec.length<60&&ad.length){let i=0,e=-1;ad.forEach((x,j)=>{const p=x.t*.8**(kac[x.en.id]||0);if(p>e){e=p;i=j}});const[x]=ad.splice(i,1);kac[x.en.id]=(kac[x.en.id]||0)+1;sec.push(x)}
 return onSon=sec.map(x=>{const o=x.g.y.filter(i=>x.en.y.includes(i)).slice(0,3).map(i=>TUR[i]);return{g:x.g,ned:`${x.en.n} ile benzer${o.length?': '+o.join(', '):''}`}})};
const kkart=([id,o])=>{const i=esc(id),g=bul(id)||{id,n:o.n,y:o.y,yz:1},c=renkK(g);return`<article class="card" id="k-${i}"${c?` style="--c:${c}"`:''}><div class="cr">${box(g)}</div><div class="body"><h3><button data-o="${i}">${esc(o.n)}</button></h3><p class="m">${[o.h?tr1(o.h)+' saat':'',KS[o.st]||'',o.p].filter(Boolean).map(esc).join(', ')}${o.l?KALP:''}</p>${turs(o.y,3)}${sure(g)?`<p class="su">${sureYazi(g)}</p>`:''}${o.c?`<p class="m">${esc(o.c)}</p>`:''}</div>${o.s?`<p class="pn"><b>${+o.s}</b>puan</p>`:''}<div class="act"><button class="b" data-k="${i}">Düzenle</button><button class="b" data-o="${i}">Ayrıntılar</button></div></article>`};
//@const KSIR=
const kutup=()=>{const hep=Object.entries(K),sn=KSIR[L.get('oyun.sira','yeni')]?L.get('oyun.sira','yeni'):'yeni';
 if(!hep.length)return`<p class="bos">Kütüphanen boş. Oynadığın oyunları ekle; saatini ve puanını yaz. Beğendiklerine bakıp sana benzer oyunlar önereyim.</p>${Depo.n?`<div class="ay"><h2>Bunları oynadın mı?</h2><div class="bz">${Array.from({length:Math.min(12,Depo.n)},(_,i)=>mini(nesne(i),1)).join('')}</div></div>`:''}`;
//@@kh
//@@kr
 const op=(a,s)=>a.map(([v,n])=>`<option value="${v}"${v===s?' selected':''}>${n}</option>`).join('');
 return`<div id="oz"><div id="sayi"><div><b>${say3(hep.length)}</b>oyun</div><div><b id="saat" data-n="${h}">${tr1(h)}</b>saat</div><div><b>${p.length?tr1(p.reduce((t,[,o])=>t+ +o.s,0)/p.length):'–'}</b>ortalama puan</div></div><div id="cb" aria-label="En çok oynadığın türler">${en.map(([i,n])=>`<span>${TUR[i]}</span><i style="transform:scaleX(${n/en[0][1]})"></i><span>${n} oyun</span>`).join('')}</div></div>
<div class="ay" id="oynadik"><div class="bas"><h2>Oynadıklarım</h2><select id="sira" aria-label="Sırala">${op(Object.entries(KSIR).map(([k,[n]])=>[k,n]),sn)}</select></div>${r.length?`<div class="grid">${r.map(kkart).join('')}</div>`:'<p class="bos">Kütüphanende bu ada uyan oyun yok.</p>'}</div>
${q.trim()?'':`<div class="ay" id="oneri"><div class="bas"><h2>Sana göre oyunlar</h2><select id="onk" aria-label="Öneri türü">${op([['','Hepsi'],['c','Çıkmış oyunlar'],['y','Yaklaşan oyunlar']],onk)}</select></div>${on.length?`<div class="grid">${on.slice(0,onN).map(x=>row(x.g,3,x.ned)).join('')}</div>${on.length>onN?'<button class="b more" id="on">Daha fazla öneri göster</button>':''}`:'<p class="bos">Öneri için beğendiğin ya da 5’ten yüksek puan verdiğin, türü seçili bir oyun ekle.</p>'}</div>`}`};
const mini=(g,ekle)=>`<button data-${ekle?'k':'o'}="${esc(g.id)}">${box(g)}<span>${esc(g.n)}<small>${g.kat?[g.k<'9'?g.k.slice(0,4):'',...(g.y||[]).slice(0,2).map(i=>TUR[i])].filter(Boolean).join(', '):esc(g.d?fmt(g.d):g.w)}</small></span></button>`;
//@// ---- Kütüphane formu
//@let kid=
//@const kciz=
//@const puan=
//@@kform
//@const oner=
//@$('kn').oninput
//@$('ko').onclick
//@$('ky').onclick
//@$('kp').onclick
//@$('kl').onclick
//@$('kx').onclick
$('kz').onclick=()=>{const id=kid,o=K[id];$('kd').close();kyaz(id,null);geriAl('Kütüphaneden çıkarıldı.',()=>kyaz(id,o));if(acik)detay(acik)};
//@@ksub
 if(ilk){const g=bul(id)||{id,n,y,yz:1},b=$('kf').querySelector('.ana');Kabuk1.damla(kbr||{left:innerWidth/2,top:innerHeight/2,width:0,height:0},3,kbk?.isConnected?kbk:null,renkG(g))}if(acik)detay(acik)};
//@// ---- Yorumlar
//@let Y=
//@const DN=
//@const sayi=
//@const hepsi=
//@const ozet=+1
//@const ydurum=
//@const yyaz=
//@const yflush=
//@const ysay=
//@@yliste
//@let yp=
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
const adresKapa=()=>{if(OA())history.replaceState(null,'','#'+['tum','yakinda','takip','kutuphane'][Kabuk1.aktif])};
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
<form id="yf"><h4>${m.c||m.s?'Yorumunu düzenle':'Yorum yaz'}</h4><div class="iki"><label>Takma adın<input id="ya" maxlength="30" value="${esc(Y.a)}" autocomplete="nickname"></label><label>Oyunu denedin mi?<select id="yd">${DN.map((t,i)=>`<option value="${i}"${i===(m.d??(cik?5:0))?' selected':''}>${t}</option>`).join('')}</select></label></div><p class="et" id="yb">Puanın (denediysen)</p><div class="pu" id="yp" role="group" aria-labelledby="yb"></div><label>Yorumun<textarea id="yc" maxlength="600">${esc(m.c||'')}</textarea></label><div class="sr"><button class="b ana" type="submit">Yorumu kaydet</button></div><p id="ym" role="status"></p><p class="m" id="yn">${ydurum()}</p></form>`}</section>
<section aria-label="Benzerleri">${bnz.length?`<h4>Benzer oyunlar</h4><div class="bz">${bnz.map(x=>mini(x)).join('')}</div>`:''}</section>`};
 Kabuk1.ac(bic(g),h,el||(ayni?null:undefined));sekme(ayni?sk:0,1);tick();profilYaz(g);yorumCek?.(id);
//@@dson
$('panel').onclick=e=>{const b=e.target.closest('button');if(!b)return;const id=acik,m=Y.g[id];
 if(b.dataset.sek)sekme(+b.dataset.sek);else if(b.dataset.o)detay(b.dataset.o,b.querySelector('.box'));else if(b.dataset.kk){kaynak(b);kform(b.dataset.kk)}
 else if(b.dataset.f){const i=b.dataset.f,o=S[i];put(i,o?null:takipVer(i));b.setAttribute('aria-pressed',!o);b.textContent=o?'Takip et':'Takiptesin';if(!o)Kabuk1.damla(b.getBoundingClientRect(),2,$('kap').querySelector('canvas'),renkG(bulG(i)))}
//@@fi
//@@sil
//@const baglan=+3

//@let chain=
//@const flush=
//@const put=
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
//@$('fm').onsubmit
//@const hot=
//@hot?.snapshot
//@const start=
Cam.tek=v=>{pf=v?[v]:[];L.set('oyun.pf',pf);suzul()};once=true;const ilkOyun=OA();Kabuk1.basla();
Promise.all([js('games.json'),js('hepsi/renk.json').then(Kapak.renkler).catch(()=>{})]).then(([j])=>{G=j;ready=true;await0();if(ilkOyun)ilk.then(()=>{history.replaceState(null,'','#oyun/'+encodeURIComponent(ilkOyun));yedekAdim=1;adresten(ilkOyun)});hot?.ready?hot.ready(start):start(hot?.data)}).catch(()=>{$('l0').innerHTML='<p class="bos">Oyun listesi yüklenemedi. Sayfayı yenile.</p>'});
let day=new Date().toDateString();setInterval(()=>{if(document.hidden)return;const t=new Date().toDateString();if(t!==day){day=t;draw()}else tick()},1e3);
//@@db
}
