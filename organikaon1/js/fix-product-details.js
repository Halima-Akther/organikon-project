/**
 * Simple Product Details Script
 * A simplified approach to reliably load product details
 */

// Wait for DOM to be fully loaded before running any code
document.addEventListener('DOMContentLoaded', function() {
    console.log('Product details page loaded');
    
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    console.log('URL Product ID:', productId);
    console.log('URL Raw Param:', urlParams.get('id'));
    
    // Display product IDs in products array for debugging
    if (typeof products !== 'undefined') {
        console.log('Available products:', products.length);
        console.log('Product IDs in array:', products.map(p => p.id).join(', '));
    } else {
        console.error('Products array not found! Check if products.js is loaded before this script.');
    }
    
    // Find the product
    let currentProduct = null;
    
    if (productId && products) {
        // Debug each product ID comparison
        products.forEach(p => {
            console.log(`Comparing product ID ${p.id} (${typeof p.id}) with URL ID ${productId} (${typeof productId}): ${parseInt(p.id) === productId ? 'MATCH' : 'NO MATCH'}`);
        });
        
        currentProduct = products.find(p => parseInt(p.id) === productId);
        console.log('Found product:', currentProduct);
    }
    
    // Handle product not found
    if (!currentProduct) {
        console.error('Product not found with ID:', productId);
        alert('Product not found! Redirecting to products page...');
        window.location.href = 'products.html';
        return;
    }
    
    // Basic display product details
    updateProductDetails(currentProduct);
});

/**
 * Update all product details on the page with the found product
 */
function updateProductDetails(product) {
    // Update document title
    document.title = `${product.title} - Organikaon`;
    
    // Update breadcrumb
    const breadcrumbProduct = document.getElementById('breadcrumb-product');
    if (breadcrumbProduct) {
        breadcrumbProduct.textContent = product.title;
    }
    
    // Update product title
    const productTitle = document.getElementById('product-title');
    if (productTitle) {
        productTitle.textContent = product.title;
    }
    
    // Update category
    const productCategory = document.getElementById('product-category');
    if (productCategory) {
        productCategory.textContent = product.category;
    }
    
    // Update price
    const productPrice = document.getElementById('product-price');
    const originalPrice = document.getElementById('original-price');
    const discountBadge = document.querySelector('.bg-red-100.text-red-600');
    
    if (productPrice) {
        productPrice.textContent = `৳${product.price.toFixed(2)}`;
        
        if (originalPrice && discountBadge) {
            if (product.oldPrice) {
                const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
                originalPrice.textContent = `৳${product.oldPrice.toFixed(2)}`;
                originalPrice.style.display = 'inline';
                discountBadge.textContent = `${discount}% OFF`;
                discountBadge.style.display = 'inline-flex';
            } else {
                originalPrice.style.display = 'none';
                discountBadge.style.display = 'none';
            }
        }
    }
    
    // Update description
    const productDescription = document.getElementById('product-description');
    if (productDescription) {
        productDescription.textContent = product.description;
    }
    
    // Update SKU
    const productSKU = document.getElementById('product-sku');
    if (productSKU) {
        productSKU.textContent = product.sku || '';
    }
    
    // Update main product image
    const mainProductImage = document.getElementById('main-product-image');
    if (mainProductImage && product.image) {
        const cacheBuster = new Date().getTime();
        mainProductImage.src = `${product.image}?v=${cacheBuster}`;
        mainProductImage.alt = product.title;
        console.log('Set main image src:', mainProductImage.src);
    }
    
    // Generate thumbnails from product image
    generateThumbnails(product);
    
    // Update tabs content
    updateTabsContent(product);
    
    // Initialize tabs
    initializeTabs();
    
    // Initialize cart and wishlist buttons
    initializeAddToCart(product);
    initializeWishlist(product);
    
    // Initialize review system
    initializeReviewSystem(product);
    
    // Initialize quantity controls
    initializeQuantityControls();
    
    // Add success message
    console.log('Successfully loaded product details for:', product.title);
}

/**
 * Update the content in each tab
 */
