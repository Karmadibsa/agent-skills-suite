# Index des lots

Généré par scripts/check_lots.py --index. Ne pas modifier à la main.

| Vague | Lot | Titre | Skill | Modèle | Parallèle | Dépend de |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 01 | Direction visuelle et jetons | `ux-art-direction` | fort |  |  |
| 2 | 02 | Navigation principale | `ux-forms-navigation` | petit | [P] | 01 |
| 2 | 03 | Hero de la page d'accueil | `ux-ui-design` | petit | [P] | 01 |
| 2 | 04 | Footer et pages légales | `legal-compliance` | fort | [P] | 01 |
| 3 | 05 | Tests locaux et commande verify | `qa-perf-observability` | petit |  | 02, 03, 04 |
| 4 | 06 | Prévisualisation Netlify | `release-deployment` | fort |  | 05 |
