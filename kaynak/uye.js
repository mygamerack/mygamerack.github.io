// ---- Üyelik (yalnız kendi adresindeki sitede): Supabase hesabı, üyeler ve kütüphaneleri
const UA=self.AYAR||{};let ilkYon=/#yonetim$/.test(ilkAdres),sb=null,BEN=null,sbs=null,cekT=0;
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
 uyDug();draw();if(sahip&&(yonAdres()||ilkYon)){ilkYon=false;yonGit()}else if(UG!=='ben')uyCiz();if(acik)detay(acik);if(ilkGiris&&es!==id&&say0)say('Bu cihazdaki kütüphanen hesabına taşındı.')
}catch(e){if(ben===id)ben=null;say('Hesabına ulaşılamadı. Değişiklikler bu cihazda duruyor, bağlantı gelince yeniden denenir.');cekT=Date.now()-1e5}};
const bosalt=()=>{K={};S={};Y={a:'',g:{}};kdirty={};dirty={};ydirty={};for(const k of['k','kd','s','dirty','y','yd','sahip'])try{localStorage.removeItem('oyun.'+k)}catch{}};
const ciktim=()=>{ben=null;BEN=null;sahip=false;kcol=col=ydb=null;klive=live=ylive=false;yazar=null;yonL=[];yonO=null;if(UG==='yon'){UG='uye';if(yonAdres())history.replaceState(null,'','#kutuphane')}uyDug();draw();if(UG!=='ben')uyGor(UG)};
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
let cikUyar=0;const hesapAc=yeni=>{if(!BEN&&!yeni)return girisAc();$('hf').reset();$('ht').textContent=BEN?.ad||'Yeni şifre';$('ho').checked=!!BEN?.acik;for(const x of $('hf').querySelectorAll('.hg'))x.hidden=!!yeni;$('hh').textContent=yeni?'Yeni şifreni yaz ve kaydet.':'';$('hsd').open=false;$('hyk').hidden=!sahip||!!yeni;cikUyar=0;$('hd').showModal();if(yeni)$('hs').focus()};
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
const uyGor=g=>{UG=g;const b=g==='ben';$('l3').hidden=!b;$('l3u').hidden=b;$('bas3').querySelector('h2').textContent=b?'Kütüphanem':g==='yon'?'Yönetim':'Üyeler';$('bas3').querySelector('button').hidden=!b;for(const x of $('uys').children)x.setAttribute('aria-pressed',x.dataset.u===(b?'ben':'uye'));Cam.kutu($('uys'));if(!b)uyCiz()};
const uyYaz=h=>{const e=$('l3u');e.innerHTML=h;Kapak.bakan(Kabuk1.SY[3],e)};
const uyKart=u=>`<button class="uyb" data-uye="${esc(u.ad)}">${av(u.ad)}<span><b>${esc(u.ad)}</b>${u.acik||u.id===ben?u.oyun?`${say3(u.oyun)} oyun${+u.saat?`, ${tr1(u.saat)} saat`:''}`:'Kütüphanesi henüz boş':'Kütüphanesi gizli'}${u.tur?.length?`<small>${u.tur.map(i=>TUR[i]).filter(Boolean).join(', ')}</small>`:''}</span>${(u.kapak||[]).length?`<em>${u.kapak.map(i=>{const g=bul(i);return g?`<span>${box(g)}</span>`:''}).join('')}</em>`:''}</button>`;
const uyCek=async bas=>{const q=uyQ,no=++uyT;try{await Promise.all([sbAl(),hepsini()]);const d=await iyi(sb.rpc('uye_liste',{ara:q,atla:bas?0:uyL.length}));if(no!==uyT)return;uyL=bas?d:uyL.concat(d);uyBit=d.length<24;uyN=1;if(UG==='uye')uyListe()}catch(e){if(no===uyT&&UG==='uye')$('uyl').innerHTML=`<p class="bos">${hata(e)}</p>`}};
const uyListe=()=>{const e=$('uyl');if(!e)return;e.innerHTML=(uyL.length?`<div class="uyg">${uyL.map(uyKart).join('')}</div>`:uyN?`<p class="bos">${uyQ?'Bu adla bir üye yok.':'Henüz üye yok. İlk üye sen ol.'}</p>`:'<p class="bos">Üyeler yükleniyor…</p>')+(uyBit?'':'<button class="b more" data-udaha="1">Daha fazla üye göster</button>');Kapak.bakan(Kabuk1.SY[3],e)};
const uyCiz=()=>{if(UG==='kisi')return kisiCiz();if(UG==='yon')return yonCiz();if(UG!=='uye')return;uyYaz(`${BEN?'':'<div class="uyc"><p>Üye ol, kütüphanen hesabında dursun; başkaları da görebilsin.</p><button class="b ana" data-uol="1">Üye ol</button></div>'}${sahip?'<button class="b" data-uyon="1">Yönetim</button>':''}<label class="uya">Üye ara<input id="uq" type="search" maxlength="20" autocomplete="off" value="${esc(uyQ)}"></label><div id="uyl"></div>`);uyListe();uyCek(1)};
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
const uyeListeye=()=>{uyAd='';uyD=null;if(location.hash.startsWith('#uye/')||yonAdres())history.replaceState(null,'','#kutuphane');uyGor('uye')};
$('uys').tek=(_,b)=>b.click();$('uys').onclick=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();uyAd='';uyD=null;if(location.hash.startsWith('#uye/')||yonAdres())history.replaceState(null,'','#kutuphane');uyGor(b.dataset.u)};
$('l3u').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.uye)uyeGit(d.uye);else if(d.uol)girisAc('uye');else if(d.uyon)yonGit();else if(d.ydaha)yonCek(0);else if(d.udaha)uyCek(0);else if(d.ugeri)uyeListeye();else if(d.ugoster){uyG+=96;kisiCiz()}else return;e.stopPropagation()});
$('l3u').addEventListener('change',e=>{if(e.target.id==='usr'){uyS=e.target.value;kisiCiz()}else if(e.target.id==='ysr'){yonS=e.target.value;yonCek(1)}});
let uqz=0;$('l3u').addEventListener('input',e=>{const y=e.target.id==='yq';if(!y&&e.target.id!=='uq')return;const v=e.target.value.trim();if(y)yonQ=v;else uyQ=v;clearTimeout(uqz);uqz=setTimeout(()=>y?yonCek(1):uyCek(1),260)});
// Yönetim: yalnız yönetici hesabında görünür. Yetkiyi sunucu denetler, bu sayfa yalnız gelen listeyi çizer
let yonL=[],yonO=null,yonQ='',yonS='yeni',yonBit=true,yonT=0;
const yonAdres=()=>location.hash==='#yonetim';
const YSR={yeni:'En yeni üye',son:'Son giriş yapan',oyun:'En çok oyun',ad:'Ada göre'};
const yonZ=(t,saat)=>{if(!t)return'–';const d=new Date(t),g=Math.floor((Date.now()-d)/864e5);return saat&&g<1&&Date.now()-d<36e5?'az önce':saat&&g<1?`${Math.floor((Date.now()-d)/36e5)} saat önce`:saat&&g<7?`${g} gün önce`:d.toLocaleDateString('tr',{day:'numeric',month:'short',year:'numeric'})};
const yonGit=()=>{if(!sahip)return;$('hd').open&&$('hd').close();uyAd='';uyD=null;if(Kabuk1.aktif!==3)Kabuk1.git(3);if(!yonAdres())history.pushState(null,'','#yonetim');uyGor('yon');Kabuk1.SY[3].scrollTop=0};
const yonCek=async bas=>{const no=++yonT;try{await sbAl();const[d,o]=await Promise.all([iyi(sb.rpc('yonetim_uyeler',{ara:yonQ,atla:bas?0:yonL.length,sira:yonS})),bas?iyi(sb.rpc('yonetim_ozet')):yonO]);if(no!==yonT||!sahip)return;yonL=bas?d:yonL.concat(d);yonBit=d.length<50;yonO=o;if(UG==='yon')yonListe()}catch(e){if(no===yonT&&UG==='yon'&&$('yonl'))$('yonl').innerHTML=`<p class="bos">${e?.code==='PGRST202'?'Yönetim kurulumu Supabase’de henüz çalıştırılmamış.':e?.code==='42501'?'Bu sayfa yalnız yöneticiye açık.':hata(e)}</p>`}};
const yonListe=()=>{const o=yonO,s=(n,a)=>`<div><b>${say3(n)}</b>${a}</div>`;if(!$('yonl'))return;$('yono').innerHTML=o?s(o.uye,'üye')+s(o.hafta,'son 7 günde yeni')+s(o.gizli,'gizli kütüphane')+s(o.oyun,'eklenen oyun')+s(o.yorum,'yorum'):'';
 $('yonl').innerHTML=(yonL.length?`<div class="yont" role="table" aria-label="Bütün üyeler"><div class="yonb" role="row">${['Üye','Üyelik','Son giriş','Oyun','Saat','Takip','Yorum'].map(x=>`<span role="columnheader">${x}</span>`).join('')}</div>${yonL.map(u=>`<div class="yons" role="row"><span role="cell"><button data-uye="${esc(u.ad)}">${av(u.ad)}<span><b>${esc(u.ad)}</b><small>${[u.yonetici?'Yönetici':'',u.acik?'Herkese açık':'Gizli'].filter(Boolean).join(', ')}</small></span></button></span>${[['Üyelik',yonZ(u.olus)],['Son giriş',yonZ(u.son,1)],['Oyun',say3(+u.oyun)],['Saat',tr1(+u.saat)],['Takip',say3(+u.takip)],['Yorum',say3(+u.yorum)]].map(([a,v])=>`<span role="cell" data-a="${a}">${v}</span>`).join('')}</div>`).join('')}</div>`:`<p class="bos">${yonQ?'Bu adla bir üye yok.':'Henüz üye yok.'}</p>`)+(yonBit?'':'<button class="b more" data-ydaha="1">Daha fazla üye göster</button>')};
