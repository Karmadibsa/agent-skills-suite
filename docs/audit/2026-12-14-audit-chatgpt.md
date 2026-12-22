> 14 décembre 2026 · **Historique** : porte sur une branche de travail passée. État actuel : [HANDOFF](../HANDOFF.md).

# Dossier d'audit ChatGPT · Branche `feat/retours-skills-dec12`

Date : 14 décembre 2026 · Base : `dev` (`9d19a10`) · Branche auditée : `feat/retours-skills-dec12`.

## 1. Périmètre exact des évolutions à auditer

La branche `feat/retours-skills-dec12` regroupe six lots successifs (sans modification de `website/`, qui avance séparément) :

1. **Lot 1 (`14d1d5d`) — Retours terrain PWA sport (`#187`), Portfolio vivant (`#188`) & Documentation vivante (`#225`)** :
   - `shared/skill-preamble.md` propagé aux 25 `SKILL.md` (`Mode de retours`, synthèse des lots dictés, règles durables dans le dépôt).
   - `skills/product-spec-docs/` `2.1.0` (`05-documentation-vivante.md`, `06-portail-contrats-exports.md`, `07-reprise-humaine.md`, `assets/reprise/*`, routage sur 7 skills).
   - `00B-registre-central-regles.md` (`ACC-05` pseudo-éléments + `getAnimations({ subtree: true }).length === 0`, `MOT-01`, `MET-01`), `code_check.mjs` (`K9`), `verif-mouvement.mjs`, `page-liens-rencontre.html`, `11-illustrations-objets-et-metaphores.md`, `passation-et-changement-outil.md`.
2. **Lot 2 (`a928436`) — Grappe G6, confiance calibrée (`#109`), recherche UX/valeur (`#77`/`#122`), autocorrection (`#170`) & RAM (`#57`)** :
   - `clean-code-security/references/09-architecture-graphes-et-resilience.md` (approfondie au Lot 4), `ux-ui-design/references/23-confiance-calibree-et-credibilite.md`, `project-discovery-validation/references/08-recherche-utilisateur-et-mesure-valeur.md`, `[CRIT-01..02]` et `[MEM-01..02]`.
3. **Lot 3 (`a7fa9ef`) — Vagues `M3`/`M4` en 8 lots transverses (`58` issues)** :
   - Packs sectoriels (`#84`–`#87`), facteurs humains (`#71`, `#88`, `#90`, `#91`, `#95`, `#96`, `#100`, `#119`, `#120`), IA/wayfinding/voix (`#74`, `#103`–`#106`, `#108`, `#118`), animation/matières/génératif (`#55`, `#58`, `#59`, `#73`, `#107`, `#113`–`#117`), exigences/DDD/algo/concurrence (`#110`, `#130`–`#132`, `#137`, `#153`, `#167`), pipelines/gouvernance/séries temporelles/risques/FinOps (`#94`, `#133`, `#141`, `#145`, `#154`, `#159`, `#161`–`#163`, `#165`, `#166`), builds/config (`#144`, `#155`), collaboration humain-IA & 22 anti-patterns UX (`#65`, `#146`, `#169`, `#171`–`#173`, `#176`, `#182`).
