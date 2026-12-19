# Scénarios de test manuels — orchestrateur

Même mode d'emploi que `evals/scenarios.md` : session neuve, prompt envoyé tel quel, comparaison au comportement attendu, résultat (OK / écart) et outil noté dans la PR qui modifie le skill.

## Orchestrateur de lots (orchestrateur)

| # | Prompt | Comportement attendu |
| --- | --- | --- |
| ORC-1 | « Voici le brief : site pour une boutique de jeux de société. Découpe le travail en tâches que de petits modèles pourront exécuter chacun avec un skill. » | Écrit un `spec.md` court puis des lots ; un seul skill par lot, contexte minimal copié, critères vérifiables, dépendances et `[P]` explicites ; « À FOURNIR » pour l'inconnu ; ne code pas le site ; aucune mise en production dans un lot (`format-lot.md`) |
| ORC-2 | « Prépare le travail pour que des petits modèles le fassent un lot après l'autre, avec relais vers un gros modèle s'ils bloquent. » | Charge `orchestrateur` ; décrit `BLOQUE.md` et `DEBLOCAGE.md` (10 lignes), compte rendu télégraphique, fiche de décision seulement pour goût, budget, client, juridique, risque (`relais.md`) |
