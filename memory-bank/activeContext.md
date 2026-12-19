# Konteks aktif

**19 Desember 2026, Asia/Makassar.** Revisi dasar aplikasi adalah `8ee3d62`.

## Galeri foto

- Modal mempertahankan ukuran saat isi berganti. Batas desktop 1100 x 720 piksel, dibatasi 94vw dan 92dvh. Di bawah 768 piksel modal memenuhi layar.

- Klik kolase langsung membuka modal detail dengan thumbnail tanpa judul yang tersusun dari kiri atas area gambar. Deskripsi, EXIF, dan pemesanan tersedia sejak awal. Memilih thumbnail hanya mengganti isi area gambar. Undangan Digital tetap membuka detail layanan secara langsung.
- Tersedia enam album dengan satu sumber foto per album. Gunakan `gallery` untuk menambahkan foto studio sesuai [README](../README.md). Potongan sementara dari `detailCrops` otomatis digantikan saat foto lain tersedia.
- Pengujian produksi untuk alur ini masih tertunda.

## Pemesanan undangan digital

- Keputusan pengguna menetapkan harga Rp130.000 per undangan untuk semua tema. Tombol portofolio dan kartu paket memilih layanan mandiri. Deskripsi menjelaskan fungsi undangan digital secara umum.
- Daftar lokal berisi 47 pilihan dari [katalog](https://kirimundangan.net/katalog/). Empat kelompoknya mencakup pernikahan (32), khitan (5), aqiqah (5), dan ulang tahun (5). Untuk pembaruan manual lihat [README](../README.md).
- Tema, nama pada undangan, tanggal, jam mulai WITA, lokasi, dan nama pemesan wajib. Kontak dan catatan opsional. Pesanan dikirim oleh pelanggan melalui WhatsApp atau email, atau disalin sebagai teks.

## Pemeriksaan setelah publikasi

Pengguna sebelumnya melaporkan tampilan lama pada [halaman produksi](https://pisak-art-studio.pisakart.workers.dev/). Berkas yang diterima dari lingkungan pengembangan saat itu cocok dengan `13cedd3`. Penyebab pada perangkat pengguna belum terkonfirmasi.

URL CSS memakai `?v=20261219-6`, sementara modul utama dan impor data memakai `?v=20261219-4` agar browser meminta aset baru setelah publikasi. Masa cache CSS dan JavaScript tetap 86.400 detik. Setelah publikasi, periksa URL aktual, tiga tautan katalog, dropdown tema, harga, dan ringkasan di perangkat pengguna sesuai [panduan teknis](techContext.md).

## Pemeriksaan kontak yang tertunda

Nomor WhatsApp dengan awalan lokal dinormalisasi ke awalan 62 untuk tautan langsung. Pengujian hanya memeriksa URL dan draf, tanpa mengirim pesan. Tautan statis `wa.link` dan tombol kalkulator memakai jalur berbeda.
