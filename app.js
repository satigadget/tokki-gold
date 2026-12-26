const el=id=>document.getElementById(id);
let en=location.search.includes('lang=en'),dark=false,page=0;
try{dark=localStorage.dark==='true'}catch{}
const t=(id,english)=>en?english:id;
const arrow=' <span aria-hidden="true">↗</span>';
function closeMenu(){el('nav').classList.remove('open');el('menu').setAttribute('aria-expanded','false')}
el('menu').onclick=()=>el('menu').setAttribute('aria-expanded',el('nav').classList.toggle('open'));
el('nav').onclick=closeMenu;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
function paint(){
 document.body.classList.toggle('dark',dark);
 el('theme').textContent=dark?'☀':'☾';
 el('theme').ariaLabel=dark?t('Mode terang','Light mode'):t('Mode gelap','Dark mode')
}
el('theme').onclick=()=>{dark=!dark;paint();try{localStorage.dark=dark}catch{}};
el('lang').onclick=()=>{en=!en;render();try{history.replaceState(null,'',location.pathname+'?lang='+document.documentElement.lang+location.hash)}catch{}};

/* nunchaku: dua candlestick (bull & bear) dihubungkan rantai */
const nunchaku=cls=>`<svg class="nun ${cls}" viewBox="0 0 220 220" aria-hidden="true"><defs><linearGradient id="gUp" x1="0" x2="1"><stop offset="0" stop-color="#5fe0b0"/><stop offset=".5" stop-color="#2fbf8f"/><stop offset="1" stop-color="#17866e"/></linearGradient><linearGradient id="gDn" x1="0" x2="1"><stop offset="0" stop-color="#ff9a82"/><stop offset=".5" stop-color="#f0745c"/><stop offset="1" stop-color="#b84a35"/></linearGradient></defs><path class="chain" d="M62 26 Q106 -14 150 30"/><circle class="ring" cx="62" cy="24" r="5"/><circle class="ring" cx="150" cy="28" r="5"/><g class="a"><line x1="62" y1="30" x2="62" y2="196"/><rect x="48" y="48" width="28" height="128" rx="6"/></g><g class="b"><line x1="150" y1="34" x2="150" y2="200"/><rect x="136" y="56" width="28" height="122" rx="6"/></g></svg>`;
/* toya kecil (staff) dari candlestick, untuk label bagian */
const staff='<svg class="staff" viewBox="0 0 58 10" aria-hidden="true"><line x1="0" y1="5" x2="58" y2="5"/><rect x="12" y="1" width="34" height="8" rx="2"/></svg>';
/* latar grafik candle bergerak di hero */
function candles(){
 let s=7,r=()=>(s=(s*9301+49297)%233280)/233280,y=220,g='';
 for(let i=0;i<70;i++){const o=y;y=Math.max(60,Math.min(340,y+(r()-.5)*70));const x=i*20+6,hi=Math.min(o,y)-r()*24-4,lo=Math.max(o,y)+r()*24+4;
  g+='<g class="'+(y<o?'up':'dn')+'"><path stroke-width="1.5" d="M'+(x+4)+' '+hi+'V'+lo+'"/><rect x="'+x+'" y="'+Math.min(o,y)+'" width="8" height="'+Math.max(2,Math.abs(o-y))+'"/></g>'}
 const one='<svg viewBox="0 0 1400 400" preserveAspectRatio="none">'+g+'</svg>';
 return '<div class="drift">'+one+one+'</div>'
}
const mini=up=>'<svg viewBox="0 0 10 22" aria-hidden="true"><path stroke="#1a1205" d="M5 0V22"/><rect x="1" y="'+(up?6:4)+'" width="8" height="'+(up?10:12)+'" fill="'+(up?'#17866e':'#b84a35')+'"/></svg>';
function sample(){
 let [title,p,ex]=lessons[2*page+Number(en)]
 el('sample').innerHTML='<small>'+t('CUPLIKAN','PREVIEW')+' &nbsp; 0'+(page+1)+' / 03</small><h3>'+title+'</h3><p>'+p+'</p><p>'+ex+'</p>';
 el('sample').style.animation='none';el('sample').offsetHeight;el('sample').style.animation='';
 el('dots').innerHTML=[0,1,2].map(i=>'<span'+(i===page?' class="on"':'')+'></span>').join('');
 el('prev').disabled=!page;el('next').disabled=page===2;
}
let io;
function reveal(){
 const items=document.querySelectorAll('.reveal');
 if(!('IntersectionObserver' in window)){items.forEach(x=>x.classList.add('in'));return}
 io&&io.disconnect();
 io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
 items.forEach(x=>io.observe(x));
}
function render(){
 const l=document.documentElement.lang=t('id','en');
 paint();closeMenu();
 document.title='Tokki Gold — '+t('Belajar Trading Emas XAUUSD untuk Pemula','Learn Gold (XAUUSD) Trading from Scratch');
 el('lang').textContent=en?'EN ⌄':'ID ⌄';el('lang').ariaLabel=t('Switch to English','Ganti ke Bahasa Indonesia');
 el('menu').ariaLabel='Menu';
 el('nav').innerHTML=['home','learn','research','book','story'].map((h,i)=>'<a href="#'+h+'">'+t(['Beranda','Belajar','Riset','E-book','Tentang'][i],['Home','Learn','Research','E-book','About'][i])+'</a>').join('');
 if(!en)el('nav').children[1].insertAdjacentHTML('afterend','<a href="belajar-smc/">Belajar SMC</a>');
 const guide=t('Belajar Gold dari Nol','Gold Trading for Beginners');
 const words=t(['SATU JURUS','DILATIH SERIBU KALI','XAUUSD','SMC','AMD','JAM SESI','ILMU DULU','CUAN KEMUDIAN'],['ONE TECHNIQUE','PRACTISED A THOUSAND TIMES','XAUUSD','SMC','AMD','SESSION TIMING','LEARN FIRST','EARN LATER']);
 const tick=words.map((w,i)=>'<span>'+w+mini(i%2===0)+'</span>').join('');
 const label=(n,txt)=>'<small class="tag">'+staff+' '+t('JURUS','LESSON')+' '+n+' &nbsp;/&nbsp; '+txt+'</small>';
 el('home').innerHTML=`
 <section class="hero"><div class="hero-bg" aria-hidden="true">${candles()}</div><div class="wrap hero-in">
 <div class="reveal"><h1><b></b>${t('Belajar Trading Emas (XAUUSD) dari Nol','Learn Gold (XAUUSD) Trading from Scratch')}</h1>
 <div class="slogan">${t('Ilmu Dulu,','Learn First,')}<br><em>${t('Cuan Kemudian.','Earn Later.')}</em></div>
 <p>${t('Belajar membaca pergerakan emas bersama Guru Tok dan muridnya, Ki. Mulai dari satu candle, latih satu jurus sampai matang, lalu uji pemahamanmu lewat data historis.','Learn to read gold price movements with Master Tok and his student Ki. Start with a single candle, practise one technique until it sticks, then test your ideas against historical data.')}</p>
 <div class="actions"><a class="btn" href="#learn">${t('Mulai belajar gratis','Start learning for free')} ↓</a>${t('<a class="link" href="belajar-smc/">Kenalan dengan SMC →</a>','<a class="link" href="#research">Explore research →</a>')}</div>
 <ul class="stats"><li><strong>19</strong>${t('halaman panduan','guide pages')}</li><li><strong>18</strong>${t('latihan','exercises')}</li><li><strong>2024–26</strong>${t('data XAUUSD','XAUUSD data')}</li></ul></div>
 <figure class="reveal d1"><div class="frame"><img src="maskot.jpg" width="1200" height="1120" alt="${t('Siluet Guru Tok dan muridnya, Ki, berlatih kungfu di hutan bambu','Silhouettes of Master Tok and his student Ki practising kung fu in a bamboo forest')}"></div><figcaption>✦ &nbsp; ${t('GURU TOK & KI','MASTER TOK & KI')}</figcaption>${nunchaku('')}</figure></div></section>
 <div class="ticker" aria-hidden="true"><div>${tick}${tick}</div></div>
 <div class="soft"><section class="wrap grid" id="learn"><div class="reveal">${label('01','STARTER GUIDE')}<h2>${guide}</h2><p>${t('Kenali perbedaan CFD dan spot tunai, dari emas fisik hingga kontrak. Pelajari faktor penggerak harga emas dan bandingkan posisi long dan short, sampai memilih broker dan jenis akun, lewat 18 latihan.','Compare cash spot gold and CFDs. Explore gold price drivers, long and short positions, brokers and account types with 18 exercises.')}</p>
 <a class="btn" href="guide-${l}.pdf" download>${t('Unduh PDF gratis','Download free PDF')} ↓</a><aside>19 ${t('halaman · Bahasa Indonesia · Tanpa login','pages · English · No sign-up')}</aside></div>
 <article class="scroll reveal d1"><span class="rod t"></span><div id="sample" aria-live="polite"></div><div class="pager"><div class="dots" id="dots"></div><button id="prev" aria-label="${t('Sebelumnya','Previous')}">←</button><button id="next" aria-label="${t('Berikutnya','Next')}">→</button></div><span class="rod b"></span></article></section></div>
 <div class="ink"><section class="wrap grid" id="research"><div class="reveal">${label('02',t('CATATAN RISET','RESEARCH NOTES'))}<h2>${t('Break Valid: Wick atau Close Candle?','Valid Break: Wick or Candle Close?')}</h2><p>${t('Ki melihat harga menembus puncak lama dan ingin langsung masuk. Guru Tok menyuruhnya menunggu penutupan candle. Pilih contoh di samping untuk melihat mengapa keduanya bisa membaca grafik yang sama secara berbeda.','Ki sees price cross the previous high and wants in right away. Master Tok tells him to wait for the close. Compare two cases to see how they can read the same chart differently.')}</p></div><article class="dojo reveal d1"><div id="chart"></div><div class="switch"><button id="wick">Wick</button><button id="close">Close</button></div><p id="note" aria-live="polite"></p><aside>${t('Ilustrasi buatan untuk belajar, bukan hasil uji historis.','Illustrative data for practice, not historical results.')}</aside></article></section></div>
 <div class="soft"><section class="wrap grid flip" id="quiz"><article class="dojo quiz reveal"><div class="qhead"><span id="qno"></span><span id="qscore"></span></div><div id="qchart"></div><div class="choices"><button id="qchoch">CHoCH</button><button id="qbos">BOS</button></div><p id="qnote" aria-live="polite"></p><div class="qfoot"><aside>${t('Ilustrasi buatan untuk belajar, bukan hasil uji historis.','Illustrative data for practice, not historical results.')}</aside><button id="qnext" class="qnext"></button></div></article><div class="reveal d1">${label('03',t('LATIHAN STRUKTUR','STRUCTURE DRILL'))}<h2>${t('Cara Membedakan BOS dan CHoCH','How to Tell BOS from CHoCH')}</h2><p>${t('Ki selalu buru-buru menebak. Guru Tok memberinya soal: lihat tren yang sedang berjalan, lalu tentukan apakah garis yang ditembus itu melanjutkan tren (BOS) atau tanda pertama tren berganti (CHoCH).','Ki always guesses too fast. Master Tok gives him a drill: read the current trend, then decide whether the broken level continues the trend (BOS) or is the first sign of a trend change (CHoCH).')}</p><ul class="legend"><li><b>BOS</b> ${t('Break of Structure: tembus searah tren.','Break of Structure: a break in the trend direction.')}</li><li><b>CHoCH</b> ${t('Change of Character: tembus pertama melawan tren.','Change of Character: the first break against the trend.')}</li></ul>${t('<p><a class="link" href="belajar-smc/">Pelajari istilah SMC lainnya →</a></p>','')}</div></section></div>
 <div class="navy">${nunchaku('')}<section class="wrap grid" id="book"><div class="coverwrap reveal"><img class="cover" src="cover.jpg" width="620" height="877" loading="lazy" alt="${t('Sampul ebook 3 Rahasia Trading Gold Konsisten','Cover of the e-book 3 Secrets to Consistent Gold Trading')}"></div><div class="reveal d1">${label('04','E-BOOK PREMIUM')}<h2>${t('3 Rahasia Trading Gold <em>Cuan</em> Konsisten','3 Secrets to Consistent Gold Trading')}</h2><p>${t('Satu jurus, dilatih seribu kali. SMC sebagai jurus utama, dibantu jam sesi dan pola AMD untuk membaca pasar. Ditulis santai dengan banyak perumpamaan, tetap berpijak pada data historis XAUUSD 2024–2026 dari MT5 (Exness).','One technique, practised a thousand times. SMC is the core technique, supported by session timing and AMD patterns to read the market. Written in a relaxed style with plenty of analogies, grounded in historical XAUUSD data from 2024–2026 (MT5, Exness).')}</p>
 <ul class="feat">${t(['142 halaman · 12 bab · 60 grafik dari data asli','Prosedur entry lengkap + checklist sebelum entry','Aturan berita NFP, CPI, FOMC','Manajemen risiko, termasuk modal Rp1–3 juta','12 kasus nyata: menang, kalah, dan yang dilewati'],['142 pages · 12 chapters · 60 charts from real data','Complete entry procedure + pre-entry checklist','News rules for NFP, CPI, FOMC','Risk management, including small accounts','12 real cases: wins, losses, and skipped setups']).map(x=>'<li>'+x+'</li>').join('')}</ul>
 ${config[l]?'<a class="btn" href="'+config[l]+'" target="_blank" rel="noopener">'+t('Beli e-book di Lynk','Buy English edition · USD')+arrow+'</a><aside class="pay">'+t('Pembayaran aman lewat Lynk · unduh di Member Area Lynk.id','')+'</aside>'+t('<p><a class="link" href="belajar-smc/">Belajar SMC: lihat isi e-book →</a></p>',''):'<span class="soon">'+t('Segera hadir · Edisi Indonesia (IDR)','Coming soon · English edition (USD)')+'</span>'}</div></section></div>
 <div class="soft"><section id="story" class="wrap grid"><div class="reveal">${label('05',t('TENTANG KAMI','OUR STORY'))}<h2>${t('Satu Jurus.<br><em>Seribu Kali.</em>','One Technique.<br><em>A Thousand Times.</em>')}</h2></div><div class="reveal d1"><p>${t('Tokki adalah nama perguruan kecil kami, tempat melatih kecakapan dan kebajikan dalam membaca pasar. Ki, si murid, cepat menebak arah harga. Guru Tok sabar mengajaknya menguji alasan dulu. Keduanya bisa keliru, dan dari situ mereka terus berlatih bersama, karena belajar trading sendirian kadang terasa sepi.','Tokki is our small training school, where skill and virtue meet market reading. Ki, the student, is quick to guess where price goes next. Master Tok patiently asks him to test the reasoning first. Both can be wrong, and that is why they keep training together, because studying the markets alone can feel lonely.')}</p><a class="link" href="${config.instagram}">@tokki_gold${arrow}</a> &nbsp; ${config.telegram?'<a class="link" href="'+config.telegram+'">Telegram '+arrow+'</a>':t('Telegram gratis segera hadir','Free Telegram group coming soon')}</div></section>
 <div class="wrap duo"><article class="char reveal"><span class="seal">TOK</span><div><span class="role">${t('SANG GURU','THE MASTER')}</span><h3>${t('Guru Tok','Master Tok')}</h3><p>${t('Sabar menunggu candle tutup. Lebih suka satu jurus yang matang daripada sepuluh jurus setengah jadi.','Waits patiently for the close. Prefers one well-trained technique over ten half-learned ones.')}</p></div></article><article class="char reveal d1"><span class="seal">KI</span><div><span class="role">${t('SANG MURID','THE STUDENT')}</span><h3>Ki</h3><p>${t('Cepat menebak arah harga. Kadang benar, kadang tersapu likuiditas, dan selalu mencatat pelajarannya.','Quick to guess the next move. Sometimes right, sometimes swept by liquidity, and always writes down the lesson.')}</p></div></article></div></div>`;
 el('prev').onclick=()=>{page--;sample()};el('next').onclick=()=>{page++;sample()};sample();
 function chart(close){
 el('chart').innerHTML='<svg viewBox="0 0 360 142" aria-hidden="true"><path stroke="#f2b649" opacity=".8" stroke-dasharray="4 4" d="M0 46H360"/>'+[100,85,70,90,105,87,70,close?25:58].map((y,i,a)=>{let o=a[i-1]||119,x=26+i*44;return '<g style="animation-delay:'+i*60+'ms" class="'+(o>y?'up':'dn')+'"><path d="M'+x+' '+(i===7?13:i===2?46:Math.min(o,y)-10)+'V'+(Math.max(o,y)+10)+'"/><path stroke-width="18" d="M'+x+' '+o+'V'+y+'"/></g>'}).join('')+'</svg>';
 el('wick').ariaPressed=String(!close);el('close').ariaPressed=String(close);
 el('note').textContent=close?t('Candle ditutup di atas puncak lama. Ini memenuhi kriteria penutupan, tetapi arah berikutnya tetap belum diketahui.','The candle closes above the previous high. It meets the close criterion. The next move remains unknown.'):t('Hanya sumbu yang melewati garis. Harga sudah kembali di bawah puncak lama saat candle ditutup.','Only the wick crosses the line. Price is back below the previous high at the close.')
 }
 el('wick').onclick=()=>chart(false);el('close').onclick=()=>chart(true);chart(false);
 quiz();
 document.querySelector('footer').innerHTML='<div class="wrap">© Tokki Gold &nbsp; · &nbsp; '+t('Materi edukasi. Trading berleverage berisiko tinggi. Hasil masa lalu tidak menjamin hasil mendatang.','Educational material. Leveraged trading is high risk. Past performance does not guarantee future results.')+' <a href="https://www.fca.org.uk/publication/research-notes/cryptoasset-regulation-consumer-decision-making-evidence-online-experiment-annex.pdf">FCA ↗</a></div>';
 reveal();
 analytics();
}
/* kuis CHoCH vs BOS: titik swing [x,y,label]; lvl = indeks swing yang ditembus; ans = jawaban benar */
const qs=[
 {p:[[20,140,''],[72,92,'H'],[112,122,'HL'],[164,62,'HH'],[206,100,'HL'],[300,28,'']],lvl:3,ans:'bos',
  id:'Tren naik: puncak dan lembah terus naik (HH, HL). Harga lalu menembus HH terakhir ke atas, searah tren. Itu BOS, tren naik berlanjut.',
  en:'Uptrend: higher highs and higher lows (HH, HL). Price then breaks the last HH upward, with the trend. That is a BOS, the uptrend continues.'},
 {p:[[20,145,''],[70,86,'H'],[110,114,'HL'],[160,52,'HH'],[202,88,'HL'],[244,66,'LH'],[310,142,'']],lvl:4,ans:'choch',
  id:'Tren naik, tapi puncak terakhir gagal membuat HH baru (LH). Harga lalu menembus HL terakhir ke bawah, melawan tren. Itu CHoCH, tanda pertama tren bisa berbalik turun.',
  en:'Uptrend, but the last high fails to make a new HH (LH). Price then breaks the last HL downward, against the trend. That is a CHoCH, the first sign the trend may turn down.'},
 {p:[[20,28,''],[70,88,'L'],[112,58,'LH'],[162,118,'LL'],[204,84,'LH'],[300,150,'']],lvl:3,ans:'bos',
  id:'Tren turun: puncak dan lembah terus turun (LH, LL). Harga menembus LL terakhir ke bawah, searah tren. Itu BOS, tren turun berlanjut.',
  en:'Downtrend: lower highs and lower lows (LH, LL). Price breaks the last LL downward, with the trend. That is a BOS, the downtrend continues.'},
 {p:[[20,26,''],[68,96,'L'],[110,66,'LH'],[158,128,'LL'],[200,92,'LH'],[242,116,'HL'],[310,36,'']],lvl:4,ans:'choch',
  id:'Tren turun, tapi lembah terakhir lebih tinggi (HL). Harga lalu menembus LH terakhir ke atas, melawan tren. Itu CHoCH, tanda pertama tren bisa berbalik naik.',
  en:'Downtrend, but the last low is higher (HL). Price then breaks the last LH upward, against the trend. That is a CHoCH, the first sign the trend may turn up.'},
 {p:[[20,40,''],[66,100,'L'],[106,70,'LH'],[150,126,'LL'],[192,90,'LH'],[234,120,'HL'],[278,74,'HH'],[316,96,'HL'],[350,50,'']],lvl:6,ans:'bos',
  id:'CHoCH sudah terjadi lebih dulu saat LH ditembus, jadi tren sudah berganti naik. Tembusan HH berikutnya searah tren baru, maka ini BOS.',
  en:'A CHoCH already happened when the LH broke, so the trend is now up. The next break of the HH follows the new trend, so this is a BOS.'}
];
let qi=0,qok=0,qdone=0,qans=false;
function quiz(){
 const q=qs[qi],pts=q.p,last=pts[pts.length-1],prev=pts[pts.length-2],L=pts[q.lvl],ly=L[1];
 const k=(ly-prev[1])/(last[1]-prev[1]),cx=prev[0]+k*(last[0]-prev[0]);
 const body=pts.slice(0,-1).map(p=>p[0]+' '+p[1]).join(' L');
 const tag=p=>p[2]?'<text x="'+p[0]+'" y="'+(p[2].startsWith('H')&&p[2]!=='HL'||p[2]==='LH'||p[2]==='H'?p[1]-10:p[1]+18)+'">'+p[2]+'</text>':'';
 el('qchart').innerHTML='<svg viewBox="0 0 360 170" aria-hidden="true"><path class="lvl" d="M'+L[0]+' '+ly+'H352"/><path class="price" d="M'+body+'"/><path class="brk" pathLength="1" d="M'+prev[0]+' '+prev[1]+'L'+last[0]+' '+last[1]+'"/>'+pts.slice(1,-1).map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5"/>').join('')+'<g class="tags">'+pts.map(tag).join('')+'<text class="big" x="'+(cx>250?cx-10:cx+10)+'" text-anchor="'+(cx>250?'end':'start')+'" y="'+(ly+(last[1]<ly?-8:18))+'">'+(q.ans==='bos'?'BOS':'CHoCH')+'</text></g><circle class="hit" cx="'+cx+'" cy="'+ly+'" r="7"/></svg>';
 el('qno').textContent=t('Soal ','Drill ')+(qi+1)+' / '+qs.length;
 el('qscore').textContent=t('Skor ','Score ')+qok+' / '+qdone;
 el('qnote').textContent=t('Garis emas putus-putus = level yang ditembus. Ini BOS atau CHoCH?','Dashed gold line = the level that breaks. Is this a BOS or a CHoCH?');
 el('qnext').textContent=qi===qs.length-1?t('Ulangi ↺','Restart ↺'):t('Soal berikutnya →','Next drill →');
 el('qnext').hidden=true;qans=false;
 ['qchoch','qbos'].forEach(id=>{const b=el(id);b.className='';b.disabled=false;b.onclick=()=>answer(id==='qchoch'?'choch':'bos')});
}
function answer(a){
 if(qans)return;qans=true;const q=qs[qi],ok=a===q.ans;qdone++;if(ok)qok++;
 el('q'+q.ans).className='right';if(!ok)el('q'+a).className='wrong';
 ['qchoch','qbos'].forEach(id=>el(id).disabled=true);
 el('qchart').firstChild.classList.add('done');
 el('qscore').textContent=t('Skor ','Score ')+qok+' / '+qdone;
 el('qnote').innerHTML='<strong>'+(ok?t('Tepat! ','Correct! '):t('Belum tepat. ','Not quite. '))+'</strong>'+(en?q.en:q.id)+(!en&&qi===qs.length-1?'<span class="qcta">Skor kamu '+qok+'/'+qs.length+'. Mau paham SMC lebih dalam? <a class="link" href="belajar-smc/">Lihat penjelasannya →</a></span>':'');
 el('qnext').hidden=false;
 el('qnext').onclick=()=>{qi=(qi+1)%qs.length;if(!qi){qok=0;qdone=0}quiz()};
}
function analytics(){
 if(!/^G-[A-Z0-9]+$/.test(config.ga)||window.dataLayer)return;
 function start(){window.dataLayer=[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',config.ga);const s=document.createElement('script');s.src='https://www.googletagmanager.com/gtag/js?id='+config.ga;document.head.append(s)}
 const f=document.querySelector('footer');
 f.insertAdjacentHTML('beforeend','<div class="wrap">'+t('Izinkan Google Analytics mengukur klik PDF dan kategori perangkat dengan cookie?','Allow Google Analytics cookies to measure PDF clicks and device category?')+' <button id="yes">'+t('Izinkan','Allow')+'</button> <button id="no">'+t('Tolak','Decline')+'</button></div>');
 el('yes').onclick=()=>{start();el('yes').parentNode.remove()};el('no').onclick=()=>el('no').parentNode.remove()
}
const lessons=[["Mengenal XAUUSD", "XAU adalah kode emas dan USD berarti dolar AS. Harga di layar menunjukkan nilai satu troy ounce emas dalam dolar. Produk CFD mengikuti perubahan harga tanpa memberikan kepemilikan emas fisik.", "Jika harga berubah dari 2.300 menjadi 2.302, selisihnya 2 dolar per troy ounce. Hasil transaksi juga bergantung pada ukuran posisi dan biaya.", "Catat simbol, mata uang dan jenis produk di akun demo."], ["Reading XAUUSD", "XAU represents gold and USD stands for US dollars. The quote shows the dollar price of one troy ounce of gold. A CFD tracks changes in price without giving you ownership of physical gold.", "A move from 2,300 to 2,302 is a change of two dollars per troy ounce. The result of a trade also depends on position size and costs.", "Find the symbol, currency and product type on a demo account."], ["Aplikasi untuk belajar", "MetaTrader 5 (MT5) adalah aplikasi untuk melihat grafik dan memakai akun demo dari broker. Penulis memakai MT5 dengan data harga dari broker Exness untuk riset buku ini.", "Kamu bebas memilih aplikasi lain. TradingView menyediakan grafik dan fitur Paper Trading untuk berlatih dengan uang virtual tanpa deposit. Kamu juga bisa cukup mengamati grafik.", "Buka grafik XAUUSD. Pilih M15, lalu catat sumber harga dan waktu satu candle yang sudah selesai."], ["Apps for practice", "MetaTrader 5 (MT5) lets you study charts and use a broker's demo account. The author used MT5 with prices from the broker Exness for the research in this book.", "You can choose another app. TradingView offers charts and Paper Trading with virtual funds and no deposit. You can also just observe the chart.", "Open an XAUUSD chart. Select M15 and record the price source and time of one completed candle."], ["Membandingkan broker", "Broker menyediakan akun dan menetapkan ketentuan transaksi. Dua contoh untuk ditelusuri di Indonesia ialah MIFX (PT Monex Investindo Futures) dan HSB (PT Handal Semesta Berjangka).", "Semua nama di sini hanya contoh. Kamu bebas memilih. Periksa nama badan hukum, izin produk dan alamat situs di regulator yang berwenang di negaramu. Di Indonesia, mulai dari cek legalitas Bappebti untuk pialang berjangka.", "Bandingkan akun demo, ukuran kontrak, spread, komisi dan biaya inap. Apa satu hal yang belum jelas dari informasi tiap broker?"], ["Comparing brokers", "A broker provides accounts and sets trading conditions. Two examples to research in Indonesia are MIFX (PT Monex Investindo Futures) and HSB (PT Handal Semesta Berjangka).", "All names are examples only. Check the legal entity, website and product permissions with the relevant regulator in your country. In Indonesia, the Bappebti registry is a starting point for futures brokers.", "Compare demo access, contract size, spreads, commissions and overnight fees. What is one detail you still need to clarify for each broker?"]];render()


