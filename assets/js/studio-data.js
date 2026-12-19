/**
 * PISAK ART STUDIO — Pusat Data & Konfigurasi Bisnis
 * Edit file ini untuk memperbarui kontak, harga paket, portofolio, backdrop,
 * ukuran cetak, layanan kreatif, dan FAQ tanpa perlu mengubah kode HTML/CSS.
 */

export const STUDIO_CONFIG = {
  name: "Pisak Art Studio",
  shortName: "PISAK art",
  tagline: "Studio Foto, Sinematografi & Produksi Visual",
  heroSubtitle:
    "Mengabadikan momen wisuda, hangatnya keluarga, keanggunan adat Sumbawa, hingga visual brand dengan tata cahaya studio terukur dan sentuhan warna sinematik.",
  establishedYear: 2019,
  timezone: "WITA",
  hours: {
    regular: "Senin – Minggu · 09.00 – 21.00 WITA",
    note: "Sesi pagi outdoor & pemotretan grup malam tersedia melalui reservasi terlebih dahulu."
  },
  location: {
    street: "Kelurahan Kuang, Kecamatan Taliwang",
    city: "Kabupaten Sumbawa Barat",
    province: "Nusa Tenggara Barat",
    postalCode: "84455",
    country: "Indonesia",
    coordinates: {
      lat: -8.7450959,
      lng: 116.8479508,
      display: "8°44'42.3\"S 116°50'52.6\"E"
    },
    googleMapsUrl:
      "https://www.google.com/maps/place/Pisak+art+Studio/@-8.7450906,116.8453705,17z/data=!3m1!4b1!4m6!3m5!1s0x2dcc67ef947e8a9b:0xf786bd0cd35084e8!8m2!3d-8.7450959!4d116.8479508!16s%2Fg%2F11j8p7zzvs",
    embedUrl:
      "https://maps.google.com/maps?q=-8.7450959,116.8479508+(Pisak+Art+Studio)&z=17&hl=id&output=embed"
  },
  contact: {
    // Isi whatsappPhone (mis. "6281234567890") jika ingin pesan terisi otomatis lewat wa.me.
    // Jika dikosongkan, sistem otomatis menyalin format reservasi & membuka whatsappShortlink resmi.
    whatsappPhone: "+082339078557",
    whatsappShortlink: "https://wa.link/hofz06",
    email: "pisak.art19@gmail.com",
    instagramUrl: "https://www.instagram.com/pisakart/",
    instagramHandle: "@pisakart",
    youtubeUrl: "https://www.youtube.com/@pisakart19",
    youtubeHandle: "Pisak Art",
    bioLinkUrl: "https://msha.ke/pisak.art"
  }
};

export const INVITATION_CATALOG_URL = "https://kirimundangan.net/katalog/";

