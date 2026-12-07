# Consolidation de la suite et méthode d'intégration des fondements

Document de décision lié aux issues `#121` (consolidation des skills) et `#97` (gouvernance des connaissances).

## 1. Arbitrage sur le nombre de skills (`#121`)

Principe retenu : **un skill = une mission autonome distincte** avec déclencheur propre, entrées/sorties et critères de recette. Une discipline scientifique, un domaine métier ou un référentiel d'entreprise est une **fiche `references/`** chargée à la demande, jamais un skill dédié.

| Candidat étudié (#121) | Décision | Raison |
| --- | --- | --- |
| `design-excellence-review` (#80) | **Créé (23e skill)** | Mission autonome claire (revue positive en lecture seule des principes maison + rendu), distincte de la création (`ux-ui-design`) et de l'audit sécurité/backend (`full-project-audit`) |
| `ux-research-validation` (#77/#111) | **Enrichir existant d'abord** | Couvrir protocole utilisateur / tests dans `project-discovery-validation` ; scinder plus tard seulement si besoin autonome prouvé |
| `project-memory-context` (#53/#54) | **Intégré dans l'existant** | Porté par `product-spec-docs` (fiche `03`) + `start-here` (`sessions-en-parallele.md`) + `check_skills.py --budget` |
| `brand-identity-design` / `brand-ui-redesign` (#72/#112) | **Créé (24e skill `brand-ui-redesign`)** | Mission autonome bout-en-bout demandée : refonte globale de zéro (image de marque, sémiotique, logo SVG, planches, design system, maquettes et migration par lots), en lien avec `ux-art-direction` et `ux-ui-design` |
| `knowledge-research-validation` (#97) | **Intégré en fiche transverse** | Porté par `start-here/references/gouvernance-connaissances.md` + contrôle IDs dans `check_skills.py` |
| `creative-production` (#55/#73) | **Différé (enrichir existant)** | `ux-art-direction`, `ux-motion-design` et `presentation-html` couvrent le besoin actuel |
| `product-analytics` (#122) | **Différé** | Relier à `ux-dataviz-admin` (fiche `11`) et `project-discovery-validation` tant qu'aucun workflow autonome n'est requis |

## 2. Comment les issues de l'Étage 3 (`#83`–`#177`) sont réellement intégrées

Au lieu de transformer 80+ issues en textes longs ou en nouveaux skills, chaque vague thématique suit un **pipeline reproductible en 6 étapes** :

1. **Regrouper par question pratique** : 2 à 4 issues proches deviennent une seule fiche d'action (ex. `#150` automates + `#152` précision numérique → une fiche pratique dans `clean-code-security`).
2. **Vérifier les sources (#97)** : distinguer obligation légale `[N1]`, étude empirique `[N2]` (limitée à son contexte), convention `[N4]` et choix maison `[N5]`. Ne jamais inventer de DOI, taux ou norme inaccessible.
3. **Distiller en règles actionnables** : viser **< 150 lignes** par fiche : règles avec ID stable (`STATE-01`, `NUM-01`, `STAT-01`, `KPI-01`), contre-exemple concret et critère de recette testable.
4. **Brancher dans la table de routage** : ajouter une ligne dans le `SKILL.md` cible (sans dépasser 500 lignes ni 5000 tokens estimés) puis régénérer `index-fiches.md` (`python scripts/check_skills.py --fix`).
5. **Vulgariser sur le site (`#123`)** : résumer l'idée clé en fiche courte sur `website/connaissances/` (définition, pourquoi ça compte, limite essentielle, source) pour les humains et les utilisateurs sans installation locale.
6. **Prouver par un scénario d'évaluation (`#8`)** : ajouter au moins 1 scénario dans `evals/` vérifiant que l'assistant applique la règle sans régression sur les autres cas.
