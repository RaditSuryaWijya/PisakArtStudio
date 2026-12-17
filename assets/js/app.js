/**
 * PISAK ART STUDIO — Modul Interaktif Utama
 * Tanpa dependensi framework eksternal, ringan untuk Cloudflare Pages CDN.
 */

import {
  STUDIO_CONFIG,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  STUDIO_BACKDROPS,
  STUDIO_PACKAGES,
  WEDDING_PACKAGES,
  WEDDING_EVENTS,
  CALCULATOR_ADDONS,
  PRINT_SIZES,
  STUDIO_SERVICES_EXTRA,
  STUDIO_FAQS
} from "./studio-data.js";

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
  lightboxIndex: 0,
  activeBackdropId: STUDIO_BACKDROPS[0].id,
  selectedPackageId: "paket-wisuda",
  selectedWeddingTierId: WEDDING_PACKAGES[0].id,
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

function renderPortfolioGrid() {
  const grid = document.getElementById("portfolio-grid");
  if (!grid) return;

  grid.innerHTML = state.filteredPortfolio
    .map((item, idx) => {
      const frameNo = String(idx + 1).padStart(2, "0");
      return `
        <article class="portfolio-card">
          <button
            type="button"
            class="portfolio-card-btn"
            data-index="${idx}"
            aria-label="Lihat detail foto ${item.title}"
          >
            <div class="portfolio-thumb">
              <img
                src="${item.image}"
                alt="${item.title} — ${item.categoryLabel} oleh Pisak Art Studio"
                loading="lazy"
              />
              <span class="portfolio-frame-num">FRAME ${frameNo}</span>
              <span class="portfolio-zoom-hint">Detail EXIF &amp; Cahaya ↗</span>
            </div>
            <div class="portfolio-card-body">
              <span class="portfolio-cat">${item.categoryLabel}</span>
              <h3 class="portfolio-title">${item.title}</h3>
              <span class="portfolio-exif">${item.exif}</span>
            </div>
          </button>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".portfolio-card-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.index);
      openLightbox(index);
    });
  });
}

function updateLightboxView() {
  const item = state.filteredPortfolio[state.lightboxIndex];
  if (!item) return;

  const total = state.filteredPortfolio.length;
  const current = String(state.lightboxIndex + 1).padStart(2, "0");
  const totalStr = String(total).padStart(2, "0");

  document.getElementById("lb-counter").textContent = `FRAME ${current} / ${totalStr}`;
  const imgEl = document.getElementById("lb-image");
  imgEl.src = item.image;
  imgEl.alt = item.title;

  document.getElementById("lb-category").textContent = item.categoryLabel;
  document.getElementById("lb-title").textContent = item.title;
  document.getElementById("lb-story").textContent = item.story;
  document.getElementById("lb-exif").textContent = item.exif;
  document.getElementById("lb-lighting").textContent = item.lighting;
  document.getElementById("lb-backdrop").textContent = `${item.backdrop} (${item.location})`;
}

function openLightbox(index) {
  const dialog = document.getElementById("portfolio-lightbox");
  if (!dialog) return;

  state.lightboxIndex = index;
  updateLightboxView();

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function initLightboxControls() {
  const dialog = document.getElementById("portfolio-lightbox");
  if (!dialog) return;

  const closeBtn = document.getElementById("lb-close");
  const prevBtn = document.getElementById("lb-prev");
  const nextBtn = document.getElementById("lb-next");
  const bookConceptBtn = document.getElementById("lb-book-concept");

  const closeDialog = () => {
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  };

  const stepPhoto = (delta) => {
    const len = state.filteredPortfolio.length;
    if (!len) return;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    updateLightboxView();
  };

  closeBtn.addEventListener("click", closeDialog);
  prevBtn.addEventListener("click", () => stepPhoto(-1));
  nextBtn.addEventListener("click", () => stepPhoto(1));

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) {
      closeDialog();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!dialog.open) return;
    if (e.key === "ArrowLeft") stepPhoto(-1);
    if (e.key === "ArrowRight") stepPhoto(1);
  });

  bookConceptBtn.addEventListener("click", () => {
    const item = state.filteredPortfolio[state.lightboxIndex];
    closeDialog();
    if (item) {
      selectPackageInCalculator(item.packageRef, `Referensi karya: "${item.title}" (${item.backdrop})`);
    }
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
    const backdropSelect = document.getElementById("calc-backdrop");
    if (backdropSelect) {
      backdropSelect.value = active.name;
    }
    showToast(`Konsep latar "${active.name}" dipilih pada kalkulator reservasi.`);
    document.getElementById("kalkulator-booking")?.scrollIntoView({ behavior: "smooth" });
  });
}

/* ==========================================================================
   4. PAKET STUDIO & KALKULATOR ESTIMASI BIAYA + RESERVASI WHATSAPP
   ========================================================================== */
function renderPackagesGrid() {
  const grid = document.getElementById("packages-grid");
  if (!grid) return;

  grid.innerHTML = STUDIO_PACKAGES.map((pkg) => {
    const pricePrefix = pkg.pricePrefix ? `<span class="pkg-unit">${pkg.pricePrefix}</span>` : "";
    const btnLabel = pkg.isWedding ? "Pilih &amp; Atur Jadwal Wedding" : "Pilih &amp; Sesuaikan Paket";
    return `
      <article class="package-card ${pkg.popular ? "is-popular" : ""}">
        ${pkg.popular && pkg.badge ? `<span class="popular-ribbon">${pkg.badge}</span>` : ""}
        <div>
          <h3 class="pkg-title">${pkg.name}</h3>
          <p class="pkg-sub">${pkg.subtitle}</p>
          <div class="pkg-price-row">
            ${pricePrefix}
            <span class="pkg-price">${formatRupiah(pkg.price)}</span>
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
      selectPackageInCalculator(btn.dataset.pkgId);
    });
  });
}

