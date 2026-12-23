const app = document.querySelector('#app');

// Satu foto lokal dapat dipakai oleh menu, kios, dan banner.
const photos = {
  ayamPenyet: { src: 'assets/images/nasi-ayam-penyet.webp', width: 600, height: 600 },
  soto: { src: 'assets/images/nasi-soto-ayam.webp', width: 900, height: 600 },
  mie: { src: 'assets/images/mie-ayam-bakso.webp', width: 900, height: 900 },
  kopi: { src: 'assets/images/es-kopi-susu.webp', width: 900, height: 601 },
  pisang: { src: 'assets/images/pisang-cokelat.webp', width: 900, height: 1200 },
  rendang: { src: 'assets/images/nasi-rendang.webp', width: 900, height: 599 },
};

const menu = [
  { id: 1, name: 'Nasi Ayam Penyet', shop: 'Penyetan Kantin 9', price: 18000, rating: '4.8', category: 'Makanan', image: photos.ayamPenyet, class: '', desc: 'Ayam goreng, sambal penyet, lalapan dan nasi hangat.' },
  { id: 2, name: 'Nasi Soto Ayam', shop: 'Soto Pak Joko', price: 15000, rating: '4.7', category: 'Makanan', image: photos.soto, class: 'alt', desc: 'Soto ayam kampung dengan kuah gurih dan koya.' },
  { id: 3, name: 'Mie Ayam Bakso', shop: 'Mie Ayam Bakso', price: 16000, rating: '4.6', category: 'Makanan', image: photos.mie, class: '', desc: 'Mie kenyal, ayam kecap, bakso dan pangsit.' },
  { id: 4, name: 'Es Kopi Susu', shop: 'Kopi Barista Kampus', price: 12000, rating: '4.9', category: 'Minuman', image: photos.kopi, class: 'coffee', desc: 'Kopi espresso, susu segar dan gula aren.' },
  { id: 5, name: 'Pisang Cokelat', shop: 'Jajanan Bu Rina', price: 10000, rating: '4.7', category: 'Camilan', image: photos.pisang, class: 'snack', desc: 'Pisang crispy dengan cokelat lumer.' },
  { id: 6, name: 'Nasi Rendang', shop: 'Dapur Nusantara', price: 22000, rating: '4.8', category: 'Makanan', image: photos.rendang, class: 'alt', desc: 'Rendang daging, nasi putih dan sayur singkong.' }
];

const shops = [
  { name: 'Penyetan Kantin 9', kind: 'Penyetan & lauk', image: photos.ayamPenyet, status: 'Buka', time: '10–15 menit', rating: '4.8' },
  { name: 'Kopi Barista Kampus', kind: 'Kopi & minuman', image: photos.kopi, status: 'Buka', time: '5–10 menit', rating: '4.9' },
  { name: 'Soto Pak Joko', kind: 'Soto & makanan berkuah', image: photos.soto, status: 'Buka', time: '10–15 menit', rating: '4.7' },
  { name: 'Mie Ayam Bakso', kind: 'Mie & bakso', image: photos.mie, status: 'Buka', time: '10–15 menit', rating: '4.6' },
  { name: 'Dapur Nusantara', kind: 'Masakan rumahan', image: photos.rendang, status: 'Buka', time: '15–20 menit', rating: '4.8' },
  { name: 'Jajanan Bu Rina', kind: 'Camilan & jajanan', image: photos.pisang, status: 'Buka', time: '5–10 menit', rating: '4.7' }
];

const faqs = [
  ['Bagaimana cara memesan makanan?', 'Pilih menu dari halaman Jelajah, tambahkan ke keranjang, lalu lanjutkan ke checkout dan pilih metode pembayaran.'],
  ['Bagaimana cara mengambil pesanan?', 'Datang ke kios atau titik pengambilan yang tertera di pesanan dan tunjukkan nomor pesanan kepada penjual.'],
  ['Bagaimana syarat penggunaan voucher KANTINHEMAT?', 'Voucher KANTINHEMAT memberikan potongan Rp 4.000 dengan minimal subtotal belanja Rp 30.000.'],
  ['Bisakah saya membatalkan pesanan?', 'Pembatalan dapat diajukan sebelum kios mulai menyiapkan pesananmu.']
];

const icons = {
  home: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>`,
  explore: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  cart: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2.5 4h2.5l2.2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.8a1.5 1.5 0 0 0 1.4-1.1L21 7H6"/></svg>`,
  orders: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>`,
  bell: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`
};

// State aplikasi
let page = 'home';
let filter = 'Semua';
let query = '';
let faqQuery = '';
let orderTab = 'active';
let voucherApplied = false;
const cartKey = 'kantin-untag.cart.v1';
let cart = loadCart();
let selected = menu[0];
let currentShop = shops[0].name;
let lastOrder = null;
let toastTimer;

let user = {
  name: 'Aniq',
  email: 'aniq@mahasiswa.untag-sby.ac.id',
  nim: '1462200148',
  prodi: 'Teknik Informatika'
};

let ordersList = [
  {
    id: 'KT-2026-0148',
    status: 'active',
    step: 2,
    shop: 'Penyetan Kantin 9',
    items: ['1× Nasi Ayam Penyet'],
    pickup: 'Kantin Pusat — area utama',
    payment: 'QRIS',
    total: 19000,
    eta: '10–15 menit',
    time: 'Hari ini, 11.45 WIB'
  },
  {
    id: 'KT-2026-0141',
    status: 'history',
    step: 3,
    shop: 'Kopi Barista Kampus',
    items: ['1× Es Kopi Susu'],
    pickup: 'Kantin Pusat — area utama',
    payment: 'Tunai',
    total: 13000,
    eta: 'Selesai',
    time: 'Kemarin, 13.10 WIB'
  }
];

