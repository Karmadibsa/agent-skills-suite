---
name: Barre d'onglets en bas (mobile)
name_en: Bottom tab bar
family: navigations
status: prototype
question: Comment garder les destinations principales d'une application à portée du pouce ?
---
# Barre d'onglets en bas (mobile)

## Construction (anatomie)
Barre fixe de cinq cellules (icône SVG + libellé, 64 px) ; la destination courante porte aria-current="page" et un filet. Le cinquième est un bouton Plus qui ouvre une feuille de liens secondaires.

## Fonctionnement
Barre fixe en bas avec 4 destinations plus un bouton Plus ; passe en haut au-dessus de 720 px. Voir `demo.html` : le bloc `[data-snippet]` contient le code à copier.

## Quand la choisir
Application web ou site à 3 à 5 destinations de même rang, usage surtout mobile.

## Quand l'éviter
Plus de 5 destinations ; site éditorial classique.

## Alternatives
nav-classique, nav-laterale-verticale

## Rendu mobile (320 px)
Barre fixe en bas, safe-area respectée, contenu avec marge basse. Feuille Plus ouverte au-dessus de la barre.

## Clavier et lecteur d'écran
Ce sont des liens (nav), pas role=tab. Bouton Plus aria-expanded/aria-controls ; Échap ferme et rend le focus au bouton ; pas de piège de focus. Clic extérieur ferme.

## Mouvement réduit
L'apparition de la feuille n'est plus animée.

## Données extrêmes
Libellé 3x long : tronqué avec ellipse sur une ligne en mobile (nom complet gardé dans le DOM) ; passe en ligne sur desktop. Moins de 3 destinations : préférer une nav classique.

## Jetons utilisés
--ui-bg, --ui-fg, --ui-muted, --ui-line, --ui-accent, --ui-bar. Couleurs via `light-dark()`, `color-scheme: light dark`.

## Limites
Les vues de la démo sont simulées en JS ; en production, utiliser de vraies pages ou un routeur.

## Recette à exécuter
- [ ] Ouvrir `demo.html` dans un navigateur récent (Chrome, Firefox, Safari)
- [ ] Contrôler à 320 px puis à 1440 px (pas de défilement horizontal)
- [ ] Parcourir tout au clavier : focus visible, ordre logique, Échap
- [ ] Vérifier aria-expanded / aria-current avec un lecteur d'écran
- [ ] Vérifier `prefers-reduced-motion: reduce` et le mode sombre
- [ ] Tester un libellé 3x plus long