// Cadangan saat API katalog tidak tersedia. Jalur relatif terhadap situs katalog.
export const INVITATION_THEMES = {
  "Pernikahan": [
    { name: "Adat Batak", image: "/wp-content/uploads/2025/12/TEMA-ADAT-BATAK.webp", url: "/tema/adat-batak/" },
    { name: "Adat Jawa 01", image: "/wp-content/uploads/2025/05/TEMA-ADAJ-JAWA-01.webp", url: "/tema/adat-jawa-01/" },
    { name: "Adat Jawa 02", image: "/wp-content/uploads/2025/05/TEMA-ADAT-JAWA-02.webp", url: "/tema/adat-jawa-02/" },
    { name: "Adat Lampung", image: "/wp-content/uploads/2025/12/TEMA-ADAT-LAMPUNG-2.webp", url: "/tema/adat-lampung/" },
    { name: "Adat Minang", image: "/wp-content/uploads/2025/12/TEMA-ADAT-MINANG-2.webp", url: "/tema/adat-minang/" },
    { name: "Adat Sunda", image: "/wp-content/uploads/2025/12/TEMA-ADAT-SUNDA.webp", url: "/tema/adat-sunda/" },
    { name: "Art 01", image: "/wp-content/uploads/2025/03/TEMA-ART-01.webp", url: "/theme/art-01/" },
    { name: "Art 02", image: "/wp-content/uploads/2025/03/TEMA-ART-02.webp", url: "/theme/art-02/" },
    { name: "Art 03", image: "/wp-content/uploads/2025/03/TEMA-ART-03.webp", url: "/theme/art-03/" },
    { name: "Art 04", image: "/wp-content/uploads/2025/03/TEMA-ART-04.webp", url: "/theme/art-04/" },
    { name: "Art 05", image: "/wp-content/uploads/2025/03/TEMA-ART-05.webp", url: "/theme/art-05/" },
    { name: "Elegan 01", image: "/wp-content/uploads/2025/03/TEMA-ELEGAN-01-1.webp", url: "/theme/elegan-01/" },
    { name: "Elegan 02", image: "/wp-content/uploads/2025/03/TEMA-ELEGAN-02.webp", url: "/theme/elegan-02/" },
    { name: "Elegan 03", image: "/wp-content/uploads/2025/03/TEMA-ELEGAN-03.webp", url: "/theme/elegan-03/" },
    { name: "Elegan 04", image: "/wp-content/uploads/2025/03/TEMA-ELEGAN-04.webp", url: "/theme/elegan-04/" },
    { name: "Elegan 05", image: "/wp-content/uploads/2025/03/TEMA-ELEGAN-05.webp", url: "/theme/elegan-05/" },
    { name: "Elegan 06", image: "/wp-content/uploads/2025/03/TEMA-ELEGAN-06.webp", url: "/theme/elegan-06/" },
    { name: "Elegan 07", image: "/wp-content/uploads/2025/03/TEMA-ELEGAN-07.webp", url: "/theme/elegan-07/" },
    { name: "Floral 01", image: "/wp-content/uploads/2025/03/TEMA-FLORAL-01.webp", url: "/theme/floral-01/" },
    { name: "Floral 02", image: "/wp-content/uploads/2025/03/TEMA-FLORAL-02.webp", url: "/theme/floral-02/" },
    { name: "Floral 03", image: "/wp-content/uploads/2025/03/TEMA-FLORAL-03.webp", url: "/theme/floral-03/" },
    { name: "Floral 04", image: "/wp-content/uploads/2025/03/TEMA-FLORAL-04.webp", url: "/theme/floral-04/" },
    { name: "Floral 05", image: "/wp-content/uploads/2025/03/TEMA-FLORAL-05.webp", url: "/theme/floral-05/" },
    { name: "Floral 06", image: "/wp-content/uploads/2025/03/TEMA-FLORAL-06.webp", url: "/theme/floral-06/" },
    { name: "Floral 07", image: "/wp-content/uploads/2025/03/TEMA-FLORAL-07.webp", url: "/theme/floral-07/" },
    { name: "Premium 01", image: "/wp-content/uploads/2025/03/TEMA-PREMIUM-01.webp", url: "/theme/premium-01/" },
    { name: "Premium 02", image: "/wp-content/uploads/2025/03/TEMA-PREMIUM-02.webp", url: "/theme/premium-02/" },
    { name: "Premium 03", image: "/wp-content/uploads/2025/03/TEMA-PREMIUM-03.webp", url: "/theme/premium-03/" },
    { name: "Premium 04", image: "/wp-content/uploads/2025/03/TEMA-PREMIUM-04.webp", url: "/theme/premium-04/" },
    { name: "Premium 05", image: "/wp-content/uploads/2025/03/TEMA-PREMIUM-05.webp", url: "/theme/premium-05/" },
    { name: "Premium 06", image: "/wp-content/uploads/2025/03/TEMA-PREMIUM-06.webp", url: "/theme/premium-06/" },
    { name: "Premium 07", image: "/wp-content/uploads/2025/03/TEMA-PREMIUM-07.webp", url: "/theme/premium-07/" }
  ],
  "Khitan": [
    { name: "Khitan 1", image: "/wp-content/uploads/2025/03/KHITAN-01.webp", url: "/tema/khitan-01/" },
    { name: "Khitan 2", image: "/wp-content/uploads/2025/03/KHITAN-02.webp", url: "/tema/khitan-02/" },
    { name: "Khitan 3", image: "/wp-content/uploads/2025/03/KHITAN-03.webp", url: "/tema/khitan-03/" },
    { name: "Khitan 4", image: "/wp-content/uploads/2025/03/KHITAN-04.webp", url: "/tema/khitan-04/" },
    { name: "Khitan 5", image: "/wp-content/uploads/2025/03/KHITAN-05.webp", url: "/tema/khitan-05/" }
  ],
  "Aqiqah": [
    { name: "Tema Aqiqah 1", image: "/wp-content/uploads/2025/03/AQIQAH-01.webp", url: "/tema/aqiqah-01/" },
    { name: "Tema Aqiqah 2", image: "/wp-content/uploads/2025/03/AQIQAH-02.webp", url: "/tema/aqiqah-02/" },
    { name: "Tema Aqiqah 3", image: "/wp-content/uploads/2025/03/AQIQAH-03.webp", url: "/tema/aqiqah-03/" },
    { name: "Tema Aqiqah 4", image: "/wp-content/uploads/2025/03/AQIQAH-04.webp", url: "/tema/aqiqah-04/" },
    { name: "Tema Aqiqah 5", image: "/wp-content/uploads/2025/03/AQIQAH-05.webp", url: "/tema/aqiqah-05/" }
  ],
  "Ulang Tahun": [
    { name: "Ulang Tahun 1", image: "/wp-content/uploads/2025/04/BIRTHDAY-01.webp", url: "/tema/ulang-tahun-1/" },
    { name: "Ulang Tahun 2", image: "/wp-content/uploads/2025/04/BIRTHDAY-02.webp", url: "/tema/ulang-tahun-2/" },
    { name: "Ulang Tahun 3", image: "/wp-content/uploads/2025/04/BIRTHDAY-03.webp", url: "/tema/ulang-tahun-3/" },
    { name: "Ulang Tahun 4", image: "/wp-content/uploads/2025/04/BIRTHDAY-04.webp", url: "/tema/ulang-tahun-4/" },
    { name: "Ulang Tahun 5", image: "/wp-content/uploads/2025/04/BIRTHDAY-05.webp", url: "/tema/ulang-tahun-5/" }
  ]
};

