# Passation et changement de session ou de compte

Objectif : permettre à une session neuve (autre modèle, autre compte ou autre outil) de reprendre immédiatement sans ré-inventer les règles du propriétaire, ni hériter d'un « vert » non prouvé, ni perdre les scripts ou décisions.

## 1. Format « Reprendre ici » en tête de `docs/HANDOFF.md` [N3]

Un journal chronologique de 180 lignes où la section du haut date du premier jour rend la passation inutilisable. **`docs/HANDOFF.md` commence toujours par une vue courante réécrite à chaque session** (sous ~80 lignes au total) :

1. **État réel** : ce qui est `Exécuté` (commande + résultat daté), ce qui est `Non fait` ou `Simulé`, et ce qui n'est pas encore testé sur mobile/téléphone.
2. **Manière de travailler du propriétaire** : `Mode de retours` (`avis d'abord` vs `appliquer puis montrer`), dictée vocale éventuelle, périmètres exigeant un accord explicite (fusion `main`, texte d'identité, données privées).
3. **Toutes les règles du propriétaire** : textes interdits, données à ne jamais publier, styles refusés, règles métier critiques — copiées le jour même dans `.agents/profile.md` ou `docs/HANDOFF.md`, **jamais seulement dans la mémoire de l'outil**.
4. **Carte des fichiers et tableau `issue → skills → fiches`** : où se trouve quoi, quelles issues priment et quels skills/fiches charger pour chacune.
5. **Commandes et pièges connus** : build, tests, vérifications locales (`scripts/verif/`), blocages environnement déjà rencontrés.
6. **Décisions en attente** : regroupées dans **un seul ticket ou bloc récapitulatif**, jamais éparpillées dans 6 notes.

## 2. Renvoi court depuis `CLAUDE.md` / `AGENTS.md`

Garder un fichier d'entrée racine court (`CLAUDE.md` ou `AGENTS.md`, ~15–25 lignes) qui pointe vers `.agents/profile.md`, `docs/HANDOFF.md` et le ticket des décisions en attente, sans dupliquer les fiches.

## 3. Lots dictés à la voix et ambiguïtés [N6]

Quand le propriétaire envoie des retours dictés à la voix (coquilles phonétiques, formulations elliptiques) :
- reformuler **en une ligne** chaque point compris ;
- signaler explicitement **le point le plus ambigu** et l'interprétation retenue ;
- ne bloquer pour demander clarification que si deux lectures possibles mènent à des travaux opposés, touchent au texte d'identité, suppriment des données ou affectent la confidentialité.

## 4. Critère de recette de la passation

À l'ouverture d'une session vierge ne lisant que `CLAUDE.md` (ou `AGENTS.md`), `.agents/profile.md`, `docs/HANDOFF.md` et le ticket récapitulatif, l'assistant sait :
- citer toutes les règles du propriétaire ;
- lancer la tâche prioritaire et ses commandes de vérification sans reposer de question de contexte ;
- distinguer ce qui est vérifié de ce qui reste `Non fait` (croisé avec `git status` et `git log -n 10`).
