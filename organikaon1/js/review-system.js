/**
 * Review System for Product Details Page
 * This script handles the functionality for the reviews tab in product details
 */

document.addEventListener('DOMContentLoaded', function() {
    console.log('Review system loaded');
    
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        console.error('Product ID not found in URL');
        return;
    }
    
    // Initialize the review system
    initializeReviewSystem(parseInt(productId));
    
    // Load reviews
    loadProductReviews(parseInt(productId));
});

/**
 * Initialize the review system
 */
function initializeReviewSystem(productId) {
    const reviewForm = document.getElementById('review-form');
    const ratingStars = document.querySelectorAll('#rating-stars i');
    const ratingInput = document.getElementById('review-rating');
    const writeReviewBtn = document.getElementById('write-review-btn');
    const cancelReviewBtn = document.getElementById('cancel-review');
    const reviewFormContainer = document.getElementById('review-form-container');
    
    if (!reviewForm || !ratingStars.length) {
        console.error('Review form or rating stars not found');
        return;
    }
    
    // Initialize rating stars
    ratingStars.forEach(star => {
        star.addEventListener('click', () => {
            const rating = parseInt(star.getAttribute('data-rating'));
            ratingInput.value = rating;
            
            // Update stars display
            updateRatingDisplay(rating);
        });
    });
    
    // Show/hide form
    if (writeReviewBtn && cancelReviewBtn && reviewFormContainer) {
        writeReviewBtn.addEventListener('click', () => {
            reviewFormContainer.classList.remove('hidden');
            reviewFormContainer.scrollIntoView({ behavior: 'smooth' });
        });
        
        cancelReviewBtn.addEventListener('click', () => {
            reviewFormContainer.classList.add('hidden');
            reviewForm.reset();
            resetRatingStars();
        });
    }
    
    // Handle form submission
    reviewForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('review-name');
        const emailInput = document.getElementById('review-email');
        const contentInput = document.getElementById('review-content');
        
        if (!nameInput || !emailInput || !contentInput) return;
        
        const rating = parseInt(ratingInput.value);
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const content = contentInput.value.trim();
        
        // Basic validation
        if (rating === 0 || isNaN(rating) || rating > 5) {
            showToast('Please select a rating', 'error');
            return;
        }
        
        if (!name) {
            showToast('Please enter your name', 'error');
            return;
        }
        
        if (!email) {
            showToast('Please enter your email', 'error');
            return;
        }
        
        if (!content) {
            showToast('Please enter your review', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = reviewForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Submitting...';
        
        try {
            // Create review object
            const review = {
                productId: parseInt(productId),
                name: name,
                email: email,
                rating: rating,
                content: content,
                createdAt: new Date().toISOString(),
                verified: true
            };
            
            // Save to Firebase
            await submitReview(productId, review);
            
            // Show success message
            showToast('Thank you for your review!', 'success');
            
            // Reset form and hide
            reviewForm.reset();
            reviewFormContainer.classList.add('hidden');
            resetRatingStars();
            
            // Reload reviews
            loadProductReviews(productId);
        } catch (error) {
            console.error('Error adding review:', error);
            showToast('Failed to submit review. Please try again.', 'error');
        } finally {
            // Reset button state
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        }
    });
}

/**
 * Update rating stars display
 */
function updateRatingDisplay(rating) {
    const ratingStars = document.querySelectorAll('#rating-stars i');
    
    ratingStars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('far');
            star.classList.add('fas');
            star.classList.add('text-yellow-400');
        } else {
            star.classList.remove('fas');
            star.classList.remove('text-yellow-400');
            star.classList.add('far');
        }
    });
}

/**
 * Reset rating stars to empty state
 */
function resetRatingStars() {
    const ratingStars = document.querySelectorAll('#rating-stars i');
    const ratingInput = document.getElementById('review-rating');
    
    ratingStars.forEach(star => {
        star.classList.remove('fas');
        star.classList.remove('text-yellow-400');
        star.classList.add('far');
    });
    
    if (ratingInput) {
        ratingInput.value = 0;
    }
}

/**
 * Load product reviews from Firebase
 */
function loadProductReviews(productId) {
    if (!productId) return;
    
    const reviewsList = document.getElementById('reviews-list');
    if (!reviewsList) return;
    
    // Show loading spinner
    reviewsList.innerHTML = '<div class="flex justify-center py-6"><i class="fas fa-spinner fa-spin text-primary text-2xl"></i></div>';
    
    // Fetch reviews from Firebase
    firebase.firestore()
        .collection('reviews')
        .where('productId', '==', parseInt(productId))
        .orderBy('createdAt', 'desc')
        .get()
        .then((querySnapshot) => {
            if (querySnapshot.empty) {
                reviewsList.innerHTML = '<div class="text-center py-6"><p class="text-gray-500">No reviews yet. Be the first to review this product!</p></div>';
                return;
            }
            
            // Clear reviews list
            reviewsList.innerHTML = '';
            
            // Add each review
            querySnapshot.forEach((doc) => {
                const review = doc.data();
                const reviewElement = createReviewElement(review);
                reviewsList.appendChild(reviewElement);
            });
            
            // Update reviews count
            const reviewCount = document.querySelector('.reviews-tab-count');
            if (reviewCount) {
                reviewCount.textContent = `(${querySnapshot.size})`;
            }
            
            // Update average rating
            updateAverageRating(productId, querySnapshot);
        })
        .catch((error) => {
            console.error('Error getting reviews:', error);
            reviewsList.innerHTML = '<div class="text-center py-6"><p class="text-red-500">Failed to load reviews. Please try again.</p></div>';
        });
}

