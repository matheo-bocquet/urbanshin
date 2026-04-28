// Application principale
const App = {
    // Initialiser l'application
    async init() {
        console.log('🚀 UrbanShin - Initialisation...');

        try {
            // Initialiser l'interface utilisateur
            UI.init();

            // Initialiser l'authentification
            Auth.init();

            // Initialiser le panier
            Cart.init();

            // Charger les données initiales
            await Products.init();

            console.log('✅ UrbanShin - Prêt !');

            // Afficher un message de bienvenue
            this.showWelcomeMessage();

        } catch (error) {
            console.error('❌ Erreur lors de l\'initialisation:', error);
            UI.showToast('Erreur lors du chargement de l\'application', 'error');
        }
    },

    // Message de bienvenue
    showWelcomeMessage() {
        const user = Auth.getCurrentUser();
        if (user) {
            UI.showToast(`Bienvenue ${user.prenom} !`, 'info', 2000);
        }
    }
};

// Initialiser l'application au chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Gestion des erreurs globales
window.addEventListener('error', (e) => {
    console.error('Erreur globale:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Promise rejetée:', e.reason);
});

// Export
window.App = App;
