// ============================================
// DATA
// ============================================
const artworks = [
  { id:1, title:"Horizon Suspendu", artist:"Élise Moreau", cat:"peinture", tech:"Huile sur toile", dims:"120 × 90 cm", year:"2025", price:"3 800 €", img:"https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&q=80", badge:"Nouveauté", desc:"Une exploration des espaces liminaux où la terre rencontre le ciel. Les couches successives d'huile créent une profondeur vibratoire qui change avec la lumière du jour." },
  { id:2, title:"Forme Première", artist:"Élise Moreau", cat:"sculpture", tech:"Bronze patiné", dims:"45 × 30 × 28 cm", year:"2024", price:"7 200 €", img:"https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80", badge:"", desc:"La sculpture interroge la notion de forme primitive — ce qui précède toute signification, l'origine pure du volume dans l'espace." },
  { id:3, title:"Lumière Intérieure", artist:"Élise Moreau", cat:"peinture", tech:"Acrylique et pigments naturels sur lin", dims:"100 × 80 cm", year:"2025", price:"2 900 €", img:"https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600&q=80", badge:"Nouveauté", desc:"Une œuvre méditative sur la lumière qui vient de l'intérieur des choses. Les pigments naturels — ocre, lapis-lazuli — donnent à la surface une vie organique." },
  { id:4, title:"Archipel", artist:"Élise Moreau", cat:"photographie", tech:"Tirage argentique contrecollé", dims:"80 × 60 cm", year:"2024", price:"1 800 €", img:"https://images.unsplash.com/photo-1606041011872-596597976b25?w=600&q=80", badge:"", desc:"Une photographie qui joue avec l'idée d'isolement et de connexion — des formes qui se répondent à travers le vide." },
  { id:5, title:"Séquence #7", artist:"Élise Moreau", cat:"dessin", tech:"Encre de Chine sur papier japonais", dims:"60 × 45 cm", year:"2025", price:"980 €", img:"https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=600&q=80", badge:"Nouveauté", desc:"Un dessin de la série Séquences, explorant le geste répété et ses variations infinies. Le papier japonais absorbe l'encre d'une manière unique." },
  { id:6, title:"Terre et Cendre", artist:"Élise Moreau", cat:"peinture", tech:"Technique mixte sur toile de jute", dims:"150 × 110 cm", year:"2024", price:"5 400 €", img:"https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&q=80", badge:"", desc:"Les cendres de bois mêlées à la peinture créent une surface à la fois fragile et robuste, qui évoque la mémoire des paysages calcinés de l'enfance méditerranéenne." },
  { id:7, title:"Verticalité", artist:"Élise Moreau", cat:"sculpture", tech:"Acier et verre soufflé", dims:"180 × 20 × 20 cm", year:"2025", price:"9 600 €", img:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80", badge:"Nouveauté", desc:"Une sculpture monumentale qui joue sur la tension entre la rigidité de l'acier et la fragilité du verre soufflé. La pièce change d'aspect selon l'angle d'observation." },
  { id:8, title:"Mémoire des Eaux", artist:"Élise Moreau", cat:"gravure", tech:"Eau-forte sur papier vélin", dims:"50 × 40 cm", year:"2024", price:"650 €", img:"https://images.unsplash.com/photo-1578926288207-32356a8b2b81?w=600&q=80", badge:"", desc:"Une gravure à l'eau-forte aux lignes délicates qui évoquent les traces laissées par l'eau sur la pierre, le temps qui se sédimente." },
  { id:9, title:"Dialogue Ocre", artist:"Élise Moreau", cat:"peinture", tech:"Huile et cire sur panneau de bois", dims:"70 × 70 cm", year:"2025", price:"2 200 €", img:"https://images.unsplash.com/photo-1594488506255-00d8d8a59948?w=600&q=80", badge:"Nouveauté", desc:"Un dialogue entre deux terres — l'ocre jaune de la Provence et la terre de Sienne brûlée de la Toscane. La cire donne à la surface un aspect minéral et profond." },
];

const shopItems = artworks.slice(0, 6);

let currentModalId = null;

// ============================================
// RENDER ARTWORK GRID
// ============================================
function renderArtworks(filter = 'all') {
  const grid = document.getElementById('artworkGrid');
  grid.innerHTML = '';
  const toShow = filter === 'all' ? artworks : artworks.filter(a => a.cat === filter);
  toShow.forEach((aw, i) => {
    const card = document.createElement('div');
    card.className = 'artwork-card fade-in';
    card.style.transitionDelay = (i % 3) * 0.08 + 's';
    card.innerHTML = `
      <div class="artwork-card-img">
        <img src="${aw.img}" alt="${aw.title}" loading="lazy">
        <div class="artwork-card-overlay">
          <div class="artwork-overlay-btn">Voir l'œuvre</div>
        </div>
      </div>
      <div class="artwork-info">
        <p class="artwork-artist">${aw.tech}</p>
        <h3 class="artwork-title">${aw.title}</h3>
        <p class="artwork-tech">${aw.dims} · ${aw.year}</p>
        <p class="artwork-price">${aw.price}</p>
      </div>
    `;
    card.onclick = () => openModal(aw.id);
    grid.appendChild(card);
    setTimeout(() => card.classList.add('visible'), 50 + i * 60);
  });
  observeFadeIns();
}

// ============================================
// RENDER SHOP
// ============================================
function renderShop() {
  const grid = document.getElementById('shopGrid');
  grid.innerHTML = '';
  shopItems.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'shop-card fade-in';
    card.style.transitionDelay = (i % 3) * 0.08 + 's';
    card.innerHTML = `
      <div class="shop-card-img">
        <img src="${item.img}" alt="${item.title}" loading="lazy">
        ${item.badge ? `<div class="shop-badge">${item.badge}</div>` : ''}
      </div>
      <div class="shop-info">
        <h3 class="shop-title">${item.title}</h3>
        <p class="shop-dims">${item.tech} · ${item.dims}</p>
        <div class="shop-footer">
          <span class="shop-price">${item.price}</span>
          <button class="shop-add" onclick="addToCart(event, ${item.id})">+ Panier</button>
        </div>
      </div>
    `;
    card.querySelector('.shop-card-img').onclick = () => openModal(item.id);
    grid.appendChild(card);
    setTimeout(() => card.classList.add('visible'), 80 + i * 60);
  });
  observeFadeIns();
}

