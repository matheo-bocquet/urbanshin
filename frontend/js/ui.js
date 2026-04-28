// Service de gestion de l'interface utilisateur
const UI = {
    currentPage: 'home',

    // Initialiser l'interface
    init() {
        this.setupNavigation();
        this.setupModals();
        this.setupMobileMenu();
        this.handleHashChange();

        // Écouter les changements de hash
        window.addEventListener('hashchange', () => this.handleHashChange());
    },

    // Configuration de la navigation
    setupNavigation() {
        // Navigation par liens
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.dataset.page;
                this.navigateTo(page);
            });
        });

        // Navigation par boutons data-navigate
        document.addEventListener('click', (e) => {
            const navBtn = e.target.closest('[data-navigate]');
            if (navBtn) {
                e.preventDefault();
                const page = navBtn.dataset.navigate;
                this.navigateTo(page);
            }
        });
    },

    // Gérer les changements de hash
    handleHashChange() {
        const hash = window.location.hash.slice(1) || 'home';
        this.navigateTo(hash, false);
    },

    // Naviguer vers une page
    navigateTo(page, updateHash = true) {
        // Vérifier l'accès à la page
        if (!Auth.checkPageAccess(page)) {
            window.location.hash = '#home';
            return;
        }

        this.currentPage = page;

        // Mettre à jour le hash
        if (updateHash) {
            window.location.hash = `#${page}`;
        }

        // Cacher toutes les pages
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

        // Afficher la page demandée
        const targetPage = document.getElementById(`${page}Page`);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        // Mettre à jour la navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.dataset.page === page);
        });

        // Charger le contenu de la page
        this.loadPageContent(page);

        // Fermer le menu mobile si ouvert
        this.closeMobileMenu();

        // Scroll en haut
        window.scrollTo(0, 0);
    },

    // Charger le contenu d'une page
    async loadPageContent(page) {
        switch (page) {
            case 'home':
                await Products.renderFeaturedProducts();
                break;
            case 'products':
                await Products.renderProducts();
                break;
            case 'categories':
                Products.renderCategories();
                break;
            case 'orders':
                await Orders.loadUserOrders();
                break;
            case 'profile':
                await Profile.load();
                break;
            case 'admin':
                await Admin.init();
                break;
        }
    },

    // Configuration des modales
    setupModals() {
        // Boutons de fermeture
        document.querySelectorAll('[data-close-modal]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const modalId = btn.dataset.closeModal;
                this.closeModal(modalId);
            });
        });

        // Fermeture au clic en dehors de la modale
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });
    },

    // Ouvrir une modale
    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
        }
    },

    // Fermer une modale
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
        }
    },

    // Configuration du menu mobile
    setupMobileMenu() {
        const toggle = document.getElementById('mobileMenuToggle');
        const menu = document.getElementById('navMenu');

        toggle?.addEventListener('click', () => {
            menu?.classList.toggle('active');
        });
    },

    // Fermer le menu mobile
    closeMobileMenu() {
        const menu = document.getElementById('navMenu');
        menu?.classList.remove('active');
    },

    // Afficher une notification toast
    showToast(message, type = 'info', duration = CONFIG.TOAST_DURATION) {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        // Créer le toast
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas fa-${this.getToastIcon(type)} toast-icon"></i>
            <span class="toast-message">${message}</span>
            <button class="toast-close">
                <i class="fas fa-times"></i>
            </button>
        `;

        // Ajouter au container
        container.appendChild(toast);

        // Animation d'entrée
        setTimeout(() => toast.classList.add('show'), 10);

        // Bouton de fermeture
        toast.querySelector('.toast-close').addEventListener('click', () => {
            this.removeToast(toast);
        });

        // Auto-suppression
        setTimeout(() => {
            this.removeToast(toast);
        }, duration);
    },

    // Obtenir l'icône pour le toast
    getToastIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle'
        };
        return icons[type] || 'info-circle';
    },

    // Supprimer un toast
    removeToast(toast) {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    },

    // Afficher un loader
    showLoader(containerId) {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = `
                <div class="loading">
                    <div class="loading-spinner"></div>
                    <p>Chargement...</p>
                </div>
            `;
        }
    },

    // Afficher un skeleton loader
    showSkeleton(containerId, count = 3) {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = Array(count).fill().map(() => `
                <div class="card">
                    <div class="skeleton skeleton-image"></div>
                    <div class="card-body">
                        <div class="skeleton skeleton-title"></div>
                        <div class="skeleton skeleton-text"></div>
                        <div class="skeleton skeleton-text"></div>
                        <div class="skeleton skeleton-button"></div>
                    </div>
                </div>
            `).join('');
        }
    },

    // Confirmer une action
    confirm(message, callback) {
        if (window.confirm(message)) {
            callback();
        }
    }
};

// Export
window.UI = UI;
