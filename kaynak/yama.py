import re
p='site.src.js';t=open(p).read();old=open('site.js').read().split('\n')
def L(s,n=0):
    i=[k for k,l in enumerate(old) if l.startswith(s)];assert len(i)==1,(s,i);return'\n'.join(old[i[0]:i[0]+n+1])
def d(a,b,s=None):
    global t
    assert t.count(a)==1,(t.count(a),a[:90]);t=t.replace(a,b)
def r(s,*L2):
    for a,b in L2:assert s.count(a)>=1,a;s=s.replace(a,b)
    return s
i=t.index("const parca=a=>");j=t.index("//@const AYAD=");
d(t[t.index("//@let OZ=null"):t.index("//@function L0")],"let OZ=null,yuk=-1,tumu=null,aN=48,af=L0('oyun.af',{});\n")
i=t.index("const parca=a=>");j=t.index("//@const AYAD=")
t=t[:i]+r"""/*DEPO*/
const nob=new Map();
// Süre alanı: "ana,yan işlerle,her şeyiyle" saat; başında ~ varsa benzer oyunlardan tahmin; s120: sonu yok, ortalama oynanma
const nesne=i=>{let g=nob.get(i);if(g)return g;const[id,n,p,yy,k,v,o]=Depo.satir(i),t=Depo.gun(i)?''+Depo.gun(i):'',u=Depo.cikmadi(i),y=[...yy].map(hi),kn=+k.slice(1);
 g={id:/^\d/.test(id)?'e'+id:id,n,i,kat:1,u,s:'',x:'',d:t.length===8?`${t.slice(0,4)}-${t.slice(4,6)}-${t.slice(6)}`:'',w:t.length===6?`${AYAD[t.slice(4)-1]} ${t.slice(0,4)}`:t||(u?'Tarihi açıklanmadı':'Yılı bilinmiyor'),k:t?t.slice(0,4)+'-00':'9998',p:[...p].map(c=>APL[hi(c)]).filter(x=>x!=='Diğer').join(', '),y,v:v?v.split(',').map(Number):[],pc:Depo.pq(i),o};
 if(k[0]==='n')g.nk=kn;else if(k[0]==='e'){g.t=kn;g.e=1}else g.yz=1;if(OZ?.vit.includes(g.id))g.b=1;if(nob.size>500)nob.clear();nob.set(i,g);return g};
"""+t[j:]
d("//@const arsiv=",r(L('const arsiv='),('NM.get(','Depo.bul(')))
d("//@const js=","//@const js=\nconst bayt=async u=>{const r=await fetch(u);if(!r.ok)throw 0;return r.arrayBuffer()};")
d("//@const ilk=",r(L('const ilk='),("js('hepsi/0.json')","bayt('hepsi/0.json')"),("parca(a)","Depo.ekle(a,o.n)")))
print([l for l in t.split('\n') if 'hepsini=' in l][0][:200])
t=r(t,("al.push(js(`hepsi/${k}.json`))","al.push(bayt(`hepsi/${k}.json`))"),("parca(await al[k-1])","Depo.ekle(await al[k-1],OZ.n)"))
a=L('const ara=')
a=r(a,("const t=takvim();for(let i=0;i<N.length;i++)if(u(NZ[i]))ek(i,NZ[i]);","const t=takvim(),F=Depo.tara(a);for(let i=0;i<F.length;i++)if(F[i])ek(i,Depo.z(i));"))
d("//@const ara=",a)
d("//@const tarih=\n","")
d("//@const sirala=+2",r"""const sirala=(r,k)=>{if(k==='bil')return r;const gn=G0.length,v=new Float64Array(gn+Depo.n),T=i=>i<0?+(G0[-i-1].d?G0[-i-1].d.replaceAll('-',''):(/^\d{4}/.exec(G0[-i-1].k)?.[0]||9998)+'0000'):Depo.tarih(i),Z=i=>i<0?G0[-i-1].z:Depo.z(i);
 // Ada göre: ilk yedi harf tek sayıya sığar, yalnız eşitlikte tam ad karşılaştırılır
 const A=i=>{const z=Z(i);let x=/^ \p{Script=Latin}/u.test(z)?0:1;for(let j=1;j<8;j++)x=x*128+(j<z.length?Math.min(127,z.charCodeAt(j)):0);return x};
 for(const i of r)v[i+gn]=k==='ad'?A(i):k==='begen'?(i<0?0:i<6e3?Depo.pq(i)*1e5-i:0):T(i);
 return r.slice().sort(k==='ad'?(a,b)=>{const f=v[a+gn]-v[b+gn];if(f)return f;const x=Z(a),y=Z(b);return x<y?-1:x>y?1:0}:k==='begen'||k==='yeni'?(a,b)=>v[b+gn]-v[a+gn]:(a,b)=>(v[a+gn]||1e9)-(v[b+gn]||1e9))};""")
