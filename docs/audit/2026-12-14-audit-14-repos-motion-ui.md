# Audit technique des 14 dépôts GitHub · Motion, rendu 2D/3D, vidéo programmatique et UI d'agents

Date : 14 décembre 2026 · Issue de suivi : [#229](https://github.com/Karmadibsa/agent-skills-suite/issues/229) · Méthode : inspection directe des métadonnées API GitHub, fichiers `LICENSE`, arborescences sources et `README` / `SKILL.md` (aucune exécution ni copie de code tiers).

---

## 1. Tableau synthétique des 14 dépôts inspectés

| # | Dépôt | Licence vérifiée | Dernier push | Étoiles | Catégorie | Verdict d'intégration |
|---|---|---|---|---|---|---|
| 1 | `flohoeller/affectui` | MIT (75 gratuits + Pro hors dépôt) | 2026-12-14 | 1 470 | UI d'agents & SaaS (React 19 mono-fichier) | **Patron repris** (`[AIUI-04]` observabilité d'agents + référence fiche avant prop) |
| 2 | `motiondivision/motion` | MIT | 2026-12-14 | 36 536 | Moteur hybride UI (React / JS / Vue) | **Patron repris** (`[ENG-01]` moteur hybride WAAPI 120 fps + rAF) |
| 3 | `juliangarnier/anime` | MIT | 2026-12-08 | 75 826 | Moteur d'animation JS modulaire | **Patron repris** (`[ENG-04]` gestion par `scope` + média queries + modules) |
| 4 | `remotion-dev/skills` | `NONE` dans le repo (Remotion payant > 3 pers.) | 2026-12-14 | 9 378 | Agent Skills vidéo React | **Patron partiel + alerte licence** (*Preserve user changes* dans `skill-preamble`) |
| 5 | `airbnb/lottie-web` | MIT | 2025-09-01 | 32 977 | Lecteur JSON After Effects (Bodymovin) | **Apprentissage & garde-fous** (3 moteurs, risques JSON opaque / expressions / poids) |
| 6 | `ManimCommunity/manim` | MIT | 2026-12-13 | 44 109 | Moteur vidéo mathématique Python | **Apprentissage conceptuel** (`ValueTracker` / `Mobject` pour vidéo hors UI web) |
| 7 | `motion-canvas/motion-canvas` | MIT | 2026-07-02 | 21 036 | Vidéo vectorielle TS (générateurs + signaux) | **Patron repris** (`[ENG-03]` chorégraphie par flux/signaux réactifs) |
| 8 | `konvajs/konva` | MIT (`LICENSE` ; API `NOASSERTION`) | 2026-12-09 | 15 198 | Graphe de scène Canvas2D interactif | **Matrice + alerte a11y** (hit-graph + `Transformer`, repli DOM/ARIA obligatoire) |
| 9 | `jonobr1/two.js` | MIT | 2026-12-12 | 8 915 | API 2D agnostique (`svg`, `canvas`, `webgl`) | **Apprentissage conceptuel** (découplage scène / moteur de rendu + OpenSSF) |
| 10 | `mattdesl/gifenc` | MIT (`experimental`) | 2024-09-19 | 504 | Encodeur GIF pur JS (~9 Ko, PnnQuant + LZW) | **Apprentissage ciblé** (export client vectoriel plat en Web Workers, sans dithering) |
| 11 | `jeremyckahn/shifty` | MIT | 2026-12-07 | 1 742 | Moteur tweening TS *headless* (`Promise`) | **Patron repris** (`[ENG-04]` calcul pur séparé de `render` + séquences `async/await`) |
| 12 | `lume/lume` | MIT | 2026-12-12 | 1 708 | Web Components 3D CSS3D/WebGL (`<lume-box>`) | **Apprentissage + garde-fous** (`element-behaviors`, GPU/batterie/`reduced-motion`) |
| 13 | `CreateJS/TweenJS` | MIT | **2023-12-18** | 3 708 | Tweening JS historique | **Écarté (legacy)** ; seul concept retenu : Steps déterministes vs Actions (`[ENG-03]`) |
| 14 | `franciscop/ola` | MIT | 2026-10-24 | 2 013 | Interpolateur temps réel (spline d'Hermite) | **Patron repris** (`[ENG-02]` conservation de vélocité `v0` sur changement de cible) |

---

## 2. Fiches d'audit détaillées par dépôt

### 1. `flohoeller/affectui` — UI d'agents IA et composants mono-fichier React 19
- **Mécanique observée** : chaque composant ou bloc vit dans un fichier `.tsx` autonome (`components/*.tsx`, `blocks/*.tsx`, `motion/number-ticker.tsx`, `shimmer-loader.tsx`, `text-reveal.tsx`, `grid-background.tsx`) sans Tailwind ni librairie d'animation externe, installable via `shadcn` ou MCP. Propose des paires `*` vs `*-clean.tsx`.
- **Architecture skill (`skills/affectui/SKILL.md`)** : impose explicitement « *Read the item's reference file before writing any code; never guess a prop* », s'appuie sur `checklist.md`, `theming.md` et des exemples câblés (`example-ai-chat.md`, `example-agent-run.md`, `example-approvals.md`).
- **Ce qui vaut pour nos skills** : les patrons d'observabilité d'agents (`agent-tree`, `tool-call-card` en 1 ligne dépliable avec durée/statut/arguments/retry, `trace-waterfall` temps/coût, `decision-inbox` d'approbations, `context-map`, `agent-handoff`). Repris conceptuellement dans `ux-ui-design/references/12-...` (`[AIUI-04]`).
- **Limites / vigilance** : orienté exclusivement React 19 (incompatible avec notre bibliothèque native sans dépendance) ; modèle freemium (`Agent Tree` et `Trace Waterfall` sont marqués *Pro* hors du dépôt MIT).

### 2. `motiondivision/motion` — Moteur hybride natif + JavaScript
- **Mécanique observée** : monorepo structuré autour de `motion-dom`, `motion-utils`, `motion` et `framer-motion`. Associe les API navigateur GPU (`WAAPI`, `ScrollTimeline`) quand possible et bascule vers une boucle JS pour les ressorts physiques réels, mesures de mise en page (`FLIP`/layout transitions) et gestes.
- **Ce qui vaut pour nos skills** : confirme notre règle de moteur hybride (`[ENG-01]`) — garder CSS/WAAPI natif pour `transform`/`opacity`/`clip-path` et n'engager JS que sur ressorts interruptibles, `FLIP` et valeurs numériques non CSS.

### 3. `juliangarnier/anime` — Moteur JS modulaire, `scope` et WAAPI
- **Mécanique observée** : l'arborescence `src/` montre une séparation nette en modules spécialisés (`waapi/`, `layout/`, `scope/`, `draggable/`, `svg/`, `text/`, `timeline/`, `timer/`, `engine/`, `easings/`).
- **Ce qui vaut pour nos skills** : le patron **`scope`** (`[ENG-04]`) — lier un groupe d'animations à un conteneur, des media queries ou un cycle de composant pour tout nettoyer/réinitialiser d'un coup lors d'un démontage ou passage en `prefers-reduced-motion`, et isoler les modules (`waapi` séparé du moteur général).

### 4. `remotion-dev/skills` — Skills pour vidéo React (et alerte licence)
- **Mécanique observée** : architecture en routeur (`remotion-best-practices/SKILL.md` → sous-guides spécialisés `REFERENCE.md` : `remotion-create`, `remotion-captions`, `remotion-maps` Cesium/Mapbox/MapLibre, `remotion-markup` 3D/audio/ffmpeg/light-leaks/lottie) + scripts de validation CI (`validate-links.ts`, `sync-readme.ts`). Contient aussi une règle d'or en tête : *« Preserve user changes — If you detect a surprising change made in the meanwhile, don't overwrite it »*.
- **Ce qui vaut pour nos skills** : (1) la règle **Preserve user changes** ajoutée à `shared/skill-preamble.md` ; (2) la séparation stricte des cas d'usage de vidéo React vs UI web.
- **Alerte licence critique** : le dépôt GitHub `remotion-dev/skills` ne contient **aucun fichier `LICENSE`** (`NONE` via API) et `skills/remotion-license/REFERENCE.md` rappelle que **Remotion n'est gratuit que pour les particuliers et organisations de `<= 3` personnes** (licence commerciale payante au-delà). Incompatible avec un défaut « budget 0 €/mois » sans avertissement explicite (`[ENG-05]`).

### 5. `airbnb/lottie-web` — Lecteur JSON After Effects (`SVG` / `Canvas` / `Hybrid`)
- **Mécanique observée** : lit les exports JSON Bodymovin d'After Effects à travers trois moteurs (`SVGRenderer.js`, `CanvasRenderer.js`, `HybridRenderer.js`).
- **Limites fortes pour un agent & le web** : poids du runtime + des JSON vectoriels complexes ; format difficilement inspectable/modifiable finement par un agent texte sans outil Adobe ; **risque sécurité/CSP** si des expressions After Effects JavaScript sont activées (`eval`/injection sur fichiers non fiables) ; dépendance au travail de motion designer dans After Effects. Pertinent uniquement pour des illustrations animées ponctuelles figées, jamais pour l'interface interactive principale (`[ENG-05]`).

### 6. `ManimCommunity/manim` — Moteur vidéo mathématique déterministe (Python)
- **Mécanique observée** : repose sur `Mobject` (objets géométriques/LaTeX), `Animation`, `Scene`, `ValueTracker` (paramètre animable relié à des *updaters*) et deux renderers (`Cairo` 2D haute précision et `OpenGL`). Produit des vidéos/frames déterministes.
- **Ce qui vaut pour nos skills** : le concept de **`ValueTracker` + fonctions dérivées** (animer un seul paramètre scalaire dont dépendent courbes, tangentes et étiquettes synchronisées `[ENG-03]`) ; utile en génération de vidéos explicatives STEM/données côté Python, **hors jeu** pour une UI web interactive (dépendances Python, Cairo, LaTeX, FFmpeg).

### 7. `motion-canvas/motion-canvas` — Générateurs TypeScript & signaux réactifs
- **Mécanique observée** : `packages/core/src/` combine générateurs (`flow/`, `threading/`, fonctions `function*` avec `yield* all(...)` / `yield* waitFor(...)`), **signaux réactifs** (`signals/`), `scenes/`, `transitions/`, `tweening/` et un éditeur Vite temps réel pour caler visuels vectoriels et piste audio/voix off.
- **Ce qui vaut pour nos skills** : écrire une chorégraphie complexe comme une **partition impérative lisible à étapes** (`yield*`) plutôt qu'un plat de callbacks imbriqués (`[ENG-03]`), et utiliser la réactivité par signaux pour garder plusieurs formes et repères cohérents entre images. Idéal pour démos produit et vidéos vectorielles libres (MIT, sans limite de taille d'équipe contrairement à Remotion).

### 8. `konvajs/konva` — Graphe de scène Canvas2D interactif
- **Mécanique observée** : couche orientée objet sur HTML5 Canvas2D (`Stage → Layer → Group → Shape`), détection de clic via *hit-canvas* caché, glisser-déposer natif, `Transformer` (poignées de redimensionnement/rotation) et wrappers React/Vue/Svelte/Angular. *Note licence* : l'API GitHub remonte `NOASSERTION` mais le fichier `LICENSE` racine contient bien la **licence MIT** standard (Eric Rowell / Anton Lavrenov).
- **Ce qui vaut pour nos skills & piège majeur** : solution de référence pour éditeurs visuels, plans de salle ou tableaux blancs à grand nombre d'objets ; mais **tout contenu Canvas reste invisible au DOM, à Tab et aux lecteurs d'écran** — exige une couche DOM/ARIA miroir ou alternative clavier complète (`ACC-06`, `[ENG-05]`).

### 9. `jonobr1/two.js` — API 2D agnostique (`svg` / `canvas` / `webgl`)
- **Mécanique observée** : une scène unique (`Two`) pilotée par boucle `update` s'exécute indifféremment sur `src/renderers/svg.js`, `canvas.js` ou `webgl.js` sans réécrire les formes géométriques. Inclut une hygiène sécurité remarquable (`FUZZING_PLAN.md`, badges OpenSSF Best Practices & Scorecard).
- **Ce qui vaut pour nos skills** : prouve l'intérêt de **découpler le modèle géométrique du moteur de rendu** (`[ENG-04]` : démarrer en SVG accessible pour faible densité, basculer sur Canvas/WebGL uniquement si le nombre d'objets sature le DOM).

