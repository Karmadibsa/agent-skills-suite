---
title: Sécurité dès la conception, chaîne de dépendances et programmation défensive
issues: "#135, #142"
---

# Sécurité dès la conception et programmation défensive

Corriger une faille ou un crash après coup coûte dix fois plus cher que poser les frontières avant de coder.

## 1. Sécurité dès la conception (`[SEC-DES-01..03]`)

- **[SEC-DES-01] Modèle de menaces léger avant le code** [N4] : sur toute fonctionnalité manipulant comptes, paiements, fichiers ou API exposée, nommer en 5 lignes : **actifs sensibles**, **surfaces d'entrée**, **acteurs possibles** et **contre-mesure appliquée** (ex. validation serveur, limite de débit, contrôle d'appartenance BOLA).
- **[SEC-DES-02] Moindre privilège & échec fermé (*fail-closed*)** [N1/N4] : toute vérification d'accès, de session ou de quota refuse par défaut en cas d'absence, d'expiration ou d'erreur d'analyse. Jamais `if (role !== 'banned') allow()`.
- **[SEC-DES-03] Chaîne de dépendances propre** [N3] : lockfile commité (`package-lock.json`, `uv.lock`, `poetry.lock`), audit avant ajout d'un paquet (maintenance active, licences compatibles, zéro dépendance superflue pour 10 lignes de code) et interdiction absolue d'installer via `curl | bash`.

## 2. Programmation défensive et contrats (`[DEF-01..03]`)

- **[DEF-01] Préconditions explicites aux frontières** [N4] : valider types, bornes et invariants à l'entrée publique (route API, parseur, import fichier) et rejeter tôt avec un message sûr (sans fuite de pile ni chemin serveur).
- **[DEF-02] Zéro `catch {}` silencieux** [N4] : toute exception capturée doit être soit convertie en erreur métier typée et journalisée sans PII, soit relancée ; masquer une erreur transforme un défaut clair en corruption muette.
- **[DEF-03] Invariants en cœur de domaine** [N4] : ne pas disperser des `if (x != null)` défensifs partout à l'aveugle : normaliser à la frontière, puis garantir les types stricts à l'intérieur.

## Contre-exemples & recette

- **À rejeter** : `try { parseAndSave(body); } catch (e) {}` qui répond `200 OK`, ou rôle admin accordé si l'appel au service d'auth échoue.
- **Recette** : 1 test négatif prouvant le rejet `401/403/400` en fail-closed + `git status` vérifiant présence du lockfile si nouvelle dépendance.
