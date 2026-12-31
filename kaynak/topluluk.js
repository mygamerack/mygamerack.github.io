// ---- Topluluk: profil resmi, rozet, mesaj, uyarı, yasak ve yönetim işlemleri. Veritabanı kurulumu yapılmadıysa (YENI=false) hiçbiri görünmez
let YENI=null,YASAK=null,DURUM=null,okunmamis=0;
const RZR={kirmizi:'Kırmızı',altin:'Altın',mavi:'Mavi',yesil:'Yeşil',mor:'Mor',pembe:'Pembe',gri:'Gri'},FOTO=/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/;
const KALKAN='<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5z"/></svg>';
const rz=(ad,renk,i='')=>`<span class="rz ${RZR[renk]?renk:'gri'}">${i}${esc(String(ad).slice(0,20))}</span>`;
const ekRz=e=>e?(e.yonetici?rz('Yönetim','kirmizi',KALKAN):'')+(Array.isArray(e.rozet)?e.rozet.slice(0,8).map(x=>rz(x.ad,x.renk)).join(''):''):'';
// Resim ve rozetler: data-u (avatar) ve data-rz (rozet yeri) taşıyan her yer, üyenin bilgisi gelince dolar
const EK=new Map(),ekIs=new Set();let ekZ=0;
const ekBas=()=>{for(const a of document.querySelectorAll('[data-u]:not([data-ok]),[data-rz]:not([data-ok])')){const id=a.dataset.u||a.dataset.rz,e=EK.get(id);if(e===undefined){if(YENI!==false&&sb&&/^[\da-f-]{36}$/.test(id))ekIs.add(id);continue}
  a.dataset.ok=1;if(a.dataset.u){if(e?.foto&&FOTO.test(e.foto)){const i=new Image;i.alt='';i.src=e.foto;a.textContent='';a.append(i)}}else a.innerHTML=ekRz(e)}
 if(ekIs.size&&!ekZ)ekZ=setTimeout(async()=>{const l=[...ekIs].slice(0,60);l.forEach(i=>ekIs.delete(i));try{const d=await iyi(sb.rpc('uye_ek',{kimler:l}));for(const i of l)EK.set(i,null);for(const x of d)EK.set(x.id,x)}catch(e){if(e?.code==='PGRST202')YENI=false}ekZ=0;if(l.some(i=>EK.has(i)))ekBas()},30)};
const ekSil=id=>{EK.delete(id);for(const a of document.querySelectorAll(`[data-u="${id}"],[data-rz="${id}"]`))delete a.dataset.ok;ekBas()};
new MutationObserver(ekBas).observe(document.body,{childList:true,subtree:true});
// Kütüphaneden kazanılan rozetler
const kazan=l=>{const h=l.reduce((t,[,o])=>t+o.h,0),p=l.filter(([,o])=>o.s).length;return[l.length>=100?['Arşivci','altin','100 oyun']:l.length>=25&&['Koleksiyoncu','mavi','25 oyun'],h>=2000?['Efsane','altin','2.000 saat']:h>=500&&['Maratoncu','yesil','500 saat'],p>=20&&['Puancı','mor','20 oyuna puan']].filter(Boolean).map(([a,r,n])=>rz(`${a}`,r).replace('<span',`<span title="${n}"`)).join('')};

const yeniMi=async()=>{try{const d=await iyi(sb.rpc('benim_durum'));YENI=true;return d}catch(e){if(e?.code==='PGRST202')YENI=false;return null}};
// Girişten önce: yasaklıysa hesap verisi hiç yüklenmez. true dönerse giriş durur
const durumBak=async()=>{const d=await yeniMi();if(!d)return!!YASAK;const once=okunmamis;DURUM=d;okunmamis=+d.okunmamis||0;const y=d.yasak;
 if(y){YASAK=y;kcol=col=ydb=null;klive=live=ylive=false;yazar=null;sahip=false;yasakAc();return true}
 if(YASAK){YASAK=null;$('yad').open&&$('yad').close();girdi(ben)}
 for(const e of document.querySelectorAll('[data-ok1]'))e.hidden=!okunmamis,e.textContent=okunmamis>99?'99+':okunmamis;$('uy').classList.toggle('yeni',okunmamis>0);
 if(okunmamis>once&&UG!=='sohbet')say(okunmamis===1?'Yeni bir mesajın var.':`${okunmamis} okunmamış mesajın var.`);
 if(d.uyari?.length)uyariAc(d.uyari[0]);return false};
