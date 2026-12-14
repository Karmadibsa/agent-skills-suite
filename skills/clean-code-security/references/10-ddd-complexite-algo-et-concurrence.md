---
title: Exigences vérifiables, DDD pragmatique, algorithmique et concurrence
issues: "#110, #130, #131, #132, #137, #153, #167"
---

# 10 — Exigences vérifiables, DDD pragmatique, algorithmique et concurrence

Complète `01` (KISS), `04` (SOLID mesuré) et `09` (architecture & résilience) pour structurer exigences métier, modèles de domaine, complexité et concurrence sans sur-ingénierie.

## 1. Exigences vérifiables & vision système (`[REQ-01..02]`)

- **[REQ-01] Exigence testable dès l'énoncé (`#130`)** [N4] : rejeter les formules vagues (« rapide », « sécurisé », « intuitif ») au profit de conditions mesurables (seuil, état initial, action, résultat attendu et cas d'échec) reliées chacune à un test ou un invariant du code.
- **[REQ-02] Détection de contradictions & vue d'ensemble (`#130`, `#167`)** [N4] : vérifier les conflits entre exigences avant de coder (ex. hors ligne + validation temps réel serveur ; rétention minimale vs historique comptable) et tracer les frontières d'entrée/sortie du système.

## 2. DDD pragmatique & modularité mesurée (`[DDD-01..02]`)

- **[DDD-01] Langage ubiquitaire & invariants dans l'agrégat (`#132`)** [N4] : nommer classes, tables, événements et écrans avec les termes métier exacts du projet ; centraliser les règles qui ne peuvent jamais être violées (ex. total commande >= 0, transition de statut autorisée) dans le domaine plutôt que dans les contrôleurs ou l'UI.
- **[DDD-02] Modularité proportionnée au couplage (`#131`)** [N3]/[N4] : ne pas créer d'abstractions hexagonales, médiateurs ou DTO multiples pour un CRUD trivial ; découper uniquement là où deux axes changent pour des raisons différentes ou portent un vrai risque métier.

## 3. Algorithmique & structures de données (`[ALGO-01..02]`)

- **[ALGO-01] Complexité dimensionnée au volume `N` (`#137`)** [N4] : choisir la structure adaptée à l'ordre de grandeur attendu et à sa croissance (`Set`/`Map` pour recherches répétées au lieu de `Array.includes` en boucle, index triés ou pagination curseur plutôt que tri global à chaque requête).
- **[ALGO-02] Zéro `O(N²)` caché ni explosion mémoire (`#137`)** [N4] : traquer boucles imbriquées sur listes liées, rendus DOM non virtualisés au-delà de quelques centaines d'éléments et chargements sans borne (`LIMIT` obligatoire).

## 4. Concurrence, cycle de vie & dégradation progressive (`[CONC-01..03]`)

- **[CONC-01] Races et annulation explicite (`#153`)** [N4] : sur requêtes déclenchées au fil de la saisie ou changements d'onglet rapides, annuler l'appel précédent (`AbortController`) ou vérifier un jeton de séquence afin qu'une réponse lente n'écrase jamais un état plus récent.
- **[CONC-02] Verrous et mutations sûres (`#153`)** [N4] : protéger les écritures concurrentes par transaction/version (`ETag` ou `version` en base), files sérialisées ou clés d'idempotence (`api-data-architecture` `04`) ; libérer systématiquement connexions, workers, timers et listeners (`finally` / `destroy`).
- **[CONC-03] Dégradation progressive utilisateur (`#110`)** [N3] : conserver une fonction vitale utilisable ou récupérable sans perte de saisie lorsqu'un module secondaire, le réseau ou JavaScript échoue partiellement.

## Contre-exemples & recette

- **À rejeter** : 5 interfaces abstraites autour d'une table de paramètres ; recherche linéaire répétée sur `10 000` lignes à chaque frappe ; réponse réseau obsolète qui écrase les résultats actuels ; connexion BDD ouverte sans bloc `finally`.
- **Recette** : vérifier que chaque exigence critique pointe vers un test, que les recherches/listes sont bornées, et tester 2 appels rapides consécutifs dont le premier répond plus tard que le second.
