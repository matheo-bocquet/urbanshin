// Service d'authentification
const Auth = {
    currentUser: null,

    // Initialiser l'authentification au chargement
    init() {
        const auth = Storage.getAuth();
        const user = Storage.getUser();

        if (auth && user) {
            this.currentUser = user;
            this.updateUI();
        }
    },

    // Connexion
    async login(email, password) {
        // Éviter que le handler 401 déclenche un logout pendant la tentative de login
        const previousUser = this.currentUser;
        this.currentUser = null;

        try {
            // Stocker temporairement les credentials pour la requête
            Storage.setAuth(email, password);

            // Récupérer l'utilisateur actuellement authentifié
            const user = await API.getCurrentUser();

            if (!user) {
                throw new Error('Utilisateur non trouvé');
            }

            if (!user.actif) {
                throw new Error('Compte désactivé');
            }

            // Stocker l'utilisateur
            this.currentUser = user;
            Storage.setUser(user);

            this.updateUI();
            UI.showToast('Connexion réussie !', 'success');

            // Fermer le modal
            UI.closeModal('loginModal');

            return user;
        } catch (error) {
            // Restaurer la session précédente si elle existait
            this.currentUser = previousUser;
            Storage.removeAuth();
            console.error('Login error:', error);
            UI.showToast('Identifiants incorrects', 'error');
            throw error;
        }
    },

    // Inscription
    async register(userData) {
        try {
            const newUser = await API.register(userData);

            // Connexion automatique après inscription
            await this.login(userData.email, userData.motDePasse);

            UI.showToast('Inscription réussie !', 'success');
            UI.closeModal('registerModal');

            return newUser;
        } catch (error) {
            console.error('Register error:', error);
            UI.showToast('Erreur lors de l\'inscription', 'error');
            throw error;
        }
    },

    // Déconnexion (volontaire)
    logout() {
        this.currentUser = null;
        Storage.clearAll();
        this.updateUI();
        UI.showToast('Déconnexion réussie', 'info');
        Cart.clear();
        window.location.hash = '#home';
    },

    // Déconnexion silencieuse (session expirée, pas de toast "Déconnexion réussie")
    logoutSilent() {
        this.currentUser = null;
        Storage.clearAll();
        this.updateUI();
        Cart.clear();
        window.location.hash = '#home';
    },

    // Vérifier si l'utilisateur est connecté
    isAuthenticated() {
        return this.currentUser !== null;
    },

    // Vérifier si l'utilisateur est admin
    isAdmin() {
        return this.currentUser && this.currentUser.role === 'ADMIN';
    },

    // Obtenir l'utilisateur actuel
    getCurrentUser() {
        return this.currentUser;
    },

    // Mettre à jour l'interface utilisateur
    updateUI() {
        const authLinks = document.getElementById('authLinks');
        const userInfo = document.getElementById('userInfo');
        const userName = document.getElementById('userName');
        const body = document.body;

        if (this.isAuthenticated()) {
            authLinks.style.display = 'none';
            userInfo.style.display = 'block';
            userName.textContent = `${this.currentUser.prenom} ${this.currentUser.nom}`;
            body.classList.add('authenticated');

            const requestAdminBtn = document.getElementById('requestAdminBtn');
            if (requestAdminBtn) {
                requestAdminBtn.style.display = this.isAdmin() ? 'none' : 'block';
            }

            if (this.isAdmin()) {
                body.classList.add('admin');
            }
        } else {
            authLinks.style.display = 'block';
            userInfo.style.display = 'none';
            body.classList.remove('authenticated', 'admin');
        }
    },

    // Vérifier l'accès à une page
    checkPageAccess(page) {
        if ((page === 'orders' || page === 'profile') && !this.isAuthenticated()) {
            UI.showToast('Veuillez vous connecter pour accéder à cette page', 'warning');
            return false;
        }

        if (page === 'admin' && !this.isAdmin()) {
            UI.showToast('Accès refusé : Vous devez être administrateur', 'error');
            return false;
        }

        return true;
    }
};

// Event Listeners pour les formulaires d'authentification
document.addEventListener('DOMContentLoaded', () => {
    // Initialiser l'authentification
    Auth.init();

    // Formulaire de connexion
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;

            if (!Utils.validateEmail(email)) {
                UI.showToast('Email invalide', 'error');
                return;
            }

            try {
                await Auth.login(email, password);
                loginForm.reset();
            } catch (error) {
                // L'erreur est déjà gérée dans Auth.login
            }
        });
    }

    // Formulaire d'inscription
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const nom = document.getElementById('registerNom').value.trim();
            const prenom = document.getElementById('registerPrenom').value.trim();
            const email = document.getElementById('registerEmail').value.trim();
            const telephone = document.getElementById('registerTelephone').value.trim();
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('registerConfirmPassword').value;

            // Validations
            if (!nom || !prenom || !email || !telephone || !password) {
                UI.showToast('Veuillez remplir tous les champs', 'error');
                return;
            }

            if (!Utils.validateEmail(email)) {
                UI.showToast('Email invalide', 'error');
                return;
            }

            if (!Utils.validatePhone(telephone)) {
                UI.showToast('Numéro de téléphone invalide', 'error');
                return;
            }

            if (password.length < 6) {
                UI.showToast('Le mot de passe doit contenir au moins 6 caractères', 'error');
                return;
            }

            if (password !== confirmPassword) {
                UI.showToast('Les mots de passe ne correspondent pas', 'error');
                return;
            }

            const userData = {
                nom,
                prenom,
                email,
                telephone,
                motDePasse: password
            };

            try {
                await Auth.register(userData);
                registerForm.reset();
            } catch (error) {
                // L'erreur est déjà gérée dans Auth.register
            }
        });
    }

    // Boutons de navigation
    document.getElementById('loginBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        UI.openModal('loginModal');
    });

    document.getElementById('registerBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        UI.openModal('registerModal');
    });

    document.getElementById('switchToRegister')?.addEventListener('click', (e) => {
        e.preventDefault();
        UI.closeModal('loginModal');
        UI.openModal('registerModal');
    });

    document.getElementById('switchToLogin')?.addEventListener('click', (e) => {
        e.preventDefault();
        UI.closeModal('registerModal');
        UI.openModal('loginModal');
    });

    document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        Auth.logout();
    });

    document.getElementById('profileBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        UI.navigateTo('profile');
    });

    document.getElementById('requestAdminBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        const user = Auth.getCurrentUser();
        if (!user) return;
        const subject = encodeURIComponent('Demande accès admin UrbanShin');
        const body = encodeURIComponent(
            `Bonjour Mathéo,\n\nJe souhaite obtenir l'accès administrateur sur UrbanShin.\n\nMon compte :\n- Nom : ${user.prenom} ${user.nom}\n- Email : ${user.email}\n- Téléphone : ${user.telephone || 'non renseigné'}\n\nMerci !`
        );
        window.location.href = `mailto:matheo.bocquet@outlook.fr?subject=${subject}&body=${body}`;
    });
});

// Export
window.Auth = Auth;
