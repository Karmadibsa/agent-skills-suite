---
title: Grille d'excellence maison, évaluation positive et passe de finition
issues: "#66, #70, #76, #80"
---

# 01 — Grille d'excellence maison, évaluation positive et finition

À charger à chaque revue `design-excellence-review` (`#66`, `#70`, `#76`, `#80`). Objectif : vérifier positivement ce qui rend une interface remarquable, séparer exigences bloquantes et qualité contextuelle, et conduire la passe de finition visuelle sans note esthétique inventée.

## 1. Socle interne obligatoire (`DER-01..08`)

Décision interne obligatoire de la suite `[N5]` pour **toutes les plateformes**, sans imposer le style graphique Apple. En cas de tension, `[N1]` (WCAG 2.2, vie privée, sécurité) prime toujours.

| ID | Principe | Question d'audit | Preuve attendue | Écart type |
|---|---|---|---|---|
| `DER-01` | **Purpose** (Finalité) | Chaque zone sert-elle la tâche n° 1 du mode de surface ? | Action principale visible/nommée ; zéro bloc décoratif | Section « vitrine » générique dans un outil `opérer` |
| `DER-02` | **Agency** (Maîtrise) | L'utilisateur contrôle-t-il action, annulation et automatismes ? | Annulation/retour, confirmation destructive, contrôle IA | Action irréversible directe sans consentement |
| `DER-03` | **Responsibility** (Responsabilité) | Vie privée, honnêteté et sécurité sont-elles visibles ? | Zéro donnée inventée (`S13`), zéro fausse urgence, minimisation | Avis factices, dark pattern, traceurs sans motif |
| `DER-04` | **Familiarity** (Familiarité) | Commandes et repères suivent-ils les conventions du support ? | Raccourcis et contrôles standard sans mode d'emploi | Contrôle standard réinventé qui ralentit |
| `DER-05` | **Flexibility** (Flexibilité) | Tient-elle de `320` à `1920 px`, clavier, et mouvement réduit ? | Capture `375`/`1440`, Tab/Esc, `prefers-reduced-motion` | Débordement mobile, piège clavier ou animation forcée |
| `DER-06` | **Simplicity** (Simplicité) | L'essentiel est-il dégagé sans cacher le nécessaire ? | Parcours direct, détails secondaires au niveau 2 | Minimalisme vide qui masque les actions utiles |
| `DER-07` | **Craft** (Soin) | Alignements, micro-typo, états limites et tokens sont-ils finis ? | États vide/chargement/erreur, contraste `>= 4,5:1`, tokens | Démo parfaite qui casse sur libellé long |
| `DER-08` | **Delight** (Juste plaisir) | Satisfaction venue d'une réponse juste plutôt que d'effets ? | Transitions courtes `<= 300 ms`, geste tiré du métier | Animations lentes sur tâche urgente |

## 2. Évaluation positive & métriques HEART (`[POS-01..03]`, `#76`)

- **[POS-01] Séparer trois ordres de jugement** [N3, N4] : ne **jamais** agréger en un score factice (« UI notée 91/100 ») :
  1. **Seuils bloquants (`[N1]`)** : sécurité, accessibilité, perte de données, bugs fonctionnels (non négociables).
  2. **Qualité qualitative contextualisée (`[N3]/[N5]`)** : utilité, utilisabilité, originalité (`ORI-01`), identité, cohérence, finition selon le mode de surface (`opérer` ≠ `persuader`).
  3. **Préférences artistiques (`[N5]`)** : arbitrées par le propriétaire, jamais présentées comme des défauts techniques.
- **[POS-02] Valoriser ce qui fonctionne avant d'ajuster** [N4] : citer nommément les réussites à préserver lors d'une passe de retouche pour éviter les régressions esthétiques.
- **[POS-03] Cadre Goals–Signals–Metrics / HEART sobre (`#76`)** [N3] : Rodden, Hutchinson & Fu (2010, CHI `doi:10.1145/1753326.1753687`, notice) — *Happiness, Engagement, Adoption, Retention, Task success* utilisés uniquement pour mesurer réussite de tâche et utilité réelle avec minimisation des données, **jamais** pour maximiser un temps passé addictif.

## 3. Passe de finition visuelle & 3 tests éliminatoires (`#66`)

Avant le verdict `Solide`, ouvrir les captures réelles `1440×900` et `375×812` et vérifier :

1. **Test du flou** : à 25 %, la silhouette échappe au squelette IA `S28` (et 3 planches DA ont 3 architectures distinctes).
2. **Test du vrai objet (`S29`)** : le premier écran montre un artefact manipulable/vérifiable avec matière maîtrisée plutôt que des boîtes de résumé.
3. **Test de référence réelle** : tenue face aux références du domaine sur typo d'affichage, lumière et mobile `375 px`.
4. **Passe de finition (`#66`)** : états `hover/focus/pressed/disabled/loading/error/empty`, libellés longs, zoom `200 %`, thème clair/sombre, `forced-colors` et `prefers-reduced-motion` vérifiés ; marquer `Non fait` tout contrôle non capturé (une capture ne remplace ni tests fonctionnels ni avis humain).

## 4. Format de sortie obligatoire

1. **Synthèse** : verdict (`Solide`, `Prometteur avec écarts`, `À reprendre`), mode de surface, périmètre inspecté.
2. **Table `DER-01..08` + `ORI-01` + `POS-01` + 3 tests visuels + passe finition** (`Conforme` / `Écart` / `Non applicable motivé` / `Non fait`, avec preuve exacte).
3. **Priorités ciblées** (`<= 5` actions P0–P3) et **Reste à faire / Limites** explicite.
