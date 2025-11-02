// script.js
// Data produk
const products = [
    {
        id: 1,
        name: "Kemeja Flanel Pria",
        price: 199000,
        category: "pakaian",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Kemeja flanel pria dengan bahan nyaman dan desain casual."
    },
    {
        id: 2,
        name: "Blouse Wanita Modern",
        price: 159000,
        category: "pakaian",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Blouse wanita dengan potongan modern dan bahan berkualitas."
    },
    {
        id: 3,
        name: "Celana Jeans Slim Fit",
        price: 299000,
        category: "pakaian",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Celana jeans slim fit dengan bahan denim premium."
    },
    {
        id: 4,
        name: "Tas Ransel Kulit",
        price: 349000,
        category: "aksesoris",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Tas ransel kulit dengan desain elegan dan tahan lama."
    },
    {
        id: 5,
        name: "Jam Tangan Classic",
        price: 499000,
        category: "aksesoris",
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Jam tangan classic dengan tampilan mewah dan presisi tinggi."
    },
    {
        id: 6,
        name: "Kalung Perak Elegan",
        price: 129000,
        category: "aksesoris",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Kalung perak dengan desain elegan dan cocok untuk berbagai acara."
    },
    {
        id: 7,
        name: "Sepatu Sneakers Pria",
        price: 399000,
        category: "sepatu",
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Sepatu sneakers pria dengan desain sporty dan nyaman dipakai."
    },
    {
        id: 8,
        name: "Sepatu Wanita Heels",
        price: 279000,
        category: "sepatu",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Sepatu heels wanita dengan desain trendy dan nyaman."
    }
];

// State aplikasi
let cart = [];
let currentCategory = 'all';

// Format angka ke Rupiah
function formatRupiah(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Render produk berdasarkan kategori
function renderProducts(category = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'col-md-6 col-lg-3 mb-4';
        productCard.innerHTML = `
            <div class="card product-card h-100">
                <img src="${product.image}" class="card-img-top product-image" alt="${product.name}" 
                     onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text flex-grow-1">${product.description}</p>
                    <p class="card-text fw-bold text-primary">${formatRupiah(product.price)}</p>
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease" data-id="${product.id}">-</button>
                        <input type="number" class="quantity-input" id="qty-${product.id}" value="1" min="1">
                        <button class="quantity-btn increase" data-id="${product.id}">+</button>
                    </div>
                    <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                        <i class="fas fa-cart-plus me-2"></i> Tambah ke Keranjang
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
    
    // Tambahkan event listeners untuk tombol kuantitas dan tambah ke keranjang
    document.querySelectorAll('.decrease').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            const input = document.getElementById(`qty-${productId}`);
            if (input.value > 1) {
                input.value = parseInt(input.value) - 1;
            }
        });
    });
    
    document.querySelectorAll('.increase').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            const input = document.getElementById(`qty-${productId}`);
            input.value = parseInt(input.value) + 1;
        });
    });
    
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.dataset.id);
            const quantity = parseInt(document.getElementById(`qty-${productId}`).value);
            addToCart(productId, quantity);
        });
    });
}

// Tambah produk ke keranjang
function addToCart(productId, quantity) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    updateCartCount();
    showAlert('Produk berhasil ditambahkan ke keranjang!', 'success');
}

// Update jumlah item di keranjang
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Tampilkan alert
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '1050';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Render item keranjang
function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center py-4">Keranjang belanja Anda kosong.</p>';
        cartTotal.textContent = formatRupiah(0);
        return;
    }
    
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" class="cart-item-image" alt="${item.name}" 
                 onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'">
            <div class="cart-item-details">
                <h6>${item.name}</h6>
                <p class="mb-1">${formatRupiah(item.price)} x ${item.quantity}</p>
                <p class="cart-item-price">${formatRupiah(itemTotal)}</p>
            </div>
            <button class="remove-item" data-id="${item.id}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        cartItems.appendChild(cartItem);
    });
    
    cartTotal.textContent = formatRupiah(total);
    
    // Tambahkan event listeners untuk tombol hapus
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.closest('button').dataset.id);
            removeFromCart(productId);
        });
    });
}

// Hapus item dari keranjang
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    renderCartItems();
    updateCartCount();
    showAlert('Produk dihapus dari keranjang', 'warning');
}

// Proses checkout
function processCheckout(event) {
    event.preventDefault();
    
    const customerName = document.getElementById('customerName').value;
    const customerEmail = document.getElementById('customerEmail').value;
    
    // Simulasi proses checkout
    console.log('Data pelanggan:', {
        name: customerName,
        email: customerEmail,
        phone: document.getElementById('customerPhone').value,
        address: document.getElementById('customerAddress').value,
        paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value
    });
    
    console.log('Pesanan:', cart);
    
    // Reset keranjang
    cart = [];
    updateCartCount();
    
    // Tutup modal checkout
    const checkoutModal = bootstrap.Modal.getInstance(document.getElementById('checkoutModal'));
    checkoutModal.hide();
    
    // Tampilkan modal sukses
    const orderSuccessModal = new bootstrap.Modal(document.getElementById('orderSuccessModal'));
    orderSuccessModal.show();
    
    // Reset form
    document.getElementById('checkoutForm').reset();
}

// Inisialisasi aplikasi
document.addEventListener('DOMContentLoaded', function() {
    // Render produk awal
    renderProducts();
    
    // Event listener untuk filter kategori
    document.querySelectorAll('[data-category]').forEach(button => {
        button.addEventListener('click', (e) => {
            // Update active button
            document.querySelectorAll('[data-category]').forEach(btn => {
                btn.classList.remove('active');
            });
            e.target.classList.add('active');
            
            // Render produk berdasarkan kategori
            currentCategory = e.target.dataset.category;
            renderProducts(currentCategory);
        });
    });
    
    // Event listener untuk tombol keranjang
    document.getElementById('cartButton').addEventListener('click', () => {
        renderCartItems();
        const cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
        cartModal.show();
    });
    
    // Event listener untuk tombol checkout
    document.getElementById('checkoutButton').addEventListener('click', () => {
        if (cart.length === 0) {
            showAlert('Keranjang belanja Anda kosong', 'warning');
            return;
        }
        
        const cartModal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
        cartModal.hide();
        
        const checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
        checkoutModal.show();
    });
    
    // Event listener untuk form checkout
    document.getElementById('checkoutForm').addEventListener('submit', processCheckout);
});