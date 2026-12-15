# Écrire pour la personne qui reprend le travail

## Avant la première page · DOC-01 et DOC-02

Commencer par une question réelle. « Pourquoi ma synchronisation est-elle bloquée ? » donne une entrée exploitable. « Divers » oblige à ouvrir toutes les pages. Relever le rôle, la version, les droits et ce que la personne cherche à obtenir. Suivre une action dans le produit, sa règle dans le code, puis son test. Donner un chemin depuis le problème jusqu’à la solution. Distinguer une source observée, une proposition et un comportement exécuté.

- Petit outil. Dans le README ou un guide lié, donner périmètre, prérequis, démarrage vérifié, premier résultat, architecture courte, contrats présents, tests, dépannage, support et licence. Réutiliser l’existant.
- Application métier. Prévoir un point « Aide » dans le produit et un accès de secours. Cartographier par rôle les tâches, droits, données, API, exploitation, sécurité, sauvegardes, migrations et incidents. Documenter toute omission pertinente. Lier chaque écran et erreur à sa page avec le bon niveau d’accès.
- Une source ouverte et versionnée par information. Générer index et exports depuis cette source. Une note de session peut signaler une dette. Seul le guide pérenne doit suffire pour agir.

## Charte réutilisable · DOC-STD-01

Décider l’arborescence et le lexique avant la rédaction. Classer par tâche et module. Préférer un identifiant stable, une URL partageable et un seul titre principal. Garder les anciennes ancres ou prévoir une redirection. Distinguer identifiant machine et nom affiché. Valider chaque alias métier, par exemple « importer » et « synchroniser » peuvent avoir des effets différents.

1. Lecture rapide. Titre orienté tâche, résultat et limite essentielle. Sur une page longue, ajouter un résumé de deux à cinq lignes. Avertissement bloquant visible avant le geste.
2. Exécution. Prérequis et droits, étapes numérotées, signe de réussite, échec et action suivante. Exemple sans données personnelles. Le chemin doit fonctionner au clavier.
3. Approfondissement. Raisonnement, limites, références, source, versions, cas limites et diagnostic lié. Structurer en H2 et H3, sommaire sur les longues pages, fil d’Ariane et texte alternatif pour les illustrations.

Adapter ces modèles au lecteur suivant les [quatre intentions de Diátaxis](https://diataxis.fr/start-here/) et le [guide de rédaction Google](https://developers.google.com/style). Les identifiants et profils ci-dessous sont des conventions de projet.

| Besoin | Gabarit et exemple de titre |
| --- | --- |
| Apprendre | « Premier flux avec le jeu d’essai ». But, bac à sable, étapes, résultat observable, nettoyage. |
| Agir | « Ajouter un flux ». Droits, action, contrôle, reprise après erreur. |
| Consulter | « Lire les flux ». Contrat, champs, unités, cas valide et contre-exemple, codes et limites. |
| Comprendre | « Pourquoi séparer import et validation ? ». Contexte, alternatives, compromis et conséquences. |
| Dépanner | Symptôme et code, impact, triage, action sûre, contrôle, annulation et escalade. |
| Décider ou livrer | ADR daté avec décision et statut. Historique par version avec rupture, migration et retour possible. |

## Manifeste et couverture · DOC-QA-01

Utiliser le modèle exécutable de `assets/reprise/corpus.json`. Un enregistrement porte identifiant, titre, module, langue, version, rôles, mots-clés, résumé, étapes, source, statut, responsable et dernière vérification réelle. Laisser les deux derniers champs inconnus si nécessaire. Une page rédigée conserve son statut à vérifier jusqu’à examen. Les preuves peuvent avoir une diffusion plus restreinte que la page.

Partir séparément de l’inventaire réel des commandes, routes, tâches, écrans, erreurs et règles. Pour chaque objet, relever **ID, public, article, test, preuve datée, état, écart, remède**. Comparer les ensembles dans les deux sens. Sans inventaire indépendant, couverture inconnue. Distinguer vérifié, partiel, non vérifié, non applicable motivé. Montrer les absents, doublons, liens cassés, exclusions et pages périmées. Un contrat généré depuis les mêmes articles ne prouve rien sur le service.

À chaque changement, joindre au correctif l’article et les vues touchés ou expliquer l’absence d’impact. Contrôler les chemins, ancres, métadonnées, exemples isolés, refus et exports. Signaler le propriétaire et l’événement de révision. La preuve humaine relève de HUMAN-01, fiche 07. En audit seul, rendre les écarts par gravité et les actions proposées sans écrire de fichiers.