4. **Lot 4 (ce commit) — Corrections `00B`, approfondissement complet + 22 issues `M3`/`M4`/`M2` + 20 évals YAML** :
   - **Corrections `00B-registre-central-regles.md`** (propagées aux 4 copies synchronisées) :
     - `ACC-04` (`#99` `TYP-R04`) : distingue résistance aux espacements utilisateur WCAG `1.4.12` (AA) des valeurs CSS par défaut et de `1.4.8` (AAA).
     - `LOAD-01` (`#102` `TIME-06`) : supprime le seuil arbitraire non sourcé `> 99 %` au profit de critères de réversibilité/faible risque avec *rollback* explicite.
   - **Approfondissement réel des 11 fiches du socle `a928436`/`a7fa9ef`** : tableaux d'arbitrage, exceptions, sources vérifiées (statut d'accès explicite) et critères de recette testables sur toutes les fiches.
   - **22 nouvelles issues traitées côté skills/spécifications** :
     - `start-here/references/atlas-references-et-sources.md` (`#78`, `#79`, `#82`, `#83`) et `gouvernance-connaissances.md` (`#97`, `#156`, `#185`).
     - `ux-art-direction/references/09-sens-des-couleurs.md` (`#89` Elliot/Maier 2014, Jonauskaite 2020, OKLCH, dataviz, simulation daltonisme) et `08-...` §5 (`#75` processus créatif Double Diamond/ISO).
     - `ux-ui-design/references/12-...` §4 (`#93` i18n CLDR `Intl.PluralRules`, bidi/RTL, séparation locale/devise) et §5 nettoyée ; `20-perception-gestalt-typo-latence.md` (`#98`, `#99`, `#102`) ; `21-semiotique-et-affordances.md` (`#101` modèles mentaux/gouffres Norman).
     - `project-discovery-validation/references/08-...` (`#111` co-conception honnête) ; `design-excellence-review/references/01-...` (`#66`, `#76` HEART, évaluation positive, passe finition) ; `brand-ui-redesign/references/02-...` (`#72` *Distinctive Brand Assets*, Ward et al. 2020, multi-supports).
     - `ux-component-library/references/08-qualite-et-standard-fiches.md` (`#181`, `#186` CQF 12 critères + CDS) et `06-repertoire-de-compositions.md` (`#68`, `#69`, `#178` contrat `AdvancedFilterBuilder` sans ambiguïté logique — volet démo HTML vitrine noté au backlog).
   - **Automatisation évals** : `evals/cases/vagues-fondements.yaml` (**22 cas automatisés YAML** reliés à `evals/scenarios.md`).
