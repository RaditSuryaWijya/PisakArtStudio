# Konteks teknis

## Lingkungan

- [Repositori GitHub](https://github.com/RaditSuryaWijya/PisakArtStudio), cabang utama `main`. Situs menggunakan HTML, CSS, dan JavaScript ES modules tanpa proses kompilasi atau dependensi npm lokal.
- `assets/css/styles.css` memuat variabel warna di `:root` dan aturan responsif. Gambar disimpan di `assets/images/`.
- [Situs produksi](https://pisak-art-studio.pisakart.workers.dev/) menggunakan Cloudflare Workers Static Assets. `wrangler.jsonc` menetapkan Worker `pisak-art-studio`, direktori aset `.`, dan halaman kesalahan `404.html`.
- `.assetsignore` mengecualikan dokumentasi termasuk `memory-bank/` dari aset Worker. `_headers` mengatur cache dan header respons. `_redirects` memetakan tautan pendek WhatsApp, Maps, Instagram, dan YouTube.

## Sumber katalog

Browser meminta halaman katalog melalui `/wp-json/wp/v2/pages?slug=katalog&_fields=content` di domain penyedia. Situs bergantung pada izin CORS API dan struktur kartu `.tema-card`. Cadangan lokal hanya mencakup daftar dan alamat, sedangkan gambar dan detail memerlukan jaringan.

## Pemeriksaan lokal

Jalankan dari akar repositori. Node.js 22 dan Python 3 tersedia saat penyusunan dokumen. Keduanya digunakan untuk pemeriksaan lokal.

```powershell
git status -sb
node --check assets/js/app.js
node --check assets/js/studio-data.js
node --check assets/js/invitation-catalog.js
python -m http.server 8000 --bind 127.0.0.1
```

Buka [localhost](http://127.0.0.1:8000/) melalui HTTP agar impor modul berjalan. Hentikan server dengan Ctrl+C. Server Python menyajikan isi direktori secara langsung dan tidak menerapkan aturan Cloudflare, termasuk pengecualian dokumentasi.

## Pemeriksaan produksi

1. Catat commit lokal, `origin/main`, dan versi yang benar-benar diterima dari situs. Status koneksi Workers Builds tidak dapat disimpulkan dari Git saja.
2. Baca URL CSS dan JavaScript dari HTML produksi, lalu periksa impor data dari `app.js`. Bandingkan respons tiap URL dengan berkas Git pada revisi target.
3. Di panel Network browser, bandingkan pemuatan biasa dan pemuatan dengan cache dinonaktifkan. Periksa sumber respons, `Cache-Control`, dan isi modul data.
4. Setelah publikasi yang disetujui, uji alur yang berubah. Pastikan permintaan ke `/memory-bank/projectbrief.md` tidak mengembalikan isi dokumen internal.

Minta persetujuan sebelum melakukan deployment atau tindakan eksternal baru. Jangan mencatat token layanan di dokumentasi.
