# Pisak Art Studio — Website Statis Studio Foto (Cloudflare Workers Static Assets)

Website resmi **Pisak Art Studio** (Kelurahan Kuang, Kec. Taliwang, Kab. Sumbawa Barat, NTB) yang di-deploy secara *serverless* pada jaringan global **Cloudflare Workers (Static Assets)**.

- **URL Produksi Live:** https://pisak-art-studio.pisakart.workers.dev
- **Shortlink Aktif (`_redirects`):**
  - https://pisak-art-studio.pisakart.workers.dev/wa → WhatsApp Booking (`wa.link/hofz06`)
  - https://pisak-art-studio.pisakart.workers.dev/maps → Titik Google Maps Pisak Art Studio
  - https://pisak-art-studio.pisakart.workers.dev/ig → Instagram `@pisakart`
  - https://pisak-art-studio.pisakart.workers.dev/youtube → YouTube `Pisak Art`

## Fitur Khusus Bisnis Studio Foto

1. **Galeri Lookbook Terkurasi & Darkroom EXIF Lightbox**
   - Filter kategori instan (*Portrait & Wisuda*, *Keluarga & Maternity*, *Wedding & Adat*, *Prewedding Outdoor*, *Produk & Komersial*, *Undangan Digital*).
   - Setiap tema foto memiliki sampul kolase dengan dua bidang di kiri dan satu bidang tinggi di kanan. Kolase membuka satu modal berisi thumbnail tanpa judul, informasi pemotretan, dan tombol pemesanan. Memilih thumbnail memperbesar foto di area galeri pada modal yang sama. Tombol Galeri atau Esc mengembalikan pilihan ke thumbnail terakhir.
   - Kartu Undangan Digital dan tombol katalog di formulir membuka galeri tema dengan filter jenis acara. Pilih gambar untuk membuka contoh di tab baru dan memakai tema tersebut di formulir.
   - Tombol pemesanan Undangan Digital memilih paket mandiri Rp130.000 per undangan. Formulir menampilkan tema berdasarkan jenis acara, nama pada undangan, jadwal WITA, tempat, dan catatan.
   - Tampilan penuh (*Lightbox*) yang memuat spesifikasi lensa/EXIF, skema *lighting* studio, jenis *backdrop*, serta tombol **"Booking Konsep Seperti Ini"** yang langsung terhubung ke kalkulator sesi.
2. **Simulasi Konsep Latar (*Backdrop*) & Harmoni Warna Busana**
   - Memudahkan klien mengecek karakter *backdrop* studio beserta palet warna baju (*wardrobe swatches*) yang direkomendasikan sebelum datang memotret.
3. **Katalog Paket Transparan & Kalkulator Estimasi Biaya Sesi**
   - Menghitung otomatis harga paket dasar, tambahan peserta di luar kuota paket, pilihan *add-on* (cetak 16R/kanvas 20R, video *Reels*, layanan *Express* 24 jam), dan estimasi total durasi sesi.
   - Menghasilkan format pesan reservasi rapi ke **WhatsApp Resmi (`wa.link/hofz06` / nomor langsung)** maupun **Email (`pisak.art19@gmail.com`)**.
4. **Visualisasi Skala Ukuran Cetak & Bingkai (`4R` hingga `24R`)**
   - Perbandingan ukuran sentimeter proporsional (`2px = 1cm`) di atas ilustrasi sofa ruang tamu lebar `180 cm` dengan mode *Portrait* & *Landscape*.
5. **Ekosistem Layanan Kreatif, FAQ Studio & Peta Lokasi Presisi**
   - Informasi percetakan kreatif, produksi dokumenter, serta sematan peta Google Maps tepat pada koordinat `-8.7450959, 116.8479508`.
6. **Shortlink Native Cloudflare Pages (`_redirects`)**
   - `/wa` atau `/whatsapp` → langsung mengarah ke WhatsApp Pisak Art Studio
   - `/maps` → langsung membuka titik Google Maps Pisak Art Studio
   - `/ig` → langsung membuka Instagram `@pisakart`
   - `/youtube` → langsung membuka kanal YouTube Pisak Art

---

## Cara Mengubah Harga, Nomor WhatsApp, atau Foto Portofolio

