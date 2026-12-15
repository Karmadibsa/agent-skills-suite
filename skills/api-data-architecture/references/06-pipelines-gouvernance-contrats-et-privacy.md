---
title: Pipelines de données, gouvernance, contrats API et Privacy by Design
issues: "#141, #154, #159, #161"
---

# 06 — Pipelines de données, gouvernance, contrats API et Privacy by Design

Complète `02` (contrats API) et `03` (RGPD/sauvegardes) lorsque le système ingère des flux, expose des contrats durables ou gouverne des données partagées (`#141`, `#154`, `#159`, `#161`).

## 1. Pipelines de données fiables & provenance (`[PIPE-01..02]`)

Architecture de référence en 4 étapes sûres pour tout import/ETL (`#159`) :
`1. Pré-contrôle (staging + schéma)` → `2. Empreinte & déduplication` → `3. Upsert transactionnel par lots` → `4. Isolement des rejets (dead-letter) + reçu vérifié`.

- **[PIPE-01] Idempotence et rejouabilité sans doublon (`#159`)** [N4] : chaque enregistrement entrant porte une clé métier stable ou un hash (`SHA-256` sur champs canoniques) ; relancer le même fichier ou job après panne ne doit ni dupliquer les lignes ni gonfler les totaux.
- **[PIPE-02] Lignage et séparation des rejets (`#159`)** [N4] : attacher à chaque lot source, date d'exécution, version de règle et compteurs exacts (`lues`, `insérées`, `mises à jour`, `rejetées`). Isoler les lignes invalides dans une table/file d'anomalies avec motif explicite pour reprise ciblée, sans rejouer ce qui a déjà réussi.

## 2. Gouvernance, dictionnaire & contrats API (`[DGOV-01..02]`)

- **[DGOV-01] Dictionnaire métier & contrat de données (`#161`)** [N4] : tenir un référentiel unique pour les données critiques (nom canonique, type, unité, fuseau/monnaie, plage valide, nullabilité, source autoritaire et responsable). Interdire deux unités ou définitions implicites sous le même champ (`amount` = centimes ou décimal ?).
- **[DGOV-02] Contrats HTTP, compatibilité et dépréciation (`#141`)** [N4] :

| Exigence API | Règle opérationnelle | Erreur fréquente |
|---|---|---|
| Sémantique HTTP | `GET`/`HEAD` sans effet de bord ; `PUT`/`DELETE` idempotents ; `POST` mutation | Action destructive ou création déclenchée sur `GET` |
| Codes explicites | `400`/`422` validation (RFC 9457), `409` conflit, `429` avec `Retry-After` | Tout renvoyer en `200 { ok: false }` ou `500` générique |
| Évolution compatible | Ajouter des champs optionnels sans casser l'existant ; sinon `/v2/` + `Deprecation`/`Sunset` | Renommer/supprimer un champ sans versionnement ni préavis |
| Test de contrat | Valider schéma OpenAPI / JSON Schema en CI face aux réponses réelles | Documentation OpenAPI écrite à la main divergente du code |

## 3. Privacy by Design & cycle de vie des données (`[PRIV-01..02]`)

- **[PRIV-01] Minimisation & cloisonnement (`#154`)** [N1, N4] : limiter les champs collectés au strict nécessaire de la finalité (RGPD Art. 5 & 25, texte officiel) ; séparer identité civile, justificatifs d'accès et télémétrie analytique (pseudonymisation), sans PII dans logs ni URL (`?email=...`).
- **[PRIV-02] Rétention bornée & purge complète (`#154`)** [N1, N4] : définir une durée de conservation par catégorie de donnée et implémenter la purge/anonymisation vérifiable sur tables principales, index de recherche, fichiers exportés et caches. Ne jamais déclarer la conformité RGPD complète automatiquement : faire valider par un expert/DPO selon juridiction (`legal-compliance`).

## 4. Sources & recette

- **Sources vérifiées** : RGPD (UE 2016/679 Art. 5 et 25, texte officiel `[N1]`), RFC 9110 (sémantique HTTP, texte officiel `[N4]`), RFC 9457 (Problem Details, texte officiel `[N4]`).
- **Recette** : rejouer 2 fois le même import mixte (lignes valides + invalides) et vérifier `0` doublon + compte exact des rejets ; valider l'OpenAPI/JSON Schema sur un jeu de requêtes valides et invalides ; vérifier l'absence de PII dans logs et la suppression réelle d'un compte de test.