export const PORTFOLIO_CATEGORIES = [
  { id: "all", label: "Semua Karya" },
  { id: "wisuda", label: "Portrait & Wisuda" },
  { id: "keluarga", label: "Keluarga & Maternity" },
  { id: "wedding", label: "Wedding & Adat" },
  { id: "outdoor", label: "Prewedding Outdoor" },
  { id: "komersial", label: "Produk & Komersial" },
  { id: "undangan", label: "Undangan Digital" }
];

// Foto utama diikuti foto tambahan dalam gallery (image, thumbnail opsional, alt).
// Saat belum ada foto tambahan, detailCrops menampilkan detail dari foto utama.
// Tiap potongan berisi titik tengah x/y (%) dan lebar persegi (% lebar foto).
export const PORTFOLIO_ITEMS = [
  {
    id: "karya-wisuda-01",
    title: "Potret Wisuda & Selempang Tenun",
    category: "wisuda",
    categoryLabel: "Portrait & Wisuda",
    image: "assets/images/portfolio-wisuda.jpg",
    detailCrops: [[50, 26, 55], [64, 78, 45], [38, 56, 50]],
    aspect: "portrait",
    featured: true,
    location: "Indoor Studio · Pisak Art Kuang",
    backdrop: "Charcoal Umber Hand-Painted Canvas",
    lighting: "Rembrandt Key Octabox 120cm + Warm Hair Light",
    exif: "85mm · f/2.2 · 1/160s · ISO 100",
    packageRef: "paket-wisuda",
    story:
      "Potret kelulusan bergaya editorial klasik yang memadukan ketegasan toga akademik dengan aksen kain tenun khas Nusantara dan pencahayaan lembut berdimensi."
  },
  {
    id: "karya-wedding-01",
    title: "Keanggunan Pengantin Adat Sumbawa",
    category: "wedding",
    categoryLabel: "Wedding & Adat",
    image: "assets/images/portfolio-wedding-adat.jpg",
    detailCrops: [[35, 29, 37], [64, 24, 38], [56, 63, 48], [33, 70, 44]],
    aspect: "portrait",
    featured: true,
    location: "Indoor Studio · Pisak Art Kuang",
    backdrop: "Deep Olive Charcoal Textured Muslin",
    lighting: "Dual Softbox Sculpted Key + Golden Rim Strobe",
    exif: "50mm · f/2.8 · 1/125s · ISO 100",
    packageRef: "paket-wedding",
    story:
      "Menonjolkan kilau benang emas kain songket dan mahkota adat Nusa Tenggara Barat melalui pencahayaan dramatis yang menjaga detail tekstur busana tetap kaya."
  },
  {
    id: "karya-keluarga-01",
    title: "Harmoni Keluarga Hangat",
    category: "keluarga",
    categoryLabel: "Keluarga & Maternity",
    image: "assets/images/portfolio-family.jpg",
    detailCrops: [[38, 48, 24], [65, 44, 24], [50, 25, 32], [52, 40, 57]],
    aspect: "landscape",
    featured: true,
    location: "Indoor Studio · Pisak Art Kuang",
    backdrop: "Warm Alabaster Seamless Paper",
    lighting: "Broad Parabolic Umbrella + Bounce Fill",
    exif: "35mm · f/4.0 · 1/160s · ISO 125",
    packageRef: "paket-keluarga",
    story:
      "Interaksi keluarga yang natural tanpa pose kaku. Tata cahaya merata memastikan ekspresi anak-anak hingga orang tua terekam tajam dan hangat."
  },
  {
    id: "karya-outdoor-01",
    title: "Senja Pesisir Sumbawa Barat",
    category: "outdoor",
    categoryLabel: "Prewedding Outdoor",
    image: "assets/images/portfolio-prewedding-outdoor.jpg",
    detailCrops: [[52, 30, 27], [47, 69, 30], [23, 63, 34], [83, 38, 33]],
    aspect: "landscape",
    featured: true,
    location: "Perbukitan Pesisir · Kab. Sumbawa Barat",
    backdrop: "Lanskap Alam Bukit & Laut Sumbawa Barat",
    lighting: "Golden Hour Backlight + Portable Off-Camera Fill",
    exif: "85mm · f/1.8 · 1/1000s · ISO 100",
    packageRef: "paket-prewedding",
    story:
      "Sesi prewedding outdoor menjelang matahari terbenam di lanskap perbukitan savana Sumbawa Barat dengan gradasi warna film medium-format."
  },
  {
    id: "karya-maternity-01",
    title: "Serenitas Maternity Fine-Art",
    category: "keluarga",
    categoryLabel: "Keluarga & Maternity",
    image: "assets/images/portfolio-maternity.jpg",
    detailCrops: [[51, 26, 39], [45, 63, 43], [50, 46, 66]],
    aspect: "portrait",
    featured: false,
    location: "Indoor Studio · Pisak Art Kuang",
    backdrop: "Stone Beige Archival Canvas",
    lighting: "Window-Style Strip Softbox + Negative Fill",
    exif: "85mm · f/2.5 · 1/160s · ISO 100",
    packageRef: "paket-wisuda",
    story:
      "Potret kehamilan bernuansa puitis dan privat, mengutamakan kenyamanan ibu dengan arahan pose lembut dan siluet cahaya samping yang menenangkan."
  },
  {
    id: "karya-komersial-01",
    title: "Katalog Produk & Kuliner UMKM",
    category: "komersial",
    categoryLabel: "Produk & Komersial",
    image: "assets/images/portfolio-commercial.jpg",
    detailCrops: [[67, 39, 55], [32, 87, 32], [35, 34, 49], [65, 68, 52]],
    aspect: "portrait",
    featured: false,
    location: "Tabletop Commercial Set · Pisak Art Kuang",
    backdrop: "Batu Vulkanik & Kayu Jati Solid",
    lighting: "Directional Grid Strobe + Diffused Overhead Scrim",
    exif: "90mm Macro · f/8.0 · 1/200s · ISO 100",
    packageRef: "paket-komersial",
    story:
      "Visual produk berstandar komersial untuk pelaku UMKM, kopi lokal, kuliner, dan brand kreatif di Sumbawa Barat agar tampil meyakinkan di katalog maupun media sosial."
  },
  {
    id: "karya-undangan-01",
    title: "Undangan Digital",
    category: "undangan",
    categoryLabel: "Website Acara",
    image: "assets/images/portfolio-undangan.webp",
    packageRef: "paket-undangan",
    catalogUrl: INVITATION_CATALOG_URL,
    story: "Undangan digital adalah undangan berbentuk halaman web yang bisa Anda bagikan melalui WhatsApp atau media sosial. Dengan membuka tautannya, tamu dapat melihat tanggal, waktu, dan lokasi acara langsung dari ponsel. Pilih tema untuk pernikahan, khitan, aqiqah, atau ulang tahun, lalu lengkapi detail acara Anda."
  }
];

