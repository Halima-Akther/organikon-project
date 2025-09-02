/**
 * Product Details Page
 * This script handles loading and displaying product details from the URL parameter
 * Created: August 2025
 */

// Global variables
let currentProduct = null;
let currentQuantity = 1;

// Get product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = parseInt(urlParams.get('id'));

// DOM Elements
const productTitle = document.getElementById('product-title');
const productCategory = document.getElementById('product-category');
const productPrice = document.getElementById('product-price');
const productRating = document.getElementById('product-rating');
const ratingCount = document.getElementById('rating-count');
const productDescription = document.getElementById('product-description');
const productSKU = document.getElementById('product-sku');
const productAvailability = document.getElementById('product-availability');
const productTags = document.getElementById('product-tags');
const mainProductImage = document.getElementById('main-product-image');
const productThumbnails = document.getElementById('product-thumbnails');
const fullDescription = document.getElementById('full-description');
const additionalInfoContent = document.getElementById('additional-info-content');
const reviewsList = document.getElementById('reviews-list');
const reviewCount = document.getElementById('review-count');
const relatedProducts = document.getElementById('related-products');
const decreaseQuantity = document.getElementById('decrease-quantity');
const increaseQuantity = document.getElementById('increase-quantity');
const productQuantity = document.getElementById('product-quantity');
const addToCartBtn = document.getElementById('add-to-cart-btn');
const wishlistBtn = document.getElementById('wishlist-btn');
const reviewForm = document.getElementById('review-form');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Function to reset UI elements before loading new product data
// This prevents any stale/hardcoded content from showing
function resetProductUI() {
  // Reset text elements
  productTitle.textContent = 'Loading...';
  productCategory.textContent = '';
  productDescription.textContent = '';
  if (fullDescription) fullDescription.innerHTML = '';
  productSKU.textContent = '';
  productTags.innerHTML = '';
  
  // Reset image
  if (mainProductImage) mainProductImage.src = 'img/products/product-placeholder.jpg';
  if (productThumbnails) productThumbnails.innerHTML = '';
  
  // Clear tab contents
  tabContents.forEach(content => {
    if (content.id !== 'tab-reviews') {
      content.innerHTML = '<p class="p-4">Loading content...</p>';
    }
  });
  
  // Reset related products
  if (relatedProducts) relatedProducts.innerHTML = '';
  
  console.log('Product UI reset complete');
}

// Get product ID from URL
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');

// Initialize product data
let currentProduct = null;
let productReviews = [];

// Initialize wishlist
let wishlist = JSON.parse(localStorage.getItem('elanzo_wishlist')) || [];

// Load product details
document.addEventListener('DOMContentLoaded', () => {
    // Update cart count
    updateCartCount();
    
    // Reset UI first to clear any hardcoded elements
    resetProductUI();
    
    // Check URL for product ID parameter
    if (productId) {
        console.log('Found product ID in URL:', productId);
        // Load product details first
        loadProductDetails(productId);
        
        // Note: All initialization of UI components happens in the loadProductDetails function
        // after the product data is successfully loaded
    } else {
        console.warn('No product ID provided in URL');
        // Show error message
        showToast('No product ID provided', 'error');
        // Redirect to products page if no ID is provided
        setTimeout(() => {
            window.location.href = 'products.html';
        }, 1500);
    }
    
    // Initialize review form
    initReviewForm();
});

