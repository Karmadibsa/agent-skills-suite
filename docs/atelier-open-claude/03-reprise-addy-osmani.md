# Ce qu'on reprend d'addyosmani/agent-skills

Source : [github.com/addyosmani/agent-skills](https://github.com/addyosmani/agent-skills), licence MIT (on peut reprendre en gardant la mention de copyright pour les passages copiés tels quels). Relevé du 2026-12-18 : 26 skills, 10 commandes, 5 agents, des hooks et 8 fiches de référence.

## Comparaison skill par skill

Légende : **Couvert** = la suite fait déjà aussi bien ; **Partiel** = la suite en parle, Addy va plus loin ; **Manquant** = rien d'équivalent dans la suite.

| Skill d'Addy | Équivalent dans la suite | État | À reprendre |
| --- | --- | --- | --- |
| planning-and-task-breakdown | — | **Manquant** | Oui, priorité : découpage en tâches et lots parallèles (avec Spec Kit) |
| incremental-implementation | — | **Manquant** | Oui, priorité : avancer par tranches fines, vérifiées une par une (« un agent, une tâche ») |
| source-driven-development | — | **Manquant** | Oui, priorité : vérifier dans la doc officielle avant de coder. À brancher sur Context7 |
| context-engineering | — | **Manquant** | Oui, priorité : donner à chaque agent juste le contexte utile (clé pour les petits modèles) |
| debugging-and-error-recovery | maintenance-incident | Partiel | Oui : méthode de débogage, et base du fichier `BLOQUE.md` quand un agent est coincé |
| constraint-driven-development | profil `.agents/profile.md` | Partiel | Oui : écrire une fois le niveau de qualité exigé (seuils Lighthouse, accessibilité…) |
| spec-driven-development | product-spec-docs | Partiel | À fusionner avec Spec Kit |
| test-driven-development | qa-perf-observability | Partiel | Oui : écrire le test avant le code |
| ci-cd-and-automation | release-deployment | Partiel | Oui, pour le workflow réutilisable |
| code-review-and-quality | clean-code-security | Partiel | Oui : relecture sur plusieurs axes avant fusion |
| code-simplification | clean-code-security | Partiel | Secondaire |
| git-workflow-and-versioning | clean-code-security | Partiel | Oui : nomenclature des branches et des commits |
| interview-me, idea-refine | project-discovery-validation, start-here | Partiel | Oui : une question à la fois pour transformer un brief en cahier des charges |
| browser-testing-with-devtools | qa-perf-observability | Partiel | Oui : vérifier dans un vrai navigateur |
| shipping-and-launch | release-deployment | Couvert | Sa liste de contrôle avant mise en ligne |
| doubt-driven-development | design-excellence-review | Partiel | Secondaire |
| deprecation-and-migration | api-data-architecture | Partiel | Non |
| accessibility-engineering | ux-ui-design, ux-fundamentals-audit | Couvert | Non (la suite est plus complète) |
| frontend-ui-engineering | ux-ui-design | Couvert | Non (la suite est plus forte en design) |
| api-and-interface-design | api-data-architecture | Couvert | Non |
| security-and-hardening | clean-code-security | Couvert | Non |
| performance-optimization | qa-perf-observability | Couvert | Non |
| observability-and-instrumentation | qa-perf-observability | Couvert | Non |
| documentation-and-adrs | product-spec-docs | Couvert | Non |
| using-agent-skills | start-here | Couvert | Non |

## Au-delà des skills

| Élément | Intérêt pour nous |
| --- | --- |
| `references/orchestration-patterns.md` | Quand paralléliser, quand ne pas le faire. Point important : Addy déconseille un orchestrateur IA entièrement automatique (il perd des nuances, saute les contrôles humains et double le coût). Il recommande des étapes enchaînées avec un contrôle humain entre elles. C'est notre schéma : Claude prépare, OpenCode exécute un lot, tu valides. |
| `hooks/sdd-cache` | Met en cache la documentation déjà consultée : l'agent ne la recharge pas si elle n'a pas changé. Économie de tokens directe. |
| `references/definition-of-done.md` | La liste « une tâche est finie quand… ». À mettre dans chaque lot. |
| `agents/` (relecteur, testeur, auditeurs accessibilité, sécurité, performance) | Modèles de sous-agents spécialisés, réutilisables dans OpenCode. |
| `commands/` (`/spec`, `/plan`, `/build`, `/test`, `/review`, `/ship`) | Commandes courtes qui enchaînent le cycle. À reprendre en français. |
| `.opencode/` | La preuve que ce format de skills fonctionne aussi dans OpenCode. |

## Ce que la suite a et qu'Addy n'a pas

Design et direction artistique, catalogue de composants, motion design, juridique (mentions légales, RGPD, CGV), SEO, présentations, rédaction académique, documents pour décideurs, données fictives. C'est ta vraie différence : on garde.