const yonCiz=()=>{if(!sahip)return uyeListeye();uyYaz(`<button class="b" data-ugeri="1">Bütün üyeler</button><div class="uyn" id="yono"></div><div class="yona"><label class="uya">Üye ara<input id="yq" type="search" maxlength="20" autocomplete="off" value="${esc(yonQ)}"></label><label class="uya">Sırala<select id="ysr">${Object.entries(YSR).map(([k,n])=>`<option value="${k}"${k===yonS?' selected':''}>${n}</option>`).join('')}</select></label></div><div id="yonl"><p class="bos">Üyeler yükleniyor…</p></div>`);yonCek(1)};
$('hy').onclick=()=>yonGit();
const adresUye=()=>{const m=/^#uye\/(.+)$/.exec(location.hash);if(!m)return'';try{return decodeURIComponent(m[1])}catch{return''}};
addEventListener('popstate',()=>{const a=adresUye();if(a){if(a!==uyAd)uyeGit(a,0)}else if(yonAdres()&&sahip)uyAd='',uyGor('yon');else if(location.hash==='#kutuphane'&&(UG==='kisi'||UG==='yon'))uyeListeye()});
const uyBasla=a=>{if(!UA.url){for(const i of['uy','uyk'])$(i).hidden=true;yorumCek=null;return}uyDug();Cam.kutu($('uys'));const j=/access_token|error_description/.test(ilkAdres);let var_=null;try{var_=localStorage.getItem('oyun.oturum')}catch{}if(j)history.replaceState(null,'',ilkAdres);if(var_||j)sbAl().catch(()=>{});if(a)ilk.then(()=>uyeGit(a,0))};
