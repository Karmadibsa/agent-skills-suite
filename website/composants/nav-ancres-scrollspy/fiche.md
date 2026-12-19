---
name: Navigation par ancres avec suivi de section
name_en: In-page anchors with scrollspy
family: navigations
status: prototype
question: Comment orienter le lecteur dans une page longue structurée en sections ?
---
# Navigation par ancres avec suivi de section

## Construction (anatomie)
Barre collante d'ancres internes ; un IntersectionObserver marque la section vue avec aria-current="true". Soulignement par scaleX. scroll-margin-top compense la barre.

## Fonctionnement
Sommaire collant dont l'entrée courante suit le défilement ; bouton déroulant sous 720 px. Voir `demo.html` : le bloc `[data-snippet]` contient le code à copier.

## Quand la choisir
Guides, pages produit longues, conditions, documentation d'une page.

## Quand l'éviter
Contenus courts ou sans sections distinctes ; navigation entre pages.

## Alternatives
nav-masquee-defilement

## Rendu mobile (320 px)
Un bouton « Sur cette page » affiche la section en cours (44 px+) et déplie la liste ; la liste se ferme au choix d'une ancre.

## Clavier et lecteur d'écran
Les liens sont de vraies ancres (fonctionnent sans JS). Bouton aria-expanded/aria-controls ; Échap ferme et rend le focus. aria-current="true" indique la section. Pas de piège de focus.

## Mouvement réduit
scroll-behavior passe à auto et le soulignement n'est plus animé.

## Données extrêmes
Libellé 3x long : wrap en mobile ; sur desktop la rangée passe à la ligne. Section absente : retirer le lien.

## Jetons utilisés
--ui-bg, --ui-fg, --ui-muted, --ui-line, --ui-accent. Couleurs via `light-dark()`, `color-scheme: light dark`.

## Limites
Sections très courtes : le suivi peut sauter ; marges d'observation à ajuster. Sans IntersectionObserver, l'état courant reste figé.

## Recette à exécuter
- [ ] Ouvrir `demo.html` dans un navigateur récent (Chrome, Firefox, Safari)
- [ ] Contrôler à 320 px puis à 1440 px (pas de défilement horizontal)
- [ ] Parcourir tout au clavier : focus visible, ordre logique, Échap
- [ ] Vérifier aria-expanded / aria-current avec un lecteur d'écran
- [ ] Vérifier `prefers-reduced-motion: reduce` et le mode sombre
- [ ] Tester un libellé 3x plus long
