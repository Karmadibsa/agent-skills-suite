# 03 — Carnet de Décisions (ADR), Changelog & Mémoire Long Terme du Projet

Statut : Référentiel Cahier des Charges & Documentation Dev V1.0 · Skill : product-spec-docs

## 1. Pourquoi les décisions se perdent

D'une session à l'autre, une IA (ou une personne qui arrive) voit comment le système est construit, pas pourquoi. Sans trace écrite, deux dérives reviennent :

- **la régression** : reproposer une solution déjà essayée puis rejetée ;
- **le vocabulaire qui glisse** : changer peu à peu les noms métier dans le code ou l'interface.

Deux outils les limitent : le carnet de décisions (ADR), et un changelog tenu avec une passation entre sessions.

## 2. Le Carnet de Décisions d'Architecture & Produit (ADR)

Le modèle d'Architecture Decision Records (ADR), formalisé par Michael Nygard, sert à garder l'historique des arbitrages techniques et fonctionnels.

### Principes Directeurs

- Règle d'or [N4] : Toute décision structurante (choix d'une bibliothèque, arbitrage d'architecture de données, modèle d'authentification, décision d'ergonomie majeure ou abandon explicite d'une piste) donne lieu à une fiche numérotée dans l'ordre (ADR-001, ADR-002, etc.), rangée dans `docs/adr/`.

- Immuabilité : ne pas réécrire ni supprimer un ADR pour changer une décision passée ; seul son statut change. Si l'évolution du projet invalide un choix antérieur, une nouvelle fiche est créée (ex: ADR-012). Celle-ci met à jour le statut du document précédent en stipulant explicitement : Statut : Remplacé par ADR-012.

### Structure Normalisée d'un ADR

Gabarit d'une fiche (autant d'options que de pistes sérieuses) :

```
# ADR-001 — [Titre synthétique de la décision]
- **Fichier :** docs/adr/ADR-001-titre-court.md
- **Date :** AAAA-MM-JJ
- **Statut :** [Proposé | Accepté | Rejeté | Remplacé par ADR-XXX]
### Contexte & Problème
[Description du contexte opérationnel et du problème précis à résoudre. Quelles contraintes techniques, budgétaires ou métier nous imposent de trancher ?]
### Options envisagées
1. **Option A :** [Description succincte de la première piste]
2. **Option B :** [Description succincte de la deuxième piste]
3. **Option C :** [Description succincte de la troisième piste]
### Décision retenue
[Option sélectionnée et justification claire des critères ayant motivé ce choix plutôt que les autres.]
### Conséquences & Compromis
- **Impacts positifs :** [Ce que ce choix simplifie, améliore ou accélère]
- **Impacts négatifs / Compromis :** [Ce à quoi nous renonçons explicitement, les complexités induites ou les risques assumés]
```

## 3. Le Glossaire Métier Unique (Ubiquitous Language)

Le Domain-Driven Design (Eric Evans) appelle « langage omniprésent » (*ubiquitous language*) un vocabulaire partagé par les personnes, le cahier des charges, l'interface et le code.

### Principe d'Alignement [N3]

Un seul terme par entité métier. Par exemple, le document de cadrage ne peut pas employer le terme « Dossier », l'interface UI afficher « Projet », la base de données stocker des « Workspaces » et le code utiliser la variable folderId.

Tenir un registre qui fait foi dans toute la documentation. Exemple fictif :

| Terme officiel | Définition exacte | Termes interdits / Synonymes bannis | Nom exact dans le code |
| --- | --- | --- | --- |
| Espace de Travail | Entité racine regroupant les membres et les ressources d'une même organisation. | Organisation, Compte, Groupe, Tenant | Workspace |
| Livrable | Fichier final validé et soumis au client pour clôture d'étape. | Document, Rendu, Fichier, Asset | Deliverable |
| Jalon | Échéance temporelle marquant la fin d'une phase clé d'un projet. | Étape, Date butoir, Milestone, Checkpoint | Milestone |
| Contributeur | Utilisateur disposant de droits d'écriture sur un Espace de Travail. | Éditeur, Membre actif, User, Rédacteur | Contributor |

## 4. Tenue du CHANGELOG.md (Standard Keep a Changelog + SemVer)

La traçabilité des évolutions de la base de code suit le standard Keep a Changelog enrichi par la spécification du Semantic Versioning (SemVer).

### Règles de Versionnage (SemVer)

Le numéro de version adopte la structure MAJEUR.MINEUR.CORRECTIF :

- MAJEUR : Modifications entraînant des ruptures de compatibilité ascendante (breaking changes).

- MINEUR : Ajout de fonctionnalités rétrocompatibles.

- CORRECTIF : Corrections de bugs rétrocompatibles.

### Structure du fichier CHANGELOG.md

Le placer à la racine du dépôt, avec en haut une section [Unreleased] pour ce qui n'est pas encore publié. L'exemple est fictif :

```
# Changelog
Toutes les modifications notables apportées à ce projet seront consignées dans ce fichier.
Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
## [Unreleased]
### Added
- Intégration du système de notification par Webhook pour les événements majeurs.
## [1.1.0] - 2024-10-24
### Added
- Module d'export des Livrables au format PDF sécurisé.
- Gestion des rôles Granulaires pour les Contributeurs.
### Changed
- Optimisation du temps de réponse de l'API de recherche des Espaces de Travail.
### Fixed
- Correction d'une fuite mémoire lors du chargement des images volumineuses.
## [1.0.0] - 2024-09-15
### Added
- Initialisation du projet et architecture de base.
```

### Rubriques Standardisées Autorisées

