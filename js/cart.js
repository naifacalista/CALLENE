/**
 * CALLÉNE — Shopping Bag & Drawer Engine
 * Handles persistent cart, UI sync, drawer interactions, and checkout simulation
 */

const CART_STORAGE_KEY = "callene_shopping_bag_v1";
const FREE_SHIPPING_THRESHOLD = 500000;

class CalleneCart {
  constructor() {
    this.items = this.loadCart();
    this.discount = 0;
    this.promoCode = "";
    this.initElements();
    this.bindEvents();
    this.updateUI();
  }

  loadCart() {
    try {
      const data = localStorage.getItem(CART_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.warn("Could not load cart from localStorage", e);
      return [];
    }
  }

  saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
    } catch (e) {
      console.warn("Could not save cart to localStorage", e);
    }
  }

  initElements() {
    this.drawer = document.getElementById("cartDrawer");
    this.backdrop = document.getElementById("cartBackdrop");
    this.drawerItemsContainer = document.getElementById("cartDrawerItems");
    this.drawerSubtotal = document.getElementById("cartDrawerSubtotal");
    this.drawerTotal = document.getElementById("cartDrawerTotal");
    this.drawerDiscountRow = document.getElementById("cartDiscountRow");
    this.drawerDiscountAmount = document.getElementById("cartDiscountAmount");
    this.freeShippingText = document.getElementById("freeShippingText");
    this.freeShippingBar = document.getElementById("freeShippingBar");
    this.cartBadges = document.querySelectorAll(".cart-badge-count");
    this.cartTriggers = document.querySelectorAll("[data-action='open-cart']");
    this.cartCloseBtn = document.getElementById("cartCloseBtn");
    this.checkoutBtn = document.getElementById("cartCheckoutBtn");
    this.promoInput = document.getElementById("cartPromoInput");
    this.promoBtn = document.getElementById("cartPromoBtn");
    this.promoFeedback = document.getElementById("cartPromoFeedback");
  }

  bindEvents() {
    // Open cart drawer
    this.cartTriggers.forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        this.openDrawer();
      });
    });

    // Close cart drawer
    if (this.cartCloseBtn) {
      this.cartCloseBtn.addEventListener("click", () => this.closeDrawer());
    }
    if (this.backdrop) {
      this.backdrop.addEventListener("click", () => this.closeDrawer());
    }

    // Escape key closes drawer
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.isDrawerOpen()) {
        this.closeDrawer();
      }
    });

    // Item container events (delegate clicks on qty and remove)
    if (this.drawerItemsContainer) {
      this.drawerItemsContainer.addEventListener("click", (e) => {
        const target = e.target;
        const itemRow = target.closest(".cart-item-row");
        if (!itemRow) return;
        const index = parseInt(itemRow.dataset.index, 10);

        if (target.closest(".cart-qty-plus")) {
          this.changeQuantity(index, 1);
        } else if (target.closest(".cart-qty-minus")) {
          this.changeQuantity(index, -1);
        } else if (target.closest(".cart-item-remove")) {
          this.removeItem(index);
        }
      });
    }

    // Promo Code Apply
    if (this.promoBtn && this.promoInput) {
      this.promoBtn.addEventListener("click", () => this.applyPromo());
      this.promoInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          this.applyPromo();
        }
      });
    }

    // Checkout
    if (this.checkoutBtn) {
      this.checkoutBtn.addEventListener("click", () => this.processCheckout());
    }

    // Sync across browser Back navigation (bfcache) and other tabs
    window.addEventListener("pageshow", () => {
      this.items = this.loadCart();
      this.updateUI();
    });
    window.addEventListener("storage", (e) => {
      if (e.key === CART_STORAGE_KEY) {
        this.items = this.loadCart();
        this.updateUI();
      }
    });
  }

  isDrawerOpen() {
    return this.drawer && this.drawer.classList.contains("is-open");
  }

  openDrawer() {
    this.items = this.loadCart();
    this.updateUI();
    if (this.drawer && this.backdrop) {
      this.drawer.classList.add("is-open");
      this.backdrop.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
  }

  closeDrawer() {
    if (this.drawer && this.backdrop) {
      this.drawer.classList.remove("is-open");
      this.backdrop.classList.remove("is-open");
      document.body.style.overflow = "";
    }
  }

  addItem(productId, size = null, color = null, quantity = 1) {
    const product = CALLENE_PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const chosenSize = size || (product.sizes && product.sizes[0]) || "Standard";
    const chosenColor = color || (product.colors && product.colors[0].name) || "Natural";

    const existingIndex = this.items.findIndex(
      item => item.id === productId && item.size === chosenSize && item.color === chosenColor
    );

    if (existingIndex > -1) {
      this.items[existingIndex].quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        category: product.categoryLabel,
        price: product.price,
        image: product.image,
        size: chosenSize,
        color: chosenColor,
        quantity: quantity
      });
    }

    this.saveCart();
    this.updateUI();
    this.showToast(`Ditambahkan ke Shopping Bag: <strong>${product.name}</strong> (${chosenSize})`);
    this.openDrawer();
  }

  addPairingLook(topId, bottomId, topSize = null, topColor = null, bottomSize = null, bottomColor = null) {
    if (typeof CALLENE_PRODUCTS === "undefined") return;

    const topProduct = CALLENE_PRODUCTS.find(p => p.id === topId);
    const bottomProduct = CALLENE_PRODUCTS.find(p => p.id === bottomId);
    if (!topProduct || !bottomProduct) return;

    const chosenTopSize = topSize || (topProduct.sizes && topProduct.sizes[0]) || "Standard";
    const chosenTopColor = topColor || (topProduct.colors && topProduct.colors[0].name) || "Natural";

    const chosenBottomSize = bottomSize || (bottomProduct.sizes && bottomProduct.sizes[0]) || "Standard";
    const chosenBottomColor = bottomColor || (bottomProduct.colors && bottomProduct.colors[0].name) || "Natural";

    // 1. Add Top as individual item (increment if already in bag)
    const existingTopIndex = this.items.findIndex(
      item => item.id === topId && item.size === chosenTopSize && item.color === chosenTopColor
    );
    if (existingTopIndex > -1) {
      this.items[existingTopIndex].quantity += 1;
    } else {
      this.items.push({
        id: topProduct.id,
        name: topProduct.name,
        category: topProduct.categoryLabel,
        price: topProduct.price,
        image: topProduct.image,
        size: chosenTopSize,
        color: chosenTopColor,
        quantity: 1
      });
    }

    // 2. Add Bottom as individual item (increment if already in bag)
    const existingBottomIndex = this.items.findIndex(
      item => item.id === bottomId && item.size === chosenBottomSize && item.color === chosenBottomColor
    );
    if (existingBottomIndex > -1) {
      this.items[existingBottomIndex].quantity += 1;
    } else {
      this.items.push({
        id: bottomProduct.id,
        name: bottomProduct.name,
        category: bottomProduct.categoryLabel,
        price: bottomProduct.price,
        image: bottomProduct.image,
        size: chosenBottomSize,
        color: chosenBottomColor,
        quantity: 1
      });
    }

    // 3. Persist to localStorage & Synchronize UI
    this.saveCart();
    this.updateUI();
    this.showToast(`Look Lengkap Ditambahkan: <strong>${topProduct.name}</strong> & <strong>${bottomProduct.name}</strong>`);
    this.openDrawer();
  }

  removeItem(index) {
    if (index >= 0 && index < this.items.length) {
      const removed = this.items.splice(index, 1)[0];
      this.saveCart();
      this.updateUI();
      this.showToast(`Dihapus dari bag: ${removed.name}`);
    }
  }

  changeQuantity(index, delta) {
    if (this.items[index]) {
      this.items[index].quantity += delta;
      if (this.items[index].quantity <= 0) {
        this.removeItem(index);
        return;
      }
      this.saveCart();
      this.updateUI();
    }
  }

  getSubtotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  getTotalCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  applyPromo() {
    if (!this.promoInput) return;
    const code = this.promoInput.value.trim().toUpperCase();
    if (!code) return;

    if (code === "CALLENE10") {
      this.discount = 0.10;
      this.promoCode = "CALLENE10 (10% OFF)";
      this.showPromoFeedback("Kode promo CALLENE10 berhasil digunakan (-10%)!", "success");
    } else if (code === "ELEGANCE") {
      this.discount = 50000;
      this.promoCode = "ELEGANCE (-Rp 50.000)";
      this.showPromoFeedback("Kode promo ELEGANCE berhasil digunakan (-Rp 50.000)!", "success");
    } else {
      this.showPromoFeedback("Kode promo tidak valid atau telah kedaluwarsa.", "error");
      return;
    }

    this.updateUI();
  }

  showPromoFeedback(msg, type) {
    if (!this.promoFeedback) return;
    this.promoFeedback.textContent = msg;
    this.promoFeedback.className = "cart-promo-feedback " + (type === "success" ? "is-success" : "is-error");
  }

  updateUI() {
    const totalCount = this.getTotalCount();
    const subtotal = this.getSubtotal();

    // Update badges
    this.cartBadges.forEach(badge => {
      badge.textContent = totalCount;
      if (totalCount > 0) {
        badge.classList.remove("is-hidden");
      } else {
        badge.classList.add("is-hidden");
      }
    });

    // Update Shipping threshold bar
    if (this.freeShippingBar && this.freeShippingText) {
      if (subtotal >= FREE_SHIPPING_THRESHOLD) {
        this.freeShippingBar.style.width = "100%";
        this.freeShippingBar.style.backgroundColor = "var(--color-forest)";
        this.freeShippingText.innerHTML = `Selamat! Anda berhak mendapatkan <strong>Gratis Ongkir</strong> ke seluruh Indonesia.`;
      } else {
        const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
        const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
        this.freeShippingBar.style.width = `${progress}%`;
        this.freeShippingBar.style.backgroundColor = "var(--color-burgundy)";
        this.freeShippingText.innerHTML = `Tambah <strong>${formatRupiah(remaining)}</strong> lagi untuk <strong>Gratis Ongkir</strong>.`;
      }
    }

    // Render items list
    if (this.drawerItemsContainer) {
      if (this.items.length === 0) {
        this.drawerItemsContainer.innerHTML = `
          <div class="cart-empty-state">
            <div class="cart-empty-icon">
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
            </div>
            <p class="cart-empty-title">Shopping Bag Anda Kosong</p>
            <p class="cart-empty-desc">Temukan siluet elegan kontemporer untuk melengkapi penampilan hari ini.</p>
            <a href="shop.html" class="btn btn-outline btn-sm cart-empty-btn" onclick="calleneCart.closeDrawer()">
              Jelajahi Koleksi
            </a>
          </div>
        `;
        if (this.checkoutBtn) {
          this.checkoutBtn.disabled = true;
          this.checkoutBtn.classList.add("is-disabled");
        }
      } else {
        if (this.checkoutBtn) {
          this.checkoutBtn.disabled = false;
          this.checkoutBtn.classList.remove("is-disabled");
        }

        let html = "";
        this.items.forEach((item, index) => {
          html += `
            <div class="cart-item-row" data-index="${index}">
              <div class="cart-item-thumb">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
              </div>
              <div class="cart-item-info">
                <div class="cart-item-head">
                  <h4 class="cart-item-title">${item.name}</h4>
                  <button type="button" class="cart-item-remove" aria-label="Hapus produk" title="Hapus">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>
                <div class="cart-item-meta">
                  <span class="meta-tag">Size: ${item.size}</span>
                  <span class="meta-divider">•</span>
                  <span class="meta-tag">${item.color}</span>
                </div>
                <div class="cart-item-footer">
                  <div class="cart-qty-stepper">
                    <button type="button" class="cart-qty-minus" aria-label="Kurangi jumlah">−</button>
                    <span class="cart-qty-value">${item.quantity}</span>
                    <button type="button" class="cart-qty-plus" aria-label="Tambah jumlah">+</button>
                  </div>
                  <div class="cart-item-price">
                    ${formatRupiah(item.price * item.quantity)}
                  </div>
                </div>
              </div>
            </div>
          `;
        });
        this.drawerItemsContainer.innerHTML = html;
      }
    }

    // Calculations
    let discountVal = 0;
    if (this.discount > 0) {
      if (this.discount < 1) {
        discountVal = Math.round(subtotal * this.discount);
      } else {
        discountVal = Math.min(subtotal, this.discount);
      }
    }

    const finalTotal = Math.max(0, subtotal - discountVal);

    if (this.drawerSubtotal) {
      this.drawerSubtotal.textContent = formatRupiah(subtotal);
    }

    if (this.drawerDiscountRow && this.drawerDiscountAmount) {
      if (discountVal > 0) {
        this.drawerDiscountRow.classList.remove("is-hidden");
        this.drawerDiscountAmount.textContent = `- ${formatRupiah(discountVal)}`;
      } else {
        this.drawerDiscountRow.classList.add("is-hidden");
      }
    }

    if (this.drawerTotal) {
      this.drawerTotal.textContent = formatRupiah(finalTotal);
    }

    // Trigger full-page cart sync if on cart.html
    if (typeof window.renderCartPageTable === "function") {
      window.renderCartPageTable();
    }
  }

  showToast(message) {
    let toast = document.getElementById("calleneToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "calleneToast";
      toast.className = "callene-toast";
      document.body.appendChild(toast);
    }
    toast.innerHTML = `
      <div class="toast-content">
        <svg class="toast-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <div class="toast-text">${message}</div>
      </div>
    `;
    toast.classList.add("is-active");

    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      toast.classList.remove("is-active");
    }, 3800);
  }

  processCheckout() {
    if (this.items.length === 0) return;
    this.closeDrawer();
    window.location.href = "cart.html";
  }

  clearCart() {
    this.items = [];
    this.saveCart();
    this.updateUI();
  }
}

// Global cart instance
var calleneCart;

function initGlobalCalleneCart() {
  if (!window.calleneCart) {
    calleneCart = new CalleneCart();
    window.calleneCart = calleneCart;
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initGlobalCalleneCart);
} else {
  initGlobalCalleneCart();
}
