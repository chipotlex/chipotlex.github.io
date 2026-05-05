/**
 * cart.js — Panier d'achat
 * Gestion complète : ajout, suppression, quantités, total dynamique, localStorage
 * Prêt pour intégration Stripe
 */

const Cart = (() => {

  // ============================================
  // STORAGE
  // ============================================
  const STORAGE_KEY = 'elise_moreau_cart';

  function load() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function save(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn('localStorage indisponible :', e);
    }
  }

  // ============================================
  // STATE
  // ============================================
  let items = load(); // [{ id, title, price, priceRaw, img, tech, dims, qty }]
  let isOpen = false;

  // ============================================
  // HELPERS
  // ============================================

  /** Convertit "3 800 €" → 3800 (Number) */
  function parsePrice(priceStr) {
    return parseFloat(priceStr.replace(/\s/g, '').replace('€', '').replace(',', '.')) || 0;
  }

  /** Formate 3800 → "3 800,00 €" */
  function formatPrice(amount) {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
    }).format(amount);
  }

  function getTotal() {
    return items.reduce((sum, item) => sum + item.priceRaw * item.qty, 0);
  }

  function getTotalItems() {
    return items.reduce((sum, item) => sum + item.qty, 0);
  }

  // ============================================
  // MUTATIONS
  // ============================================

  function add(artwork) {
    const existing = items.find(i => i.id === artwork.id);
    if (existing) {
      existing.qty++;
    } else {
      items.push({
        id:       artwork.id,
        title:    artwork.title,
        tech:     artwork.tech,
        dims:     artwork.dims,
        img:      artwork.img,
        price:    artwork.price,          // chaîne affichée "3 800 €"
        priceRaw: parsePrice(artwork.price), // nombre brut 3800
        qty:      1,
      });
    }
    save(items);
    updateBadge();
    render();
    open();
    showToast(`"${artwork.title}" ajouté au panier`);
  }

  function remove(id) {
    items = items.filter(i => i.id !== id);
    save(items);
    updateBadge();
    render();
  }

  function changeQty(id, delta) {
    const item = items.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      remove(id);
    } else {
      save(items);
      render();
    }
    updateBadge();
  }

  function clear() {
    if (!items.length) return;
    if (!confirm('Vider entièrement le panier ?')) return;
    items = [];
    save(items);
    updateBadge();
    render();
  }

  // ============================================
  // BADGE HEADER
  // ============================================
  function updateBadge() {
    const badge = document.getElementById('cartCount');
    if (!badge) return;
    const total = getTotalItems();
    badge.textContent = total;
    badge.style.display = total === 0 ? 'none' : 'flex';
  }

  // ============================================
  // DRAWER OPEN / CLOSE
  // ============================================
  function open() {
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('cartBackdrop').classList.add('open');
    document.body.style.overflow = 'hidden';
    isOpen = true;
  }

  function close() {
    document.getElementById('cartDrawer').classList.remove('open');
    document.getElementById('cartBackdrop').classList.remove('open');
    document.body.style.overflow = '';
    isOpen = false;
  }

  function toggle() {
    isOpen ? close() : open();
  }

  // ============================================
  // RENDER
  // ============================================
  function render() {
    const body  = document.getElementById('cartBody');
    const empty = document.getElementById('cartEmpty');
    const foot  = document.getElementById('cartFooter');
    const totalEl = document.getElementById('cartTotal');

    if (!body) return;

    body.innerHTML = '';

    if (items.length === 0) {
      empty.style.display = 'flex';
      foot.style.display  = 'none';
      return;
    }

    empty.style.display = 'none';
    foot.style.display  = 'flex';

    items.forEach(item => {
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <div class="cart-item-img">
          <img src="${item.img}" alt="${item.title}">
        </div>
        <div class="cart-item-info">
          <p class="cart-item-title">${item.title}</p>
          <p class="cart-item-meta">${item.tech} · ${item.dims}</p>
          <p class="cart-item-price">${formatPrice(item.priceRaw)}</p>
          <div class="cart-qty">
            <button class="cart-qty-btn" data-id="${item.id}" data-delta="-1" aria-label="Diminuer la quantité">−</button>
            <span class="cart-qty-num">${item.qty}</span>
            <button class="cart-qty-btn" data-id="${item.id}" data-delta="1" aria-label="Augmenter la quantité">+</button>
          </div>
        </div>
        <div class="cart-item-side">
          <p class="cart-item-subtotal">${formatPrice(item.priceRaw * item.qty)}</p>
          <button class="cart-remove" data-id="${item.id}" aria-label="Supprimer ${item.title}">✕</button>
        </div>
      `;
      body.appendChild(row);
    });

    // Total
    totalEl.textContent = formatPrice(getTotal());
  }

  // ============================================
  // EVENTS (délégation sur le drawer)
  // ============================================
  function bindEvents() {
    const drawer = document.getElementById('cartDrawer');
    if (!drawer) return;

    drawer.addEventListener('click', (e) => {
      // Boutons quantité
      const qtyBtn = e.target.closest('.cart-qty-btn');
      if (qtyBtn) {
        changeQty(Number(qtyBtn.dataset.id), Number(qtyBtn.dataset.delta));
        return;
      }
      // Bouton suppression
      const removeBtn = e.target.closest('.cart-remove');
      if (removeBtn) {
        remove(Number(removeBtn.dataset.id));
        return;
      }
    });

    document.getElementById('cartBackdrop').addEventListener('click', close);
    document.getElementById('cartClearBtn').addEventListener('click', clear);
    document.getElementById('cartCloseBtn').addEventListener('click', close);

    // Bouton checkout (Stripe-ready — événement personnalisé)
    document.getElementById('cartCheckoutBtn').addEventListener('click', () => {
      if (!items.length) return;
      // Émet un événement custom récupérable pour Stripe
      document.dispatchEvent(new CustomEvent('cart:checkout', {
        detail: { items, total: getTotal() }
      }));
      showToast('Redirection vers le paiement sécurisé…');
      // → ici : appeler Stripe.redirectToCheckout(...)
    });

    // Fermeture clavier
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) close();
    });
  }

  // ============================================
  // TOAST (autonome si main.js non chargé)
  // ============================================
  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
  }

  // ============================================
  // INIT
  // ============================================
  function init() {
    updateBadge();
    render();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);

  // ============================================
  // API PUBLIQUE
  // ============================================
  return { add, remove, changeQty, clear, open, close, toggle, getItems: () => items, getTotal };

})();