function updateTabsContent(product) {
    console.log('Loading tab content for:', product.title);
    
    // Description tab
    const descriptionTab = document.getElementById('description');
    if (descriptionTab && product.fullDescription) {
        console.log('Loading description tab with:', product.fullDescription.substring(0, 50) + '...');
        
        let html = `
            <div class="prose max-w-none">
                <h3 class="text-xl font-semibold text-gray-800 mb-4">Product Description</h3>
                <p class="text-gray-700 leading-relaxed mb-6">
                    ${product.fullDescription}
                </p>
        `;
        
        if (product.benefits && product.benefits.length > 0) {
            html += `
                <h4 class="text-lg font-semibold text-gray-800 mb-3">Key Benefits:</h4>
                <ul class="space-y-2 text-gray-600">
            `;
            
            product.benefits.forEach(benefit => {
                html += `
                    <li class="flex items-center">
                        <i class="fas fa-check text-primary mr-2"></i>
                        <span>${benefit}</span>
                    </li>
                `;
            });
            
            html += '</ul>';
        }
        
        html += '</div>';
        descriptionTab.innerHTML = html;
        console.log('Description tab loaded successfully');
    } else {
        console.warn('Description tab element not found or product has no fullDescription');
    }
    
    // Ingredients tab
    const ingredientsTab = document.getElementById('ingredients');
    if (ingredientsTab && product.ingredients) {
        console.log('Loading ingredients tab with:', typeof product.ingredients, Array.isArray(product.ingredients) ? product.ingredients.length + ' ingredients' : product.ingredients.substring(0, 50) + '...');
        
        let ingredientsList = [];
        
        if (typeof product.ingredients === 'string') {
            ingredientsList = product.ingredients.split(',').map(item => item.trim());
        } else if (Array.isArray(product.ingredients)) {
            ingredientsList = product.ingredients;
        }
        
        console.log('Parsed ingredients:', ingredientsList.length);
        
        let html = `
            <div class="prose max-w-none">
                <h3 class="text-xl font-semibold text-gray-800 mb-4">Natural Ingredients</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        `;
        
        ingredientsList.forEach(ingredient => {
            html += `
                <div class="bg-gray-50 p-4 rounded-lg">
                    <h5 class="font-semibold text-gray-800 mb-2">${ingredient}</h5>
                    <p class="text-gray-600 text-sm">Natural organic ingredient</p>
                </div>
            `;
        });
        
        html += '</div></div>';
        ingredientsTab.innerHTML = html;
        console.log('Ingredients tab loaded successfully');
    } else {
        console.warn('Ingredients tab element not found or product has no ingredients');
    }
    
    // Usage tab
    const usageTab = document.getElementById('usage');
    if (usageTab && product.usage) {
        console.log('Loading usage tab with:', typeof product.usage, typeof product.usage === 'string' ? product.usage.substring(0, 50) + '...' : 'array data');
        
        let usageSteps = [];
        
        if (typeof product.usage === 'string') {
            // Split by periods or periods followed by whitespace
            usageSteps = product.usage
                .split(/\.\s*|\n/)
                .filter(step => step.trim() !== '')
                .map(step => step.trim());
            
            usageSteps = usageSteps.map(step => step.endsWith('.') ? step : `${step}.`);
        } else if (Array.isArray(product.usage)) {
            usageSteps = product.usage;
        }
        
        console.log('Parsed usage steps:', usageSteps.length);
        
        let html = `
            <div class="prose max-w-none">
                <h3 class="text-xl font-semibold text-gray-800 mb-4">How to Use</h3>
                <div class="space-y-4">
        `;
        
        usageSteps.forEach((step, index) => {
            html += `
                <div class="flex items-start space-x-4">
                    <div class="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold flex-shrink-0">${index + 1}</div>
                    <p class="text-gray-600">${step}</p>
                </div>
            `;
        });
        
        html += '</div></div>';
        usageTab.innerHTML = html;
        console.log('Usage tab loaded successfully');
    } else {
        console.warn('Usage tab element not found or product has no usage instructions');
    }
}

