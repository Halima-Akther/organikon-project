// Sample product data
const products = [
    
    {
        id: 4,
        title: "Organikaon Saffron Soothing Gel",
        category: "Face Care",
        price: 299.99,
        oldPrice: null,
        image: "img/1.jpg",
        isNew: true,
        isFeatured: true,
        inStock: true,
        description: "A luxurious saffron-infused soothing gel that deeply nourishes and revitalizes your skin. Enriched with natural saffron extracts, this gel provides intense hydration while reducing inflammation and promoting a healthy, radiant complexion.",
        fullDescription: "Our premium Saffron Soothing Gel is crafted with the finest saffron threads, known for their anti-aging and skin-brightening properties. This lightweight, non-greasy formula absorbs quickly into the skin, delivering deep moisture and essential nutrients. Perfect for all skin types, especially sensitive and dry skin. The gel helps to reduce redness, calm irritation, and improve skin texture, leaving you with a soft, supple, and glowing complexion. Use daily for best results.",
        sku: "ORG-SSG-001",
        tags: ["Saffron", "Soothing", "Anti-aging", "Hydrating", "Natural", "Organic"],
        weight: "50g",
        dimensions: "5cm x 5cm x 8cm",
        materials: "Saffron Extract, Aloe Vera, Hyaluronic Acid, Vitamin E",
        ingredients: "Aqua, Saffron Extract, Aloe Barbadensis Leaf Juice, Hyaluronic Acid, Glycerin, Vitamin E, Carbomer, Phenoxyethanol",
        usage: "Apply a small amount to clean face and neck. Gently massage until absorbed. Use twice daily for best results.",
        benefits: ["Deep hydration", "Reduces inflammation", "Anti-aging properties", "Brightens skin tone", "Suitable for sensitive skin"],
        concerns: ["ANTI AGING", "DRY SKIN", "SPOT"]
    },
    {
        id: 5,
        title: "Organikaon Green Tea Face Mist - 100ml",
        category: "Face Care",
        price: 99.00,
        oldPrice: null,
        image: "img/2.jpg",
        isNew: true,
        isFeatured: true,
        inStock: true,
        description: "Refreshing green tea face mist that instantly hydrates and revitalizes your skin throughout the day. Packed with antioxidants and natural botanicals to protect against environmental damage while providing a cooling, energizing boost.",
        fullDescription: "Experience the power of green tea with our refreshing face mist. This antioxidant-rich formula combines premium green tea extract with botanical ingredients to create a revitalizing spray that can be used anytime, anywhere. The fine mist delivers instant hydration, helps set makeup, and provides a protective barrier against pollution and free radicals. Perfect for oily and combination skin types, this mist helps control excess oil while maintaining optimal moisture balance. The convenient 100ml bottle makes it perfect for travel and on-the-go refreshment.",
        sku: "ORG-GTM-002",
        tags: ["Green Tea", "Antioxidant", "Refreshing", "Hydrating", "Travel-size", "Oil Control"],
        weight: "100ml",
        dimensions: "4cm x 4cm x 15cm",
        materials: "Green Tea Extract, Rose Water, Witch Hazel, Cucumber Extract",
        ingredients: "Aqua, Green Tea Extract, Rosa Damascena Flower Water, Hamamelis Virginiana Extract, Cucumis Sativus Extract, Glycerin, Sodium Benzoate",
        usage: "Hold 6-8 inches from face and spray evenly. Use throughout the day as needed. Can be used over makeup.",
        benefits: ["Instant hydration", "Antioxidant protection", "Oil control", "Makeup setting", "Portable and convenient"],
        concerns: ["OIL CONTROL", "PORE", "ACNE"]
    },
    {
        id: 6,
        title: "Organikaon Rosemary+Onion Hair Oil - 170ml",
        category: "Hair Care",
        price: 249.99,
        oldPrice: null,
        image: "img/3.jpg",
        isNew: true,
        isFeatured: true,
        inStock: true,
        description: "Powerful hair growth oil combining rosemary and onion extracts to promote healthy hair growth, reduce hair fall, and strengthen hair follicles. This nutrient-rich formula nourishes the scalp and improves hair texture.",
        fullDescription: "Transform your hair with our potent Rosemary+Onion Hair Oil, a carefully crafted blend of natural ingredients known for their hair growth properties. Rosemary extract stimulates blood circulation to the scalp, while onion extract provides sulfur compounds that strengthen hair follicles and promote new growth. This 170ml bottle contains enough oil for 2-3 months of regular use. The lightweight formula absorbs easily without leaving a greasy residue, making it perfect for all hair types. Regular use helps reduce hair fall, prevents premature graying, and adds natural shine and volume to your hair.",
        sku: "ORG-ROH-003",
        tags: ["Rosemary", "Onion", "Hair Growth", "Anti-Hair Fall", "Scalp Care", "Natural"],
        weight: "170ml",
        dimensions: "5cm x 5cm x 18cm",
        materials: "Rosemary Extract, Onion Extract, Coconut Oil, Castor Oil, Vitamin E",
        ingredients: "Cocos Nucifera Oil, Ricinus Communis Oil, Rosmarinus Officinalis Extract, Allium Cepa Extract, Tocopherol, Essential Oils",
        usage: "Apply to scalp and hair roots. Massage gently for 5-10 minutes. Leave for 2-3 hours or overnight. Wash with mild shampoo. Use 2-3 times per week.",
        benefits: ["Promotes hair growth", "Reduces hair fall", "Strengthens hair follicles", "Improves scalp health", "Adds natural shine"],
        concerns: ["HAIR FALL", "HAIR THINNING", "DANDRUFF"]
    },
    {
        id: 7,
        title: "Organikaon Vitamin C Serum - 30ml",
        category: "Face Care",
        price: 319.99,
        oldPrice: null,
        image: "img/4.jpg",
        isNew: true,
        isFeatured: false,
        inStock: true,
        description: "Powerful vitamin C serum that brightens skin, reduces dark spots, and provides antioxidant protection. This concentrated formula helps boost collagen production for firmer, more youthful-looking skin.",
        fullDescription: "Our premium Vitamin C Serum contains 20% L-Ascorbic Acid, the most potent form of Vitamin C for maximum skin benefits. This lightweight, fast-absorbing serum penetrates deep into the skin to deliver powerful antioxidants that protect against environmental damage and free radicals. Regular use helps fade dark spots, even skin tone, and stimulate collagen production for firmer, more elastic skin. The 30ml bottle provides approximately 3 months of daily use. Suitable for all skin types, but especially beneficial for mature, sun-damaged, or dull skin.",
        sku: "ORG-VCS-004",
        tags: ["Vitamin C", "Brightening", "Anti-aging", "Antioxidant", "Collagen Boost", "Dark Spots"],
        weight: "30ml",
        dimensions: "3cm x 3cm x 12cm",
        materials: "L-Ascorbic Acid, Hyaluronic Acid, Vitamin E, Ferulic Acid",
        ingredients: "Aqua, L-Ascorbic Acid, Sodium Hyaluronate, Tocopherol, Ferulic Acid, Glycerin, Propylene Glycol, Phenoxyethanol",
        usage: "Apply 2-3 drops to clean face and neck in the morning. Follow with moisturizer and sunscreen. Start with every other day and gradually increase to daily use.",
        benefits: ["Brightens skin tone", "Reduces dark spots", "Boosts collagen", "Antioxidant protection", "Anti-aging properties"],
        concerns: ["ANTI AGING", "SPOT", "SUN BURN"]
    },
    {
        id: 8,
        title: "Organikaon Green Tea Face Mist Toner - 100ml",
        category: "Face Care",
        price: 199.99,
        oldPrice: null,
        image: "img/5.jpg",
        isNew: false,
        isFeatured: true,
        inStock: true,
        description: "Refreshing green tea toner that balances skin pH, minimizes pores, and provides deep hydration. Perfect for oily and combination skin types.",
        fullDescription: "Our Green Tea Face Mist Toner combines the benefits of a traditional toner with the convenience of a refreshing mist. Formulated with premium green tea extract, this product helps balance your skin's natural pH while providing antioxidant protection. The fine mist application makes it perfect for on-the-go refreshment and can be used throughout the day to maintain optimal skin hydration.",
        sku: "ORG-GTT-005",
        tags: ["Green Tea", "Toner", "pH Balance", "Pore Minimizing", "Oily Skin"],
        weight: "100ml",
        dimensions: "4cm x 4cm x 15cm",
        materials: "Green Tea Extract, Witch Hazel, Niacinamide",
        ingredients: "Aqua, Green Tea Extract, Hamamelis Virginiana, Niacinamide, Glycerin",
        usage: "Spray onto clean face or apply with cotton pad. Use morning and evening.",
        benefits: ["Balances pH", "Minimizes pores", "Controls oil", "Antioxidant protection"],
        concerns: ["OIL CONTROL", "PORE", "ACNE"]
    },
    {
        id: 9,
        title: "Organikaon Rosehip+Bearberry Perfect Essence Skin Cream - 30g",
        category: "Face Care",
        price: 349.99,
        oldPrice: null,
        image: "img/6.jpg",
        isNew: false,
        isFeatured: true,
        inStock: true,
        description: "Luxurious anti-aging cream combining rosehip and bearberry extracts for intense hydration and skin brightening. Reduces fine lines and improves skin elasticity.",
        fullDescription: "Experience the ultimate in skincare luxury with our Rosehip+Bearberry Perfect Essence Skin Cream. This premium formulation combines the regenerative properties of rosehip oil with the brightening effects of bearberry extract. Rich in vitamins A, C, and E, this cream deeply nourishes mature skin while promoting cellular renewal and collagen production.",
        sku: "ORG-RBC-006",
        tags: ["Rosehip", "Bearberry", "Anti-aging", "Brightening", "Luxury"],
        weight: "30g",
        dimensions: "5cm x 5cm x 6cm",
        materials: "Rosehip Oil, Bearberry Extract, Peptides, Hyaluronic Acid",
        ingredients: "Aqua, Rosa Canina Fruit Oil, Arctostaphylos Uva-Ursi Extract, Peptides, Sodium Hyaluronate",
        usage: "Apply to clean face and neck in the evening. Gently massage until absorbed.",
        benefits: ["Reduces fine lines", "Brightens skin", "Deep hydration", "Improves elasticity"],
        concerns: ["ANTI AGING", "SPOT", "DRY SKIN"]
    },
    {
        id: 10,
        title: "Organikaon Saffron Soothing Gel",
        category: "Body Care",
        price: 189.99,
        oldPrice: null,
        image: "img/7.jpg",
        isNew: true,
        isFeatured: false,
        inStock: true,
        description: "Multi-purpose saffron gel for body care that soothes irritated skin, provides deep moisturization, and leaves skin feeling soft and refreshed.",
        fullDescription: "Our body care version of the popular Saffron Soothing Gel is specially formulated for larger areas of the body. This lightweight gel absorbs quickly without leaving a sticky residue, making it perfect for daily use. Enriched with premium saffron extract, it helps calm irritated skin and provides long-lasting hydration.",
        sku: "ORG-SSG-007",
        tags: ["Saffron", "Body Care", "Soothing", "Moisturizing", "Multi-purpose"],
        weight: "100g",
        dimensions: "6cm x 6cm x 8cm",
        materials: "Saffron Extract, Aloe Vera, Glycerin",
        ingredients: "Aqua, Saffron Extract, Aloe Barbadensis Leaf Juice, Glycerin, Carbomer",
        usage: "Apply to clean skin as needed. Suitable for face and body use.",
        benefits: ["Soothes irritation", "Deep moisturization", "Quick absorption", "Multi-purpose use"],
        concerns: ["DRY SKIN", "SUN BURN"]
    },
    {
        id: 11,
        title: "Organikaon Natural Soap Bar",
        category: "Body Care",
        price: 129.99,
        oldPrice: null,
        image: "img/8.jpg",
        isNew: false,
        isFeatured: true,
        inStock: true,
        description: "Handcrafted natural soap bar made with organic ingredients. Gentle cleansing that doesn't strip skin's natural oils while providing nourishing care.",
        fullDescription: "Our Natural Soap Bar is handcrafted using traditional methods with carefully selected organic ingredients. Free from harsh chemicals and synthetic fragrances, this soap provides gentle yet effective cleansing for all skin types. The rich, creamy lather leaves skin feeling clean, soft, and naturally moisturized.",
        sku: "ORG-NSB-008",
        tags: ["Natural", "Handcrafted", "Organic", "Gentle", "Chemical-free"],
        weight: "100g",
        dimensions: "8cm x 5cm x 3cm",
        materials: "Coconut Oil, Olive Oil, Shea Butter, Essential Oils",
        ingredients: "Saponified Coconut Oil, Olive Oil, Shea Butter, Natural Essential Oils",
        usage: "Lather with water and apply to wet skin. Rinse thoroughly. Store in a dry place.",
        benefits: ["Gentle cleansing", "Natural moisturizing", "Chemical-free", "Suitable for all skin types"],
        concerns: ["DRY SKIN", "ACNE", "SENSITIVE SKIN"]
    },
    {
        id: 12,
        title: "Organikaon Saffron Goat's Milk Soap",
        category: "Body Care",
        price: 149.99,
        oldPrice: null,
        image: "img/9.jpg",
        isNew: true,
        isFeatured: true,
        inStock: true,
        description: "Luxurious soap combining saffron and goat's milk for ultimate skin nourishment. Perfect for sensitive skin, providing gentle cleansing with anti-aging benefits.",
        fullDescription: "Indulge in the luxury of our Saffron Goat's Milk Soap, a premium blend that combines the skin-brightening properties of saffron with the nourishing benefits of fresh goat's milk. Goat's milk is rich in vitamins A, B6, B12, and E, providing deep moisturization and gentle exfoliation. This soap is particularly beneficial for sensitive, dry, or mature skin.",
        sku: "ORG-SGM-009",
        tags: ["Saffron", "Goat Milk", "Luxury", "Sensitive Skin", "Anti-aging"],
        weight: "120g",
        dimensions: "8cm x 5cm x 3cm",
        materials: "Saffron Extract, Fresh Goat's Milk, Coconut Oil, Olive Oil",
        ingredients: "Saponified Coconut Oil, Olive Oil, Fresh Goat's Milk, Saffron Extract, Natural Glycerin",
        usage: "Create a rich lather with water and gently massage onto skin. Rinse thoroughly.",
        benefits: ["Deep nourishment", "Gentle on sensitive skin", "Anti-aging properties", "Natural moisturizing"],
        concerns: ["DRY SKIN", "ANTI AGING", "SENSITIVE SKIN"]
    }
];


