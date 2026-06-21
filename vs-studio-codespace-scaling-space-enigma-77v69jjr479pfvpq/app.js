// ====================================
// MAIN APP INITIALIZATION
// ====================================
const STORAGE_KEY = 'foodstudio-users';

const menuItems = [
  { id: 1, title: 'Margherita Pizza', description: 'Classic tomato, mozzarella, basil.', price: 12.5, category: 'pizza', emoji: '🍕', image: 'images/margherita-pizza.jpg' },
  { id: 2, title: 'Spicy Chicken Bowl', description: 'Grilled chicken with rice and veggies.', price: 14.0, category: 'bowl', emoji: '🍗', image: 'images/chicken-bowl.jpg' },
  { id: 3, title: 'Avocado Toast', description: 'Smashed avocado on toasted sourdough.', price: 9.5, category: 'bowl', emoji: '🥑', image: 'images/avocado-toast.jpg' },
  { id: 4, title: 'Berry Smoothie', description: 'Strawberry, blueberry, banana blend.', price: 7.5, category: 'drink', emoji: '🧋', image: 'images/berry-smoothie.jpg' },
  { id: 5, title: 'Mango Lassi', description: 'Creamy mango drink with yogurt.', price: 6.5, category: 'drink', emoji: '🥭', image: 'images/mango-lassi.jpg' },
  { id: 6, title: 'Pepperoni Pizza', description: 'Loaded pepperoni with extra cheese.', price: 13.5, category: 'pizza', emoji: '🍕', image: 'images/pepperoni-pizza.jpg' },
  { id: 7, title: 'Teriyaki Bowl', description: 'Veggies, rice, and teriyaki chicken.', price: 15.0, category: 'bowl', emoji: '🥢', image: 'images/teriyaki-bowl.jpg' },
  { id: 8, title: 'Iced Matcha Latte', description: 'Creamy iced matcha with oat milk.', price: 6.75, category: 'drink', emoji: '🍵', image: 'images/matcha-latte.jpg' },
];

const restaurants = [
  { id: 1, name: 'Pizza Palace', rating: 4.8, reviews: 342, location: '0.5 km away', cuisine: 'Italian', image: '🍕', distance: 0.5, lat: 0, lon: 0 },
  { id: 2, name: 'Taste of Asia', rating: 4.6, reviews: 289, location: '1.2 km away', cuisine: 'Asian Fusion', image: '🥢', distance: 1.2, lat: 0, lon: 0 },
  { id: 3, name: 'Green Leaf Cafe', rating: 4.7, reviews: 156, location: '0.8 km away', cuisine: 'Vegan & Vegetarian', image: '🥗', distance: 0.8, lat: 0, lon: 0 },
  { id: 4, name: 'Burger Bliss', rating: 4.5, reviews: 412, location: '1.1 km away', cuisine: 'American', image: '🍔', distance: 1.1, lat: 0, lon: 0 },
  { id: 5, name: 'Smoothie Station', rating: 4.9, reviews: 203, location: '0.3 km away', cuisine: 'Healthy Drinks', image: '🧋', distance: 0.3, lat: 0, lon: 0 },
  { id: 6, name: 'Taco Fiesta', rating: 4.4, reviews: 198, location: '1.5 km away', cuisine: 'Mexican', image: '🌮', distance: 1.5, lat: 0, lon: 0 },
];

const authScreen = document.getElementById('auth-screen') || null;
const otpScreen = document.getElementById('otp-screen') || null;
const dashboardScreen = document.getElementById('dashboard-screen') || null;
const loginView = document.getElementById('loginView') || null;
const signupView = document.getElementById('signupView') || null;
const showLoginBtn = document.getElementById('showLoginBtn') || null;
const showSignupBtn = document.getElementById('showSignupBtn') || null;
const loginForm = document.getElementById('loginForm') || null;
const signupForm = document.getElementById('signupForm') || null;
const otpForm = document.getElementById('otpForm') || null;
const resendOtpBtn = document.getElementById('resendOtpBtn') || null;
const otpIntro = document.getElementById('otpIntro') || null;
const otpDisplay = document.getElementById('otpDisplay') || null;
const logoutBtn = document.getElementById('logoutBtn') || null;
const userName = document.getElementById('userName') || null;
const topbar = document.querySelector('.topbar') || null;
const menuGrid = document.getElementById('menuGrid') || null;
const cartItems = document.getElementById('cartItems') || null;
const cartTotal = document.getElementById('cartTotal') || null;
const cartStatus = document.getElementById('cartStatus') || null;
const checkoutBtn = document.getElementById('checkoutBtn') || null;
const toast = document.getElementById('toast') || null;
const filterButtons = document.querySelectorAll('.filter-button') || [];
const searchInput = document.getElementById('searchInput') || null;
const tabFilters = document.querySelectorAll('.tab-filter') || [];
const refreshLocationBtn = document.getElementById('refreshLocationBtn') || null;
const currentLocation = document.getElementById('currentLocation') || null;
const restaurantList = document.getElementById('restaurantList') || null;
const nearbyRestaurants = document.getElementById('nearbyRestaurants') || null;

