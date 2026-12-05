# 14 — Largeur d'écran et mise en page

Règles [LAY-01] et [LAY-02] du registre 00B. Détecteur : `scripts/slop_check.mjs`. Gabarits : `assets/gabarits/` (fiche 16).

## 1. Le défaut à corriger

Les assistants enferment presque toute page dans un conteneur centré de 640 à 1200 px (`max-w-3xl`, `max-w-5xl`, `container mx-auto`). Sur un écran de 1440 px, cela laisse 25 à 55 % de la largeur vide de chaque côté ; à 1920 px, souvent plus de la moitié. La page paraît « posée au milieu », sans intention, et un outil métier perd la moitié de sa surface utile.

La confusion de départ : **la longueur de ligne du texte** et **la largeur de la mise en page** sont deux choses différentes. Le texte courant doit rester étroit (60–75 caractères) ; la page, elle, doit occuper l'écran avec autre chose que du texte : images, tableaux, colonnes, panneaux, notes, aplats de couleur.

## 2. Ce qu'on mesure

Sur une page rendue, on regarde l'**encre de mise en page** : texte, images, contrôles, tableaux et surfaces (fonds ou bordures) qui ne font pas déjà toute la largeur. L'en-tête et le pied de site, et les éléments fixes, sont exclus. On découpe la page en bandes horizontales de 160 px et on calcule pour chaque bande :

- la **part de largeur utilisée** : (bord droit le plus à droite − bord gauche le plus à gauche) ÷ largeur de fenêtre ;
- les **marges latérales** gauche et droite ;
- le **nombre de colonnes** : blocs côte à côte séparés d'au moins 8 px.

La valeur retenue est la médiane des bandes. Une bande est une **colonne centrée étroite** quand elle occupe 60 % ou moins de la largeur, avec des marges égales (écart ≤ 8 % de la largeur) et d'au moins 15 % chacune. Un fond coloré bord à bord ne compte pas comme contenu : une bande pleine largeur avec un texte de 600 px au milieu reste une colonne étroite.

## 3. Repères chiffrés par type de page [N5] calibrés sur les gabarits, [N6] à valider sur vos projets

| Type de page | 1280 px | 1440 px | 1920 px | Colonnes côte à côte (≥ 1440 px) | Marges latérales typiques |
| --- | --- | --- | --- | --- | --- |
| Vitrine, page d'accueil, landing | ≥ 80 % | ≥ 75 % | ≥ 65 % | ≥ 2 | 16–64 px (gouttière), plafond de conteneur 1600–1760 px |
| Page produit | ≥ 80 % | ≥ 75 % | ≥ 65 % | ≥ 2 (galerie + achat) | idem, galerie bord à bord autorisée |
| Outil métier, back-office | ≥ 90 % | ≥ 90 % | ≥ 88 % | ≥ 3 (navigation, liste, détail) | 0–24 px |
| Dashboard | ≥ 90 % | ≥ 90 % | ≥ 88 % | ≥ 2, ≥ 3 à partir de 1680 px | 16–32 px |
| Lecture longue, documentation, formulaire | pas de minimum | pas de minimum | à vérifier sous 45 % | — | colonne de texte 60–75 caractères |

Lecture : « Contenu sur 61 % de la largeur à 1920 px » pour une vitrine est un signal **fort** ; la correction n'est pas d'élargir le texte mais d'élargir la **grille** (conteneur plus large, images débordantes, sections à fond perdu avec contenu en plusieurs colonnes).

Pourquoi ces chiffres : un conteneur de 1680 px avec une gouttière `clamp(16px, 4vw, 64px)` donne ≈ 92 % à 1280–1440 px et ≈ 87 % à 1920 px ; un conteneur de 1200 px en donne 62 % à 1920 px. Les seuils séparent ces deux familles. Ce sont des repères de revue, pas des lois : un écart se justifie par écrit dans le brief (fiche 16).

## 4. Quand une colonne étroite est légitime

