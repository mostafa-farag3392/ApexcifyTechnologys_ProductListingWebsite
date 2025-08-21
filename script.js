        // Enhanced product data
        const products = [
            {
                id: 1,
                title: "Premium Wireless Headphones",
                owner: "TechStore Pro",
                price: 299.99,
                category: "Electronics",
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
                description: "Experience crystal-clear audio with active noise cancellation, 30-hour battery life, and premium comfort design. Perfect for music enthusiasts and professionals.",
                rating: 4.8,
                reviews: 1247
            },
            {
                id: 2,
                title: "Designer Cotton T-Shirt",
                owner: "Fashion Forward",
                price: 45.00,
                category: "Clothing",
                image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
                description: "Sustainable organic cotton t-shirt with modern fit and eco-friendly dyes. Comfortable, stylish, and environmentally conscious choice.",
                rating: 4.5,
                reviews: 892
            },
            {
                id: 3,
                title: "Smart Home Assistant",
                owner: "HomeAutomation Inc",
                price: 199.99,
                category: "Electronics",
                image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=400&h=300&fit=crop",
                description: "Voice-controlled AI assistant with smart home integration, music streaming, and intelligent scheduling. Your personal digital companion.",
                rating: 4.6,
                reviews: 2156
            },
            {
                id: 4,
                title: "Luxury Leather Sofa",
                owner: "Comfort Living",
                price: 1299.99,
                category: "Home",
                image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
                description: "Handcrafted Italian leather sofa with ergonomic design and premium comfort. A statement piece that combines luxury with functionality.",
                rating: 4.9,
                reviews: 543
            },
            {
                id: 5,
                title: "Professional Tennis Racket",
                owner: "SportsPro Equipment",
                price: 159.99,
                category: "Sports",
                image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop",
                description: "Tournament-grade carbon fiber racket with optimal weight distribution and vibration dampening. Preferred by professionals worldwide.",
                rating: 4.7,
                reviews: 687
            },
            {
                id: 6,
                title: "Classic Literature Collection",
                owner: "BookWorld Store",
                price: 89.99,
                category: "Books",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
                description: "Beautifully bound collection of timeless classics. Premium paper, elegant typography, and durable binding for generations to enjoy.",
                rating: 4.8,
                reviews: 1324
            },
            {
                id: 7,
                title: "Vintage Denim Jacket",
                owner: "Retro Fashion Co",
                price: 79.99,
                category: "Clothing",
                image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400&h=300&fit=crop",
                description: "Authentic vintage-inspired denim with premium wash and classic fit. Timeless style that never goes out of fashion.",
                rating: 4.4,
                reviews: 756
            },
            {
                id: 8,
                title: "Gaming Mechanical Keyboard",
                owner: "GameTech Solutions",
                price: 149.99,
                category: "Electronics",
                image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop",
                description: "RGB mechanical keyboard with customizable switches, programmable keys, and lightning-fast response. Built for competitive gaming.",
                rating: 4.7,
                reviews: 2089
            }
        ];

        // Application state
        let currentProductIndex = 0;
        let filteredProducts = [...products];
        let currentView = 'single';
        let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        let showingFavorites = false;

        // Initialize
        function init() {
            updateDisplay();
            updateFavoriteCount();
        }

        // Main display update function
        function updateDisplay() {
            if (currentView === 'single') {
                updateSingleView();
                updateNavigation();
            } else {
                updateGridView();
            }
            updateCounter();
        }

        // Single product view
        function updateSingleView() {
            const singleView = document.getElementById('singleView');
            
            if (filteredProducts.length === 0) {
                singleView.innerHTML = `
                    <div class="no-products">
                        <h2>🔍 No products found</h2>
                        <p>Try adjusting your filters or search criteria</p>
                        <button class="btn" onclick="resetFilters()" style="margin-top: 20px;">Reset Filters</button>
                    </div>
                `;
                return;
            }

            const product = filteredProducts[currentProductIndex];
            const isFavorited = favorites.includes(product.id);
            
            singleView.innerHTML = `
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.title}" class="product-image">
                    <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" onclick="toggleFavorite(${product.id})">
                        ${isFavorited ? '❤️' : '🤍'}
                    </button>
                </div>
                <div class="product-details">
                    <div class="product-category">${product.category}</div>
                    <h2 class="product-title">${product.title}</h2>
                    <p class="product-owner">👤 ${product.owner}</p>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <p class="product-description">${product.description}</p>
                    <div style="color: #00f5ff; margin: 10px 0;">
                        ⭐ ${product.rating}/5 (${product.reviews} reviews)
                    </div>
                    <div class="quick-actions">
                        <button class="action-btn" onclick="addToCart(${product.id})">
                            🛒 Add to Cart
                        </button>
                        <button class="action-btn" onclick="shareProduct(${product.id})">
                            📤 Share
                        </button>
                    </div>
                </div>
            `;
        }

        // Grid view
        function updateGridView() {
            const gridView = document.getElementById('gridView');
            
            if (filteredProducts.length === 0) {
                gridView.innerHTML = `
                    <div class="no-products" style="grid-column: 1/-1;">
                        <h2>🔍 No products found</h2>
                        <p>Try adjusting your filters or search criteria</p>
                        <button class="btn" onclick="resetFilters()" style="margin-top: 20px;">Reset Filters</button>
                    </div>
                `;
                return;
            }

            gridView.innerHTML = filteredProducts.map(product => {
                const isFavorited = favorites.includes(product.id);
                return `
                    <div class="product-card" onclick="selectProduct(${product.id})" style="animation-delay: ${Math.random() * 0.5}s">
                        <div style="position: relative;">
                            <img src="${product.image}" alt="${product.title}" class="card-image">
                            <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" onclick="event.stopPropagation(); toggleFavorite(${product.id})">
                                ${isFavorited ? '❤️' : '🤍'}
                            </button>
                        </div>
                        <div class="product-category" style="margin-bottom: 10px; font-size: 0.7rem;">${product.category}</div>
                        <h3 class="card-title">${product.title}</h3>
                        <p class="card-owner">👤 ${product.owner}</p>
                        <div class="card-price">$${product.price.toFixed(2)}</div>
                        <div style="color: #00f5ff; margin-top: 8px; font-size: 0.9rem;">
                            ⭐ ${product.rating}/5
                        </div>
                    </div>
                `;
            }).join('');
        }

        // View switching
        function switchView(view) {
            currentView = view;
            
            document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            
            const singleView = document.getElementById('singleView');
            const gridView = document.getElementById('gridView');
            const navigation = document.querySelector('.navigation');
            
            if (view === 'single') {
                singleView.style.display = 'flex';
                gridView.style.display = 'none';
                navigation.style.display = 'flex';
            } else {
                singleView.style.display = 'none';
                gridView.style.display = 'grid';
                navigation.style.display = 'none';
            }
            
            updateDisplay();
        }

        // Navigation functions
        function nextProduct() {
            if (currentProductIndex < filteredProducts.length - 1) {
                currentProductIndex++;
                updateDisplay();
            }
        }

        function previousProduct() {
            if (currentProductIndex > 0) {
                currentProductIndex--;
                updateDisplay();
            }
        }

        function updateNavigation() {
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            
            prevBtn.disabled = currentProductIndex === 0;
            nextBtn.disabled = currentProductIndex === filteredProducts.length - 1;
        }

        function updateCounter() {
            document.getElementById('currentIndex').textContent = filteredProducts.length > 0 ? currentProductIndex + 1 : 0;
            document.getElementById('totalProducts').textContent = filteredProducts.length;
        }

        // Filter functions
        function applyFilters() {
            const categoryFilter = document.getElementById('categoryFilter').value;
            const priceFilter = parseFloat(document.getElementById('priceFilter').value);
            const searchFilter = document.getElementById('searchFilter').value.toLowerCase();

            let productsToFilter = showingFavorites ? 
                products.filter(p => favorites.includes(p.id)) : products;

            filteredProducts = productsToFilter.filter(product => {
                const matchesCategory = !categoryFilter || product.category === categoryFilter;
                const matchesPrice = !priceFilter || product.price <= priceFilter;
                const matchesSearch = !searchFilter || 
                    product.title.toLowerCase().includes(searchFilter) ||
                    product.owner.toLowerCase().includes(searchFilter) ||
                    product.description.toLowerCase().includes(searchFilter);

                return matchesCategory && matchesPrice && matchesSearch;
            });

            currentProductIndex = 0;
            updateDisplay();
        }

        function resetFilters() {
            document.getElementById('categoryFilter').value = '';
            document.getElementById('priceFilter').value = '';
            document.getElementById('searchFilter').value = '';
            
            showingFavorites = false;
            document.getElementById('favoritesBtn').style.background = 'linear-gradient(45deg, #ff6b6b, #4ecdc4)';
            
            filteredProducts = [...products];
            currentProductIndex = 0;
            updateDisplay();
        }

        // Favorites system
        function toggleFavorite(productId) {
            const index = favorites.indexOf(productId);
            if (index > -1) {
                favorites.splice(index, 1);
            } else {
                favorites.push(productId);
            }
            
            localStorage.setItem('favorites', JSON.stringify(favorites));
            updateFavoriteCount();
            updateDisplay();
        }

        function updateFavoriteCount() {
            document.getElementById('favCount').textContent = favorites.length;
        }

        function toggleFavoritesView() {
            showingFavorites = !showingFavorites;
            const btn = document.getElementById('favoritesBtn');
            
            if (showingFavorites) {
                btn.style.background = 'linear-gradient(45deg, #ff1493, #ff69b4)';
                filteredProducts = products.filter(p => favorites.includes(p.id));
            } else {
                btn.style.background = 'linear-gradient(45deg, #ff6b6b, #4ecdc4)';
                filteredProducts = [...products];
            }
            
            currentProductIndex = 0;
            updateDisplay();
        }

        // Grid view product selection
        function selectProduct(productId) {
            const productIndex = filteredProducts.findIndex(p => p.id === productId);
            if (productIndex !== -1) {
                currentProductIndex = productIndex;
                switchView('single');
                // Update view button
                document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
                document.querySelector('.view-btn[onclick="switchView(\'single\')"]').classList.add('active');
            }
        }

        // Additional features
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            
            // Simulate adding to cart with animation
            const btn = event.target;
            const originalText = btn.innerHTML;
            btn.innerHTML = '<div class="loading"></div> Adding...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerHTML = '✅ Added to Cart!';
                btn.style.background = 'linear-gradient(45deg, #27ae60, #2ecc71)';
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = 'linear-gradient(45deg, #8b5cf6, #a855f7)';
                    btn.disabled = false;
                }, 2000);
            }, 1000);
            
            // Show notification
            showNotification(`${product.title} added to cart!`, 'success');
        }

        function shareProduct(productId) {
            const product = products.find(p => p.id === productId);
            
            if (navigator.share) {
                navigator.share({
                    title: product.title,
                    text: `Check out this amazing product: ${product.title} by ${product.owner}`,
                    url: window.location.href
                });
            } else {
                // Fallback: copy to clipboard
                const shareText = `Check out: ${product.title} by ${product.owner} - ${product.price}`;
                navigator.clipboard.writeText(shareText).then(() => {
                    showNotification('Product link copied to clipboard!', 'info');
                });
            }
        }

        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: ${type === 'success' ? 'linear-gradient(45deg, #27ae60, #2ecc71)' : 
                           type === 'error' ? 'linear-gradient(45deg, #e74c3c, #c0392b)' : 
                           'linear-gradient(45deg, #3498db, #2980b9)'};
                color: white;
                padding: 15px 25px;
                border-radius: 10px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.3);
                z-index: 1000;
                animation: slideInRight 0.5s ease;
                backdrop-filter: blur(10px);
                font-weight: 600;
            `;
            notification.textContent = message;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideInRight 0.5s ease reverse';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 500);
            }, 3000);
        }

        // Keyboard shortcuts
        document.addEventListener('keydown', function(e) {
            if (currentView === 'single') {
                if (e.key === 'ArrowRight' || e.key === 'Space') {
                    e.preventDefault();
                    nextProduct();
                }
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    previousProduct();
                }
                if (e.key === 'f' || e.key === 'F') {
                    e.preventDefault();
                    if (filteredProducts.length > 0) {
                        toggleFavorite(filteredProducts[currentProductIndex].id);
                    }
                }
            }
            if (e.key === 'g' || e.key === 'G') {
                e.preventDefault();
                switchView(currentView === 'single' ? 'grid' : 'single');
                // Update view button
                document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
                document.querySelector(`.view-btn[onclick="switchView('${currentView}')"]`).classList.add('active');
            }
            if (e.key === 'r' || e.key === 'R') {
                e.preventDefault();
                resetFilters();
            }
        });

        // Event listeners for filters
        document.getElementById('categoryFilter').addEventListener('change', applyFilters);
        document.getElementById('priceFilter').addEventListener('input', applyFilters);
        document.getElementById('searchFilter').addEventListener('input', applyFilters);

        // Auto-rotation feature (optional)
        let autoRotate = false;
        let autoRotateInterval;

        function toggleAutoRotate() {
            autoRotate = !autoRotate;
            
            if (autoRotate && currentView === 'single' && filteredProducts.length > 1) {
                autoRotateInterval = setInterval(() => {
                    if (currentProductIndex < filteredProducts.length - 1) {
                        nextProduct();
                    } else {
                        currentProductIndex = 0;
                        updateDisplay();
                    }
                }, 4000);
                showNotification('Auto-rotation enabled! Press any key to disable.', 'info');
            } else {
                clearInterval(autoRotateInterval);
                if (!autoRotate) {
                    showNotification('Auto-rotation disabled', 'info');
                }
            }
        }

        // Disable auto-rotate on any interaction
        document.addEventListener('click', () => {
            if (autoRotate) {
                autoRotate = false;
                clearInterval(autoRotateInterval);
            }
        });

        // Initialize everything
        init();

        // Welcome message
        setTimeout(() => {
            showNotification('Welcome to ModernShop! Use arrow keys to navigate, F to favorite, G to switch views, R to reset filters.', 'info');
        }, 1000);