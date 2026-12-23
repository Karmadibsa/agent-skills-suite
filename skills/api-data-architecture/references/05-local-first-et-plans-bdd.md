---
title: Bases de données (plans d'exécution) et architecture Local-First
issues: "#138, #140"
---

# Plans d'exécution BDD & souveraineté Local-First

## 1. Indexation et plans d'exécution (`[DB-01..03]`)

- **[DB-01] Mesurer avec `EXPLAIN` avant d'optimiser** [N4] : sur toute requête lente ou critique (> 10 000 lignes estimées), lire `EXPLAIN QUERY PLAN` (SQLite) ou `EXPLAIN ANALYZE` (PostgreSQL) pour repérer les parcours séquentiels (*full table scan*) non voulus.
- **[DB-02] Index composites ordonnés (égalité → tri → plage)** [N4] : d'abord les colonnes filtrées par `=`, puis celles du `ORDER BY`, puis les plages (`>`, `<`, `BETWEEN`). Une plage placée avant le tri oblige la base à trier ensuite ; si la plage est très sélective, comparer les deux ordres avec `EXPLAIN`. Éviter de multiplier les index sur des tables à forte fréquence d'écriture sans mesure.
- **[DB-03] Intégrité portée par le moteur & zéro N+1** [N4] : poser `NOT NULL`, `CHECK`, `UNIQUE` et `FOREIGN KEY` en base (même quand l'ORM valide déjà), et charger les relations par jointure ou requête groupée (`IN`) plutôt qu'en boucle.

## 2. Local-First et synchronisation hors ligne (`[LF-01..03]`)

- **[LF-01] Stockage local durable et souverain** [N3] : pour une application locale / PWA, privilégier SQLite (mode `WAL`) ou IndexedDB avec demande explicite `navigator.storage.persist()`, et fournir un export/import portable JSON/CSV sans verrouillage serveur.
- **[LF-02] Journal d'opérations idempotent hors ligne** [N4] : chaque mutation créée hors ligne porte un identifiant unique généré côté client (`UUIDv7`/`v4`) et un horodatage UTC afin que la rejoue réseau reste idempotente (`Idempotency-Key`).
- **[LF-03] Stratégie explicite de résolution de conflits** [N4] : définir avant le code la règle par type de donnée — fusion additive (ex. liste/journal), *Last-Write-Wins* horodaté documenté sur champs simples, ou arbitrage explicite utilisateur sur données critiques — jamais de perte silencieuse.

## Contre-exemples & recette

- **À rejeter** : boucle `for (item of list) await db.query(...)` (N+1), ou écraser silencieusement une saisie locale hors ligne par un état serveur ancien.
- **Recette** : sortie `EXPLAIN` vérifiée sur la requête critique + test simulant deux modifications hors ligne / rejoue d'une même opération.
