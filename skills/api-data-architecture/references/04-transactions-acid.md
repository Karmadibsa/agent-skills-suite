# 04 — Transactions et garanties ACID

Statut : référentiel Données & API · Skill : api-data-architecture.

## 1. Les quatre garanties

| Garantie | Ce qu'elle promet | Ce qui casse sans elle |
| --- | --- | --- |
| Atomicité | Toutes les écritures d'une transaction réussissent ensemble ou aucune n'est appliquée | Commande enregistrée mais stock non décrémenté |
| Cohérence | La base passe d'un état valide à un autre (contraintes, clés étrangères, règles) | Montant TTC différent de HT + TVA |
| Isolation | Des transactions concurrentes ne voient pas les états intermédiaires des autres, selon le niveau choisi | Deux utilisateurs réservent la dernière place |
| Durabilité | Une transaction validée survit à une panne | Paiement confirmé puis perdu au redémarrage |

Sources : T. Haerder et A. Reuter, « Principles of transaction-oriented database recovery », ACM Computing Surveys, 1983, [doi:10.1145/289.291](https://doi.org/10.1145/289.291) [N2] ; H. Berenson et al., « A Critique of ANSI SQL Isolation Levels », SIGMOD 1995, [doi:10.1145/223784.223785](https://doi.org/10.1145/223784.223785) [N2] ; documentation officielle [PostgreSQL](https://www.postgresql.org/docs/current/transaction-iso.html) et [SQLite](https://www.sqlite.org/isolation.html) [N3].

## 2. Délimiter une transaction

**Règle** : une transaction couvre **une seule opération métier** et tout ce qui doit réussir ou échouer avec elle — ni plus, ni moins [N4].

- Commencer la transaction le plus tard possible et la valider le plus tôt possible : elle doit durer quelques millisecondes.
- Y mettre : les lectures dont dépend la décision, et toutes les écritures liées (commande + lignes + mouvement de stock).
- **Ne jamais y mettre** : un appel réseau (API de paiement, e-mail, webhook), une attente d'action de l'utilisateur, un traitement long. Une transaction ouverte pendant un appel réseau bloque des verrous et ne peut pas annuler l'effet externe.
- Effets externes après validation : écrire l'intention dans une table d'attente dans la même transaction, puis la traiter ensuite (motif « outbox », voir [microservices.io](https://microservices.io/patterns/data/transactional-outbox.html)) [N4].

```sql
BEGIN;
  SELECT stock FROM products WHERE id = $1 FOR UPDATE;   -- verrouille la ligne lue
  -- vérifier stock >= quantité dans l'application, sinon ROLLBACK
  INSERT INTO orders (...) VALUES (...);
  INSERT INTO order_lines (...) VALUES (...);
  UPDATE products SET stock = stock - $2 WHERE id = $1;
  INSERT INTO outbox (type, payload) VALUES ('order_confirmed', ...);  -- e-mail envoyé plus tard
COMMIT;
```

## 3. Niveaux d'isolation

### PostgreSQL

| Niveau | Comportement | Quand l'utiliser |
| --- | --- | --- |
| Read Committed (par défaut) | Chaque requête voit les données validées au moment où elle démarre | La majorité des écritures simples, avec verrous explicites quand une décision dépend d'une lecture |
| Repeatable Read | Toute la transaction voit un instantané figé | Rapports et calculs qui lisent plusieurs fois les mêmes données |
| Serializable | Résultat équivalent à une exécution l'une après l'autre ; peut échouer avec l'erreur `40001` | Règles métier complexes entre plusieurs lignes ; **prévoir une relance automatique** de la transaction en cas d'échec |

### SQLite

- Les transactions sont sérialisables : un seul écrivain à la fois.
- Activer le mode WAL (`PRAGMA journal_mode = WAL`) pour que les lectures ne bloquent pas l'écriture ([documentation](https://www.sqlite.org/wal.html)) [N3].
- Ouvrir les transactions d'écriture avec `BEGIN IMMEDIATE` pour prendre le verrou d'écriture dès le début et éviter les erreurs « database is locked » en cours de route ; régler `PRAGMA busy_timeout` ([documentation](https://www.sqlite.org/lang_transaction.html)) [N3].

## 4. Accès concurrents : choisir le bon verrou

| Situation | Approche | Mise en œuvre |
| --- | --- | --- |
| Conflits rares, édition par un utilisateur (fiche, profil) | Verrouillage optimiste | Colonne `version` ou en-tête `ETag` ; `UPDATE … WHERE id = $1 AND version = $2` ; si 0 ligne modifiée, renvoyer 409 ou 412 (fiche `02`) |
| Conflits fréquents sur une ressource rare (stock, place, solde) | Verrouillage pessimiste | `SELECT … FOR UPDATE` dans une transaction courte (PostgreSQL), `BEGIN IMMEDIATE` (SQLite) |
| Unicité métier (e-mail, référence) | Contrainte en base | Index `UNIQUE` : la base tranche, l'application traduit l'erreur en message clair |
| Incrément simple | Opération atomique | `UPDATE … SET stock = stock - 1 WHERE stock > 0` plutôt que lire puis écrire |

## 5. Requêtes rejouées sans double écriture

Un réseau instable fait renvoyer des requêtes. Toute création ou paiement doit être **idempotent** [N4] :

- clé d'idempotence fournie par le client (`Idempotency-Key`, fiche `02`), enregistrée avec le résultat dans la même transaction que l'écriture ;
- si la clé existe déjà, renvoyer le résultat enregistré sans réécrire ;
- ou contrainte d'unicité sur un identifiant métier fourni par le client.

## 6. Ce que la base doit garantir, pas l'application

- Clés étrangères, `NOT NULL`, `CHECK` et `UNIQUE` déclarés dans le schéma (fiche `01`) : une règle seulement vérifiée dans le code finit toujours par être contournée [N4].
- Montants en type décimal exact, jamais en flottant (fiche `01`).
- Activer les clés étrangères dans SQLite (`PRAGMA foreign_keys = ON`), désactivées par défaut.

## 7. Checklist

| N° | Point de contrôle | Critère |
| --- | --- | --- |
| 1 | Périmètre | Chaque transaction couvre une seule opération métier, toutes ses écritures liées |
| 2 | Durée | Aucun appel réseau, aucune attente d'utilisateur à l'intérieur d'une transaction |
| 3 | Effets externes | E-mails, webhooks et paiements déclenchés après validation (outbox ou file d'attente) |
| 4 | Concurrence | Verrou optimiste ou pessimiste choisi explicitement pour chaque ressource disputée |
| 5 | Isolation | Niveau documenté ; relance automatique prévue si `Serializable` |
| 6 | Idempotence | Créations et paiements protégés contre le rejeu |
| 7 | Contraintes | Règles d'intégrité déclarées en base ; `foreign_keys = ON` sous SQLite |
| 8 | Test | Un test de concurrence (deux écritures simultanées sur la même ressource) prouve l'absence de double écriture |
