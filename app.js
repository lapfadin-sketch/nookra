// ==========================================================================
// NOOKRA INTERACTIVE WEB APP SCRIPT
// ==========================================================================

// 1. PRODUCT DATABASE
const products = [
  {
    id: 1,
    title: "Nookra Fabric Storage Box",
    price: 699,
    image: "assets/fabric_box.png",
    rating: 4.8,
    reviews: 128,
    category: "wardrobe",
    bestseller: true,
    description: "Keep your closets tidy and dust-free with our premium heavy-duty canvas fabric boxes. Featuring double reinforced handles and a sturdy structural frame.",
    specs: ["Material: Premium Canvas & Linen Mix", "Dimensions: 38 x 25 x 25 cm", "Foldable structure for easy storage", "Reinforced handles on both sides"]
  },
  {
    id: 2,
    title: "Nookra Clear Organizer Set",
    price: 999,
    image: "assets/clear_organizer.png",
    rating: 4.7,
    reviews: 96,
    category: "bathroom",
    bestseller: true,
    description: "Designed for premium cosmetic and medicine vanity spaces. Clear, heavy-duty BPA-free plastic lets you find what you need instantly.",
    specs: ["Material: High-Grade BPA-Free Acrylic", "Modular stackable layout", "Set of 3 boxes of varying sizes", "Non-slip rubber feet on base"]
  },
  {
    id: 3,
    title: "Nookra Drawer Organizer Set",
    price: 599,
    image: "assets/drawer_organizer.png",
    rating: 4.6,
    reviews: 72,
    category: "wardrobe",
    bestseller: true,
    description: "Transform cluttered drawers into neat, organized layouts. Ideal for socks, undergarments, ties, or desk drawer cables.",
    specs: ["Material: Recyclable Polyester Canvas", "Includes 4 pieces of varying compartments", "Breathable, moisture-resistant fabric", "Fits standard cabinet drawers"]
  },
  {
    id: 4,
    title: "Nookra 3-Tier Storage Cart",
    price: 1299,
    image: "assets/storage_cart.png",
    rating: 4.9,
    reviews: 84,
    category: "kitchen",
    bestseller: true,
    description: "A rolling multi-functional organizer cart that moves wherever you need order. Perfect for kitchen spices, bathroom soaps, or kid's toys.",
    specs: ["Material: Heavy-Duty Powder Coated Carbon Steel", "Dimensions: 42 x 35 x 85 cm", "Includes 4 heavy-duty 360-degree wheels", "Weight capacity: 20kg per tier"]
  },
  {
    id: 5,
    title: "Bamboo Spice Turntable",
    price: 899,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=500",
    rating: 4.7,
    reviews: 53,
    category: "kitchen",
    bestseller: false,
    description: "Double-deck 360-degree rotating spice turntable made of sustainable FSC-certified bamboo. Brings hard-to-reach jars in pantry cabinets to the front.",
    specs: ["Material: Sustainable Bamboo Wood", "Rotation: Smooth 360-degree steel ball bearing", "Diameter: 25 cm", "Height: 18 cm"]
  },
  {
    id: 6,
    title: "Woven Cotton Basket Set",
    price: 1199,
    image: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=500",
    rating: 4.8,
    reviews: 64,
    category: "livingroom",
    bestseller: false,
    description: "Two matching soft woven cotton rope baskets in white and light beige tones. Adds cozy Japandi textures to your living room while organizing blankets or kid toys.",
    specs: ["Material: 100% Cotton Rope", "Includes: 1 Large and 1 Medium basket", "Soft structure, scratch-safe for kids and pets", "Washable on delicate cycle"]
  },
  {
    id: 7,
    title: "Minimal Study Wall Shelves",
    price: 1499,
    image: "assets/hero_organized.png",
    rating: 4.5,
    reviews: 41,
    category: "study",
    bestseller: false,
    description: "Set of 3 floating shelves in solid light pine wood. Declutter your desk by organizing books, trophies, and small potted plants on the wall.",
    specs: ["Material: Solid Pine Wood", "Includes metal brackets & wall anchors", "Weight capacity: up to 10kg per shelf", "Matte clear protective coat finish"]
  },
  {
    id: 8,
    title: "Stackable Shoe Cabinet",
    price: 1899,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=500",
    rating: 4.7,
    reviews: 112,
    category: "wardrobe",
    bestseller: false,
    description: "Three-tier stackable metal shoe organizer rack. Compact layout holds up to 9 pairs of shoes, keeping your home entryway neat and welcoming.",
    specs: ["Material: Alloy Steel & Mesh", "Dimensions: 68 x 28 x 50 cm", "Stackable modular extension pins included", "Waterproof and easy to wipe clean"]
  }
];

