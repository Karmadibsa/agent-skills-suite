---
name: Pied de page « contact d'abord »
name_en: Contact-first footer
family: footers
status: prototype
question: Comment permettre de joindre ou trouver l'organisation dès le pied de page, sans carte interactive ?
---
# Pied de page « contact d'abord »

## Construction
`footer` > section adresse (`address`, bloc textuel remplaçant la carte), section horaires (`dl`), deux actions tel/mail, `nav` légale. Tous les liens légaux (mentions légales, confidentialité, cookies, accessibilité) et les données sont des emplacements `{{PLACEHOLDER}}` ; aucune donnée juridique, SIRET ou adresse réelle n'est fournie.

## Fonctionnement
Statique. Pas d'iframe ni de carte : l'adresse est du texte copiable. Les horaires sont du texte libre (pas de calcul « ouvert maintenant »).

## Quand la choisir
Commerce, cabinet, association, tout lieu physique.

## Quand l'éviter
Service 100 % en ligne sans adresse.

## Alternatives
footer-colonnes-plan-du-site, footer-legal-complet.

## Rendu mobile (320 px)
Une colonne : adresse, horaires, deux boutons pleine largeur utile (44 px), liens légaux.

## Clavier et lecteur d'écran
`footer` (landmark contentinfo) ; chaque `nav` porte un `aria-label` distinct. Ordre : tel, mail, liens légaux. Sections nommées par `aria-labelledby` ; `address` exposé comme groupe de coordonnées. Focus visible 3 px.

## Mouvement réduit
Seules des transitions `transform` sont utilisées ; elles sont supprimées sous `prefers-reduced-motion: reduce`.

## Données extrêmes
Horaires 3x longs : la grille `dl` passe à la ligne. Adresse vide : retirer la section et ne garder que tel/mail.

## Jetons utilisés
`--ui-bg`, `--ui-fg`, `--ui-muted`, `--ui-line`, `--ui-accent`, `--ui-accent-fg`, `--ui-surface`, `--ui-focus`, `--ui-tap` (44 px). Thème clair/sombre via `light-dark()`.

## Limites
Les URL et textes légaux restent à fournir et à valider par le responsable du site. Prototype : contrastes calculés sur les jetons, non mesurés sur rendu réel.

## Recette à exécuter
- [ ] Rendu dans un navigateur réel (clair et sombre)
- [ ] 320 px : aucun défilement horizontal, cibles ≥ 44 px
- [ ] 1440 px : disposition conforme
- [ ] Clavier seul : ordre de tab, Échap (si applicable), focus visible
- [ ] Lecteur d'écran : landmarks et noms des `nav`
- [ ] Mouvement réduit activé
