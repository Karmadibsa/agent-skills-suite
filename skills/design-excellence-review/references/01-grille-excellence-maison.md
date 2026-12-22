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

## 3. Originalité et tests visuels

**`ORI-01`, « est-ce original ? »** Masquer logo et nom, puis citer trois éléments du premier écran qui ne pourraient appartenir qu'à ce produit (un objet du métier, une manière de montrer ses données, une composition, des mots). Moins de deux : **Écart**, et dire à quel modèle l'écran ressemble. Une palette ou une police seules ne comptent pas. Heuristique de la suite, pas une mesure de notoriété.

**Question obligatoire : « Cet écran est-il mémorable, et pourquoi ? »** Répondre en une phrase qui cite un élément visible, ou « non » et la cause. Compter aussi les cadres : si presque tout le texte est en carte, c’est un **Écart**, même quand chaque carte est propre.

Sur les captures `1440×900` et `375×812` :

1. **Test du flou** : réduit à 25 % ou flouté, l'écran garde une hiérarchie propre et n'est pas le squelette `S28` (bandeau, rangée de cartes identiques, appel à l'action). Plusieurs planches doivent avoir des architectures différentes.
2. **Test du vrai objet (`S29`)** : le premier écran montre une chose manipulable ou vérifiable du métier, pas des boîtes qui la résument.
3. **Test de référence réelle** : comparer à 2 ou 3 produits réels du domaine, nommés et effectivement ouverts, sur la typographie, la hiérarchie et le mobile. Sans accès : `Non fait`.

**Finition** : états survol, focus, appui, désactivé, chargement, erreur et vide ; libellés longs ; zoom 200 % ; clair et sombre ; `forced-colors` ; `prefers-reduced-motion`. Ce qui n'a pas été vu est `Non fait`.

## 4. Verdict, gravité et format

| Verdict | Condition |
| --- | --- |
| **Solide** | Aucun P0 ni P1, les trois tests visuels exécutés et réussis |
| **Prometteur avec écarts** | Aucun P0 ; la tâche principale se fait ; des P1 ou un test échoué à corriger |
| **À reprendre** | Un P0, ou la tâche principale gênée, ou le squelette générique sur l'écran principal |
| **Non évalué** | Pas de rendu observé |

**Gravité** : P0 = tâche impossible, perte de données ou exposition ; P1 = tâche ou accès sérieusement gênés, ou information trompeuse ; P2 = friction contournable, identité faible ; P3 = finition.

Rendre, dans cet ordre :

1. **Verdict**, mode de surface, périmètre et captures regardées, puis la réponse à « mémorable, et pourquoi ? ».
2. **À préserver** : deux ou trois réussites précises.
3. **Cinq priorités au plus**, chacune avec gravité, preuve, effet et correction proposée.
4. **Table** `DER-01..08`, `ORI-01`, `POS-01`, trois tests, finition : `Conforme`, `Écart`, `Non applicable motivé` ou `Non fait`, avec la preuve. En mode rapide, ne lister que les écarts et les `Non fait`.
5. **Limites** (dont l'absence d'avis d'utilisateurs).

```text
Faible : « La hiérarchie pourrait être améliorée pour plus de modernité. »
Juste  : P1 · DER-01 · accueil.png 375 px : « Ajouter une dépense » est sous quatre cartes de totaux,
         hors du premier écran. Effet : le geste principal demande un défilement. Proposition : bouton en
         tête, un seul total, le reste dans le détail.
```