### 10. `mattdesl/gifenc` — Encodeur GIF pur JS rapide (~9 Ko)
- **Mécanique observée** : `src/` minimaliste et optimisé V8 (`pnnquant2.js` quantification PNN à <= 256 couleurs, `palettize.js`, `lzwEncode.js`, `stream.js`), distribué à ~9 Ko avant gzip, utilisable côté Node.js et navigateur avec **Web Workers** pour paralléliser par lots. Le README précise honnêtement : *experimental*, **aucun dithering**, idéal pour graphismes vectoriels/aplat plutôt que photo/vidéo.
- **Ce qui vaut pour nos skills** : référence légère et MIT quand une application doit exporter une micro-animation vectorielle en GIF directement côté client sans FFmpeg/WASM lourd, en limitant son usage aux aplats graphiques (`[ENG-05]`).

### 11. `jeremyckahn/shifty` — Tweening *headless* orienté `Promise`
- **Mécanique observée** : `src/` sépare complètement `interpolate.ts` / `bezier.ts` / `standard-easing-functions.ts` / `token.ts` (interpolation générique de nombres et chaînes CSS avec couleurs/unités) de toute manipulation DOM. Retourne une fonction `render` libre et s'enchaîne avec `async` / `await` (`tweenable.ts`).
- **Ce qui vaut pour nos skills** : le **découplage strict calcul mathématique / fonction `render`** (`[ENG-04]`) permet de piloter avec les mêmes courbes du DOM, un Canvas, un SVG ou un état audio sans dépendre d'un moteur particulier.

