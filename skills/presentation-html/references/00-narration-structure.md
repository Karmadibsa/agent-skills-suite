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

## 2. Avant le fil : public, exigences, scène phare

### 2.1 Une fiche par public

Une même séance peut avoir plusieurs publics (jury technique, décideur non spécialiste, client) : chacun a son vocabulaire, son niveau de preuve et sa décision. Avant d'écrire le fil, remplir une fiche par public [N3 pour l'adaptation au public, N5 pour le format] :

| Rubrique | Exemple |
| --- | --- |
| Rôle et niveau d'expertise | Responsable des approvisionnements, non spécialiste des données |
| Ce qu'il sait déjà | Ses ruptures de stock, ses fournisseurs, ses contraintes de rayon |
| Ce qu'il doit décider ou retenir en sortant (une phrase) | « Autoriser un pilote de 12 semaines sur un magasin » |
| Objections probables | « Combien ça coûte ? », « Qui fait le travail ? », « Et si ça rate ? » |
| Mots interdits (liste noire) et mots à définir | Interdits : modèle, dataset, régression… ; à définir : « marge de sécurité » |
| Critères d'évaluation, s'il note | Grille du jury, consignes officielles |
| Contraintes de salle | Projecteur, distance, lumière, PC fourni ou non |

La liste noire va dans `DECK.forbidden` du moteur : `deckAudit()` la cherche dans les diapos, les notes et les questions anticipées (fiche `03`).

### 2.2 Matrice « exigence → diapo »

Quand un sujet, des consignes ou un audit précédent imposent des contenus précis, les extraire dans un tableau avant le fil, et le joindre au compte rendu de livraison [N4] :

| ID | Exigence (citée de la source) | Diapo(s) | Statut |
| --- | --- | --- | --- |
| EX-01 | « Chiffrer le coût de l'inaction » | 03, 04 | Couverte |
| EX-07 | « Présenter trois options » | 05 | Couverte |
| EX-12 | « Impact sur les personnes » | — | Hors périmètre, dit à l'oral (diapo 10) |

Aucune exigence sans diapo ni mention « hors périmètre ».

### 2.3 La scène phare

Repérer au cadrage **la** diapo qui porte la thèse (celle dont le public se souviendra), puis la storyboarder clic par clic avant tout le reste : à chaque étape, ce que voit le public, ce que dit l'orateur, la durée, et la version en mouvement réduit. Le reste de la présentation se construit autour d'elle. [N5]

## 3. Construire le fil avant le visuel

Pour chaque diapo, écrire une ligne avant de concevoir quoi que ce soit :

Exemple **fictif** (noms et chiffres inventés) :

| N° | Bloc | Public | Intervenant | Titre-assertion | Preuve visuelle | Composition | Transition vers la suivante |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 03 | Pitch | Décideur | Mathis | « Les associations perdent 3 h par semaine à relancer leurs bénévoles » | Le chiffre, mesuré auprès de 12 associations | Grand chiffre seul (morphe vers la barre de la 04) | « Comparons-les au reste du travail. » |

En registre éditorial ou spectaculaire (fiche `04`), ajouter une colonne **Mouvement** : l'effet majeur de la diapo, son ordre et sa raison. La colonne **Composition** reprend un archétype de la fiche `01` §3 ; le plan complet doit respecter le rythme spatial (jamais 3 compositions identiques d'affilée, des diapos de respiration). Les objets qui passent d'une diapo à la suivante y sont notés : ce sont les raccords morphés.

Règles :

- **Une diapo, une idée.** Un titre qui contient « et » signale souvent deux diapos.
- **Blocs chronométrés** (par exemple Pitch 5 min, Conception 7 min, Démo 5 min, Défense 8 min) : la durée cible de chaque bloc est décidée au départ et suivie pendant les répétitions.
- **Temps de parole équilibré** : environ 135 mots par minute [N3, ordre de grandeur courant pour un exposé] ; quand plusieurs decks forment une même séance, l'équilibre se vérifie sur toute la séance (script de recette, fiche `03`), avec une alerte au-delà de ±20 % d'écart entre intervenants.
- **Transitions explicites** entre intervenants (« Je laisse la parole à… ») et aucune redite : si un membre a déjà montré un visuel, on ne le remontre pas, on le cite.

## 4. La couverture

- Logo et nom du projet, la promesse en une phrase courte, le contexte et la date, les noms de l'équipe.
- Jamais une couverture purement textuelle : un écran réel du produit, une photo du terrain, ou le personnage du projet, en grand, qui installe la crédibilité avant le premier mot. Le même visuel peut morpher vers la diapo suivante (fiche `01` §6).

## 5. Les chiffres

### 5.1 Observé, simulé, supposé

