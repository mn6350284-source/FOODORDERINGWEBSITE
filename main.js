// ============================================
// FOODIE WEBSITE - WITH SUPABASE AUTH
// ============================================

// Swiper initialization
var swiper = new Swiper(".mySwiper", {
    loop: true,
    navigation: {
        nextEl: "#next",
        prevEl: "#prev",
    },
});

// ============ GLOBAL VARIABLES ============

let cart = [];
let productList = [];

// ============ HELPER FUNCTIONS ============

// Use auth functions from auth.js
const { signUp, signIn, signOut, isLoggedIn, getCurrentUser, initAuth } = window.authFunctions;

// ============ PRODUCT MANAGEMENT ============

/**
 * Fetch products from Supabase or fallback to local JSON
 */
async function fetchProducts() {
    try {
        // Try to fetch from Supabase first
        if (typeof supabase !== 'undefined') {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('id', { ascending: true });

            if (!error && data && data.length > 0) {
                productList = data.map(product => ({
                    id: product.id,
                    name: product.name,
                    price: `$${parseFloat(product.price).toFixed(2)}`,
                    image: product.image_url || product.image,
                    description: product.description
                }));
                showcards();
                console.log('✅ Products loaded from Supabase');
                return productList;
            }
        }
        
        // Fallback to local JSON file
        console.log('📦 Loading products from local JSON...');
        const response = await fetch('product.json');
        productList = await response.json();
        showcards();
        console.log('✅ Products loaded from local file');
        return productList;
        
    } catch (error) {
        console.error('Error fetching products:', error);
        showMessage('Failed to load products', 'error');
        return [];
    }
}

/**
 * Display product cards
 */
const showcards = () => {
    const cardList = document.querySelector('.card-list');
    if (!cardList) return;
    
    cardList.innerHTML = '';
    
    if (productList.length === 0) {
        cardList.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No products available</p>';
        return;
    }
    
    productList.forEach(product => {
        const ordercard = document.createElement('div');
        ordercard.classList.add('order-card', 'fade-in');
        ordercard.innerHTML = `
            <div class="card-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='images/burger.png'">
            </div>
            <h4>${product.name}</h4>
            <h4 class="price">${product.price}</h4>
            <a href="#" class="btn add-to-cart-btn" data-id="${product.id}">Add to Cart</a>
        `;
        cardList.appendChild(ordercard);
    });
    
    // Add to cart button functionality
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
            }, 100);
            
            const productId = btn.dataset.id;
            const product = productList.find(p => p.id === productId);
            if (product) {
                addToCart(product);
            }
        });
    });
};

// ============ SHOPPING CART ============

function loadCart() {
    const savedCart = localStorage.getItem('foodie_cart');
    cart = savedCart ? JSON.parse(savedCart) : [];
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('foodie_cart', JSON.stringify(cart));
}

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    updateCartUI();
    showMessage('Item added to cart!', 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    showMessage('Item removed from cart', 'info');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function getCartTotal() {
    return cart.reduce((total, item) => {
        const price = parseFloat(item.price.replace('$', ''));
        return total + (price * item.quantity);
    }, 0);
}

function getCartItemsCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

function updateCartUI() {
    const cartValueEl = document.querySelector('.cart-value');
    const cartListEl = document.querySelector('.cart-list');
    const cartTotalEl = document.querySelector('.cart-total');
    
    if (cartValueEl) {
        cartValueEl.textContent = getCartItemsCount();
    }
    
    if (cartListEl) {
        const itemsHTML = cart.map(item => `
            <div class="item">
                <div class="item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div>
                    <h4>${item.name}</h4>
                    <h4 class="item-total">${item.price}</h4>
                </div>
                <div class="flex">
                    <a href="#" class="quantity-btn" data-id="${item.id}" data-action="decrease">
                        <i class="fa-solid fa-minus"></i>
                    </a>
                    <h4 class="quantity-value">${item.quantity}</h4>
                    <a href="#" class="quantity-btn" data-id="${item.id}" data-action="increase">
                        <i class="fa-solid fa-plus"></i>
                    </a>
                </div>
            </div>
        `).join('');
        
        const totalContainer = cartListEl.querySelector('.total-container');
        if (totalContainer) {
            const oldItems = cartListEl.querySelectorAll('.item');
            oldItems.forEach(item => item.remove());
            totalContainer.insertAdjacentHTML('beforebegin', itemsHTML);
        }
        
        const quantityBtns = cartListEl.querySelectorAll('.quantity-btn');
        quantityBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const id = btn.dataset.id;
                const action = btn.dataset.action;
                updateQuantity(id, action === 'increase' ? 1 : -1);
            });
        });
    }
    
    if (cartTotalEl) {
        cartTotalEl.textContent = `$${getCartTotal().toFixed(2)}`;
    }
}