/**
 * Create a review element
 */
function createReviewElement(review) {
    const reviewDate = new Date(review.createdAt);
    const formattedDate = reviewDate.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Generate stars HTML
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= review.rating) {
            starsHtml += '<i class="fas fa-star text-yellow-400"></i>';
        } else {
            starsHtml += '<i class="far fa-star text-yellow-400"></i>';
        }
    }
    
    // Random avatar (for demonstration purposes)
    const avatarId = Math.floor(Math.random() * 70) + 1;
    const avatarUrl = `https://i.pravatar.cc/150?img=${avatarId}`;
    
    // Create review element
    const reviewElement = document.createElement('div');
    reviewElement.className = 'bg-white p-6 rounded-lg shadow-sm border border-gray-100 animate-fade-in';
    reviewElement.innerHTML = `
        <div class="flex items-start space-x-4">
            <img src="${avatarUrl}" alt="${review.name}" class="w-12 h-12 rounded-full object-cover">
            <div class="flex-1">
                <div class="flex items-center justify-between mb-1">
                    <h4 class="font-semibold text-gray-800">${review.name}</h4>
                    <span class="text-sm text-gray-500">${formattedDate}</span>
                </div>
                <div class="flex items-center mb-3">
                    <div class="flex text-sm mr-2">${starsHtml}</div>
                    ${review.verified ? '<span class="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Verified Purchase</span>' : ''}
                </div>
                <p class="text-gray-600">${review.content}</p>
                <div class="flex items-center space-x-4 mt-3">
                    <button class="text-sm text-gray-500 hover:text-primary flex items-center">
                        <i class="far fa-thumbs-up mr-1"></i> Helpful
                    </button>
                    <button class="text-sm text-gray-500 hover:text-primary flex items-center">
                        <i class="far fa-comment mr-1"></i> Reply
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return reviewElement;
}

/**
 * Submit a review to Firebase
 */
async function submitReview(productId, reviewData) {
    // Validate productId and reviewData
    if (!productId || !reviewData) {
        throw new Error('Invalid review data');
    }
    
    // Make sure Firebase is initialized
    if (!firebase.firestore) {
        throw new Error('Firebase is not initialized');
    }
    
    try {
        // Add review to Firestore
        await firebase.firestore().collection('reviews').add(reviewData);
        console.log('Review added successfully');
        return true;
    } catch (error) {
        console.error('Error adding review:', error);
        throw error;
    }
}

/**
 * Update the average rating display
 */
function updateAverageRating(productId, reviewsSnapshot) {
    // Update average rating display
    const averageRatingElement = document.querySelector('#reviews .text-3xl.font-bold');
    const reviewCountDisplay = document.querySelector('#reviews .text-sm.text-gray-600');
    const starElements = document.querySelectorAll('#reviews .flex.text-yellow-400 .fas.fa-star');
    
    // Rating breakdown elements
    const ratingBars = {
        1: document.querySelector('#reviews [data-rating="1"] .bg-yellow-400'),
        2: document.querySelector('#reviews [data-rating="2"] .bg-yellow-400'),
        3: document.querySelector('#reviews [data-rating="3"] .bg-yellow-400'),
        4: document.querySelector('#reviews [data-rating="4"] .bg-yellow-400'),
        5: document.querySelector('#reviews [data-rating="5"] .bg-yellow-400')
    };
    
    const ratingPercentages = {
        1: document.querySelector('#reviews [data-rating="1"] .text-gray-600'),
        2: document.querySelector('#reviews [data-rating="2"] .text-gray-600'),
        3: document.querySelector('#reviews [data-rating="3"] .text-gray-600'),
        4: document.querySelector('#reviews [data-rating="4"] .text-gray-600'),
        5: document.querySelector('#reviews [data-rating="5"] .text-gray-600')
    };
    
    if (!reviewsSnapshot || reviewsSnapshot.empty) {
        // No reviews
        if (averageRatingElement) averageRatingElement.textContent = '0.0';
        if (reviewCountDisplay) reviewCountDisplay.textContent = '0 reviews';
        return;
    }
    
    // Calculate average rating
    let totalRating = 0;
    let ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    
    reviewsSnapshot.forEach(doc => {
        const rating = doc.data().rating;
        totalRating += rating;
        
        // Count ratings
        if (rating >= 1 && rating <= 5) {
            ratingCounts[rating]++;
        }
    });
    
    const reviewCount = reviewsSnapshot.size;
    const averageRating = (totalRating / reviewCount).toFixed(1);
    
    // Update UI elements
    if (averageRatingElement) {
        averageRatingElement.textContent = averageRating;
    }
    
    if (reviewCountDisplay) {
        reviewCountDisplay.textContent = `${reviewCount} ${reviewCount === 1 ? 'review' : 'reviews'}`;
    }
    
    // Update rating breakdown
    Object.keys(ratingCounts).forEach(rating => {
        const percentage = reviewCount > 0 ? (ratingCounts[rating] / reviewCount) * 100 : 0;
        
        // Update progress bar
        if (ratingBars[rating]) {
            ratingBars[rating].style.width = `${percentage}%`;
        }
        
        // Update percentage text
        if (ratingPercentages[rating]) {
            ratingPercentages[rating].textContent = `${Math.round(percentage)}%`;
        }
    });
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
    toast.className = `p-4 rounded-lg shadow-lg flex items-center justify-between min-w-[300px] animate-scale-in`;
    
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
