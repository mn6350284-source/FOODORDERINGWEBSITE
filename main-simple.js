// ============================================
// FOODIE WEBSITE - WORKING VERSION
// ============================================

console.log('🚀 JavaScript file loaded');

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

// ============ AUTHENTICATION ============

function register(email, password, name) {
    if (!email || !password || !name) {
        return { success: false, message: 'All fields are required' };
    }

    if (!isValidEmail(email)) {
        return { success: false, message: 'Please enter a valid email address' };
    }

    if (password.length < 6) {
        return { success: false, message: 'Password must be at least 6 characters' };
    }

    const users = JSON.parse(localStorage.getItem('foodie_users') || '[]');
    
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'Email already registered' };
    }

    users.push({ email, password, name });
    localStorage.setItem('foodie_users', JSON.stringify(users));
    
    return { success: true, message: 'Account created successfully! Please login.' };
}

function login(email, password) {
    if (!email || !password) {
        return { success: false, message: 'Email and password are required' };
    }

    if (!isValidEmail(email)) {
        return { success: false, message: 'Please enter a valid email address' };
    }

    const users = JSON.parse(localStorage.getItem('foodie_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('foodie_user', JSON.stringify({ email: user.email, name: user.name }));
        return { success: true, message: `Welcome back, ${user.name}!`, user };
    }
    
    return { success: false, message: 'Invalid email or password' };
}

function logout() {
    localStorage.removeItem('foodie_user');
    return { success: true, message: 'Logged out successfully' };
}

function isLoggedIn() {
    return localStorage.getItem('foodie_user') !== null;
}

function getCurrentUser() {
    const userData = localStorage.getItem('foodie_user');
    return userData ? JSON.parse(userData) : null;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============ PRODUCT MANAGEMENT ============

async function fetchProducts() {
    try {
        console.log('📦 Loading products...');
        const response = await fetch('product.json');
        productList = await response.json();
        console.log('✅ Products loaded:', productList);
        showcards();
    } catch (error) {
        console.error('❌ Error loading products:', error);
    }
}

function showcards() {
    const cardList = document.querySelector('.card-list');
    if (!cardList) {
        console.error('❌ card-list not found');
        return;
    }
    
    console.log('🎨 Rendering cards...');
    cardList.innerHTML = '';
    
    productList.forEach(product => {
        const ordercard = document.createElement('div');
        ordercard.classList.add('order-card');
        ordercard.innerHTML = `
            <div class="card-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <h4>${product.name}</h4>
            <h4 class="price">${product.price}</h4>
            <a href="#" class="btn add-to-cart-btn" data-id="${product.id}">Add to Cart</a>
        `;
        cardList.appendChild(ordercard);
    });
    
    console.log('✅ Cards rendered');
    
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = parseInt(btn.dataset.id);
            const product = productList.find(p => p.id === productId);
            if (product) addToCart(product);
        });
    });
}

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
        
        cartListEl.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const id = parseInt(btn.dataset.id);
                const action = btn.dataset.action;
                updateQuantity(id, action === 'increase' ? 1 : -1);
            });
        });
    }
    
    if (cartTotalEl) {
        cartTotalEl.textContent = `$${getCartTotal().toFixed(2)}`;
    }
}

function checkout() {
    if (cart.length === 0) {
        showMessage('Your cart is empty!', 'error');
        return false;
    }

    if (!isLoggedIn()) {
        showMessage('Please sign in to checkout', 'error');
        return false;
    }

    const total = getCartTotal();
    cart = [];
    saveCart();
    updateCartUI();
    showMessage(`Order placed successfully! Total: $${total.toFixed(2)}`, 'success');
    return true;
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
                btn.onclick = (e) => {
                    e.preventDefault();
                    const result = logout();
                    if (result.success) {
                        showMessage(result.message, 'info');
                        updateUIForAuth();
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

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.navlist a, .mobile-menu a');
    const menuBackdrop = document.querySelector('.menu-backdrop');
    const mobileMenu = document.querySelector('.mobile-menu');
    const hamburger = document.querySelector('.hamburger');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    if (mobileMenu) mobileMenu.classList.remove('mobile-menu-active');
                    if (menuBackdrop) menuBackdrop.classList.remove('active');
                }
            }
        });
    });

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', (e) => {
            e.preventDefault();
            mobileMenu.classList.toggle('mobile-menu-active');
            if (menuBackdrop) menuBackdrop.classList.toggle('active');
        });
        
        if (menuBackdrop) {
            menuBackdrop.addEventListener('click', () => {
                mobileMenu.classList.remove('mobile-menu-active');
                menuBackdrop.classList.remove('active');
            });
        }
    }
});

// ============ AUTH MODAL ============

let authModal = null;

