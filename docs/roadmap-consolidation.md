> 15 décembre 2026 · **Historique** : arbitrages à 26 skills. Priorités actuelles : [HANDOFF](HANDOFF.md).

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
| `ux-fundamentals-audit` | **Créé (25e skill)** | Audit dédié des fondamentaux d'interface et transitions aller/retour orientées avec preuves navigateur |
| `seo-geo` (#233–#236) | **Créé (26e skill — GO validé)** | Mission autonome vérifiable (HTML indexable, canoniques, `robots.txt` recherche vs entraînement IA, `Schema.org` 1:1, `llms.txt` en `[N6]`) distincte de la QA et du déploiement |
| Reprise d'existant & Sécurité skills (#239, #240) | **Enrichi l'existant (0 nouveau skill)** | Intégrés dans `start-here`, `full-project-audit`, `ux-fundamentals-audit`, `ux-feedback-module`, `brand-ui-redesign`, `design-excellence-review`, `ux-art-direction`, `ux-component-library` et `shared/skill-preamble.md` |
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

---

## 3. Plan de consolidation du backlog réel (`111` issues ouvertes au 8 déc. 2026)

Au lieu de traiter 74 issues `M3` et 22 `M4` une par une (ce qui saturerait les skills sans garantir leur déclenchement), le backlog est consolidé autour du moteur de **contextualisation autonome** (`start-here/references/contextualisation-autonome.md` + `ux-ui-design` fiche `19` §4).

### 3.1 Issues déjà couvertes / prêtes à vérifier pour clôture (après validation)

Plusieurs fiches ou fonctionnalités existent déjà dans le dépôt mais leurs issues mères sont encore ouvertes en attente de validation ou d'éval finale :
- **Couvertes partiellement ou livrées en code** : `#6` (page Composants refondue), `#123` (13 fiches `/connaissances/`), `#84` & `#85` (`19-profils-sectoriels-socle.md`), `#98`, `#99`, `#102` (`20-perception-gestalt-typo-latence.md`), `#70` (`18-socle-excellence-et-actions.md`), `#80` (`design-excellence-review`), `#53` (passations & reprise à froid), `#33` & `#34` (comparatif passe 1).
- **Encore ouvertes pour manque de mesure réelle / validation** : `#7` (validation locale des 73 démos + retrait `noindex`), `#8` & `#32` (passages réels Claude Code `run_evals.py` / `compare_skills.py` bloqués par quota jusqu'au 11 déc. 20h), `#54` (mesure tokens 4 bras sur *Archiflux* & *Gestia*), `#121` (consolidation finale).

### 3.2 Regroupement des `74` issues `M3` en `8` grappes consolidées

| Grappe | Issues `M3` regroupées | Skill(s) & fiche(s) cible(s) | Règle d'intégration |
| --- | --- | --- | --- |
| **G1. Moteur de sélection & corpus** | `#78`, `#79`, `#82`, `#83`, `#156`, `#176` | `start-here` (`contextualisation-autonome.md`) + `ux-ui-design` (`19`) | Déjà amorcé (carte compacte + 3 paliers) ; compléter seulement sur manque mesuré en éval |
| **G2. Cognition, ergonomie & facteurs humains** | `#88`, `#89`, `#90`, `#91`, `#95`, `#96`, `#100`, `#101`, `#119`, `#120` | `ux-ui-design` (`01`, `04`, `12`, `20`) | Fusionner en règles vérifiables de charge cognitive, perception et prévention d'erreurs |
| **G3. Architecture info, systèmes & confiance** | `#103`, `#104`, `#105`, `#106`, `#108`, `#109`, `#118` | `ux-ui-design` (`02`, `21`) + `ux-forms-navigation` (`12`) | Relier directement au wayfinding, à la sémiotique et à la divulgation progressive |
| **G4. DA avancée, motion & recherche** | `#35`, `#36`, `#107`, `#111`, `#113`, `#114`, `#115`, `#116`, `#117` | `ux-art-direction`, `ux-motion-design`, `project-discovery-validation` | Alimenter uniquement via les cas comparatifs (`#35`) et refontes réelles |
| **G5. Métiers spécifiques (packs légers)** | `#86`, `#87` (+ secteurs *Archiflux* / *Gestia*) | `ux-ui-design` (`19`) + recherche autonome à la demande | Éviter 20 packs statiques ; privilégier le protocole d'approfondissement autonome |
| **G6. Ingénierie systèmes, graphes & résilience** | `#110`, `#129`, `#130`, `#131`, `#132`, `#136`, `#137`, `#139`, `#149`, `#151`, `#153`, `#157`, `#167` | `clean-code-security`, `api-data-architecture` | Synthétiser en 2 fiches actionnables : *Dépendances/Graphes/Résilience* et *DDD & Architecture mesurée* |
| **G7. Qualité des données, prévision & décision** | `#93`, `#94`, `#133`, `#141`, `#144`, `#145`, `#154`, `#155`, `#159`, `#161`, `#162`, `#163`, `#165`, `#166` | `ux-dataviz-admin`, `qa-perf-observability`, `decision-reporting`, `api-data-architecture` | Fusionner autour de la fiabilité des pipelines, séries temporelles/incertitude et FinOps |
| **G8. Évaluation IA, apprentissage & coordination** | `#146`, `#169`, `#170`, `#171`, `#172`, `#173` | `start-here`, `evals/`, `clean-code-security` (`05`) | Mesurer par `run_evals.py` et `compare_skills.py` plutôt que d'ajouter des fiches théoriques |

**Consigne stricte de gestion GitHub** : aucune de ces issues n'est fermée automatiquement sur simple papier ; chaque grappe ou issue se ferme uniquement après intégration vérifiée **ou** accord explicite de fusion en doublon.

---

## 4. État consolidé au 15 décembre 2026 (`#121`)

- **Corpus publié sur `origin/main` (`11707a6` / `2eaf15c`)** : **26 skills** conformes `agentskills.io`, **0 erreur / 0 avertissement** (`check_skills.py --strict`), contrôle automatique des liens Markdown internes (`#230`), 3 exemples autonomes testés au clavier (`#231`), pilote de reprise humaine (`#225`), audit des 14 dépôts (`#229`), `seo-geo` corrigé (`#233`–`#236`), 6 cahiers RAG (`docs/connaissances/01..06`) et les **8 grappes `G1–G8`** (`89` issues `M3`/`M4` exclusivement côté skills) intégrées et sourcées `[N1]`–`[N6]`.
- **Compléments prêts sur `feat/reprise-audit-refonte-239`** (en attente de fusion dans `dev`/`main`) :
  - **`#240`** : `SEC-AUDIT-REDACT`, `PRIV-FEEDBACK` (`ux-feedback-module` `2.0.0` + `website/feedback/feedback.js` allowlist & opt-in 60 s purgé + `test_feedback_security.mjs` branché en CI), `TRUST-INPUT` et 3 évals hostiles `SEC-1..3` ;
  - **`#239`** : fiche `reprise-audit-refonte.md`, harmonisation des 5 skills d'audit/refonte et 6 évals `RP-1..6` ;
  - **`#232` (volet skills)** : 4e exemple autonome `trace-waterfall.html` (expressif & `-clean`, testé au clavier à 320 px).
- **Reste réel au backlog** :
  - Évals réelles Claude Code payantes (`#8`, `#32`, `#53`, `#54`) + recontrôle externe `skills.sh`/Snyk après publication ;
  - Recette humaine physique & lecteur d'écran (`#211`) ;
  - Vitrine, catalogue `website/composants/` & NotebookLM (`#6`, `#7`, `#67`, `#123`–`#127`, `#188`, `#227`, `#228`, `#232`, `#237` sur `dev`) ;
  - Benchmarks externes & extensions catalogue `M4` (`#33`–`#36`, `#60`–`#64`, `#68`–`#69`, `#178`–`#180`, `#183`–`#184`).

