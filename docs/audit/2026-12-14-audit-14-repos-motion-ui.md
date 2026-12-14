# Audit technique des 14 dépôts GitHub · Code interne, fonctionnement réel et apports

Date : 14 décembre 2026 · Issue de suivi : [#229](https://github.com/Karmadibsa/agent-skills-suite/issues/229) · Méthode : inspection directe des métadonnées API GitHub, fichiers `LICENSE`, arborescences sources et **lecture des fichiers sources clés** de chaque dépôt (aucune exécution ni copie de code tiers).

---

## 1. Tableau synthétique des 14 dépôts inspectés

| # | Dépôt | Licence vérifiée | Dernier push | Étoiles | Fichier source clé lu | Verdict d'intégration |
|---|---|---|---|---|---|---|
| 1 | `flohoeller/affectui` | MIT (75 gratuits + Pro hors dépôt) | 2026-12-14 | 1 470 | `components/decision-inbox-clean.tsx`, `skills/affectui/SKILL.md` | **Patron repris** (`[AIUI-04]` observabilité d'agents + règle prop) |
| 2 | `motiondivision/motion` | MIT | 2026-12-14 | 36 536 | `packages/motion-dom/src/frameloop/batcher.ts` | **Patron repris** (`[ENG-01]` pipeline 8 étapes + `maxElapsed = 40 ms`) |
| 3 | `juliangarnier/anime` | MIT | 2026-12-08 | 75 826 | `src/scope/scope.js`, `src/waapi/waapi.js` | **Patron repris** (`[ENG-04]` hiérarchie `Scope` + voie WAAPI) |
| 4 | `remotion-dev/skills` | `NONE` dans le repo (Remotion payant > 3 pers.) | 2026-12-14 | 9 378 | `SKILL.md`, `scripts/validate-links.ts`, `remotion-license/REFERENCE.md` | **Patron partiel + alerte licence** (*Preserve user changes* dans `skill-preamble`) |
| 5 | `airbnb/lottie-web` | MIT | 2025-09-01 | 32 977 | `player/js/renderers/SVGRenderer.js` | **Apprentissage & garde-fous** (3 renderers, `renderedFrame`, CSP/poids) |
| 6 | `ManimCommunity/manim` | MIT | 2026-12-13 | 44 109 | `manim/mobject/value_tracker.py` | **Apprentissage conceptuel** (`ValueTracker` scalaire + `add_updater`) |
| 7 | `motion-canvas/motion-canvas` | MIT | 2026-07-02 | 21 036 | `packages/core/src/signals/createSignal.ts`, `flow/all.ts` | **Patron repris** (`[ENG-03]` coroutines générateurs + signaux `deepLerp`) |
| 8 | `konvajs/konva` | MIT (`LICENSE` ; API `NOASSERTION`) | 2026-12-09 | 15 198 | `src/Canvas.ts` | **Matrice + alerte a11y** (double canvas HiDPI/HitContext, repli DOM/ARIA) |
| 9 | `jonobr1/two.js` | MIT | 2026-12-12 | 8 915 | `src/two.js`, `src/renderers/*` | **Apprentissage conceptuel** (graphe géométrique agnostique + OpenSSF) |
| 10 | `mattdesl/gifenc` | MIT (`experimental`) | 2024-09-19 | 504 | `src/index.js`, `src/pnnquant2.js` | **Apprentissage perf** (buffers typés réutilisés hors boucle, aplats) |
| 11 | `jeremyckahn/shifty` | MIT | 2026-12-07 | 1 742 | `src/tweenable.ts`, `src/token.ts` | **Patron repris** (`[ENG-04]` calcul pur `Promise` séparé de `render`) |
| 12 | `lume/lume` | MIT | 2026-12-12 | 1 708 | `src/core/Element3D.ts` | **Apprentissage + garde-fous** (`element-behaviors`, GPU/batterie/`reduced-motion`) |
| 13 | `CreateJS/TweenJS` | MIT | **2023-12-18** | 3 708 | `src/tweenjs/Tween.js` | **Écarté (legacy)** ; concept retenu : Steps déterministes vs Actions (`[ENG-03]`) |
| 14 | `franciscop/ola` | MIT | 2026-10-24 | 2 013 | `ola.js` | **Patron repris** (`[ENG-02]` Hermite `v0` + évaluation paresseuse à la lecture) |

---

## 2. Fonctionnement interne réel et apports par dépôt

### 1. `flohoeller/affectui` — UI d'agents IA et composants mono-fichier React 19
- **Fonctionnement interne (code lu : `components/decision-inbox-clean.tsx`, `skills/affectui/SKILL.md`)** :
  - Chaque composant est un fichier `.tsx` autonome avec styles CSS injectés en interne (zéro Tailwind, zéro librairie d'animation externe).
  - Dans `decision-inbox-clean.tsx`, l'état local suit `{ open, answered, gone }` par décision, formate les compteurs via `Intl.NumberFormat`, affiche une brève confirmation puis replie la ligne traitée tout en dépliant automatiquement la suivante en attente.
  - Son skill `SKILL.md` impose : *« Read the item's reference file before writing any code; never guess a prop »*, en séparant variantes stylées (`*`) et sobres (`*-clean.tsx`) et exemples câblés (`example-ai-chat.md`, `example-agent-run.md`, `example-approvals.md`).
- **Apport concret pour notre suite** : patrons d'observabilité d'agents repris dans `[AIUI-04]` (`12-coga-humain-ia-ethique-i18n.md`) ; renforcement de notre discipline *lire la fiche exacte avant d'inventer une API/prop*. Hors React 19 et hors dépôt MIT (items Pro payants à part).

### 2. `motiondivision/motion` — Moteur hybride 8 étapes par frame
- **Fonctionnement interne (code lu : `packages/motion-dom/src/frameloop/batcher.ts`)** :
  - Monorepo structuré en `motion-dom`, `motion-utils`, `motion`, `framer-motion`.
  - Le cœur `createRenderBatcher` ordonne chaque frame `requestAnimationFrame` en **8 passes strictes** (`stepsOrder`) : `setup → read → resolveKeyframes → preUpdate → update → preRender → render → postRender`. Regrouper toutes les lectures DOM (`read`) avant toutes les écritures (`render`) élimine le *layout thrashing* (recalculs de mise en page en cascade).
  - Applique `maxElapsed = 40 ms` pour borner le pas de temps si l'onglet revient d'arrière-plan (évite que les animations sautent brutalement à la reprise).
- **Apport concret pour notre suite** : gravé dans `[ENG-01]` (`05-moteurs-interpolation-et-selection-outils.md`) — regrouper lectures puis écritures en 1 tick `rAF` + borner `delta <= 40 ms`, tout en préférant CSS/WAAPI natif sur `transform`/`opacity`.

### 3. `juliangarnier/anime` — Architecture modulaire par `Scope` et voie WAAPI
- **Fonctionnement interne (code lu : `src/scope/scope.js`, `src/waapi/waapi.js`)** :
  - Sépare proprement moteurs et domaines (`waapi/`, `layout/`, `scope/`, `draggable/`, `svg/`, `text/`, `timeline/`).
  - La classe `Scope` s'enregistre auprès d'un éventuel scope parent (`if (scope.current) scope.current.register(this)`), lie ses instances à un élément `root` et aux *media queries*, et expose une méthode de nettoyage/réversion unique.
- **Apport concret pour notre suite** : patron **`scope`** (`[ENG-04]`) — toute animation d'un module UI doit être rattachée à une portée nettoyable d'un bloc au démontage, au redimensionnement et au changement de `prefers-reduced-motion` (`[MEM-02]`).

### 4. `remotion-dev/skills` — Routeur skills CI & règle *Preserve user changes*
- **Fonctionnement interne (code lu : `skills/remotion-best-practices/SKILL.md`, `scripts/validate-links.ts`, `remotion-license/REFERENCE.md`)** :
  - `SKILL.md` reste un routeur minimal qui délègue à des guides spécialisés (`remotion-create`, `remotion-captions`, `remotion-maps`, `remotion-markup`) ; `validate-links.ts` contrôle automatiquement chaque lien Markdown relatif en CI via regex et résolution de chemin.
  - Pose explicitement en tête : *« Preserve user changes — If you detect a surprising change made in the meanwhile, don't overwrite it »*.
- **Apport concret & alerte licence** : règle *Preserve user changes* ajoutée à `shared/skill-preamble.md` (propagée aux 25 skills). **Attention** : aucune `LICENSE` dans ce repo (`NONE` via API) et Remotion n'est gratuit que jusqu'à `3` personnes (`remotion-license/REFERENCE.md`).

### 5. `airbnb/lottie-web` — Triple renderer SVG / Canvas / Hybrid
- **Fonctionnement interne (code lu : `player/js/renderers/SVGRenderer.js`)** :
  - Parse un JSON exporté par Bodymovin (After Effects) et délègue à `SVGRenderer`, `CanvasRenderer` ou `HybridRenderer`.
  - `SVGRenderer` maintient `renderedFrame`, génère `<defs>`/`<g>` de masques et crée `<title>`/`<desc>` reliés à `aria-labelledby` si fournis en config.
- **Apport concret & limites** : utile uniquement pour illustrations vectorielles figées venues d'After Effects ; peu inspectable/éditable par une IA textuelle, alourdit le bundle et exige de désactiver les expressions AE évaluées en JS (risque CSP/XSS, `[ENG-05]`).

### 6. `ManimCommunity/manim` — `ValueTracker` et fonctions dérivées
- **Fonctionnement interne (code lu : `manim/mobject/value_tracker.py`)** :
  - `ValueTracker` hérite lui-même de `Mobject` (objet mathématique animable sans géométrie affichée). On anime ce seul nombre via `.animate` pendant que flèches, courbes et étiquettes LaTeX lisent `tracker.get_value()` via `.add_updater(...)`.
- **Apport concret** : excellent patron mental de **source scalaire unique** pour animer graphiques et repères synchronisés (`[ENG-03]`) ; réservé côté Python aux vidéos explicatives STEM (dépendances Python/Cairo/LaTeX/FFmpeg).

### 7. `motion-canvas/motion-canvas` — Générateurs TypeScript et signaux réactifs
- **Fonctionnement interne (code lu : `packages/core/src/signals/createSignal.ts`, `packages/core/src/flow/all.ts`)** :
  - `createSignal` encapsule valeur courante + fonction d'interpolation (`deepLerp` par défaut sur nombres, couleurs, vecteurs).
  - Les scènes utilisent des coroutines générateurs TypeScript (`function*`) orchestrées par `all(...tasks)` (`yield task; yield* join(...tasks)`), permettant de jouer animations en parallèle ou en série avec une syntaxe linéaire claire synchronisée sur une timeline visuelle et audio.
- **Apport concret** : confirme l'intérêt d'une partition lisible par flux d'étapes déterministes (`[ENG-03]`) et constitue une alternative 100 % MIT (sans limite d'effectif) pour vidéos vectorielles explicatives.

### 8. `konvajs/konva` — Double canvas HiDPI et *hit-graph* O(1)
- **Fonctionnement interne (code lu : `src/Canvas.ts`)** :
  - Instancie des enveloppes séparées pour le canvas visible (`SceneContext` mis à l'échelle par `devicePixelRatio` via `Konva.pixelRatio`) et un **canvas caché dédié au picking** (`HitContext` logique avec optimisation `willReadFrequently`), pour tester instantanément quelle forme est sous le curseur sans re-calculer toute la géométrie en JS.
- **Apport concret & piège a11y** : référence MIT (vérifiée dans `LICENSE`) pour plans, tableaux blancs et éditeurs denses (`[ENG-04]`, `[ENG-05]`), mais impose un miroir DOM/clavier/ARIA car Canvas reste opaque aux lecteurs d'écran (`ACC-06`).

### 9. `jonobr1/two.js` — Graphe géométrique agnostique du renderer
- **Fonctionnement interne (code lu : `src/two.js`)** :
  - Expose une hiérarchie vectorielle unifiée (`Group`, `Path`, `Shape`, `Anchor`, `Matrix`, `Vector`, `Text`, `parseSvg`) indépendante des trois cibles (`src/renderers/svg.js`, `canvas.js`, `webgl.js`). Embarque plan de fuzzing et badges OpenSSF Scorecard.
- **Apport concret** : modèle de découplage entre description géométrique et moteur d'affichage (`[ENG-04]` : démarrer en SVG accessible, basculer sur Canvas/WebGL uniquement si la charge DOM l'exige).

### 10. `mattdesl/gifenc` — Encodage GIF zéro allocation GC par frame
- **Fonctionnement interne (code lu : `src/index.js`)** :
  - Réutilise **hors boucle** les tampons binaires typés partagés entre toutes les images (`accum = new Uint8Array(256)`, `htab = new Int32Array(5003)`, `codetab = new Int32Array(5003)`), applique quantification PNN (`pnnquant2.js`) puis compression LZW (`lzwEncode.js`) en ~9 Ko compatible Web Workers. Statut *experimental* et absence volontaire de *dithering*.
- **Apport concret** : patron de performance JS critique (`[ENG-04]` : **réutiliser des tableaux typés hors boucle `rAF`/encodage** pour éviter les pauses de ramasse-miettes) et option MIT légère pour export GIF d'aplats vectoriels (`[ENG-05]`).

### 11. `jeremyckahn/shifty` — Moteur de tweening *headless* `Promise`
- **Fonctionnement interne (code lu : `src/tweenable.ts`, `src/token.ts`)** :
  - Interpole nombres, couleurs et chaînes CSS (`token.ts`) purement en mémoire et passe les valeurs calculées à un callback `render`, sans jamais toucher au DOM directement. Retourne des `Promise` chaînées en `async/await`.
- **Apport concret** : confirme l'isolation mathématique du moteur de progression vs couche d'affichage (`[ENG-04]`).

### 12. `lume/lume` — Web Components 3D et *behaviors* composables
- **Fonctionnement interne (code lu : `src/core/Element3D.ts`)** :
  - Déclare scènes et solides 3D en balises HTML standard (`<lume-element3d>`, `<lume-box>`) couplant CSS3D/WebGL, étendus par **`element-behaviors`** (greffons de comportement attachés aux nœuds HTML sans héritage multiple).
- **Apport concret** : patron de comportements composables sans héritage lourd ; encadrement strict de la 3D web (pause hors vue, coût batterie/GPU, coupure sous `prefers-reduced-motion`).

### 13. `CreateJS/TweenJS` — Moteur héritage, Steps vs Actions
- **Fonctionnement interne (code lu : `src/tweenjs/Tween.js`)** :
  - Modèle dual entre **Steps** (`to`, `wait` : fonction pure du temps, positionnable arbitrairement) et **Actions** (`call`, `set`, `play`, `pause` : effets instantanés non déterministes lors d'un saut temporel). Dépôt inactif depuis le **18 décembre 2023**.
- **Apport concret** : ne plus l'installer en projet neuf, mais graver sa séparation Steps scrubbables / Actions impératives dans `[ENG-03]`.

### 14. `franciscop/ola` — Hermite `v0` & évaluation paresseuse sans boucle
- **Fonctionnement interne (code lu : `ola.js`)** :
  - Implémente en ~100 lignes une spline cubique d'Hermite (`position(x0, v0, t1, t)` et sa dérivée analytique `speed(...)`).
  - Point architectural remarquable : **`Ola` n'exécute aucune boucle `requestAnimationFrame` interne !** Il définit des accesseurs `Object.defineProperty(values, key, { get: () => value.get(new Date()), set: val => value.set(val) })` : la valeur n'est calculée **qu'au moment exact où le consommateur la lit** (*lazy evaluation*). Lors d'un `.set(val)`, il calcule position et vitesse courantes (`this.speed = this.getSpeed(now)`) pour enchaîner sans rupture de tangente.
- **Apport concret** : pattern repris intégralement sans dépendance dans `[ENG-02]` (zéro CPU au repos, 0 à-coup lors d'une interruption en plein vol).

---

## 3. Matrice « Repris / Appris / Écarté »

| Statut | Élément & source exacte | Où intégré dans la suite |
|---|---|---|
| **Repris** | Pipeline 8 étapes + `delta <= 40 ms` (`Motion` `batcher.ts`), `Scope` (`Anime.js` `scope.js`), calcul découplé (`Shifty` / `Two.js`), buffers réutilisés (`gifenc`), double canvas (`Konva`) | `ux-motion-design/references/05-moteurs-interpolation-et-selection-outils.md` (`[ENG-01]`, `[ENG-04]`) |
| **Repris** | Hermite `v0` + évaluation paresseuse à la lecture (`Ola` `ola.js`) | `ux-motion-design/references/05-...` (`[ENG-02]`) |
| **Repris** | Steps scrubbables vs Actions impératives + signaux/générateurs (`TweenJS`, `Motion Canvas`, `Manim`) | `ux-motion-design/references/05-...` (`[ENG-03]`) |
| **Repris** | Matrice de sélection d'outils + alertes licence/a11y/sécurité | `ux-motion-design/references/05-...` (`[ENG-05]`) |
| **Repris** | Observabilité d'agents & boîtes de décision (`affectUI` `decision-inbox-clean.tsx`) | `ux-ui-design/references/12-coga-humain-ia-ethique-i18n.md` (§2.3 `[AIUI-04]`) |
| **Repris** | *Preserve user changes* (`remotion-dev/skills`) | `shared/skill-preamble.md` (propagé aux 25 `SKILL.md`) |
| **Diffusé en vulgarisation** | Synthèse pédagogique + mécaniques internes des 14 dépôts | `docs/connaissances/03-motion-moteurs-matieres-et-14-repos.md` (prêt `#123`/`#228`) |
| **Écarté (dépendance)** | `CreateJS/TweenJS` (stagnant depuis déc. 2023) | Documenté en `[ENG-05]` |
| **Sous réserve stricte** | `remotion-dev/skills` (`NONE` / > 3 pers. payant), `affectUI` Pro, `lottie-web` (CSP), `Konva` (a11y Canvas), `Lume` (GPU), `gifenc` (pas de dithering) | Documenté en `[ENG-05]` et dans cet audit |