// Load product details
function loadProductDetails(id) {
    // Make sure id is correctly parsed as integer
    const productId = parseInt(id);
    console.log('Loading product with ID:', productId);
    console.log('Available products:', products.length);
    console.log('All product IDs:', products.map(p => p.id).join(', '));
    
    // Find the product with matching ID by ensuring type consistency with parseInt
    currentProduct = products.find(product => parseInt(product.id) === productId);
    console.log('Found product:', currentProduct);
    
    // Debug info for troubleshooting
    console.log('Product IDs in array:', products.map(p => p.id).join(', '));
    // Force productId to be treated as number for debugging
    products.forEach(p => console.log(`Comparing product ID ${p.id} (${typeof p.id}) with URL ID ${productId} (${typeof productId}): ${parseInt(p.id) === productId ? 'MATCH' : 'NO MATCH'}`));
    
    // Handle product not found case
    if (!currentProduct) {
        console.error(`Product with ID ${productId} not found in products array`);
        console.log('Available product IDs:', products.map(p => p.id).join(', '));
        showToast('Product not found', 'error');
        setTimeout(() => {
            window.location.href = 'products.html';
        }, 2000);
        return;
    }
    
    // Update page title and metadata with product name
    document.title = `${currentProduct.title} - organikaon`;
    
    // Log successful product loading
    console.log('Successfully loaded product:', currentProduct.title, 'with ID:', currentProduct.id);
    
    // Remove any stale/hardcoded product content that might be visible
    // before we update with the correct product data
    resetProductUI();
    
    // Update product details
    productTitle.textContent = currentProduct.title;
    productCategory.textContent = currentProduct.category;
    
    // Format price with better display logic
    const priceDisplay = document.querySelector('#product-price');
    const originalPriceDisplay = document.querySelector('#original-price');
    const discountBadge = document.querySelector('.text-red-600');
    
    // Calculate discount percentage if oldPrice exists
    let discountPercent = 0;
    if (currentProduct.oldPrice) {
        discountPercent = Math.round(((currentProduct.oldPrice - currentProduct.price) / currentProduct.oldPrice) * 100);
    }
    
    // Update price display
    if (priceDisplay) {
        priceDisplay.textContent = `৳${currentProduct.price.toFixed(2)}`;
    }
    
    // Update original price if applicable
    if (originalPriceDisplay) {
        if (currentProduct.oldPrice) {
            originalPriceDisplay.textContent = `৳${currentProduct.oldPrice.toFixed(2)}`;
            originalPriceDisplay.style.display = 'inline';
        } else {
            originalPriceDisplay.style.display = 'none';
        }
    }
    
    // Update discount badge if applicable
    if (discountBadge && discountPercent > 0) {
        discountBadge.textContent = `${discountPercent}% OFF`;
        discountBadge.style.display = 'inline-flex';
    } else if (discountBadge) {
        discountBadge.style.display = 'none';
    }
    
    // Set product description
    productDescription.textContent = currentProduct.description || 'No description available.';
    fullDescription.innerHTML = currentProduct.fullDescription || currentProduct.description || 'No description available.';
    
    // Set product meta
    productSKU.textContent = currentProduct.sku || 'N/A';
    const inStock = currentProduct.inStock !== false; // Default to true if not specified
    productAvailability.textContent = inStock ? 'In Stock' : 'Out of Stock';
    productAvailability.className = inStock ? 'text-green-600' : 'text-red-600';
    
    // Update breadcrumb product name
    const breadcrumbProduct = document.getElementById('breadcrumb-product');
    if (breadcrumbProduct) {
        breadcrumbProduct.textContent = currentProduct.title;
    }
    
    // Update product tags with modern styling
    if (currentProduct.tags && currentProduct.tags.length > 0) {
        productTags.innerHTML = currentProduct.tags.map(tag => 
            `<span class="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-medium mr-2">${tag}</span>`
        ).join('');
    } else {
        productTags.innerHTML = '<span class="bg-gray-100 text-gray-500 px-2 py-1 rounded-full text-xs font-medium">No tags</span>';
    }
    
    // Update the main product image
    if (currentProduct.image) {
        console.log('Product image path:', currentProduct.image); // Debug
        mainProductImage.src = currentProduct.image;
        // Force reload image by adding timestamp to prevent browser caching
        mainProductImage.src = currentProduct.image + '?t=' + new Date().getTime();
    } else {
        console.warn('No image found for product ID:', id);
        mainProductImage.src = 'img/products/product-placeholder.jpg';
    }
    mainProductImage.alt = currentProduct.title;
    
    // Generate thumbnails
    generateThumbnails(currentProduct);
    
    // Generate additional info
    generateAdditionalInfo(currentProduct);
    
    // Load reviews
    loadProductReviews(id);
    
    // Load related products
    loadRelatedProducts(currentProduct.category);
    
    // Check if product is in wishlist
    updateWishlistButton();
    
    // Re-initialize all functionality after product is loaded
    // Using a slightly longer timeout to ensure DOM is fully updated
    setTimeout(() => {
        // Initialize all product-specific functionality
        initTabs();
        initQuantityControls();
        initAddToCart();
        initWishlist();
        
        // Initialize the first tab content
        const firstTabBtn = document.querySelector('.tab-btn');
        if (firstTabBtn) {
            console.log('Activating first tab for product:', currentProduct.title);
            firstTabBtn.click();
        }
        
        // Show success message
        showToast(`Loaded: ${currentProduct.title}`, 'success');
    }, 200);
}

// Generate thumbnails
function generateThumbnails(product) {
    // Clear existing thumbnails
    productThumbnails.innerHTML = '';
    console.log('Generating thumbnails for product:', product.title);
    
    // Create array of images (main image + gallery)
    const images = [];
    
    // Always add main product image first
    if (product.image) {
        console.log('Adding main product image:', product.image);
        images.push(product.image);
        
        // Create variations for thumbnails (simulated gallery)
        // In a real app, each product would have its own gallery images
        const productIdNum = parseInt(product.id);
        const productImgPath = product.image.split('.')[0]; // Remove extension
        const imgExtension = product.image.split('.').pop(); // Get extension
        
        // Add 3 variations of the product image as thumbnails
        // This ensures each product has unique thumbnails
        for (let i = 1; i <= 3; i++) {
            images.push(`${productImgPath}_${i}.${imgExtension}`);
        }
    } else {
        console.log('No main product image found, using placeholder');
        images.push('img/products/product-placeholder.jpg');
    }
    
    // Add gallery images if available
    if (product.gallery && Array.isArray(product.gallery)) {
        images.push(...product.gallery);
    } else {
        // If no gallery, add some variations or duplicates for demonstration
        // Only add additional thumbnails if we have a main image
        if (product.image) {
            // For variation, we could add different versions or just use the same image
            images.push(
                product.image,
                product.image,
                product.image
            );
        }
    }
    
    // If no images are available, add a placeholder
    if (images.length === 0) {
        images.push('img/products/product-placeholder.jpg');
    }
    
    // Set main product image
    mainProductImage.src = images[0];
    mainProductImage.alt = product.title;
    
    console.log('Product images:', images); // Debug: Log available images
    
    // Generate thumbnails
    images.forEach((image, index) => {
        const thumb = document.createElement('img');
        thumb.src = image || 'img/products/product-placeholder.jpg';
        thumb.alt = `${product.title} - Image ${index + 1}`;
        thumb.className = `w-20 h-20 rounded-lg object-cover cursor-pointer border-2 transition-all hover:scale-105 ${
            index === 0 ? 'border-primary' : 'border-gray-200 hover:border-primary'
        }`;
        
        thumb.addEventListener('click', () => {
            mainProductImage.src = image || 'img/products/product-placeholder.jpg';
            mainProductImage.alt = `${product.title} - Image ${index + 1}`;
            
            // Update thumbnail borders
            productThumbnails.querySelectorAll('img').forEach(t => {
                t.className = t.className.replace('border-primary', 'border-gray-200');
            });
            thumb.className = thumb.className.replace('border-gray-200', 'border-primary');
        });
        
        productThumbnails.appendChild(thumb);
    });
}

