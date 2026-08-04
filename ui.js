/* ============================================
   ClickCam — UI Rendering & Helpers
   ============================================ */

const UI = (() => {

  const toast = (message, type = 'info', duration = 3000) => {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toastEl = document.createElement('div');
    toastEl.className = `toast ${type}`;

    const icons = {
      success: '<i class="fas fa-check-circle"></i>',
      error: '<i class="fas fa-times-circle"></i>',
      info: '<i class="fas fa-info-circle"></i>',
      warning: '<i class="fas fa-exclamation-triangle"></i>'
    };

    toastEl.innerHTML = `
      <span class="toast-icon">${icons[type] || icons.info}</span>
      <span>${message}</span>
    `;
    container.appendChild(toastEl);

    setTimeout(() => {
      toastEl.style.animation = 'slideOut 0.3s ease forwards';
      setTimeout(() => {
        if (toastEl.parentNode) toastEl.remove();
      }, 300);
    }, duration);
  };

  const renderStars = (rating) => {
    if (typeof rating !== 'number') return '';
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return '<i class="fas fa-star"></i>'.repeat(full) +
           (half ? '<i class="fas fa-star-half-alt"></i>' : '') +
           '<i class="far fa-star"></i>'.repeat(empty);
  };

  const formatPrice = (num) => {
    if (typeof num !== 'number') num = 0;
    return '₹' + num.toLocaleString('en-IN');
  };

  const productCardHTML = (product) => {
    if (!product) return '';
    const inWishlist = Storage.isInWishlist(product.id);
    return `
      <article class="product-card animate-fade-in" data-id="${product.id}">
        <div class="product-image">
          ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
          <button class="wishlist-toggle ${inWishlist ? 'active' : ''}" data-wishlist="${product.id}" title="Toggle Wishlist">
            <i class="${inWishlist ? 'fas' : 'far'} fa-heart"></i>
          </button>
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </div>
        <div class="product-info">
          <div class="product-brand">${product.brand}</div>
          <h3 class="product-name">${product.name}</h3>
          <div class="product-rating">
            <span class="stars">${renderStars(product.rating)}</span>
            <span>${product.rating} (${product.reviews})</span>
          </div>
          <div class="product-footer">
            <span class="product-price">${formatPrice(product.price)}</span>
            <button class="add-cart-btn" data-cart="${product.id}">
              <i class="fas fa-cart-plus"></i> Add
            </button>
          </div>
        </div>
      </article>
    `;
  };

  const renderProductGrid = (containerId, products) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (!products || !products.length) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1/-1;">
          <div class="empty-icon"><i class="fas fa-inbox"></i></div>
          <h3>No products found</h3>
          <p>Try adjusting your filters</p>
        </div>
      `;
      return;
    }
    container.innerHTML = products.map(productCardHTML).join('');
  };

  const updateCounters = () => {
    try {
      const cart = Storage.getCart() || [];
      const wishlist = Storage.getWishlist() || [];
      const cartCount = cart.reduce((sum, i) => sum + (i.qty || 0), 0);
      const wishCount = wishlist.length;

      const cartEl = document.getElementById('cartCount');
      const wishEl = document.getElementById('wishlistCount');
      if (cartEl) cartEl.textContent = cartCount;
      if (wishEl) wishEl.textContent = wishCount;
    } catch (e) {
      console.warn('Counter update error:', e);
    }
  };

  const showPage = (pageName) => {
    document.querySelectorAll('.page').forEach(p => {
      p.classList.add('hidden');
      p.classList.remove('animate-fade-in');
    });

    const target = document.getElementById(`page-${pageName}`);
    if (target) {
      target.classList.remove('hidden');
      target.classList.add('animate-fade-in');
    } else {
      const home = document.getElementById('page-home');
      if (home) {
        home.classList.remove('hidden');
        home.classList.add('animate-fade-in');
      }
    }

    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.page === pageName);
    });

    const navLinks = document.getElementById('navLinks');
    if (navLinks) navLinks.classList.remove('open');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.querySelector('.theme-icon');
    if (icon) {
      icon.className = `fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'} theme-icon`;
    }
    Storage.setTheme(theme);
  };

  const toggleTheme = () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  };

  return {
    toast,
    renderStars,
    productCardHTML,
    renderProductGrid,
    updateCounters,
    showPage,
    applyTheme,
    toggleTheme,
    formatPrice
  };
})();

window.UI = UI;