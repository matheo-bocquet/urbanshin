# UrbanShin - Frontend

Interface web moderne pour la plateforme e-commerce UrbanShin.

## Structure du Projet

```
frontend/
├── index.html              # Page principale
├── css/
│   ├── styles.css         # Styles de base et layout
│   ├── components.css     # Composants réutilisables
│   └── animations.css     # Animations et transitions
├── js/
│   ├── config.js          # Configuration et utilitaires
│   ├── api.js             # Service d'API et gestion du localStorage
│   ├── auth.js            # Authentification
│   ├── cart.js            # Gestion du panier
│   ├── products.js        # Gestion des produits
│   ├── orders.js          # Gestion des commandes
│   ├── admin.js           # Panneau d'administration
│   ├── ui.js              # Gestion de l'interface
│   └── app.js             # Point d'entrée de l'application
└── assets/                # Images et autres ressources
```

## Fonctionnalités

### Pour les Utilisateurs
- Navigation fluide entre les pages
- Catalogue de produits avec filtres et recherche
- Détails des produits avec sélection de taille
- Panier d'achat avec gestion des quantités
- Authentification (connexion/inscription)
- Historique des commandes
- Interface responsive (mobile, tablette, desktop)

### Pour les Administrateurs
- Gestion des produits
- Gestion des catégories
- Suivi des commandes et changement de statut
- Gestion des utilisateurs

## Technologies Utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Styles modernes avec variables CSS et animations
- **JavaScript (Vanilla)** - Logique côté client
- **Font Awesome** - Icônes
- **API REST** - Communication avec le backend Spring Boot

## Installation et Lancement

### Prérequis
- Un serveur web (Apache, Nginx, ou serveur de développement)
- Le backend Spring Boot doit être lancé sur http://localhost:8080

### Méthode 1 : Serveur de développement Python
```bash
cd frontend
python -m http.server 3000
```

Puis ouvrir http://localhost:3000 dans votre navigateur.

### Méthode 2 : Live Server (VS Code)
1. Installer l'extension "Live Server" dans VS Code
2. Clic droit sur `index.html` > "Open with Live Server"

### Méthode 3 : Serveur Apache/Nginx
Configurer le serveur pour servir le dossier `frontend/`.

## Configuration

Le fichier `js/config.js` contient la configuration principale :

```javascript
const CONFIG = {
    API_BASE_URL: 'http://localhost:8080/api',  // URL de l'API backend
    STORAGE_KEYS: {
        AUTH: 'urbanshin_auth',
        USER: 'urbanshin_user',
        CART: 'urbanshin_cart'
    },
    TOAST_DURATION: 3000,
    DEBOUNCE_DELAY: 500
};
```

## Utilisation

### Comptes de Test

#### Utilisateur
- Email: `marie.dupont@email.fr`
- Mot de passe: `password123`

#### Administrateur
- Email: `admin@urbanshin.fr`
- Mot de passe: `password123`

### Navigation

1. **Page d'Accueil** : Affiche les produits populaires
2. **Produits** : Catalogue complet avec filtres
3. **Catégories** : Liste des catégories de produits
4. **Mes Commandes** : Historique des commandes (connecté)
5. **Admin** : Panneau d'administration (admin uniquement)

### Passer une Commande

1. Parcourir les produits
2. Cliquer sur "Détails" pour voir un produit
3. Sélectionner une taille
4. Ajouter au panier
5. Ouvrir le panier (icône en haut à droite)
6. Cliquer sur "Commander"
7. Se connecter si nécessaire
8. Confirmer la commande

## Architecture du Code

### Services Principaux

- **API** : Gère toutes les requêtes HTTP vers le backend
- **Auth** : Gère l'authentification et les autorisations
- **Cart** : Gère le panier d'achat
- **Products** : Gère l'affichage et le filtrage des produits
- **Orders** : Gère l'affichage des commandes
- **Admin** : Gère le panneau d'administration
- **UI** : Gère la navigation et les interactions UI
- **Storage** : Gère le localStorage

### Système de Navigation

La navigation utilise le hash URL (`#page`) pour le routing côté client :
- `#home` - Page d'accueil
- `#products` - Page produits
- `#categories` - Page catégories
- `#orders` - Page commandes
- `#admin` - Page admin

### Gestion d'État

L'état de l'application est géré via :
- **LocalStorage** : Pour la persistance (auth, user, cart)
- **Variables globales** : Pour l'état temporaire
- **Classes de service** : Pour la logique métier

## Personnalisation

### Couleurs

Les couleurs sont définies dans `css/styles.css` avec des variables CSS :

```css
:root {
    --primary-color: #FF6B6B;
    --secondary-color: #4ECDC4;
    --accent-color: #FFE66D;
    --dark-color: #2C3E50;
    --light-color: #ECF0F1;
}
```

### Animations

Les animations sont dans `css/animations.css` et peuvent être appliquées via des classes :
- `.animate-fadeIn`
- `.animate-slideInDown`
- `.animate-bounce`
- etc.

## Sécurité

- Les mots de passe ne sont jamais stockés en clair
- L'authentification Basic est utilisée pour l'API
- Les credentials sont stockés encodés en base64
- Validation des entrées utilisateur
- Protection contre les XSS

## Performance

- Images optimisées avec placeholders
- Debouncing pour la recherche
- Lazy loading des données
- Mise en cache du panier et des données utilisateur

## Compatibilité

- Chrome (dernière version)
- Firefox (dernière version)
- Safari (dernière version)
- Edge (dernière version)
- Responsive : mobile, tablette, desktop

## Évolutions Futures

- [ ] Upload d'images pour les produits
- [ ] Gestion des adresses de livraison multiples
- [ ] Système d'avis et notes
- [ ] Wishlist
- [ ] Codes promo
- [ ] Mode sombre
- [ ] Notifications en temps réel
- [ ] Progressive Web App (PWA)

## Dépannage

### Le frontend ne se connecte pas au backend
- Vérifier que le backend est lancé sur http://localhost:8080
- Vérifier la configuration dans `js/config.js`
- Vérifier la console navigateur pour les erreurs CORS

### Les images ne s'affichent pas
- Les images utilisent actuellement des placeholders
- Pour ajouter des images réelles, modifier `Utils.getImageUrl()`

### Erreur 401 (Non autorisé)
- Vérifier que les credentials sont corrects
- Essayer de se déconnecter et se reconnecter
- Vérifier que le compte est actif dans la base de données

## Support

Pour toute question ou problème :
- Consulter la documentation du backend
- Vérifier la console navigateur (F12)
- Consulter les logs du backend

## Licence

Projet pédagogique - BTS SIO 2024-2025
