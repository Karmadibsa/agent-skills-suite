---
title: Moteurs d'animation, interpolation temps réel et sélection d'outils
issues: "#229"
---

# 05 — Moteurs d'animation, interpolation et sélection d'outils

Complète `02` (recettes CSS/WAAPI sans dépendance) lorsque le projet hésite entre natif, moteur JS/React, Canvas 2D/3D ou vidéo programmatique, ou gère des interruptions rapides (`#229`, issu de l'audit de 14 dépôts).

## 1. Architecture d'exécution & interruption fluide (`[ENG-01..04]`)

- **[ENG-01] Moteur hybride : navigateur d'abord, JS ensuite** [N4] : exécuter `transform`, `opacity` et `clip-path` via CSS ou Web Animations API (WAAPI, fil de rendu compositeur 120 fps) ; n'engager une boucle `requestAnimationFrame` (ou `Motion` / `Anime.js`) que pour ressorts physiques réels, transitions de mise en page (`FLIP`) et valeurs numériques non animables en CSS.
- **[ENG-02] Continuité de vélocité à l'interruption (`#229`, leçon `Ola`)** [N2, N4] : lorsqu'une cible change en plein mouvement (glisser-déposer, suivi curseur, clic rapide avant fin), **conserver la vitesse instantanée `v0` courante** comme tangente de départ (spline cubique d'Hermite ou ressort physique conservant la vélocité), au lieu de repartir à vitesse nulle ou de téléporter l'élément.
- **[ENG-03] Séparer étapes scrubbables et actions impératives (`#229`, leçons `TweenJS` / `Motion Canvas` / `Manim`)** [N4] :
  - **Étapes déterministes** *(interpolations sur `t`)* : pures fonctions du temps (position, taille, opacité, curseur scalaire type `ValueTracker`), rejouables librement en avant/arrière (*scrubbing*).
  - **Actions impératives** *(effets de bord : logs, son, callback métier, navigation)* : jamais noyées dans le calcul d'image ; déclenchées sur seuils explicites et une seule fois pour éviter doublons si la timeline recule ou s'interrompt.
- **[ENG-04] Portée (`scope`) et découplage calcul / rendu (`#229`, leçons `Anime.js` / `Shifty` / `Two.js`)** [N4] : regrouper toutes les animations d'un composant dans une portée unique nettoyée automatiquement au démontage, au redimensionnement et sous `prefers-reduced-motion` (`[MEM-02]`, `ACC-05`) ; séparer le calcul mathématique (courbe/progression) de la fonction `render(val)` pour cibler DOM, SVG ou Canvas sans tout réécrire.

## 2. Matrice pragmatique de sélection d'outils (`[ENG-05]`)

Rester sans dépendance par défaut (`0` dépendance dans la bibliothèque de la suite). N'introduire un outil tiers que sur besoin mesuré et **après vérification explicite de licence, accessibilité et poids** :

| Besoin réel | Outil / approche recommandée (licence vérifiée) | Piège / limite bloquante à anticiper |
|---|---|---|
| **UI web courante & transitions DOM** | CSS natif / WAAPI / View Transitions (0 dép.) | Penser au repli si View Transitions non supporté et à `view-transition-name` transitoire (`MOT-01`) |
| **UI React/JS complexe (ressorts, FLIP, timeline)** | `Motion` (MIT) ou `Anime.js` (MIT) | Garder `bundle` tree-shaké ; éviter d'animer `width`/`top` en boucle |
| **Suivi temps réel ultra-léger (curseur, jauges)** | Spline cubique d'Hermite maison en ~30 l. (type `Ola`, MIT) | Couper sous `prefers-reduced-motion` et limiter les `rAF` quand l'état converge |
| **Éditeur visuel / plan / whiteboard Canvas** | `Konva` (MIT dans `LICENSE`) ou `Two.js` multi-moteur (MIT) | **Canvas invisible aux lecteurs d'écran** : maintenir contrôle clavier + miroir DOM/ARIA obligatoire |
| **Animation d'illustration vectorielle figée** | SVG/CSS maison d'abord ; `lottie-web` (MIT) seulement si flux After Effects | JSON opaque peu éditable par IA ; désactiver expressions AE dynamiques (risque CSP/XSS) |
| **Vidéo explicative / math / produit** | `Motion Canvas` (MIT, libre) ou `Manim` (Python/MIT) | `Remotion` : gratuit uniquement `<= 3` personnes (`remotion-dev/skills` sans `LICENSE` — vérifier coût avant entreprise) |
| **Export GIF côté navigateur (aplats)** | `gifenc` (MIT, ~9 Ko, Web Workers) | Statut *experimental*, sans *dithering* : adapté au vectoriel plat, pas à la photo/vidéo |
| **3D web déclarative** | WebGL/CSS3D ciblé ou `Lume` (MIT) sur scène justifiée | Coût batterie/GPU élevé, pause hors écran obligatoire, coupure totale en `reduced-motion` |
| **Librairie tweening héritage** | **Écarter `CreateJS/TweenJS`** (MIT, dernier push déc. 2023) | Ne retenir que son modèle conceptuel Steps vs Actions (`[ENG-03]`) |

## 3. Recette

- Tester une interruption en plein vol (cliquer 2 fois rapidement en sens opposé) : aucun à-coup ni saut de vitesse (`[ENG-02]`), et aucun effet de bord métier déclenché deux fois (`[ENG-03]`).
- Sur toute scène Canvas/WebGL ou lecteur Lottie/3D : vérifier navigation clavier/ARIA équivalente (`ACC-06`), pause hors vue et `getAnimations({ subtree: true }).length === 0` sous `prefers-reduced-motion: reduce`.
