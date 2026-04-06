// Restaurant Data
const restaurants = [
    {
        id: 1,
        name: "Pizza Paradise",
        cuisine: "Italian",
        rating: 4.8,
        deliveryTime: "25 mins",
        image: "./images/restaurant1.jpg"
    },
    {
        id: 2,
        name: "Burger Bliss",
        cuisine: "Burger",
        rating: 4.6,
        deliveryTime: "20 mins",
        image: "./images/restaurant2.jpg"
    },
    {
        id: 3,
        name: "Asian Wok",
        cuisine: "Asian",
        rating: 4.7,
        deliveryTime: "30 mins",
        image: "./images/restaurant3.jpg"
    },
    {
        id: 4,
        name: "Spice Route",
        cuisine: "Indian",
        rating: 4.9,
        deliveryTime: "28 mins",
        image: "./images/restaurant4.jpg"
    },
    {
        id: 5,
        name: "Pasta House",
        cuisine: "Italian",
        rating: 4.7,
        deliveryTime: "25 mins",
        image: "./images/restaurant5.jpg"
    },
    {
        id: 6,
        name: "Taco Fiesta",
        cuisine: "Mexican",
        rating: 4.5,
        deliveryTime: "22 mins",
        image: "./images/restaurant6.jpg"
    }
];

// Menu Items Data
const menuItems = [
    {
        id: 1,
        name: "Margherita Pizza",
        price: 299,
        rating: 4.8,
        image: "./images/pizza1.jpg",
        description: "Fresh mozzarella, basil, and tomato sauce on crispy crust"
    },
    {
        id: 2,
        name: "Double Cheese Burger",
        price: 249,
        rating: 4.7,
        image: "./images/burger1.jpg",
        description: "Juicy beef patties with melted cheese and special sauce"
    },
    {
        id: 3,
        name: "Kung Pao Chicken",
        price: 399,
        rating: 4.6,
        image: "./images/chinese1.jpg",
        description: "Spicy chicken with peanuts and vegetables in savory sauce"
    },
    {
        id: 4,
        name: "Chicken Tikka Masala",
        price: 449,
        rating: 4.9,
        image: "./images/indian1.jpg",
        description: "Tender chicken in creamy tomato sauce with rice"
    },
    {
        id: 5,
        name: "Spaghetti Carbonara",
        price: 349,
        rating: 4.8,
        image: "./images/pasta1.jpg",
        description: "Creamy pasta with bacon and parmesan cheese"
    },
    {
        id: 6,
        name: "Beef Tacos",
        price: 199,
        rating: 4.5,
        image: "./images/tacos1.jpg",
        description: "Seasoned beef with fresh toppings in soft tortillas"
    },
    {
        id: 7,
        name: "Pepperoni Pizza",
        price: 329,
        rating: 4.7,
        image: "./images/pizza2.jpg",
        description: "Extra cheese with pepperoni slices and herbs"
    },
    {
        id: 8,
        name: "Classic Cheeseburger",
        price: 229,
        rating: 4.6,
        image: "./images/burger2.jpg",
        description: "Juicy burger with melted cheese and classic toppings"
    }
];

// Cart State
let cart = [];
let currentFilter = 'all';
let currentModalItem = null;
let modalQuantity = 1;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadCartFromStorage();
    renderRestaurants(restaurants);
    renderMenuItems(menuItems);
    updateCartUI();
});