export const STUDIO_BACKDROPS = [
  {
    id: "terracotta-canvas",
    name: "Terracotta Editorial",
    toneHex: "#B86B4B",
    secondaryHex: "#8C4A32",
    badge: "Favorit Couple & Personal",
    lightingStyle: "Warm Golden Key + Soft Rim Light",
    bestFor: ["Personal Branding", "Couple Portrait", "Prewedding Casual", "Maternity"],
    description:
      "Latar bernuansa tanah liat hangat khas Sumbawa yang memberikan kesan artistik, hidup, dan sangat menyatu dengan warna kulit tropis Indonesia.",
    wardrobeAdvice:
      "Sangat serasi dengan busana berwarna putih tulang (ivory), krem linen, cokelat tua, hitam klasik, atau olive green. Hindari baju oranye menyala agar tidak menyatu dengan latar.",
    wardrobeSwatches: [
      { name: "Ivory Linen", hex: "#F5F0E6" },
      { name: "Espresso", hex: "#2C221E" },
      { name: "Sage Olive", hex: "#5F6B54" },
      { name: "Sand Beige", hex: "#D6C4B0" }
    ]
  },
  {
    id: "charcoal-darkroom",
    name: "Charcoal Umber Klasik",
    toneHex: "#2B2724",
    secondaryHex: "#171513",
    badge: "Terpopuler Wisuda & Adat",
    lightingStyle: "Sculpted Rembrandt & Hair Separation Light",
    bestFor: ["Wisuda & Keluarga", "Pakaian Adat Sumbawa", "Potret Eksekutif", "Fine-Art Portrait"],
    description:
      "Latar gelap bertekstur kanvas lukis yang menciptakan kesan mewah, khidmat, dan tak lekang oleh waktu—membuat warna emas songket maupun toga wisuda tampak menonjol.",
    wardrobeAdvice:
      "Ideal untuk toga wisuda, busana adat tenun/songket bernuansa emas & marun, jas formal, kebaya pastel, maupun kemeja putih bersih.",
    wardrobeSwatches: [
      { name: "Songket Gold", hex: "#C89B53" },
      { name: "Maroon Adat", hex: "#6E262E" },
      { name: "Crisp White", hex: "#FAF9F6" },
      { name: "Champagne", hex: "#E4D3B8" }
    ]
  },
  {
    id: "alabaster-clean",
    name: "Alabaster Minimalist",
    toneHex: "#EAE3D7",
    secondaryHex: "#D5CBB9",
    badge: "Terbaik untuk Keluarga & Anak",
    lightingStyle: "High-Key Diffused Daylight Bounce",
    bestFor: ["Foto Keluarga Besar", "Maternity & Anak", "Katalog Fashion", "Grup Sahabat"],
    description:
      "Nuansa terang, bersih, dan lapang seperti galeri modern. Memberikan ruang gerak bebas bagi anak-anak serta menghasilkan tone warna cerah yang natural.",
    wardrobeAdvice:
      "Gunakan palet earth-tone senada antar anggota keluarga (beige, khaki, terracotta lembut, denim muda, atau sage) tanpa motif tulisan besar.",
    wardrobeSwatches: [
      { name: "Warm Taupe", hex: "#9F8C78" },
      { name: "Terracotta", hex: "#B85D3B" },
      { name: "Soft Cream", hex: "#F3EDE2" },
      { name: "Muted Denim", hex: "#5C7080" }
    ]
  },
  {
    id: "official-pasfoto",
    name: "Formal Studio & Pas Foto",
    toneHex: "#1E4D8C",
    secondaryHex: "#B8292F",
    badge: "Standar Resmi & Instansi",
    lightingStyle: "Clamshell Even Shadowless Lighting",
    bestFor: ["Pas Foto Ijazah & Nikah", "CPNS / BUMN / Visa", "Profil Perusahaan", "ID Card Instansi"],
    description:
      "Pencahayaan simetris bebas bayangan keras dengan pilihan latar Merah, Biru, Putih bersih, atau Abu-abu korporat—lengkap dengan perapihan warna presisi.",
    wardrobeAdvice:
      "Kemeja putih berkerah rapi, jas/blazer gelap, dasi, atau jilbab polos yang kontras dengan warna latar persyaratan dokumen Anda.",
    wardrobeSwatches: [
      { name: "Biru Resmi", hex: "#1E4D8C" },
      { name: "Merah Resmi", hex: "#B8292F" },
      { name: "Putih Dokumen", hex: "#FFFFFF" },
      { name: "Abu Korporat", hex: "#6D7278" }
    ]
  }
];

