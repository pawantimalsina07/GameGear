/* ============================================================
   GAMEGEAR - MAIN APPLICATION
   ============================================================ */

// ============================================================
//  PRODUCT DATA - ALL PRODUCTS WITH PROPER IMAGES
// ============================================================
const PRODUCTS = [
    {
        id: 1,
        name: "Pro Gaming Mouse",
        price: 69.99,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "High precision gaming mouse with RGB lighting and 16000 DPI sensor.",
        badge: "Bestseller"
    },
    {
        id: 2,
        name: "Mechanical Keyboard",
        price: 119.99,
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "RGB mechanical keyboard with tactile switches and N-key rollover.",
        badge: "New"
    },
    {
        id: 3,
        name: "Wireless Gaming Headset",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1585298723682-7115561c51a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "7.1 surround sound wireless headset with noise-canceling mic.",
        badge: null
    },
    {
        id: 4,
        name: "Elite Gaming Controller",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Pro gaming controller with customizable buttons and triggers.",
        badge: "Pro"
    },
    {
        id: 5,
        name: "Premium Gaming Chair",
        price: 249.99,
        image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Ergonomic gaming chair with lumbar support and adjustable armrests.",
        badge: null
    },
    {
        id: 6,
        name: "Ultra-wide Gaming Monitor",
        price: 499.99,
        image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "34\" curved gaming monitor with 144Hz refresh rate and 1ms response.",
        badge: "Premium"
    },
    {
        id: 7,
        name: "RGB Gaming Mouse Pad",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Extended RGB mouse pad with customizable lighting effects.",
        badge: null
    },
    {
        id: 8,
        name: "Smart Gaming Desk",
        price: 399.99,
        image: "https://images.unsplash.com/photo-1592921870789-04563d55041c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Height-adjustable gaming desk with built-in wireless charging.",
        badge: null
    },
    {
        id: 9,
        name: "HD Streaming Webcam",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "1080p HD webcam with built-in microphone for streaming.",
        badge: null
    },
    {
        id: 10,
        name: "Professional Microphone",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Studio-quality USB condenser microphone for professional streaming.",
        badge: "Studio"
    },
    {
        id: 11,
        name: "Gaming Laptop Stand",
        price: 59.99,
        image: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Ergonomic laptop stand with cooling fans for gaming laptops.",
        badge: null
    },
    {
        id: 12,
        name: "Cable Management Kit",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1557324239-aef6eb6f2d05?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        description: "Complete cable management kit for a clean gaming setup.",
        badge: "Sale"
    }
];

// ============================================================
//  STATE
// ============================================================
let state = {
    cart: [],
    user: null,
    isLoggedIn: false
};

// ============================================================
//  DOM REFS
// ============================================================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const DOM = {
    productGrid: $('#product-grid'),
    cartCount: $('#cart-count'),
    cartSidebar: $('#cart-sidebar'),
    cartOverlay: $('#cart-overlay'),
    cartItems: $('#cart-items'),
    cartTotal: $('#cart-total-amount'),
    cartClose: $('#cart-close'),
    cartToggle: $('#cart-toggle'),
    checkoutBtn: $('#checkout-btn'),
    authModal: $('#auth-modal'),
    closeAuth: $('#close-auth'),
    loginBtn: $('#loginBtn'),
    signupBtn: $('#signupBtn'),
    toast: $('#toast'),
    toastMsg: $('#toast-message'),
    contactForm: $('#contact-form'),
    header: $('#header'),
    // Payment
    paymentModal: $('#payment-modal'),
    closePayment: $('#close-payment'),
    paymentOrderItems: $('#payment-order-items'),
    paymentTotalAmount: $('#payment-total-amount'),
    payAmount: $('#pay-amount'),
    submitPayment: $('#submit-payment'),
    paymentSuccess: $('#payment-success'),
    paymentProcessing: $('#payment-processing'),
    continueShopping: $('#continue-shopping'),
    paidAmount: $('#paid-amount'),
    paymentMethod: $('#payment-method'),
    txnId: $('#txn-id'),
    // Card inputs
    cardName: $('#card-name'),
    cardNumber: $('#card-number'),
    cardExpiry: $('#card-expiry'),
    cardCvc: $('#card-cvc'),
    cardEmail: $('#card-email'),
    cardHolderDisplay: document.querySelector('.card-holder-display'),
    cardNumberDisplay: document.querySelector('.card-number-display'),
    cardExpiryDisplay: document.querySelector('.card-expiry-display'),
    // Back buttons
    backToCart: $('#back-to-cart'),
    backToCartEsewa: $('#back-to-cart-esewa'),
    backToCartKhalti: $('#back-to-cart-khalti'),
    // Payment methods
    payWithEsewa: $('#pay-with-esewa'),
    payWithKhalti: $('#pay-with-khalti')
};

