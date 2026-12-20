---
name: Navigation latérale verticale
name_en: Vertical sidebar navigation
family: navigations
status: prototype
question: Comment organiser une application de gestion avec de nombreuses sections persistantes ?
---
# Navigation latérale verticale

## Construction (anatomie)
Aside fixe de 16 rem, groupes titrés en h2, icônes SVG + libellés. Un bouton la réduit à 4,5 rem (libellés masqués visuellement mais lus). Sous 900 px elle devient un tiroir.

## Fonctionnement
Colonne fixe à gauche avec groupes titrés, réductible en rail d'icônes ; tiroir sous 900 px. Voir `demo.html` : le bloc `[data-snippet]` contient le code à copier.

## Quand la choisir
Applications, back-offices, documentation volumineuse.

## Quand l'éviter
Site de quelques pages.

## Alternatives
nav-mega-menu, nav-classique

## Rendu mobile (320 px)
Barre du haut avec bouton Menu ; le tiroir glisse depuis la gauche (translateX), fond cliquable pour fermer.

## Clavier et lecteur d'écran
Tiroir : aria-expanded/aria-controls, Échap ferme et rend le focus, pas de piège de focus (le fond ne bloque que la souris). Tiroir fermé : visibility hidden, donc hors tabulation. Rail : bouton aria-expanded, nom constant.

## Mouvement réduit
Le glissement du tiroir est supprimé.

## Données extrêmes
Libellé 3x long : passe à la ligne dans la colonne ; en rail, seuls les icônes sont visibles. Groupe vide : omettre le titre.

## Jetons utilisés
--ui-bg, --ui-fg, --ui-muted, --ui-line, --ui-accent, --ui-side. Couleurs via `light-dark()`, `color-scheme: light dark`.

## Limites
Réduction du rail non animée (la largeur n'est pas animable selon la règle). Le tiroir n'inerte pas le contenu.

## Recette à exécuter
- [ ] Ouvrir `demo.html` dans un navigateur récent (Chrome, Firefox, Safari)
- [ ] Contrôler à 320 px puis à 1440 px (pas de défilement horizontal)
- [ ] Parcourir tout au clavier : focus visible, ordre logique, Échap
- [ ] Vérifier aria-expanded / aria-current avec un lecteur d'écran
- [ ] Vérifier `prefers-reduced-motion: reduce` et le mode sombre
- [ ] Tester un libellé 3x plus long