export const STUDIO_PACKAGES = [
  {
    id: "paket-pasfoto",
    name: "Pas Foto & Portrait Express",
    subtitle: "Dokumen resmi, buku nikah, ijazah, visa & profil profesional",
    price: 75000,
    unit: "per orang",
    durationMinutes: 20,
    maxPersons: 1,
    includedPersons: 1,
    extraPersonFee: 50000,
    popular: false,
    deliverables: [
      "Sesi studio 15–20 menit dengan arahan postur rapi",
      " Bebas pilih warna latar resmi (Merah, Biru, Putih, Abu) + ganti warna digital",
      "3 file retouch halus (natural skin & perapihan pakaian)",
      "Paket cetak kertas foto kristal (2×3, 3×4, dan 4×6)",
      "File softcopy resolusi tinggi via Google Drive / WhatsApp di hari yang sama"
    ]
  },
  {
    id: "paket-wisuda",
    name: "Portrait, Wisuda & Couple",
    subtitle: "Sesi personal, kelulusan, maternity, atau pasangan di dalam studio",
    price: 350000,
    unit: "per sesi",
    durationMinutes: 45,
    maxPersons: 5,
    includedPersons: 4,
    extraPersonFee: 35000,
    popular: true,
    badge: "Paling Diminati",
    deliverables: [
      "Durasi pemotretan 45 menit (hingga 4 orang termasuk dalam paket)",
      "2 pilihan konsep backdrop & tata cahaya studio profesional",
      "Arahan gaya (pose director) ramah untuk yang belum terbiasa di depan kamera",
      "12 foto pilihan dengan color grading & high-end skin retouching",
      "Cetak 1 lembar ukuran 12R (30×40 cm) + Bingkai Minimalis siap pajang",
      "Semua file foto asli (all raw-converted JPG) via Google Drive"
    ]
  },
  {
    id: "paket-keluarga",
    name: "Family & Group Harmony",
    subtitle: "Potret keluarga inti, keluarga besar, maupun grup sahabat",
    price: 550000,
    unit: "per sesi",
    durationMinutes: 75,
    maxPersons: 15,
    includedPersons: 8,
    extraPersonFee: 30000,
    popular: false,
    deliverables: [
      "Durasi pemotretan leluasa 75 menit (hingga 8 anggota keluarga)",
      "2 konsep latar studio + kombinasi foto bersama & pecahan formasi kecil",
      "20 foto pilihan dengan penyelarasan warna & retouching detail",
      "Cetak 1 lembar besar 16R (40×50 cm) + Bingkai Minimalis elegan",
      "Bonus 4 lembar cetak ukuran 5R untuk dibagikan ke keluarga",
      "Akses galeri digital Google Drive aktif 6 bulan"
    ]
  },
  {
    id: "paket-prewedding",
    name: "Prewedding & Adat Exclusive",
    subtitle: "Konsep indoor adat Sumbawa / modern atau eksplorasi outdoor Sumbawa Barat",
    price: 1450000,
    unit: "per paket",
    durationMinutes: 180,
    maxPersons: 4,
    includedPersons: 2,
    extraPersonFee: 75000,
    popular: false,
    deliverables: [
      "Sesi 3 jam (bisa kombinasi Indoor Studio Kuang + 1 titik Outdoor Taliwang/KSB)",
      "Hingga 3 pergantian busana / konsep pencahayaan",
      "35 foto edit sinematik beresolusi tinggi",
      "Cetak pembesaran 20R (50×60 cm) + Bingkai Eksklusif untuk pajangan resepsi",
      "Video teaser sinematik vertikal 60 detik (siap untuk undangan digital / Reels)",
      "Seluruh file foto sesi tersimpan rapi di Google Drive"
    ]
  },
  {
    id: "paket-wedding",
    name: "Wedding Documentary & Cinema",
    subtitle: "Liputan rangkaian pernikahan adat Sumbawa lengkap: Nyorong, Barodak, Akad & Resepsi",
    price: 1600000,
    pricePrefix: "Mulai",
    unit: "4 pilihan paket",
    durationMinutes: 480,
    maxPersons: 20,
    includedPersons: 2,
    extraPersonFee: 0,
    isWedding: true,
    popular: false,
    badge: "Katalog Resmi Wedding",
    deliverables: [
      "Mencakup 4 susunan acara: Nyorong, Barodak, Akad & Resepsi",
      "Tersedia 4 tingkatan: Paket Foto (File Only), Paket Foto, Paket Silver & Paket Gold",
      "Foto tak terbatas (sepuasnya) & semua file diedit (mulai Paket Foto Rp 2,2 Jt)",
      "Gratis Album, Cetakan 4R + 10G & Gratis Undangan Website",
      "Opsi Video Full dengan Layar (Silver) atau Cinematic Video (Gold) + Flashdisk 16GB"
    ]
  },
  {
    id: "paket-komersial",
    name: "Katalog Produk & Komersial UMKM",
    subtitle: "Foto produk kuliner, fashion, kerajinan lokal & profil tim bisnis",
    price: 450000,
    unit: "per sesi brand",
    durationMinutes: 90,
    maxPersons: 6,
    includedPersons: 4,
    extraPersonFee: 35000,
    popular: false,
    deliverables: [
      "Sesi studio tabletop / model 90 menit (hingga 10 item menu atau produk)",
      "Styling properti dasar studio, pencahayaan multi-strobe tajam & akurat warna",
      "15–20 foto produk siap pakai untuk katalog Instagram, marketplace & banner cetak",
      "Lisensi penggunaan komersial penuh untuk promosi brand Anda"
    ]
  },
  {
    id: "paket-undangan",
    name: "Undangan Digital",
    subtitle: "Undangan website untuk pernikahan, khitan, aqiqah, dan ulang tahun",
    price: 130000,
    unit: "undangan",
    deliverables: [
      "Desain pilihan dari katalog undangan",
      "Nama, jadwal, dan lokasi sesuai acara Anda",
      "Tautan undangan yang bisa dibagikan lewat WhatsApp"
    ]
  }
];

