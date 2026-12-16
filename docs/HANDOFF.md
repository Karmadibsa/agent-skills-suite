# Passation — Agent Skills Suite

Mise à jour du 15 décembre 2026. À lire en premier par toute nouvelle session qui reprend le projet.

## Avancement vitrine, Motion Design System & Connaissances (15 décembre 2026, branche `dev`)

- **Skill `ux-motion-design` `1.9.0` (`#180`)** : ajout de la philosophie officielle (*interface vivante, continue et réactive sans devenir un obstacle*), des **3 profils** (`Sobre — Utilitaire`, `Équilibré — Standard`, `Expressif — Immersif`), des **16 notions techniques** (Scroll, Layout/FLIP, Interaction, Physique, Chorégraphie, Continuité `Interruptible`/`Reversible Motion`), des **10 paramètres** du Motion Design System, des **6 technologies** (CSS Animations, Intersection Observer, View Transition API, WAAPI, Motion, GSAP — aucune imposée) et des critères WCAG `2.3.3 / 2.2.2 / 2.3.1`.
- **Accueil & Atelier `/composants/` sur `dev` (`#227`, `#180`, `#184`)** :
  - Accueil épuré en **3 actes sobres** (palette papier minéral `#F7F6F2` + vermillon-encre retenu, zéro carte ni surtitre, commande CLI lisible + lien prompt, comparateur rideau pleine largeur ouvert par défaut, liste des 26 skills filtrable sur 4 essentiels).
  - Bouton **Studio** retiré de l'en-tête global des 3 pages ; l'option `Typo & formes` reste disponible uniquement dans la barre de styles de `/composants/`.
  - `/composants/` en **Atelier plein cadre** (80 composants à taille réelle, bouton `↻ Rejouer l’apparition`, 6 DA contrastées dont `Liquid Glass` vs `Organique & Gooey`).
