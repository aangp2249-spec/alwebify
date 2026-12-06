/* =========================================================
   ALwebify — fungsi bersama
   - Bahasa ID/EN: teks Inggris ada di atribut data-en pada HTML
   - Nomor WhatsApp: ubah konstanta WA di bawah
   ========================================================= */
const WA = '6285196127858';
const WA_SHOW = '+62 851-9612-7858';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Bahasa ---------- */
let LANG = (() => {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'id') return q;
  try { return localStorage.getItem('alw_lang') || 'id'; } catch (e) { return 'id'; }
})();
const L = (id, en) => (LANG === 'en' ? en : id);

function applyLang() {
  document.documentElement.lang = LANG;
  const root = document.documentElement;
  if (root.dataset.titleEn) {
    if (!root.dataset.titleId) root.dataset.titleId = document.title;
    document.title = LANG === 'en' ? root.dataset.titleEn : root.dataset.titleId;
  }
  $$('[data-en]').forEach(el => {
    if (el.dataset.id === undefined) el.dataset.id = el.innerHTML;
    el.innerHTML = LANG === 'en' ? el.dataset.en : el.dataset.id;
  });
  $$('[data-en-ph]').forEach(el => {
    if (el.dataset.idPh === undefined) el.dataset.idPh = el.placeholder;
    el.placeholder = LANG === 'en' ? el.dataset.enPh : el.dataset.idPh;
  });
  $$('[data-en-aria]').forEach(el => {
    if (el.dataset.idAria === undefined) el.dataset.idAria = el.getAttribute('aria-label') || '';
    el.setAttribute('aria-label', LANG === 'en' ? el.dataset.enAria : el.dataset.idAria);
  });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === LANG));
  setWaLinks();
  document.dispatchEvent(new CustomEvent('langchange'));
}
$$('.lang button').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.lang === LANG) return;
  LANG = b.dataset.lang;
  try { localStorage.setItem('alw_lang', LANG); } catch (e) {}
  applyLang();
}));

/* ---------- WhatsApp ---------- */
const waUrl = text => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text);
function setWaLinks() {
  $$('[data-wa]').forEach(a => {
    const custom = a.dataset.waText;
    a.href = waUrl(custom || L('Halo ALwebify, saya mau konsultasi pembuatan website.', 'Hi ALwebify, I would like to discuss building a website.'));
    a.target = '_blank'; a.rel = 'noopener';
  });
  $$('[data-wa-show]').forEach(el => (el.textContent = WA_SHOW));
}