// ============================================
// FILTER
// ============================================
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('filter-btn')) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    renderArtworks(e.target.dataset.filter);
    document.getElementById('nouveautes').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

function filterByCategory(cat) {
  document.getElementById('nouveautes').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    document.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.filter === cat);
    });
    renderArtworks(cat);
  }, 600);
}

function loadMore() {
  showToast('Toutes les œuvres sont affichées pour la démonstration.');
}

// ============================================
// MODAL
// ============================================
function openModal(id) {
  const aw = artworks.find(a => a.id === id);
  if (!aw) return;
  currentModalId = id;
  document.getElementById('modalImg').src = aw.img;
  document.getElementById('modalImg').alt = aw.title;
  document.getElementById('modalArtist').textContent = 'Élise Moreau — ' + aw.tech;
  document.getElementById('modalTitle').textContent = aw.title;
  document.getElementById('modalPrice').textContent = aw.price;
  document.getElementById('modalDesc').textContent = aw.desc;
  document.getElementById('modalMeta').innerHTML = `
    <div class="modal-meta-row"><span>Technique</span><span>${aw.tech}</span></div>
    <div class="modal-meta-row"><span>Dimensions</span><span>${aw.dims}</span></div>
    <div class="modal-meta-row"><span>Année</span><span>${aw.year}</span></div>
    <div class="modal-meta-row"><span>Disponibilité</span><span>Disponible</span></div>
    <div class="modal-meta-row"><span>Livraison</span><span>Monde entier · Assuré</span></div>
  `;
  document.getElementById('artworkModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('artworkModal').classList.remove('open');
  document.body.style.overflow = '';
  currentModalId = null;
}

function addToCartFromModal() {
  const artwork = artworks.find(a => a.id === currentModalId);
  if (artwork) { Cart.add(artwork); closeModal(); }
}

// ============================================
// CART — délégation vers cart.js
// ============================================
function addToCart(e, id) {
  if (e) e.stopPropagation();
  const artwork = artworks.find(a => a.id === id);
  if (artwork) Cart.add(artwork);
}

function openCart() {
  Cart.toggle();
}

// ============================================
// MENU
// ============================================
function openMenu() {
  document.getElementById('menuOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  document.getElementById('menuOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ============================================
// FORM
// ============================================
function submitForm(e) {
  e.preventDefault();
  const form = e.target;
  const nom = form.nom.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const consent = form.consent.checked;

  if (!nom || !email || !message || !consent) {
    showToast('Veuillez remplir tous les champs obligatoires.');
    return;
  }

  document.querySelector('.btn-submit').textContent = 'Envoi en cours…';
  setTimeout(() => {
    form.reset();
    document.getElementById('formSuccess').style.display = 'block';
    document.querySelector('.btn-submit').textContent = 'Envoyer le message';
    setTimeout(() => { document.getElementById('formSuccess').style.display = 'none'; }, 5000);
  }, 1200);
}

// ============================================
// TOAST
// ============================================
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ============================================
// INTERSECTION OBSERVER — FADE IN
// ============================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

function observeFadeIns() {
  document.querySelectorAll('.fade-in:not(.observed)').forEach(el => {
    el.classList.add('observed');
    observer.observe(el);
  });
}

// ============================================
// HEADER SCROLL
// ============================================
window.addEventListener('scroll', () => {
  document.getElementById('main-header')
    .classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ============================================
// ESCAPE KEY
// ============================================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeMenu(); closeModal(); }
});

// ============================================
// CLOSE MODAL ON BACKDROP CLICK
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('artworkModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
  });

  renderArtworks();
  renderShop();
  observeFadeIns();
});
