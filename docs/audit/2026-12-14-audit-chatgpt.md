# Dossier d'audit ChatGPT · Branche `feat/retours-skills-dec12`

Date : 14 décembre 2026 · Base : `dev` (`9d19a10`) · Branche auditée : `feat/retours-skills-dec12`.

## 1. Périmètre exact des évolutions à auditer

La branche `feat/retours-skills-dec12` regroupe trois lots successifs (sans modification de `website/`, qui avance séparément) :

1. **Lot 1 (`14d1d5d`) — Retours terrain PWA sport (`#187`), Portfolio vivant (`#188`) & Documentation vivante (`#225`)** :
   - `shared/skill-preamble.md` propagé aux 25 `SKILL.md` (`Mode de retours`, synthèse des lots dictés, règles durables dans le dépôt).
   - `skills/product-spec-docs/` `2.1.0` (`05-documentation-vivante.md`, `06-portail-contrats-exports.md`, `07-reprise-humaine.md`, `assets/reprise/*`, routage sur 7 skills).
   - `00B-registre-central-regles.md` (`ACC-05` pseudo-éléments + `getAnimations({ subtree: true }).length === 0`, `MOT-01` piloté vs déclenché à durée fixe + `view-transition-name` transitoire, `MET-01` métaphore fidèle).
   - `skills/ux-ui-design/scripts/code_check.mjs` (`K9` pseudo-éléments), `skills/ux-motion-design/assets/verif-mouvement.mjs`, `skills/ux-ui-design/assets/gabarits/page-liens-rencontre.html`, `skills/ux-art-direction/references/11-illustrations-objets-et-metaphores.md`, `skills/start-here/references/passation-et-changement-outil.md`.
2. **Lot 2 (`a928436`) — Grappe G6, confiance calibrée (`#109`), recherche UX/valeur (`#77`/`#122`), autocorrection (`#170`) & RAM (`#57`)** :
   - `skills/clean-code-security/references/09-architecture-graphes-et-resilience.md` (`[ARCH-01..03]`, `[RES-01..03]`).
   - `skills/ux-ui-design/references/23-confiance-calibree-et-credibilite.md` (`[TRUST-01..04]`).
   - `skills/project-discovery-validation/references/08-recherche-utilisateur-et-mesure-valeur.md` (`[UXR-01..03]`, `[VAL-01..02]`).
   - Enrichissements `[CRIT-01..02]` (`clean-code-security/references/08-...`) et `[MEM-01..02]` (`qa-perf-observability/references/02-...`).
3. **Lot 3 (ce commit) — Vagues `M3`/`M4` en 8 lots transverses (`58` issues)** :
   - **Packs sectoriels** (`#84`–`#87`) : `ux-ui-design/references/19-profils-sectoriels-socle.md` (`[MED-01..04]`, `[FIN-01..04]`, `[SAAS-01..03]`, `[ECOM-01..03]`).
   - **Facteurs humains & inclusion** (`#71`, `#88`, `#90`, `#91`, `#95`, `#96`, `#100`, `#119`, `#120`) : `ux-ui-design/references/24-facteurs-humains-ergonomie-et-inclusion.md`.
   - **IA, wayfinding & UX writing** (`#74`, `#103`–`#106`, `#108`, `#118`) : `ux-forms-navigation/references/13-architecture-info-wayfinding-et-voix.md`.
   - **Animation/cinéma & matières/génératif** (`#55`, `#58`, `#59`, `#73`, `#107`, `#113`–`#117`) : `ux-motion-design/references/04-principes-animation-cinema-et-espace.md` et `ux-art-direction/references/12-grammaires-lumiere-matieres-et-generatif.md`.
   - **Exigences, DDD, algo & concurrence** (`#110`, `#130`–`#132`, `#137`, `#153`, `#167`) : `clean-code-security/references/10-ddd-complexite-algo-et-concurrence.md`.
   - **Pipelines, gouvernance, séries temporelles, risques & FinOps** (`#94`, `#133`, `#141`, `#145`, `#154`, `#159`, `#161`–`#163`, `#165`, `#166`) : `api-data-architecture/references/06-pipelines-gouvernance-contrats-et-privacy.md`, `ux-dataviz-admin/references/14-series-temporelles-optimisation-et-risques.md`, `qa-perf-observability/references/02-performance-cwv-sobriete-rgesn.md` (§3.4).
   - **Builds reproductibles & config** (`#144`, `#155`) : `release-deployment/references/01-builds-reproductibles-et-config.md`.
   - **Collaboration humain-IA & catalogue anti-patterns** (`#65`, `#146`, `#169`, `#171`–`#173`, `#176`, `#182`) : `start-here/references/collaboration-humain-ia-et-capitalisation.md`, `ux-ui-design/references/12-...` (§2.3 `[AIUI-01..03]`) et `ux-ui-design/references/07-...` (répertoire des 22 anti-patterns UX).
   - **Évaluations** : `15` nouveaux scénarios ajoutés dans `evals/scenarios.md` (`RX-10..15`, `AR-3`, `CR-1`, `UR-1`, `MEM-1`, `SC-1`, `FH-1`, `IA-1`, `MO-1`, `DA-1`, `DD-1`, `DP-1`, `ST-1`, `RD-1`, `CO-1`).

