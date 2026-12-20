---
name: Pied de page légal complet
name_en: Full legal footer
family: footers
status: prototype
question: Comment regrouper toutes les obligations d'information et le réglage des cookies, lisiblement ?
---
# Pied de page légal complet

## Construction
`footer` > bloc de mentions (3 emplacements texte), `nav` 4 liens légaux en grille, bouton de préférences cookies, zone `role=status`. Tous les liens légaux (mentions légales, confidentialité, cookies, accessibilité) et les données sont des emplacements `{{PLACEHOLDER}}` ; aucune donnée juridique, SIRET ou adresse réelle n'est fournie.

## Fonctionnement
Le bouton appelle votre outil de consentement (emplacement). La démo n'écrit qu'un message d'état annoncé aux lecteurs d'écran.

## Quand la choisir
Site collectant des données, e-commerce, service public, tout site soumis à des obligations d'information.

## Quand l'éviter
Page sans obligation particulière : minimal suffit.

## Alternatives
footer-minimal, footer-contact-d-abord.

## Rendu mobile (320 px)
Liens en une colonne (44 px), bouton cookies sous la liste, mentions en 60 caractères max de large.

## Clavier et lecteur d'écran
`footer` (landmark contentinfo) ; chaque `nav` porte un `aria-label` distinct. Tab : 4 liens, bouton, puis rien. Entrée/Espace sur le bouton ; le retour d'état est annoncé (`role=status`). Focus visible 3 px.

## Mouvement réduit
Seules des transitions `transform` sont utilisées ; elles sont supprimées sous `prefers-reduced-motion: reduce`.

## Données extrêmes
Mentions 3x longues : retour à la ligne, pas de coupe. Mentions vides : laisser le paragraphe disparaître (supprimer l'élément).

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
