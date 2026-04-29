-- Usage: psql -U postgres -d postgres -f /home/anita/Documents/itu_lesson/S6/Projet/credit_erp/data/script.sql
SELECT pg_terminate_backend(pid)
FROM pg_stat_activity
WHERE datname = 'vente_credit_db' AND pid <> pg_backend_pid();

DROP DATABASE IF EXISTS vente_credit_db;
CREATE DATABASE vente_credit_db;

-- Se connecter a la nouvelle base
\c vente_credit_db

-- =========================
-- TABLES DE BASE
-- =========================

CREATE TABLE clients (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(100),
    prenom VARCHAR(100),
    cin VARCHAR(50) UNIQUE,
    telephone VARCHAR(20),
    adresse TEXT
);

CREATE TABLE fournisseurs (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(100),
    emplacement TEXT,
    telephone VARCHAR(20)
);

CREATE TABLE statuts (
    id SERIAL PRIMARY KEY,
    statut VARCHAR(50) UNIQUE
);

CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(100)
);

-- =========================
-- PRODUITS / PACKS
-- =========================

CREATE TABLE produits (
    id SERIAL PRIMARY KEY,
    categorie_id int REFERENCES categories(id),
    nom VARCHAR(150),
    description TEXT
);

CREATE TABLE packs (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(150),
    description TEXT
);

CREATE TABLE ligne_packs (
    id SERIAL PRIMARY KEY,
    pack_id int REFERENCES packs(id) ON DELETE CASCADE,
    produit_id int REFERENCES produits(id),
    quantite int NOT NULL CHECK (quantite > 0)
);

-- =========================
-- COMMANDES
-- =========================