// 2. STATE VARIABLES
let cart = [];
let appliedDiscount = 0; // percentage, e.g. 10 for 10%
const FREE_SHIPPING_THRESHOLD = 999;
const FLAT_SHIPPING_FEE = 99;

// 3. CORE NAVIGATION & ROUTING
function initNavigation() {
  const navLinks = document.querySelectorAll('[data-tab]');
  const pageViews = document.querySelectorAll('.page-view');
  
  function switchTab(tabId) {
    // Hide all page views, remove active classes
    pageViews.forEach(view => view.classList.remove('active'));
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Show target page view
    const targetView = document.getElementById(`view-${tabId}`);
    if (targetView) {
      targetView.classList.add('active');
      window.scrollTo(0, 0);
    }
    
    // Mark target navigation link active (both desktop and mobile)
    document.querySelectorAll(`[data-tab="${tabId}"]`).forEach(link => {
      link.classList.add('active');
    });

    // Close drawers/menus if open
    closeMobileDrawer();
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = link.getAttribute('data-tab');
      
      // Update hash in URL
      window.location.hash = tabId;
      switchTab(tabId);
    });
  });

  // Handle Initial Route (Hash)
  window.addEventListener('load', () => {
    const hash = window.location.hash.substring(1);
    if (hash && ['home', 'shop', 'collections', 'about', 'inspiration', 'contact'].includes(hash)) {
      switchTab(hash);
    } else {
      switchTab('home');
    }
  });

  // Category links inside cards/footer redirecting with filters
  document.querySelectorAll('.footer-link, .collection-block').forEach(element => {
    element.addEventListener('click', () => {
      const filter = element.getAttribute('data-filter') || element.getAttribute('data-category');
      if (filter) {
        setShopCategoryFilter(filter);
      }
    });
  });
}

// 4. RENDERING DOM ELEMENTS

// Generate Stars SVGs based on rating
function renderRatingStars(rating) {
  let starsHtml = '';
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;
  
  for (let i = 0; i < fullStars; i++) {
    starsHtml += `<svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
  }
  if (halfStar) {
    starsHtml += `<svg fill="currentColor" viewBox="0 0 24 24"><path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27l6.18 3.73-1.64-7.03L22 9.24zM12 15.4V6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"/></svg>`;
  }
  for (let i = 0; i < emptyStars; i++) {
    starsHtml += `<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`;
  }
  return starsHtml;
}

