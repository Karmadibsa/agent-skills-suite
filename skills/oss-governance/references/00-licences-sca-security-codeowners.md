# 00 — Licences SPDX, dépendances, SECURITY.md et CODEOWNERS

Standards de référence : SPDX, OpenSSF Best Practices, NIST SSDF.

## 1. Licences et compatibilité [N1 / N3]

### Identifiants SPDX

SPDX (System Package Data Exchange, [spdx.dev](https://spdx.dev/learn/overview/)) donne à chaque licence un code court. Le mettre dans le manifeste du projet et, si la politique le demande, en tête des fichiers :

```
// SPDX-License-Identifier: MIT
// Copyright (c) <année> <titulaire>
```

- Permissives : `MIT`, `Apache-2.0`, `BSD-3-Clause`
- Copyleft faible : `MPL-2.0`, `LGPL-3.0-only`
- Copyleft fort : `GPL-3.0-only`, `AGPL-3.0-only`
- Documentation et contenus : `CC-BY-4.0`, `CC0-1.0`

### Aider à choisir (le propriétaire décide)

Sans fichier de licence, le code est sous droit d'auteur exclusif : personne n'a le droit de le réutiliser ([choosealicense.com](https://choosealicense.com/no-permission/)). Poser la question qui tranche, proposer une réponse et sa conséquence :

| Le propriétaire veut… | Proposer | Conséquence à dire |
| --- | --- | --- |
| Que tout le monde réutilise, même dans un produit fermé, avec un texte court | `MIT` | Aucune clause de brevet explicite |
| La même chose, avec une licence de brevet accordée par les contributeurs | `Apache-2.0` | Conserver les avis, signaler les fichiers modifiés |
| Que les modifications de ses fichiers restent ouvertes, sans imposer la sienne au reste du projet qui l'utilise | `MPL-2.0` | Copyleft fichier par fichier |
| Que tout programme distribué qui l'intègre reste ouvert | `GPL-3.0-only` | Freine l'intégration en entreprise |
| Étendre cela à un service en ligne modifié | `AGPL-3.0-only` | Certaines entreprises l'interdisent |
| Garder tous les droits | Aucune licence libre ; l'écrire dans le `README.md` | Le projet n'est pas open source |

- Des textes et images : `CC-BY-4.0` ou `CC0-1.0`. Ne pas utiliser de licence Creative Commons pour du code ([CC](https://creativecommons.org/faq/)).
- Contribuer à un projet existant : suivre sa licence.
- **Changer** la licence d'un projet à plusieurs : il faut l'accord des titulaires de droits sur les contributions ; les versions déjà publiées restent sous l'ancienne. Ne pas modifier `LICENSE` sans décision écrite.
- Copier le texte officiel complet (sélecteur de licence de GitHub, ou texte SPDX), avec l'année et le titulaire ; ne pas le réécrire de mémoire. Titulaire inconnu : `[À COMPLÉTER]`.

### Compatibilité (repères, à confirmer par un juriste en cas de doute)

| Projet | Dépendance | Risque | Que faire |
| --- | --- | --- | --- |
| MIT / Apache-2.0 | MIT / Apache-2.0 / BSD-3-Clause | Faible | Conserver les avis de droit d'auteur et de licence |
| MIT / Apache-2.0 | LGPL-3.0 | Moyen | Possible sous conditions : l'utilisateur doit pouvoir remplacer la bibliothèque par une version modifiée (la liaison dynamique est la voie simple) ; les modifications de la bibliothèque restent sous LGPL ([texte](https://www.gnu.org/licenses/lgpl-3.0.html)) |
| MIT / Apache-2.0 | GPL-3.0 | Élevé | L'ensemble distribué doit passer sous GPL, ou la dépendance doit être retirée |
| Service en ligne | AGPL-3.0 | Élevé | Si tu modifies le programme AGPL, ses utilisateurs à distance doivent pouvoir obtenir le code source de ta version ([section 13](https://www.gnu.org/licenses/agpl-3.0.html)) ; faire valider l'usage |

### Vérifier

- Pour un projet distribué à des tiers, générer un inventaire des composants (SBOM, SPDX ou CycloneDX).
- Ne pas utiliser une dépendance sans licence explicite (`UNLICENSED`, inconnue).

Inventaire des licences (outils tiers : accord avant de les télécharger) :

```text
npx license-checker-rseidelsohn --summary      # Node.js (la version 5 demande Node 24)
pip-licenses --summary                         # Python, dans l'environnement du projet
cargo deny check licenses                      # Rust, après « cargo deny init » et choix des licences admises
```

L'outil lit ce que les paquets déclarent : ouvrir le fichier de licence des cas signalés ou inconnus.

## 2. Dépendances et vulnérabilités [N3]

Versionner les fichiers de verrouillage et installer en mode strict en CI (commandes : `release-deployment` fiche `00`).

### Audit

```
# Node.js
npm audit --audit-level=high
# Rust
cargo audit
# Python (uv / pip)
uv run pip-audit --strict
```

L'automatiser en CI et le rendre bloquant pour les failles critiques ou élevées non traitées.

### Traiter

- Dependabot, Renovate ou équivalent pour proposer les mises à jour.
- Critique ou élevée (CVSS 7 ou plus) : corriger vite ou appliquer une protection temporaire démontrable (objectif d'exemple : 48 h pour un service en production).
- Moyenne ou faible : avec les mises à jour courantes.
- Composant déclaré non maintenu, ou sans mise à jour depuis environ 18 mois : évaluer un remplacement. Une petite bibliothèque stable peut rester.

## 3. SECURITY.md et CODEOWNERS [N4]

### SECURITY.md

Il donne un canal confidentiel pour signaler une faille. Sur un dépôt public, GitHub propose le [signalement privé des vulnérabilités](https://docs.github.com/en/code-security/security-advisories/working-with-repository-security-advisories/configuring-private-vulnerability-reporting-for-a-repository) : l'activer évite de publier une adresse.

Modèle à adapter (les délais sont des exemples) :

```markdown
# Politique de sécurité

## Versions prises en charge
| Version | Correctifs de sécurité |
| --- | --- |
| 2.x | Oui |
| 1.x | Non |

## Signaler une faille
Ne créez pas d'issue publique. Utilisez « Report a vulnerability » dans l'onglet Security
(ou écrivez à security@example.com).
Indiquez la version, les étapes de reproduction et, si possible, une preuve.

## Délais visés
- Accusé de réception : quelques jours
- Première évaluation : deux semaines
- Correctif : selon la gravité
```

### CODEOWNERS

GitHub demande automatiquement une revue aux propriétaires des fichiers modifiés dans une pull request. La revue n'est **obligatoire** que si la protection de branche l'exige ([doc](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)). Les propriétaires doivent avoir le droit d'écriture ; sur un dépôt privé, la fonction demande une offre payante.

Exemple fictif :

```
# Par défaut
*                       @org/core-maintainers
# Authentification et chiffrement
/src/auth/              @org/security-team
/src/crypto/            @org/security-team
SECURITY.md             @org/security-team
# CI et déploiement
/.github/workflows/     @org/devops-team
Dockerfile              @org/devops-team
# Dépendances
package-lock.json       @org/lead-devs
# Documentation
/docs/                  @org/tech-writers
```

## 4. Grille de recette

| N° | Point | Critère | Vérification | Statut |
| --- | --- | --- | --- | --- |
| 01 | Licence | `LICENSE` à la racine | Arborescence | ☐ |
| 02 | SPDX | Licence déclarée dans le manifeste ; en-têtes si la politique les demande | Lecture, `reuse lint` | ☐ |
| 03 | Compatibilité | Pas d'incompatibilité entre le projet et ses dépendances | Inventaire des licences | ☐ |
| 04 | Verrouillage | Fichiers versionnés et synchronisés | `git status` après installation | ☐ |
| 05 | Vulnérabilités | Aucune faille critique ou élevée non traitée | Rapport d'audit | ☐ |
| 06 | Gouvernance | `SECURITY.md` avec canal privé ; `CODEOWNERS` valide si plusieurs mainteneurs | Présence et syntaxe | ☐ |
