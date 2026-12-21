/**
 * CALLÉNE — Core Main Script
 * Handles Navigation, Quick View Modal, Shop Page Filtering & Sorting, Collections Editorial, Dynamic Grid, Newsletter & Global UI
 */

// ==========================================
// 1. HEADER & NAVIGATION
// ==========================================
function initHeader() {
  const header = document.querySelector(".site-header");
  const announcementBar = document.querySelector(".announcement-bar");
  const mobileToggle = document.querySelector(".mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobileMenuDrawer");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const mobileClose = document.getElementById("mobileMenuClose");

  // Sticky Header elevation on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header?.classList.add("is-scrolled");
    } else {
      header?.classList.remove("is-scrolled");
    }
  });

  // Mobile menu drawer
  function openMobileMenu() {
    mobileMenu?.classList.add("is-open");
    mobileBackdrop?.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    mobileMenu?.classList.remove("is-open");
    mobileBackdrop?.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  mobileToggle?.addEventListener("click", openMobileMenu);
  mobileClose?.addEventListener("click", closeMobileMenu);
  mobileBackdrop?.addEventListener("click", closeMobileMenu);

  // Close announcement bar
  const closeAnnouncementBtn = document.querySelector(".announcement-close");
  closeAnnouncementBtn?.addEventListener("click", () => {
    announcementBar?.classList.add("is-hidden");
  });

  // Highlight active nav item
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (
      href === currentPath ||
      (currentPath === "" && href === "index.html")
    ) {
      link.classList.add("is-active");
    }
  });
}