let notificationsList = [
  { id: 1, icon: '🛍', title: 'Pesanan diterima kios', desc: 'Pesanan #KT-2026-0148 telah diterima dan sedang disiapkan.', time: 'Baru saja', unread: true },
  { id: 2, icon: '🎟', title: 'Voucher makan siang', desc: 'Gunakan kode KANTINHEMAT untuk hemat Rp 4.000 (min. Rp 30.000).', time: 'Hari ini', unread: true }
];

const rupiah = n => 'Rp ' + n.toLocaleString('id-ID');
const esc = str => String(str).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

// Simpan ID dan jumlah saja. Harga selalu mengikuti menu saat ini.
function loadCart() {
  const restored = {};
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey));
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return restored;
    for (const { id } of menu) {
      const qty = saved[id];
      if (Number.isSafeInteger(qty) && qty > 0) restored[id] = qty;
    }
  } catch {
    // Data rusak atau penyimpanan browser diblokir. Keranjang tetap bisa dipakai.
  }
  return restored;
}

function saveCart() {
  try {
    if (countCart()) localStorage.setItem(cartKey, JSON.stringify(cart));
    else localStorage.removeItem(cartKey);
  } catch {
    // Jika kuota habis, perubahan tetap tersedia di memori tab ini.
  }
}

function countCart() {
  return Object.values(cart).reduce((a, b) => a + b, 0);
}

function subtotalCart() {
  return menu.reduce((a, m) => a + m.price * (cart[m.id] || 0), 0);
}

function getPricing() {
  const sub = subtotalCart();
  const fee = sub > 0 ? 1000 : 0;
  const eligible = sub >= 30000;
  const discount = voucherApplied && eligible ? 4000 : 0;
  return { sub, fee, eligible, discount, total: Math.max(0, sub + fee - discount) };
}

// Ukuran mengikuti lebar grid, detail, keranjang, dan banner di styles.css.
const photoSizes = {
  card: '(max-width: 560px) calc(100vw - 42px), (max-width: 900px) calc(50vw - 31px), (max-width: 1240px) calc((100vw - 106px) / 3), 386px',
  detail: '(max-width: 900px) calc(100vw - 90px), (max-width: 1240px) calc(50vw - 71px), 561px',
  cart: '72px',
  hero: '(max-width: 900px) calc(100vw - 98px), 360px'
};

function photo({ src, width, height }, name, layout, isLcp = false) {
  const small = src.replace('.webp', '-480.webp');
  const hero = layout === 'hero';
  // Banner disembunyikan di ponsel. Hindari mengunduhnya saat tidak terlihat.
  const priority = isLcp || layout === 'detail' || (hero && matchMedia('(min-width: 561px)').matches);
  return `<img src="${src}" srcset="${small} 480w, ${src} ${width}w"
    sizes="${photoSizes[layout]}" width="${width}" height="${height}"
    alt="${esc(name)}" decoding="async"
    ${priority ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'}>`;
}

function art(image, name = 'Foto menu', cls = '', layout = 'card', isLcp = false) {
  // D1: kartu Jelajah pada layar kecil memakai WebP lokal selebar 480 piksel.
  // Elemen picture tetap menjadi pembungkus foto untuk CSS dan skeleton.
  if (page === 'explore' && layout === 'card') {
    const small = image.src.replace('.webp', '-480.webp');
    return `<picture class="food-art ${cls}">
      <source media="(max-width: 480px)" srcset="${small}">
      ${photo(image, name, layout, isLcp)}
    </picture>`;
  }
  return `<div class="food-art ${cls}">${photo(image, name, layout)}</div>`;
}

function brand() {
  return `<button type="button" class="brand" data-page="home"><span class="brandmark">♨</span>Kantin Untag.</button>`;
}

function header() {
  const cartCount = countCart();
  const hasUnread = notificationsList.some(n => n.unread);
  return `
    <header class="header">
      ${brand()}
      <nav class="nav" aria-label="Navigasi utama">
        <button type="button" data-page="home" class="${page === 'home' ? 'active' : ''}">
          ${icons.home}<span>Beranda</span>
        </button>
        <button type="button" data-page="explore" class="${['explore', 'shop', 'product'].includes(page) ? 'active' : ''}">
          ${icons.explore}<span>Jelajah</span>
        </button>
        <button type="button" data-page="cart" class="${['cart', 'checkout', 'success'].includes(page) ? 'active' : ''}">
          ${icons.cart}<span>Keranjang${cartCount ? ` (${cartCount})` : ''}</span>
        </button>
        <button type="button" data-page="orders" class="${page === 'orders' ? 'active' : ''}">
          ${icons.orders}<span>Pesanan</span>
        </button>
      </nav>
      <div class="head-right">
        <span class="location muted" style="font-size:13px;font-weight:500">Kantin Pusat · <span style="color:var(--green);font-weight:600">Buka</span></span>
        <button type="button" class="icon-btn" data-page="notifications" aria-label="Notifikasi">
          ${icons.bell}
          ${hasUnread ? '<span class="badge-dot"></span>' : ''}
        </button>
        <button type="button" class="user-pill" data-page="profile">
          <span class="user-avatar">${esc(user.name[0]?.toUpperCase() || 'A')}</span>
          <span class="user-name">${esc(user.name)}</span>
        </button>
      </div>
    </header>
  `;
}

