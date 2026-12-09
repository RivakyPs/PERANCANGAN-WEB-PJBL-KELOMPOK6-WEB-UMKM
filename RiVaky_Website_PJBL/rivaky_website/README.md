# RiVaky — Website & Admin Dashboard

Implementasi HTML, CSS, dan JavaScript modular yang mengikuti file Figma **RiVaky — Website & Admin Design**.

## Halaman
- `index.html` — Customer homepage
- `produk.html` — Katalog produk, detail produk, keranjang, dan checkout
- `cara-pesan.html` — Panduan pemesanan
- `kontak.html` — Kontak toko
- `admin/index.html` — Admin dashboard

## Struktur kode
- `css/base.css` — token warna, font, reset, tombol, footer
- `css/header.css` — navigasi customer
- `css/home.css` — homepage dan section beranda
- `css/catalog.css` — katalog dan bundling
- `css/info.css` — halaman informasi
- `css/modals.css` — detail produk, keranjang, checkout
- `css/admin.css` — dashboard admin
- `js/data.js` — data produk dan paket
- `js/app.js` — katalog dan interaksi produk
- `js/store.js` — detail produk, keranjang, checkout
- `js/config.js` — konfigurasi WhatsApp admin

## Menjalankan
Buka folder ini di VS Code, lalu jalankan `index.html` menggunakan Live Server. Untuk admin, buka `admin/index.html`.

## Catatan integrasi
Keranjang menggunakan localStorage dan checkout masih simulasi front-end. Belum terhubung ke database, autentikasi admin, WhatsApp API, atau payment gateway. Catatan Figma menyebut delapan pilihan kue, tetapi layer katalog yang terbaca saat ini hanya menampilkan lima produk bernama. Karena itu kode hanya memakai lima produk yang teridentifikasi; tiga produk lainnya perlu ditentukan sebelum ditambahkan.


## Foto dan corner radius
- Foto produk: `16px`
- Foto hampers / feature: `20px`
- Foto hero: `30px`
- Thumbnail keranjang: `10px`
- Foto profil pemilik: lingkaran (`50%`)

Semua foto produk, foto profil, logo toko, ikon keranjang, dan foto hampers menggunakan aset asli yang disediakan pemilik.