// ==========================================
// 2. PRODUCT CARD COMPONENT GENERATOR
// ==========================================
function createProductCardHTML(product) {
  const badgeHTML = product.badge
    ? `<span class="product-badge badge-${product.badgeType || 'default'}">${product.badge}</span>`
    : "";

  const originalPriceHTML = product.originalPrice
    ? `<span class="price-original">${formatRupiah(product.originalPrice)}</span>`
    : "";

  const colorSwatchesHTML = product.colors.map((color, idx) => `
    <span class="color-dot ${idx === 0 ? 'is-active' : ''}" 
          style="background-color: ${color.hex};" 
          title="${color.name}"
          data-color="${color.name}"></span>
  `).join("");

  const hasHoverImage = Boolean(product.hoverImage && product.hoverImage !== product.image);
  const hoverImageHTML = hasHoverImage
    ? `<img src="${product.hoverImage}" 
               alt="${product.name} back view" 
               class="product-img product-img-hover" 
               loading="lazy">`
    : "";

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-card-media">
        <a href="product.html?id=${product.id}" class="product-image-link" aria-label="Lihat ${product.name}">
          <img src="${product.image}" 
               alt="${product.name}" 
               class="product-img product-img-primary" 
               loading="lazy">
          ${hoverImageHTML}
        </a>
        ${badgeHTML}
        
        <!-- Hover Quick Actions for Desktop -->
        <div class="product-card-actions">
          <button type="button" 
                  class="btn-quick-add" 
                  onclick="calleneCart.addItem('${product.id}')"
                  aria-label="Tambah ${product.name} ke Bag">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <span>+ Bag</span>
          </button>
          
          <button type="button" 
                  class="btn-quick-view" 
                  onclick="calleneQuickView.open('${product.id}')"
                  aria-label="Preview ${product.name}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span>Preview</span>
          </button>
        </div>
      </div>

      <div class="product-card-body">
        <div class="product-card-swatches">
          ${colorSwatchesHTML}
        </div>
        <span class="product-category">${product.categoryLabel}</span>
        <h3 class="product-title">
          <a href="product.html?id=${product.id}">${product.name}</a>
        </h3>
        <div class="product-price-row">
          <span class="price-current">${formatRupiah(product.price)}</span>
          ${originalPriceHTML}
        </div>

        <!-- Direct Action Button on Product Card -->
        <div class="product-card-footer-cta">
          <button type="button" 
                  class="btn-card-add-to-bag" 
                  onclick="calleneCart.addItem('${product.id}')"
                  title="Tambahkan ke Shopping Bag">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <span>Add to Bag</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

// ==========================================
// 3. QUICK VIEW MODAL
// ==========================================
class CalleneQuickView {
  constructor() {
    this.modal = document.getElementById("quickViewModal");
    this.closeBtn = document.getElementById("quickViewCloseBtn");
    this.content = document.getElementById("quickViewContent");
    this.selectedProduct = null;
    this.selectedSize = null;
    this.selectedColor = null;
    this.quantity = 1;

    this.bindEvents();
  }

  bindEvents() {
    this.closeBtn?.addEventListener("click", () => this.close());
    this.modal?.addEventListener("click", (e) => {
      if (e.target === this.modal) this.close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.modal?.classList.contains("is-open")) {
        this.close();
      }
    });
  }

  open(productId) {
    const product = CALLENE_PRODUCTS.find(p => p.id === productId);
    if (!product || !this.modal || !this.content) return;

    this.selectedProduct = product;
    this.selectedSize = product.sizes ? product.sizes[0] : "Standard";
    this.selectedColor = product.colors ? product.colors[0].name : "";
    this.quantity = 1;

    this.render();
    this.modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  close() {
    if (this.modal) {
      this.modal.classList.remove("is-open");
      document.body.style.overflow = "";
    }
  }

  render() {
    const p = this.selectedProduct;
    const originalPrice = p.originalPrice ? `<span class="qv-price-orig">${formatRupiah(p.originalPrice)}</span>` : "";

    const sizeBtns = (p.sizes || []).map((sz) => `
      <button type="button" 
              class="qv-size-btn ${sz === this.selectedSize ? 'is-active' : ''}" 
              data-size="${sz}">${sz}</button>
    `).join("");

    const colorDots = (p.colors || []).map((c) => `
      <button type="button" 
              class="qv-color-btn ${c.name === this.selectedColor ? 'is-active' : ''}" 
              style="background-color: ${c.hex};" 
              data-color-name="${c.name}"
              title="${c.name}"></button>
    `).join("");

    const detailsList = (p.details || []).map(d => `<li>${d}</li>`).join("");
    const hasSecondaryImage = Boolean(p.hoverImage && p.hoverImage !== p.image);
    const qvThumbsHTML = hasSecondaryImage
      ? `
          <div class="qv-thumbs">
            <button type="button" class="qv-thumb is-active" onclick="document.getElementById('qvMainImage').src='${p.image}'">
              <img src="${p.image}" alt="Main view">
            </button>
            <button type="button" class="qv-thumb" onclick="document.getElementById('qvMainImage').src='${p.hoverImage}'">
              <img src="${p.hoverImage}" alt="Secondary view">
            </button>
          </div>`
      : "";

    this.content.innerHTML = `
      <div class="qv-layout">
        <div class="qv-gallery">
          <div class="qv-main-image-wrap">
            <img id="qvMainImage" src="${p.image}" alt="${p.name}">
          </div>
          ${qvThumbsHTML}
        </div>

        <div class="qv-details">
          <div class="qv-eyebrow">${p.categoryLabel}</div>
          <h2 class="qv-title">${p.name}</h2>
          
          <div class="qv-price-line">
            <span class="qv-price-curr">${formatRupiah(p.price)}</span>
            ${originalPrice}
            <span class="qv-rating">★ ${p.rating} (${p.reviewsCount} ulasan)</span>
          </div>

          <p class="qv-description">${p.description}</p>

          <!-- Color selection -->
          <div class="qv-option-group">
            <div class="qv-option-label">
              <span>Warna Pilihan:</span>
              <strong id="qvColorLabel">${this.selectedColor}</strong>
            </div>
            <div class="qv-colors-row">
              ${colorDots}
            </div>
          </div>

          <!-- Size selection -->
          <div class="qv-option-group">
            <div class="qv-option-label">
              <span>Pilih Ukuran:</span>
              <a href="#sizeGuide" class="qv-size-guide-link" onclick="alert('Panduan Ukuran CALLÉNE:\\nXS: Lingkar Dada 82-84 cm, Pinggang 64-66 cm\\nS: Lingkar Dada 86-88 cm, Pinggang 68-70 cm\\nM: Lingkar Dada 90-94 cm, Pinggang 72-76 cm\\nL: Lingkar Dada 96-100 cm, Pinggang 78-82 cm')">Panduan Ukuran</a>
            </div>
            <div class="qv-sizes-row">
              ${sizeBtns}
            </div>
          </div>

          <!-- Quantity & Add to Cart -->
          <div class="qv-cta-row">
            <div class="qv-qty-selector">
              <button type="button" class="qv-qty-btn" id="qvQtyMinus">−</button>
              <span id="qvQtyDisplay">${this.quantity}</span>
              <button type="button" class="qv-qty-btn" id="qvQtyPlus">+</button>
            </div>
            <button type="button" class="btn btn-primary qv-add-btn" id="qvAddToCartBtn">
              Tambah ke Shopping Bag
            </button>
          </div>

          <div style="margin-top: 0.85rem; margin-bottom: 1.25rem;">
            <a href="product.html?id=${p.id}" class="qv-view-pdp-link" style="font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.12em; color: var(--color-burgundy); text-decoration: underline; font-weight: 600; display: inline-flex; align-items: center; gap: 0.35rem;">
              <span>Lihat Detail Lengkap Pakaian (Full Product Page)</span>
              <span>&rarr;</span>
            </a>
          </div>

          <!-- Details & Craftsmanship Accordion -->
          <div class="qv-specs">
            <div class="qv-specs-title">Detail & Craftsmanship</div>
            <ul class="qv-specs-list">
              ${detailsList}
            </ul>
          </div>
        </div>
      </div>
    `;

    // Bind option click handlers inside modal
    const sizeButtons = this.content.querySelectorAll(".qv-size-btn");
    sizeButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        sizeButtons.forEach(b => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        this.selectedSize = btn.dataset.size;
      });
    });

    const colorButtons = this.content.querySelectorAll(".qv-color-btn");
    const colorLabel = document.getElementById("qvColorLabel");
    colorButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        colorButtons.forEach(b => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        this.selectedColor = btn.dataset.colorName;
        if (colorLabel) colorLabel.textContent = this.selectedColor;
      });
    });

    // Qty buttons
    const qtyMinus = document.getElementById("qvQtyMinus");
    const qtyPlus = document.getElementById("qvQtyPlus");
    const qtyDisplay = document.getElementById("qvQtyDisplay");

    qtyMinus?.addEventListener("click", () => {
      if (this.quantity > 1) {
        this.quantity--;
        if (qtyDisplay) qtyDisplay.textContent = this.quantity;
      }
    });

    qtyPlus?.addEventListener("click", () => {
      this.quantity++;
      if (qtyDisplay) qtyDisplay.textContent = this.quantity;
    });

    // Add to cart
    const addBtn = document.getElementById("qvAddToCartBtn");
    addBtn?.addEventListener("click", () => {
      if (window.calleneCart) {
        window.calleneCart.addItem(p.id, this.selectedSize, this.selectedColor, this.quantity);
        this.close();
      }
    });
  }
}