// ============================================================
//  TOAST NOTIFICATION
// ============================================================
function showToast(message, isError = false) {
    DOM.toastMsg.textContent = message;
    DOM.toast.className = 'toast';
    if (isError) DOM.toast.classList.add('error');
    DOM.toast.classList.add('show');
    clearTimeout(DOM.toast._timeout);
    DOM.toast._timeout = setTimeout(() => DOM.toast.classList.remove('show'), 3000);
}

// ============================================================
//  AUTHENTICATION FUNCTIONS
// ============================================================
function openAuth(tab = 'login') {
    DOM.authModal.style.display = 'flex';
    switchAuthTab(tab);
}

function closeAuth() {
    DOM.authModal.style.display = 'none';
}

function switchAuthTab(tab) {
    // Update tabs
    $$('.auth-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.tab === tab);
    });
    // Update forms
    $$('.auth-form').forEach(f => {
        f.classList.toggle('active', f.id === `${tab}-form`);
    });
}

function loginUser(email) {
    state.user = email;
    state.isLoggedIn = true;
    const name = email.split('@')[0];
    DOM.loginBtn.innerHTML = `<i class="fas fa-user"></i> <span>${name}</span>`;
    DOM.signupBtn.style.display = 'none';
    closeAuth();
    showToast(`Welcome back, ${name}!`);
    updateCartUI();
}

function logoutUser() {
    state.user = null;
    state.isLoggedIn = false;
    state.cart = [];
    DOM.loginBtn.innerHTML = `<i class="fas fa-user"></i> <span>Login</span>`;
    DOM.signupBtn.style.display = 'inline-flex';
    showToast('Logged out successfully.');
    updateCartUI();
}

// ============================================================
//  AUTH EVENT LISTENERS
// ============================================================

// Login button in header
DOM.loginBtn.addEventListener('click', function(e) {
    e.preventDefault();
    if (state.isLoggedIn) {
        logoutUser();
    } else {
        openAuth('login');
    }
});

// Signup button in header
DOM.signupBtn.addEventListener('click', function(e) {
    e.preventDefault();
    openAuth('signup');
});

// Close auth modal
DOM.closeAuth.addEventListener('click', closeAuth);
DOM.authModal.addEventListener('click', (e) => {
    if (e.target === DOM.authModal) closeAuth();
});

// Auth tab switching
$$('.auth-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        const tabId = this.dataset.tab;
        switchAuthTab(tabId);
    });
});

// Forgot password link
$('#forgot-password').addEventListener('click', function(e) {
    e.preventDefault();
    switchAuthTab('forgot');
});

// Back to login from forgot password
$('#back-to-login').addEventListener('click', function(e) {
    e.preventDefault();
    switchAuthTab('login');
});

// ============================================================
//  LOGIN FORM
// ============================================================
$('#login-btn').addEventListener('click', function(e) {
    e.preventDefault();
    const email = $('#login-email').value.trim();
    const password = $('#login-password').value.trim();
    
    if (!email || !password) {
        showToast('Please enter both email and password.', true);
        return;
    }
    if (!email.includes('@')) {
        showToast('Please enter a valid email.', true);
        return;
    }
    if (password.length < 4) {
        showToast('Password must be at least 4 characters.', true);
        return;
    }
    
    loginUser(email);
});

// Enter key support for login
$('#login-password').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        $('#login-btn').click();
    }
});

// ============================================================
//  SIGNUP FORM
// ============================================================
$('#signup-btn').addEventListener('click', function(e) {
    e.preventDefault();
    const name = $('#signup-name').value.trim();
    const email = $('#signup-email').value.trim();
    const password = $('#signup-password').value;
    const confirm = $('#signup-confirm').value;

    if (!name || !email || !password || !confirm) {
        showToast('Please fill in all fields.', true);
        return;
    }
    if (!email.includes('@')) {
        showToast('Please enter a valid email.', true);
        return;
    }
    if (password.length < 6) {
        showToast('Password must be at least 6 characters.', true);
        return;
    }
    if (password !== confirm) {
        showToast('Passwords do not match.', true);
        return;
    }
    
    showToast(`Account created! Welcome, ${name}`);
    loginUser(email);
});

