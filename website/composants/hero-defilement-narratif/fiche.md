---
name_fr: Hero à défilement narratif
name_en: Scroll-driven narrative hero
family: heroes
status: prototype
question: Comment raconter une idée en trois temps pendant le défilement, sans piéger l'utilisateur ?
---
# Hero à défilement narratif (Scroll-driven narrative hero)

## Construction (anatomie)
`section#hero` haute de 3 étapes : colonne visuelle `position:sticky` (SVG décoratif, `aria-hidden`) et trois blocs de texte (`article`) en flux normal. Le `h1` et tous les textes existent dans le DOM dès le départ.

## Fonctionnement
Un `IntersectionObserver` pose `data-step` sur la section selon le bloc visible ; le CSS anime uniquement `transform` et `opacity` des formes du SVG. Le défilement n'est jamais détourné.

## Quand la choisir / l'éviter / alternatives
- Choisir : processus ou transformation en peu d'étapes (2 à 4).
- Éviter : contenu critique uniquement porté par l'animation ; pages courtes.
- Alternatives : hero-texte-typographique (version sans mouvement).

## Rendu mobile (320 px)
Pas de colonne sticky côté côte à côte : le visuel se fige en haut (hauteur 35vh) et les textes défilent dessous.

## Clavier et lecteur d'écran
Texte natif, défilement natif (flèches, Espace). Aucun piège de focus. Le visuel est `aria-hidden` : tout le sens est dans le texte.

## Mouvement réduit
Sous `prefers-reduced-motion: reduce` : plus de sticky, plus de transition, toutes les formes visibles ; les étapes s'affichent en liste statique et l'observateur n'est pas installé.

## Données extrêmes
- Libellé 3x plus long : les blocs de texte grandissent, la hauteur est automatique ; le visuel sticky ne coupe jamais le texte.
- Vide : sans étapes, la section se réduit au `h1` et à l'accroche.

## Jetons utilisés
`--ui-bg`, `--ui-surface`, `--ui-fg`, `--ui-muted`, `--ui-accent`, `--ui-on-accent`, `--ui-line`, `--ui-error`, `--ui-space`, `--ui-font`, `--ui-sans`.

## Limites
Hauteur de la section dépendante du nombre d'étapes ; l'observateur nécessite JS ; sans JS, le visuel reste à l'étape 1 (le texte reste complet).

## Recette à exécuter
- [ ] Ouvrir demo.html dans un navigateur réel (non exécuté à ce jour)
- [ ] Rendu à 320 px : pas de défilement horizontal, cibles >= 44 px
- [ ] Rendu à 1440 px : mise en page conforme à l'anatomie
- [ ] Parcours clavier complet : ordre de tab, focus visible, Échap si applicable
- [ ] Lecteur d'écran : un seul h1, rôles et libellés annoncés
- [ ] prefers-reduced-motion : comportement statique vérifié
- [ ] Contraste >= 4,5:1 en clair et en sombre
