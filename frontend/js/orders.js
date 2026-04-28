// Service de gestion des commandes
const Orders = {
    userOrders: [],

    // Charger les commandes de l'utilisateur
    async loadUserOrders() {
        if (!Auth.isAuthenticated()) {
            return;
        }

        try {
            const user = Auth.getCurrentUser();
            this.userOrders = await API.getCommandesByUtilisateur(user.id);
            this.renderOrders();
        } catch (error) {
            console.error('Error loading orders:', error);
            UI.showToast('Erreur lors du chargement des commandes', 'error');
        }
    },

    // Afficher les commandes
    renderOrders() {
        const container = document.getElementById('ordersList');
        if (!container) return;

        if (this.userOrders.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-shopping-bag" style="font-size: 4rem; color: var(--text-secondary); margin-bottom: 1rem;"></i>
                    <p>Vous n'avez pas encore passé de commande</p>
                    <button class="btn btn-primary" data-navigate="products">
                        Découvrir nos produits
                    </button>
                </div>
            `;
            return;
        }

        // Trier par date décroissante
        const sortedOrders = [...this.userOrders].sort((a, b) =>
            new Date(b.dateCommande) - new Date(a.dateCommande)
        );

        container.innerHTML = sortedOrders.map(commande => this.createOrderCard(commande)).join('');
    },

    // Créer une carte de commande
    createOrderCard(commande) {
        const badgeClass = Utils.getStatusBadgeClass(commande.statut);
        const statusText = Utils.getStatusText(commande.statut);

        return `
            <div class="order-card">
                <div class="order-header">
                    <div>
                        <div class="order-number">
                            Commande #${commande.id}
                        </div>
                        <div class="order-date">
                            ${Utils.formatDateTime(commande.dateCommande)}
                        </div>
                    </div>
                    <span class="badge ${badgeClass}">${statusText}</span>
                </div>

                <div class="order-items">
                    ${commande.commandeProduits?.map(cp => `
                        <div class="order-item">
                            <span>
                                ${cp.produit.nom}
                                <small>(Taille: ${cp.taille.nom})</small>
                                × ${cp.quantite}
                            </span>
                            <span>${Utils.formatPrice(cp.prixUnitaire * cp.quantite)}</span>
                        </div>
                    `).join('') || ''}
                </div>

                <div class="order-footer">
                    <div style="font-size:var(--taille-sm); color:var(--texte-secondaire);">
                        ${commande.adresse ? `<strong>Livraison :</strong> ${this.formatAddress(commande.adresse)}` : '<em>Retrait en boutique</em>'}
                    </div>
                    <div class="order-total">
                        ${Utils.formatPrice(commande.total)}
                    </div>
                </div>
            </div>
        `;
    },

    // Formater l'adresse
    formatAddress(adresse) {
        if (!adresse) return 'Non spécifiée';
        return `
            ${adresse.rue || ''}<br>
            ${adresse.codePostal || ''} ${adresse.ville || ''}<br>
            ${adresse.pays || ''}
        `;
    }
};

// Export
window.Orders = Orders;
