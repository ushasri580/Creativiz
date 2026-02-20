// ========================================
// NOVACART - JAVASCRIPT FUNCTIONALITY
// Cart Management, Filtering, Notifications
// ========================================

// ===== PRODUCT DATA WITH IMAGES =====
const products = [
    // Electronics
    { 
        id: 1, 
        name: "Premium Wireless Headphones", 
        category: "electronics", 
        price: 299, 
        original: 399, 
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },
    { 
        id: 2, 
        name: "Smart Watch Pro", 
        category: "electronics", 
        price: 249, 
        original: 349, 
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },
    { 
        id: 3, 
        name: "4K Webcam", 
        category: "electronics", 
        price: 179, 
        original: 249, 
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=500&fit=crop",
        rating: "★★★★☆" 
    },
    { 
        id: 4, 
        name: "Bluetooth Speaker", 
        category: "electronics", 
        price: 89, 
        original: 129, 
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },
    { 
        id: 5, 
        name: "USB-C Hub Pro", 
        category: "electronics", 
        price: 79, 
        original: 119, 
        image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop",
        rating: "★★★★☆" 
    },
    { 
        id: 6, 
        name: "Wireless Charging Pad", 
        category: "electronics", 
        price: 49, 
        original: 79, 
        image: "https://images.unsplash.com/photo-1591290619552-76a18be2d9ab?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },

    // Fashion
    { 
        id: 7, 
        name: "Premium Cotton T-Shirt", 
        category: "fashion", 
        price: 49, 
        original: 79, 
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
        rating: "★★★★☆" 
    },
    { 
        id: 8, 
        name: "Elegant Winter Jacket", 
        category: "fashion", 
        price: 189, 
        original: 299, 
        image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },
    { 
        id: 9, 
        name: "Designer Sunglasses", 
        category: "fashion", 
        price: 159, 
        original: 249, 
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },
    { 
        id: 10, 
        name: "Luxury Silk Scarf", 
        category: "fashion", 
        price: 79, 
        original: 129, 
        image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=500&fit=crop",
        rating: "★★★★☆" 
    },
    { 
        id: 11, 
        name: "Premium Jeans", 
        category: "fashion", 
        price: 99, 
        original: 149, 
        image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },
    { 
        id: 12, 
        name: "Leather Crossbody Bag", 
        category: "fashion", 
        price: 139, 
        original: 199, 
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop",
        rating: "★★★★☆" 
    },

    // Home & Decor
    { 
        id: 13, 
        name: "Minimalist Wall Clock", 
        category: "home", 
        price: 69, 
        original: 99, 
        image: "https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },
    { 
        id: 14, 
        name: "Decorative Vase Set", 
        category: "home", 
        price: 89, 
        original: 139, 
        image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=500&h=500&fit=crop",
        rating: "★★★★☆" 
    },
    { 
        id: 15, 
        name: "Luxury Throw Pillow", 
        category: "home", 
        price: 59, 
        original: 89, 
        image: "https://images.unsplash.com/photo-1584100936595-c6920ef01ae2?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },
    { 
        id: 16, 
        name: "LED Table Lamp", 
        category: "home", 
        price: 79, 
        original: 119, 
        image: "https://images.unsplash.com/photo-1578482326579-5d1d3d974793?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },
    { 
        id: 17, 
        name: "Premium Area Rug", 
        category: "home", 
        price: 199, 
        original: 299, 
        image: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=500&h=500&fit=crop",
        rating: "★★★★☆" 
    },
    { 
        id: 18, 
        name: "Scented Candle Set", 
        category: "home", 
        price: 44, 
        original: 69, 
        image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },

    // Jewelry
    { 
        id: 19, 
        name: "Diamond Engagement Ring", 
        category: "jewelry", 
        price: 1299, 
        original: 1999, 
        image: "https://images.unsplash.com/photo-1515562141207-6811bcb33eaf?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },
    { 
        id: 20, 
        name: "Gold Necklace", 
        category: "jewelry", 
        price: 299, 
        original: 449, 
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },
    { 
        id: 21, 
        name: "Pearl Earrings", 
        category: "jewelry", 
        price: 199, 
        original: 299, 
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=500&fit=crop",
        rating: "★★★★☆" 
    },
    { 
        id: 22, 
        name: "Silver Bracelet", 
        category: "jewelry", 
        price: 129, 
        original: 199, 
        image: "https://images.unsplash.com/photo-1537632066927-ab7c9ab60908?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },
    { 
        id: 23, 
        name: "Luxury Watch", 
        category: "jewelry", 
        price: 449, 
        original: 699, 
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500&h=500&fit=crop",
        rating: "★★★★★" 
    },
    { 
        id: 24, 
        name: "Gemstone Pendant", 
        category: "jewelry", 
        price: 249, 
        original: 399, 
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=500&fit=crop",
        rating: "★★★★☆" 
    },
];

// ===== CART MANAGEMENT =====
class CartManager {
    constructor() {
        this.loadCart();
    }

    loadCart() {
        try {
            const saved = localStorage.getItem('novacart_cart');
            this.cart = saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('Error loading cart:', e);
            this.cart = [];
        }
    }

    saveCart() {
        try {
            localStorage.setItem('novacart_cart', JSON.stringify(this.cart));
            this.updateCartBadge();
        } catch (e) {
            console.error('Error saving cart:', e);
        }
    }

    addItem(product) {
        const existing = this.cart.find(item => item.id === product.id);
        
        if (existing) {
            existing.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }
        
        this.saveCart();
        showToast(`${product.name} added to cart!`);
    }

    removeItem(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        showToast('Item removed from cart');
    }

    updateQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
        }
    }

    getTotal() {
        return this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    getTax() {
        return this.getTotal() * 0.1;
    }

    getFinalTotal() {
        return this.getTotal() + 15 + this.getTax(); // 15 = shipping
    }

    getCartCount() {
        return this.cart.reduce((sum, item) => sum + item.quantity, 0);
    }

    updateCartBadge() {
        const badge = document.getElementById('cartBadge');
        if (badge) {
            const count = this.getCartCount();
            badge.textContent = count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        }
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
    }
}

// ===== GLOBAL CART INSTANCE =====
const cartManager = new CartManager();

// ===== NOTIFICATIONS =====
function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// ===== THEME TOGGLE (FIXED) =====
function initThemeToggle() {
    const themeToggles = document.querySelectorAll('.theme-toggle');
    
    // Load saved theme preference
    const savedTheme = localStorage.getItem('novacart_theme') || 'dark';
    
    // Apply saved theme on page load
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        updateThemeIcons('light');
    } else {
        document.body.classList.remove('light-mode');
        updateThemeIcons('dark');
    }
    
    // Add click listeners to all theme toggle buttons
    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const isLightMode = document.body.classList.toggle('light-mode');
            const newTheme = isLightMode ? 'light' : 'dark';
            localStorage.setItem('novacart_theme', newTheme);
            updateThemeIcons(newTheme);
        });
    });
}

