// Wishlist page logic: render items from localStorage and handle actions
(function () {
  const WISHLIST_KEY = 'elanzo_wishlist';
  const CART_KEY = 'elanzo_cart';

  function readJSON(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function getWishlist() {
    return readJSON(WISHLIST_KEY, []);
  }

  function setWishlist(items) {
    writeJSON(WISHLIST_KEY, items || []);
    // Broadcast update for any listeners (e.g., icons on other pages)
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
      try {
        window.dispatchEvent(new CustomEvent('wishlist:updated'));
      } catch (_) {}
    }
  }

  function removeFromWishlist(id) {
    const items = getWishlist().filter((p) => p.id !== id);
    setWishlist(items);
  }

  function addToCartFromWishlist(item) {
    // If a global addToCart(product) exists, prefer using it for consistency
    if (typeof window !== 'undefined' && typeof window.addToCart === 'function') {
      try {
        window.addToCart({
          id: item.id,
          title: item.title,
          price: item.price || 0,
          image: item.image,
        });
        return;
      } catch (_) {
        // fallback to local implementation
      }
    }

    const cart = readJSON(CART_KEY, []);
    const idx = cart.findIndex((c) => c.id === item.id);
    if (idx > -1) {
      cart[idx].quantity = (cart[idx].quantity || 1) + 1;
    } else {
      cart.push({
        id: item.id,
        title: item.title,
        price: item.price || 0,
        image: item.image,
        quantity: 1,
      });
    }
    writeJSON(CART_KEY, cart);

    // Optional: notify others
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
      try {
        window.dispatchEvent(new CustomEvent('cart:updated', { detail: { id: item.id } }));
      } catch (_) {}
    }
  }

  function emptyStateHTML() {
    return (
      '<div class="text-center py-16">\n' +
      '  <i class="fas fa-heart text-gray-300 text-5xl mb-4"></i>\n' +
      '  <p class="text-gray-600 mb-4">Your wishlist is empty</p>\n' +
      '  <a href="products.html" class="inline-block bg-primary text-white px-5 py-2 rounded hover:bg-green-800 transition">Continue Shopping</a>\n' +
      '</div>'
    );
  }

  function itemCardHTML(item) {
    const price = item.price != null ? item.price : null;
    return (
      '<div class="bg-card dark:bg-darkcard p-5 rounded-lg shadow hover:shadow-xl transition flex flex-col">\n' +
      `  <img src="${item.image}" alt="${item.title}" class="rounded mb-4 w-full h-48 object-cover">\n` +
      `  <h2 class="text-lg font-semibold mb-1 line-clamp-2">${item.title}</h2>\n` +
      (price !== null
        ? `  <div class="text-green-700 dark:text-green-400 font-bold mb-3">৳${price}</div>\n`
        : '  <div class="text-gray-500 mb-3">Price will be shown on details</div>\n') +
      '  <div class="mt-auto flex items-center justify-between gap-2">\n' +
      `    <a href="product-details.html?id=${encodeURIComponent(item.id)}" class="px-3 py-2 rounded border border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">Details</a>\n` +
      '    <button class="add-to-cart px-3 py-2 rounded bg-primary text-white hover:bg-green-800" data-id="' +
      item.id +
      '">Add to Cart</button>\n' +
      '    <button class="remove-wishlist px-3 py-2 rounded border border-red-300 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20" data-id="' +
      item.id +
      '"><i class="fas fa-trash"></i></button>\n' +
      '  </div>\n' +
      '</div>'
    );
  }

  function renderWishlist() {
    const container = document.getElementById('wishlist-items');
    if (!container) return;

    const items = getWishlist();
    if (!items.length) {
      container.className = 'grid gap-8 md:grid-cols-1';
      container.innerHTML = emptyStateHTML();
      return;
    }

    container.className = 'grid gap-8 md:grid-cols-2 lg:grid-cols-3';
    container.innerHTML = items.map(itemCardHTML).join('');

    // Wire up buttons
    container.querySelectorAll('button.remove-wishlist').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const id = (e.currentTarget && e.currentTarget.getAttribute('data-id')) || null;
        if (!id) return;
        removeFromWishlist(isNaN(+id) ? id : +id);
        renderWishlist();
      });
    });

    container.querySelectorAll('button.add-to-cart').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const idAttr = (e.currentTarget && e.currentTarget.getAttribute('data-id')) || null;
        if (!idAttr) return;
        const id = isNaN(+idAttr) ? idAttr : +idAttr;
        const item = getWishlist().find((p) => p.id === id);
        if (!item) return;
        addToCartFromWishlist(item);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderWishlist();
  });

  // Re-render when wishlist changes elsewhere
  window.addEventListener('wishlist:updated', () => {
    renderWishlist();
  });
})();
