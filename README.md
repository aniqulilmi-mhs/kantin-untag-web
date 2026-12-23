# Kantin Untag — Web prototype

Implementasi awal desktop screens Figma menjadi website statis HTML, CSS, dan JavaScript vanilla.

## Menjalankan
- Buka `index.html` langsung di browser, atau
- Jalankan server lokal: `python -m http.server 8000` lalu buka `http://localhost:8000`.

## Fitur prototipe
- Navigasi Beranda, Jelajah, Keranjang, Pesanan, Profil, Notifikasi, Bantuan, dan Masuk.
- Filter menu dan pencarian kios/menu.
- Detail menu, tambah item, ubah kuantitas, ringkasan keranjang.
- Alur checkout demo dengan QRIS/tunai dan konfirmasi pesanan.
- Responsive layout untuk desktop/tablet/mobile.

Data dan pembayaran masih demo front-end. Belum terhubung ke API, database, autentikasi kampus, atau gateway pembayaran.

## Aset lokal dan pengujian

- Unggah isi folder `kantin-untag-web` ke direktori publik hosting. Pastikan `index.html`, `styles.css`, `app.js`, dan folder `assets` berada di tingkat yang sama. Tidak ada langkah build.
- Folder `assets/images` menyimpan ikon situs dan enam foto asli dalam format WebP. Setiap foto memiliki versi lebar 480 piksel dan versi ukuran penuh. Jika mengganti foto, perbarui kedua versi serta dimensi di objek `photos` pada `app.js`.
- Folder `assets/fonts` menyimpan Inter Latin dalam format WOFF2 dan lisensi SIL OFL. Ikon navigasi berupa SVG langsung di dalam kode.
- Untuk memeriksa permintaan aset, buka DevTools → Network, aktifkan Disable cache, lalu muat ulang halaman dan buka Jelajah. Periksa kolom Domain. Semua berkas web dimuat dari lokasi hosting yang sama.
- Untuk mengukur performa dan SEO, jalankan Lighthouse pada URL hasil deploy dalam mode Mobile dan Desktop. Splash screen berlangsung 3 detik saat situs dibuka atau dimuat ulang. Indikator layar penuh selama 400 ms hanya muncul saat pesanan demo dikirim.

## Pengujian kartu menu dan keranjang

1. Untuk melihat skeleton di Beranda, Jelajah atau detail kios, buka DevTools → Network, centang Disable cache, lalu pilih Slow 3G. Saat foto sudah tersedia, kartu langsung muncul. Jika foto lambat, isi dan tombol dapat digunakan setelah 800 ms sementara area foto tetap menampilkan skeleton.
2. Tekan Tambah pada kartu dan pada detail menu. Periksa animasi tombol, ikon keranjang, jumlah item dan pesan konfirmasi. Animasi dinonaktifkan jika perangkat mengaktifkan pengurangan gerakan.
3. Ubah jumlah, lalu muat ulang dan buka Keranjang. ID menu dan kuantitas disimpan di localStorage dengan kunci `kantin-untag.cart.v1` pada browser dan alamat situs yang sama. Keranjang demo ini dipakai bersama pada browser tersebut. Voucher dan riwayat pesanan tidak disimpan.
4. Hapus item terakhir atau selesaikan checkout, lalu muat ulang. Keranjang harus kosong. Jika penyimpanan diblokir, keranjang tetap berfungsi selama halaman terbuka. Gunakan server lokal atau hosting untuk pengujian yang konsisten.