function shell(content, title = '') {
  return `
    ${header()}
    <main class="main">
      ${title ? `<h1 class="page-title">${title}</h1>` : ''}
      ${content}
    </main>
    <footer class="footer">Kantin Untag. · Kantin kampus, jadi lebih praktis.</footer>
  `;
}

function card(m, index) {
  // D4: hanya foto kartu menu pertama pada Jelajah yang diprioritaskan.
  const isLcp = page === 'explore' && index === 0;
  const inCart = cart[m.id] || 0;
  return `
    <article class="card menu-card">
      <button type="button" class="card-link" data-product="${m.id}">
        ${art(m.image, m.name, m.class, 'card', isLcp)}
        <div class="card-pad">
          <div class="row between">
            <span class="rating">★ ${m.rating}</span>
            <span class="muted" style="font-size:12px">${esc(m.shop)}</span>
          </div>
          <h3 style="margin-top:8px">${esc(m.name)}</h3>
          <p>${esc(m.desc)}</p>
        </div>
      </button>
      <div class="card-footer">
        <span class="price">${rupiah(m.price)}</span>
        <button type="button" class="btn sm" data-quick-add="${m.id}">
          ＋ ${inCart ? `Tambah (${inCart})` : 'Tambah'}
        </button>
      </div>
    </article>
  `;
}

function shopCard(s) {
  return `
    <article class="card">
      <button type="button" class="card-link" data-shop="${esc(s.name)}">
        ${art(s.image, s.name, 'alt')}
        <div class="card-pad">
          <div class="row between">
            <span class="status">${s.status}</span>
            <span class="rating">★ ${s.rating}</span>
          </div>
          <h3 style="margin-top:10px">${esc(s.name)}</h3>
          <p>${esc(s.kind)} · ${s.time}</p>
        </div>
        <div class="card-footer">
          <span class="muted" style="font-size:13px">Lihat menu</span>
          <span style="color:var(--red);font-weight:700">→</span>
        </div>
      </button>
    </article>
  `;
}

function home() {
  return shell(`
    <div class="row" style="gap:8px">
      <span class="status">Buka</span>
      <span class="muted" style="font-size:12px">Sen–Jum · 07.00–18.00 WIB</span>
    </div>
    <h1 style="font-size:26px;margin:10px 0 0">Mau makan apa, ${esc(user.name)}?</h1>
    <section class="hero">
      <div>
        <div class="eyebrow">JEDA KULIAH, MAKAN DULU</div>
        <h2>Hemat Rp 4.000</h2>
        <p>Kode <b>KANTINHEMAT</b> · Berlaku untuk minimal belanja Rp 30.000</p>
        <button type="button" class="btn" data-action="voucher">
          ${voucherApplied ? '✓ Voucher aktif' : 'Pakai voucher →'}
        </button>
      </div>
      <div class="hero-art">
        ${photo(photos.rendang, 'Hidangan makanan favorit', 'hero')}
      </div>
    </section>

    <div class="section-head">
      <h2>Menu favorit</h2>
      <button type="button" data-page="explore">Lihat semua →</button>
    </div>
    <div class="grid">${menu.slice(0, 3).map(card).join('')}</div>

    <div class="section-head">
      <h2>Kios pilihan</h2>
      <button type="button" data-page="explore">Jelajahi kios →</button>
    </div>
    <div class="grid">${shops.slice(0, 3).map(shopCard).join('')}</div>
  `);
}

function explore() {
  const q = query.trim().toLowerCase();
  const filtered = menu.filter(m =>
    (filter === 'Semua' || m.category === filter) &&
    `${m.name} ${m.shop} ${m.desc}`.toLowerCase().includes(q)
  );
  const filteredShops = shops.filter(s =>
    `${s.name} ${s.kind}`.toLowerCase().includes(q)
  );

  return shell(`
    <div class="row between" style="flex-wrap:wrap;gap:16px">
      <div>
        <h1 class="page-title" style="margin-bottom:6px">Jelajah Kios</h1>
        <p class="muted" style="margin:0">Temukan menu favorit dari kios-kios kantin kampus.</p>
      </div>
      <label class="search">
        ${icons.explore}
        <input id="search" placeholder="Cari menu atau kios..." value="${esc(query)}">
      </label>
    </div>

    <div class="chips">
      ${['Semua', 'Makanan', 'Minuman', 'Camilan'].map(x => `
        <button type="button" class="chip ${filter === x ? 'active' : ''}" data-filter="${x}">${x}</button>
      `).join('')}
    </div>

    <div class="section-head">
      <h2>Menu untukmu</h2>
      <span class="muted">${filtered.length} menu</span>
    </div>
    <div class="grid">
      ${filtered.map(card).join('') || `
        <div class="empty" style="grid-column:1/-1">
          <div class="emoji">🔎</div>
          <h3>Menu tidak ditemukan</h3>
          <p class="muted">Coba kata kunci atau kategori lain.</p>
        </div>
      `}
    </div>

    <div class="section-head">
      <h2>Kios kantin</h2>
      <span class="muted">${filteredShops.length} kios</span>
    </div>
    <div class="grid">${filteredShops.map(shopCard).join('')}</div>
  `);
}