// ============ ORDER MANAGEMENT ============

async function placeOrder() {
    try {
        if (cart.length === 0) {
            showMessage('Your cart is empty!', 'error');
            return false;
        }

        if (!isLoggedIn()) {
            showMessage('Please sign in to place an order', 'error');
            return false;
        }

        showMessage('Processing your order...', 'info');

        const user = getCurrentUser();
        const total = getCartTotal();

        // Create order
        const { data: orderData, error: orderError } = await supabase
            .from('orders')
            .insert([{
                user_id: user.id,
                total_price: total,
                status: 'pending'
            }])
            .select()
            .single();

        if (orderError) throw orderError;

        // Create order items
        const orderItems = cart.map(item => ({
            order_id: orderData.id,
            product_id: item.id,
            quantity: item.quantity,
            price: parseFloat(item.price.replace('$', ''))
        }));

        const { error: itemsError } = await supabase
            .from('order_items')
            .insert(orderItems);

        if (itemsError) throw itemsError;

        // Clear cart
        cart = [];
        saveCart();
        updateCartUI();

        showMessage(`Order placed successfully! Total: $${total.toFixed(2)}`, 'success');
        return true;

    } catch (error) {
        console.error('Order error:', error);
        showMessage('Order failed. Please try again.', 'error');
        return false;
    }
}

// ============ UI NOTIFICATIONS ============

