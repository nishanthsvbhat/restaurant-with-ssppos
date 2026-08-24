/* ═══════════════════════════════════════════════════════
   NAGS RESTAURANT — Application Logic
   Interactive Menu, Cart, Ordering & Tracker
   ═══════════════════════════════════════════════════════ */

// ── Menu Data ──
const MENU_DATA = {
  restaurant: "Nags Restaurant",
  currency: "INR",
  categories: [
    {
      id: "cat_meals_biriyanis",
      name: "Traditional Meals & Biriyanis",
      anchor: "meals",
      items: [
        { id: "nag_01", name: "Andhra Vegetarian Meal (Bhojanam)", price: 305, dietary: "veg", description: "Unlimited traditional banana leaf meal with gun powder, ghee, sambar, rasam, and seasonal curries.", is_available: true, preparation_time: 10 },
        { id: "nag_02", name: "Special Non-Veg Combo Meal", price: 425, dietary: "non-veg", description: "Traditional bhojanam paired with signature chicken roast and mutton gravy.", is_available: true, preparation_time: 15 },
        { id: "nag_03", name: "Nags Chicken Biryani", price: 380, dietary: "non-veg", description: "Fragrant Andhra spiced basmati rice slow-cooked with tender chicken and boiled egg.", is_available: true, preparation_time: 15 },
        { id: "nag_04", name: "Mutton Biryani", price: 445, dietary: "non-veg", description: "Long grain basmati infused with caramelized onions, saffron, and prime mutton cuts.", is_available: true, preparation_time: 15 },
        { id: "nag_05", name: "Mutton Kheema Biriyani", price: 400, dietary: "non-veg", description: "Spiced minced mutton layered with aromatic ghee basmati rice.", is_available: true, preparation_time: 15 },
        { id: "nag_06", name: "Tarkari Biriyani (Veg Biryani)", price: 290, dietary: "veg", description: "Garden fresh vegetables simmered with traditional coastal Andhra spices.", is_available: true, preparation_time: 12 },
        { id: "nag_07", name: "Curd Rice", price: 150, dietary: "veg", description: "Creamy tempered curd rice with mustard, ginger, green chillies, and pomegranate seeds.", is_available: true, preparation_time: 5 }
      ]
    },
    {
      id: "cat_starters",
      name: "Signature Starters",
      anchor: "starters",
      items: [
        { id: "nag_08", name: "Chicken Sholay Kebab", price: 345, dietary: "non-veg", description: "Deep-fried boneless chicken bites tossed with fiery green chillies and curry leaves.", is_available: true, preparation_time: 15 },
        { id: "nag_09", name: "Nags Chicken Roast", price: 350, dietary: "non-veg", description: "Classic pan-roasted chicken coated in roasted black pepper masala.", is_available: true, preparation_time: 15 },
        { id: "nag_10", name: "Chicken 65", price: 385, dietary: "non-veg", description: "Crispy fried spiced chicken tossed with yogurt, garlic, and crushed red chillies.", is_available: true, preparation_time: 15 },
        { id: "nag_11", name: "Chicken Lollipop", price: 385, dietary: "non-veg", description: "Crispy chicken winglets tossed in spicy Guntur sauce.", is_available: true, preparation_time: 15 },
        { id: "nag_12", name: "Natu Kodi Fry", price: 365, dietary: "non-veg", description: "Free-range country chicken tossed dry in authentic village spices.", is_available: true, preparation_time: 20 },
        { id: "nag_13", name: "Mutton Roast", price: 495, dietary: "non-veg", description: "Slow-roasted boneless mutton in caramelized onions and pepper glaze.", is_available: true, preparation_time: 20 },
        { id: "nag_14", name: "Mutton Kheema Balls", price: 390, dietary: "non-veg", description: "Crispy spiced minced mutton dumplings seasoned with mint and coriander.", is_available: true, preparation_time: 15 },
        { id: "nag_15", name: "Pepper Mutton", price: 440, dietary: "non-veg", description: "Tender mutton pieces tossed in coarse crushed black peppercorns.", is_available: true, preparation_time: 20 },
        { id: "nag_16", name: "Prawn Sholay Kebab", price: 420, dietary: "non-veg", description: "Fresh prawns flash-fried and tempered with green chilli tadka.", is_available: true, preparation_time: 15 },
        { id: "nag_17", name: "Vanjaram / Fish Fry", price: 460, dietary: "non-veg", description: "King fish steaks pan-seared with traditional Guntur masala.", is_available: true, preparation_time: 15 },
        { id: "nag_18", name: "Paneer Sholay Kebab", price: 275, dietary: "veg", description: "Cottage cheese cubes flash-fried with fresh curry leaves and chillies.", is_available: true, preparation_time: 12 },
        { id: "nag_19", name: "Gobi Sholay", price: 245, dietary: "veg", description: "Crispy cauliflower florets tossed in hot Andhra seasoning.", is_available: true, preparation_time: 12 },
        { id: "nag_20", name: "Mushroom Sholay", price: 265, dietary: "veg", description: "Button mushrooms coated in a spicy batter and fried crisp.", is_available: true, preparation_time: 12 },
        { id: "nag_21", name: "Baby Corn Sholay", price: 255, dietary: "veg", description: "Golden baby corn tossed with aromatic curry leaf seasoning.", is_available: true, preparation_time: 12 }
      ]
    },
    {
      id: "cat_curries",
      name: "Andhra Curries & Gravies",
      anchor: "curries",
      items: [
        { id: "nag_22", name: "Andhra Chicken Curry (Kodi Koora)", price: 355, dietary: "non-veg", description: "Country-style chicken gravy simmered in poppy seeds, coconut, and green chillies.", is_available: true, preparation_time: 15 },
        { id: "nag_23", name: "Chicken Nags Gravy", price: 395, dietary: "non-veg", description: "House-special thick red gravy with tender chicken chunks.", is_available: true, preparation_time: 15 },
        { id: "nag_24", name: "Natu Kodi Curry", price: 400, dietary: "non-veg", description: "Rustic free-range country chicken cooked in an earthen pot style.", is_available: true, preparation_time: 20 },
        { id: "nag_25", name: "Andhra Mutton Curry", price: 410, dietary: "non-veg", description: "Succulent mutton pieces simmered in spicy coriander-based gravy.", is_available: true, preparation_time: 20 },
        { id: "nag_26", name: "Nellore Fish Curry", price: 460, dietary: "non-veg", description: "Tangy coastal fish curry prepared with raw mango and tamarind extract.", is_available: true, preparation_time: 15 },
        { id: "nag_27", name: "Paneer Butter Masala", price: 315, dietary: "veg", description: "Soft paneer cubes in a rich tomato, butter, and cashew sauce.", is_available: true, preparation_time: 12 }
      ]
    },
    {
      id: "cat_beverages_desserts",
      name: "Beverages & Desserts",
      anchor: "beverages",
      items: [
        { id: "nag_28", name: "Spiced Butter Milk (Majjiga)", price: 55, dietary: "veg", description: "Churned yogurt cooler with crushed ginger, cilantro, and roasted cumin.", is_available: true, preparation_time: 3 },
        { id: "nag_29", name: "Fresh Lime Soda", price: 120, dietary: "veg", description: "Refreshing sparkling lime drink (Sweet or Salt).", is_available: true, preparation_time: 3 },
        { id: "nag_30", name: "Fresh Lime Juice", price: 100, dietary: "veg", description: "Classic freshly squeezed lime juice.", is_available: true, preparation_time: 3 },
        { id: "nag_31", name: "Sweet / Salt Lassi", price: 95, dietary: "veg", description: "Thick churned Punjabi curd beverage.", is_available: true, preparation_time: 5 },
        { id: "nag_32", name: "Payasam", price: 90, dietary: "veg", description: "Traditional milk and vermicelli dessert with cardamom and roasted cashews.", is_available: true, preparation_time: 5 },
        { id: "nag_33", name: "Gulab Jamun (2 pcs)", price: 90, dietary: "veg", description: "Warm khoya dumplings soaked in saffron sugar syrup.", is_available: true, preparation_time: 3 }
      ]
    }
  ]
};