/* ---------- Navigasi ---------- */
const hdr = $('#hdr'), burger = $('#burger');
if (burger) {
  burger.addEventListener('click', () => { const o = hdr.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  $$('#menu a').forEach(a => a.addEventListener('click', () => { hdr.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));
}
const onScroll = () => hdr && hdr.classList.toggle('scrolled', scrollY > 20);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* sorotan kursor di kartu */
document.addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.card');
  if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', e.clientX - r.left + 'px');
  c.style.setProperty('--my', e.clientY - r.top + 'px');
});

/* ---------- Mockup ilustrasi untuk hero beranda ---------- */
const SERIF = 'Fraunces,Georgia,serif', SANS = '"Plus Jakarta Sans","Segoe UI",sans-serif';
const MOCKS = [
 {k:'senja',brand:'Kopi Senja',bg:'#1C130F',ink:'#F3E3CF',ac:'#E9A15B',aci:'#1C130F',dk:'#3A2A21',ff:SERIF,al:'left',nav:['Beranda','Menu','Lokasi'],cta:'Pesan',h:'Seduh pelan, nikmati sore.',p:'Kopi lokal pilihan, diseduh barista berpengalaman.',b:'Lihat Menu',c1:'Biji kopi dari 12 daerah Nusantara',c2:'Manual brew',s:'4,9★',sl:'Rating pelanggan',pos:'center 60%'},
 {k:'gerak',brand:'FitRun',bg:'#FFFFFF',ink:'#111111',ac:'#FF5A3C',aci:'#FFFFFF',dk:'#111111',ff:SANS,al:'center',nav:['Event','Rute','Komunitas'],cta:'Daftar ↗',h:'Lari lebih jauh, bersama komunitas.',p:'Event lari 5K, 10K, dan 21K setiap bulan di kota Anda.',b:'Daftar Event',c1:'Kategori 5K hingga half marathon',c2:'Fun Run',s:'21K',sl:'Half marathon',pos:'center 40%'},
 {k:'nusantara',brand:'BATIK NARA',bg:'#FBF7F1',ink:'#3B2B26',ac:'#C9A15A',aci:'#2B1E19',dk:'#3B2B26',ff:SERIF,al:'left',nav:['Wanita','Pria','Promo'],cta:'Tas (2)',h:'Koleksi Nusantara, diskon 20%.',p:'Busana batik modern untuk acara formal dan harian.',b:'Belanja Sekarang',c1:'Gratis ongkir ke seluruh Indonesia',c2:'Dress Parang',s:'4,9★',sl:'Ulasan pembeli',pos:'center 22%'}
];
function mkHTML(t) {
  const img = 'img/' + t.k + '.jpg';
  return '<div class="mk ' + (t.al === 'left' ? 'left' : '') + '" style="--mbg:' + t.bg + ';--mink:' + t.ink + ';--mac:' + t.ac + ';--maci:' + t.aci + ';--mdk:' + t.dk + ';--mff:' + t.ff.replace(/"/g, "'") + '"><div class="mk-in">'
   + '<div class="mk-nav"><b>' + t.brand + '</b><span class="mk-pills">' + t.nav.map(x => '<i>' + x + '</i>').join('') + '</span><em>' + t.cta + '</em></div>'
   + '<div class="mk-hero" style="background-image:url(' + img + ');background-position:' + t.pos + '"><div class="mk-cap"><h5>' + t.h + '</h5><p>' + t.p + '</p><span>' + t.b + '</span></div>'
   + '<div class="mk-chip"><i style="background:#F2C4A0"></i><i style="background:#8D6E63"></i><i style="background:#FFD54F"></i>Pelanggan puas</div></div>'
   + '<div class="mk-row"><div class="mk-c dk">' + t.c1 + '</div><div class="mk-c ph" style="background-image:url(' + img + ');background-position:right 70%"><span>' + t.c2 + '</span></div><div class="mk-c st"><strong>' + t.s + '</strong><small>' + t.sl + '</small></div></div>'
   + '</div></div>';
}
const framed = t => '<div class="frame"><div class="bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">' + t.brand.toLowerCase().replace(/[^a-z]/g, '') + '.id</div></div>' + mkHTML(t) + '</div>';
$$('[data-mock]').forEach(el => { const t = MOCKS.find(m => m.k === el.dataset.mock); if (t) el.innerHTML = framed(t); });

/* ---------- Data tema ----------
   Pratinjau langsung diambil dari demo tema (wp-themes.com), gambar kecil dari ts.w.org.
   Untuk menambah tema: tambahkan baris baru dengan slug tema, nama, kategori, gambar, dan deskripsi. */
const CATS = {
  all: ['Semua', 'All'],
  bisnis: ['Bisnis & Jasa', 'Business & Services'],
  properti: ['Properti & Konstruksi', 'Property & Construction'],
  toko: ['Toko Online', 'Online Store'],
  sehat: ['Kesehatan & Kecantikan', 'Health & Beauty'],
  edukasi: ['Pendidikan & Fitness', 'Education & Fitness'],
  wisata: ['Wisata & Kuliner', 'Travel & Food'],
  kreatif: ['Kreatif & Portofolio', 'Creative & Portfolio']
};
const catName = k => L(...CATS[k]);
const THEMES = [
 {k:'elastra',n:'Elastra',cats:['bisnis'],img:'elastra/screenshot.png',d:['Tegas dan profesional dengan foto besar. Cocok untuk konsultan dan perusahaan jasa.','Bold and professional with large photos. For consultants and service firms.']},
 {k:'unibiz',n:'Unibiz',cats:['bisnis'],img:'unibiz/screenshot.jpg',d:['Modern dengan aksen ungu. Pas untuk bisnis jasa, agensi, dan startup.','Modern with purple accents. For service businesses, agencies and startups.']},
 {k:'sydney',n:'Sydney',cats:['bisnis'],img:'sydney/screenshot.png',d:['Hero gelap yang elegan dan daftar layanan. Cocok untuk agensi dan perusahaan.','Elegant dark hero with service list. For agencies and companies.']},
 {k:'astra',n:'Astra',cats:['bisnis','toko'],img:'astra/screenshot.jpg',d:['Ceria dan penuh warna dengan ilustrasi. Serbaguna untuk usaha kecil sampai toko online.','Cheerful and colourful with illustrations. Versatile from small business to online store.']},
 {k:'neve',n:'Neve',cats:['bisnis','kreatif'],img:'neve/screenshot.png',d:['Bersih dan modern dengan kartu foto. Cocok untuk studio digital dan usaha jasa.','Clean and modern with photo cards. For digital studios and service businesses.']},
 {k:'solace',n:'Solace',cats:['bisnis'],img:'solace/screenshot.jpg',d:['Minimalis dengan angka pencapaian dan logo klien. Pas untuk membangun kepercayaan.','Minimal with stats and client logos. Great for building trust.']},
 {k:'neve-fse',n:'Neve Block',cats:['bisnis'],img:'neve-fse/screenshot.png',d:['Ringan dan rapi dengan nuansa biru. Cocok untuk company profile sederhana.','Light and tidy in blue tones. For a simple company profile.']},
 {k:'consultinggrove-dark',n:'Grove Dark',cats:['bisnis'],img:'consultinggrove-dark/screenshot.png',d:['Gelap dan berwibawa. Cocok untuk kantor hukum, konsultan, dan lembaga.','Dark and authoritative. For law firms, consultants and institutions.']},
 {k:'spexo',n:'Spexo',cats:['bisnis'],img:'spexo/screenshot.png',d:['Ilustrasi teknologi yang segar. Pas untuk perusahaan IT dan layanan digital.','Fresh tech illustrations. For IT companies and digital services.']},
 {k:'saaslauncher',n:'SaaS Launcher',cats:['bisnis'],img:'saaslauncher/screenshot.png',d:['Gelap futuristik dengan tampilan dasbor. Cocok untuk aplikasi dan produk digital.','Futuristic dark with dashboard visuals. For apps and digital products.']},
 {k:'raft',n:'Raft',cats:['bisnis'],img:'raft/screenshot.png',d:['Sederhana dengan ilustrasi ramah. Pas untuk landing page dan usaha baru.','Simple with friendly illustrations. For landing pages and new businesses.']},
 {k:'klay',n:'Klay',cats:['kreatif','bisnis'],img:'klay/screenshot.png',d:['Gelap dengan huruf besar dan aksen hijau neon. Cocok untuk agensi kreatif.','Dark with big type and neon green accents. For creative agencies.']},
 {k:'webrand-lite',n:'Webrand',cats:['kreatif'],img:'webrand-lite/screenshot.jpg',d:['Dramatis dan berani untuk agensi branding dan studio kreatif.','Dramatic and bold for branding agencies and creative studios.']},
 {k:'creative-minimalist',n:'Minimalist',cats:['kreatif','bisnis'],img:'creative-minimalist/screenshot.png',d:['Krem lembut dan tipografi elegan. Cocok untuk desainer dan butik jasa.','Soft cream with elegant type. For designers and boutique services.']},
 {k:'ona-architecture',n:'Ona',cats:['properti'],img:'ona-architecture/screenshot.jpg',d:['Foto rumah besar dan mewah. Cocok untuk arsitek, developer, dan kontraktor.','Large luxury home photos. For architects, developers and contractors.']},
 {k:'altus-architecture',n:'Altus',cats:['properti'],img:'altus-architecture/screenshot.png',d:['Modern dan gelap untuk biro arsitektur dan konstruksi.','Modern and dark for architecture and construction firms.']},
 {k:'intrace',n:'Intrace',cats:['properti'],img:'intrace/screenshot.jpg',d:['Elegan untuk desain interior, furnitur, dan properti.','Elegant for interior design, furniture and real estate.']},
 {k:'kitchio-lite',n:'Kitchio',cats:['properti','toko'],img:'kitchio-lite/screenshot.jpg',d:['Hangat dan rapi untuk kitchen set, mebel, dan interior.','Warm and tidy for kitchen sets, furniture and interiors.']},
 {k:'elite-electrician',n:'Elite Pro',cats:['properti','bisnis'],img:'elite-electrician/screenshot.png',d:['Untuk jasa teknik: listrik, bengkel, renovasi, dan perawatan.','For trade services: electrical, workshops, renovation and maintenance.']},
 {k:'homelancer',n:'HomeLancer',cats:['properti','bisnis'],img:'homelancer/screenshot.png',d:['Lengkap dengan formulir penawaran. Cocok untuk jasa rumah dan kontraktor.','Complete with a quote form. For home services and contractors.']},
 {k:'solstice',n:'Solstice',cats:['properti','bisnis'],img:'solstice/screenshot.png',d:['Gelap dengan tombol telepon menonjol. Pas untuk jasa AC dan servis panggilan.','Dark with a prominent call button. For AC and on-call services.']},
 {k:'solar-business-kit',n:'Solaris',cats:['properti','bisnis'],img:'solar-business-kit/screenshot.png',d:['Hijau dan segar untuk energi surya, industri, dan kontraktor.','Fresh green for solar energy, industry and contractors.']},
 {k:'envo-blocks-store',n:'Envo Store',cats:['toko'],img:'envo-blocks-store/screenshot.png',d:['Toko online lengkap dengan kategori dan banner promo.','A complete online store with categories and promo banners.']},
 {k:'hello-commerce',n:'Homeward',cats:['toko'],img:'hello-commerce/screenshot.png',d:['Toko minimalis untuk produk handmade, dekorasi, dan gaya hidup.','A minimal store for handmade, décor and lifestyle products.']},
 {k:'the-coffee-shop',n:'Coffee Shop',cats:['wisata'],img:'the-coffee-shop/screenshot.png',d:['Hangat dengan foto suasana. Cocok untuk kafe, resto, dan bakery.','Warm with ambience photos. For cafés, restaurants and bakeries.']},
 {k:'savara-lite',n:'Savara',cats:['wisata'],img:'savara-lite/screenshot.jpg',d:['Mewah dengan huruf serif. Cocok untuk hotel, villa, dan resort.','Luxurious serif style. For hotels, villas and resorts.']},
 {k:'tourze-lite',n:'Tourze',cats:['wisata'],img:'tourze-lite/screenshot.jpg',d:['Untuk agen travel dan paket wisata dengan daftar destinasi.','For travel agents and tour packages with destination lists.']},
 {k:'oasis-wellness-and-spa',n:'Oasis',cats:['sehat'],img:'oasis-wellness-and-spa/screenshot.png',d:['Tenang dan mewah untuk spa, salon, dan klinik kecantikan.','Calm and luxurious for spas, salons and beauty clinics.']},
 {k:'therapy-coach',n:'Therapy',cats:['sehat'],img:'therapy-coach/screenshot.png',d:['Lembut dan ramah untuk psikolog, terapis, dan klinik.','Soft and friendly for psychologists, therapists and clinics.']},
 {k:'happiness-coach',n:'Happiness',cats:['sehat','kreatif'],img:'happiness-coach/screenshot.png',d:['Hangat untuk coach, konselor, dan layanan personal.','Warm for coaches, counsellors and personal services.']},
 {k:'online-courses-fse',n:'Courses',cats:['edukasi'],img:'online-courses-fse/screenshot.png',d:['Untuk kursus, bimbel, sekolah, dan pelatihan online.','For courses, tutoring, schools and online training.']},
 {k:'online-training',n:'Training',cats:['edukasi'],img:'online-training/screenshot.png',d:['Gelap dan energik untuk gym, personal trainer, dan kelas olahraga.','Dark and energetic for gyms, personal trainers and fitness classes.']},
 {k:'inspiro',n:'Inspiro',cats:['kreatif'],img:'inspiro/screenshot.png',d:['Sinematik dengan foto layar penuh untuk production house dan videografer.','Cinematic full-screen visuals for production houses and videographers.']},
 {k:'the-photograph',n:'Photograph',cats:['kreatif'],img:'the-photograph/screenshot.png',d:['Untuk fotografer, MUA, dan bisnis kreatif berbasis portofolio.','For photographers, make-up artists and portfolio-based businesses.']},
 {k:'wedding-photography-nook',n:'Wedding',cats:['kreatif','wisata'],img:'wedding-photography-nook/screenshot.png',d:['Romantis untuk wedding organizer, fotografer pernikahan, dan venue.','Romantic for wedding organisers, wedding photographers and venues.']},
 {k:'the-entertainer',n:'Creator',cats:['kreatif'],img:'the-entertainer/screenshot.png',d:['Personal branding untuk kreator konten, pembicara, dan penulis.','Personal branding for content creators, speakers and writers.']}
];
const tImg = t => 'https://ts.w.org/wp-content/themes/' + t.img;
const tLive = t => 'https://wp-themes.com/' + t.k + '/';
const tUrl = t => 'tema.html?t=' + t.k;
const byKey = k => THEMES.find(t => t.k === k);

/* ---------- Pilihan tema (♥) ---------- */
const ICON = {
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" stroke-linejoin="round"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};
let shortlist = (() => { try { return JSON.parse(localStorage.getItem('alw_tema2') || '[]').filter(byKey); } catch (e) { return []; } })();
const saveShort = () => { try { localStorage.setItem('alw_tema2', JSON.stringify(shortlist)); } catch (e) {} };
const themeLabel = k => { const t = byKey(k); return t ? L('Tema ', 'Theme ') + t.n : k; };
const pickMsg = ks => L('Halo ALwebify, saya tertarik dengan tema: ', 'Hi ALwebify, I like these themes: ') + ks.map(themeLabel).join(', ') + L('. Bisa dibantu konsultasi?', '. Could we discuss my website?');
function toggleShort(k) {
  shortlist = shortlist.includes(k) ? shortlist.filter(x => x !== k) : [...shortlist, k];
  saveShort(); renderShort();
  $$('[data-fav="' + k + '"]').forEach(b => b.setAttribute('aria-pressed', shortlist.includes(k)));
}
function renderShort() {
  const bar = $('#shortlist'); if (!bar) return;
  const n = shortlist.length;
  bar.classList.toggle('show', n > 0); document.body.classList.toggle('has-shortlist', n > 0);
  $('#slCount').textContent = n;
  $('#slNames').innerHTML = '<b>' + L('Pilihan Anda: ', 'Your picks: ') + '</b>' + shortlist.map(themeLabel).join(', ');
  $('#slSend').href = waUrl(pickMsg(shortlist));
}
document.addEventListener('click', e => { const f = e.target.closest('[data-fav]'); if (f) { e.preventDefault(); toggleShort(f.dataset.fav); } });
const card = t => {
  const on = shortlist.includes(t.k);
  return '<article class="gitem" id="' + t.k + '">'
    + '<a class="thumb" href="' + tUrl(t) + '" aria-label="' + L('Lihat tema ', 'View theme ') + t.n + '"><img src="' + tImg(t) + '" alt="" loading="lazy" width="1200" height="900"><div class="ov"><span>' + ICON.eye + L('Lihat semua tampilan', 'See full theme') + '</span></div></a>'
    + '<div class="row1"><div><h3>' + L('Tema ', 'Theme ') + t.n + '</h3><span class="cat">' + t.cats.map(catName).join(' · ') + '</span></div>'
    + '<button class="fav" type="button" data-fav="' + t.k + '" aria-pressed="' + on + '" aria-label="' + L('Simpan ke pilihan', 'Save to shortlist') + '">' + ICON.heart + '</button></div>'
    + '<p>' + L(...t.d) + '</p>'
    + '<a class="btn sm ghost" href="' + tUrl(t) + '">' + L('Lihat tema', 'View theme') + ICON.arrow + '</a>'
    + '</article>';
};

/* dinding tema bergerak di hero beranda */
function renderWall() {
  const w = $('#wall'); if (!w) return;
  const pick = ['elastra','ona-architecture','the-coffee-shop','savara-lite','unibiz','oasis-wellness-and-spa','online-training','sydney','kitchio-lite','therapy-coach','tourze-lite','klay','intrace','the-photograph','envo-blocks-store','solstice'].map(byKey).filter(Boolean);
  const half = Math.ceil(pick.length / 2);
  $$('.wall-row', w).forEach((row, i) => {
    const list = pick.slice(i * half, (i + 1) * half);
    const html = list.map(t => '<a class="wall-item" href="' + tUrl(t) + '" tabindex="-1"><img src="' + tImg(t) + '" alt="" loading="' + (i ? 'lazy' : 'eager') + '"><span>' + L('Tema ', 'Theme ') + t.n + '</span></a>').join('');
    row.innerHTML = '<div class="wall-track">' + html + html + '</div>';
  });
}
renderWall();
document.addEventListener('langchange', renderWall);

/* tema unggulan di beranda */
function renderFeatured() {
  const box = $('#themesFeatured'); if (!box) return;
  box.innerHTML = ['elastra', 'ona-architecture', 'the-coffee-shop'].map(byKey).map(t =>
    '<a class="tcard" href="' + tUrl(t) + '"><div class="frame"><div class="bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">' + L('tema-', 'theme-') + t.k.split('-')[0] + '</div></div><img src="' + tImg(t) + '" alt="" loading="lazy" width="1200" height="900" style="width:100%;aspect-ratio:4/3;object-fit:cover;object-position:top"></div>'
    + '<div class="meta"><b>' + L('Tema ', 'Theme ') + t.n + '</b><span>' + catName(t.cats[0]) + '</span></div><p>' + L(...t.d) + '</p></a>').join('');
}
renderFeatured();
document.addEventListener('langchange', renderFeatured);

/* ---------- Galeri tema (tema.html) ---------- */
const gal = $('#gallery');
if (gal) {
  let cat = new URLSearchParams(location.search).get('kat') || 'all', q = '';
  if (!CATS[cat]) cat = 'all';
  function renderChips() {
    $('#chips').innerHTML = Object.keys(CATS).map(k => '<button type="button" data-c="' + k + '" aria-pressed="' + (k === cat) + '">' + catName(k) + (k === 'all' ? ' <i>' + THEMES.length + '</i>' : '') + '</button>').join('');
    $$('#chips button').forEach(b => b.onclick = () => { cat = b.dataset.c; renderChips(); renderGallery(); });
  }
  function renderGallery() {
    const list = THEMES.filter(t => (cat === 'all' || t.cats.includes(cat)) && (!q || (t.n + ' ' + L(...t.d) + ' ' + t.cats.map(catName).join(' ')).toLowerCase().includes(q)));
    gal.innerHTML = list.length ? list.map(card).join('') : '<p class="empty">' + L('Tidak ada tema yang cocok. Coba kata lain.', 'No matching themes. Try another word.') + '</p>';
    document.dispatchEvent(new CustomEvent('gallery:render'));
  }
  $('#q').addEventListener('input', e => { q = e.target.value.trim().toLowerCase(); renderGallery(); });
  renderChips(); renderGallery();
  document.addEventListener('langchange', () => { renderChips(); renderGallery(); });
}

/* ---------- Jendela pratinjau tema (tema.html) ----------
   Mode: live (tema asli bisa di-scroll), desktop, tablet, hp.
   Berganti otomatis dengan garis progres; berhenti saat pengunjung memilih sendiri. */
const tv = $('#tv');
if (tv) {
  const stage = $('#tvStage'), dev = $('#tvDev'), frame = $('#tvFrame'), sheet = $('#tvSheet');
  const MODES = {
    live:    { w: 0,    h: 0,    dur: 9000, t: ['Tema asli, tampil langsung', 'The real theme, live'], s: ['Scroll di dalam pratinjau untuk melihat semua bagian.', 'Scroll inside the preview to see every section.'] },
    desktop: { w: 1440, h: 900,  dur: 5500, t: ['Rapi di layar desktop', 'Sharp on desktop screens'], s: ['Tampilan lebar untuk laptop dan komputer.', 'A wide layout for laptops and computers.'] },
    tablet:  { w: 820,  h: 1180, dur: 5500, t: ['Pas di tablet', 'Fits tablets'], s: ['Tata letak menyesuaikan otomatis.', 'The layout adapts automatically.'] },
    phone:   { w: 390,  h: 844,  dur: 6500, t: ['Siap di HP', 'Ready for phones'], s: ['Sebagian besar pengunjung datang dari HP.', 'Most visitors arrive on a phone.'] }
  };
  const ORDER = Object.keys(MODES);
  const CAP_ICO = { live: '#i-eye', desktop: '#i-desktop', tablet: '#i-tablet', phone: '#i-phone' };
  let cur = null, mode = 'live', auto = true, lastMove = -1e9, raf = 0, t0 = 0, elapsed = 0, lastFocus = null;
  /* jendela dipindah ke luar <main> supaya selalu di atas menu */
  document.body.append(tv); const slb = $('#shortlist'); if (slb) document.body.append(slb);

  function layout() {
    const m = MODES[mode], W = stage.clientWidth, H = stage.clientHeight;
    let w, h, sc, top = '50%';
    if (mode === 'live') { w = W; h = H; sc = 1; }
    else {
      w = m.w; h = m.h;
      const maxW = W * (mode === 'desktop' ? 0.8 : 0.9), maxH = (H - 90) * (mode === 'desktop' ? 0.86 : 0.94);
      sc = Math.min(maxW / w, maxH / h);
      top = ((H - 70) / 2) + 'px';
    }
    stage.style.setProperty('--w', w + 'px'); stage.style.setProperty('--h', h + 'px');
    stage.style.setProperty('--sc', sc); stage.style.setProperty('--top', top);
  }
  function setMode(k, byUser) {
    mode = k; stage.dataset.mode = k;
    if (byUser) auto = false;
    $$('#tvTools [data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === k));
    $('#tvCapIco').innerHTML = '<svg><use href="' + CAP_ICO[k] + '"/></svg>';
    $('#tvCapT').textContent = L(...MODES[k].t); $('#tvCapS').textContent = L(...MODES[k].s);
    layout(); elapsed = 0; t0 = performance.now();
    if (!auto) $('#tvProg').style.width = '0';
  }
  function tick(now) {
    raf = requestAnimationFrame(tick);
    if (!auto) return;
    if (now - lastMove < 2500) { t0 = now - elapsed; return; }
    elapsed = now - t0;
    const d = MODES[mode].dur;
    $('#tvProg').style.width = Math.min(100, elapsed / d * 100) + '%';
    if (elapsed >= d) setMode(ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length]);
  }
  function fill() {
    const t = cur; if (!t) return;
    $('#tvTitle').textContent = L('Tema ', 'Theme ') + t.n;
    $('#tvBadges').innerHTML = '<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6 9 17l-5-5"/></svg>' + L('Bisa disesuaikan', 'Customisable') + '</span><span>' + L('Responsif', 'Responsive') + '</span>' + t.cats.map(c => '<span>' + catName(c) + '</span>').join('');
    $('#tvDesc').textContent = L(...t.d) + ' ' + L('Warna, logo, foto, dan semua isi diganti sesuai bisnis Anda. Teks dan foto di pratinjau hanya contoh.', 'Colours, logo, photos and all content are replaced with your business. Text and photos in the preview are samples.');
    $('#tvTags').innerHTML = [...t.cats.map(catName), L('Ramah HP', 'Mobile-friendly'), L('Siap SEO', 'SEO-ready'), L('Tombol WhatsApp', 'WhatsApp button')].map(x => '<span>' + x + '</span>').join('');
    $('#tvPick').href = waUrl(pickMsg([t.k]));
    const f = $('#tvFav'); f.dataset.fav = t.k; f.setAttribute('aria-pressed', shortlist.includes(t.k));
    const sim = THEMES.filter(x => x !== t && x.cats.some(c => t.cats.includes(c)));
    const rest = THEMES.filter(x => x !== t && !sim.includes(x));
    const list = sim.concat(rest).slice(0, 8);
    $('#tvCount').textContent = list.length;
    $('#tvRail').innerHTML = list.map(x => '<button type="button" data-open="' + x.k + '"><img src="' + tImg(x) + '" alt="" loading="lazy" width="1200" height="900"><b>' + x.n + '<small>' + catName(x.cats[0]) + '</small></b></button>').join('');
    $('#tvCapT').textContent = L(...MODES[mode].t); $('#tvCapS').textContent = L(...MODES[mode].s);
  }
  function open(k, push) {
    const t = byKey(k); if (!t) return;
    const first = tv.hidden;
    if (first) lastFocus = document.activeElement;
    cur = t; auto = true;
    stage.classList.remove('loaded');
    $('#tvBg').src = tImg(t); $('#tvShot').src = tImg(t);
    frame.src = tLive(t);
    fill();
    tv.hidden = false; document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => { tv.classList.add('open'); setMode('live'); });
    tv.scrollTop = 0;
    if (push !== false) history.pushState({ t: k }, '', 'tema.html?t=' + k);
    cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
    if (first) setTimeout(() => $('#tvClose').focus(), 50);
  }
  function close(push) {
    tv.classList.remove('open'); cancelAnimationFrame(raf);
    setTimeout(() => { tv.hidden = true; frame.src = 'about:blank'; sheet.classList.remove('full'); }, 350);
    document.body.style.overflow = '';
    if (push !== false) history.pushState({}, '', 'tema.html');
    if (lastFocus) lastFocus.focus();
  }
  const step = d => { const i = THEMES.indexOf(cur); open(THEMES[(i + d + THEMES.length) % THEMES.length].k); };

  frame.addEventListener('load', () => { if (frame.src !== 'about:blank') stage.classList.add('loaded'); });
  $$('#tvTools [data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode, true)));
  $('#tvFull').addEventListener('click', () => { sheet.classList.toggle('full'); setTimeout(layout, 50); });
  $('#tvClose').addEventListener('click', () => close());
  $('#tvPrev').addEventListener('click', () => step(-1));
  $('#tvNext').addEventListener('click', () => step(1));
  /* jeda sebentar saat kursor bergerak di atas pratinjau; sentuhan di HP menghentikan pergantian otomatis */
  stage.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') lastMove = performance.now(); });
  stage.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && !e.target.closest('.tv-tools')) { auto = false; $('#tvProg').style.width = '0'; } });
  tv.addEventListener('click', e => {
    if (e.target === tv) return close();
    const o = e.target.closest('[data-open]'); if (o) open(o.dataset.open);
  });
  $$('.tv-arrows button').forEach((b, i) => b.addEventListener('click', () => $('#tvRail').scrollBy({ left: (i ? 1 : -1) * $('#tvRail').clientWidth * 0.9, behavior: 'smooth' })));
  $('#tvCopy').addEventListener('click', e => {
    const b = e.currentTarget, url = location.origin + location.pathname.replace(/[^/]*$/, '') + 'tema.html?t=' + cur.k;
    const done = () => { $('span', b).textContent = L('Link tersalin', 'Link copied'); setTimeout(() => ($('span', b).textContent = L('Salin link', 'Copy link')), 1800); };
    navigator.clipboard ? navigator.clipboard.writeText(url).then(done, done) : done();
  });
  addEventListener('keydown', e => {
    if (tv.hidden) return;
    if (e.key === 'Escape') { if (sheet.classList.contains('full')) { sheet.classList.remove('full'); layout(); } else close(); }
    if (e.key === 'ArrowRight' && !e.target.closest('input')) step(1);
    if (e.key === 'ArrowLeft' && !e.target.closest('input')) step(-1);
    if (e.key === 'Tab') { /* fokus tetap di dalam jendela */
      const f = $$('button,a[href]', sheet).filter(x => x.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  addEventListener('resize', () => { if (!tv.hidden) layout(); });
  addEventListener('popstate', () => { const k = new URLSearchParams(location.search).get('t'); k ? open(k, false) : (!tv.hidden && close(false)); });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="tema.html?t="]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || tv.contains(a)) return;
    e.preventDefault(); open(new URL(a.href).searchParams.get('t'));
  });
  document.addEventListener('langchange', fill);
  const start = new URLSearchParams(location.search).get('t');
  if (start) open(start, false);
}
renderShort();
document.addEventListener('langchange', renderShort);

