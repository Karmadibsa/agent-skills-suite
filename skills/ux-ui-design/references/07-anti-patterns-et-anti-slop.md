# 07 — Anti-Patterns IA & Prompts Prêts à Injecter (CLAUDE.md / Cursor)

Référentiel d'ingénierie UI/UX conçu pour éradiquer les défauts récurrents des interfaces générées par intelligence artificielle et fournir des directives strictes d'intégration continue.

Voir aussi : fiche 14 (largeur d'écran et mise en page, seuils chiffrés), fiche 15 (catalogue des signatures S1–S22 avec leur détection), fiche 16 (brief en 5 lignes et gabarits). Détecteur automatique : `scripts/slop_check.mjs`.

## 1. Catalogue des 10 Anti-Patterns IA à Bannir Systématiquement

| N° | Anti-Pattern fréquent des IA | Pourquoi c'est nocif (base scientifique) | Correction obligatoire |
| --- | --- | --- | --- |
| 1 | Dashboard rempli de fausses cartes KPI décoratives en haut de page | Viol de la loi de Hick et du test des 5 secondes ; surcharge cognitive et retarde l'accès à l'action principale. | Afficher d'abord l'action principale et l'état utile (reprendre, créer, rechercher). Placer les métriques secondaires sous le flux métier principal. |
| 2 | Grilles de grandes cartes (Bento Grids) pour afficher des listes de données | Faible densité d'information, scroll excessif sur PC et mobile, rupture du balayage visuel vertical. | Utiliser des listes compactes ou des tableaux structurés avec actions rapides au survol/focus. |
| 3 | Carrousel d'onboarding bloquant de 4 à 6 écrans au premier lancement | Effondrement du Time-to-First-Value (NN/g) ; taux d'abandon immédiat élevé par friction inutile. | Accès direct à l'interface opérationnelle + aide contextuelle progressive Just-In-Time (in-situ). |
| 4 | Modales de confirmation « Êtes-vous sûr ? » sur chaque action | Fatigue décisionnelle et phénomène d'habituation (validation réflexe sans lecture du message). | Exécution immédiate avec fenêtre d'annulation + Toast de confirmation contenant un bouton « Annuler » (durée 5s). Modales réservées aux actions destructives irréversibles. |
| 5 | Débauche de dégradés néon, ombres portées lourdes et bordures arc-en-ciel | Bruit visuel massif, baisse du contraste WCAG, esthétique « template IA générique » datée. | Surfaces neutres teintées vers la couleur de marque, filets de 1 px, ombre réservée aux calques réels (menus, modales), une seule couleur d'accent fonctionnelle (fiche 15, S4 et S9). |
| 6 | Textes longs et blocs de paragraphes non hiérarchisés dans l'UI | Violation des lois d'eye-tracking en F et du modèle de mémoire de Miller (4±1 blocs d'information). | Microcopy courte (1 ligne maximum par consigne), titres scannables, détails techniques intégrés dans des éléments repliables (<details>). |
| 7 | Boutons d'action principaux placés tout en haut de l'écran sur mobile | Hors de portée de la Zone du Pouce (Steven Hoober) ; force des étirements ou l'usage de deux mains. | Placer l'ensemble des actions primaires et la navigation principale dans le tiers inférieur de l'écran mobile. |
| 8 | Icônes décoratives sans libellé ou métaphores ambiguës | Ralentissement cognitif majeur (étude NN/g Icon Usability) lié à l'absence d'affordance claire. | Icônes universelles seules tolérées uniquement si accompagnées d'un aria-label clair (poubelle, crayon, loupe) ; libellé textuel obligatoire pour tout le reste. |
| 9 | Animations lentes (>400ms), rebonds exagérés ou absence totale de transition | Sensation d'inertie de l'UI (Seuil de Doherty < 400ms) ou rupture spatiale soudaine perturbant l'attention. | Transitions fluides 150–250ms en ease-out sur les états modifiés + support strict du media query prefers-reduced-motion. |
| 10 | Chiffres non alignés et polices proportionnelles dans les colonnes numériques | Difficulté de comparaison visuelle rapide due au décalage de largeur des caractères. | Appliquer impérativement font-variant-numeric: tabular-nums et aligner le texte à droite sur les colonnes de chiffres. |

## 1B. Règles Avancées Anti-Slop IA (Éradiquer le rendu « généré par LLM »)

Le « slop » désigne la tendance statistique des modèles de langage à reproduire les motifs visuels, structurels et rédactionnels les plus fréquents de leur corpus d'entraînement (souvent issus de templates Dribbble bas de gamme, de landing pages SaaS génériques ou de composants mal conçus). Pour éliminer cette impression d'interface « générée par IA », 12 règles strictes doivent être appliquées.

### 1. Anti-Slop Visuel

- Palette par défaut bannie : Interdiction d'utiliser les combinaisons violet/indigo/cyan fluo par défaut. Privilégier des neutres sobres et une seule couleur d'accent fonctionnelle.

- Dégradés sur les titres bannis : Supprimer les effets de texte dégradé (ex: bg-clip-text text-transparent). Le texte doit rester parfaitement lisible avec un contraste fort.

- Ombres colorées diffuses et glassmorphisme : Bannir les ombres portées hyper-saturées (ex: shadow-purple-500/30) et le glassmorphisme abusif sur chaque carte. Utiliser des bordures 1px et un fond neutre.

### 2. Anti-Slop Structurel

- Encapsulation systématique dans des cartes : Ne pas isoler chaque donnée dans une <Card> distincte. Préférer une séparation épurée via les espaces (gap) ou de simples lignes de séparation 1px.

- Sections « Hero » marketing déplacées : Bannir les bannières de bienvenue géantes dans les applications métier authentifiées. L'utilisateur doit accéder immédiatement à ses données et outils de travail.

- Maitrise du scroll vertical : Limiter le défilement excessif. L'information essentielle et les actions principales doivent tenir au-dessus de la ligne de flottaison (above-the-fold).

- En-têtes de page géants bannis (Header Bloat) : Proscrire les gros blocs de header avec grand H1, sous-titre explicatif et marges exagérées consommant le quart supérieur de l'écran. Utiliser une barre de titre compacte (44–52px) incluant titre (18–20px), fil d'Ariane et actions primaires alignées à droite.

- Syndrome « Colonne étroite centrée » banni sur Desktop : Ne pas appliquer de contraintes de largeur arbitraires (ex: max-w-3xl ou max-w-4xl) sur des pages d'accueil, pages produit, tableaux, dashboards ou outils métier. La limite de 60–75 caractères s'applique à la colonne de texte, pas à la page. Seuils par type de page et par largeur (1280, 1440, 1920 px) : fiche 14 [LAY-01], [LAY-02].

### 3. Anti-Slop Textuel (UX Writing)

- Zéro emoji dans l'interface métier : Proscrire l'usage d'emojis décoratifs dans les titres, boutons ou messages. Préférer des icônes SVG précises si nécessaire.

- Formules marketing creuses bannies : Éliminer les tournures telles que « Bienvenue sur votre espace intelligent », « Découvrez nos fonctionnalités puissantes », « Gérez facilement vos... ». Aller droit au but.

- Explicitation concise sans redondance : Ne pas ajouter de sous-titre expliquant de manière évidente le bouton qu'il surmonte. Limiter la microcopy à 1 ligne utile.

### 4. Anti-Slop de Code & Architecture

- Valeurs magiques CSS interdites : Toutes les couleurs, espacements et ombres doivent référencer des tokens du Design System (pas de valeurs arbitraires codées en dur).

- Éléments cliquables accessibles : Utiliser impérativement des éléments semantic HTML (ex: <button> ou <a>) au lieu de <div onClick> non accessibles au clavier.

- Gestion exhaustive des états asynchrones : Chaque vue effectuant un chargement doit intégrer un état de chargement (skeleton screen/spinner avec role="status"), un état vide explicite (empty state) et un traitement d'erreur clair.

### 5. Critères de Validation Anti-Slop (QA)

- Test 1 - Densité : L'écran principal affiche-t-il les données clés sans exiger un scroll immédiat ?

- Test 2 - Neutralité : L'interface évite-t-elle les dégradés décoratifs et le violet/indigo générique ?

- Test 3 - Sobriété textuelle : Est-elle exempte d'emojis UI et d'accroches marketing superflues ?

- Test 4 - Robustesse async : Les 3 états (chargement, vide, erreur) sont-ils prévus et testés ?

- Test 5 - Accessibilité : Tous les boutons sont-ils cliquables au clavier avec des éléments natifs ?

- Test 6 - Support utilisateur : Le module de retour « Bug ou idée ? » (Doc 08) est-il accessible et opérationnel ?

- Test 7 - Détecteur : `node scripts/slop_check.mjs page.html --mobile` rend-il 0 signal « fort » à 1280, 1440 et 1920 px, en clair et en sombre (fiche 15) ?

## 2. Bloc Prêt à Injecter — Règles Globales (à coller dans CLAUDE.md ou .cursorrules)

```
# Directives de Développement Front-End & System Design UI/UX
## Core Philosophy
- Prioritize high information density, low cognitive load, and instant interaction speed.
- Apply strict Progressive Disclosure: show essential controls first, secondary options on demand.
- Target WCAG 2.2 AA compliance natively.
- Eliminate LLM "Slop": Zero UI emojis, zero fluffy marketing text, zero decorative gradients (e.g. `bg-clip-text`), and no default purple/indigo/cyan palettes.
## UX Architecture & Layout
- Anti-Bento Grid Policy: Do NOT use card grids for tabular, sequential, or dense data. Use structured data tables or compact vertical lists.
- Dashboard Rules: Never generate top-level decorative KPI cards unless explicitly requested. Render the primary action workspace and recent active objects immediately.
- Mobile Layout (Thumb Zone): Place primary actions, floating triggers, and main navigation inside the bottom 33% of the viewport on mobile viewports.
- Onboarding: Zero blocking carousels. Deliver direct UI access with inline Just-In-Time contextual hints.
- Scroll & Density Management: Keep primary workflows strictly above-the-fold. Limit vertical scrolling height and avoid wrapping every single piece of data in card containers.
- Header Density: Eliminate header bloat (large H1 + multi-line subtitle consuming top 25% of viewport). Use compact action headers (44-52px height max) combining title (18-20px), breadcrumbs, and right-aligned actions.
- Desktop Width Utilization: Anti-narrow centered layout policy. Do NOT put landing pages, product pages, tools, tables or dashboards in a centered narrow container (`max-w-3xl` to `max-w-6xl`). Limit line length (`max-width: 66ch`) on the text column, never on the page. Content must span >= 80/75/65% of the viewport at 1280/1440/1920px on marketing and product pages, >= 90% on tools and dashboards; use asymmetric 12-column grids, sidebar + list + detail, full-bleed sections and bleeding images.
## Interaction & State Management
- Destructive Actions: Use confirmation modals ONLY for irreversible data loss.
- Non-Destructive Actions: Execute immediately and trigger an optimistic UI update. Show a Toast notification with a clear "Undo" action (visible for 5000ms).
- Microcopy: Maximum 1 sentence per UI instruction or contextual label. Keep text scannable and free of generic filler ("Welcome to your smart workspace").
- Async & Loading States: Every async view must natively implement Skeleton Screens or Spinner components (`role="status"`), clean Empty States, and explicit Error Boundaries.
- User Feedback Integration: Always embed or link the standard feedback module ("Bug ou idée ?", see Doc 08) in the app chrome/footer.
## Design System & Styling Rules
- Color Palette: Neutral surfaces tinted toward the brand hue (not the framework's default slate + indigo), OKLCH tokens, light and dark themes. Limit chromatic accent colors to exactly ONE functional brand tone. No decorative gradients, glows or blurred halos.
- Typography: Pick at least one deliberate typeface for headings (self-hosted, or a named local stack); the system stack alone, or Inter/Roboto/Arial everywhere, reads as a template. The system stack is acceptable for dense tools when stated in the brief.
  - Apply `font-variant-numeric: tabular-nums` on all numeric data columns, financial values, and counters.
  - Right-align numeric columns in data tables.
- Borders & Elevation: Group with spacing and background first, 1px rules only where structure needs them. Shadows only for real layers (menus, popovers, modals, sticky or dragged elements); no card inside a card.
- Slop signatures: no hero centered + 3 icon cards, no identical icon-tile grids, no gradient text, no glassmorphism by default, no all-caps eyebrow above every heading, no gray-on-gray text, no fabricated testimonials, logos or numbers. Run `node scripts/slop_check.mjs` before handoff (0 "fort").
- Icons: Never render standalone ambiguous icons. Icons must either feature an explicit text label or contain a strict, descriptive `aria-label` if using universally recognized symbols (Search, Edit, Delete, Close).
## Admin & Data Visualization
- Chart Selection: Use bar charts or line charts for time-series data. Never use complex or overcrowded pie charts (max 3-4 segments if pie chart is unavoidable).
- Precision: Ensure clean axes, unambiguous tooltips, tabular numeric formatting, and accessible contrast ratios across data visualizations.
## Performance & Motion
- Response Threshold: UI state feedback must occur within 100ms (Doherty Threshold).
- Motion Specifications: CSS transitions must be between 150ms and 250ms using `cubic-bezier(0, 0, 0.2, 1)`.
- Accessibility Motion: Always respect user preferences:
  ```css
  @media (prefers-reduced-motion: reduce) {
    * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
  }
```

## Code Quality Requirements

- Semantic HTML5 elements (<main>, <nav>, <article>, <section>, <header>, <footer>).

- Fully accessible keyboard navigation (tabindex, visible custom :focus-visible rings).

## 3. Prompt d'Audit UX/UI (à utiliser pour vérifier une app existante)

```markdown

Agis en tant qu'Expert Principal en Design System, Accessibility (WCAG 2.2 AA) et Ergonomie Cognitive Web/Mobile. 

Réalise un audit UX/UI méthodique du projet ci-joint (code source, composants ou captures d'écran) en appliquant strictly le réferentiel d'anti-patterns et de règles anti-slop ci-dessous.

---

### Référentiel de Contrôle (Anti-Patterns & Anti-Slop IA) :

1. Cartes KPI décoratives superflues en haut de page / Dashboard masquant l'action principale.

2. Grilles de cartes (Bento Grids) utilisées pour afficher des listes ou données tabulaires.

3. Carrousels d'onboarding bloquants ou modales d'introduction multi-étapes.

4. Modales de confirmation systématiques (« Êtes-vous sûr ? ») au lieu d'une exécution immédiate avec option « Annuler » (Toast Undo).

5. Surcharge visuelle & Slop : dégradés néon/titres, ombres lourdes, palettes violettes/indigo fluo par défaut, non-respect du contraste WCAG AA.

6. Friction de lecture & UX Writing : pavés de texte non hiérarchisés, emojis UI, phrases marketing creuses, microcopy trop longue (> 1 ligne par consigne).

7. Non-respect de la Thumb Zone sur mobile (boutons d'action principaux situés en haut d'écran).

8. Icônes ambiguës ou dépourvues de texte/libellé `aria-label` accessible.

9. Animations trop lentes (> 400ms), saccadées ou absence d'adaptation `prefers-reduced-motion`.

10. Chiffres alignés à gauche ou polices numériques non tabulaires (`tabular-nums` absent).

11. Absences dans le code : divs cliquables non accessibles (`onClick`), états asynchrones manquants (loading `role="status"`, empty, error).

12. Intégration du module de feedback utilisateur « Bug ou idée ? » (Doc 08) et lisibilité/data-vis (graphiques pertinents, zéro camembert surchargé).

13. Présence d'un en-tête de page géant inutile (Header Bloat) masquant les données utiles au lieu d'un header compact (44-52px).

14. Syndrome de la colonne étroite centrée sur Desktop (conteneur centré étroit sur une page d'accueil, un outil, un tableau ; seuils de la fiche 14).

15. Signatures de la fiche 15 (S1–S22) : résultat de `scripts/slop_check.mjs` joint, contrôles manuels S13, S15, S16, S17.

---

### Format de Restitution Requis :

1. Résumé Exécutif :

   - Indice de conformité global (Score sur 100).

   - Niveau de friction cognitive global (Faible / Modéré / Élevé).

2. Tableau Synthétique des Écarts :

   Fournir un tableau récapitulatif structuré comme suit :

   | ID | Élement / Composant concerné | Gravité (Critique / Majeur / Mineur) | Anti-Pattern Violé (N°) | Impact Utilisateur |

3. Plan d'Action & Correctifs Détaillés :

   Pour chaque écart identifié dans le tableau :

   - Écart N° : [Nom de l'élément]

   - Description du problème : [Explication précise]

   - Correctif Code / Design exact : [Fournir le code HTML/CSS/React ou les instructions de redesign exactes]

Commence immédiatement l'analyse dès réception des fichiers du projet.

## Compléments (Retour terrain LunAndRun, novembre 2026)

### Retirer les cartes ne suffit pas : remplacer la délimitation [N3]

Supprimer les cartes sans rien mettre à la place produit un écran plat où l'œil ne sait plus où se poser, souvent pire qu'avant. Quand on retire des cartes :

- garder au plus **deux niveaux de surface** : un fond de page légèrement teinté, et des zones claires délimitées par un filet de 1 px et un titre ;
- jamais de zone dans une zone ;
- une barre latérale sur un fond qui lui est propre.

Critère de recette : sur une capture réduite à 25 %, chaque zone de l'écran se repère d'un coup d'œil.

## Répertoire des 22 anti-patterns UX (`#182`)

Table d'arbitrage rapide (séparer faits mesurables des choix contextuels : ne pas appliquer mécaniquement hors contexte) :

| Anti-pattern | Signal principal | Alternative saine | Exception légitime |
|---|---|---|---|
| **Card Soup / Nested Cards** | Cartes dans des cartes pour chaque item | Espaces, filets `1 px` et ≤ 2 niveaux de surface | Éléments hétérogènes autonomes (catalogue comparatif) |
| **False Hierarchy / Over-decoration** | Tout brille ou ressort au même niveau | 1 action primaire nette, hiérarchie par taille/espacement | Affiches éditoriales assumées gardant un parcours clair |
| **Modal Hell / Confirmation Fatigue** | Fenêtres imbriquées ou « Êtes-vous sûr ? » systématique | Édition en ligne, tiroir ou exécution + Toast *Annuler* | Suppression définitive ou acte financier/santé critique |
| **Icon-only / Mystery Meat / Hover-only** | Icônes seules ambiguës ou actions cachées au survol | Libellés explicites, cibles accessibles au clavier/tactile | Conventions universelles documentées en table (`13`) |
| **Scroll Hijacking / Animation Overload** | Défilement confisqué ou animations concurrentes | Défilement natif, 1 chorégraphie sobre, `reduced-motion` | Scène éditoriale scénarisée réversible sans blocage (`MOT-01`) |
| **Excessive Whitespace / Premature Truncation** | Vide forçant le scroll ou titres coupés par `...` | Densité calibrée (`opérer` vs `lire`), retour à la ligne libre | Aperçu de table à colonne secondaire avec info complète au clic |
| **Disabled Trap / False Feedback / Fake Affordance** | Bouton bloqué sans raison, faux succès ou faux lien | Raison visible près du bouton, retour réel, sémantique HTML exacte | Aucune (défaut d'accessibilité ou de confiance) |
| **Layout Shift / Dead-end Empty State** | Saut au chargement ou « 0 résultat » sans issue | Dimensions réservées (`CLS <= 0.1`), prochaine action claire | Aucune |
| **Dark Patterns / One-size-fits-all UI** | Urgence factice, refus caché ou même template partout | Choix symétrique, structure dictée par la tâche et la DA | Aucune |
| **Decorative Badges / Fake Data Design** | Pastilles vides de sens ou libellés parfaits irréalistes | Statut utile triplement codé ; tests sur cas longs/vides (`S33`) | Aucune |
