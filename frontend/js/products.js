// Service de gestion des produits
const Products = {
    allProducts: [],
    displayedProducts: [],
    categories: [],
    tailles: [],

    // Initialiser
    async init() {
        await this.loadCategories();
        await this.loadTailles();
        await this.loadProducts();
        this.attachEvents();
    },

    // Charger toutes les catégories
    async loadCategories() {
        try {
            this.categories = await API.getCategories();
            this.renderCategoryFilter();
        } catch (error) {
            console.error('Error loading categories:', error);
            UI.showToast('Erreur lors du chargement des catégories', 'error');
        }
    },

    // Charger toutes les tailles
    async loadTailles() {
        try {
            this.tailles = await API.getTailles();
        } catch (error) {
            console.error('Error loading tailles:', error);
        }
    },

    // Charger tous les produits
    async loadProducts() {
        try {
            this.allProducts = await API.getProduitsDisponibles();
            this.displayedProducts = [...this.allProducts];
            this.renderProducts();
            this.renderFeaturedProducts();
        } catch (error) {
            console.error('Error loading products:', error);
            UI.showToast('Erreur lors du chargement des produits', 'error');
        }
    },

    // Afficher les produits
    renderProducts(containerId = 'productsGrid') {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (this.displayedProducts.length === 0) {
            container.innerHTML = '<p class="text-center">Aucun produit trouvé</p>';
            return;
        }

        container.innerHTML = this.displayedProducts.map(produit => this.createProductCard(produit)).join('');
        this.attachProductEvents();
    },

    // Afficher les produits populaires sur la page d'accueil
    renderFeaturedProducts() {
        const container = document.getElementById('featuredProducts');
        if (!container) return;

        // Prendre les 6 premiers produits
        const featured = this.allProducts.slice(0, 6);

        if (featured.length === 0) {
            container.innerHTML = '<p class="text-center">Aucun produit disponible</p>';
            return;
        }

        container.innerHTML = featured.map(produit => this.createProductCard(produit)).join('');
        this.attachProductEvents();
    },

    // Créer une carte produit
    createProductCard(produit) {
        // Calculer le stock total
        const stockTotal = produit.produitTailles?.reduce((sum, pt) => sum + pt.stock, 0) || 0;
        const stockStatus = Utils.getStockStatus(stockTotal);

        return `
            <div class="card product-card" data-produit-id="${produit.id}">
                <img src="${Utils.getImageUrl(produit.imageUrl)}"
                     alt="${produit.nom}"
                     class="card-img">
                <div class="card-body">
                    <h3 class="card-title">${produit.nom}</h3>
                    <p class="card-text">${Utils.truncate(produit.description || '', 80)}</p>
                    <div class="product-stock ${stockStatus.class}">
                        <i class="fas fa-box"></i> ${stockStatus.text}
                    </div>
                    <div class="card-price">${Utils.formatPrice(produit.prix)}</div>
                </div>
                <div class="card-footer">
                    <button class="btn btn-primary btn-sm view-product"
                            data-produit-id="${produit.id}">
                        <i class="fas fa-eye"></i> Détails
                    </button>
                    ${stockTotal > 0 ? `
                        <button class="btn btn-secondary btn-sm quick-add"
                                data-produit-id="${produit.id}">
                            <i class="fas fa-shopping-cart"></i> Ajouter
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    },

    // Afficher les détails d'un produit
    async showProductDetails(produitId) {
        try {
            const produit = await API.getProduit(produitId);

            const modalBody = document.getElementById('productModalBody');
            const modalTitle = document.getElementById('productModalTitle');

            modalTitle.textContent = produit.nom;

            // Afficher les détails du produit
            modalBody.innerHTML = `
                <div class="product-details">
                    <div class="product-image">
                        <img src="${Utils.getImageUrl(produit.imageUrl)}"
                             alt="${produit.nom}">
                    </div>
                    <div class="product-info">
                        <p class="product-description">${produit.description || 'Aucune description disponible'}</p>
                        <div class="product-price">${Utils.formatPrice(produit.prix)}</div>

                        <div class="product-category">
                            <strong>Catégorie:</strong> ${produit.categorie?.nom || 'Non spécifiée'}
                        </div>

                        <div class="product-sizes">
                            <h4>Sélectionnez une taille:</h4>
                            <div class="size-selector" id="sizeSelector">
                                ${produit.produitTailles?.map(pt => `
                                    <button class="size-btn ${pt.stock === 0 ? 'disabled' : ''}"
                                            data-taille-id="${pt.taille.id}"
                                            data-taille-nom="${pt.taille.nom}"
                                            data-stock="${pt.stock}"
                                            ${pt.stock === 0 ? 'disabled' : ''}>
                                        ${pt.taille.nom}
                                        ${pt.stock === 0 ? '<br><small>(Rupture)</small>' : `<br><small>(${pt.stock} dispo)</small>`}
                                    </button>
                                `).join('') || '<p>Aucune taille disponible</p>'}
                            </div>
                        </div>

                        <div class="product-quantity" style="display: none;">
                            <label>Quantité:</label>
                            <div class="quantity-input">
                                <button class="quantity-btn" id="decreaseQty">
                                    <i class="fas fa-minus"></i>
                                </button>
                                <input type="number" id="productQuantity" value="1" min="1" max="1">
                                <button class="quantity-btn" id="increaseQty">
                                    <i class="fas fa-plus"></i>
                                </button>
                            </div>
                        </div>

                        <button class="btn btn-primary btn-block" id="addToCartBtn" style="display: none;">
                            <i class="fas fa-shopping-cart"></i> Ajouter au panier
                        </button>
                    </div>
                </div>
            `;

            // Attacher les événements
            this.attachProductModalEvents(produit);

            UI.openModal('productModal');
        } catch (error) {
            console.error('Error showing product details:', error);
            UI.showToast('Erreur lors du chargement des détails', 'error');
        }
    },

    // Attacher les événements de la modal produit
    attachProductModalEvents(produit) {
        let selectedTaille = null;
        let selectedStock = 0;

        // Sélection de taille
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                // Retirer la sélection précédente
                document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));

                // Ajouter la sélection
                btn.classList.add('selected');

                selectedTaille = {
                    id: parseInt(btn.dataset.tailleId),
                    nom: btn.dataset.tailleNom
                };
                selectedStock = parseInt(btn.dataset.stock);

                // Afficher les contrôles de quantité et le bouton
                document.querySelector('.product-quantity').style.display = 'block';
                document.getElementById('addToCartBtn').style.display = 'block';

                // Mettre à jour la quantité max
                const qtyInput = document.getElementById('productQuantity');
                qtyInput.max = selectedStock;
                qtyInput.value = 1;
            });
        });

        // Gestion de la quantité
        const qtyInput = document.getElementById('productQuantity');
        const decreaseBtn = document.getElementById('decreaseQty');
        const increaseBtn = document.getElementById('increaseQty');

        decreaseBtn?.addEventListener('click', () => {
            const value = parseInt(qtyInput.value);
            if (value > 1) {
                qtyInput.value = value - 1;
            }
        });

        increaseBtn?.addEventListener('click', () => {
            const value = parseInt(qtyInput.value);
            if (value < selectedStock) {
                qtyInput.value = value + 1;
            }
        });

        // Ajouter au panier
        document.getElementById('addToCartBtn')?.addEventListener('click', () => {
            if (!selectedTaille) {
                UI.showToast('Veuillez sélectionner une taille', 'warning');
                return;
            }

            const quantite = parseInt(qtyInput.value);
            Cart.addItem(produit, selectedTaille, quantite);
            UI.closeModal('productModal');
        });
    },

    // Ajout rapide au panier (première taille disponible)
    async quickAdd(produitId) {
        try {
            const produit = await API.getProduit(produitId);

            // Trouver la première taille en stock
            const premiereTaille = produit.produitTailles?.find(pt => pt.stock > 0);

            if (!premiereTaille) {
                UI.showToast('Produit en rupture de stock', 'warning');
                return;
            }

            Cart.addItem(produit, premiereTaille.taille, 1);
        } catch (error) {
            console.error('Error quick adding:', error);
            UI.showToast('Erreur lors de l\'ajout au panier', 'error');
        }
    },

    // Afficher le filtre de catégories
    renderCategoryFilter() {
        const categoryFilter = document.getElementById('categoryFilter');
        if (!categoryFilter) return;

        categoryFilter.innerHTML = `
            <option value="">Toutes les catégories</option>
            ${this.categories.map(cat => `
                <option value="${cat.id}">${cat.nom}</option>
            `).join('')}
        `;
    },

    // Filtrer par catégorie
    filterByCategory(categorieId) {
        if (!categorieId || categorieId === '') {
            this.displayedProducts = [...this.allProducts];
        } else {
            this.displayedProducts = this.allProducts.filter(
                p => p.categorie && p.categorie.id === parseInt(categorieId)
            );
        }
        this.renderProducts();
    },

    // Rechercher des produits
    async search(query) {
        if (!query || query.trim() === '') {
            this.displayedProducts = [...this.allProducts];
            this.renderProducts();
            return;
        }

        try {
            this.displayedProducts = await API.searchProduits(query);
            this.renderProducts();
        } catch (error) {
            console.error('Error searching products:', error);
        }
    },

    // Afficher les catégories
    renderCategories() {
        const container = document.getElementById('categoriesGrid');
        if (!container) return;

        if (this.categories.length === 0) {
            container.innerHTML = '<p class="text-center">Aucune catégorie disponible</p>';
            return;
        }

        container.innerHTML = this.categories.map(categorie => `
            <div class="card category-card" data-categorie-id="${categorie.id}">
                <h3>${categorie.nom}</h3>
                <p>${categorie.description || ''}</p>
            </div>
        `).join('');

        // Attacher les événements
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', () => {
                const categorieId = card.dataset.categorieId;
                this.filterByCategory(categorieId);
                window.location.hash = '#products';
                setTimeout(() => {
                    const sel = document.getElementById('categoryFilter');
                    if (sel) sel.value = categorieId;
                }, 50);
            });
        });
    },

    // Attacher les événements
    attachEvents() {
        // Filtre de catégorie
        document.getElementById('categoryFilter')?.addEventListener('change', (e) => {
            this.filterByCategory(e.target.value);
        });

        // Recherche
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            const debouncedSearch = Utils.debounce((query) => {
                this.search(query);
            }, CONFIG.DEBOUNCE_DELAY);

            searchInput.addEventListener('input', (e) => {
                debouncedSearch(e.target.value);
            });
        }
    },

    // Attacher les événements aux cartes produit
    attachProductEvents() {
        // Boutons de vue détaillée
        document.querySelectorAll('.view-product').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const produitId = parseInt(btn.dataset.produitId);
                this.showProductDetails(produitId);
            });
        });

        // Boutons d'ajout rapide
        document.querySelectorAll('.quick-add').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const produitId = parseInt(btn.dataset.produitId);
                this.quickAdd(produitId);
            });
        });
    }
};

// Export
window.Products = Products;
