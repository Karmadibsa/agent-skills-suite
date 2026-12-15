---
title: Architecture mesurée, graphes de dépendances, distribué, files et résilience
issues: "#129, #136, #139, #149, #151, #157"
---

# 09 — Architecture mesurée, graphes, distribué, files et résilience

Complète `01` (KISS) et `04` (SOLID mesuré). Avant d'ajouter une couche, une file ou un service distant, prouver quel risque réel est réduit et quel coût de maintenance est introduit (`#129`, `#136`, `#139`, `#149`, `#151`, `#157`).

## 1. Architecture, graphes & SWEBOK pragmatique (`[ARCH-01..03]`, `[GRAPH-01]`)

- **[ARCH-01] Monolithe modulaire par défaut (`#129`)** [N3, N4] : partir d'un déploiement unique découpé en modules métier nets (contextes bornés avec interfaces internes claires). Ne scinder en microservices qu'avec motif opérationnel mesuré (montée en charge indépendante, équipe dédiée ou isolation stricte), car le réseau remplace des appels fiables par des pannes partielles et de la latence.
- **[ARCH-02] Direction stricte des dépendances (`#129`)** [N4] : faire circuler les imports dans un sens unique (`UI → Application → Domaine ← Adaptateurs/Persistance`). Le domaine ignore le framework HTTP et le moteur SQL.
- **[ARCH-03] Cartographie SWEBOK / ISO 25010 vérifiable (`#129`)** [N3] : relier chaque exigence qualité (ISO/IEC 25010, notice vérifiée : fiabilité, maintenabilité, sécurité, efficacité) à un contrôle exécutable du dépôt (test, lint, contrat CI), jamais à un document figé.
- **[GRAPH-01] Graphe acyclique, rayon d'impact & chemin critique (`#149`)** [N4] : interdire les dépendances circulaires (`A ↔ B`) ; avant de modifier un module central (*hub*), lister ses appelants directs et chemins critiques (tri topologique de compilation/migrations et tests associés).

## 2. Dette technique & DevEx humain/agent (`[DEBT-01..02]`)

- **[DEBT-01] Dette mesurée par son coût de changement (`#136`)** [N4] : ne pas réécrire un module stable pour simple « propreté esthétique » ; traiter prioritairement les zones à fort taux de défauts ou de retouches fréquentes, en documentant le coût concret d'un compromis volontaire (ADR + tâche de reprise).
- **[DEBT-02] Lisibilité humaine et outillage d'accueil (`#136`)** [N3, N4] : un humain (ou nouvel agent) doit lancer le projet et ses tests en 1–2 commandes documentées (`README`, `start.bat`/`start.sh`), avec noms métier explicites et zéro code mort laissé par crainte de supprimer.

## 3. Systèmes distribués, causalité & cohérence (`[DIST-01..02]`)

- **[DIST-01] Pannes partielles, causalité & horloges (`#139`)** [N2, N4] : sur deux nœuds ou services, ne jamais se fier aux horloges locales non synchronisées pour ordonner deux événements ; porter un identifiant de corrélation, une version monotone ou un horodatage logique côté serveur autoritaire.
- **[DIST-02] Arbitrage cohérence forte vs éventuelle (`#139`)** [N4] : garder cohérence forte (transaction ACID `api-data-architecture` `04`) sur soldes, stocks et droits d'accès ; si une vue secondaire lit un état répliqué ou asynchrone, afficher son état de fraîcheur (« mis à jour il y a… / en cours ») et gérer la réconciliation en cas de conflit.

## 4. Files d'attente, saturation & rétroaction (`[QUEUE-01..02]`)

- **[QUEUE-01] Bornes, *backpressure* & loi de Little (`#151`)** [N2, N4] : `L = λ × W` (occupation moyenne = débit d'arrivée × temps de séjour). Borner la taille des files, appliquer une contre-pression explicite (`429 Retry-After` ou refus propre) avant épuisement RAM/connexions, et séparer les voies critiques des tâches longues (*bulkhead*).
- **[QUEUE-02] File morte (*DLQ*) & non-amplification (`#151`)** [N4] : limiter les réessais (avec backoff exponentiel + gigue pour éviter l'effet troupeau), acheminer les messages empoisonnés vers une file d'anomalies inspectable et éviter de saturer un service déjà lent par des réessais immédiats.

## 5. Résilience & fiabilité mesurable (`[RES-01..03]`, `[REL-01..02]`)

| Situation | Mécanisme obligatoire | Condition / exception |
|---|---|---|
| Appel HTTP/DB/IA sortant | **[RES-01]** `timeout` borné + réessai sur `429`/`502`/`503` seulement | **Jamais** de retry automatique sur `POST`/mutation sans clé d'idempotence |
| Dépendance instable | **[RES-02]** Coupe-circuit (*circuit breaker*) + cloisonnement des pools | Laisser un demi-état de sondage (*half-open*) pour rétablir le trafic automatiquement |
| Service secondaire tombé | **[RES-03]** Dégradation gracieuse écrite (cache, brouillon, message clair) | Exception : sécurité/droits doivent échouer fermés (*fail-closed*) |

- **[REL-01] Objectifs de service (SLO) & budget d'erreur (`#157`)** [N4] : définir pour les fonctions vitales disponibilité ou latence cible mesurables (sans promettre `99,99 %` sur hébergement gratuit) et suivre les incidents réels.
- **[REL-02] Maintenance préventive & sauvegardes testées (`#157`)** [N4] : vérifier rotation des certificats/clés, alertes saturation disque/RAM, mises à jour de sécurité et **test périodique de restauration** (une sauvegarde jamais restaurée reste non prouvée `[N6]`).

## 6. Sources & recette

- **Sources vérifiées** : SWEBOK v4 / ISO/IEC 25010 (notices publiques `[N3]`), Kleppmann (*Designing Data-Intensive Applications*, principes causalité/idempotence `[N4]`), loi de Little (résultat analytique de files d'attente `[N2]`), Google SRE (SLO/error budgets, notice publique `[N4]`).
- **Recette** : vérifier `0` cycle d'import, `timeout` sur chaque appel sortant, clé d'idempotence sur mutations réessayées, comportement sous `503`/`429` simulé (conservation de saisie, absence de boucle infinie de retry) et plafond explicite des files.