Chaque chiffre et chaque visuel porte son statut, dans son libellé ou sa légende [N3] :

| Statut | Sens | Exemple de libellé |
| --- | --- | --- |
| **Observé** | Mesuré dans les données | « ventes observées, 2015 » |
| **Simulé** | Calculé à partir d'une hypothèse | « manque simulé avec la règle fixe » |
| **Supposé** | Hypothèse posée, non vérifiée | « politique de commande supposée » |
| **Provisoire** | Valeur à confirmer avant la séance | Repérée par `.fictif` dans le moteur (fiche `03`) |

Un chiffre simulé ou supposé n'est jamais présenté comme observé. La relecture « observé, simulé ou supposé ? » se fait diapo par diapo et figure dans le compte rendu.

### 5.2 Une seule source pour les nombres

Les montants d'un titre, d'un graphique, d'un simulateur et d'un plan B viennent du **même bloc de données** et de la **même fonction de calcul** : jamais recopiés à la main en plusieurs endroits [N4].

- Arrondir **après** avoir comparé (jamais « +0 k€ » quand l'écart est de 400 €).
- Traiter explicitement l'égalité et la quasi-égalité (« écart inférieur à 1 % : équivalent »).
- La recette rejoue les scénarios de référence (bas, central, haut), un cas d'égalité et un cas de bascule, et compare à la source (notebook, tableur).

### 5.3 Règles générales

- Annoncer les chiffres mesurés tels quels, y compris les objectifs non atteints ; dire d'où vient chaque chiffre.
- Distinguer ce qui existe déjà de ce qui est ajouté par le projet.
- 3 à 4 chiffres clés par diapo au maximum, en grand, avec leur unité. Le chiffre le plus important mérite souvent une diapo à lui seul.
- Les graphiques décisionnels (cascade, fourchette, sensibilité avec point de bascule, rupture d'axe datée) suivent les recettes de `ux-dataviz-admin` (fiche `10`).

## 5b. Schémas et figures repris d'un document

Un mémoire, un rapport ou une spécification contient des figures conçues pour le papier. Elles ne se collent pas en PNG : on les **redessine** pour la scène, simplifiées à 3–5 blocs et dévoilées par étapes (fiche `01` §7). Seule exception : la figure qui est elle-même la preuve (graphique d'un article cité, document scanné), recadrée et sourcée.

## 6. La fin

- **Décision demandée** (pour un public décideur) : une diapo avant la fin, qui dit **qui** décide **quoi**, **quand**, et le **critère d'arrêt** (« bilan à 12 semaines : on arrête si les ruptures ne baissent pas de 10 % »).
- **Trajectoire** : par exemple `Preuve de concept → MVP → Industrialisation`, avec le point de décision suivant ; et ce qui reste à prouver, dit honnêtement.
- **Diapo de fin** : le message clé en une phrase, les noms, et un accès au sommaire des annexes. Pas un « Merci » seul : la dernière image reste à l'écran pendant toutes les questions, elle doit porter la thèse.

## 7. Hors du fil principal

- **Sommaire visuel** (touche `S`) : vignettes de toutes les diapos pour sauter directement à la bonne pendant les questions.
- **Sommaire des annexes** (`A0`) : une diapo cliquable en tête des annexes, qui renvoie vers chaque annexe.
- **Annexes numérotées** (`A1`, `A2`…) : détails techniques, sécurité, calculs, sources ; jamais dans le fil principal.
- **Plan B** : une annexe avec des captures de la démo, pour continuer si la démo en direct échoue.

## 8. Critères de recette

| Critère | Méthode |
| --- | --- |
| Une fiche par public, avec sa décision attendue et sa liste noire | Lecture |
| Chaque exigence des consignes a sa diapo ou la mention « hors périmètre » | Matrice §2.2 |
| La scène phare est storyboardée clic par clic | Lecture du storyboard |
| Chaque titre est une phrase qui affirme quelque chose | Relecture du fil |
| Cible ≤ 30 mots projetés par diapo principale hors chiffres et légendes ; au-delà de 45 (60 en annexe), la recette échoue | `deckAudit()` (fiche `03`) |
| Chaque ligne du fil a une composition, sans 3 compositions identiques d'affilée | Relecture du fil, puis `deckAudit()` |
| Chaque chiffre a sa source et son statut (observé, simulé, supposé, provisoire) | Relecture diapo par diapo |
| Les nombres d'un graphique, d'un titre et d'un simulateur viennent de la même source | Script de recette (scénarios de référence) |
| Temps de parole équilibré à ±20 % sur toute la séance | Script de recette (fiche `03`) |
| Chaque changement d'intervenant a sa phrase de transition | Relecture du script |
| Une annexe plan B existe si la présentation contient une démo en direct | Inspection |