| Situation | Largeur du contenu principal | Ce qui occupe le reste |
| --- | --- | --- |
| Article, billet, documentation | Texte 60–75 caractères (≈ 34–42 em) | Sommaire collant, notes en marge, figures qui débordent sur la marge, liens « dans cet article » |
| Formulaire seul (connexion, inscription, paiement) | 360–560 px | Rien d'obligatoire ; à 1440 px et plus, un panneau de contexte (récapitulatif de commande, aide, sécurité) est un plus |
| Message unique (confirmation, erreur 404, état vide plein écran) | ≤ 640 px | Rien |
| Fenêtre modale, tiroir | Selon le contenu | La page derrière |

Longueur de ligne [N3] : 45 à 75 caractères par ligne pour le texte courant (convention typographique établie, Bringhurst), 66 en cible. Au-delà de 90 caractères, la lecture fatigue : c'est un signal **fort** du détecteur s'il touche au moins 3 paragraphes. Une colonne de texte n'est jamais élargie pour « remplir » ; on ajoute une colonne voisine.

Slop : colonne étroite centrée sur une **page d'accueil, une page produit, un outil, un tableau, un dashboard, une page de tarifs ou de comparaison**. Un tableau de données enfermé dans 800 px qui défile horizontalement alors que 600 px restent vides de chaque côté est le cas le plus coûteux.

## 5. Mises en page qui exploitent l'écran

1. **Grille 12 colonnes asymétrique** : 7/5, 8/4, 5/7, plutôt que tout en 12 ou tout en 4/4/4. Le titre et le texte dans 5–7 colonnes, l'image ou la preuve dans le reste.
2. **Barre latérale + contenu + panneau** (outil) : navigation 220–260 px, liste 320–420 px, détail fluide, panneau d'infos 280–320 px à partir de 1600 px. Le texte du détail reste à 72 caractères ; la zone, elle, prend toute la place restante.
3. **Sections à fond perdu** : l'aplat ou l'image va bord à bord ; le contenu à l'intérieur suit la grille, en plusieurs colonnes.
4. **Image débordante** : l'image sort du conteneur jusqu'au bord de l'écran d'un côté (`margin-right: calc(-1 * var(--gutter))`, et au-delà du plafond `calc((100vw - var(--max)) / -2)`).
5. **Tableaux et graphiques pleine largeur** : un tableau prend toute la grille ; ses colonnes de chiffres sont alignées à droite.
6. **Marges qui travaillent** (lecture) : sommaire collant, notes, figures larges.
7. **Titre de section collant à gauche, contenu à droite** : `position: sticky` sur une colonne de 4, liste ou tableau sur 7–8.

Squelette CSS minimal :

```css
:root { --gutter: clamp(16px, 4vw, 64px); --max: 1680px; --measure: 66ch; }
.wrap { width: min(100% - 2 * var(--gutter), var(--max)); margin-inline: auto; }
.grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: clamp(16px, 2.2vw, 40px); }
.prose { max-width: var(--measure); }           /* le texte, pas la page */
.bleed-right { margin-right: calc(-1 * var(--gutter)); }
@media (min-width: 1808px) { .bleed-right { margin-right: calc((100vw - var(--max)) / -2); } }
```

## 6. Débordement et petites largeurs

- Aucun défilement horizontal de la page, de 320 px à 1920 px ([ACC-04] reflow à 320 px). Un tableau large défile **dans son propre cadre** (`overflow-x: auto`), jamais la page.
- Sous 900 px : une colonne ; l'ordre de lecture suit l'importance (action, puis preuve, puis détail).
- Les images débordantes passent bord à bord des deux côtés sur mobile.

## 7. Recette

| Contrôle | Méthode | Statut attendu |
| --- | --- | --- |
| Part de largeur par type de page à 1280, 1440, 1920 px | `node scripts/slop_check.mjs page.html` | 0 signal « fort » `largeur` ou `colonne-etroite` |
| Longueur de ligne | même script, signal `ligne-longue` | médiane 55–75, aucun paragraphe > 90 |
| Débordement | même script avec `--mobile` | 0 signal `debordement` |
| Colonne étroite justifiée | lecture du brief (fiche 16) | type `lecture` ou `formulaire` déclaré, marges occupées à 1440 px et plus |
| Capture à 25 % | captures `--shots`, réduites | chaque zone se repère d'un coup d'œil |