### 12. `lume/lume` — Web Components 3D déclaratifs + `element-behaviors`
- **Mécanique observée** : balises HTML standard (`<lume-scene>`, `<lume-box size="1 2 3">`) couplant CSS3D et WebGL, bâties sur `@lume/element` et **`element-behaviors`** (composition de comportements réutilisables attachés à n'importe quel élément HTML sans héritage multiple rigide).
- **Ce qui vaut pour nos skills & garde-fous** : composition par *behaviors* orthogonaux pertinente ; côté 3D web (`[ENG-05]`), imposer pause hors écran (`IntersectionObserver`), arrêt complet sous `prefers-reduced-motion`, et éviter la 3D décorative qui chauffe la batterie ou bloque la lecture.

### 13. `CreateJS/TweenJS` — Moteur historique à écarter, distinction Steps vs Actions à garder
- **Mécanique observée** : dernier push datant du **18 décembre 2023**, dépendances/patterns hérités d'EaselJS/CreateJS (`bower.json`, var/ES5 dans l'API historique). En revanche, sa documentation pose une distinction conceptuelle précieuse entre **Steps déterministes** (`to`, `wait` — rejouables à n'importe quelle position temporelle *scrubbing*) et **Actions impératives** (`call`, `set`, `play`, `pause` — sans durée, non déterministes lors d'un saut dans la timeline).
- **Verdict** : **ne pas recommander en nouvelle dépendance en 2026**, mais graver la séparation **Steps scrubbables vs Actions impératives** dans `ux-motion-design` (`[ENG-03]`).

