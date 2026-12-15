# 02 — Format, code, recette et prompt

## 1. Filtre anti-slop (avant de réaliser)

Un effet entre dans la bibliothèque s'il répond oui aux trois questions :

1. **Il sert quelque chose** : il guide, il montre un état, il donne de la profondeur à un contenu réel. Pas seulement « ça bouge ».
2. **Il reste lisible** : le texte et les actions restent accessibles pendant et après l'effet.
3. **Il tient partout** : il a une version au doigt et une version en mouvement réduit qui gardent l'information.

Pour viser un **très bon** composant (ce que la bibliothèque cherche, au-delà du minimum), quatre questions de plus. Elles partent de l'avis du propriétaire de la suite, confronté à la recherche ; le niveau de preuve est donné pour chacune.

4. **Il porte une information.** Il répond à une question précise du lecteur (« où j'en suis ? », « c'est bien ou mal ? », « qu'est-ce qui a changé ? », « d'où vient ce total ? »), écrite dans le champ `question` de la fiche, et il dit sa réponse en mots, pas seulement en forme ou en couleur. Pour une donnée chiffrée, il code les valeurs avec ce que l'œil compare le plus exactement : position sur une échelle commune, puis longueur, bien avant l'angle, l'aire ou la teinte [N2, Cleveland et McGill 1984]. Un titre qui énonce la conclusion et une annotation qui la répète font mieux retenir le message [N2, Borkin et al. 2015]. Nuance : un composant de navigation ou d'état porte aussi une information (où je suis, ce qui se passe) ; la règle ne réserve pas la bibliothèque aux graphiques.
5. **Même information sur téléphone et sur ordinateur.** Rien n'est retiré au téléphone ; seule la disposition change (empilé au lieu de côte à côte, feuille au lieu d'infobulle, toucher au lieu de survoler). La fiche décrit les deux versions. Appuis : contenu identique quel que soit l'appareil [N3, web.dev « Multi-device content » ; Google indexe d'abord la version mobile], et contenu lisible sans défilement horizontal à 320 px de large [N1, WCAG 2.2, critère 1.4.10]. Nuance : « proches » veut dire même contenu et même logique, pas même interaction (le survol n'existe pas au doigt).
6. **Un pas de côté dans ce qu'il fait comprendre, pas dans la façon de s'en servir.** Le composant peut avoir été vu ailleurs, mais il apporte une lecture moins courante : comparaison intégrée, projection, décomposition sur place, contexte d'un groupe. Ce pas de côté s'écrit en une phrase dans le champ `twist`. Limite : les gens attendent que ce qu'ils utilisent fonctionne comme ailleurs, et une manipulation inventée coûte en général plus qu'elle ne rapporte [N3, loi de Jakob, Nielsen Norman Group]. Donc conventions gardées (bouton, curseur, feuille, liste), originalité dans le contenu. Ce critère reste un choix éditorial de la suite [N5].
7. **L'essentiel se lit d'un coup d'œil, le détail à la demande.** Vue d'ensemble d'abord, puis zoom et filtre, puis détails sur demande [N2, Shneiderman 1996, « Visual Information Seeking Mantra »] : aucune interaction n'est nécessaire pour la réponse principale, l'interaction approfondit. Recette : test des cinq secondes (montrer le composant cinq secondes, demander ce qu'on a retenu). Ce délai est une méthode de test usuelle, pas un seuil scientifique [N5].

Sources de ces critères :
- Cleveland, W. S., et McGill, R. (1984). Graphical perception: Theory, experimentation, and application to the development of graphical methods. *Journal of the American Statistical Association*, 79(387), 531–554. Classement repris et discuté depuis (Heer et Bostock, 2010) : les écarts sont parfois faibles ; il guide un choix, il ne l'impose pas.
- Borkin, M. A., et al. (2015). Beyond memorability: Visualization recognition and recall. *IEEE Transactions on Visualization and Computer Graphics*, 22(1). https://vcg.seas.harvard.edu/publications/20150101-beyond-memorability-visualization-recognition-and-recall
- Shneiderman, B. (1996). The eyes have it: A task by data type taxonomy for information visualizations. *IEEE Symposium on Visual Languages*.
- Nielsen, J. Jakob's Law of Internet User Experience. Nielsen Norman Group. https://www.nngroup.com/videos/jakobs-law-internet-ux/
- web.dev, « Multi-device content ». https://web.dev/articles/multi-device-content
- W3C, WCAG 2.2, critère 1.4.10 « Redistribution » (Reflow).

