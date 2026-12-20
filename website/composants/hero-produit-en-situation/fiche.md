---
name_fr: Hero produit en situation
name_en: Product in context hero
family: heroes
status: prototype
question: Comment montrer un objet dans son usage et en expliquer les points clés ?
---
# Hero produit en situation (Product in context hero)

## Construction (anatomie)
`section#hero` : texte (`h1`, accroche) et scène SVG dessinée. Trois boutons-repères (`button`, `aria-expanded`, `aria-controls`) posés sur la scène ouvrent des fiches texte placées sous la scène (pas sur l'image).

## Fonctionnement
Un clic ou Entrée/Espace sur un repère affiche sa description ; un seul ouvert à la fois ; Échap ferme et rend le focus au repère.

## Quand la choisir / l'éviter / alternatives
- Choisir : objet physique à contextualiser (luminaire, outil, mobilier).
- Éviter : service immatériel ; plus de 4 repères.
- Alternatives : hero-scinde-image.

## Rendu mobile (320 px)
Scène en pleine largeur (ratio 4/3), repères de 44 px, descriptions empilées sous la scène.

## Clavier et lecteur d'écran
Tab traverse les repères dans l'ordre de lecture. Entrée/Espace bascule. Échap ferme et ramène le focus. Description annoncée via `aria-expanded` et `hidden`.

## Mouvement réduit
Aucune animation ; l'affichage est instantané.

## Données extrêmes
- Libellé 3x plus long : la description s'étend sans hauteur fixe ; le titre passe à la ligne.
- Vide : sans repères, la scène reste un visuel `role=img` ; sans description, le bouton n'est pas rendu.

## Jetons utilisés
`--ui-bg`, `--ui-surface`, `--ui-fg`, `--ui-muted`, `--ui-accent`, `--ui-on-accent`, `--ui-line`, `--ui-error`, `--ui-space`, `--ui-font`, `--ui-sans`.

## Limites
Les positions des repères sont en pourcentages de la scène : à revoir si le ratio change.

## Recette à exécuter
- [ ] Ouvrir demo.html dans un navigateur réel (non exécuté à ce jour)
- [ ] Rendu à 320 px : pas de défilement horizontal, cibles >= 44 px
- [ ] Rendu à 1440 px : mise en page conforme à l'anatomie
- [ ] Parcours clavier complet : ordre de tab, focus visible, Échap si applicable
- [ ] Lecteur d'écran : un seul h1, rôles et libellés annoncés
- [ ] prefers-reduced-motion : comportement statique vérifié
- [ ] Contraste >= 4,5:1 en clair et en sombre