// ==========================================
// 4. HOMEPAGE SPECIFIC INITIALIZATION
// ==========================================
function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slider-banner .hero-slide-img");
  const dots = document.querySelectorAll(".hero-slider-banner .hero-slider-dot");
  if (slides.length <= 1) return;

  let current = 0;
  let timerId = null;

  function goToSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === current);
    });
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function startAutoSlide() {
    clearInterval(timerId);
    timerId = setInterval(() => {
      goToSlide(current + 1);
    }, 4500);
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetIdx = parseInt(dot.getAttribute("data-slide-index"), 10);
      if (!Number.isNaN(targetIdx)) {
        goToSlide(targetIdx);
        startAutoSlide();
      }
    });
  });

  startAutoSlide();
}

function initHomepage() {
  initHeroSlider();

  const newArrivalsGrid = document.getElementById("homeNewArrivalsGrid");
  const bestSellersGrid = document.getElementById("homeBestSellersGrid");

  if (newArrivalsGrid) {
    const newItems = CALLENE_PRODUCTS.filter(p => p.isNew).slice(0, 4);
    const displayItems = newItems.length >= 4 ? newItems : CALLENE_PRODUCTS.slice(0, 4);
    newArrivalsGrid.innerHTML = displayItems.map(p => createProductCardHTML(p)).join("");
  }

  if (bestSellersGrid) {
    const taggedBest = CALLENE_PRODUCTS.filter(
      p => p.isBestseller && p.badge && p.badge.toLowerCase() === "bestseller"
    );
    const bestItems = (taggedBest.length >= 4 ? taggedBest : CALLENE_PRODUCTS.filter(p => p.isBestseller)).slice(0, 4);
    const displayItems = bestItems.length >= 4 ? bestItems : CALLENE_PRODUCTS.slice(2, 6);
    bestSellersGrid.innerHTML = displayItems.map(p => createProductCardHTML(p)).join("");
  }
}

