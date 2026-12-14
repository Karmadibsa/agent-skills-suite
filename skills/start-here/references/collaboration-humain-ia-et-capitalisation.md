---
title: Collaboration humain-IA, coordination, pédagogie et capitalisation
issues: "#146, #169, #171, #172, #173, #176"
---

# Collaboration humain-IA, coordination, pédagogie et capitalisation

Cadre transverse pour piloter autonomie des agents, répartition multi-lots, transfert pédagogique et capitalisation des connaissances (`#146`, `#169`, `#171`, `#172`, `#173`, `#176`).

## 1. Autonomie contrôlée & coordination (`[COOP-01..03]`)

- **[COOP-01] Paliers d'autonomie explicites (`#146`, `#171`)** [N3]/[N4] : calibrer le droit d'action selon le risque :
  1. *Lecture & diagnostic* : libre sur le dépôt local ;
  2. *Proposition / édition réversible* : brouillons, branches dédiées, tests locaux ;
  3. *Action externe ou irréversible* (`push`, fusion `main`, suppression, envoi tiers, dépense) : **blocage obligatoire jusqu'à accord humain explicite**.
- **[COOP-02] Points d'arrêt & contrôle humain calibré (`#171`)** [N3] : synthétiser hypothèses, compromis et risques avant un changement structurant plutôt que dérouler 20 modifications silencieuses ; ne jamais valider un résultat sur simple confiance auto-déclarée.
- **[COOP-03] Séparation des périmètres multi-agents (`#172`)** [N4] : lorsqu'une tâche est découpée entre plusieurs sessions/agents, attribuer à chacun fichiers propres, critère de fin mesurable et ordre d'intégration (complète `sessions-en-parallele.md`).

## 2. Pédagogie, recherche ciblée & capitalisation (`[CAP-01..02]`)

- **[CAP-01] Pédagogie concise & récupération ciblée (`#169`, `#176`)** [N3]/[N4] : adapter l'explication au niveau du lecteur (résumé exécutif + détail à la demande, exemples concrets) et charger uniquement les fiches strictement nécessaires via `index-fiches.md` pour préserver le contexte et l'attention.
- **[CAP-02] Capitalisation fermant la boucle (`#173`)** [N4] : chaque incident critique ou correction répétée doit aboutir à une règle vérifiable (ou suppression d'une règle devenue nuisible) **et** à un scénario/contrôle automatisé dans `evals/` ou `scripts/`, jamais à une note perdue en fin de discussion.

## Contre-exemples & recette

- **À rejeter** : agent qui pousse ou nettoie des fichiers hors périmètre sans accord ; deux sous-agents qui modifient le même fichier sans coordinateur ; chargement de 10 fiches non pertinentes ; règle ajoutée sans test ni critère vérifiable.
- **Recette** : vérifier pour tout workflow agent les points d'arrêt avant acte irréversible, la citation exacte des fiches réellement lues et l'existence d'un scénario d'éval associé à chaque nouvelle règle structurante.
