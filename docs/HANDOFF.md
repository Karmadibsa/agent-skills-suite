# Passation — Agent Skills Suite

Mise à jour : 7 décembre 2026. À lire en premier par toute nouvelle session (autre compte, autre assistant) qui reprend le projet.

## 1. Où on en est

- **Dépôt** : https://github.com/Karmadibsa/agent-skills-suite.
- **Branches** : travail sur `dev` (commits locaux en attente de validation avant avance rapide sur `main` et push **uniquement quand le propriétaire le demande**).
- **24 skills**, **107 fichiers de référence distincts** (hors 4 copies synchronisées du registre `00B` et index généré `index-fiches.md`), **174 795 mots** (bloc commun compté une fois).
- **Installation locale** : penser à resynchroniser `~/.claude/skills/` depuis `skills/` après les ajouts (`brand-ui-redesign`, `design-excellence-review` et nouvelles fiches).
- **Site** : `website/` (statique), direction éditoriale claire + thème sombre, domaine `agent-skills-suite.am-creative.fr` sur Netlify.
  - **Connaissances** : `website/connaissances/` (index éditorial en lignes dépliables de 13 fiches reliées aux vrais composants démonstrateurs, dont sémiotique `#92` et `#123`), relié au menu et au sitemap.
  - **Bibliothèque de composants** : `website/composants/` (page « Composants », encore `noindex` en attente de `#7`), **73 / 73 composants prêts** branchés sur `tokens.css` (`#1`), panneau natif `<dialog>` avec transition d'élément partagé, 0 constat `code_check.mjs` (`#2`), bascule thème et sélecteur `--ui-accent` (`#6`).
  - **Module « Bug ou idée ? »** : `website/feedback/`, actif en local ou avec `?retours=1`.
- **GitHub Issues** : 177 issues classées le 7 déc. 2026 sous 4 jalons (`M1`..`M4`) et labels `P0-maintenant` / `P1-prochain` / `P2-backlog` + domaines ; `#3` fermée comme livrée.
- **Licence** : contenus en CC BY-NC-SA 4.0 (usage non commercial, licence commerciale sur demande par issue), scripts et code du site en MIT, nom et logo réservés.

## 2. Les 24 skills

| Skill | Rôle |
| --- | --- |
| `start-here` | Point d'entrée : diagnostic, profil `.agents/profile.md` (rigueur, détail, domaines/supports), gouvernance des sources (`gouvernance-connaissances.md`), index `index-fiches.md` |
| `project-discovery-validation` | Cadrage produit, anti-complaisance, roadmap, prototypes HTML |
| `product-spec-docs` | Spécifications, règles métier, Gherkin, ADR, reprise à froid (`03`), lots |
| `ux-ui-design` | Socle UX : registre 00B, modes de surface (`16`), socle positif (`18`), packs sectoriels (`19`), `slop_check.mjs` et `code_check.mjs` (`K1–K30`) |
| `ux-forms-navigation` | Formulaires, navigation, listes, kanban, mobile/desktop |
| `ux-dataviz-admin` | Graphiques, dashboards, back-office, échelles stats & contrats KPI (`11`) |
| `ux-art-direction` | Identité visuelle, signature propre, monde visuel et planches `docs/da/planches.html` (`07`), `tirage_direction.mjs` |
| `brand-ui-redesign` | Refonte globale de zéro en 6 portes : diagnostic, plateforme de marque, logo SVG, sémiotique, planches, design system, maquettes HTML et migration |
| `design-excellence-review` | Revue positive indépendante en lecture seule : 8 principes maison (`DER-01..08`), originalité (`ORI-01`) et rendu réel |
| `ux-feedback-module` | Module « Bug ou idée ? », mode recette par un testeur |
| `ux-motion-design` | Motion design : niveaux sobre / expressif / spectaculaire, recettes sans dépendance |
| `ux-component-library` | Bibliothèque de composants (`website/composants/`) : `tokens.css`, format et recette (`02`), refonte/adaptation depuis un existant ou un autre skill (`04`, Mode D), `check_components.py` |
| `api-data-architecture` | Schéma, migrations, API, RGPD, transactions ACID |
| `clean-code-security` | KISS, SOLID mesuré, OWASP, agent IA en production (`05`), automates et précision numérique (`06`) |
| `qa-perf-observability` | Tests, Core Web Vitals, observabilité, checklist avant lancement |
| `full-project-audit` | Audit 360° (`ciblé` / `exploratoire` / `exhaustif`), inventaire reproductible et matrice unités × contrôles |
| `release-deployment` | SemVer, CI, rollback, recette par testeur |
| `maintenance-incident` | Incidents, sauvegarde manuelle |
| `oss-governance` | Licences, dépendances, SECURITY.md |
| `legal-compliance` | Mentions légales, RGPD, cookies, CGU, CGV, droit à l'image |
| `presentation-html` | Pitchs et soutenances HTML, moteur `assets/starter.html` 1.3 et recette `assets/recette.mjs` |
| `decision-reporting` | Documents pour décideur : Minto et SCQA, mémo de décision, gabarit A4 |
| `academic-writing` | Écrits académiques : matrice des consignes, APA 7, gabarit Word, intégrité |
| `synthetic-data` | Fausses données cohérentes : distributions, invariants, graine reproductible |