## 2. Vérifications automatiques exécutées sur la branche

- `python scripts/check_skills.py --strict` : `25 skills vérifiés, 0 erreur(s), 0 avertissement(s)`.
- `python scripts/check_skills.py --budget` : plafond le plus élevé à `128 l.` / `~ 3678 tok` (`ux-ui-design`), sous la limite `500 l.` / `5000 tok`.
- `python scripts/test_check_skills.py` : `5 tests réussis`.
- `python scripts/test_check_evals.py` : `18 tests OK`.
- `python scripts/check_evals.py --couverture` : `58 cas automatisés, 152 scénarios dans les tableaux, 94 encore joués à la main`.
- `node --test scripts/test_motion_times.mjs` : `3/3 OK`.

## 3. Commande d'extraction du diff complet pour ChatGPT

Exécuter depuis la racine du dépôt pour obtenir le diff complet hors fichiers générés si besoin :

```powershell
git diff dev..feat/retours-skills-dec12 -- skills/ evals/ docs/retours-skills/ > audit-diff.patch
```

---

## 4. Prompt prêt à coller dans ChatGPT

```text
Tu es un auditeur technique et design extrêmement exigeant (aucune complaisance).
Je vais te fournir le diff complet (et/ou des extraits) de la branche `feat/retours-skills-dec12` par rapport à `dev` du dépôt `agent-skills-suite` (25 skills portables au format agentskills.io).

Mène un audit impitoyable sur les 6 axes suivants, en citant à chaque fois le fichier exact, la ligne ou l'ID de règle concerné :

1. **Contradictions internes et doublons** : certaines nouvelles règles contredisent-elles `00B-registre-central-regles.md`, un autre skill existant, ou créent-elles des doublons inutiles entre `ux-ui-design`, `ux-forms-navigation`, `ux-art-direction`, `clean-code-security`, `api-data-architecture`, `qa-perf-observability` et `start-here` ?
2. **Honnêteté des niveaux de preuve [N1]–[N6]** : repère toute affirmation présentée comme [N1]/[N2]/[N3] alors qu'elle relève d'une convention [N4] ou d'un avis maison [N5]/[N6], ou toute référence juridique/scientifique trop vague ou risquée.
3. **Risque de sur-spécification / rigidité** : certaines règles bloquent-elles inutilement un petit chantier ou imposent-elles un dogme là où le contexte devrait primer (ex. exceptions absentes dans les packs sectoriels, facteurs humains, DDD, UX anti-patterns) ?
4. **Budget d'activation et routage** : les `SKILL.md` restent-ils discriminants entre eux ? Des déclencheurs dans `start-here` ou dans les tables de routage risquent-ils de charger le mauvais skill ou trop de fiches à la fois ?
5. **Testabilité réelle** : quelles règles manquent de critère de recette mesurable ou pourraient être contournées par une IA paresseuse ? Les nouveaux scénarios de `evals/scenarios.md` piègent-ils vraiment l'agent sur un choix difficile ou sont-ils trop faciles ?
6. **Vrais manques avant fusion dans `dev`** : quelles issues de `M3`/`M4` marquées couvertes sur cette branche méritent un complément concret (code, exemple, script de détection ou cas d'éval automatisé) avant clôture ?

Format attendu :
- Classe chaque constat par gravité (**P0 bloquant**, **P1 important**, **P2 amélioration**).
- Pour chaque P0/P1, donne : `Fichier` | `Ce qui cloche` | `Correction exacte proposée`.
- Termine par un verdict clair : **Prêt à fusionner dans `dev` / À corriger d'abord** (avec la liste minimale des retouches).
```
