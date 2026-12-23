# 00 — Pyramide des tests et niveaux de preuve (`qa-perf-observability`)

Standards de référence : ISTQB, WCAG 2.2, Core Web Vitals, RGESN.

## 1. Objectif

Un code n'est fiable que prouvé par des tests reproductibles. Viser :

- des tests qui vérifient ce que l'utilisateur observe, pas les détails internes ;
- une performance et une sobriété mesurées ;
- des erreurs explicables grâce aux journaux, sans donnée personnelle.

## 2. Niveaux de preuve

Les techniques ISTQB (partitions d'équivalence, valeurs limites, tables de décision, transitions d'états) servent à choisir les cas.

- [N1] Loi ou exigence réglementaire vérifiée (RGPD art. 5 et 32, obligations d'accessibilité).
- [N2] Principe établi : loi de Little, seuils de temps de réponse, coût des défauts qui monte quand on les trouve tard.
- [N3] Standard reconnu : ISTQB, WAI-ARIA, principes de Testing Library, Core Web Vitals au 75e percentile, RGESN, OpenTelemetry.
- [N4] Convention d'ingénierie : pyramide des tests (Mike Cohn), budgets de performance, journaux JSON.
- [N5] Outils de la stack : Vitest, Jest, pytest, cargo test, Playwright, Lighthouse CI.
- [N6] Hypothèse de charge ou d'optimisation à mesurer.

## 3. Pyramide des tests [N4]

Une heuristique, pas une répartition chiffrée. Distinguer les tests de **non-régression** (l'existant tient toujours) des tests de **confirmation** (l'anomalie est corrigée).

| Niveau | Périmètre | Vitesse et moyens | But |
| --- | --- | --- | --- |
| Unitaires (base) | Logique métier, règles `RM-XX`, invariants, états | Millisecondes, sans base, réseau ni DOM | Couvrir les cas limites |
| Intégration et contrats (milieu) | Base, API (OpenAPI, RFC 9457), stockage, droits d'accès | Secondes, base de test dédiée | Schémas d'échange conformes, pannes prévues |
| Bout en bout (sommet) | Parcours vitaux (connexion, achat, changement d'état) dans un navigateur, avec axe-core | Minutes, en CI | Les parcours critiques fonctionnent |

### Selon le type de projet

| Projet | À privilégier |
| --- | --- |
| Web / SaaS | Les trois niveaux, plusieurs largeurs d'écran, axe-core, Core Web Vitals, `/health` |
| PWA hors ligne | Service worker, quota de stockage, mode avion, file de synchronisation |
| Bureau (Tauri, Electron) | Démarrage à froid, mémoire, données locales, verrous SQLite, erreurs locales ; ni healthcheck HTTP ni Lighthouse |
| Ligne de commande | Codes de sortie, messages d'erreur, durée d'exécution, cas limites |

## 4. Fiches

La table de routage du `SKILL.md` dit quelle fiche charger.

## 5. Grille globale

Avant une mise en production, pour les points qui ont un objet :

1. **Tests** unitaires et d'intégration exécutés et au vert.
2. **Sélecteurs E2E** accessibles d'abord (fiche `01`).
3. **Accessibilité** : aucune violation axe-core « critical » ou « serious » sur les parcours touchés, puis contrôle clavier (WCAG 2.2 AA).
4. **Core Web Vitals** au p75 : LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 (fiche `02`).
5. **Sobriété** : pas de requête inutile ; poids des ressources dans le budget fixé.
6. **Journaux** sans donnée personnelle ni secret (fiche `03`).
7. **Format** structuré avec identifiant de corrélation (`request_id`).
