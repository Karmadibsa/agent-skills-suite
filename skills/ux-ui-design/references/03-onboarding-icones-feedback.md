# 03 — Premiers pas, états vides, erreurs et retours

Liste complète des états à prévoir : fiche 26. Icônes : fiche 13. Attente mesurée : fiche 20.

## 1. Premiers pas

Le but n'est pas de présenter l'outil, mais d'obtenir **un premier résultat utile**.

1. Écrire ce résultat en une phrase : « La première note est enregistrée ».
2. Retirer tout ce qui le précède sans l'aider.
3. Demander un compte seulement quand il sert : garder, partager, retrouver ailleurs.
4. Partir d'un exemple réel et supprimable, ou d'un choix simple.
5. Donner l'aide au moment de l'action, puis la faire disparaître.
6. Laisser passer, revenir et modifier plus tard.

Éviter les écrans de bienvenue à faire défiler et les bulles qui recouvrent l'interface. Exception : un risque à comprendre avant d'agir.

### Assistant de configuration (*setup wizard*)

Le formulaire par étapes de la première ouverture. Technique : divulgation par étapes (*staged disclosure*), où chacun passe par chaque étape. La divulgation progressive (*progressive disclosure*) garde au contraire les options rares à la demande [N3].

| Phase | En anglais | Réflexe |
| --- | --- | --- |
| Accueil | *welcome screen* | Ce que l'on obtient, combien de questions |
| Question de profil | *segmentation question* | Seulement si la réponse change la suite |
| Étape conditionnelle | *branching* | Montrée à ceux qu'elle concerne |
| Réglage déjà rempli | *smart default* | Valeur courante, modifiable en un geste |
| Indicateur d'étapes | *stepper* | Nom de l'étape et nombre total |
| Récapitulatif | *review step* | « Modifier » par ligne, puis retour ici |
| Remettre à plus tard | *save and resume* | Réponses gardées, outil utilisable |
| Premier résultat | *activation* | Finir sur quelque chose d'utile |

Une question par écran. Ne pas l'employer pour une saisie répétée chaque jour, ni si des réglages courants suffisent pour commencer. Sources : [NN/g, Wizards](https://www.nngroup.com/articles/wizards/), [GOV.UK, Question pages](https://design-system.service.gov.uk/patterns/question-pages/).

## 2. État vide

| Cause | Dire | Proposer |
| --- | --- | --- |
| Rien encore | À quoi sert cet endroit | Créer, importer ou voir un exemple |
| Rien ne correspond | Ce qui a été cherché | Élargir, effacer un filtre |
| Tout est fait | Que c'est terminé | Rien, ou la prochaine échéance |
| Pas le droit | Ce qui manque | À qui demander |
| Échec | Que ce n'est pas vide, mais indisponible | Réessayer |

**Ne jamais présenter une panne comme une liste vide.** Une illustration n'est pas obligatoire.

## 3. Erreurs

| Type | Réponse |
| --- | --- |
| Geste raté | Annuler, écarter les actions opposées |
| Mauvaise compréhension | Mots plus clairs, aperçu du résultat avant d'agir |
| Saisie refusée | Près du champ : quoi corriger, avec un exemple |
| Condition manquante | Dire laquelle, et y mener |
| Droit insuffisant | Dire ce qui est refusé, sans dévoiler de donnée |
| Panne ou réseau | Dire si l'action a eu lieu, garder la saisie, réessayer sans doublon |

Ne pas accuser, ne pas plaisanter sur une perte. Ne pas promettre « vos données sont enregistrées » sans l'avoir vérifié.

## 4. Confirmer ou annuler

| Action | Solution |
| --- | --- |
| Réversible et courante | Faire, dire, permettre d'annuler |
| Réversible mais large, comme 200 éléments | Montrer le nombre, faire, permettre d'annuler |
| Définitive ou coûteuse | Confirmer en nommant l'objet et la conséquence |
| Touchant d'autres personnes | Aperçu, destinataires, confirmation |

L'annulation doit marcher **réellement**, y compris après un changement d'écran. Sinon, confirmer avant.

## 5. Messages de résultat

- Le résultat visible sur place vaut mieux qu'un message : la ligne apparaît, l'état change.
- Message bref en plus si le résultat n'est pas visible ou s'il y a une annulation.
- Près du geste ou du regard, sans cacher un bouton ni un champ.
- **Une erreur reste** jusqu'à sa résolution ou sa fermeture. Les autres laissent le temps de lire, avec pause au survol et au focus. Une action importante, comme annuler, existe aussi ailleurs.
- `role="status"` pour une information, `role="alert"` pour une urgence. Le focus ne bouge pas.
- Type reconnaissable par le mot ou l'icône, pas par la seule couleur. Contraste mesuré.

## 6. Attente

- Réponse immédiate au geste. Ne pas faire clignoter un indicateur pour une réponse très courte.
- Bouton en cours : garder sa largeur et son sens, « Envoi… ». Bloquer le double envoi.
- Contenu dont la forme est connue : squelette aux bonnes dimensions. Sinon, une phrase.
- Longue opération : étape réelle, possibilité d'annuler ou de continuer ailleurs, message à la fin.
- **Pas de faux pourcentage.** Inconnu : dire ce qui est en cours.

## 7. Objets illustrés à manipuler

Un objet dessiné que l'on déplace ou retourne montre son nom au survol, au focus et au toucher. Une étiquette partagée suffit, gardée dans l'écran. L'action a une version simple au clavier.

## 8. Contrôle

1. Compte neuf : combien d'étapes avant le premier résultat ? Lesquelles retirer ?
2. Provoquer chaque ligne des tableaux 2 et 3, ou écrire « Non fait ».
3. Couper le réseau pendant un envoi, puis réessayer : un seul résultat.
4. Annuler après avoir changé d'écran.
5. Messages à 375 px, au clavier et avec un lecteur d'écran.
