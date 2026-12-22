---
title: Grammaires graphiques, matières optiques avancées et design génératif
issues: "#58, #59, #73, #113, #116, #117"
---

# 12 — Grammaires graphiques, matières optiques avancées et design génératif

Complète `10-repertoire-styles-et-da.md` (les 6 DA complètes prêtes à appliquer) avec d'autres grammaires historiques transposables (`#59`, `#73`, `#113`), le comparatif des matières optiques (`#58`), la direction photo/lumière (`#117`) et le graphisme génératif (`#116`).

## 1. Grammaires graphiques transposables sans pastiche (`[GRAM-01..02]`)

Au-delà des 6 DA de la fiche `10`, d'autres familles restent utilisables si l'on transpose leurs **règles structurelles** et non des tics visuels superficiels :

| Courant | Règle structurelle clé [N4]/[N5] | Cas d'usage adaptés | Dérive à proscrire |
|---|---|---|---|
| **Bauhaus / Fonctionnalisme** | Géométrie élémentaire (`cercle`, `carré`, `filet`) pilotée par l'usage | Outils modulaires, éducation, systèmes d'instrumentation | Formes primaires gratuites qui masquent la hiérarchie |
| **Minimalisme japonais / Wabi-sabi** | Vide actif généreux, asymétrie calme, textures minérales sobres | Lecture longue, culture, bien-être | Gris sur gris `< 4,5:1` ou caricature ornementale |
| **Rétro-computing / Terminal** | Chasse fixe, repères d'état francs, navigation clavier complète | Outils dev, CLI, consoles d'audit | Reproduire l'inaccessibilité ou les contrastes verts illisibles |
| **Art Déco / Éditorial classique** | Symétrie axiale stricte, filets doubles, contraste serif/sans | Maisons d'édition, expositions, événements | Ornements répétés et titres cassés sur mobile |
| **Monochromatique** | Variations calibrées d'une seule teinte + neutres | Interfaces sobres concentrées sur un média ou des chiffres | États actif/inactif impossibles à distinguer |

- **[GRAM-01] Une grammaire cohérente par produit (`#59`)** [N5] : proscrire le collage hybride (ex. coins bruts `0 px` néo-brutalistes + ombres diffuses Apple + cartes en verre dépoli).
- **[GRAM-02] Règles codées avant décor (`#73`, `#113`)** [N4] : formaliser grille, échelle de rayons concentriques (`S32`), bordures et état `:active` dans des variables dédiées avant d'habiller les écrans.

## 2. Matières optiques : Liquid Glass, Glassmorphism, Acrylic & Mica (`[MAT-01..02]`)

| Matière (`#58`) | Référence | Principe optique & couche | Repli obligatoire |
|---|---|---|---|
| **Liquid Glass** | Apple iOS 26 / visionOS | Flou saturé + arête spéculaire + réfraction, **contrôles flottants uniquement** | Surface opaque contrastée sous `prefers-reduced-transparency` |
| **Acrylic** | Microsoft Fluent 2 | Flou + teinte semi-opaque + léger bruit pour surfaces transitoires (menus, tiroirs) | Couleur unie du thème hors focus ou faible GPU |
| **Mica** | Microsoft Fluent 2 | Teinte très subtile du fond d'écran **sur la fenêtre de fond seule** (pas empilée) | Fond neutre calme pour garantir lisibilité dense |
| **Glassmorphism** | Web général | Transparence + bordure fine sur arrière-plan contrasté | Limiter à 1–2 couches, jamais sur texte long ou tableau |

- **[MAT-01] Règle des couches fonctionnelles (`#58`)** [N3, N4] : jamais de verre flou sur des cartes répétées ni sur des formulaires/tableaux denses ; réserver ces matières aux barres et commandes détachées passant au-dessus d'un fond suffisamment contrasté.
- **[MAT-02] Contraste vérifié & budget GPU (`#58`)** [N1, N4] : vérifier `>= 4,5:1` sur les pires zones d'arrière-plan, ajouter un repli opaque sous `@media (prefers-reduced-transparency: reduce)`, sans compter dessus : Safari ne prend pas cette requête en charge ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-transparency), décembre 2026), le contraste doit donc tenir sans elle et limiter `backdrop-filter` à `<= 2–3` zones actives simultanées sur mobile.

## 3. Photo, lumière & design génératif par le code (`[GEN-01..02]`)

- **[GEN-01] Modèle de lumière et iconographie (`#117`)** [N4] : conserver une direction de lumière unique entre ombres, reflets et médias ; vérifier licence/crédit et éviter photos d'illustration génériques hors contexte.
- **[GEN-02] Visuels procéduraux déterministes et bornés (`#116`)** [N4] : toute scène SVG/Canvas/WebGL générée par code utilise une graine reproductible (ou des données réelles), se met en pause hors écran (`IntersectionObserver` / `hidden`), s'immobilise sous `prefers-reduced-motion` (`ACC-05`) et ne redessine rien tant que rien ne change.

## 4. Sources & recette

- **Sources vérifiées** : Microsoft Fluent 2 Materials (Acrylic/Mica, notice publique `[N4]`), Apple HIG Materials / Liquid Glass (`[N4]`), W3C Media Queries Level 5 `prefers-reduced-transparency` (`[N3]`), WCAG 2.2 contrastes (`[N1]`).
- **Recette** : inspecter la page sous `prefers-reduced-transparency` + `prefers-reduced-motion`, mesurer le contraste réel d'un texte posé sur verre face au pire fond défilant dessous, et vérifier `0 %` CPU quand une animation générative est hors vue ou en pause.