export const WEDDING_CEREMONIES = [
  {
    id: "nyorong",
    number: "01",
    name: "Nyorong",
    defaultTime: "15:30",
    hint: "Prosesi hantaran adat keluarga"
  },
  {
    id: "barodak",
    number: "02",
    name: "Barodak",
    defaultTime: "19:30",
    hint: "Malam barodak / rapancar adat Samawa"
  },
  {
    id: "akad",
    number: "03",
    name: "Akad",
    defaultTime: "08:30",
    hint: "Prosesi ijab kabul pernikahan"
  },
  {
    id: "resepsi",
    number: "04",
    name: "Resepsi",
    defaultTime: "11:00",
    hint: "Acara syukuran & resepsi tamu"
  }
];

export const WEDDING_TIERS = [
  {
    id: "wedding-file-only",
    name: "Paket Foto (File Only)",
    tagline: "Dokumentasi foto seluruh rangkaian acara (softcopy file)",
    eventsLabel: "Nyorong, Barodak, Akad, Resepsi",
    price: 1600000,
    featured: false,
    deliverables: [
      "Liputan 4 rangkaian acara: Nyorong, Barodak, Akad & Resepsi",
      "Penyerahan seluruh file foto dokumentasi (File Only)",
      "Backup file digital resolusi tinggi"
    ]
  },
  {
    id: "wedding-foto",
    name: "Paket Foto",
    tagline: "Paket foto lengkap dengan album, cetakan & undangan website",
    eventsLabel: "Nyorong, Barodak, Akad, Resepsi",
    price: 2200000,
    featured: false,
    deliverables: [
      "Liputan Nyorong, Barodak, Akad & Resepsi",
      "Foto tak terbatas (sepuasnya)",
      "Gratis album foto",
      "Gratis cetakan 50 lembar 4R",
      "Gratis cetak 1 lembar 10G",
      "Semua file diedit",
      "Gratis undangan Website"
    ]
  },
  {
    id: "wedding-silver",
    name: "Paket Silver",
    tagline: "Foto dan video full dengan layar",
    eventsLabel: "Nyorong, Barodak, Akad, Resepsi",
    price: 4000000,
    featured: false,
    badge: "Foto + Video & Layar",
    deliverables: [
      "Foto dan video full dengan layar (Nyorong, Barodak, Akad, Resepsi)",
      "Foto tak terbatas (sepuasnya)",
      "Gratis album foto",
      "Gratis cetakan 50 lembar 4R",
      "Gratis 4 lembar 10G",
      "Semua file diedit",
      "Gratis flashdisk 16GB",
      "Gratis undangan Website"
    ]
  },
  {
    id: "wedding-gold",
    name: "Paket Gold",
    tagline: "Foto dan Cinematic Video eksklusif",
    eventsLabel: "Nyorong, Barodak, Akad, Resepsi",
    price: 4500000,
    featured: true,
    badge: "Paling Lengkap · Cinematic",
    deliverables: [
      "Foto dan Cinematic Video (Nyorong, Barodak, Akad, Resepsi)",
      "Foto tak terbatas (sepuasnya)",
      "Gratis album foto",
      "Gratis cetakan 80 lembar 4R",
      "Gratis 4 lembar 10G",
      "Semua file diedit",
      "Gratis flashdisk 16GB",
      "Gratis undangan Website"
    ]
  }
];

