---
name: Méga-menu
name_en: Mega menu
family: navigations
status: prototype
question: Comment exposer plus de 20 destinations structurées sans les cacher dans des listes à rallonge ?
---
# Méga-menu

## Construction (anatomie)
Patron disclosure (pas role=menu) : chaque entrée à panneau est un bouton aria-expanded/aria-controls ; le panneau est une zone pleine largeur de 3 colonnes titrées. Un seul panneau ouvert à la fois.

## Fonctionnement
Boutons de premier niveau ouvrant un panneau large en colonnes groupées ; accordéons sous 860 px. Voir `demo.html` : le bloc `[data-snippet]` contient le code à copier.

## Quand la choisir
Grand site (fondation, e-commerce, documentation) avec 2 niveaux et 20+ pages.

## Quand l'éviter
Petit site ; contenu qui ne se regroupe pas en catégories nettes.

## Alternatives
nav-classique, nav-laterale-verticale

## Rendu mobile (320 px)
Bouton Menu ; les entrées deviennent un accordéon vertical, liens en lignes de 44 px, panneaux dans le flux.

## Clavier et lecteur d'écran
Tab suit l'ordre du DOM (bouton puis liens de son panneau). Échap ferme le panneau et focus sur son bouton ; sinon ferme le menu mobile. Clic extérieur et sortie du focus ferment. Pas de piège de focus. Pas d'ouverture au survol seul.

## Mouvement réduit
Seule la rotation du chevron est animée ; elle est coupée.

## Données extrêmes
Libellé 3x long : les colonnes se resserrent et les liens passent à la ligne. Panneau vide : ne pas afficher le bouton.

## Jetons utilisés
--ui-bg, --ui-fg, --ui-muted, --ui-line, --ui-accent, --ui-panel. Couleurs via `light-dark()`, `color-scheme: light dark`.

## Limites
Panneau absolu sous l'en-tête : prévoir la hauteur max. sur petits écrans de faible hauteur (défilement du panneau non traité).

## Recette à exécuter
- [ ] Ouvrir `demo.html` dans un navigateur récent (Chrome, Firefox, Safari)
- [ ] Contrôler à 320 px puis à 1440 px (pas de défilement horizontal)
- [ ] Parcourir tout au clavier : focus visible, ordre logique, Échap
- [ ] Vérifier aria-expanded / aria-current avec un lecteur d'écran
- [ ] Vérifier `prefers-reduced-motion: reduce` et le mode sombre
- [ ] Tester un libellé 3x plus long