/* ---------- Solusi bertab (layanan.html) ---------- */
const art = (bg, fg, acc, label) => `<svg viewBox="0 0 320 220"><rect width="320" height="220" fill="${bg}"/><rect x="20" y="20" width="280" height="22" rx="6" fill="#fff" opacity=".9"/><circle cx="34" cy="31" r="5" fill="${acc}"/><rect x="46" y="28" width="50" height="6" rx="3" fill="${fg}"/><text x="24" y="82" font-family="Plus Jakarta Sans,sans-serif" font-size="17" font-weight="800" fill="${fg}">${label}</text><rect x="24" y="94" width="150" height="6" rx="3" fill="${fg}" opacity=".25"/><rect x="24" y="106" width="110" height="6" rx="3" fill="${fg}" opacity=".25"/><rect x="24" y="124" width="76" height="22" rx="6" fill="${acc}"/><rect x="24" y="162" width="84" height="40" rx="8" fill="#fff"/><rect x="118" y="162" width="84" height="40" rx="8" fill="#fff"/><rect x="212" y="162" width="84" height="40" rx="8" fill="#fff"/><circle cx="250" cy="98" r="34" fill="${acc}" opacity=".25"/><circle cx="250" cy="98" r="18" fill="${acc}"/></svg>`;
const SVC_NAME = { landing: ['Landing Page', 'Landing Page'], company: ['Company Profile', 'Company Profile'], toko: ['Toko Online', 'Online Store'], custom: ['Web Custom', 'Custom Web'] };
const SOL = {
  promo: { t: ['Landing page untuk promosi', 'A landing page for promotion'], p: ['Satu halaman fokus yang mengarahkan pengunjung iklan untuk langsung menghubungi Anda atau membeli.', 'One focused page that turns ad visitors into chats and buyers.'], l: [['Cocok untuk iklan Meta, Google, dan TikTok', 'Built for Meta, Google and TikTok ads'], ['Tombol WhatsApp di setiap bagian', 'WhatsApp button in every section'], ['Selesai dalam hitungan hari', 'Ready in a matter of days']], rec: 'landing', a: art('#FFF1EE', '#1A1A2E', '#FF5A3C', 'Promo') },
  profil: { t: ['Company profile yang kredibel', 'A credible company profile'], p: ['Website resmi yang menjelaskan siapa Anda, layanan apa yang ditawarkan, dan mengapa klien harus memilih Anda.', 'An official site that explains who you are, what you offer and why clients should choose you.'], l: [['Halaman profil, layanan, portofolio, kontak', 'Profile, services, portfolio and contact pages'], ['Email bisnis dengan nama domain sendiri', 'Business email on your own domain'], ['Panel admin untuk ubah konten', 'Admin panel to edit content']], rec: 'company', a: art('#E6F1FF', '#0F2747', '#3BA3FF', 'Profil') },
  jual: { t: ['Toko online milik sendiri', 'Your own online store'], p: ['Pelanggan memilih produk, membayar, dan Anda menerima notifikasi pesanan tanpa potongan komisi marketplace.', 'Customers pick, pay and you get order alerts, with no marketplace commission.'], l: [['Katalog produk dengan filter kategori', 'Product catalog with category filters'], ['Pembayaran transfer bank dan QRIS', 'Bank transfer and QRIS payments'], ['Cek ongkir dan notifikasi ke WhatsApp', 'Shipping rates and WhatsApp alerts']], rec: 'toko', a: art('#FBF7F1', '#3B2B26', '#9C5B3A', 'Koleksi') },
  custom: { t: ['Web custom sesuai kebutuhan', 'Custom web built around you'], p: ['Website dengan fitur khusus yang mengikuti alur kerja bisnis Anda, bukan sebaliknya.', 'A website with special features that follows your workflow, not the other way round.'], l: [['Fitur dan alur kerja dirancang khusus', 'Features and flows designed for you'], ['Panel admin dengan hak akses bertingkat', 'Admin panel with role-based access'], ['Integrasi dengan sistem atau aplikasi lain', 'Integration with other systems or apps']], rec: 'custom', a: art('#EEF2FA', '#0D1B34', '#1554F0', 'Sistem') }
};
if ($('#p-sol')) {
  let cur = 'promo';
  const stabs = $$('.sol-tabs button');
  const showSol = k => {
    cur = k; const s = SOL[k];
    stabs.forEach(b => { const on = b.dataset.sol === k; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on) $('#p-sol').setAttribute('aria-labelledby', b.id); });
    $('#solTitle').textContent = L(...s.t); $('#solText').textContent = L(...s.p); $('#solPlan').textContent = L(...SVC_NAME[s.rec]);
    $('#solList').innerHTML = s.l.map(x => '<li><svg><use href="#i-check"/></svg>' + L(...x) + '</li>').join('');
    $('#solArt').innerHTML = s.a;
    $('#solLink').href = 'kontak.html?layanan=' + s.rec;
  };
  stabs.forEach((b, i) => {
    b.addEventListener('click', () => showSol(b.dataset.sol));
    b.addEventListener('keydown', e => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault(); const n = stabs[(i + (e.key === 'ArrowDown' ? 1 : stabs.length - 1)) % stabs.length]; n.focus(); showSol(n.dataset.sol);
    });
  });
  showSol(cur);
  document.addEventListener('langchange', () => showSol(cur));
}

