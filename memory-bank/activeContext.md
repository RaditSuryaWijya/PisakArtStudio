# Konteks aktif

**19 Desember 2026, Asia/Makassar.** Revisi dasar aplikasi adalah `4878668`.

## Galeri foto

- Modal mempertahankan ukuran saat isi berganti. Batas desktop 1100 x 720 piksel, dibatasi 94vw dan 92dvh. Di bawah 768 piksel modal memenuhi layar.

- Klik kolase langsung membuka modal detail dengan thumbnail tanpa judul yang tersusun dari kiri atas area gambar. Deskripsi, EXIF, dan pemesanan tersedia sejak awal. Memilih thumbnail hanya mengganti isi area gambar. Undangan Digital memakai modal yang sama dengan filter acara dan thumbnail yang menautkan halaman detail tema.
- Tersedia enam album dengan satu sumber foto per album. Gunakan `gallery` untuk menambahkan foto studio sesuai [README](../README.md). Potongan sementara dari `detailCrops` otomatis digantikan saat foto lain tersedia.
- Pengujian produksi untuk alur ini masih tertunda.

## Pemesanan undangan digital

- Keputusan pengguna menetapkan harga Rp130.000 per undangan untuk semua tema. Tombol portofolio dan kartu paket memilih layanan mandiri. Deskripsi menjelaskan fungsi undangan digital secara umum.
- API WordPress memasok tema untuk galeri dan dropdown. Cadangan berisi 47 pilihan (32 pernikahan, 5 khitan, 5 aqiqah, 5 ulang tahun). Klik tema membuka detail di tab baru dan memilihnya di formulir. Lihat [README](../README.md).
- Tema, nama pada undangan, tanggal, jam mulai WITA, lokasi, dan nama pemesan wajib. Kontak dan catatan opsional. Pesanan dikirim oleh pelanggan melalui WhatsApp atau email, atau disalin sebagai teks.

## Pemeriksaan setelah publikasi

Pengguna sebelumnya melaporkan tampilan lama pada [halaman produksi](https://pisak-art-studio.pisakart.workers.dev/). Berkas yang diterima dari lingkungan pengembangan saat itu cocok dengan `13cedd3`. Penyebab pada perangkat pengguna belum terkonfirmasi.

Versi CSS, modul utama, dan impor data adalah `20261219-7`. Setelah publikasi periksa pemuatan katalog, tautan detail, dan ringkasan biaya sesuai [panduan teknis](techContext.md).

## Pemeriksaan kontak yang tertunda

Nomor WhatsApp dengan awalan lokal dinormalisasi ke awalan 62 untuk tautan langsung. Pengujian hanya memeriksa URL dan draf, tanpa mengirim pesan. Tautan statis `wa.link` dan tombol kalkulator memakai jalur berbeda.
