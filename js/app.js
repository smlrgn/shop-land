/**
 * VOGUE VAULT - E-Commerce Frontend
 * Pure Vanilla JavaScript with AJAX
 */

// =============================================
// State Management
// =============================================
const state = {
    products: [],
    filteredProducts: [],
    cart: JSON.parse(localStorage.getItem('voguevault_cart')) || [],
    currentCategory: 'all',
    searchQuery: '',
    selectedProduct: null,
    quantity: 1
};

// =============================================
// DOM Elements
// =============================================
const elements = {
    loadingScreen: document.getElementById('loadingScreen'),
    productsGrid: document.getElementById('productsGrid'),
    productsLoading: document.getElementById('productsLoading'),
    cartBtn: document.getElementById('cartBtn'),
    cartCount: document.getElementById('cartCount'),
    cartSidebar: document.getElementById('cartSidebar'),
    cartOverlay: document.getElementById('cartOverlay'),
    cartClose: document.getElementById('cartClose'),
    cartItems: document.getElementById('cartItems'),
    cartEmpty: document.getElementById('cartEmpty'),
    cartFooter: document.getElementById('cartFooter'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    searchInput: document.getElementById('searchInput'),
    navLinks: document.querySelectorAll('.nav-link'),
    productModal: document.getElementById('productModal'),
    modalOverlay: document.getElementById('modalOverlay'),
    modalClose: document.getElementById('modalClose'),
    modalImage: document.getElementById('modalImage'),
    modalCategory: document.getElementById('modalCategory'),
    modalTitle: document.getElementById('modalTitle'),
    modalRating: document.getElementById('modalRating'),
    modalDescription: document.getElementById('modalDescription'),
    modalPrice: document.getElementById('modalPrice'),
    modalAddBtn: document.getElementById('modalAddBtn'),
    qtyMinus: document.getElementById('qtyMinus'),
    qtyPlus: document.getElementById('qtyPlus'),
    qtyValue: document.getElementById('qtyValue'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toastMessage')
};

// =============================================
// AJAX Functions
// =============================================

/**
 * Make an AJAX GET request
 * @param {string} url - The URL to fetch
 * @returns {Promise} - Promise resolving to JSON data
 */
function ajaxGet(url) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', url, true);
        xhr.setRequestHeader('Content-Type', 'application/json');
        
        xhr.onreadystatechange = function() {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status >= 200 && xhr.status < 300) {
                    try {
                        const data = JSON.parse(xhr.responseText);
                        resolve(data);
                    } catch (e) {
                        reject(new Error('Invalid JSON response'));
                    }
                } else {
                    reject(new Error(`HTTP Error: ${xhr.status}`));
                }
            }
        };
        
        xhr.onerror = function() {
            reject(new Error('Network error'));
        };
        
        xhr.send();
    });
}

/**
 * Fetch all products from API
 */
async function fetchProducts() {
    try {
        // Using Fake Store API
        const products = await ajaxGet('https://fakestoreapi.com/products');
        state.products = products;
        state.filteredProducts = products;
        hideLoading();
        renderProducts();
    } catch (error) {
        console.error('Failed to fetch products:', error);
        // Use fallback mock data if API fails
        useMockData();
    }
}

/**
 * Fallback mock data if API is unavailable
 */
function useMockData() {
    state.products = [
        {
            id: 1,
            title: "Premium Cotton T-Shirt",
            price: 49.99,
            description: "A premium quality cotton t-shirt with a modern fit. Perfect for everyday wear with exceptional comfort and durability.",
            category: "men's clothing",
            image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg",
            rating: { rate: 4.5, count: 120 }
        },
        {
            id: 2,
            title: "Elegant Gold Bracelet",
            price: 168.00,
            description: "Handcrafted gold-plated bracelet with intricate detailing. A timeless piece that adds elegance to any outfit.",
            category: "jewelery",
            image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg",
            rating: { rate: 4.8, count: 89 }
        },
        {
            id: 3,
            title: "Wireless Bluetooth Headphones",
            price: 199.99,
            description: "Premium wireless headphones with active noise cancellation and 30-hour battery life. Crystal clear sound quality.",
            category: "electronics",
            image: "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg",
            rating: { rate: 4.6, count: 234 }
        },
        {
            id: 4,
            title: "Floral Summer Dress",
            price: 89.99,
            description: "Beautiful floral print summer dress made from lightweight breathable fabric. Perfect for warm weather occasions.",
            category: "women's clothing",
            image: "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_.jpg",
            rating: { rate: 4.7, count: 156 }
        }
    ];
    state.filteredProducts = state.products;
    hideLoading();
    renderProducts();
}

