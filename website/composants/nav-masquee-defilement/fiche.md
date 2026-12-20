---
name: Navigation masquée au défilement
name_en: Hide-on-scroll navigation
family: navigations
status: prototype
question: Comment récupérer de la hauteur d'écran en lecture longue tout en gardant la navigation à un geste ?
---
# Navigation masquée au défilement

## Construction (anatomie)
En-tête sticky ; un écouteur de scroll passif (throttlé par rAF) ajoute une classe qui le translate de -100 %. Retour au scroll vers le haut ou au focus clavier.

## Fonctionnement
En-tête sticky qui se retire en descendant et revient en remontant. Voir `demo.html` : le bloc `[data-snippet]` contient le code à copier.

## Quand la choisir
Articles et pages longues, surtout sur mobile.

## Quand l'éviter
Pages courtes ; applications où la navigation doit rester visible en permanence.

## Alternatives
nav-classique, nav-onglets-bas-mobile

## Rendu mobile (320 px)
Bouton Menu 44 px ; la barre disparaît en descendant, sauf si le menu est ouvert.

## Clavier et lecteur d'écran
focusin sur l'en-tête le ré-affiche, donc la navigation au clavier ne tombe jamais dans une zone masquée. Échap ferme le menu et rend le focus au bouton. Pas de piège de focus.

## Mouvement réduit
Le retrait est instantané (plus de transition).

## Données extrêmes
Libellés 3x longs : wrap sur deux lignes, l'en-tête grandit et le seuil de masquage suit offsetHeight. Page courte : jamais masqué.

## Jetons utilisés
--ui-bg, --ui-fg, --ui-muted, --ui-line, --ui-accent. Couleurs via `light-dark()`, `color-scheme: light dark`.

## Limites
Comportement surprenant pour certains utilisateurs ; ancres internes peuvent nécessiter scroll-margin-top.

## Recette à exécuter
- [ ] Ouvrir `demo.html` dans un navigateur récent (Chrome, Firefox, Safari)
- [ ] Contrôler à 320 px puis à 1440 px (pas de défilement horizontal)
- [ ] Parcourir tout au clavier : focus visible, ordre logique, Échap
- [ ] Vérifier aria-expanded / aria-current avec un lecteur d'écran
- [ ] Vérifier `prefers-reduced-motion: reduce` et le mode sombre
- [ ] Tester un libellé 3x plus long
