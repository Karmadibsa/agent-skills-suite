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

- Index composite calé sur la requête, dans l'ordre égalité → tri → plage (détail : fiche `05`, `[DB-02]`) : `(tenant_id, status, created_at DESC)`.

- Vérifier les requêtes critiques avec `EXPLAIN` / `EXPLAIN ANALYZE` (fiche `05`).

### Interdits (DON'T)

- Ne pas indexer aveuglément l'ensemble des colonnes d'une table (dégradation directe des performances d'écriture INSERT/UPDATE et surcoût de stockage).

- Éviter `SELECT *` dans le code de l'application : nommer les colonnes permet les index couvrants (Index-Only Scan).

## 4. Protocole de Migrations Sûres Sans Perte de Données (Expand-Contract) [N4]

### Règles

- Scripts versionnés et numérotés (`001_init.sql`, `002_add_orders_note.sql`), avec montée et retour arrière. Quand un retour arrière ne peut pas recréer les données, le dire : le retour passe par la sauvegarde. Ne pas modifier le schéma de production à la main.
- Suivre l'outil de migration déjà présent dans le projet (Prisma, Alembic, Diesel, Flyway…) plutôt que d'en ajouter un.
- Sauvegarder avant la migration (copie horodatée ; méthode et essai de restauration : `maintenance-incident` fiche `01`).
- Expand-Contract (changement en parallèle), quand plusieurs versions du code tournent sur la même base ou qu'aucune interruption n'est permise. Une application locale mise à jour d'un bloc peut se contenter d'une sauvegarde et d'une migration testée.
  1. Expand : ajouter la nouvelle colonne ou table à côté de l'existante.
  2. Migrate : copier les données existantes, par lots si la table est grande.
  3. Basculer les écritures, puis les lectures.
  4. Contract : supprimer l'ancienne structure dans un déploiement ultérieur.

### Ajouter une colonne : exemple fictif

```sql
-- 002_add_orders_note.up.sql
ALTER TABLE orders ADD COLUMN note TEXT;                             -- nullable : rien à remplir
ALTER TABLE orders ADD COLUMN currency TEXT NOT NULL DEFAULT 'EUR';  -- NOT NULL exige une valeur par défaut
-- 002_add_orders_note.down.sql (perd ce qui a été saisi depuis la montée)
ALTER TABLE orders DROP COLUMN note;
ALTER TABLE orders DROP COLUMN currency;
```

### SQLite

- À chaque connexion : `PRAGMA foreign_keys = ON` et `busy_timeout` ; mode `journal_mode = WAL` ; écritures en `BEGIN IMMEDIATE`.
- `ADD COLUMN` refuse `PRIMARY KEY`, `UNIQUE`, un défaut `CURRENT_TIMESTAMP` et un `NOT NULL` sans défaut.
- Changer un type, une contrainte `CHECK` ou `UNIQUE`, ou une clé : reconstruire la table selon la [procédure officielle en 12 étapes](https://www.sqlite.org/lang_altertable.html). En bref : `foreign_keys = OFF` **avant** la transaction ; créer la nouvelle table, copier, supprimer l'ancienne, renommer la nouvelle ; recréer index, déclencheurs et vues ; `PRAGMA foreign_key_check` ; valider puis réactiver. Ne pas renommer l'ancienne table en premier : les références des autres tables suivraient le renommage.

### PostgreSQL

- La plupart des `ALTER TABLE` prennent un verrou `ACCESS EXCLUSIVE` : poser `SET lock_timeout = '5s'` avant, et relancer plutôt que bloquer le service.
- `ADD COLUMN` avec un défaut constant ne réécrit pas la table ; un défaut volatil (`clock_timestamp()`) la réécrit ([doc](https://www.postgresql.org/docs/current/sql-altertable.html)).
- Index sur une table en service : `CREATE INDEX CONCURRENTLY`, hors transaction. En cas d'échec il reste un index `INVALID` à supprimer ([doc](https://www.postgresql.org/docs/current/sql-createindex.html)).
- Contrainte `CHECK` ou clé étrangère sur une grosse table : l'ajouter `NOT VALID`, puis `VALIDATE CONSTRAINT`.
- Transactions `Serializable` : relancer sur l'erreur `40001` (fiche `04`).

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