// Generate additional info
function generateAdditionalInfo(product) {
    additionalInfoContent.innerHTML = '';
    
    // Add basic info
    const infoItems = [
        { label: 'Weight', value: product.weight || 'N/A' },
        { label: 'Dimensions', value: product.dimensions || 'N/A' },
        { label: 'Materials', value: product.materials || 'N/A' },
        { label: 'Other Info', value: product.otherInfo || 'N/A' }
    ];
    
    infoItems.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <th>${item.label}</th>
            <td>${item.value}</td>
        `;
        additionalInfoContent.appendChild(row);
    });
}

// Load product reviews from Firebase
async function loadProductReviews(productId) {
    try {
        // Check if Firebase is available
        if (typeof firebase !== 'undefined' && firebase.apps.length > 0) {
            const reviewsSnapshot = await firebase.firestore()
                .collection('reviews')
                .where('productId', '==', parseInt(productId))
                .orderBy('createdAt', 'desc')
                .get();
            
            productReviews = reviewsSnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
        } else {
            // Fallback to empty array if Firebase not available
            productReviews = [];
        }
    } catch (error) {
        console.error('Error loading reviews from Firebase:', error);
        // Fallback to empty array
        productReviews = [];
    }
    
    // Update review count
    reviewCount.textContent = `(${productReviews.length})`;
    
    // Calculate average rating
    const totalRating = productReviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = productReviews.length > 0 ? totalRating / productReviews.length : 0;
    
    // Update rating display
    updateRatingStars(averageRating);
    ratingCount.textContent = `(${productReviews.length} reviews)`;
    
    // Render reviews
    renderReviews();
}

// Check if user is authenticated
function isUserAuthenticated() {
    if (typeof firebase === 'undefined' || !firebase.apps.length) {
        return false;
    }
    return firebase.auth().currentUser !== null;
}

// Get current user data
function getCurrentUser() {
    return firebase.auth().currentUser;
}

// Show authentication required message
function showAuthRequiredMessage() {
    const authMessage = document.createElement('div');
    authMessage.className = 'auth-required-message';
    authMessage.innerHTML = `
        <div style="text-align: center; padding: 30px; background-color: #f8f9fa; border-radius: 8px; margin: 20px 0;">
            <i class="fas fa-lock" style="font-size: 2rem; color: #6c757d; margin-bottom: 15px;"></i>
            <h3 style="color: #495057; margin-bottom: 10px;">Login Required</h3>
            <p style="color: #6c757d; margin-bottom: 20px;">Please log in to submit a review for this product.</p>
            <a href="login.html" class="btn-primary" style="padding: 10px 20px; background-color: var(--primary-color); color: white; text-decoration: none; border-radius: 4px;">Login</a>
        </div>
    `;
    
    return authMessage;
}

// Update rating stars
function updateRatingStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    
    productRating.innerHTML = '';
    
    // Add full stars
    for (let i = 0; i < fullStars; i++) {
        productRating.innerHTML += '<i class="fas fa-star"></i>';
    }
    
    // Add half star if needed
    if (halfStar) {
        productRating.innerHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Add empty stars
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        productRating.innerHTML += '<i class="far fa-star"></i>';
    }
}

// Render reviews
function renderReviews() {
    reviewsList.innerHTML = '';
    
    if (productReviews.length === 0) {
        reviewsList.innerHTML = '<p>No reviews yet. Be the first to review this product!</p>';
        return;
    }
    
    productReviews.forEach(review => {
        const reviewItem = document.createElement('div');
        reviewItem.className = 'review-item';
        
        // Get initials for avatar fallback
        const initials = review.name.split(' ').map(name => name[0]).join('').toUpperCase();
        
        // Check if review has profile image
        const avatarContent = review.profileImage ? 
            `<img src="${review.profileImage}" alt="${review.name}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">` : 
            initials;
        
        reviewItem.innerHTML = `
            <div class="review-header">
                <div class="reviewer-info">
                    <div class="reviewer-avatar">${avatarContent}</div>
                    <div>
                        <div class="reviewer-name">${review.name}</div>
                        <div class="review-date">${formatDate(review.date)}</div>
                    </div>
                </div>
                <div class="review-rating">
                    ${getStarIcons(review.rating)}
                </div>
            </div>
            <div class="review-content">
                ${review.content}
            </div>
        `;
        
        reviewsList.appendChild(reviewItem);
    });
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Get star icons for rating
function getStarIcons(rating) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
        if (i < rating) {
            stars += '<i class="fas fa-star"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Load related products
function loadRelatedProducts(category) {
    if (!relatedProducts) return;
    console.log('Loading related products for category:', category);
    
    // Get products in the same category, excluding current product
    const related = products.filter(product => 
        product.category === category && parseInt(product.id) !== parseInt(currentProduct.id)
    ).slice(0, 4); // Limit to 4 related products

    relatedProducts.innerHTML = '';

    if (related.length === 0) {
        console.log('No related products found in same category, showing random products');
        // If no products in same category, show random products instead
        const randomProducts = products
            .filter(product => parseInt(product.id) !== parseInt(currentProduct.id))
            .sort(() => 0.5 - Math.random())
            .slice(0, 4);
            
        randomProducts.forEach(product => {
            const productCard = createProductCard(product);
            relatedProducts.appendChild(productCard);
        });
    } else {
        console.log('Found related products:', related.length);
        related.forEach(product => {
            const productCard = createProductCard(product);
            relatedProducts.appendChild(productCard);
        });
    }
}

// Initialize tabs
function initTabs() {
    // Clear previous event listeners to prevent duplicates
    tabButtons.forEach(button => {
        // Clone and replace to remove all event listeners
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
    });

    // Get fresh references after replacement
    const refreshedTabButtons = document.querySelectorAll('.tab-btn');

    refreshedTabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            console.log('Tab clicked:', tabId); // Debug

            // Remove active classes from all buttons
            refreshedTabButtons.forEach(btn => {
                btn.classList.remove('border-primary', 'text-primary');
                btn.classList.add('border-transparent', 'text-gray-500');
            });

            // Remove active class from all tab contents
            tabContents.forEach(content => {
                content.classList.add('hidden');
            });

            // Add active class to current button
            button.classList.remove('border-transparent', 'text-gray-500');
            button.classList.add('border-primary', 'text-primary');

            // Show current tab content
            const targetTab = document.getElementById(tabId);
            if (targetTab) {
                targetTab.classList.remove('hidden');

                // Load dynamic content based on tab
                if (currentProduct) {
                    loadTabContent(tabId, currentProduct);
                }
            }
        });
    });

    // Select description tab by default if no tab is active
    const activeTab = Array.from(refreshedTabButtons).find(btn => 
        btn.classList.contains('border-primary'));

    if (!activeTab && refreshedTabButtons.length > 0) {
        // Simulate click on first tab
        refreshedTabButtons[0].click();
    } else if (currentProduct) {
        // If a tab is already active, load its content
        const activeTabId = activeTab?.getAttribute('data-tab');
        if (activeTabId) {
            loadTabContent(activeTabId, currentProduct);
        }
    }
}

// Load dynamic tab content
function loadTabContent(tabId, product) {
    const tabContent = document.getElementById(tabId);
    if (!tabContent) return;

    console.log('Loading tab content for:', tabId); // Debug
    console.log('Product data for tab:', product); // Debug

    switch(tabId) {
        case 'description':
            // Check if we have full description data
            const fullDesc = product.fullDescription || product.description || 'No description available.';
            console.log('Description content:', fullDesc); // Debug

            tabContent.innerHTML = `
                <div class="prose max-w-none">
                    <h3 class="text-xl font-semibold text-gray-800 mb-4">Product Description</h3>
                    <p class="text-gray-600 mb-6 leading-relaxed">
                        ${fullDesc}
                    </p>

                    ${product.benefits && Array.isArray(product.benefits) && product.benefits.length > 0 ? `
                        <h4 class="text-lg font-semibold text-gray-800 mb-3">Key Benefits:</h4>
                        <ul class="space-y-2 text-gray-600">
                            ${product.benefits.map(benefit => `
                                <li class="flex items-center">
                                    <i class="fas fa-check text-primary mr-2"></i>${benefit}
                                </li>
                            `).join('')}
                        </ul>
                    ` : ''}

                    ${product.concerns && Array.isArray(product.concerns) && product.concerns.length > 0 ? `
                        <h4 class="text-lg font-semibold text-gray-800 mt-6 mb-3">Addresses These Concerns:</h4>
                        <div class="flex flex-wrap gap-2 mb-4">
                            ${product.concerns.map(concern => `
                                <span class="bg-gray-100 text-primary px-3 py-1 rounded-full text-sm font-medium border border-primary/20 hover:bg-primary/10 transition-colors">
                                    ${concern}
                                </span>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            `;
            break;

        case 'ingredients':
            // Check if we have ingredients data and parse it properly
            let ingredientsList = [];
            if (product.ingredients) {
                // Handle ingredients as string or array
                if (typeof product.ingredients === 'string') {
                    ingredientsList = product.ingredients.split(',').map(item => item.trim());
                } else if (Array.isArray(product.ingredients)) {
                    ingredientsList = product.ingredients;
                }
            }

            console.log('Ingredients:', ingredientsList); // Debug

            tabContent.innerHTML = `
                <div class="prose max-w-none">
                    <h3 class="text-xl font-semibold text-gray-800 mb-4">Natural Ingredients</h3>
                    ${ingredientsList.length > 0 ? `
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            ${ingredientsList.map(ingredient => `
                                <div class="bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                    <h5 class="font-semibold text-gray-800 mb-2">${ingredient.trim()}</h5>
                                    <p class="text-gray-600 text-sm">Natural ingredient for skincare benefits</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : `
                        <p class="text-gray-600">Ingredient information not available.</p>
                    `}
                </div>
            `;
            break;

        case 'usage':
            // Parse usage instructions properly
            let usageSteps = [];
            if (product.usage) {
                if (typeof product.usage === 'string') {
                    // Split by periods or by numbers followed by a period
                    usageSteps = product.usage.split(/(?:\. |\d+\. )/).filter(step => step.trim().length > 0);
                } else if (Array.isArray(product.usage)) {
                    usageSteps = product.usage;
                }
            }

            console.log('Usage steps:', usageSteps); // Debug

            tabContent.innerHTML = `
                <div class="prose max-w-none">
                    <h3 class="text-xl font-semibold text-gray-800 mb-4">How to Use</h3>
                    ${usageSteps.length > 0 ? `
                        <div class="space-y-4">
                            ${usageSteps.map((step, index) => `
                                <div class="flex items-start space-x-4">
                                    <div class="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold flex-shrink-0">${index + 1}</div>
                                    <p class="text-gray-600">${step.trim()}${step.endsWith('.') ? '' : '.'}</p>
                                </div>
                            `).join('')}
                        </div>
                    ` : `
                        <div class="space-y-4">
                            <div class="flex items-start space-x-4">
                                <div class="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold flex-shrink-0">1</div>
                                <p class="text-gray-600">Apply to clean skin</p>
                            </div>
                            <div class="flex items-start space-x-4">
                                <div class="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold flex-shrink-0">2</div>
                                <p class="text-gray-600">Gently massage until absorbed</p>
                            </div>
                            <div class="flex items-start space-x-4">
                                <div class="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold flex-shrink-0">3</div>
                                <p class="text-gray-600">Use as directed for best results</p>
                            </div>
                        </div>
                    `}
                </div>
            `;
            break;

        case 'reviews':
            loadReviewsTab();
            break;
    }
}

// Load reviews tab content
function loadReviewsTab() {
    const reviewsTab = document.getElementById('reviews');
    if (!reviewsTab) return;

    const reviewCount = productReviews.length;
    const averageRating = reviewCount > 0 ? 
        (productReviews.reduce((sum, review) => sum + review.rating, 0) / reviewCount).toFixed(1) : '0.0';

    reviewsTab.innerHTML = `
        <div class="space-y-8">
            <!-- Reviews Summary -->
            <div class="flex items-center justify-between bg-gray-50 p-6 rounded-lg">
                <div class="flex items-center space-x-4">
                    <div class="text-center">
                        <div class="text-3xl font-bold text-primary">${averageRating}</div>
                        <div class="flex text-yellow-400 text-sm">
                            ${getStarIcons(parseFloat(averageRating))}
                        </div>
                        <div class="text-sm text-gray-600 mt-1">${reviewCount} reviews</div>
                    </div>
                </div>
                <button class="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors" onclick="showReviewForm()">
                    Write Review
                </button>
            </div>

            <!-- Reviews List -->
            <div class="space-y-6" id="reviews-list">
                ${reviewCount > 0 ? renderReviewsList() : '<p class="text-gray-600 text-center py-8">No reviews yet. Be the first to review this product!</p>'}
            </div>

            <!-- Review Form -->
            <div id="review-form-container" class="hidden">
                <!-- Review form will be loaded here -->
            </div>
        </div>
    `;
}

// Render reviews list
function renderReviewsList() {
    return productReviews.map(review => `
        <div class="border-b border-gray-200 pb-6">
            <div class="flex items-start space-x-4">
                <img src="${review.profileImage || 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face'}" 
                     alt="Reviewer" class="w-12 h-12 rounded-full object-cover">
                <div class="flex-1">
                    <div class="flex items-center justify-between mb-2">
                        <div>
                            <h5 class="font-semibold text-gray-800">${review.name}</h5>
                            <p class="text-sm text-gray-600">Verified Purchase • ${formatDate(review.date)}</p>
                        </div>
                        <div class="flex text-yellow-400">
                            ${getStarIcons(review.rating)}
                        </div>
                    </div>
                    <p class="text-gray-600">${review.content}</p>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize quantity controls
function initQuantityControls() {
    decreaseQuantity.addEventListener('click', () => {
        const currentValue = parseInt(productQuantity.value);
        if (currentValue > 1) {
            productQuantity.value = currentValue - 1;
        }
    });

    increaseQuantity.addEventListener('click', () => {
        const currentValue = parseInt(productQuantity.value);
        if (currentValue < 99) {
            productQuantity.value = currentValue + 1;
        }
    });

    productQuantity.addEventListener('change', () => {
        let value = parseInt(productQuantity.value);
        if (isNaN(value) || value < 1) {
            value = 1;
        } else if (value > 99) {
            value = 99;
        }
        productQuantity.value = value;
    });
}

// Initialize add to cart button
function initAddToCart() {
    addToCartBtn.addEventListener('click', () => {
        if (!currentProduct) return;

        const quantity = parseInt(productQuantity.value);

        // Get cart from localStorage
        let cart = JSON.parse(localStorage.getItem('elanzo_cart')) || [];

        // Check if product is already in cart
        const existingItem = cart.find(item => item.id === currentProduct.id);

        if (existingItem) {
            // Update quantity
            existingItem.quantity += quantity;
        } else {
            // Add new item
            cart.push({
                id: currentProduct.id,
                title: currentProduct.title,
                price: currentProduct.salePrice || currentProduct.price,
                image: currentProduct.image,
                quantity: quantity
            });
        }

        // Save cart to localStorage
        localStorage.setItem('elanzo_cart', JSON.stringify(cart));

        // Update cart count
        updateCartCount();

        // Show success message
        showToast(`${currentProduct.title} added to cart!`, 'success');
    });
}

// Initialize wishlist button
function initWishlist() {
    wishlistBtn.addEventListener('click', () => {
        if (!currentProduct) return;

        // Check if product is in wishlist
        const index = wishlist.findIndex(item => item.id === currentProduct.id);

        if (index !== -1) {
            // Remove from wishlist
            wishlist.splice(index, 1);
            showToast(`${currentProduct.title} removed from wishlist!`, 'info');
        } else {
            // Add to wishlist
            wishlist.push({
                id: currentProduct.id,
                title: currentProduct.title,
                price: currentProduct.salePrice || currentProduct.price,
                image: currentProduct.image,
                category: currentProduct.category,
                description: currentProduct.description
            });
            showToast(`${currentProduct.title} added to wishlist!`, 'success');

            // Show wishlist sidebar
            showWishlistSidebar();
        }

        // Save wishlist to localStorage
        localStorage.setItem('elanzo_wishlist', JSON.stringify(wishlist));

        // Update wishlist button
        updateWishlistButton();
    });

    // Initialize wishlist sidebar
    initWishlistSidebar();
}

// Update wishlist button
function updateWishlistButton() {
    if (!currentProduct) return;

    const isInWishlist = wishlist.some(item => item.id === currentProduct.id);

    if (isInWishlist) {
        wishlistBtn.classList.add('active');
        wishlistBtn.innerHTML = '<i class="fas fa-heart"></i>';
    } else {
        wishlistBtn.classList.remove('active');
        wishlistBtn.innerHTML = '<i class="far fa-heart"></i>';
    }
}

// Initialize review form
function initReviewForm() {
    // Wait for Firebase auth to initialize
    if (typeof firebase !== 'undefined' && firebase.apps.length > 0) {
        firebase.auth().onAuthStateChanged((user) => {
            setupReviewForm(user);
        });
    } else {
        // If Firebase not available, allow anyone to review
        setupReviewForm(null);
    }
}

// Setup review form based on authentication state
function setupReviewForm(user) {
    const reviewFormContainer = reviewForm.parentElement;

    if (!user) {
        // User not authenticated - show login message
        reviewFormContainer.innerHTML = '';
        reviewFormContainer.appendChild(showAuthRequiredMessage());
        return;
    }

    // Ensure the form is visible
    if (!reviewForm.querySelector('form')) {
        // Form was replaced, restore it
        reviewFormContainer.innerHTML = `
            <h3>Write a Review</h3>
            <form id="review-form">
                <div class="form-group">
                    <label>Your Rating</label>
                    <div class="star-rating">
                        <input type="radio" id="star5" name="rating" value="5">
                        <label for="star5"><i class="fas fa-star"></i></label>
                        <input type="radio" id="star4" name="rating" value="4">
                        <label for="star4"><i class="fas fa-star"></i></label>
                        <input type="radio" id="star3" name="rating" value="3">
                        <label for="star3"><i class="fas fa-star"></i></label>
                        <input type="radio" id="star2" name="rating" value="2">
                        <label for="star2"><i class="fas fa-star"></i></label>
                        <input type="radio" id="star1" name="rating" value="1">
                        <label for="star1"><i class="fas fa-star"></i></label>
                    </div>
                </div>

                <div class="form-group">
                    <label for="review-name">Your Name</label>
                    <input type="text" id="review-name" class="form-control" required>
                </div>

                <div class="form-group">
                    <label for="review-email">Your Email</label>
                    <input type="email" id="review-email" class="form-control" required>
                </div>

                <div class="form-group">
                    <label for="review-content">Your Review</label>
                    <textarea id="review-content" class="form-control" rows="4" placeholder="Write your review here..." required></textarea>
                </div>

                <button type="submit" class="btn-primary">Submit Review</button>
            </form>
        `;

        // Re-get form reference
        const newReviewForm = document.getElementById('review-form');
        setupFormSubmission(newReviewForm, user);
    }

    // Pre-fill form with authenticated user data
    if (user) {
        const nameField = document.getElementById('review-name');
        const emailField = document.getElementById('review-email');

        if (nameField) nameField.value = user.displayName || '';
        if (emailField) {
            emailField.value = user.email || '';
            emailField.readOnly = true; // Make email read-only for authenticated users
        }
    }
}

// Setup form submission handler
function setupFormSubmission(form, user) {

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Allow submission for any user (authenticated or not)
        // If user is authenticated, we'll save to Firebase
        // If not authenticated, we'll save to localStorage

        // Get form data
        const rating = document.querySelector('input[name="rating"]:checked');
        const name = document.getElementById('review-name').value;
        const email = document.getElementById('review-email').value;
        const content = document.getElementById('review-content').value;

        if (!rating) {
            showToast('Please select a rating', 'error');
            return;
        }

        if (!content.trim()) {
            showToast('Please write a review comment', 'error');
            return;
        }

        try {
            const currentUser = user; // Use the user passed to the function

            // Get user profile image from localStorage or Firebase
            let profileImage = '';
            if (currentUser) {
                try {
                    const userDoc = await firebase.firestore()
                        .collection('users')
                        .doc(currentUser.uid)
                        .get();

                    if (userDoc.exists) {
                        profileImage = userDoc.data().profileImage || '';
                    }
                } catch (error) {
                    console.log('Could not fetch user profile image:', error);
                }
            }

            // Create new review object
            const newReview = {
                productId: parseInt(currentProduct.id),
                userId: currentUser ? currentUser.uid : null,
                name: name || (currentUser ? currentUser.displayName : '') || 'Anonymous',
                email: email || (currentUser ? currentUser.email : ''),
                rating: parseInt(rating.value),
                content: content.trim(),
                profileImage: profileImage,
                createdAt: new Date().toISOString(),
                date: new Date().toISOString().split('T')[0]
            };

            // Save review to Firebase if user is authenticated and Firebase is available
            if (currentUser && typeof firebase !== 'undefined' && firebase.apps.length > 0) {
                const docRef = await firebase.firestore()
                    .collection('reviews')
                    .add(newReview);

                // Add the document ID to the review
                newReview.id = docRef.id;
            } else {
                // For non-authenticated users, generate a local ID
                newReview.id = 'local_' + Date.now();

                // Save to localStorage as backup
                const localReviews = JSON.parse(localStorage.getItem('local_reviews') || '[]');
                localReviews.push(newReview);
                localStorage.setItem('local_reviews', JSON.stringify(localReviews));
            }

            // Add review to local array for immediate display
            productReviews.unshift(newReview); // Add to beginning of array

            // Update review count and rating
            reviewCount.textContent = `(${productReviews.length})`;

            // Calculate new average rating
            const totalRating = productReviews.reduce((sum, review) => sum + review.rating, 0);
            const averageRating = totalRating / productReviews.length;

            // Update rating display
            updateRatingStars(averageRating);
            ratingCount.textContent = `(${productReviews.length} reviews)`;

            // Render reviews
            renderReviews();

            // Reset form (except name and email)
            document.querySelectorAll('input[name="rating"]').forEach(radio => radio.checked = false);
            document.getElementById('review-content').value = '';

            // Show success message
            showToast('Thank you for your review! It has been saved.', 'success');

            // Load tab content
            function loadTabContent(tab) {
                if (!currentProduct) {
                    console.warn('Cannot load tab content: No product loaded');
                    return;
                }

                console.log('Loading tab content for:', tab.getAttribute('data-tab'));

                // Clear all active states
                tabButtons.forEach(button => {
                    button.classList.remove('active');
                });

                tabContents.forEach(content => {
                    content.classList.remove('active');
                });

                // Add active state to clicked tab and content
                tab.classList.add('active');

                const tabId = tab.getAttribute('data-tab');
                const tabContent = document.getElementById(tabId);
                tabContent.classList.add('active');

                // Dynamically load content for the selected tab based on current product
                switch(tabId) {
                    case 'tab-description':
                        const descriptionContent = document.getElementById('full-description');
                        const benefitsList = document.getElementById('benefits-list');

                        // Update description content
                        if (descriptionContent) {
                            descriptionContent.textContent = currentProduct.fullDescription || currentProduct.description || 'No detailed description available.';
                        }

                        // Update benefits list if available
                        if (benefitsList && currentProduct.benefits && Array.isArray(currentProduct.benefits)) {
                            benefitsList.innerHTML = currentProduct.benefits.map(benefit => 
                                `<li class="flex items-start mb-2">
                                    <i class="fas fa-check-circle text-primary mt-1 mr-2"></i>
                                    <span>${benefit}</span>
                                </li>`
                            ).join('');
                        }
                        break;

                    case 'tab-ingredients':
                        const ingredientsList = document.getElementById('ingredients-list');
                        if (ingredientsList) {
                            if (currentProduct.ingredients) {
                                const ingredients = typeof currentProduct.ingredients === 'string' ? 
                                    currentProduct.ingredients.split(',').map(i => i.trim()) : 
                                    (Array.isArray(currentProduct.ingredients) ? currentProduct.ingredients : []);

                                ingredientsList.innerHTML = ingredients.map(ingredient => 
                                    `<div class="bg-gray-50 rounded-xl p-4 animate-scale-in">
                                        <h4 class="font-medium text-gray-800 mb-1">${ingredient}</h4>
                                    </div>`
                                ).join('');
                            } else {
                                ingredientsList.innerHTML = '<p>No ingredients information available for this product.</p>';
                            }
                        }
                        break;

                    case 'tab-usage':
                        const usageContent = document.getElementById('usage-content');
                        if (usageContent) {
                            if (currentProduct.usage) {
                                // Create numbered steps from usage instructions
                                const steps = currentProduct.usage.split('.');
                                usageContent.innerHTML = steps.filter(step => step.trim()).map((step, index) => 
                                    `<div class="flex mb-4">
                                        <div class="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4">${index+1}</div>
                                        <div class="flex-1">
                                            <p class="text-gray-700">${step.trim()}</p>
                                        </div>
                                    </div>`
                                ).join('');
                            } else {
                                usageContent.innerHTML = '<p>No usage instructions available for this product.</p>';
                            }
                        }
                        break;

                    case 'tab-reviews':
                        // Reviews are loaded separately in loadProductReviews function
                        break;
                }
            }

            // Switch to reviews tab
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            const reviewsTabBtn = document.querySelector('[data-tab="reviews"]');
            reviewsTabBtn.classList.add('active');
            document.getElementById('reviews').classList.add('active');
        } catch (error) {
            console.error('Error saving review:', error);
            showToast('Error saving review. Please try again.', 'error');
        }
    });
}