// Render dynamic product card
function createProductCardMarkup(product) {
  return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-image-area">
        ${product.bestseller ? '<span class="product-badge">Bestseller</span>' : ''}
        <img src="${product.image}" alt="${product.title}">
        <div class="product-action-overlay">
          <button class="action-btn quick-view-btn" onclick="openQuickView(${product.id})">Quick View</button>
          <button class="action-btn-icon add-to-cart-overlay-btn" onclick="addToCart(${product.id})" aria-label="Add to Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </button>
        </div>
      </div>
      <div class="product-details-area">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title">${product.title}</h3>
        <div class="product-rating">
          <div class="rating-stars">
            ${renderRatingStars(product.rating)}
          </div>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-bottom">
          <span class="product-price">₹${product.price}</span>
          <button class="add-to-cart-direct-btn" onclick="addToCart(${product.id})" aria-label="Add to Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

// Populate Bestsellers Grid
function renderBestsellers(filterCategory = "all") {
  const grid = document.getElementById('bestsellers-grid');
  if (!grid) return;
  
  let filtered = products.filter(p => p.bestseller);
  if (filterCategory !== "all") {
    filtered = filtered.filter(p => p.category === filterCategory);
  }
  
  if (filtered.length === 0) {
    grid.innerHTML = `<div class="grid-empty-state"><p>No bestseller items in this category yet.</p></div>`;
    return;
  }
  
  grid.innerHTML = filtered.map(createProductCardMarkup).join('');
}

// Populate Shop Products Grid
function renderShopProducts() {
  const grid = document.getElementById('shop-products-grid');
  if (!grid) return;
  
  // Get active category filters
  const checkboxes = document.querySelectorAll('.category-filter-checkbox');
  let selectedCategories = [];
  checkboxes.forEach(box => {
    if (box.checked && box.value !== 'all') {
      selectedCategories.push(box.value);
    }
  });

  const sortValue = document.getElementById('sort-select').value;
  const maxPrice = parseInt(document.getElementById('price-range-slider').value);

  // Filter
  let filtered = [...products];
  
  // Filter by category
  if (selectedCategories.length > 0) {
    filtered = filtered.filter(p => selectedCategories.includes(p.category));
  }
  
  // Filter by price
  filtered = filtered.filter(p => p.price <= maxPrice);

  // Sort
  if (sortValue === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortValue === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortValue === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  // Render Grid
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="shop-empty-state">
        <h3>No products found</h3>
        <p>Try clearing some filters or increasing your price limit.</p>
        <button class="btn btn-secondary" onclick="resetFilters()">Reset All Filters</button>
      </div>
    `;
    document.getElementById('results-count').innerText = `Showing 0 products`;
    return;
  }

  grid.innerHTML = filtered.map(createProductCardMarkup).join('');
  document.getElementById('results-count').innerText = `Showing ${filtered.length} products`;
  renderActiveFiltersBadges(selectedCategories, maxPrice);
}

// Render tag badges for active shop filters
function renderActiveFiltersBadges(selectedCategories, maxPrice) {
  const container = document.getElementById('active-filters-container');
  if (!container) return;
  
  let html = '';
  selectedCategories.forEach(cat => {
    html += `
      <span class="filter-badge">
        Category: ${cat.charAt(0).toUpperCase() + cat.slice(1)}
        <button onclick="removeCategoryFilterCheckbox('${cat}')">&times;</button>
      </span>
    `;
  });
  
  if (maxPrice < 2000) {
    html += `
      <span class="filter-badge">
        Max: ₹${maxPrice}
        <button onclick="resetPriceFilter()">&times;</button>
      </span>
    `;
  }
  
  container.innerHTML = html;
}

// 5. SHOP FILTER CONTROLS INTERACTIONS
function initShopFilters() {
  const checkboxes = document.querySelectorAll('.category-filter-checkbox');
  const sortSelect = document.getElementById('sort-select');
  const priceSlider = document.getElementById('price-range-slider');
  
  if (checkboxes.length === 0 || !priceSlider) return;

  // Category filter changes
  checkboxes.forEach(box => {
    box.addEventListener('change', () => {
      if (box.value === 'all') {
        // If "All Categories" is checked, uncheck all others
        checkboxes.forEach(b => {
          if (b.value !== 'all') b.checked = false;
        });
      } else {
        // If specific category is checked, uncheck "All"
        document.querySelector('.category-filter-checkbox[value="all"]').checked = false;
      }
      // If nothing is checked, fallback to check "All"
      const anyChecked = Array.from(checkboxes).some(b => b.checked);
      if (!anyChecked) {
        document.querySelector('.category-filter-checkbox[value="all"]').checked = true;
      }
      renderShopProducts();
    });
  });

  // Sorting change
  sortSelect.addEventListener('change', renderShopProducts);

  // Price range slider change
  priceSlider.addEventListener('input', (e) => {
    document.getElementById('max-price-label').innerText = `Max: ₹${e.target.value}`;
    renderShopProducts();
  });
}

// Helpers called from active badge tags
window.removeCategoryFilterCheckbox = function(category) {
  const box = document.querySelector(`.category-filter-checkbox[value="${category}"]`);
  if (box) {
    box.checked = false;
    // trigger change simulation
    box.dispatchEvent(new Event('change'));
  }
};

window.resetPriceFilter = function() {
  const priceSlider = document.getElementById('price-range-slider');
  priceSlider.value = 2000;
  document.getElementById('max-price-label').innerText = `Max: ₹2000`;
  renderShopProducts();
};

window.resetFilters = function() {
  document.querySelectorAll('.category-filter-checkbox').forEach(box => {
    box.checked = box.value === 'all';
  });
  resetPriceFilter();
  document.getElementById('sort-select').value = 'default';
  renderShopProducts();
};

function setShopCategoryFilter(category) {
  // Go to shop tab
  window.location.hash = 'shop';
  document.querySelector('[data-tab="shop"]').click();
  
  // Set checkbox
  document.querySelectorAll('.category-filter-checkbox').forEach(box => {
    box.checked = box.value === category;
  });
  renderShopProducts();
}


// 6. SHOPPING CART MANAGEMENT
window.addToCart = function(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.product.id === productId);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ product, quantity: 1 });
  }

  updateCartState();
  openCartDrawer();
};

function updateCartState() {
  // Save cart in localStorage for persistence
  localStorage.setItem('nookra_cart', JSON.stringify(cart));
  
  // Update badge counter
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(el => el.innerText = totalCount);
  document.getElementById('cart-drawer-count').innerText = totalCount;

  // Render drawer items
  renderCartDrawerItems();

  // Subtotal calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const discountVal = subtotal * (appliedDiscount / 100);
  const discountedSubtotal = subtotal - discountVal;

  // Shipping
  let shipping = 0;
  if (subtotal > 0 && discountedSubtotal < FREE_SHIPPING_THRESHOLD) {
    shipping = FLAT_SHIPPING_FEE;
  }

  const finalTotal = discountedSubtotal + shipping;

  // Update UI texts
  document.getElementById('cart-subtotal').innerText = `₹${subtotal}`;
  
  const discountLine = document.getElementById('discount-summary-line');
  if (appliedDiscount > 0 && subtotal > 0) {
    discountLine.classList.remove('hidden');
    document.getElementById('cart-discount').innerText = `-₹${Math.round(discountVal)}`;
  } else {
    discountLine.classList.add('hidden');
  }

  document.getElementById('cart-shipping').innerText = shipping === 0 ? "FREE" : `₹${shipping}`;
  document.getElementById('cart-total').innerText = `₹${Math.round(finalTotal)}`;

  // Shipping Free Goal progress tracker
  const fill = document.getElementById('meter-fill');
  const text = document.getElementById('shipping-meter-text');
  
  if (subtotal === 0) {
    fill.style.width = '0%';
    text.innerText = 'Add items to get FREE shipping!';
  } else if (discountedSubtotal >= FREE_SHIPPING_THRESHOLD) {
    fill.style.width = '100%';
    text.innerHTML = '🎉 You qualify for <strong>FREE Shipping!</strong>';
  } else {
    const needed = FREE_SHIPPING_THRESHOLD - Math.round(discountedSubtotal);
    const pct = (discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100;
    fill.style.width = `${pct}%`;
    text.innerHTML = `Add <strong>₹${needed}</strong> more to unlock FREE shipping!`;
  }

  // Enable/Disable checkout button
  document.getElementById('checkout-btn').disabled = cart.length === 0;
}

function renderCartDrawerItems() {
  const list = document.getElementById('cart-items-list');
  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = `
      <div class="cart-empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="10" cy="20.5" r="1"></circle>
          <circle cx="18" cy="20.5" r="1"></circle>
          <path d="M2.5 2.5h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6l2.1-8.4H5.6"></path>
        </svg>
        <p>Your cart is empty.</p>
        <button class="btn btn-secondary start-shopping-btn" onclick="closeCartDrawer(); window.location.hash='shop'; document.querySelector('[data-tab=&quot;shop&quot;]').click();">Start Shopping</button>
      </div>
    `;
    return;
  }

  list.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        <img src="${item.product.image}" alt="${item.product.title}">
      </div>
      <div class="cart-item-details">
        <h4 class="cart-item-title">${item.product.title}</h4>
        <span class="cart-item-price">₹${item.product.price}</span>
        <div class="cart-item-controls">
          <div class="quantity-selector">
            <button class="qty-btn" onclick="updateQty(${item.product.id}, -1)">-</button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn" onclick="updateQty(${item.product.id}, 1)">+</button>
          </div>
          <button class="remove-item-btn" onclick="removeCartItem(${item.product.id})">Remove</button>
        </div>
      </div>
    </div>
  `).join('');
}

window.updateQty = function(productId, delta) {
  const item = cart.find(i => i.product.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeCartItem(productId);
  } else {
    updateCartState();
  }
};

window.removeCartItem = function(productId) {
  cart = cart.filter(item => item.product.id !== productId);
  updateCartState();
};

function openCartDrawer() {
  document.getElementById('cart-overlay').classList.add('open');
  document.body.style.overflow = 'hidden'; // Lock page scroll
}

function closeCartDrawer() {
  document.getElementById('cart-overlay').classList.remove('open');
  document.body.style.overflow = ''; // Unlock page scroll
}

// Promo Code Event
function initPromoCodeForm() {
  const form = document.getElementById('promo-form');
  const input = document.getElementById('promo-input');
  const feedback = document.getElementById('promo-feedback');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = input.value.trim().toUpperCase();

    if (code === 'NEATLIVING') {
      appliedDiscount = 10;
      feedback.innerText = 'Promo code applied: 10% Off!';
      feedback.className = 'promo-feedback success';
      updateCartState();
    } else {
      feedback.innerText = 'Invalid promo code.';
      feedback.className = 'promo-feedback error';
    }
  });
}