// ── Flatten items for easy lookup ──
const ALL_ITEMS = MENU_DATA.categories.flatMap(cat =>
  cat.items.map(item => ({ ...item, categoryId: cat.id, categoryName: cat.name }))
);
const ITEM_MAP = Object.fromEntries(ALL_ITEMS.map(item => [item.id, item]));

// ══════════════════════════════════
//  STATE
// ══════════════════════════════════
const state = {
  cart: loadCart(),
  activeCategory: 'all',
  activeDiet: 'all',
};

function loadCart() {
  try {
    const saved = localStorage.getItem('nags_cart') || localStorage.getItem('nagarjuna_cart');
    return saved ? JSON.parse(saved) : [];
  } catch { return []; }
}
function saveCart() {
  localStorage.setItem('nags_cart', JSON.stringify(state.cart));
}

// ══════════════════════════════════
//  DOM REFERENCES
// ══════════════════════════════════
const $ = id => document.getElementById(id);
const menuGrid = $('menuGrid');
const cartBody = $('cartBody');
const cartFooter = $('cartFooter');
const cartCount = $('cartCount');
const cartItemCount = $('cartItemCount');

// ══════════════════════════════════
//  HERO PARTICLES
// ══════════════════════════════════
function createParticles() {
  const container = $('heroParticles');
  if (!container) return;
  const colors = ['#C42021', '#D4AF37', '#F4A261', '#E8393A', '#8B0000'];
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 2;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${Math.random() * 12 + 8}s;
      animation-delay: ${Math.random() * 8}s;
    `;
    container.appendChild(p);
  }
}

// ══════════════════════════════════
//  STICKY HEADER
// ══════════════════════════════════
function initStickyHeader() {
  const header = $('siteHeader');
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 50);
    lastScroll = scrollY;
  }, { passive: true });
}

// ══════════════════════════════════
//  MOBILE MENU
// ══════════════════════════════════
function initMobileMenu() {
  const btn = $('mobileMenuBtn');
  const nav = $('navLinks');
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    nav.classList.toggle('open');
  });
  // Close on nav link click
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('active');
      nav.classList.remove('open');
    });
  });
}

// ══════════════════════════════════
//  MENU RENDERING
// ══════════════════════════════════
function getFilteredItems() {
  let items = ALL_ITEMS;
  if (state.activeCategory !== 'all') {
    items = items.filter(i => i.categoryId === state.activeCategory);
  }
  if (state.activeDiet !== 'all') {
    items = items.filter(i => i.dietary === state.activeDiet);
  }
  return items;
}

function renderMenu() {
  const items = getFilteredItems();
  if (items.length === 0) {
    menuGrid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:60px 20px;">
        <div style="font-size:3rem;margin-bottom:16px;opacity:0.4;">🍽️</div>
        <p style="color:var(--text-muted);font-size:1rem;">No items found for this selection.</p>
      </div>`;
    return;
  }

  menuGrid.innerHTML = items.map((item, idx) => {
    const cartItem = state.cart.find(c => c.id === item.id);
    const qty = cartItem ? cartItem.qty : 0;
    return `
      <div class="food-card ${item.dietary}" data-id="${item.id}" style="animation: fadeInUp 0.5s ease ${idx * 0.04}s both;">
        <div class="food-card-header">
          <div class="food-card-info">
            <h3 class="food-name">${item.name}</h3>
          </div>
          <span class="dietary-badge ${item.dietary}">
            <span class="badge-dot"></span>
            ${item.dietary === 'veg' ? 'Veg' : 'Non-Veg'}
          </span>
        </div>
        <p class="food-desc">${item.description}</p>
        <div class="food-card-footer">
          <div>
            <div class="food-price"><span class="currency">₹</span>${item.price}</div>
            <div class="prep-time"><span class="icon">⏱</span> ${item.preparation_time} min</div>
          </div>
          ${qty > 0
            ? `<div class="qty-controls">
                <button class="qty-btn minus" onclick="updateCartQty('${item.id}', -1)" aria-label="Decrease quantity">−</button>
                <span class="qty-value">${qty}</span>
                <button class="qty-btn plus" onclick="updateCartQty('${item.id}', 1)" aria-label="Increase quantity">+</button>
              </div>`
            : `<button class="add-to-cart-btn" onclick="addToCart('${item.id}')" aria-label="Add ${item.name} to cart">
                <span>+</span> Add
              </button>`
          }
        </div>
      </div>
    `;
  }).join('');
}

