---
name_fr: Hero texte typographique
name_en: Typographic text hero
family: heroes
status: prototype
question: Comment ouvrir une page avec la seule force d'un titre, sans image ?
---
# Hero texte typographique (Typographic text hero)

## Construction (anatomie)
`section#hero` > `h1` en corps fluide (`clamp`), paragraphe d'accroche, groupe d'actions, liste de repères numérotés. Aucune image.

## Fonctionnement
Mise en page statique. La taille du titre suit la largeur de la fenêtre ; une règle fine ancre le bloc. Aucun script.

## Quand la choisir / l'éviter / alternatives
- Choisir : marque dont le propos est le message ; peu de visuels disponibles ; chargement le plus léger.
- Éviter : produit à montrer visuellement ; titre de plus de ~12 mots.
- Alternatives : hero-scinde-image, hero-produit-en-situation.

## Rendu mobile (320 px)
Corps du titre réduit via clamp (min 2.2rem), coupure des mots longs (`overflow-wrap:anywhere`), actions empilées pleine largeur.

## Clavier et lecteur d'écran
Un seul `h1`. Ordre de tab : lien d'évitement, actions. Focus visible 3 px. Pas de rôle ARIA nécessaire.

## Mouvement réduit
Aucune animation : rien à adapter.

## Données extrêmes
- Libellé 3x plus long : le titre passe à la ligne, aucune troncature ; les mots longs sont coupés.
- Vide : sans accroche ni repères, le bloc se réduit au titre et aux actions ; les repères vides sont omis.

## Jetons utilisés
`--ui-bg`, `--ui-surface`, `--ui-fg`, `--ui-muted`, `--ui-accent`, `--ui-on-accent`, `--ui-line`, `--ui-error`, `--ui-space`, `--ui-font`, `--ui-sans`.

## Limites
Peu de différenciation visuelle sans soin typographique ; dépend d'une pile de polices système.

## Recette à exécuter
- [ ] Ouvrir demo.html dans un navigateur réel (non exécuté à ce jour)
- [ ] Rendu à 320 px : pas de défilement horizontal, cibles >= 44 px
- [ ] Rendu à 1440 px : mise en page conforme à l'anatomie
- [ ] Parcours clavier complet : ordre de tab, focus visible, Échap si applicable
- [ ] Lecteur d'écran : un seul h1, rôles et libellés annoncés
- [ ] prefers-reduced-motion : comportement statique vérifié
- [ ] Contraste >= 4,5:1 en clair et en sombre