// Render Restaurants
function renderRestaurants(itemsToRender) {
    const grid = document.getElementById('restaurantsGrid');
    grid.innerHTML = itemsToRender.map(restaurant => `
        <div class="restaurant-card" onclick="viewRestaurant(${restaurant.id})">
            <img src="${restaurant.image}" alt="${restaurant.name}" class="restaurant-image">
            <div class="restaurant-info">
                <h3 class="restaurant-name">${restaurant.name}</h3>
                <p class="restaurant-cuisine">${restaurant.cuisine}</p>
                <div class="restaurant-meta">
                    <span class="restaurant-rating">⭐ ${restaurant.rating}</span>
                    <span class="restaurant-delivery">🚚 ${restaurant.deliveryTime}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Render Menu Items
function renderMenuItems(itemsToRender) {
    const grid = document.getElementById('menuGrid');
    grid.innerHTML = itemsToRender.map(item => `
        <div class="menu-item" onclick="openFoodModal(${item.id})">
            <img src="${item.image}" alt="${item.name}" class="menu-image">
            <div class="menu-content">
                <h3 class="menu-name">${item.name}</h3>
                <div class="menu-price">₹${item.price}</div>
                <div class="menu-rating">⭐ ${item.rating} Rating</div>
            </div>
        </div>
    `).join('');
}

// Filter Restaurants
function filterRestaurants(cuisine) {
    currentFilter = cuisine;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Filter and render
    if (cuisine === 'all') {
        renderRestaurants(restaurants);
    } else {
        const filtered = restaurants.filter(r => r.cuisine === cuisine);
        renderRestaurants(filtered);
    }
}

// Open Food Modal
function openFoodModal(itemId) {
    const item = menuItems.find(m => m.id === itemId);
    if (!item) return;
    
    currentModalItem = item;
    modalQuantity = 1;
    
    document.getElementById('modalImage').src = item.image;
    document.getElementById('modalName').textContent = item.name;
    document.getElementById('modalDescription').textContent = item.description;
    document.getElementById('modalPrice').textContent = `₹${item.price}`;
    document.getElementById('modalRating').textContent = item.rating;
    document.getElementById('quantityInput').value = 1;
    
    document.getElementById('foodModal').classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Close Food Modal
function closeFoodModal() {
    document.getElementById('foodModal').classList.remove('show');
    document.body.style.overflow = 'auto';
    currentModalItem = null;
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('foodModal');
    if (event.target === modal) {
        closeFoodModal();
    }
});

// Increase Quantity
function increaseQuantity() {
    modalQuantity++;
    document.getElementById('quantityInput').value = modalQuantity;
}

// Decrease Quantity
function decreaseQuantity() {
    if (modalQuantity > 1) {
        modalQuantity--;
        document.getElementById('quantityInput').value = modalQuantity;
    }
}

// Add to Cart from Modal
function addToCartFromModal() {
    if (!currentModalItem) return;
    
    const existingItem = cart.find(item => item.id === currentModalItem.id);
    
    if (existingItem) {
        existingItem.quantity += modalQuantity;
    } else {
        cart.push({
            id: currentModalItem.id,
            name: currentModalItem.name,
            price: currentModalItem.price,
            image: currentModalItem.image,
            quantity: modalQuantity
        });
    }
    
    saveCartToStorage();
    updateCartUI();
    closeFoodModal();
    
    // Show notification
    showNotification(`${currentModalItem.name} added to cart!`);
}

// Toggle Cart
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('open');
}

// Remove from Cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCartToStorage();
    updateCartUI();
}

// Update Item Quantity in Cart
function updateCartItemQuantity(itemId, newQuantity) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(itemId);
        } else {
            item.quantity = newQuantity;
            saveCartToStorage();
            updateCartUI();
        }
    }
}

// Update Cart UI
function updateCartUI() {
    const cartItemsDiv = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const subtotalDiv = document.getElementById('subtotal');
    const totalDiv = document.getElementById('total');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Render cart items
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItemsDiv.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price}</div>
                    <div class="cart-item-controls">
                        <button onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span class="cart-item-qty">${item.quantity}</span>
                        <button onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = subtotal > 0 ? 40 : 0;
    const total = subtotal + deliveryFee;
    
    subtotalDiv.textContent = `₹${subtotal}`;
    totalDiv.textContent = `₹${total}`;
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 40;
    const total = subtotal + deliveryFee;
    
    alert(`Order Summary:\nSubtotal: ₹${subtotal}\nDelivery Fee: ₹${deliveryFee}\nTotal: ₹${total}\n\nThank you for your order! Your food will be delivered in 30 minutes.`);
    
    cart = [];
    saveCartToStorage();
    updateCartUI();
    toggleCart();
}

// Contact Form Submission
function handleContactForm(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    alert('Thank you for your message! We will get back to you soon.');
    event.target.reset();
}

// View Restaurant Details
function viewRestaurant(restaurantId) {
    const restaurant = restaurants.find(r => r.id === restaurantId);
    if (restaurant) {
        showNotification(`Loading ${restaurant.name}...`);
        // Here you can add functionality to show restaurant-specific menu
    }
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background-color: var(--primary);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        z-index: 400;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Local Storage Functions
function saveCartToStorage() {
    localStorage.setItem('fastAndServeCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('fastAndServeCart');
    if (saved) {
        cart = JSON.parse(saved);
    }
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