function shopPage(name) {
  const s = shops.find(x => x.name === name) || shops[0];
  const items = menu.filter(m => m.shop === s.name);
  return shell(`
    <div style="margin-bottom:16px">
      <button type="button" class="btn ghost" data-page="explore">← Jelajah kios</button>
    </div>
    <div class="detail-hero">
      <div>${art(s.image, s.name, 'alt', 'detail')}</div>
      <div>
        <span class="status">Buka sekarang</span>
        <h1>${esc(s.name)}</h1>
        <p class="muted">${esc(s.kind)}</p>
        <p class="rating">★ ${s.rating} · Estimasi ${s.time}</p>
        <p class="muted" style="line-height:1.6">${esc(s.name)} menyajikan menu pilihan higienis dan cepat saji untuk menemani aktivitas kuliahmu di Untag Surabaya.</p>
        <a href="#shop-menu" class="btn" style="margin-top:8px">Lihat menu kios ↓</a>
      </div>
    </div>
    <div id="shop-menu" class="section-head">
      <h2>Menu dari ${esc(s.name)}</h2>
      <span class="muted">${items.length} menu tersedia</span>
    </div>
    <div class="grid">${(items.length ? items : menu.slice(0, 2)).map(card).join('')}</div>
  `);
}

function product() {
  return shell(`
    <div style="margin-bottom:16px">
      <button type="button" class="btn ghost" data-page="explore">← Kembali ke jelajah</button>
    </div>
    <div class="detail-hero">
      ${art(selected.image, selected.name, selected.class, 'detail')}
      <div>
        <span class="status">Tersedia</span>
        <h1>${esc(selected.name)}</h1>
        <p class="muted">${esc(selected.shop)} · <span class="rating">★ ${selected.rating}</span></p>
        <p class="muted" style="line-height:1.6">${esc(selected.desc)}</p>
        <div class="price" style="font-size:26px;margin:20px 0">${rupiah(selected.price)}</div>
        <div class="row" style="flex-wrap:wrap">
          <button type="button" class="btn" data-action="add">＋ Tambah ke keranjang</button>
          <button type="button" class="btn secondary" data-page="cart">Lihat keranjang${countCart() ? ` (${countCart()})` : ''}</button>
        </div>
      </div>
    </div>
  `);
}

function voucherWidget(pricing) {
  return `
    <div class="voucher-box">
      <div class="row between" style="margin-bottom:8px">
        <span style="font-size:12px;font-weight:600">Kode Promo</span>
        ${voucherApplied
          ? `<button type="button" class="help-link" data-action="remove-voucher">Hapus</button>`
          : `<button type="button" class="help-link" data-action="voucher">Pakai KANTINHEMAT</button>`
        }
      </div>
      <div class="voucher-row">
        <input id="voucherInput" placeholder="Masukkan kode" value="${voucherApplied ? 'KANTINHEMAT' : ''}" ${voucherApplied ? 'readonly' : ''}>
        <button type="button" class="btn sm ${voucherApplied ? 'secondary' : ''}" data-action="apply-voucher">
          ${voucherApplied ? 'Aktif' : 'Terapkan'}
        </button>
      </div>
      ${voucherApplied && !pricing.eligible
        ? `<small style="display:block;margin-top:6px;color:var(--red)">Tambah ${rupiah(30000 - pricing.sub)} lagi untuk menikmati potongan Rp 4.000.</small>`
        : voucherApplied
          ? `<small style="display:block;margin-top:6px;color:var(--green)">✓ Hemat Rp 4.000 berhasil diterapkan!</small>`
          : ''
      }
    </div>
  `;
}

function cartPage() {
  const items = menu.filter(m => cart[m.id]);
  const p = getPricing();

  return shell(items.length ? `
    <div class="columns">
      <section class="panel">
        <h2>Keranjang belanja (${countCart()} item)</h2>
        ${items.map(m => `
          <div class="menu-row">
            ${art(m.image, m.name, m.class, 'cart')}
            <div class="details">
              <h3>${esc(m.name)}</h3>
              <p>${esc(m.shop)}</p>
              <div class="price">${rupiah(m.price * cart[m.id])}</div>
            </div>
            <div class="qty">
              <button type="button" data-qty="${m.id}" data-delta="-1" aria-label="Kurangi">−</button>
              <b>${cart[m.id]}</b>
              <button type="button" data-qty="${m.id}" data-delta="1" aria-label="Tambah">＋</button>
            </div>
          </div>
        `).join('')}
      </section>

      <aside class="panel">
        <h3>Ringkasan</h3>
        ${voucherWidget(p)}
        <div class="summary-line"><span>Subtotal</span><b>${rupiah(p.sub)}</b></div>
        <div class="summary-line"><span>Biaya layanan</span><b>${rupiah(p.fee)}</b></div>
        ${p.discount ? `<div class="summary-line discount"><span>Diskon KANTINHEMAT</span><span>−${rupiah(p.discount)}</span></div>` : ''}
        <div class="summary-line total"><span>Total</span><span>${rupiah(p.total)}</span></div>
        <button type="button" class="btn" style="width:100%;margin-top:16px" data-page="checkout">Lanjut checkout →</button>
      </aside>
    </div>
  ` : `
    <div class="empty">
      <div class="emoji">🛒</div>
      <h2>Keranjangmu masih kosong</h2>
      <p class="muted">Yuk, temukan makanan enak dari kios kantin.</p>
      <button type="button" class="btn" style="margin-top:18px" data-page="explore">Jelajahi menu</button>
    </div>
  `, 'Keranjang');
}

