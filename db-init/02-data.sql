SET NAMES utf8mb4;
-- Script d'insertion de données de test pour UrbanShin
-- Base de données e-commerce de vêtements

-- Insertion des utilisateurs de test
-- Mot de passe: "password123" (encodé par BCrypt)
INSERT INTO utilisateurs (nom, prenom, email, mot_de_passe, telephone, role, actif) VALUES
('Admin', 'Système', 'admin@urbanshin.fr', '$2a$10$DNf4So5TVwsCSvBKIVds6ufYcjj6Kir6lq4CmrHwtX5fX2QcPtlqu', '0612345678', 'ROLE_ADMIN', TRUE),
('Dupont', 'Marie', 'marie.dupont@email.fr', '$2a$10$DNf4So5TVwsCSvBKIVds6ufYcjj6Kir6lq4CmrHwtX5fX2QcPtlqu', '0698765432', 'ROLE_USER', TRUE),
('Martin', 'Pierre', 'pierre.martin@email.fr', '$2a$10$DNf4So5TVwsCSvBKIVds6ufYcjj6Kir6lq4CmrHwtX5fX2QcPtlqu', '0687654321', 'ROLE_USER', TRUE);

-- Insertion des catégories
INSERT INTO categories (nom, description, image_url) VALUES
('T-Shirts', 'Collection de t-shirts urbains et tendances', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'),
('Sweats', 'Sweats à capuche et sweats crewneck', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7'),
('Pantalons', 'Jeans, joggings et pantalons streetwear', 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80'),
('Vestes', 'Vestes et manteaux pour toutes les saisons', 'https://images.unsplash.com/photo-1551028719-00167b16eac5'),
('Accessoires', 'Casquettes, bonnets et accessoires', 'https://images.unsplash.com/photo-1529958030586-3aae4ca485ff');

-- Insertion des tailles
INSERT INTO tailles (nom, description) VALUES
('XS', 'Extra Small'),
('S', 'Small'),
('M', 'Medium'),
('L', 'Large'),
('XL', 'Extra Large'),
('XXL', 'Double Extra Large');

-- Insertion des fournisseurs
INSERT INTO fournisseurs (nom, email, telephone, adresse, description) VALUES
('Urban Textile Co.', 'contact@urbantextile.fr', '0145678901', '12 Rue de la Mode, 75001 Paris', 'Fournisseur principal de textiles urbains'),
('Street Fashion Supply', 'info@streetfashion.fr', '0156789012', '45 Avenue du Style, 69001 Lyon', 'Spécialiste des vêtements streetwear'),
('Modern Apparel', 'sales@modernapparel.fr', '0167890123', '78 Boulevard Tendance, 13001 Marseille', 'Fournisseur de vêtements modernes');

-- Insertion des produits
INSERT INTO produits (nom, description, prix, image_url, disponible, categorie_id, fournisseur_id) VALUES
-- T-Shirts
('T-Shirt Urban Classic Noir', 'T-shirt en coton bio avec imprimé urbain. Coupe moderne et confortable.', 29.99, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab', TRUE, 1, 1),
('T-Shirt Oversize Blanc', 'T-shirt oversize en coton premium. Style streetwear authentique.', 34.99, 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a', TRUE, 1, 2),
('T-Shirt Graphique Vintage', 'T-shirt avec design graphique vintage. Édition limitée.', 39.99, 'https://images.unsplash.com/photo-1576566588028-4147f3842f27', TRUE, 1, 1),

-- Sweats
('Sweat à Capuche Essential', 'Sweat à capuche classique en molleton épais. Parfait pour toutes les saisons.', 59.99, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7', TRUE, 2, 2),
('Sweat Crewneck Urban', 'Sweat-shirt crewneck avec logo brodé. Confort et style.', 54.99, 'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4', TRUE, 2, 3),

-- Pantalons
('Jean Slim Noir', 'Jean slim fit en denim stretch. Coupe moderne et élégante.', 79.99, 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80', TRUE, 3, 1),
('Jogging Urban Comfort', 'Jogging confortable en molleton. Parfait pour un look décontracté.', 49.99, 'https://images.unsplash.com/photo-1517583010307-3f789911b89c', TRUE, 3, 2),

-- Vestes
('Veste Bomber Urban', 'Veste bomber légère avec détails urbains. Style intemporel.', 99.99, 'https://images.unsplash.com/photo-1551028719-00167b16eac5', TRUE, 4, 3),
('Parka Technique', 'Parka imperméable avec isolation thermique. Idéale pour l\'hiver.', 149.99, 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3', TRUE, 4, 1),

-- Accessoires
('Casquette Urban Logo', 'Casquette ajustable avec logo brodé. Style streetwear.', 24.99, 'https://images.unsplash.com/photo-1529958030586-3aae4ca485ff', TRUE, 5, 2),
('Bonnet Essential', 'Bonnet en maille douce. Chaud et confortable.', 19.99, 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531', TRUE, 5, 1);

-- Insertion des stocks (produit_tailles)
-- T-Shirt Urban Classic Noir (ID 1)
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
(1, 2, 15), -- S
(1, 3, 25), -- M
(1, 4, 20), -- L
(1, 5, 10); -- XL

-- T-Shirt Oversize Blanc (ID 2)
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
(2, 3, 20), -- M
(2, 4, 30), -- L
(2, 5, 25), -- XL
(2, 6, 15); -- XXL

-- T-Shirt Graphique Vintage (ID 3)
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
(3, 2, 10), -- S
(3, 3, 15), -- M
(3, 4, 12), -- L
(3, 5, 8);  -- XL

-- Sweat à Capuche Essential (ID 4)
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
(4, 2, 12), -- S
(4, 3, 20), -- M
(4, 4, 18), -- L
(4, 5, 15), -- XL
(4, 6, 10); -- XXL

-- Sweat Crewneck Urban (ID 5)
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
(5, 3, 18), -- M
(5, 4, 22), -- L
(5, 5, 16); -- XL

-- Jean Slim Noir (ID 6)
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
(6, 2, 10), -- S
(6, 3, 15), -- M
(6, 4, 20), -- L
(6, 5, 12); -- XL

-- Jogging Urban Comfort (ID 7)
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
(7, 2, 14), -- S
(7, 3, 22), -- M
(7, 4, 18), -- L
(7, 5, 16), -- XL
(7, 6, 10); -- XXL

-- Veste Bomber Urban (ID 8)
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
(8, 3, 10), -- M
(8, 4, 15), -- L
(8, 5, 12); -- XL

-- Parka Technique (ID 9)
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
(9, 3, 8),  -- M
(9, 4, 12), -- L
(9, 5, 10), -- XL
(9, 6, 6);  -- XXL

-- Casquette et Bonnet (taille unique = M pour l'exemple)
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
(10, 3, 50), -- Casquette
(11, 3, 40); -- Bonnet

-- Insertion des adresses de test
INSERT INTO adresses (rue, ville, code_postal, pays, adresse_principale, utilisateur_id) VALUES
('15 Rue de la République', 'Paris', '75001', 'France', TRUE, 2),
('42 Avenue des Champs', 'Lyon', '69001', 'France', TRUE, 3),
('8 Boulevard Victor Hugo', 'Paris', '75015', 'France', FALSE, 2);

-- Insertion d'une commande de test
INSERT INTO commandes (utilisateur_id, adresse_id, total, statut) VALUES
(2, 1, 119.97, 'VALIDEE');

-- Insertion des produits de la commande
INSERT INTO commande_produits (commande_id, produit_id, taille_id, quantite, prix_unitaire) VALUES
(1, 1, 3, 2, 29.99), -- 2x T-Shirt Urban Classic Noir en M
(1, 4, 4, 1, 59.99); -- 1x Sweat à Capuche Essential en L
