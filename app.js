/* ============================================
   ClickCam — Main Application Logic
   ============================================ */

const App = (() => {

  const state = {
    filters: {
      types: [],
      brands: [],
      maxPrice: 350000,
      sort: 'featured',
      search: ''
    },
    recommender: {
      intent: null,
      priority: null,
      budget: 100000
    },
    pendingCheckout: false
  };

  const init = () => {
    try {
      UI.applyTheme(Storage.getTheme());
      renderFeatured();
      renderFilters();
      renderProducts();
      UI.updateCounters();
      renderAuth();

      bindNavigation();
      bindThemeToggle();
      bindMobileMenu();
      bindSearch();
      bindFilters();
      bindGlobalClicks();
      bindRecommender();
      bindAuthForms();

      console.log('📷 ClickCam initialized successfully');
    } catch (e) {
      console.error('Initialization error:', e);
    }
  };

  const bindNavigation = () => {
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-page]');
      if (!target) return;

      e.preventDefault();
      e.stopPropagation();
      const page = target.dataset.page;
      if (!page) return;

      UI.showPage(page);

      if (page === 'cart') renderCart();
      if (page === 'wishlist') renderWishlist();
      if (page === 'auth') renderAuth();
    });
  };

  const bindThemeToggle = () => {
    const btn = document.getElementById('themeToggle');
    if (btn) btn.addEventListener('click', UI.toggleTheme);
  };

  const bindMobileMenu = () => {
    const btn = document.getElementById('mobileToggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const navLinks = document.getElementById('navLinks');
        if (navLinks) navLinks.classList.toggle('open');
      });
    }
  };

  const bindSearch = () => {
    const input = document.getElementById('globalSearch');
    if (!input) return;

    let debounce;
    input.addEventListener('input', (e) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        state.filters.search = e.target.value.trim().toLowerCase();

        const productsPage = document.getElementById('page-products');
        if (state.filters.search && productsPage && productsPage.classList.contains('hidden')) {
          UI.showPage('products');
        }
        renderProducts();
      }, 200);
    });
  };

  const renderFeatured = () => {
    const featured = PRODUCTS.filter(p => p.badge).slice(0, 8);
    UI.renderProductGrid('featuredGrid', featured);
  };

  const renderFilters = () => {
    const types = [...new Set(PRODUCTS.map(p => p.type))];
    const brands = [...new Set(PRODUCTS.map(p => p.brand))];

    const typeEl = document.getElementById('typeFilter');
    const brandEl = document.getElementById('brandFilter');

    if (typeEl) {
      typeEl.innerHTML = types.map(t => `<button type="button" class="chip" data-type="${t}">${t}</button>`).join('');
    }
    if (brandEl) {
      brandEl.innerHTML = brands.map(b => `<button type="button" class="chip" data-brand="${b}">${b}</button>`).join('');
    }
  };

  const bindFilters = () => {
    const typeEl = document.getElementById('typeFilter');
    if (typeEl) {
      typeEl.addEventListener('click', (e) => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        chip.classList.toggle('active');
        state.filters.types = [...typeEl.querySelectorAll('.chip.active')].map(c => c.dataset.type);
        renderProducts();
      });
    }

    const brandEl = document.getElementById('brandFilter');
    if (brandEl) {
      brandEl.addEventListener('click', (e) => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        chip.classList.toggle('active');
        state.filters.brands = [...brandEl.querySelectorAll('.chip.active')].map(c => c.dataset.brand);
        renderProducts();
      });
    }

    const slider = document.getElementById('priceSlider');
    const label = document.getElementById('priceLabel');
    if (slider && label) {
      slider.addEventListener('input', (e) => {
        state.filters.maxPrice = +e.target.value;
        label.textContent = UI.formatPrice(+e.target.value);
        renderProducts();
      });
    }

    const sortEl = document.getElementById('sortSelect');
    if (sortEl) {
      sortEl.addEventListener('change', (e) => {
        state.filters.sort = e.target.value;
        renderProducts();
      });
    }

    const resetBtn = document.getElementById('resetFilters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.filters = { types: [], brands: [], maxPrice: 350000, sort: 'featured', search: '' };

        const typeEl = document.getElementById('typeFilter');
        const brandEl = document.getElementById('brandFilter');
        const slider = document.getElementById('priceSlider');
        const label = document.getElementById('priceLabel');
        const sortEl = document.getElementById('sortSelect');
        const searchEl = document.getElementById('globalSearch');

        if (typeEl) typeEl.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        if (brandEl) brandEl.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
        if (slider) slider.value = 350000;
        if (label) label.textContent = UI.formatPrice(350000);
        if (sortEl) sortEl.value = 'featured';
        if (searchEl) searchEl.value = '';

        renderProducts();
        UI.toast('Filters reset', 'info');
      });
    }
  };

  const renderProducts = () => {
    let filtered = [...PRODUCTS];

    if (state.filters.types.length) {
      filtered = filtered.filter(p => state.filters.types.includes(p.type));
    }
    if (state.filters.brands.length) {
      filtered = filtered.filter(p => state.filters.brands.includes(p.brand));
    }
    filtered = filtered.filter(p => p.price <= state.filters.maxPrice);
    if (state.filters.search) {
      const q = state.filters.search;
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q)
      );
    }

    switch (state.filters.sort) {
      case 'price-asc': filtered.sort((a, b) => a.price - b.price); break;
      case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
      case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
      case 'name': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
    }

    UI.renderProductGrid('productsGrid', filtered);
    const countEl = document.getElementById('productCount');
    if (countEl) {
      countEl.textContent = `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
    }
  };

  const bindGlobalClicks = () => {
    document.addEventListener('click', (e) => {

      const cartBtn = e.target.closest('[data-cart]');
      if (cartBtn) {
        e.preventDefault();
        e.stopPropagation();
        const id = cartBtn.dataset.cart;
        if (!id) return;
        Storage.addToCart(id);
        UI.updateCounters();
        const product = PRODUCTS.find(p => p.id === id);
        if (product) UI.toast(`Added "${product.name}" to cart`, 'success');
        return;
      }

      const wishBtn = e.target.closest('[data-wishlist]');
      if (wishBtn) {
        e.preventDefault();
        e.stopPropagation();
        const id = wishBtn.dataset.wishlist;
        if (!id) return;

        const { added } = Storage.toggleWishlist(id);
        UI.updateCounters();
        UI.toast(added ? `Added to wishlist ❤️` : `Removed from wishlist`, added ? 'success' : 'info');

        document.querySelectorAll(`[data-wishlist="${id}"]`).forEach(btn => {
          btn.classList.toggle('active', added);
          if (btn.classList.contains('wishlist-toggle')) {
            btn.innerHTML = added ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>';
          } else if (btn.classList.contains('btn')) {
            btn.innerHTML = added ? '<i class="fas fa-heart"></i> In Wishlist' : '<i class="far fa-heart"></i> Add to Wishlist';
          }
        });
        return;
      }

      const qtyInc = e.target.closest('[data-qty-inc]');
      if (qtyInc) {
        const id = qtyInc.dataset.qtyInc;
        const item = Storage.getCart().find(i => i.id === id);
        if (item) {
          Storage.updateCartQty(id, item.qty + 1);
          UI.updateCounters();
          renderCart();
        }
        return;
      }

      const qtyDec = e.target.closest('[data-qty-dec]');
      if (qtyDec) {
        const id = qtyDec.dataset.qtyDec;
        const item = Storage.getCart().find(i => i.id === id);
        if (item && item.qty > 1) {
          Storage.updateCartQty(id, item.qty - 1);
          UI.updateCounters();
          renderCart();
        }
        return;
      }

      const removeBtn = e.target.closest('[data-remove]');
      if (removeBtn) {
        const id = removeBtn.dataset.remove;
        Storage.removeFromCart(id);
        UI.updateCounters();
        renderCart();
        UI.toast('Item removed', 'info');
        return;
      }

      if (e.target.id === 'switchToSignup' || e.target.closest('#switchToSignup')) {
        renderAuth('signup');
        return;
      }
      if (e.target.id === 'switchToLogin' || e.target.closest('#switchToLogin')) {
        renderAuth('login');
        return;
      }
      if (e.target.id === 'logoutBtn') {
        Storage.clearUser();
        UI.toast('Logged out successfully', 'info');
        renderAuth();
        return;
      }

      if (e.target.id === 'checkoutBtn') {
        handleCheckout();
        return;
      }

      const card = e.target.closest('.product-card');
      if (card && card.dataset.id) {
        renderProductDetail(card.dataset.id);
        UI.showPage('detail');
      }
    });
  };

  const renderProductDetail = (id) => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;

    const container = document.getElementById('productDetail');
    if (!container) return;

    const specsHTML = Object.entries(p.specs || {}).map(([k, v]) =>
      `<div class="spec-row"><span>${k}</span><span>${v}</span></div>`
    ).join('');

    const inWishlist = Storage.isInWishlist(p.id);

    container.innerHTML = `
      <div class="detail-grid">
        <div class="detail-image"><img src="${p.image}" alt="${p.name}" /></div>
        <div>
          <div class="detail-brand">${p.brand} • ${p.type}</div>
          <h1 class="detail-title">${p.name}</h1>
          <div class="product-rating">
            <span class="stars">${UI.renderStars(p.rating)}</span>
            <span>${p.rating} (${p.reviews} reviews)</span>
          </div>
          <div class="detail-price">${UI.formatPrice(p.price)}</div>
          <p class="detail-description">${p.description}</p>
          <div class="detail-actions">
            <button class="btn btn-primary" data-cart="${p.id}"><i class="fas fa-cart-plus"></i> Add to Cart</button>
            <button class="btn btn-outline" data-wishlist="${p.id}">
              ${inWishlist ? '<i class="fas fa-heart"></i> In Wishlist' : '<i class="far fa-heart"></i> Add to Wishlist'}
            </button>
          </div>
          <div class="specs-list">
            <h3><i class="fas fa-list-check"></i> Specifications</h3>
            ${specsHTML}
          </div>
        </div>
      </div>
    `;
  };

  const viewProduct = (id) => {
    renderProductDetail(id);
    UI.showPage('detail');
  };

  const bindRecommender = () => {
    const form = document.getElementById('recommenderForm');
    if (!form) return;

    document.querySelectorAll('.option-grid').forEach(grid => {
      grid.addEventListener('click', (e) => {
        const btn = e.target.closest('.option-btn');
        if (!btn) return;
        const field = grid.dataset.field;
        if (!field) return;
        grid.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        state.recommender[field] = btn.dataset.value;
      });
    });

    const budgetSlider = document.getElementById('budgetSlider');
    const budgetLabel = document.getElementById('budgetLabel');
    if (budgetSlider && budgetLabel) {
      budgetSlider.addEventListener('input', (e) => {
        state.recommender.budget = +e.target.value;
        budgetLabel.textContent = UI.formatPrice(+e.target.value);
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!state.recommender.intent || !state.recommender.priority) {
        UI.toast('Please select both intent and priority', 'warning');
        return;
      }
      runRecommendation();
    });
  };

  const runRecommendation = () => {
    const { intent, priority, budget } = state.recommender;

    const scored = PRODUCTS.map(p => {
      let score = 0;
      const reasons = [];

      if (p.tags && p.tags.includes(intent)) {
        score += 40;
        reasons.push(`Perfect for ${intent}`);
      } else {
        const related = {
          vlogging: ['video', 'portability'],
          cinema: ['video', 'low-light', 'image-quality'],
          sports: ['autofocus', 'durability', 'video'],
          travel: ['portability', 'durability'],
          portrait: ['image-quality', 'low-light'],
          wildlife: ['autofocus', 'image-quality', 'durability']
        };
        const rel = related[intent] || [];
        const overlap = rel.filter(r => p.tags && p.tags.includes(r)).length;
        score += overlap * 10;
        if (overlap) reasons.push(`Well-suited for ${intent}`);
      }

      if (p.tags && p.tags.includes(priority)) {
        score += 30;
        reasons.push(`Excels in ${priority.replace('-', ' ')}`);
      }

      if (p.price <= budget) {
        const ratio = p.price / budget;
        if (ratio >= 0.6 && ratio <= 1.0) {
          score += 20;
          reasons.push('Great value within budget');
        } else if (ratio < 0.6) {
          score += 12;
          reasons.push('Comfortably under budget');
        } else {
          score += 5;
        }
      } else {
        const over = (p.price - budget) / budget;
        score -= over * 30;
      }

      score += (p.rating / 5) * 10;

      return {
        product: p,
        score: Math.max(0, Math.min(100, Math.round(score))),
        reasons
      };
    });

    scored.sort((a, b) => b.score - a.score);
    const top3 = scored.slice(0, 3);

    renderRecommendationResults(top3);
  };

  const renderRecommendationResults = (results) => {
    const container = document.getElementById('recommenderResults');
    if (!container) return;

    if (!results || !results.length) {
      container.innerHTML = `<div class="empty-state"><h3>No matches found</h3></div>`;
      return;
    }

    container.innerHTML = `
      <h3 style="margin-bottom: 16px;"><i class="fas fa-trophy"></i> Your Top Matches</h3>
      ${results.map((r, idx) => `
        <div class="match-card ${idx === 0 ? 'top-pick' : ''}">
          <div class="match-rank">#${idx + 1}</div>
          <div class="match-header">
            <div class="match-emoji"><img src="${r.product.image}" alt="${r.product.name}" /></div>
            <div class="match-info">
              <div class="match-brand">${r.product.brand}</div>
              <h3>${r.product.name}</h3>
              <div class="product-rating">
                <span class="stars">${UI.renderStars(r.product.rating)}</span>
                <span>${r.product.rating}</span>
                <span style="margin-left:8px; font-weight:700; color: var(--accent-1);">${UI.formatPrice(r.product.price)}</span>
              </div>
            </div>
          </div>
          <div class="match-score">
            <span style="font-weight:600; font-size:0.85rem;">Match Score</span>
            <div class="score-bar"><div class="score-fill" style="width: ${r.score}%"></div></div>
            <span style="font-weight:700;">${r.score}%</span>
          </div>
          <div class="match-reason">💡 ${r.reasons.join(' • ') || 'Solid all-rounder'}</div>
          <div class="match-actions">
            <button class="btn btn-primary btn-sm" data-cart="${r.product.id}"><i class="fas fa-cart-plus"></i> Add to Cart</button>
            <button class="btn btn-outline btn-sm view-detail-btn" data-view="${r.product.id}"><i class="fas fa-eye"></i> Details</button>
          </div>
        </div>
      `).join('')}
    `;

    container.querySelectorAll('.view-detail-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.view;
        if (id) viewProduct(id);
      });
    });

    UI.toast('AI found your perfect matches!', 'success');
  };

  const renderCart = () => {
    const container = document.getElementById('cartContent');
    if (!container) return;

    const cart = Storage.getCart() || [];

    if (!cart.length) {
      container.innerHTML = `
        <div class="empty-state" style="grid-column: 1/-1;">
          <div class="empty-icon"><i class="fas fa-cart-shopping"></i></div>
          <h3>Your cart is empty</h3>
          <p>Add some amazing gear to get started!</p>
          <button class="btn btn-primary" data-page="products" style="margin-top:16px;">Browse Products</button>
        </div>
      `;
      return;
    }

    const items = cart.map(ci => {
      const p = PRODUCTS.find(x => x.id === ci.id);
      return p ? { ...p, qty: ci.qty } : null;
    }).filter(Boolean);

    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const tax = subtotal * 0.18; // 18% GST (India)
    const shipping = subtotal > 15000 ? 0 : 499;
    const total = subtotal + tax + shipping;

    container.innerHTML = `
      <div class="cart-items">
        ${items.map(i => `
          <div class="cart-item" data-id="${i.id}">
            <div class="cart-item-img"><img src="${i.image}" alt="${i.name}" /></div>
            <div class="cart-item-info">
              <div class="brand">${i.brand}</div>
              <h4>${i.name}</h4>
              <div class="price">${UI.formatPrice(i.price)}</div>
              <div class="qty-control">
                <button class="qty-btn" data-qty-dec="${i.id}">−</button>
                <span class="qty-value">${i.qty}</span>
                <button class="qty-btn" data-qty-inc="${i.id}">+</button>
              </div>
              <button class="remove-btn" data-remove="${i.id}"><i class="fas fa-trash"></i> Remove</button>
            </div>
            <div style="text-align:right; font-weight:800; font-size:1.2rem; color: var(--accent-1);">
              ${UI.formatPrice(i.price * i.qty)}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="cart-summary">
        <h3><i class="fas fa-receipt"></i> Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>${UI.formatPrice(subtotal)}</span></div>
        <div class="summary-row"><span>GST (18%)</span><span>${UI.formatPrice(tax)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : UI.formatPrice(shipping)}</span></div>
        <div class="summary-row total"><span>Total</span><span>${UI.formatPrice(total)}</span></div>
        <button class="btn btn-primary btn-block" id="checkoutBtn" style="margin-top:20px;"><i class="fas fa-lock"></i> Proceed to Checkout</button>
      </div>
    `;
  };

  const handleCheckout = () => {
    const user = Storage.getUser();
    if (!user) {
      state.pendingCheckout = true;
      UI.toast('Please log in to checkout', 'warning');
      UI.showPage('auth');
      return;
    }
    Storage.clearCart();
    UI.updateCounters();
    UI.toast('🎉 Order placed successfully! Thank you.', 'success', 4000);
    renderCart();
  };

  const renderWishlist = () => {
    const ids = Storage.getWishlist() || [];
    const items = ids.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
    const grid = document.getElementById('wishlistGrid');
    if (!grid) return;

    if (!items.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1/-1;">
          <div class="empty-icon"><i class="fas fa-heart"></i></div>
          <h3>Your wishlist is empty</h3>
          <p>Save cameras you love for later!</p>
          <button class="btn btn-primary" data-page="products" style="margin-top:16px;">Explore Products</button>
        </div>
      `;
      return;
    }
    UI.renderProductGrid('wishlistGrid', items);
  };

  const bindAuthForms = () => {
    document.addEventListener('submit', (e) => {
      const form = e.target;

      if (form.id === 'loginForm') {
        e.preventDefault();
        const email = form.email ? form.email.value.trim() : '';
        const password = form.password ? form.password.value : '';
        if (!email || !password) {
          UI.toast('Please fill all fields', 'warning');
          return;
        }
        const user = { name: email.split('@')[0], email, joined: new Date().toISOString() };
        Storage.setUser(user);
        UI.toast(`Welcome back, ${user.name}! 👋`, 'success');
        renderAuth();

        if (state.pendingCheckout) {
          state.pendingCheckout = false;
          setTimeout(() => UI.showPage('cart'), 500);
        }
      }

      if (form.id === 'signupForm') {
        e.preventDefault();
        const name = form.name ? form.name.value.trim() : '';
        const email = form.email ? form.email.value.trim() : '';
        const password = form.password ? form.password.value : '';
        if (!name || !email || !password) {
          UI.toast('Please fill all fields', 'warning');
          return;
        }
        const user = { name, email, joined: new Date().toISOString() };
        Storage.setUser(user);
        UI.toast(`Welcome to ClickCam, ${name}! 🎉`, 'success');
        renderAuth();

        if (state.pendingCheckout) {
          state.pendingCheckout = false;
          setTimeout(() => UI.showPage('cart'), 500);
        }
      }
    });
  };

  const renderAuth = (mode = 'login') => {
    const container = document.getElementById('authContainer');
    if (!container) return;

    const user = Storage.getUser();

    if (user) {
      const initial = (user.name || 'U').charAt(0).toUpperCase();
      const joinedDate = user.joined ? new Date(user.joined).toLocaleDateString('en-IN') : 'N/A';
      container.innerHTML = `
        <div class="user-profile">
          <div class="user-avatar">${initial}</div>
          <h2>Hello, ${user.name}!</h2>
          <p class="subtitle">${user.email}</p>
          <p style="color: var(--text-muted); font-size:0.85rem; margin-bottom:24px;">
            Member since ${joinedDate}
          </p>
          <button class="btn btn-outline btn-block" id="logoutBtn"><i class="fas fa-right-from-bracket"></i> Log Out</button>
        </div>
      `;
      return;
    }

    if (mode === 'signup') {
      container.innerHTML = `
        <h2>Create Account</h2>
        <p class="subtitle">Join the ClickCam community</p>
        <form class="auth-form" id="signupForm">
          <div class="form-input">
            <label>Full Name</label>
            <input type="text" name="name" required placeholder="Jane Doe" />
          </div>
          <div class="form-input">
            <label>Email</label>
            <input type="email" name="email" required placeholder="jane@example.com" />
          </div>
          <div class="form-input">
            <label>Password</label>
            <input type="password" name="password" required placeholder="••••••••" />
          </div>
          <button type="submit" class="btn btn-primary btn-block"><i class="fas fa-user-plus"></i> Sign Up</button>
        </form>
        <div class="auth-switch">
          Already have an account? <a id="switchToLogin">Log in</a>
        </div>
      `;
    } else {
      container.innerHTML = `
        <h2>Welcome Back</h2>
        <p class="subtitle">Log in to your ClickCam account</p>
        <form class="auth-form" id="loginForm">
          <div class="form-input">
            <label>Email</label>
            <input type="email" name="email" required placeholder="you@example.com" />
          </div>
          <div class="form-input">
            <label>Password</label>
            <input type="password" name="password" required placeholder="••••••••" />
          </div>
          <button type="submit" class="btn btn-primary btn-block"><i class="fas fa-right-to-bracket"></i> Log In</button>
        </form>
        <div class="auth-switch">
          New to ClickCam? <a id="switchToSignup">Create account</a>
        </div>
      `;
    }
  };

  return { init, viewProduct };
})();

document.addEventListener('DOMContentLoaded', App.init);