- **Manuel `/connaissances/` étoffé (`#123`, `#228`)** : passé à **48 fiches sourcées** (39 principes, 9 conseils) classées en **8 chapitres `<details>` repliés par défaut**, couvrant l'ensemble des 6 cahiers RAG `docs/connaissances/01..06` (Gestalt/saillance, typo cognitive + WCAG `1.4.12`, 5 temps + INP + anti-flicker, wayfinding, i18n/RTL, confiance calibrée & vérité sur les couleurs, anti-patterns UX, matières optiques, patrons des 14 dépôts `#229`, Motion Design System, concurrence/pipelines sans doublon, prévisions/RAM 3 clichés/FinOps/builds, interfaces & observabilité IA, marque DBA & preuves humaines vs LLM, gouvernance à 3 paliers).
- **Report acté** : l'étoffement de nouveaux composants (`#67`, `#183`, `#178`–`#184`) est volontairement gardé pour une étape ultérieure.
- **Point ouvert (`#124`)** : le bouton `Studio` (`#mix`, `studio.js`, posé expérimentalement dans l'en-tête sur `dev` en `9d19a10`) attend confirmation du propriétaire (le retirer de la barre du haut pour ne garder que les 6 styles dans `/composants/`, ou le conserver).

## Priorités du 15 décembre 2026

Le travail sur les skills prime. La suite compte désormais **26 skills** consolidés et vérifiés (plus les évolutions **`#240`** sécurité/minimisation, **`#239`** reprise/audit/refonte et le 4e exemple autonome `trace-waterfall.html` prêts sur la branche `feat/reprise-audit-refonte-239`, en attente de fusion dans `dev`/`main`). La direction graphique de la vitrine n’est pas validée et les essais visuels restent sur `dev`. La [revue de seo-geo](audit/2026-12-15-revue-seo-geo.md), le [triage sécurité Snyk](audit/2026-12-15-securite-skills-snyk.md) et l'[audit final de consolidation](audit/2026-12-15-audit-consolidation-26-skills.md) font foi. Lancer `python scripts/check_skills.py --strict` pour structure et liens locaux, `node --test scripts/test_feedback_security.mjs` pour `PRIV-FEEDBACK`, `node scripts/test_exemples.mjs` pour les quatre exemples autonomes et `node scripts/test_reprise.mjs` pour les guides autonomes. Les chiffres historiques des sections 1 et 2 ci-dessous ont été actualisés au format 26 skills.

## Mouvement et vitrine du 14 décembre 2026

L’accueil propose Volume, Encres et Lettres. La géométrie WebGL est générée sur l’appareil, sans animation permanente. Les commandes de rotation restent accessibles au clavier, et sans WebGL la scène Encres prend le relais. Les trois pages principales partagent `edition.css` et `studio.js`.

Le Studio applique une des six directions et permet de remplacer séparément les titres et les formes. La clé locale `ass-studio-v1` conserve ces trois choix. Le catalogue peut produire une consigne courte ou détaillée, en reprenant aussi les conseils sélectionnés. Les champs propres à chaque démo restent en mémoire sur la page en cours. Tester avec `node scripts/smoke_site.mjs --knowledge --journey`. Le modèle de texte commun est dans `shared/skill-preamble.md`, synchronisé avec `python scripts/check_skills.py --fix`.

Le profil distingue la transition de vue et l’entrée en cascade. Le choix peut être automatique, à valider ou immédiat. `ux-ui-design` évalue les deux à la création d’écran. Cas TR-19 et TR-20. Lors d’un essai indépendant sur une galerie sans mention d’animation, le skill a proposé un agrandissement de l’estampe et le cartel immédiat. Les fiches C4 et C5 du manuel proposent des exemples rejouables et rejoignent la sélection de connaissances (#123, #189, #222). Vérifier avec `node scripts/smoke_site.mjs --knowledge`. La prochaine étape concerne l’association d’une sélection de composants avec un style et une intention de mouvement, en conservant la possibilité de les modifier séparément.

Le premier parcours commun est disponible. Depuis le manuel, ajouter des connaissances, puis sélectionner des composants. Dans « Composer la consigne », cocher les fiches à joindre et relire le résultat. Les composants et connaissances sont mémorisés localement. Le style et les personnalisations restent propres à la page ouverte.

## Mise à jour locale du 14 décembre 2026

Priorité au skill. La refonte du parcours de sélection sur la vitrine reste une étape ultérieure. La suite comprend 25 skills et 117 fiches distinctes. Le mode E de `ux-component-library` 1.3.0 compare des solutions sur la même tâche. Ouvrir [l’atelier](../skills/ux-component-library/assets/atelier.html) en local ou lire sa [fiche](../skills/ux-component-library/references/07-demonstration-en-contexte.md). La recherche locale couvre 80 entrées de catalogue et 3 scènes indépendantes. Les idées de la fiche 06 ne sont pas des démos validées.

Après modification de `website/composants/catalog.js`, lancer `python scripts/index_components.py --fix`. Vérifier avec `python scripts/test_check_selection.py` et `node scripts/test_component_studio.mjs` (Playwright, variable SMOKE_CHANNEL=chrome si nécessaire). Les issues #220 et #221 suivent le reflet commun et la détection des clés dupliquées. Les scénarios TR-18, CL-7 et CL-8 ont été préparés en simulation. Leur déclenchement réel par un modèle reste à mesurer. Aucun déploiement ni remplacement des installations utilisateur.

## Mise à jour locale des 12 et 13 décembre 2026

La version de travail contient 25 skills, 115 fiches de référence distinctes et 80 démos. Les issues GitHub #190 à #219 suivent les constats et les validations restantes. Le [rapport d’audit](audit/2026-12-12-fondamentaux-interfaces.md) décrit le routage, les 29 signaux de mouvement, la recette du catalogue et les limites des vérifications. `ux-fundamentals-audit` 1.1.0 couvre les passages entre écrans et complète `full-project-audit`. L’inventaire séparé et le mode strict laissent 12 contrôles ouverts sur 32 applicables pour la fiche Plan de salle. Tests ciblés avec `node scripts/smoke_site.mjs --flows --journey --charts` et `node --test scripts/test_motion_times.mjs`. Les notes du 10 décembre ci-dessous décrivent l’état antérieur, notamment pour l’installation locale et la publication.

## 1. Repères historiques et règles de publication

- **Dépôt** : https://github.com/Karmadibsa/agent-skills-suite.
- **Branches** : `main` (`2eaf15c`) porte la livraison des 26 skills ; `dev` porte les essais expérimentaux de vitrine ; `feat/reprise-audit-refonte-239` regroupe `#240` (`SEC-AUDIT-REDACT`, `PRIV-FEEDBACK`, `TRUST-INPUT`), `#239` (reprise/audit/refonte) et l'audit de consolidation `#121` (ne fusionner ni pousser sur `main` qu'avec accord explicite du propriétaire).
- **26 skills** au format `agentskills.io` + **6 cahiers RAG** (`docs/connaissances/01..06`, `#228`) + **94 cas d'évaluation YAML automatisés** (`evals/cases/*.yaml`) et **4 exemples autonomes testés au clavier** (`decision`, `brouillon`, `interruption`, `trace-waterfall`).
- **Piliers maîtres symétriques** : `ux-ui-design` (`3.11.0`, interface & anti-slop, signatures `S31` Interface Potemkine, `S32` Rayons non concentriques, `S33` Identités clichés IA, boucle browser QA en 5 passes, anti-flicker `150–300 ms`) et `clean-code-security` (`2.3.0`, code, sécurité & ingénierie) disposent chacun d'une table de routage vers leurs spécialistes.
- **Installation locale** : déjà resynchronisée dans `~/.claude/skills/` depuis `skills/`.
- **Site** (`website/`). La direction visuelle du 14 décembre est expérimentale sur dev et reste à revoir. La navigation est dans l’en-tête. Le composant d’encoche reste disponible au catalogue. Dernier état connu de l’auto-publication Netlify, verrouillée.
  - **Accueil** : ouverture courte sans bouton passer, toile de fond vivante `<canvas id="hero-canvas">`, mot rotatif mesuré, section `[01]` Avant/Après avec **6 vraies captures 1440×900 WebP** + curseur rideau et visionneuse `<dialog>`, barre segmentée `175 000 mots`, échelle `N1 → N6` sur une ligne, accordéon des 24 skills et 2 packs CLI ciblés ; supporte `?da=<id>` (`da-themes.css`) pour restyler tout le site en direct dans chacune des 10 DA.
  - La collection comprend 80 composants et six directions artistiques à essayer.
  - **Connaissances** (`website/connaissances/`) : sur `main`, 14 fiches initiales (`11` principes + `3` conseils) ; sur **`dev`**, manuel complet de **48 fiches sourcées** (`39` principes, `9` conseils) en **8 chapitres `<details>` repliés par défaut** couvrant `docs/connaissances/01..06`, avec modale `<dialog>` d'inspection des sources, tableaux de référence, bouton « Copier pour mon IA », panier multi-fiches et renvoi vers `/composants/#styles-da`.
  - **Module « Bug ou idée ? »** (`website/feedback/`) : actif en local ou avec `?retours=1`.
- **GitHub Issues** : 177 issues classées le 7 déc. 2026 sous 4 jalons (`M1`..`M4`) et labels `P0-maintenant` / `P1-prochain` / `P2-backlog` + domaines ; `#3` fermée comme livrée.
- **Licence** : contenus en CC BY-NC-SA 4.0 (usage non commercial, licence commerciale sur demande par issue), scripts et code du site en MIT, nom et logo réservés.

## 2. Les 26 skills

| Skill | Rôle |
| --- | --- |
| `start-here` | Point d'entrée (`1.9.0`) : diagnostic, profil `.agents/profile.md`, protocole de reprise/audit/refonte (`reprise-audit-refonte.md`), gouvernance des sources (`gouvernance-connaissances.md`), index `index-fiches.md` |
| `project-discovery-validation` | Cadrage produit, anti-complaisance, roadmap, prototypes HTML |
| `product-spec-docs` | Spécifications, règles métier, Gherkin, ADR, reprise à froid (`03`), lots |
| `ux-ui-design` | Socle UX : registre 00B, modes de surface (`16`), socle positif (`18`), packs sectoriels (`19`), `slop_check.mjs` et `code_check.mjs` (`K1–K30`) |
| `ux-forms-navigation` | Formulaires, navigation, listes, kanban, mobile/desktop |
| `ux-dataviz-admin` | Graphiques, dashboards, back-office, échelles stats & contrats KPI (`11`) |
| `ux-art-direction` | Identité visuelle, signature propre, monde visuel et planches `docs/da/planches.html` (`07`), `tirage_direction.mjs` |
| `brand-ui-redesign` | Refonte globale de zéro **marque + interface** (`1.4.0`) en 6 portes : conservation `REDESIGN-01`, plateforme de marque, logo SVG, sémiotique, planches, design system, maquettes HTML et migration `MIG-01` |
| `ux-fundamentals-audit` | Audit indépendant des fondamentaux d'interface (`1.2.0`), transitions aller/retour orientées et baseline de caractérisation avant/après |
| `design-excellence-review` | Revue positive indépendante en lecture seule (`1.3.0`) : 8 principes maison (`DER-01..08`), originalité (`ORI-01`), évaluation d'opportunité de refonte et rendu réel |
| `ux-feedback-module` | Module « Bug ou idée ? » minimisé (`2.0.0`, `PRIV-FEEDBACK`), allowlist à la source, opt-in diagnostic borné, mode recette par un testeur |
| `ux-motion-design` | Motion design (`1.9.0`) : philosophie vivante sans obstacle, 16 notions, 10 paramètres, 3 profils (Sobre / Équilibré / Expressif), 6 technologies et recettes sans dépendance |
| `ux-component-library` | Bibliothèque de composants (`website/composants/`) : `tokens.css`, format et recette (`02`), refonte/adaptation depuis un existant ou un autre skill (`04`, Mode D), `check_components.py` |
| `api-data-architecture` | Schéma, migrations, API, RGPD, transactions ACID |
| `clean-code-security` | KISS, SOLID mesuré, OWASP, agent IA en production (`05`), automates et précision numérique (`06`) |
| `qa-perf-observability` | Tests, Core Web Vitals, observabilité, checklist avant lancement |
| `full-project-audit` | Audit 360° (`2.7.0`, `ciblé` / `exploratoire` / `exhaustif`, Périmètre × Profondeur × Mandat), expurgation `SEC-AUDIT-REDACT`, audit orienté transformation `AUDIT-TRANSFO` et matrice unités × contrôles |
| `release-deployment` | SemVer, CI, rollback, recette par testeur |
| `maintenance-incident` | Incidents, sauvegarde manuelle |
| `oss-governance` | Licences, dépendances, SECURITY.md |
| `legal-compliance` | Mentions légales, RGPD et cookies, CGU, CGV, droit à l'image |
| `seo-geo` | SEO technique vérifiable (`1.0.1`) : HTML indexable, canoniques, `robots.txt` (recherche vs entraînement IA), `Schema.org` 1:1 et statut `[N6]` de `llms.txt` |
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
  node --test scripts/test_feedback_security.mjs
  node --test scripts/test_motion_times.mjs
  node scripts/test_exemples.mjs
  node scripts/test_reprise.mjs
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
| Basse | Catalogue `M4` | 80 / 80 composants disponibles en démo dans l'Atelier plein cadre (`dev`) ; l'étoffement vers de nouveaux composants (`#67`, `#183`) est noté et remis à une étape ultérieure. |