/**
 * Initialize tab functionality
 */
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const target = button.getAttribute('data-tab');
            
            // Deactivate all tabs
            tabButtons.forEach(btn => {
                btn.classList.remove('active');
            });
            
            tabContents.forEach(content => {
                content.classList.add('hidden');
            });
            
            // Activate the selected tab
            button.classList.add('active');
            document.getElementById(target).classList.remove('hidden');
        });
    });
    
    // Activate the first tab by default
    if (tabButtons.length > 0) {
        tabButtons[0].click();
    }
}

/**
 * Generate thumbnails for the product
 */
function generateThumbnails(product) {
    const thumbnailsContainer = document.getElementById('product-thumbnails');
    if (!thumbnailsContainer) return;
    
    // Clear existing thumbnails
    thumbnailsContainer.innerHTML = '';
    
    // Ensure we have the main image
    if (!product.image) return;
    
    // Create main product thumbnail
    const mainThumbnail = document.createElement('img');
    mainThumbnail.src = product.image;
    mainThumbnail.alt = 'Thumbnail';
    mainThumbnail.className = 'w-20 h-20 rounded-lg object-cover cursor-pointer border-2 border-primary transition-all hover:scale-105';
    mainThumbnail.onclick = function() {
        const mainImage = document.getElementById('main-product-image');
        if (mainImage) {
            mainImage.src = product.image;
            highlightThumbnail(mainThumbnail);
        }
    };
    thumbnailsContainer.appendChild(mainThumbnail);
    
    // Add variations of the product image as additional thumbnails (using the same image with visual variety)
    // This is a simulation - in a real project, each product would have multiple unique images
    for (let i = 0; i < 3; i++) {
        const thumbnail = document.createElement('img');
        thumbnail.src = product.image;
        thumbnail.alt = 'Thumbnail';
        thumbnail.className = 'w-20 h-20 rounded-lg object-cover cursor-pointer border-2 border-gray-200 hover:border-primary transition-all hover:scale-105';
        thumbnail.onclick = function() {
            const mainImage = document.getElementById('main-product-image');
            if (mainImage) {
                mainImage.src = product.image;
                highlightThumbnail(thumbnail);
            }
        };
        thumbnailsContainer.appendChild(thumbnail);
    }
}

/**
 * Highlight the selected thumbnail
 */
function highlightThumbnail(selectedThumbnail) {
    const thumbnails = document.querySelectorAll('#product-thumbnails img');
    thumbnails.forEach(thumbnail => {
        thumbnail.classList.remove('border-primary');
        thumbnail.classList.add('border-gray-200');
    });
    
    selectedThumbnail.classList.remove('border-gray-200');
    selectedThumbnail.classList.add('border-primary');
}

/**
 * Initialize the review system
 */
function initializeReviewSystem(product) {
    console.log('Initializing review system for product ID:', product.id);
    
    // Elements
    const writeReviewBtn = document.getElementById('write-review-btn');
    const reviewFormContainer = document.getElementById('review-form-container');
    const reviewForm = document.getElementById('review-form');
    const cancelReviewBtn = document.getElementById('cancel-review');
    const ratingStars = document.querySelectorAll('#rating-stars i');
    const ratingInput = document.getElementById('review-rating');
    
    // Load existing reviews from Firebase
    loadProductReviews(product.id);
    
    // Write Review button click handler
    if (writeReviewBtn && reviewFormContainer) {
        writeReviewBtn.addEventListener('click', () => {
            console.log('Write review button clicked');
            reviewFormContainer.classList.remove('hidden');
        });
    }
    
    // Cancel button click handler
    if (cancelReviewBtn && reviewFormContainer) {
        cancelReviewBtn.addEventListener('click', () => {
            console.log('Cancel review button clicked');
            reviewFormContainer.classList.add('hidden');
            reviewForm.reset();
            resetRatingStars();
        });
    }
    
    // Rating stars click handlers
    if (ratingStars && ratingStars.length > 0) {
        ratingStars.forEach(star => {
            star.addEventListener('click', () => {
                const rating = parseInt(star.getAttribute('data-rating'));
                console.log('Star rating selected:', rating);
                ratingInput.value = rating;
                updateRatingDisplay(rating);
            });
        });
    }
    
    // Review form submission
    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('review-name').value;
            const email = document.getElementById('review-email').value;
            const content = document.getElementById('review-content').value;
            const rating = parseInt(document.getElementById('review-rating').value);
            
            // Validate form
            if (!name || !email || !content || rating < 1 || rating > 5) {
                console.error('Review form validation failed');
                showToast('Please fill all fields and select a rating', 'error');
                return;
            }
            
            // Submit review to Firebase
            submitReview(product.id, { name, email, content, rating });
        });
    }
}

