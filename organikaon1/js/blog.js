// Blog articles data - shared with blog-details.js
const blogArticles = [
    {
        id: 1,
        title: "DIY Face Masks for Every Skin Type",
        excerpt: "Easy homemade face mask recipes using ingredients you can find right in your kitchen.",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop",
        category: "DIY Tips",
        date: "Jan 10, 2025",
        readTime: "4 min read",
        author: {
            name: "Emma Wilson",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face"
        }
    },
    {
        id: 2,
        title: "Choosing the Right Essential Oils",
        excerpt: "Discover which essential oils suit your skin type and how to use them effectively.",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=250&fit=crop",
        category: "Essential Oils",
        date: "Jan 8, 2025",
        readTime: "6 min read",
        author: {
            name: "Dr. Sarah Johnson",
            image: "https://images.theconversation.com/files/304957/original/file-20191203-66986-im7o5.jpg?ixlib=rb-4.1.0&q=45&auto=format&w=926&fit=clip?w=32&h=32&fit=crop&crop=face"
        }
    },
    {
        id: 3,
        title: "Hydration and Skin Health Tips",
        excerpt: "Learn how hydration improves skin health and the best natural ways to stay moisturized.",
        image: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=400&h=250&fit=crop",
        category: "Hydration",
        date: "Jan 5, 2025",
        readTime: "5 min read",
        author: {
            name: "Lisa Chen",
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=32&h=32&fit=crop&crop=face"
        }
    },
    {
        id: 4,
        title: "Eco-Friendly Skincare Tips",
        excerpt: "Simple lifestyle changes that reduce waste and support sustainable skincare routines.",
        image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=250&fit=crop",
        category: "Eco-Friendly",
        date: "Jan 3, 2025",
        readTime: "3 min read",
        author: {
            name: "Mark Green",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face"
        }
    },
    {
        id: 5,
        title: "Seasonal Skincare Routines",
        excerpt: "Adapt your skincare routine to the changing seasons for optimal skin health year-round.",
        image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&h=250&fit=crop",
        category: "Seasonal Care",
        date: "Dec 30, 2024",
        readTime: "7 min read",
        author: {
            name: "Jennifer Lee",
            image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=32&h=32&fit=crop&crop=face"
        }
    },
    {
        id: 6,
        title: "Understanding Skin Microbiome",
        excerpt: "Learn about the ecosystem of microorganisms living on your skin and why they matter.",
        image: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=400&h=250&fit=crop",
        category: "Skin Science",
        date: "Dec 28, 2024",
        readTime: "8 min read",
        author: {
            name: "Dr. James Wilson",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
        }
    },
    {
        id: 7,
        title: "Natural Solutions for Acne",
        excerpt: "Evidence-based natural remedies to treat acne without harsh chemicals.",
        image: "https://www.dabur.com/Remedies/Skin%20Care/ACNE.jpg?w=400&h=250&fit=crop",
        category: "Acne Care",
        date: "Dec 25, 2024",
        readTime: "5 min read",
        author: {
            name: "Dr. Sarah Johnson",
            image: "https://images.theconversation.com/files/304957/original/file-20191203-66986-im7o5.jpg?ixlib=rb-4.1.0&q=45&auto=format&w=926&fit=clip?w=32&h=32&fit=crop&crop=face"
        }
    },
    {
        id: 8,
        title: "Anti-Aging Herbs & Botanicals",
        excerpt: "Discover plant-based ingredients that help reduce signs of aging naturally.",
        image: "https://cdn.vectorstock.com/i/1000v/30/62/collection-of-anti-aging-herbs-hand-drawn-vector-42363062.jpg?w=400&h=250&fit=crop",
        category: "Anti-Aging",
        date: "Dec 22, 2024",
        readTime: "6 min read",
        author: {
            name: "Emma Wilson",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face"
        }
    },
    {
        id: 9,
        title: "Sustainable Beauty Packaging",
        excerpt: "How brands are innovating to reduce waste in the beauty industry.",
        image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=400&h=250&fit=crop",
        category: "Sustainability",
        date: "Dec 20, 2024",
        readTime: "4 min read",
        author: {
            name: "Mark Green",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face"
        }
    },
    {
        id: 10,
        title: "The Power of Vitamin C in Skincare",
        excerpt: "Everything you need to know about this potent antioxidant for your skin.",
        image: "https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?w=400&h=250&fit=crop",
        category: "Ingredients",
        date: "Dec 18, 2024",
        readTime: "7 min read",
        author: {
            name: "Lisa Chen",
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=32&h=32&fit=crop&crop=face"
        }
    },
    {
        id: 11,
        title: "Morning vs. Evening Skincare",
        excerpt: "How to adapt your routine for different times of day for optimal results.",
        image: "https://images.unsplash.com/photo-1576675784201-0e142b423952?w=400&h=250&fit=crop",
        category: "Routines",
        date: "Dec 15, 2024",
        readTime: "5 min read",
        author: {
            name: "Jennifer Lee",
            image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=32&h=32&fit=crop&crop=face"
        }
    },
    {
        id: 12,
        title: "Decoding Skincare Ingredients",
        excerpt: "Your guide to understanding what's really in your skincare products.",
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=250&fit=crop",
        category: "Ingredients",
        date: "Dec 12, 2024",
        readTime: "9 min read",
        author: {
            name: "Dr. James Wilson",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
        }
    }
];

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Articles per page
    const articlesPerPage = 6;
    
    // Current page
    let currentPage = 1;
    
    // Calculate total number of pages
    const totalPages = Math.ceil(blogArticles.length / articlesPerPage);
    
    // Get the articles container
    const articlesGrid = document.getElementById('articles-grid');
    
    // Load initial articles
    loadArticles(1);
    
    // Update pagination buttons
    updatePaginationButtons();
    
    // Add event listeners to pagination buttons
    document.getElementById('prevBtn').addEventListener('click', function() {
        if (currentPage > 1) {
            currentPage--;
            loadArticles(currentPage);
            updatePaginationButtons();
            window.scrollTo({ top: articlesGrid.offsetTop - 100, behavior: 'smooth' });
        }
    });
    
    document.getElementById('nextBtn').addEventListener('click', function() {
        if (currentPage < totalPages) {
            currentPage++;
            loadArticles(currentPage);
            updatePaginationButtons();
            window.scrollTo({ top: articlesGrid.offsetTop - 100, behavior: 'smooth' });
        }
    });
    
    // Function to load articles for a specific page
    function loadArticles(page) {
        // Clear articles grid
        articlesGrid.innerHTML = '';
        
        // Calculate start and end indices
        const startIndex = (page - 1) * articlesPerPage;
        const endIndex = Math.min(startIndex + articlesPerPage, blogArticles.length);
        
        // Get articles for current page
        const currentArticles = blogArticles.slice(startIndex, endIndex);
        
        // Add articles to grid
        currentArticles.forEach((article, index) => {
            const articleElement = document.createElement('article');
            articleElement.className = 'group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden animate-slide-up';
            articleElement.style.animationDelay = `${0.1 * (index + 1)}s`;
            
            articleElement.innerHTML = `
                <div class="relative overflow-hidden">
                    <img src="${article.image}" alt="${article.title}" class="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500">
                    <div class="absolute top-4 left-4">
                        <span class="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">${article.category}</span>
                    </div>
                    <div class="absolute top-4 right-4">
                        <button class="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                            <i class="fas fa-heart text-gray-400 hover:text-red-500 transition-colors"></i>
                        </button>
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
            
            articlesGrid.appendChild(articleElement);
        });
    }
    
    // Function to update pagination buttons state
    function updatePaginationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage === totalPages;
        
        // Update button text to show current page
        nextBtn.innerHTML = currentPage < totalPages ? `Load More <i class="fas fa-arrow-right ml-2"></i>` : `End of Articles`;
    }
    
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