Chaque version classe ses changements dans les 6 rubriques suivantes :

- Added : Nouvelles fonctionnalités déployées.

- Changed : Modifications apportées aux fonctionnalités existantes.

- Deprecated : Fonctionnalités anciennes destinées à être supprimées prochainement.

- Removed : Fonctionnalités effectivement retirées.

- Fixed : Corrections de dysfonctionnements ou bugs.

- Security : Correctifs visant la colmatation de vulnérabilités.

Ne pas recopier les messages de commit (`git log`) : le changelog s'écrit pour quelqu'un qui veut savoir ce qui a changé.

### 4.2 Gestion des Baselines Documentaires & Gouvernance des Modifications [P1]

Pour que la spécification suive les versions livrées :

- Alignement des Baselines avec SemVer : À chaque publication d'une version officielle du système (ex. version 1.0.0), poser le tag correspondant (ex. spec-v1.0.0) pour figer l'état de la spécification.

- Gouvernance des Règles Verrouillées : Ne pas modifier en silence ni seul une règle ou une contrainte [VERROUILLÉ]. La faire évoluer demande une demande de changement (issue ou ticket) et un ADR approuvé avant application. Le changement se décrit avec `assets/gabarits/changement.md` : seulement les différences, puis les stories, lots et tests touchés.

## 5. Protocole de Passation Entre Sessions IA (docs/HANDOFF.md)

Pour garder le contexte d'une session ou d'un modèle à l'autre, mettre à jour `docs/HANDOFF.md` à la fin de chaque étape de travail importante.

### Contraintes Temporelles et de Format

- Le fichier doit rester très concis : moins de 80 lignes au total.
- Il s'agit d'une vue synthétique « à chaud » de l'état du projet au moment où la session s'interrompt, datée avec le commit SHA courant.

### 5.1 Protocole de reprise à froid et portabilité multi-outils (#53)

Voir aussi `skills/start-here/references/passation-et-changement-outil.md`.

1. **Commencer par « Reprendre ici » (vue courante réécrite, pas un journal)** : `docs/HANDOFF.md` s'ouvre toujours sur l'état actuel réécrit à chaque session (jamais un journal chronologique dont le haut est périmé) : statut vérifié (`Exécuté` vs `Non fait` / non testé sur téléphone), manière de travailler du propriétaire (`Mode de retours`), **toutes les règles du propriétaire**, carte des fichiers, **tableau `issue → skills → fiches`**, commandes exactes et pièges connus.
2. **Vérifier avant de croire la passation** : à l'ouverture d'une session vierge, croiser `docs/HANDOFF.md` avec `git status`, `git log -n 10` et l'état réel des fichiers et tests. Si un ADR, la passation et le code se contredisent, **signaler la contradiction** à l'utilisateur avant d'agir (ne jamais choisir silencieusement).
3. **Ne jamais hériter d'un « vert » non prouvé** : un test déclaré validé dans une passation ancienne ou sans commande/date vérifiée reste `Non fait` tant qu'il n'a pas été relancé.
4. **Portabilité sans mémoire native partagée** : la mémoire automatique d'un outil (`CLAUDE.md` / mémoire locale) ne se partage pas avec d'autres comptes ou outils (Cursor, Codex, Gemini CLI). Toute règle formulée en conversation est recopiée le jour même dans `.agents/profile.md` ou `docs/HANDOFF.md`, un `CLAUDE.md` / `AGENTS.md` court y renvoie, et les décisions en attente sont regroupées dans **un seul ticket récapitulatif**.

### Template de Passation

```markdown
# Reprendre ici — [Date] (`<branche> @ <sha>`)
- **Priorité immédiate :** <tâche / issue #N>
- **Règles du propriétaire :** <mode de retours, interdits, vie privée, styles refusés>
- **État vérifié (`Exécuté` vs `Non testé`) :** <commandes lancées + résultat | restes non testés>

## Tableau issue → skills → fiches
| Issue / Chantier | Skill principal | Fiches à charger | État |
| --- | --- | --- | --- |

## Carte des fichiers, commandes et pièges connus
- <chemins clés, commandes de dev/test/vérif, pièges environnement>
- **Décisions en attente :** <lien vers le ticket unique>
```

## 6. Contrôle de la mémoire du projet

Chaque revue documentaire ou fin de phase de développement doit valider l'exactitude du système de mémoire long terme au travers de la grille de contrôle suivante :

| N° | Point de contrôle | Critère d'acceptation | Validation |
| --- | --- | --- | --- |
| 01 | Présence du dossier ADR | Le répertoire docs/adr/ existe et contient l'ensemble des décisions d'architecture numérotées séquentiellement (ADR-001, ADR-002...). | [ ] Conforme |
| 02 | Immuabilité des ADR | Aucun historique de décision n'a été effacé. Les décisions obsolètes sont marquées Statut : Remplacé et liées au nouvel ADR correspondant. | [ ] Conforme |
| 03 | Langage Ubiquitaire | Les termes métier de la doc et du code suivent le glossaire. | [ ] Conforme |
| 04 | Conformité Changelog | Le fichier CHANGELOG.md respecte la norme SemVer, inclut la section [Unreleased] et utilise uniquement les 6 rubriques autorisées. | [ ] Conforme |
| 05 | Passation Synthetique | Le fichier docs/HANDOFF.md est à jour, concis (moins de 80 lignes) et définit clairement les priorités de la session suivante. | [ ] Conforme |
| 06 | Absence de Logs Bruts | Le Changelog ne contient aucun copier-coller direct de commits Git (git log), garantissant une lecture lisible par un humain ou une IA. | [ ] Conforme |