// Enter key support for signup
$('#signup-confirm').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        $('#signup-btn').click();
    }
});

// ============================================================
//  RESET PASSWORD
// ============================================================
$('#reset-btn').addEventListener('click', function(e) {
    e.preventDefault();
    const email = $('#forgot-email').value.trim();
    if (!email) {
        showToast('Please enter your email address.', true);
        return;
    }
    showToast(`Password reset link sent to ${email}`);
    switchAuthTab('login');
});

$('#forgot-email').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        $('#reset-btn').click();
    }
});

// ============================================================
//  PRODUCTS - RENDER ALL PRODUCTS
// ============================================================
function renderProducts() {
    DOM.productGrid.innerHTML = '';
    PRODUCTS.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
            <img src="${p.image}" alt="${p.name}" class="product-image" loading="lazy" />
            <div class="product-body">
                <h3>${p.name}</h3>
                <p class="product-desc">${p.description}</p>
                <div class="product-price">$${p.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn btn-add-cart" data-id="${p.id}">
                        <i class="fas fa-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        `;
        DOM.productGrid.appendChild(card);

        const addBtn = card.querySelector('.btn-add-cart');
        addBtn.addEventListener('click', () => handleAddToCart(p.id));
    });
}

// ============================================================
//  CART FUNCTIONS
// ============================================================
function handleAddToCart(productId) {
    if (!state.isLoggedIn) {
        showToast('Please login to add items to cart.', true);
        openAuth('login');
        return;
    }

    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existing = state.cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
        showToast(`Added another ${product.name} to cart`);
    } else {
        state.cart.push({ ...product, quantity: 1 });
        showToast(`${product.name} added to cart!`);
    }

    updateCartUI();
}

function removeFromCart(productId) {
    const item = state.cart.find(i => i.id === productId);
    if (!item) return;
    if (item.quantity > 1) {
        item.quantity -= 1;
    } else {
        state.cart = state.cart.filter(i => i.id !== productId);
    }
    updateCartUI();
}

function clearCartItem(productId) {
    state.cart = state.cart.filter(i => i.id !== productId);
    updateCartUI();
    showToast('Item removed from cart');
}

