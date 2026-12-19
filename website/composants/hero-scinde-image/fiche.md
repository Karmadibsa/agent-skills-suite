---
name_fr: Hero scindé texte / image
name_en: Split hero with image
family: heroes
status: prototype
question: Comment équilibrer message et visuel dans un même premier écran ?
---
# Hero scindé texte / image (Split hero with image)

## Construction (anatomie)
`section#hero` en grille deux colonnes : colonne texte (`h1`, accroche, action) et colonne visuelle (`figure` avec SVG dessiné, `role=img` et `aria-label`). Texte jamais posé sur l'image.

## Fonctionnement
Grille CSS 1fr/1fr ; la figure garde un ratio fixe. Statique, aucun script.

## Quand la choisir / l'éviter / alternatives
- Choisir : offre avec univers visuel fort ; besoin de lisibilité garantie du texte.
- Éviter : visuel indisponible ; titre très long qui déséquilibre les colonnes.
- Alternatives : hero-produit-en-situation, hero-editorial-asymetrique.

## Rendu mobile (320 px)
Une colonne : visuel d'abord en bande basse (ratio 16/9), puis texte ; l'ordre DOM reste texte puis image.

## Clavier et lecteur d'écran
Un seul `h1`. L'image est un `role=img` avec description courte ; l'action est atteinte au premier tab après le lien d'évitement.

## Mouvement réduit
Aucune animation.

## Données extrêmes
- Libellé 3x plus long : le titre s'étend sur plus de lignes, la colonne visuelle reste de hauteur fixe ; pas de débordement.
- Vide : sans visuel, la colonne texte occupe toute la largeur (retirer la figure) ; le libellé alt est requis si le visuel est conservé.

## Jetons utilisés
`--ui-bg`, `--ui-surface`, `--ui-fg`, `--ui-muted`, `--ui-accent`, `--ui-on-accent`, `--ui-line`, `--ui-error`, `--ui-space`, `--ui-font`, `--ui-sans`.

## Limites
Le visuel SVG est illustratif ; une photo réelle demande `alt` et poids maîtrisé.

## Recette à exécuter
- [ ] Ouvrir demo.html dans un navigateur réel (non exécuté à ce jour)
- [ ] Rendu à 320 px : pas de défilement horizontal, cibles >= 44 px
- [ ] Rendu à 1440 px : mise en page conforme à l'anatomie
- [ ] Parcours clavier complet : ordre de tab, focus visible, Échap si applicable
- [ ] Lecteur d'écran : un seul h1, rôles et libellés annoncés
- [ ] prefers-reduced-motion : comportement statique vérifié
- [ ] Contraste >= 4,5:1 en clair et en sombre