/**
 * Load product reviews from Firebase
 */
function loadProductReviews(productId) {
    console.log('Loading reviews for product ID:', productId);
    
    // Make sure Firebase is initialized
    if (typeof firebase === 'undefined' || !firebase.firestore) {
        console.error('Firebase is not properly initialized');
        showToast('Could not load reviews. Firebase not initialized.', 'error');
        return;
    }
    
    const db = firebase.firestore();
    const reviewsList = document.getElementById('reviews-list');
    
    if (!reviewsList) {
        console.error('Reviews list element not found');
        return;
    }
    
    // Clear existing reviews
    reviewsList.innerHTML = '<div class="text-center py-8"><i class="fas fa-spinner fa-spin text-2xl text-primary"></i></div>';
    
    // Query reviews from Firestore
    db.collection('reviews')
        .where('productId', '==', parseInt(productId))
        .orderBy('createdAt', 'desc')
        .get()
        .then((querySnapshot) => {
            console.log('Reviews fetched:', querySnapshot.size);
            
            // Clear loading spinner
            reviewsList.innerHTML = '';
            
            if (querySnapshot.empty) {
                // No reviews yet
                reviewsList.innerHTML = `
                    <div class="text-center py-8">
                        <p class="text-gray-500">No reviews yet. Be the first to review this product!</p>
                    </div>
                `;
                return;
            }
            
            // Display reviews
            querySnapshot.forEach((doc) => {
                const review = doc.data();
                const reviewElement = createReviewElement(review);
                reviewsList.appendChild(reviewElement);
            });
            
            // Update average rating
            updateAverageRating(productId, querySnapshot);
        })
        .catch((error) => {
            console.error('Error loading reviews:', error);
            reviewsList.innerHTML = `
                <div class="text-center py-8">
                    <p class="text-red-500">Could not load reviews. Please try again later.</p>
                </div>
            `;
        });
}

/**
 * Submit a review to Firebase
 */
function submitReview(productId, reviewData) {
    console.log('Submitting review for product ID:', productId, reviewData);
    
    // Make sure Firebase is initialized
    if (typeof firebase === 'undefined' || !firebase.firestore) {
        console.error('Firebase is not properly initialized');
        showToast('Could not submit review. Firebase not initialized.', 'error');
        return;
    }
    
    const db = firebase.firestore();
    const reviewFormContainer = document.getElementById('review-form-container');
    const reviewForm = document.getElementById('review-form');
    
    // Add metadata to review
    const review = {
        ...reviewData,
        productId: parseInt(productId),
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        verifiedPurchase: Math.random() > 0.5, // For demo purposes
    };
    
    // Save to Firestore
    db.collection('reviews')
        .add(review)
        .then(() => {
            console.log('Review submitted successfully');
            
            // Reset form and hide it
            if (reviewForm) reviewForm.reset();
            if (reviewFormContainer) reviewFormContainer.classList.add('hidden');
            resetRatingStars();
            
            // Show success message
            showToast('Your review has been submitted! Thank you for your feedback.', 'success');
            
            // Reload reviews to show the new one
            loadProductReviews(productId);
        })
        .catch((error) => {
            console.error('Error submitting review:', error);
            showToast('Error submitting your review. Please try again later.', 'error');
        });
}

/**
 * Create a review element
 */