### 14. `franciscop/ola` — Interpolation fluide temps réel en 100 lignes (spline d'Hermite)
- **Mécanique observée** : `ola.js` n'emploie aucune courbe CSS ni dépendance. Chaque dimension (`Single`) calcule position et dérivée première (`position(x0, v0, t1, t)` et `speed(...)` via polynôme cubique $a t^3 + b t^2 + c t + d$). Lorsqu'une nouvelle cible arrive en plein milieu d'un mouvement (`set`), il lit la **vitesse instantanée actuelle `v0`** et s'en sert comme tangente de départ de la nouvelle courbe.
- **Ce qui vaut pour nos skills** : c'est la réponse mathématique exacte et sans dépendance au problème d'interruption au clic/curseurs/scroll (`[ENG-02]` — zéro saut ni arrêt brutal quand la cible change pendant la transition). À reproduire dans nos composants natifs sans dépendance externe.

---

## 3. Matrice « Repris / Appris / Écarté » pour nos 25 skills

| Statut | Élément | Où intégré dans `agent-skills-suite` |
|---|---|---|
| **Repris** | Moteur hybride WAAPI + rAF (`Motion`), `scope` (`Anime.js`), calcul découplé (`Shifty`) | `ux-motion-design/references/05-moteurs-interpolation-et-selection-outils.md` (`[ENG-01]`, `[ENG-04]`) |
| **Repris** | Conservation de vélocité `v0` par spline d'Hermite (`Ola`) | `ux-motion-design/references/05-...` (`[ENG-02]`) |
| **Repris** | Séparation Steps déterministes vs Actions impératives (`TweenJS`, `Motion Canvas`, `Manim`) | `ux-motion-design/references/05-...` (`[ENG-03]`) |
| **Repris** | Matrice de choix d'outils + alertes licence/a11y/sécurité | `ux-motion-design/references/05-...` (`[ENG-05]`) |
| **Repris** | Observabilité d'agents (tool-call, sous-agents, cascade temps/coût, approbations — `affectUI`) | `ux-ui-design/references/12-coga-humain-ia-ethique-i18n.md` (§2.3 `[AIUI-04]`) |
| **Repris** | Ne pas écraser une modification locale surprenante hors session (`remotion-dev/skills`) | `shared/skill-preamble.md` (propagé aux 25 `SKILL.md`) |
| **Écarté (dépendance)** | Installer `CreateJS/TweenJS` en projet neuf (stagnant depuis déc. 2023) | Documenté en `[ENG-05]` |
| **Sous réserve stricte** | `remotion-dev/skills` (pas de `LICENSE`, payant > 3 pers.), `affectUI Pro` (hors repo), `Lottie` (JSON opaque + expressions CSP), `Konva` (a11y Canvas), `Lume` (GPU/3D), `gifenc` (pas de dithering) | Documenté en `[ENG-05]` et dans cet audit |