// Helper function to update all theme icons
function updateThemeIcons(theme) {
    const themeToggles = document.querySelectorAll('.theme-toggle');
    themeToggles.forEach(toggle => {
        toggle.textContent = theme === 'light' ? '🌙' : '🌞';
    });
}

// ===== HAMBURGER MENU =====
function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger?.addEventListener('click', (e) => {
        e.stopPropagation();
        navMenu?.classList.toggle('active');
    });
    
    // Close menu when a link is clicked
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu?.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar')) {
            navMenu?.classList.remove('active');
        }
    });
}

// ===== ACTIVE NAV LINK =====
function updateActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ===== SHOP PAGE FUNCTIONS =====
function renderProducts(productsToRender = products) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    
    grid.innerHTML = productsToRender.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-category">${product.category}</div>
                <div class="product-rating">${product.rating}</div>
                <div class="product-price">
                    <span class="price-current">$${product.price}</span>
                    <span class="price-original">$${product.original}</span>
                </div>
                <button class="btn btn-primary" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cartManager.addItem(product);
        // Redirect to cart page
        setTimeout(() => {
            window.location.href = 'cart.html';
        }, 500);
    }
}

// ===== FILTER & SORT FUNCTIONALITY =====
function initFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const priceValue = document.getElementById('priceValue');
    const sortFilter = document.getElementById('sortFilter');
    const resetBtn = document.getElementById('resetFilters');
    
    if (!categoryFilter) return; // Not on shop page
    
    // Initial render
    renderProducts(products);
    
    // Category filter
    categoryFilter?.addEventListener('change', applyFilters);
    
    // Price filter
    priceFilter?.addEventListener('input', (e) => {
        priceValue.textContent = `$${e.target.value}`;
        applyFilters();
    });
    
    // Sort filter
    sortFilter?.addEventListener('change', applyFilters);
    
    // Reset button
    resetBtn?.addEventListener('click', () => {
        categoryFilter.value = '';
        priceFilter.value = '500';
        sortFilter.value = 'featured';
        priceValue.textContent = '$500';
        renderProducts(products);
    });
}

function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    let filtered = [...products];
    
    // Category filter
    if (categoryFilter.value) {
        filtered = filtered.filter(p => p.category === categoryFilter.value);
    }
    
    // Price filter
    const maxPrice = parseInt(priceFilter.value);
    filtered = filtered.filter(p => p.price <= maxPrice);
    
    // Sorting
    const sortValue = sortFilter.value;
    if (sortValue === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'newest') {
        filtered.reverse();
    }
    
    renderProducts(filtered);
}

