/**
 * PISAK ART STUDIO — Modul Interaktif Utama
 * Tanpa dependensi framework eksternal, ringan untuk Cloudflare Pages CDN.
 */

import {
  STUDIO_CONFIG,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  INVITATION_CATALOG_URL,
  INVITATION_THEMES,
  STUDIO_BACKDROPS,
  STUDIO_PACKAGES,
  WEDDING_CEREMONIES,
  WEDDING_TIERS,
  CALCULATOR_ADDONS,
  PRINT_SIZES,
  STUDIO_SERVICES_EXTRA,
  STUDIO_FAQS
} from "./studio-data.js?v=20261219-7";
import { fetchInvitationThemes } from "./invitation-catalog.js?v=20261219-7";

const idrFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

function formatRupiah(amount) {
  return idrFormatter.format(amount);
}

/* State Aplikasi */
const state = {
  activeCategory: "all",
  filteredPortfolio: [...PORTFOLIO_ITEMS],
  album: null,
  photoIndex: 0,
  activeBackdropId: STUDIO_BACKDROPS[0].id,
  selectedPackageId: "paket-wisuda",
  selectedWeddingTierId: "wedding-gold",
  weddingSchedule: {},
  personsCount: 2,
  selectedAddons: new Set(),
  selectedPrintId: "16r",
  printOrientation: "portrait",
  toastTimer: null
};

/* Utilitas Toast Pemberitahuan */
function showToast(message, durationMs = 4400) {
  const toast = document.getElementById("studio-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;

  if (state.toastTimer) {
    clearTimeout(state.toastTimer);
  }
  state.toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, durationMs);
}

/* ==========================================================================
   1. NAVIGASI MOBILE
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggleBtn || !drawer) return;

  const closeDrawer = () => {
    toggleBtn.setAttribute("aria-expanded", "false");
    drawer.hidden = true;
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", String(!isExpanded));
    drawer.hidden = isExpanded;
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) {
      closeDrawer();
    }
  });
}

/* ==========================================================================
   2. GALERI PORTOFOLIO & DARKROOM EXIF LIGHTBOX
   ========================================================================== */
