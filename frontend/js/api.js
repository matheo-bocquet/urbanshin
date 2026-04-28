// API Service pour gérer toutes les requêtes HTTP
const API = {
    // Méthode générique pour faire des requêtes
    async request(endpoint, options = {}) {
        const url = `${CONFIG.API_BASE_URL}${endpoint}`;

        // Récupérer les credentials d'authentification depuis le localStorage
        const auth = Storage.getAuth();

        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json'
            }
        };

        // Ajouter l'authentification Basic si disponible
        if (auth && auth.email && auth.password) {
            const credentials = btoa(`${auth.email}:${auth.password}`);
            defaultOptions.headers['Authorization'] = `Basic ${credentials}`;
        }

        const config = {
            ...defaultOptions,
            ...options,
            headers: {
                ...defaultOptions.headers,
                ...options.headers
            }
        };

        try {
            const response = await fetch(url, config);

            // Si la réponse est 401, déconnecter uniquement si l'utilisateur était connecté
            if (response.status === 401) {
                if (Auth.isAuthenticated()) {
                    Auth.logoutSilent();
                    UI.showToast('Session expirée. Veuillez vous reconnecter.', 'error');
                }
                throw new Error('Unauthorized');
            }

            // Si la réponse n'est pas OK, lancer une erreur
            if (!response.ok) {
                const error = await response.text();
                throw new Error(error || 'Erreur lors de la requête');
            }

            // Si pas de contenu, retourner null
            if (response.status === 204) {
                return null;
            }

            return await response.json();
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },

    // ==================== PRODUITS ====================
    async getProduits() {
        return this.request('/produits');
    },

    async getProduitsDisponibles() {
        return this.request('/produits/disponibles');
    },

    async getProduit(id) {
        return this.request(`/produits/${id}`);
    },

    async searchProduits(nom) {
        return this.request(`/produits/search?nom=${encodeURIComponent(nom)}`);
    },

    async getProduitsByCategorie(categorieId) {
        return this.request(`/produits/categorie/${categorieId}`);
    },

    async createProduit(produit) {
        return this.request('/produits', {
            method: 'POST',
            body: JSON.stringify(produit)
        });
    },

    async updateProduit(id, produit) {
        return this.request(`/produits/${id}`, {
            method: 'PUT',
            body: JSON.stringify(produit)
        });
    },

    async deleteProduit(id) {
        return this.request(`/produits/${id}`, {
            method: 'DELETE'
        });
    },

    // ==================== CATÉGORIES ====================
    async getCategories() {
        return this.request('/categories');
    },

    async getCategorie(id) {
        return this.request(`/categories/${id}`);
    },

    async createCategorie(categorie) {
        return this.request('/categories', {
            method: 'POST',
            body: JSON.stringify(categorie)
        });
    },

    async updateCategorie(id, categorie) {
        return this.request(`/categories/${id}`, {
            method: 'PUT',
            body: JSON.stringify(categorie)
        });
    },

    async deleteCategorie(id) {
        return this.request(`/categories/${id}`, {
            method: 'DELETE'
        });
    },

    // ==================== TAILLES ====================
    async getTailles() {
        return this.request('/tailles');
    },

    // ==================== UTILISATEURS ====================
    async register(userData) {
        return this.request('/utilisateurs', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
    },

    async getUtilisateur(id) {
        return this.request(`/utilisateurs/${id}`);
    },

    async updateUtilisateur(id, userData) {
        return this.request(`/utilisateurs/${id}`, {
            method: 'PUT',
            body: JSON.stringify(userData)
        });
    },

    async toggleUtilisateurActif(id) {
        return this.request(`/utilisateurs/${id}/toggle-actif`, {
            method: 'PATCH'
        });
    },

    async getUtilisateurs() {
        return this.request('/utilisateurs');
    },

    async getCurrentUser() {
        return this.request('/utilisateurs/me');
    },

    async changePassword(id, currentPassword, newPassword) {
        return this.request(`/utilisateurs/${id}/password`, {
            method: 'PATCH',
            body: JSON.stringify({ currentPassword, newPassword })
        });
    },

    // ==================== COMMANDES ====================
    async getCommandes() {
        return this.request('/commandes');
    },

    async getCommandesByUtilisateur(utilisateurId) {
        return this.request(`/commandes/utilisateur/${utilisateurId}`);
    },

    async getCommande(id) {
        return this.request(`/commandes/${id}`);
    },

    async createCommande(commande) {
        return this.request('/commandes', {
            method: 'POST',
            body: JSON.stringify(commande)
        });
    },

    async updateCommandeStatut(id, statut) {
        return this.request(`/commandes/${id}/statut?statut=${statut}`, {
            method: 'PATCH'
        });
    },

    // ==================== FOURNISSEURS ====================
    async getFournisseurs() {
        return this.request('/fournisseurs');
    },

    async createFournisseur(fournisseur) {
        return this.request('/fournisseurs', {
            method: 'POST',
            body: JSON.stringify(fournisseur)
        });
    },

    async updateFournisseur(id, fournisseur) {
        return this.request(`/fournisseurs/${id}`, {
            method: 'PUT',
            body: JSON.stringify(fournisseur)
        });
    },

    async deleteFournisseur(id) {
        return this.request(`/fournisseurs/${id}`, {
            method: 'DELETE'
        });
    }
};

// Storage Service pour gérer le localStorage
const Storage = {
    // Auth
    getAuth() {
        const auth = localStorage.getItem(CONFIG.STORAGE_KEYS.AUTH);
        return auth ? JSON.parse(auth) : null;
    },

    setAuth(email, password) {
        localStorage.setItem(CONFIG.STORAGE_KEYS.AUTH, JSON.stringify({ email, password }));
    },

    removeAuth() {
        localStorage.removeItem(CONFIG.STORAGE_KEYS.AUTH);
    },

    // User
    getUser() {
        const user = localStorage.getItem(CONFIG.STORAGE_KEYS.USER);
        return user ? JSON.parse(user) : null;
    },

    setUser(user) {
        localStorage.setItem(CONFIG.STORAGE_KEYS.USER, JSON.stringify(user));
    },

    removeUser() {
        localStorage.removeItem(CONFIG.STORAGE_KEYS.USER);
    },

    // Cart
    getCart() {
        const cart = localStorage.getItem(CONFIG.STORAGE_KEYS.CART);
        return cart ? JSON.parse(cart) : [];
    },

    setCart(cart) {
        localStorage.setItem(CONFIG.STORAGE_KEYS.CART, JSON.stringify(cart));
    },

    clearCart() {
        localStorage.removeItem(CONFIG.STORAGE_KEYS.CART);
    },

    // Clear all
    clearAll() {
        this.removeAuth();
        this.removeUser();
        this.clearCart();
    }
};

// Export
window.API = API;
window.Storage = Storage;
