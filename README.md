# Agent Skills Suite

**Votre IA code vite. Faites-la vérifier juste.**

28 skills, c'est-à-dire des modes d'emploi que votre assistant IA lit au bon moment, pour mener un projet de l'idée à la mise en ligne. Ils fonctionnent avec Claude Code, Cursor, Codex, Gemini CLI et les autres outils au format ouvert [agentskills.io](https://agentskills.io).

[Voir le site](https://agent-skills-suite.am-creative.fr/) · [Installer](#démarrer-en-trois-étapes) · [Les 28 skills](#les-28-skills) · [Contribuer](CONTRIBUTING.md)

![Six composants de la bibliothèque : récapitulatif de commande, résultats de recherche, page introuvable, plan de salle, comparaison de tarifs et messages d'alerte](docs/images/composants.jpg)

## Ce que ça change

| Sans cadre, une IA… | Avec la suite, elle doit… |
| --- | --- |
| approuve toutes les idées | donner un contre-argument et une version plus simple |
| code les écrans avant les règles | fixer les règles et les données d'abord |
| produit des interfaces interchangeables | partir du contenu réel, puis contrôler le rendu |
| annonce des résultats jamais vérifiés | distinguer « Exécuté », « Lu dans le code », « Simulé » et « Non fait » |

## Démarrer en trois étapes

**1. Installer** la suite, depuis un terminal ouvert dans le dossier de votre projet :

```bash
npx skills add Karmadibsa/agent-skills-suite
```

**2. Demander** à votre assistant, dans ce même projet :

> Utilise le skill start-here.

**3. Suivre** sa recommandation. Il regarde où en est le projet, pose au plus trois questions et vous donne la prochaine phrase à copier. Vos choix sont gardés dans `.agents/profile.md`.

**Sans installation**, dans ChatGPT ou Gemini :

> Lis https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/start-here/SKILL.md et applique-le à mon projet. Mon projet : [description]. Quand tu recommandes un autre skill, lis son SKILL.md dans le même dépôt avant de l'appliquer.

## Les 28 skills

Chaque skill marche seul : prenez celui dont vous avez besoin.

### Démarrer et cadrer

| Skill | Pour |
| --- | --- |
| [start-here](skills/start-here/SKILL.md) | Faire le point sur le projet et savoir quoi faire ensuite |
| [project-discovery-validation](skills/project-discovery-validation/SKILL.md) | Tester une idée avant de la coder, puis construire la feuille de route |
| [product-spec-docs](skills/product-spec-docs/SKILL.md) | Écrire les règles, les guides et la passation du projet |
| [orchestrateur](skills/orchestrateur/SKILL.md) | Découper un grand chantier en lots confiés à de petits modèles |

### Concevoir l'interface

| Skill | Pour |
| --- | --- |
| [ux-ui-design](skills/ux-ui-design/SKILL.md) | Créer ou refaire un écran, sans le rendu « fait par une IA » |
| [ux-art-direction](skills/ux-art-direction/SKILL.md) | Trouver une identité : palette, typographie, planches d'ambiance |
| [brand-ui-redesign](skills/brand-ui-redesign/SKILL.md) | Repenser à la fois la marque et l'interface |
| [ux-forms-navigation](skills/ux-forms-navigation/SKILL.md) | Formulaires, menus, listes, fenêtres, usage au pouce et au clavier |
| [ux-dataviz-admin](skills/ux-dataviz-admin/SKILL.md) | Graphiques, tableaux de bord, back-office |
| [ux-motion-design](skills/ux-motion-design/SKILL.md) | Animations utiles, avec leur version immobile |
| [ux-component-library](skills/ux-component-library/SKILL.md) | Choisir ou adapter un composant selon le besoin |
| [ux-feedback-module](skills/ux-feedback-module/SKILL.md) | Ajouter un bouton « Bug ou idée ? » pour les testeurs |

### Construire

| Skill | Pour |
| --- | --- |
| [api-data-architecture](skills/api-data-architecture/SKILL.md) | Base de données, migrations sans perte, API |
| [clean-code-security](skills/clean-code-security/SKILL.md) | Code lisible, failles, secrets exposés |
| [qa-perf-observability](skills/qa-perf-observability/SKILL.md) | Tests, page lente, journaux sans données personnelles |
| [synthetic-data](skills/synthetic-data/SKILL.md) | Fausses données crédibles pour démos et tests |

### Contrôler, sans rien modifier

| Skill | Pour |
| --- | --- |
| [full-project-audit](skills/full-project-audit/SKILL.md) | État des lieux complet d'un dépôt ou d'un site |
| [ux-fundamentals-audit](skills/ux-fundamentals-audit/SKILL.md) | Vérifier les parcours de bout en bout |
| [design-excellence-review](skills/design-excellence-review/SKILL.md) | Avis critique sur le design, sans rien modifier |
| [blind-journey-audit](skills/blind-journey-audit/SKILL.md) | Faire relire le parcours par une autre IA, qui n'a pas accès au code |

### Mettre en ligne et maintenir

| Skill | Pour |
| --- | --- |
| [release-deployment](skills/release-deployment/SKILL.md) | Publier une version et savoir revenir en arrière |
| [maintenance-incident](skills/maintenance-incident/SKILL.md) | Panne, bug en production, sauvegarde et restauration |
| [legal-compliance](skills/legal-compliance/SKILL.md) | Mentions légales, cookies, RGPD, CGV (ne remplace pas un avocat) |
| [seo-geo](skills/seo-geo/SKILL.md) | Être trouvé par les moteurs de recherche et les assistants IA |
| [oss-governance](skills/oss-governance/SKILL.md) | Licence et bonnes pratiques d'un projet open source |

### Présenter et rédiger

| Skill | Pour |
| --- | --- |
| [presentation-html](skills/presentation-html/SKILL.md) | Pitch, soutenance ou démo, en un fichier HTML |
| [decision-reporting](skills/decision-reporting/SKILL.md) | Note pour un décideur, lisible en 30 secondes |
| [academic-writing](skills/academic-writing/SKILL.md) | Mémoire ou rapport noté, sources vérifiées |

## Exemples de demandes

- « Mon idée : [description]. Dis-moi ce qui ne tient pas, puis propose une première version. »
- « Refais cet écran, il fait trop IA. »
- « Le clavier masque le bouton sur téléphone. »
- « J'ai laissé une clé dans le code, que faire ? »
- « Audite ce dépôt et donne-moi les 5 corrections prioritaires. »
- « Qu'est-ce qui bloque avant la mise en ligne ? »

## La bibliothèque

- **[110 composants](https://agent-skills-suite.am-creative.fr/composants/)** à manipuler en direct : saisie, navigation, graphiques, états et écrans complets. Clair et sombre, clavier, téléphone et mouvement réduit sont prévus pour chacun. Un panier prépare la consigne à donner à votre IA.
- **[51 fiches de connaissances](https://agent-skills-suite.am-creative.fr/connaissances/)** avec leurs sources.
- **[Pilote de reprise humaine](skills/product-spec-docs/assets/reprise/README.md)** : un cas de panne et des guides hors ligne, pour reprendre un projet sans IA.

## Comment ça marche

1. Au démarrage, l'assistant ne lit que le nom et la description de chaque skill.
2. Quand votre demande correspond, il ouvre le `SKILL.md` concerné.
3. Ce fichier lui dit quelle fiche lire pour la tâche, et seulement celle-là.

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

### Où sont rangés les livrables

| Livrable | Emplacement |
| --- | --- |
| Profil projet | `.agents/profile.md` |
| Cadrage et roadmap | `docs/discovery.md` |
| Spécification | `docs/spec/` |
| Décisions d'architecture | `docs/adr/` |
| Passation entre sessions | `docs/HANDOFF.md` |
| Historique | `CHANGELOG.md` |
| Rapports d'audit | `docs/audit/` |

### Limites

- Un skill oriente l'assistant, il ne garantit pas le résultat : relisez ce qui compte.
- Les documents juridiques sont des projets à faire valider par un professionnel.
- Les assistants, hébergeurs et services tiers ont leurs propres coûts.

## Autres installations

### Plugin : toute la suite, pour tous vos projets

Le plugin ajoute les 28 skills et, dans Claude Code, des garde-fous : il bloque l'envoi d'une clé secrète ou d'un fichier privé, et une mise en ligne dont les vérifications ne sont pas faites. Deux relecteurs, un pour les interfaces et un pour le code, reprennent le travail avec un regard neuf avant qu'il vous soit livré ; ils ne modifient rien. Python 3.9 ou plus est nécessaire.

```bash
# Claude Code
claude plugin marketplace add Karmadibsa/agent-skills-suite
claude plugin install suite@karmadibsa

# Codex (skills seulement)
codex plugin marketplace add Karmadibsa/agent-skills-suite
codex plugin add suite@karmadibsa
```

- **Mises à jour** : dans Claude Code, `/plugin`, onglet Marketplaces, activer la mise à jour automatique de `karmadibsa`. Dans Codex : `codex plugin marketplace upgrade karmadibsa`.
- Retirer d'abord les skills copiés à la main : sinon, chacun apparaît deux fois.

### Skills au choix

```bash
# Seulement l'interface
npx skills add Karmadibsa/agent-skills-suite --skill ux-ui-design --skill ux-art-direction --skill brand-ui-redesign --skill ux-forms-navigation --skill ux-dataviz-admin --skill ux-motion-design --skill ux-component-library --skill ux-fundamentals-audit

# Seulement le code
npx skills add Karmadibsa/agent-skills-suite --skill clean-code-security --skill api-data-architecture --skill qa-perf-observability --skill maintenance-incident --skill release-deployment --skill synthetic-data --skill full-project-audit

# Un seul skill
npx skills add Karmadibsa/agent-skills-suite --skill ux-ui-design

# Mettre à jour
npx skills update
```

**À la main** : copier le contenu de `skills/` dans le dossier de votre outil, chaque skill avec ses sous-dossiers.

| Outil | Dossier du projet | Pour tous les projets |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Cursor | `.cursor/skills/` | selon la version |
| Autres outils compatibles | `.agents/skills/` | selon l'outil |

Pour vérifier qu'il ne manque rien : « Utilise le skill start-here et vérifie l'installation. »

## Le dépôt

```text
agent-skills-suite/
├── skills/<nom>/        # SKILL.md, references/*.md, parfois assets/ et scripts/
├── agents/              # relecteurs livrés avec le plugin Claude Code (lecture seule)
├── shared/              # bloc commun recopié dans chaque SKILL.md, compléments externes de l'index
├── scripts/             # contrôles (run_local_checks.py les enchaîne) et banc d'évaluation
├── evals/               # scénarios joués à la main et cas automatisés
├── docs/                # documentation du projet, classée dans docs/README.md
├── briques/             # code réutilisable et testé (session, jetons, PWA)
├── socle/               # gabarits légaux et de déploiement d'un site (voir docs/socle-commun.md)
├── website/             # vitrine statique publiée par Netlify
│   ├── composants/      # bibliothèque de composants (catalog.js + un dossier par composant)
│   ├── connaissances/   # fiches de connaissances avec sources
│   └── feedback/        # module « Bug ou idée ? », prêt à brancher (non relié aux pages)
├── inbox/               # captures à transformer en composants (ignoré par Git, sauf son README)
├── .github/workflows/   # vérifications automatiques
├── CONTRIBUTING.md      # comment proposer une modification
├── AGENTS.md            # point d'entrée des assistants qui travaillent sur ce dépôt
├── CHANGELOG.md         # historique des versions
├── netlify.toml         # configuration de publication
├── start.bat            # aperçu local de la vitrine sous Windows (http://localhost:8080)
├── LICENSE              # MIT (scripts et code du site)
└── LICENSE-DOCS         # CC BY-SA 4.0 (contenus)
```

Les nouveautés sont dans le [CHANGELOG](CHANGELOG.md). Pour proposer une modification ou signaler une erreur : [CONTRIBUTING](CONTRIBUTING.md).

## Licences

- **Contenus** (skills, références, documentation, textes du site) : [CC BY-SA 4.0](LICENSE-DOCS). Utilisation, partage et modification gratuits (y compris en contexte professionnel ou commercial), à condition de créditer la suite, d'indiquer les modifications et de diffuser les versions modifiées sous la même licence.
- **Scripts et code du site** : [MIT](LICENSE).
- **Nom, logo et identité visuelle** : tous droits réservés.
- **Polices** (`website/assets/fonts/`) : SIL Open Font License 1.1.

Historique : les versions antérieures au 27 novembre 2026 étaient publiées sous CC BY 4.0 et MIT ; les versions du 27 novembre au 21 décembre 2026 sous CC BY-NC-SA 4.0 et MIT.