function renderPortfolioFilters() {
  const container = document.getElementById("portfolio-filters");
  if (!container) return;

  container.innerHTML = PORTFOLIO_CATEGORIES.map((cat) => {
    const isActive = cat.id === state.activeCategory;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive}"
        class="filter-pill ${isActive ? "active" : ""}"
        data-category="${cat.id}"
      >
        ${cat.label}
      </button>
    `;
  }).join("");

  container.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeCategory = btn.dataset.category;
      state.filteredPortfolio =
        state.activeCategory === "all"
          ? [...PORTFOLIO_ITEMS]
          : PORTFOLIO_ITEMS.filter((item) => item.category === state.activeCategory);
      renderPortfolioFilters();
      renderPortfolioGrid();
    });
  });
}

function albumPhotos(item) {
  const cover = { image: item.image, alt: item.title };
  if (item.catalogUrl) return [cover];
  if (item.gallery?.length) return [cover, ...item.gallery];
  return [cover, ...(item.detailCrops || []).map((crop, index) => ({
    image: item.image,
    alt: `${item.title}, detail ${index + 1}`,
    crop
  }))];
}

function previewImage(photo) {
  const image = `<img src="${photo.thumbnail || photo.image}" alt="" loading="lazy" />`;
  if (!photo.crop) return image;
  const [x, y, width] = photo.crop;
  return `<span class="photo-crop" style="--x:${x}%;--y:${y}%;--size:${10000 / width}%">${image}</span>`;
}

function renderPortfolioGrid() {
  const grid = document.getElementById("portfolio-grid");
  if (!grid) return;

  grid.innerHTML = state.filteredPortfolio.map((item, index) => {
    const photos = albumPhotos(item);
    const action = item.catalogUrl ? "Lihat undangan" : "Buka galeri";
    return `
      <article class="portfolio-card">
        <button type="button" class="portfolio-card-btn" data-index="${index}"
          aria-haspopup="dialog" aria-label="${action} ${item.title}">
          <span class="portfolio-thumb ${item.catalogUrl ? "invitation-cover" : "album-cover"}">
            ${photos.slice(0, 3).map(photo => `<span class="cover-cell">${previewImage(photo)}</span>`).join("")}
          </span>
          <span class="portfolio-card-body">
            <span class="portfolio-cat">${item.categoryLabel}</span>
            <span class="portfolio-title">${item.title}</span>
          </span>
        </button>
        ${item.catalogUrl ? `
          <button type="button" class="btn btn-outline btn-sm" data-index="${index}" aria-haspopup="dialog">
            Lihat Katalog Undangan
          </button>` : ""}
      </article>
    `;
  }).join("");

  grid.querySelectorAll("button[data-index]").forEach((button) => {
    button.addEventListener("click", () => openLightbox(state.filteredPortfolio[button.dataset.index]));
  });
}

let invitationThemes = INVITATION_THEMES;
let catalogRequest;

function refreshInvitationThemes() {
  if (catalogRequest) return;
  catalogRequest = fetchInvitationThemes(INVITATION_CATALOG_URL).then((themes) => {
    if (JSON.stringify(themes) === JSON.stringify(invitationThemes)) return;
    invitationThemes = themes;
    populateInvitationSelect();
    if (state.selectedPackageId === "paket-undangan") recalculateSession();

    const dialog = document.getElementById("portfolio-lightbox");
    if (dialog.open && state.album.item.catalogUrl) renderInvitationCatalog();
  }).catch((error) => {
    // Daftar cadangan sudah ditampilkan. Coba lagi saat katalog dibuka kembali.
    console.warn("Menggunakan daftar undangan cadangan.", error);
    catalogRequest = null;
  });
}

function populateInvitationSelect() {
  const select = document.getElementById("invitation-theme");
  const selected = select.value;
  select.replaceChildren(new Option("Pilih tema sesuai jenis acara", ""));
  for (const [event, themes] of Object.entries(invitationThemes)) {
    const group = document.createElement("optgroup");
    group.label = event;
    for (const { name } of themes) group.append(new Option(name, name));
    select.append(group);
  }
  select.value = selected;
  if (select.selectedIndex < 0) select.selectedIndex = 0;
}

function markInvitationTheme() {
  const name = document.getElementById("invitation-theme").value;
  document.querySelectorAll("#lb-thumbnails a").forEach((link) => {
    link.setAttribute("aria-current", String(link.dataset.theme === name));
  });
  document.getElementById("lb-selection").textContent = name
    ? `Tema pilihan Anda: ${name}. Anda dapat memesan tema ini atau memilih tema lain.`
    : "Pilih gambar untuk melihat contoh di tab baru. Tema yang Anda buka akan dipilih di formulir pemesanan.";
}

function renderInvitationCatalog(reset = false) {
  const grid = document.getElementById("lb-thumbnails");
  const filter = document.getElementById("lb-event");
  const previous = reset ? "" : filter.value;
  const focused = grid.contains(document.activeElement) && document.activeElement.dataset.theme;
  filter.replaceChildren(new Option("Semua acara", ""));
  for (const event of Object.keys(invitationThemes)) filter.add(new Option(event, event));
  filter.value = Object.hasOwn(invitationThemes, previous) ? previous : "";

  const themes = invitationThemes[filter.value] ?? Object.values(invitationThemes).flat();
  const links = themes.map(({ name, image, url }) => {
    const link = document.createElement("a");
    link.className = "album-thumb";
    link.href = new URL(url, INVITATION_CATALOG_URL).href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.dataset.theme = name;
    link.setAttribute("aria-label", `Buka ${name} di tab baru`);
    const thumb = new Image();
    thumb.alt = name;
    thumb.loading = "lazy";
    thumb.referrerPolicy = "no-referrer";
    thumb.addEventListener("error", () => { link.textContent = name; });
    thumb.src = new URL(image, INVITATION_CATALOG_URL).href;
    link.append(thumb);
    return link;
  });
  grid.replaceChildren(...links);
  grid.scrollTop = 0;
  document.getElementById("lb-counter").textContent = `${themes.length} tema`;
  markInvitationTheme();
  if (focused) (links.find(link => link.dataset.theme === focused) || filter).focus();
}

function showThumbnails() {
  const { item, photos } = state.album;
  const grid = document.getElementById("lb-thumbnails");
  document.getElementById("lb-viewer").hidden = true;
  document.getElementById("lb-detail").scrollTop = 0;
  document.querySelector(".lb-specs").hidden = !item.exif;
  document.getElementById("lb-back").hidden = true;
  if (!item.catalogUrl) {
    document.getElementById("lb-counter").textContent = photos.some(photo => photo.crop)
      ? "Foto & detail" : `${photos.length} foto`;
  }
  grid.hidden = false;
  grid.setAttribute("aria-label", item.title);
  grid.children[state.photoIndex]?.focus();
}

function showPhoto(index) {
  const { item, photos } = state.album;
  const photo = photos[index];
  state.photoIndex = index;
  document.getElementById("lb-thumbnails").hidden = true;
  document.getElementById("lb-back").hidden = false;
  document.getElementById("lb-viewer").hidden = false;
  document.getElementById("lb-detail").scrollTop = 0;
  document.getElementById("lb-counter").textContent = `${index + 1} / ${photos.length}`;
  document.getElementById("lb-prev").hidden = photos.length < 2;
  document.getElementById("lb-next").hidden = photos.length < 2;

  document.getElementById("lb-original").hidden = !photo.crop;
  document.querySelector(".lb-specs").hidden = !item.exif || photo.image !== item.image;
  const image = document.getElementById("lb-image");
  image.src = photo.image;
  image.alt = photo.alt || item.title;
  const frame = image.parentElement;
  frame.classList.toggle("photo-crop", Boolean(photo.crop));
  if (photo.crop) {
    const [x, y, width] = photo.crop;
    frame.style.setProperty("--x", x + "%");
    frame.style.setProperty("--y", y + "%");
    frame.style.setProperty("--size", 10000 / width + "%");
  }
}

function openLightbox(item) {
  const dialog = document.getElementById("portfolio-lightbox");
  const grid = document.getElementById("lb-thumbnails");
  const photos = albumPhotos(item);
  state.album = { item, photos };
  state.photoIndex = 0;
  dialog.setAttribute("aria-label", item.title);
  document.getElementById("lb-event").hidden = !item.catalogUrl;
  document.getElementById("lb-selection").hidden = !item.catalogUrl;
  if (item.catalogUrl) {
    renderInvitationCatalog(true);
    refreshInvitationThemes();
  } else {
    grid.innerHTML = photos.map((photo, index) => `
      <button class="album-thumb" type="button" data-photo="${index}"
        aria-label="Buka ${photo.alt || item.title}, ${index + 1} dari ${photos.length}">
        ${previewImage(photo)}
      </button>
    `).join("");
  }
  showThumbnails();
  grid.scrollTop = 0;

  document.getElementById("lb-category").textContent = item.categoryLabel;
  document.getElementById("lb-title").textContent = item.title;
  document.getElementById("lb-story").textContent = item.story;
  document.getElementById("lb-book-concept").textContent = item.catalogUrl
    ? "Pesan Undangan Digital"
    : "Booking Konsep Seperti Ini";

  if (item.exif) {
    document.getElementById("lb-exif").textContent = item.exif;
    document.getElementById("lb-lighting").textContent = item.lighting;
    document.getElementById("lb-backdrop").textContent = `${item.backdrop} (${item.location})`;
  }
  dialog.showModal();
  if (item.catalogUrl) document.getElementById("lb-event").focus();
  else grid.firstElementChild.focus();
}

function initLightboxControls() {
  const dialog = document.getElementById("portfolio-lightbox");
  if (!dialog) return;

  const grid = document.getElementById("lb-thumbnails");
  const back = document.getElementById("lb-back");
  const bookConceptBtn = document.getElementById("lb-book-concept");
  const stepPhoto = (delta) => {
    const len = state.album.photos.length;
    showPhoto((state.photoIndex + delta + len) % len);
  };

  document.getElementById("lb-event").addEventListener("change", () => renderInvitationCatalog());
  grid.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-theme]");
    if (link) {
      document.getElementById("invitation-theme").value = link.dataset.theme;
      if (state.selectedPackageId === "paket-undangan") recalculateSession();
      markInvitationTheme();
      return;
    }
    const button = event.target.closest("button[data-photo]");
    if (!button) return;
    showPhoto(Number(button.dataset.photo));
    back.focus();
  });
  back.addEventListener("click", showThumbnails);
  document.getElementById("lb-original").addEventListener("click", () => {
    showPhoto(0);
    back.focus();
  });
  document.getElementById("lb-close").addEventListener("click", () => dialog.close());
  document.getElementById("lb-prev").addEventListener("click", () => stepPhoto(-1));
  document.getElementById("lb-next").addEventListener("click", () => stepPhoto(1));

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("cancel", (event) => {
    if (!back.hidden) {
      event.preventDefault();
      showThumbnails();
    }
  });
  dialog.addEventListener("keydown", (event) => {
    if (back.hidden) return;
    if (event.key === "ArrowLeft") stepPhoto(-1);
    if (event.key === "ArrowRight") stepPhoto(1);
  });

  bookConceptBtn.addEventListener("click", () => {
    const { item } = state.album;
    dialog.close();
    const note = item.catalogUrl ? "" : `Referensi karya: "${item.title}" (${item.backdrop})`;
    selectPackageInCalculator(item.packageRef, note);
  });
}

/* ==========================================================================
   3. SIMULASI BACKDROP & HARMONI WARNA BUSANA
   ========================================================================== */
function renderBackdropExplorer() {
  const tabsContainer = document.getElementById("backdrop-tabs");
  if (!tabsContainer) return;

  tabsContainer.innerHTML = STUDIO_BACKDROPS.map((bd) => {
    const isActive = bd.id === state.activeBackdropId;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive}"
        class="backdrop-tab ${isActive ? "active" : ""}"
        data-backdrop-id="${bd.id}"
      >
        <span class="backdrop-dot" style="background: linear-gradient(135deg, ${bd.toneHex}, ${bd.secondaryHex});"></span>
        <span>
          <span class="backdrop-tab-title">${bd.name}</span>
          <span class="backdrop-tab-sub">${bd.badge}</span>
        </span>
      </button>
    `;
  }).join("");

  tabsContainer.querySelectorAll(".backdrop-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeBackdropId = btn.dataset.backdropId;
      renderBackdropExplorer();
      updateBackdropStage();
    });
  });

  updateBackdropStage();
}

