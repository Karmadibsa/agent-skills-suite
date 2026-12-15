---
title: Recherche utilisateur réelle, co-conception et mesure de valeur
issues: "#77, #111, #122"
---

# 08 — Recherche utilisateur réelle, co-conception et mesure de valeur

Complète `06` (prototypes HTML). Empêche de prendre une simulation LLM, une revue interne ou un passage Playwright pour une preuve humaine d'usage, encadre les ateliers participatifs (`#111`) et relie chaque fonctionnalité à une mesure sobre (`#122`).

## 1. Hiérarchie des preuves UX & tests légers (`[UXR-01..03]`, `#77`)

- **[UXR-01] Classer strictement les signaux UX** [N3] : ne jamais mélanger quatre niveaux distincts :
  1. **Observation terrain de vraies personnes** (entretien sur faits vécus, test d'utilisabilité sur tâche) ;
  2. **Revue experte / heuristique** (`ux-fundamentals-audit`, `design-excellence-review`) ;
  3. **Contrôles techniques automatisés** (`axe-core`, `code_check`, `slop_check`, Playwright) ;
  4. **Avis du propriétaire ou simulation de persona par IA** (`[N6]` simple hypothèse, **jamais** une validation utilisateur).
- **[UXR-02] Test d'utilisabilité léger (`5` participants par segment)** [N3] : confier une tâche réaliste sans souffler les mots des boutons, demander à voix haute et relever **blocages, hésitations, erreurs et contournements** sans intervenir (Nielsen / Krug / *The Mom Test*). Corriger avant de généraliser.
- **[UXR-03] Service Blueprint minimal sur parcours multi-acteurs** [N3] : avant de coder un flux complexe (réservation, dossier, SAV), tracer : *action usager → point visible → coulisse / service tiers → moment d'attente ou de panne*.

## 2. Design participatif & co-conception honnête (`[CODES-01..02]`, `#111`)

- **[CODES-01] Ateliers concrets avec vrais usagers** [N3] : pour structurer un outil métier ou vocabulaire ambigu, préférer des formats courts et reproductibles :
  - *tri de cartes* pour valider catégories et libellés (`ux-forms-navigation` `13`) ;
  - *croquis basse fidélité comparés* (`2–3` alternatives côte à côte pour éviter l'acquiescement poli devant une maquette trop finie) ;
  - *consentement explicite et restitution* des idées retenues vs écartées avec leur motif technique/budgétaire.
- **[CODES-02] Aucun faux atelier simulé** [N4] : en l'absence d'accès aux utilisateurs, lister les choix comme `[N6] Hypothèses à faire trancher` — jamais en compte rendu de « co-design ».

## 3. Mesure de valeur post-lancement respectueuse RGPD (`[VAL-01..02]`, `#122`)

- **[VAL-01] Une hypothèse → une métrique sans PII → un seuil de décision** [N1, N4] : avant mise en production d'une fonctionnalité structurante, écrire dans la spec : *problème ciblé*, *métrique agrégée sans cookie publicitaire ni donnée personnelle* (ou comptage métier serveur existant : taux d'achèvement, temps ou rejets), et *seuil à 30 jours* déclenchant conservation, simplification ou retrait.
- **[VAL-02] Causalité non présumée** [N2] : une variation avant/après seule reste corrélationnelle tant que facteurs externes (saisonnalité, campagne) ne sont pas neutralisés.

## 4. Sources & recette

- **Sources vérifiées** : ISO 9241-210:2019 (implication utilisateur, notice `[N3]`), Sanders & Stappers (co-design, repéré `[N3]`), Nielsen (tests à 5 utilisateurs, notice `[N3]`), RGPD Art. 5 & 25 (`[N1]`).
- **Recette** : 1 grille de test d'utilisabilité ou statut `Non fait — aucun utilisateur réel observé` + 1 fiche hypothèse/métrique sans PII/seuil à 30 j pour toute feature majeure.
