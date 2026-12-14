---
title: Builds reproductibles, provenance et maîtrise de la configuration
issues: "#144, #155"
---

# 01 — Builds reproductibles, provenance et maîtrise de la configuration

Complète `00-builds-semver-ci-rollback.md` pour garantir que le code validé en test est exactement celui déployé en production et que chaque réglage reste contrôlable et réversible (`#144`, `#155`).

## 1. Builds reproductibles & provenance (`[REP-01..02]`)

- **[REP-01] Graphe de dépendances et outillage verrouillés (`#144`)** [N4] :
  - Commiter le fichier verrou et imposer l'installation stricte en CI (`npm ci`, `pnpm install --frozen-lockfile`, `uv sync --frozen`, `pip install --require-hashes`, `cargo build --locked`).
  - Épingler les versions de runtimes (`.nvmrc`, `.python-version`) et des actions CI (version majeure figée ou SHA de commit pour les pipelines sensibles).
- **[REP-02] Promotion d'artefact immuable (`#144`)** [N4] : compiler une fois, calculer et journaliser l'empreinte (`SHA-256`) de l'artefact produit, puis promouvoir **ce même artefact** de staging vers production en injectant uniquement la configuration d'exécution — jamais un second build qui ré-installe des paquets différents. Générer manifeste de dépendances (SBOM CycloneDX/SPDX) en rigueur `stricte` (`oss-governance`).

## 2. Configuration, secrets & feature flags (`[CFG-01..02]`)

- **[CFG-01] Contrat de configuration typé & arrêt *fail-fast* (`#155`)** [N4] :

| Catégorie | Traitement attendu | Interdit absolu |
|---|---|---|
| **Secrets** (clés API, JWT, BDD) | Fournis par variables/coffre d'environnement hors Git | Valeur de secours en dur (`process.env.SECRET \|\| 'dev123'`) |
| **Paramètres d'environnement** (URL, quotas, flags) | Validés par schéma typé dès le démarrage du processus | Découvrir une variable manquante lors d'un appel client tardif |
| **Réglages métier stables** | Versionnés dans le dépôt ou table dédiée tracée | Mélanger constantes produit et secrets dans le même `.env` |

- **[CFG-02] Feature flags bornés et rollback indépendant (`#155`)** [N3, N4] : limiter l'usage des drapeaux aux déploiements progressifs risqués ; chaque flag porte un nom clair, un propriétaire, une **date de suppression prévue** (pour éviter la dette des drapeaux morts) et deux chemins testés en CI (activé **et** repli). Tester l'état désactivé avant mise en production pour permettre un rollback en secondes sans redéploiement.

## 3. Sources & recette

- **Sources vérifiées** : The Twelve-Factor App (Config III & Build/Release/Run V `[N4]`), Reproducible Builds / SLSA (principes de provenance et immuabilité d'artefact `[N4]`), OWASP Secrets Management (`[N3]`).
- **Recette** : démarrer l'application avec une variable critique absente ou mal typée et vérifier arrêt immédiat explicite (sans fuite de secret) ; vérifier `npm ci` / `--frozen-lockfile` en CI et parité `SHA-256` entre staging et prod si promotion binaire.