/* ---------- Formulir konsultasi → WhatsApp ---------- */
const form = $('#form');
if (form) {
  const tsel = form.tema;
  const fillTema = () => {
    const keep = tsel.value;
    const opts = [['', L('Belum memilih', 'Not chosen yet')]].concat(THEMES.map(t => [t.k, L('Tema ', 'Theme ') + t.n + ' · ' + catName(t.cats[0])]));
    tsel.innerHTML = opts.map(([v, n]) => '<option value="' + v + '">' + n + '</option>').join('');
    tsel.value = keep;
  };
  fillTema();
  const qs = new URLSearchParams(location.search);
  if (qs.get('layanan')) form.layanan.value = qs.get('layanan');
  if (qs.get('tema')) tsel.value = qs.get('tema');
  else if (shortlist[0]) tsel.value = shortlist[0];
  document.addEventListener('langchange', fillTema);

  form.addEventListener('submit', e => {
    e.preventDefault();
    const nama = form.nama.value.trim();
    if (!nama) { form.nama.classList.add('err'); form.nama.focus(); return; }
    form.nama.classList.remove('err');
    const usaha = form.usaha.value.trim();
    const lay = form.layanan.options[form.layanan.selectedIndex].text;
    const tema = tsel.value ? themeLabel(tsel.value) : L('Belum memilih', 'Not chosen yet');
    const extra = shortlist.length > 1 ? '\n' + L('Tema lain yang saya suka: ', 'Other themes I like: ') + shortlist.map(themeLabel).join(', ') : '';
    const msg = L(
      `Halo ALwebify, saya ${nama}${usaha ? ` dari ${usaha}` : ''}.\nLayanan: ${lay}\nTema: ${tema}${extra}\n\n${form.pesan.value.trim() || 'Mohon info lebih lanjut.'}`,
      `Hi ALwebify, I'm ${nama}${usaha ? ` from ${usaha}` : ''}.\nService: ${lay}\nTheme: ${tema}${extra}\n\n${form.pesan.value.trim() || 'Please send me more information.'}`
    );
    window.open(waUrl(msg), '_blank', 'noopener');
  });
}

