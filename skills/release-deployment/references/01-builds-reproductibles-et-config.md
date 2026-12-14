---
title: Builds reproductibles, provenance et maîtrise de la configuration
issues: "#144, #155"
---

# 01 — Builds reproductibles, provenance et maîtrise de la configuration

Complète `00-builds-semver-ci-rollback.md` pour garantir que l'artefact testé en CI est bien celui mis en production et que chaque changement de configuration reste réversible (`#144`, `#155`).

## 1. Builds reproductibles & provenance (`[REP-01..02]`)

- **[REP-01] Dépendances et runtimes verrouillés (`#144`)** [N4] : commiter et utiliser le fichier verrou (`npm ci`, `uv sync --frozen`, `Cargo.lock`) en CI ; épingler les versions majeures/mineures des runtimes et actions CI plutôt que `latest`.
- **[REP-02] Promotion d'artefacts immuables (`#144`)** [N4] : générer un seul artefact signé/empreinté (`SHA-256`) puis le promouvoir de staging vers production sans recompiler entre les deux (les variables d'environnement injectées à l'exécution ne doivent pas exiger un autre build).

## 2. Configuration & feature flags (`[CFG-01..02]`)

- **[CFG-01] Validation *fail-fast* au démarrage (`#155`)** [N4] : valider schéma, type et présence des variables d'environnement requises au lancement du processus (message clair sans afficher la valeur des secrets) avant d'ouvrir le port réseau ; refuser les valeurs silencieuses par défaut pour les clés critiques en production.
- **[CFG-02] Feature flags bornés et rollback rapide (`#155`)** [N3]/[N4] : séparer configuration d'environnement et code ; tout drapeau de fonctionnalité porte un propriétaire, une date de retrait prévue et deux états testés (activé / repli), afin d'annuler une livraison sans redéployer tout le binaire.

## Contre-exemples & recette

- **À rejeter** : `npm install` (au lieu de `npm ci`) en CI ; rebuilder une seconde fois pour la production après validation staging ; secret optionnel qui retombe silencieusement sur `"dev-secret"` ; variable manquante découverte seulement quand un client clique sur un écran rare.
- **Recette** : démarrer l'application avec une variable critique absente et vérifier l'arrêt immédiat explicite ; comparer l'empreinte de l'artefact testé et de l'artefact déployé.
