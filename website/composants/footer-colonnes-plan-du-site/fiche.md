---
name: Pied de page en colonnes (plan du site)
name_en: Sitemap columns footer
family: footers
status: prototype
question: Comment exposer tout le plan du site en bas de page sans écraser le mobile ?
---
# Pied de page en colonnes (plan du site)

## Construction
`footer` > deux `nav` (« Plan du site », « Informations légales »). Le plan = 4 `details` (titre `summary`, liste de liens) en grille. Tous les liens légaux (mentions légales, confidentialité, cookies, accessibilité) et les données sont des emplacements `{{PLACEHOLDER}}` ; aucune donnée juridique, SIRET ou adresse réelle n'est fournie.

## Fonctionnement
Sous 768 px : accordéon natif `details`, fermé par défaut. Dès 768 px : script qui ouvre tout, sort les `summary` de l'ordre de tab, grille 4 colonnes.

## Quand la choisir
Site à nombreuses rubriques (≥ 8 pages), besoin de SEO interne, boutique, documentation.

## Quand l'éviter
Site de 3 pages (colonnes vides) ; préférer minimal.

## Alternatives
footer-minimal, footer-contact-d-abord.

## Rendu mobile (320 px)
Accordéon pleine largeur, `summary` de 44 px, un seul geste pour déplier ; liens légaux dessous.

## Clavier et lecteur d'écran
`footer` (landmark contentinfo) ; chaque `nav` porte un `aria-label` distinct. Mobile : Tab sur chaque `summary`, Entrée/Espace déplie (natif). Bureau : seuls les liens sont dans l'ordre de tab. Pas d'Échap. Focus visible 3 px.

## Mouvement réduit
Seules des transitions `transform` sont utilisées ; elles sont supprimées sous `prefers-reduced-motion: reduce`.

## Données extrêmes
Titre 3x long : retour à la ligne dans le `summary`. Colonne vide : supprimer le `details` ; la grille à 4 colonnes se règle via `repeat()`.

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