// Function to create a product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-scale-in group';
    
    const newTag = product.isNew ? '<div class="absolute top-3 left-3 bg-primary text-white px-2 py-1 rounded-full text-xs font-semibold z-10">New</div>' : '';
    const saleTag = product.oldPrice ? '<div class="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold z-10">Sale</div>' : '';
    const outOfStockTag = !product.inStock ? '<div class="absolute top-3 right-3 bg-gray-500 text-white px-2 py-1 rounded-full text-xs font-semibold z-10">Out of Stock</div>' : '';
    
    const tag = product.isNew ? newTag : (product.oldPrice ? saleTag : '');
    
    const oldPriceHtml = product.oldPrice ? 
        `<span class="text-sm text-gray-500 line-through ml-2">৳${product.oldPrice.toFixed(2)}</span>` : '';
    
    const discountPercentage = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
    const discountBadge = discountPercentage > 0 ? `<span class="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full ml-2">${discountPercentage}% OFF</span>` : '';
    
    const stockClass = product.inStock ? 'bg-primary hover:bg-primary-dark text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed';
    const buttonText = product.inStock ? 'Add to Cart' : 'Out of Stock';
    
    // Generate star rating
    const rating = product.rating || 4.5;
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHtml = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHtml += '<i class="fas fa-star text-yellow-400"></i>';
    }
    if (hasHalfStar) {
        starsHtml += '<i class="fas fa-star-half-alt text-yellow-400"></i>';
    }
    for (let i = fullStars + (hasHalfStar ? 1 : 0); i < 5; i++) {
        starsHtml += '<i class="far fa-star text-yellow-400"></i>';
    }
    
    card.innerHTML = `
        <div class="relative overflow-hidden">
            <a href="product-details.html?id=${product.id}" class="block">
                <img src="${product.image}" 
                     alt="${product.title}" 
                     class="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300">
                ${tag}
                ${outOfStockTag}
            </a>
            <div class="absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button class="wishlist-btn bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg" aria-label="Add to wishlist">
                    <i class="far fa-heart text-gray-600 hover:text-red-500 transition-colors"></i>
                </button>
                <button class="quick-view-btn bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg" aria-label="Quick view">
                    <i class="far fa-eye text-gray-600 hover:text-primary transition-colors"></i>
                </button>
            </div>
        </div>
        <div class="p-4">
            <div class="flex items-center justify-between mb-2">
                <span class="text-xs text-primary font-medium bg-primary/10 px-2 py-1 rounded-full">${product.category}</span>
                <div class="flex items-center space-x-1">
                    ${starsHtml}
                    <span class="text-xs text-gray-500 ml-1">(${product.reviews || 0})</span>
                </div>
            </div>
            <h3 class="font-semibold text-gray-800 mb-2 line-clamp-2 hover:text-primary transition-colors">
                <a href="product-details.html?id=${product.id}" class="block">${product.title}</a>
            </h3>
            <div class="flex items-center justify-between mb-3">
                <div class="flex items-center">
                    <span class="text-lg font-bold text-primary">৳${product.price.toFixed(2)}</span>
                    ${oldPriceHtml}
                    ${discountBadge}
                </div>
            </div>
            <button class="add-to-cart w-full py-2 px-4 rounded-lg font-semibold transition-all transform hover:scale-105 ${stockClass}" ${!product.inStock ? 'disabled' : ''}>
                <i class="fas fa-shopping-cart mr-2"></i>
                ${buttonText}
            </button>
        </div>
    `;
    
    // Add event listeners
    const addToCartBtn = card.querySelector('.add-to-cart');
    if (product.inStock) {
        addToCartBtn.addEventListener('click', function() {
            addToCart(product);
        });
    }
    
    const wishlistBtn = card.querySelector('.wishlist-btn');
    // Initialize wishlist icon state
    setWishlistIconState(wishlistBtn, product.id);
    wishlistBtn.addEventListener('click', function(e) {
        e.preventDefault();
        toggleWishlist(product);
        // Update icon state after toggle
        setWishlistIconState(wishlistBtn, product.id);
    });
    
    const quickViewBtn = card.querySelector('.quick-view-btn');
    quickViewBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = `product-details.html?id=${product.id}`;
    });
    
    return card;
}