// =============================================
// Rendering Functions
// =============================================

/**
 * Render products grid
 */
function renderProducts() {
    elements.productsGrid.innerHTML = '';
    
    state.filteredProducts.forEach(product => {
        const card = createProductCard(product);
        elements.productsGrid.appendChild(card);
    });
}

/**
 * Create a product card element
 * @param {Object} product - Product data
 * @returns {HTMLElement} - Product card element
 */
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.productId = product.id;
    
    const stars = generateStars(product.rating.rate);
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.title}" loading="lazy">
            ${product.rating.rate >= 4.5 ? '<span class="product-badge">Popular</span>' : ''}
            <button class="product-wishlist" onclick="event.stopPropagation()">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>
        </div>
        <div class="product-info">
            <span class="product-category">${product.category}</span>
            <h3 class="product-name">${product.title}</h3>
            <div class="product-rating">
                ${stars}
                <span>(${product.rating.count})</span>
            </div>
            <div class="product-footer">
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <button class="product-add-btn" onclick="event.stopPropagation(); quickAddToCart(${product.id})">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                </button>
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => openProductModal(product));
    
    return card;
}

/**
 * Generate star rating HTML
 * @param {number} rating - Rating value
 * @returns {string} - HTML string for stars
 */
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += `<svg class="star-filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
        } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
            stars += `<svg class="star-filled" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
        } else {
            stars += `<svg class="star-empty" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
        }
    }
    return stars;
}

/**
 * Render cart items
 */
function renderCart() {
    elements.cartItems.innerHTML = '';
    
    if (state.cart.length === 0) {
        elements.cartEmpty.classList.remove('hidden');
        elements.cartFooter.classList.add('hidden');
        elements.cartItems.style.display = 'none';
    } else {
        elements.cartEmpty.classList.add('hidden');
        elements.cartFooter.classList.remove('hidden');
        elements.cartItems.style.display = 'block';
        
        state.cart.forEach(item => {
            const cartItem = createCartItem(item);
            elements.cartItems.appendChild(cartItem);
        });
        
        updateCartTotal();
    }
    
    updateCartCount();
}

/**
 * Create a cart item element
 * @param {Object} item - Cart item data
 * @returns {HTMLElement} - Cart item element
 */
function createCartItem(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';
    
    div.innerHTML = `
        <div class="cart-item-image">
            <img src="${item.image}" alt="${item.title}">
        </div>
        <div class="cart-item-details">
            <h4 class="cart-item-name">${item.title}</h4>
            <span class="cart-item-price">$${item.price.toFixed(2)}</span>
            <div class="cart-item-actions">
                <button class="cart-qty-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">−</button>
                <span class="cart-item-qty">${item.quantity}</span>
                <button class="cart-qty-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
        </button>
    `;
    
    return div;
}

// =============================================
// Cart Functions
// =============================================

/**
 * Add product to cart
 * @param {Object} product - Product to add
 * @param {number} quantity - Quantity to add
 */
function addToCart(product, quantity = 1) {
    const existingItem = state.cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        state.cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    saveCart();
    renderCart();
    bumpCartCount();
    showToast('Added to cart!');
}

/**
 * Quick add to cart from product card
 * @param {number} productId - Product ID
 */
function quickAddToCart(productId) {
    const product = state.products.find(p => p.id === productId);
    if (product) {
        addToCart(product, 1);
    }
}

/**
 * Update cart item quantity
 * @param {number} productId - Product ID
 * @param {number} newQuantity - New quantity
 */
function updateCartQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = state.cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        renderCart();
    }
}

/**
 * Remove item from cart
 * @param {number} productId - Product ID
 */
function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
    showToast('Removed from cart');
}

/**
 * Save cart to localStorage
 */
function saveCart() {
    localStorage.setItem('voguevault_cart', JSON.stringify(state.cart));
}

/**
 * Update cart count badge
 */
function updateCartCount() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartCount.textContent = totalItems;
}

/**
 * Bump animation for cart count
 */
function bumpCartCount() {
    elements.cartCount.classList.add('bump');
    setTimeout(() => elements.cartCount.classList.remove('bump'), 300);
}

/**
 * Update cart total
 */
function updateCartTotal() {
    const total = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    elements.cartTotal.textContent = `$${total.toFixed(2)}`;
}

// =============================================
// Modal Functions
// =============================================

/**
 * Open product modal
 * @param {Object} product - Product data
 */
function openProductModal(product) {
    state.selectedProduct = product;
    state.quantity = 1;
    
    elements.modalImage.src = product.image;
    elements.modalImage.alt = product.title;
    elements.modalCategory.textContent = product.category;
    elements.modalTitle.textContent = product.title;
    elements.modalDescription.textContent = product.description;
    elements.modalPrice.textContent = `$${product.price.toFixed(2)}`;
    elements.qtyValue.textContent = 1;
    
    const stars = generateStars(product.rating.rate);
    elements.modalRating.innerHTML = `${stars}<span>${product.rating.rate} (${product.rating.count} reviews)</span>`;
    
    elements.productModal.classList.add('active');
    elements.modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * Close product modal
 */
function closeProductModal() {
    elements.productModal.classList.remove('active');
    elements.modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    state.selectedProduct = null;
}

// =============================================
// Cart Sidebar Functions
// =============================================

/**
 * Open cart sidebar
 */
function openCart() {
    elements.cartSidebar.classList.add('active');
    elements.cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

/**
 * Close cart sidebar
 */
function closeCart() {
    elements.cartSidebar.classList.remove('active');
    elements.cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// =============================================
// Filter & Search Functions
// =============================================

/**
 * Filter products by category
 * @param {string} category - Category to filter by
 */
function filterByCategory(category) {
    state.currentCategory = category;
    applyFilters();
}

/**
 * Search products
 * @param {string} query - Search query
 */
function searchProducts(query) {
    state.searchQuery = query.toLowerCase().trim();
    applyFilters();
}

/**
 * Apply all filters
 */
function applyFilters() {
    let filtered = state.products;
    
    // Category filter
    if (state.currentCategory !== 'all') {
        filtered = filtered.filter(p => p.category === state.currentCategory);
    }
    
    // Search filter
    if (state.searchQuery) {
        filtered = filtered.filter(p => 
            p.title.toLowerCase().includes(state.searchQuery) ||
            p.description.toLowerCase().includes(state.searchQuery) ||
            p.category.toLowerCase().includes(state.searchQuery)
        );
    }
    
    state.filteredProducts = filtered;
    renderProducts();
}

// =============================================
// UI Helper Functions
// =============================================

/**
 * Hide loading state
 */
function hideLoading() {
    elements.productsLoading.classList.add('hidden');
    setTimeout(() => {
        elements.loadingScreen.classList.add('hidden');
    }, 500);
}

/**
 * Show toast notification
 * @param {string} message - Message to display
 */
function showToast(message) {
    elements.toastMessage.textContent = message;
    elements.toast.classList.add('active');
    
    setTimeout(() => {
        elements.toast.classList.remove('active');
    }, 2500);
}

/**
 * Scroll to products section
 */
function scrollToProducts() {
    document.getElementById('productsSection').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// =============================================
// Event Listeners
// =============================================

function initEventListeners() {
    // Cart buttons
    elements.cartBtn.addEventListener('click', openCart);
    elements.cartClose.addEventListener('click', closeCart);
    elements.cartOverlay.addEventListener('click', closeCart);
    
    // Modal
    elements.modalClose.addEventListener('click', closeProductModal);
    elements.modalOverlay.addEventListener('click', closeProductModal);
    
    // Modal quantity
    elements.qtyMinus.addEventListener('click', () => {
        if (state.quantity > 1) {
            state.quantity--;
            elements.qtyValue.textContent = state.quantity;
        }
    });
    
    elements.qtyPlus.addEventListener('click', () => {
        state.quantity++;
        elements.qtyValue.textContent = state.quantity;
    });
    
    // Modal add to cart
    elements.modalAddBtn.addEventListener('click', () => {
        if (state.selectedProduct) {
            addToCart(state.selectedProduct, state.quantity);
            closeProductModal();
        }
    });
    
    // Navigation links
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            elements.navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            filterByCategory(link.dataset.category);
        });
    });
    
    // Search input
    let searchTimeout;
    elements.searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            searchProducts(e.target.value);
        }, 300);
    });
    
    // Checkout button
    elements.checkoutBtn.addEventListener('click', () => {
        showToast('Checkout coming soon!');
    });
    
    // Keyboard events
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeProductModal();
            closeCart();
        }
    });
}

// =============================================
// Initialize App
// =============================================

document.addEventListener('DOMContentLoaded', () => {
    initEventListeners();
    fetchProducts();
    renderCart();
});

// Make functions available globally for inline handlers
window.quickAddToCart = quickAddToCart;
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;
window.scrollToProducts = scrollToProducts;