function createReviewElement(review) {
    const reviewEl = document.createElement('div');
    reviewEl.className = 'border-b border-gray-200 pb-6';
    
    // Format date
    const date = review.createdAt ? new Date(review.createdAt.toDate()) : new Date();
    const formattedDate = date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    
    // Generate random avatar URL
    const avatarId = Math.floor(Math.random() * 1000);
    const avatar = `https://i.pravatar.cc/150?img=${avatarId}`;
    
    // Generate stars HTML
    let starsHTML = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= review.rating) {
            starsHTML += '<i class="fas fa-star"></i>';
        } else {
            starsHTML += '<i class="far fa-star"></i>';
        }
    }
    
    // Create HTML content
    reviewEl.innerHTML = `
        <div class="flex items-start space-x-4">
            <img src="${avatar}" alt="Reviewer" class="w-12 h-12 rounded-full object-cover">
            <div class="flex-1">
                <div class="flex items-center justify-between mb-2">
                    <div>
                        <h5 class="font-semibold text-gray-800">${review.name}</h5>
                        <p class="text-sm text-gray-600">
                            ${review.verifiedPurchase ? '<span class="text-green-600">Verified Purchase</span> • ' : ''}
                            ${formattedDate}
                        </p>
                    </div>
                    <div class="flex text-yellow-400">
                        ${starsHTML}
                    </div>
                </div>
                <p class="text-gray-700 leading-relaxed">
                    ${review.content}
                </p>
            </div>
        </div>
    `;
    
    return reviewEl;
}

/**
 * Update rating stars display
 */
function updateRatingDisplay(rating) {
    const stars = document.querySelectorAll('#rating-stars i');
    
    stars.forEach((star, index) => {
        if (index < rating) {
            // Filled star
            star.classList.remove('far');
            star.classList.add('fas');
            star.classList.add('text-yellow-400');
        } else {
            // Empty star
            star.classList.remove('fas');
            star.classList.remove('text-yellow-400');
            star.classList.add('far');
        }
    });
}

/**
 * Reset rating stars to empty
 */
function resetRatingStars() {
    const stars = document.querySelectorAll('#rating-stars i');
    const ratingInput = document.getElementById('review-rating');
    
    if (ratingInput) ratingInput.value = '0';
    
    stars.forEach(star => {
        star.classList.remove('fas');
        star.classList.remove('text-yellow-400');
        star.classList.add('far');
    });
}

/**
 * Update the average rating display
 */
function updateAverageRating(productId, reviewsSnapshot) {
    // Calculate average
    let totalRating = 0;
    let count = 0;
    
    reviewsSnapshot.forEach((doc) => {
        const review = doc.data();
        totalRating += review.rating;
        count++;
    });
    
    const averageRating = count > 0 ? (totalRating / count).toFixed(1) : '0';
    
    // Update UI
    const ratingDisplay = document.querySelector('.text-3xl.font-bold.text-primary');
    const reviewCountDisplay = document.querySelector('.text-sm.text-gray-600.mt-1');
    const ratingStars = document.querySelector('.reviews-summary .flex.text-yellow-400');
    
    if (ratingDisplay) {
        ratingDisplay.textContent = averageRating;
    }
    
    if (reviewCountDisplay) {
        const reviewText = count === 1 ? 'review' : 'reviews';
        reviewCountDisplay.textContent = `${count} ${reviewText}`;
    }
}

/**
 * Initialize quantity controls
 */
function initializeQuantityControls() {
    const increaseBtn = document.getElementById('quantity-increase');
    const decreaseBtn = document.getElementById('quantity-decrease');
    const quantityInput = document.getElementById('quantity-input');
    
    if (!increaseBtn || !decreaseBtn || !quantityInput) return;
    
    // Set initial quantity
    if (quantityInput.value === '') {
        quantityInput.value = '1';
    }
    
    // Increase quantity
    increaseBtn.addEventListener('click', () => {
        let currentQty = parseInt(quantityInput.value);
        if (isNaN(currentQty)) currentQty = 0;
        
        quantityInput.value = currentQty + 1;
    });
    
    // Decrease quantity
    decreaseBtn.addEventListener('click', () => {
        let currentQty = parseInt(quantityInput.value);
        if (isNaN(currentQty)) currentQty = 2;
        
        if (currentQty > 1) {
            quantityInput.value = currentQty - 1;
        }
    });
    
    // Prevent invalid input
    quantityInput.addEventListener('change', () => {
        let currentQty = parseInt(quantityInput.value);
        if (isNaN(currentQty) || currentQty < 1) {
            quantityInput.value = '1';
        }
    });
}