Seluruh data bisnis terpusat di satu file yang mudah diedit:
- **`assets/js/studio-data.js`**
  - Untuk mengaktifkan pengisian teks pesan otomatis lewat `wa.me`, cukup isi nomor WhatsApp berawalan `62` pada `STUDIO_CONFIG.contact.whatsappPhone` (misal: `"6281234567890"`).
  - Harga undangan berasal dari `STUDIO_PACKAGES` dengan ID `paket-undangan`. Semua tema memakai harga yang sama.
  - Untuk mengganti foto portofolio, simpan file foto `.jpg`/`.webp` baru di `assets/images/` dan sesuaikan nama filenya di `PORTFOLIO_ITEMS`.

---

## Katalog Undangan Digital

Saat pengunjung membuka katalog atau memilih paket undangan, aplikasi menampilkan daftar cadangan dari `INVITATION_THEMES` lalu meminta data [katalog](https://kirimundangan.net/katalog/) melalui API WordPress. Alamat situs dan slug halaman berasal dari `INVITATION_CATALOG_URL`. Permintaan yang berhasil dipakai kembali selama halaman terbuka. Muat ulang halaman untuk memeriksa pembaruan.

- `assets/js/invitation-catalog.js` membaca kategori, nama, gambar dan tujuan tombol Lihat Tema dari setiap kartu. Periksa pemetaan Floral 02 dan Tema Aqiqah 3 bila tautan sumber berubah.
- Perbarui cadangan di `assets/js/studio-data.js` berkala agar tetap berguna ketika API gagal. Setiap entri memuat `name`, `image` dan `url`. Kedua jalur dihitung dari domain katalog.
- Gambar dan halaman contoh tetap dihosting oleh penyedia. Jika gambar gagal dimuat, nama tema menggantikan gambar sebagai tautan.
- Saat menerbitkan perubahan modul, perbarui versi URL impor di `app.js` dan URL skrip di `index.html`.

## Menambahkan foto ke galeri

Setiap entri foto dalam `PORTFOLIO_ITEMS` mewakili satu album. Pertahankan `image` sebagai foto pertama, lalu tambahkan properti `gallery` pada entri tersebut di `assets/js/studio-data.js`. Contoh berikut menggunakan nama berkas ilustratif yang perlu diganti dengan aset studio.

```js
gallery: [
  { image: "assets/images/wisuda-02.jpg", thumbnail: "assets/images/wisuda-02-kecil.webp", alt: "Wisudawan bersama orang tua" },
  { image: "assets/images/wisuda-03.jpg", alt: "Wisudawan memegang ijazah" }
],
```

- Foto utama berada di kanan. Dua foto tambahan pertama mengisi kiri atas dan kiri bawah. Foto lain tersedia di dalam galeri.
- `thumbnail` opsional. Untuk album besar, sediakan versi kecil agar browser dapat menunda pengunduhan foto asli. Teks `alt` membantu pengguna pembaca layar tanpa menambahkan judul yang terlihat.
- Jika `gallery` kosong, `detailCrops` memberi variasi pratinjau dari foto utama. Ini potongan CSS dari satu sumber. Entri `gallery` yang terisi otomatis menggantikan variasi tersebut.
- Saat menerbitkan pembaruan, naikkan versi URL modul data di `app.js` dan modul utama di `index.html`.

## Pembaruan Deployment di Cloudflare Workers

Proyek ini menggunakan **Cloudflare Workers Static Assets** (`pisak-art-studio` pada akun Cloudflare Anda) dengan dukungan penuh untuk `_headers`, `_redirects`, `.assetsignore`, dan `404.html`:

- **Melalui Antigravity + Plugin Cloudflare:** Cukup minta asisten di ruang kerja ini untuk memperbarui konten dan melakukan *re-deploy* ke Worker `pisak-art-studio`.
- **Melalui GitHub / GitLab (Workers Builds):** Buka *Cloudflare Dashboard* → **Workers & Pages** → pilih Worker **`pisak-art-studio`** → **Settings** → **Build** → hubungkan ke repositori Git Anda (tanpa *build command*, direktori aset `/`) agar setiap perubahan otomatis terpublikasi.
- **Melalui Cloudflare CLI (`cf` — Node.js 22.18+):**
  ```powershell
  npm install --global cf
  cf auth login
  cf deploy
  ```