// ==========================================
// 5. SHOP PAGE FILTERING & SORTING
// ==========================================
function initShopPage() {
  const shopGrid = document.getElementById("shopProductsGrid");
  if (!shopGrid) return;

  const countBadge = document.getElementById("shopProductCount");
  const filterBtns = document.querySelectorAll(".shop-filter-btn");
  const sortSelect = document.getElementById("shopSortSelect");
  const searchInput = document.getElementById("shopSearchInput");
  const searchClearBtn = document.getElementById("shopSearchClearBtn");
  const priceSlider = document.getElementById("priceRangeInput");
  const priceSliderValue = document.getElementById("priceSliderValue");
  const pricePresetBtns = document.querySelectorAll(".price-preset-btn");
  const activeChipsContainer = document.getElementById("shopActiveChipsContainer");
  const paginationContainer = document.getElementById("shopPagination");

  // State
  const ITEMS_PER_PAGE = 16;
  let currentPage = 1;
  let currentCategory = "all";
  let currentSort = "featured";
  let currentSearch = "";
  let currentMaxPrice = priceSlider ? parseInt(priceSlider.value, 10) : 700000;
  let currentPricePreset = "all";

  // Check URL params for pre-filter
  const urlParams = new URLSearchParams(window.location.search);
  const catParam = urlParams.get("category");
  if (catParam) {
    currentCategory = catParam.toLowerCase();
    filterBtns.forEach(b => {
      if (b.dataset.category === currentCategory) {
        b.classList.add("is-active");
      } else {
        b.classList.remove("is-active");
      }
    });
  }

  const queryParam = urlParams.get("q");
  if (queryParam && searchInput) {
    currentSearch = queryParam.trim();
    searchInput.value = currentSearch;
    searchClearBtn?.classList.add("is-visible");
  }

  function renderShop() {
    let filtered = [...CALLENE_PRODUCTS];

    // 1. Filter Category
    if (currentCategory !== "all") {
      filtered = filtered.filter(p => p.category.toLowerCase() === currentCategory);
    }

    // 2. Filter Search Query
    if (currentSearch) {
      const q = currentSearch.toLowerCase();
      filtered = filtered.filter(p => {
        return (
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.colors.some(c => c.name.toLowerCase().includes(q)) ||
          p.details.some(d => d.toLowerCase().includes(q))
        );
      });
    }

    // 3. Filter Price Preset / Range
    if (currentPricePreset === "under-350k") {
      filtered = filtered.filter(p => p.price < 350000);
    } else if (currentPricePreset === "350k-450k") {
      filtered = filtered.filter(p => p.price >= 350000 && p.price <= 450000);
    } else if (currentPricePreset === "above-450k") {
      filtered = filtered.filter(p => p.price > 450000);
    } else {
      // Use max price slider
      filtered = filtered.filter(p => p.price <= currentMaxPrice);
    }

    // 4. Sorting
    if (currentSort === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === "newest") {
      filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (currentSort === "bestseller") {
      filtered.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
    }

    const totalFiltered = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalFiltered / ITEMS_PER_PAGE));
    if (currentPage > totalPages) currentPage = 1;

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, totalFiltered);
    const pagedProducts = filtered.slice(startIndex, endIndex);

    // Update count indicator
    if (countBadge) {
      if (totalFiltered === 0) {
        countBadge.textContent = `Menampilkan 0 dari ${CALLENE_PRODUCTS.length} Produk`;
      } else if (totalFiltered > ITEMS_PER_PAGE) {
        countBadge.textContent = `Menampilkan ${startIndex + 1}–${endIndex} dari ${totalFiltered} Produk`;
      } else {
        countBadge.textContent = `Menampilkan ${totalFiltered} dari ${CALLENE_PRODUCTS.length} Produk`;
      }
    }

    renderActiveChips();

    // Render Grid
    if (totalFiltered === 0) {
      shopGrid.innerHTML = `
        <div class="shop-empty-notice">
          <h3 class="shop-empty-title">Tidak Menemukan Produk yang Sesuai</h3>
          <p class="shop-empty-desc">
            Coba sesuaikan kata kunci pencarian, rentang harga, atau reset filter untuk melihat seluruh koleksi busana kontemporer CALLÉNE.
          </p>
          <button type="button" class="btn btn-outline btn-sm" id="btnResetEmptyFilters">
            Reset Semua Filter
          </button>
        </div>
      `;
      if (paginationContainer) {
        paginationContainer.innerHTML = "";
        paginationContainer.style.display = "none";
      }
      document.getElementById("btnResetEmptyFilters")?.addEventListener("click", resetAllFilters);
      return;
    }

    shopGrid.innerHTML = pagedProducts.map(p => createProductCardHTML(p)).join("");
    renderPagination(totalFiltered, totalPages, startIndex, endIndex);
  }

  function scrollToShopTop() {
    const target = document.getElementById("shopCatalog") || shopGrid;
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderPagination(totalFiltered, totalPages, startIndex, endIndex) {
    if (!paginationContainer) return;

    if (totalFiltered <= ITEMS_PER_PAGE) {
      paginationContainer.innerHTML = "";
      paginationContainer.style.display = "none";
      return;
    }

    const nextCount = Math.min(ITEMS_PER_PAGE, totalFiltered - endIndex);
    const pageButtonsHTML = Array.from({ length: totalPages }, (_, idx) => {
      const pageNum = idx + 1;
      return `
        <button type="button"
                class="shop-page-num ${pageNum === currentPage ? "is-active" : ""}"
                data-page="${pageNum}"
                aria-label="Halaman ${pageNum}"
                ${pageNum === currentPage ? 'aria-current="page"' : ""}>
          ${pageNum}
        </button>
      `;
    }).join("");

    paginationContainer.style.display = "flex";
    paginationContainer.innerHTML = `
      <div class="shop-pagination-info">
        Halaman <strong>${currentPage}</strong> dari <strong>${totalPages}</strong> · Menampilkan <strong>${startIndex + 1}–${endIndex}</strong> dari <strong>${totalFiltered}</strong> produk
      </div>
      <div class="shop-pagination-controls">
        <button type="button"
                class="shop-page-btn"
                id="shopPrevBtn"
                ${currentPage <= 1 ? "disabled" : ""}
                aria-label="Lihat 16 produk sebelumnya">
          &larr; Previous
        </button>
        ${pageButtonsHTML}
        <button type="button"
                class="shop-page-btn is-next"
                id="shopNextBtn"
                ${currentPage >= totalPages ? "disabled" : ""}
                aria-label="Lihat produk berikutnya">
          ${currentPage < totalPages ? `Show Next (${nextCount}) &rarr;` : "All Shown"}
        </button>
      </div>
    `;

    document.getElementById("shopPrevBtn")?.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage -= 1;
        renderShop();
        scrollToShopTop();
      }
    });

    document.getElementById("shopNextBtn")?.addEventListener("click", () => {
      if (currentPage < totalPages) {
        currentPage += 1;
        renderShop();
        scrollToShopTop();
      }
    });

    paginationContainer.querySelectorAll(".shop-page-num").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetPage = parseInt(btn.dataset.page, 10);
        if (!Number.isNaN(targetPage) && targetPage !== currentPage) {
          currentPage = targetPage;
          renderShop();
          scrollToShopTop();
        }
      });
    });
  }

  function renderActiveChips() {
    if (!activeChipsContainer) return;

    const hasCategory = currentCategory !== "all";
    const hasSearch = currentSearch !== "";
    const hasPreset = currentPricePreset !== "all";
    const hasSlider = currentPricePreset === "all" && priceSlider && currentMaxPrice < parseInt(priceSlider.max, 10);

    const hasAnyFilter = hasCategory || hasSearch || hasPreset || hasSlider;

    if (!hasAnyFilter) {
      activeChipsContainer.innerHTML = "";
      activeChipsContainer.style.display = "none";
      return;
    }

    activeChipsContainer.style.display = "flex";
    let html = `<span style="font-size:0.75rem; color:var(--color-text-muted); font-weight:600; text-transform:uppercase; letter-spacing:0.1em;">Filter Aktif:</span>`;

    if (hasCategory) {
      const catLabel = currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1);
      html += `
        <span class="active-filter-chip">
          Kategori: <strong>${catLabel}</strong>
          <button type="button" data-remove-filter="category" title="Hapus filter kategori">✕</button>
        </span>
      `;
    }

    if (hasSearch) {
      html += `
        <span class="active-filter-chip">
          Cari: "<strong>${currentSearch}</strong>"
          <button type="button" data-remove-filter="search" title="Hapus kata kunci">✕</button>
        </span>
      `;
    }

    if (hasPreset) {
      let presetText = "";
      if (currentPricePreset === "under-350k") presetText = "< Rp 350.000";
      else if (currentPricePreset === "350k-450k") presetText = "Rp 350.000 – Rp 450.000";
      else if (currentPricePreset === "above-450k") presetText = "> Rp 450.000";

      html += `
        <span class="active-filter-chip">
          Harga: <strong>${presetText}</strong>
          <button type="button" data-remove-filter="price-preset" title="Hapus rentang harga">✕</button>
        </span>
      `;
    } else if (hasSlider) {
      html += `
        <span class="active-filter-chip">
          Maks: <strong>${formatRupiah(currentMaxPrice)}</strong>
          <button type="button" data-remove-filter="price-slider" title="Reset batas harga">✕</button>
        </span>
      `;
    }

    html += `
      <button type="button" class="btn-reset-filters" id="btnResetAllFilters">
        Reset Semua Filter
      </button>
    `;

    activeChipsContainer.innerHTML = html;

    // Bind remove buttons
    activeChipsContainer.querySelectorAll("[data-remove-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        const filterType = btn.dataset.removeFilter;
        if (filterType === "category") {
          currentCategory = "all";
          filterBtns.forEach(b => b.classList.toggle("is-active", b.dataset.category === "all"));
        } else if (filterType === "search") {
          currentSearch = "";
          if (searchInput) searchInput.value = "";
          searchClearBtn?.classList.remove("is-visible");
        } else if (filterType === "price-preset") {
          currentPricePreset = "all";
          pricePresetBtns.forEach(b => b.classList.toggle("is-active", b.dataset.preset === "all"));
        } else if (filterType === "price-slider") {
          if (priceSlider) {
            priceSlider.value = priceSlider.max;
            currentMaxPrice = parseInt(priceSlider.max, 10);
            if (priceSliderValue) priceSliderValue.textContent = `Maks: ${formatRupiah(currentMaxPrice)}`;
          }
        }
        currentPage = 1;
        renderShop();
      });
    });

    document.getElementById("btnResetAllFilters")?.addEventListener("click", resetAllFilters);
  }

  function resetAllFilters() {
    currentPage = 1;
    currentCategory = "all";
    currentSearch = "";
    currentPricePreset = "all";
    if (priceSlider) {
      priceSlider.value = priceSlider.max;
      currentMaxPrice = parseInt(priceSlider.max, 10);
      if (priceSliderValue) priceSliderValue.textContent = `Maks: ${formatRupiah(currentMaxPrice)}`;
    }
    if (searchInput) searchInput.value = "";
    searchClearBtn?.classList.remove("is-visible");

    filterBtns.forEach(b => b.classList.toggle("is-active", b.dataset.category === "all"));
    pricePresetBtns.forEach(b => b.classList.toggle("is-active", b.dataset.preset === "all"));

    renderShop();
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      currentCategory = btn.dataset.category.toLowerCase();
      currentPage = 1;
      renderShop();
    });
  });

  sortSelect?.addEventListener("change", (e) => {
    currentSort = e.target.value;
    currentPage = 1;
    renderShop();
  });

  searchInput?.addEventListener("input", (e) => {
    currentSearch = e.target.value.trim();
    if (currentSearch) {
      searchClearBtn?.classList.add("is-visible");
    } else {
      searchClearBtn?.classList.remove("is-visible");
    }
    currentPage = 1;
    renderShop();
  });

  searchClearBtn?.addEventListener("click", () => {
    if (searchInput) {
      searchInput.value = "";
      currentSearch = "";
      searchClearBtn.classList.remove("is-visible");
      searchInput.focus();
      currentPage = 1;
      renderShop();
    }
  });

  priceSlider?.addEventListener("input", (e) => {
    currentMaxPrice = parseInt(e.target.value, 10);
    currentPricePreset = "all";
    pricePresetBtns.forEach(b => b.classList.toggle("is-active", b.dataset.preset === "all"));
    if (priceSliderValue) {
      priceSliderValue.textContent = `Maks: ${formatRupiah(currentMaxPrice)}`;
    }
    currentPage = 1;
    renderShop();
  });

  pricePresetBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      pricePresetBtns.forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      currentPricePreset = btn.dataset.preset;
      currentPage = 1;
      renderShop();
    });
  });

  renderShop();

  const productParam = urlParams.get("product");
  if (productParam && window.calleneQuickView) {
    setTimeout(() => {
      window.calleneQuickView.open(productParam);
    }, 400);
  }
}