function getCartTotal() {
    return state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function getTotalItems() {
    return state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function updateCartUI() {
    const totalItems = getTotalItems();
    DOM.cartCount.textContent = totalItems;

    if (state.cart.length === 0) {
        DOM.cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag"></i>
                <p>Your cart is empty</p>
                <span>Start shopping to add items</span>
            </div>
        `;
        DOM.cartTotal.textContent = '$0.00';
        return;
    }

    let html = '';
    state.cart.forEach(item => {
        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image" loading="lazy" />
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="item-price">$${item.price.toFixed(2)}</span>
                    <div class="cart-item-quantity">
                        <button data-action="decrease" data-id="${item.id}"><i class="fas fa-minus"></i></button>
                        <span>${item.quantity}</span>
                        <button data-action="increase" data-id="${item.id}"><i class="fas fa-plus"></i></button>
                    </div>
                </div>
                <button class="cart-item-remove" data-action="remove" data-id="${item.id}">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
    });

    DOM.cartItems.innerHTML = html;
    DOM.cartTotal.textContent = `$${getCartTotal().toFixed(2)}`;

    // Attach cart item events
    DOM.cartItems.querySelectorAll('[data-action]').forEach(btn => {
        const id = parseInt(btn.dataset.id);
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            if (action === 'increase') handleAddToCart(id);
            else if (action === 'decrease') removeFromCart(id);
            else if (action === 'remove') clearCartItem(id);
        });
    });
}

// ============================================================
//  CART SIDEBAR
// ============================================================
function openCart() {
    DOM.cartSidebar.classList.add('open');
    DOM.cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    DOM.cartSidebar.classList.remove('open');
    DOM.cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

DOM.cartToggle.addEventListener('click', openCart);
DOM.cartClose.addEventListener('click', closeCart);
DOM.cartOverlay.addEventListener('click', closeCart);

// ============================================================
//  PAYMENT MODAL
// ============================================================
function openPaymentModal() {
    if (state.cart.length === 0) {
        showToast('Your cart is empty!', true);
        return;
    }

    let html = '';
    let total = 0;
    state.cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        html += `
            <div class="payment-order-item">
                <span>${item.name} × ${item.quantity}</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
        `;
    });

    DOM.paymentOrderItems.innerHTML = html;
    DOM.paymentTotalAmount.textContent = `$${total.toFixed(2)}`;
    DOM.payAmount.textContent = total.toFixed(2);
    DOM.paidAmount.textContent = `$${total.toFixed(2)}`;
    DOM.paymentMethod.textContent = 'Credit Card';

    // Reset payment views
    DOM.paymentSuccess.style.display = 'none';
    DOM.paymentProcessing.style.display = 'none';
    document.getElementById('card-payment-form').style.display = 'block';
    document.getElementById('esewa-payment-form').style.display = 'none';
    document.getElementById('khalti-payment-form').style.display = 'none';
    DOM.submitPayment.style.display = 'flex';
    DOM.submitPayment.innerHTML = `<i class="fas fa-lock"></i> Pay $${total.toFixed(2)}`;

    // Reset payment method buttons
    document.querySelectorAll('.payment-method-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector('.payment-method-btn[data-method="card"]').classList.add('active');

    // Clear card form fields
    DOM.cardName.value = '';
    DOM.cardNumber.value = '';
    DOM.cardExpiry.value = '';
    DOM.cardCvc.value = '';
    DOM.cardEmail.value = '';

    DOM.paymentModal.style.display = 'flex';
}

function closePaymentModal() {
    DOM.paymentModal.style.display = 'none';
}

// Payment method switching
document.querySelectorAll('.payment-method-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.payment-method-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        const method = this.dataset.method;
        document.getElementById('card-payment-form').style.display = method === 'card' ? 'block' : 'none';
        document.getElementById('esewa-payment-form').style.display = method === 'esewa' ? 'block' : 'none';
        document.getElementById('khalti-payment-form').style.display = method === 'khalti' ? 'block' : 'none';
        
        DOM.paymentMethod.textContent = method === 'card' ? 'Credit Card' : method === 'esewa' ? 'eSewa' : 'Khalti';
    });
});

DOM.checkoutBtn.addEventListener('click', () => {
    closeCart();
    openPaymentModal();
});

DOM.closePayment.addEventListener('click', closePaymentModal);
DOM.paymentModal.addEventListener('click', (e) => {
    if (e.target === DOM.paymentModal) closePaymentModal();
});

// Back to cart buttons
DOM.backToCart.addEventListener('click', closePaymentModal);
DOM.backToCartEsewa.addEventListener('click', closePaymentModal);
DOM.backToCartKhalti.addEventListener('click', closePaymentModal);

// ============================================================
//  SUBMIT PAYMENT
// ============================================================
DOM.submitPayment.addEventListener('click', function() {
    const name = DOM.cardName.value.trim();
    const number = DOM.cardNumber.value.trim();
    const expiry = DOM.cardExpiry.value.trim();
    const cvc = DOM.cardCvc.value.trim();
    const email = DOM.cardEmail.value.trim();

    if (!name || !number || !expiry || !cvc || !email) {
        showToast('Please fill in all card details.', true);
        return;
    }

    if (number.replace(/\s/g, '').length < 16) {
        showToast('Please enter a valid card number.', true);
        return;
    }

    if (!email.includes('@')) {
        showToast('Please enter a valid email.', true);
        return;
    }

    // Show processing
    document.getElementById('card-payment-form').style.display = 'none';
    DOM.paymentProcessing.style.display = 'block';

    // Simulate payment processing
    setTimeout(() => {
        DOM.paymentProcessing.style.display = 'none';
        DOM.paymentSuccess.style.display = 'block';
        const total = getCartTotal();
        DOM.paidAmount.textContent = `$${total.toFixed(2)}`;
        const txnId = '#TX-' + Date.now().toString().slice(-6);
        DOM.txnId.textContent = txnId;
        
        // Clear cart
        state.cart = [];
        updateCartUI();
        showToast('Payment successful! Thank you for your purchase.');
    }, 2500);
});

// eSewa payment
DOM.payWithEsewa.addEventListener('click', function() {
    document.getElementById('esewa-payment-form').style.display = 'none';
    DOM.paymentProcessing.style.display = 'block';
    
    setTimeout(() => {
        DOM.paymentProcessing.style.display = 'none';
        DOM.paymentSuccess.style.display = 'block';
        const total = getCartTotal();
        DOM.paidAmount.textContent = `$${total.toFixed(2)}`;
        DOM.paymentMethod.textContent = 'eSewa';
        const txnId = '#ES-' + Date.now().toString().slice(-6);
        DOM.txnId.textContent = txnId;
        
        state.cart = [];
        updateCartUI();
        showToast('Payment successful via eSewa!');
    }, 2000);
});

// Khalti payment
DOM.payWithKhalti.addEventListener('click', function() {
    document.getElementById('khalti-payment-form').style.display = 'none';
    DOM.paymentProcessing.style.display = 'block';
    
    setTimeout(() => {
        DOM.paymentProcessing.style.display = 'none';
        DOM.paymentSuccess.style.display = 'block';
        const total = getCartTotal();
        DOM.paidAmount.textContent = `$${total.toFixed(2)}`;
        DOM.paymentMethod.textContent = 'Khalti';
        const txnId = '#KH-' + Date.now().toString().slice(-6);
        DOM.txnId.textContent = txnId;
        
        state.cart = [];
        updateCartUI();
        showToast('Payment successful via Khalti!');
    }, 2000);
});

// Continue shopping button
DOM.continueShopping.addEventListener('click', function() {
    DOM.paymentModal.style.display = 'none';
    showToast('Thank you for shopping with GameGear!');
});

// ============================================================
//  CARD INPUT FORMATTING
// ============================================================
// Card number formatting
DOM.cardNumber.addEventListener('input', function(e) {
    let value = this.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    value = value.replace(/(.{4})/g, '$1 ').trim();
    this.value = value;
    
    // Update card preview
    if (DOM.cardNumberDisplay) {
        const display = value || '•••• •••• •••• 4242';
        DOM.cardNumberDisplay.textContent = display;
    }
});

// Card expiry formatting
DOM.cardExpiry.addEventListener('input', function(e) {
    let value = this.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2);
    }
    this.value = value;
    
    if (DOM.cardExpiryDisplay) {
        DOM.cardExpiryDisplay.textContent = value || '12/25';
    }
});

// Card name update
DOM.cardName.addEventListener('input', function(e) {
    if (DOM.cardHolderDisplay) {
        DOM.cardHolderDisplay.textContent = this.value.toUpperCase() || 'JOHN DOE';
    }
});

// CVC max length
DOM.cardCvc.addEventListener('input', function(e) {
    if (this.value.length > 4) {
        this.value = this.value.slice(0, 4);
    }
});

// ============================================================
//  CONTACT FORM
// ============================================================
DOM.contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = $('#contact-name').value.trim();
    const email = $('#contact-email').value.trim();
    const message = $('#contact-message').value.trim();
    
    if (!name || !email || !message) {
        showToast('Please fill in all fields.', true);
        return;
    }
    
    if (!email.includes('@')) {
        showToast('Please enter a valid email.', true);
        return;
    }
    
    showToast('Message sent successfully! We\'ll get back to you soon.');
    this.reset();
});

// ============================================================
//  HEADER SCROLL EFFECT
// ============================================================
window.addEventListener('scroll', function() {
    const header = DOM.header;
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ============================================================
//  INITIALIZATION
// ============================================================
renderProducts();
updateCartUI();

// Hero counter animation
setTimeout(() => {
    $$('.stat-number[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const steps = 60;
        const step = Math.max(1, Math.floor(target / steps));
        let current = 0;
        const interval = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(interval);
            }
            el.textContent = current.toLocaleString();
        }, duration / steps);
    });
}, 500);

// Smooth scroll for navigation links
document.querySelectorAll('.nav-links a, .hero-buttons a, .footer-links a').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

console.log('🎮 GameGear loaded successfully!');
console.log(`📦 ${PRODUCTS.length} products loaded`);
console.log('👤 Logged in:', state.isLoggedIn);
console.log('🛒 Cart items:', state.cart.length);
