/* ============================================
   ClickCam — LocalStorage Persistence Layer
   ============================================ */

const Storage = (() => {
  const KEYS = {
    CART: 'clickcam_cart',
    WISHLIST: 'clickcam_wishlist',
    USER: 'clickcam_user',
    THEME: 'clickcam_theme',
    PREFERENCES: 'clickcam_prefs'
  };

  const safeGet = (key, fallback) => {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : fallback;
    } catch (e) {
      console.warn('Storage read error:', e);
      return fallback;
    }
  };

  const safeSet = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('Storage write error:', e);
      return false;
    }
  };

  const getCart = () => safeGet(KEYS.CART, []);
  const setCart = (cart) => safeSet(KEYS.CART, cart);

  const addToCart = (productId, qty = 1) => {
    const cart = getCart();
    const existing = cart.find(i => i.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: productId, qty });
    }
    setCart(cart);
    return cart;
  };

  const updateCartQty = (productId, qty) => {
    const cart = getCart().map(i => i.id === productId ? { ...i, qty } : i).filter(i => i.qty > 0);
    setCart(cart);
    return cart;
  };

  const removeFromCart = (productId) => {
    const cart = getCart().filter(i => i.id !== productId);
    setCart(cart);
    return cart;
  };

  const clearCart = () => { setCart([]); return []; };

  const getWishlist = () => safeGet(KEYS.WISHLIST, []);
  const setWishlist = (list) => safeSet(KEYS.WISHLIST, list);

  const toggleWishlist = (productId) => {
    let list = getWishlist();
    if (list.includes(productId)) {
      list = list.filter(id => id !== productId);
    } else {
      list.push(productId);
    }
    setWishlist(list);
    return { list, added: list.includes(productId) };
  };

  const isInWishlist = (productId) => getWishlist().includes(productId);

  const getUser = () => safeGet(KEYS.USER, null);
  const setUser = (user) => safeSet(KEYS.USER, user);
  const clearUser = () => { localStorage.removeItem(KEYS.USER); };

  const getTheme = () => localStorage.getItem(KEYS.THEME) || 'light';
  const setTheme = (theme) => localStorage.setItem(KEYS.THEME, theme);

  const getPrefs = () => safeGet(KEYS.PREFERENCES, {});
  const setPrefs = (prefs) => safeSet(KEYS.PREFERENCES, prefs);

  return {
    getCart, setCart, addToCart, updateCartQty, removeFromCart, clearCart,
    getWishlist, setWishlist, toggleWishlist, isInWishlist,
    getUser, setUser, clearUser,
    getTheme, setTheme,
    getPrefs, setPrefs
  };
})();

window.Storage = Storage;