// ==========================================
// 6. STYLE RECOMMENDATION & PAIRINGS PAGE (collection.html)
// ==========================================
window.addPairingLookToCart = function(topId, bottomId, pairingId) {
  const topSizeEl = document.getElementById(`size-${pairingId}-top`);
  const botSizeEl = document.getElementById(`size-${pairingId}-bot`);
  const topSize = topSizeEl ? topSizeEl.value : null;
  const botSize = botSizeEl ? botSizeEl.value : null;

  const cart = window.calleneCart || (typeof calleneCart !== "undefined" ? calleneCart : null);
  if (cart) {
    cart.addPairingLook(topId, bottomId, topSize, null, botSize, null);
  } else if (typeof CalleneCart !== "undefined") {
    window.calleneCart = new CalleneCart();
    window.calleneCart.addPairingLook(topId, bottomId, topSize, null, botSize, null);
  } else {
    console.warn("Cart engine not initialized");
  }
};

function initCollectionsPage() {
  const container = document.getElementById("collectionsContainer");
  if (!container) return;

  // Active pill scrollspy helper
  function setupPairingScrollspy() {
    const pills = document.querySelectorAll(".col-nav-pill");
    const sections = document.querySelectorAll(".collection-story-block");

    window.addEventListener("scroll", () => {
      let currentId = "";
      sections.forEach(sec => {
        const top = sec.offsetTop - 140;
        if (window.scrollY >= top) {
          currentId = sec.getAttribute("id");
        }
      });

      if (currentId) {
        pills.forEach(pill => {
          const href = pill.getAttribute("href");
          if (href === `#${currentId}`) {
            pills.forEach(p => p.classList.remove("is-active"));
            pill.classList.add("is-active");
          }
        });
      }
    });
  }

  // If container already has static pairing markup, preserve it and only bind scrollspy
  if (container.querySelector(".pairing-components-card")) {
    setupPairingScrollspy();
    return;
  }

  // Only use CALLENE_STYLE_PAIRINGS (never fall back to legacy categories)
  const pairingsData = (typeof CALLENE_STYLE_PAIRINGS !== "undefined")
    ? CALLENE_STYLE_PAIRINGS
    : [];

  if (!pairingsData || pairingsData.length === 0) return;

  let html = "";
  pairingsData.forEach((pair, idx) => {
    const isReverse = idx % 2 !== 0;

    // Resolve products for this pairing
    const topProd = (typeof CALLENE_PRODUCTS !== "undefined" && pair.topId)
      ? CALLENE_PRODUCTS.find(p => p.id === pair.topId)
      : null;
    const botProd = (typeof CALLENE_PRODUCTS !== "undefined" && pair.bottomId)
      ? CALLENE_PRODUCTS.find(p => p.id === pair.bottomId)
      : null;

    const combinedPrice = (topProd ? topProd.price : 0) + (botProd ? botProd.price : 0);

    const topSizeOptions = topProd && topProd.sizes
      ? topProd.sizes.map(s => `<option value="${s}">${s}</option>`).join("")
      : `<option value="Standard">Standard</option>`;

    const botSizeOptions = botProd && botProd.sizes
      ? botProd.sizes.map(s => `<option value="${s}">${s}</option>`).join("")
      : `<option value="Standard">Standard</option>`;

    const paletteDots = (pair.paletteHighlights || []).map(hex => `
      <span class="palette-swatch-dot" style="background-color: ${hex};" title="${hex}"></span>
    `).join("");

    html += `
      <section id="${pair.id}" class="collection-story-block" aria-labelledby="title-${pair.id}">
        <div class="container">
          
          <!-- Editorial Spread Header -->
          <div class="collection-spread-header ${isReverse ? 'is-reverse' : ''}">
            
            <!-- Visual Column (Editorial Fashion Photo + Secondary Angle) -->
            <div class="col-spread-visual">
              <div class="col-hero-image-wrap">
                <img src="${pair.image}" alt="${pair.title} editorial outfit pairing" loading="lazy">
              </div>
              <div class="col-floating-secondary">
                <img src="${pair.secondaryImage || pair.image}" alt="${pair.title} detail angle" loading="lazy">
              </div>
            </div>

            <!-- Text & Styling Column -->
            <div class="col-spread-text">
              <span class="col-code-badge">${pair.code}</span>
              <h2 id="title-${pair.id}" class="heading-section col-main-title">${pair.title}</h2>
              <p class="col-tagline-text">"${pair.tagline}"</p>
              
              <p class="col-description-p">${pair.description}</p>
              
              <blockquote class="col-editorial-quote">
                "${pair.quote}"
              </blockquote>

              <!-- Styling Direction Banner -->
              <div class="pairing-tip-banner">
                <span class="pairing-tip-label">✦ Styling Direction & Inspirasi Gaya</span>
                <p class="pairing-tip-text">"${pair.stylingTip || 'Padukan dengan siluet minimalis untuk kesan timeless.'}"</p>
              </div>

              <div class="col-meta-panel">
                <div class="col-palette-preview">
                  <span>Palet Kapsul:</span>
                  ${paletteDots}
                </div>
                <div class="col-item-count-tag">
                  ✦ Complete 2-Piece Look
                </div>
              </div>

              <!-- Pairing Components Breakdown Card -->
              ${topProd && botProd ? `
                <div class="pairing-components-card">
                  <div class="pairing-card-eyebrow">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                    <span>OUTFIT COMPONENTS (ATASAN & BAWAHAN)</span>
                  </div>

                  <div class="pairing-items-grid">
                    <!-- Top Piece -->
                    <div class="pairing-piece-card">
                      <a href="product.html?id=${topProd.id}" class="pairing-piece-thumb" aria-label="Lihat ${topProd.name}">
                        <img src="${topProd.image}" alt="${topProd.name}" loading="lazy">
                      </a>
                      <div class="pairing-piece-info">
                        <div>
                          <span class="pairing-piece-tag">01. Atasan (Top)</span>
                          <h4 class="pairing-piece-title">
                            <a href="product.html?id=${topProd.id}">${topProd.name}</a>
                          </h4>
                        </div>
                        <div>
                          <div class="pairing-piece-price">${formatRupiah(topProd.price)}</div>
                          <div class="pairing-size-picker">
                            <label for="size-${pair.id}-top" class="pairing-size-label">Size:</label>
                            <select id="size-${pair.id}-top" class="pairing-size-select" aria-label="Pilih ukuran atasan">
                              ${topSizeOptions}
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Plus Divider -->
                    <div class="pairing-plus-divider">+</div>

                    <!-- Bottom Piece -->
                    <div class="pairing-piece-card">
                      <a href="product.html?id=${botProd.id}" class="pairing-piece-thumb" aria-label="Lihat ${botProd.name}">
                        <img src="${botProd.image}" alt="${botProd.name}" loading="lazy">
                      </a>
                      <div class="pairing-piece-info">
                        <div>
                          <span class="pairing-piece-tag">02. Bawahan (Bottom)</span>
                          <h4 class="pairing-piece-title">
                            <a href="product.html?id=${botProd.id}">${botProd.name}</a>
                          </h4>
                        </div>
                        <div>
                          <div class="pairing-piece-price">${formatRupiah(botProd.price)}</div>
                          <div class="pairing-size-picker">
                            <label for="size-${pair.id}-bot" class="pairing-size-label">Size:</label>
                            <select id="size-${pair.id}-bot" class="pairing-size-select" aria-label="Pilih ukuran bawahan">
                              ${botSizeOptions}
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Checkout & Actions Bar -->
                  <div class="pairing-checkout-bar">
                    <div class="pairing-pricing-summary">
                      <span class="pairing-pricing-label">Total Harga Set (2 Pcs)</span>
                      <span class="pairing-combined-price">${formatRupiah(combinedPrice)}</span>
                      <span class="pairing-piece-count-pill">✓ Atasan & Bawahan Lengkap</span>
                    </div>

                    <button type="button" 
                            class="btn-add-complete-look" 
                            onclick="window.addPairingLookToCart('${pair.topId}', '${pair.bottomId}', '${pair.id}')"
                            aria-label="Tambahkan seluruh set ${pair.title} ke Shopping Bag">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                        <line x1="3" y1="6" x2="21" y2="6"/>
                        <path d="M16 10a4 4 0 0 1-8 0"/>
                      </svg>
                      <span>Add Complete Look to Cart</span>
                    </button>
                  </div>

                  <!-- Quick Links to Individual PDPs -->
                  <div class="pairing-detail-links">
                    <a href="product.html?id=${pair.topId}" class="pairing-detail-link">Lihat Detail Atasan →</a>
                    <a href="product.html?id=${pair.bottomId}" class="pairing-detail-link">Lihat Detail Bawahan →</a>
                    <a href="shop.html" class="pairing-detail-link">Jelajahi Katalog Toko →</a>
                  </div>

                </div>
              ` : `
                <div class="col-cta-actions">
                  <a href="shop.html" class="btn btn-primary">Lihat di Shop Katalog</a>
                </div>
              `}

            </div>

          </div>

        </div>
      </section>
    `;
  });

  container.innerHTML = html;

  // Active pill scrollspy
  const pills = document.querySelectorAll(".col-nav-pill");
  const sections = document.querySelectorAll(".collection-story-block");

  window.addEventListener("scroll", () => {
    let currentId = "";
    sections.forEach(sec => {
      const top = sec.offsetTop - 140;
      if (window.scrollY >= top) {
        currentId = sec.getAttribute("id");
      }
    });

    if (currentId) {
      pills.forEach(pill => {
        const href = pill.getAttribute("href");
        if (href === `#${currentId}`) {
          pills.forEach(p => p.classList.remove("is-active"));
          pill.classList.add("is-active");
        }
      });
    }
  });
}

