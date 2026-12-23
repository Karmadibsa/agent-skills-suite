# 05 — Téléphone, ordinateur et passage de l'un à l'autre

Adapter l'écran à la **situation**, pas seulement à sa largeur : une main ou deux, debout ou assis, quelques secondes ou deux heures, au soleil ou au bureau.

## 1. Au téléphone

### Une main

On tient son téléphone de plusieurs façons, et on en change (Hoober, 2013) [N3]. Rien n'est « la » zone du pouce, mais le bas est en général plus facile à atteindre que les coins du haut.

- Action fréquente et navigation principale : vers le bas.
- Titre, contexte et actions rares : vers le haut.
- Action grave : à l'écart de l'action courante.
- Une action du bas ne doit jamais cacher la dernière ligne du contenu.
- Prévoir les deux mains, les gauchers et les grands écrans.

### Cibles

| Référence | Taille |
| --- | --- |
| WCAG 2.2 AA, critère 2.5.8 [N1] | 24 × 24 px, ou espace équivalent |
| Confort au doigt, iOS [N3] | 44 × 44 pt |
| Confort au doigt, Android [N3] | 48 × 48 dp |

La zone d'appui peut dépasser le dessin. Espacer surtout deux actions aux conséquences opposées.

### Clavier et zones du système

- `inputmode`, `type`, `autocomplete` et `enterkeyhint` adaptés à la réponse.
- Le champ actif, son erreur et la suite restent atteignables clavier ouvert. Le contenu peut défiler.
- Texte des champs à 16 px ou plus : évite le zoom automatique sur iOS.
- Le clavier virtuel ne réduit pas toujours la mise en page : une barre `position: fixed; bottom: 0` peut finir dessous, surtout sur iOS.
- `env(safe-area-inset-*)` avec `viewport-fit=cover` pour les encoches et la barre de gestes.
- Hauteur : `100dvh` suit la barre du navigateur. Tester barre visible et cachée.

#### Quand le clavier masque le bouton d'envoi

1. Le plus robuste : bouton dans le flux, après le dernier champ, et `enterkeyhint` adapté pour envoyer depuis le clavier.
2. Barre d'action voulue : `position: sticky; bottom: 0` **dans** le conteneur qui défile, avec `scroll-margin-bottom` sur les champs.
3. Android : `<meta name="viewport" content="width=device-width, initial-scale=1, interactive-widget=resizes-content">` réduit la mise en page quand le clavier s'ouvre. Safari sur iOS ne le prend pas en charge ([caniuse](https://caniuse.com/mdn-html_elements_meta_name_viewport_interactive-widget), décembre 2026).
4. iOS, si une barre fixe reste nécessaire : mesurer la zone visible avec `window.visualViewport` (événements `resize` et `scroll`) et décaler la barre.
5. Ni `100vh` ni `100dvh` ne tiennent compte du clavier : ne pas fixer la hauteur d'un formulaire avec eux.

Vérifier sur un vrai téléphone, champ du bas actif ; sinon « Non fait ».

### Gestes

Tout geste a une alternative simple [N1, critères 2.5.1 et 2.5.7]. Un glissement ne doit pas gêner le retour du système depuis le bord.

- **Périodes ou fiches qui se suivent** : boutons Précédent et Suivant. Un glissement qui suit le doigt peut s'ajouter.
- **Panneau du bas** : action courte, choix, détail. Bouton Fermer visible, en plus du glissement. Formulaire long : page entière.
- **Vibration et son** : facultatifs, jamais seuls porteurs du sens.

### Écran d'action en direct

Minuteur, séance, lecture, tournée : une valeur principale lisible de loin, une action dominante en bas, les réglages ailleurs. Garder l'écran allumé seulement avec l'accord de la personne. Rechargement, appel reçu ou écran verrouillé : reprendre au bon endroit.

### Administration surtout au téléphone

Retour LunAndRun, novembre 2026 [N3] : quatre espaces en bas et « Plus », titre compact en haut, action principale en bas à droite. Les tâches fréquentes se font sans remonter.

## 2. Sur ordinateur

- **Utiliser la largeur pour travailler** : liste et détail ensemble, comparaison, panneau d'outils. Pas pour étirer un texte ou un champ.
- Outil enfermé dans une colonne étroite : défaut courant. Seuils par type de page : `ux-ui-design`, fiche 14.
- Un formulaire court ou une lecture peut rester étroit.
- Densité selon la durée d'usage. Offrir un réglage si les besoins diffèrent.
- Survol : information en plus, jamais la seule façon d'agir. Il reste ouvert quand on va dessus et se ferme avec Échap [N1, critère 1.4.13].
- Tester aussi à 1280 × 720 et fenêtre réduite de moitié.

### Clavier

| Touche | Attendu |
| --- | --- |
| Tab, Maj + Tab | Élément suivant ou précédent |
| Entrée, Espace | Activer |
| Échap | Fermer ce qui est ouvert au-dessus, sans perdre une saisie en silence |
| Flèches | Se déplacer **dans** un groupe : onglets, menu, liste, grille |
| Ctrl/Cmd + K | Recherche ou commandes, si l'outil a beaucoup d'actions |

Un raccourci accélère, il ne remplace rien. L'afficher à côté de l'action. Une seule lettre seule doit pouvoir se désactiver ou se changer [N1, critère 2.1.4].

## 3. Passer de l'un à l'autre

| Ordinateur | Téléphone |
| --- | --- |
| Liste et détail côte à côte | Deux écrans, retour à la même position |
| Tableau large | Colonnes vitales et détail, ou défilement dans le tableau |
| Menu latéral | Barre du bas ou panneau |
| Panneau d'outils | Outils selon la sélection |
| Glisser-déposer | Menu « Déplacer vers » |
| Survol | Toucher, ou texte visible |

- La même tâche doit aboutir partout. Une fonction absente au téléphone s'explique.
- Couper la mise en page là où **le contenu** se serre, pas à une taille d'appareil.
- Souris et doigt peuvent coexister : `@media (hover: hover)` et `(pointer: coarse)` complètent la largeur.
- Changer d'orientation ou de taille ne perd ni saisie, ni sélection.

## 4. Contrôle

1. Tâche principale sur un vrai téléphone, d'une main. Émulateur seul : « Simulé ».
2. Champ en bas de page, clavier ouvert : tout s'atteint.
3. 320, 375, 768, 1280 et 1440 px, puis texte à 200 %. Aucun débordement caché.
4. Même tâche au clavier seul sur ordinateur.
5. Rotation, appel ou verrouillage pendant une saisie.