function checkout() {
  const items = menu.filter(m => cart[m.id]);
  if (!items.length) return cartPage();
  const p = getPricing();

  return shell(`
    <div style="margin-bottom:16px">
      <button type="button" class="btn ghost" data-page="cart">← Kembali ke keranjang</button>
    </div>
    <form id="checkoutForm" class="checkout-grid">
      <section class="panel">
        <h2>Detail Pengambilan</h2>
        <div class="form-field">
          <label for="custName">Nama pemesan</label>
          <input id="custName" name="custName" value="${esc(user.name)}" required>
        </div>
        <div class="form-field">
          <label for="pickupLoc">Lokasi pengambilan</label>
          <select id="pickupLoc" name="pickupLoc">
            <option>Kantin Pusat — area utama</option>
            <option>Gedung A — lantai 1</option>
            <option>Gedung B — lantai 1</option>
          </select>
        </div>
        <div class="form-field">
          <label for="orderNote">Catatan untuk kios (opsional)</label>
          <input id="orderNote" name="orderNote" placeholder="Contoh: sambal dipisah, es sedikit">
        </div>

        <h3 style="margin-top:22px">Metode pembayaran</h3>
        <label class="payment-option">
          <input type="radio" name="pay" value="QRIS" checked>
          <span><b>QRIS</b><br><small class="muted">Bayar instan dengan aplikasi bank / e-wallet</small></span>
        </label>
        <label class="payment-option">
          <input type="radio" name="pay" value="Tunai">
          <span><b>Tunai</b><br><small class="muted">Bayar langsung saat mengambil pesanan</small></span>
        </label>
      </section>

      <aside class="panel">
        <h3>Ringkasan pesanan</h3>
        ${items.map(m => `
          <div class="summary-line">
            <span>${cart[m.id]}× ${esc(m.name)}</span>
            <b>${rupiah(m.price * cart[m.id])}</b>
          </div>
        `).join('')}
        <div class="summary-line"><span>Biaya layanan</span><b>${rupiah(p.fee)}</b></div>
        ${p.discount ? `<div class="summary-line discount"><span>Diskon KANTINHEMAT</span><span>−${rupiah(p.discount)}</span></div>` : ''}
        <div class="summary-line total"><span>Total bayar</span><span>${rupiah(p.total)}</span></div>
        <button type="submit" class="btn" style="width:100%;margin-top:16px">Buat pesanan</button>
        <p class="muted" style="font-size:12px;margin:12px 0 0">Dengan melanjutkan, pesanan akan diteruskan ke kios pilihan.</p>
      </aside>
    </form>
  `, 'Checkout');
}

function successPage() {
  const o = lastOrder || ordersList[0];
  return shell(`
    <div class="panel success">
      <div class="checkmark">✓</div>
      <span class="eyebrow">ORDER #${esc(o.id)}</span>
      <h1 style="font-size:28px;margin:10px 0 8px">Pesanan berhasil dibuat!</h1>
      <p class="muted" style="line-height:1.6">Pesananmu sudah diteruskan ke <b>${esc(o.shop)}</b>. Estimasi siap dalam <b>${o.eta}</b>.</p>

      <div style="background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:16px;margin:22px 0;text-align:left">
        <div class="summary-line"><span>Lokasi ambil</span><b>${esc(o.pickup)}</b></div>
        <div class="summary-line"><span>Metode bayar</span><b>${esc(o.payment)}</b></div>
        <div class="summary-line total"><span>Total dibayar</span><span>${rupiah(o.total)}</span></div>
      </div>

      <div class="row" style="justify-content:center;flex-wrap:wrap">
        <button type="button" class="btn" data-page="orders">Pantau status pesanan</button>
        <button type="button" class="btn secondary" data-page="home">Kembali ke beranda</button>
      </div>
    </div>
  `);
}

function orders() {
  const list = ordersList.filter(o => o.status === orderTab);

  return shell(`
    <div class="chips">
      <button type="button" class="chip ${orderTab === 'active' ? 'active' : ''}" data-order-tab="active">
        Aktif (${ordersList.filter(o => o.status === 'active').length})
      </button>
      <button type="button" class="chip ${orderTab === 'history' ? 'active' : ''}" data-order-tab="history">
        Riwayat (${ordersList.filter(o => o.status === 'history').length})
      </button>
    </div>

    ${list.length ? list.map(o => `
      <div class="panel" style="margin-bottom:16px">
        <div class="row between" style="flex-wrap:wrap;gap:12px">
          <div>
            <span class="eyebrow">ORDER #${esc(o.id)} · ${esc(o.time)}</span>
            <h2 style="margin:6px 0 4px">${o.status === 'active' ? 'Pesanan sedang disiapkan' : 'Pesanan selesai'}</h2>
            <p class="muted" style="margin:0">Kios: <b>${esc(o.shop)}</b> · ${esc(o.items.join(', '))}</p>
          </div>
          <span class="status">${o.status === 'active' ? 'Diproses' : 'Selesai'}</span>
        </div>

        <div class="stepper">
          <div class="step-box done">
            <b>✓</b>
            <p>Pesanan dibuat</p>
          </div>
          <div class="step-box ${o.status === 'active' ? 'current' : 'done'}">
            <b>${o.status === 'active' ? '●' : '✓'}</b>
            <p>Sedang disiapkan</p>
          </div>
          <div class="step-box ${o.status === 'history' ? 'done' : ''}">
            <b style="${o.status === 'active' ? 'color:#aaa' : ''}">${o.status === 'history' ? '✓' : '○'}</b>
            <p>Siap diambil</p>
          </div>
        </div>

        <div class="row between" style="flex-wrap:wrap;gap:12px">
          <p class="muted" style="margin:0;font-size:13px">
            Ambil di: <b>${esc(o.pickup)}</b> · Total <b>${rupiah(o.total)}</b> (${esc(o.payment)})
          </p>
          ${o.status === 'active'
            ? `<button type="button" class="btn secondary sm" data-complete-order="${esc(o.id)}">Tandai sudah diambil</button>`
            : `<button type="button" class="btn ghost sm" data-page="explore">Pesan lagi →</button>`
          }
        </div>
      </div>
    `).join('') : `
      <div class="empty">
        <div class="emoji">🧾</div>
        <h3>Belum ada pesanan ${orderTab === 'active' ? 'aktif' : 'di riwayat'}</h3>
        <p class="muted">Pesanan yang kamu buat akan muncul di sini.</p>
        <button type="button" class="btn" style="margin-top:16px" data-page="explore">Mulai pesan</button>
      </div>
    `}
  `, 'Pesanan');
}