CREATE TABLE commandes (
    id SERIAL PRIMARY KEY,
    client_id int REFERENCES clients(id),
    statut_id int REFERENCES statuts(id),
    montant_estime NUMERIC(12,2),
    commentaire TEXT,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE detail_commandes (
    id SERIAL PRIMARY KEY,
    commande_id int REFERENCES commandes(id) ON DELETE CASCADE,
    produit_id int REFERENCES produits(id),
    pack_id int REFERENCES packs(id),
    description TEXT,
    budget_unitaire_client NUMERIC(12,2),
    prix_unitaire_prevu NUMERIC(12,2),
    quantite int NOT NULL CHECK (quantite > 0),
    CHECK (
        (produit_id IS NOT NULL)::int +
        (pack_id IS NOT NULL)::int +
        (description IS NOT NULL)::int = 1
    )
);

-- =========================
-- ACHATS
-- =========================

CREATE TABLE achats (
    id SERIAL PRIMARY KEY,
    fournisseur_id int REFERENCES fournisseurs(id),
    commande_id int REFERENCES commandes(id),
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ligne_achats (
    id SERIAL PRIMARY KEY,
    achat_id int REFERENCES achats(id) ON DELETE CASCADE,
    produit_id int REFERENCES produits(id),
    pack_id int REFERENCES packs(id),
    quantite int NOT NULL CHECK (quantite > 0),
    prix_unitaire NUMERIC(12,2) NOT NULL,
    CHECK (
        (produit_id IS NOT NULL)::int +
        (pack_id IS NOT NULL)::int = 1
    )
);

-- =========================
-- CREDIT / CONTRAT
-- =========================

CREATE TABLE frequence_paiements (
    id SERIAL PRIMARY KEY,
    frequence VARCHAR(50) UNIQUE
);

CREATE TABLE contrats (
    id SERIAL PRIMARY KEY,
    client_id int NOT NULL REFERENCES clients(id),
    commande_id int REFERENCES commandes(id),
    montant_total NUMERIC(12,2) NOT NULL,
    reste_a_payer NUMERIC(12,2) NOT NULL,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    frequence_paiement_id int REFERENCES frequence_paiements(id),
    jour_du_mois int,
    jour_semaine int,
    fin_du_mois BOOLEAN,
    statut_id int REFERENCES statuts(id)
);

CREATE TABLE detail_contrat_ventes (
    id SERIAL PRIMARY KEY,
    contrat_id int REFERENCES contrats(id) ON DELETE CASCADE,
    produit_id int REFERENCES produits(id),
    pack_id int REFERENCES packs(id),
    quantite int NOT NULL CHECK (quantite > 0),
    prix_unitaire_vente NUMERIC(12,2) NOT NULL,
    CHECK (
        (produit_id IS NOT NULL)::int +
        (pack_id IS NOT NULL)::int = 1
    )
);

-- =========================
-- ECHEANCES / PAIEMENTS
-- =========================

CREATE TABLE echeances (
    id SERIAL PRIMARY KEY,
    contrat_id int REFERENCES contrats(id) ON DELETE CASCADE,
    date_prevue DATE NOT NULL,
    date_paiement_reel DATE,
    montant_prevu NUMERIC(12,2) NOT NULL,
    montant_paye NUMERIC(12,2) DEFAULT 0,
    statut_id int REFERENCES statuts(id)
);

CREATE TABLE paiement_types (
    id SERIAL PRIMARY KEY,
    type VARCHAR(50)
);

CREATE TABLE paiements (
    id SERIAL PRIMARY KEY,
    echeance_id int REFERENCES echeances(id) ON DELETE CASCADE,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    montant NUMERIC(12,2) NOT NULL,
    paiement_type_id int REFERENCES paiement_types(id),
    statut_id int REFERENCES statuts(id)
);

-- =========================
-- PARAMETRES
-- =========================

CREATE TABLE parametres (
    id SERIAL PRIMARY KEY,
    code VARCHAR(100) UNIQUE,
    valeur VARCHAR(100)
);

-- =========================
-- STOCK
-- =========================

CREATE TABLE type_mouvement_stocks (
    id SERIAL PRIMARY KEY,
    source VARCHAR(50)
);

CREATE TABLE mouvement_stocks (
    id SERIAL PRIMARY KEY,
    produit_id int REFERENCES produits(id),
    quantite int NOT NULL,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    type_mouvement_id int REFERENCES type_mouvement_stocks(id)
);

-- =========================
-- INDEX
-- =========================

CREATE INDEX idx_commandes_client ON commandes(client_id);
CREATE INDEX idx_contrats_client ON contrats(client_id);
CREATE INDEX idx_echeances_contrat ON echeances(contrat_id);
CREATE INDEX idx_paiements_echeance ON paiements(echeance_id);

INSERT intO clients (nom, prenom, cin, telephone, adresse) VALUES
('Rakoto', 'Jean', 'CIN001', '0341234567', 'Antananarivo'),
('Rabe', 'Marie', 'CIN002', '0327654321', 'Fianarantsoa'),
('Andrianina', 'Paul', 'CIN003', '0331122334', 'Toamasina');

INSERT intO fournisseurs (nom, emplacement, telephone) VALUES
('Tech Mada', 'Analakely', '0340001111'),
('Global Electronique', 'Behoririka', '0332223333');

INSERT intO statuts (statut) VALUES
('EN_ATTENTE'),
('VALIDE'),
('ANNULE'),
('PAYE');

INSERT intO categories (nom) VALUES
('Electronique'),
('Accessoire');

INSERT intO produits (categorie_id, nom, description) VALUES
(1, 'Smartphone Samsung A14', 'Telephone Android'),
(1, 'Ordinateur Portable HP', 'Laptop 8Go RAM'),
(2, 'Chargeur Universel', 'Charge rapide'),
(2, 'Ecouteurs Bluetooth', 'Sans fil');

INSERT intO packs (nom, description) VALUES
('Pack Smartphone', 'Smartphone + accessoires'),
('Pack Bureau', 'Ordinateur + accessoires');

INSERT intO ligne_packs (pack_id, produit_id, quantite) VALUES
(1, 1, 1), -- smartphone
(1, 3, 1), -- chargeur
(1, 4, 1), -- ecouteurs

(2, 2, 1), -- laptop
(2, 3, 1); -- chargeur

INSERT intO commandes (client_id, statut_id, montant_estime, commentaire)
VALUES (1, 1, 1500000, 'Commande test client Rakoto');

INSERT intO detail_commandes 
(commande_id, produit_id, pack_id, description, budget_unitaire_client, prix_unitaire_prevu, quantite)
VALUES
-- Produit seul
(1, 1, NULL, NULL, 300000, 280000, 1),

-- Pack
(1, NULL, 1, NULL, 400000, 380000, 1),

-- Description libre
(1, NULL, NULL, 'Table en bois sur mesure', 200000, 180000, 1);

INSERT intO achats (fournisseur_id, commande_id)
VALUES (1, 1);

INSERT intO ligne_achats (achat_id, produit_id, pack_id, quantite, prix_unitaire)
VALUES
(1, 1, NULL, 1, 250000),
(1, NULL, 1, 1, 350000);

INSERT intO frequence_paiements (frequence) VALUES
('MENSUEL'),
('HEBDOMADAIRE');

INSERT intO contrats 
(client_id, commande_id, montant_total, reste_a_payer, frequence_paiement_id, jour_du_mois, statut_id)
VALUES
(1, 1, 1500000, 1500000, 1, 5, 1);

INSERT intO detail_contrat_ventes 
(contrat_id, produit_id, pack_id, quantite, prix_unitaire_vente)
VALUES
(1, 1, NULL, 1, 300000),
(1, NULL, 1, 1, 400000);