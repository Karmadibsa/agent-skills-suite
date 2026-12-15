---
title: Moteurs d'animation, interpolation temps réel et sélection d'outils
issues: "#229"
---

# 05 — Moteurs d'animation, interpolation et sélection d'outils

Pour une interruption en cours de trajet, adapter [le chariot à trois destinations](../assets/exemples/interruption.html). Le nouveau segment reprend position et vitesse à l’instant du geste. Tester C puis B, démonter pendant le trajet et activer la réduction du mouvement.

Complète `02` (recettes CSS/WAAPI sans dépendance) lorsque le projet hésite entre natif, moteur JS/React, Canvas 2D/3D ou vidéo programmatique, ou gère des interruptions rapides (`#229`, issu de l'audit source de 14 dépôts).

## 1. Architecture d'exécution & interruption fluide (`[ENG-01..04]`)

- **[ENG-01] Moteur hybride, batching lecture/écriture & `delta` borné (`#229`, leçon `Motion` `batcher.ts`)** [N4] :
  - Exécuter `transform`, `opacity` et `clip-path` via CSS ou Web Animations API (compositeur 120 fps hors thread principal) ; réserver `requestAnimationFrame` (`rAF`) aux ressorts physiques, transitions `FLIP` et valeurs numériques non CSS.
  - En boucle `rAF`, ordonner chaque image en phases strictes (**toutes les lectures DOM** `getBoundingClientRect` **avant toutes les écritures** de style) pour éviter le *layout thrashing*, et **plafonner le pas `delta` écoulé (`<= 40 ms`)** afin qu'un retour d'onglet en arrière-plan ne fasse jamais sauter l'animation.
- **[ENG-02] Continuité de vélocité `v0` & évaluation paresseuse (`#229`, leçon `Ola` `ola.js`)** [N2, N4] :
  - Lorsqu'une cible change en plein mouvement (glisser-déposer, suivi curseur, clic rapide), calculer la vitesse instantanée courante `v0` et l'injecter comme tangente de départ d'une spline cubique d'Hermite (ou d'un ressort physique), sans arrêt brutal ni saut.
  - Sur des valeurs lues ponctuellement ou pilotées par une boucle hôte existante, préférer l'**évaluation paresseuse à la lecture** (calculer `position(t)` depuis `start` uniquement au `get`, zéro `rAF` tournant au repos).
- **[ENG-03] Séparer étapes scrubbables et actions impératives (`#229`, `TweenJS` / `Motion Canvas` / `Manim`)** [N4] :
  - **Étapes déterministes** *(interpolations sur `t`, signaux réactifs ou curseur scalaire type `ValueTracker`)* : pures fonctions du temps, rejouables librement en avant et en arrière (*scrubbing*).
  - **Actions impératives** *(effets de bord : logs, son, callback métier, navigation)* : jamais fondues dans le calcul d'image ; déclenchées sur seuils explicites et une seule fois même en cas d'interruption ou retour arrière. Pour des chorégraphies complexes multi-temps, préférer des flux séquentiels lisibles (`Promise`/générateurs) aux callbacks imbriqués.
- **[ENG-04] `Scope`, buffers typés hors boucle & découplage rendu (`Anime.js` / `Shifty` / `Konva` / `gifenc` / `Two.js`)** [N4] :
  - Regrouper les animations d'un composant dans une **portée unique (`scope`)** nettoyée automatiquement au démontage, au redimensionnement et sous `prefers-reduced-motion` (`[MEM-02]`, `ACC-05`).
  - Isoler le calcul mathématique de la fonction `render(val)` pour cibler DOM, SVG ou Canvas sans tout réécrire ; dans les rendus Canvas fréquents, **pré-allouer les tableaux typés hors boucle** (zéro allocation GC par image, leçon `gifenc`) et séparer canvas d'affichage HiDPI vs canvas logique de détection (*hit-graph*, leçon `Konva`).

## 2. Matrice pragmatique de sélection d'outils (`[ENG-05]`)

Rester sans dépendance par défaut (`0` dépendance dans la bibliothèque de la suite). N'introduire un outil tiers que sur besoin mesuré et **après vérification explicite de licence, accessibilité et poids** :

| Besoin réel | Outil / approche recommandée (licence vérifiée) | Piège / limite bloquante à anticiper |
|---|---|---|
| **UI web courante & transitions DOM** | CSS natif / WAAPI / View Transitions (0 dép.) | Repli si View Transitions absent et `view-transition-name` transitoire (`MOT-01`) |
| **UI React/JS complexe (ressorts, FLIP, timeline)** | `Motion` (MIT) ou `Anime.js` (MIT) | Garder bundle tree-shaké ; éviter d'animer `width`/`top` en boucle |
| **Suivi temps réel ultra-léger (curseur, jauges)** | Spline cubique d'Hermite paresseuse ~30 l. (type `Ola`, MIT) | Couper sous `prefers-reduced-motion` ; arrêter tout rendu une fois `t >= durée` |
| **Éditeur visuel / plan / whiteboard Canvas** | `Konva` (MIT dans `LICENSE`) ou `Two.js` multi-moteur (MIT) | **Canvas invisible aux lecteurs d'écran** : contrôle clavier + miroir DOM/ARIA obligatoire |
| **Animation d'illustration vectorielle figée** | SVG/CSS maison d'abord ; `lottie-web` (MIT) si flux After Effects | JSON opaque peu éditable par IA ; désactiver expressions AE dynamiques (risque CSP/XSS) |
| **Vidéo explicative / math / produit** | `Motion Canvas` (MIT, libre) ou `Manim` (Python/MIT) | `Remotion` : gratuit uniquement `<= 3` personnes (`remotion-dev/skills` sans `LICENSE` — vérifier coût avant entreprise) |
| **Export GIF côté navigateur (aplats)** | `gifenc` (MIT, ~9 Ko, Web Workers) | Statut *experimental*, sans *dithering* : réservé aux aplats graphiques, pas photo/vidéo |
| **3D web déclarative** | WebGL/CSS3D ciblé ou `Lume` (MIT) sur scène justifiée | Coût batterie/GPU élevé, pause hors écran obligatoire, coupure totale en `reduced-motion` |
| **Librairie tweening héritage** | **Écarter `CreateJS/TweenJS`** (MIT, dernier push déc. 2023) | Ne retenir que son modèle conceptuel Steps vs Actions (`[ENG-03]`) |

## 3. Recette

- Tester une interruption en plein vol (2 clics rapides en sens opposé) : continuité de vitesse sans à-coup (`[ENG-02]`), `delta` borné après onglet masqué (`[ENG-01]`) et zéro double exécution d'action métier (`[ENG-03]`).
- Sur toute scène Canvas/WebGL ou lecteur Lottie/3D : vérifier navigation clavier/ARIA équivalente (`ACC-06`), pause hors vue et `getAnimations({ subtree: true }).length === 0` sous `prefers-reduced-motion: reduce`.
