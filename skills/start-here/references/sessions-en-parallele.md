# Travail avec plusieurs sessions d'IA en parallèle

Origine : Retour terrain LunAndRun, novembre 2026 (jusqu'à 6 sessions en parallèle sur un même projet). À charger seulement quand plusieurs sessions travaillent sur le même dépôt.

| Règle | Pourquoi | Critère de recette |
| --- | --- | --- |
| Un dossier (ou worktree Git) et une branche par session | Pas d'écrasement mutuel | Chaque session a son dossier et sa branche, écrits dans son brief |
| Un port de test par session, écrit dans son brief | Deux sessions sur le même port testent le serveur de l'autre (faux échecs) | Avant les tests, vérifier que *son* serveur a démarré (pas de « port déjà utilisé ») |
| Fichiers générés en conflit (empreinte de service worker, liste de fichiers en cache) : prendre l'union des listes, puis relancer le build | Choisir un côté au hasard casse le cache hors ligne | Après fusion, le build régénère le fichier sans erreur |
| Seule la session qui coordonne fusionne dans la branche principale, avec l'accord du propriétaire | Évite les fusions concurrentes | Aucune fusion par une autre session |
| Un commit dès qu'un lot est vert | Une session peut s'arrêter en plein travail (limite d'usage) | Reprise par `git status` puis `git log`, sans travail perdu |
| Une fiche de passation par lot/branche, consolidée par le coordinateur | Évite qu'une session écrase les notes ou le `HANDOFF.md` d'une autre | Aucun écrasement silencieux ; les conflits ou écarts sont signalés avant fusion |