// ══════════════════════════════════
//  CATEGORY TABS
// ══════════════════════════════════
function initCategoryTabs() {
  const container = $('categoryTabs');
  container.addEventListener('click', (e) => {
    const tab = e.target.closest('.category-tab');
    if (!tab) return;
    container.querySelectorAll('.category-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    state.activeCategory = tab.dataset.cat;
    renderMenu();
  });
}

// ══════════════════════════════════
//  DIETARY FILTER
// ══════════════════════════════════
function initDietaryFilter() {
  const container = $('dietaryFilter');
  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.diet-btn');
    if (!btn) return;
    container.querySelectorAll('.diet-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.activeDiet = btn.dataset.diet;
    renderMenu();
  });
}

// ══════════════════════════════════
//  NAV LINK HIGHLIGHTING
// ══════════════════════════════════
function initNavHighlight() {
  const navLinks = document.querySelectorAll('.nav-link[data-category]');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const cat = link.dataset.category;
      // Update category tabs to match
      const tabs = $('categoryTabs');
      tabs.querySelectorAll('.category-tab').forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      const matchingTab = tabs.querySelector(`[data-cat="${cat}"]`);
      if (matchingTab) {
        matchingTab.classList.add('active');
        matchingTab.setAttribute('aria-selected', 'true');
      }
      state.activeCategory = cat;
      renderMenu();
      // Smooth scroll to menu
      document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
      // Update active nav
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

// ══════════════════════════════════
//  CART LOGIC
// ══════════════════════════════════
function addToCart(itemId) {
  const existing = state.cart.find(c => c.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: itemId, qty: 1 });
  }
  saveCart();
  updateCartUI();
  renderMenu();
  showToast('success', `${ITEM_MAP[itemId].name} added to cart!`);
}