function updateBackdropStage() {
  const active = STUDIO_BACKDROPS.find((b) => b.id === state.activeBackdropId) || STUDIO_BACKDROPS[0];
  const stagePreview = document.getElementById("stage-preview");
  if (!stagePreview || !active) return;

  stagePreview.style.setProperty("--stage-primary", active.toneHex);
  stagePreview.style.setProperty("--stage-secondary", active.secondaryHex);

  document.getElementById("stage-badge").textContent = active.badge;
  document.getElementById("stage-lighting").textContent = active.lightingStyle;
  document.getElementById("stage-title").textContent = active.name;
  document.getElementById("stage-description").textContent = active.description;
  document.getElementById("stage-wardrobe-text").textContent = active.wardrobeAdvice;

  document.getElementById("stage-bestfor").innerHTML = active.bestFor
    .map((tag) => `<span class="tag-pill">${tag}</span>`)
    .join("");

  document.getElementById("stage-swatches").innerHTML = active.wardrobeSwatches
    .map(
      (sw) => `
      <span class="swatch-chip">
        <span class="swatch-color" style="background-color: ${sw.hex};"></span>
        <span>${sw.name}</span>
      </span>
    `
    )
    .join("");
}

function initBackdropAction() {
  const useBtn = document.getElementById("btn-use-backdrop");
  if (!useBtn) return;

  useBtn.addEventListener("click", () => {
    const active = STUDIO_BACKDROPS.find((b) => b.id === state.activeBackdropId);
    if (!active) return;
    if (state.selectedPackageId === "paket-undangan") {
      showToast("Pilih paket foto terlebih dahulu. Pilihan ini tidak berlaku untuk undangan digital.");
      return;
    }
    const backdropSelect = document.getElementById("calc-backdrop");
    if (backdropSelect) {
      backdropSelect.value = active.name;
    }
    showToast(`Konsep latar "${active.name}" dipilih pada kalkulator reservasi.`);
    document.getElementById("kalkulator-booking")?.scrollIntoView({ behavior: "smooth" });
  });
}

/* ==========================================================================
   4. PAKET STUDIO, KATALOG WEDDING SAMAWA & KALKULATOR RESERVASI WHATSAPP
   ========================================================================== */
function initWeddingDefaultSchedule() {
  const now = new Date();
  const day1 = new Date(now.getTime() + 7 * 86400000).toISOString().split("T")[0];
  const day2 = new Date(now.getTime() + 8 * 86400000).toISOString().split("T")[0];

  WEDDING_CEREMONIES.forEach((cer, idx) => {
    state.weddingSchedule[cer.id] = {
      enabled: true,
      date: idx < 2 ? day1 : day2,
      time: cer.defaultTime
    };
  });
}

