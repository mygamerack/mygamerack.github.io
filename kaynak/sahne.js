// Ayrıntı panelinin arka planı: oyunun sahne görseli (Steam afişi ya da ekran görüntüsü, fragman karesi, oyun içi görüntü), o da yoksa büyük kapağı.
// Adresler sahne/<0-511>.json içinde; yalnız açılan oyunun parçası iner
const Sahne=(()=>{const D=/*DEPOLAR*/,P=new Map,ST='https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/';
const no=s=>{let h=0;for(const c of s)h=h*31+c.codePointAt(0)>>>0;return h%512};
const parca=k=>{let p=P.get(k);if(!p){p=fetch(`sahne/${k}.json?v=@N@`).then(r=>r.ok?r.json():Promise.reject());p.catch(()=>P.delete(k));if(P.size>20)P.clear();P.set(k,p)}return p};
const bol=b=>b.split('/').map(encodeURIComponent).join('/');
const yollar=(id,s)=>{const a=[],son=[];for(const x of s.split('\n')){const t=x[0],v=x.slice(1);
 if(t==='S'){const k=ST+id.slice(1)+'/';if(v[0]==='*')a.push([`${k}${v.slice(1)}/ss_${v.slice(1)}.jpg`]);else if(v[0]==='-')a.push([`${k}ss_${v.slice(1)}.jpg`]);
  else{const[b,c]=v.replace('+','').split('|'),k1=k+b.replace('~','library_hero.jpg'),k2=v.endsWith('+')?k1.replace(/\.jpg$/,'_2x.jpg'):c&&k+c;if(k2&&innerWidth>720&&!navigator.connection?.saveData)a.push([k2]);a.push([k1])}}
 else if(t==='Y'){a.push([`https://i.ytimg.com/vi/${v}/maxresdefault.jpg`]);son.push([`https://i.ytimg.com/vi/${v}/hqdefault.jpg`,'yt'])}
 else{const i=v.indexOf('/');a.push([`https://raw.githubusercontent.com/libretro-thumbnails/${D[v.slice(0,i)]}/master/Named_Snaps/${bol(v.slice(i+1))}.png`,'oi'])}}return[...a,...son]};
const dene=(u,sinif)=>new Promise((ok,yok)=>{const m=new Image;m.alt='';m.decoding='async';if(!/ytimg|^img/.test(u))m.crossOrigin='anonymous';m.referrerPolicy='no-referrer';if(sinif)m.className=sinif;m.onload=()=>m.naturalWidth>130?m.decode().then(()=>ok(m),()=>ok(m)):yok();m.onerror=yok;m.src=u});
// Görselin en dolu dikey kuşağı ortalanır; neredeyse boş görselde (düz renk) sıradakine geçilir
const incele=m=>{const W=96,H=Math.max(20,Math.min(60,Math.round(96*m.naturalHeight/m.naturalWidth))),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(m,0,0,W,H);const d=x.getImageData(0,0,W,H).data,k=new Float32Array(W-1);let t=0;
 const f=(i,j)=>Math.max(Math.abs(d[i]-d[j]),Math.abs(d[i+1]-d[j+1]),Math.abs(d[i+2]-d[j+2]));for(let y=0;y<H-1;y++)for(let a=0;a<W-1;a++){const i=(y*W+a)*4,e=Math.max(0,f(i,i+4)+f(i,i+W*4)-14);k[a]+=e;t+=e}
 let en=-1,o=.5;for(let j=0;j<=W-27;j++){let s=0,q=0;for(let a=j;a<j+26;a++){s+=k[a];q+=k[a]*(a+.5)}const p=s*(1-.5*Math.abs((j+13)/95-.5));if(p>en){en=p;o=s?q/s/95:.5}}
 m.odk=[o,.45];return t/((W-1)*(H-1))};
// gecerli: panel hâlâ aynı oyunda mı
return{async bul(g,gecerli){let s='';try{s=(await parca(no(g.id)))[g.id]||''}catch{}
 let bos=null;for(const[u,c]of s?yollar(g.id,s):[]){if(!gecerli())return;try{const m=await dene(u,c);let d=99;if(m.crossOrigin)try{d=incele(m)}catch{}if(d>=4.5)return m;bos||=m}catch{}}if(bos)return bos;
 if(!g.kod||!gecerli())return;const k=await Net.yol(g.kod);if(k&&gecerli())try{return await dene(k,'kp')}catch{}}}})();
