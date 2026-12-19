---
name_fr: Hero action directe
name_en: Direct action hero
family: heroes
status: prototype
question: Comment faire agir dès le premier écran avec un formulaire court et accessible ?
---
# Hero action directe (Direct action hero)

## Construction (anatomie)
`section#hero` : `h1`, accroche, `form` (`novalidate`) avec trois champs aux `label` visibles, messages d'erreur liés par `aria-describedby`, zone de statut `aria-live`.

## Fonctionnement
À la soumission, JS valide localement : erreurs annoncées, focus sur le premier champ invalide, `aria-invalid`. Si tout est valide, message de confirmation. Aucun envoi réseau.

## Quand la choisir / l'éviter / alternatives
- Choisir : inscription, liste d'attente, demande de rappel à 2-3 champs.
- Éviter : formulaires longs ; contenus nécessitant d'abord de la persuasion.
- Alternatives : hero-preuve-d-abord.

## Rendu mobile (320 px)
Champs en pleine largeur, hauteur 48 px, bouton pleine largeur ; clavier mobile adapté (`type=email`, `autocomplete`).

## Clavier et lecteur d'écran
Tab : e-mail, taille d'équipe, consentement, envoi. Erreurs annoncées par la région `aria-live=polite` et par `aria-describedby` ; focus déplacé sur le premier champ en erreur.

## Mouvement réduit
Aucune animation.

## Données extrêmes
- Libellé 3x plus long : les libellés passent à la ligne ; les messages d'erreur s'étendent sans coupure.
- Vide : champs vides : erreurs claires, aucune soumission ; l'état initial n'affiche aucune erreur.

## Jetons utilisés
`--ui-bg`, `--ui-surface`, `--ui-fg`, `--ui-muted`, `--ui-accent`, `--ui-on-accent`, `--ui-line`, `--ui-error`, `--ui-space`, `--ui-font`, `--ui-sans`.

## Limites
Démo sans envoi : l'intégration réelle doit gérer réseau, anti-spam et RGPD.

## Recette à exécuter
- [ ] Ouvrir demo.html dans un navigateur réel (non exécuté à ce jour)
- [ ] Rendu à 320 px : pas de défilement horizontal, cibles >= 44 px
- [ ] Rendu à 1440 px : mise en page conforme à l'anatomie
- [ ] Parcours clavier complet : ordre de tab, focus visible, Échap si applicable
- [ ] Lecteur d'écran : un seul h1, rôles et libellés annoncés
- [ ] prefers-reduced-motion : comportement statique vérifié
- [ ] Contraste >= 4,5:1 en clair et en sombre
