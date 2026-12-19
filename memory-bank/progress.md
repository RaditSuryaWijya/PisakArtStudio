# Progres proyek

## Riwayat penting

| Revisi | Perubahan |
| --- | --- |
| `256ad27` | Katalog empat tingkat paket pernikahan dan jadwal empat acara adat Sumbawa. |
| `7207644` | Penambahan Undangan Digital beserta filter dan aset WebP. Pembaruan daftar layanan tambahan. |
| `13cedd3` | Pertukaran warna `--bg-canvas` dan `--bg-alt` serta perubahan konfigurasi nomor WhatsApp. |

## Katalog undangan setelah `4878668`

- Chrome lokal memuat 47 thumbnail dari penyedia. Seluruh alamat detail merespons HTTP 200 setelah koreksi Floral 02 dan Tema Aqiqah 3.
- Pengujian simulasi pada lebar 320, 390, dan 1366 piksel meliputi kegagalan API, perubahan nama tema di sumber, filter, tab baru, pemilihan tema di formulir, harga, dan perpindahan ke foto studio. Produksi belum diverifikasi.

## Ukuran modal setelah `8ee3d62`

- Chrome lokal pada lebar 320, 390, 768, 1024, dan 1440 piksel mempertahankan posisi dan ukuran dialog ketika berganti antara thumbnail, foto utuh, detail, dan Undangan Digital.

## Modal galeri pada `8ee3d62`

- Thumbnail tanpa judul, detail, dan tombol pemesanan langsung tersedia dalam satu modal. Tombol Galeri mengembalikan daftar di area gambar.
- Pengujian Chrome lokal mencakup pemesanan langsung, navigasi foto, pergantian tema, Undangan Digital, dan simulasi album 121 entri.

## Galeri pada `024ae35`

- Enam kolase membuka thumbnail tanpa judul. Tombol Galeri dan Esc kembali ke pilihan terakhir. Navigasi foto terbatas pada album aktif.
- Foto tambahan studio belum tersedia. Album memakai foto asli dan beberapa potongan dari sumber tersebut. Uji daftar panjang memakai data simulasi.
- Uji lokal mencakup filter, tampilan foto penuh, navigasi, pemesanan konsep, dan pemesanan Undangan Digital.

## Pemesanan undangan pada `f493ef3`

- Tujuh paket tersedia, termasuk Undangan Digital seharga Rp130.000. Formulir khusus dan ringkasan terhubung ke portofolio dan kartu paket.
- Di Chrome lokal pada lebar 320, 390, dan 1366 piksel, 47 pilihan cocok dengan kategori dan nama dari katalog. Harga tetap sama saat tema berubah. Uji perpindahan paket, tanggal lampau, lokasi kosong, serta draf WhatsApp, email, dan salin teks lulus. Pengujian memakai simulasi tujuan tanpa mengirim pesan.
- Daftar tema bersifat lokal. Periksa kembali jika katalog berubah. Publikasi versi ini belum diverifikasi.

## Perubahan pada `3720bff`

- Deskripsi Tema Elegan 01 dan tautan katalog tersedia di portofolio. Navigasi, konten layanan, metadata, manifest, dan README telah diselaraskan. Tersisa lima FAQ.
- Versi URL aset diperbarui untuk CSS, modul aplikasi, dan modul data. Belum ada verifikasi produksi untuk perubahan ini.

- Uji Chrome lokal pada lebar 390 dan 1350 piksel lulus untuk tautan katalog pada kartu dan dialog, perpindahan foto dan undangan, pilihan paket pernikahan, dua kartu layanan, dan lima FAQ. URL katalog mengembalikan HTTP 200.

## Hasil pemeriksaan 19 Desember 2026

- Data pada `13cedd3` berisi tujuh karya, enam kategori ditambah filter semua karya, empat latar, enam paket, empat tingkat pernikahan, lima layanan tambahan kalkulator, enam ukuran cetak, dua kartu layanan kreatif, dan enam FAQ.
- Ketujuh referensi paket portofolio cocok dengan ID paket. Pengujian Chrome untuk perubahan portofolio mencakup filter undangan, pemuatan gambar 1080 x 1080, serta perpindahan dari detail undangan ke foto dengan EXIF.
- Pemeriksaan produksi dari lingkungan pengembangan menemukan tujuh kartu karya dan dua kartu layanan. Pada pemeriksaan berkas berikutnya, HTML, CSS, kedua modul JavaScript, dan WebP sesuai dengan `13cedd3`. Perbedaan tampilan di perangkat pengguna masih terbuka.
- Enam berkas inti Memory Bank dibuat. Pengecualian aset dokumentasi ditambahkan ke `.assetsignore`. Penerapannya di Worker belum diuji setelah publikasi.

## Pengujian berikutnya

- Lanjutkan [diagnosis tampilan dan pemeriksaan kontak](activeContext.md). Belum ada konfirmasi bahwa tujuan WhatsApp langsung benar.
- Saat alur reservasi berubah, uji batas jumlah peserta, tambahan latar 25 menit, perpindahan paket biasa ke pernikahan, dan isi ringkasan keempat acara. Periksa draf tanpa mengirim pesan.
- Setelah publikasi, cocokkan layanan dan tautan katalog di situs dengan [konteks produk](productContext.md).
