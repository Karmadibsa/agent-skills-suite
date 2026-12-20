# Projet Open Claude — note de cadrage

P0 pressenti. Version d'origine : Google Drive, dossier ChatGPT, « Projet Open Claude ». Reprise ici le 2026-12-18.

## Objectif

Créer de meilleurs sites avec moins de travail répétitif. Six projets actifs, huit en attente. Gagner du temps sans rogner sur la qualité, l'accessibilité ou la fiabilité. Les économies de tokens et d'abonnements sont à mesurer ; les trois comptes Claude (environ 60 €/mois) restent acceptables s'ils font gagner du temps.

## Deux chantiers en parallèle

**Système de design.** Repartir d'Agent Skills Suite. Catalogue de variantes vraiment distinctes : 5 à 10 navigations, plusieurs heroes et footers. Pour chaque brique : construction, fonctionnement, rendu mobile, accessibilité clavier, quand la choisir, comment reprendre son code. Standardiser la méthode, pas le rendu.

**Socle commun.** Centraliser ce qui se répète : construction des pages, nommage, traitement des issues, recherche de documentation officielle (Context7), accessibilité, mentions légales et confidentialité. Paramètres publics du site définis dès le cahier des charges, séparés des secrets. Détection automatique des champs absents, incohérents ou fictifs ; un contrôle automatique ne valide pas la conformité juridique. Tests en local d'abord, CI ciblée, Lighthouse et EcoIndex, parcours Netlify : build, prévisualisation, validation, mise en ligne.

## Orchestration : un agent, une tâche

Le brief devient un cahier des charges, puis des lots avec critères de réussite. Lots indépendants en parallèle, dépendances respectées. Un petit modèle bloqué transmet un résumé ciblé à un modèle plus fort, puis reprend. Axel n'intervient que pour un arbitrage, un risque, une validation ou un blocage persistant.

## Ajouts du 2026-12-18 (conversation avec Claude Code)

- Context7 confirmé comme l'outil de documentation recommandé par le prof.
- Bibliothèque de composants inspirée de shadcn, avec un système rapide de tri « match ou non », appliqué aussi aux composants existants de la suite.
- Pipeline aussi en local, pas seulement sur GitHub.
- Répartition souhaitée : Claude réfléchit et prépare (cahier des charges, découpage Spec Kit), OpenCode exécute les lots en local comme « petite main ».
- Plan B accepté : sans OpenCode, on garde Claude. Le vrai sujet reste l'amélioration du workflow global.
- Tout a vocation à rejoindre Agent Skills Suite (composants, direction artistique, connaissances), à condition d'optimiser ce qui est chargé dans le contexte.

## Décisions

| Date | Décision | Détail |
| --- | --- | --- |
| 2026-12-18 | Spec Kit pour le découpage, à intégrer à la suite | `tasks.md` en phases (mise en place, fondations, une phase par fonctionnalité, finitions) ; `[P]` = parallélisable ; `[US1]`… = fonctionnalité |
| 2026-12-18 | **Une issue GitHub par lot**, pas par tâche | Les tâches du lot sont une liste cochable dans l'issue. `/speckit.taskstoissues` crée une issue par tâche : à adapter ou à remplacer par un script maison (commande trouvée seulement dans des copies non officielles, à confirmer dans le dépôt officiel) |
| 2026-12-18 | Tri des composants en trois choix : Oui / Mitigé (à adapter) / Non | Page `tri/`, décisions enregistrées dans `tri/decisions.json` |

## Sources à étudier

- [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) (MIT, environ 125 000 étoiles, mis à jour en décembre 2026). 26 skills d'ingénierie et 10 commandes, du cadrage à la mise en ligne (`/spec`, `/plan`, `/build`, `/test`, `/review`, `/ship`…). Complémentaire de la suite, qui est plus forte en design, UX et juridique. À regarder en priorité : `planning-and-task-breakdown`, `spec-driven-development`, `source-driven-development` (s'appuyer sur la doc officielle, proche de Context7), `context-engineering`, `ci-cd-and-automation`, et le dossier `.opencode` (support d'OpenCode).
