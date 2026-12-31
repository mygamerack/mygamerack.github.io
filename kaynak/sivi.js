// Arka plan: WebGL2 ile çizilen oyun görseli, işaretçi ışığı ve sıvı cam. Yalnız bir şey hareket ederken çizer.
const Sivi=(()=>{
const cv=document.getElementById('sivi'),gl=cv.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'});
if(!gl)return null;
const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0,1);}`;
const FS=`#version 300 es
precision highp float;out vec4 o;
uniform vec2 R;uniform float D,T,P,V,K,Z;uniform sampler2D A,B;uniform vec2 Aa,O;uniform vec4 F;uniform float H;uniform vec3 I;uniform vec4 Q;uniform float S;uniform vec3 C;
uniform vec4 bar,len,ara,dam;uniform float bas;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 im(sampler2D t,float a,vec2 f,vec2 u,float b){ // görseli sıvının üstünde kalan alana oturtur; odağı görünür tutar, taşan alt kısım yansıma olur
 float por=step(R.x,R.y),s=R.x/H;vec2 q=vec2(u.x,u.y*R.y/H),z=s>a?vec2(1.,a/s):vec2(s/a,1.);
 q=(q-.5)/(1.025+.05*(1.-Z))+.5;q=clamp(f-vec2(mix(.66,.5,por),.5)*z,vec2(0),1.-z)+q*z;
 q=abs(q);q=1.-abs(1.-q);return texture(t,q,b).rgb;}
vec3 zemin(vec2 px,float b){
 // derinlik: görsel işaretçiye göre bükülmeden hafifçe kayar
 vec2 u=px/R;float w=u.x-.5;vec2 e=(I.xy/R-.5)*-.022*I.z;
 b+=V*4.2;vec3 c;
 if(P<1.){vec2 d=px-O;float L=length(R),n=ns(px/L*7.+T*.35)*.6+ns(px/L*17.-T*.5)*.25;
  float g=P*1.75-length(d)/L-n*.34,m=smoothstep(0.,.035,g),k=exp(-g*g*260.)*(1.-P*P);
  vec2 y=normalize(d+1e-3)*k*.11;
  c=mix(im(A,Aa.x,F.xy,u+e+y,b),im(B,Aa.y,F.zw,u+e-y,b),m)+C*k*.42;
 }else c=im(B,Aa.y,F.zw,u+e,b);
 vec3 g=C*.07+vec3(.030,.029,.032);
 // sıvının yüzeyi: seçili oyunun renginde, kapak şeridinin arkasında
 float dl=sin(u.x*8.+Q.w)*Q.z+sin(u.x*19.-Q.w*1.6)*Q.z*.38+sin(u.x*4.6+1.2)*7.*D,ut=px.y-(Q.x+dl),sv=smoothstep(-1.,1.,ut);
 u.y-=sv*(.05*exp(-max(ut,0.)/(34.*D)));
 if(R.x>R.y){c=mix(c,g,.86*(1.-smoothstep(.05,.68,u.x))*mix(.5,1.,smoothstep(.12,.45,u.y)));c=mix(c,g,smoothstep(.55,1.,u.y)*.9);}
 else c=mix(c,g,smoothstep(.3,.68,u.y));
 c=mix(c,g,.55*(1.-smoothstep(0.,.26,u.y)));
 c=mix(c,g*(1.15-.5*u.y)+C*.05*(1.-u.y),V*.94);
 // işaretçiyi izleyen yumuşak ışık
 float q=length(px-I.xy)/(min(R.x,R.y)*.42);q=exp(-q*q*2.2)*I.z;q*=smoothstep(0.,.35,u.y)*mix(1.,.45,V);c+=(c*(1.-c)*.9+mix(C,vec3(1),.3)*.06)*q;
 float bh=max(Q.y-Q.x,1.),dr=clamp(ut/(bh*1.12),0.,1.);
 vec3 kr=C*mix(.86,.3,smoothstep(0.,.8,dr))+c*.16+C*.1*sin(u.x*6.-Q.w*.6+dr*5.)*(1.-dr);
 kr+=(vec3(1)-kr)*.62*exp(-max(ut,0.)/(2.2*D))+C*.22*exp(-max(ut,0.)/(16.*D));
 vec3 g2=mix(g,c,V);kr*=mix(.36,1.,smoothstep(50.*D,190.*D,px.y));kr=mix(kr,g2,smoothstep(.45,1.,dr));
 c=mix(c*(1.-.3*exp(min(ut,0.)/(26.*D))*(1.-sv)),kr,sv*step(dr,.9999));c=mix(c,g,step(.9999,dr)*(1.-V));
 return c;}
