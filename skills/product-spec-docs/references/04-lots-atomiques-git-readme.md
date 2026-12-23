# 04 — Découpage en Lots Atomiques, Issues, Pull Requests & Documentation Projet (README)

Statut : Référentiel Cahier des Charges & Documentation Dev V1.0 · Skill : product-spec-docs.

## 1. Découpage en Lots Atomiques (Pour Exécution par Petites Sessions IA)

### Principe [N4]

Ne pas demander à une IA tout un cahier des charges en une seule instruction : dans un contexte long, un modèle exploite moins bien ce qui est au milieu (*Lost in the Middle*, Liu et al., 2023), et des régressions passent inaperçues.

### De la story au lot

- La **story** est la tranche complète : écran, logique, données et tests. Elle livre un résultat visible.
- Elle se découpe en **lots d'un seul skill**, de 1 à 5 fichiers écrits, exécutables en une session courte.
- Le **dernier lot vérifie la story entière**, de bout en bout, sur ses critères `US-NN.ACn`. Tant qu'il n'est pas vert, la story n'est pas terminée, même si chaque lot l'est.
- Une petite story tient en un lot. Ne pas couper pour couper.

Format d'un lot, dépendances, parallélisme et contrôle par script : `orchestrateur` (`references/format-lot.md`, `check_lots.py`). S'il n'est pas installé, écrire pour chaque lot : objectif, skill, dépendances, fichiers écrits, contexte utile, critères, commande de test, hors périmètre.

### 1.2 Definition of Ready (DoR), Definition of Done (DoD) & Matrice de Traçabilité [P1]

#### Definition of Ready (DoR)

Un lot ou un ticket ne peut être pris en charge par l'IA ou un développeur que si l'ensemble des conditions suivantes est rempli :

- User Story validée : ses critères se tranchent par oui ou non (`assets/gabarits/story.md`).

- Règles métier spécifiées [VERROUILLÉ] : Les règles d'entreprise associées sont explicites et validées par le décideur du projet.

- Cas limites identifiés : Les scénarios d'erreur, limites de charge et comportements aux bornes sont spécifiés.

- Aucune question bloquante : une incertitude réversible est notée [N6] et n'arrête pas le lot.

#### Definition of Done (DoD)

Un lot est considéré comme totalement achevé et prêt pour le merge uniquement si :

- Critères passants : tous les critères d'acceptation du lot (scénarios Gherkin ou liste) sont vérifiés.

- Tests automatisés verts : La suite de tests unitaires et d'intégration passe à 100% sans régression.

- Code propre & sans scories : Zéro fichier temporaire (*_old, *_backup), zéro code commenté ou secret en dur.

- Documentation à jour : README.md, CHANGELOG.md et HANDOFF.md reflètent ce que le lot change.

#### Matrice de Traçabilité Bidirectionnelle

Le tableau ci-dessous assure la couverture de bout en bout entre l'exigence métier, sa formalisation BDD, son lot d'exécution et les tests automatisés :

| Exigence / User Story | Règle Métier | Scénario BDD (Gherkin) | Lot Atomique | Fichier de Test |
| --- | --- | --- | --- | --- |
| US-01 Emprunter un outil (exemple fictif) | RM-01, 2 outils au plus | US-01.AC2 limite atteinte | LOT-01, LOT-03 | tests/pret.test.js |

## 2. Standard d'un README.md Projet Propre et Pérenne

Un `README.md` à la racine, à jour. Pour un dépôt destiné à des développeurs, 7 blocs :

- Nom & Promesse en 2 lignes : Définition claire et concise de la valeur ajoutée du logiciel et de sa cible principale.

- Aperçu rapide / Fonctionnalités clés : Liste synthétique des capacités opérationnelles actuelles (exclure toute fonctionnalité future ou hypothétique).

- Démarrage rapide en 1 commande (Quick Start) : Prérequis minimaux et instruction unique pour lancer l'environnement local (./start.sh, make dev, npm run dev ou docker compose up).

- Architecture du projet : Arborescence commentée expliquant l'organisation des modules et dossiers principaux (src/, tests/, docs/).

- Configuration & Variables d'environnement : Nomenclature des variables requises avec référence directe au fichier .env.example (aucun secret ni clé d'API en dur) et détails des règles de protection de branche (ex. branche main protégée, PR obligatoire avec validation des status checks CI).

