// GitHub Pages dosyaları tarayıcıda 10 dakika tutulur. Veri dosyaları sürüm numarasıyla istenir; sayfa eskiyse kendini bir kez yeniler
(()=>{const S='@S@',D='@D@',F=fetch;self.fetch=(u,o)=>F(typeof u==='string'&&/^(hepsi\/|profil\/|games\.json)/.test(u)?u+'?v='+D:u,o);
let son=0;const bak=async()=>{son=Date.now();try{const r=await F('surum.txt?'+son,{cache:'no-store'}),t=(await r.text()).trim();if(!r.ok||!/^\w{10}$/.test(t)||t===S||sessionStorage.getItem('surum')===t)return;
 const y=await(await F(location.pathname,{cache:'reload'})).text();if(!y.includes(t))return;const p=document.getElementById('panel');if(document.querySelector('dialog[open]')||son<Date.now()-15e3&&p&&!p.hidden)return;sessionStorage.setItem('surum',t);location.reload()}catch{}};
bak();document.addEventListener('visibilitychange',()=>{const p=document.getElementById('panel');if(!document.hidden&&Date.now()-son>6e5&&p?.hidden)bak()})})();
