---
name: Pied de page minimal
name_en: Minimal footer
family: footers
status: prototype
question: Comment fermer une page simple avec le strict nécessaire légal, sans bruit visuel ?
---
# Pied de page minimal

## Construction
`footer` > `.row` (flex, wrap) : mention de copyright, `nav[aria-label="Informations légales"]` avec 4 liens, lien « Haut de page » avec icône SVG. Tous les liens légaux (mentions légales, confidentialité, cookies, accessibilité) et les données sont des emplacements `{{PLACEHOLDER}}` ; aucune donnée juridique, SIRET ou adresse réelle n'est fournie.

## Fonctionnement
Aucun script métier. Sur mobile la rangée passe à la ligne ; le lien de retour pointe vers `#contenu`.

## Quand la choisir
Site d'une page, portfolio, page d'atterrissage courte.

## Quand l'éviter
Site avec plan riche ou obligation d'afficher des coordonnées : préférer colonnes ou contact d'abord.

## Alternatives
footer-compact-application, footer-legal-complet.

## Rendu mobile (320 px)
Éléments empilés, chaque lien occupe 44 px de haut, aucun défilement horizontal.

## Clavier et lecteur d'écran
`footer` (landmark contentinfo) ; chaque `nav` porte un `aria-label` distinct. Ordre : liens légaux puis « Haut de page ». Pas de piège de focus, pas d'Échap. Focus visible 3 px.

## Mouvement réduit
Seules des transitions `transform` sont utilisées ; elles sont supprimées sous `prefers-reduced-motion: reduce`.

## Données extrêmes
Libellé 3x plus long : retour à la ligne. Si un lien légal est absent, retirer son `li` (liste vide : retirer la `nav`).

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