// Function to create a category card
function createCategoryCard(category) {
    const card = document.createElement('a');
    card.className = 'category-card';
    card.href = `products.html?category=${category.name}`;
    
    card.innerHTML = `
        <div class="category-image">
            <img src="${category.image}" alt="${category.name}">
        </div>
        <div class="category-overlay">
            <h3 class="category-title">${category.name}</h3>
            <div class="category-count">${category.count} Products</div>
        </div>
    `;
    
    return card;
}

// Function to add a product to the cart
function addToCart(product) {
    // Get the current cart from localStorage
    const cart = JSON.parse(localStorage.getItem('elanzo_cart') || '[]');
    
    // Check if the product is already in the cart
    const existingItem = cart.find(item => item.id === product.id);
    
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
    
    // Save the updated cart back to localStorage
    localStorage.setItem('elanzo_cart', JSON.stringify(cart));
    
    // Update the cart count in the UI
    updateCartCount();
    
    // Show success toast
    showToast(`${product.title} added to your cart`, 'success');
}

// Function to toggle a product in the wishlist
function toggleWishlist(product) {
    // Get the current wishlist from localStorage
    const wishlist = JSON.parse(localStorage.getItem('elanzo_wishlist') || '[]');
    
    // Check if the product is already in the wishlist
    const existingIndex = wishlist.findIndex(item => item.id === product.id);
    
    if (existingIndex > -1) {
        // Remove the product from wishlist
        wishlist.splice(existingIndex, 1);
    } else {
        // Add the product to wishlist
        wishlist.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image
        });
    }
    
    // Save the updated wishlist back to localStorage
    localStorage.setItem('elanzo_wishlist', JSON.stringify(wishlist));

    // Emit a global event so other pages/components can react (e.g., wishlist page)
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
        try {
            window.dispatchEvent(new CustomEvent('wishlist:updated', {
                detail: { id: product.id }
            }));
        } catch (_) { /* no-op */ }
    }
}

