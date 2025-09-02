// Products Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const productsGrid = document.getElementById('products-grid');
    const priceSlider = document.getElementById('price-slider');
    const priceDisplay = document.getElementById('price-display');
    const sortSelect = document.getElementById('sort-select');
    const paginationContainer = document.getElementById('pagination');
    const gridViewBtn = document.querySelector('.grid-view-btn');
    const listViewBtn = document.querySelector('.list-view-btn');
    const clearFiltersBtn = document.getElementById('clear-filters');
    
    // State management
    let currentProducts = [...products]; // Start with all products
    let currentPage = 1;
    const productsPerPage = 6; // Show 6 products per page
    let currentPriceFilter = 500; // Default max price (from slider)
    let currentSortOption = 'default'; // Default sorting
    let currentCategory = 'all'; // Default category
    let selectedConcerns = []; // Array to hold selected concerns
    
    // Initialize the page
    initializeFilters();
    renderProducts();
    
    // Price Range Filter
    priceSlider.addEventListener('input', function() {
        const value = parseInt(this.value);
        currentPriceFilter = value;
        priceDisplay.textContent = value === 500 ? '৳500+' : `৳${value}`;
        
        // Apply filters and render products
        applyFilters();
    });
    
    // Sort Options
    sortSelect.addEventListener('change', function() {
        currentSortOption = this.value;
        
        // Apply sort and render products
        applyFilters();
    });
    
    // Category Filter (using radio buttons)
    const categoryRadios = document.querySelectorAll('input[name="category"]');
    categoryRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.checked) {
                currentCategory = this.value;
                currentPage = 1; // Reset to first page when changing category
                
                // Apply filters and render products
                applyFilters();
            }
        });
    });
    
    // Concern Filters (using checkboxes)
    const concernCheckboxes = document.querySelectorAll('input[name="concern"]');
    concernCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                // Add concern to selected concerns if not already there
                if (!selectedConcerns.includes(this.value)) {
                    selectedConcerns.push(this.value);
                }
            } else {
                // Remove concern from selected concerns
                selectedConcerns = selectedConcerns.filter(concern => concern !== this.value);
            }
            
            currentPage = 1; // Reset to first page when changing filters
            applyFilters();
        });
    });
    
    // View Switcher
    gridViewBtn.addEventListener('click', function() {
        gridViewBtn.classList.add('active');
        gridViewBtn.classList.remove('text-gray-600');
        gridViewBtn.classList.add('bg-primary', 'text-white');
        
        listViewBtn.classList.remove('active', 'bg-primary', 'text-white');
        listViewBtn.classList.add('text-gray-600');
        
        productsGrid.classList.remove('list-view');
        productsGrid.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8';
    });
    
    listViewBtn.addEventListener('click', function() {
        listViewBtn.classList.add('active');
        listViewBtn.classList.remove('text-gray-600');
        listViewBtn.classList.add('bg-primary', 'text-white');
        
        gridViewBtn.classList.remove('active', 'bg-primary', 'text-white');
        gridViewBtn.classList.add('text-gray-600');
        
        productsGrid.classList.add('list-view');
        productsGrid.className = 'grid grid-cols-1 gap-6 mb-8 list-view';
    });
    
    // Clear Filters Button
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function() {
            // Reset all filters
            currentCategory = 'all';
            currentPriceFilter = 500;
            currentSortOption = 'default';
            selectedConcerns = [];
            currentPage = 1;
            
            // Reset UI elements
            // Reset category radio buttons
            const allCategoryRadio = document.querySelector('input[name="category"][value="all"]');
            if (allCategoryRadio) {
                allCategoryRadio.checked = true;
            }
            
            // Reset concern checkboxes
            document.querySelectorAll('input[name="concern"]').forEach(checkbox => {
                checkbox.checked = false;
            });
            
            // Reset price slider
            priceSlider.value = currentPriceFilter;
            priceDisplay.textContent = `৳${currentPriceFilter}+`;
            
            // Reset sort select
            sortSelect.value = 'newest';
            
            // Apply filters
            applyFilters();
            
            // Show toast notification
            if (window.showToast) {
                window.showToast('All filters have been cleared', 'success');
            }
        });
    }
    
    // Initialize filters based on URL parameters (if any)
    function initializeFilters() {
        // Check for URL parameters
        const urlParams = new URLSearchParams(window.location.search);
        
        // Check for search query in URL or sessionStorage
        const searchQuery = urlParams.get('search') || sessionStorage.getItem('elanzo_search_query');
        
        // Check for concern parameter (from Shop by Concern section)
        const concernParam = urlParams.get('concern');
        if (concernParam) {
            // Convert concern parameter to uppercase for checkbox matching
            // Handle hyphenated concern names properly
            const concernUpperCase = concernParam.toUpperCase().replace(/-/g, ' ');
            
            console.log('Processing concern:', concernParam, 'Converted to:', concernUpperCase);
            
            // Add to selected concerns
            selectedConcerns.push(concernUpperCase);
            
            // Check the corresponding checkbox
            const concernCheckbox = document.querySelector(`input[name="concern"][value="${concernUpperCase}"]`);
            if (concernCheckbox) {
                concernCheckbox.checked = true;
                console.log('Checked concern checkbox:', concernUpperCase);
            } else {
                console.log('Could not find checkbox for concern:', concernUpperCase);
            }
            
            // Update page title
            document.title = `${concernUpperCase} Products - organikaon`;
            
            // Update product count text
            const productCount = document.querySelector('.product-count');
            if (productCount) {
                productCount.textContent = `${concernUpperCase} Products`;
            }
            
            // Log all available concerns for debugging
            console.log('Available concerns:');
            document.querySelectorAll('input[name="concern"]').forEach(cb => {
                console.log(cb.value);
            });
        }
        
        if (searchQuery) {
            // Clear sessionStorage after using it
            sessionStorage.removeItem('elanzo_search_query');
            
            // Filter products by search query
            currentProducts = products.filter(product => {
                const searchLower = searchQuery.toLowerCase();
                return (
                    product.title.toLowerCase().includes(searchLower) ||
                    product.category.toLowerCase().includes(searchLower) ||
                    (product.description && product.description.toLowerCase().includes(searchLower))
                );
            });
            
            // Update product count
            const productCount = document.querySelector('.product-count');
            if (productCount) {
                productCount.textContent = `${currentProducts.length} products found for "${searchQuery}"`;
            }
            
            // Show search query in page title
            document.title = `Search results for "${searchQuery}" - organikaon`;
        }
        
        // Set default values
        priceSlider.value = currentPriceFilter;
        priceDisplay.textContent = currentPriceFilter === 200 ? '৳200+' : `৳${currentPriceFilter}`;
        
        // Set default category
        const defaultCategoryLink = document.querySelector(`.category-filter a[data-category="${currentCategory}"]`);
        if (defaultCategoryLink) {
            defaultCategoryLink.classList.add('active');
        }
        
        // Apply filters if we have a concern parameter
        if (concernParam) {
            applyFilters();
        }
    }
    
    // Apply all filters and sorting
    function applyFilters() {
        // Filter by category
        if (currentCategory === 'all') {
            currentProducts = [...products];
        } else {
            // Map category values to product categories
            const categoryMap = {
                'acne': 'Face Care',
                'anti-aging': 'Face Care', 
                'dry-skin': 'Face Care',
                'hair-care': 'Hair Care',
                'oil-control': 'Face Care'
            };
            
            const mappedCategory = categoryMap[currentCategory] || currentCategory;
            currentProducts = products.filter(product => {
                if (mappedCategory === 'Face Care' && currentCategory !== 'all') {
                    // For face care subcategories, filter by tags or description
                    const searchTerm = currentCategory.replace('-', ' ');
                    return product.category === 'Face Care' && 
                           (product.tags?.some(tag => tag.toLowerCase().includes(searchTerm)) ||
                            product.description?.toLowerCase().includes(searchTerm) ||
                            product.title.toLowerCase().includes(searchTerm));
                }
                return product.category === mappedCategory;
            });
        }
        
        // Filter by price
        if (currentPriceFilter < 500) {
            currentProducts = currentProducts.filter(product => product.price <= currentPriceFilter);
        }
        
        // Filter by selected concerns
        if (selectedConcerns.length > 0) {
            currentProducts = currentProducts.filter(product => {
                // Check if product has any of the selected concerns
                if (!product.concerns) {
                    console.log('Product has no concerns:', product.title);
                    return false;
                }
                
                // Check if the product has ANY of the selected concerns (OR logic)
                const hasMatchingConcern = selectedConcerns.some(concern => {
                    const match = product.concerns.includes(concern);
                    if (match) {
                        console.log(`Match found for ${product.title} - Concern: ${concern}`);
                    }
                    return match;
                });
                
                return hasMatchingConcern;
            });
        }
        
        // Apply sorting
        sortProducts();
        
        // Reset to first page when filters change
        currentPage = 1;
        
        // Render the filtered and sorted products
        renderProducts();
    }
    
    // Sort products based on selected option
    function sortProducts() {
        switch(currentSortOption) {
            case 'price-low':
                currentProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                currentProducts.sort((a, b) => b.price - a.price);
                break;
            case 'name-asc':
                currentProducts.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'name-desc':
                currentProducts.sort((a, b) => b.title.localeCompare(a.title));
                break;
            case 'newest':
                currentProducts.sort((a, b) => b.id - a.id);
                break;
            default:
                // Default sorting (featured or original order)
                currentProducts.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
                break;
        }
    }
    
    // Render products with pagination
    function renderProducts() {
        // Calculate pagination
        const totalProducts = currentProducts.length;
        const totalPages = Math.ceil(totalProducts / productsPerPage);
        
        // Ensure current page is valid
        if (currentPage < 1) currentPage = 1;
        if (currentPage > totalPages && totalPages > 0) currentPage = totalPages;
        
        // Get products for current page
        const startIndex = (currentPage - 1) * productsPerPage;
        const endIndex = startIndex + productsPerPage;
        const productsToShow = currentProducts.slice(startIndex, endIndex);
        
        // Clear existing products
        productsGrid.innerHTML = '';
        
        // Render products
        if (productsToShow.length > 0) {
            productsToShow.forEach(product => {
                productsGrid.appendChild(createProductCard(product));
            });
        } else {
            // No products found
            productsGrid.innerHTML = `
                <div class="no-products-found">
                    <i class="fas fa-search"></i>
                    <h3>No products found</h3>
                    <p>Try adjusting your filters or browse our other categories.</p>
                </div>
            `;
        }
        
        // Update pagination
        renderPagination(totalPages);
        
        // Update product count
        const productCount = document.querySelector('#product-count');
        if (productCount) {
            productCount.textContent = `${totalProducts} products found`;
        }
        
        // Add list view styles and pagination styles if not already added
        if (!document.getElementById('list-view-styles')) {
            const listViewStyles = document.createElement('style');
            listViewStyles.id = 'list-view-styles';
            listViewStyles.textContent = `
                .list-view .bg-white {
                    display: flex;
                    flex-direction: row;
                    align-items: center;
                    padding: 1rem;
                }
                .list-view .bg-white .relative {
                    width: 200px;
                    flex-shrink: 0;
                    margin-right: 1rem;
                }
                .list-view .bg-white .p-4 {
                    flex: 1;
                    padding: 0;
                }
                .list-view .bg-white img {
                    height: 120px;
                    width: 100%;
                    object-fit: cover;
                }
                @media (max-width: 768px) {
                    .list-view .bg-white {
                        flex-direction: column;
                    }
                    .list-view .bg-white .relative {
                        width: 100%;
                        margin-right: 0;
                        margin-bottom: 1rem;
                    }
                }
                
                /* Pagination Styles */
                .pagination-btn {
                    padding: 0.5rem 1rem;
                    margin: 0 0.25rem;
                    border: 1px solid #e5e7eb;
                    background: white;
                    color: #374151;
                    border-radius: 0.5rem;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    font-weight: 500;
                    min-width: 2.5rem;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                }
                .pagination-btn:hover:not(.disabled) {
                    background: #f3f4f6;
                    border-color: #d1d5db;
                    transform: translateY(-1px);
                }
                .pagination-btn.active {
                    background: #10b981;
                    color: white;
                    border-color: #10b981;
                }
                .pagination-btn.disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                    background: #f9fafb;
                }
                .pagination-ellipsis {
                    padding: 0.5rem;
                    color: #6b7280;
                    font-weight: 500;
                }
            `;
            document.head.appendChild(listViewStyles);
        }
    }
    
    // Render pagination controls
    function renderPagination(totalPages) {
        if (!paginationContainer) return;
        
        // Clear existing pagination
        paginationContainer.innerHTML = '';
        
        // Don't show pagination if there's only one page
        if (totalPages <= 1) return;
        
        // Previous button
        const prevBtn = document.createElement('button');
        prevBtn.className = 'pagination-btn' + (currentPage === 1 ? ' disabled' : '');
        prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
        prevBtn.disabled = currentPage === 1;
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderProducts();
                // Scroll to top of products section
                document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
            }
        });
        paginationContainer.appendChild(prevBtn);
        
        // Page buttons (show max 5 pages with ellipsis)
        const maxPagesToShow = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
        let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);
        
        // Adjust start page if we're near the end
        if (endPage - startPage + 1 < maxPagesToShow) {
            startPage = Math.max(1, endPage - maxPagesToShow + 1);
        }
        
        // First page button if not starting from page 1
        if (startPage > 1) {
            const firstPageBtn = document.createElement('button');
            firstPageBtn.className = 'pagination-btn';
            firstPageBtn.textContent = '1';
            firstPageBtn.addEventListener('click', () => {
                currentPage = 1;
                renderProducts();
                document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
            });
            paginationContainer.appendChild(firstPageBtn);
            
            // Add ellipsis if there's a gap
            if (startPage > 2) {
                const ellipsis = document.createElement('span');
                ellipsis.className = 'pagination-ellipsis';
                ellipsis.textContent = '...';
                paginationContainer.appendChild(ellipsis);
            }
        }
        
        // Page number buttons
        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.className = 'pagination-btn' + (i === currentPage ? ' active' : '');
            pageBtn.textContent = i;
            pageBtn.addEventListener('click', () => {
                currentPage = i;
                renderProducts();
                document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
            });
            paginationContainer.appendChild(pageBtn);
        }
        
        // Last page button if not ending at last page
        if (endPage < totalPages) {
            // Add ellipsis if there's a gap
            if (endPage < totalPages - 1) {
                const ellipsis = document.createElement('span');
                ellipsis.className = 'pagination-ellipsis';
                ellipsis.textContent = '...';
                paginationContainer.appendChild(ellipsis);
            }
            
            const lastPageBtn = document.createElement('button');
            lastPageBtn.className = 'pagination-btn';
            lastPageBtn.textContent = totalPages;
            lastPageBtn.addEventListener('click', () => {
                currentPage = totalPages;
                renderProducts();
                document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
            });
            paginationContainer.appendChild(lastPageBtn);
        }
        
        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.className = 'pagination-btn' + (currentPage === totalPages ? ' disabled' : '');
        nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.addEventListener('click', () => {
            if (currentPage < totalPages) {
                currentPage++;
                renderProducts();
                document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
            }
        });
        paginationContainer.appendChild(nextBtn);
    }
});
