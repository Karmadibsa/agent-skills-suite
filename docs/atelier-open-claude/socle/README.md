# Socle — éléments de base

Étage 1 de la bibliothèque (voir `../02-tri-des-composants.md`). Les éléments que tout site utilise, construits une fois, et qui prennent automatiquement le style de la direction artistique choisie.

Statut : version 1 dans l'atelier, à intégrer ensuite dans Agent Skills Suite.

## Chaque site a sa propre direction artistique

Le socle donne la **structure et l'accessibilité** : un bouton atteignable au clavier, un champ avec son libellé et son message d'erreur, une modale qui rend le focus. Il **ne donne pas l'identité visuelle**.

- Les directions de la suite (Artisanal, Éditorial, Suisse…) sont des **points de départ**, jamais le résultat final.
- Chaque projet écrit sa propre feuille `site.tokens.css`, issue de sa charte (skill `ux-art-direction`) : couleurs, polices, formes, ombres, matière.
- Il peut aussi retoucher les éléments eux-mêmes (forme des boutons, style des titres…). Le socle est rangé dans une couche CSS `@layer socle` : n'importe quelle règle du site passe devant, sans `!important`.
- Exemple dans la démo : **« Le Dé Rouge »** (`exemple-da-site.css`), une ludothèque fictive avec boutons en pastille, ombre jaune façon jeton et titres en italique. Même HTML que les autres styles.

## Voir la démo

Lancer `../tri/lancer.bat` (même serveur local), puis ouvrir `http://127.0.0.1:8095/docs/atelier-open-claude/socle/index.html`. Le menu en haut change la direction artistique : le code ne change pas.

## Utiliser dans un projet

```html
<link rel="stylesheet" href="tokens.css">        <!-- réglages de la suite (--ui-*) -->
<link rel="stylesheet" href="socle-tokens.css">  <!-- ajouts du socle -->
<link rel="stylesheet" href="socle.css">
<script src="socle.js" defer></script>            <!-- seulement si modale, menu, infobulle ou formulaire validé -->
```

Puis la direction artistique du site, chargée en dernier :

```html
<link rel="stylesheet" href="site.tokens.css">    <!-- propre au site, issue de sa charte -->
```

Une direction de la suite peut servir de base (`<html data-da="artisanal">`) avant d'être personnalisée dans `site.tokens.css`.

## Principes

1. **HTML natif d'abord** : `button`, `input`, `select`, `dialog`, `popover`, `progress`. L'accessibilité et le clavier viennent avec le navigateur.
2. **Tout passe par les variables `--ui-*`** : une direction artistique ne réécrit que des variables.
3. **Classes `.ui-*`, variantes en `data-*`** : `<button class="ui-button" data-variant="primary">`.
4. **Rien de global** : le socle ne touche que les éléments qui portent ses classes. On peut l'ajouter à un projet existant sans rien casser.
5. **JavaScript minimal** (moins de 100 lignes), sans dépendance.

## Nomenclature

