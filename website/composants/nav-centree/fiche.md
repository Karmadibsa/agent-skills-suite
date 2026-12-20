---
name: Navigation centrée à deux niveaux
name_en: Centered two-row navigation
family: navigations
status: prototype
question: Comment donner une identité de marque forte à l'en-tête sans sacrifier la lisibilité des liens ?
---
# Navigation centrée à deux niveaux

## Construction (anatomie)
Deux rangées : marque centrée (grille 1fr auto 1fr), puis nav centrée entre filets. Sur mobile, bouton à gauche, logo au centre, liste ouverte en dessous.

## Fonctionnement
Logo centré sur la première ligne, liens centrés sur une seconde ligne filetée ; sous 720 px bouton à gauche du logo. Voir `demo.html` : le bloc `[data-snippet]` contient le code à copier.

## Quand la choisir
Marque à fort caractère (restaurant, galerie, éditeur), 3 à 6 liens courts.

## Quand l'éviter
Beaucoup de liens ou libellés longs ; en-tête qui doit rester compact.

## Alternatives
nav-classique

## Rendu mobile (320 px)
Ligne du haut : bouton 44 px à gauche, logo centré. La liste centrée s'ouvre en dessous en lignes de 48 px.

## Clavier et lecteur d'écran
Même schéma que la classique : bouton aria-expanded + aria-controls, Échap ferme et rend le focus au bouton, aria-current="page". Pas de piège de focus.

## Mouvement réduit
L'ouverture n'est plus animée.

## Données extrêmes
Libellé 3x long : la ligne de liens passe à la ligne et reste centrée. Un logo très long réduit l'espace ; le tronquer est interdit, le laisser passer sur deux lignes.

## Jetons utilisés
--ui-bg, --ui-fg, --ui-muted, --ui-line, --ui-accent. Couleurs via `light-dark()`, `color-scheme: light dark`.

## Limites
Occupe environ 120 px de hauteur sur desktop ; non sticky dans cette démo.

## Recette à exécuter
- [ ] Ouvrir `demo.html` dans un navigateur récent (Chrome, Firefox, Safari)
- [ ] Contrôler à 320 px puis à 1440 px (pas de défilement horizontal)
- [ ] Parcourir tout au clavier : focus visible, ordre logique, Échap
- [ ] Vérifier aria-expanded / aria-current avec un lecteur d'écran
- [ ] Vérifier `prefers-reduced-motion: reduce` et le mode sombre
- [ ] Tester un libellé 3x plus long
