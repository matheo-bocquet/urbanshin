// Service de gestion du panier
const Cart = {
    items: [],

    // Initialiser le panier
    init() {
        this.items = Storage.getCart();
        this.render();
        this.attachEvents();
    },

    // Ajouter un produit au panier
    addItem(produit, taille, quantite = 1) {
        // Vérifier si le produit avec cette taille existe déjà
        const existingItem = this.items.find(
            item => item.produit.id === produit.id && item.taille.id === taille.id
        );

        if (existingItem) {
            existingItem.quantite += quantite;
        } else {
            this.items.push({
                produit,
                taille,
                quantite,
                prixUnitaire: produit.prix
            });
        }

        this.save();
        this.render();
        UI.showToast(`${produit.nom} ajouté au panier`, 'success');
    },

    // Retirer un produit du panier
    removeItem(produitId, tailleId) {
        this.items = this.items.filter(
            item => !(item.produit.id === produitId && item.taille.id === tailleId)
        );

        this.save();
        this.render();
        UI.showToast('Produit retiré du panier', 'info');
    },

    // Mettre à jour la quantité d'un produit
    updateQuantity(produitId, tailleId, quantite) {
        const item = this.items.find(
            item => item.produit.id === produitId && item.taille.id === tailleId
        );

        if (item) {
            if (quantite <= 0) {
                this.removeItem(produitId, tailleId);
            } else {
                item.quantite = quantite;
                this.save();
                this.render();
            }
        }
    },

    // Vider le panier
    clear() {
        this.items = [];
        this.save();
        this.render();
    },

    // Calculer le total
    getTotal() {
        return this.items.reduce((total, item) => {
            return total + (item.prixUnitaire * item.quantite);
        }, 0);
    },

    // Obtenir le nombre total d'articles
    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantite, 0);
    },

    // Sauvegarder dans le localStorage
    save() {
        Storage.setCart(this.items);
    },

    // Afficher le panier
    render() {
        const cartItems = document.getElementById('cartItems');
        const cartBadge = document.getElementById('cartBadge');
        const cartTotal = document.getElementById('cartTotal');
        const checkoutBtn = document.getElementById('checkoutBtn');

        // Mettre à jour le badge
        const itemCount = this.getItemCount();
        cartBadge.textContent = itemCount;

        // Mettre à jour le total
        const total = this.getTotal();
        cartTotal.textContent = Utils.formatPrice(total);

        // Si le panier est vide
        if (this.items.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Votre panier est vide</p>';
            checkoutBtn.disabled = true;
            return;
        }

        checkoutBtn.disabled = false;

        // Afficher les articles
        cartItems.innerHTML = this.items.map(item => `
            <div class="cart-item">
                <img src="${Utils.getImageUrl(item.produit.imageUrl)}"
                     alt="${item.produit.nom}"
                     class="cart-item-img">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.produit.nom}</div>
                    <div class="cart-item-size">Taille: ${item.taille.nom}</div>
                    <div class="cart-item-price">${Utils.formatPrice(item.prixUnitaire)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn"
                                data-action="decrease"
                                data-produit-id="${item.produit.id}"
                                data-taille-id="${item.taille.id}">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span>${item.quantite}</span>
                        <button class="quantity-btn"
                                data-action="increase"
                                data-produit-id="${item.produit.id}"
                                data-taille-id="${item.taille.id}">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                <button class="cart-item-remove"
                        data-produit-id="${item.produit.id}"
                        data-taille-id="${item.taille.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');

        // Attacher les événements
        this.attachItemEvents();
    },

    // Attacher les événements aux boutons du panier
    attachItemEvents() {
        // Boutons de quantité
        document.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const action = btn.dataset.action;
                const produitId = parseInt(btn.dataset.produitId);
                const tailleId = parseInt(btn.dataset.tailleId);

                const item = this.items.find(
                    item => item.produit.id === produitId && item.taille.id === tailleId
                );

                if (item) {
                    if (action === 'increase') {
                        this.updateQuantity(produitId, tailleId, item.quantite + 1);
                    } else if (action === 'decrease') {
                        this.updateQuantity(produitId, tailleId, item.quantite - 1);
                    }
                }
            });
        });

        // Boutons de suppression
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const produitId = parseInt(btn.dataset.produitId);
                const tailleId = parseInt(btn.dataset.tailleId);
                this.removeItem(produitId, tailleId);
            });
        });
    },

    // Attacher les événements généraux
    attachEvents() {
        // Bouton d'ouverture du panier
        document.getElementById('cartBtn')?.addEventListener('click', () => {
            this.openCart();
        });

        // Bouton de fermeture du panier
        document.getElementById('closeCart')?.addEventListener('click', () => {
            this.closeCart();
        });

        // Bouton de commande
        document.getElementById('checkoutBtn')?.addEventListener('click', async () => {
            await this.checkout();
        });
    },

    // Ouvrir le panier
    openCart() {
        const cartSidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('overlay');

        cartSidebar.classList.add('active');
        overlay.classList.add('active');

        // Fermer au clic sur l'overlay
        overlay.addEventListener('click', () => this.closeCart(), { once: true });
    },

    // Fermer le panier
    closeCart() {
        const cartSidebar = document.getElementById('cartSidebar');
        const overlay = document.getElementById('overlay');

        cartSidebar.classList.remove('active');
        overlay.classList.remove('active');
    },

    // Passer commande
    async checkout() {
        if (!Auth.isAuthenticated()) {
            UI.showToast('Veuillez vous connecter pour passer commande', 'warning');
            UI.openModal('loginModal');
            return;
        }

        if (this.items.length === 0) {
            UI.showToast('Votre panier est vide', 'warning');
            return;
        }

        try {
            const user = Auth.getCurrentUser();
            const total = parseFloat(this.getTotal().toFixed(2));

            const commande = {
                utilisateur: { id: user.id },
                total: total,
                commandeProduits: this.items.map(item => ({
                    produit: { id: item.produit.id },
                    taille: { id: item.taille.id },
                    quantite: item.quantite,
                    prixUnitaire: item.prixUnitaire
                }))
            };

            // Créer la commande
            const newCommande = await API.createCommande(commande);

            // Vider le panier
            this.clear();
            this.closeCart();

            UI.showToast('Commande passée avec succès !', 'success');

            // Rediriger vers la page des commandes
            window.location.hash = '#orders';
        } catch (error) {
            console.error('Checkout error:', error);
            UI.showToast('Erreur lors de la commande: ' + error.message, 'error');
        }
    }
};

// Cart est initialisé par App.init() dans app.js

// Export
window.Cart = Cart;