// ===== CART PAGE FUNCTIONS =====
function renderCart() {
    const emptyState = document.getElementById('emptyCartState');
    const cartContent = document.getElementById('cartContent');
    
    if (!emptyState || !cartContent) return; // Not on cart page
    
    if (cartManager.cart.length === 0) {
        emptyState.style.display = 'block';
        cartContent.style.display = 'none';
        return;
    }
    
    emptyState.style.display = 'none';
    cartContent.style.display = 'grid';
    
    // Render cart items
    const cartItems = document.getElementById('cartItems');
    cartItems.innerHTML = cartManager.cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p class="cart-item-price">$${item.price}</p>
            </div>
            <div class="item-quantity">
                <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');
    
    // Update summary
    const subtotal = cartManager.getTotal();
    const tax = cartManager.getTax();
    const shipping = 15;
    const total = cartManager.getFinalTotal();
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

function updateQuantity(productId, quantity) {
    if (quantity < 1) {
        removeFromCart(productId);
        return;
    }
    cartManager.updateQuantity(productId, quantity);
    renderCart();
}

function removeFromCart(productId) {
    cartManager.removeItem(productId);
    renderCart();
}

// ===== CHECKOUT FUNCTIONS =====
function initCheckout() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutModal = document.getElementById('checkoutModal');
    const closeModal = document.getElementById('closeModal');
    const completeCheckoutBtn = document.getElementById('completeCheckoutBtn');
    const continueShoppingBtn = document.getElementById('continueShoppingBtn');
    const confirmationModal = document.getElementById('confirmationModal');
    
    if (!checkoutBtn) return; // Not on cart page
    
    checkoutBtn.addEventListener('click', () => {
        const total = cartManager.getFinalTotal();
        document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}`;
        checkoutModal.style.display = 'flex';
    });
    
    closeModal?.addEventListener('click', () => {
        checkoutModal.style.display = 'none';
    });
    
    continueShoppingBtn?.addEventListener('click', () => {
        checkoutModal.style.display = 'none';
    });
    
    completeCheckoutBtn?.addEventListener('click', () => {
        checkoutModal.style.display = 'none';
        
        // Simulate order processing
        setTimeout(() => {
            const orderNumber = Math.random().toString().substr(2, 6).padStart(6, '0');
            document.getElementById('orderNumber').textContent = orderNumber;
            confirmationModal.style.display = 'flex';
            
            // Clear cart after successful checkout
            cartManager.clearCart();
            
            // Redirect after 3 seconds
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 3000);
        }, 1000);
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === checkoutModal) {
            checkoutModal.style.display = 'none';
        }
        if (e.target === confirmationModal) {
            confirmationModal.style.display = 'none';
        }
    });
}

// ===== DEALS PAGE COUNTDOWN =====
function initCountdown() {
    const updateCountdown = () => {
        const now = new Date().getTime();
        const countDownDate = new Date(now + 5 * 24 * 60 * 60 * 1000).getTime();
        
        const interval = setInterval(() => {
            const distance = countDownDate - new Date().getTime();
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            const daysEl = document.getElementById('days');
            const hoursEl = document.getElementById('hours');
            const minutesEl = document.getElementById('minutes');
            const secondsEl = document.getElementById('seconds');
            
            if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
            if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
            if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
            if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
            
            if (distance < 0) {
                clearInterval(interval);
                if (daysEl) daysEl.textContent = '00';
                if (hoursEl) hoursEl.textContent = '00';
                if (minutesEl) minutesEl.textContent = '00';
                if (secondsEl) secondsEl.textContent = '00';
            }
        }, 1000);
    };
    
    updateCountdown();
}

// ===== FLASH DEALS =====
function renderFlashDeals() {
    const flashGrid = document.getElementById('flashDealsGrid');
    if (!flashGrid) return;
    
    const flashDeals = products.slice(0, 8);
    
    flashGrid.innerHTML = flashDeals.map(product => `
        <div class="flash-deal-card">
            <div class="flash-deal-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="flash-deal-title">${product.name}</div>
            <div class="flash-deal-price">$${product.price}</div>
            <button class="btn btn-small btn-primary" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join('');
}

// ===== RECOMMENDED PRODUCTS =====
function renderRecommended() {
    const recommended = document.getElementById('recommendedProducts');
    if (!recommended) return;
    
    const recommendedProducts = products.slice(0, 4);
    
    recommended.innerHTML = recommendedProducts.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-category">${product.category}</div>
                <div class="product-rating">${product.rating}</div>
                <div class="product-price">
                    <span class="price-current">$${product.price}</span>
                    <span class="price-original">$${product.original}</span>
                </div>
                <button class="btn btn-primary" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// ===== INITIALIZATION =====
function init() {
    // Initialize on all pages
    initThemeToggle();
    initHamburgerMenu();
    updateActiveNav();
    cartManager.updateCartBadge();
    
    // Page-specific initialization
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'shop.html') {
        initFilters();
    } else if (currentPage === 'cart.html') {
        renderCart();
        initCheckout();
        renderRecommended();
    } else if (currentPage === 'deals.html') {
        renderFlashDeals();
        initCountdown();
    }
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}