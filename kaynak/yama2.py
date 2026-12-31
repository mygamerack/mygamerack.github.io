import re
p='site.src.js';t=open(p).read();old=open('site.js').read().split('\n')
def L(s,n=0):
    i=[k for k,l in enumerate(old) if l.startswith(s)];assert len(i)==1,(s,i);return'\n'.join(old[i[0]:i[0]+n+1])
def d(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:90]);t=t.replace(a,b)
i=t.index(" let l=r;if(!suz)");j=t.index(" return bel=",i)
t=t[:i]+""" const R=r.slice(0,rn);let l=R;if(!suz)l=R.slice(0,3000);else if(kr==='yeni'){const a=R.filter(i=>i<0?!gelecek(G0[-i-1]):!Depo.soru(i)||dr==='y');l=dr==='y'?Int32Array.from([...a,...R.filter(i=>i<0&&gelecek(G0[-i-1]))]):a;l=sirala(l,kr)}else l=sirala(R,kr);
"""+t[j:]
d("return bel={im,l,n:r.length,","return bel={im,l,n:rn,");d("tam:suz?0:r}","tam:suz?0:R}")
d("l.slice(0,aN).map(i=>row(","Array.from(l.slice(0,aN),i=>row(")
i=t.index("//@let idf=");j=t.index("//@const gelecek=")
t=t[:i]+r"""// Havuz (en bilinen 9000 oyun ve yaklaşanlar) sayı dizilerinde durur; her oyun için ayrı nesne kurulmaz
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
"""+t[j:]
o=L('const oneri=',4)
def o1(a,b):
    global o
    assert o.count(a)==1,(o.count(a),a);o=o.replace(a,b)
o1("Math.min(N.length,9000)","Math.min(Depo.n,9000)")
o1("const say={};for(const k of ks)for(const s of['+','-'])vek.delete(k.id+s);","const say={};")
i=o.index("const ad=hvz");j=o.index("const sec=[],kac={};")
o=o[:i]+"""const nh=HV.n,tp=new Float64Array(nh),eb=new Float64Array(nh),eh=new Int8Array(nh).fill(-1);ks.forEach((k,x)=>{const s=benz(k);for(let j=0;j<nh;j++){const p=k.w*s[j]*s[j];tp[j]+=p;if(p>eb[j]){eb[j]=p;eh[j]=x}}});for(let j=0;j<nh;j++)tp[j]=eh[j]<0?0:tp[j]*(1+.35*hunlu(j));
 const ad=[];for(const j of enler(tp)){const en=ks[eh[j]],i=HV.I[j];if((say[en.id]||0)>=40||onk&&onk==='c'!==(i>=0&&!Depo.cikmadi(i)))continue;const g=hoyun(j);if(K[g.id]||S[g.id]||kad.has(duz(g.n)))continue;say[en.id]=(say[en.id]||0)+1;ad.push({g,t:tp[j],en})}"""+o[j:]
d("//@const oneri=+4",o)
i=t.index("bk=(agir()");j=t.index("yp=m.s||0;",i);print(t[i:j])
t=t[:i]+"bk=[];if(g.y?.length){const s=benz(g);for(let j=0;j<s.length;j++)s[j]*=1+.15*hunlu(j);for(const j of enler(s)){const x=hoyun(j);if(x.id!==id&&x.n!==g.n&&bk.push([s[j],x])>5)break}}"+t[j:]
t=re.sub(r"\bN\.length\b","Depo.n",t);d("N.slice(0,12).map((_,i)=>mini(nesne(i),1))","Array.from({length:Math.min(12,Depo.n)},(_,i)=>mini(nesne(i),1))")
open(p,'w').write(t)
p='yap.py';t=open(p).read()
d("R=json.load(open('renk.json'))","s=d(s,('/*DEPO*/',open('depo.js').read()));R=json.load(open('renk.json'))");open(p,'w').write(t)
p='kapak.js';t=open(p).read()
d("c.getContext('2d',{alpha:false}).drawImage(b,o.x","c.getContext('2d',CZ).drawImage(b,o.x");d("b.getContext('2d',{alpha:false}).drawImage(a","b.getContext('2d',CZ).drawImage(a")
d("const indir=async u=>{const r=await fetch(u);if(!r.ok)throw Error(r.status);return createImageBitmap(await r.blob())};","""// Ekran kartında ayrı katman açmayan tuval: kapaklar sayfayla birlikte boyanır
const CZ={alpha:false,willReadFrequently:true};
// Görseller sırayla açılır, inen dosya iş biter bitmez bırakılır (blob, çöp toplanana dek dururdu)
let kuy=Promise.resolve();const coz=async r=>{if(!self.ImageDecoder)return createImageBitmap(await r.blob());const tur=r.headers.get('content-type')?.split(';')[0]||'';if(!/^image\\//.test(tur)||!await ImageDecoder.isTypeSupported(tur))return createImageBitmap(await r.blob());
 const d=new ImageDecoder({data:await r.arrayBuffer(),type:tur});try{const{image}=await d.decode();try{return await createImageBitmap(image)}finally{image.close()}}finally{d.close()}};
const indir=async u=>{const r=await fetch(u);if(!r.ok)throw Error(r.status);const s=kuy.then(()=>coz(r));kuy=s.catch(()=>{});return s};""")
d("while(ac.size>3)","while(ac.size>2)");d("},2500);return p};","},1200);return p};")
open(p,'w').write(t)
p='sivi.js';t=open(p).read()
d("gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,c);gl.generateMipmap","""// parça parça yüklenir: tek seferde yüklemek 16 MB'lık aktarma tamponu açtırıyordu
  gl.texStorage2D(gl.TEXTURE_2D,1+Math.floor(Math.log2(Math.max(c.width,c.height))),gl.RGB8,c.width,c.height);for(let y=0;y<c.height;y+=96){const h=Math.min(96,c.height-y),d=await createImageBitmap(c,0,y,c.width,h);gl.bindTexture(gl.TEXTURE_2D,t);gl.texSubImage2D(gl.TEXTURE_2D,0,0,y,gl.RGB,gl.UNSIGNED_BYTE,d);d.close()}
  gl.generateMipmap""")
d("A=B;buda(2);temiz()","A=B;buda(1);temiz()")
open(p,'w').write(t)
