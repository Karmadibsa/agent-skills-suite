# 02 — Chiffres, preuves et graphiques de décision

Statut : référentiel Rapports pour décideurs · Skill : decision-reporting. Sources au §7.

Un décideur engage de l'argent ou sa responsabilité sur vos nombres. Il doit savoir lesquels sont mesurés, lesquels sont calculés et lesquels sont posés comme hypothèses.

## 1. Le statut de chaque chiffre

Les chiffres cités en exemple dans cette fiche sont **fictifs**.

Même grille que `presentation-html` (fiche `00` §5.1), pour qu'un rapport et sa présentation parlent la même langue [N3] :

| Statut | Sens | Libellé dans le texte | Abréviation (tableaux) |
| --- | --- | --- | --- |
| **Observé** | Mesuré dans des données réelles, période et périmètre connus | « 312 incidents observés entre juin et novembre 2026 » | (O) |
| **Simulé** | Calculé à partir de données et d'une hypothèse écrite | « gain simulé de 18 à 26 %, si le volume reste stable » | (S) |
| **Supposé** | Hypothèse non vérifiée, avis d'expert, devis non reçu | « coût de licence supposé à 12 k€ par an, devis attendu le 10 décembre » | (H) |
| **À confirmer** | Valeur provisoire qui doit être remplacée avant diffusion | Surlignée, jamais diffusée telle quelle | (?) |

Règles :

- **Un chiffre simulé ou supposé n'est jamais écrit comme un fait** : pas de « le pilote rapportera 40 k€ » quand c'est une simulation ; écrire « devrait rapporter 30 à 50 k€ (simulé) ».
- **La légende du document explique les abréviations** une fois, en pied de page.
- **Un résumé hérite du statut le plus faible** : un total qui additionne un observé et un supposé est supposé.

## 2. Fourchettes plutôt que valeurs uniques

Une valeur unique (« 42 k€ ») suggère une précision qui n'existe pas ; le lecteur ne voit pas le risque. Une fourchette avec un scénario central dit à la fois l'ordre de grandeur et l'incertitude. Les études montrent qu'exprimer l'incertitude par une fourchette numérique ne réduit que peu la confiance accordée au chiffre, alors qu'une formule vague (« environ », « peut-être ») la réduit davantage [van der Bles et al. 2020, N2]. [N2 pour la recommandation générale : Spiegelhalter et al. 2011 ; van der Bles et al. 2019.]

Écrire :

- **Bas – haut (central)** : « 38 à 46 k€ (central 42 k€) ». Le scénario central n'est pas une moyenne magique : c'est l'hypothèse jugée la plus probable, dite comme telle.
- **D'où viennent les bornes** : « bas = devis le moins cher et 10 jours de formation ; haut = devis le plus cher et 20 jours ».
- **Le point de bascule**, s'il existe : « au-delà de 55 k€, le statu quo redevient moins cher sur trois ans ». C'est souvent l'information la plus utile au décideur.
- **Arrondir à l'ordre de grandeur utile** : 42 k€ et pas 41 873,52 €. Arrondir **après** les calculs et les comparaisons, jamais avant [N4].
- **Une valeur unique est permise** pour un chiffre observé et exact (« 4 200 clients »), pas pour une estimation.

## 3. Probabilités : des mots calibrés

Les mots « probable », « possible », « peu probable » ne veulent pas dire la même chose pour tout le monde [Kent 1964, N3]. Choisir une échelle, la donner en pied de page, s'y tenir. Échelle proposée par la suite [N5], inspirée de celle de Kent sans la recopier :

| Mot | Probabilité visée |
| --- | --- |
| Quasi certain | ≥ 90 % |
| Probable | 60 à 90 % |
| Aussi probable qu'improbable | 40 à 60 % |
| Peu probable | 10 à 40 % |
| Très peu probable | < 10 % |

Pour un risque, écrire probabilité **et** impact (la combinaison des deux fait le niveau de risque, selon ISO 31000 [N1, norme volontaire]) : « peu probable, mais arrêt du service pendant 2 à 5 jours ».

