/**
 * CALLÉNE — Product Detail Page (PDP) Dynamic Controller
 * Handles dynamic product rendering by ID (numeric or slug), gallery zoom & thumbnail switching,
 * size & color selection, quantity controls, accordions, size guide modal, and related products.
 */

(function () {
  'use strict';

  // Global PDP State
  let currentProduct = null;
  let selectedSize = 'S';
  let selectedColor = '';
  let selectedQuantity = 1;

  /**
   * 1. Resolve Product by URL Parameter 'id'
   * Supports:
   * - Numeric ID: ?id=1 (resolves to first product), ?id=2, etc.
   * - String slug ID: ?id=top-01, ?id=dre-02, etc.
   * - Fallback to first product if missing or invalid
   */
  function resolveProductFromUrl() {
    if (typeof CALLENE_PRODUCTS === 'undefined' || !CALLENE_PRODUCTS.length) {
      console.error('CALLENE_PRODUCTS data not loaded.');
      return null;
    }

    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');

    if (!idParam) {
      return CALLENE_PRODUCTS[0];
    }

    // Check if pure integer (e.g. ?id=1, ?id=12)
    if (/^\d+$/.test(idParam)) {
      const idx = parseInt(idParam, 10) - 1;
      if (idx >= 0 && idx < CALLENE_PRODUCTS.length) {
        return CALLENE_PRODUCTS[idx];
      }
    }

    // Check by string ID (case-insensitive)
    const matched = CALLENE_PRODUCTS.find(
      (p) => p.id.toLowerCase() === idParam.toLowerCase()
    );

    if (matched) return matched;

    // Default fallback
    return CALLENE_PRODUCTS[0];
  }

  /**
   * 2. Populate Product Detail Page
   */
  function renderProductDetail() {
    currentProduct = resolveProductFromUrl();
    if (!currentProduct) return;

    // Update document title and meta description
    document.title = `${currentProduct.name} — CALLÉNE Contemporary Womenswear`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        `${currentProduct.name} — ${currentProduct.description}`
      );
    }

    // Dynamic Breadcrumbs
    const breadcrumbCategory = document.getElementById('pdpBreadcrumbCategory');
    const breadcrumbTitle = document.getElementById('pdpBreadcrumbTitle');
    if (breadcrumbCategory) {
      breadcrumbCategory.textContent = currentProduct.categoryLabel;
      breadcrumbCategory.href = `shop.html?category=${currentProduct.category}`;
    }
    if (breadcrumbTitle) {
      breadcrumbTitle.textContent = currentProduct.name;
    }

    // Eyebrow and SKU
    const eyebrowEl = document.getElementById('pdpEyebrow');
    const skuEl = document.getElementById('pdpSku');
    if (eyebrowEl) {
      eyebrowEl.textContent = `${currentProduct.categoryLabel} · ${currentProduct.badge || 'Contemporary'}`;
    }
    if (skuEl) {
      skuEl.textContent = `SKU: CAL-${currentProduct.id.toUpperCase()}`;
    }

    // Title
    const titleEl = document.getElementById('pdpTitle');
    if (titleEl) titleEl.textContent = currentProduct.name;

    // Rating & Reviews
    const ratingStarsEl = document.getElementById('pdpRatingStars');
    const ratingScoreEl = document.getElementById('pdpRatingScore');
    const reviewsCountEl = document.getElementById('pdpReviewsCount');
    if (ratingScoreEl) ratingScoreEl.textContent = currentProduct.rating || '4.9';
    if (reviewsCountEl) reviewsCountEl.textContent = `${currentProduct.reviewsCount || 42} ulasan pembeli`;

    // Pricing & Discounts
    const currentPriceEl = document.getElementById('pdpCurrentPrice');
    const originalPriceEl = document.getElementById('pdpOriginalPrice');
    const discountBadgeEl = document.getElementById('pdpDiscountBadge');
    const paylaterHintEl = document.getElementById('pdpPaylaterHint');

    if (currentPriceEl) {
      currentPriceEl.textContent = formatRupiah(currentProduct.price);
    }

    if (currentProduct.originalPrice && currentProduct.originalPrice > currentProduct.price) {
      if (originalPriceEl) {
        originalPriceEl.textContent = formatRupiah(currentProduct.originalPrice);
        originalPriceEl.style.display = 'inline';
      }
      if (discountBadgeEl) {
        const discountPct = Math.round(
          ((currentProduct.originalPrice - currentProduct.price) / currentProduct.originalPrice) * 100
        );
        discountBadgeEl.textContent = `Hemat ${discountPct}%`;
        discountBadgeEl.style.display = 'inline-block';
      }
    } else {
      if (originalPriceEl) originalPriceEl.style.display = 'none';
      if (discountBadgeEl) discountBadgeEl.style.display = 'none';
    }

    if (paylaterHintEl) {
      const installment = Math.round(currentProduct.price / 3);
      paylaterHintEl.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <line x1="2" y1="10" x2="22" y2="10"/>
        </svg>
        <span>Atau 3x cicilan ${formatRupiah(installment)} tanpa bunga dengan SPayLater / GoPay</span>
      `;
    }

    // Editorial Description
    const descEl = document.getElementById('pdpDescription');
    if (descEl) descEl.textContent = currentProduct.description;

    // Initialize Default Selections
    selectedColor = currentProduct.colors && currentProduct.colors.length ? currentProduct.colors[0].name : 'Default';
    selectedSize = currentProduct.sizes && currentProduct.sizes.length ? (currentProduct.sizes.includes('S') ? 'S' : currentProduct.sizes[0]) : 'S';
    selectedQuantity = 1;

    // Color Swatches
    renderColorSwatches();

    // Size Selector
    renderSizeSelector();

    // Quantity Selector
    updateQuantityUI();

    // Gallery & Thumbnails
    renderGallery();

    // Accordions (Fabric, Care, Fit, Shipping)
    renderAccordions();

    // Related Products
    renderRelatedProducts();
  }

  /**
   * 3. Color Swatches Rendering & Selection
   */
  function renderColorSwatches() {
    const swatchesContainer = document.getElementById('pdpSwatchesGrid');
    const selectedColorLabel = document.getElementById('pdpSelectedColorName');

    if (selectedColorLabel) {
      selectedColorLabel.textContent = selectedColor;
    }

    if (!swatchesContainer || !currentProduct.colors) return;

    swatchesContainer.innerHTML = currentProduct.colors.map((color, index) => {
      const isActive = color.name === selectedColor ? 'is-active' : '';
      return `
        <button type="button" 
                class="pdp-swatch-btn ${isActive}" 
                style="background-color: ${color.hex};" 
                data-color-name="${color.name}" 
                title="${color.name}"
                aria-label="Pilih warna ${color.name}">
        </button>
      `;
    }).join('');

    swatchesContainer.querySelectorAll('.pdp-swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        swatchesContainer.querySelectorAll('.pdp-swatch-btn').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        selectedColor = btn.dataset.colorName;
        if (selectedColorLabel) selectedColorLabel.textContent = selectedColor;
      });
    });
  }

  /**
   * 4. Size Selector Rendering & Selection
   */
  function renderSizeSelector() {
    const sizesContainer = document.getElementById('pdpSizesGrid');
    const selectedSizeLabel = document.getElementById('pdpSelectedSizeName');

    if (selectedSizeLabel) {
      selectedSizeLabel.textContent = selectedSize;
    }

    if (!sizesContainer) return;

    // User requested sizes: S, M, L, XL (and XS if product has it)
    const availableSizes = ['XS', 'S', 'M', 'L', 'XL'];

    sizesContainer.innerHTML = availableSizes.map((sz) => {
      const isActive = sz === selectedSize ? 'is-active' : '';
      return `
        <button type="button" 
                class="pdp-size-btn ${isActive}" 
                data-size="${sz}"
                aria-label="Pilih ukuran ${sz}">
          ${sz}
        </button>
      `;
    }).join('');

    sizesContainer.querySelectorAll('.pdp-size-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        sizesContainer.querySelectorAll('.pdp-size-btn').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        selectedSize = btn.dataset.size;
        if (selectedSizeLabel) selectedSizeLabel.textContent = selectedSize;
      });
    });
  }

  /**
   * 5. Quantity Stepper Controls
   */
  function updateQuantityUI() {
    const qtyDisplay = document.getElementById('pdpQtyDisplay');
    if (qtyDisplay) qtyDisplay.textContent = selectedQuantity;
  }

  function initQuantityControls() {
    const btnMinus = document.getElementById('pdpQtyMinus');
    const btnPlus = document.getElementById('pdpQtyPlus');

    btnMinus?.addEventListener('click', () => {
      if (selectedQuantity > 1) {
        selectedQuantity -= 1;
        updateQuantityUI();
      }
    });

    btnPlus?.addEventListener('click', () => {
      if (selectedQuantity < 10) {
        selectedQuantity += 1;
        updateQuantityUI();
      }
    });
  }

  /**
   * 6. Gallery & Thumbnails Setup
   */
  function renderGallery() {
    const mainImg = document.getElementById('pdpMainImg');
    const galleryBadge = document.getElementById('pdpGalleryBadge');
    const thumbsContainer = document.getElementById('pdpThumbnailsStrip');

    if (!mainImg || !thumbsContainer) return;

    // Set Main Image
    mainImg.src = currentProduct.image;
    mainImg.alt = `${currentProduct.name} main view`;

    // Set Badge
    if (galleryBadge) {
      if (currentProduct.badge) {
        galleryBadge.textContent = currentProduct.badge;
        galleryBadge.style.display = 'block';
      } else {
        galleryBadge.style.display = 'none';
      }
    }

    // Build Gallery Thumbnails (only show thumbnail strip if product has multiple distinct images)
    const galleryImages = [
      { src: currentProduct.image, label: 'Front Editorial View' }
    ];
    if (currentProduct.hoverImage && currentProduct.hoverImage !== currentProduct.image) {
      galleryImages.push({ src: currentProduct.hoverImage, label: 'Secondary View' });
    }

    if (galleryImages.length <= 1) {
      thumbsContainer.innerHTML = '';
      thumbsContainer.style.display = 'none';
    } else {
      thumbsContainer.style.display = '';
      thumbsContainer.innerHTML = galleryImages.map((imgObj, idx) => `
        <button type="button" 
                class="pdp-thumb-btn ${idx === 0 ? 'is-active' : ''}" 
                data-img-src="${imgObj.src}" 
                aria-label="Lihat gambar ${imgObj.label}">
          <img src="${imgObj.src}" alt="${imgObj.label}" loading="lazy">
        </button>
      `).join('');

      // Attach click events to thumbnails
      thumbsContainer.querySelectorAll('.pdp-thumb-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          thumbsContainer.querySelectorAll('.pdp-thumb-btn').forEach(b => b.classList.remove('is-active'));
          btn.classList.add('is-active');

          // Smooth transition
          mainImg.style.opacity = '0.3';
          setTimeout(() => {
            mainImg.src = btn.dataset.imgSrc;
            mainImg.style.opacity = '1';
          }, 120);
        });
      });
    }

    // Zoom on Hover Setup
    const mainBox = document.getElementById('pdpMainImageBox');
    if (mainBox) {
      mainBox.addEventListener('mousemove', (e) => {
        const rect = mainBox.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        mainImg.style.transformOrigin = `${x}% ${y}%`;
      });

      mainBox.addEventListener('mouseleave', () => {
        mainImg.style.transformOrigin = 'center center';
      });
    }
  }

  /**
   * 7. Accordions for Fabric, Care, Silhouettes, and Shipping
   */
  function renderAccordions() {
    const listMaterial = document.getElementById('pdpDetailsMaterialList');
    if (listMaterial && currentProduct.details) {
      listMaterial.innerHTML = currentProduct.details.map(d => `<li>${d}</li>`).join('');
    }

    // Toggle logic for all PDP accordion headers
    document.querySelectorAll('.pdp-accordion-header').forEach((header) => {
      header.addEventListener('click', () => {
        const item = header.closest('.pdp-accordion-item');
        if (!item) return;

        const isOpen = item.classList.contains('is-open');

        // Optional: close siblings if desired or keep multi-open
        item.classList.toggle('is-open', !isOpen);
      });
    });
  }

  /**
   * 8. Related Products Section
   */
  function renderRelatedProducts() {
    const container = document.getElementById('pdpRelatedGrid');
    if (!container || typeof CALLENE_PRODUCTS === 'undefined') return;

    // Filter products in the same category or complementary pieces
    let related = CALLENE_PRODUCTS.filter(
      p => p.id !== currentProduct.id && (p.category === currentProduct.category || p.isBestseller)
    );

    // If less than 4, fill with other products
    if (related.length < 4) {
      const others = CALLENE_PRODUCTS.filter(p => p.id !== currentProduct.id && !related.includes(p));
      related = related.concat(others);
    }

    // Pick 4 items
    const displayItems = related.slice(0, 4);

    container.innerHTML = displayItems.map(item => createProductCardHTML(item)).join('');
  }

  /**
   * 9. Add to Bag & Checkout Handlers
   */
  function initCartButtons() {
    const addBtn = document.getElementById('pdpAddToBagBtn');
    const buyNowBtn = document.getElementById('pdpBuyNowBtn');

    addBtn?.addEventListener('click', () => {
      if (!currentProduct) return;

      if (typeof calleneCart !== 'undefined') {
        calleneCart.addItem(currentProduct.id, selectedSize, selectedColor, selectedQuantity);

        // Visual feedback
        const originalContent = addBtn.innerHTML;
        addBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>Berhasil Ditambahkan!</span>
        `;
        addBtn.style.backgroundColor = 'var(--color-burgundy)';
        addBtn.style.borderColor = 'var(--color-burgundy)';

        setTimeout(() => {
          addBtn.innerHTML = originalContent;
          addBtn.style.backgroundColor = '';
          addBtn.style.borderColor = '';
        }, 1800);
      } else {
        alert(`Ditambahkan: ${currentProduct.name} (${selectedColor}, ${selectedSize}) x ${selectedQuantity}`);
      }
    });

    buyNowBtn?.addEventListener('click', () => {
      if (!currentProduct) return;

      if (typeof calleneCart !== 'undefined') {
        calleneCart.addItem(currentProduct.id, selectedSize, selectedColor, selectedQuantity);
        setTimeout(() => {
          calleneCart.processCheckout();
        }, 200);
      }
    });
  }

  /**
   * 10. Size Guide Modal
   */
  function initSizeGuideModal() {
    const modal = document.getElementById('sizeGuideModal');
    const triggerBtn = document.getElementById('pdpSizeGuideTrigger');
    const closeBtn = document.getElementById('sizeGuideCloseBtn');
    const backdrop = document.getElementById('sizeGuideBackdrop');

    function openModal() {
      modal?.classList.add('is-open');
      backdrop?.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal?.classList.remove('is-open');
      backdrop?.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    triggerBtn?.addEventListener('click', openModal);
    closeBtn?.addEventListener('click', closeModal);
    backdrop?.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  // Initialize on DOMContentLoaded
  document.addEventListener('DOMContentLoaded', () => {
    initQuantityControls();
    initCartButtons();
    initSizeGuideModal();
    renderProductDetail();
  });

  // Re-run if query param changes dynamically via popstate
  window.addEventListener('popstate', () => {
    renderProductDetail();
  });
})();