function showMessage(message, type = 'info') {
    const existingMsg = document.querySelector('.toast-message');
    if (existingMsg) existingMsg.remove();
    
    const toast = document.createElement('div');
    toast.className = `toast-message toast-${type}`;
    toast.innerHTML = `
        <i class="fa-solid fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function updateUIForAuth() {
    const signInBtns = document.querySelectorAll('.desktop-action .btn, .mobile-menu .btn');
    const user = getCurrentUser();
    
    signInBtns.forEach(btn => {
        const btnText = btn.textContent.trim().toLowerCase();
        if (btnText.includes('sign in') || btnText.includes('logout') || btnText.includes('welcome')) {
            if (user) {
                btn.innerHTML = `Welcome, ${user.name.split(' ')[0]} <i class="fa-solid fa-right-from-bracket"></i>`;
                btn.onclick = async (e) => {
                    e.preventDefault();
                    const result = await signOut();
                    if (result.success) {
                        showMessage(result.message, 'info');
                    }
                };
            } else {
                btn.innerHTML = `sign in &nbsp; <i class="fa-solid fa-arrow-right-from-bracket"></i>`;
                btn.onclick = null;
            }
        }
    });
}

// ============ NAVIGATION ============

const navLinks = document.querySelectorAll('.navlist a, .mobile-menu a');
const menuBackdrop = document.querySelector('.menu-backdrop');
const mobileMenu = document.querySelector('.mobile-menu');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                if (mobileMenu) mobileMenu.classList.remove('mobile-menu-active');
                if (menuBackdrop) menuBackdrop.classList.remove('active');
            }
        }
    });
});

const hamburger = document.querySelector('.hamburger');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', (e) => {
        e.preventDefault();
        mobileMenu.classList.toggle('mobile-menu-active');
        if (menuBackdrop) {
            menuBackdrop.classList.toggle('active');
        }
    });
    
    if (menuBackdrop) {
        menuBackdrop.addEventListener('click', () => {
            mobileMenu.classList.remove('mobile-menu-active');
            menuBackdrop.classList.remove('active');
        });
    }
}

// ============ AUTH MODAL ============

let authModal = null;

function createAuthModal(mode = 'login') {
    // Remove existing modal
    if (authModal) authModal.remove();
    
    const modal = document.createElement('div');
    modal.className = 'login-modal';
    
    if (mode === 'login') {
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>Sign In</h2>
                <form class="auth-form" id="login-form">
                    <input type="email" id="login-email" placeholder="Email Address" required autocomplete="email">
                    <input type="password" id="login-password" placeholder="Password (min 6 characters)" required autocomplete="current-password">
                    <button type="submit" class="btn">Login</button>
                </form>
                <p style="text-align: center; margin-top: 1rem; color: #666;">
                    Don't have an account? <a href="#" id="show-signup" style="color: var(--gold-finger); cursor: pointer;">Sign Up</a>
                </p>
                <p style="text-align: center; margin-top: 0.5rem;">
                    <a href="#" id="forgot-password" style="color: var(--gold-finger); font-size: 0.9rem; cursor: pointer;">Forgot Password?</a>
                </p>
            </div>
        `;
    } else {
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>Create Account</h2>
                <form class="auth-form" id="signup-form">
                    <input type="text" id="signup-name" placeholder="Full Name" required>
                    <input type="email" id="signup-email" placeholder="Email Address" required autocomplete="email">
                    <input type="password" id="signup-password" placeholder="Password (min 6 characters)" required autocomplete="new-password">
                    <button type="submit" class="btn">Sign Up</button>
                </form>
                <p style="text-align: center; margin-top: 1rem; color: #666;">
                    Already have an account? <a href="#" id="show-login" style="color: var(--gold-finger); cursor: pointer;">Sign In</a>
                </p>
            </div>
        `;
    }
    
    document.body.appendChild(modal);
    authModal = modal;
    
    // Close button
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('modal-active');
        setTimeout(() => modal.remove(), 300);
    });
    
    // Click outside to close
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('modal-active');
            setTimeout(() => modal.remove(), 300);
        }
    });
    
    // Handle form submission
    if (mode === 'login') {
        const form = modal.querySelector('#login-form');
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value;
            
            const result = await signIn(email, password);
            
            if (result.success) {
                showMessage(result.message, 'success');
                modal.classList.remove('modal-active');
                setTimeout(() => modal.remove(), 300);
                updateUIForAuth();
            } else {
                showMessage(result.message, 'error');
            }
        });
        
        // Switch to signup
        const showSignup = modal.querySelector('#show-signup');
        showSignup.addEventListener('click', (e) => {
            e.preventDefault();
            modal.remove();
            createAuthModal('signup');
            authModal.classList.add('modal-active');
        });
        
        // Forgot password
        const forgotPassword = modal.querySelector('#forgot-password');
        forgotPassword.addEventListener('click', async (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value.trim();
            if (!email) {
                showMessage('Please enter your email address first', 'error');
                return;
            }
            const result = await window.authFunctions.resetPassword(email);
            showMessage(result.message, result.success ? 'success' : 'error');
        });
        
    } else {
        const form = modal.querySelector('#signup-form');
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('signup-name').value.trim();
            const email = document.getElementById('signup-email').value.trim();
            const password = document.getElementById('signup-password').value;
            
            const result = await signUp(email, password, name);
            
            if (result.success) {
                showMessage(result.message, 'success');
                modal.classList.remove('modal-active');
                setTimeout(() => modal.remove(), 300);
                
                // If no email confirmation required, update UI
                if (!result.requiresConfirmation) {
                    updateUIForAuth();
                }
            } else {
                showMessage(result.message, 'error');
            }
        });
        
        // Switch to login
        const showLogin = modal.querySelector('#show-login');
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            modal.remove();
            createAuthModal('login');
            authModal.classList.add('modal-active');
        });
    }
    
    return modal;
}

// Sign in button handler
const signInBtns = document.querySelectorAll('.btn');
signInBtns.forEach(btn => {
    if (btn.textContent.trim().toLowerCase().includes('sign in')) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            if (isLoggedIn()) {
                // Already handled by updateUIForAuth
                return;
            }
            
            createAuthModal('login');
            authModal.classList.add('modal-active');
        });
    }
});

// ============ OTHER BUTTONS ============

const orderNowBtns = document.querySelectorAll('.hero-section .btn, .app-container .btn');
orderNowBtns.forEach(btn => {
    if (btn.textContent.trim().toLowerCase().includes('order now') || 
        btn.textContent.trim().toLowerCase().includes('get the app')) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const menuSection = document.querySelector('#menu');
            if (menuSection) {
                menuSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});

const subscribeBtn = document.querySelector('.input-container .btn');
if (subscribeBtn) {
    subscribeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const emailInput = document.querySelector('#email');
        if (emailInput && emailInput.value) {
            showMessage('Thank you for subscribing!', 'success');
            emailInput.value = '';
        } else {
            showMessage('Please enter your email address', 'error');
        }
    });
}

const cartIcon = document.querySelector('.cart-icon');
const cartTab = document.querySelector('.cart-tab');
const closeBtn = document.querySelector('.close-btn');

if (cartIcon && cartTab && closeBtn) {
    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        cartTab.classList.add('cart-tab-active');
    });

    closeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        cartTab.classList.remove('cart-tab-active');
    });
}

const checkoutBtn = document.querySelector('.btn-container .btn:not(.close-btn)');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        
        if (cart.length === 0) {
            showMessage('Your cart is empty!', 'error');
            return;
        }
        
        if (!isLoggedIn()) {
            showMessage('Please sign in to checkout', 'error');
            cartTab.classList.remove('cart-tab-active');
            setTimeout(() => {
                createAuthModal('login');
                authModal.classList.add('modal-active');
            }, 500);
            return;
        }
        
        const success = await placeOrder();
        if (success) {
            cartTab.classList.remove('cart-tab-active');
        }
    });
}

// ============ INITIALIZATION ============

// Hide loader when page is fully loaded
window.addEventListener('load', () => {
    const loader = document.querySelector('.page-loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 500);
    }
});

// Force hide loader after 2 seconds (fallback)
setTimeout(() => {
    const loader = document.querySelector('.page-loader');
    if (loader && !loader.classList.contains('hidden')) {
        loader.classList.add('hidden');
        console.log('Loader force hidden after timeout');
    }
}, 2000);

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

window.addEventListener('DOMContentLoaded', async () => {
    try {
        console.log('🚀 Initializing application...');
        
        // Initialize authentication
        if (typeof initAuth === 'function') {
            await initAuth();
        } else {
            console.warn('⚠️ Auth not available, skipping...');
        }
        
        // Load cart
        loadCart();
        
        // Fetch products
        await fetchProducts();
        
        // Update UI
        updateUIForAuth();
        
        // Observe elements
        const animatedElements = document.querySelectorAll('.service-card, h2, h5');
        animatedElements.forEach(el => {
            el.classList.add('fade-in');
            observer.observe(el);
        });
        
        // Hide loader after initialization
        setTimeout(() => {
            const loader = document.querySelector('.page-loader');
            if (loader) loader.classList.add('hidden');
        }, 800);
        
        console.log('✅ Application initialized successfully');
    } catch (error) {
        console.error('❌ Initialization error:', error);
        // Hide loader even if there's an error
        const loader = document.querySelector('.page-loader');
        if (loader) loader.classList.add('hidden');
        
        showMessage('Failed to initialize. Please refresh the page.', 'error');
    }
});
