# 00 — Persistance : choix d'architecture et niveaux de preuve (`api-data-architecture`)

Standards de référence : ISO/IEC 25010, RFC 9457, OpenAPI 3.1, RGPD.

## 1. Objectif

Le modèle de données est ce qui coûte le plus cher à changer une fois de vraies données enregistrées. Viser trois choses :

- **Intégrité** : pas de données orphelines (clés étrangères), pas d'erreurs d'arrondi sur l'argent, pas de perte pendant une migration (fiche `01`).
- **Contrats clairs** entre l'interface (`ux-ui-design`) et le code serveur (`clean-code-security`) (fiche `02`).
- **Données personnelles protégées** dès la conception (fiche `03`).

## 2. Niveaux de preuve

Justifier les choix importants avec ces niveaux.

- [N1] Loi ou exigence réglementaire vérifiée. Pour le RGPD : art. 5.1.c (minimisation), 6 (base légale), 17 (effacement), 20 (portabilité), 25 (protection dès la conception), 28 (sous-traitants), 32 (sécurité).
- [N2] Principe établi des bases de données : propriétés ACID, formes normales de Codd (3NF, BCNF).
- [N3] Standard d'interopérabilité : OpenAPI 3.1, RFC 9457 (Problem Details), RFC 9562 (UUID), ISO 8601 (dates).
- [N4] Convention d'ingénierie éprouvée : migration Expand-Contract, index sur les clés étrangères, listes toujours paginées.
- [N5] Choix selon la stack : SQLite embarqué ou PostgreSQL, ORM ou SQL écrit à la main.
- [N6] Hypothèse de volume ou de performance à mesurer.

## 3. Local-First ou Client-Serveur

S'appuyer sur le périmètre (`project-discovery-validation`) et le modèle (`product-spec-docs`).

| Critère | Local-First [N5] (SQLite, IndexedDB, fichiers) | Client-Serveur [N5] (PostgreSQL, API REST) |
| --- | --- | --- |
| Cas typiques | Application bureau ou mobile (Tauri, Electron), PWA hors ligne, outil personnel | Plusieurs utilisateurs, temps réel, SaaS, transactions centralisées |
| Latence | Pas d'appel réseau sur le chemin principal [N2] | Dépend du réseau ; cache à prévoir [N4] |
| Confidentialité | Les données restent sur l'appareil par défaut | Chiffrement en transit et au repos, contrôle d'accès strict (fiche `03`) |
| Sauvegardes | Copie avant migration ; export et import proposés à l'utilisateur [N4] | Sauvegardes automatiques (WAL, restauration à un instant donné), selon l'enjeu |
| Accès | Bac à sable du système, un seul utilisateur | Droits vérifiés côté serveur à chaque requête [N4] |
| Évolution du schéma | Migrations sur chaque appareil à la mise à jour ; versions qui divergent [N4] | Migrations centralisées, retrait progressif des anciens contrats [N4] |

### Limites du mode local

- **Navigateur / PWA** : `localStorage` est limité à environ 5 Mio par origine et ne convient pas aux données métier. Utiliser IndexedDB et demander `navigator.storage.persist()` : sans cela, le navigateur peut effacer les données quand l'espace disque manque ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)). IndexedDB n'est pas chiffré par le navigateur pour l'application : pour des données sensibles, prévoir un chiffrement applicatif et dire où vit la clé.
- **SQLite (bureau / mobile)** : mode WAL, un seul écrivain, `PRAGMA foreign_keys = ON` à chaque connexion (détails : fiches `01` et `04`). Ne pas placer une base en mode WAL sur un partage réseau (NFS, SMB) : risque de corruption ([SQLite](https://www.sqlite.org/wal.html)) [N2].

## 4. Fiches

La table de routage du `SKILL.md` dit quelle fiche charger.

## 5. Contrôles avant mise en production

Ne garder que ceux qui ont un objet (pas d'API : pas de contrôle 4 ; pas de données personnelles : pas de contrôle 5).

1. **Modèle métier** [N4] : les entités, relations et règles de `product-spec-docs` se retrouvent dans le schéma et les contrats.
2. **Migrations** [N2] : montée et retour testés sur un jeu de recette, sans perte.
3. **Argent et dates** [N3] : aucun `FLOAT` ou `DOUBLE` pour un montant, contrôlé dans le schéma et les contrats ; dates en UTC, au format ISO 8601.
4. **Erreurs d'API** [N3] : toute réponse 4xx ou 5xx est en `application/problem+json` (fiche `02`).
5. **Données personnelles** [N1] : elles sont repérées, exportables en format structuré et effaçables ou anonymisables (fiche `03`).
6. **Index et volume** [N4] : clés étrangères et colonnes de filtre ou de tri fréquentes indexées ; listes bornées par défaut.
7. **Restauration** [N2] : une sauvegarde a été réellement restaurée.
