# Agent Skills Suite

Des skills au format ouvert [agentskills.io](https://agentskills.io) pour encadrer les assistants IA de développement (Claude Code, Cursor, Codex, Gemini CLI…) à chaque étape d'un projet : de l'idée à la production, sur un projet neuf comme sur un dépôt existant.

Site : [agent-skills-suite.am-creative.fr](https://agent-skills-suite.am-creative.fr/)

Contenus sous CC BY-SA 4.0, code et scripts sous MIT. Les assistants, hébergeurs et services tiers peuvent avoir leurs propres coûts.

## Pourquoi

Sans cadre, un assistant IA a tendance à :

- **valider toutes les idées** sans vérifier leur utilité ni leur coût ;
- **coder dans le désordre**, des écrans avant les règles métier et le modèle de données ;
- **produire du « slop »** : interfaces génériques, faux KPI, contrastes insuffisants ;
- **laisser de la dette** : fichiers morts, entrées non validées, tests absents, résultats annoncés mais jamais exécutés.

Chaque skill donne à l'assistant un workflow, des garde-fous et des références étiquetées par niveau de preuve, sans imposer de style graphique.

## Comment l'utiliser, en 3 étapes

**1. Installer la suite dans votre projet.** Ouvrez un terminal dans le dossier du projet et collez :

```bash
npx skills add Karmadibsa/agent-skills-suite
```

Pas de terminal ou pas de Node.js : voir [Installation](#installation) pour copier les dossiers à la main.

**2. Demander à votre assistant de démarrer.** Ouvrez votre assistant IA dans ce projet (Claude Code, Cursor, Codex…) et envoyez :

> Utilise le skill start-here.

**3. Suivre ses recommandations.** Il regarde où en est le projet, pose au plus trois questions, puis vous dit quoi faire ensuite et vous donne la phrase à copier. Vos choix sont retenus dans `.agents/profile.md`.

**Vous utilisez ChatGPT ou Gemini dans le navigateur, sans installation ?** Sautez l'étape 1 et envoyez plutôt :

> Lis https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/start-here/SKILL.md et applique-le à mon projet. Mon projet : [description]. Quand tu recommandes un autre skill, lis son SKILL.md dans le même dépôt avant de l'appliquer.

La [vitrine](https://agent-skills-suite.am-creative.fr/) propose un prompt prêt à copier pour la plupart des skills, dans les deux versions (installé ou non).

Le profil projet règle la suite pour ce projet : rigueur (`légère`, `standard`, `stricte`), budget d'infrastructure, données sensibles, module de retours, conventions. Tous les skills le lisent au démarrage. Modèle : [skills/start-here/references/profile-template.md](skills/start-here/references/profile-template.md).

## Les 28 skills

| Skill | À utiliser pour |
| --- | --- |
| [start-here](skills/start-here/SKILL.md) | Point d'entrée : diagnostic du projet, profil, choix du skill suivant |
| [orchestrateur](skills/orchestrateur/SKILL.md) | Brief vers cahier des charges, puis lots liés chacun à un skill, pour de petits modèles ; relais vers un modèle fort |
| [project-discovery-validation](skills/project-discovery-validation/SKILL.md) | Challenger une idée ou une fonctionnalité, analyser l'existant, construire la roadmap |
| [product-spec-docs](skills/product-spec-docs/SKILL.md) | Spécifications, guides métier, aide intégrée et passation sans IA |
| [ux-ui-design](skills/ux-ui-design/SKILL.md) | Socle de toute interface : workflow, registre des règles, cognition, accessibilité WCAG 2.2, socle positif d'excellence, anti-slop vérifiable (`slop_check.mjs`, `code_check.mjs`), gabarits |
| [ux-forms-navigation](skills/ux-forms-navigation/SKILL.md) | Formulaires, modales, navigation, listes, kanban, adaptation mobile et desktop |
| [ux-dataviz-admin](skills/ux-dataviz-admin/SKILL.md) | Graphiques, dashboards, back-office, performance perçue |
| [ux-art-direction](skills/ux-art-direction/SKILL.md) | Identité visuelle, monde visuel et planches d'ambiance, charte, refonte esthétique, briefs visuels |
| [brand-ui-redesign](skills/brand-ui-redesign/SKILL.md) | Refonte globale de zéro en 6 portes : diagnostic, plateforme de marque, logo SVG, sémiotique, planches, design system, maquettes HTML et migration |
| [ux-fundamentals-audit](skills/ux-fundamentals-audit/SKILL.md) | Vérification de bout en bout des parcours, sécurité des actions, accessibilité, divulgation progressive, transitions et retour |
| [blind-journey-audit](skills/blind-journey-audit/SKILL.md) | Audit à l'aveugle : prompt autonome décrivant le parcours réel écran par écran, donné à une IA externe sans accès, puis tri des retours par gravité |
| [design-excellence-review](skills/design-excellence-review/SKILL.md) | Revue indépendante en lecture seule de l'excellence en design (8 principes maison, originalité, rendu réel) |
| [ux-feedback-module](skills/ux-feedback-module/SKILL.md) | Module de retours contextuels « Bug ou idée ? » |
| [ux-component-library](skills/ux-component-library/SKILL.md) | Choisir des composants par usage, comparer des variantes sobres et expressives, essayer les [trois scènes hors ligne](skills/ux-component-library/references/07-demonstration-en-contexte.md) ou adapter un composant |
| [ux-motion-design](skills/ux-motion-design/SKILL.md) | Motion design : niveau d'intensité (sobre, expressif, spectaculaire), système de mouvement, effets « start-up » sans dépendance, accessibilité et fluidité |
| [api-data-architecture](skills/api-data-architecture/SKILL.md) | Schéma de données, migrations, contrats d'API, RGPD |
| [clean-code-security](skills/clean-code-security/SKILL.md) | Écrire et sécuriser le code : architecture simple, OWASP, secrets, hygiène Git |
| [qa-perf-observability](skills/qa-perf-observability/SKILL.md) | Tests, Core Web Vitals, sobriété, logs sans données personnelles |
| [full-project-audit](skills/full-project-audit/SKILL.md) | État des lieux 360° d'un dépôt, en lecture seule, avec plan de remédiation |
| [release-deployment](skills/release-deployment/SKILL.md) | Versions SemVer, builds reproductibles, déploiement et rollback |
| [maintenance-incident](skills/maintenance-incident/SKILL.md) | Incidents, bugs en production, sauvegardes et restauration |
| [oss-governance](skills/oss-governance/SKILL.md) | Licences, dépendances, SECURITY.md, CODEOWNERS |
| [presentation-html](skills/presentation-html/SKILL.md) | Pitchs et soutenances en HTML : structure assertion-preuve, animations par étapes, mode présentateur, deuxième écran, chrono par intervenant, moteur prêt à l'emploi |
| [decision-reporting](skills/decision-reporting/SKILL.md) | Documents pour un décideur (COMEX, direction, client) : conclusion d'abord, mémo de décision, rapport d'avancement, version direction d'un audit, gabarit A4 imprimable |
| [academic-writing](skills/academic-writing/SKILL.md) | Mémoires, rapports et livrables notés : consignes et grille, plan, sources vérifiées, APA 7, gabarit Word et vérification avant dépôt, intégrité |
| [synthetic-data](skills/synthetic-data/SKILL.md) | Fausses données cohérentes et reproductibles pour démos, tests, captures et jeux d'évaluation, sans aucune vraie personne |
| [seo-geo](skills/seo-geo/SKILL.md) | Vérifier les pages indexables, les données structurées et les préférences d’exploration des robots |
| [legal-compliance](skills/legal-compliance/SKILL.md) | Mentions légales, RGPD et cookies, CGU, CGV : projets de documents sourcés et mise en place dans le site (ne remplace pas un avocat) |

`start-here` s'appuie sur un index généré de toutes les fiches ([skills/start-here/references/index-fiches.md](skills/start-here/references/index-fiches.md)) pour désigner non seulement le skill, mais la fiche précise à charger. L'index cite aussi quelques skills externes facultatifs (animation, goût visuel), à installer seulement si besoin.

Parcours type d'un projet neuf : discovery → spec → UX/UI, données/API, code → QA → release. Rien n'est obligatoire : chaque skill fonctionne seul. Si un livrable amont manque (spécification, lots, règles), le skill le reconstitue depuis le code, le marque `[N6] À CONFIRMER` et continue.

## Nouveautés

- **Auditer un site par son adresse**, avec ou sans le code : [`full-project-audit`](skills/full-project-audit/references/03-audit-a-partir-d-une-adresse.md).
- **Construire et tester une arborescence** de site : [`ux-forms-navigation`](skills/ux-forms-navigation/references/14-construire-et-tester-une-arborescence.md).
- **Recette des cookies et traceurs** (avant choix, refus, accord, retrait) : [`legal-compliance`](skills/legal-compliance/references/06-recette-cookies-et-traceurs.md).
- **Choisir et lire les outils de mesure** (vitesse, accessibilité, sobriété) : [`qa-perf-observability`](skills/qa-perf-observability/references/05-choisir-et-lire-les-outils-de-mesure.md).

Pour transmettre un projet sans dépendre de l’historique d’un assistant, essayez aussi le [pilote de reprise humaine](skills/product-spec-docs/assets/reprise/README.md) : un cas de panne reproductible, quatre guides hors ligne et un export Markdown ou PDF.

## La vitrine

Le site présente aussi une [bibliothèque de 109 composants](https://agent-skills-suite.am-creative.fr/composants/), avec un studio de styles et un panier qui prépare une consigne compacte ou détaillée à copier, et [48 fiches de connaissances](https://agent-skills-suite.am-creative.fr/connaissances/). Relisez la consigne avant de la coller : son compteur compte des caractères, pas des tokens.

## Comment ça marche

Le format Agent Skills charge le contexte par étapes pour ne pas saturer l'assistant :

1. **Découverte** : au démarrage, l'assistant ne lit que le `name` et la `description` de chaque skill.
2. **Activation** : quand la demande correspond, il charge le `SKILL.md` du skill concerné.
3. **Références à la demande** : la table de routage du `SKILL.md` lui indique quelle fiche de `references/` ouvrir pour la tâche en cours, et seulement celle-là.

Chaque `SKILL.md` commence par un bloc commun (profil projet, entrées facultatives, emplacements des livrables, niveaux de preuve, règles d'honnêteté). Sa source unique est [shared/skill-preamble.md](shared/skill-preamble.md) ; il est recopié dans chaque skill pour qu'un skill installé seul reste complet.

### Emplacements communs des livrables

| Livrable | Emplacement |
| --- | --- |
| Profil projet | `.agents/profile.md` |
| Cadrage et roadmap | `docs/discovery.md` |
| Spécification | `docs/spec/` |
| Décisions d'architecture | `docs/adr/` |
| Passation entre sessions | `docs/HANDOFF.md` |
| Historique | `CHANGELOG.md` |
| Rapports d'audit | `docs/audit/` |

### Niveaux de preuve

Chaque règle porte un niveau, pour ne pas présenter une préférence comme une vérité :

| Niveau | Signification | Exemples |
| --- | --- | --- |
| [N1] | Obligation légale ou norme officielle | RGPD, WCAG 2.2 AA |
| [N2] | Résultat scientifique ou principe fondamental établi | Fitts, Hick-Hyman, ACID |
| [N3] | Standard reconnu ou signal terrain vérifié | OWASP, NN/g, retours utilisateurs sourcés |
| [N4] | Convention d'ingénierie éprouvée | SemVer, RFC 9457, Core Web Vitals au p75 |
| [N5] | Choix contextuel argumenté | stack, arbitrage produit, direction artistique |
| [N6] | Hypothèse à tester | intuition, estimation non mesurée |

## Installation

### Avec la CLI `skills`

```bash
# Toute la suite (28 skills)
npx skills add Karmadibsa/agent-skills-suite

# Pack Interface & Anti-slop
npx skills add Karmadibsa/agent-skills-suite --skill ux-ui-design --skill ux-art-direction --skill brand-ui-redesign --skill ux-forms-navigation --skill ux-dataviz-admin --skill ux-motion-design --skill ux-component-library --skill ux-fundamentals-audit

# Pack Code, Qualité & Ingénierie
npx skills add Karmadibsa/agent-skills-suite --skill clean-code-security --skill api-data-architecture --skill qa-perf-observability --skill maintenance-incident --skill release-deployment --skill synthetic-data --skill full-project-audit --skill ux-fundamentals-audit

# Un seul skill
npx skills add Karmadibsa/agent-skills-suite --skill ux-ui-design

# Mettre à jour
npx skills update
```

### Avec Git

Copier le contenu de `skills/` dans le dossier de skills de l'outil :

| Outil | Dossier du projet | Pour tous les projets |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Cursor | `.cursor/skills/` | selon la version |
| Autres outils compatibles | `.agents/skills/` | selon l'outil |

```bash
git clone https://github.com/Karmadibsa/agent-skills-suite.git
mkdir -p mon-projet/.claude/skills
cp -r agent-skills-suite/skills/* mon-projet/.claude/skills/
```

### Import manuel

Télécharger un dossier de skill et garder `SKILL.md` avec son dossier `references/`. Créer une archive ZIP si l'outil l'exige.

### Vérifier l'installation

Un skill copié sans son dossier `references/` se charge, mais travaille à moitié. Après l'installation, compter les skills et leurs fiches (adapter le dossier à l'outil) :

```bash
for s in .claude/skills/*/SKILL.md; do echo "$(dirname "$s") : $(ls "$(dirname "$s")"/references/*.md 2>/dev/null | wc -l) fiche(s)"; done
```

```powershell
Get-ChildItem .claude/skills -Directory | ForEach-Object { "{0} : {1} fiche(s)" -f $_.Name, (Get-ChildItem "$($_.FullName)/references/*.md" -ErrorAction SilentlyContinue).Count }
```

Chaque skill doit apparaître avec au moins une fiche. Pour un contrôle complet (fiches citées mais absentes, skill recommandé mais non installé), demander à l'assistant : « Utilise le skill start-here et vérifie l'installation. »

## Exemples de prompts

- « Utilise le skill start-here. »
- « Utilise project-discovery-validation. Mon idée : [description]. Challenge mes fonctionnalités et propose une roadmap jusqu'au MVP. »
- « Utilise product-spec-docs pour écrire les règles métier et les critères d'acceptation du MVP. »
- « Utilise ux-ui-design pour concevoir l'écran principal, mobile à une main et desktop. »
- « Audite les fondamentaux de chaque parcours, y compris le clavier, les transitions interrompues, le retour arrière et les erreurs masquées. »
- « Utilise ux-fundamentals-audit en lecture seule. Liste d’abord les trajets attendus, puis vérifie la couverture en mode strict. Distingue les défauts reproduits des essais manquants. »
- « Utilise full-project-audit sur ce dépôt et donne-moi les 5 corrections prioritaires. »

Le [guide de vérification des parcours](skills/ux-fundamentals-audit/references/01-parcours-et-preuves.md) explique comment préparer une grille avec `--init`, la comparer à un inventaire indépendant et obtenir un bilan JSON. Le [rapport sur le catalogue](docs/audit/2026-12-12-fondamentaux-interfaces.md) montre un exemple de couverture partielle.

## Structure du dépôt

```text
agent-skills-suite/
├── skills/<nom>/        # SKILL.md, references/*.md, parfois assets/ et scripts/
├── shared/              # bloc commun recopié dans chaque SKILL.md, compléments externes de l'index
├── scripts/             # contrôles (run_local_checks.py les enchaîne) et banc d'évaluation
├── evals/               # scénarios joués à la main et cas automatisés
├── docs/                # documentation du projet, classée dans docs/README.md
├── briques/             # code réutilisable et testé (session, jetons, PWA)
├── socle/               # gabarits légaux et de déploiement d'un site (voir docs/socle-commun.md)
├── website/             # vitrine statique publiée par Netlify
│   ├── composants/      # bibliothèque de composants (catalog.js + un dossier par composant)
│   ├── connaissances/   # fiches de connaissances avec sources
│   └── feedback/        # module « Bug ou idée ? », actif seulement en local ou avec ?retours=1
├── inbox/               # captures à transformer en composants (ignoré par Git, sauf son README)
├── .github/workflows/   # vérifications automatiques
├── AGENTS.md            # point d'entrée des assistants qui travaillent sur ce dépôt
├── CHANGELOG.md         # historique des versions
├── netlify.toml         # configuration de publication
├── start.bat            # aperçu local de la vitrine sous Windows (http://localhost:8080)
├── LICENSE              # MIT (scripts et code du site)
└── LICENSE-DOCS         # CC BY-SA 4.0 (contenus)
```

## Contribuer

1. Modifier un skill, ou `shared/skill-preamble.md` pour le bloc commun.
2. Recopier le bloc commun et vérifier :

   ```bash
   python scripts/check_skills.py --fix
   python scripts/check_skills.py
   ```

   Le script contrôle le frontmatter, la taille des `SKILL.md`, les liens vers `references/`, la synchronisation du bloc commun et du registre 00B partagé entre les skills UX, la fraîcheur de l'index des fiches et l'absence de tableaux cassés. `--fix` régénère tout ce qui est généré. La même vérification tourne sur GitHub à chaque push et pull request.
3. Pour la bibliothèque de composants (`website/composants/`) :

   ```bash
   python scripts/check_components.py
   ```

   Il vérifie chaque fiche du catalogue, la démo, le CSS et le JS, la gestion du mouvement réduit et l'absence de ressource externe.
4. Pour le site, le test de fumée charge chaque page dans un navigateur, à 1280 et 375 px, avec et sans mouvement réduit :

   ```bash
   npm install --no-save --no-package-lock playwright@1.65.2
   npx playwright install chromium
   node scripts/smoke_site.mjs
   ```

5. Avant de proposer la modification, lancer tous les contrôles rapides :

   ```bash
   python scripts/run_local_checks.py
   ```

6. Jouer les scénarios concernés de [evals/scenarios.md](evals/scenarios.md) et noter le résultat dans la PR, puis compléter [CHANGELOG.md](CHANGELOG.md).

**Retours d'expérience.** À la fin d'un chantier, les skills proposent un court retour d'expérience : ce qui a manqué, la règle proposée et le skill visé (modèle dans [skills/start-here/references/retour-experience.md](skills/start-here/references/retour-experience.md)). Rien n'est envoyé automatiquement ; pour le partager, ouvrez une issue avec le modèle « Retour d'expérience ».

Les signalements d'erreurs scientifiques sont particulièrement bienvenus : indiquez la règle, la source et le niveau de preuve contesté.

## Licences

- **Contenus** (skills, références, documentation, textes du site) : [CC BY-SA 4.0](LICENSE-DOCS). Utilisation, partage et modification gratuits (y compris en contexte professionnel ou commercial), à condition de créditer la suite, d'indiquer les modifications et de diffuser les versions modifiées sous la même licence.
- **Scripts et code du site** : [MIT](LICENSE).
- **Nom, logo et identité visuelle** : tous droits réservés.
- **Polices** (`website/assets/fonts/`) : SIL Open Font License 1.1.

Historique : les versions antérieures au 27 novembre 2026 étaient publiées sous CC BY 4.0 et MIT ; les versions du 27 novembre au 21 décembre 2026 sous CC BY-NC-SA 4.0 et MIT.
