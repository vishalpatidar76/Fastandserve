'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const RESTAURANTS = [
  {
    id: 1,
    name: 'Pizza Palace',
    cuisine: 'Italian',
    rating: 4.5,
    deliveryTime: '30-40 mins',
    image: '/images/restaurant1.jpg',
    items: [
      { id: 101, name: 'Margherita Pizza', price: 250, image: '/images/pizza1.jpg', desc: 'Fresh basil, mozzarella & tomato' },
      { id: 102, name: 'Pepperoni Pizza', price: 320, image: '/images/pizza2.jpg', desc: 'Extra cheese & pepperoni toppings' }
    ]
  },
  {
    id: 2,
    name: 'Burger Barn',
    cuisine: 'Burger',
    rating: 4.3,
    deliveryTime: '20-25 mins',
    image: '/images/restaurant2.jpg',
    items: [
      { id: 201, name: 'Cheeseburger', price: 180, image: '/images/burger1.jpg', desc: 'Juicy beef patty with melted cheese' },
      { id: 202, name: 'Classic Burger', price: 150, image: '/images/burger2.jpg', desc: 'Signature beef burger' }
    ]
  },
  {
    id: 3,
    name: 'Wok Express',
    cuisine: 'Asian',
    rating: 4.6,
    deliveryTime: '25-35 mins',
    image: '/images/restaurant3.jpg',
    items: [
      { id: 301, name: 'Kung Pao Chicken', price: 220, image: '/images/chinese1.jpg', desc: 'Spicy chicken with peanuts' }
    ]
  },
  {
    id: 4,
    name: 'Spice Route',
    cuisine: 'Indian',
    rating: 4.4,
    deliveryTime: '35-45 mins',
    image: '/images/restaurant4.jpg',
    items: [
      { id: 401, name: 'Chicken Tikka Masala', price: 280, image: '/images/indian1.jpg', desc: 'Creamy tomato sauce with tender chicken' }
    ]
  },
  {
    id: 5,
    name: 'Pasta House',
    cuisine: 'Italian',
    rating: 4.7,
    deliveryTime: '30-40 mins',
    image: '/images/restaurant5.jpg',
    items: [
      { id: 501, name: 'Spaghetti Carbonara', price: 270, image: '/images/pasta1.jpg', desc: 'Creamy sauce with bacon & cheese' }
    ]
  },
  {
    id: 6,
    name: 'Taco Fiesta',
    cuisine: 'Mexican',
    rating: 4.5,
    deliveryTime: '25-30 mins',
    image: '/images/restaurant6.jpg',
    items: [
      { id: 601, name: 'Beef Tacos', price: 190, image: '/images/tacos1.jpg', desc: 'Seasoned beef with fresh toppings' }
    ]
  }
];

const FEATURED_ITEMS = [
  { id: 1, name: 'Margherita Pizza', price: 250, image: '/images/pizza1.jpg', rating: 4.5, restaurant: 'Pizza Palace' },
  { id: 2, name: 'Cheeseburger', price: 180, image: '/images/burger1.jpg', rating: 4.3, restaurant: 'Burger Barn' },
  { id: 3, name: 'Kung Pao Chicken', price: 220, image: '/images/chinese1.jpg', rating: 4.6, restaurant: 'Wok Express' },
  { id: 4, name: 'Chicken Tikka Masala', price: 280, image: '/images/indian1.jpg', rating: 4.4, restaurant: 'Spice Route' },
  { id: 5, name: 'Spaghetti Carbonara', price: 270, image: '/images/pasta1.jpg', rating: 4.7, restaurant: 'Pasta House' },
  { id: 6, name: 'Beef Tacos', price: 190, image: '/images/tacos1.jpg', rating: 4.5, restaurant: 'Taco Fiesta' },
  { id: 7, name: 'Pepperoni Pizza', price: 320, image: '/images/pizza2.jpg', rating: 4.4, restaurant: 'Pizza Palace' },
  { id: 8, name: 'Classic Burger', price: 150, image: '/images/burger2.jpg', rating: 4.2, restaurant: 'Burger Barn' }
];

