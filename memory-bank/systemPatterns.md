# Pola sistem

## Dari data ke halaman

`index.html` memuat bagian statis, elemen tujuan berdasarkan ID, formulir, dan dialog. Modul `assets/js/app.js` mengimpor ekspor bernama dari `assets/js/studio-data.js`. Saat `DOMContentLoaded`, aplikasi memasang interaksi dan merender bagian dinamis. Objek `state` menyimpan pilihan selama halaman terbuka.

| Area | Sumber data | Kode yang perlu diperiksa |
| --- | --- | --- |
| Portofolio | `PORTFOLIO_CATEGORIES`, `PORTFOLIO_ITEMS` | `renderPortfolioFilters`, `renderPortfolioGrid`, `updateLightboxView` |
| Latar dan palet | `STUDIO_BACKDROPS` | `renderBackdropExplorer`, `updateBackdropStage` |
| Paket dan tambahan | `STUDIO_PACKAGES`, `CALCULATOR_ADDONS` | `selectPackageInCalculator`, `computeCalculation`, `recalculateSession` |
| Pernikahan | `WEDDING_TIERS`, `WEDDING_CEREMONIES` | `renderWeddingTiersCatalog`, `renderWeddingEventsInputs`, `formatWeddingScheduleLines` |
| Cetak | `PRINT_SIZES` | `renderPrintVisualizer`, `updatePrintWallFrame` |
| Kartu tambahan dan FAQ | `STUDIO_SERVICES_EXTRA`, `STUDIO_FAQS` | `renderExtraServicesAndFaq` |
| Kontak reservasi | `STUDIO_CONFIG.contact` | `buildReservationBrief`, `handleWhatsAppBooking`, `handleEmailBooking` |

## Hubungan yang perlu dijaga

- Setiap `category` karya harus cocok dengan ID kategori. Filter `all` menampilkan semua karya. `packageRef` harus cocok dengan ID paket agar tombol pemesanan berfungsi. Jalur `image` dihitung dari halaman HTML.
- Foto memakai `exif`, `lighting`, `backdrop`, dan `location`. Desain undangan memakai `theme` dan `catalogUrl`. Tautan katalog hanya muncul pada karya yang memiliki URL tersebut. Ketiadaan `exif` menyembunyikan panel spesifikasi. Uji perpindahan antara dua jenis karya karena dialog dipakai ulang.
- Harga sesi biasa adalah harga dasar ditambah biaya peserta di atas kuota dan tambahan terpilih. Untuk `paket-wedding`, harga berasal dari tingkat paket tanpa biaya peserta ekstra. `addon-extra-backdrop` menambah 25 menit.
- Pilihan awal mengacu pada `paket-wisuda`, `wedding-gold`, `16r`, dan latar pertama. Periksa inisialisasi `state` jika mengganti ID atau urutan data.
- Tautan kontak, teks layanan, dan informasi lokasi juga ditulis langsung di `index.html` termasuk JSON-LD serta di `_redirects`. Periksa setiap salinan yang relevan saat mengubah informasi bisnis.