/* ---------- Grafik interaktif (gaya shadcn "Area Chart – Interactive") ---------- */
const chartEl = $('#chart');
if (chartEl) {
  /* data ilustrasi 90 hari, dibuat tetap (bukan data klien nyata) */
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const DAYS = 90, start = new Date(2026, 8, 7);
  const DATA = Array.from({ length: DAYS }, (_, i) => {
    const trend = 1 + i / DAYS * 1.6, wk = [0.85, 1, 1.05, 1.08, 1.1, 1.2, 0.95][i % 7];
    const v = Math.round((180 + rnd() * 90) * trend * wk);
    return { d: new Date(start.getTime() + i * 864e5), v, c: Math.round(v * (0.05 + rnd() * 0.035)), o: Math.round(v * (0.012 + rnd() * 0.01)) };
  });
  const SERIES = [
    { k: 'v', n: ['Pengunjung', 'Visitors'], c: 'var(--chart-1)' },
    { k: 'c', n: ['Klik WhatsApp', 'WhatsApp clicks'], c: 'var(--chart-2)' },
    { k: 'o', n: ['Pesanan', 'Orders'], c: 'var(--chart-3)' }
  ];
  let range = 30, active = 'v';
  const W = 720, H = 260, P = { l: 8, r: 8, t: 10, b: 26 };
  const fmt = n => n.toLocaleString(LANG === 'en' ? 'en-US' : 'id-ID');
  const fdate = (d, long) => d.toLocaleDateString(LANG === 'en' ? 'en-US' : 'id-ID', long ? { day: 'numeric', month: 'long' } : { day: 'numeric', month: 'short' });
  const smooth = pts => { /* kurva monoton sederhana */
    let d = 'M' + pts[0][0] + ',' + pts[0][1];
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], mx = (x0 + x1) / 2; d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`; }
    return d;
  };
  function draw(animate) {
    const rows = DATA.slice(-range), s = SERIES.find(x => x.k === active);
    const max = Math.max(...rows.map(r => r[active])) * 1.12;
    const x = i => P.l + i * (W - P.l - P.r) / (rows.length - 1), y = v => P.t + (1 - v / max) * (H - P.t - P.b);
    const pts = rows.map((r, i) => [x(i), y(r[active])]);
    const line = smooth(pts), area = line + ` L${x(rows.length - 1)},${H - P.b} L${x(0)},${H - P.b} Z`;
    const ticks = 5, every = Math.ceil(rows.length / ticks);
    let g = '';
    for (let i = 0; i < 4; i++) { const yy = P.t + i * (H - P.t - P.b) / 3; g += `<line class="gl" x1="${P.l}" x2="${W - P.r}" y1="${yy}" y2="${yy}"/>`; }
    const labels = rows.map((r, i) => (i % every === 0 && i < rows.length - 2) ? `<text class="ax" x="${x(i)}" y="${H - 6}" text-anchor="${i === 0 ? 'start' : 'middle'}">${fdate(r.d)}</text>` : '').join('');
    chartEl.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${L('Grafik ', 'Chart of ') + L(...s.n)}">
      <defs><linearGradient id="fillG" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" style="stop-color:${s.c};stop-opacity:.45"/><stop offset="95%" style="stop-color:${s.c};stop-opacity:0"/></linearGradient>
      <clipPath id="clipG"><rect id="clipR" x="0" y="0" width="${animate ? 0 : W}" height="${H}"/></clipPath></defs>
      ${g}<g clip-path="url(#clipG)"><path d="${area}" fill="url(#fillG)"/><path d="${line}" fill="none" style="stroke:${s.c}" stroke-width="2"/></g>
      ${labels}<line id="hv" y1="${P.t}" y2="${H - P.b}" stroke="rgba(255,255,255,.25)" opacity="0"/><circle id="hd" r="5" style="fill:${s.c}" stroke="#0A0A0A" stroke-width="2" opacity="0"/>
      <rect x="0" y="0" width="${W}" height="${H}" fill="transparent" id="hit"/></svg><div class="chart-tip" id="tip"></div>`;
    if (animate) {
      const r = $('#clipR');
      if (window.anime) anime({ targets: r, width: [0, W], duration: 1400, easing: 'easeOutExpo' }); else r.setAttribute('width', W);
    }
    const svg = $('svg', chartEl), tip = $('#tip'), hv = $('#hv'), hd = $('#hd');
    const move = e => {
      const b = svg.getBoundingClientRect(), px = (e.clientX - b.left) / b.width * W;
      const i = Math.max(0, Math.min(rows.length - 1, Math.round((px - P.l) / ((W - P.l - P.r) / (rows.length - 1))))), r = rows[i];
      hv.setAttribute('x1', x(i)); hv.setAttribute('x2', x(i)); hv.setAttribute('opacity', 1);
      hd.setAttribute('cx', x(i)); hd.setAttribute('cy', y(r[active])); hd.setAttribute('opacity', 1);
      tip.innerHTML = '<b>' + fdate(r.d, true) + '</b>' + SERIES.map(z => `<div><span><i style="background:${z.c}"></i>${L(...z.n)}</span><em>${fmt(r[z.k])}</em></div>`).join('');
      tip.style.left = Math.max(80, Math.min(b.width - 80, x(i) / W * b.width)) + 12 + 'px';
      tip.style.top = (y(r[active]) / H * b.height) + 20 + 'px'; tip.style.opacity = 1;
    };
    const leave = () => { tip.style.opacity = 0; hv.setAttribute('opacity', 0); hd.setAttribute('opacity', 0); };
    $('#hit', chartEl).addEventListener('pointermove', move);
    $('#hit', chartEl).addEventListener('pointerleave', leave);
    /* angka KPI */
    $$('#kpis button').forEach(b => {
      const k = b.dataset.k, sum = rows.reduce((a, r) => a + r[k], 0), z = SERIES.find(q => q.k === k);
      b.setAttribute('aria-pressed', k === active);
      $('small', b).innerHTML = `<i style="background:${z.c}"></i>${L(...z.n)}`;
      const el = $('strong', b), from = +el.dataset.v || 0; el.dataset.v = sum;
      if (window.anime && animate !== false) { const o = { n: from }; anime({ targets: o, n: sum, round: 1, duration: 900, easing: 'easeOutExpo', update: () => (el.textContent = fmt(o.n)) }); }
      else el.textContent = fmt(sum);
    });
  }
  $$('#range button').forEach(b => b.addEventListener('click', () => { range = +b.dataset.r; $$('#range button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(true); }));
  $$('#kpis button').forEach(b => b.addEventListener('click', () => { active = b.dataset.k; draw(true); }));
  window.__drawChart = draw;
  draw(false);
  document.addEventListener('langchange', () => draw(false));
}

/* ---------- Judul hero (kata per kata, untuk animasi) ---------- */
const HERO = {
  id: { lines: ['Website yang', 'bikin bisnis Anda', '{r}'], rot: ['tampil beda.', 'dipercaya.', 'makin laku.', 'mudah dicari.'] },
  en: { lines: ['Websites that', 'make your business', '{r}'], rot: ['stand out.', 'look trusted.', 'sell more.', 'easy to find.'] }
};
function renderHero() {
  const h = $('#heroTitle'); if (!h) return;
  const c = HERO[LANG];
  h.innerHTML = '<span class="sr">' + c.lines.join(' ').replace('{r}', c.rot[0]) + '</span>'
    + c.lines.map(l => '<span class="line" aria-hidden="true">' + l.split(' ').map(w => w === '{r}'
    ? '<span class="w rotator serif">' + c.rot.map(r => '<span class="grad">' + r + '</span>').join('') + '</span>'
    : '<span class="w">' + w + '</span>').join(' ') + '</span>').join('');
}
renderHero();
document.addEventListener('langchange', () => { renderHero(); document.dispatchEvent(new CustomEvent('hero:render')); });

/* tahun di footer */
$$('[data-year]').forEach(el => (el.textContent = new Date().getFullYear()));

applyLang();
