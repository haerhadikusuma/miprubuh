// ===== Menu Data =====
const menuData = [
    {
        id: 1,
        name: "dogreng istimewa",
        description: "dogreng artisan dengan saus truffle dan tepung liar. Disajikan dengan kerupuk laas dan acar basi.",
        price: 5000,
        category: "makanan",
        image: "gambar1.jpeg",
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "dogreng polandia",
        description: ", kombinasi terigu telur dan saus dingin. disajikan dengan nasi putih dan saus.",
        price: 4000,
        category: "makanan",
        image:"gambar2.jpeg",
        badge: "Favorit"
    },
    {
        id: 3,
        name: "dogreng boyolali",
        description: "dogreng fermentasi dari wahangan yang mengenakan. Bumbu spesial yang tidak menggugah selera.",
        price: 3000,
        category: "makanan",
        image: "gambar3.jpeg",
        badge: ""
    },
    {
        id: 4,
        name: "dogreng hurung",
        description: "dogreng hurung dimasak dengan api yang ganas, dilengkapi dengan terigu liar, telur, dan saus.",
        price: 2000,
        category: "makanan",
        image: "gambar4.jpeg",
        badge: ""
    },
    {
        id: 5,
        name: "Es Teh Manis cekek",
        description: "Teh manis segar dengan es batu dari wahangan. Minuman klasik yang menyegarkan.",
        price: 1000,
        category: "minuman",
        image: "gambarescekek.jpeg",
        badge: ""
    },
    {
        id: 6,
        name: "pop ice antartika",
        description: "pop ice yang di buat diantartika langsung. Kaya vitamin x dan menyegarkan.",
        price: 2000,
        category: "minuman",
        image: "gambarespopice.jpeg",
        badge: "Segar"
    }
];

// ===== State Management =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];

// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const cartBtn = document.getElementById('cartBtn');
const historyBtn = document.getElementById('historyBtn');
const cartModal = document.getElementById('cartModal');
const orderModal = document.getElementById('orderModal');
const historyModal = document.getElementById('historyModal');
const successModal = document.getElementById('successModal');
const closeCart = document.getElementById('closeCart');
const closeOrder = document.getElementById('closeOrder');
const closeHistory = document.getElementById('closeHistory');
const closeSuccess = document.getElementById('closeSuccess');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartCount = document.getElementById('cartCount');
const totalPrice = document.getElementById('totalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');
const browseMenu = document.getElementById('browseMenu');
const orderForm = document.getElementById('orderForm');
const orderSummaryItems = document.getElementById('orderSummaryItems');
const orderTotal = document.getElementById('orderTotal');
const historyList = document.getElementById('historyList');
const historyEmpty = document.getElementById('historyEmpty');
const orderId = document.getElementById('orderId');
const menuGrid = document.getElementById('menuGrid');
const tabBtns = document.querySelectorAll('.tab-btn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

// ===== Helper Functions =====
function formatPrice(price) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(price);
}

