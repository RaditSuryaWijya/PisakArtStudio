# Pola sistem

## Dari data ke halaman

`index.html` memuat bagian statis, elemen tujuan berdasarkan ID, formulir, dan dialog. Modul `assets/js/app.js` mengimpor ekspor bernama dari `assets/js/studio-data.js`. Saat `DOMContentLoaded`, aplikasi memasang interaksi dan merender bagian dinamis. Objek `state` menyimpan pilihan selama halaman terbuka.

| Area | Sumber data | Kode yang perlu diperiksa |
| --- | --- | --- |
| Portofolio | `PORTFOLIO_CATEGORIES`, `PORTFOLIO_ITEMS` | `renderPortfolioFilters`, `renderPortfolioGrid`, `albumPhotos`, `showThumbnails`, `showPhoto` |
| Undangan digital | `INVITATION_THEMES`, `INVITATION_CATALOG_URL`, `paket-undangan` | `initInvitationForm`, `invitationDetails`, `syncCalculatorModeUI` |
| Latar dan palet | `STUDIO_BACKDROPS` | `renderBackdropExplorer`, `updateBackdropStage` |
| Paket dan tambahan | `STUDIO_PACKAGES`, `CALCULATOR_ADDONS` | `selectPackageInCalculator`, `computeCalculation`, `recalculateSession` |
| Pernikahan | `WEDDING_TIERS`, `WEDDING_CEREMONIES` | `renderWeddingTiersCatalog`, `renderWeddingEventsInputs`, `formatWeddingScheduleLines` |
| Cetak | `PRINT_SIZES` | `renderPrintVisualizer`, `updatePrintWallFrame` |
| Kartu tambahan dan FAQ | `STUDIO_SERVICES_EXTRA`, `STUDIO_FAQS` | `renderExtraServicesAndFaq` |
| Kontak reservasi | `STUDIO_CONFIG.contact` | `buildReservationBrief`, `handleWhatsAppBooking`, `handleEmailBooking` |

## Hubungan yang perlu dijaga

- Setiap `category` karya harus cocok dengan ID kategori. Filter `all` menampilkan semua karya. `packageRef` harus cocok dengan ID paket agar tombol pemesanan berfungsi. Jalur `image` dihitung dari halaman HTML.
- Satu dialog `#portfolio-lightbox` menampilkan `#lb-detail` selama galeri terbuka. Di dalam `.lightbox-stage`, `#lb-thumbnails` dan `#lb-viewer` tampil bergantian. Panel informasi dan tombol pemesanan tetap berada di samping atau di bawah area gambar.
- `state.album` menyimpan item dan daftar foto untuk satu tema. `state.photoIndex` menentukan foto aktif. Album asli memakai `image` diikuti `gallery`. Jika belum ada berkas tambahan, `detailCrops` berisi koordinat tengah X dan Y dalam persen dan lebar potongan persegi dalam persen lebar foto. Tombol Foto utuh membuka sumber aslinya.
- Foto memakai `exif`, `lighting`, `backdrop`, dan `location`. Portofolio undangan memakai `catalogUrl` dan `packageRef` bernilai `paket-undangan`. Galeri undangan memakai tautan pada thumbnail. Modul `invitation-catalog.js` membaca katalog melalui API WordPress. `refreshInvitationThemes` memperbarui galeri dan dropdown dari data yang sama. Ketiadaan `exif` menyembunyikan panel spesifikasi. Uji perpindahan antara dua jenis karya karena dialog dipakai ulang.
- Untuk `paket-undangan`, kalkulator langsung memakai harga paket. Pilihan peserta, latar, tambahan, jadwal foto, dan catatan sesi tidak masuk ke pesanan undangan. Formulir menyimpan pilihan masing-masing selama halaman terbuka.
- `invitationDetails()` memasok data ringkasan dan pesan. Semua kanal memvalidasi isian undangan. Gunakan `textContent` untuk data pelanggan pada ringkasan.
- Harga sesi biasa adalah harga dasar ditambah biaya peserta di atas kuota dan tambahan terpilih. Untuk `paket-wedding`, harga berasal dari tingkat paket tanpa biaya peserta ekstra. `addon-extra-backdrop` menambah 25 menit.
- Pilihan awal mengacu pada `paket-wisuda`, `wedding-gold`, `16r`, dan latar pertama. Periksa inisialisasi `state` jika mengganti ID atau urutan data.
- Tautan kontak, teks layanan, dan informasi lokasi juga ditulis langsung di `index.html` termasuk JSON-LD serta di `_redirects`. Periksa setiap salinan yang relevan saat mengubah informasi bisnis.