function profile() {
  return shell(`
    <div class="columns">
      <section class="panel">
        <div class="row">
          <div class="brandmark" style="width:52px;height:52px;border-radius:50%;font-size:20px">${esc(user.name[0]?.toUpperCase() || 'A')}</div>
          <div>
            <h2 style="margin:0 0 4px">${esc(user.name)}</h2>
            <p class="muted" style="margin:0">${esc(user.prodi)} · NIM ${esc(user.nim)}</p>
            <small class="muted">${esc(user.email)}</small>
          </div>
        </div>
        <hr style="border:0;border-top:1px solid var(--line);margin:22px 0">
        <div class="row" style="flex-wrap:wrap">
          <button type="button" class="btn secondary" data-page="orders">Pesanan saya</button>
          <button type="button" class="btn secondary" data-page="notifications">Notifikasi</button>
          <button type="button" class="btn secondary" data-page="help">Pusat bantuan</button>
        </div>
      </section>

      <aside class="panel">
        <h3>Sesi Akun</h3>
        <p class="muted" style="line-height:1.5">Masuk menggunakan akun mahasiswa Untag Surabaya untuk memesan tanpa antre.</p>
        <button type="button" class="btn" style="width:100%;margin-top:8px" data-page="login">Keluar akun</button>
      </aside>
    </div>
  `, 'Profil & Akun');
}

function notifications() {
  return shell(`
    <div class="panel">
      <div class="row between" style="margin-bottom:8px">
        <h2 style="margin:0">Semua Notifikasi</h2>
        <button type="button" class="btn ghost" data-action="read-all">Tandai semua dibaca</button>
      </div>
      ${notificationsList.map(n => `
        <div class="menu-row ${n.unread ? 'notif-unread' : ''}">
          <span style="font-size:24px">${n.icon}</span>
          <div class="details">
            <b>${esc(n.title)} ${n.unread ? '<span style="color:var(--red)">•</span>' : ''}</b>
            <p>${esc(n.desc)}</p>
            <small class="muted">${esc(n.time)}</small>
          </div>
        </div>
      `).join('')}
    </div>
  `, 'Notifikasi');
}

function help() {
  const q = faqQuery.trim().toLowerCase();
  const filteredFaqs = faqs.filter(([question, answer]) =>
    `${question} ${answer}`.toLowerCase().includes(q)
  );

  return shell(`
    <div class="columns">
      <section class="panel">
        <h2>Temukan bantuan</h2>
        <label class="search" style="max-width:none">
          ${icons.explore}
          <input id="faqSearch" placeholder="Cari pertanyaan..." value="${esc(faqQuery)}">
        </label>
        <div class="section-head"><h3>Pertanyaan umum</h3></div>
        ${filteredFaqs.length ? filteredFaqs.map(([question, answer]) => `
          <details style="border-bottom:1px solid var(--line);padding:16px 0">
            <summary style="font-weight:600;cursor:pointer">${esc(question)}</summary>
            <p class="muted" style="margin:10px 0 0;line-height:1.6">${esc(answer)}</p>
          </details>
        `).join('') : `<p class="muted">Pertanyaan tidak ditemukan. Coba kata kunci lain.</p>`}
      </section>

      <aside class="panel">
        <h3>Butuh bantuan?</h3>
        <p class="muted" style="line-height:1.5">Hubungi tim dukungan Kantin Untag jika mengalami kendala transaksi atau pesanan.</p>
        <button type="button" class="btn" style="width:100%" data-action="support">Hubungi dukungan</button>
      </aside>
    </div>
  `, 'Bantuan');
}

function login() {
  return `
    <div class="login">
      <section class="login-story">
        ${brand()}
        <div>
          <h1>Jeda kuliah,<br>rasa favorit.</h1>
          <p class="muted" style="font-size:16px;line-height:1.6">Pesan dari banyak kios dalam satu kantin. Ambil saat sudah siap, lanjutkan harimu.</p>
        </div>
        <div class="login-food">🍱</div>
        <div class="row between">
          <b>6 kios lokal</b>
          <b>Menu variatif</b>
          <b>Tanpa antre</b>
        </div>
      </section>

      <section class="login-form">
        <form id="loginForm">
          ${brand()}
          <h2>Selamat datang lagi!</h2>
          <p>Makan enak, tanpa antre panjang. Masuk pakai akun kampusmu.</p>
          <div class="form-field">
            <label for="loginEmail">Email kampus</label>
            <input id="loginEmail" name="email" type="email" placeholder="nama@mahasiswa.untag-sby.ac.id" value="${esc(user.email)}" required>
          </div>
          <div class="form-field">
            <label for="loginPass">Kata sandi</label>
            <input id="loginPass" name="password" type="password" placeholder="Masukkan kata sandi" value="••••••••" required>
          </div>
          <div class="row between">
            <label style="font-size:12px;display:flex;align-items:center;gap:6px"><input type="checkbox" checked> Ingat saya</label>
            <button class="help-link" type="button" data-action="forgot">Lupa kata sandi?</button>
          </div>
          <button type="submit" class="btn" style="width:100%;margin-top:22px">Masuk</button>
          <p style="text-align:center;font-size:12px;margin-top:16px">Belum punya akun? <button class="help-link" type="button" data-action="register">Daftar akun</button></p>
          <p style="text-align:center;font-size:12px">ⓘ Kesulitan masuk? <button class="help-link" type="button" data-page="help">Hubungi bantuan</button></p>
        </form>
      </section>
    </div>
  `;
}