float yr(vec2 p,vec4 r){vec2 q=abs(p-r.xy)-r.zw+r.w;return length(max(q,0.))+min(max(q.x,q.y),0.)-r.w;}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float cam(vec2 p){float d=min(yr(p,bar),yr(p,ara));d=smin(d,length(p-dam.xy)-dam.z,30.*D*step(.5,dam.z)+.001);return d;}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float g=cam(p);vec3 c;
 if(g>1.5){c=zemin(p,0.);c*=1.-.28*exp(-g/(9.*D));}
 else{vec2 e=vec2(1.5,0);vec2 n=normalize(vec2(cam(p+e.xy)-cam(p-e.xy),cam(p+e.yx)-cam(p-e.yx))+1e-5);
  float k=1.-clamp(-g/(15.*D),0.,1.);vec2 f=-n*k*k*34.*D;
  vec3 a=zemin(p+f,3.);a+=zemin(p+f+vec2(9,5)*D,3.);a+=zemin(p+f-vec2(7,9)*D,3.);a/=3.;
  a=mix(a,vec3(.05,.055,.07),.36)+.075;
  float is=dot(n,normalize(vec2(-.5,-.85)));
  a+=pow(k,5.)*(.13+.42*max(is,0.)+.2*max(-is,0.));
  // mercek: daha berrak, büyüten, kenarı renk ayıran damla
  float l=yr(p,len);
  if(l<1.5){vec2 q=vec2(yr(p+e.xy,len)-yr(p-e.xy,len),yr(p+e.yx,len)-yr(p-e.yx,len));q=normalize(q+1e-5);
   float t=1.-clamp(-l/(17.*D),0.,1.),s=mix(26.,46.,bas)*D;vec2 x=(len.xy-p)*(.12+.16*bas)-q*t*t*s;
   vec3 z=vec3(zemin(p+x*1.12,1.).r,zemin(p+x,1.).g,zemin(p+x*.88,1.).b);
   z=mix(z,vec3(.05),.2)+C*.07+.12;float j=dot(q,normalize(vec2(-.5,-.85)));
   z+=pow(t,4.)*(.16+.6*max(j,0.)+.34*max(-j,0.));
   z=min(z,vec3(mix(.5,1.,pow(t,3.))));
   a=mix(z,a,smoothstep(-1.,1.,l));}
  a=min(a,vec3(mix(.42,1.,max(pow(k,4.),smoothstep(1.,-1.,l)))));
  c=mix(a,zemin(p,0.),smoothstep(-1.,1.5,g));}
 c+=(h2(gl_FragCoord.xy)-.5)/160.;o=vec4(c*(1.-K*.55),1);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const pl=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(pl);gl.vertexAttribPointer(pl,2,gl.FLOAT,false,0,0);
const U={};for(const n of['R','D','T','P','V','K','Z','I','Q','S','A','B','Aa','F','H','O','C','bar','len','ara','dam','bas'])U[n]=gl.getUniformLocation(pr,n);
const doku=(f)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,f);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t};
// --- görseller: ekranda görünecek dilim kırpılıp yüklenir; bellekte en çok 3 doku kalır ---
const DH=.58;let ha=0; // DH: dik ekranda görselin kapladığı boy
const kasa=new Map(),cop=new Set(),sil=x=>x.then(y=>{cop.add(y);temiz()}).catch(()=>{}),temiz=()=>{for(const y of cop)if(y!==A&&y!==B){gl.deleteTexture(y.t);cop.delete(y)}};
const al=url=>{if(kasa.has(url)){const x=kasa.get(url);kasa.delete(url);kasa.set(url,x);return x}
 const s=(async()=>{const m=await Kapak.sahne(url),mw=Kapak.en(m),mh=Kapak.boyu(m),dik=innerWidth<innerHeight,
  hw=dik?Math.min(mw,Math.ceil(mh*innerWidth/(innerHeight*DH)*1.12)):mw,k=Math.min(1,1440/hw),od=odak(url),sx=Math.floor(Math.max(0,Math.min(mw-hw,od[0]*mw-hw/2)))&~1,dz=Kapak.kare(m)&&k===1,c=dz?{width:hw,height:mh}:await createImageBitmap(m,sx,0,hw,mh,k<1?{resizeWidth:Math.round(hw*k),resizeHeight:Math.round(mh*k),resizeQuality:'high'}:{});if(!dz)m.close();
  const t=doku(gl.LINEAR_MIPMAP_LINEAR);// parça parça yüklenir: tek seferde yüklemek 16 MB'lık aktarma tamponu açtırıyordu
  gl.texStorage2D(gl.TEXTURE_2D,1+Math.floor(Math.log2(Math.max(c.width,c.height))),gl.RGBA8,c.width,c.height);for(let y=0;y<c.height;y+=96){const h=Math.min(96,c.height-y),d=dz?(await Kapak.piksel(m,sx,y,hw,h)).d:await createImageBitmap(c,0,y,c.width,h);gl.bindTexture(gl.TEXTURE_2D,t);if(dz){gl.pixelStorei(gl.UNPACK_ROW_LENGTH,d.width);gl.texSubImage2D(gl.TEXTURE_2D,0,0,y,c.width,h,gl.RGBA,gl.UNSIGNED_BYTE,d.data);gl.pixelStorei(gl.UNPACK_ROW_LENGTH,0)}else{gl.texSubImage2D(gl.TEXTURE_2D,0,0,y,gl.RGBA,gl.UNSIGNED_BYTE,d);d.close()}}
  gl.generateMipmap(gl.TEXTURE_2D);const o={t,a:c.width/c.height,f:[(od[0]*mw-sx)/hw,od[1]]};(dz?m:c).close();return o})();
 kasa.set(url,s);s.catch(()=>kasa.delete(url));buda(3);return s};