function generateOrderId() {
    return 'WN' + Date.now().toString().slice(-8);
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function saveOrders() {
    localStorage.setItem('orders', JSON.stringify(orders));
}

// ===== Render Functions =====
function renderMenu(category = 'all') {
    const filteredMenu = category === 'all' 
        ? menuData 
        : menuData.filter(item => item.category === category);
    
    menuGrid.innerHTML = filteredMenu.map(item => `
        <div class="menu-card" data-id="${item.id}">
            <div class="menu-image">
                <img src="${item.image}" alt="${item.name}">
                ${item.badge ? `<span class="menu-badge">${item.badge}</span>` : ''}
            </div>
            <div class="menu-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="menu-footer">
                    <span class="menu-price">${formatPrice(item.price)}</span>
                    <button class="add-to-cart" onclick="addToCart(${item.id})">
                        <span>🛒</span>
                        <span>Tambah</span>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderCart() {
    if (cart.length === 0) {
        cartItems.style.display = 'none';
        cartEmpty.style.display = 'block';
        cartFooter.style.display = 'none';
        return;
    }

    cartItems.style.display = 'flex';
    cartEmpty.style.display = 'none';
    cartFooter.style.display = 'flex';

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
                <div class="cart-item-actions">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">Hapus</button>
                </div>
            </div>
        </div>
    `).join('');

    updateCartTotal();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = count;
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = formatPrice(total);
    orderTotal.textContent = formatPrice(total);
}

function renderOrderSummary() {
    orderSummaryItems.innerHTML = cart.map(item => `
        <div class="order-summary-item">
            <span>${item.name} x${item.quantity}</span>
            <span>${formatPrice(item.price * item.quantity)}</span>
        </div>
    `).join('');
    updateCartTotal();
}

function renderHistory() {
    if (orders.length === 0) {
        historyList.style.display = 'none';
        historyEmpty.style.display = 'block';
        return;
    }

    historyList.style.display = 'flex';
    historyEmpty.style.display = 'none';

    historyList.innerHTML = orders.map(order => `
        <div class="history-item">
            <div class="history-header">
                <div>
                    <span class="history-id">#${order.id}</span>
                    <span class="history-date">${order.date}</span>
                </div>
                <span class="history-status">${order.status}</span>
            </div>
            <div class="history-details">
                <p><strong>Nama:</strong> ${order.customer.name}</p>
                <p><strong>Telepon:</strong> ${order.customer.phone}</p>
                <p><strong>Alamat:</strong> ${order.customer.address}</p>
                ${order.customer.notes ? `<p><strong>Catatan:</strong> ${order.customer.notes}</p>` : ''}
            </div>
            <div class="history-items">
                <h4>Item Pesanan:</h4>
                <ul>
                    ${order.items.map(item => `
                        <li>${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}</li>
                    `).join('')}
                </ul>
            </div>
            <div class="history-total">Total: ${formatPrice(order.total)}</div>
        </div>
    `).join('');
}

// ===== Cart Functions =====
function addToCart(id) {
    const menuItem = menuData.find(item => item.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: menuItem.id,
            name: menuItem.name,
            price: menuItem.price,
            image: menuItem.image,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    
    // Show notification
    showNotification(`${menuItem.name} ditambahkan ke keranjang!`);
}

function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            renderCart();
            updateCartCount();
        }
    }
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    renderCart();
    updateCartCount();
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #FF6B35 0%, #F7931E 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 12px;
        font-weight: 500;
        box-shadow: 0 4px 20px rgba(255, 107, 53, 0.3);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ===== Modal Functions =====
function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Event Listeners =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize
    renderMenu();
    updateCartCount();

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Cart button
    cartBtn.addEventListener('click', () => {
        renderCart();
        openModal(cartModal);
    });

    // History button
    historyBtn.addEventListener('click', () => {
        renderHistory();
        openModal(historyModal);
    });

    // Close modals
    closeCart.addEventListener('click', () => closeModal(cartModal));
    closeOrder.addEventListener('click', () => closeModal(orderModal));
    closeHistory.addEventListener('click', () => closeModal(historyModal));
    closeSuccess.addEventListener('click', () => closeModal(successModal));

    // Browse menu button
    browseMenu.addEventListener('click', () => closeModal(cartModal));

    // Checkout button
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            closeModal(cartModal);
            renderOrderSummary();
            openModal(orderModal);
        }
    });

    // Order form submission
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const newOrder = {
            id: generateOrderId(),
            date: new Date().toLocaleString('id-ID'),
            status: 'Diproses',
            customer: {
                name: document.getElementById('customerName').value,
                phone: document.getElementById('customerPhone').value,
                address: document.getElementById('customerAddress').value,
                notes: document.getElementById('customerNotes').value
            },
            items: [...cart],
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        };

        orders.unshift(newOrder);
        saveOrders();

        // Clear cart
        cart = [];
        saveCart();
        updateCartCount();

        // Show success modal
        closeModal(orderModal);
        orderId.textContent = newOrder.id;
        openModal(successModal);

        // Reset form
        orderForm.reset();
    });

    // Category tabs
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.dataset.category);
        });
    });

    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        });
    });

    // Close modals on overlay click
    [cartModal, orderModal, historyModal, successModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});

// Make addToCart globally accessible
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;