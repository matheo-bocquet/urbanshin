-- Script d'insertion de données enrichies pour UrbanShin
-- Base de données e-commerce de vêtements - VERSION ÉTENDUE

-- Insertion des utilisateurs de test
-- Mot de passe: "password123" (encodé par BCrypt)
INSERT INTO utilisateurs (nom, prenom, email, mot_de_passe, telephone, role, actif, date_inscription) VALUES
('Admin', 'Système', 'admin@urbanshin.fr', '$2a$10$DNf4So5TVwsCSvBKIVds6ufYcjj6Kir6lq4CmrHwtX5fX2QcPtlqu', '0612345678', 'ROLE_ADMIN', TRUE, NOW()),
('Dupont', 'Marie', 'marie.dupont@email.fr', '$2a$10$DNf4So5TVwsCSvBKIVds6ufYcjj6Kir6lq4CmrHwtX5fX2QcPtlqu', '0698765432', 'ROLE_USER', TRUE, NOW()),
('Martin', 'Pierre', 'pierre.martin@email.fr', '$2a$10$DNf4So5TVwsCSvBKIVds6ufYcjj6Kir6lq4CmrHwtX5fX2QcPtlqu', '0687654321', 'ROLE_USER', TRUE, NOW()),
('Bernard', 'Sophie', 'sophie.bernard@email.fr', '$2a$10$DNf4So5TVwsCSvBKIVds6ufYcjj6Kir6lq4CmrHwtX5fX2QcPtlqu', '0676543210', 'ROLE_USER', TRUE, NOW()),
('Petit', 'Lucas', 'lucas.petit@email.fr', '$2a$10$DNf4So5TVwsCSvBKIVds6ufYcjj6Kir6lq4CmrHwtX5fX2QcPtlqu', '0665432109', 'ROLE_USER', TRUE, NOW()),
('Dubois', 'Emma', 'emma.dubois@email.fr', '$2a$10$DNf4So5TVwsCSvBKIVds6ufYcjj6Kir6lq4CmrHwtX5fX2QcPtlqu', '0654321098', 'ROLE_USER', TRUE, NOW()),
('Thomas', 'Léa', 'lea.thomas@email.fr', '$2a$10$DNf4So5TVwsCSvBKIVds6ufYcjj6Kir6lq4CmrHwtX5fX2QcPtlqu', '0643210987', 'ROLE_USER', TRUE, NOW()),
('Robert', 'Hugo', 'hugo.robert@email.fr', '$2a$10$DNf4So5TVwsCSvBKIVds6ufYcjj6Kir6lq4CmrHwtX5fX2QcPtlqu', '0632109876', 'ROLE_USER', TRUE, NOW()),
('Richard', 'Chloé', 'chloe.richard@email.fr', '$2a$10$DNf4So5TVwsCSvBKIVds6ufYcjj6Kir6lq4CmrHwtX5fX2QcPtlqu', '0621098765', 'ROLE_USER', TRUE, NOW()),
('Moreau', 'Nathan', 'nathan.moreau@email.fr', '$2a$10$DNf4So5TVwsCSvBKIVds6ufYcjj6Kir6lq4CmrHwtX5fX2QcPtlqu', '0610987654', 'ROLE_USER', TRUE, NOW());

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