export const CALCULATOR_ADDONS = [
  {
    id: "addon-extra-backdrop",
    name: "Tambah 1 Konsep Backdrop & Durasi +25 Menit",
    price: 120000,
    note: "Ganti suasana latar & outfit tambahan"
  },
  {
    id: "addon-frame-16r",
    name: "Upgrade / Tambah Cetak 16R (40×50 cm) + Bingkai",
    price: 185000,
    note: "Kertas foto luster tahan pudar + frame minimalis"
  },
  {
    id: "addon-canvas-20r",
    name: "Cetak Fine-Art Kanvas 20R (50×60 cm) + Spanram",
    price: 320000,
    note: "Tekstur kanvas galeri mewah siap gantung"
  },
  {
    id: "addon-reels-video",
    name: "Video Cinematic Reels / Behind-The-Scenes (60 dtk)",
    price: 250000,
    note: "Direkam & diedit vertikal siap unggah ke Instagram/TikTok"
  },
  {
    id: "addon-express-edit",
    name: "Layanan Prioritas Express (Selesai 24 Jam)",
    price: 150000,
    note: "Foto retouch selesai keesokan harinya"
  }
];

export const PRINT_SIZES = [
  {
    id: "4r",
    code: "4R",
    cmWidth: 10,
    cmHeight: 15,
    inchLabel: "4 × 6 inci",
    recommendedUse: "Album saku, kenang-kenangan meja kerja & hadiah sahabat",
    printOnlyPrice: 5000,
    framedPrice: 35000
  },
  {
    id: "10r",
    code: "10R",
    cmWidth: 20,
    cmHeight: 25,
    inchLabel: "8 × 10 inci",
    recommendedUse: "Pajangan rak buku, meja konsol & potret wisuda personal",
    printOnlyPrice: 25000,
    framedPrice: 85000
  },
  {
    id: "12r",
    code: "12R",
    cmWidth: 30,
    cmHeight: 40,
    inchLabel: "12 × 16 inci",
    recommendedUse: "Ukuran ideal dinding kamar, ruang kerja & paket standar wisuda",
    printOnlyPrice: 45000,
    framedPrice: 135000
  },
  {
    id: "16r",
    code: "16R",
    cmWidth: 40,
    cmHeight: 50,
    inchLabel: "16 × 20 inci",
    recommendedUse: "Favorit foto keluarga di ruang tamu & foyer rumah",
    printOnlyPrice: 75000,
    framedPrice: 185000
  },
  {
    id: "20r",
    code: "20R",
    cmWidth: 50,
    cmHeight: 60,
    inchLabel: "20 × 24 inci",
    recommendedUse: "Pajangan utama resepsi pernikahan & ruang keluarga luas",
    printOnlyPrice: 120000,
    framedPrice: 275000
  },
  {
    id: "24r",
    code: "24R",
    cmWidth: 60,
    cmHeight: 90,
    inchLabel: "24 × 36 inci",
    recommendedUse: "Statement piece skala galeri untuk potret keluarga besar & prewedding",
    printOnlyPrice: 195000,
    framedPrice: 420000
  }
];