// Update cart count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('elanzo_cart')) || [];
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = count;
        
        if (count > 0) {
            cartCount.style.display = 'flex';
        } else {
            cartCount.style.display = 'none';
        }
    }
}

// Show toast notification
function showToast(message, type = 'info') {
    // Check if showToast function exists in global scope (app.js)
    if (typeof window.showToast === 'function') {
        window.showToast(message, type);
    } else {
        // Fallback implementation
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
}

// Initialize wishlist sidebar
function initWishlistSidebar() {
    const wishlistSidebar = document.getElementById('wishlist-sidebar');
    const wishlistOverlay = document.getElementById('wishlist-overlay');
    const closeWishlistBtn = document.getElementById('close-wishlist');
    
    if (!wishlistSidebar || !wishlistOverlay || !closeWishlistBtn) return;
    
    // Close wishlist sidebar
    const closeWishlist = () => {
        wishlistSidebar.classList.add('translate-x-full');
        wishlistOverlay.classList.add('hidden');
        document.body.classList.remove('overflow-hidden');
    };
    
    closeWishlistBtn.addEventListener('click', closeWishlist);
    wishlistOverlay.addEventListener('click', closeWishlist);
    
    // Load wishlist items on page load
    loadWishlistItems();
}

// Show wishlist sidebar
function showWishlistSidebar() {
    const wishlistSidebar = document.getElementById('wishlist-sidebar');
    const wishlistOverlay = document.getElementById('wishlist-overlay');
    
    if (!wishlistSidebar || !wishlistOverlay) return;
    
    // Load latest wishlist items
    loadWishlistItems();
    
    // Show sidebar
    wishlistSidebar.classList.remove('translate-x-full');
    wishlistOverlay.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
}

// Load wishlist items
function loadWishlistItems() {
    const wishlistItemsContainer = document.getElementById('wishlist-items');
    if (!wishlistItemsContainer) return;
    
    const wishlist = JSON.parse(localStorage.getItem('elanzo_wishlist')) || [];
    
    if (wishlist.length === 0) {
        wishlistItemsContainer.innerHTML = `
            <div class="text-center py-8">
                <i class="fas fa-heart text-gray-300 text-4xl mb-4"></i>
                <p class="text-gray-600 mb-4">Your wishlist is empty</p>
                <a href="products.html" class="text-primary hover:text-primary-dark font-medium">
                    Continue Shopping
                </a>
            </div>
        `;
        return;
    }
    
    wishlistItemsContainer.innerHTML = wishlist.map(item => `
        <div class="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg mb-4 hover:shadow-md transition-shadow">
            <img src="${item.image}" alt="${item.title}" class="w-16 h-16 object-cover rounded-lg">
            <div class="flex-1">
                <h4 class="font-semibold text-gray-800 text-sm mb-1">${item.title}</h4>
                <p class="text-gray-600 text-xs mb-2">${item.category || 'Product'}</p>
                <p class="text-primary font-semibold">৳${item.price.toFixed(2)}</p>
            </div>
            <div class="flex flex-col space-y-2">
                <button onclick="addToCartFromWishlist(${item.id})" class="bg-primary text-white px-3 py-1 rounded text-xs hover:bg-primary-dark transition-colors">
                    <i class="fas fa-shopping-cart mr-1"></i>Add
                </button>
                <button onclick="removeFromWishlist(${item.id})" class="bg-gray-200 text-gray-600 px-3 py-1 rounded text-xs hover:bg-gray-300 transition-colors">
                    <i class="fas fa-trash mr-1"></i>Remove
                </button>
            </div>
        </div>
    `).join('');
}

// Add to cart from wishlist
function addToCartFromWishlist(productId) {
    const wishlist = JSON.parse(localStorage.getItem('elanzo_wishlist')) || [];
    const product = wishlist.find(item => item.id === productId);
    
    if (!product) return;
    
    // Get cart from localStorage
    let cart = JSON.parse(localStorage.getItem('elanzo_cart')) || [];
    
    // Check if product is already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    // Save cart to localStorage
    localStorage.setItem('elanzo_cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show success message
    showToast(`${product.title} added to cart!`, 'success');
}

// Remove from wishlist
function removeFromWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('elanzo_wishlist')) || [];
    const productIndex = wishlist.findIndex(item => item.id === productId);
    
    if (productIndex !== -1) {
        const product = wishlist[productIndex];
        wishlist.splice(productIndex, 1);
        
        // Save updated wishlist
        localStorage.setItem('elanzo_wishlist', JSON.stringify(wishlist));
        
        // Reload wishlist items
        loadWishlistItems();
        
        // Update wishlist button if current product
        if (currentProduct && currentProduct.id === productId) {
            updateWishlistButton();
        }
        
        // Show message
        showToast(`${product.title} removed from wishlist!`, 'info');
    }
}
