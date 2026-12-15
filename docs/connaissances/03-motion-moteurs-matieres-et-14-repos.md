# Cahier 03 · Motion design, matières optiques et fonctionnement des 14 dépôts

Comment concevoir des mouvements fluides, choisir ou rejeter une matière optique, et comprendre ce qui se cache réellement sous le capot des 14 librairies/dépôts de motion, 2D/3D et UI d'agents (`#58`, `#115`, `#229`).

---

## 1. Les 12 principes de l'animation passés au crible UI (`[ANIM-01..03]`, `[CINE-01..02]`)

Tous les principes Disney (Thomas & Johnston `[N4]`) ne conviennent pas aux écrans de travail :
- **Garder toujours (`[ANIM-01]`)** : *Timing & Spacing* (`150–280 ms` en `ease-out` réactif), *Staging* (un changement focal à la fois), *Follow-through / Overlapping* (décalage `35–55 ms` du secondaire, hors vues opérationnelles répétées), *Slow In/Out*, *Appeal*.
- **Doser strictement (`[ANIM-02]`)** : *Anticipation* (micro-recul `<= 60 ms` possible sur geste ludique, **interdit** sur boutons fréquents où il simule de la latence) et *Arcs* (objets libres vers panier, inutiles dans des listes alignées).
- **Éviter en outil quotidien (`[ANIM-03]`)** : *Squash & Stretch* caoutchouteux et *Exaggeration* prolongée (lassent dès la 3e visite).
- **Raccords cinéma & sécurité vestibulaire (`[CINE-01..02]`)** : ce qui entre par la droite repart vers la droite au retour ; garder `view-transition-name` **strictement transitoire** pendant la bascule (`[MOT-01]`) ; couper zooms/parallaxes sous `prefers-reduced-motion` covering `*, *::before, *::after, ::backdrop` (`[ACC-05]` `[N1]`).

## 2. Matières optiques & design génératif (`[MAT-01..02]`, `[GEN-01..02]`)

| Matière | Principe réel | Limite & repli obligatoire |
|---|---|---|
| **Liquid Glass** *(Apple)* | Flou saturé + arête spéculaire + réfraction, **contrôles flottants uniquement** | Repli opaque sous `prefers-reduced-transparency` ; contraste `>= 4,5:1` sur pire fond |
| **Acrylic** *(Fluent)* | Flou + teinte + micro-bruit sur tiroirs/menus transitoires | Couleur unie hors focus / faible GPU |
| **Mica** *(Fluent)* | Légère teinte du fond d'écran **sur la fenêtre de base seule** | Jamais empilé sur plusieurs cartes |
| **Glassmorphism** | Flou + transparence + bordure fine | Limiter à `<= 2–3` zones ; jamais sur texte long ni formulaire dense |

Les visuels procéduraux SVG/Canvas/WebGL (`[GEN-02]` `[N4]`) restent déterministes (graine fixe ou données réelles), se mettent en pause hors écran (`IntersectionObserver` / `hidden`) et consomment `0 %` CPU quand l'utilisateur demande le mouvement réduit.

---

## 3. Ce que l'audit du code des 14 dépôts nous apprend (`[ENG-01..05]`, `#229`)

L'inspection directe des sources GitHub permet de distinguer les **vrais patrons d'architecture** à reproduire sans dépendance des outils à encadrer ou écarter :

### A. Comment les moteurs UI interpolent sans saccade
1. **`motiondivision/motion` (`batcher.ts`, MIT)** : ordonne chaque tick `requestAnimationFrame` en **8 passes fixes** (`setup → read → resolveKeyframes → preUpdate → update → preRender → render → postRender`) avec `maxElapsed = 40 ms`. Regrouper toutes les lectures DOM avant toutes les écritures supprime le *layout thrashing* ; borner le pas à `40 ms` empêche les sauts au retour d'onglet (`[ENG-01]`).
2. **`franciscop/ola` (`ola.js`, MIT)** : implémente en ~100 lignes une spline cubique d'Hermite sans boucle `rAF` propre ! Via `Object.defineProperty`, la valeur n'est calculée **qu'au moment où on la lit** (*lazy-on-read*). Sur interruption (`.set(nouvelleCible)`), il lit la vitesse instantanée `v0` et la conserve comme tangente de départ : zéro arrêt brutal (`[ENG-02]`).
3. **`juliangarnier/anime` (`scope.js`, `waapi.js`, MIT)** : isole la voie rapide WAAPI et encapsule les animations dans des `Scope` imbriqués (`scope.current.register(this)`), permettant de tout nettoyer/réinitialiser en un appel au démontage ou changement de media query (`[ENG-04]`).
4. **`jeremyckahn/shifty` (`tweenable.ts`, `token.ts`, MIT)** : moteur *headless* `Promise` séparant l'interpolation pure (nombres, unités, couleurs) de la fonction `render`, utilisable pour DOM, SVG ou Canvas (`[ENG-04]`).
5. **`CreateJS/TweenJS` (`Tween.js`, MIT, figé déc. 2023)** : **ne pas installer**, mais retenir sa règle conceptuelle (`[ENG-03]`) : séparer **Steps déterministes** (*scrubbables* à tout temps `t` : `to`, `wait`) et **Actions impératives** (effets de bord non déterministes : `call`, `set`).