5. **Lot 5 (`9342802` + ce commit, `#229` & `#228`) — Audit code source des 14 dépôts & base de connaissances NotebookLM** :
   - Rapport complet niveau code source dans `docs/audit/2026-12-14-audit-14-repos-motion-ui.md` (`batcher.ts`, `ola.js`, `scope.js`, `Canvas.ts`, `createSignal.ts`, `all.ts`, `two.js`, `src/index.js`, `tweenable.ts`, `Element3D.ts`, `Tween.js`, `SVGRenderer.js`, `value_tracker.py`, `decision-inbox-clean.tsx`, `validate-links.ts`).
   - `skills/ux-motion-design/references/05-moteurs-interpolation-et-selection-outils.md` (`[ENG-01..05]` : batching lecture/écriture + `delta <= 40 ms`, Hermite `v0` paresseux, steps vs actions, `scope`, buffers typés hors boucle, double canvas HiDPI/Hit, matrice outils + alerte licence Remotion).
   - `[AIUI-04]` (observabilité d'agents dans `12-coga-humain-ia-ethique-i18n.md`), *Preserve user changes* dans `shared/skill-preamble.md` (propagé aux 25 `SKILL.md`), cas YAML `MO-2` & `CO-2`.
   - **Base de connaissances structurée (`#123`, `#228`)** dans `docs/connaissances/` (`README.md` + 5 cahiers `01`–`05` vulgarisés, sourcés `[N1]`–`[N6]` et prêts pour import NotebookLM).
6. **Lot 6 (ce commit, `#233`) — 26e skill candidat `seo-geo` (soumis à décision Go / Fusion / Rejet)** :
   - `skills/seo-geo/SKILL.md` (~`1 568` tokens) + 5 fiches (`00-cadre-et-limites-preuves.md`, `01-socle-technique-indexation.md`, `02-donnees-structurees-schema.md`, `03-geo-citabilite-et-crawlers-ia.md`, `04-audit-recette-et-anti-slop.md`), préambule et `index-fiches.md` régénérés.
   - Câblage dans `skills/start-here/SKILL.md` (Étape 4) + 2 scénarios/cas automatisés YAML (`SG-1` & `SG-2`) dans `evals/scenarios.md` et `evals/cases/vagues-fondements.yaml`.
   - Cahier vulgarisé RAG `docs/connaissances/06-seo-technique-et-geo-honnete.md` (`#233`) et mise à jour de `docs/connaissances/README.md` (8 sources NotebookLM).

## 2. Vérifications automatiques exécutées sur la branche

- `python scripts/check_skills.py --strict` : `26 skills vérifiés, 0 erreur(s), 0 avertissement(s)`.
- `python scripts/check_skills.py --budget` : plafond maximal à `128 l.` / `~ 3701 tok` (`ux-ui-design`), sous `500 l.` / `5000 tok` (`seo-geo` à `83 l.` / `~ 1568 tok`).
- `python -m unittest discover -s scripts -p 'test_check*.py'` : `42 tests OK`.
- `python scripts/check_evals.py --couverture` : `82 cas automatisés, 161 scénarios dans les tableaux, 79 encore joués à la main`.
- `python scripts/run_evals.py --id SG-1,SG-2 --dry-run` (et sur `vagues-fondements.yaml`) : vérification YAML/CLI Claude Code sans erreur (`26 skills` copiés).
- `node --test scripts/test_motion_times.mjs` : `3/3 OK`.

## 3. Commande d'extraction du diff complet pour ChatGPT

Exécuter depuis la racine du dépôt :

```powershell
git diff dev..feat/retours-skills-dec12 -- skills/ evals/ docs/retours-skills/ docs/connaissances/ docs/audit/2026-12-14-audit-14-repos-motion-ui.md > audit-diff.patch
# Ou pour isoler uniquement le skill candidat seo-geo (#233) :
git diff HEAD~1..HEAD -- skills/seo-geo/ skills/start-here/ evals/ docs/connaissances/ > seo-geo-diff.patch
```

---

## 4. Prompt prêt à coller dans ChatGPT

```text
Tu es un auditeur technique et design extrêmement exigeant (aucune complaisance).
Je vais te fournir le diff complet (et/ou des extraits) de la branche `feat/retours-skills-dec12` par rapport à `dev` du dépôt `agent-skills-suite` (25 skills de base + 1 skill candidat `seo-geo` `#233` au format agentskills.io, ~95 issues traitées côté skills).

Mène un audit impitoyable sur les 7 axes suivants, en citant à chaque fois le fichier exact, la ligne ou l'ID de règle concerné :

1. **Contradictions internes et doublons** : certaines nouvelles règles contredisent-elles `00B-registre-central-regles.md` (y compris nos corrections `ACC-04` et `LOAD-01`), un autre skill existant, ou créent-elles des doublons inutiles entre `ux-ui-design`, `ux-forms-navigation`, `ux-art-direction`, `ux-component-library`, `brand-ui-redesign`, `clean-code-security`, `api-data-architecture`, `qa-perf-observability` et `start-here` ?
2. **Honnêteté des niveaux de preuve [N1]–[N6]** : repère toute affirmation présentée comme [N1]/[N2]/[N3] alors qu'elle relève d'une convention [N4] ou d'un avis maison [N5]/[N6], ou toute référence juridique/scientifique trop vague, erronée ou risquée.
3. **Risque de sur-spécification / rigidité** : certaines règles bloquent-elles inutilement un petit chantier (Palier 1) ou imposent-elles un dogme là où le contexte devrait primer (ex. packs sectoriels, facteurs humains, DDD, anti-patterns UX, i18n) ?
4. **Budget d'activation et routage** : les `SKILL.md` restent-ils discriminants entre eux ? Des déclencheurs dans `start-here` ou dans les tables de routage risquent-ils de charger le mauvais skill ou trop de fiches à la fois ?
5. **Testabilité réelle & évals (`vagues-fondements.yaml`)** : les 20 nouveaux cas YAML testent-ils vraiment la discipline sans faux positifs ni regex trop faibles ? Quelles règles manquent encore de critère de recette mesurable ?
6. **Vrais manques avant fusion dans `dev`** : que faut-il encore corriger ou compléter concrètement avant de fusionner `feat/retours-skills-dec12` dans `dev` et de lancer le banc payant `#8` / `#32` ?
7. **Verdict dédié sur le 26e skill candidat `seo-geo` (`#233`)** : selon la règle `#121` (1 skill = 1 mission autonome distincte avec déclencheur, livrables et recette propres), faut-il **le garder en skill autonome**, **le fusionner** dans un skill existant (lequel ?), ou **le rejeter** ? Sa séparation entre socle vérifiable `[N3]`/`[N4]` et pistes GEO `[N6]` (`llms.txt`, bots IA, JSON-LD 1:1) est-elle rigoureuse ou contient-elle encore du flou/bullshit ?

Format attendu :
- Classe chaque constat par gravité (**P0 bloquant**, **P1 important**, **P2 amélioration**).
- Pour chaque P0/P1, donne : `Fichier` | `Ce qui cloche` | `Correction exacte proposée`.
- Donne un verdict explicite **GO / FUSION / REJET** pour `seo-geo`.
- Termine par un verdict clair : **Prêt à fusionner dans `dev` / À corriger d'abord** (avec la liste minimale des retouches).
```