-- Insertion des produits (80 produits)
INSERT INTO produits (nom, description, prix, image_url, disponible, categorie_id, fournisseur_id, date_ajout) VALUES
-- T-Shirts (IDs 1-20)
('T-Shirt Urban Classic Noir', 'T-shirt en coton bio avec imprimé urbain. Coupe moderne et confortable.', 29.99, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab', TRUE, 1, 1, NOW()),
('T-Shirt Oversize Blanc', 'T-shirt oversize en coton premium. Style streetwear authentique.', 34.99, 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a', TRUE, 1, 2, NOW()),
('T-Shirt Graphique Vintage', 'T-shirt avec design graphique vintage. Édition limitée.', 39.99, 'https://images.unsplash.com/photo-1576566588028-4147f3842f27', TRUE, 1, 1, NOW()),
('T-Shirt Rayé Marine', 'T-shirt rayé en coton doux. Style marin moderne.', 27.99, 'https://images.unsplash.com/photo-1503341504253-dff4815485f1', TRUE, 1, 2, NOW()),
('T-Shirt Basique Gris', 'T-shirt basique en coton. Essentiel pour toute garde-robe.', 24.99, 'https://images.unsplash.com/photo-1562157873-818bc0726f68', TRUE, 1, 3, NOW()),
('T-Shirt Logo Brodé Noir', 'T-shirt premium avec logo brodé main. Qualité exceptionnelle.', 42.99, 'https://images.unsplash.com/photo-1581655353564-df123a1eb820', TRUE, 1, 1, NOW()),
('T-Shirt Color Block', 'T-shirt avec blocs de couleurs contrastées. Design unique.', 36.99, 'https://images.unsplash.com/photo-1503341733017-1901578f9f1e', TRUE, 1, 2, NOW()),
('T-Shirt Tie-Dye', 'T-shirt tie-dye fait main. Chaque pièce est unique.', 44.99, 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990', TRUE, 1, 3, NOW()),
('T-Shirt Pocket Beige', 'T-shirt avec poche poitrine. Style décontracté.', 31.99, 'https://images.unsplash.com/photo-1622445275576-721325763afe', TRUE, 1, 1, NOW()),
('T-Shirt V-Neck Navy', 'T-shirt col V en coton peigné. Coupe élégante.', 28.99, 'https://images.unsplash.com/photo-1618354691551-44de113f0164', TRUE, 1, 2, NOW()),
('T-Shirt Longline Noir', 'T-shirt coupe longue pour un look moderne. Style urbain.', 38.99, 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d', TRUE, 1, 3, NOW()),
('T-Shirt Imprimé Tokyo', 'T-shirt avec imprimé inspiré de Tokyo. Culture streetwear.', 41.99, 'https://images.unsplash.com/photo-1554568218-0f1715e72254', TRUE, 1, 1, NOW()),
('T-Shirt Minimal Blanc', 'T-shirt minimaliste en coton bio. Design épuré.', 32.99, 'https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d', TRUE, 1, 2, NOW()),
('T-Shirt Stripe Oversized', 'T-shirt oversized à rayures larges. Confort maximal.', 37.99, 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9', TRUE, 1, 1, NOW()),
('T-Shirt Vintage Logo', 'T-shirt avec logo vintage délavé. Look rétro authentique.', 39.99, 'https://images.unsplash.com/photo-1571945153237-4929e783af4a', TRUE, 1, 3, NOW()),
('T-Shirt Polo Urban', 'Polo moderne en piqué de coton. Élégance décontractée.', 45.99, 'https://images.unsplash.com/photo-1609709295948-17d77cb2a69b', TRUE, 1, 2, NOW()),
('T-Shirt Henley Gris', 'T-shirt henley avec boutons. Style casual chic.', 34.99, 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf', TRUE, 1, 1, NOW()),
('T-Shirt Gradient', 'T-shirt avec effet dégradé de couleurs. Design artistique.', 43.99, 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35', TRUE, 1, 3, NOW()),
('T-Shirt Sport Tech', 'T-shirt technique respirant. Performance et style.', 39.99, 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a', TRUE, 1, 2, NOW()),
('T-Shirt NYC Print', 'T-shirt avec imprimé New York City. Esprit urbain.', 36.99, 'https://images.unsplash.com/photo-1562157873-818bc0726f68', TRUE, 1, 1, NOW()),

-- Sweats (IDs 21-35)
('Sweat à Capuche Essential', 'Sweat à capuche classique en molleton épais. Parfait pour toutes les saisons.', 59.99, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7', TRUE, 2, 2, NOW()),
('Sweat Crewneck Urban', 'Sweat-shirt crewneck avec logo brodé. Confort et style.', 54.99, 'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4', TRUE, 2, 3, NOW()),
('Sweat à Capuche Oversized Gris', 'Sweat oversize ultra confortable. Perfect layering piece.', 64.99, 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633', TRUE, 2, 1, NOW()),
('Sweat Zip Complet Noir', 'Sweat zippé avec poches latérales. Pratique et stylé.', 69.99, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7', TRUE, 2, 2, NOW()),
('Sweat Crewneck Vintage', 'Sweat vintage wash avec imprimé rétro. Look authentique.', 62.99, 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633', TRUE, 2, 3, NOW()),
('Sweat Tech Fleece', 'Sweat en molleton technique. Chaleur sans poids.', 79.99, 'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4', TRUE, 2, 1, NOW()),
('Sweat à Capuche Color Block', 'Sweat avec blocs de couleurs contrastées. Design moderne.', 67.99, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7', TRUE, 2, 2, NOW()),
('Sweat Half-Zip Polaire', 'Sweat demi-zip en polaire douce. Confort ultime.', 71.99, 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633', TRUE, 2, 3, NOW()),
('Sweat Crewneck Logo XXL', 'Sweat avec logo surdimensionné. Statement piece.', 64.99, 'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4', TRUE, 2, 1, NOW()),
('Sweat à Capuche Athletic', 'Sweat athlétique avec bandes latérales. Style sportswear.', 68.99, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7', TRUE, 2, 2, NOW()),
('Sweat Teddy Sherpa', 'Sweat avec doublure sherpa. Chaleur maximale.', 84.99, 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633', TRUE, 2, 3, NOW()),
('Sweat Crop Hoodie', 'Sweat à capuche court. Style tendance.', 56.99, 'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4', TRUE, 2, 1, NOW()),
('Sweat Brushed Fleece', 'Sweat en molleton gratté. Douceur incomparable.', 72.99, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7', TRUE, 2, 2, NOW()),
('Sweat Zip Asymétrique', 'Sweat avec zip asymétrique. Design avant-gardiste.', 76.99, 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633', TRUE, 2, 3, NOW()),
('Sweat Hoodie Graphic', 'Sweat avec graphisme imprimé grand format. Art streetwear.', 69.99, 'https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4', TRUE, 2, 1, NOW()),

-- Pantalons (IDs 36-50)
('Jean Slim Noir', 'Jean slim fit en denim stretch. Coupe moderne et élégante.', 79.99, 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80', TRUE, 3, 1, NOW()),
('Jogging Urban Comfort', 'Jogging confortable en molleton. Parfait pour un look décontracté.', 49.99, 'https://images.unsplash.com/photo-1517583010307-3f789911b89c', TRUE, 3, 2, NOW()),
('Jean Regular Blue', 'Jean coupe régulière en denim brut. Classique indémodable.', 84.99, 'https://images.unsplash.com/photo-1542272604-787c3835535d', TRUE, 3, 3, NOW()),
('Cargo Pant Beige', 'Pantalon cargo avec multiples poches. Fonctionnel et stylé.', 69.99, 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8', TRUE, 3, 1, NOW()),
('Jean Mom Fit', 'Jean mom fit taille haute. Style vintage moderne.', 74.99, 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f', TRUE, 3, 2, NOW()),
('Chino Slim Kaki', 'Chino slim en coton stretch. Élégance décontractée.', 64.99, 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a', TRUE, 3, 3, NOW()),
('Jean Wide Leg', 'Jean coupe large. Tendance et confortable.', 89.99, 'https://images.unsplash.com/photo-1602293589930-45aad59ba3ab', TRUE, 3, 1, NOW()),
('Jogging Tech Premium', 'Jogging technique avec fermetures zip. Performance urbaine.', 67.99, 'https://images.unsplash.com/photo-1517583010307-3f789911b89c', TRUE, 3, 2, NOW()),
('Pantalon Tapered Noir', 'Pantalon fuselé en tissu technique. Look épuré.', 72.99, 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80', TRUE, 3, 3, NOW()),
('Jean Ripped Distressed', 'Jean déchiré effet usé. Style rebelle.', 94.99, 'https://images.unsplash.com/photo-1475178626620-a4d074967452', TRUE, 3, 1, NOW()),
('Pantalon Cargo Tech', 'Cargo moderne en tissu résistant. Multi-poches fonctionnelles.', 76.99, 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8', TRUE, 3, 2, NOW()),
('Jean Straight Dark', 'Jean coupe droite indigo foncé. Polyvalent et élégant.', 79.99, 'https://images.unsplash.com/photo-1542272604-787c3835535d', TRUE, 3, 3, NOW()),
('Sweatpants Fleece', 'Pantalon de survêtement en molleton épais. Confort optimal.', 54.99, 'https://images.unsplash.com/photo-1517583010307-3f789911b89c', TRUE, 3, 1, NOW()),
('Pantalon Workwear Navy', 'Pantalon style workwear avec renforts. Durabilité maximale.', 82.99, 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80', TRUE, 3, 2, NOW()),
('Jean Black Coated', 'Jean noir enduit aspect cuir. Look rock sophistiqué.', 99.99, 'https://images.unsplash.com/photo-1542272604-787c3835535d', TRUE, 3, 3, NOW()),

-- Vestes (IDs 51-65)
('Veste Bomber Urban', 'Veste bomber légère avec détails urbains. Style intemporel.', 99.99, 'https://images.unsplash.com/photo-1551028719-00167b16eac5', TRUE, 4, 3, NOW()),
('Parka Technique', 'Parka imperméable avec isolation thermique. Idéale pour l\'hiver.', 149.99, 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3', TRUE, 4, 1, NOW()),
('Veste Denim Classic', 'Veste en jean classique. Pièce essentielle du streetwear.', 89.99, 'https://images.unsplash.com/photo-1516257984-b1b4d707412e', TRUE, 4, 2, NOW()),
('Bomber MA-1 Kaki', 'Bomber militaire inspiré du MA-1. Style authentique.', 119.99, 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea', TRUE, 4, 3, NOW()),
('Veste Coach Nylon', 'Veste coach légère en nylon. Look sportswear classique.', 79.99, 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3', TRUE, 4, 1, NOW()),
('Blouson Cuir Synthétique', 'Blouson en cuir synthétique premium. Allure rock.', 134.99, 'https://images.unsplash.com/photo-1520975916090-3105956dac38', TRUE, 4, 2, NOW()),
('Veste Sherpa Beige', 'Veste en sherpa ultra douce. Chaleur et style.', 94.99, 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3', TRUE, 4, 3, NOW()),
('Parka Longue Noir', 'Parka longue avec capuche fourrure. Protection maximale.', 179.99, 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543', TRUE, 4, 1, NOW()),
('Veste Harrington Bordeaux', 'Veste Harrington classique. Élégance britannique.', 109.99, 'https://images.unsplash.com/photo-1551028719-00167b16eac5', TRUE, 4, 2, NOW()),
('Doudoune Puffer', 'Doudoune matelassée légère. Chaud sans volume.', 124.99, 'https://images.unsplash.com/photo-1548126032-079b99d45255', TRUE, 4, 3, NOW()),
('Veste Utility Multi-Poches', 'Veste utilitaire avec nombreuses poches. Fonctionnalité maximale.', 104.99, 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea', TRUE, 4, 1, NOW()),
('Blouson Aviateur', 'Blouson style aviateur avec col mouton. Look vintage.', 144.99, 'https://images.unsplash.com/photo-1520975916090-3105956dac38', TRUE, 4, 2, NOW()),
('Veste Coupe-Vent Tech', 'Veste technique imperméable et respirante. Performance outdoor.', 139.99, 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3', TRUE, 4, 3, NOW()),
('Veste Trucker Sherpa', 'Veste trucker avec doublure sherpa. Confort et chaleur.', 99.99, 'https://images.unsplash.com/photo-1516257984-b1b4d707412e', TRUE, 4, 1, NOW()),
('Parka Oversized', 'Parka oversize avec capuche XXL. Style statement.', 164.99, 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3', TRUE, 4, 2, NOW()),

-- Accessoires (IDs 66-80)
('Casquette Urban Logo', 'Casquette ajustable avec logo brodé. Style streetwear.', 24.99, 'https://images.unsplash.com/photo-1529958030586-3aae4ca485ff', TRUE, 5, 2, NOW()),
('Bonnet Essential', 'Bonnet en maille douce. Chaud et confortable.', 19.99, 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531', TRUE, 5, 1, NOW()),
('Casquette Dad Hat Beige', 'Dad hat en coton avec sangle réglable. Style décontracté.', 27.99, 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b', TRUE, 5, 3),
('Bonnet Fisherman Noir', 'Bonnet fisherman court. Look minimal.', 22.99, 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531', TRUE, 5, 1, NOW()),
('Casquette Snapback', 'Snapback avec visière plate. Classique hip-hop.', 29.99, 'https://images.unsplash.com/photo-1529958030586-3aae4ca485ff', TRUE, 5, 2, NOW()),
('Écharpe Tricot Gris', 'Écharpe en maille épaisse. Chaleur douce.', 34.99, 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9', TRUE, 5, 3),
('Bob Bucket Hat', 'Bob tendance en coton. Style festival.', 26.99, 'https://images.unsplash.com/photo-1529958030586-3aae4ca485ff', TRUE, 5, 1, NOW()),
('Casquette Trucker', 'Casquette trucker avec filet. Look vintage.', 24.99, 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b', TRUE, 5, 2, NOW()),
('Bandana Paisley', 'Bandana imprimé paisley. Accessoire polyvalent.', 12.99, 'https://images.unsplash.com/photo-1529958030586-3aae4ca485ff', TRUE, 5, 3),
('Casquette 5-Panel', 'Casquette 5 panels en nylon. Style technique.', 31.99, 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b', TRUE, 5, 1, NOW()),
('Bonnet Pompon', 'Bonnet avec pompon. Style hivernal fun.', 24.99, 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531', TRUE, 5, 2, NOW()),
('Casquette Corduroy', 'Casquette en velours côtelé. Texture premium.', 32.99, 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b', TRUE, 5, 3),
('Cache-Cou Polaire', 'Tour de cou en polaire. Protection maximale.', 17.99, 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9', TRUE, 5, 1, NOW()),
('Casquette Baseball Vintage', 'Casquette baseball effet vieilli. Look authentique.', 28.99, 'https://images.unsplash.com/photo-1529958030586-3aae4ca485ff', TRUE, 5, 2, NOW()),
('Bonnet Long Beanie', 'Bonnet long slouchy. Style décontracté.', 21.99, 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531', TRUE, 5, 3, NOW());

-- Insertion des stocks (produit_tailles) - Échantillon pour tous les produits
-- T-Shirts (1-20) - Stock varié
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
-- Produit 1-5
(1, 2, 15), (1, 3, 25), (1, 4, 20), (1, 5, 10),
(2, 3, 20), (2, 4, 30), (2, 5, 25), (2, 6, 15),
(3, 2, 10), (3, 3, 15), (3, 4, 12), (3, 5, 8),
(4, 2, 18), (4, 3, 22), (4, 4, 20), (4, 5, 12),
(5, 1, 8), (5, 2, 20), (5, 3, 30), (5, 4, 25), (5, 5, 15),
-- Produit 6-10
(6, 2, 12), (6, 3, 18), (6, 4, 15), (6, 5, 10),
(7, 3, 25), (7, 4, 30), (7, 5, 20), (7, 6, 12),
(8, 2, 8), (8, 3, 12), (8, 4, 10), (8, 5, 6),
(9, 2, 16), (9, 3, 24), (9, 4, 22), (9, 5, 14),
(10, 2, 14), (10, 3, 20), (10, 4, 18), (10, 5, 12),
-- Produit 11-15
(11, 3, 18), (11, 4, 22), (11, 5, 16), (11, 6, 10),
(12, 2, 10), (12, 3, 15), (12, 4, 12), (12, 5, 8),
(13, 2, 20), (13, 3, 28), (13, 4, 24), (13, 5, 16),
(14, 3, 22), (14, 4, 28), (14, 5, 22), (14, 6, 14),
(15, 2, 12), (15, 3, 18), (15, 4, 16), (15, 5, 10),
-- Produit 16-20
(16, 2, 14), (16, 3, 20), (16, 4, 18), (16, 5, 12),
(17, 2, 16), (17, 3, 22), (17, 4, 20), (17, 5, 14),
(18, 2, 10), (18, 3, 15), (18, 4, 12), (18, 5, 8),
(19, 2, 18), (19, 3, 26), (19, 4, 22), (19, 5, 14), (19, 6, 10),
(20, 2, 16), (20, 3, 24), (20, 4, 20), (20, 5, 12);

-- Sweats (21-35)
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
(21, 2, 12), (21, 3, 20), (21, 4, 18), (21, 5, 15), (21, 6, 10),
(22, 3, 18), (22, 4, 22), (22, 5, 16),
(23, 3, 16), (23, 4, 22), (23, 5, 18), (23, 6, 12),
(24, 2, 10), (24, 3, 16), (24, 4, 14), (24, 5, 10),
(25, 3, 14), (25, 4, 18), (25, 5, 14), (25, 6, 8),
(26, 2, 8), (26, 3, 14), (26, 4, 12), (26, 5, 8),
(27, 3, 20), (27, 4, 26), (27, 5, 20), (27, 6, 12),
(28, 2, 12), (28, 3, 18), (28, 4, 16), (28, 5, 12),
(29, 3, 16), (29, 4, 20), (29, 5, 16), (29, 6, 10),
(30, 2, 14), (30, 3, 20), (30, 4, 18), (30, 5, 12),
(31, 3, 10), (31, 4, 14), (31, 5, 12), (31, 6, 8),
(32, 2, 16), (32, 3, 22), (32, 4, 18), (32, 5, 12),
(33, 3, 18), (33, 4, 24), (33, 5, 20), (33, 6, 12),
(34, 3, 12), (34, 4, 16), (34, 5, 12), (34, 6, 8),
(35, 2, 14), (35, 3, 20), (35, 4, 18), (35, 5, 14);

-- Pantalons (36-50)
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
(36, 2, 10), (36, 3, 15), (36, 4, 20), (36, 5, 12),
(37, 2, 14), (37, 3, 22), (37, 4, 18), (37, 5, 16), (37, 6, 10),
(38, 2, 12), (38, 3, 18), (38, 4, 22), (38, 5, 14),
(39, 2, 16), (39, 3, 24), (39, 4, 20), (39, 5, 14), (39, 6, 10),
(40, 2, 14), (40, 3, 20), (40, 4, 18), (40, 5, 12),
(41, 2, 18), (41, 3, 26), (41, 4, 22), (41, 5, 16),
(42, 3, 16), (42, 4, 24), (42, 5, 20), (42, 6, 12),
(43, 2, 12), (43, 3, 18), (43, 4, 22), (43, 5, 16), (43, 6, 10),
(44, 2, 14), (44, 3, 20), (44, 4, 18), (44, 5, 12),
(45, 2, 10), (45, 3, 14), (45, 4, 16), (45, 5, 10),
(46, 2, 16), (46, 3, 22), (46, 4, 20), (46, 5, 14), (46, 6, 10),
(47, 2, 12), (47, 3, 18), (47, 4, 22), (47, 5, 14),
(48, 2, 18), (48, 3, 26), (48, 4, 22), (48, 5, 16), (48, 6, 12),
(49, 2, 14), (49, 3, 20), (49, 4, 18), (49, 5, 12),
(50, 2, 8), (50, 3, 12), (50, 4, 14), (50, 5, 10);

-- Vestes (51-65)
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
(51, 3, 10), (51, 4, 15), (51, 5, 12),
(52, 3, 8), (52, 4, 12), (52, 5, 10), (52, 6, 6),
(53, 2, 12), (53, 3, 16), (53, 4, 14), (53, 5, 10),
(54, 3, 10), (54, 4, 14), (54, 5, 12), (54, 6, 8),
(55, 2, 14), (55, 3, 20), (55, 4, 16), (55, 5, 12),
(56, 3, 8), (56, 4, 12), (56, 5, 10),
(57, 2, 12), (57, 3, 18), (57, 4, 16), (57, 5, 10),
(58, 3, 6), (58, 4, 10), (58, 5, 8), (58, 6, 6),
(59, 2, 10), (59, 3, 14), (59, 4, 12), (59, 5, 8),
(60, 3, 8), (60, 4, 12), (60, 5, 10), (60, 6, 6),
(61, 2, 12), (61, 3, 16), (61, 4, 14), (61, 5, 10),
(62, 3, 6), (62, 4, 10), (62, 5, 8),
(63, 3, 10), (63, 4, 14), (63, 5, 12), (63, 6, 8),
(64, 2, 12), (64, 3, 16), (64, 4, 14), (64, 5, 10),
(65, 3, 8), (65, 4, 12), (65, 5, 10), (65, 6, 6);

-- Accessoires (66-80) - Taille unique (M)
INSERT INTO produit_tailles (produit_id, taille_id, stock) VALUES
(66, 3, 50), (67, 3, 40), (68, 3, 45), (69, 3, 38), (70, 3, 42),
(71, 3, 35), (72, 3, 48), (73, 3, 44), (74, 3, 55), (75, 3, 40),
(76, 3, 36), (77, 3, 42), (78, 3, 38), (79, 3, 46), (80, 3, 40);

-- Insertion des adresses
INSERT INTO adresses (rue, ville, code_postal, pays, adresse_principale, utilisateur_id) VALUES
('15 Rue de la République', 'Paris', '75001', 'France', TRUE, 2),
('42 Avenue des Champs', 'Lyon', '69001', 'France', TRUE, 3),
('8 Boulevard Victor Hugo', 'Paris', '75015', 'France', FALSE, 2),
('23 Rue Pasteur', 'Marseille', '13001', 'France', TRUE, 4),
('10 Avenue de la Liberté', 'Toulouse', '31000', 'France', TRUE, 5),
('56 Rue du Commerce', 'Nantes', '44000', 'France', TRUE, 6),
('78 Boulevard Gambetta', 'Bordeaux', '33000', 'France', TRUE, 7),
('34 Rue Jean Jaurès', 'Lille', '59000', 'France', TRUE, 8),
('91 Avenue Wilson', 'Nice', '06000', 'France', TRUE, 9),
('67 Rue Lafayette', 'Strasbourg', '67000', 'France', TRUE, 10);

-- Insertion des commandes
INSERT INTO commandes (utilisateur_id, adresse_id, total, statut) VALUES
(2, 1, 119.97, 'VALIDEE'),
(3, 2, 249.96, 'EXPEDIEE'),
(4, 4, 159.98, 'LIVREE'),
(5, 5, 79.99, 'EN_ATTENTE'),
(2, 3, 184.97, 'VALIDEE'),
(6, 6, 134.97, 'EXPEDIEE'),
(7, 7, 299.95, 'VALIDEE'),
(8, 8, 89.98, 'LIVREE'),
(9, 9, 219.97, 'EN_ATTENTE'),
(10, 10, 149.98, 'VALIDEE');

-- Insertion des produits de commandes
INSERT INTO commande_produits (commande_id, produit_id, taille_id, quantite, prix_unitaire) VALUES
-- Commande 1
(1, 1, 3, 2, 29.99),
(1, 21, 4, 1, 59.99),
-- Commande 2
(2, 36, 4, 1, 79.99),
(2, 51, 4, 1, 99.99),
(2, 22, 3, 1, 54.99),
(2, 4, 3, 1, 27.99),
-- Commande 3
(3, 2, 4, 2, 34.99),
(3, 37, 3, 1, 49.99),
(3, 68, 3, 1, 27.99),
-- Commande 4
(4, 52, 4, 1, 149.99),
-- Commande 5
(5, 23, 5, 1, 64.99),
(5, 6, 3, 1, 42.99),
(5, 10, 3, 2, 28.99),
-- Commande 6
(6, 38, 4, 1, 84.99),
(6, 70, 3, 2, 29.99),
-- Commande 7
(7, 53, 4, 1, 89.99),
(7, 24, 4, 1, 69.99),
(7, 40, 3, 1, 74.99),
(7, 15, 4, 1, 39.99),
-- Commande 8
(8, 5, 3, 2, 24.99),
(8, 68, 3, 1, 27.99),
-- Commande 9
(9, 54, 4, 1, 119.99),
(9, 25, 4, 1, 62.99),
(9, 11, 4, 1, 38.99),
-- Commande 10
(10, 56, 4, 1, 134.99),
(10, 67, 3, 1, 19.99);
