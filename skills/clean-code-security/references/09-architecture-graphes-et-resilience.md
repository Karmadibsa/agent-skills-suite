---
title: Architecture mesurée, graphes de dépendances et résilience
issues: "#129, #136, #139, #149, #151, #157"
---

# Architecture mesurée, graphes de dépendances et résilience

Complète `01` (KISS) et `04` (SOLID mesuré). Avant d'ajouter une couche, une file ou un service distant, vérifier quel risque réel est réduit et quel coût de maintenance est ajouté.

## 1. Architecture logicielle & graphes (`[ARCH-01..03]`)

- **[ARCH-01] Monolithe modulaire par défaut [N3, N4]** : partir d'un seul déploiement découpé en modules métier nets (contextes bornés avec interfaces internes claires). Ne jamais scinder en microservices sans motif opérationnel prouvé (montée en charge indépendante, équipe dédiée ou isolation de sécurité), car le réseau remplace des appels fiables par des pannes partielles.
- **[ARCH-02] Graphe de dépendances acyclique (DAG) [N4]** : les dépendances circulent dans un seul sens (`UI → Application → Domaine ← Adaptateurs/Persistance`). Le domaine métier ne dépend ni du framework web, ni de la base de données. Avant de modifier un module central très utilisé (*hub*), mesurer son rayon d'impact (appelants directs et tests associés). Zéro importation circulaire.
- **[ARCH-03] Cartographie SWEBOK pragmatique [N3]** : relier chaque exigence d'ingénierie (ISO/IEC 25010 : fiabilité, maintenabilité, sécurité, performance) à un contrôle concret dans le dépôt (test unitaire, test de contrat, lint, CI), pas à une documentation abstraite.

## 2. Résilience & pannes partielles (`[RES-01..03]`)

Tout appel externe (HTTP, base, stockage, webhook, modèle IA) peut ralentir, expirer ou échouer partiellement.

- **[RES-01] Délais bornés et réessais sûrs [N4]** :
  - poser un délai maximal explicite (`timeout` / `AbortController`) sur chaque appel sortant ;
  - réessayer uniquement sur erreurs transitoires (`429`, `502`, `503`, perte réseau) avec délai exponentiel + gigue (*jitter*) et nombre maximal de tentatives ;
  - **interdire** le réessai automatique sur une écriture non idempotente (paiement, création, envoi d'e-mail) sans clé d'idempotence partagée (`api-data-architecture` fiche `04`).
- **[RES-02] Isolation des pannes (*circuit breaker* & cloisonnement) [N4]** : couper temporairement les appels vers un service en panne répétée pour éviter l'épuisement des connexions ; séparer les files/pools critiques des tâches lourdes (*bulkhead*) pour qu'une annexe lente ne bloque jamais le cœur produit.
- **[RES-03] Dégradation gracieuse explicite [N3]** : définir par écrit ce qui reste utilisable quand une brique annexe tombe (lecture cache local, file d'attente, message clair sans perte de saisie), sans jamais avaler l'erreur en silence.

## 3. Contre-exemples & recette

- **À rejeter** : découper un outil de 3 écrans en 4 microservices ; boucle `retry(3)` sur un POST de paiement sans clé d'idempotence ; importation circulaire `serviceA ↔ serviceB`.
- **Recette** : vérifier l'absence de cycle d'import, un `timeout` sur chaque appel réseau, une preuve d'idempotence sur chaque mutation réessayée, et la conservation des saisies quand l'API répond `503`.