// Helper: check if a product is in wishlist
function isInWishlist(productId) {
    const wishlist = JSON.parse(localStorage.getItem('elanzo_wishlist') || '[]');
    return wishlist.some(item => item.id === productId);
}

// Helper: set heart icon state for wishlist button
function setWishlistIconState(buttonEl, productId) {
    if (!buttonEl) return;
    const icon = buttonEl.querySelector('i');
    const active = isInWishlist(productId);
    if (icon) {
        if (active) {
            icon.classList.remove('far');
            icon.classList.add('fas', 'text-red-500');
        } else {
            icon.classList.remove('fas', 'text-red-500');
            icon.classList.add('far');
        }
    }
    // For accessibility
    buttonEl.setAttribute('aria-pressed', active ? 'true' : 'false');
    buttonEl.title = active ? 'Remove from Wishlist' : 'Add to Wishlist';
}

// Function to load featured products
function loadFeaturedProducts() {
    const featuredGrid = document.getElementById('featured-products-grid');
    if (!featuredGrid) return;
    
    const featuredProducts = products.filter(product => product.isFeatured);
    featuredProducts.forEach(product => {
        featuredGrid.appendChild(createProductCard(product));
    });
}

// Function to load new arrivals
function loadNewArrivals() {
    const newArrivalsGrid = document.getElementById('new-arrivals-grid');
    if (!newArrivalsGrid) return;
    
    const newProducts = products.filter(product => product.isNew);
    newProducts.forEach(product => {
        newArrivalsGrid.appendChild(createProductCard(product));
    });
}

