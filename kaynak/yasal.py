# Yasal bilgiler sayfaları: yasal.html (Türkçe) ve legal.html (İngilizce). yap.py çağırır.
HUKUK,DESTEK='gamerack.legal@gmail.com','gamerack.support@gmail.com'
GUN=('31 Aralık 2026','December 31, 2026')
IL=lambda a:f'<a href="mailto:{a}">{a}</a>'
TR=[('kosullar','Kullanım koşulları',f'''
<p>Gamerack, video oyunları için ücretsiz bir arşiv ve kişisel kütüphane sitesidir. Siteyi kullanarak bu koşulları kabul edersin. Kabul etmiyorsan siteyi kullanma.</p>
<h3>Sitenin ne olduğu</h3>
<p>Gamerack oyun satmaz, oyun dosyası, rom, crack ya da indirme bağlantısı sunmaz. Sitede reklam ve ücretli hizmet yoktur. Gamerack; Valve, Steam, YouTube, HowLongToBeat, Sony, Microsoft, Nintendo ya da herhangi bir oyun yayıncısıyla bağlantılı değildir, onlar tarafından onaylanmış ya da desteklenmiş değildir.</p>
<h3>Üyelik</h3>
<ul><li>Üye olmak için en az 13 yaşında olmalısın. Yaşadığın ülke daha yüksek bir yaş arıyorsa o yaş geçerlidir. 18 yaşından küçüksen velinin izni gerekir.</li><li>Şifreni korumak ve hesabından yapılanlar senin sorumluluğundadır.</li><li>Başka birinin ya da bir kurumun kimliğine bürünen kullanıcı adı alma.</li><li>Hesabını istediğin an, hesap pencerendeki “Hesabı sil” bölümünden silebilirsin.</li></ul>
<h3>Yasak olanlar</h3>
<ul><li>Hakaret, tehdit, taciz, nefret söylemi, müstehcen içerik ve yasa dışı paylaşımlar</li><li>Başkasının kişisel bilgilerini izinsiz paylaşmak</li><li>Hakkı sana ait olmayan bir resmi profil resmi yapmak ya da izinsiz içerik paylaşmak</li><li>Korsan oyun, hile ya da zararlı yazılım bağlantısı vermek</li><li>İstenmeyen toplu mesaj göndermek, siteyi otomatik araçlarla zorlamak, güvenliğini aşmaya çalışmak</li></ul>
<h3>Yazdıkların</h3>
<p>Yorumların, puanların ve profil resmin sana aittir ve sorumluluğu sendedir. Bunları paylaşarak, sitede gösterilmeleri için Gamerack’e ücretsiz ve yalnız bu amaçla sınırlı bir izin verirsin. Bu izin içeriği ya da hesabını sildiğinde sona erer.</p>
<h3>Uyarı ve engelleme</h3>
<p>Yönetici, bu koşullara aykırı içeriği kaldırabilir, üyeyi uyarabilir, hesabı süreli ya da süresiz kapatabilir. Haksız olduğunu düşünüyorsan <a href="#iletisim">iletişim</a> bölümünden itiraz edebilirsin.</p>
<h3>Bilgilerin doğruluğu</h3>
<p>Çıkış tarihleri, oyun süreleri, platformlar ve fiyat beklentileri bilgi amaçlıdır; hatalı ya da eski olabilir. Satın almadan önce oyunun resmî sayfasına bak. Site olduğu gibi sunulur; kesintisiz ya da hatasız çalışacağı garanti edilmez. Dış sitelere giden bağlantıların içeriği o sitelerin sorumluluğundadır.</p>
<p>Yasaların izin verdiği ölçüde, Gamerack sitenin kullanımından doğan dolaylı zararlardan sorumlu değildir. Bu madde, yasa gereği sınırlandırılamayan sorumlulukları ve tüketici haklarını etkilemez.</p>
<h3>Değişiklikler ve hukuk</h3>
<p>Koşullar değişirse bu sayfa ve üstündeki tarih güncellenir. Koşullara Türkiye Cumhuriyeti hukuku uygulanır. Yaşadığın ülkenin sana tanıdığı zorunlu haklar saklıdır.</p>'''),
('gizlilik','Gizlilik ve KVKK aydınlatma metni',f'''
<p>Bu metin 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun 10. maddesi ve Avrupa Birliği Genel Veri Koruma Tüzüğü (GDPR) gözetilerek hazırlandı. Veri sorumlusu Gamerack sitesinin işletmecisidir; {IL(HUKUK)} adresinden ulaşılır.</p>
<h3>Üye olmadan gezersen</h3>
<p>Senden ad ya da e-posta istenmez. Eklediğin oyunlar ve ayarların yalnız kendi tarayıcında tutulur. Sitede reklam ya da ziyaretçi ölçüm aracı yoktur.</p>
<h3>Üye olursan tutulan veriler</h3>
<div class="tb"><table><thead><tr><th>Veri</th><th>Neden</th><th>Kim görür</th></tr></thead><tbody>
<tr><td>E-posta ve şifre</td><td>Hesabını açmak, giriş yapman</td><td>E-postanı yalnız yönetici görür. Şifren okunamayacak biçimde (özetlenerek) saklanır, kimse göremez.</td></tr>
<tr><td>Kullanıcı adı, üyelik tarihi, profil resmi, rozetler</td><td>Üye sayfan</td><td>Herkes</td></tr>
<tr><td>Kütüphanen: oyunlar, durum, saat, puan</td><td>Sitenin ana işlevi</td><td>Seçimine göre herkes ya da yalnız sen. Gizlesen de yönetici toplam oyun ve saat sayını görür.</td></tr>
<tr><td>Yorumlar, zorluk ve fiyat tahminleri</td><td>Oyun sayfalarında göstermek</td><td>Herkes</td></tr>
<tr><td>Kişisel notların ve takip listen</td><td>Sana göstermek</td><td>Sitede yalnız sen</td></tr>
<tr><td>Mesajların ve engellediklerin</td><td>Üyeler arası mesajlaşma</td><td>Mesajı sitede gönderen ve alan görür</td></tr>
<tr><td>Uyarı ve engelleme kayıtları</td><td>Kuralları uygulamak</td><td>Sen ve yönetici</td></tr>
<tr><td>Son giriş zamanı, IP adresi gibi teknik kayıtlar</td><td>Güvenlik ve kötüye kullanımı önlemek</td><td>Yönetici ve altyapı sağlayıcısı</td></tr></tbody></table></div>
<p>Mesajlar ve notlar uçtan uca şifreli değildir. Veritabanını yöneten kişi teknik olarak bunlara erişebilir; bu erişim yalnız bakım, güvenlik ya da yasal zorunluluk için kullanılır. Mesajlarda şifre ya da banka bilgisi paylaşma.</p>
<h3>Hukuki sebep</h3>
<p>Hesap, kütüphane ve mesaj verileri üyelik sözleşmesinin kurulması ve yürütülmesi için; güvenlik ve kural kayıtları sitenin meşru menfaati için; yasal talepler ise hukuki yükümlülük için işlenir (KVKK m. 5/2, GDPR m. 6/1). Veriler, siteye yazdığın bilgilerden ve bağlantı kayıtlarından elektronik ortamda toplanır. Verilerin satılmaz ve reklam için kullanılmaz.</p>
<h3>Verilerin gittiği yerler</h3>
<ul><li><b>Supabase:</b> üyelik ve veritabanı hizmeti. Üye verileri burada tutulur.</li><li><b>GitHub Pages:</b> sitenin dosyalarını sunar; ziyaretçilerin IP adreslerini güvenlik için kaydeder.</li><li><b>Steam, YouTube ve GitHub görsel sunucuları:</b> bazı oyun görselleri doğrudan bu sunuculardan açılır. Tarayıcın bağlanırken IP adresin ve tarayıcı bilgin onlara ulaşır.</li></ul>
<p>Bu sağlayıcıların sunucuları yurt dışında olabilir; yani verilerin Türkiye dışına aktarılabilir. Fragman, mağaza ya da takvim düğmesine basarsan o sitenin kendi gizlilik kuralları geçerli olur. Veriler ayrıca, yasa gereği zorunlu olduğunda yetkili kurumlarla paylaşılır.</p>
<h3>Ne kadar saklanır</h3>
<p>Verilerin hesabın açık kaldığı sürece saklanır. Hesabını sildiğinde kütüphanen, notların, takip listen, yorumların, profil resmin, gönderdiğin ve aldığın mesajlar veritabanından silinir. Altyapı sağlayıcılarının yedekleri ve bağlantı kayıtları kendi süreleri dolunca silinir.</p>
<h3>Hakların</h3>
<p>KVKK’nın 11. maddesi ve GDPR’a göre verilerinin işlenip işlenmediğini öğrenme, bilgi ve kopya isteme, düzeltme, silme, aktarıldığı yerleri öğrenme, işlemeye itiraz etme ve zarar gördüysen giderilmesini isteme hakkın var. Kütüphane görünürlüğünü, profil resmini ve mesaj iznini hesap pencerenden değiştirebilir, hesabını oradan silebilirsin. Diğer istekler için {IL(HUKUK)} adresine, hesabının e-postasından yaz. Başvurular en geç 30 gün içinde ücretsiz yanıtlanır. Yanıttan memnun kalmazsan Kişisel Verileri Koruma Kurulu’na ya da ülkendeki veri koruma kurumuna şikâyette bulunabilirsin.</p>
<h3 id="cerez">Çerezler ve tarayıcı deposu</h3>
<p>Gamerack reklam ya da izleme çerezi kullanmaz. Tarayıcının yerel deposunda yalnız sitenin çalışması için gerekenler durur: oturumun, dil seçimin, süzme ayarların, kütüphanenin ve notlarının kopyası. Bunları tarayıcı ayarlarından silebilirsin; silersen oturumun kapanır, üye değilsen eklediğin oyunlar da gider.</p>'''),
('telif','Telif hakkı ve marka bildirimi',f'''
<p>Sitedeki oyun adları, logolar, kapak resimleri, afişler, ekran görüntüleri ve fragmanlar ilgili geliştiricilere, yayıncılara ve hak sahiplerine aittir. Gamerack bunlar üzerinde hak iddia etmez; görseller yalnız oyunu tanıtmak ve ayırt etmek için gösterilir.</p>
<p>Steam, Valve Corporation’ın; PlayStation, Sony Interactive Entertainment’ın; Xbox, Microsoft’un; Nintendo Switch, Nintendo’nun; YouTube, Google’ın markasıdır. Diğer tüm markalar sahiplerine aittir.</p>
<p>Gamerack adı, logosu ve sitenin kendi tasarımı bunların dışındadır. Yazı tipleri Gabarito ve Onest, SIL Open Font License ile kullanılır.</p>
<h3>Hak sahibiysen</h3>
<p>Bir içeriğin hakkını ihlal ettiğini düşünüyorsan {IL(HUKUK)} adresine yaz. 5846 sayılı Fikir ve Sanat Eserleri Kanunu ile ABD’deki DMCA kapsamındaki bildirimler incelenir ve haklı bulunan içerik gecikmeden kaldırılır. Bildirimde şunlar bulunsun:</p>
<ol><li>Hakkı ihlal edilen eserin adı ve sana ait olduğunu gösteren bilgi</li><li>Kaldırılmasını istediğin içeriğin sitedeki yeri: oyun adı ve sayfa bağlantısı</li><li>Hak sahibi ya da yetkili temsilcisi olarak adın ve sana ulaşılabilecek bir iletişim yolu</li><li>Kullanıma izin verilmediğine iyi niyetle inandığını ve bilgilerin doğru olduğunu belirten beyanın</li><li>İmzan ya da elektronik imzan</li></ol>
<h3>İtiraz</h3>
<p>Paylaştığın bir içerik yanlışlıkla kaldırıldıysa aynı yoldan, neden hakkın olduğunu açıklayarak itiraz edebilirsin. Başkalarının haklarını tekrar tekrar ihlal eden hesaplar kapatılır.</p>
<h3>Kaynaklar</h3>
<p>Oyun listesi ve görseller Steam mağaza sayfaları, libretro kapak arşivi, Wikipedia ve VGChartz’dan; süreler HowLongToBeat oyuncu verilerinden derlendi. Wikipedia metin ve listeleri Creative Commons Atıf-AynıLisanslaPaylaş lisansı altındadır.</p>'''),
('iletisim','İletişim',f'''
<ul><li><b>Telif, marka, KVKK ve diğer hukuki konular:</b> {IL(HUKUK)}</li><li><b>Hesap sorunları, içerik şikâyeti, uyarı ve engelleme itirazları, öneriler:</b> {IL(DESTEK)}</li></ul>
<p>Hesabınla ilgili yazıyorsan kullanıcı adını ekle, şifreni asla yazma. Bize yazdığın e-posta yalnız isteğini yanıtlamak için kullanılır. Hesabını silmek için yazman gerekmez: hesap pencerendeki “Hesabı sil” yeterlidir.</p>''')]
EN=[('terms','Terms of use',f'''
<p>Gamerack is a free video game archive and personal library site. By using the site you accept these terms. If you do not accept them, do not use the site.</p>
<h3>What the site is</h3>
<p>Gamerack does not sell games and does not offer game files, ROMs, cracks or download links. There are no ads or paid services. Gamerack is not affiliated with, endorsed by or sponsored by Valve, Steam, YouTube, HowLongToBeat, Sony, Microsoft, Nintendo or any game publisher.</p>
<h3>Membership</h3>
<ul><li>You must be at least 13 to join. If your country requires a higher age, that age applies. If you are under 18 you need a parent’s or guardian’s permission.</li><li>You are responsible for keeping your password safe and for what is done from your account.</li><li>Do not choose a username that impersonates another person or organization.</li><li>You can delete your account at any time under “Delete account” in your account window.</li></ul>
<h3>What is not allowed</h3>
<ul><li>Insults, threats, harassment, hate speech, obscene content and illegal posts</li><li>Sharing someone else’s personal information without permission</li><li>Using a profile picture or posting content you have no right to use</li><li>Links to pirated games, cheats or malware</li><li>Spam, overloading the site with automated tools, or trying to break its security</li></ul>
<h3>What you write</h3>
<p>Your reviews, ratings and profile picture belong to you and are your responsibility. By posting them you give Gamerack a free permission, limited to showing them on the site. It ends when you delete the content or your account.</p>
<h3>Warnings and bans</h3>
<p>The administrator may remove content that breaks these terms, warn a member, or close an account for a time or permanently. If you think this was a mistake, you can object through the <a href="#contact">contact</a> section.</p>
<h3>Accuracy</h3>
<p>Release dates, play times, platforms and price expectations are for information only and may be wrong or out of date. Check the game’s official page before you buy. The site is provided as is, with no guarantee that it will be uninterrupted or free of errors. External sites are responsible for their own content.</p>
<p>To the extent the law allows, Gamerack is not liable for indirect damages arising from use of the site. This does not affect liability that cannot be limited by law, or your consumer rights.</p>
<h3>Changes and law</h3>
<p>If the terms change, this page and the date at the top are updated. The laws of the Republic of Türkiye apply. Mandatory rights given to you by the country you live in are not affected.</p>'''),
('privacy','Privacy notice',f'''
<p>This notice was prepared with Türkiye’s Personal Data Protection Law No. 6698 (KVKK) and the EU General Data Protection Regulation (GDPR) in mind. The data controller is the operator of the Gamerack site, reachable at {IL(HUKUK)}.</p>
<h3>If you browse without an account</h3>
<p>You are not asked for a name or email. The games you add and your settings stay in your own browser. The site has no ads and no visitor analytics.</p>
<h3>Data kept if you join</h3>
<div class="tb"><table><thead><tr><th>Data</th><th>Why</th><th>Who sees it</th></tr></thead><tbody>
<tr><td>Email and password</td><td>To open your account and sign you in</td><td>Only the administrator sees your email. Your password is stored hashed, so nobody can read it.</td></tr>
<tr><td>Username, join date, profile picture, badges</td><td>Your member page</td><td>Everyone</td></tr>
<tr><td>Your library: games, status, hours, score</td><td>The main purpose of the site</td><td>Everyone or only you, as you choose. Even if hidden, the administrator sees your total number of games and hours.</td></tr>
<tr><td>Reviews, difficulty and price guesses</td><td>To show on game pages</td><td>Everyone</td></tr>
<tr><td>Your personal notes and watchlist</td><td>To show them to you</td><td>Only you on the site</td></tr>
<tr><td>Your messages and blocked members</td><td>Messaging between members</td><td>The sender and recipient see a message on the site</td></tr>
<tr><td>Warning and ban records</td><td>To apply the rules</td><td>You and the administrator</td></tr>
<tr><td>Technical records such as last sign-in time and IP address</td><td>Security and preventing abuse</td><td>The administrator and the infrastructure provider</td></tr></tbody></table></div>
<p>Messages and notes are not end-to-end encrypted. The person who manages the database can technically access them; that access is used only for maintenance, security or a legal obligation. Do not share passwords or bank details in messages.</p>
<h3>Legal basis</h3>
<p>Account, library and message data are processed to set up and perform the membership agreement; security and rule records for the site’s legitimate interests; legal requests to meet a legal obligation (KVKK art. 5/2, GDPR art. 6(1)). Data is collected electronically from what you enter and from connection logs. Your data is not sold and not used for advertising.</p>
<h3>Where data goes</h3>
<ul><li><b>Supabase:</b> membership and database service. Member data is stored here.</li><li><b>GitHub Pages:</b> serves the site’s files and logs visitors’ IP addresses for security.</li><li><b>Steam, YouTube and GitHub image servers:</b> some game images load directly from these servers. When your browser connects, they receive your IP address and browser details.</li></ul>
<p>These providers’ servers may be abroad, so your data may be transferred outside your country. If you press a trailer, store or calendar button, that site’s own privacy rules apply. Data is also shared with authorities when the law requires it.</p>
<h3>How long it is kept</h3>
<p>Your data is kept while your account is open. When you delete your account, your library, notes, watchlist, reviews, profile picture and the messages you sent and received are deleted from the database. Infrastructure providers’ backups and connection logs are deleted when their own retention periods end.</p>
<h3>Your rights</h3>
<p>Under KVKK art. 11 and the GDPR you can ask whether your data is processed, request information and a copy, have it corrected or deleted, learn where it was transferred, object to processing, and seek compensation for damage. You can change your library’s visibility, your profile picture and message permission in your account window, and delete your account there. For other requests, write to {IL(HUKUK)} from your account’s email address. Requests are answered free of charge within 30 days at the latest. If you are not satisfied with the answer, you can complain to the Turkish Personal Data Protection Board or the data protection authority in your country.</p>
<h3 id="cookies">Cookies and browser storage</h3>
<p>Gamerack uses no advertising or tracking cookies. Your browser’s local storage holds only what the site needs to work: your session, language choice, filter settings, and a copy of your library and notes. You can clear it in your browser settings; you will then be signed out, and if you are not a member the games you added will be lost.</p>'''),
('copyright','Copyright and trademark notice',f'''
<p>Game names, logos, covers, artwork, screenshots and trailers on this site belong to their respective developers, publishers and rights holders. Gamerack claims no rights over them; images are shown only to present and identify each game.</p>
<p>Steam is a trademark of Valve Corporation; PlayStation of Sony Interactive Entertainment; Xbox of Microsoft; Nintendo Switch of Nintendo; YouTube of Google. All other trademarks belong to their owners.</p>
<p>The Gamerack name, logo and the site’s own design are separate from these. The Gabarito and Onest typefaces are used under the SIL Open Font License.</p>
<h3>If you are a rights holder</h3>
<p>If you believe content infringes your rights, write to {IL(HUKUK)}. Notices under Turkish Law No. 5846 on Intellectual and Artistic Works and the US DMCA are reviewed, and content found to infringe is removed without delay. Please include:</p>
<ol><li>The name of the work and information showing that it is yours</li><li>Where the content is on the site: the game’s name and a page link</li><li>Your name as the rights holder or authorized representative, and a way to reach you</li><li>A statement that you believe in good faith the use is not authorized and that your information is accurate</li><li>Your signature or electronic signature</li></ol>
<h3>Objections</h3>
<p>If something you posted was removed by mistake, you can object the same way and explain why you have the right to use it. Accounts that repeatedly infringe others’ rights are closed.</p>
<h3>Sources</h3>
<p>The game list and images were compiled from Steam store pages, the libretro cover archive, Wikipedia and VGChartz; play times come from HowLongToBeat player data. Wikipedia text and lists are available under the Creative Commons Attribution-ShareAlike license.</p>'''),
('contact','Contact',f'''
<ul><li><b>Copyright, trademarks, privacy and other legal matters:</b> {IL(HUKUK)}</li><li><b>Account problems, content complaints, objections to warnings or bans, suggestions:</b> {IL(DESTEK)}</li></ul>
<p>If you are writing about your account, include your username and never your password. Your email is used only to answer your request. You do not need to write to delete your account: “Delete account” in your account window is enough.</p>''')]
CSS='''*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:20px}body{margin:0;background:radial-gradient(900px 600px at 85% -10%,#c9a24a40,#0000 70%),radial-gradient(700px 600px at -10% 40%,#2f6b6440,#0000 70%),#121114;background-attachment:fixed;color:#f7f4ef;font:17px/1.65 Onest,system-ui,sans-serif;color-scheme:dark;overflow-wrap:break-word}
a{color:#e6c676;text-underline-offset:3px}h1,h2,h3,.lg{font-family:Gabarito,Onest,sans-serif;font-weight:800;letter-spacing:-.02em;line-height:1.1;text-wrap:balance}
.k{max-width:1120px;margin:auto;padding:20px max(4vw,20px) 60px}header{display:flex;justify-content:space-between;align-items:center;gap:14px}.lg{display:flex;align-items:center;gap:11px;min-height:46px;color:inherit;text-decoration:none;font-size:27px}.lg svg{width:42px;height:42px}.lg g{fill:#d9b768}
.c{background:linear-gradient(#ffffff1f,#ffffff0d 45%,#ffffff14),#1a171a80;box-shadow:inset 0 0 0 1.5px #ffffff30,inset 0 1.5px 1px #ffffff73,0 12px 34px #0005}
.d{display:flex;border-radius:99px;padding:4px}.d a{min-width:44px;height:44px;display:grid;place-items:center;border-radius:99px;color:inherit;text-decoration:none;font-weight:650;font-size:15px}.d a[aria-current]{background:#f7f4ef;color:#121114}
h1{font-size:clamp(42px,8vw,84px);margin:clamp(34px,6vw,70px) 0 10px}.t{color:#cfcac6;margin:0 0 30px}
.g{display:grid;grid-template-columns:240px minmax(0,1fr);gap:clamp(24px,4vw,56px);align-items:start}nav.i{position:sticky;top:20px;border-radius:26px;padding:10px;display:grid}nav.i a{color:inherit;text-decoration:none;min-height:44px;display:flex;align-items:center;padding:8px 14px;border-radius:18px;font-weight:600;font-size:16px;line-height:1.3}nav.i a:hover{background:#ffffff1f}
section+section{margin-top:56px;padding-top:50px;border-top:1px solid #ffffff26}h2{font-size:clamp(28px,4vw,40px);margin:0 0 18px}h3{font-size:22px;margin:32px 0 8px}p,ul,ol{margin:0 0 14px;max-width:70ch}ul,ol{padding-left:22px}li{margin:5px 0}li::marker{color:#d9b768}
.tb{border-radius:20px;overflow:hidden;margin:16px 0 20px;box-shadow:inset 0 0 0 1.5px #ffffff26}table{border-collapse:collapse;width:100%;font-size:16px;line-height:1.45}th,td{text-align:left;vertical-align:top;padding:12px 16px}th{background:#ffffff1a}tbody tr+tr td{border-top:1px solid #ffffff1f}
.b{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:99px;color:inherit;text-decoration:none;font-weight:650;margin-top:40px}:focus-visible{outline:3px solid #e6c676;outline-offset:2px}
@media(max-width:800px){.g{grid-template-columns:minmax(0,1fr)}nav.i{position:static}thead{display:none}td{display:block;padding:2px 16px}td:first-child{padding-top:12px;font-weight:700}td:last-child{padding-bottom:12px;color:#cfcac6}tbody tr+tr td{border:0}tbody tr+tr td:first-child{border-top:1px solid #ffffff1f}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}'''
def yaz(site,logo):
    yt=open('yazi/yazi.css').read();yt='\n'.join(x for x in yt.split('\n') if x.startswith('@font-face'))
    for dil,L,ad,g,ana,on,geri,ac in(('tr',TR,'yasal.html',GUN[0],'./','Yasal bilgiler','Gamerack’e dön','Gamerack kullanım koşulları, gizlilik ve KVKK metni, telif bildirimi.'),('en',EN,'legal.html',GUN[1],'en.html','Legal information','Back to Gamerack','Gamerack terms of use, privacy notice and copyright notice.')):
        sec=lambda d,u,t,e:f'<a href="{u}" lang="{d}" hreflang="{d}" title="{e}"{" aria-current=true" if d==dil else ""}>{t}</a>'
        h=f'''<!DOCTYPE html><html lang="{dil}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{on} | Gamerack</title><meta name="description" content="{ac}"><link rel="icon" href="logo/simge.svg" type="image/svg+xml"><link rel="alternate" hreflang="tr" href="https://mygamerack.github.io/yasal.html"><link rel="alternate" hreflang="en" href="https://mygamerack.github.io/legal.html"><style>{yt}
{CSS}</style></head><body><div class="k"><header><a class="lg" href="{ana}">{logo}Gamerack</a><div class="d c">{sec('tr','yasal.html','TR','Türkçe')}{sec('en','legal.html','EN','English')}</div></header>
<h1>{on}</h1><p class="t">{'Son güncelleme' if dil=='tr' else 'Last updated'}: {g}</p><div class="g"><nav class="i c" aria-label="{'Bölümler' if dil=='tr' else 'Sections'}">'''+''.join(f'<a href="#{i}">{b}</a>' for i,b,_ in L)+'</nav><main>'+''.join(f'<section id="{i}"><h2>{b}</h2>{m}</section>' for i,b,m in L)+f'<a class="b c" href="{ana}">{geri}</a></main></div></div></body></html>'
        open(site+ad,'w').write(h)
