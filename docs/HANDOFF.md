# Passation — Agent Skills Suite

Mise à jour : 10 décembre 2026. À lire en premier par toute nouvelle session (autre compte, autre assistant) qui reprend le projet.

## 1. Où on en est

- **Dépôt** : https://github.com/Karmadibsa/agent-skills-suite.
- **Branches** : `dev` avance depuis `2b2a9d4` (travailler sur `dev`, ne fusionner ni pousser sur `main` qu'avec accord explicite du propriétaire).
- **24 skills**, **111 fichiers de référence distincts** (hors 4 copies synchronisées du registre `00B` et index généré `index-fiches.md`), **180 925 mots** (bloc commun compté une fois).
- **Piliers maîtres symétriques** : `ux-ui-design` (`3.11.0`, interface & anti-slop, signatures `S31` Interface Potemkine, `S32` Rayons non concentriques, `S33` Identités clichés IA, boucle browser QA en 5 passes, anti-flicker `150–300 ms`) et `clean-code-security` (`2.3.0`, code, sécurité & ingénierie) disposent chacun d'une table de routage vers leurs spécialistes.
- **Installation locale** : déjà resynchronisée dans `~/.claude/skills/` depuis `skills/`.
- **Site** : `website/` (statique), direction artistique **Galerie Startup** sombre par défaut + bascule clair/sombre par **Révélation circulaire ancrée au geste** et **transitions fluides entre écrans** (`@view-transition`), **dock en encoche strictement centré en bas** à contraste inversé avec **pastilles liquides gooey** (étirement de surface au glissement) et libellés agrandis au survol + **bulle satellite Thème tout en bas à droite**, domaine `agent-skills-suite.am-creative.fr` sur Netlify (**auto-publication actuellement verrouillée `locked: true`** côté Netlify).
  - **Accueil** : ouverture courte sans bouton passer, toile de fond vivante `<canvas id="hero-canvas">`, mot rotatif mesuré, section `[01]` Avant/Après avec **6 vraies captures 1440×900 WebP** + curseur rideau et visionneuse `<dialog>`, barre segmentée `175 000 mots`, échelle `N1 → N6` sur une ligne, accordéon des 24 skills et 2 packs CLI ciblés ; supporte `?da=<id>` (`da-themes.css`) pour restyler tout le site en direct dans chacune des 10 DA.
  - **Bibliothèque de composants & Studio DA** (`website/composants/`) : **76 / 76 composants prêts** (ajouts `notch-dock` #74, `corner-cutout-card` #75 et `gooey-menu` #76 *Liquid Design / Metaballs*), **personnaliseur strictement contextuel**, ET onglet **« 10 Styles & DA (site live) »** (`#styles-da` / `#da-<id>`) qui affiche le vrai site vitrine dans chaque direction artistique avec l'analyse *Pourquoi ça fonctionne*, *Ce qui le rend spécial*, *Comment c'est construit*, *Limites* et brief IA prêt à copier.
  - **Connaissances** (`website/connaissances/`) : **11 Principes fondamentaux** (`01`–`11`, dont `06` *Révélation circulaire & Transitions fluides* et `11` *Interface Potemkine S31*) et **3 Conseils pratiques** (`C1`–`C3`), éditorial sans cartes avec champ de recherche bordé, modale `<dialog>` d'inspection des sources cliquables, bouton « Copier pour mon IA » et renvoi vers `/composants/#styles-da`.
  - **Module « Bug ou idée ? »** (`website/feedback/`) : actif en local ou avec `?retours=1`.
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
| Haute | Aperçu local & retours fins | Lancer `start.bat` (`http://localhost:8080/`), contrôler la vitrine Galerie Startup (mode sombre/clair, Dynamic Island, 6 DA sur `/composants/`, Principes/Conseils sur `/connaissances/`), puis valider avant push sur `main`. |
| Haute | Déverrouiller publication Netlify `main` | Constat le 9 déc. 2026 : le déploiement `6b18fcac0ea669799006fc7d` (`2b2a9d4`) est `ready` sur `agent-skills-suite.am-creative.fr`, **mais `"locked": true`**. Déverrouiller l'auto-publication dans Netlify > Deploys avant le prochain push `main`. |
| Haute | Évals réelles Claude Code (`#8` & `#32`) | Jouer `python scripts/run_evals.py` + `python scripts/compare_skills.py --taches archiflux,gestia --variantes aucun,actuels,prompt-expert,suite --ref-git 43a2c6c` après reset du quota (11 déc. 20h) pour mesurer le saut qualitatif et tokens sur *Archiflux* & *Gestia*. |
| Moyenne | Page dédiée « Avant / Après » | Comparatif visuel avec vraies captures (*sans suite* vs *avec suite* sur mêmes prompts). |
| Moyenne | Consolidation & vagues `M3` (`#121`) | Appliquer le plan de regroupement en 8 grappes de `docs/roadmap-consolidation.md` (§3) et fermer avec accord les issues déjà livrées. |
| Basse | Catalogue `M4` | 73 / 73 composants de la bibliothèque initiale livrés en démo ; ajouter de nouveaux composants selon les besoins réels. |