// 7. PRODUCT QUICK VIEW MODAL
window.openQuickView = function(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const modalContent = document.getElementById('modal-product-content');
  const modalOverlay = document.getElementById('quickview-modal');

  modalContent.innerHTML = `
    <div class="modal-img-area">
      <img src="${product.image}" alt="${product.title}">
    </div>
    <div class="modal-info-area">
      <span class="product-category">${product.category}</span>
      <h2 class="modal-title">${product.title}</h2>
      
      <div class="product-rating" style="margin-bottom: 12px;">
        <div class="rating-stars">
          ${renderRatingStars(product.rating)}
        </div>
        <span class="rating-count">(${product.reviews} reviews)</span>
      </div>

      <span class="modal-price">₹${product.price}</span>
      <p class="modal-desc">${product.description}</p>
      
      <div class="modal-specs">
        <h5>Product Specifications</h5>
        <ul>
          ${product.specs.map(spec => `<li>• ${spec}</li>`).join('')}
        </ul>
      </div>

      <div class="modal-actions">
        <button class="btn btn-primary btn-block" onclick="addToCart(${product.id}); closeModal();">Add To Cart</button>
      </div>
    </div>
  `;

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeModal = function() {
  document.querySelectorAll('.modal-overlay').forEach(modal => modal.classList.remove('open'));
  document.body.style.overflow = '';
};

// 8. INTERACTIVE BEFORE/AFTER CLUTTER COMPARISON SLIDER
function initBeforeAfterSlider() {
  const slider = document.getElementById('clutter-slider');
  const beforeImgWrap = document.getElementById('before-img-wrap');
  const handle = document.getElementById('slider-handle');

  if (!slider || !beforeImgWrap || !handle) return;

  let isDragging = false;

  function updateSliderPosition(xCoord) {
    const rect = slider.getBoundingClientRect();
    const x = xCoord - rect.left;
    let percentage = (x / rect.width) * 100;
    
    // Clamp values
    percentage = Math.max(0, Math.min(100, percentage));
    
    slider.style.setProperty('--position', `${percentage}%`);
  }

  // Desktop events
  slider.addEventListener('mousedown', (e) => {
    isDragging = true;
    updateSliderPosition(e.clientX);
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSliderPosition(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Mobile events (Touch)
  slider.addEventListener('touchstart', (e) => {
    isDragging = true;
    updateSliderPosition(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    updateSliderPosition(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });
}

// 9. HERO CAROUSEL SLIDESHOW
function initHeroCarousel() {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  if (slides.length === 0) return;

  let currentIndex = 0;
  let timer = null;

  function showSlide(index) {
    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === index);
      dots[idx].classList.toggle('active', idx === index);
    });
    currentIndex = index;
  }

  function nextSlide() {
    let nextIdx = (currentIndex + 1) % slides.length;
    showSlide(nextIdx);
  }

  function startAutoplay() {
    timer = setInterval(nextSlide, 5000);
  }

  function resetAutoplay() {
    clearInterval(timer);
    startAutoplay();
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      resetAutoplay();
    });
  });

  startAutoplay();
}