export const STUDIO_SERVICES_EXTRA = [
  {
    title: "Cetak Foto, Sablon Kreatif & Merchandise",
    tag: "Print & Custom Apparel",
    description:
      "Selain cetak foto berbingkai hingga ukuran besar, Pisak Art melayani cetak album, desain dan produksi kaos/topi komunitas, cetak atribut kegiatan, hingga pengadaan kebutuhan penunjang kreatif & ATK.",
    highlights: ["Cetak Luster & Kanvas Bingkai", "Desain & Cetak Kaos / Topi Custom", "Dokumentasi & Atribut Event Lokal"]
  },
  {
    title: "Film Dokumenter & Video Klip Musik",
    tag: "Visual Production House",
    description:
      "Berpengalaman memproduksi film dokumenter profil sekolah dan daerah, video musik talenta lokal Sumbawa Barat, hingga liputan festival budaya dengan alur penceritaan yang kuat.",
    highlights: ["Profil Sekolah & Instansi Daerah", "Video Klip Musik & Budaya NTB", "Color Grading & Tata Suara Sinematik"]
  }
];

export const STUDIO_FAQS = [
  {
    question: "Apakah harus booking jadwal terlebih dahulu atau bisa langsung datang?",
    answer:
      "Untuk Pas Foto Express atau cetak foto, Anda dapat langsung berkunjung ke studio kami di Kelurahan Kuang pada jam operasional. Namun untuk sesi Foto Wisuda, Keluarga, Maternity, dan Prewedding, kami sangat menyarankan reservasi H-2 atau H-3 agar ruang studio dan tata cahaya telah disiapkan khusus untuk sesi Anda tanpa mengantre."
  },
  {
    question: "Berapa kapasitas maksimal orang di dalam ruang studio?",
    answer:
      "Ruang studio indoor Pisak Art nyaman menampung hingga 12–15 orang dalam satu frame (sangat cocok untuk keluarga besar atau grup sahabat wisuda). Tim kami akan mengatur susunan kursi dan level tinggi-rendah posisi agar setiap wajah terlihat jelas dan proporsional."
  },
  {
    question: "Saya kaku di depan kamera, apakah akan diarahkan gayanya?",
    answer:
      "Tentu saja! Sebagian besar klien kami bukan model profesional. Fotografer kami memandu postur tubuh, posisi tangan, hingga ekspresi secara santai selama sesi berlangsung sehingga hasil foto tetap terlihat luwes dan natural."
  },
  {
    question: "Berapa lama hasil file foto dan cetakan bingkai selesai?",
    answer:
      "Seluruh file asli (softcopy pilihan/all files sesuai paket) kami unggah ke Google Drive dalam 1×24 jam setelah sesi. Untuk foto hasil retouching detail membutuhkan 2–4 hari kerja, sedangkan cetakan beserta bingkai siap diambil di studio dalam 3–5 hari kerja (tersedia opsi Express 24 jam)."
  },
  {
    question: "Apakah melayani pemotretan panggilan ke rumah atau lokasi outdoor di luar Taliwang?",
    answer:
      "Ya, tim Pisak Art Studio melayani sesi pemotretan dan liputan video di seluruh wilayah Kabupaten Sumbawa Barat (Taliwang, Seteluk, Poto Tano, Brang Rea, Maluk, Sekongkang, Jereweh) maupun luar daerah dengan penyesuaian akomodasi transportasi."
  }
];
