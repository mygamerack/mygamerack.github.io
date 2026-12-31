// ---- Pencerelerin görünümü: kapak, ad ve arkadaki sahne görseli
let kno=0;const artKoy=async(kut,id,g,acikMi)=>{const n=++kno;kut.replaceChildren();if(!g)return;const h=bic(g),e=acik===id&&$('ark').querySelector('img');let m;try{if(e){m=e.cloneNode();m.odk=e.odk;m.style.cssText=''}else if(h.h.startsWith('img/')){m=new Image;m.alt='';m.src=h.h;await m.decode();const[x,y]=odak(h.h);m.odk=[x,y]}else m=await Sahne.bul(h,()=>n===kno&&acikMi())}catch{return}
 if(!m||n!==kno)return;const[x,y]=m.odk||[.5,.45];m.style.objectPosition=`${x*100}% ${y*100}%`;kut.replaceChildren(m);if(!stop)m.animate([{opacity:0},{opacity:1}],{duration:500})};
const kGiy=(id,g)=>{const d=$('kd'),n=g?.n||'';d.classList.toggle('oyunlu',!!g);$('kpl').textContent=g?kedit?'Kütüphanende':'Kütüphaneye ekle':'';$('kt').textContent=n||(kedit?$('kn').value:'Kütüphaneye ekle');$('kt').style.cssText=n?`--uz:${Math.max(9,...n.split(/\s+/).map(x=>x.length))};--ol:${n.length>44?.56:n.length>24?.76:1}`:'';
 $('kkap').innerHTML=g?box(g):'';const c=$('kkap').querySelector('canvas');if(c)Kapak.ciz(c);if(g)d.style.setProperty('--c',renkG(g));artKoy($('kark'),id,g,()=>d.open)};
const ksDur=()=>{const p=$('kdp'),v=$('ks').value;if(!p.firstChild)p.innerHTML=KSG.map(i=>`<button type="button" data-st="${i}">${KS[i]}</button>`).join('');for(const b of p.children)b.setAttribute('aria-pressed',b.dataset.st===v);Cam.kutu(p)};
const ksSec=b=>{$('ks').value=b.dataset.st;ksGor();ksDur()};$('kdp').tek=(_,b)=>ksSec(b);$('kdp').onclick=e=>{const b=e.target.closest('button');if(b)ksSec(b)};
$('kd').addEventListener('close',()=>{kno++;$('kark').replaceChildren();$('kkap').innerHTML=''});
const hesapGiy=yeni=>{$('hd').classList.toggle('yeni',!!yeni);const l=yeni?[]:Object.entries(K),o=l.filter(([,x])=>oynS(x)),p=o.filter(([,x])=>x.s),h=o.reduce((t,[,x])=>t+(+x.h||0),0);$('hsy').innerHTML=`<div><b>${say3(l.length)}</b>oyun</div><div><b>${tr1(h)}</b>saat</div><div><b>${p.length?tr1(p.reduce((t,[,x])=>t+ +x.s,0)/p.length):'–'}</b>ortalama puan</div>`;
 // Arkada en sevdiğin oyun: en yüksek puanlı, eşitse en çok oynanan
 const e=[...l].sort((a,b)=>(b[1].s||0)-(a[1].s||0)||(b[1].h||0)-(a[1].h||0)).find(([i])=>bul(i));artKoy($('hark'),e?.[0],e&&bul(e[0]),()=>$('hd').open)};
$('hd').addEventListener('close',()=>{kno++;$('hark').replaceChildren()});
// Pencereler 1600×900 için çizildi; bundan büyük görünüm alanında aynı oranda büyür. Küçük ekranda 1 kalır
const buyut=()=>{const z=Math.min(innerWidth/1600,innerHeight/900,2.4);document.documentElement.style.setProperty('--z',z>1.04?z.toFixed(3):1)};buyut();addEventListener('resize',buyut);
