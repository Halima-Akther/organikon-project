// DOM Elements
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const searchIcon = document.getElementById('search-icon');
const searchOverlay = document.getElementById('search-overlay');
const closeSearch = document.getElementById('close-search');
const newsletterForm = document.getElementById('newsletter-form');
const userIcon = document.getElementById('user-icon');
const cartCount = document.getElementById('cart-count');

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDTqzTAk3wIW1ao6gQJdk7i10xgLaNDDvY",
    authDomain: "daffodilhubdiu.firebaseapp.com",
    projectId: "daffodilhubdiu",
    storageBucket: "daffodilhubdiu.firebasestorage.app",
    messagingSenderId: "1066700757254",
    appId: "1:1066700757254:web:da7e82e7a66ed62a002687"
  };

// Initialize Firebase if it's not already initialized
if (typeof firebase === 'undefined') {
    // If Firebase SDKs are not loaded on this page, we don't initialize
    console.log('Firebase SDK not loaded on this page');
} else if (!firebase.apps.length) {
    // Initialize Firebase only if it hasn't been initialized yet
    firebase.initializeApp(firebaseConfig);
}

// Update UI based on authentication status
async function updateAuthUI(user) {
    // Find dashboard link in nav
    const dashboardLinks = document.querySelectorAll('.dashboard-link');
    
    if (user) {
        // User is logged in - load profile image
        await loadUserProfileImage(user);
        userIcon.href = 'dashboard.html';
        
        // Show dashboard link in nav
        dashboardLinks.forEach(link => {
            link.style.display = 'block';
        });
        
        // Add dashboard link if it doesn't exist
        if (navLinks && !document.querySelector('.nav-links .dashboard-link')) {
            const shopLink = document.querySelector('.nav-links a[href="products.html"]');
            if (shopLink) {
                const dashboardLi = document.createElement('li');
                const dashboardA = document.createElement('a');
                dashboardA.href = 'dashboard.html';
                dashboardA.className = 'dashboard-link';
                dashboardA.textContent = 'Dashboard';
                
                // If we're on the dashboard page, add active class
                if (window.location.pathname.includes('dashboard.html')) {
                    dashboardA.classList.add('active');
                }
                
                dashboardLi.appendChild(dashboardA);
                shopLink.parentNode.parentNode.insertBefore(dashboardLi, shopLink.parentNode.nextSibling);
            }
        }
    } else {
        // User is not logged in
        userIcon.innerHTML = '<i class="fas fa-user"></i>';
        userIcon.href = 'login.html';
        
        // Hide dashboard link in nav
        dashboardLinks.forEach(link => {
            const li = link.closest('li');
            if (li) li.style.display = 'none';
        });
    }
}

// Toggle Mobile Menu
mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenu.querySelector('i').classList.toggle('fa-bars');
    mobileMenu.querySelector('i').classList.toggle('fa-times');
});

// Search Functionality
searchIcon.addEventListener('click', (e) => {
    e.preventDefault();
    searchOverlay.classList.add('active');
    setTimeout(() => {
        searchOverlay.querySelector('input').focus();
    }, 100);
});

closeSearch.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
});

// Close search on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
        searchOverlay.classList.remove('active');
    }
});

// Close search when clicking outside the search form
searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
        searchOverlay.classList.remove('active');
    }
});

// Handle search form submission
const searchForm = document.getElementById('search-form');
if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const searchInput = searchForm.querySelector('input');
        const searchQuery = searchInput.value.trim();
        
        if (searchQuery) {
            // Store search query in sessionStorage
            sessionStorage.setItem('elanzo_search_query', searchQuery);
            
            // Redirect to products page with search parameter
            window.location.href = `products.html?search=${encodeURIComponent(searchQuery)}`;
        } else {
            showToast('Please enter a search term', 'info');
        }
    });
}

// Newsletter Subscription
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        
        if (email && validateEmail(email)) {
            // Simulate API call
            setTimeout(() => {
                showToast('Thank you for subscribing to our newsletter!', 'success');
                newsletterForm.reset();
            }, 1000);
        } else {
            showToast('Please enter a valid email address', 'error');
        }
    });
}

// Email validation helper
function validateEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// Toast notification system
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Shopping Cart Functions
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('elanzo_cart') || '[]');
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = itemCount;
}

// Load user profile image
async function loadUserProfileImage(user) {
    try {
        // Check localStorage first for cached image
        const cachedImage = localStorage.getItem('user_profile_image');
        
        if (cachedImage) {
            updateUserIconWithImage(cachedImage);
        }
        
        // Then check Firestore for latest image
        if (firebase.firestore) {
            const userDoc = await firebase.firestore()
                .collection('users')
                .doc(user.uid)
                .get();
            
            if (userDoc.exists) {
                const userData = userDoc.data();
                if (userData.profileImage) {
                    updateUserIconWithImage(userData.profileImage);
                    localStorage.setItem('user_profile_image', userData.profileImage);
                    
                    // Store user data for other uses
                    localStorage.setItem('user_profile_data', JSON.stringify({
                        name: userData.name,
                        email: userData.email,
                        profileImage: userData.profileImage
                    }));
                }
            }
        }
    } catch (error) {
        console.error('Error loading user profile image:', error);
        // Fallback to default user icon
        userIcon.innerHTML = '<i class="fas fa-user-check"></i>';
    }
}

// Update user icon with profile image
function updateUserIconWithImage(imageUrl) {
    if (imageUrl && userIcon) {
        userIcon.innerHTML = `<img src="${imageUrl}" alt="Profile" style="width: 24px; height: 24px; border-radius: 50%; object-fit: cover; border: 2px solid var(--primary-color);">`;
    } else {
        userIcon.innerHTML = '<i class="fas fa-user-check"></i>';
    }
}

// Get current user profile data
function getCurrentUserProfile() {
    const profileData = localStorage.getItem('user_profile_data');
    return profileData ? JSON.parse(profileData) : null;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Check if Firebase is loaded
    if (typeof firebase !== 'undefined' && firebase.apps.length > 0) {
        // Listen for authentication state changes
        firebase.auth().onAuthStateChanged((user) => {
            updateAuthUI(user);
        });
    } else {
        // Use the legacy authentication method if Firebase is not available
        const isLoggedIn = localStorage.getItem('elanzo_user') !== null;
        updateAuthUI(isLoggedIn ? { isLegacyAuth: true } : null);
    }
    
    updateCartCount();
    
    // Add a CSS class to body to indicate JS is loaded
    document.body.classList.add('js-loaded');
});

// Append the toast container style
const toastStyles = document.createElement('style');
toastStyles.textContent = `
    .toast {
        position: fixed;
        bottom: 20px;
        right: 20px;
        max-width: 350px;
        background: white;
        color: #333;
        padding: 16px 20px;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        font-size: 14px;
        transform: translateY(100px);
        opacity: 0;
        transition: all 0.3s ease;
    }
    
    .toast.show {
        transform: translateY(0);
        opacity: 1;
    }
    
    .toast.success {
        border-left: 4px solid var(--success-color);
    }
    
    .toast.error {
        border-left: 4px solid var(--error-color);
    }
    
    .toast.info {
        border-left: 4px solid var(--primary-color);
    }
    
    @media (max-width: 768px) {
        .toast {
            max-width: 90%;
            left: 5%;
            right: 5%;
        }
    }
`;

document.head.appendChild(toastStyles);