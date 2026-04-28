// Service d'administration
const Admin = {
    currentTab: 'products',
    allCommandes: [],
    allUtilisateurs: [],

    // Initialiser le panneau admin
    async init() {
        if (!Auth.isAdmin()) {
            return;
        }

        this.attachEvents();
        await this.loadTab('products');
    },

    // Charger un onglet
    async loadTab(tab) {
        this.currentTab = tab;

        // Mettre à jour les boutons d'onglets
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tab);
        });

        const content = document.getElementById('adminContent');
        content.innerHTML = '<div class="loading">Chargement...</div>';

        switch (tab) {
            case 'products':
                await this.renderProductsTab();
                break;
            case 'categories':
                await this.renderCategoriesTab();
                break;
            case 'orders':
                await this.renderOrdersTab();
                break;
            case 'users':
                await this.renderUsersTab();
                break;
        }
    },

    // Onglet Produits
    async renderProductsTab() {
        const content = document.getElementById('adminContent');
        const products = await API.getProduits();

        content.innerHTML = `
            <div class="admin-section">
                <div class="section-header">
                    <h3>Gestion des Produits</h3>
                    <button class="btn btn-primary" id="addProductBtn">
                        <i class="fas fa-plus"></i> Nouveau Produit
                    </button>
                </div>

                <div class="table-container">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nom</th>
                                <th>Catégorie</th>
                                <th>Prix</th>
                                <th>Stock Total</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${products.map(p => `
                                <tr>
                                    <td>${p.id}</td>
                                    <td>${p.nom}</td>
                                    <td>${p.categorie?.nom || 'N/A'}</td>
                                    <td>${Utils.formatPrice(p.prix)}</td>
                                    <td>${p.produitTailles?.reduce((sum, pt) => sum + pt.stock, 0) || 0}</td>
                                    <td class="table-actions">
                                        <button class="btn btn-sm btn-secondary edit-product" data-id="${p.id}">
                                            <i class="fas fa-edit"></i>
                                        </button>
                                        <button class="btn btn-sm btn-danger delete-product" data-id="${p.id}">
                                            <i class="fas fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        // Événements (simplified pour l'exemple)
        document.getElementById('addProductBtn')?.addEventListener('click', () => {
            UI.showToast('Fonctionnalité à implémenter', 'info');
        });
    },

    // Onglet Catégories
    async renderCategoriesTab() {
        const content = document.getElementById('adminContent');
        const categories = await API.getCategories();

        content.innerHTML = `
            <div class="admin-section">
                <div class="section-header">
                    <h3>Gestion des Catégories</h3>
                    <button class="btn btn-primary" id="addCategoryBtn">
                        <i class="fas fa-plus"></i> Nouvelle Catégorie
                    </button>
                </div>

                <div class="categories-admin-grid">
                    ${categories.map(c => `
                        <div class="card">
                            <div class="card-body">
                                <h4>${c.nom}</h4>
                                <p>${c.description || 'Aucune description'}</p>
                                <div class="card-footer">
                                    <button class="btn btn-sm btn-secondary edit-category" data-id="${c.id}">
                                        <i class="fas fa-edit"></i> Modifier
                                    </button>
                                    <button class="btn btn-sm btn-danger delete-category" data-id="${c.id}">
                                        <i class="fas fa-trash"></i> Supprimer
                                    </button>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    // Onglet Commandes
    async renderOrdersTab() {
        const content = document.getElementById('adminContent');
        this.allCommandes = await API.getCommandes();

        content.innerHTML = `
            <div class="admin-section">
                <h3>Gestion des Commandes</h3>

                <div class="table-container">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>N° Commande</th>
                                <th>Client</th>
                                <th>Date</th>
                                <th>Montant</th>
                                <th>Statut</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this.allCommandes.map(c => `
                                <tr>
                                    <td>#${c.id}</td>
                                    <td>${c.utilisateur?.prenom} ${c.utilisateur?.nom}</td>
                                    <td>${Utils.formatDate(c.dateCommande)}</td>
                                    <td>${Utils.formatPrice(c.montantTotal)}</td>
                                    <td>
                                        <span class="badge ${Utils.getStatusBadgeClass(c.statut)}">
                                            ${Utils.getStatusText(c.statut)}
                                        </span>
                                    </td>
                                    <td class="table-actions">
                                        <select class="form-control form-control-sm change-status"
                                                data-commande-id="${c.id}"
                                                ${c.statut === 'ANNULEE' || c.statut === 'LIVREE' ? 'disabled' : ''}>
                                            <option value="EN_ATTENTE" ${c.statut === 'EN_ATTENTE' ? 'selected' : ''}>En attente</option>
                                            <option value="VALIDEE" ${c.statut === 'VALIDEE' ? 'selected' : ''}>Validée</option>
                                            <option value="EXPEDIEE" ${c.statut === 'EXPEDIEE' ? 'selected' : ''}>Expédiée</option>
                                            <option value="LIVREE" ${c.statut === 'LIVREE' ? 'selected' : ''}>Livrée</option>
                                            <option value="ANNULEE" ${c.statut === 'ANNULEE' ? 'selected' : ''}>Annulée</option>
                                        </select>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        // Événements de changement de statut
        document.querySelectorAll('.change-status').forEach(select => {
            select.addEventListener('change', async (e) => {
                const commandeId = parseInt(select.dataset.commandeId);
                const newStatus = select.value;

                try {
                    await API.updateCommandeStatut(commandeId, newStatus);
                    UI.showToast('Statut mis à jour', 'success');
                } catch (error) {
                    UI.showToast('Erreur lors de la mise à jour', 'error');
                    // Recharger pour annuler le changement
                    this.renderOrdersTab();
                }
            });
        });
    },

    // Onglet Utilisateurs
    async renderUsersTab() {
        const content = document.getElementById('adminContent');
        this.allUtilisateurs = await API.getUtilisateurs();

        content.innerHTML = `
            <div class="admin-section">
                <h3>Gestion des Utilisateurs</h3>

                <div class="table-container">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nom</th>
                                <th>Email</th>
                                <th>Téléphone</th>
                                <th>Rôle</th>
                                <th>Statut</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${this.allUtilisateurs.map(u => `
                                <tr>
                                    <td>${u.id}</td>
                                    <td>${u.prenom} ${u.nom}</td>
                                    <td>${u.email}</td>
                                    <td>${u.telephone}</td>
                                    <td>
                                        <span class="badge ${u.role === 'ADMIN' ? 'badge-danger' : 'badge-info'}">
                                            ${u.role}
                                        </span>
                                    </td>
                                    <td>
                                        <span class="badge ${u.actif ? 'badge-success' : 'badge-secondary'}">
                                            ${u.actif ? 'Actif' : 'Inactif'}
                                        </span>
                                    </td>
                                    <td class="table-actions">
                                        <button class="btn btn-sm ${u.actif ? 'btn-danger' : 'btn-success'} toggle-user"
                                                data-user-id="${u.id}">
                                            <i class="fas fa-${u.actif ? 'ban' : 'check'}"></i>
                                            ${u.actif ? 'Désactiver' : 'Activer'}
                                        </button>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        // Événements toggle utilisateur
        document.querySelectorAll('.toggle-user').forEach(btn => {
            btn.addEventListener('click', async () => {
                const userId = parseInt(btn.dataset.userId);

                try {
                    await API.toggleUtilisateurActif(userId);
                    UI.showToast('Statut utilisateur mis à jour', 'success');
                    await this.renderUsersTab();
                } catch (error) {
                    UI.showToast('Erreur lors de la mise à jour', 'error');
                }
            });
        });
    },

    // Attacher les événements
    attachEvents() {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const tab = btn.dataset.tab;
                this.loadTab(tab);
            });
        });
    }
};

// Export
window.Admin = Admin;