function createAuthModal(mode = 'login') {
    if (authModal) authModal.remove();
    
    const modal = document.createElement('div');
    modal.className = 'login-modal';
    
    if (mode === 'login') {
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>Sign In</h2>
                <form class="auth-form" id="login-form">
                    <input type="email" id="login-email" placeholder="Email Address" required>
                    <input type="password" id="login-password" placeholder="Password" required>
                    <button type="submit" class="btn">Login</button>
                </form>
                <p style="text-align: center; margin-top: 1rem; color: #666;">
                    Don't have an account? <a href="#" id="show-signup" style="color: var(--gold-finger); cursor: pointer; font-weight: 600;">Sign Up</a>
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
                    <input type="email" id="signup-email" placeholder="Email Address" required>
                    <input type="password" id="signup-password" placeholder="Password (min 6 characters)" required>
                    <button type="submit" class="btn">Sign Up</button>
                </form>
                <p style="text-align: center; margin-top: 1rem; color: #666;">
                    Already have an account? <a href="#" id="show-login" style="color: var(--gold-finger); cursor: pointer; font-weight: 600;">Sign In</a>
                </p>
            </div>
        `;
    }
    
    document.body.appendChild(modal);
    authModal = modal;
    
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('modal-active');
        setTimeout(() => modal.remove(), 300);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('modal-active');
            setTimeout(() => modal.remove(), 300);
        }
    });
    
    if (mode === 'login') {
        const form = modal.querySelector('#login-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value;
            
            const result = login(email, password);
            
            if (result.success) {
                showMessage(result.message, 'success');
                modal.classList.remove('modal-active');
                setTimeout(() => modal.remove(), 300);
                updateUIForAuth();
            } else {
                showMessage(result.message, 'error');
            }
        });
        
        const showSignup = modal.querySelector('#show-signup');
        if (showSignup) {
            showSignup.addEventListener('click', (e) => {
                e.preventDefault();
                modal.remove();
                createAuthModal('signup');
                authModal.classList.add('modal-active');
            });
        }
    } else {
        const form = modal.querySelector('#signup-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('signup-name').value.trim();
            const email = document.getElementById('signup-email').value.trim();
            const password = document.getElementById('signup-password').value;
            
            const result = register(email, password, name);
            
            if (result.success) {
                showMessage(result.message, 'success');
                modal.classList.remove('modal-active');
                setTimeout(() => {
                    modal.remove();
                    createAuthModal('login');
                    authModal.classList.add('modal-active');
                }, 500);
            } else {
                showMessage(result.message, 'error');
            }
        });
        
        const showLogin = modal.querySelector('#show-login');
        if (showLogin) {
            showLogin.addEventListener('click', (e) => {
                e.preventDefault();
                modal.remove();
                createAuthModal('login');
                authModal.classList.add('modal-active');
            });
        }
    }
    
    return modal;
}

// ============ BUTTON HANDLERS ============

document.addEventListener('DOMContentLoaded', () => {
    // Sign in buttons
    document.querySelectorAll('.btn').forEach(btn => {
        if (btn.textContent.trim().toLowerCase().includes('sign in')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                if (!isLoggedIn()) {
                    createAuthModal('login');
                    authModal.classList.add('modal-active');
                }
            });
        }
    });

    // Order now buttons
    document.querySelectorAll('.hero-section .btn, .app-container .btn').forEach(btn => {
        if (btn.textContent.trim().toLowerCase().includes('order now') || 
            btn.textContent.trim().toLowerCase().includes('get the app')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const menuSection = document.querySelector('#menu');
                if (menuSection) menuSection.scrollIntoView({ behavior: 'smooth' });
            });
        }
    });

    // Subscribe button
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

    // Cart icon
    const cartIcon = document.querySelector('.cart-icon');
    const cartTab = document.querySelector('.cart-tab');
    const closeBtn = document.querySelector('.close-btn');

    if (cartIcon && cartTab) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            cartTab.classList.add('cart-tab-active');
        });
    }

    if (closeBtn && cartTab) {
        closeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cartTab.classList.remove('cart-tab-active');
        });
    }

    // Checkout button
    const checkoutBtn = document.querySelector('.btn-container .btn:not(.close-btn)');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', (e) => {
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
            
            const success = checkout();
            if (success && cartTab) {
                cartTab.classList.remove('cart-tab-active');
            }
        });
    }
});

// ============ INITIALIZATION ============

window.addEventListener('load', () => {
    const loader = document.querySelector('.page-loader');
    if (loader) {
        setTimeout(() => loader.classList.add('hidden'), 500);
    }
});

setTimeout(() => {
    const loader = document.querySelector('.page-loader');
    if (loader) loader.classList.add('hidden');
}, 1500);

window.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 Initializing...');
    
    loadCart();
    await fetchProducts();
    updateUIForAuth();
    
    console.log('✅ Initialization complete!');
});