function renderWeddingPackagesGrid() {
  const grid = document.getElementById("wedding-packages-grid");
  if (!grid) return;

  grid.innerHTML = WEDDING_PACKAGES.map((tier) => {
    return `
      <article class="package-card ${tier.popular ? "is-popular" : ""}">
        ${tier.popular && tier.badge ? `<span class="popular-ribbon">${tier.badge}</span>` : ""}
        <div>
          <h4 class="pkg-title">${tier.name}</h4>
          <p class="pkg-sub">${tier.subtitle}</p>
          <div class="wedding-event-pills" aria-label="Susunan acara">
            ${tier.events.map((ev) => `<span class="wedding-event-pill">${ev}</span>`).join("")}
          </div>
          <div class="pkg-price-row">
            <span class="pkg-price">${formatRupiah(tier.price)}</span>
            <span class="pkg-unit">/ 4 acara</span>
          </div>
          <ul class="pkg-list">
            ${tier.deliverables.map((d) => `<li>${d.trim()}</li>`).join("")}
          </ul>
        </div>
        <button
          type="button"
          class="btn ${tier.popular ? "btn-primary" : "btn-outline"} btn-block js-select-wedding-tier"
          data-tier-id="${tier.id}"
        >
          Pilih ${tier.name}
        </button>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".js-select-wedding-tier").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedWeddingTierId = btn.dataset.tierId;
      const tierSelect = document.getElementById("calc-wedding-tier");
      if (tierSelect) {
        tierSelect.value = state.selectedWeddingTierId;
      }
      selectPackageInCalculator("paket-wedding");
    });
  });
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
  } else if (state.personsCount > pkg.includedPersons) {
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

  recalculateSession();
  document.getElementById("kalkulator-booking")?.scrollIntoView({ behavior: "smooth" });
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

  // Isi dropdown paket
  pkgSelect.innerHTML = STUDIO_PACKAGES.map(
    (pkg) =>
      `<option value="${pkg.id}" ${pkg.id === state.selectedPackageId ? "selected" : ""}>${pkg.name} — ${pkg.pricePrefix || ""}${formatRupiah(pkg.price)}</option>`
  ).join("");

  // Isi dropdown tingkatan paket wedding
  if (weddingTierSelect) {
    weddingTierSelect.innerHTML = WEDDING_PACKAGES.map(
      (tier) =>
        `<option value="${tier.id}" ${tier.id === state.selectedWeddingTierId ? "selected" : ""}>${tier.name} — ${formatRupiah(tier.price)}</option>`
    ).join("");

    weddingTierSelect.addEventListener("change", () => {
      state.selectedWeddingTierId = weddingTierSelect.value;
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

  // Set tanggal minimum hari ini & default besok
  if (dateInput) {
    const now = new Date();
    const todayIso = now.toISOString().split("T")[0];
    const tomorrow = new Date(now.getTime() + 86400000).toISOString().split("T")[0];
    dateInput.min = todayIso;
    dateInput.value = tomorrow;
  }

  // Event listeners
  pkgSelect.addEventListener("change", () => {
    state.selectedPackageId = pkgSelect.value;
    const pkg = STUDIO_PACKAGES.find((p) => p.id === state.selectedPackageId);
    if (pkg && pkg.id === "paket-pasfoto") {
      state.personsCount = 1;
      personsInput.value = "1";
    }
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

  document.getElementById("btn-book-wa")?.addEventListener("click", handleWhatsAppBooking);
  document.getElementById("btn-copy-brief")?.addEventListener("click", handleCopyBrief);
  document.getElementById("btn-book-email")?.addEventListener("click", handleEmailBooking);

  recalculateSession();
}

function computeCalculation() {
  const basePkg = STUDIO_PACKAGES.find((p) => p.id === state.selectedPackageId) || STUDIO_PACKAGES[1];
  const isWedding = Boolean(basePkg.isWedding);
  const weddingTier = isWedding
    ? WEDDING_PACKAGES.find((w) => w.id === state.selectedWeddingTierId) || WEDDING_PACKAGES[0]
    : null;

  const pkg = weddingTier
    ? {
        ...basePkg,
        name: `${basePkg.name} (${weddingTier.name})`,
        price: weddingTier.price,
        deliverables: weddingTier.deliverables
      }
    : basePkg;

  const extraPersons = Math.max(0, state.personsCount - pkg.includedPersons);
  const extraPersonCost = extraPersons * pkg.extraPersonFee;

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

  const totalCost = pkg.price + extraPersonCost + addonsTotal;
  const totalMinutes = pkg.durationMinutes + extraMinutes;

  return {
    pkg,
    isWedding,
    weddingTier,
    extraPersons,
    extraPersonCost,
    chosenAddons,
    totalCost,
    totalMinutes
  };
}

function toggleWeddingFields(isWedding) {
  const tierGroup = document.getElementById("wedding-tier-group");
  const weddingScheduleGroup = document.getElementById("wedding-schedule-group");
  const regularScheduleRow = document.getElementById("regular-schedule-row");

  if (tierGroup) tierGroup.hidden = !isWedding;
  if (weddingScheduleGroup) weddingScheduleGroup.hidden = !isWedding;
  if (regularScheduleRow) regularScheduleRow.hidden = isWedding;
}

function recalculateSession() {
  const { pkg, isWedding, extraPersons, extraPersonCost, chosenAddons, totalCost, totalMinutes } =
    computeCalculation();

  toggleWeddingFields(isWedding);

  const hintEl = document.getElementById("persons-hint");
  if (hintEl) {
    if (pkg.extraPersonFee === 0) {
      hintEl.textContent = "Paket liputan acara penuh (jumlah anggota fleksibel).";
    } else if (extraPersons > 0) {
      hintEl.textContent = `Termasuk ${pkg.includedPersons} orang. Tambahan ${extraPersons} orang × ${formatRupiah(pkg.extraPersonFee)}.`;
    } else {
      hintEl.textContent = `Termasuk hingga ${pkg.includedPersons} orang tanpa biaya tambahan.`;
    }
  }

  document.getElementById("sum-pkg-name").textContent = pkg.name;
  const durationLabel = isWedding
    ? "4 Rangkaian Acara (Nyorong, Barodak, Akad, Resepsi)"
    : totalMinutes >= 120
      ? `Estimasi durasi ~${(totalMinutes / 60).toFixed(totalMinutes % 60 === 0 ? 0 : 1)} jam · ${state.personsCount} orang`
      : `Estimasi durasi ~${totalMinutes} menit · ${state.personsCount} orang`;
  document.getElementById("sum-pkg-meta").textContent = durationLabel;

  const breakdownItems = [
    `<li><span>Paket dasar (${pkg.name})</span><span>${formatRupiah(pkg.price)}</span></li>`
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

function formatDateTimeWita(rawValue) {
  if (!rawValue) return "Belum ditentukan";
  const parsed = new Date(rawValue);
  if (Number.isNaN(parsed.getTime())) return rawValue;
  return `${parsed.toLocaleDateString("id-ID", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  })} · ${parsed.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit"
  })} WITA`;
}

function buildReservationBrief() {
  const { pkg, isWedding, extraPersons, chosenAddons, totalCost, totalMinutes } = computeCalculation();
  const clientName = document.getElementById("calc-name")?.value.trim() || "(Belum diisi)";
  const clientPhone = document.getElementById("calc-phone")?.value.trim();
  const dateVal = document.getElementById("calc-date")?.value || "(Menyesuaikan)";
  const slotVal = document.getElementById("calc-slot")?.value || "";
  const backdropVal = document.getElementById("calc-backdrop")?.value || "Konsultasi di Studio";
  const notesVal = document.getElementById("calc-notes")?.value.trim();

  const addonsText =
    chosenAddons.length > 0
      ? chosenAddons.map((a) => a.name).join(", ")
      : "Tidak ada tambahan";

  const scheduleLines = isWedding
    ? [
        `• *Jadwal 4 Susunan Acara Wedding:*`,
        ...WEDDING_EVENTS.map((ev) => {
          const val = document.getElementById(`wedding-time-${ev.id}`)?.value;
          return `  - ${ev.label}: ${formatDateTimeWita(val)}`;
        })
      ]
    : [
        `• *Rencana Tanggal:* ${dateVal}`,
        `• *Sesi Waktu:* ${slotVal}`,
        `• *Estimasi Durasi:* ~${totalMinutes} menit`
      ];

  const lines = [
    `Halo Admin *${STUDIO_CONFIG.name}*`,
    `Saya ingin mengecek ketersediaan jadwal & reservasi sesi foto:`,
    ``,
    `• *Nama Pemesan:* ${clientName}`,
    clientPhone ? `• *Kontak WA:* ${clientPhone}` : null,
    `• *Paket Pilihan:* ${pkg.name}`,
    isWedding
      ? null
      : `• *Jumlah Peserta:* ${state.personsCount} orang${extraPersons > 0 ? ` (termasuk +${extraPersons} tambahan)` : ""}`,
    isWedding ? null : `• *Konsep Latar:* ${backdropVal}`,
    `• *Tambahan Layanan:* ${addonsText}`,
    ...scheduleLines,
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
    showToast("Mohon isi Nama Lengkap Pemesan terlebih dahulu sebelum mengirim jadwal.");
    return;
  }

  const brief = buildReservationBrief();
  const cleanPhone = (STUDIO_CONFIG.contact.whatsappPhone || "").replace(/\D/g, "");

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
  const subject = `Reservasi Sesi Foto (${pkg.name}) — ${clientName}`;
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
   6. LAYANAN SEWA ALAT, PRODUKSI & FAQ STUDIO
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
  renderPackagesGrid();
  renderWeddingPackagesGrid();
  initCalculatorForm();
  renderPrintVisualizer();
  initPrintControls();
  renderExtraServicesAndFaq();
});