function updateCartQty(itemId, delta) {
  const idx = state.cart.findIndex(c => c.id === itemId);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
    showToast('error', `${ITEM_MAP[itemId].name} removed from cart.`);
  }
  saveCart();
  updateCartUI();
  renderMenu();
}

function removeFromCart(itemId) {
  state.cart = state.cart.filter(c => c.id !== itemId);
  saveCart();
  updateCartUI();
  renderMenu();
  showToast('error', `${ITEM_MAP[itemId].name} removed from cart.`);
}

function clearCart() {
  state.cart = [];
  saveCart();
  updateCartUI();
  renderMenu();
}

function getCartTotal() {
  return state.cart.reduce((sum, c) => {
    const item = ITEM_MAP[c.id];
    return sum + (item ? item.price * c.qty : 0);
  }, 0);
}

function getCartItemCount() {
  return state.cart.reduce((sum, c) => sum + c.qty, 0);
}

function updateCartUI() {
  const count = getCartItemCount();
  // Header badge
  cartCount.textContent = count;
  cartCount.dataset.count = count;
  cartCount.classList.remove('bump');
  void cartCount.offsetWidth; // force reflow
  if (count > 0) cartCount.classList.add('bump');

  // Cart drawer title
  cartItemCount.textContent = count > 0 ? `(${count} item${count > 1 ? 's' : ''})` : '';

  // Cart body
  if (state.cart.length === 0) {
    cartBody.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p class="cart-empty-text">Your cart is empty</p>
        <p class="cart-empty-sub">Add items from the menu to get started!</p>
      </div>`;
    cartFooter.style.display = 'none';
    return;
  }

  cartFooter.style.display = 'block';
  cartBody.innerHTML = state.cart.map(c => {
    const item = ITEM_MAP[c.id];
    if (!item) return '';
    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <span class="cart-item-diet ${item.dietary}">${item.dietary === 'veg' ? '● Veg' : '● Non-Veg'}</span>
          <div class="qty-controls" style="margin-top:8px;display:inline-flex;">
            <button class="qty-btn minus" onclick="updateCartQty('${item.id}', -1)">−</button>
            <span class="qty-value">${c.qty}</span>
            <button class="qty-btn plus" onclick="updateCartQty('${item.id}', 1)">+</button>
          </div>
        </div>
        <div class="cart-item-actions">
          <span class="cart-item-price">₹${(item.price * c.qty).toLocaleString('en-IN')}</span>
          <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">✕ Remove</button>
        </div>
      </div>
    `;
  }).join('');

  // Totals
  const subtotal = getCartTotal();
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;
  $('cartSubtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  $('cartTax').textContent = `₹${tax.toLocaleString('en-IN')}`;
  $('cartTotal').textContent = `₹${total.toLocaleString('en-IN')}`;
}