let cart = {};
let currentCategory = 'all';
let pendingOtp = '';
let pendingPhone = '';
let pendingName = '';
let pendingMode = '';
let currentUser = null;
let userLocation = { lat: 40.7128, lon: -74.0060 };
let locationWatchId = null;
let currentSection = 'all';
let searchQuery = '';

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function findUser(phone) {
  return getUsers().find(user => user.phone === phone);
}

function showScreen(screenId) {
  authScreen.classList.toggle('active', screenId === 'auth-screen');
  otpScreen.classList.toggle('active', screenId === 'otp-screen');
  dashboardScreen.classList.toggle('active', screenId === 'dashboard-screen');
  if (logoutBtn) {
    logoutBtn.hidden = screenId !== 'dashboard-screen';
  }
  if (topbar) {
    topbar.classList.toggle('no-image', screenId !== 'dashboard-screen');
  }
}

function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => (toast.hidden = true), 200);
  }, 1800);
}

function setAuthTab(mode) {
  showLoginBtn.classList.toggle('active', mode === 'login');
  showSignupBtn.classList.toggle('active', mode === 'signup');
  loginView.classList.toggle('active', mode === 'login');
  signupView.classList.toggle('active', mode === 'signup');
}

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function sendOtp(phone) {
  const otp = generateOtp();
  const fullPhone = `+91 ${phone}`;
  otpIntro.textContent = `A one-time code was sent to ${fullPhone}.`;
  if (otpDisplay) {
    otpDisplay.innerHTML = `Your OTP is <strong>${otp}</strong>`;
  }
  showToast(`OTP sent to ${fullPhone}: ${otp}`);
  return otp;
}

function prepareOtpScreen(phone, mode, name = '') {
  pendingPhone = phone;
  pendingName = name;
  pendingMode = mode;
  pendingOtp = sendOtp(phone);
  showScreen('otp-screen');
}

function getFallbackAreaName(lat, lon) {
  const cities = [
    { name: 'Mumbai', lat: 19.0760, lon: 72.8777 },
    { name: 'Delhi', lat: 28.7041, lon: 77.1025 },
    { name: 'Bangalore', lat: 12.9716, lon: 77.5946 },
    { name: 'Chennai', lat: 13.0827, lon: 80.2707 },
    { name: 'Kolkata', lat: 22.5726, lon: 88.3639 },
    { name: 'Hyderabad', lat: 17.3850, lon: 78.4867 },
    { name: 'Pune', lat: 18.5204, lon: 73.8567 },
    { name: 'Ahmedabad', lat: 23.0225, lon: 72.5714 },
    { name: 'Jaipur', lat: 26.9124, lon: 75.7873 },
    { name: 'Noida', lat: 28.5355, lon: 77.3910 },
  ];
  let nearest = cities[0];
  let minDistance = Infinity;

  for (let city of cities) {
    const dLat = (city.lat - lat) * Math.PI / 180;
    const dLon = (city.lon - lon) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat * Math.PI / 180) * Math.cos(city.lat * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = 6371 * c;
    if (distance < minDistance) {
      minDistance = distance;
      nearest = city;
    }
  }

  return nearest.name;
}

function extractAreaName(address, displayName) {
  if (!address) return null;
  const candidates = [
    'house',
    'building',
    'attraction',
    'landmark',
    'road',
    'pedestrian',
    'footway',
    'neighbourhood',
    'suburb',
    'quarter',
    'residential',
    'locality',
    'village',
    'hamlet',
    'town',
    'city_district',
    'city',
    'county',
    'state_district',
    'state',
    'region',
    'country',
  ];

  for (const field of candidates) {
    if (address[field]) {
      return address[field];
    }
  }

  if (displayName) {
    const cleaned = displayName.split(',').map(part => part.trim()).filter(Boolean);
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2).join(', ');
    }
    return cleaned[0] || null;
  }

  return null;
}

