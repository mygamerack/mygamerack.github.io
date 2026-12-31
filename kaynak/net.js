// Net kapak: sayfadan kesilen küçük kapak hemen çizilir, ekranda kalırsa üstüne büyük hâli gelir.
// adres.json: kapak kodu → Steam'deki 920×430 görselin yolu, yoksa bu sitedeki dosyanın adı (img/b/<ad>.webp)
const Net=(()=>{let A=null,ist=null,is=0;const Q=new Set;
const adres=()=>ist||=fetch('img/b/adres.json?v=@A@').then(r=>r.ok?r.json():Promise.reject()).then(j=>A=j).catch(()=>{ist=null;A=null});
const hedef=c=>Math.min(920,Math.ceil((c.offsetWidth||320)*(c.currentCSSZoom||1)*Math.max(1.5,Math.min(devicePixelRatio||1,2.6))));
const yol=k=>{const v=A?.[k];return v&&(v.includes('/')?'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/'+v:'img/b/'+v+'.webp')};
const getir=async k=>{const u=yol(k);if(!u)return;const r=await fetch(u);if(!r.ok)throw 0;return createImageBitmap(await r.blob())};
const uygun=(c,k)=>c.isConnected&&c.iste&&c.dolu&&c.dataset.kap===k&&!c.net;
const ciz=async c=>{const k=c.dataset.kap;let b;try{b=await getir(k)}catch{}if(!b)return;if(uygun(c,k)){
 const genis=b.width/b.height>1.7,w=genis?Math.min(hedef(c),b.width):hedef(c),h=Math.round(w*c.height/c.width),x=c.getContext('2d',{alpha:false});
 if(w>c.width){const e=document.createElement('canvas');if(!genis){e.width=c.width;e.height=c.height;e.getContext('2d').drawImage(c,0,0)}
  c.width=w;c.height=h;x.imageSmoothingQuality='high';if(genis)x.drawImage(b,0,0,w,h);else{x.drawImage(e,0,0,w,h);const g=h*b.width/b.height;x.drawImage(b,(w-g)/2,0,g,h);e.width=1}}
 c.net=1}b.close()};
// Aynı anda en çok dört kapak iner; sırada beklerken ekrandan çıkan atlanır
const yur=async()=>{if(is>3)return;is++;try{await(A||adres());while(A&&Q.size){const c=Q.values().next().value;Q.delete(c);if(uygun(c,c.dataset.kap))await ciz(c)}}finally{is--}};
return{async yol(k){await(A||adres());return yol(k)},iste(c){if(c.net||navigator.connection?.saveData)return;setTimeout(()=>{if(c.isConnected&&c.iste&&c.dolu&&!c.net&&hedef(c)>c.width){Q.add(c);yur()}},180)}}})();
