---
name: Navigation classique
name_en: Classic header navigation
family: navigations
status: prototype
question: Comment offrir une navigation principale prévisible pour un site de 4 à 7 pages ?
---
# Navigation classique

## Construction (anatomie)
En-tête avec logo, liste de liens en ligne (>= 720 px) ; en dessous, un bouton Menu déplie la liste sous la barre.

## Fonctionnement
Barre horizontale logo à gauche, liens à droite, bouton Menu sous 720 px. Voir `demo.html` : le bloc `[data-snippet]` contient le code à copier.

## Quand la choisir
Site de 4 à 7 rubriques stables, public généraliste.

## Quand l'éviter
Plus de 7 entrées ou deux niveaux de profondeur.

## Alternatives
nav-mega-menu, nav-laterale-verticale

## Rendu mobile (320 px)
Bouton Menu (44 px) à droite du logo ; la liste s'ouvre en pleine largeur sous la barre, lignes de 44 px.

## Clavier et lecteur d'écran
Tab parcourt skip-link, logo, bouton, liens. Entrée/Espace sur le bouton bascule aria-expanded ; Échap ferme et rend le focus au bouton. Page courante : aria-current="page". Pas de piège de focus.

## Mouvement réduit
L'animation d'ouverture (opacity/transform) est supprimée.

## Données extrêmes
Un libellé 3x plus long passe à la ligne sur desktop : la barre se replie sur deux lignes (flex-wrap). Liste vide : le bouton n'a plus lieu d'être, ne pas l'afficher.

## Jetons utilisés
--ui-bg, --ui-fg, --ui-muted, --ui-line, --ui-accent. Couleurs via `light-dark()`, `color-scheme: light dark`.

## Limites
Pas de repli intermédiaire : au-delà de 7 liens, la barre déborde.

## Recette à exécuter
- [ ] Ouvrir `demo.html` dans un navigateur récent (Chrome, Firefox, Safari)
- [ ] Contrôler à 320 px puis à 1440 px (pas de défilement horizontal)
- [ ] Parcourir tout au clavier : focus visible, ordre logique, Échap
- [ ] Vérifier aria-expanded / aria-current avec un lecteur d'écran
- [ ] Vérifier `prefers-reduced-motion: reduce` et le mode sombre
- [ ] Tester un libellé 3x plus long