// 10. HOME VIEW CATEGORIES PILLS FILTERING
function initHomeCategoryPills() {
  const pills = document.querySelectorAll('.category-pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.getAttribute('data-filter');
      renderBestsellers(filter);
    });
  });
}

// 11. GENERAL FORMS & MOCK SUBMISSIONS
function initForms() {
  // Newsletter Sub
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterSuccess = document.getElementById('newsletter-success');
  if (newsletterForm && newsletterSuccess) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newsletterSuccess.classList.add('active');
      newsletterForm.reset();
      
      // hide after 4 seconds
      setTimeout(() => {
        newsletterSuccess.classList.remove('active');
      }, 4000);
    });
  }

  // Contact Form
  const contactForm = document.getElementById('contact-form');
  const contactSuccess = document.getElementById('contact-success');
  const resetContactBtn = document.getElementById('reset-contact-btn');
  if (contactForm && contactSuccess) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactSuccess.classList.add('active');
    });

    resetContactBtn.addEventListener('click', () => {
      contactSuccess.classList.remove('active');
      contactForm.reset();
    });
  }

  // Checkout Button Mock Action
  const checkoutBtn = document.getElementById('checkout-btn');
  const checkoutModal = document.getElementById('checkout-modal');
  const successDoneBtn = document.getElementById('success-done-btn');

  if (checkoutBtn && checkoutModal && successDoneBtn) {
    checkoutBtn.addEventListener('click', () => {
      closeCartDrawer();
      checkoutModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    successDoneBtn.addEventListener('click', () => {
      // Clear Cart
      cart = [];
      appliedDiscount = 0;
      document.getElementById('promo-input').value = '';
      const feedback = document.getElementById('promo-feedback');
      if (feedback) feedback.innerText = '';
      updateCartState();
      
      checkoutModal.classList.remove('open');
      document.body.style.overflow = '';
      
      // Redirect back home
      window.location.hash = 'home';
      document.querySelector('[data-tab="home"]').click();
    });
  }
}

// 12. UTILITIES AND UI STATE TRIGGERS
function initHeaderTriggers() {
  // Search Overlay
  const searchTrigger = document.getElementById('search-trigger');
  const closeSearch = document.getElementById('close-search');
  const searchOverlay = document.getElementById('search-overlay');
  
  if (searchTrigger && searchOverlay) {
    searchTrigger.addEventListener('click', () => {
      searchOverlay.classList.add('open');
      document.getElementById('search-input').focus();
    });
    
    closeSearch.addEventListener('click', () => {
      searchOverlay.classList.remove('open');
    });

    // Handle tag clicks
    document.querySelectorAll('.search-tag').forEach(tag => {
      tag.addEventListener('click', () => {
        searchOverlay.classList.remove('open');
        const term = tag.getAttribute('data-search');
        
        // Go to shop and filter
        window.location.hash = 'shop';
        document.querySelector('[data-tab="shop"]').click();
        
        // Apply search query mock
        document.getElementById('sort-select').value = 'default';
        resetFilters();
        
        // Let's filter the grid by category or search word
        const matched = products.filter(p => p.title.toLowerCase().includes(term.toLowerCase()));
        const grid = document.getElementById('shop-products-grid');
        if (grid) {
          grid.innerHTML = matched.map(createProductCardMarkup).join('');
          document.getElementById('results-count').innerText = `Showing ${matched.length} search results for "${term}"`;
        }
      });
    });
  }

  // Cart Drawer triggers
  const cartTrigger = document.getElementById('cart-trigger');
  const closeCart = document.getElementById('close-cart');
  const cartOverlay = document.getElementById('cart-overlay');

  if (cartTrigger && closeCart && cartOverlay) {
    cartTrigger.addEventListener('click', openCartDrawer);
    closeCart.addEventListener('click', closeCartDrawer);
    
    // Close on clicking backdrop
    cartOverlay.addEventListener('click', (e) => {
      if (e.target === cartOverlay) closeCartDrawer();
    });
  }

  // Mobile Menu drawer
  const mobTrigger = document.getElementById('mobile-menu-trigger');
  const closeMob = document.getElementById('close-mobile-drawer');
  const mobOverlay = document.getElementById('mobile-drawer');

  if (mobTrigger && mobOverlay && closeMob) {
    mobTrigger.addEventListener('click', () => {
      mobOverlay.classList.add('open');
    });
    closeMob.addEventListener('click', closeMobileDrawer);
    mobOverlay.addEventListener('click', (e) => {
      if (e.target === mobOverlay) closeMobileDrawer();
    });
  }
}

function closeMobileDrawer() {
  const mobOverlay = document.getElementById('mobile-drawer');
  if (mobOverlay) mobOverlay.classList.remove('open');
}

// Modal closing helpers
document.querySelectorAll('.modal-overlay').forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeCartDrawer();
    const searchOverlay = document.getElementById('search-overlay');
    if (searchOverlay) searchOverlay.classList.remove('open');
  }
});


// 13. INITIALIZE APP ON LOAD
document.addEventListener('DOMContentLoaded', () => {
  // Load saved cart if any
  const saved = localStorage.getItem('nookra_cart');
  if (saved) {
    try {
      cart = JSON.parse(saved);
    } catch(e) {
      cart = [];
    }
  }

  initNavigation();
  renderBestsellers();
  renderShopProducts();
  initShopFilters();
  initPromoCodeForm();
  initBeforeAfterSlider();
  initHeroCarousel();
  initHomeCategoryPills();
  initForms();
  initHeaderTriggers();
  updateCartState(); // Sync UI with cart values
});
