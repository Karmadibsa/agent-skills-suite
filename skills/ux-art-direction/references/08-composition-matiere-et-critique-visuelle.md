# 08 — Composition hors gabarit, matière maîtrisée, vrai objet et critique visuelle

Complète la fiche `07` (monde visuel et planches) et la fiche `18` de `ux-ui-design` ([EXC-01]). Objectif : empêcher les règles anti-slop de produire des maquettes blanches mortes et standardisées, et imposer une exigence positive de métier visuel vérifiée sur captures réelles.

## 1. Brique 1 — Bannir le « squelette landing page IA » (`S28`)

Le réflexe statistique le plus visible d'une interface générée en vitrine ou en accueil est l'architecture unique :

`[Barre haute 3 liens] → [H1 + 2 lignes + 2 boutons à gauche | boîte texte/onglets à droite] → [3 colonnes d'avantages identiques en dessous]`.

Changer les couleurs, la police ou les bordures de ce gabarit ne crée **pas** une nouvelle direction artistique : cela produit trois variations du même wireframe. Ce squelette est donc proscrit par défaut dès qu'une page cherche une identité propre (`persuader`, `exposer`) ou lorsqu'on présente plusieurs pistes dans `docs/da/planches.html` [MB-01].

### Six grammaires de composition non interchangeables

Choisir une grammaire dictée par l'usage et l'objet réel du produit (et sur 3 planches DA, retenir **3 grammaires structurellement différentes**) :

| Grammaire | Silhouette distinctive | Quand l'utiliser |
|---|---|---|
| **1. Coquille produit vivante / établi plein cadre** | Rail étroit (`56–64 px`) ou barre d'instrument + grande scène interactive occupant l'écran sans hero marketing classique | Outil technique, suite de composants, logiciel où la manipulation prouve la valeur immédiatement |
| **2. Collage éditorial asymétrique et plan de preuve** | Typographie monumentale expressive d'un côté + empilement tactile d'épreuves réelles (captures, tirages, curseur comparateur) qui débordent légèrement | Marque incarnée, artisanat, studio, refonte voulant casser la rigidité SaaS |
| **3. Frontispice monumental + scène flottante surélevée** | Fond atmosphérique sobre en tête + grande fenêtre d'application claire qui émerge au premier écran avec ses vrais contrôles | Produit numérique moderne à forte lisibilité où l'interface elle-même est la pièce maîtresse |
| **4. Galerie d'objets vivants en ouverture** | Spécimens interactifs directement manipulables dès le haut de page ; texte réduit au titre, à la promesse et à l'action | Bibliothèque UI, outil visuel, éditeur, catalogue de composants |
| **5. Index typographique / table de spécimens** | Grille éditoriale tendue, filets nets `1 px`, colonnes asymétriques et aperçus déclenchés au survol ou au clic | Documentation vivante, archive, portfolio, studio typographique |
| **6. Fenêtre d'application cadrée sur fond de matière** | Fond texturé ou organique maîtrisé qui encadre une interface ultra-nette à fort contraste | Dashboard ou application dont l'environnement calme valorise la précision de l'outil |

---

La grammaire règle la page entière. Pour l'ouverture seule, choisir une famille de hero et alléger le premier écran avec la fiche `25` de `ux-ui-design` : une idée, une preuve, une action.

## 2. Brique 2 — Matière, lumière, profondeur et vraie typographie (`S29`, anti-stérilisation)

L'anti-slop bannit les effets gratuits (`S4` halos violets, `S6` verre flou partout, `S9` ombres boueuses uniformes) ; il n'impose **jamais** la platitude clinique (`#FFFFFF` + bordures `1 px` grises + texte brut en `system-ui` Windows/macOS). Une page sans slop mais sans matière ni voix typographique est une coquille vide (`S29`).

### Séparer le slop de la matière maîtrisée

| Dimension | Slop IA à rejeter | Matière maîtrisée [N5] |
|---|---|---|
| **Typographie d'affichage** | `system-ui` (Segoe UI, Arial, Roboto) sur une page `persuader` ou `exposer` (`S26`) | Couple assumé et auto-hébergé (ex. `Fraunces`, `Bricolage Grotesque`, `Space Grotesk` + corps très lisible + `JetBrains Mono` réservée au code), avec contraste franc d'échelle et de graisse |
| **Texture et grain** | Motifs bruyants ou images décoratives lourdes qui nuisent au contraste `[ACC-01]` | Micro-grain papier/métal SVG (`feTurbulence` à très faible opacité, `2–5 %`) ou trame millimétrée discrète intégrée dans une variable de surface |
| **Lumière et élévation** | Ombre noire opaque étalée sur toutes les cartes (`0 10px 30px #0004`) | Élévation calibrée en **2 couches maximum** (contact sec `1–2 px` + diffusion douce très légère) réservée aux plans réellement surélevés, + arête lumineuse supérieure `inset 0 1px 0 rgba(255,255,255,0.75)` (clair) ou `0.08` (sombre) |
| **Séparation et bordures** | Empilement `border: 1px` + grande ombre (`K3`) ou cartes dans des cartes (`S18`) | Tracer l'arête dans la variable `--shadow-*` via `inset 0 0 0 1px ...`, ou choisir franchement : filet `1 px` pour cloisonner, ombre calibrée pour faire flotter |

