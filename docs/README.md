# Index de la documentation

État au 21 décembre 2026. Pour reprendre le projet, lire d'abord [HANDOFF.md](HANDOFF.md). Le mode d'emploi de la suite est dans le [README du dépôt](../README.md).

- **À jour et utile** : on peut s'y fier ou travailler avec.
- **Historique** : document daté, gardé comme trace. Ses chiffres et ses branches sont ceux de sa date.
- **Dépassé** : ne plus suivre ; le remplaçant est indiqué.

## À jour et utile

| Document | Contenu |
| --- | --- |
| [HANDOFF.md](HANDOFF.md) | État vérifié, priorités, décisions en attente |
| [plans/2026-12-cahier-des-charges-260.md](plans/2026-12-cahier-des-charges-260.md) | Consolidation du cahier des charges (#260) |
| [socle-commun.md](socle-commun.md) | Paramètres d'un site, documents légaux, contrôles et déploiement |
| [ecosysteme-outils-externes.md](ecosysteme-outils-externes.md) | Outils et dépôts externes repérés |
| [connaissances/](connaissances/README.md) | Six cahiers de principes sourcés |
| [catalogue-graphiques/](catalogue-graphiques/LISEZ-MOI.md) | Quel graphique pour quelle question (`graphiques.jsonl`) |
| [audit/prompt-audit-complet.md](audit/prompt-audit-complet.md) | Prompt prêt à coller pour auditer un autre projet |

### Atelier « Open Claude » : propositions et matériel de travail

À jour comme réflexion. Une « proposition » ou un « plan » n'est pas une décision appliquée.

| Document | Contenu |
| --- | --- |
| [00-note-de-cadrage.md](atelier-open-claude/00-note-de-cadrage.md) | Objectif et décisions datées |
| [01-vision-cible.md](atelier-open-claude/01-vision-cible.md) | Parcours visé (réflexion, rien d'installé) |
| [02-tri-des-composants.md](atelier-open-claude/02-tri-des-composants.md) | Outil de tri des composants (`tri/`) |
| [03-reprise-addy-osmani.md](atelier-open-claude/03-reprise-addy-osmani.md) | Comparaison avec `addyosmani/agent-skills` |
| [04-comment-ca-marche.md](atelier-open-claude/04-comment-ca-marche.md) | Les quatre pièces du dispositif |
| [05-portes-et-checklists.md](atelier-open-claude/05-portes-et-checklists.md) | Portes à franchir ; listes dans `checklists/` |
| [06-reprise-projet.md](atelier-open-claude/06-reprise-projet.md) | Reprendre un projet existant |
| [07-verificateurs.md](atelier-open-claude/07-verificateurs.md) | Un vérificateur par porte |
| [08-regles-de-communication.md](atelier-open-claude/08-regles-de-communication.md) | Style des échanges entre agents |
| [09-passe-whatwecandobest.md](atelier-open-claude/09-passe-whatwecandobest.md) | Passe critique, [prompt complet](atelier-open-claude/prompts/whatwecandobest.md) |
| [10-plan-pilote-opencode.md](atelier-open-claude/10-plan-pilote-opencode.md) | Plan de pilote, à valider |
| [briques/session-code-unique.md](atelier-open-claude/briques/session-code-unique.md) | Fiche de référence, voir aussi `briques/` à la racine |
| [socle/](atelier-open-claude/socle/README.md) | Éléments de base (version 1, pas intégrée à la suite) |
| [tri/sources/](atelier-open-claude/tri/sources/LISEZ-MOI.md) | Sources non versionnées de l'outil de tri |

## Historique

| Document | Ce qu'il trace |
| --- | --- |
| [audit/2026-12-02-rapport.md](audit/2026-12-02-rapport.md) | Audit 360° à 18 skills |
| [audit/2026-12-12-fondamentaux-interfaces.md](audit/2026-12-12-fondamentaux-interfaces.md) | Audit des skills d'interface |
| [audit/2026-12-14-audit-14-repos-motion-ui.md](audit/2026-12-14-audit-14-repos-motion-ui.md) | Étude de 14 dépôts (motion, UI) |
| [audit/2026-12-14-audit-chatgpt.md](audit/2026-12-14-audit-chatgpt.md) | Dossier d'audit d'une branche |
| [audit/2026-12-15-audit-consolidation-26-skills.md](audit/2026-12-15-audit-consolidation-26-skills.md) | Consolidation à 26 skills |
| [audit/2026-12-15-revue-seo-geo.md](audit/2026-12-15-revue-seo-geo.md) | Revue de `seo-geo` |
| [audit/2026-12-15-securite-skills-snyk.md](audit/2026-12-15-securite-skills-snyk.md) | Triage d'alertes de sécurité (#240) ; recontrôle externe noté « non fait » |
| `audit/*.json` | Données de l'audit des parcours du catalogue |
| [atelier-open-claude/inventaire-repetitions.md](atelier-open-claude/inventaire-repetitions.md) | Inventaire des répétitions entre projets |
| [plans/2026-12-creation-ui-niveau-impeccable.md](plans/2026-12-creation-ui-niveau-impeccable.md) | Plan UI : lots 1 à 6 faits, banc de comparaison en attente au 7 décembre |
| [retours-skills/](retours-skills/) | Retours d'expérience qui ont fait évoluer les skills |
| [roadmap-consolidation.md](roadmap-consolidation.md) | Arbitrages sur les skills et les issues au 15 décembre |
| [refonte-vitrine.md](refonte-vitrine.md) | Refonte du site de novembre |
| [synchronisation-drive.md](synchronisation-drive.md) | Import depuis Drive du 26 novembre |

## Dépassé

| Document | Remplacé par |
| --- | --- |
| [00-guide-deploiement-netlify.md](00-guide-deploiement-netlify.md) | `netlify.toml` et [socle-commun.md](socle-commun.md) § 5 |
| [13-architecture-agent-skills.md](13-architecture-agent-skills.md) | [README du dépôt](../README.md) et dossier `skills/` |
| [synthese-globale.md](synthese-globale.md) | [README du dépôt](../README.md) |
| [ux-ui/11-formulaires-modales-espace-variante.md](ux-ui/11-formulaires-modales-espace-variante.md) | [Fiche 11 de ux-forms-navigation](../skills/ux-forms-navigation/references/11-formulaires-modales-espace.md) |
| [identite-visuelle.md](identite-visuelle.md) | Aucune charte validée ([HANDOFF](HANDOFF.md) § 3) |
| [catalogue-sites-web/](catalogue-sites-web/LISEZ-MOI.md) | Les 21 composants sont dans `website/composants/` |
| [audit/prompts-audit-externe.md](audit/prompts-audit-externe.md) | [prompt-audit-complet.md](audit/prompt-audit-complet.md) |
| [audit/prompt-veille-skills.md](audit/prompt-veille-skills.md) et [sa correction](audit/prompt-veille-skills-correction.md) | À réécrire avant une nouvelle veille (suite à 16 skills) |

## Direction artistique : rien n'est validé

Le dossier `da/` ([DESIGN.md](da/DESIGN.md), [diagnostic](da/diagnostic-refonte.md), maquettes, logos, planches, jetons) est un **travail non validé par le propriétaire**. Ne pas le présenter comme la charte du projet.