### B. Canvas 2D, 3D Web Components et export léger
6. **`konvajs/konva` (`Canvas.ts`, MIT dans `LICENSE`)** : utilise **deux canvas** — un `SceneContext` visible mis à l'échelle `devicePixelRatio` et un `HitContext` logique caché (`willReadFrequently`) pour détecter le clic en `O(1)`. Piège critique : Canvas reste invisible au clavier et aux lecteurs d'écran sans couche DOM/ARIA miroir (`[ENG-05]`).
7. **`jonobr1/two.js` (`two.js`, MIT)** : graphe vectoriel agnostique (`Group`, `Path`, `Matrix`, `parseSvg`) basculant entre `svg`, `canvas` et `webgl` (démarrer en SVG accessible, passer sur Canvas/WebGL seulement si la densité sature le DOM `[ENG-04]`), avec plan de fuzzing OpenSSF.
8. **`mattdesl/gifenc` (`src/index.js`, MIT, *experimental*)** : encodeur GIF ~9 Ko + Web Workers, mais surtout une **leçon mémoire** : réutiliser ses tableaux typés (`Uint8Array(256)`, `Int32Array(5003)`) **hors boucle** pour éviter les allocations GC (`[ENG-04]`). Sans *dithering* (adapté aux aplats vectoriels, pas à la photo).
9. **`lume/lume` (`Element3D.ts`, MIT)** : Web Components 3D `<lume-box>` CSS3D/WebGL enrichis par `element-behaviors` (composition souple sans héritage multiple) ; exige pause hors vue, garde-fou batterie et coupure sous `reduced-motion`.

### C. Vidéo programmatique & UI d'agents IA
10. **`motion-canvas/motion-canvas` (`createSignal.ts`, `flow/all.ts`, MIT)** : signaux réactifs interpolés (`deepLerp`) + coroutines générateurs (`function*`, `yield* all(...)`) pour chorégraphier des vidéos vectorielles 100 % MIT sans callback hell (`[ENG-03]`).
11. **`ManimCommunity/manim` (`value_tracker.py`, MIT)** : `ValueTracker` scalaire invisible animé en parallèle d'`.add_updater(...)` synchronisés ; idéal vidéo math/Python, inadapté au web UI (Python/Cairo/LaTeX/FFmpeg).
12. **`airbnb/lottie-web` (`SVGRenderer.js`, MIT)** : 3 renderers (`SVG`/`Canvas`/`Hybrid`, `title`/`desc` → `aria-labelledby`), mais JSON opaque peu éditable par une IA et expressions After Effects à bloquer pour la CSP (`[ENG-05]`).
13. **`remotion-dev/skills` (`SKILL.md`, `validate-links.ts`, `remotion-license/REFERENCE.md`)** : architecture routeur vers `REFERENCE.md`, validation CI des liens et règle **Preserve user changes** (reprise dans notre préambule). **Alerte licence** : pas de `LICENSE` dans ce repo + Remotion gratuit seulement jusqu'à `3` personnes.
14. **`flohoeller/affectui` (`decision-inbox-clean.tsx`, `SKILL.md`, MIT freemium)** : composants React 19 mono-fichier (styles inline, `Intl.NumberFormat`, fermeture en chaîne) et patrons d'observabilité d'agents repris conceptuellement dans `[AIUI-04]` (items *Pro* exclus du dépôt MIT).

> Détail ligne par ligne : [2026-12-14-audit-14-repos-motion-ui.md](../audit/2026-12-14-audit-14-repos-motion-ui.md).