const buda=n=>{for(const[k,x]of kasa){if(kasa.size<=n)break;if(k===simdi)continue;kasa.delete(k);sil(x)}};
let simdi='';
let A=null,B=null,P=1,O=[0,0],tavan=9,oran=1,yav=0,zum=1,bz=0;
const boy=()=>{oran=Math.min(devicePixelRatio||1,2,tavan,Math.sqrt(1.35e6/(innerWidth*innerHeight)));cv.width=innerWidth*oran|0;cv.height=innerHeight*oran|0;gl.viewport(0,0,cv.width,cv.height)};let dik=innerWidth<innerHeight;addEventListener('resize',()=>{boy();if(dik!==(dik=innerWidth<innerHeight)&&simdi){const u=simdi;simdi='';buda(0);al(u).then(n=>{A=B=n;simdi=u})}});boy();
return{al,get canli(){return P<1||zum>0},uyku(){cv.width=cv.height=1;buda(1)},uyan:boy,
 async goster(url,x,y,hizli){simdi=url;const n=await al(url);return bas=>{ if(!bas())return;A=B||n;B=n;temiz();P=hizli||A===n?1:0;O=[x,y];zum=hizli?0:1;}},
 ciz(t,dt,s){ // s: {v,k,c,bar,len,ara,dam,bas}
  if(!B)return;if(P<1){P=Math.min(1,P+dt/1.25);if(P===1){A=B;buda(1);temiz()}}zum=Math.max(0,zum-dt/5);
  if(dt>.024){if(++yav>45&&oran>.9){tavan=Math.max(.9,oran*.8);yav=0;boy()}}else yav=Math.max(0,yav-1);
  const d=cv.width/innerWidth,k=r=>r.map(x=>x*d);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,A.t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,B.t);
  gl.uniform1i(U.A,0);gl.uniform1i(U.B,1);gl.uniform1f(U.Z,1-zum*zum);gl.uniform4fv(U.Q,k([...s.q.slice(0,3),0]).slice(0,3).concat(s.q[3]));gl.uniform1f(U.S,s.s*d);gl.uniform3f(U.I,s.is[0]*d,s.is[1]*d,s.is[2]);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.D,d);gl.uniform1f(U.T,t);
  const e=1-Math.pow(1-P,2.2);gl.uniform1f(U.P,P<1?e:1);gl.uniform1f(U.V,s.v);gl.uniform1f(U.K,s.k);gl.uniform2f(U.Aa,A.a,B.a);gl.uniform4f(U.F,...A.f,...B.f);{const h=innerWidth<innerHeight?innerHeight*DH:Math.max(innerHeight*.5,Math.min(innerHeight*.95,s.h+24));ha=ha&&P<1?ha+(h-ha)*(1-Math.exp(-dt*5)):h;gl.uniform1f(U.H,ha*d)}gl.uniform2f(U.O,O[0]*d,O[1]*d);
  gl.uniform3fv(U.C,s.c);gl.uniform4fv(U.bar,k(s.bar));gl.uniform4fv(U.len,k(s.len));gl.uniform4fv(U.ara,k(s.ara));gl.uniform4fv(U.dam,k(s.dam));gl.uniform1f(U.bas,s.bas);
  gl.drawArrays(gl.TRIANGLES,0,3)},
 cv}})();
