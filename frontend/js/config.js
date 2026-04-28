// Configuration de l'application
const CONFIG = {
    // Détection automatique de l'environnement
    API_BASE_URL: window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
        ? 'http://localhost:8080/api'
        : '/api', // Nginx proxifie /api/ vers le backend Spring Boot
    STORAGE_KEYS: {
        AUTH: 'urbanshin_auth',
        USER: 'urbanshin_user',
        CART: 'urbanshin_cart'
    },
    TOAST_DURATION: 3000,
    DEBOUNCE_DELAY: 500,
    // Informations pour la production
    IS_PRODUCTION: window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
};

// Utilitaires
const Utils = {
    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Format price
    formatPrice(price) {
        return `${parseFloat(price).toFixed(2)} €`;
    },

    // Format date
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    },

    // Format date with time
    formatDateTime(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    },

    // Get status badge class
    getStatusBadgeClass(status) {
        const statusMap = {
            'EN_ATTENTE': 'badge-warning',
            'VALIDEE': 'badge-info',
            'EXPEDIEE': 'badge-info',
            'LIVREE': 'badge-success',
            'ANNULEE': 'badge-danger'
        };
        return statusMap[status] || 'badge-secondary';
    },

    // Get status text in French
    getStatusText(status) {
        const statusMap = {
            'EN_ATTENTE': 'En attente',
            'VALIDEE': 'Validée',
            'EXPEDIEE': 'Expédiée',
            'LIVREE': 'Livrée',
            'ANNULEE': 'Annulée'
        };
        return statusMap[status] || status;
    },

    // Validate email
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    // Validate phone
    validatePhone(phone) {
        const re = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
        return re.test(phone);
    },

    getImageUrl(imageName) {
        if (!imageName) {
            return 'https://via.placeholder.com/300x300?text=UrbanShin';
        }
        if (imageName.startsWith('http://') || imageName.startsWith('https://') || imageName.startsWith('/')) {
            return imageName;
        }
        return `${CONFIG.API_BASE_URL}/images/${imageName}`;
    },

    // Truncate text
    truncate(text, length = 100) {
        if (text.length <= length) return text;
        return text.substring(0, length) + '...';
    },

    // Get stock status
    getStockStatus(stock) {
        if (stock === 0) return { text: 'Rupture de stock', class: 'out-of-stock' };
        if (stock < 5) return { text: `Plus que ${stock} en stock`, class: 'low-stock' };
        return { text: 'En stock', class: 'in-stock' };
    }
};

// Export for use in other files
window.CONFIG = CONFIG;
window.Utils = Utils;
