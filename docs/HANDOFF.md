# Reprendre ici — Agent Skills Suite

Mise à jour du **22 décembre 2026**. À lire en premier par toute nouvelle session (voir aussi [AGENTS.md](../AGENTS.md) et [.agents/profile.md](../.agents/profile.md)).

## 1. État réel (branches locales, rien poussé sur `main`/`dev`)
| Branche | HEAD | Contenu vérifié |
| --- | --- | --- |
| `main` / `origin/main` | `e1d2ad8` | Base réconciliée (PR #255). |
| `dev` / `origin/dev` | `e976f18` | Essais vitrine écartés (`edition.css`, `studio.js`, accueil sans hero rotatif). |
| `chore/reconcile-main-dev-lot1` | `e44e705` | **Lot 1 fait** : 48 fiches `website/connaissances/`, pont panier ↔ 85 composants, fix `#237`, fix mobile `.tm-mob-fill`, scripts `index_components.py` + `--knowledge`/`--flows`/`--charts`, `run_local_checks.py`, `check_counts.py`, `--budget` Tier 1, `start.bat` fiabilisé, licence **CC BY-SA 4.0** (`MIT` code). |
| `chore/lot2-skills-token-efficiency` | `ac32f62` | **Lot 2 fait** : contradictions trio `start-here` / `product-spec-docs` / `orchestrateur`, portes 0–6 et 4 audits résolues (`#260`) ; Tier 1 **~2 691 → ~1 784 tok (−33,7 %)** ; `index-fiches.md` **~8 416 → ~6 130 tok (−27,2 %)**, couverture **27/27 skills** (`#53`, `#54`). |
| `chore/lot3-prototype-da-abc` | `51f236d` | Prototype DA isolé (`docs/da/prototype-lot3/`). **Rejeté / mis en pause par Axel** : ne pas intégrer dans `website/`. |
| `chore/lot4-skills-docs-finish` | `a19defc` | Consolidation skills (`#259` KPI, 4ᵉ test anti-variante), évals déclenchement **11/11 triggers OK**, sync `~/.claude/skills/` **28/28**, passation (`AGENTS.md`, `HANDOFF.md`, `CHANGELOG.md`, `trace-waterfall.html`). |
| `chore/lot5-skills-detecteur` | **courant** | Lots 5 à 9 : hero, cadrage, site complet, audit de fond, puis relecture des 28 skills, 109 composants et README. Voir `CHANGELOG.md`. |
| `nettoyage/*` (quatre), `lot9/*` (cinq) | locales | **Fusionnées** dans la branche courante le 22 décembre. Dossiers `../wt-*` et `../wt9-*` encore présents. |
| `feat/vitrine-correction` | `f4d5ee4` | Essai d'accueil **en pause** : jugé trop chargé. Ne pas reprendre tel quel ; il liste toutefois les 28 skills (24 sur les autres branches). |

## 2. Vérifications exécutées & baseline tokens
- **Exécuté** (Lot 9, 22 décembre) : après fusion des cinq branches, `run_local_checks.py --full --jobs 3` 33/34 ; la recherche par usage a échoué (« annuler une suppression »), corrigée puis rejouée seule avec succès, comme les contrôles touchés. **Non fait** : tout essai avec modèle.
- **Exécuté** (Lot 8, 22 décembre) : après fusion des quatre branches, `run_local_checks.py --full --jobs 4` 34/34, navigateur compris (Chrome). **Non fait** : tout essai avec modèle ; aucun gain n'est démontré.
- **Exécuté** : `python scripts/run_local_checks.py` → **23/23 verts** (inclut `check_skills.py --strict`, `check_evals.py --couverture`, `check_counts.py`, `check_components.py`, `check_briques.py`, `check_graphiques.py`, `test_motion_times.mjs`, `test_feedback_security.mjs`, syntaxe JS).
- **Exécuté** (Lot 7, #242 à #247, #249, #257, 21 décembre) : `run_local_checks.py --full` 33/33, navigateur compris (Chrome). `audit_url.py` essayé en ligne sur deux sites publics. **Non fait** : cas `WEB-1` à `WEB-6` avec un modèle ; recette des cookies sur un vrai site tiers.
- **Exécuté** (Lot 6, #260, 21 décembre) : 23/23 contrôles rapides, `test_porte.py` 12/12. **Non fait** : cas `CDC-1` à `CDC-8` avec un modèle ; aucun gain de qualité ou de tokens n'est donc démontré.
- **Exécuté** (Lot 5, 21 décembre) : 23/23 contrôles rapides, `test_slop_check.mjs` 4/4, 7 parcours navigateur dont 410 chargements sans échec. **Non fait** : évaluations avec modèle (`HE-1`, `SG-3`, `PR-1`, `PR-9`, `ORC-1`, quota) ; resynchronisation de `~/.claude/skills/` après le lot 5.
- **Exécuté** (Lot 1, avec `SMOKE_CHANNEL=chrome`) : suite Playwright complète (`test_reprise.mjs`, `test_exemples.mjs`, `test_component_studio.mjs`, `smoke_site.mjs` sur les 85 démos, `--knowledge`, `--flows`, `--charts` 25/25).
- **Exécuté** : `python scripts/run_evals.py --id AW-1,DR-2,SD-1,TD-1,TD-4,TD-6,TR-6,TR-9,TR-11,TR-17,SG-3 --sans-juge --budget-total 3.5 --budget-cas 0.50` (`evals/resultats/20261221-215633/rapport.md`, `2,53 USD`) → **11/11 `premier_skill` exacts (100 %)**, **10/11 cas verts** (`SG-3` : faux négatif lexical du regex `/authentification|contrôle d.accès|autorisation/` face à « connexion côté serveur / vérifier les droits / protection d'accès »).
- **Exécuté** : resynchronisation locale de `C:\Users\mompe\.claude\skills\` depuis `repo/skills/` → **28/28 skills identiques (SHA-256), 0 manquant, 0 écart**.
- **Baseline tokens** (`python scripts/check_skills.py --budget`) :
  - Tier 1 cumulé (28 skills) : `9 662` car. · `1 372` mots · **~`1 784` tok** (max : `492` car.).
  - `skills/start-here/references/index-fiches.md` : `292` l. · `34 480` car. · `4 714` mots · **~`6 128` tok** (27/27 skills).
  - Total `SKILL.md` (28) : `2 757` l. · `40 059` mots · **~`52 075` tok**.
- **Non fait** : évals LLM avec juge IA (`--sans-juge` utilisé pour ce lot de déclenchement) et 2 cas restants des 13 descriptions condensées (`PR-1`/`PR-9` `presentation-html`, `ORC-1` `orchestrateur`) ; mise à jour du cache Playwright `chromium_headless_shell-1255` (`1243` présent, contourné via `SMOKE_CHANNEL=chrome`).

- **À relire avant publication** (Lot 9) : article 1-1 de la LCEN, articles L221-21 et D221-5 (rétractation) et L122-5 du CPI, établis sur sources secondaires car Légifrance refuse la lecture automatique. Les 20 nouveaux composants n'ont pas été essayés au lecteur d'écran ni sur un vrai téléphone.

## 3. Règles du propriétaire (Axel)
- **Priorité** : terminer et éprouver d'abord les **skills**, avant de reprendre la DA, le logo et la vitrine (`website/`).
- **Direction artistique** : **aucune des 3 pistes Lot 3 ni aucun des 3 logos** n'est validé ; le futur travail visuel devra appliquer réellement nos propres skills (`ux-art-direction`, `brand-ui-redesign`, `ux-ui-design` fiches `08`/`15`/`18`/`22`).
- **Licence** : contenus **CC BY-SA 4.0** (`LICENSE-DOCS`), code/scripts **MIT** (`LICENSE`), nom/logo/brand réservés. Historique : CC BY 4.0 avant le 27 nov. 2026 ; CC BY-NC-SA 4.0 du 27 nov. au 21 déc. 2026.
- **Git & sécurité** : ne rien pousser ni merger sur `main`/`dev`, ne fermer aucune issue sans accord ; laisser `socle/ci-proposition/` intact et non suivi ; zéro secret brut (`[REDACTED]`).

- **Hero** : garder « Votre IA code vite. Faites-la [vérifier] juste. » et son mot qui change (`#241`) ; ouverture légère, une idée, une preuve, une action.
- **Issues** : `#258` pilote la suite, `#260` donne le modèle de cahier des charges, `#244` l'arborescence. Consolidation du cahier des charges validée et appliquée (lots 1 à 4) : [plan #260](plans/2026-12-cahier-des-charges-260.md). **Reste** : une seule campagne d'essais groupée, sur accord : `CDC-1` à `CDC-8` avant (`57bdf70`) et après, `WEB-1` à `WEB-8`, `HE-1`, `SG-3`, `PR-1`, `PR-9`, `ORC-1`. Ensuite, le site : son arborescence (`#244`) et son outil (`#256`, `#257`) restent à faire. Les lire avant de proposer un plan.

## 4. Repères de la suite (28 skills, 109 composants, 48 fiches)
- **Aiguillage & portes** : `start-here` (Porte 0, `portes-par-etape.md`, `porte.py`), `orchestrateur` (`check_lots.py`), `product-spec-docs` (specs 00–04, documentation vivante, reprise humaine).
- **Audits (4 rôles distincts)** : `full-project-audit` (360°), `ux-fundamentals-audit` (F01–F10), `design-excellence-review` (critique DA positive), `blind-journey-audit` (prompt externe sans accès code).
- **Design & front** : `ux-ui-design` (Porte 3), `ux-art-direction` (Porte 2), `brand-ui-redesign` (6 portes internes distinctes), `ux-forms-navigation`, `ux-dataviz-admin`, `ux-motion-design`, `ux-component-library`, `ux-feedback-module`.
- **Ingénierie, conformité & livrables** : `project-discovery-validation` (Porte 1), `api-data-architecture`, `clean-code-security`, `qa-perf-observability` (Porte 4), `release-deployment` (Porte 6), `maintenance-incident`, `oss-governance`, `legal-compliance` (Porte 5), `seo-geo`, `presentation-html`, `decision-reporting`, `academic-writing`, `synthetic-data`.

## 5. Pièges connus & commandes rapides
- Catalogue du site et index du skill alignés à **109** le 22 décembre. Après toute modification de `catalog.js` : `python scripts/index_components.py --fix`. Les 21 briques de page (`nav-*`, `hero-*`, `footer-*`) ont chacune leur `catalogue.jsonl` dans leur dossier et ne comptent pas dans les 109.
- `website/composants/treemap-drill/treemap.js` : sur `main`, `render()` remplace `canvasEl.innerHTML` sans restaurer le focus clavier (corrigé sur `dev`).
- Auto-publication Netlify : dernier état connu `"locked": true` (à vérifier avant toute mise en ligne).

## 6. Décisions en attente (regroupées)
0. Campagne unique d'essais, sur accord seulement : cas relus face aux skills nettoyés ; régler `--budget-total` avec `--dry-run`.
0 bis. Avant le site : `.agents/profile.md` dit encore « Galerie d'Épreuve » retenue, alors qu'aucune charte n'est validée (§ 3) et que le hero doit être allégé.
1. Choisir les prochains chantiers **skills** éventuels (ex. évals avec juge IA sur `presentation-html`/`orchestrateur`/`#259`, gabarits du cahier des charges `#260`, ou reprise humaine à froid `#225`).
2. Après stabilisation des skills : reprendre **DA, logo, sitemap et vitrine `website/`** en appliquant intégralement les skills maison.
3. Déverrouiller et fusionner sur `main` uniquement après validation explicite d'Axel.