| Nom français | Classe | HTML | Autres noms courants |
| --- | --- | --- | --- |
| Lien d'évitement | `.ui-skip-link` | `a` | Skip link, skip navigation |
| Texte masqué visuellement | `.ui-visually-hidden` | toute balise | Visually hidden, screen-reader only, sr-only |
| Titre | `.ui-heading[data-level]` | `h1`–`h6` | Heading |
| Lien | `.ui-link` | `a` | Link, anchor |
| Bouton | `.ui-button[data-variant=primary\|ghost\|danger][data-size=s]` | `button`, `a` | Button, CTA |
| Groupe de boutons | `.ui-button-group[data-attached]` | `div role=group` | Button group, segmented buttons |
| Icône | `.ui-icon` | `svg` | Icon |
| Champ (conteneur) | `.ui-field` | `div` | Form field, form group |
| Libellé | `.ui-label` | `label` | Label |
| Aide | `.ui-hint` | `p` | Hint, help text, description |
| Message d'erreur | `.ui-error` | `p` | Error message, validation message |
| Champ texte | `.ui-input` | `input` | Text input, text field |
| Champ de recherche | `.ui-input[type=search]` | `input` | Search input, search field |
| Zone de texte | `.ui-textarea` | `textarea` | Textarea, multi-line input |
| Liste déroulante | `.ui-select` | `select` | Select, dropdown, picker |
| Groupe de champs | `.ui-fieldset` | `fieldset` + `legend` | Fieldset |
| Choix (conteneur) | `.ui-choice` | `label` | — |
| Case à cocher | `.ui-check` | `input type=checkbox` | Checkbox |
| Bouton radio | `.ui-radio` | `input type=radio` | Radio button, radio |
| Interrupteur | `.ui-switch` | `input type=checkbox role=switch` | Switch, toggle |
| Téléversement de fichier | `.ui-file` | `input type=file` | File upload, file input |
| Formulaire validé | `form[data-validate]` | `form` | Form |
| Badge | `.ui-badge[data-tone]` | `span` | Badge, tag, chip, pill |
| Avatar | `.ui-avatar[data-size=l]` | `span` ou `img` | Avatar |
| Séparateur | `.ui-separator` | `hr` | Separator, divider, rule |
| Alerte | `.ui-alert[data-tone]` | `div role=status\|alert` | Alert, callout, banner, notice |
| Indicateur de chargement | `.ui-spinner` | `span` | Spinner, loader |
| Barre de progression | `.ui-progress` | `progress` | Progress bar |
| Infobulle | `.ui-tooltip-wrap` + `.ui-tooltip` | `span role=tooltip` | Tooltip |
| Popover | `.ui-popover` | `div popover` | Popover, popup |
| Menu | `.ui-menu` + `.ui-menu-item` | `div popover role=menu` | Dropdown menu, action menu |
| Modale | `.ui-modal` (+ `-header`, `-body`, `-footer`) | `dialog` | Modal, dialog |

Tons (`data-tone`) : `accent`, `success`, `danger`, `neutral`.

## Accessibilité vérifiée (2026-12-18)

- **Contrastes** mesurés dans les 9 directions artistiques et l'exemple « Le Dé Rouge » : texte, texte discret, liens, boutons, messages d'erreur (4,5:1 minimum), bordures de champs et anneau de focus (3:1 minimum). Tout passe ; la marge la plus faible est le bouton danger en néo-brutalisme (4,83).
- **Clavier** : lien d'évitement visible au focus ; menu (Entrée, flèches, Échap, retour du focus au bouton) ; modale (focus à l'ouverture, Échap, retour du focus) ; infobulle masquable par Échap.
- **Formulaire** : erreurs en texte clair reliées au champ (`aria-describedby`), `aria-invalid`, focus sur la première erreur.
- **Mobile** : aucun débordement à 375 px ; contrôles de 44 px de haut.
- Mouvement réduit et mode contraste forcé de Windows pris en compte.

Non vérifié : lecteurs d'écran réels (NVDA, VoiceOver), Safari et Firefox.

## Correctifs à reporter dans la suite

Deux directions existantes de `tokens.css` échouaient au contraste. Corrigées dans `socle-tokens.css`, à reporter à la source lors de l'intégration :
- **Industriel** : lien et focus en `#9A3412`, texte du bouton principal en `#18181B`, rouge d'erreur en `#B91C1C`.
- **Organique** : texte sur les boutons principal et danger en `#1A0A0E`.

Nouvelle direction proposée : **Artisanal & rustique** (`data-da="artisanal"`), pour restaurants, fermes, ateliers, gîtes.

## Reste à faire

- **Combobox** (liste déroulante avec saisie) : pas en v1, elle demande un vrai travail clavier et lecteur d'écran.
- Les **sections de site** (étage 2) : en-têtes, navigations, heroes, footers, construits sur ce socle.
- Intégration dans Agent Skills Suite.