/**
 * Initialize add to cart button
 */
function initializeAddToCart(product) {
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (!addToCartBtn) return;
    
    addToCartBtn.addEventListener('click', () => {
        const quantityInput = document.getElementById('quantity-input');
        const quantity = quantityInput ? parseInt(quantityInput.value) || 1 : 1;
        
        // Add to cart
        addToCart(product, quantity);
    });
}

/**
 * Add product to cart
 */
function addToCart(product, quantity = 1) {
    try {
        // Get existing cart
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        // Check if product already exists in cart
        const existingProductIndex = cart.findIndex(item => parseInt(item.id) === parseInt(product.id));
        
        if (existingProductIndex !== -1) {
            // Update quantity if product already exists
            cart[existingProductIndex].quantity += quantity;
        } else {
            // Add new product to cart
            cart.push({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }
        
        // Save cart to localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update cart count in UI
        updateCartCount();
        
        // Show success message
        showToast(`Added ${quantity} ${product.title} to cart`, 'success');
        
        console.log('Added to cart:', product.title, 'Quantity:', quantity);
    } catch (error) {
        console.error('Error adding to cart:', error);
        showToast('Failed to add product to cart', 'error');
    }
}

/**
 * Initialize wishlist button
 */
function initializeWishlist(product) {
    const wishlistBtn = document.getElementById('wishlist-btn');
    if (!wishlistBtn) return;
    
    // Check if product is already in wishlist
    updateWishlistButtonState(product.id);
    
    wishlistBtn.addEventListener('click', () => {
        toggleWishlist(product);
    });
}

/**
 * Toggle product in wishlist
 */
function toggleWishlist(product) {
    try {
        // Get existing wishlist
        let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
        
        // Check if product already exists in wishlist
        const existingProductIndex = wishlist.findIndex(item => parseInt(item.id) === parseInt(product.id));
        
        if (existingProductIndex !== -1) {
            // Remove from wishlist
            wishlist.splice(existingProductIndex, 1);
            showToast(`Removed ${product.title} from wishlist`, 'info');
        } else {
            // Add to wishlist
            wishlist.push({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image
            });
            showToast(`Added ${product.title} to wishlist`, 'success');
        }
        
        // Save wishlist to localStorage
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
        
        // Update wishlist button state
        updateWishlistButtonState(product.id);
        
        // Update wishlist sidebar
        updateWishlistSidebar();
        
        console.log('Toggled wishlist for:', product.title);
    } catch (error) {
        console.error('Error toggling wishlist:', error);
        showToast('Failed to update wishlist', 'error');
    }
}

/**
 * Update wishlist button state (filled or outline heart)
 */
function updateWishlistButtonState(productId) {
    const wishlistBtn = document.getElementById('wishlist-btn');
    if (!wishlistBtn) return;
    
    // Get existing wishlist
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    // Check if product is in wishlist
    const isInWishlist = wishlist.some(item => parseInt(item.id) === parseInt(productId));
    
    // Update button icon
    const heartIcon = wishlistBtn.querySelector('i');
    if (heartIcon) {
        if (isInWishlist) {
            heartIcon.classList.remove('far');
            heartIcon.classList.add('fas');
            heartIcon.classList.add('text-red-500');
        } else {
            heartIcon.classList.remove('fas');
            heartIcon.classList.remove('text-red-500');
            heartIcon.classList.add('far');
        }
    }
}

/**
 * Update wishlist sidebar
 */
function updateWishlistSidebar() {
    const wishlistItems = document.getElementById('wishlist-items');
    if (!wishlistItems) return;
    
    // Get existing wishlist
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    // Clear existing content
    wishlistItems.innerHTML = '';
    
    // Check if wishlist is empty
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = `
            <div class="flex flex-col items-center justify-center py-8 text-center">
                <i class="far fa-heart text-4xl text-gray-300 mb-4"></i>
                <p class="text-gray-500 mb-6">Your wishlist is empty</p>
                <a href="products.html" class="text-primary hover:underline">Continue Shopping</a>
            </div>
        `;
        return;
    }
    
    // Add each wishlist item
    wishlist.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'flex items-center justify-between border-b border-gray-100 py-4';
        itemElement.innerHTML = `
            <div class="flex items-center space-x-4">
                <img src="${item.image}" alt="${item.title}" class="w-16 h-16 object-cover rounded-lg">
                <div>
                    <h4 class="font-medium text-gray-800">${item.title}</h4>
                    <p class="text-primary font-medium">৳${item.price.toFixed(2)}</p>
                </div>
            </div>
            <div class="flex space-x-2">
                <button class="p-2 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors" 
                        onclick="addToCart({id: ${item.id}, title: '${item.title}', price: ${item.price}, image: '${item.image}'})">
                    <i class="fas fa-shopping-cart"></i>
                </button>
                <button class="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
                        onclick="toggleWishlist({id: ${item.id}, title: '${item.title}', price: ${item.price}, image: '${item.image}'})">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
        wishlistItems.appendChild(itemElement);
    });
}

/**
 * Update cart count in header
 */
function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    if (!cartCountElement) return;
    
    // Get existing cart
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Calculate total quantity
    const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);
    
    // Update UI
    cartCountElement.textContent = totalQuantity;
    cartCountElement.style.display = totalQuantity > 0 ? 'inline-flex' : 'none';
}

/**
 * Show toast notification
 */
function showToast(message, type = 'info') {
    // Create toast container if it doesn't exist
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.className = 'fixed bottom-6 right-6 z-50 flex flex-col space-y-4';
        document.body.appendChild(toastContainer);
    }
    
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `p-4 rounded-lg shadow-lg flex items-center justify-between min-w-[320px] animate-scale-in`;
    
    // Set color based on type
    switch (type) {
        case 'success':
            toast.classList.add('bg-green-500', 'text-white');
            break;
        case 'error':
            toast.classList.add('bg-red-500', 'text-white');
            break;
        case 'warning':
            toast.classList.add('bg-amber-500', 'text-white');
            break;
        default:
            toast.classList.add('bg-blue-500', 'text-white');
    }
    
    // Add content
    toast.innerHTML = `
        <div class="flex items-center space-x-3">
            <i class="${type === 'success' ? 'fas fa-check-circle' : 
                       type === 'error' ? 'fas fa-exclamation-circle' : 
                       type === 'warning' ? 'fas fa-exclamation-triangle' : 
                       'fas fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="ml-4 text-white hover:text-gray-200 transition-colors">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add close button functionality
    toast.querySelector('button').addEventListener('click', () => {
        toast.remove();
    });
    
    // Add to container
    toastContainer.appendChild(toast);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Update cart count when page loads
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    // Initialize wishlist sidebar
    const openWishlistBtn = document.getElementById('wishlist-toggle');
    const closeWishlistBtn = document.getElementById('close-wishlist');
    const wishlistSidebar = document.getElementById('wishlist-sidebar');
    const wishlistOverlay = document.getElementById('wishlist-overlay');
    
    if (openWishlistBtn && wishlistSidebar && wishlistOverlay) {
        // Open wishlist sidebar
        openWishlistBtn.addEventListener('click', () => {
            wishlistSidebar.classList.remove('translate-x-full');
            wishlistOverlay.classList.remove('hidden');
            updateWishlistSidebar();
        });
        
        // Close wishlist sidebar
        if (closeWishlistBtn) {
            closeWishlistBtn.addEventListener('click', () => {
                wishlistSidebar.classList.add('translate-x-full');
                wishlistOverlay.classList.add('hidden');
            });
        }
        
        // Close when clicking on overlay
        wishlistOverlay.addEventListener('click', () => {
            wishlistSidebar.classList.add('translate-x-full');
            wishlistOverlay.classList.add('hidden');
        });
    }
});