> **Hygiène `code_check.mjs` [N4] :** déclarer toutes les couleurs (translucides comprises), ombres et échelles dans des variables CSS (`:root` ou bloc thème de la planche) pour éviter `K1`/`K2`, maintenir `letter-spacing >= -0.03em` (`K13`), ne jamais placer de sur-titre juste avant `<h1>` (`K30`), et prévoir `@media (prefers-reduced-motion: reduce)` couvrant `*, *::before, *::after, ::backdrop` (`K9`).

### Un seul plan porte le contenu (figure-fond) [N2]

Dans une scène ou un écran animé, **un seul plan porte l'information**. Le décor arrière évoque le thème (repères de viseur, grille discrète, matière calme) mais ne rivalise pas avec un contenu manipulable : éviter de poser une photographie riche en plein écran directement derrière des objets interactifs ou autocollants, sauf si la zone qui les porte reste dégagée.

---

## 3. Brique 3 — Montrer le vrai objet, jamais une boîte de résumé

Sur un produit numérique ou une vitrine documentée, remplacer les encadrés de texte résumant l'interface (« 01 Clarté — Des écrans bien pensés ») par l'**objet réel** :

1. **Composant ou flux manipulable en direct** : une vraie démo interactive (`iframe` locale autonome ou widget réel connecté) que l'utilisateur peut cliquer/glisser dès le premier écran.
2. **Preuve visuelle réelle sourcée** : vraies captures avant/après du produit avec comparateur glissant, vraies miniatures d'aperçu (`preview.jpg`), vraie sortie d'audit ou vrai bloc de code copiable.
3. **Cohérence de contenu [S13]** : zéro faux témoignage, zéro métrique inventée ; les compteurs reflètent strictement les éléments vérifiables du dépôt.

---

## 4. Brique 4 — Critique visuelle impitoyable sur captures réelles (anti-complaisance)

Un audit statique à zéro défaut technique (`code_check = 0`, `slop_check = 0`, zéro débordement à `1440 px` et `375 px`) est un **prérequis d'hygiène**, jamais une preuve de qualité graphique. Une interface techniquement propre peut rester visuellement plate, froide ou interchangeable.

Avant de livrer ou soumettre une planche (`docs/da/planches.html`) ou une maquette (`docs/da/maquettes/`), capturer **réellement** chaque vue à **`1440×900`** et **`375×812`**, ouvrir chaque image et appliquer les tests éliminatoires, **les trois premiers à chaque écran, le quatrième dès que plusieurs pistes sont comparées** :

1. **Test du flou (silhouette et hiérarchie)** : en plissant les yeux (ou à 25 % de taille), la composition reste-t-elle lisible et singulière ? Dans `planches.html`, les 3 directions produisent-elles **3 silhouettes nettement différentes** ? Si deux planches se ressemblent en miniature → **échec, refondre la structure**.
2. **Test du vrai objet (matière vivante vs texte en boîte)** : au-dessus de la ligne de flottaison, le regard rencontre-t-il un objet tangible, interactif ou visuellement incarné — ou une simple boîte rectangulaire contenant 3 lignes de texte ? Si le premier écran ne montre que des phrases encadrées → **échec**.
3. **Test de référence réelle (niveau studio)** : posée à côté des meilleures références actuelles du secteur (produits phares, studios d'édition ou sélections Mobbin analysées selon `[ORI-01]`), **en commençant par la vue la plus faible**, jamais par la plus flatteuse, la maquette tient-elle la comparaison sur la typographie d'affichage, la matière, le contraste et le repli mobile `375 px` ? Si elle paraît générique, terne ou tassée → **échec, itérer sur captures avant de répondre à l'utilisateur**.
4. **Test anti-variante cosmétique (planches multi-pistes et vitrines de design system)** : chaque piste proposée dans `planches.html` ou un prototype comparatif doit déclarer explicitement sa grammaire (§1, 1 à 6). Si plus d'une piste partage la même silhouette d'ouverture (`H1 gauche | panneau droite`, `S28`), des grilles de cartes bordées uniformes (`S18`), ou ne varie que par la position du menu, la palette et la police → **échec, reconstruire avant soumission**. Sur un projet interne ou un site vitrine de système de design, réussir `code_check = 0` et `slop_check = 0` reste un simple seuil d'hygiène : lire les fiches `07`, `08`, `10`, `11` (et `ux-ui-design` `18`, `22`) avant le premier trait HTML/CSS et rejeter tout premier jet qui ressemble à un kit UI ou comparateur sage.

## 5. Processus créatif proportionné (`[PROC-01..02]`)

Inspiré du Double Diamond (Design Council) et d'ISO 9241-210:2019 (notices publiques `[N3]`), modulé strictement selon l'ampleur (0 cérémonie sur une retouche locale) :

- **[PROC-01] Divergence puis convergence argumentée** [N3, N5] : sur création complète ou refonte, explorer **2–3 concepts réellement distincts** (grammaires différentes de la §1 + références analysées sans copie) puis arbitrer selon critères explicites (besoin, clarté, identité, accessibilité, coût/performance) avec le propriétaire avant l'implémentation de masse.
- **[PROC-02] Prototype tôt → craft → preuve réelle** [N3] : maquetter le flux principal et ses états limites en HTML léger avec contenu crédible avant de figer le reste, puis exécuter la passe de finition visuelle (§4) et les retours terrain (`project-discovery-validation` `08`) plutôt qu'une longue suite de documents théoriques.

## 6. Sources et crédits

- Retour d'expérience interne de la suite sur `docs/da/planches.html` (décembre 2026) [N3]/[N5].
- Cohérence des niveaux : accessibilité et contrastes `[ACC-01]`..`[ACC-06]` `[N1]` priment toujours sur tout choix de matière ou de composition `[N5]`.
