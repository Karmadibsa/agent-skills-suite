---
name: Pied de page avec appel final
name_en: Closing call-to-action footer
family: footers
status: prototype
question: Comment proposer une dernière action claire à qui arrive en bas de page ?
---
# Pied de page avec appel final

## Construction
`footer` > bandeau plein de couleur (`section` titrée : titre, phrase, un seul lien-bouton) puis ligne de liens légaux. Tous les liens légaux (mentions légales, confidentialité, cookies, accessibilité) et les données sont des emplacements `{{PLACEHOLDER}}` ; aucune donnée juridique, SIRET ou adresse réelle n'est fournie.

## Fonctionnement
Une seule action principale. Survol : léger soulèvement (transform) ; supprimé en mouvement réduit.

## Quand la choisir
Page de conversion, inscription, prise de rendez-vous, don.

## Quand l'éviter
Plusieurs actions concurrentes ; pages d'information pure.

## Alternatives
footer-minimal, footer-contact-d-abord.

## Rendu mobile (320 px)
Bandeau centré, bouton 44 px minimum, liens légaux repassent à la ligne.

## Clavier et lecteur d'écran
`footer` (landmark contentinfo) ; chaque `nav` porte un `aria-label` distinct. Ordre : bouton d'action puis liens légaux. La section est nommée par son titre. Focus visible 3 px.

## Mouvement réduit
Seules des transitions `transform` sont utilisées ; elles sont supprimées sous `prefers-reduced-motion: reduce`.

## Données extrêmes
Titre 3x long : 3-4 lignes centrées acceptables ; libellé de bouton long : le bouton s'élargit (pas de coupe). Sans action : retirer le bandeau.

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