// Hanya kartu yang fotonya belum tersedia yang memerlukan skeleton.
function prepareMenuCards() {
  for (const card of app.querySelectorAll('.menu-card')) {
    const image = card.querySelector('img');
    if (image.complete) continue;

    card.classList.add('is-loading');
    image.parentElement.classList.add('photo-loading');
    card.setAttribute('aria-busy', 'true');
    card.inert = true;
    function reveal() {
      card.classList.remove('is-loading');
      card.removeAttribute('aria-busy');
      card.inert = false;
    }
    // Foto lambat atau lazy di luar layar tidak boleh mengunci tombol Tambah.
    const timer = setTimeout(reveal, 800);
    function finish() {
      clearTimeout(timer);
      image.parentElement.classList.remove('photo-loading');
      reveal();
      image.removeEventListener('load', finish);
      image.removeEventListener('error', finish);
    }
    image.addEventListener('load', finish);
    image.addEventListener('error', finish);
  }
}

function render(scrollToTop = true) {
  const views = {
    home, explore, product, cart: cartPage, checkout,
    success: successPage, orders, profile, notifications, help, login
  };
  app.innerHTML = page === 'shop' ? shopPage(currentShop) : (views[page] || home)();
  prepareMenuCards();
  if (scrollToTop) window.scrollTo(0, 0);
}

// Overlay hanya untuk splash dan konfirmasi pesanan demo.
const splash = document.querySelector('#splash');
const pageLoading = document.querySelector('#page-loading');
let loadingTimer;

function showLoading(screen, duration) {
  clearTimeout(loadingTimer);
  screen.style.setProperty('--duration', duration + 'ms');
  splash.hidden = screen !== splash;
  pageLoading.hidden = screen !== pageLoading;
  app.inert = true;
  app.setAttribute('aria-busy', 'true');

  loadingTimer = setTimeout(() => {
    screen.hidden = true;
    app.inert = false;
    app.removeAttribute('aria-busy');
  }, duration);
}

// URL dapat dibuka langsung, termasuk saat Lighthouse memuat ulang halaman.
const routes = {
  explore: 'jelajah', cart: 'keranjang', orders: 'pesanan', profile: 'profil',
  notifications: 'notifikasi', help: 'bantuan', login: 'masuk',
  product: 'menu', shop: 'kios', checkout: 'checkout', success: 'berhasil'
};

function setPage(p, replace = false) {
  page = p;
  const url = new URL(window.location.href);
  const params = url.searchParams;
  params.delete('page');
  params.delete('item');
  params.delete('kios');
  if (p !== 'home') params.set('page', routes[p]);
  if (p === 'product') params.set('item', selected.id);
  if (p === 'shop') params.set('kios', currentShop);
  if (url.href !== window.location.href) {
    if (replace) window.history.replaceState(null, '', url);
    else window.history.pushState(null, '', url);
  }
  render();
}

// Baca URL saat pertama dibuka dan saat tombol Kembali/Maju digunakan.
function restorePage() {
  const params = new URLSearchParams(window.location.search);
  let target = Object.keys(routes).find(key => routes[key] === params.get('page')) || 'home';
  if (target === 'product') {
    const item = menu.find(m => String(m.id) === params.get('item'));
    if (item) selected = item;
    else target = 'explore';
  }
  if (target === 'shop') {
    const shop = shops.find(s => s.name === params.get('kios'));
    if (shop) currentShop = shop.name;
    else target = 'explore';
  }
  if (target === 'checkout' && !countCart()) target = 'cart';
  if (target === 'success' && !lastOrder) target = 'orders';
  setPage(target, true);
}

window.addEventListener('popstate', restorePage);

function showToast(msg) {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div');
  t.className = 'toast';
  t.setAttribute('role', 'status');
  t.textContent = msg;
  document.body.appendChild(t);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.remove(), 2600);
}

// Perbarui label langsung agar posisi gulir dan fokus tetap di tombol yang dipilih.
function addToCart(item, button) {
  cart[item.id] = (cart[item.id] || 0) + 1;
  saveCart();
  const total = countCart();
  app.querySelector('nav [data-page="cart"] span').textContent = `Keranjang (${total})`;
  if (button.dataset.quickAdd) {
    button.textContent = `＋ Tambah (${cart[item.id]})`;
  } else {
    app.querySelector('main [data-page="cart"]').textContent = `Lihat keranjang (${total})`;
  }
  animateAddition(button);
  showToast(`${item.name} ditambahkan ke keranjang`);
}