const zaman=t=>new Date(t).toLocaleString('tr',{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'});
const yasakAc=()=>{const y=YASAK;$('yt').textContent='Hesabın yasaklandı';$('ym2').textContent=y.neden?`Neden: ${y.neden}`:'';$('yz').textContent=y.bitis?`Yasak ${zaman(y.bitis)} tarihinde kalkacak.`:'Yasak süresiz.';$('yab').hidden=true;$('yc2').hidden=false;const d=$('yad');d.dataset.tur='yasak';if(!d.open){for(const x of document.querySelectorAll('dialog[open]'))x.close();d.showModal()}};
let uyNo=0;const uyariAc=u=>{if(document.querySelector('dialog[open]'))return;uyNo=u.id;$('yt').textContent='Yönetimden uyarı';$('ym2').textContent=u.metin;$('yz').textContent=zaman(u.t);$('yab').hidden=false;$('yc2').hidden=true;$('yad').dataset.tur='uyari';$('yad').showModal()};
$('yab').onclick=async()=>{const n=uyNo;try{await iyi(sb.rpc('uyari_okudum',{no:n}));$('yad').close();DURUM.uyari=DURUM.uyari.filter(x=>x.id!==n);if(DURUM.uyari[0])uyariAc(DURUM.uyari[0])}catch(e){$('yz').textContent=hata(e)}};
$('yad').addEventListener('cancel',e=>{if($('yad').dataset.tur==='uyari')e.preventDefault()});
$('yk').onclick=()=>$('yad').close();$('yc2c').onclick=async()=>{$('yad').close();YASAK=null;bosalt();await sb.auth.signOut({scope:'local'});ciktim();say('Çıkış yaptın.')};
$('yc2s').onclick=e=>{if(e.target.dataset.e){sb.rpc('hesabimi_sil').then(async r=>{if(r.error)return;$('yad').close();YASAK=null;bosalt();await sb.auth.signOut({scope:'local'});ciktim();say('Hesabın ve bütün verilerin silindi.')})}else{e.target.dataset.e=1;e.target.textContent='Kalıcı silmek için bir daha bas'}};

// Profil resmi: cihazda kare kesilip küçültülür, fotoğrafın konum gibi ek bilgileri gönderilmez
$('hfb').onclick=()=>$('hfi').click();
$('hfi').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('hh').textContent='Resim hazırlanıyor…';try{let b;try{b=await createImageBitmap(f)}catch{throw Error('resim')}
 const n=Math.min(b.width,b.height),c=document.createElement('canvas');c.width=c.height=224;const x=c.getContext('2d');x.fillStyle='#17201f';x.fillRect(0,0,224,224);x.imageSmoothingQuality='high';x.drawImage(b,(b.width-n)/2,(b.height-n)*.4,n,n,0,0,224,224);b.close();
 let u,k=.86;do{u=c.toDataURL('image/jpeg',k);k-=.12}while(u.length>=59000&&k>.2);await iyi(sb.rpc('foto_koy',{foto:u}));ekSil(ben);$('hfs').hidden=false;$('hh').textContent='Profil resmin değişti.'}catch(x){$('hh').textContent=x.message==='resim'?'Bu dosya açılamadı. JPG, PNG veya WebP seç.':hata(x)}};
$('hfs').onclick=async()=>{try{await iyi(sb.rpc('foto_koy',{foto:null}));ekSil(ben);avYenile();$('hfs').hidden=true;$('hh').textContent='Profil resmin kaldırıldı.'}catch(x){$('hh').textContent=hata(x)}};
const avYenile=()=>{uyDug();$('hav').innerHTML=av(BEN.ad,' orta',ben)};
const hesapEk=yeni=>{const v=YENI&&BEN&&!yeni;$('hek').hidden=$('hml').hidden=!v;if(!v)return;$('hav').innerHTML=av(BEN.ad,' orta',ben);$('hrz').innerHTML=`<span data-rz="${ben}"></span>`;$('hfs').hidden=!EK.get(ben)?.foto;$('hma').checked=DURUM?.mesaj!==false};
$('hma').onchange=async e=>{const v=e.target.checked;try{await iyi(sb.rpc('mesaj_ayar',{acik:v}));if(DURUM)DURUM.mesaj=v;$('hh').textContent=v?'Üyeler artık sana mesaj yazabilir.':'Artık yalnız site yönetimi sana mesaj yazabilir.'}catch(x){e.target.checked=!v;$('hh').textContent=hata(x)}};
$('hmb').onclick=()=>{$('hd').close();msjGit()};

// Mesajlar. SK: açık sohbetteki üye, SM: mesajlar (eskiden yeniye)
let SL=null,SK=null,SM=[],SE=false,SB=false,sNo=0;const TASLAK=new Map;
const msjAdres=()=>/^#mesajlar(\/|$)/.test(location.hash),msjAd=()=>{const m=/^#mesajlar\/(.+)$/.exec(location.hash);try{return m?decodeURIComponent(m[1]):''}catch{return''}};
const msjGit=(ad='',adres=1)=>{if(!BEN){girisAc();return}if(!YENI){say('Mesajlar henüz açılmadı.');return}uyAd='';uyD=null;if(Kabuk1.aktif!==3)Kabuk1.git(3);const h='#mesajlar'+(ad?'/'+encodeURIComponent(ad):'');if(location.hash!==h)history[adres?'pushState':'replaceState'](null,'',h);
 if(SK?.ad!==ad){SK=ad?{ad}:null;SM=[];SB=SE=false}uyGor(ad?'sohbet':'msj');Kabuk1.SY[3].scrollTop=0};
const msSaat=t=>{const d=new Date(t),b=new Date;return d.toDateString()===b.toDateString()?d.toLocaleTimeString('tr',{hour:'2-digit',minute:'2-digit'}):d.toLocaleDateString('tr',{day:'numeric',month:'short',...(d.getFullYear()!==b.getFullYear()&&{year:'numeric'})})};
// Sohbet kutusu ekranda kalan yere tam sığar; yazma alanı hep görünür
let msDip=true;
const msBoy=()=>{const m=document.querySelector('.msj'),s=Kabuk1.SY[3];if(!m||!s.clientHeight||!m.offsetWidth)return;const o=s.offsetHeight/(s.getBoundingClientRect().height||1),ust=(m.getBoundingClientRect().top-s.getBoundingClientRect().top)*o+s.scrollTop;m.style.setProperty('--mh',Math.max(300,Math.floor(s.clientHeight-ust-20))+'px');const e=$('msm');if(e&&msDip)e.scrollTop=e.scrollHeight};
const msGoz=new ResizeObserver(msBoy);msGoz.observe(Kabuk1.SY[3]);msGoz.observe($('uys'));document.fonts?.ready.then(msBoy);
$('l3u').addEventListener('scroll',e=>{const m=e.target;if(m.id==='msm')msDip=m.scrollHeight-m.scrollTop-m.clientHeight<90},true);
const msjCiz=()=>{if(!BEN)return uyYaz('<div class="uyc"><p>Üyelerle mesajlaşmak için giriş yap.</p><button class="b ana" data-ugir="1">Giriş yap</button></div>');
 uyYaz(`<div class="msj${SK?' acik':''}"><div class="msl" id="msl"></div><div class="msk">${SK?`<div class="msb"><button class="b" data-mgeri="1">Geri</button><button class="msa" data-uye="${esc(SK.ad)}"><span id="msav"></span><b>${esc(SK.ad)}</b><span id="msrz"></span></button><button class="b" data-mengel="1" id="mse" hidden></button></div><div class="msm" id="msm" tabindex="0" role="log" aria-label="Mesajlar"><p class="bos">Yükleniyor…</p></div><form id="msf"><textarea id="mst" maxlength="1000" rows="1" aria-label="${esc(SK.ad)} için mesaj" placeholder="Mesaj yaz"></textarea><button class="b ana">Gönder</button></form><p class="m" id="msh" role="alert"></p>`:'<p class="bos">Soldan bir sohbet seç. Yeni sohbet için Üyeler bölümünden bir üyenin sayfasına girip “Mesaj gönder” düğmesine bas.</p>'}</div></div>`);msDip=true;msBoy();requestAnimationFrame(msBoy);
 slCiz();slCek();if(SK){$('mst').value=TASLAK.get(SK.ad)||'';sohbetAc()}};
const slCiz=()=>{const e=$('msl');if(!e)return;e.innerHTML=!SL?'<p class="bos">Yükleniyor…</p>':SL.length?SL.map(s=>`<button class="mss" data-msj="${esc(s.ad)}" aria-pressed="${SK?.ad===s.ad}">${av(s.ad,'',s.id)}<span><b>${esc(s.ad)}</b><small>${s.engel?'Engellendi':(s.benden?'Sen: ':'')+esc(s.metin)}</small></span><i>${msSaat(s.t)}${+s.okunmamis&&SK?.ad!==s.ad?`<em>${+s.okunmamis}</em>`:''}</i></button>`).join(''):'<p class="bos">Henüz mesajın yok. Üyeler bölümünden birinin sayfasına girip ona yazabilirsin.</p>'};
let slSon='';const slCek=async()=>{try{const d=await iyi(sb.rpc('sohbetler')),j=JSON.stringify(d)+SK?.ad;SL=d;if(j!==slSon||!$('msl')?.firstChild?.dataset?.msj){slSon=j;slCiz()}}catch(e){if($('msl')&&!SL)$('msl').innerHTML=`<p class="bos">${hata(e)}</p>`}};
const sohbetAc=async()=>{const k=SK;try{if(!k.id){const s=SL?.find(x=>x.ad===k.ad);if(s)k.id=s.id;else{const[u]=await iyi(sb.rpc('uye_liste',{kim:k.ad}));if(SK!==k)return;if(!u||u.id===ben){$('msm').innerHTML='<p class="bos">Bu üyeye yazılamıyor.</p>';$('msf').hidden=true;return}k.id=u.id;k.ad=u.ad}}
  $('msav').innerHTML=av(k.ad,'',k.id);$('msrz').innerHTML=`<span data-rz="${k.id}"></span>`;SE=await iyi(sb.rpc('engelli_mi',{kim:k.id}));if(SK!==k)return;seCiz();await smCek(1)}catch(e){if(SK===k&&$('msm'))$('msm').innerHTML=`<p class="bos">${hata(e)}</p>`}};
const seCiz=()=>{const b=$('mse');if(!b)return;b.hidden=false;b.textContent=SE?'Engeli kaldır':'Engelle';$('msf').hidden=SE;$('msh').textContent=SE?'Bu üyeyi engelledin. Sana yazamaz.':''};
const smCek=async ilk=>{const k=SK;if(!k?.id)return;const no=++sNo,d=(await iyi(sb.rpc('sohbet',{kim:k.id}))).reverse();if(SK!==k||no!==sNo||!$('msm'))return;const son=d.at(-1)?.id,ok=x=>x.filter(m=>m.okundu).length,es=SM.filter(m=>!d.length||m.id<d[0].id);if(ilk)SB=d.length===50;else if(SM.at(-1)?.id===son&&ok(SM)===ok(es.concat(d)))return;SM=es.concat(d);smCiz(ilk||SM.at(-1)?.benden);if(okunmamis)durumBak()};
const smCiz=dip=>{const e=$('msm');if(!e)return;const alt=e.scrollHeight-e.scrollTop-e.clientHeight<90;let g='';e.innerHTML=(SB?'<button class="b more" data-meski="1">Daha eski mesajlar</button>':'')+(SM.length?SM.map((m,i)=>{const d=new Date(m.t),y=d.toLocaleDateString('tr',{day:'numeric',month:'long',year:'numeric'}),s=y!==g?`<p class="msg">${y}</p>`:'';g=y;return`${s}<div class="mm${m.benden?' ben':''}"><p>${esc(m.metin)}</p><small>${d.toLocaleTimeString('tr',{hour:'2-digit',minute:'2-digit'})}${m.benden&&m.okundu&&i===SM.length-1?', görüldü':''}</small></div>`}).join(''):'<p class="bos">İlk mesajı sen yaz. Şifreni ve kişisel bilgilerini kimseyle paylaşma.</p>');if(dip||alt){msDip=true;e.scrollTop=e.scrollHeight}};
const smEski=async()=>{const k=SK,b=SM[0]?.id;try{const d=(await iyi(sb.rpc('sohbet',{kim:k.id,once:b}))).reverse();if(SK!==k||SM[0]?.id!==b)return;SB=d.length===50;const e=$('msm'),h=e.scrollHeight;SM=d.concat(SM);smCiz();e.scrollTop=e.scrollHeight-h}catch(e){$('msh').textContent=hata(e)}};
const smYolla=async()=>{const e=$('mst'),t=e.value.trim(),k=SK,b=$('msf').querySelector('button');if(!t||!k?.id||b.disabled)return;mesgul(b,true);$('msh').textContent='';try{await iyi(sb.rpc('mesaj_yolla',{kim:k.id,yazi:t}));TASLAK.delete(k.ad);if(SK===k){e.value='';boyla(e);await smCek();slCek()}}catch(x){if(SK===k)$('msh').textContent=hata(x)}finally{mesgul(b,false)}};
const boyla=e=>{e.style.height='auto';e.style.height=Math.min(140,e.scrollHeight)+'px'};
$('l3u').addEventListener('submit',e=>{if(e.target.id==='msf'){e.preventDefault();smYolla()}});
$('l3u').addEventListener('input',e=>{if(e.target.id==='mst'){TASLAK.set(SK.ad,e.target.value);boyla(e.target)}});
$('l3u').addEventListener('keydown',e=>{if(e.target.id==='mst'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&matchMedia('(hover:hover)').matches){e.preventDefault();smYolla()}});
$('l3u').addEventListener('click',async e=>{const b=e.target.closest('button'),d=b?.dataset;if(!d)return;if(d.msj)msjGit(d.msj);else if(d.mgeri)msjGit();else if(d.ugir)girisAc();else if(d.meski)smEski();else if(d.yonet)yuAc(d.yonet);
 else if(d.mengel){const k=SK;try{await iyi(sb.rpc('engelle',{kim:k.id,durum:!SE}));if(SK!==k)return;SE=!SE;seCiz();slCek()}catch(x){$('msh').textContent=hata(x)}}});
// Açık sohbet 5 saniyede bir, genel durum 40 saniyede bir sorulur; sayfa gizliyken sorulmaz
let tk=0;setInterval(()=>{if(document.hidden||!sb||!ben||!YENI)return;tk++;if(!YASAK&&UG==='sohbet'&&Kabuk1.aktif===3&&SK?.id&&!SE)smCek().catch(()=>{});if(!YASAK&&tk%3===0&&(UG==='msj'||UG==='sohbet')&&Kabuk1.aktif===3)slCek();if(tk%8===0)durumBak()},5000);

// Yönetim penceresi: bir üyeyi uyar, yasakla, rozet ver
let YU=null,yuEmin=0;const yuAc=async id=>{YU={id};$('yut').textContent='Üye';$('yui').innerHTML='<p class="m">Yükleniyor…</p>';$('yuh').textContent='';if(!$('yu').open)$('yu').showModal();await yuCek()};
const yuCek=async()=>{const id=YU.id;try{const u=await iyi(sb.rpc('yonetim_uye',{kim:id}));if(YU.id!==id||!u)return;YU=u;yuCiz()}catch(e){$('yui').innerHTML=`<p>${hata(e)}</p>`}};
const yuCiz=()=>{const u=YU,y=u.yasak;yuEmin=0;$('yut').textContent=u.ad;$('yui').innerHTML=`<div class="yuk">${av(u.ad,' orta',u.id)}<p><a href="mailto:${esc(u.eposta)}">${esc(u.eposta)}</a><span data-rz="${u.id}"></span></p></div>
<div class="sr">${u.id===ben?'':'<button type="button" class="b" data-y="mesaj">Mesaj gönder</button>'}${u.foto?'<button type="button" class="b" data-y="foto">Profil resmini kaldır</button>':''}</div>
<h3>Rozetler</h3><div class="yur">${u.yonetici?rz('Yönetim','kirmizi',KALKAN):''}${u.rozet.map(r=>`<button type="button" class="rz ${RZR[r.renk]?r.renk:'gri'}" data-y="rozetal" data-no="${+r.id}" aria-label="${esc(r.ad)} rozetini kaldır">${esc(r.ad)}<span aria-hidden="true">×</span></button>`).join('')||(u.yonetici?'':'<p class="m">Henüz rozeti yok.</p>')}</div>
<div class="yuf"><label>Rozet yazısı<input id="yra" maxlength="20" autocomplete="off"></label><label>Renk<select id="yrr">${Object.entries(RZR).map(([k,n])=>`<option value="${k}"${k==='mavi'?' selected':''}>${n}</option>`).join('')}</select></label><button type="button" class="b" data-y="rozet">Rozet ver</button></div>
${u.id===ben?'':`<h3>Uyarı</h3><label>Uyarı metni<textarea id="yua" maxlength="500" rows="2"></textarea></label><div class="sr"><button type="button" class="b" data-y="uyar">Uyarı gönder</button></div>${u.uyari.length?`<ul class="yul">${u.uyari.slice(0,10).map(w=>`<li>${esc(w.metin)}<small>${zaman(w.t)}, ${w.goruldu?'okudu':'henüz okumadı'}</small></li>`).join('')}</ul>`:''}`}
${u.yonetici?'':`<h3>Yasak</h3>${y?`<p>${y.bitis?`${zaman(y.bitis)} tarihine kadar yasaklı.`:'Süresiz yasaklı.'}${y.neden?` Neden: ${esc(y.neden)}`:''}</p><div class="sr"><button type="button" class="b ana" data-y="kaldir">Yasağı kaldır</button></div>`:`<div class="yuf"><label>Neden (üye bunu görür)<input id="yyn" maxlength="300" autocomplete="off"></label><label>Süre<select id="yys"><option value="1">1 gün</option><option value="7" selected>7 gün</option><option value="30">30 gün</option><option value="">Süresiz</option></select></label><button type="button" class="b teh" data-y="yasakla">Yasakla</button></div>`}`}`};
$('yux').onclick=()=>$('yu').close();$('yu').addEventListener('close',()=>{if(UG==='yon')yonCek(1)});
$('yui').addEventListener('click',async e=>{const b=e.target.closest('[data-y]');if(!b)return;const u=YU,i=b.dataset.y,h=t=>{$('yuh').textContent=t},v=k=>$(k).value.trim();h('');let f;
 if(i==='mesaj'){$('yu').close();return msjGit(u.ad)}
 if(i==='rozet'){if(!v('yra')){h('Rozet yazısını yaz.');return $('yra').focus()}f=['yonetim_rozet_ver',{kim:u.id,yazi:v('yra'),renk:$('yrr').value},'Rozet verildi.']}
 if(i==='rozetal')f=['yonetim_rozet_al',{no:+b.dataset.no},'Rozet kaldırıldı.'];
 if(i==='foto')f=['yonetim_foto_sil',{kim:u.id},'Profil resmi kaldırıldı.'];
 if(i==='uyar'){if(!v('yua')){h('Uyarı metnini yaz.');return $('yua').focus()}f=['yonetim_uyar',{kim:u.id,yazi:v('yua')},'Uyarı gönderildi. Üye siteyi açınca görecek.']}
 if(i==='yasakla'){if(!yuEmin){yuEmin=1;b.textContent='Emin misin? Yasakla';h('Yasaklı üye hesabını kullanamaz; sayfası ve yorumları gizlenir.');return}f=['yonetim_yasakla',{kim:u.id,sebep:v('yyn'),gun:$('yys').value?+$('yys').value:null},'Üye yasaklandı.']}
 if(i==='kaldir')f=['yonetim_yasak_kaldir',{kim:u.id},'Yasak kaldırıldı.'];
 mesgul(b,true);try{await iyi(sb.rpc(f[0],f[1]));ekSil(u.id);await yuCek();h(f[2])}catch(x){h(hata(x))}finally{mesgul(b,false)}});
