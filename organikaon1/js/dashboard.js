// Simple Dashboard Implementation
class SimpleDashboard {
    constructor() {
        this.currentUser = null;
        this.userProfile = null;
        this.orders = [];
        this.wishlist = [];
        this.currentSection = 'overview';
        
        this.init();
    }

    async init() {
        console.log('Initializing Simple Dashboard...');
        
        // Wait for Firebase to be ready
        if (typeof firebase === 'undefined') {
            console.error('Firebase not loaded');
            this.showError('Firebase not available');
            return;
        }

        // Initialize Firebase auth listener
        firebase.auth().onAuthStateChanged(async (user) => {
            if (user) {
                console.log('User authenticated:', user.email);
                this.currentUser = user;
                await this.loadUserData();
                this.renderDashboard();
            } else {
                console.log('No user authenticated - redirecting to login');
                window.location.href = 'login.html';
            }
        });

        this.initEventListeners();
        this.setupPageVisibilityListener();
    }
    
    setupPageVisibilityListener() {
        // Listen for when user returns to the dashboard tab/window
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && this.currentUser) {
                console.log('Dashboard became visible, refreshing data...');
                this.refreshOrders();
            }
        });
        
        // Also listen for focus events
        window.addEventListener('focus', () => {
            if (this.currentUser) {
                console.log('Dashboard window focused, refreshing data...');
                this.refreshOrders();
            }
        });
    }

    async loadUserData() {
        try {
            // Load user profile
            await this.loadUserProfile();
            
            // Load orders
            await this.loadOrders();
            
            // Load wishlist
            await this.loadWishlist();
            
            console.log('User data loaded successfully');
        } catch (error) {
            console.error('Error loading user data:', error);
            // Create sample data if Firebase fails
            this.createSampleData();
        }
    }

    async loadUserProfile() {
        try {
            const userDoc = await firebase.firestore()
                .collection('users')
                .doc(this.currentUser.uid)
                .get();

            if (userDoc.exists) {
                this.userProfile = userDoc.data();
            } else {
                // Create new user profile
                this.userProfile = {
                    name: this.currentUser.displayName || 'User',
                    email: this.currentUser.email,
                    profileImage: '',
                    phone: '',
                    address: '',
                    createdAt: new Date().toISOString()
                };
                
                // Save to Firestore
                await firebase.firestore()
                    .collection('users')
                    .doc(this.currentUser.uid)
                    .set(this.userProfile);
            }
            
            this.updateUserProfile();
        } catch (error) {
            console.error('Error loading user profile:', error);
            // Fallback profile
            this.userProfile = {
                name: this.currentUser.displayName || 'User',
                email: this.currentUser.email,
                profileImage: '',
                phone: '',
                address: ''
            };
            this.updateUserProfile();
        }
    }

    async loadOrders() {
        try {
            console.log('Loading orders from Firebase for user:', this.currentUser.uid);
            const ordersSnapshot = await firebase.firestore()
                .collection('orders')
                .where('userId', '==', this.currentUser.uid)
                .orderBy('createdAt', 'desc')
                .get();
            
            this.orders = ordersSnapshot.docs.map(doc => {
                const data = doc.data();
                console.log('Processing order from Firebase:', data.orderId, data.total);
                return {
                    id: doc.id,
                    ...data,
                    // Convert Firestore timestamp to readable date
                    createdAt: data.createdAt && data.createdAt.toDate ? 
                        data.createdAt.toDate().toLocaleDateString() : 
                        (data.createdAt || new Date().toLocaleDateString())
                };
            });
            
            console.log('Orders loaded from Firebase:', this.orders.length);
            console.log('Order data:', this.orders);
            
            // Don't create sample data - always show real Firebase data only
            if (this.orders.length === 0) {
                console.log('No orders found in Firebase - showing empty state');
            }
        } catch (error) {
            console.error('Error loading orders from Firebase:', error);
            // Initialize empty orders array instead of sample data
            this.orders = [];
            console.log('Firebase error - showing empty orders state');
        }
    }
    
    // Method to refresh orders data (called when returning from cart)
    async refreshOrders() {
        console.log('Refreshing orders data...');
        await this.loadOrders();
        
        // Update the UI if we're currently viewing orders
        if (this.currentSection === 'orders') {
            this.renderOrders();
        }
        
        // Update overview stats
        this.renderOverview();
    }

    async loadWishlist() {
        try {
            console.log('Loading wishlist from Firebase for user:', this.currentUser.uid);
            const wishlistSnapshot = await firebase.firestore()
                .collection('wishlist')
                .where('userId', '==', this.currentUser.uid)
                .get();
            
            this.wishlist = wishlistSnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            
            console.log('Wishlist loaded from Firebase:', this.wishlist.length);
            
            // Don't create sample wishlist automatically - let users add their own items
        } catch (error) {
            console.error('Error loading wishlist from Firebase:', error);
            console.log('Using empty wishlist');
            this.wishlist = [];
        }
    }

    createSampleData() {
        this.orders = this.getSampleOrders();
        this.wishlist = this.getSampleWishlist();
    }
    
    async createSampleOrder() {
        try {
            const sampleOrder = {
                userId: this.currentUser.uid,
                orderId: 'ORG-DEMO-' + Date.now(),
                items: [
                    {
                        id: 4,
                        title: 'Organikaon Saffron Soothing Gel',
                        price: 299.99,
                        quantity: 1,
                        image: 'img/1.jpg'
                    }
                ],
                subtotal: 299.99,
                shipping: 0,
                tax: 20.99,
                total: 320.98,
                status: 'delivered',
                shippingAddress: '123 Demo Street, Demo City, Demo State',
                customerName: this.userProfile.name,
                customerEmail: this.userProfile.email,
                customerPhone: '+1 (555) 123-4567',
                paymentMethod: 'card',
                createdAt: firebase.firestore.Timestamp.now()
            };
            
            await firebase.firestore().collection('orders').add(sampleOrder);
            
            // Reload orders to include the new sample order
            await this.loadOrders();
            
            console.log('Sample order created successfully');
        } catch (error) {
            console.error('Error creating sample order:', error);
            this.orders = this.getSampleOrders();
        }
    }
    
    async createSampleWishlist() {
        try {
            const sampleWishlistItems = [
                
            ];
            
            // Add sample wishlist items to Firebase
            const batch = firebase.firestore().batch();
            sampleWishlistItems.forEach(item => {
                const wishlistRef = firebase.firestore().collection('wishlist').doc();
                batch.set(wishlistRef, item);
            });
            
            await batch.commit();
            
            // Reload wishlist to include the new sample items
            await this.loadWishlist();
            
            console.log('Sample wishlist items created successfully');
        } catch (error) {
            console.error('Error creating sample wishlist:', error);
            this.wishlist = this.getSampleWishlist();
        }
    }

    getSampleOrders() {
        return [
            {
                id: 'order1',
                orderId: 'ORG-001',
                items: [
                    {
                        id: 4,
                        title: 'Organikaon Saffron Soothing Gel',
                        price: 299.99,
                        quantity: 1,
                        image: 'img/1.jpg'
                    }
                ],
                total: 299.99,
                status: 'delivered',
                createdAt: '2024-01-15',
                shippingAddress: '123 Main St, City, State'
            },
            {
                id: 'order2',
                orderId: 'ORG-002',
                items: [
                    {
                        id: 5,
                        title: 'Organikaon Green Tea Face Mist',
                        price: 99.00,
                        quantity: 2,
                        image: 'img/2.jpg'
                    }
                ],
                total: 198.00,
                status: 'shipped',
                createdAt: '2024-01-20',
                shippingAddress: '123 Main St, City, State'
            }
        ];
    }

    getSampleWishlist() {
        return [];
    }

    updateUserProfile() {
        const userNameEl = document.getElementById('user-name');
        const userEmailEl = document.getElementById('user-email');
        const userAvatarEl = document.getElementById('user-avatar');

        if (userNameEl) userNameEl.textContent = this.userProfile.name;
        if (userEmailEl) userEmailEl.textContent = this.userProfile.email;
        
        if (userAvatarEl) {
            if (this.userProfile.profileImage) {
                userAvatarEl.innerHTML = `<img src="${this.userProfile.profileImage}" alt="Profile">`;
            } else {
                const initials = this.userProfile.name.split(' ').map(n => n[0]).join('').toUpperCase();
                userAvatarEl.innerHTML = initials;
            }
        }
    }

    renderDashboard() {
        this.renderSection(this.currentSection);
    }

    renderSection(section) {
        this.currentSection = section;
        const content = document.getElementById('dashboard-content');
        
        // Update active nav
        document.querySelectorAll('.dashboard-nav a').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.section === section) {
                link.classList.add('active');
            }
        });

        switch (section) {
            case 'overview':
                content.innerHTML = this.renderOverview();
                break;
            case 'orders':
                content.innerHTML = this.renderOrders();
                break;
            case 'wishlist':
                content.innerHTML = this.renderWishlist();
                break;
            case 'settings':
                content.innerHTML = this.renderSettings();
                this.initSettingsForm();
                break;
            default:
                content.innerHTML = this.renderOverview();
        }
    }

    renderOverview() {
        console.log('Rendering overview with orders:', this.orders.length);
        
        return `
            <h2 class="section-title">Welcome back, ${this.userProfile.name}!</h2>
            
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-number">Find your perfect products</div>
              
                </div>
                <div class="stat-card">
                    <div class="stat-number">Authentic products</div>
                 
                </div>
                <div class="stat-card">
                    <div class="stat-number">Give your review</div>
                    <div class="stat-label">Reviews</div>
                </div>
            </div>

            <h3>Recent Orders</h3>
            ${this.orders.length > 0 ? 
                this.orders.slice(0, 3).map(order => {
                    console.log('Rendering order:', order.orderId, order.total);
                    return `
                        <div class="order-item">
                            <div class="order-header">
                                <span class="order-id">Order #${order.orderId}</span>
                                <span class="order-status status-${order.status}">${order.status}</span>
                            </div>
                            <div class="order-details">
                                <div class="order-total">Total: ৳${typeof order.total === 'number' ? order.total.toFixed(2) : order.total}</div>
                                <div class="order-date">${order.createdAt}</div>
                            </div>
                        </div>
                    `;
                }).join('') :
                '<div class="empty-state"><i class="fas fa-shopping-bag"></i><p>No orders yet. <a href="products.html">Start shopping!</a></p></div>'
            }
        `;
    }

    renderOrders() {
        return `
            <h2 class="section-title">My Orders</h2>
            
            ${this.orders.length > 0 ? 
                this.orders.map(order => `
                    <div class="order-item">
                        <div class="order-header">
                            <span class="order-id">Order #${order.orderId}</span>
                            <span class="order-status status-${order.status}">${order.status}</span>
                        </div>
                        <div class="order-items">
                            ${order.items.map(item => `
                                <div style="display: flex; align-items: center; margin: 10px 0;">
                                    <img src="${item.image}" alt="${item.title}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px; margin-right: 15px;">
                                    <div>
                                        <div style="font-weight: 500;">${item.title}</div>
                                        <div style="color: #666;">Qty: ${item.quantity} × $${item.price}</div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        <div class="order-total" style="margin-top: 15px; font-weight: 600;">Total: $${order.total}</div>
                        <div style="color: #666; font-size: 14px;">Ordered on: ${order.createdAt}</div>
                    </div>
                `).join('') :
                '<div class="empty-state"><i class="fas fa-shopping-bag"></i><p>No orders found</p></div>'
            }
        `;
    }

    renderWishlist() {
        return `
            <h2 class="section-title">My Wishlist</h2>
            
            ${this.wishlist.length > 0 ? `
                <div class="product-grid">
                    ${this.wishlist.map(item => `
                        <div class="product-item">
                            <img src="${item.image}" alt="${item.title}">
                            <div class="product-title">${item.title}</div>
                            <div class="product-price">$${item.price}</div>
                            <button class="btn btn-primary" onclick="dashboard.removeFromWishlist('${item.id}')">
                                Remove
                            </button>
                        </div>
                    `).join('')}
                </div>
            ` :
                '<div class="empty-state"><i class="fas fa-heart"></i><p>Your wishlist is empty</p></div>'
            }
        `;
    }

    renderSettings() {
        return `
            <h2 class="section-title">Settings</h2>
            
            <form id="settings-form">
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" id="user-name-input" value="${this.userProfile.name}" required>
                </div>
                
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="user-email-input" value="${this.userProfile.email}" readonly>
                </div>
                
                <div class="form-group">
                    <label>Profile Image URL</label>
                    <input type="url" id="profile-image-input" value="${this.userProfile.profileImage || ''}" placeholder="https://example.com/image.jpg">
                </div>
                
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" id="user-phone-input" value="${this.userProfile.phone || ''}" placeholder="+1 (555) 123-4567">
                </div>
                
                <div class="form-group">
                    <label>Address</label>
                    <input type="text" id="user-address-input" value="${this.userProfile.address || ''}" placeholder="123 Main St, City, State">
                </div>
                
                <button type="submit" class="btn btn-primary">Save Changes</button>
            </form>
        `;
    }

    initEventListeners() {
        // Navigation links
        document.querySelectorAll('.dashboard-nav a[data-section]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.target.closest('a').dataset.section;
                this.renderSection(section);
            });
        });

        // Logout button
        document.getElementById('logout-btn').addEventListener('click', (e) => {
            e.preventDefault();
            this.logout();
        });
    }

    initSettingsForm() {
        const form = document.getElementById('settings-form');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                await this.updateSettings();
            });
        }
    }

    async updateSettings() {
        const name = document.getElementById('user-name-input').value;
        const profileImage = document.getElementById('profile-image-input').value;
        const phone = document.getElementById('user-phone-input').value;
        const address = document.getElementById('user-address-input').value;

        try {
            // Update user profile
            this.userProfile.name = name;
            this.userProfile.profileImage = profileImage;
            this.userProfile.phone = phone;
            this.userProfile.address = address;

            // Save to Firebase
            await firebase.firestore()
                .collection('users')
                .doc(this.currentUser.uid)
                .update({
                    name: name,
                    profileImage: profileImage,
                    phone: phone,
                    address: address
                });

            // Update UI
            this.updateUserProfile();
            this.showToast('Settings updated successfully!', 'success');
        } catch (error) {
            console.error('Error updating settings:', error);
            this.showToast('Error updating settings', 'error');
        }
    }

    async removeFromWishlist(itemId) {
        try {
            // Remove from Firebase
            await firebase.firestore()
                .collection('wishlist')
                .doc(itemId)
                .delete();

            // Remove from local array
            this.wishlist = this.wishlist.filter(item => item.id !== itemId);

            // Re-render wishlist
            this.renderSection('wishlist');
            this.showToast('Item removed from wishlist', 'success');
        } catch (error) {
            console.error('Error removing from wishlist:', error);
            this.showToast('Error removing item', 'error');
        }
    }

    async logout() {
        try {
            await firebase.auth().signOut();
            console.log('User signed out');
        } catch (error) {
            console.error('Error signing out:', error);
            this.showToast('Error signing out', 'error');
        }
    }

    showError(message) {
        document.getElementById('dashboard-content').innerHTML = `
            <div class="empty-state">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Error</h3>
                <p>${message}</p>
                <button class="btn btn-primary" onclick="location.reload()">Retry</button>
            </div>
        `;
    }

    showToast(message, type = 'info') {
        // Remove existing toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }

        // Create new toast
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007bff'};
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            z-index: 1000;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        `;
        toast.textContent = message;

        document.body.appendChild(toast);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing Simple Dashboard...');
    window.dashboard = new SimpleDashboard();
});