d(" const kont="," const kont=") if 0 else None
i=t.index("//@@tm");j=t.index("//@@tara")+len("//@@tara");print(repr(t[i:j]))
t=t[:i]+r"""const yr=yl?yl.includes('-')?yl.split('-').map(Number):[+yl,+yl]:null,mas=s=>{let a=0,b=0;for(const c of s){const x=hi(c);x<32?a|=1<<x:b|=1<<x-32}return[a,b]};
 const TM=mas(tf.map(i=>HF[i]).join(''))[0],PM=mas(pf.map(p=>APB[p]||'').join(''))[0],[Pa,Pb]=mas(pp),AM=['PC','PS5','Xbox','Switch 2'].map(k=>mas(APB[k])[0]),pn=[0,0,0,0],tc=TUR.map(()=>0),r=new Int32Array(Depo.n+G.length);let hp=0,rn=0,gev='';
 const gt=takvim(),gm=g=>g.gm??=[mas(['PC','PS5','Xbox','Switch 2'].map((k,i)=>hasP(g,k)?'abcd'[i]:'').join('')+(/PS4/.test(g.p)?'e':'')+(/Switch(?! 2)/.test(g.p)?'g':''))[0],mas((g.y||[]).map(i=>HF[i]).join(''))[0]];
 const kont=(j,y,a,b,yil,u)=>{if((y&TM)!==TM)return;if(yr&&!(yil>=yr[0]&&yil<=yr[1]))return;if(dr&&(dr==='y')!==u)return;if(pp&&!(a&Pa||b&Pb))return;
  hp++;for(let k=0;k<4;k++)if(a&AM[k])pn[k]++;if(PM&&!(a&PM))return;for(;y;y&=y-1)tc[31-Math.clz32(y&-y)]++;r[rn++]=j};
 const gk1=j=>{const g=gt[j].g;if(s&&!(gev?g.z.replaceAll(' ','').includes(gev):sz.u(g.z)))return;const[a,y]=gm(g);kont(-j-1,y,a,0,+g.k.slice(0,4)>9e3?0:+g.k.slice(0,4),gelecek(g))};
 const tara=()=>{const F=s&&!gev?Depo.tara(sz.a):null;let k=0;for(let i=0;i<Depo.n;i++){while(k<gt.length&&gt[k].o<=i)gk1(k++);if(F?F[i]:!gev||Depo.z(i).replaceAll(' ','').includes(gev))kont(i,Depo.gm(i),Depo.pl(i),Depo.ph(i),Depo.yil(i),Depo.cikmadi(i))}while(k<gt.length)gk1(k++)};tara();if(s&&!hp&&!bekle()&&duz(q).length>2){gev=duz(q);tara()}
 const pc={PC:pn[0],PS5:pn[1],Xbox:pn[2],'Switch 2':pn[3]};"""+t[j:]
open(p,'w').write(t);i=t.index("const tarat=");print(t[i-60:i+5200])
