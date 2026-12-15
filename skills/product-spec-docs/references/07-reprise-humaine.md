# Passer la main sans historique de conversation

## Dossier minimal · CC-H01

Donner un point d’entrée humain. Relier une première modification à la règle métier, au module, au contrat, au test, aux impacts et au chemin de retour. Ajouter les contacts par rôle, décisions et risques connus. Pour chaque dépendance, préciser responsabilités, configuration sans secret, délai, effet d’une panne, reprise et preuve.

Suivre la règle dans le code. Préférer un nom métier à un commentaire qui traduit une abréviation. Documenter l’invariant, la raison d’une exception ou une contrainte de concurrence. Exemple utile, « On conserve l’identifiant au second essai pour éviter une seconde écriture ». Exemple inutile, « Incrémente le compteur ». Documenter les entrées, sorties, exceptions et effets des interfaces publiques. Examiner les cas limites et tests avec les [critères de revue Google](https://google.github.io/eng-practices/review/reviewer/looking-for.html). Le nombre de lignes seul ne mesure pas l’effort.

## Choisir les vues · DIAG-01

Avant de dessiner, enregistrer pour chaque vue une question, le lecteur, le risque, la source observée, la version, le responsable, le déclencheur de mise à jour et l’état. Distinguer réel, cible et inconnu. Nom stable, par exemple `DIAG-SEQ-GLPI-001`. Adapter la couverture à partir de [C4](https://c4model.com/diagrams) et [arc42](https://arc42.org/overview/).

| Question | Vue utile et condition | Comparer avec |
| --- | --- | --- |
| Qui utilise quoi ? | Contexte C4 puis conteneurs applicatifs pour le métier. Pour un petit outil, un texte précis peut suffire. | Interfaces et dépendances. |
| Où intervient la règle ? | Composants ou modèle métier si le découpage est complexe. | Modules, invariants et tests. |
| Où la requête échoue-t-elle ? | Séquence nominale et erreur pour une intégration. Diagnostic et restauration pour une panne critique. | Journal expurgé, codes et procédure. |
| Qui décide et dans quel état ? | Parcours, table de décision, états et transitions interdites. BPMN si le processus multi-acteurs le justifie. | Permissions, tests et règles. |
| D’où vient la donnée ? | Flux orientés et frontières pour échange sensible. Entités, relations et cardinalités si stockage structuré. | Dictionnaire, migrations, rétention. |
| Où tourne le produit ? | Déploiement d’une application exploitée, sauvegardes, dépendances et points de panne. | Configuration réelle et procédure de retour. |

Une question par vue, vocabulaire commun, flèches légendées et niveau d’abstraction cohérent. Conserver source éditable et rendu transportable. Choisir selon les outils disponibles, par exemple Mermaid, PlantUML, Structurizr ou un SVG lisible. Vérifier syntaxe, impression, zoom, lisibilité sans couleur et résumé textuel. Réviser modèle et article avec le changement. Une compilation réussie ne valide pas le sens des flèches.

## Recette à froid · HUMAN-01

Avant l’essai, fixer avec le projet les seuils de temps, d’erreurs et d’effort acceptables **par tâche**. Inviter une personne compétente dans la technologie et nouvelle sur ce projet. Fournir seulement le dépôt, les guides et les accès ordinaires, sans conversation, créateur, assistant ni copilote. Utiliser un environnement isolé et des données fictives.

1. Identifier la finalité et les limites, installer et démarrer depuis un état propre.
2. Trouver un guide depuis l’écran, localiser la règle via la carte et vérifier une réponse du contrat.
3. Déclencher une panne fictive. Trouver la procédure par code, corréler sa trace, confirmer la remise en service.
4. Modifier une règle, lancer le test pertinent, préparer la livraison, démontrer retour et restauration dans le périmètre autorisé.
5. Refaire une tâche et un diagnostic hors ligne. Importer les guides dans un autre outil et chercher dans le PDF.

Relever par tâche résultat attendu et réel, durée, hésitations, recherches, impasses, aide reçue, effort perçu, action corrective et nouvel essai. Une tâche non applicable demande une justification. En l’absence de participant, conclure **non testé par un humain**, même si toute l’automatisation réussit.
