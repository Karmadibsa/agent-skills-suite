# 02 — Format, code, recette et prompt

## 1. Filtre anti-slop (avant de réaliser)

Un effet entre dans la bibliothèque s'il répond oui aux trois questions :

1. **Il sert quelque chose** : il guide, il montre un état, il donne de la profondeur à un contenu réel. Pas seulement « ça bouge ».
2. **Il reste lisible** : le texte et les actions restent accessibles pendant et après l'effet.
3. **Il tient partout** : il a une version au doigt et une version en mouvement réduit qui gardent l'information.

Refusés par défaut, sauf justification écrite : halos et dégradés « aurore » en fond, lueurs sur tous les éléments, verre dépoli partout, curseur personnalisé, défilement détourné (scroll-jacking), grilles de cartes identiques avec une icône dans un carré, texte qui s'écrit tout seul sur un paragraphe entier. Voir aussi la section anti-slop de `ux-ui-design` et la « signature propre » de `ux-art-direction`.

## 2. Une fiche dans `catalog.js`

`catalog.js` contient un tableau JSON strict (guillemets doubles, pas de virgule finale), lu par la page et par `scripts/check_components.py`.

| Champ | Contenu |
| --- | --- |
| `slug` | Identifiant en minuscules et tirets, nom du dossier |
| `family` | Pointeur, Défilement, Texte et chiffres, Transitions, Pensés pour le doigt, Ambiance (en créer une seulement si aucune ne convient) |
| `status` | `idea` (fiche et prompt seulement) ou `ready` (démo testée) |
| `name` | Nom français descriptif, sans marque |
| `terms` | Nom de référence anglais en premier, puis les autres noms |
| `what` | Comportement : déclencheur, ce qui change, loi de variation, valeurs de départ |
| `use` / `avoid` | Quand l'utiliser, quand l'éviter |
| `phone` | Comportement au doigt et sur petit écran |
| `reduced` | Version en mouvement réduit |
| `keyboard` | Focus, touches, annonces au lecteur d'écran |
| `code` | Pour `ready` : `css`, `js`, `note` (comment l'intégrer et le personnaliser) |

## 3. Le dossier d'un composant prêt

```
website/composants/<slug>/
  demo.html     page de démo autonome ; l'élément [data-snippet] est exactement le HTML à copier
  <nom>.css     styles du composant seul, couleurs en variables --<nom>-*
  <nom>.js      comportement du composant seul, initialise chaque [data-<nom>] (facultatif : un composant 100 % CSS n'en a pas)
```

La démo charge aussi `../demo.css` (fond, texte d'aide, espaces de défilement communs à toutes les démos) : ces styles ne font pas partie du composant. La bibliothèque assemble le HTML, le CSS et le JS en un seul fichier HTML autonome (bouton « Tout en un fichier ») : le composant doit donc marcher sans rien d'autre que ces trois morceaux.

Conventions de code :

- Aucune dépendance, aucun appel réseau, aucune police ni image externe.
- Couleurs en variables avec `light-dark(clair, sombre)` : le composant suit le `color-scheme` de la page. Un composant sans couleur propre (il hérite du texte de la page) n'en a pas besoin.
- La démo accepte `?theme=light|dark` pour que la bibliothèque lui passe le thème du site.
- Le JS s'initialise sur un attribut `data-*` et lit ses options dans des attributs (`data-max`, `data-range`…).
- Les éléments interactifs sont de vrais `<button>` ou `<a>` : l'intégrateur branche ses actions sur leurs événements habituels, ou sur un événement personnalisé documenté (`deck:choice`, `swipe-action`, `pull-refresh`).
- `prefers-reduced-motion` est lu en CSS ou en JS, et sa version est visible dans la démo.
- Un élément déjà visible au chargement ne s'anime pas : on teste sa position au démarrage avant d'observer son entrée à l'écran.
- Commentaires en français, sur le pourquoi.

Pièges rencontrés en recette (à vérifier sur chaque composant) :

- **`hidden` annulé par `display`** : un élément masqué avec l'attribut `hidden` reste visible si sa classe lui donne `display: grid` ou `flex`. Ajouter `.classe[hidden] { display: none; }`.
- **Rangée défilante qui élargit la page** : dans une grille ou un flex, un élément prend la largeur de son contenu (`min-width: auto`). Une barre d'onglets ou un carrousel à `overflow-x: auto` doit avoir `min-width: 0` sur son conteneur, sinon il pousse toute la page. Tester aussi à 320 px : les polices de Linux sont plus larges que celles de Windows, la CI le voit avant vous.
- **`setPointerCapture` qui lève une erreur** quand le pointeur est déjà relâché : toujours l'entourer d'un `try { … } catch {}`.
- **Geste vertical annulé par le navigateur** : pour « tirer vers le bas » dans une zone qui défile, les événements `pointer` reçoivent `pointercancel` dès que le navigateur décide de faire défiler. Utiliser `touchstart` / `touchmove` (avec `{ passive: false }` et `preventDefault()` seulement pendant le geste) et `overscroll-behavior: contain`.
- **Gestes horizontaux** : `touch-action: pan-y` sur l'élément glissable, et décider une seule fois, après 8 px, si le geste est horizontal (pour nous) ou vertical (défilement de la page).
- **View Transitions** : le `finished` d'une transition interrompue est rejeté ; l'attraper et ignorer les clics pendant une transition en cours.
- **Cache du serveur local** : après modification, recharger sans cache, sinon on teste l'ancienne version.
- **Panneau de navigateur masqué** : les images d'animation et l'`IntersectionObserver` peuvent s'y arrêter. Le noter « Simulé » au lieu de conclure à un bug.

## 4. Recette obligatoire

Chaque ligne est jouée, puis notée dans le compte rendu avec un statut du bloc commun (section « Statut de chaque vérification » du `SKILL.md`) : **Exécuté** (avec la preuve : capture, sortie de commande, valeur mesurée), **Lu dans le code** (avec `fichier:ligne`), **Simulé** (par exemple des gestes tactiles envoyés par script) ou **Non fait** (avec la raison).

Règles propres à la bibliothèque :

- Les lignes 3 à 10 sont des comportements : « Lu dans le code » ne suffit pas pour elles, il faut au moins « Simulé ».
- Un composant n'est `ready` que si aucune ligne n'est « Non fait ». Les lignes « Simulé » sont listées dans « Reste à faire » et signalées à l'utilisateur.
- La ligne 7 (doigt) reste « Simulé » tant qu'elle n'a pas été jouée sur un vrai écran tactile : le dire, sans bloquer le passage en `ready`.

| # | Test | Comment |
| --- | --- | --- |
| 1 | Vérification automatique | `python scripts/check_components.py` sans erreur |
| 2 | Console | Aucune erreur dans la console de la démo et de la bibliothèque |
| 3 | Souris | L'effet complet, puis une sortie brusque en plein mouvement : retour propre, sans saut |
| 4 | Clavier | Tab, flèches et Entrée selon la fiche ; contour de focus visible ; rien d'inatteignable |
| 5 | Lecteur d'écran | Rôles, noms et états lus dans l'arbre d'accessibilité (`read_page` ou outils du navigateur) |
| 6 | Téléphone | Démo à 375 px de large : mise en page, cibles d'au moins 44 px, comportement décrit dans `phone` |
| 7 | Doigt | Appui simple et glissement ; sur un vrai téléphone si possible, sinon « Simulé » |
| 8 | Mouvement réduit | `prefers-reduced-motion: reduce` émulé : la version décrite dans `reduced` s'affiche |
| 9 | Clair et sombre | `?theme=light` et `?theme=dark` : contrastes lisibles (texte 4,5:1, éléments d'interface 3:1) |
| 10 | Premier affichage | Aucune animation au chargement de la page |
| 11 | Bibliothèque | La fiche s'affiche, la démo se charge, les onglets du code et le prompt se copient |
| 12 | Éléments d'autrui | Aucun fichier, icône, police, texte ou code repris de la source |

Modèle de compte rendu :

```
Recette — <nom du composant>
| # | Test | Statut | Preuve ou raison |
| 1 | Vérification automatique | Exécuté | 0 erreur |
...
Reste à faire : <lignes Simulé ou Non fait, et ce qu'il faut pour les passer>
```

## 5. Le prompt

La page génère le prompt de chaque fiche à partir des champs ci-dessus : il n'est pas écrit à la main. Il contient le nom du composant, le nom de référence et les autres noms, le comportement, l'usage, ce qu'il faut éviter, le téléphone, le mouvement réduit, le clavier, le lien vers la démo pour un composant prêt, et ces contraintes communes :

- suivre la pile du projet et reprendre ses couleurs, polices et espacements ;
- n'utiliser aucun élément d'une autre marque ou d'un autre site ;
- animer seulement `transform` et `opacity`, de façon interruptible, rien au premier affichage ;
- vérifier souris, doigt, clavier et mouvement réduit, et dire précisément ce qui a été testé.

Un lot réunit plusieurs fiches dans un seul prompt, réalisées une par une et vérifiées chacune avant la suivante. Si la fiche est bien remplie, le prompt l'est aussi : c'est la raison de la précision demandée dans `what`.
