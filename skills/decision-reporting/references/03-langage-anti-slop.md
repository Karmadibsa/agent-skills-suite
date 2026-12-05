# 03 — Langage : clair, court, sans remplissage

Statut : référentiel Rapports pour décideurs · Skill : decision-reporting. Sources au §6.

## 1. Fondements

| Règle | Source | Niveau |
| --- | --- | --- |
| Le texte est clair quand le lecteur trouve ce dont il a besoin, le comprend et peut s'en servir | ISO 24495-1:2023 | [N1, norme volontaire] |
| Phrases courtes (moyenne de 15 à 20 mots), voix active, mots courants, le lecteur interpellé | Cutts 2020 ; Federal Plain Language Guidelines 2011 | [N3] |
| Les termes de spécialité gênent les non-spécialistes même quand ils sont définis ; mieux vaut les éviter | Bullock et al. 2019 | [N2] |
| Une liste noire par public, partagée avec la présentation | `presentation-html` fiche `00` §2.1 | [N5] |

## 2. Liste noire par public

La liste noire part de la fiche lecteur (fiche `00` §2). Un mot de la liste noire est soit **remplacé**, soit **défini en une ligne** à sa première apparition ; jamais laissé tel quel. Base à adapter :

| Public | Mots à éviter (exemples) | Écrire plutôt |
| --- | --- | --- |
| Direction générale, COMEX | API, refactoring, dette technique, backlog, sprint, stack, MVP, scalabilité, P0/P1, CVE | « lien entre deux logiciels », « réécriture sans changement visible », « travaux de remise en état reportés », « liste des tâches », « première version utilisable », « tenir la charge si le nombre de clients double », « risque critique / majeur » |
| Client non technique | Toutes les précédentes, plus : déploiement, environnement, ticket, régression, hotfix | « mise en service », « version de test », « demande », « fonction qui marchait et ne marche plus », « correction urgente » |
| Direction financière | « gain de productivité » sans chiffre, ROI sans période, « coûts maîtrisés » | Montant, période, statut : « 9 à 14 k€ par mois (simulé) » |
| Jury décideur (soutenance) | Le vocabulaire interne de l'équipe, les noms de code du projet, les sigles d'école | Le nom de la fonction pour l'utilisateur |
| Équipe technique | Le flou de gestion : « synergies », « leviers », « alignement » | Ce qui change concrètement, qui le fait |

Les sigles sont développés à la première occurrence, sauf ceux que le lecteur emploie lui-même tous les jours (« CA » pour une direction financière).

## 3. Phrases et verbes

- **Une idée par phrase**, 20 mots en moyenne, 30 au maximum. Couper aux « et », « qui », « ce qui permet de ».
- **Le sujet agit** : « L'équipe livre le module en mars » plutôt que « La livraison du module est prévue pour mars ». La voix passive cache souvent le responsable : une décision ou un risque a un nom.
- **Des verbes, pas des noms** : « décider », « réduire », « arrêter » plutôt que « prise de décision », « réduction », « mise en arrêt ».
- **Des faits, pas des adjectifs** : « réponse en 2 secondes au lieu de 9 (observé) » plutôt que « réponse beaucoup plus rapide ».
- **Le conditionnel pour ce qui est simulé ou supposé**, l'indicatif pour ce qui est observé. Le mode verbal porte le statut du chiffre (fiche `02`).

## 4. Le remplissage à chasser

Le « slop » d'un rapport est ce qui occupe de la place sans aider à décider. Supprimer ou réécrire :

| Famille | Exemples | Que faire |
| --- | --- | --- |
| Superlatifs creux | « solution innovante », « robuste », « de pointe », « incontournable », « clé en main », « levier stratégique » | Remplacer par le fait qui justifierait l'adjectif, ou supprimer |
| Préambules | « Il convient de noter que », « Dans un contexte en constante évolution », « Comme chacun sait », « Il est important de souligner » | Supprimer : la phrase commence par son message |
| Prudence vide | « Cela pourrait potentiellement avoir un impact », « dans une certaine mesure » | Écrire la probabilité (fiche `02` §3) et l'impact chiffré |
| Puces sans hiérarchie | Dix puces de même niveau mêlant causes, détails et conclusions | Réécrire en pyramide : titre-assertion, trois arguments, preuves (fiche `00` §3) |
| Conclusions molles | « Plusieurs pistes sont envisageables », « À suivre », « Une réflexion est à mener » | Une recommandation, la décision demandée, la prochaine étape avec un nom et une date |
| Triplets automatiques | « simple, rapide et efficace » ; trois adjectifs par réflexe | Un seul critère, prouvé |
| Formules de structure | « Dans cette section, nous allons voir », « En conclusion, nous pouvons dire que » | Supprimer ; le titre-assertion fait ce travail |
| Gras partout | Une phrase sur deux en gras | Gras réservé au bloc de décision et aux statuts |
| Emoji et pictogrammes décoratifs | ✅ 🚀 💡 devant les puces | Supprimer ; un statut s'écrit en mots |

## 5. Réécritures avant / après

| Avant | Après |
| --- | --- |
| « Dans un contexte de transformation digitale, il apparaît opportun d'envisager une refonte de notre stack afin de gagner en scalabilité. » | « Remplacer l'outil de commande avant juin 2027 : l'éditeur arrête sa maintenance et les pannes ont doublé en six mois (observé). » |
| « Le projet avance bien malgré quelques difficultés. » | « Trois chantiers sur cinq sont dans les délais ; le paiement a 3 semaines de retard (orange) et il faut valider un recrutement d'ici vendredi pour le rattraper. » |
| « Plusieurs options sont envisageables et méritent d'être étudiées plus avant. » | « Nous recommandons l'option B (38 à 46 k€). Elle ne devient plus chère que le statu quo que si le coût dépasse 55 k€. » |
| « L'audit a révélé 4 P0 et 11 P1 nécessitant une remédiation. » | « L'audit a trouvé 4 risques à corriger avant toute mise en ligne, dont une fuite possible des mots de passe clients, et 11 à corriger avant le prochain jalon. » |

## 6. Sources

- ISO 24495-1:2023. *Plain language — Part 1: Governing principles and guidelines*.
- Cutts, M. (2020). *Oxford Guide to Plain English* (5e éd.). Oxford University Press.
- Plain Language Action and Information Network (2011). *Federal Plain Language Guidelines*. plainlanguage.gov.
- Bullock, O. M., Colón Amill, D., Shulman, H. C. & Dixon, G. N. (2019). « Jargon as a barrier to effective science communication: Evidence from metacognition ». *Public Understanding of Science*, 28(7), 845–853.
- Liste noire et `DECK.forbidden` : `presentation-html/references/00-narration-structure.md` §2.1 et fiche `03`.
