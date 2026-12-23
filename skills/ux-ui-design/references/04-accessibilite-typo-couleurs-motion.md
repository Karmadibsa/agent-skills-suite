# 04 — Accessibilité, typographie, couleurs et mouvement

Le socle technique commun à tous les écrans. Les exigences [N1] viennent de [WCAG 2.2](https://www.w3.org/TR/WCAG22/) niveau AA ; le reste est un point de départ à adapter à la charte. Liste de contrôle complète : porte 3 de `start-here`.

## 1. Accessibilité

### Contraste [N1]

| Élément | Minimum | Critère |
| --- | --- | --- |
| Texte courant | 4,5:1 | 1.4.3 |
| Grand texte : 24 px, ou 18,66 px en gras | 3:1 | 1.4.3 |
| Contour utile d'un champ, icône porteuse de sens, état | 3:1 | 1.4.11 |

Mesurer sur le rendu réel, tous thèmes et tous états. Un texte sur une photo se mesure à l'endroit le moins lisible. Un contrôle désactivé n'a pas de minimum, mais sa raison doit rester lisible.

### Focus et clavier [N1]

- Tout ce qui se clique s'atteint et s'active au clavier, dans l'ordre de lecture, sans piège (2.1.1, 2.1.2, 2.4.3).
- Le focus est visible et jamais caché par une barre fixe (2.4.7, 2.4.11). Point de départ : `:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px }`.
- Ne jamais retirer le contour sans le remplacer. Le critère 2.4.13 sur sa taille est de niveau AAA : bon objectif, pas une exigence AA.

### Sens, zoom et messages [N1]

- La couleur ne porte jamais le sens seule : ajouter un mot, une forme ou un motif (1.4.1).
- À 200 % de zoom et à 320 px de large, rien n'est perdu et rien n'oblige à défiler dans les deux sens, hors tableau ou carte (1.4.4, 1.4.10).
- Un texte plus espacé ne doit rien couper (1.4.12) : pas de hauteur fixe sur un bloc de texte.
- Ne jamais bloquer le zoom.
- Un changement important est annoncé sans déplacer le focus (4.1.3) : `role="status"`, ou `role="alert"` si c'est urgent.
- La connexion accepte le collage et les gestionnaires de mots de passe (3.3.8).

Un outil automatique ne voit qu'une partie des défauts. Compléter au clavier et avec un vrai lecteur d'écran, ou écrire « Non fait ».

## 2. Typographie

**Choisir pour la voix du projet, pas pour la mode.** Une police géométrique ne rend pas un produit « technologique », et une police à empattements ne le rend pas « premium ». Comparer deux ou trois familles sur le vrai titre et un vrai paragraphe. Inter, Roboto ou la police du système partout donnent un rendu interchangeable : acceptable dans un outil dense si c'est un choix écrit.

| Réglage | Point de départ [N4] |
| --- | --- |
| Texte courant | 16 px ou plus, en `rem` ; interligne 1,45 à 1,65 sans unité |
| Texte dense d'un outil | 13 à 14 px, si l'usage est court et le contraste fort |
| Mention secondaire | 12 px au minimum |
| Titre | Interligne 1 à 1,25 ; lettres un peu resserrées seulement en grande taille |
| Longueur de ligne | 45 à 75 caractères sur la **colonne de texte**, pas sur la page |
| Familles et graisses | Deux familles au plus, trois ou quatre graisses réellement utilisées |
| Chiffres comparés | `font-variant-numeric: tabular-nums`, alignés à droite |

Charger seulement les fichiers utiles, en WOFF2, avec une police de remplacement proche. Vérifier les accents, les apostrophes et les guillemets français.

## 3. Couleurs

- Nommer les couleurs **selon leur rôle** (`--texte`, `--surface`, `--action`, `--danger`), jamais selon leur teinte. Aucune valeur en dur hors des variables, transparences comprises.
- Teinter les neutres vers la marque. Le mélange de gris chauds et froids se voit : le faire exprès ou l'éviter.
- Réserver une couleur à l'action. Si la marque utilise la même teinte en grande surface, distinguer l'action par le contraste et la forme.
- Séparer les couleurs d'état de celles de la marque. Rouge, ambre et vert sont des habitudes, pas des lois : toujours avec un mot.
- Le sens d'une couleur dépend du pays et du métier : `ux-art-direction`, fiche 09. **Le violet n'est pas « la couleur de l'IA ».**
- OKLCH facilite les nuances régulières. Une même clarté OKLCH ne garantit pas le contraste WCAG : le mesurer sur les couleurs affichées.
- La répartition 60-30-10 est une astuce de composition, pas une règle à mesurer.

### Deux thèmes

Concevoir le sombre avec ses propres valeurs, pas par inversion. Les surfaces hautes s'éclaircissent, les couleurs vives se calment, les ombres comptent moins. Noir pur et blanc pur sont permis si la charte les assume et si la lecture reste confortable. Déclarer `color-scheme`. Remesurer tous les contrastes.

## 4. Mouvement

Chaque mouvement répond à une question : d'où vient cet élément, qu'est-ce qui a changé, mon geste a-t-il été reçu ? Sinon, l'enlever. Détails et réglages : `ux-motion-design`.

| Geste | Durée de départ [N4] |
| --- | --- |
| Appui, survol, bascule | 100 à 150 ms |
| Menu, message, petit panneau | 150 à 250 ms |
| Grand panneau, changement de vue | 250 à 400 ms |
| Séquence racontée, une seule fois | Plus longue si on peut lire et agir sans attendre |

- Entrée et réponse au geste : `ease-out`. Déplacement d'un point à un autre : `ease-in-out`. Sortie : plus courte que l'entrée, en gardant `ease-out`. Éviter `ease-in` : le départ paraît mou.
- Animer `transform` et `opacity`. Rester interruptible.
- Rien ne bouge en boucle à côté d'un texte. Au-delà de 5 secondes, un moyen d'arrêter [N1, 2.2.2].
- Mouvement réduit : garder l'information et l'état final, retirer les déplacements et les agrandissements. Un fondu court peut rester. Prévoir aussi `*::before` et `*::after`.

## 5. Contrôle

1. Contrastes mesurés dans tous les thèmes et états utilisés.
2. Parcours principal au clavier, puis à 200 % et à 320 px.
3. Capture en niveaux de gris : états, erreurs et séries restent compréhensibles.
4. Mouvement réduit activé : aucun contenu absent.
5. Lecteur d'écran réel essayé, ou « Non fait » avec la raison.