function animateAddition(button) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !button.animate) return;
  const icon = app.querySelector('nav [data-page="cart"] .ico');
  button.animate([
    { transform: 'scale(1)' },
    { transform: 'scale(.94)', backgroundColor: 'var(--green)', offset: .2 },
    { transform: 'scale(1.04)', backgroundColor: 'var(--green)', offset: .55 },
    { transform: 'scale(1)' }
  ], { duration: 460, easing: 'ease-out' });
  icon.animate([
    { transform: 'none' },
    { transform: 'translateY(-4px) scale(1.24)', color: 'var(--red)' },
    { transform: 'none' }
  ], { duration: 420, easing: 'ease-out' });
}

app.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;

  if (b.dataset.page) {
    setPage(b.dataset.page);
    return;
  }

  if (b.dataset.filter) {
    filter = b.dataset.filter;
    render();
    return;
  }

  if (b.dataset.orderTab) {
    orderTab = b.dataset.orderTab;
    render();
    return;
  }

  if (b.dataset.completeOrder) {
    const target = ordersList.find(o => o.id === b.dataset.completeOrder);
    if (target) {
      target.status = 'history';
      target.step = 3;
      showToast(`Pesanan #${target.id} selesai diambil`);
      render();
    }
    return;
  }

  if (b.dataset.quickAdd) {
    const id = +b.dataset.quickAdd;
    const item = menu.find(m => m.id === id);
    if (item) addToCart(item, b);
    return;
  }

  if (b.dataset.product) {
    selected = menu.find(m => m.id === +b.dataset.product) || menu[0];
    setPage('product');
    return;
  }

  if (b.dataset.shop) {
    currentShop = b.dataset.shop;
    setPage('shop');
    return;
  }

  if (b.dataset.qty) {
    const id = +b.dataset.qty;
    cart[id] = Math.max(0, (cart[id] || 0) + (+b.dataset.delta));
    if (!cart[id]) delete cart[id];
    saveCart();
    render(false);
    const next = app.querySelector(`[data-qty="${id}"][data-delta="${b.dataset.delta}"]`);
    next?.focus({ preventScroll: true });
    if (+b.dataset.delta > 0 && next) animateAddition(next);
    return;
  }

  if (b.dataset.action) {
    switch (b.dataset.action) {
      case 'add':
        addToCart(selected, b);
        break;
      case 'voucher':
        voucherApplied = true;
        render();
        showToast('Voucher KANTINHEMAT diaktifkan');
        break;
      case 'apply-voucher': {
        const code = (document.querySelector('#voucherInput')?.value || '').trim().toUpperCase();
        if (code === 'KANTINHEMAT') {
          voucherApplied = true;
          render();
          showToast('Kode KANTINHEMAT diterapkan');
        } else {
          showToast('Kode voucher tidak valid. Coba KANTINHEMAT');
        }
        break;
      }
      case 'remove-voucher':
        voucherApplied = false;
        render();
        showToast('Voucher dihapus');
        break;
      case 'forgot':
        showToast('Tautan pemulihan dikirim ke email kampus (demo)');
        break;
      case 'register':
        showToast('Gunakan email @mahasiswa.untag-sby.ac.id untuk masuk');
        break;
      case 'read-all':
        notificationsList.forEach(n => { n.unread = false; });
        render();
        showToast('Semua notifikasi ditandai dibaca');
        break;
      case 'support':
        showToast('Dukungan: kantin@untag-sby.ac.id');
        break;
    }
  }
});

app.addEventListener('input', e => {
  if (e.target.id === 'search') {
    query = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const n = document.querySelector('#search');
    n?.focus();
    n?.setSelectionRange(pos, pos);
  }
  if (e.target.id === 'faqSearch') {
    faqQuery = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const n = document.querySelector('#faqSearch');
    n?.focus();
    n?.setSelectionRange(pos, pos);
  }
});

app.addEventListener('submit', e => {
  if (e.target.id === 'checkoutForm') {
    e.preventDefault();
    const items = menu.filter(m => cart[m.id]);
    if (!items.length) {
      showToast('Keranjang masih kosong');
      return;
    }
    const fd = new FormData(e.target);
    const pricing = getPricing();
    const uniqueShops = [...new Set(items.map(m => m.shop))];
    const newOrder = {
      id: `KT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'active',
      step: 2,
      shop: uniqueShops.join(', '),
      items: items.map(m => `${cart[m.id]}× ${m.name}`),
      pickup: fd.get('pickupLoc') || 'Kantin Pusat — area utama',
      payment: fd.get('pay') || 'QRIS',
      total: pricing.total,
      eta: '10–15 menit',
      time: 'Baru saja'
    };

    ordersList.unshift(newOrder);
    lastOrder = newOrder;
    notificationsList.unshift({
      id: Date.now(),
      icon: '🛍',
      title: `Pesanan #${newOrder.id} diterima`,
      desc: `Pesanan dari ${newOrder.shop} sedang disiapkan.`,
      time: 'Baru saja',
      unread: true
    });

    cart = {};
    saveCart();
    voucherApplied = false;
    orderTab = 'active';
    showLoading(pageLoading, 400);
    setPage('success');
  }

  if (e.target.id === 'loginForm') {
    e.preventDefault();
    const fd = new FormData(e.target);
    const email = (fd.get('email') || '').trim();
    if (email) {
      const rawName = email.split('@')[0].replace(/[._-]/g, ' ');
      user.email = email;
      user.name = rawName.charAt(0).toUpperCase() + rawName.slice(1);
    }
    showToast(`Selamat datang kembali, ${user.name}!`);
    setPage('home');
  }
});

showLoading(splash, 3000);
restorePage();