// ==========================================
// 7. NEWSLETTER & CONTACT FORM
// ==========================================
function initForms() {
  const newsletterForms = document.querySelectorAll(".newsletter-form");
  newsletterForms.forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type='email']");
      const email = input?.value.trim();
      if (!email) return;

      const btn = form.querySelector("button[type='submit']");
      const originalText = btn.innerHTML;
      btn.innerHTML = `<span>Mendaftarkan...</span>`;
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = `<span>Terdaftar!</span>`;
        if (input) input.value = "";
        if (window.calleneCart) {
          window.calleneCart.showToast(`Selamat datang di CALLÉNE Society! Kode diskon sambutan <strong>CALLENE10</strong> telah aktif.`);
        }
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
        }, 3000);
      }, 700);
    });
  });
}

// ==========================================
// 8. CHECKOUT MODAL DISMISS
// ==========================================
function initCheckoutModal() {
  const modal = document.getElementById("checkoutModal");
  const closeBtn = document.getElementById("checkoutModalClose");
  const finishBtn = document.getElementById("checkoutFinishBtn");

  function closeModal() {
    modal?.classList.remove("is-open");
    if (window.calleneCart) {
      window.calleneCart.clearCart();
    }
  }

  closeBtn?.addEventListener("click", closeModal);
  finishBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

// Global initialization
document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  window.calleneQuickView = new CalleneQuickView();
  initHomepage();
  initShopPage();
  initCollectionsPage();
  initForms();
  initCheckoutModal();
});