## 3. Règles de fonctionnement du dépôt

- **Bloc commun** : source unique `shared/skill-preamble.md`, recopié par `python scripts/check_skills.py --fix`.
- **Registre 00B** : source unique `skills/ux-ui-design/references/00B-registre-central-regles.md` (4 copies régénérées par `--fix`, unicité des IDs contrôlée).
- **Roadmap & pipeline d'intégration** : voir `docs/roadmap-consolidation.md` (arbitrage `#121` et pipeline en 6 étapes pour les vagues `M3`).
- **Vérifications avant tout commit** :
  ```bash
  python scripts/check_skills.py --fix
  python scripts/check_skills.py --strict
  python scripts/check_skills.py --budget
  python scripts/test_check_skills.py
  python scripts/check_components.py
  python scripts/test_check_evals.py
  python scripts/check_evals.py --couverture
  node skills/ux-ui-design/scripts/code_check.mjs website/composants website/connaissances
  ```
- **Ne jamais pousser ni fusionner sur `main` sans accord explicite du propriétaire.**

## 4. Reste à faire (prioritaire)

| Priorité | Tâche | Détail |
| --- | --- | --- |
| Haute | Aperçu local & validation `#7` | Lancer `start.bat` (http://localhost:8080), inspecter `/connaissances/` et les 73 démos de `/composants/` (thème clair/sombre, sélecteur `--ui-accent`, panneau modal morphing). Ensuite : retirer `noindex` de `composants/index.html` et l'ajouter à `sitemap.xml` |
| Haute | Débloquer publication Netlify `main` | Dans Netlify > Deploys : vérifier branche `main`, publication non verrouillée, publish `website` |
| Haute | Évals réelles Claude Code (`#8` & `#32`) | Jouer `python scripts/run_evals.py` + `python scripts/compare_skills.py --taches archiflux,gestia --variantes aucun,actuels,prompt-expert,suite --ref-git 43a2c6c` après reset du quota (11 déc. 20h) pour mesurer le saut qualitatif et tokens sur *Archiflux* & *Gestia* |
| Moyenne | Consolidation & vagues `M3` (`#121`) | Appliquer le plan de regroupement en 8 grappes de `docs/roadmap-consolidation.md` (§3) et fermer avec accord les issues déjà livrées |
| Basse | Catalogue `M4` | 73 / 73 composants de la bibliothèque initiale livrés en démo ; ajouter de nouveaux composants selon les besoins réels |