export default function FastAndServe() {
  const [cart, setCart] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [showCart, setShowCart] = useState(false);
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [filteredRestaurants, setFilteredRestaurants] = useState(RESTAURANTS);
  const [searchTerm, setSearchTerm] = useState('');

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('fastServeCart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('fastServeCart', JSON.stringify(cart));
  }, [cart]);

  // Filter restaurants by cuisine
  useEffect(() => {
    let filtered = RESTAURANTS;
    if (selectedCuisine !== 'All') {
      filtered = filtered.filter(r => r.cuisine === selectedCuisine);
    }
    if (searchTerm) {
      filtered = filtered.filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    setFilteredRestaurants(filtered);
  }, [selectedCuisine, searchTerm]);

  const addToCart = (item) => {
    const existingItem = cart.find(c => c.id === item.id);
    if (existingItem) {
      setCart(cart.map(c => c.id === item.id ? { ...c, qty: c.qty + quantity } : c));
    } else {
      setCart([...cart, { ...item, qty: quantity }]);
    }
    setSelectedFood(null);
    setQuantity(1);
    showNotification(`${item.name} added to cart!`);
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQty) => {
    if (newQty <= 0) removeFromCart(itemId);
    else setCart(cart.map(item => item.id === itemId ? { ...item, qty: newQty } : item));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = subtotal > 0 ? 40 : 0;
  const total = subtotal + deliveryFee;

  const showNotification = (message) => {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-5 right-5 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-slide-in';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white shadow-md z-50 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
              F&S
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Fast & Serve</h1>
          </div>
          <div className="hidden md:flex items-center gap-6 text-gray-700">
            <a href="#restaurants" className="hover:text-red-500 transition">Restaurants</a>
            <a href="#featured" className="hover:text-red-500 transition">Featured</a>
            <a href="#about" className="hover:text-red-500 transition">About</a>
          </div>
          <button
            onClick={() => setShowCart(!showCart)}
            className="relative bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-full hover:shadow-lg transition transform hover:scale-105"
          >
            🛒 Cart {cart.length > 0 && <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-500 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">{cart.length}</span>}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-28 pb-16 px-4 bg-gradient-to-r from-red-500 to-orange-500 text-white animate-fade-in">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-4">Order Food Online</h2>
          <p className="text-xl mb-8 text-orange-100">Delivery in 30 mins or get 50% off!</p>
          <input
            type="text"
            placeholder="Enter delivery address..."
            className="w-full max-w-md px-6 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-4 ring-yellow-400"
          />
        </div>
      </section>

      {/* Cuisine Filter */}
      <section className="py-8 px-4 bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-lg font-bold mb-4">Filter by Cuisine</h3>
          <div className="flex flex-wrap gap-3">
            {['All', 'Italian', 'Burger', 'Asian', 'Indian', 'Mexican'].map(cuisine => (
              <button
                key={cuisine}
                onClick={() => setSelectedCuisine(cuisine)}
                className={`px-6 py-2 rounded-full transition transform hover:scale-105 ${
                  selectedCuisine === cuisine
                    ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                {cuisine}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurants Section */}
      <section id="restaurants" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 animate-fade-in">Popular Restaurants</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRestaurants.map(restaurant => (
              <div
                key={restaurant.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:scale-105 animate-fade-in group"
              >
                <div className="relative overflow-hidden h-48">
                  <img 
                    src={restaurant.image} 
                    alt={restaurant.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3 bg-white rounded-full px-3 py-1 font-bold text-sm">
                    ⭐ {restaurant.rating}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{restaurant.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{restaurant.cuisine} Cuisine</p>
                  <p className="text-sm text-gray-500 mb-4 font-semibold">🚚 {restaurant.deliveryTime}</p>
                  <button className="mt-4 w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-2 rounded-lg hover:shadow-lg transition font-semibold">
                    View Menu
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section id="featured" className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 animate-fade-in">Featured Menu</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_ITEMS.map(item => (
              <div
                key={item.id}
                onClick={() => { setSelectedFood(item); setQuantity(1); }}
                className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition transform hover:scale-105 hover:z-10 animate-fade-in group"
              >
                <div className="relative overflow-hidden h-40 bg-gray-200">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition"></div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 mb-1">{item.name}</h3>
                  <p className="text-xs text-gray-500 mb-3 font-semibold">{item.restaurant}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-red-500">₹{item.price}</span>
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full font-bold">⭐ {item.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '⚡', title: 'Fast Delivery', desc: 'Get food in 30 mins' },
              { icon: '🔒', title: 'Secure Payment', desc: 'Safe & encrypted' },
              { icon: '🎁', title: 'Great Deals', desc: 'Exclusive offers' },
              { icon: '⭐', title: 'Quality Food', desc: 'Best restaurants' }
            ].map((feature, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl text-center hover:shadow-lg transition animate-bounce-in" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="text-5xl mb-3">{feature.icon}</div>
                <h3 className="font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold mb-4">Fast & Serve</h3>
            <p className="text-gray-400">Quick, delicious food delivery at your doorstep.</p>
          </div>
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">About</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Contact</h3>
            <p className="text-gray-400 text-sm">Email: info@fastandserve.com</p>
            <p className="text-gray-400 text-sm">Phone: +91 98765 43210</p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2024 Fast & Serve. All rights reserved.</p>
        </div>
      </footer>

      {/* Food Detail Modal */}
      {selectedFood && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-scale-in p-6 relative">
            <button
              onClick={() => setSelectedFood(null)}
              className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 rounded-full w-8 h-8 flex items-center justify-center text-gray-700 font-bold transition"
            >
              ✕
            </button>
            <div className="relative overflow-hidden rounded-lg mb-4 h-48 bg-gray-200">
              <img 
                src={selectedFood.image} 
                alt={selectedFood.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedFood.name}</h2>
            <p className="text-sm text-gray-500 mb-4 font-semibold">{selectedFood.restaurant}</p>
            <div className="flex justify-between items-center mb-6 pb-4 border-b">
              <span className="text-3xl font-bold text-red-500">₹{selectedFood.price}</span>
              <span className="text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full font-bold">⭐ {selectedFood.rating}</span>
            </div>
            <div className="mb-6">
              <p className="text-gray-600 text-sm mb-4">Select Quantity</p>
              <div className="flex items-center gap-4 bg-gray-100 w-fit rounded-lg p-2">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-xl text-red-500 font-bold px-3 hover:bg-red-100 rounded transition">−</button>
                <span className="font-bold text-lg w-8 text-center">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="text-xl text-green-500 font-bold px-3 hover:bg-green-100 rounded transition">+</button>
              </div>
            </div>
            <button
              onClick={() => addToCart(selectedFood)}
              className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold py-3 rounded-lg hover:shadow-lg transition transform hover:scale-105"
            >
              Add to Cart • ₹{selectedFood.price * quantity}
            </button>
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed right-0 top-0 h-screen w-96 bg-white shadow-2xl z-40 overflow-y-auto animate-slide-in-right pt-20">
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
            {cart.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Your cart is empty</p>
            ) : (
              <>
                <div className="space-y-4 mb-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center justify-between bg-gray-100 p-4 rounded-lg">
                      <div>
                        <h3 className="font-bold text-gray-800">{item.name}</h3>
                        <p className="text-sm text-gray-600">₹{item.price} × {item.qty}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => updateQuantity(item.id, item.qty - 1)} className="bg-red-500 text-white px-2 py-1 rounded">−</button>
                        <span className="font-bold">{item.qty}</span>
                        <button onClick={() => updateQuantity(item.id, item.qty + 1)} className="bg-green-500 text-white px-2 py-1 rounded">+</button>
                        <button onClick={() => removeFromCart(item.id)} className="ml-2 text-red-500 hover:text-red-700">🗑</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-300 pt-4 space-y-2 mb-6">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal:</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Delivery Fee:</span>
                    <span>₹{deliveryFee}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-gray-800 pt-2 border-t">
                    <span>Total:</span>
                    <span className="text-red-500">₹{total}</span>
                  </div>
                </div>
                <button className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold py-3 rounded-lg hover:shadow-lg transition transform hover:scale-105">
                  Checkout
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-in {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes slide-in-right {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes scale-in {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes bounce-in {
          0%, 100% { opacity: 0; transform: scale(0.9); }
          50% { opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.6s ease-in-out; }
        .animate-slide-in { animation: slide-in 0.4s ease-out; }
        .animate-slide-in-right { animation: slide-in-right 0.3s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s ease-out; }
        .animate-bounce-in { animation: bounce-in 0.6s ease-out; }
      `}</style>
    </div>
  );
}
