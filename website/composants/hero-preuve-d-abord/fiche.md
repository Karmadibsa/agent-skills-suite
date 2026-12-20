---
name_fr: Hero preuve d'abord
name_en: Proof-first hero
family: heroes
status: prototype
question: Comment rassurer avant de convaincre, quand la confiance est le frein ?
---
# Hero preuve d'abord (Proof-first hero)

## Construction (anatomie)
`section#hero` : `h1` sobre, bande de trois chiffres clés (`dl`), citation (`figure` > `blockquote` + `figcaption`), liste de références en texte, action unique.

## Fonctionnement
Statique. Les chiffres sont placés avant l'action ; chaque chiffre a une source en légende.

## Quand la choisir / l'éviter / alternatives
- Choisir : service B2B, santé, finance, offre où la confiance prime.
- Éviter : chiffres non vérifiables ou non sourcés ; produit nouveau sans références.
- Alternatives : hero-action-directe, hero-texte-typographique.

## Rendu mobile (320 px)
Chiffres en colonne, citation pleine largeur, références en liste verticale.

## Clavier et lecteur d'écran
Un seul `h1`. `dl` pour associer chiffre et libellé ; `blockquote` avec `cite` visible. Un seul lien d'action.

## Mouvement réduit
Aucune animation (pas de compteur animé).

## Données extrêmes
- Libellé 3x plus long : les libellés des chiffres passent à la ligne ; la citation grandit sans hauteur fixe.
- Vide : sans citation, la bande de chiffres suffit ; sans chiffre, ne pas utiliser ce hero.

## Jetons utilisés
`--ui-bg`, `--ui-surface`, `--ui-fg`, `--ui-muted`, `--ui-accent`, `--ui-on-accent`, `--ui-line`, `--ui-error`, `--ui-space`, `--ui-font`, `--ui-sans`.

## Limites
Le contenu doit être réel et sourcé ; données d'exemple fictives ici.

## Recette à exécuter
- [ ] Ouvrir demo.html dans un navigateur réel (non exécuté à ce jour)
- [ ] Rendu à 320 px : pas de défilement horizontal, cibles >= 44 px
- [ ] Rendu à 1440 px : mise en page conforme à l'anatomie
- [ ] Parcours clavier complet : ordre de tab, focus visible, Échap si applicable
- [ ] Lecteur d'écran : un seul h1, rôles et libellés annoncés
- [ ] prefers-reduced-motion : comportement statique vérifié
- [ ] Contraste >= 4,5:1 en clair et en sombre