function fetchAreaName(lat, lon) {
  const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`;
  return fetch(url, {
    headers: {
      'Accept': 'application/json',
    },
  })
    .then(response => response.ok ? response.json() : Promise.reject())
    .then(data => {
      if (!data) return null;
      const name = extractAreaName(data.address, data.display_name);
      return name;
    })
    .catch(() => null);
}

function updateLocationText(lat, lon) {
  userLocation = { lat, lon };
  currentLocation.textContent = 'Finding exact location name...';
  fetchAreaName(lat, lon).then(name => {
    if (name) {
      currentLocation.textContent = `Live location: ${name}`;
    } else {
      currentLocation.textContent = `Live location: near ${getFallbackAreaName(lat, lon)}`;
    }
  });
}

function initLocation() {
  if (!navigator.geolocation) {
    currentLocation.textContent = 'Geolocation not supported in this browser.';
    return;
  }

  if (locationWatchId !== null) {
    navigator.geolocation.clearWatch(locationWatchId);
  }

  locationWatchId = navigator.geolocation.watchPosition(
    position => {
      updateLocationText(position.coords.latitude, position.coords.longitude);
    },
    error => {
      console.log('Geolocation error:', error);
      if (error.code === error.PERMISSION_DENIED) {
        currentLocation.textContent = 'Allow location access for live location.';
      } else {
        currentLocation.textContent = 'Unable to retrieve live location. Try refreshing.';
      }
    },
    {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 15000,
    }
  );
}

function renderRestaurantCard(restaurant) {
  return `
    <div class="restaurant-card">
      <div class="restaurant-image">${restaurant.image}</div>
      <div class="restaurant-info">
        <h3>${restaurant.name}</h3>
        <div class="restaurant-rating">
          ⭐ ${restaurant.rating} (${restaurant.reviews} reviews)
        </div>
        <div class="restaurant-details">
          <div class="restaurant-location">📍 ${restaurant.location}</div>
          <div>${restaurant.cuisine}</div>
        </div>
      </div>
    </div>
  `;
}

function renderRestaurants() {
  const sorted = [...restaurants].sort((a, b) => a.distance - b.distance);
  restaurantList.innerHTML = sorted.map(renderRestaurantCard).join('');
  nearbyRestaurants.innerHTML = sorted.map(renderRestaurantCard).join('');
}

function renderMenu() {
  const items = menuItems.filter(item => {
    const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
    const matchesSearch = searchQuery === '' || item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  menuGrid.innerHTML = items
    .map(item => `
      <article class="food-card" data-id="${item.id}">
        <div class="food-image">
          <img src="${item.image}" alt="${item.title}" onerror="this.style.display='none'" />
          <span class="food-emoji-fallback">${item.emoji}</span>
        </div>
        <span class="tag">${item.emoji} ${item.category}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <div class="food-footer">
          <span class="price">$${item.price.toFixed(2)}</span>
          <button class="button button-secondary add-btn" data-id="${item.id}">Add</button>
        </div>
      </article>
    `)
    .join('');
}

function renderCart() {
  const entries = Object.values(cart);
  cartItems.innerHTML = entries.length
    ? entries
        .map(item => `
          <div class="cart-item">
            <div>
              <span><strong>${item.title}</strong></span>
              <span>${item.quantity} × $${item.price.toFixed(2)}</span>
            </div>
            <div class="quantity">
              <button class="button button-secondary decrease-btn" data-id="${item.id}">-</button>
              <button class="button button-secondary increase-btn" data-id="${item.id}">+</button>
            </div>
          </div>
        `)
        .join('')
    : '<p>Your cart is empty. Add something delicious!</p>';

  const total = entries.reduce((sum, item) => sum + item.quantity * item.price, 0);
  cartTotal.textContent = `$${total.toFixed(2)}`;
  checkoutBtn.disabled = total === 0;
  cartStatus.textContent = total === 0 ? 'Start selecting your favorites.' : 'Ready when you are!';
}

function updateCart(itemId, change = 1) {
  const item = menuItems.find(entry => entry.id === Number(itemId));
  if (!item) return;

  if (!cart[itemId]) {
    cart[itemId] = { ...item, quantity: 0 };
  }

  cart[itemId].quantity += change;

  if (cart[itemId].quantity <= 0) {
    delete cart[itemId];
  }

  renderCart();
}

function handleMenuClick(event) {
  const target = event.target.closest('[data-id]');
  if (!target) return;

  if (target.classList.contains('add-btn')) {
    updateCart(target.dataset.id, 1);
    showToast('Added to cart');
  }
}

function handleCartClick(event) {
  const target = event.target.closest('[data-id]');
  if (!target) return;

  if (target.classList.contains('increase-btn')) {
    updateCart(target.dataset.id, 1);
  }

  if (target.classList.contains('decrease-btn')) {
    updateCart(target.dataset.id, -1);
  }
}

function handleFilterClick(event) {
  const button = event.target.closest('.filter-button');
  if (!button) return;

  filterButtons.forEach(btn => btn.classList.toggle('active', btn === button));
  currentCategory = button.dataset.category;
  renderMenu();
}

function handleSectionChange(event) {
  const button = event.target.closest('.tab-filter');
  if (!button) return;

  tabFilters.forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
  currentSection = button.dataset.section;

  document.querySelectorAll('.content-section').forEach(section => section.classList.remove('active'));
  document.getElementById(`${currentSection}Section`).classList.add('active');
}

function loginUser(user) {
  currentUser = user;
  if (userName) {
    userName.textContent = `Hello, ${user.name}`;
  }
  localStorage.setItem('loggedIn', 'true');
  localStorage.setItem('userPhone', user.phone);
  localStorage.setItem('userName', user.name);
  showScreen('dashboard-screen');
  renderMenu();
  renderCart();
  renderRestaurants();
  initLocation();
}

function resetAuthForms() {
  loginForm.reset();
  signupForm.reset();
  otpForm.reset();
  pendingOtp = '';
  pendingPhone = '';
  pendingName = '';
  pendingMode = '';
  if (otpDisplay) {
    otpDisplay.textContent = 'Your OTP will appear here.';
  }
}

showLoginBtn.addEventListener('click', () => setAuthTab('login'));
showSignupBtn.addEventListener('click', () => setAuthTab('signup'));

loginForm.addEventListener('submit', event => {
  event.preventDefault();
  const phone = document.getElementById('loginPhone').value.trim();

  if (!phone) {
    showToast('Please enter your phone number.');
    return;
  }

  const user = findUser(phone);
  if (!user) {
    showToast('Phone number not registered. Please sign up first.');
    return;
  }

  prepareOtpScreen(phone, 'login');
});

signupForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('signupName').value.trim();
  const phone = document.getElementById('signupPhone').value.trim();

  if (!name) {
    showToast('Please enter your full name.');
    return;
  }

  if (!phone) {
    showToast('Please enter your phone number.');
    return;
  }

  if (findUser(phone)) {
    showToast('That phone number is already registered.');
    return;
  }

  prepareOtpScreen(phone, 'signup', name);
});

otpForm.addEventListener('submit', event => {
  event.preventDefault();
  const code = document.getElementById('otpCode').value.trim();

  if (code !== pendingOtp) {
    showToast('Invalid OTP. Please try again.');
    return;
  }

  let user = findUser(pendingPhone);
  if (pendingMode === 'signup') {
    if (!user) {
      const users = getUsers();
      users.push({ name: pendingName, phone: pendingPhone });
      saveUsers(users);
      user = findUser(pendingPhone);
    }
  }

  if (!user) {
    showToast('No account found. Please sign up.');
    showScreen('auth-screen');
    return;
  }

  loginUser(user);
  resetAuthForms();
  showToast('OTP verified. Welcome!');
});

resendOtpBtn.addEventListener('click', () => {
  if (!pendingPhone) {
    showToast('No active request to resend OTP.');
    return;
  }

  pendingOtp = sendOtp(pendingPhone);
});

refreshLocationBtn.addEventListener('click', () => {
  initLocation();
  showToast('Restarting live location tracking...');
});

searchInput.addEventListener('input', event => {
  searchQuery = event.target.value;
  renderMenu();
});

tabFilters.forEach(btn => btn.addEventListener('click', handleSectionChange));

logoutBtn?.addEventListener('click', event => {
  event.preventDefault();
  cart = {};
  currentUser = null;
  localStorage.removeItem('loggedIn');
  localStorage.removeItem('userPhone');
  localStorage.removeItem('userName');
  localStorage.removeItem('userOTP');
  if (userName) {
    userName.textContent = '';
  }
  showScreen('auth-screen');
  resetAuthForms();
  setAuthTab('login');
  filterButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.category === 'all'));
  showToast('You have been logged out.');
});

menuGrid.addEventListener('click', handleMenuClick);
cartItems.addEventListener('click', handleCartClick);
filterButtons.forEach(button => button.addEventListener('click', handleFilterClick));
checkoutBtn.addEventListener('click', () => {
  if (Object.keys(cart).length === 0) return;
  cart = {};
  renderCart();
  showToast('Order placed successfully!');
});

setAuthTab('login');
const storedPhone = localStorage.getItem('userPhone');
const storedName = localStorage.getItem('userName') || 'Guest';
const isLoggedIn = localStorage.getItem('loggedIn') === 'true';

if (storedPhone && isLoggedIn) {
  currentUser = { phone: storedPhone, name: storedName };
  if (userName) {
    userName.textContent = `Hello, ${storedName}`;
  }
  showScreen('dashboard-screen');
  if (menuGrid) {
    renderMenu();
  }
  if (refreshLocationBtn) {
    initLocation();
  }
} else {
  showScreen('auth-screen');
}
