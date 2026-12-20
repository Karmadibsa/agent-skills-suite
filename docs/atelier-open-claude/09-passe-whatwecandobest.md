# Passe critique « WhatWeCanDoBest »

Statut : proposition. Le prompt complet, tel qu'Axel l'a fourni, est dans `prompts/whatwecandobest.md`.

## À quoi elle sert

Les portes vérifient qu'un projet est **conforme** (rien de cassé, rien d'oublié). WhatWeCanDoBest cherche ce qui le rendrait **meilleur** : ce qu'on pourrait simplifier, supprimer, repenser, ce que les autres font mieux.

| | Portes | WhatWeCanDoBest |
| --- | --- | --- |
| Question | « Peut-on passer à l'étape suivante ? » | « Que pouvons-nous faire de mieux ? » |
| Quand | À chaque étape | De temps en temps, sur un projet installé |
| Résultat | Vert ou rouge | Recommandations priorisées P0 à P4, feuille de route, issues proposées |
| Modifie le code | Non (vérification) | Non (audit en lecture seule) |

## Quand la lancer

- **Sur un projet important** avant une nouvelle grande version, ou une fois par an.
- **Après une reprise** (porte 0), quand le projet est remis à niveau : la reprise répare, WhatWeCanDoBest fait progresser.
- **Pas sur chaque petit site** : c'est une passe lourde, voir le coût ci-dessous.

## Lecture critique du prompt

Ce qui est très bien :
- il interdit d'inventer des preuves, de flatter ou de critiquer pour remplir ;
- il distingue fait, hypothèse et opinion ;
- il cherche la simplification autant que l'ajout (« la meilleure amélioration peut être une suppression ») ;
- il impose un format de recommandation complet et vérifiable, et un audit de l'audit à la fin ;
- il attend ta validation avant de créer des issues.

À adapter :
- **Taille** : 45 sections et 28 livrables. Sur un site vitrine, une bonne moitié ne s'applique pas (bases de données, internationalisation, open source). Le prompt le prévoit (« adapte, fusionne »), mais il faut l'imposer : on choisit d'abord les axes pertinents, on note les autres « non applicable » en une ligne.
- **Coût** : faite d'un bloc, c'est une des tâches les plus chères en tokens. La découper en phases avec un fichier d'avancement, comme le prompt le demande (section 44), et faire faire les axes spécialisés par des agents parallèles, chacun avec son skill de la suite.
- **Doublon** : une partie recouvre `full-project-audit` (gravité P0–P3, preuves). La passe devrait réutiliser son audit plutôt que tout refaire, et ajouter ce qui lui est propre : benchmark, état de l'art, stratégie produit, innovation, simplification, maturité.
- **Échelle de gravité** : P0–P4 ici, P0–P3 dans la suite. À aligner (P4 = exploration).
- **Fiches de décision** : les décisions qui te remontent (section 44, étape 16) suivent le format de `08-regles-de-communication.md`.

## Intégration prévue dans la suite

Un skill (ou un mode de `full-project-audit`) « whatwecandobest » : le prompt devient son instruction, découpé en un index court plus un fichier par axe chargé à la demande, pour ne charger que les axes utiles à chaque projet.
