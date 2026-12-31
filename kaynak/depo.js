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
