---
title: Exigences vérifiables, DDD pragmatique, algorithmique et concurrence
issues: "#110, #130, #131, #132, #137, #153, #167"
---

# 10 — Exigences vérifiables, DDD pragmatique, algorithmique et concurrence

Complète `01` (KISS), `04` (SOLID mesuré) et `09` (architecture & résilience) pour transformer des besoins métier en invariants testables, structures efficaces et flux concurrents sûrs (`#110`, `#130`, `#131`, `#132`, `#137`, `#153`, `#167`).

## 1. Exigences vérifiables & ingénierie des systèmes (`[REQ-01..02]`)

- **[REQ-01] Passage d'une intention vague à une exigence testable (`#130`)** [N4] : tout critère critique précise précondition, entrée, résultat attendu, limite numérique et comportement d'échec, avec lien explicite vers un test ou invariant (`product-spec-docs` `02`).
- **[REQ-02] Conflits d'exigences & cycle de vie global (`#130`, `#167`)** [N4] : avant implémentation, dresser la matrice des frictions entre besoins et arbitrer par écrit (ex. *saisie hors ligne vs validation serveur unique* → file locale marquée `en attente` + résolution de conflit ; *purge RGPD 30 j vs trace d'audit 5 ans* → pseudonymisation de la trace). Vérifier aussi interfaces, exploitation et fin de vie des données dès le cadrage.

## 2. DDD pragmatique & modularité mesurée (`[DDD-01..02]`)

- **[DDD-01] Langage ubiquitaire & invariants dans le domaine (`#132`)** [N4] : reprendre les termes métier exacts dans tables, fonctions, événements et UI (jamais de synonymes techniques divergents pour le même objet). Encapsuler les invariants critiques dans l'agrégat ou le module domaine plutôt que les dupliquer dans trois écrans.
- **[DDD-02] Juste modularité vs sur-abstraction (`#131`)** [N3, N4] : arbitrer la structure selon la complexité réelle, pas par dogme architectural :

| Contexte | Structure recommandée | Signal d'excès à éviter |
|---|---|---|
| CRUD simple (≤ 3 règles) | Handler + validation + requêtes paramétrées | 5 couches (Controller → DTO → UseCase → Port → Adapter) sans logique |
| Règles métier riches / invariants | Module Domaine pur sans dépendance BDD/UI + tests unitaires rapides | Logique métier dispersée dans le composant React/JS et les triggers |
| Plusieurs sous-domaines couplés | Contextes bornés avec contrats explicites et zéro accès direct aux tables voisines | Base partagée mutée librement par 4 modules |

## 3. Algorithmique & structures de données (`[ALGO-01..02]`)

- **[ALGO-01] Choix dimensionné au volume `N` (`#137`)** [N4] : adapter la structure de données au pire cas réaliste (et documenter l'ordre de grandeur cible) :
  - Recherches/jointures répétées en mémoire → `Set` / `Map` (`O(1)` moyen) plutôt que `.find()` / `.includes()` imbriqués (`O(N²)`).
  - Grands ensembles paginés → pagination par curseur indexé (`WHERE (ts, id) < (?, ?)`) plutôt que `OFFSET` profond ou chargement complet.
  - Files / tampons bornés → tableau circulaire ou priorité plutôt que tri complet à chaque insertion.
- **[ALGO-02] Garde-fous anti-explosion (`#137`)** [N4] : borner explicitement toute liste retournée (`LIMIT`), profondeur récursive et taille d'entrée (protection contre déni de service algorithmique, ReDoS et boucles infinies).

## 4. Concurrence, cycle de vie & dégradation progressive (`[CONC-01..03]`)

- **[CONC-01] Annulation et ordre des réponses (*race conditions*) (`#153`)** [N4] : pour recherche au fil de la frappe, filtres ou changement d'onglet rapide, annuler la requête précédente via `AbortController` **et** ignorer toute réponse portant un identifiant de génération obsolète.
- **[CONC-02] Accès concurrents & cycle de vie des ressources (`#153`)** [N4] :
  - Empêcher l'écrasement silencieux par numéro de version / `ETag` (`UPDATE ... WHERE id=? AND version=?`, `409 Conflict` si 0 ligne affectée).
  - Double-clic / retries → bouton occupé en UX + clé d'idempotence serveur.
  - Libération systématique des descripteurs, locks, connexions, timers et listeners dans `try ... finally` / démontage.
- **[CONC-03] Dégradation progressive utilisateur (`#110`)** [N3] : si un script enrichi, un service externe ou la connexion échoue partiellement, conserver les fonctions de base accessibles (navigation HTML/formulaire standard, brouillon local conservé, bouton réessayer) sans page blanche ni perte de saisie.

## 5. Sources & recette

- **Sources vérifiées** : Evans (*Domain-Driven Design*, concepts d'agrégat et langage ubiquitaire, notice `[N4]`), ISO/IEC/IEEE 29148 (exigences vérifiables, notice `[N3]`), MDN `AbortController` / HTTP `409 Conflict` (`[N4]`).
- **Recette** : tester 2 requêtes déclenchées à 50 ms d'intervalle où la 1re répond après la 2e (seul le dernier état s'affiche) ; tester 2 mises à jour concurrentes du même enregistrement (détection de conflit `409`) ; mesurer un jeu synthétique `10×` plus grand que la normale pour traquer tout `O(N²)`.
