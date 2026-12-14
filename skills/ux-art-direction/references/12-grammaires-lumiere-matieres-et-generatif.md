---
title: Grammaires graphiques, matières optiques avancées et design génératif
issues: "#58, #59, #73, #113, #116, #117"
---

# 12 — Grammaires graphiques, matières optiques avancées et design génératif

Complète `10-repertoire-styles-et-da.md` (les 6 DA prêtes à appliquer) avec d'autres grammaires historiques transposables, les matières optiques avancées (`#58`), la lumière/photo (`#117`) et le graphisme génératif (`#116`).

## 1. Grammaires graphiques transposables (`[GRAM-01..02]`)

Au-delà des 6 DA principales de la fiche `10`, une identité peut s'appuyer sur d'autres courants (`#59`, `#73`, `#113`) à condition d'en extraire **les règles structurelles**, pas un déguisement décoratif :

| Courant / Langage | Principe structurant [N4]/[N5] | Où pertinent | Piège à éviter |
|---|---|---|---|
| **Bauhaus & Fonctionnalisme** | Formes géométriques élémentaires (`cercle`, `carré`, `filet`) dictées par la hiérarchie fonctionnelle | Outils éducatifs, design systems modulaires, éditeurs | Décoration géométrique qui nuit au scan |
| **Wabi-sabi / Minimalisme japonais** | Espaces respirants généreux, asymétrie calme, tons minéraux naturels, imperfection mesurée | Lecture longue, bien-être, culture | Contraste < 4,5:1 ou gris sur gris illisible |
| **Rétro-computing / Terminal** | Chasse fixe, bordures droites, raccourcis visibles, retours d'état nets | Outils développeurs, monitoring, jeux narratifs | Reproduire les limites d'ergonomie historiques (absence souris/accessibilité) |
| **Art Déco / Éditorial classique** | Symétrie axiale, filets doubles, grands contrastes de corps serif/sans | Maisons d'édition, événements, musées | Ornaments répétitifs et titres illisibles sur mobile |

- **[GRAM-01] Une grammaire par produit** [N5] : ne jamais mélanger deux esthétiques incompatibles sur le même écran (ex. Néo-Brutalisme + Glassmorphism) ; décliner grille, rayon, bordure, ombre et rythme ensemble.
- **[GRAM-02] Fidélité structurale avant pastiche** [N4] : prouver le choix de style dans un **System of Rules** (tokens + espacements + comportement au `:active` / `:focus`), jamais juste en changeant 2 couleurs.

## 2. Matières optiques : verre dépoli, Liquid Glass, Acrylic, Mica (`[MAT-01..02]`)

Complément aux exigences système de `#58` (Apple Liquid Glass, Microsoft Fluent Acrylic/Mica) :

- **[MAT-01] Matière réservée aux couches de contrôle** [N3]/[N4] : réserver translucidité et flou d'arrière-plan (`backdrop-filter`) aux barres flottantes, docks et menus contextuels ; garder les longs tableaux et formulaires sur fond opaque lisible.
- **[MAT-02] Contraste garanti & repli sobre** [N1]/[N4] : vérifier le contraste ≥ 4,5:1 sur le pire arrière-plan possible (clair, sombre, image vive) en posant un voile teinté calibré + arête spéculaire ; fournir un repli opaque sous `@media (prefers-reduced-transparency: reduce)` et limiter à ≤ 2–3 surfaces floutées simultanées (GPU).

## 3. Photographie, lumière & design génératif par le code (`[GEN-01..02]`)

- **[GEN-01] Lumière cohérente et direction photo (`#117`)** [N4] : conserver une source lumineuse unique sur toutes les ombres et reflets ; documenter cadrage, ratio, point focal et licence des images/icônes (jamais de photo d'illustration générique plaquée hors contexte).
- **[GEN-02] Visuels procéduraux bornés (`#116`)** [N4] : un décor SVG/Canvas/WebGL généré par code doit être **déterministe** (graine reproductible ou pilotée par données réelles), suspendu hors écran (`IntersectionObserver` / `document.hidden`), arrêté sous `prefers-reduced-motion` et léger sur CPU/GPU.

## Contre-exemples & recette

- **À rejeter** : `backdrop-filter: blur(12px)` appliqué sur 18 cartes superposées à une grille blanche ; motif génératif WebGL tournant en continu en arrière-plan d'un formulaire.
- **Recette** : passer le rendu en `prefers-reduced-transparency` + `prefers-reduced-motion`, tester le contraste du verre sur fond très clair et très sombre, et vérifier `0` image/police sans licence documentée.
