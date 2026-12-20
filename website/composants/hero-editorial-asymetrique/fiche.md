---
name_fr: Hero éditorial asymétrique
name_en: Asymmetric editorial hero
family: heroes
status: prototype
question: Comment donner un rythme de magazine au premier écran ?
---
# Hero éditorial asymétrique (Asymmetric editorial hero)

## Construction (anatomie)
`section#hero` sur grille 12 colonnes : `h1` décalé sur les colonnes 2-9, chapô en 7-12, marge verticale (`writing-mode`) pour la rubrique, bloc de notes numérotées et pavé géométrique décoratif en CSS.

## Fonctionnement
Décalages par `grid-column` ; aucune superposition de texte sur le pavé. Statique.

## Quand la choisir / l'éviter / alternatives
- Choisir : média, culture, portfolio éditorial.
- Éviter : contenu transactionnel ; textes très variables en longueur.
- Alternatives : hero-texte-typographique, hero-scinde-image.

## Rendu mobile (320 px)
La grille passe à une colonne ; la rubrique verticale devient une ligne horizontale ; le pavé décoratif est masqué.

## Clavier et lecteur d'écran
Un seul `h1`. Ordre DOM = ordre visuel logique : rubrique, titre, chapô, notes, lien. Pavé en `aria-hidden`.

## Mouvement réduit
Aucune animation.

## Données extrêmes
- Libellé 3x plus long : le titre s'étale sur plus de lignes ; les notes s'empilent, aucune hauteur fixe.
- Vide : sans notes, le chapô occupe la place ; la grille se referme sans trou.

## Jetons utilisés
`--ui-bg`, `--ui-surface`, `--ui-fg`, `--ui-muted`, `--ui-accent`, `--ui-on-accent`, `--ui-line`, `--ui-error`, `--ui-space`, `--ui-font`, `--ui-sans`.

## Limites
Le décalage dépend de la largeur ; au-delà de 100 caractères de titre l'effet s'estompe.

## Recette à exécuter
- [ ] Ouvrir demo.html dans un navigateur réel (non exécuté à ce jour)
- [ ] Rendu à 320 px : pas de défilement horizontal, cibles >= 44 px
- [ ] Rendu à 1440 px : mise en page conforme à l'anatomie
- [ ] Parcours clavier complet : ordre de tab, focus visible, Échap si applicable
- [ ] Lecteur d'écran : un seul h1, rôles et libellés annoncés
- [ ] prefers-reduced-motion : comportement statique vérifié
- [ ] Contraste >= 4,5:1 en clair et en sombre