function renderPackagesGrid() {
  const grid = document.getElementById("packages-grid");
  if (!grid) return;

  grid.innerHTML = STUDIO_PACKAGES.map((pkg) => {
    const showBadge = (pkg.popular || pkg.isWedding) && pkg.badge;
    const priceLabel = pkg.pricePrefix
      ? `${pkg.pricePrefix} ${formatRupiah(pkg.price)}`
      : formatRupiah(pkg.price);
    const btnLabel = pkg.id === "paket-undangan"
      ? "Pilih Tema &amp; Pesan Undangan"
      : pkg.isWedding
        ? "Lihat 4 Paket Wedding &amp; Atur Jadwal"
        : "Pilih &amp; Sesuaikan Paket";

    return `
      <article class="package-card ${pkg.popular ? "is-popular" : ""}">
        ${showBadge ? `<span class="popular-ribbon">${pkg.badge}</span>` : ""}
        <div>
          <h3 class="pkg-title">${pkg.name}</h3>
          <p class="pkg-sub">${pkg.subtitle}</p>
          <div class="pkg-price-row">
            <span class="pkg-price">${priceLabel}</span>
            <span class="pkg-unit">/ ${pkg.unit}</span>
          </div>
          <ul class="pkg-list">
            ${pkg.deliverables.map((d) => `<li>${d.trim()}</li>`).join("")}
          </ul>
        </div>
        <button
          type="button"
          class="btn ${pkg.popular ? "btn-primary" : "btn-outline"} btn-block js-select-pkg"
          data-pkg-id="${pkg.id}"
        >
          ${btnLabel}
        </button>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".js-select-pkg").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pkgId = btn.dataset.pkgId;
      if (pkgId === "paket-wedding") {
        document.getElementById("katalog-wedding")?.scrollIntoView({ behavior: "smooth" });
      } else {
        selectPackageInCalculator(pkgId);
      }
    });
  });
}

function renderWeddingTiersCatalog() {
  const container = document.getElementById("wedding-tiers-grid");
  if (!container) return;

  container.innerHTML = WEDDING_TIERS.map((tier) => {
    const isCurrentWedding =
      state.selectedPackageId === "paket-wedding" && state.selectedWeddingTierId === tier.id;
    return `
      <article class="wedding-tier-card ${tier.featured ? "is-featured" : ""} ${isCurrentWedding ? "is-selected" : ""}">
        ${tier.badge ? `<span class="wedding-tier-badge">${tier.badge}</span>` : ""}
        <div>
          <span class="wedding-events-pill">${tier.eventsLabel}</span>
          <h4 class="wedding-tier-name">${tier.name}</h4>
          <p class="wedding-tier-tagline">${tier.tagline}</p>
          <strong class="wedding-tier-price">${formatRupiah(tier.price)}</strong>
          <ul class="wedding-tier-list">
            ${tier.deliverables.map((d) => `<li>${d}</li>`).join("")}
          </ul>
        </div>
        <button
          type="button"
          class="btn ${tier.featured ? "btn-primary" : "btn-darkroom-outline"} btn-block js-select-wedding-tier"
          data-tier-id="${tier.id}"
        >
          Pilih ${tier.name} →
        </button>
      </article>
    `;
  }).join("");

  container.querySelectorAll(".js-select-wedding-tier").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectWeddingTierInCalculator(btn.dataset.tierId);
    });
  });
}

function selectWeddingTierInCalculator(tierId) {
  const tier = WEDDING_TIERS.find((t) => t.id === tierId) || WEDDING_TIERS[3];
  state.selectedPackageId = "paket-wedding";
  state.selectedWeddingTierId = tier.id;

  const pkgSelect = document.getElementById("calc-package");
  const tierSelect = document.getElementById("calc-wedding-tier");
  if (pkgSelect) pkgSelect.value = "paket-wedding";
  if (tierSelect) tierSelect.value = tier.id;

  syncCalculatorModeUI();
  renderWeddingTiersCatalog();
  recalculateSession();
  showToast(`${tier.name} dipilih. Silakan sesuaikan tanggal & waktu 4 susunan acara.`);
  document.getElementById("kalkulator-booking")?.scrollIntoView({ behavior: "smooth" });
}

function selectPackageInCalculator(pkgId, optionalNote = "") {
  const pkg = STUDIO_PACKAGES.find((p) => p.id === pkgId);
  if (!pkg) return;

  state.selectedPackageId = pkg.id;
  const selectEl = document.getElementById("calc-package");
  if (selectEl) {
    selectEl.value = pkg.id;
  }

  // Sesuaikan jumlah peserta default yang wajar ketika berganti paket
  if (pkg.id === "paket-pasfoto") {
    state.personsCount = 1;
  } else if (pkg.includedPersons != null && state.personsCount > pkg.includedPersons) {
    state.personsCount = Math.min(pkg.includedPersons, 2);
  }
  const personsInput = document.getElementById("calc-persons");
  if (personsInput) {
    personsInput.value = String(state.personsCount);
  }

  if (optionalNote) {
    const notesEl = document.getElementById("calc-notes");
    if (notesEl && !notesEl.value.includes(optionalNote)) {
      notesEl.value = notesEl.value ? `${notesEl.value}\n${optionalNote}` : optionalNote;
    }
  }

  syncCalculatorModeUI();
  renderWeddingTiersCatalog();
  recalculateSession();
  document.getElementById("kalkulator-booking")?.scrollIntoView({ behavior: "smooth" });
}

function syncCalculatorModeUI() {
  const isWedding = state.selectedPackageId === "paket-wedding";
  const isInvitation = state.selectedPackageId === "paket-undangan";
  if (isInvitation) refreshInvitationThemes();
  const invitationFields = document.getElementById("invitation-fields");
  invitationFields.hidden = !isInvitation;
  invitationFields.disabled = !isInvitation;
  const addons = document.getElementById("addons-fieldset");
  addons.hidden = isInvitation;
  addons.disabled = isInvitation;
  document.getElementById("session-notes-group").hidden = isInvitation;
  document.getElementById("calc-date").disabled = isInvitation || isWedding;
  const weddingTierGroup = document.getElementById("wedding-tier-group");
  const weddingScheduleFields = document.getElementById("wedding-schedule-fields");
  const studioOnlyFields = document.getElementById("studio-only-fields");
  const studioScheduleFields = document.getElementById("studio-schedule-fields");
  const notesLabel = document.getElementById("calc-notes-label");

  if (weddingTierGroup) weddingTierGroup.hidden = !isWedding;
  if (weddingScheduleFields) {
    weddingScheduleFields.hidden = !isWedding;
    weddingScheduleFields.disabled = !isWedding;
  }
  if (studioOnlyFields) studioOnlyFields.hidden = isWedding || isInvitation;
  if (studioScheduleFields) studioScheduleFields.hidden = isWedding || isInvitation;
  if (notesLabel) {
    notesLabel.textContent = isWedding
      ? "Alamat / Lokasi Acara (Nyorong, Akad & Resepsi) & Catatan"
      : "Catatan Konsep / Ukuran Cetak Tambahan";
  }
}

function renderWeddingEventsInputs(minDateIso) {
  const container = document.getElementById("wedding-events-inputs");
  if (!container) return;

  container.innerHTML = WEDDING_CEREMONIES.map((cer) => {
    const sched = state.weddingSchedule[cer.id];
    return `
      <div class="wedding-event-card ${sched.enabled ? "" : "is-skipped"}" data-cer-card="${cer.id}">
        <div class="wedding-event-head">
          <div>
            <div class="wedding-event-title-wrap">
              <span class="wedding-event-num">${cer.number}</span>
              <span class="wedding-event-name">${cer.name}</span>
            </div>
            <span class="wedding-event-sub">${cer.hint}</span>
          </div>
          <label class="wedding-event-toggle">
            <input type="checkbox" data-cer-toggle="${cer.id}" ${sched.enabled ? "checked" : ""} />
            <span>Ikut Acara</span>
          </label>
        </div>
        <div class="wedding-event-inputs">
          <div class="wedding-input-col">
            <label for="wed-date-${cer.id}">Tanggal ${cer.name}</label>
            <input
              type="date"
              id="wed-date-${cer.id}"
              data-cer-date="${cer.id}"
              min="${minDateIso}"
              value="${sched.date}"
              class="form-input"
              ${sched.enabled ? "" : "disabled"}
            />
          </div>
          <div class="wedding-input-col">
            <label for="wed-time-${cer.id}">Waktu ${cer.name} (WITA)</label>
            <input
              type="time"
              id="wed-time-${cer.id}"
              data-cer-time="${cer.id}"
              value="${sched.time}"
              class="form-input"
              ${sched.enabled ? "" : "disabled"}
            />
          </div>
        </div>
      </div>
    `;
  }).join("");

  container.querySelectorAll("[data-cer-toggle]").forEach((chk) => {
    chk.addEventListener("change", () => {
      const id = chk.dataset.cerToggle;
      state.weddingSchedule[id].enabled = chk.checked;
      const card = container.querySelector(`[data-cer-card="${id}"]`);
      const dateEl = container.querySelector(`[data-cer-date="${id}"]`);
      const timeEl = container.querySelector(`[data-cer-time="${id}"]`);
      card?.classList.toggle("is-skipped", !chk.checked);
      if (dateEl) dateEl.disabled = !chk.checked;
      if (timeEl) timeEl.disabled = !chk.checked;
      recalculateSession();
    });
  });

  container.querySelectorAll("[data-cer-date]").forEach((inp) => {
    inp.addEventListener("change", () => {
      const id = inp.dataset.cerDate;
      state.weddingSchedule[id].date = inp.value;
      recalculateSession();
    });
  });

  container.querySelectorAll("[data-cer-time]").forEach((inp) => {
    inp.addEventListener("change", () => {
      const id = inp.dataset.cerTime;
      state.weddingSchedule[id].time = inp.value;
      recalculateSession();
    });
  });
}

function initInvitationForm() {
  populateInvitationSelect();
  document.getElementById("invitation-catalog").addEventListener("click", () => {
    openLightbox(PORTFOLIO_ITEMS.find(item => item.catalogUrl));
  });
  document.getElementById("invitation-date").min = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Makassar"
  }).format(new Date());
  document.getElementById("invitation-fields").addEventListener("input", recalculateSession);
}

// Gunakan rincian yang sama untuk ringkasan layar dan semua kanal pemesanan.
function invitationDetails() {
  const select = document.getElementById("invitation-theme");
  const date = document.getElementById("invitation-date").value;
  const time = document.getElementById("invitation-time").value;
  return [
    ["Jenis acara", select.selectedOptions[0]?.closest("optgroup")?.label],
    ["Tema", select.value],
    ["Nama di undangan", document.getElementById("invitation-names").value.trim()],
    ["Tanggal", date && date.split("-").reverse().join("/")],
    ["Waktu", time && `${time} WITA`],
    ["Lokasi", document.getElementById("invitation-place").value.trim()]
  ];
}

function initCalculatorForm() {
  const pkgSelect = document.getElementById("calc-package");
  const weddingTierSelect = document.getElementById("calc-wedding-tier");
  const backdropSelect = document.getElementById("calc-backdrop");
  const addonsContainer = document.getElementById("calc-addons");
  const personsInput = document.getElementById("calc-persons");
  const minusBtn = document.getElementById("persons-minus");
  const plusBtn = document.getElementById("persons-plus");
  const dateInput = document.getElementById("calc-date");

  if (!pkgSelect || !addonsContainer) return;

  initInvitationForm();

  // Isi dropdown paket utama
  pkgSelect.innerHTML = STUDIO_PACKAGES.map((pkg) => {
    const labelPrice = pkg.pricePrefix
      ? `${pkg.pricePrefix} ${formatRupiah(pkg.price)}`
      : formatRupiah(pkg.price);
    return `<option value="${pkg.id}" ${pkg.id === state.selectedPackageId ? "selected" : ""}>${pkg.name} — ${labelPrice}</option>`;
  }).join("");

  // Isi dropdown sub-paket Wedding
  if (weddingTierSelect) {
    weddingTierSelect.innerHTML = WEDDING_TIERS.map(
      (tier) =>
        `<option value="${tier.id}" ${tier.id === state.selectedWeddingTierId ? "selected" : ""}>${tier.name} — ${formatRupiah(tier.price)} (${tier.tagline})</option>`
    ).join("");

    weddingTierSelect.addEventListener("change", () => {
      state.selectedWeddingTierId = weddingTierSelect.value;
      renderWeddingTiersCatalog();
      recalculateSession();
    });
  }

  // Isi dropdown backdrop
  STUDIO_BACKDROPS.forEach((bd) => {
    const opt = document.createElement("option");
    opt.value = bd.name;
    opt.textContent = `${bd.name} (${bd.badge})`;
    backdropSelect.appendChild(opt);
  });

  // Isi daftar Add-ons
  addonsContainer.innerHTML = CALCULATOR_ADDONS.map(
    (addon) => `
      <label class="addon-item" data-addon-wrap="${addon.id}">
        <span class="addon-left">
          <input type="checkbox" value="${addon.id}" data-addon-id="${addon.id}" />
          <span>
            <span class="addon-name">${addon.name}</span>
            <span class="addon-note">${addon.note}</span>
          </span>
        </span>
        <span class="addon-price">+${formatRupiah(addon.price)}</span>
      </label>
    `
  ).join("");

  // Set tanggal minimum hari ini & default besok + inisialisasi 4 acara wedding
  const now = new Date();
  const todayIso = now.toISOString().split("T")[0];
  const tomorrow = new Date(now.getTime() + 86400000).toISOString().split("T")[0];
  if (dateInput) {
    dateInput.min = todayIso;
    dateInput.value = tomorrow;
  }
  renderWeddingEventsInputs(todayIso);

  // Event listeners
  pkgSelect.addEventListener("change", () => {
    state.selectedPackageId = pkgSelect.value;
    const pkg = STUDIO_PACKAGES.find((p) => p.id === state.selectedPackageId);
    if (pkg && pkg.id === "paket-pasfoto") {
      state.personsCount = 1;
      personsInput.value = "1";
    }
    syncCalculatorModeUI();
    renderWeddingTiersCatalog();
    recalculateSession();
  });

  const updatePersons = (val) => {
    const parsed = Math.max(1, Math.min(30, Number(val) || 1));
    state.personsCount = parsed;
    personsInput.value = String(parsed);
    recalculateSession();
  };

  minusBtn.addEventListener("click", () => updatePersons(state.personsCount - 1));
  plusBtn.addEventListener("click", () => updatePersons(state.personsCount + 1));
  personsInput.addEventListener("input", () => updatePersons(personsInput.value));

  addonsContainer.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const id = checkbox.dataset.addonId;
      const wrap = addonsContainer.querySelector(`[data-addon-wrap="${id}"]`);
      if (checkbox.checked) {
        state.selectedAddons.add(id);
        wrap?.classList.add("checked");
      } else {
        state.selectedAddons.delete(id);
        wrap?.classList.remove("checked");
      }
      recalculateSession();
    });
  });

  const form = document.getElementById("booking-form");
  const onBooking = (action) => () => {
    if (state.selectedPackageId === "paket-undangan" && !form.reportValidity()) return;
    action();
  };
  document.getElementById("btn-book-wa").addEventListener("click", onBooking(handleWhatsAppBooking));
  document.getElementById("btn-copy-brief").addEventListener("click", onBooking(handleCopyBrief));
  document.getElementById("btn-book-email").addEventListener("click", onBooking(handleEmailBooking));

  syncCalculatorModeUI();
  recalculateSession();
}

function computeCalculation() {
  const pkg = STUDIO_PACKAGES.find((p) => p.id === state.selectedPackageId) || STUDIO_PACKAGES[1];
  if (pkg.id === "paket-undangan") {
    return { pkg, isInvitation: true, totalCost: pkg.price };
  }
  const isWedding = pkg.id === "paket-wedding";
  const weddingTier = isWedding
    ? WEDDING_TIERS.find((t) => t.id === state.selectedWeddingTierId) || WEDDING_TIERS[3]
    : null;

  const basePrice = isWedding && weddingTier ? weddingTier.price : pkg.price;
  const extraPersons = isWedding ? 0 : Math.max(0, state.personsCount - pkg.includedPersons);
  const extraPersonCost = isWedding ? 0 : extraPersons * pkg.extraPersonFee;

  let addonsTotal = 0;
  let extraMinutes = 0;
  const chosenAddons = [];

  state.selectedAddons.forEach((id) => {
    const addon = CALCULATOR_ADDONS.find((a) => a.id === id);
    if (addon) {
      addonsTotal += addon.price;
      chosenAddons.push(addon);
      if (addon.id === "addon-extra-backdrop") {
        extraMinutes += 25;
      }
    }
  });

  const totalCost = basePrice + extraPersonCost + addonsTotal;
  const totalMinutes = pkg.durationMinutes + extraMinutes;

  return {
    pkg,
    isWedding,
    weddingTier,
    basePrice,
    extraPersons,
    extraPersonCost,
    chosenAddons,
    totalCost,
    totalMinutes
  };
}

function formatWeddingScheduleLines(forHtml = false) {
  return WEDDING_CEREMONIES.map((cer) => {
    const sched = state.weddingSchedule[cer.id];
    if (!sched || !sched.enabled) {
      return forHtml
        ? `<li><span>Jadwal ${cer.name}</span><span>Tidak diadakan</span></li>`
        : `  - *${cer.name}:* Tidak diadakan / menyesuaikan`;
    }
    const dLabel = sched.date || "Menyesuaikan";
    const tLabel = sched.time ? `${sched.time} WITA` : "Menyesuaikan";
    return forHtml
      ? `<li><span>Jadwal ${cer.name}</span><span>${dLabel} · ${tLabel}</span></li>`
      : `  - *${cer.name}:* ${dLabel} pukul ${tLabel}`;
  });
}

function recalculateSession() {
  const {
    pkg,
    isInvitation,
    isWedding,
    weddingTier,
    basePrice,
    extraPersons,
    extraPersonCost,
    chosenAddons,
    totalCost,
    totalMinutes
  } = computeCalculation();

  if (isInvitation) {
    document.getElementById("sum-pkg-name").textContent = pkg.name;
    document.getElementById("sum-pkg-meta").textContent = "Satu harga untuk semua tema";
    const rows = invitationDetails().map(([label, value]) => {
      const row = document.createElement("li");
      row.className = "invitation-detail";
      const key = document.createElement("span");
      const detail = document.createElement("span");
      key.textContent = label;
      detail.textContent = value || "Belum diisi";
      row.append(key, detail);
      return row;
    });
    document.getElementById("sum-breakdown").replaceChildren(...rows);
    document.getElementById("sum-total").textContent = formatRupiah(totalCost);
    document.getElementById("sum-deliverables").innerHTML = pkg.deliverables
      .map((item) => `<li>${item}</li>`).join("");
    return;
  }

  const hintEl = document.getElementById("persons-hint");
  if (hintEl && !isWedding) {
    if (pkg.extraPersonFee === 0) {
      hintEl.textContent = "Paket liputan acara penuh (jumlah anggota fleksibel).";
    } else if (extraPersons > 0) {
      hintEl.textContent = `Termasuk ${pkg.includedPersons} orang. Tambahan ${extraPersons} orang × ${formatRupiah(pkg.extraPersonFee)}.`;
    } else {
      hintEl.textContent = `Termasuk hingga ${pkg.includedPersons} orang tanpa biaya tambahan.`;
    }
  }

  if (isWedding && weddingTier) {
    document.getElementById("sum-pkg-name").textContent = `Wedding — ${weddingTier.name}`;
    const activeCount = WEDDING_CEREMONIES.filter((c) => state.weddingSchedule[c.id]?.enabled).length;
    document.getElementById("sum-pkg-meta").textContent = `${weddingTier.tagline} · ${activeCount} rangkaian acara`;

    const breakdownItems = [
      `<li><span>${weddingTier.name}</span><span>${formatRupiah(basePrice)}</span></li>`,
      ...formatWeddingScheduleLines(true)
    ];

    chosenAddons.forEach((addon) => {
      breakdownItems.push(
        `<li><span>${addon.name}</span><span>+${formatRupiah(addon.price)}</span></li>`
      );
    });

    document.getElementById("sum-breakdown").innerHTML = breakdownItems.join("");
    document.getElementById("sum-total").textContent = formatRupiah(totalCost);
    document.getElementById("sum-deliverables").innerHTML = weddingTier.deliverables
      .map((item) => `<li>${item.trim()}</li>`)
      .join("");
    return;
  }

  document.getElementById("sum-pkg-name").textContent = pkg.name;
  const durationLabel =
    totalMinutes >= 120
      ? `~${(totalMinutes / 60).toFixed(totalMinutes % 60 === 0 ? 0 : 1)} jam`
      : `~${totalMinutes} menit`;
  document.getElementById("sum-pkg-meta").textContent = `Estimasi durasi ${durationLabel} · ${state.personsCount} orang`;

  const breakdownItems = [
    `<li><span>Paket dasar (${pkg.name})</span><span>${formatRupiah(basePrice)}</span></li>`
  ];

  if (extraPersons > 0 && extraPersonCost > 0) {
    breakdownItems.push(
      `<li><span>Tambahan peserta (${extraPersons} org)</span><span>+${formatRupiah(extraPersonCost)}</span></li>`
    );
  }

  chosenAddons.forEach((addon) => {
    breakdownItems.push(
      `<li><span>${addon.name}</span><span>+${formatRupiah(addon.price)}</span></li>`
    );
  });

  document.getElementById("sum-breakdown").innerHTML = breakdownItems.join("");
  document.getElementById("sum-total").textContent = formatRupiah(totalCost);

  document.getElementById("sum-deliverables").innerHTML = pkg.deliverables
    .slice(0, 4)
    .map((item) => `<li>${item.trim()}</li>`)
    .join("");
}

function buildReservationBrief() {
  const { pkg, isInvitation, isWedding, weddingTier, extraPersons, chosenAddons, totalCost, totalMinutes } =
    computeCalculation();
  const clientName = document.getElementById("calc-name")?.value.trim() || "(Belum diisi)";
  const clientPhone = document.getElementById("calc-phone")?.value.trim();
  if (isInvitation) {
    const notes = document.getElementById("invitation-notes").value.trim();
    return [
      `Halo Admin *${STUDIO_CONFIG.name}*, saya ingin memesan *${pkg.name}*.`,
      `Nama pemesan: ${clientName}`,
      clientPhone && `Kontak WhatsApp: ${clientPhone}`,
      ...invitationDetails().map(([label, value]) => `${label}: ${value}`),
      notes && `Catatan: ${notes}`,
      `Total biaya: ${formatRupiah(totalCost)}`,
      "Mohon konfirmasi pesanan dan informasi selanjutnya. Terima kasih."
    ].filter(Boolean).join("\n");
  }
  const notesVal = document.getElementById("calc-notes")?.value.trim();

  const addonsText =
    chosenAddons.length > 0
      ? chosenAddons.map((a) => a.name).join(", ")
      : "Tidak ada tambahan";

  if (isWedding && weddingTier) {
    const lines = [
      `Halo Admin *${STUDIO_CONFIG.name}*`,
      `Saya ingin mengecek ketersediaan jadwal & reservasi *Wedding Documentary & Cinema*:`,
      ``,
      `• *Nama Pemesan / Mempelai:* ${clientName}`,
      clientPhone ? `• *Kontak WA:* ${clientPhone}` : null,
      `• *Paket Wedding:* ${weddingTier.name} (${weddingTier.tagline})`,
      `• *Jadwal 4 Susunan Acara:*`,
      ...formatWeddingScheduleLines(false),
      chosenAddons.length > 0 ? `• *Tambahan Layanan:* ${addonsText}` : null,
      notesVal ? `• *Lokasi Acara & Catatan:* ${notesVal}` : null,
      `• *Estimasi Biaya Paket:* ${formatRupiah(totalCost)}`,
      ``,
      `Mohon konfirmasi ketersediaan tim pada rangkaian tanggal & jam tersebut. Terima kasih!`
    ].filter((line) => line !== null);

    return lines.join("\n");
  }

  const dateVal = document.getElementById("calc-date")?.value || "(Menyesuaikan)";
  const slotVal = document.getElementById("calc-slot")?.value || "";
  const backdropVal = document.getElementById("calc-backdrop")?.value || "Konsultasi di Studio";

  const lines = [
    `Halo Admin *${STUDIO_CONFIG.name}*`,
    `Saya ingin mengecek ketersediaan jadwal & reservasi sesi foto:`,
    ``,
    `• *Nama Pemesan:* ${clientName}`,
    clientPhone ? `• *Kontak WA:* ${clientPhone}` : null,
    `• *Paket Pilihan:* ${pkg.name}`,
    `• *Jumlah Peserta:* ${state.personsCount} orang${extraPersons > 0 ? ` (termasuk +${extraPersons} tambahan)` : ""}`,
    `• *Konsep Latar:* ${backdropVal}`,
    `• *Tambahan Layanan:* ${addonsText}`,
    `• *Rencana Tanggal:* ${dateVal}`,
    `• *Sesi Waktu:* ${slotVal}`,
    `• *Estimasi Durasi:* ~${totalMinutes} menit`,
    notesVal ? `• *Catatan Khusus:* ${notesVal}` : null,
    `• *Estimasi Biaya Web:* ${formatRupiah(totalCost)}`,
    ``,
    `Mohon konfirmasi ketersediaan jadwal pada tanggal tersebut. Terima kasih!`
  ].filter((line) => line !== null);

  return lines.join("\n");
}

async function copyTextSafe(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {
    // Fallback textarea di bawah
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch (_) {
    ok = false;
  }
  document.body.removeChild(area);
  return ok;
}

async function handleWhatsAppBooking() {
  const nameInput = document.getElementById("calc-name");
  if (nameInput && !nameInput.value.trim()) {
    nameInput.focus();
    showToast("Mohon isi nama lengkap pemesan terlebih dahulu.");
    return;
  }

  const brief = buildReservationBrief();
  const cleanPhone = (STUDIO_CONFIG.contact.whatsappPhone || "")
    .replace(/\D/g, "")
    .replace(/^0/, "62");

  if (cleanPhone.length >= 9) {
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(brief)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    return;
  }

  // Salin format reservasi otomatis & buka tautan resmi wa.link Pisak Art Studio
  await copyTextSafe(brief);
  showToast(
    "Format reservasi berhasil disalin! Silakan Tempel (Paste) pesan di ruang chat WhatsApp Pisak Art Studio yang terbuka.",
    6000
  );
  window.open(STUDIO_CONFIG.contact.whatsappShortlink, "_blank", "noopener,noreferrer");
}

async function handleCopyBrief() {
  const brief = buildReservationBrief();
  const copied = await copyTextSafe(brief);
  if (copied) {
    showToast("Rincian estimasi & format booking berhasil disalin ke clipboard.");
  }
}

function handleEmailBooking() {
  const { pkg } = computeCalculation();
  const clientName = document.getElementById("calc-name")?.value.trim() || "Klien Studio";
  const subject = `Pemesanan ${pkg.name} — ${clientName}`;
  const body = buildReservationBrief().replace(/\*/g, "");
  window.location.href = `mailto:${STUDIO_CONFIG.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/* ==========================================================================
   5. SIMULASI SKALA UKURAN CETAK & BINGKAI (4R – 24R)
   ========================================================================== */
function renderPrintVisualizer() {
  const btnContainer = document.getElementById("print-size-buttons");
  if (!btnContainer) return;

  btnContainer.innerHTML = PRINT_SIZES.map((sz) => {
    const isActive = sz.id === state.selectedPrintId;
    return `
      <button
        type="button"
        role="radio"
        aria-checked="${isActive}"
        class="size-btn ${isActive ? "active" : ""}"
        data-size-id="${sz.id}"
      >
        <span class="size-code">${sz.code}</span>
        <span class="size-cm">${sz.cmWidth} × ${sz.cmHeight} cm</span>
      </button>
    `;
  }).join("");

  btnContainer.querySelectorAll(".size-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedPrintId = btn.dataset.sizeId;
      renderPrintVisualizer();
      updatePrintWallFrame();
    });
  });

  updatePrintWallFrame();
}

function updatePrintWallFrame() {
  const sizeObj = PRINT_SIZES.find((s) => s.id === state.selectedPrintId) || PRINT_SIZES[3];
  const frameEl = document.getElementById("active-print-frame");
  const ghost12r = document.getElementById("ghost-frame-12r");
  const previewImg = document.getElementById("print-preview-img");
  const sofaRef = document.querySelector(".sofa-reference");
  if (!frameEl || !sizeObj) return;

  // Skala proporsional dinamis mengikuti lebar aktual sofa (mewakili 180 cm) di ponsel maupun desktop
  const wallZone = document.querySelector(".wall-art-zone");
  const sofaWidthPx = sofaRef && sofaRef.clientWidth > 0 ? sofaRef.clientWidth : 280;
  const maxZoneWidth = wallZone && wallZone.clientWidth > 0 ? wallZone.clientWidth - 20 : sofaWidthPx;
  const maxZoneHeight = wallZone && wallZone.clientHeight > 0 ? wallZone.clientHeight - 30 : 175;
  const scalePxPerCm = Math.max(1.1, Math.min(2, sofaWidthPx / 180));
  const isLandscape = state.printOrientation === "landscape";
  const wCm = isLandscape ? sizeObj.cmHeight : sizeObj.cmWidth;
  const hCm = isLandscape ? sizeObj.cmWidth : sizeObj.cmHeight;

  // Tambah 8px ketebalan profil bingkai kayu luar & pastikan tidak pernah melebihi area dinding
  const rawW = Math.round(wCm * scalePxPerCm + 8);
  const rawH = Math.round(hCm * scalePxPerCm + 8);
  const fitRatio = Math.min(1, maxZoneWidth / rawW, maxZoneHeight / rawH);
  const widthPx = Math.round(rawW * fitRatio);
  const heightPx = Math.round(rawH * fitRatio);

  frameEl.style.setProperty("--frame-w", `${widthPx}px`);
  frameEl.style.setProperty("--frame-h", `${heightPx}px`);

  if (previewImg) {
    previewImg.src = isLandscape
      ? "assets/images/portfolio-family.jpg"
      : "assets/images/portfolio-wisuda.jpg";
  }

  if (ghost12r) {
    const gW = Math.round((isLandscape ? 40 : 30) * scalePxPerCm + 8);
    const gH = Math.round((isLandscape ? 30 : 40) * scalePxPerCm + 8);
    ghost12r.style.width = `${gW}px`;
    ghost12r.style.height = `${gH}px`;
    ghost12r.style.opacity = sizeObj.id === "12r" ? "0" : "1";
  }

  document.getElementById("frame-dim-badge").textContent = `${sizeObj.code} · ${wCm} × ${hCm} cm`;
  document.getElementById("print-inch-label").textContent = sizeObj.inchLabel;
  document.getElementById("print-title").textContent = `Ukuran ${sizeObj.code} — ${wCm} × ${hCm} cm`;
  document.getElementById("print-use").textContent = sizeObj.recommendedUse;
  document.getElementById("print-only-price").textContent = formatRupiah(sizeObj.printOnlyPrice);
  document.getElementById("print-framed-price").textContent = formatRupiah(sizeObj.framedPrice);
}

function initPrintControls() {
  const portraitBtn = document.getElementById("orient-portrait");
  const landscapeBtn = document.getElementById("orient-landscape");
  const addNoteBtn = document.getElementById("btn-add-print-note");

  const setOrientation = (orient) => {
    state.printOrientation = orient;
    portraitBtn?.classList.toggle("active", orient === "portrait");
    landscapeBtn?.classList.toggle("active", orient === "landscape");
    updatePrintWallFrame();
  };

  portraitBtn?.addEventListener("click", () => setOrientation("portrait"));
  landscapeBtn?.addEventListener("click", () => setOrientation("landscape"));
  window.addEventListener("resize", updatePrintWallFrame, { passive: true });

  addNoteBtn?.addEventListener("click", () => {
    const sizeObj = PRINT_SIZES.find((s) => s.id === state.selectedPrintId);
    if (!sizeObj) return;
    const orientLabel = state.printOrientation === "landscape" ? "Landscape" : "Portrait";
    if (state.selectedPackageId === "paket-undangan") {
      showToast("Pilih paket foto terlebih dahulu. Pilihan ini tidak berlaku untuk undangan digital.");
      return;
    }
    const noteLine = `Request cetak tambahan: Ukuran ${sizeObj.code} (${sizeObj.cmWidth}×${sizeObj.cmHeight} cm, ${orientLabel}) + Bingkai.`;
    const notesEl = document.getElementById("calc-notes");
    if (notesEl) {
      notesEl.value = notesEl.value ? `${notesEl.value}\n${noteLine}` : noteLine;
    }
    showToast(`Ukuran cetak ${sizeObj.code} ditambahkan ke catatan reservasi.`);
    document.getElementById("kalkulator-booking")?.scrollIntoView({ behavior: "smooth" });
  });
}

/* ==========================================================================
   6. LAYANAN CETAK, PRODUKSI & FAQ STUDIO
   ========================================================================== */
function renderExtraServicesAndFaq() {
  const extraGrid = document.getElementById("extra-services-grid");
  if (extraGrid) {
    extraGrid.innerHTML = STUDIO_SERVICES_EXTRA.map(
      (srv) => `
        <article class="extra-service-card">
          <span class="mono-tag" style="color: var(--accent);">${srv.tag}</span>
          <h3>${srv.title}</h3>
          <p>${srv.description}</p>
          <div class="extra-highlights">
            ${srv.highlights.map((h) => `<span class="tag-pill">${h}</span>`).join("")}
          </div>
        </article>
      `
    ).join("");
  }

  const faqList = document.getElementById("faq-list");
  if (faqList) {
    faqList.innerHTML = STUDIO_FAQS.map(
      (faq, idx) => `
        <details class="faq-item" ${idx === 0 ? "open" : ""}>
          <summary>
            <span>${faq.question}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </summary>
          <div class="faq-answer">
            ${faq.answer}
          </div>
        </details>
      `
    ).join("");
  }
}

/* ==========================================================================
   7. SMART MOBILE STICKY BOTTOM BAR
   ========================================================================== */
function initMobileBottomBar() {
  const bar = document.getElementById("mobile-bottom-bar");
  const bookingSection = document.getElementById("kalkulator-booking");
  if (!bar || !bookingSection || typeof IntersectionObserver !== "function") return;

  const observer = new IntersectionObserver(
    (entries) => {
      const isVisible = entries.some((entry) => entry.isIntersecting);
      bar.classList.toggle("is-hidden", isVisible);
    },
    { threshold: 0.15 }
  );
  observer.observe(bookingSection);
}

/* ==========================================================================
   BOOTSTRAPPING
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initMobileMenu();
  initMobileBottomBar();
  renderPortfolioFilters();
  renderPortfolioGrid();
  initLightboxControls();
  renderBackdropExplorer();
  initBackdropAction();
  initWeddingDefaultSchedule();
  renderPackagesGrid();
  renderWeddingTiersCatalog();
  initCalculatorForm();
  renderPrintVisualizer();
  initPrintControls();
  renderExtraServicesAndFaq();
});