## 4. Une seule source pour les nombres

- **Un bloc de données** (tableur, fichier JSON, objet `DATA` du gabarit `assets/one-pager.html`) contient chaque nombre une fois, avec son statut et sa source. Le titre, le bloc « Décision demandée », le tableau des options, le graphique et la présentation lisent ce bloc [N4].
- **Jamais de nombre recopié à la main** à deux endroits : c'est là que naissent les « 42 k€ » du résumé contre « 44 k€ » du tableau.
- **Chaque nombre a sa source** : fichier, requête, devis, entretien, date. Dans le document, une note courte ou un renvoi à l'annexe « Sources ».
- **Rejouer les calculs** à la recette : scénario bas, central, haut, et un cas d'égalité entre options, contre la source (tableur, notebook).

## 5. Graphiques de décision

Un graphique entre dans un document pour décideur seulement s'il aide à décider ; sinon, une phrase avec le chiffre suffit. Quatre recettes, déjà codées, sont dans `ux-dataviz-admin/references/10-graphiques-decisionnels.md` ; les utiliser telles quelles plutôt que d'en réinventer :

| Question du décideur | Graphique | Recette (fiche `10` de `ux-dataviz-admin`) |
| --- | --- | --- |
| D'où vient l'écart entre deux résultats ? | Cascade | §1 |
| Combien coûte chaque option, avec quelle incertitude ? | Barres de fourchette (bas, central, haut) sur un axe commun partant de zéro | §2 |
| À partir de quand une option devient-elle meilleure ? | Droite de sensibilité et point de bascule | §3 |
| Qu'est-ce qui a changé et depuis quand ? | Série datée avec rupture d'axe | §4 |

Règles propres à l'écrit :

- **Le titre du graphique est une phrase qui affirme** (« L'option B coûte moins que le statu quo dès la deuxième année »), pas « Coûts par option ».
- **Statut et source sous le graphique** : « Coûts simulés sur 3 ans, hypothèses en annexe A. Source : devis du 2 décembre et tableur `couts.xlsx` ».
- **Lisible en noir et blanc** : le document sera imprimé ou photocopié. Étiquettes directes plutôt que légende, signes + / − écrits [N1 WCAG 1.4.1].
- **Un graphique par page d'une page** au plus ; le gabarit en prévoit un.

## 6. Critères de recette des chiffres

| Critère | Méthode |
| --- | --- |
| Chaque chiffre a son statut (O, S, H) | Relecture ligne à ligne ; aucun `(?)` restant |
| Chaque estimation est une fourchette avec l'origine de ses bornes | Relecture |
| Les nombres du titre, du bloc de décision, du tableau et du graphique sont identiques | Recherche de chaque nombre dans le document ; dans le gabarit, ils viennent tous de `DATA` |
| Les mots de probabilité suivent l'échelle §3 | Relecture |
| Chaque nombre a une source traçable | Annexe « Sources » ou note par nombre |

## 7. Sources

- Spiegelhalter, D., Pearson, M. & Short, I. (2011). « Visualizing Uncertainty About the Future ». *Science*, 333(6048), 1393–1400.
- van der Bles, A. M., van der Linden, S., Freeman, A. L. J., et al. (2019). « Communicating uncertainty about facts, numbers and science ». *Royal Society Open Science*, 6(5), 181870.
- van der Bles, A. M., van der Linden, S., Freeman, A. L. J. & Spiegelhalter, D. J. (2020). « The effects of communicating uncertainty on public trust in facts and numbers ». *PNAS*, 117(14), 7672–7683.
- Kent, S. (1964). « Words of Estimative Probability ». *Studies in Intelligence*, 8(4). CIA, Center for the Study of Intelligence.
- ISO 31000:2018. *Risk management — Guidelines*.
- Cleveland, W. S. & McGill, R. (1984). « Graphical Perception ». *Journal of the American Statistical Association*, 79(387), 531–554 (cité via `ux-dataviz-admin`).
- Pour la grille de statuts : `presentation-html/references/00-narration-structure.md` §5.