Refusés par défaut, sauf justification écrite : halos et dégradés « aurore » en fond, lueurs sur tous les éléments, verre dépoli partout, curseur personnalisé, défilement détourné (scroll-jacking), grilles de cartes identiques avec une icône dans un carré, texte qui s'écrit tout seul sur un paragraphe entier. Voir aussi la section anti-slop de `ux-ui-design` et la « signature propre » de `ux-art-direction`.

## 2. Une fiche dans `catalog.js`

`catalog.js` contient un tableau JSON strict (guillemets doubles, pas de virgule finale), lu par la page et par `scripts/check_components.py`.

| Champ | Contenu |
| --- | --- |
| `slug` | Identifiant en minuscules et tirets, nom du dossier |
| `family` | L'intention, ce que le composant fait pour la personne : Comprendre une donnée, Se repérer et naviguer, Saisir et agir, Informer d'un état, Donner du caractère, Écrans complets (en créer une seulement si aucune ne convient) |
| `status` | `idea` (fiche et prompt seulement) ou `ready` (démo testée) |
| `name` | Nom français descriptif, sans marque |
| `terms` | Nom de référence anglais en premier, puis les autres noms |
| `question` | La question du lecteur à laquelle il répond (« d'où vient ce total ? »), critère 4 |
| `twist` | Son pas de côté en une phrase, critère 6 |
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

La démo charge aussi `../tokens.css` (socle commun de variables `--ui-*`) et `../demo.css` (fond, texte d'aide, espaces de défilement communs à toutes les démos) : ces styles ne font pas partie du composant. La bibliothèque assemble le HTML, le socle de jetons, le CSS du composant et son JS éventuel dans l’export « Tout en un fichier ». Prévoir une valeur de secours pour les variables réutilisées séparément (`--mon-accent: var(--ui-accent, light-dark(#2f6fde, #6d9cf0));`).

Conventions de code :

- Aucune dépendance, aucun appel réseau, aucune police ni image externe.
- Couleurs, ombres, rayons et durées branchés sur `tokens.css` (`var(--ui-*, secours)`) avec `light-dark(clair, sombre)` : le composant suit le `color-scheme` et l'accent de la page, tout en gardant son rendu autonome copié seul. Un composant sans couleur propre (il hérite du texte de la page) n'en a pas besoin.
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
- **View Transitions**. En cas d’interruption, conserver la dernière intention de navigation, y compris Échap. Traiter le rejet éventuel de `ready`, vérifier les erreurs de mise à jour et libérer les verrous même en cas d’échec. Ne jamais rejouer une mutation métier. Tester la fermeture pendant l’ouverture, puis un autre choix.
- **Graphiques**. Valeurs et repères immédiatement visibles dans les outils de suivi. Réserver la construction progressive à une séquence narrative voulue, avec accès immédiat à la conclusion et sans déplacement en mouvement réduit. Vérifier la dernière marque au rechargement, délai compris.
- **Frises multi-voies parallèles** : si une frise juxtapose deux ou plusieurs voies (ex. poste + diplôme, équipe A + équipe B), calculer l'échelle sur l'union des bornes `[min, max]` et placer chaque jalon à la même coordonnée temporelle — jamais deux axes indépendants qui alignent à tort des périodes différentes [N2].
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
| 5 | Sémantique accessible | Inspecter rôles, noms et changements d’état dans l’arbre. Consigner séparément les annonces réellement entendues avec un lecteur d’écran ou la limite « essai vocal non fait ». |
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

Un lot réunit plusieurs fiches dans un seul prompt. Indiquer l’état partagé, qui peut le modifier et ce qu’un retour conserve. Vérifier chaque pièce puis le parcours entier. Pour les preuves par changement d’état et le choix des variantes, suivre la fiche 07.
