// Blog articles data
const blogArticles = [
    {
        id: 1,
        title: "DIY Face Masks for Every Skin Type",
        excerpt: "Easy homemade face mask recipes using ingredients you can find right in your kitchen.",
        content: `
            <p class="mb-5 leading-relaxed">In the world of skincare, natural ingredients have been used for centuries for their nourishing and healing properties. Today, we're going to explore some simple DIY face masks you can make at home using ingredients from your kitchen.</p>
            
            <h2 class="text-2xl font-bold text-gray-800 mb-4 mt-8">Why DIY Face Masks?</h2>
            
            <p class="mb-5 leading-relaxed">DIY face masks offer several advantages:</p>
            
            <ul class="list-disc pl-6 mb-6 space-y-2">
                <li>You know exactly what goes on your skin</li>
                <li>Affordable and accessible ingredients</li>
                <li>Customizable based on your skin needs</li>
                <li>Free from preservatives and synthetic ingredients</li>
                <li>Fun to make and use!</li>
            </ul>
            
            <h2 class="text-2xl font-bold text-gray-800 mb-4 mt-8">Face Mask for Dry Skin</h2>
            
            <div class="bg-green-50 border-l-4 border-green-500 p-5 rounded-r mb-6">
                <h3 class="font-bold text-green-800 mb-2">Avocado & Honey Moisture Mask</h3>
                
                <h4 class="font-semibold text-gray-700 mb-2">Ingredients:</h4>
                <ul class="list-disc pl-6 mb-3 space-y-1">
                    <li>½ ripe avocado, mashed</li>
                    <li>2 tablespoons honey</li>
                    <li>1 teaspoon olive oil</li>
                </ul>
                
                <h4 class="font-semibold text-gray-700 mb-2">Instructions:</h4>
                <ol class="list-decimal pl-6 space-y-1">
                    <li>Mix all ingredients in a bowl until smooth</li>
                    <li>Apply to clean face, avoiding the eye area</li>
                    <li>Leave on for 15-20 minutes</li>
                    <li>Rinse with warm water and pat dry</li>
                </ol>
            </div>
            
            <h2 class="text-2xl font-bold text-gray-800 mb-4 mt-8">Face Mask for Oily/Acne-Prone Skin</h2>
            
            <div class="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r mb-6">
                <h3 class="font-bold text-blue-800 mb-2">Clay & Tea Tree Purifying Mask</h3>
                
                <h4 class="font-semibold text-gray-700 mb-2">Ingredients:</h4>
                <ul class="list-disc pl-6 mb-3 space-y-1">
                    <li>1 tablespoon bentonite clay</li>
                    <li>1 tablespoon apple cider vinegar</li>
                    <li>2 drops tea tree essential oil</li>
                    <li>Water as needed</li>
                </ul>
                
                <h4 class="font-semibold text-gray-700 mb-2">Instructions:</h4>
                <ol class="list-decimal pl-6 space-y-1">
                    <li>Mix clay and apple cider vinegar in a non-metal bowl</li>
                    <li>Add water if needed to reach desired consistency</li>
                    <li>Add tea tree oil and mix well</li>
                    <li>Apply to face, avoiding eye area</li>
                    <li>Let dry for 10-15 minutes (do not let it completely harden)</li>
                    <li>Rinse with warm water</li>
                </ol>
            </div>
            
            <div class="my-8 p-6 bg-yellow-50 rounded-lg border border-yellow-200">
                <h3 class="flex items-center text-yellow-800 font-bold text-lg mb-3">
                    <i class="fas fa-lightbulb text-yellow-500 mr-2"></i>
                    Pro Tip
                </h3>
                <p>Always do a patch test before applying any new ingredients to your face, especially if you have sensitive skin or allergies. Apply a small amount on your inner wrist and wait 24 hours to ensure no negative reaction occurs.</p>
            </div>
            
            <p class="mb-5 leading-relaxed">Remember to apply these masks to clean skin, and follow with your regular moisturizer. Use these masks 1-2 times per week for best results.</p>
            
            <p class="mb-5 leading-relaxed">Next week, we'll explore natural toners that complement these DIY masks perfectly. Stay tuned!</p>
        `,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=500&fit=crop",
        category: "DIY Tips",
        date: "Jan 10, 2025",
        readTime: "4 min read",
        author: {
            name: "Emma Wilson",
            role: "Skincare Enthusiast",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
            bio: "Emma is a certified natural skincare formulator with over 5 years of experience creating clean beauty products. She focuses on plant-based ingredients and sustainable beauty practices."
        },
        tags: ["DIY", "Face Masks", "Natural Skincare", "Homemade Beauty"]
    },
    {
        id: 2,
        title: "Choosing the Right Essential Oils",
        excerpt: "Discover which essential oils suit your skin type and how to use them effectively.",
        content: `
            <p class="mb-5 leading-relaxed">Essential oils have been used for centuries in skincare rituals around the world. These potent plant extracts can offer numerous benefits for your skin when used correctly. In this guide, we'll explore how to choose and use essential oils based on your specific skin type and concerns.</p>
            
            <h2 class="text-2xl font-bold text-gray-800 mb-4 mt-8">Understanding Essential Oils</h2>
            
            <p class="mb-5 leading-relaxed">Essential oils are highly concentrated plant extracts that capture the plant's scent, flavor, or "essence." They're obtained through distillation (via steam and/or water) or mechanical methods, such as cold pressing.</p>
            
            <div class="bg-red-50 border-l-4 border-red-500 p-5 rounded-r mb-6">
                <h3 class="font-bold text-red-800 mb-2">Safety First!</h3>
                <p>Essential oils are powerful and should always be diluted before applying to skin. Most should be mixed with a carrier oil at a concentration of 1-5% essential oil.</p>
            </div>
            
            <h2 class="text-2xl font-bold text-gray-800 mb-4 mt-8">Essential Oils for Different Skin Types</h2>
            
            <h3 class="text-xl font-semibold text-gray-800 mb-3 mt-6">For Dry Skin</h3>
            
            <div class="grid md:grid-cols-2 gap-4 mb-6">
                <div class="bg-green-50 p-4 rounded-lg">
                    <h4 class="font-bold text-green-800 mb-2">Lavender Oil</h4>
                    <p>Balances skin's moisture barrier and promotes healing</p>
                </div>
                <div class="bg-green-50 p-4 rounded-lg">
                    <h4 class="font-bold text-green-800 mb-2">Sandalwood Oil</h4>
                    <p>Hydrating and anti-inflammatory properties</p>
                </div>
                <div class="bg-green-50 p-4 rounded-lg">
                    <h4 class="font-bold text-green-800 mb-2">Chamomile Oil</h4>
                    <p>Soothes dry, irritated skin</p>
                </div>
                <div class="bg-green-50 p-4 rounded-lg">
                    <h4 class="font-bold text-green-800 mb-2">Rose Oil</h4>
                    <p>Deeply moisturizing and rejuvenating</p>
                </div>
            </div>
            
            <h3 class="text-xl font-semibold text-gray-800 mb-3 mt-6">For Oily/Acne-Prone Skin</h3>
            
            <div class="grid md:grid-cols-2 gap-4 mb-6">
                <div class="bg-blue-50 p-4 rounded-lg">
                    <h4 class="font-bold text-blue-800 mb-2">Tea Tree Oil</h4>
                    <p>Antimicrobial and anti-inflammatory</p>
                </div>
                <div class="bg-blue-50 p-4 rounded-lg">
                    <h4 class="font-bold text-blue-800 mb-2">Rosemary Oil</h4>
                    <p>Regulates oil production</p>
                </div>
                <div class="bg-blue-50 p-4 rounded-lg">
                    <h4 class="font-bold text-blue-800 mb-2">Lemongrass Oil</h4>
                    <p>Astringent properties help tone skin</p>
                </div>
                <div class="bg-blue-50 p-4 rounded-lg">
                    <h4 class="font-bold text-blue-800 mb-2">Juniper Berry Oil</h4>
                    <p>Detoxifying and purifying</p>
                </div>
            </div>
            
            <div class="my-8 p-6 bg-purple-50 rounded-lg border border-purple-200">
                <h3 class="text-purple-800 font-bold text-lg mb-3">How to Use Essential Oils in Your Skincare</h3>
                <ol class="list-decimal pl-6 space-y-2">
                    <li>Always dilute with a carrier oil (jojoba, almond, argan, etc.)</li>
                    <li>For facial application: 1% dilution (1 drop essential oil per 1 tsp carrier oil)</li>
                    <li>Do a patch test before full application</li>
                    <li>Store oils in dark glass bottles away from direct sunlight</li>
                    <li>Don't use the same oil every day - rotate for best results</li>
                </ol>
            </div>
            
            <p class="mb-5 leading-relaxed">Essential oils can be a wonderful addition to your natural skincare routine when used safely and appropriately. Remember that quality matters - look for pure, organic oils from reputable sources.</p>
            
            <p class="mb-5 leading-relaxed">In our next article, we'll explore how to create your own custom facial oil blends using these essential oils. Stay tuned!</p>
        `,
        image: "https://images.theconversation.com/files/304957/original/file-20191203-66986-im7o5.jpg?ixlib=rb-4.1.0&q=45&auto=format&w=926&fit=clip?w=800&h=500&fit=crop",
        category: "Essential Oils",
        date: "Jan 8, 2025",
        readTime: "6 min read",
        author: {
            name: "Dr. Sarah Johnson",
            role: "Dermatologist",
            image: "https://images.theconversation.com/files/304957/original/file-20191203-66986-im7o5.jpg?ixlib=rb-4.1.0&q=45&auto=format&w=926&fit=clip",
            bio: "Dr. Sarah Johnson is a board-certified dermatologist with a passion for natural approaches to skin health. She has researched the effects of plant-based ingredients on skin conditions and regularly incorporates botanical solutions in her practice."
        },
        tags: ["Essential Oils", "Natural Skincare", "Aromatherapy", "Skin Types"]
    },
    {
        id: 3,
        title: "Hydration and Skin Health Tips",
        excerpt: "Learn how hydration improves skin health and the best natural ways to stay moisturized.",
        content: `
            <p class="mb-5 leading-relaxed">Proper hydration is the foundation of healthy skin. When your skin is well-hydrated, it appears plumper, smoother, and more radiant. In this article, we'll explore the connection between hydration and skin health, plus practical tips to keep your skin optimally moisturized.</p>
            
            <h2 class="text-2xl font-bold text-gray-800 mb-4 mt-8">The Science of Skin Hydration</h2>
            
            <p class="mb-5 leading-relaxed">Your skin's outermost layer, the stratum corneum, acts as a barrier that prevents water loss. This layer contains natural moisturizing factors (NMFs) that attract and bind water. When your skin is dehydrated, this barrier function becomes compromised, leading to dryness, flakiness, and increased sensitivity.</p>
            
            <div class="flex flex-col md:flex-row gap-6 my-8">
                <div class="md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=500&h=300&fit=crop" alt="Hydrated skin" class="rounded-lg shadow-md w-full">
                </div>
                <div class="md:w-1/2">
                    <h3 class="text-xl font-semibold text-gray-800 mb-3">Signs of Dehydrated Skin:</h3>
                    <ul class="list-disc pl-6 space-y-2">
                        <li>Tight feeling after washing</li>
                        <li>Enhanced appearance of fine lines</li>
                        <li>Dull complexion</li>
                        <li>Increased sensitivity</li>
                        <li>Darker under-eye circles</li>
                        <li>"Pinch test" shows lack of elasticity</li>
                    </ul>
                </div>
            </div>
            
            <h2 class="text-2xl font-bold text-gray-800 mb-4 mt-8">Internal Hydration Strategies</h2>
            
            <div class="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r mb-6">
                <h3 class="font-bold text-blue-800 mb-2">Water Intake</h3>
                <p>The standard recommendation of 8 glasses (64 oz) of water daily is a good starting point, but your needs may vary based on activity level, climate, and individual factors. Pay attention to your body's signals.</p>
            </div>
            
            <div class="grid md:grid-cols-2 gap-4 mb-6">
                <div class="bg-blue-50 p-4 rounded-lg">
                    <h4 class="font-bold text-blue-800 mb-2">Hydrating Foods</h4>
                    <p>Incorporate water-rich foods like cucumber (96% water), watermelon (92% water), and strawberries (91% water) into your diet.</p>
                </div>
                <div class="bg-blue-50 p-4 rounded-lg">
                    <h4 class="font-bold text-blue-800 mb-2">Omega-3 Fatty Acids</h4>
                    <p>Found in flaxseeds, chia seeds, and fatty fish, these support your skin's lipid barrier and help retain moisture.</p>
                </div>
            </div>
            
            <h2 class="text-2xl font-bold text-gray-800 mb-4 mt-8">External Hydration Strategies</h2>
            
            <h3 class="text-xl font-semibold text-gray-800 mb-3 mt-6">Hyaluronic Acid: The Hydration Hero</h3>
            
            <p class="mb-5 leading-relaxed">Hyaluronic acid is a powerhouse humectant that can hold up to 1,000 times its weight in water. It draws moisture from the environment into your skin, making it an essential ingredient in hydrating skincare products.</p>
            
            <div class="my-8 p-6 bg-green-50 rounded-lg border border-green-200">
                <h3 class="text-green-800 font-bold text-lg mb-3">Layering for Maximum Hydration</h3>
                <ol class="list-decimal pl-6 space-y-2">
                    <li>Start with a hydrating toner or essence on damp skin</li>
                    <li>Apply a serum containing hyaluronic acid</li>
                    <li>Lock in hydration with a moisturizer containing ceramides or lipids</li>
                    <li>Seal everything with a few drops of facial oil (especially at night)</li>
                    <li>Use an occlusive balm in extremely dry conditions or on very dry areas</li>
                </ol>
            </div>
            
            <div class="bg-yellow-50 border-l-4 border-yellow-500 p-5 rounded-r mb-6">
                <h3 class="font-bold text-yellow-800 mb-2">Environmental Considerations</h3>
                <p>Use a humidifier in dry environments, especially during winter or in air-conditioned spaces. Aim for indoor humidity levels between 40-60%.</p>
            </div>
            
            <p class="mb-5 leading-relaxed">Remember that hydration is not just about drinking water—it's a comprehensive approach involving dietary choices, proper skincare, and environmental factors. By addressing all these aspects, you can maintain optimally hydrated, healthy skin year-round.</p>
            
            <p class="mb-5 leading-relaxed">In our next article, we'll explore how to create a custom hydration routine based on your specific skin type and climate conditions.</p>
        `,
        image: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=800&h=500&fit=crop",
        category: "Hydration",
        date: "Jan 5, 2025",
        readTime: "5 min read",
        author: {
            name: "Lisa Chen",
            role: "Holistic Nutritionist",
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
            bio: "Lisa Chen is a certified holistic nutritionist specializing in the skin-diet connection. She believes in addressing beauty from the inside out and helps clients achieve their skin goals through dietary and lifestyle adjustments."
        },
        tags: ["Hydration", "Skin Health", "Hyaluronic Acid", "Nutrition"]
    }
];

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get the article ID from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const articleId = parseInt(urlParams.get('id'));
    
    // Find the article with the matching ID
    const article = blogArticles.find(article => article.id === articleId) || blogArticles[0];
    
    // Update the page with article data
    loadArticle(article);
    loadRelatedArticles(article.id);
    
    // Back to top button functionality
    const backToTopBtn = document.getElementById('backToTopBtn');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.remove('hidden');
        } else {
            backToTopBtn.classList.add('hidden');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Function to load article content
function loadArticle(article) {
    // Update page title
    document.title = `${article.title} - Organikaon Blog`;
    
    // Update breadcrumb and title
    document.querySelectorAll('.blog-title').forEach(el => {
        el.textContent = article.title;
    });
    
    // Update article metadata
    document.querySelector('.blog-date').textContent = article.date;
    document.querySelector('.blog-read-time').textContent = article.readTime;
    document.querySelector('.blog-category').textContent = article.category;
    
    // Update author information
    document.querySelectorAll('.blog-author-name').forEach(el => {
        el.textContent = article.author.name;
    });
    document.querySelectorAll('.blog-author-role').forEach(el => {
        el.textContent = article.author.role;
    });
    document.querySelectorAll('.blog-author-img').forEach(el => {
        el.src = article.author.image;
        el.alt = article.author.name;
    });
    document.querySelector('.blog-author-bio').textContent = article.author.bio;
    
    // Update article image
    document.querySelector('.blog-image').src = article.image;
    document.querySelector('.blog-image').alt = article.title;
    
    // Update article content
    document.querySelector('.blog-content').innerHTML = article.content;
    
    // Update tags
    const tagsContainer = document.querySelector('.blog-tags');
    tagsContainer.innerHTML = '';
    
    article.tags.forEach(tag => {
        const tagElement = document.createElement('span');
        tagElement.className = 'px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm transition-colors';
        tagElement.textContent = tag;
        tagsContainer.appendChild(tagElement);
    });
}

// Function to load related articles
function loadRelatedArticles(currentId) {
    // Get articles that aren't the current one
    const related = blogArticles.filter(article => article.id !== currentId);
    
    // Limit to 3 articles
    const articlesToShow = related.slice(0, 3);
    
    // Get container
    const container = document.querySelector('.related-articles');
    container.innerHTML = '';
    
    // Add articles to container
    articlesToShow.forEach(article => {
        const articleCard = document.createElement('article');
        articleCard.className = 'group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden animate-fade-in';
        
        articleCard.innerHTML = `
            <div class="relative overflow-hidden">
                <img src="${article.image}" alt="${article.title}" class="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500">
                <div class="absolute top-4 left-4">
                    <span class="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">${article.category}</span>
                </div>
            </div>
            <div class="p-6">
                <div class="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <i class="fas fa-calendar"></i>
                    <span>${article.date}</span>
                    <span class="mx-2">•</span>
                    <i class="fas fa-clock"></i>
                    <span>${article.readTime}</span>
                </div>
                <h3 class="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors">
                    ${article.title}
                </h3>
                <p class="text-gray-600 mb-4 leading-relaxed">
                    ${article.excerpt}
                </p>
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <img src="${article.author.image}" alt="${article.author.name}" class="w-8 h-8 rounded-full">
                        <span class="text-sm text-gray-600">${article.author.name}</span>
                    </div>
                    <a href="blog-details.html?id=${article.id}" class="text-primary font-semibold hover:text-primary-dark transition-colors flex items-center gap-1">
                        Read More
                        <i class="fas fa-arrow-right text-sm"></i>
                    </a>
                </div>
            </div>
        `;
        
        container.appendChild(articleCard);
    });
}