- Tests & Qualité : Commandes exactes pour exécuter les tests unitaires, d'intégration, de couverture et les outils d'analyse statique (linters/formatters).

- Contribution, Roadmap & Licence : Pointage vers le CHANGELOG.md, le répertoire docs/adr/, la licence du projet et la procédure de contribution via Issues et PRs.

### 2.2 — Architecture Documentaire Duale (Documentation Utilisateur Simple vs Documentation Technique IA)

Principe [N3] : quand l'utilisateur final n'est pas développeur, ne pas mélanger sa documentation (installer et utiliser sans jargon) avec celle des développeurs et des agents IA (règles verrouillées, schémas, ADR, contrats). Le README sert alors l'utilisateur, et les blocs techniques du §2 (architecture, variables, tests, contribution) passent dans la documentation technique.

Deux niveaux :

- Documentation Utilisateur (README.md à la racine + docs/guide-utilisateur.md si besoin) :

- Ton clair, direct, sans jargon d'architecture interne.

- Contient uniquement : (1) ce que fait l'outil en 2 phrases, (2) comment le lancer en 1 commande (start.bat / start.sh), (3) les fonctionnalités principales en langage humain, (4) la FAQ / résolution des erreurs courantes par l'utilisateur lui-même.

- Documentation Technique & IA (AGENTS.md / CLAUDE.md à la racine + docs/spec/ + docs/adr/ + docs/HANDOFF.md) :

- Concise et structurée pour les agents IA (pas de bavardage inutile, listes et tableaux denses).

- Contient : 00 — LIRE EN PREMIER, les règles métier verrouillées (RM-XX), le modèle de données, les ADR, la matrice de traçabilité et le fichier de passation HANDOFF.md.

## 3. Gouvernance GitHub : Issues Propres, Tags (Labels) & Pull Requests (PR)

### A. Taxonomie Standardisée des Tags / Labels GitHub

Jeu de labels à adapter (couleurs libres) :

- Type : `feat`, `bug`, `ux` (ergonomie, accessibilité), `security`, `perf`, `tech-debt`, `docs`.
- Priorité : `prio:critique` (bloque le flux principal), `prio:haute` (jalon proche), `prio:normale`, `prio:basse`.
- Statut : `mvp`, `v1`, `needs-repro`, `wontfix`.

On peut les décrire dans `.github/labels.yml`, mais GitHub ne lit pas ce fichier seul : il faut un outil ou une action qui synchronise les labels.

### B. Modèles d'issues et de PR (.github/)

En-tête d'un modèle d'issue (`.github/ISSUE_TEMPLATE/bug_report.md`, puis `feature_request.md`) :

```markdown
---
name: Signaler un bug
about: Dysfonctionnement ou comportement inattendu.
title: 'bug: '
labels: 'bug, prio:normale'
---
```

| Fichier | Rubriques à demander |
| --- | --- |
| `bug_report.md` | Version ou commit ; environnement et rôle ; étapes de reproduction ; observé et attendu ; journaux et captures **sans secret ni donnée personnelle** ; gravité (bloquant, contournable, cosmétique) |
| `feature_request.md` | Story « En tant que…, je veux…, afin de… » ; solution proposée ; alternative plus simple ; critères d'acceptation ; données, API et écrans touchés |
| `.github/pull_request_template.md` | Pourquoi et quel lot ou issue (`Closes #`) ; règles métier et ADR touchés ; cases : critères validés, tests lancés (commande), pas de fichier mort ni de secret, accessibilité et sécurité vues, documentation à jour |

## 4. Contrôle

Découpage : partie « Découpage en lots » (points 2.x) de la checklist `01-cadrage-cahier-des-charges.md` de `start-here`, et `check_lots.py`. Dépôt : README lançable en une commande, aucun secret, `.env.example` présent, documentation utilisateur séparée de la documentation technique.

## Compléments (Retour terrain LunAndRun, novembre 2026)

- Chaque lot atomique livré se clôt par une liste **« À regarder »** écran par écran (format dans `release-deployment`), en plus du CHANGELOG.
- Un lot visuel de plus de deux écrans commence par une maquette validée (voir `ux-ui-design`).
