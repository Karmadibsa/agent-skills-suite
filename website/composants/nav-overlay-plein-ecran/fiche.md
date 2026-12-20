---
name: Navigation en surimpression plein écran
name_en: Full-screen overlay navigation
family: navigations
status: prototype
question: Comment faire de la navigation un moment de mise en scène sur un site peu profond ?
---
# Navigation en surimpression plein écran

## Construction (anatomie)
Un role=dialog aria-modal couvre la fenêtre ; liens en très grand corps, numérotés. La page derrière est rendue inerte (inert) et le défilement verrouillé.

## Fonctionnement
Bouton Menu ouvrant un dialogue plein écran aux grands liens, à toutes les largeurs. Voir `demo.html` : le bloc `[data-snippet]` contient le code à copier.

## Quand la choisir
Portfolio, studio, site de marque avec 4 à 6 entrées.

## Quand l'éviter
Sites à navigation fréquente ou profonde ; usage rapide répété.

## Alternatives
nav-classique, nav-centree

## Rendu mobile (320 px)
Le dialogue occupe tout l'écran ; liens d'au moins 64 px de haut, corps fluide clamp(). Bouton Fermer 44 px en haut.

## Clavier et lecteur d'écran
Seul patron du lot avec piège de focus : Tab/Maj+Tab bouclent entre Fermer et les liens. Focus initial sur Fermer ; Échap ou Fermer referme et rend le focus au bouton Menu. Arrière-plan inerte.

## Mouvement réduit
Fondu et montée des liens supprimés ; ouverture instantanée.

## Données extrêmes
Libellé 3x long : le corps fluide se réduit et le texte passe à la ligne ; la liste défile si elle dépasse la hauteur. Liste vide : ne pas proposer le bouton.

## Jetons utilisés
--ui-bg, --ui-fg, --ui-muted, --ui-line, --ui-accent, --ui-ov, --ui-ovfg. Couleurs via `light-dark()`, `color-scheme: light dark`.

## Limites
Cache le contexte ; à éviter pour des utilisateurs qui naviguent souvent. Le verrouillage du défilement dépend de overflow sur html.

## Recette à exécuter
- [ ] Ouvrir `demo.html` dans un navigateur récent (Chrome, Firefox, Safari)
- [ ] Contrôler à 320 px puis à 1440 px (pas de défilement horizontal)
- [ ] Parcourir tout au clavier : focus visible, ordre logique, Échap
- [ ] Vérifier aria-expanded / aria-current avec un lecteur d'écran
- [ ] Vérifier `prefers-reduced-motion: reduce` et le mode sombre
- [ ] Tester un libellé 3x plus long
