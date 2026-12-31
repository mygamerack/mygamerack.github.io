// Türkçe sayfadan İngilizce sayfayı üretir: node cevir.js girdi.html sozluk.json cikti.html | --liste girdi.html
// Yazılar kaynakta tek tek bulunur (dizgiler, şablonlar, HTML metni ve etiketleri). Karşılığı olmayan yazı kalırsa hata verir.
const fs=require('fs'),A=require('./acorn');const liste=process.argv[2]==='--liste',G=fs.readFileSync(process.argv[liste?3:2],'utf8'),S=liste?{}:JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const bul=new Map,yok=new Set,kul=new Set;
// Çevrilecek sayılmayanlar: seçiciler, sınıf adları, tek küçük sözcükler, yol, renk…
const harf=/[A-Za-zÇĞİÖŞÜçğıöşü]/,trh=/[ÇĞİÖŞÜçğıöşü]/;
const yazi=(t,ham)=>{const d=t.replace(/\u27e6\d+\u27e7/g,'').trim();if(!harf.test(d))return false;if(!ham)return true;if(trh.test(d))return true;
 if(/^[#.\[(:]|[{}<>=;]|^\w+[-_]\w|^[\w-]+\/|^[a-z][\w.-]*$|^\w+:|^[a-z-]+\(|var\(|px|rem|^M\d|^data|^https?|^[A-Z][a-z]+[A-Z]/.test(d))return false;return /^[A-Z][a-zé]+|\s[a-z]{2,}/.test(d)};
const bak=(k,yer)=>{if(!bul.has(k))bul.set(k,yer);if(liste)return null;kul.add(k);if(!(k in S)){yok.add(k);return null}return S[k]};
// metin: kaynak parçası; ifadeler ⟦n⟧ ile gösterilir. HTML içeriyorsa yalnız metin ve erişim etiketleri çevrilir
const NT=['aria-label','label','placeholder','title','alt'];
const isle=(m,yer,ham=true)=>{if(/gl_FragCoord|gl_Position|^precision/.test(m))return m;if(!/<[a-z\/!]|>/i.test(m)){return tek(m,yer,ham)}
 return m.replace(/(<[^>]*>)|([^<]+)|</g,(x,tag,txt)=>{if(tag)return tag.replace(new RegExp(`\\b(${NT.join('|')})=(\\\\?["'])((?:(?!\\2).)*)\\2`,'g'),(y,a,q,v)=>`${a}=${q}${tek(v,yer,false)}${q}`);if(txt)return txt.includes('>')&&/^[^<]*="/.test(txt)?attr(txt,yer):tek(txt,yer,false);return x})};
const attr=(t,yer)=>{const i=t.indexOf('>');return t.slice(0,i+1).replace(new RegExp(`\\b(${NT.join('|')})=(["'])((?:(?!\\2).)*)\\2`,'g'),(y,a,q,v)=>`${a}=${q}${tek(v,yer,false)}${q}`)+tek(t.slice(i+1),yer,false)};
const tek=(t,yer,ham)=>{if(!yazi(t,ham))return t;const o=t.match(/^\s*/)[0],s=t.match(/\s*$/)[0],g=t.trim();const n=[],k=g.replace(/\u27e6(\d+)\u27e7/g,(_,i)=>{let j=n.indexOf(i);if(j<0){n.push(i);j=n.length-1}return`{${j}}`});const c=bak(k,yer);if(c==null)return t;return o+c.replace(/\{(\d)(:s)?\}/g,(_,j,c2)=>c2?`\u27e6${n[j]}s\u27e7`:`\u27e6${n[j]}\u27e7`)+s};
const js=(k,b0)=>{const ast=A.parse(k,{ecmaVersion:'latest',sourceType:'script'}),R=[];
 const src=(a,b)=>{let o='',p=a;for(const r of R.filter(r=>r.a>=a&&r.b<=b).sort((x,y)=>x.a-y.a||y.b-x.b)){if(r.a<p)continue;o+=k.slice(p,r.a)+r.t;p=r.b}return o+k.slice(p,b)};
 const git=(n,ust)=>{if(!n||typeof n!=='object')return;if(Array.isArray(n)){n.forEach(x=>git(x,ust));return}
  if(!n.type)return;for(const a in n)if(a!=='type'&&n[a]&&typeof n[a]==='object')git(n[a],n);
  const yer=k.slice(Math.max(0,n.start-60),n.end+20).replace(/\n/g,' ');
  if(n.type==='Literal'&&typeof n.value==='string'){if(ust?.type==='ImportExpression'||n.value==='use strict')return;const q=k[n.start],ic=k.slice(n.start+1,n.end-1),y=isle(ic,yer);if(y!==ic){if(/\u27e6/.test(y))throw Error(y);R.push({a:n.start,b:n.end,t:q+y.replace(/(?<!\\)'/g,q==="'"?"\\'":"'")+q})}}
  if(n.type==='TemplateLiteral'){let m='';n.quasis.forEach((x,i)=>{m+=k.slice(x.start,x.end);if(i<n.expressions.length)m+=`\u27e6${i}\u27e7`});
   const y=isle(m,yer);const ex=i=>src(n.expressions[i].start,n.expressions[i].end);if(y!==m)R.push({a:n.start,b:n.end,t:'`'+y.replace(/\u27e6(\d+)(s)?\u27e7/g,(_,i,c)=>c?'${CG('+ex(i)+')}':'${'+ex(i)+'}')+'`'})}};
 git(ast);return src(0,k.length)};
// Belge: betikler ayrı, geri kalan HTML olarak
const P=G.split(/(<script[^>]*>[\s\S]*?<\/script>|<style>[\s\S]*?<\/style>|<!--[\s\S]*?-->)/);
const O=P.map((p,i)=>{const m=/^(<script[^>]*>)([\s\S]*)(<\/script>)$/.exec(p);if(m)return m[2].trim()?m[1]+js(m[2],i)+m[3]:p;if(/^<style|^<!--/.test(p))return p;
 return isle(p.replace(/(<meta name="description" content=")([^"]*)/,(_,a,b)=>a+tek(b,'meta',false)),'html',false)}).join('');
if(liste){for(const[k,y]of bul)console.log(k+(/\{0\}/.test(k)||k.length<9||/^[a-z]/.test(k)?'\t\t'+y.slice(0,130):''))}
else{const F=Object.keys(S).filter(k=>!kul.has(k));if(F.length)console.error('kullanılmayan',F.length,F.slice(0,10));if(yok.size){console.error('EKSİK',yok.size);for(const y of yok)console.error('  '+JSON.stringify(y));process.exit(1)}fs.writeFileSync(process.argv[4],O)}
