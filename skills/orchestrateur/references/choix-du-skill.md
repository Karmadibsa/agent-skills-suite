# Choix du skill d'un lot

Ordre de décision, du plus sûr au moins sûr.

1. **Table ci-dessous.** Type de livrable vers skill.
2. **Index de la suite** (`start-here/references/index-fiches.md`, ou `chercher.py` s'il est installé) si la table ne tranche pas.
3. **Deux skills se disputent** : couper le lot en deux, un skill chacun.
4. **Aucun ne convient** : `skill: AUCUN`. Le lot remonte au modèle fort. Un petit modèle n'improvise jamais.

| Livrable du lot | Skill |
| --- | --- |
| Identité visuelle, charte, palette, typographie | `ux-art-direction` |
| Écran, page, section, hero, implémentation d'interface | `ux-ui-design` |
| Formulaire, modale, erreurs, navigation, listes | `ux-forms-navigation` |
| Choix et assemblage de composants | `ux-component-library` |
| Animations et transitions | `ux-motion-design` |
| Dashboard, graphiques, back-office | `ux-dataviz-admin` |
| Avis critique indépendant sur le design | `design-excellence-review` |
| Audit d'accessibilité et fondamentaux UX | `ux-fundamentals-audit` |
| Mentions légales, confidentialité, cookies, CGV | `legal-compliance` |
| Tests, performance, observabilité | `qa-perf-observability` |
| Qualité du code, sécurité applicative | `clean-code-security` |
| Données, schéma, API | `api-data-architecture` |
| SEO technique et référencement | `seo-geo` |
| Version, build, déploiement, prévisualisation | `release-deployment` |
| Documentation, aide intégrée, reprise humaine | `product-spec-docs` |
| Cadrage, validation d'idée, analyse de l'existant | `project-discovery-validation` |
| Audit complet d'un dépôt | `full-project-audit` |
| Incident, support, restauration | `maintenance-incident` |
| Licences et gouvernance open source | `oss-governance` |
| Présentation ou soutenance | `presentation-html` |
| Données fictives pour démo ou test | `synthetic-data` |
| Rapport ou mémo pour décideur | `decision-reporting` |
| Refonte globale marque + interface, de zéro | `brand-ui-redesign` |
| Module de signalement « Bug ou idée ? » | `ux-feedback-module` |
| Mémoire, rapport de recherche, livrable académique noté | `academic-writing` |
| Audit UX d'une app par une IA externe sans accès, à partir d'un texte | `blind-journey-audit` |
| Doute général, reprise d'un dépôt | `start-here` |

La table reprend les descriptions des skills ; en cas de divergence, la description du skill fait foi. `check_lots.py` refuse un `skill` qui n'existe pas dans `skills/`.