// Function to load categories
function loadCategories() {
    const categoryGrid = document.getElementById('category-grid');
    if (!categoryGrid) return;
    
    categories.forEach(category => {
        categoryGrid.appendChild(createCategoryCard(category));
    });
}

// Function to load AI recommendations
function loadRecommendations() {
    const recommendationsGrid = document.getElementById('recommendations-grid');
    if (!recommendationsGrid) return;
    
    // Simulate AI-based recommendations (random products for demo)
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    const recommendations = shuffled.slice(0, 4);
    
    recommendations.forEach(product => {
        recommendationsGrid.appendChild(createProductCard(product));
    });
}

// Initialize product displays
document.addEventListener('DOMContentLoaded', () => {
    loadFeaturedProducts();
    loadNewArrivals();
    loadCategories();
    loadRecommendations();

    // Add special style for out of stock items
    const outOfStockStyle = document.createElement('style');
    outOfStockStyle.textContent = `
        .product-tag.out-of-stock {
            background-color: #777;
            color: white;
            top: auto;
            bottom: 10px;
            left: 50%;
            transform: translateX(-50%);
        }
        
        .add-to-cart.disabled {
            background-color: #ccc;
            cursor: not-allowed;
        }
    `;
    document.head.appendChild(outOfStockStyle);
}); 