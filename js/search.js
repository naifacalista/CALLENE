/**
 * CALLISTÉ — Search Overlay & Instant Discovery
 */

class CalleneSearch {
  constructor() {
    this.modal = document.getElementById("searchModal");
    this.input = document.getElementById("searchInput");
    this.resultsContainer = document.getElementById("searchResultsContainer");
    this.clearBtn = document.getElementById("searchClearBtn");
    this.closeBtn = document.getElementById("searchCloseBtn");
    this.triggers = document.querySelectorAll("[data-action='open-search']");
    this.tagButtons = document.querySelectorAll(".search-quick-tag");

    this.bindEvents();
  }

  bindEvents() {
    this.triggers.forEach(trigger => {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        this.open();
      });
    });

    if (this.closeBtn) {
      this.closeBtn.addEventListener("click", () => this.close());
    }

    if (this.modal) {
      this.modal.addEventListener("click", (e) => {
        if (e.target === this.modal) {
          this.close();
        }
      });
    }

    if (this.clearBtn) {
      this.clearBtn.addEventListener("click", () => {
        if (this.input) {
          this.input.value = "";
          this.input.focus();
          this.renderResults("");
        }
      });
    }

    if (this.input) {
      this.input.addEventListener("input", (e) => {
        const query = e.target.value.trim();
        this.renderResults(query);
      });
    }

    this.tagButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const query = btn.dataset.query || btn.textContent.trim();
        if (this.input) {
          this.input.value = query;
          this.renderResults(query);
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.isOpen()) {
        this.close();
      }
    });
  }

  isOpen() {
    return this.modal && this.modal.classList.contains("is-open");
  }

  open() {
    if (this.modal) {
      this.modal.classList.add("is-open");
      document.body.style.overflow = "hidden";
      setTimeout(() => {
        if (this.input) this.input.focus();
      }, 150);
      this.renderResults(this.input ? this.input.value.trim() : "");
    }
  }

  close() {
    if (this.modal) {
      this.modal.classList.remove("is-open");
      document.body.style.overflow = "";
    }
  }

  renderResults(query) {
    if (!this.resultsContainer) return;

    if (!query) {
      const featured = CALLENE_PRODUCTS.slice(0, 4);
      let html = `
        <div class="search-section-title">Koleksi Pilihan Hari Ini</div>
        <div class="search-grid">
      `;
      featured.forEach(item => {
        html += this.buildItemCard(item);
      });
      html += `</div>`;
      this.resultsContainer.innerHTML = html;
      return;
    }

    const q = query.toLowerCase();
    const matches = CALLENE_PRODUCTS.filter(p => {
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.colors.some(c => c.name.toLowerCase().includes(q))
      );
    });

    if (matches.length === 0) {
      this.resultsContainer.innerHTML = `
        <div class="search-empty-state">
          <p class="search-empty-title">Tidak ada hasil untuk "<em>${query}</em>"</p>
          <p class="search-empty-hint">Coba kata kunci lain seperti <strong>Linen</strong>, <strong>Blazer</strong>, <strong>Trousers</strong>, atau <strong>Dress</strong>.</p>
        </div>
      `;
      return;
    }

    let html = `
      <div class="search-section-title">Ditemukan ${matches.length} hasil untuk "<em>${query}</em>"</div>
      <div class="search-grid">
    `;
    matches.forEach(item => {
      html += this.buildItemCard(item);
    });
    html += `</div>`;
    this.resultsContainer.innerHTML = html;
  }

  buildItemCard(item) {
    return `
      <div class="search-item-card">
        <a href="product.html?id=${item.id}" class="search-item-thumb">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </a>
        <div class="search-item-details">
          <span class="search-item-cat">${item.categoryLabel}</span>
          <a href="product.html?id=${item.id}" class="search-item-name">${item.name}</a>
          <span class="search-item-price">${formatRupiah(item.price)}</span>
          <button type="button" class="btn btn-outline btn-xs" onclick="window.calleneQuickView && window.calleneQuickView.open('${item.id}')">
            Quick View
          </button>
        </div>
      </div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.calleneSearch = new CalleneSearch();
});