// ══════════════════════════════════
//  CART DRAWER TOGGLE
// ══════════════════════════════════
function openCart() {
  $('cartOverlay').classList.add('open');
  $('cartDrawer').classList.add('open');
  document.body.style.overflow = 'hidden';
  updateCartUI();
}
function closeCart() {
  $('cartOverlay').classList.remove('open');
  $('cartDrawer').classList.remove('open');
  document.body.style.overflow = '';
}

function initCartDrawer() {
  $('cartTrigger').addEventListener('click', openCart);
  $('cartClose').addEventListener('click', closeCart);
  $('cartOverlay').addEventListener('click', closeCart);
  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeTracker();
    }
  });
}

// ══════════════════════════════════
//  CHECKOUT
// ══════════════════════════════════
function initCheckout() {
  $('checkoutBtn').addEventListener('click', () => {
    if (state.cart.length === 0) return;
    const total = getCartTotal();
    const tax = Math.round(total * 0.05);
    const orderId = `NAG-${Date.now().toString(36).toUpperCase()}`;

    showToast('success', `Order ${orderId} placed! Total: ₹${(total + tax).toLocaleString('en-IN')}`);
    closeCart();
    clearCart();

    // Show tracker with demo data
    setTimeout(() => {
      showTrackerResult(orderId);
      openTracker();
    }, 800);
  });
}

// ══════════════════════════════════
//  ORDER TRACKER
// ══════════════════════════════════
function openTracker() {
  $('trackerModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeTracker() {
  $('trackerModal').classList.remove('open');
  document.body.style.overflow = '';
}

function showTrackerResult(orderId) {
  const steps = [
    { title: 'Order Confirmed', time: 'Just now', status: 'completed' },
    { title: 'Preparing your food', time: 'Estimated 15-20 min', status: 'active' },
    { title: 'Ready for pickup / Out for delivery', time: '', status: '' },
    { title: 'Delivered', time: '', status: '' },
  ];

  $('trackerInput').value = orderId || '';
  $('trackerResult').innerHTML = `
    <div style="margin-bottom:16px;">
      <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:4px;">Order ID</div>
      <div style="font-weight:700;color:var(--gold-primary);font-size:1.1rem;">${orderId || 'NAG-DEMO'}</div>
    </div>
    <div class="tracker-steps">
      ${steps.map(s => `
        <div class="tracker-step ${s.status}">
          <div class="tracker-step-title">${s.title}</div>
          ${s.time ? `<div class="tracker-step-time">${s.time}</div>` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

function initTracker() {
  $('trackOrderBtn').addEventListener('click', () => {
    openTracker();
  });
  $('trackerClose').addEventListener('click', closeTracker);
  $('trackerOverlay').addEventListener('click', closeTracker);
  $('trackerSearchBtn').addEventListener('click', () => {
    const val = $('trackerInput').value.trim();
    if (val) showTrackerResult(val);
  });
  $('trackerInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = $('trackerInput').value.trim();
      if (val) showTrackerResult(val);
    }
  });
}

// ══════════════════════════════════
//  TOAST NOTIFICATIONS
// ══════════════════════════════════
function showToast(type, message) {
  const container = $('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${type === 'success' ? '✅' : '🗑️'}</span>
    <span class="toast-msg">${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3000);
}

// ══════════════════════════════════
//  INTERSECTION OBSERVER (SCROLL ANIMATIONS)
// ══════════════════════════════════
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.section-header, .section-divider').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// ══════════════════════════════════
//  INIT
// ══════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  initStickyHeader();
  initMobileMenu();
  initCategoryTabs();
  initDietaryFilter();
  initNavHighlight();
  initCartDrawer();
  initCheckout();
  initTracker();
  renderMenu();
  updateCartUI();
  initScrollAnimations();
});
