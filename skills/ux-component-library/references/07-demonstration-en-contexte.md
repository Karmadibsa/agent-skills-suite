# Montrer le composant en contexte

Pour une décision sur une proposition d’assistant, ouvrir [le reclassement de deux épreuves](../assets/exemples/decision.html). Lire la justification, refuser, rejouer puis appliquer. L’action modifie la liste locale uniquement après accord. Pour inspecter une trace d'exécution multi-étapes en variante expressive ou sobre (`-clean`) sur axe temporel commun, ouvrir [la trace d'agent (`trace-waterfall`)](../assets/exemples/trace-waterfall.html).

Ouvrir [l’atelier hors ligne](../assets/atelier.html) dans un navigateur. Les trois scènes des Éditions Traverse partagent un métier, des données fictives et une commande « Version sobre ». Chaque scène doit rester compréhensible isolément. Ne charger que le code de la scène retenue. Pour une sélection sans code, lire le tableau et donner la décision, le coût et le cas qui la ferait changer.

| Besoin | Rendu simple | Rendu expressif | Preuve recherchée |
|---|---|---|---|
| Examiner la matière d’une couverture | Visuel et légende | [Verre liquide](../assets/atelier.html#verre) | Le quadrillage se courbe au passage du bord. Le fond reste stable ailleurs. |
| Comprendre si un relevé est arrivé | Statut et lignes réservées | [Un reflet commun](../assets/atelier.html#attente) | Les montants et libellés reçoivent la même lumière. Seul le dernier mois demandé apparaît. |
| Comprendre un pliage | Liste des faces avec leurs numéros | [Défilement commenté](../assets/atelier.html#lecture) | À 11 pages, la blanche fait face à la page 1. Au centre, les pages 6 et 7 se rejoignent. |

## Verre liquide, verre dépoli ou commande translucide

- **Réfraction** (*liquid glass*). La position d’échantillonnage de l’image change près du bord. La distance signée au contour arrondi (SDF) donne la profondeur et la direction du déplacement. La dispersion sépare légèrement les canaux rouge, vert et bleu. Le reflet éclaire le bord exposé. Comparer à réfraction nulle sur la grille avant de juger la matière sur une photo.
- **Verre dépoli** (*frosted glass*). Un flou de fond et une teinte servent la lecture. Tester un fond presque blanc puis presque noir. Prévoir un aplat opaque si la transparence nuit au contraste. Éviter la réfraction derrière du texte, un prix ou un indicateur de focus.
- **Commande**. Pour une barre d’outils flottante, conserver un bouton HTML, son libellé et son état pressé. Ajouter le reflet à une couche décorative sans capture du pointeur. Le verre seul ne renseigne ni le rôle ni la sélection. Préférer une barre opaque dans un formulaire dense.

### Réutiliser la lentille

Copier [verre-optique.js](../assets/verre-optique.js) à côté de la page. Cet exemple autonome dessine un tissu. Conserver la légende et les actions en HTML. La couche optique ne lit aucun autre élément du document.

```html
<verre-optique style="display:block;width:100%;max-width:720px"
  tabindex="0" role="group" aria-label="Lentille sur le tissu, déplacer avec les flèches"
  x="51" y="49" width="41" height="54" blur="0" radius="34" refraction="82" dispersion="54" highlight="86">
</verre-optique>
<script defer src="verre-optique.js"></script>
```

Position en pourcentage du cadre, autres réglages sur une échelle de 0 à 100. Attributs booléens `grid` pour la grille et `plain` pour l’image seule. Après connexion, `setImage(imageBitmap)` recadre au centre et copie les pixels. Fermer ensuite le bitmap. `setImage()` restaure le tissu. L’événement `input` permet de synchroniser les réglages. Dans l’atelier, le fichier choisi reste en mémoire locale, sans envoi. Tester une image invalide puis une image valide. Le PNG de 900 × 900 contient la surface affichée, sans les contrôles ni la légende.

Dans « Réutiliser ces réglages », enregistrer le script et copier la balise générée. Les dimensions sont en pourcentage du cadre, largeur de 12 à 42 et hauteur de 12 à 56. Le centre reste entre 22 et 78 sur l’axe horizontal et entre 29 et 71 sur l’axe vertical. Le flou est proposé si le contexte 2D le prend en charge.

La démonstration Canvas 2D gère une seule lentille sur une image carrée. Le coût dépend de sa surface. La déformation est une approximation visuelle. Mesurer sur le téléphone cible avant de retenir l’effet. Garder l’image d’origine si le rendu saccade ou si le navigateur ne sait pas le produire. Pour une interface de production, prévoir une image alternative et une description adaptée au visuel choisi.

## Un seul reflet pour le groupe

Dans [atelier.css](../assets/atelier.css), six zones de masque découpent les trois libellés et les trois montants. Un seul pseudo-élément traverse leur parent en 1,6 s. Le déplacement dépend de la largeur du groupe. Deux barres commençant au même endroit s’éclairent ensemble quelle que soit leur longueur. Pour des lignes réparties dans toute la fenêtre, un dégradé fixé au viewport de largeur 100vw peut aussi partager les coordonnées, à condition de vérifier les conteneurs transformés et le défilement mobile.

- Réserver la géométrie des vraies données. Si elle est inconnue, préférer un statut court.
- Masquer les formes aux lecteurs d’écran, mettre `aria-busy` sur les résultats et le statut hors de cette zone. Trois passages maximum, zéro en mouvement réduit. Le statut reste visible si l’attente continue.
- Changer de mois en cours de chargement, provoquer une erreur, réessayer au clavier puis vider. L’ancienne réponse ne doit écraser aucun de ces états. Dans [atelier.js](../assets/atelier.js), un minuteur simule l’attente. En production, annuler la requête précédente et vérifier son identifiant à réception. Ne jamais retarder des données prêtes pour terminer un effet.

## Construire et défaire devant le lecteur

Pour une section au défilement (*scrollytelling*), commencer par écrire les étapes dans l’ordre du document. Sur grand écran, conserver le schéma visible et mettre à jour sa face selon l’étape atteinte. En revenant en arrière, retrouver la face précédente. La maquette du cahier calcule les paires à partir du prochain multiple de quatre. Le changement de face joue un déplacement court et annule le précédent si une nouvelle action arrive.

Les boutons donnent accès à chaque étape sans geste imposé. Sur écran très court, libérer la figure du positionnement collant. En mouvement réduit, couper le suivi automatique et les déplacements. Laisser tous les numéros dans le texte. Ne jamais intercepter la molette. Contrôler la fin de page, le trajet inverse et le redimensionnement. La maquette illustre l’ordre des pages, elle ne produit pas un fichier d’imprimerie.

## Élargir le choix sans empiler les effets

Choisir l’échelle qui résout la demande. Un effet travaille la matière, un composant porte une action et une section relie plusieurs actions. Exemple pour un atelier d’impression :

| Geste | Point de départ | Variante qui mérite un essai | Quand rester simple |
|---|---|---|---|
| Comparer deux papiers | Deux échantillons légendés | Superposition au même cadrage avec curseur et boutons avant/après | Échelles ou éclairages différents |
| Retrouver un tirage | Liste datée | Planche-contact avec aperçu au focus et sélection persistante | Titres plus discriminants que les images |
| Choisir l’encre | Nuancier nommé | Surimpression progressive des passes cyan et magenta sur le vrai motif | Couleur contractuelle sans épreuve calibrée |
| Choisir un format | Dimensions et prix | Silhouette du livre à côté d’une feuille A4, mise à jour à chaque choix | Référence d’échelle absente |
| Lire une collection | Sommaire lié | Index latéral synchronisé avec le chapitre et lien de retour | Moins de trois chapitres |
| Entrer dans une exposition | Affiche fixe | Grain procédural borné à l’image, figé après l’entrée | Connexion lente ou affiche déjà chargée |

Ces pistes sont des idées à prototyper. Ne pas les présenter comme des composants testés. Pour d’autres familles, consulter le [répertoire](06-repertoire-de-compositions.md).

## Fiche de décision à remettre

1. **Contexte** — qui agit, sur quel contenu réel, pour obtenir quel résultat vérifiable ? Nommer le geste et la solution la plus simple.
2. **Choix** — montrer les deux variantes sur le même contenu. Recommander celle qui sert mieux la tâche et dire quand revenir à l’autre.
3. **Contrat** — entrées, sortie, événements, éléments à conserver au retour. Pour les données distantes, préciser attente, absence, erreur, nouvelle tentative, interruption et autorisations. Pour une matière décorative, indiquer uniquement les paramètres et le repli utiles.
4. **Recette** — fournir le chemin de la démo, les gestes essayés, les résultats et les contrôles non réalisés. Une perte de contenu, un blocage clavier ou une fuite de données interdit de déclarer la fiche prête. Vérifier aussi téléphone, contraste, mouvement réduit et alternatives à la couleur. L’arbre d’accessibilité seul ne prouve pas l’annonce vocale.
5. **Intégration** — préciser fichiers nécessaires, dépendances, origine des ressources et limites. Pour ajouter une entrée au catalogue, appliquer la [recette complète](02-format-et-recette.md).

### Références de conception

Le [laboratoire d’Amir Mushich](https://amirmushich.com/lab/liquid-glass/) inspire la grille de contrôle et les réglages optiques. Le [projet de Bilal Gürşen](https://github.com/bilalgursen/liquid-glass) illustre la distinction entre matière et comportement des commandes. [Scrolltide](https://www.scrolltide.co/) distingue [effets de fond](https://www.scrolltide.co/shaders), [composants](https://www.scrolltide.co/components) et [sections](https://www.scrolltide.co/sections). L’atelier utilise son propre code et son propre motif, sans script distant.
