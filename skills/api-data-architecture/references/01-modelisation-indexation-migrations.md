# 01 — Modélisation Relationnelle, Indexation & Migrations Sûres

## Sources & Standards Référents

- Edgar F. Codd : A Relational Model of Data for Large Shared Data Banks (3e Forme Normale et Théorie Relationnelle).

- [RFC 9562](https://www.rfc-editor.org/rfc/rfc9562.html) : Universally Unique IDentifiers (UUIDs), dont UUIDv7.

- ISO 8601-1:2019 : Date and time — Representation for information interchange (UTC Standard).

- Martin Fowler : Refactoring Databases: Evolutionary Database Design (Pattern Expand-Contract).

## 1. Normalisation Relationnelle Pragmatique (3NF)

### Principe [N2]

Structurer les tables en 3e forme normale (3NF) pour éviter la redondance et les anomalies de mise à jour. Avec plusieurs clés candidates qui se chevauchent, viser la forme de Boyce-Codd (BCNF). Chaque fait métier a un seul endroit qui fait foi.

Dénormaliser seulement de façon voulue et documentée (ex. capture immuable d'un prix unitaire et d'un total sur une ligne de facture au moment de sa validation pour préserver l'historique comptable face aux évolutions ultérieures du catalogue produits).

### Découplage Identifiant / Libellé [N4]

- Clé primaire technique qui ne change jamais. Pour des identifiants créés côté client, exposés dans des URL ou synchronisés, préférer UUIDv7 (trié par date, bon pour les index B-Tree) ou UUIDv4. Un entier auto-incrémenté reste acceptable pour une base locale simple. Ne jamais utiliser une donnée métier modifiable (e-mail, code projet, nom) comme clé primaire.

- Horodatage : `created_at` et `updated_at` sur les tables métier, en UTC, au format ISO 8601 / RFC 3339 dans les API et le JSON (`YYYY-MM-DDTHH:mm:ssZ`).

## 2. Typage Strict & Intégrité au Niveau Base de Données

### Montants Financiers & Mesures Exactes [N4]

- Pas de type à virgule flottante (FLOAT, DOUBLE, REAL) pour l'argent ou un comptage exact : l'arrondi binaire fausse les résultats (`0.1 + 0.2 = 0.30000000000000004`).

- Stocker :

- Soit sous forme d'entiers stricts représentant la plus petite fraction monétaire (INTEGER / BIGINT en centimes : 2750 pour 27,50 €).

- Soit via des types décimaux exacts à échelle fixe (DECIMAL(12, 2) ou NUMERIC).

### Verrous d'Intégrité Déclarative [N2]

- `NOT NULL` sur les champs obligatoires ; `NULL` seulement avec une raison métier (ex. date de naissance non renseignée).

- Déclarer les clés étrangères (`FOREIGN KEY`).

- `ON DELETE RESTRICT` par défaut, pour protéger l'historique comptable. `ON DELETE CASCADE` convient aux compositions strictes (les lignes d'un panier brouillon supprimé).

- Faire porter les règles métier par le schéma avec des contraintes UNIQUE (ex. emails normalisés) et CHECK (ex. CHECK (amount >= 0)).

## 3. Stratégie d'Indexation Ciblée [N4]

### Règles Opérationnelles (DO)

- Indexer les clés étrangères (user_id, order_id). Note : PostgreSQL ne crée pas automatiquement d'index sur les clés étrangères (contrairement aux clés primaires).

- Indexer les colonnes à fort taux de filtrage (status, created_at) et les colonnes fréquemment utilisées pour les triages applicatifs.

- Mettre en place des index composites ordonnés selon la sélectivité des requêtes : (tenant_id, status, created_at DESC).

- Vérifier les requêtes critiques avec `EXPLAIN` / `EXPLAIN ANALYZE` (fiche `05`).

### Interdits (DON'T)

- Ne pas indexer aveuglément l'ensemble des colonnes d'une table (dégradation directe des performances d'écriture INSERT/UPDATE et surcoût de stockage).

- Éviter `SELECT *` dans le code de l'application : nommer les colonnes permet les index couvrants (Index-Only Scan).

## 4. Protocole de Migrations Sûres Sans Perte de Données (Expand-Contract) [N4]

### Règles

- Scripts versionnés et numérotés (`001_init.sql`, `002_add_budget_notes.sql`), avec montée et retour arrière. Quand un retour arrière ne peut pas recréer les données, le dire : le retour passe par la sauvegarde. Ne pas modifier le schéma de production à la main.

- Sauvegarder avant la migration (copie horodatée, ex. `backup-before-migration-v2.sqlite`).

- Expand-Contract (changement en parallèle), quand plusieurs versions du code tournent sur la même base ou qu'aucune interruption n'est permise. Une application locale mise à jour d'un bloc peut se contenter d'une sauvegarde et d'une migration testée.

- Phase 1 (Expand) : Ajouter la nouvelle colonne ou table à côté de l'existante.

- Phase 2 (Migrate) : Copier et synchroniser les données existantes.

- Phase 3 (Write/Read) : Basculer les écritures puis les lectures applicatives sur le nouveau champ.

- Phase 4 (Contract) : Supprimer l'ancienne structure dans une version de déploiement ultérieure.

- Contexte d'application (Mono-Utilisateur Local vs Serveur Multi-Utilisateurs) :

- Application locale mono-utilisateur (Tauri / Electron / PWA avec SQLite) : activer `PRAGMA foreign_keys = ON` sur chaque connexion, passer en PRAGMA journal_mode = WAL avec un busy_timeout approprié et des transactions d'écriture en BEGIN IMMEDIATE. Réaliser la sauvegarde pré-migration via VACUUM INTO 'backup.sqlite' (ou l'API Online Backup) pour garantir une copie à chaud cohérente incluant le journal WAL.

- Serveur multi-utilisateurs en production (PostgreSQL) : Appliquer le pattern complet Expand-Contract sur plusieurs versions pour garantir zéro interruption de service. Prendre en compte la gestion MVCC (maintenance de l'autovacuum), implémenter la ré-exécution (retries) des transactions sur erreur de sérialisation (SQLSTATE 40001) et vérifier la prise de verrous de table exclusive lors des DDL (ALTER TABLE) sur gros volumes avant exécution.

### Interdits (DON'T)

- Exécuter `DROP TABLE`, `DROP COLUMN` ou `ALTER TABLE ... RENAME` sur des données réelles sans sauvegarde vérifiée ni, avec plusieurs versions en service, phase de transition.

### 4.2 Pipeline Sécurisé d'Import de Fichiers Externes (CSV, OFX, JSON)

- Pré-validation & Détection automatique : Valider et détecter automatiquement l'encodage (UTF-8 / ISO-8859-1) et les délimiteurs avant toute écriture en base de données.

- Étape de prévisualisation (Dry-Run) : Afficher à l'utilisateur un résumé précis avant validation finale (ex. 42 nouvelles lignes prêtes, 3 doublons ignorés, 2 lignes en erreur avec numéro de ligne et raison claire).

- Idempotence des imports : Calculer une empreinte unique (hash déterministe sur date + montant + libellé normalisé + compte) pour empêcher l'import en doublon d'un même fichier ou relevé bancaire.

- Isolation transactionnelle & Gestion des rejets : Valider et intégrer les lignes saines sans bloquer l'ensemble du fichier (sauf erreur structurelle globale), et permettre l'export des lignes rejetées pour correction.

## 5. Grille de Validation QA

| # | Point de Contrôle | Invariant Technique | Statut Validé |
| --- | --- | --- | --- |
| 01 | Typage financier | Pas de FLOAT/DOUBLE ; entier (centimes) ou DECIMAL. | ☐ |
| 02 | Horodatage | `created_at` et `updated_at` en UTC (ISO 8601). | ☐ |
| 03 | Clés primaires | Immuables ; aucune donnée métier modifiable. | ☐ |
| 04 | Intégrité référentielle | Clés étrangères déclarées, `RESTRICT` par défaut, `CASCADE` réservé aux compositions strictes. | ☐ |
| 05 | Index | Clés étrangères et filtres fréquents indexés ; pas d'index redondants. | ☐ |
| 06 | Migration | Changement destructif fait selon la section 4. | ☐ |
| 07 | Sauvegarde et retour | Sauvegarde faite et vérifiée avant le script. | ☐ |
| 08 | Imports | Prévisualisation affichée ; empreinte contre les doublons. | ☐ |
