# 09 — Tableaux de bord, graphiques, tableaux et fluidité

Le cadre général. Une question précise → graphique : fiche 12. Définition d'un indicateur : fiche 11. Graphiques de décision : fiche 10. Cause ou coïncidence : fiche 13.

## 1. Commencer par la décision

Pour chaque bloc, compléter la phrase : « Quand cette valeur fait ceci, **telle personne** fait cela. » Pas de suite possible ? Le bloc n'a rien à faire sur l'accueil.

| Type | Question | Place en premier |
| --- | --- | --- |
| **Opérationnel** | Que dois-je traiter maintenant ? | Écarts et actions, les plus urgents d'abord |
| **Analytique** | Que s'est-il passé et pourquoi ? | Question, période, comparaison |
| **Suivi d'objectif** | Va-t-on y arriver ? | Reste à faire, échéance, projection avec sa marge |

Séparer ces usages, ou les hiérarchiser clairement sur la même page. L'ordre « indicateurs, puis graphiques, puis tableau » n'est **pas** obligatoire : dans un outil de traitement, la liste passe avant.

### Accueil d'un petit back-office

Retour terrain LunAndRun, novembre 2026 [N3] : trois actions à faire au plus, l'état de la semaine, puis quelques tâches de l'équipe avec la personne et l'échéance.

## 2. Un indicateur lisible

- Nom compréhensible, valeur, unité, période, comparaison, fraîcheur.
- La comparaison dit à quoi : semaine précédente, même mois l'an dernier, objectif.
- Une hausse n'est pas toujours bonne. La couleur suit le sens métier et s'accompagne d'un mot.
- Un chiffre ouvre son détail avec **les mêmes filtres**.
- Valeur absente, nulle et zéro sont trois choses différentes.
- Donnée simulée ou estimée : le dire à côté du chiffre.
- Audience d'un site : ajouter la moyenne par jour sur la période, et les pages dans un tableau.

## 3. Choisir le graphique

L'œil compare mieux des positions et des longueurs que des angles ou des surfaces (Cleveland et McGill, 1984) [N2].

| Question | Forme de départ | Attention |
| --- | --- | --- |
| Comment ça évolue ? | Courbe | Trou dans les données : couper la ligne |
| Lequel est le plus grand ? | Barres triées | L'axe des barres part de zéro |
| Où en est l'objectif ? | Barre avec repère | Dire l'échéance |
| De quoi est fait le total ? | Barres empilées, ou anneau de peu de parts | Les parts font le total, arrondis expliqués |
| Comment les valeurs se répartissent-elles ? | Histogramme, boîte à moustaches | Dire la taille des tranches |
| Deux mesures vont-elles ensemble ? | Nuage de points | Un lien n'est pas une cause |
| D'où vient l'écart ? | Cascade | Départ, ajouts, retraits, arrivée |
| Où perd-on des gens ? | Entonnoir | Mêmes personnes d'une étape à l'autre |
| Où va le flux ? | Sankey | Largeurs proportionnelles, peu de liens |
| Quelle valeur exacte ? | **Tableau** | Souvent meilleur qu'un graphique |

- Une courbe peut commencer ailleurs qu'à zéro : montrer l'échelle clairement.
- Beaucoup de séries : petits graphiques à la même échelle, ou une série en avant et les autres en retrait.
- Radar, 3D et double axe trompent facilement. En choisir un demande une raison écrite.
- Nommer les séries sur le graphique quand la place le permet.
- Grille discrète, sans décor. Mais garder les repères nécessaires à la lecture.

### Lisible par tous

- Un titre qui dit ce qu'on voit, et un résumé en une phrase.
- Les mêmes données dans un tableau accessible.
- Séries reconnaissables sans la couleur : étiquette, trait, forme.
- Contraste de 3:1 pour les traits nécessaires à la compréhension [N1].
- Ce qu'une infobulle montre s'obtient aussi au clavier et au doigt.

## 4. Tableau de données

- Texte à gauche, nombres à droite, chiffres de même largeur, unité dans l'en-tête.
- Première colonne : ce qui identifie la ligne. En-têtes visibles pendant le défilement.
- Tri et filtres visibles, conservés au retour, partageables par l'adresse si rien n'est privé.
- Sélection en lot : dire combien d'éléments, y compris hors de la page affichée.
- Sur téléphone : choisir les colonnes vitales et ouvrir le détail, ou permettre le défilement **dans** le tableau. Ne pas empiler vingt étiquettes par ligne.

| Volume et usage | Solution |
| --- | --- |
| Quelques dizaines de lignes | Tout afficher |
| Travail, position à retrouver, sélection | Pagination |
| Flux que l'on parcourt | Chargement à la demande, avec bouton et position gardée |
| Très longue liste mesurée lente | N'afficher que les lignes visibles, en vérifiant recherche, clavier et lecteur d'écran |

## 5. Défilement

Un défilement de page est normal. Le problème est de devoir défiler pour **comparer** ou pour agir.

- Garder ensemble ce qui se compare.
- Une seule zone principale qui défile. Un panneau séparé se justifie s'il reste utile pendant le travail.
- Ne jamais cacher un débordement sur toute la page avec `overflow-x: hidden` : trouver l'élément trop large.
- Hauteur plein écran : réservée aux espaces de travail, à tester à 200 % de zoom et clavier ouvert.

## 6. Fluidité et attente

Repères publics, au 75e percentile des visites réelles : LCP 2,5 s, INP 200 ms, CLS 0,1 ([web.dev](https://web.dev/articles/vitals)). Les outils de laboratoire ne mesurent pas l'INP réel : `qa-perf-observability`, fiche 05.

- Réserver la place des graphiques avant leur arrivée.
- Actualisation : garder les anciennes valeurs, dire qu'elles se mettent à jour et de quand elles datent.
- Filtre rapide : annuler la requête précédente ; une réponse en retard ne remplace pas la bonne.
- Un bloc en erreur ne vide pas les autres.
- Geste simple et réversible : afficher le résultat tout de suite, puis revenir en arrière avec un message si l'enregistrement échoue. **Pas** pour un paiement, un droit ou une suppression définitive.

### Reflet de chargement

Un seul reflet traverse tout le bloc : un masque sur le groupe et un seul élément déplacé par `transform`. Texte d'état hors du masque, formes cachées aux lecteurs d'écran, arrêt dès la réponse, même en erreur. Mouvement réduit : gris fixe.

### Construction animée d'un graphique

Seulement pour **raconter** une évolution, une fois, en 450 à 850 ms. Jamais sur un suivi opérationnel, un filtrage ou une actualisation.

| Forme | Geste |
| --- | --- |
| Courbe, pente, anneau | Tracé par `stroke-dashoffset`, avec `pathLength="1"` |
| Barres, cascade, jauge | Croissance depuis zéro par `transform` |
| Cases, gaufre, calendrier | Apparition par colonne |
| Sankey | Colonnes, puis liens |

Les chiffres sont lisibles dès le début. Mouvement réduit : état final direct. Un changement de taille ne relance rien.

## 7. Contrôle

1. Chaque bloc a une décision, une période et une source.
2. Les filtres changent tous les blocs concernés, et ceux qui restent fixes le disent.
3. Zéro, vide, erreur, donnée ancienne et valeur extrême essayés.
4. Les barres partent de zéro ; les totaux correspondent aux lignes.
5. Lecture sans couleur, au clavier, à 375 px et à 200 %.
6. Fluidité mesurée avec un volume réaliste, sinon « Non fait ».
