# 00 — Narration et structure

Statut : référentiel Présentations · Skill : presentation-html.

## 1. Fondements

| Principe | Ce qu'il impose | Source | Niveau |
| --- | --- | --- | --- |
| Assertion-preuve | Titre = une phrase complète qui affirme quelque chose ; corps = une preuve visuelle (schéma, capture, chiffre), pas une liste à puces | Garner & Alley, *International Journal of Engineering Education*, 29(6), 2013 ; M. Alley, *The Craft of Scientific Presentations* | [N2] |
| Titre-phrase | Un titre en phrase complète est mieux retenu qu'un titre en mot-clé | Alley, Schreiber, Ramsdell & Muffo, « How the design of headlines in presentation slides affects audience retention », *Technical Communication*, 53(2), 2006 | [N2] |
| Charge et attention | Les défauts les plus courants des diaporamas (trop de texte, décor, graphiques illisibles) violent des limites connues de la perception et de la mémoire | Kosslyn et al., *Frontiers in Psychology*, 3:230, 2012 | [N2] |
| Cohérence (Mayer) | Retirer tout ce qui ne sert pas l'idée : décor, texte superflu, musique | R. E. Mayer, *Multimedia Learning*, Cambridge University Press, 3e éd. 2020 | [N2] |
| Signalement (Mayer) | Mettre en évidence l'élément dont on parle (surlignage, flèche, zoom) | Mayer, 2020 | [N2] |
| Redondance (Mayer) | Ne pas projeter le texte que l'orateur prononce : image + parole valent mieux qu'image + parole + même texte | Mayer, 2020 | [N2] |
| Segmentation (Mayer) | Dévoiler une information complexe par étapes, au rythme de l'orateur | Mayer, 2020 | [N2] |
| Contiguïté (Mayer) | La légende à côté de ce qu'elle décrit, le commentaire au moment où l'élément apparaît | Mayer, 2020 | [N2] |

## 2. Construire le fil avant le visuel

Pour chaque diapo, écrire une ligne avant de concevoir quoi que ce soit :

| N° | Bloc | Intervenant | Titre-assertion | Preuve visuelle | Composition | Transition vers la suivante |
| --- | --- | --- | --- | --- | --- | --- |
| 03 | Pitch | Mathis | « Les associations perdent 3 h par semaine à relancer leurs bénévoles » | Le chiffre, mesuré auprès de 12 associations | Grand chiffre seul (morphe vers la barre de la 04) | « Comparons-les au reste du travail. » |

En style motion design (fiche `04`), ajouter une colonne **Mouvement** : l'effet majeur de la diapo, son ordre et sa raison. La colonne **Composition** reprend un archétype de la fiche `01` §3 ; le plan complet doit respecter le rythme spatial (jamais 3 compositions identiques d'affilée, des diapos de respiration). Les objets qui passent d'une diapo à la suivante y sont notés : ce sont les raccords morphés.

Règles :

- **Une diapo, une idée.** Si le titre contient « et », c'est deux diapos.
- **Blocs chronométrés** (par exemple Pitch 5 min, Conception 7 min, Démo 5 min, Défense 8 min) : la durée cible de chaque bloc est décidée au départ et suivie pendant les répétitions.
- **Transitions explicites** entre intervenants (« Je laisse la parole à… ») et aucune redite : si un membre a déjà montré un visuel, on ne le remontre pas, on le cite.
- **Rythme** : compter environ 130 à 140 mots par minute de parole pour estimer le temps de chaque script [N3, ordre de grandeur courant pour un exposé].

## 3. La couverture

- Logo et nom du projet, la promesse en une phrase courte, le contexte et la date, les noms de l'équipe. La couleur d'accent n'est pas obligatoire dans le titre : elle compte dans le quota de 3 titres colorés par deck.
- Jamais une couverture purement textuelle : un écran réel du produit ou une photo du terrain, à fond perdu ou en grand, qui installe la crédibilité avant le premier mot. Le même visuel peut morpher vers la diapo suivante (fiche `01` §6).

## 4. Les chiffres

- Annoncer les chiffres mesurés tels quels, y compris les objectifs non atteints ; dire d'où vient chaque chiffre.
- Distinguer ce qui existe déjà de ce qui est ajouté par le projet.
- 3 à 4 chiffres clés par diapo au maximum, en grand, avec leur unité. Le chiffre le plus important mérite souvent une diapo à lui seul.

## 4b. Schémas et figures repris d'un document

Un mémoire, un rapport ou une spécification contient des figures conçues pour le papier. Elles ne se collent pas en PNG : on les **redessine** pour la scène, simplifiées à 3–5 blocs et dévoilées par étapes (fiche `01` §7). Seule exception : la figure qui est elle-même la preuve (graphique d'un article cité, document scanné), recadrée et sourcée.
- Finir sur une trajectoire claire : par exemple `Preuve de concept → MVP → Industrialisation`, avec le point de décision suivant.

## 5. Hors du fil principal

- **Sommaire visuel** (touche `S`) : vignettes de toutes les diapos pour sauter directement à la bonne pendant les questions.
- **Annexes numérotées** (`A1`, `A2`…) : détails techniques, sécurité, calculs, sources ; jamais dans le fil principal.
- **Plan B** : une annexe avec des captures de la démo, pour continuer si la démo en direct échoue.

## 6. Critères de recette

| Critère | Méthode |
| --- | --- |
| Chaque titre est une phrase qui affirme quelque chose | Relecture du fil |
| Cible ≤ 30 mots projetés par diapo principale hors chiffres et légendes ; au-delà de 45 (60 en annexe), la recette échoue | `deckAudit()` (fiche `03`) |
| Chaque ligne du fil a une composition, sans 3 compositions identiques d'affilée | Relecture du fil, puis `deckAudit()` |
| Chaque chiffre a sa source dans les notes ou en annexe | Relecture |
| Chaque changement d'intervenant a sa phrase de transition | Relecture du script |
| Une annexe plan B existe si la présentation contient une démo en direct | Inspection |
