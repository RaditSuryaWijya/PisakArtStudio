# Konteks aktif

**19 Desember 2026, Asia/Makassar.** Revisi dasar aplikasi adalah `13cedd3`.

## Portofolio dan layanan

- Kartu dan detail Undangan Digital membuka [katalog tema](https://kirimundangan.net/katalog/) di tab baru. Deskripsi menjelaskan tampilan Tema Elegan 01, jadwal, dan peta. Tombol paket pernikahan tetap tersedia.
- Bagian layanan tambahan menampilkan cetak dan produksi video. Navigasi, FAQ, footer, metadata, dan manifest sudah diselaraskan.

## Pemeriksaan setelah publikasi

Pengguna sebelumnya melaporkan tampilan lama pada [halaman produksi](https://pisak-art-studio.pisakart.workers.dev/). Berkas yang diterima dari lingkungan pengembangan saat itu cocok dengan `13cedd3`. Penyebab pada perangkat pengguna belum terkonfirmasi.

URL CSS, modul utama, dan impor data sekarang memakai `?v=20261219-1` agar browser meminta aset baru setelah publikasi. Masa cache CSS dan JavaScript tetap 86.400 detik. Setelah publikasi, periksa URL aktual, kedua tautan katalog, lima FAQ, dan navigasi di perangkat pengguna sesuai [panduan teknis](techContext.md).

## Pemeriksaan kontak yang tertunda

Nilai `STUDIO_CONFIG.contact.whatsappPhone` berawalan `+08`. Fungsi pemesanan membuang karakter selain digit sehingga tautan langsung tetap berawalan `08`. README mengarahkan penggunaan awalan `62`. Verifikasi nomor tujuan sebelum mengubahnya. Tautan statis `wa.link` dan tombol kalkulator memakai jalur berbeda.
