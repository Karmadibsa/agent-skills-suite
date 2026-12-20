---
name: Pied de page compact d'application
name_en: Compact application footer
family: footers
status: prototype
question: Comment garder version, aide et mentions accessibles dans une interface dense sans gaspiller de hauteur ?
---
# Pied de page compact d'application

## Construction
`footer` > une barre : version + lien statut, `nav` Aide/Support, `nav` légale repliée dans un `details` « Légal » dont la liste s'ouvre vers le haut. Tous les liens légaux (mentions légales, confidentialité, cookies, accessibilité) et les données sont des emplacements `{{PLACEHOLDER}}` ; aucune donnée juridique, SIRET ou adresse réelle n'est fournie.

## Fonctionnement
`details` natif ; script : Échap ferme et rend le focus au `summary`, clic extérieur et sortie du focus ferment.

## Quand la choisir
Application web, back-office, tableau de bord : peu de hauteur disponible.

## Quand l'éviter
Site public soumis à une présentation visible des liens légaux ; préférer legal-complet.

## Alternatives
footer-minimal, footer-legal-complet.

## Rendu mobile (320 px)
Barre sur 2 lignes si besoin, menu « Légal » ouvert vers le haut et limité à la largeur écran ; 44 px par cible.

## Clavier et lecteur d'écran
`footer` (landmark contentinfo) ; chaque `nav` porte un `aria-label` distinct. Tab : statut, Aide, Support, « Légal » ; Entrée/Espace ouvre, Échap ferme avec retour de focus. Focus visible 3 px.

## Mouvement réduit
Seules des transitions `transform` sont utilisées ; elles sont supprimées sous `prefers-reduced-motion: reduce`.

## Données extrêmes
Libellé 3x long : la barre passe à la ligne. Sans version : retirer le texte, garder le statut. Liste légale vide : retirer le `details`.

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
