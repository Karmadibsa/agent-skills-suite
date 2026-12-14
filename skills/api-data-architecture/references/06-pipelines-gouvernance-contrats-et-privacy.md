---
title: Pipelines de données, gouvernance, contrats API et Privacy by Design
issues: "#141, #154, #159, #161"
---

# 06 — Pipelines de données, gouvernance, contrats API et Privacy by Design

Complète `02` (contrats API) et `03` (RGPD/sauvegardes) lorsque l'application intègre des flux d'import/ETL, expose des API versionnées ou gouverne des jeux de données multi-sources (`#141`, `#154`, `#159`, `#161`).

## 1. Pipelines fiables & provenance (`[PIPE-01..02]`)

- **[PIPE-01] Idempotence et rejouabilité (`#159`)** [N4] : concevoir chaque étape d'import ou de transformation pour pouvoir être rejouée sans doublon (`upsert` sur clé métier ou empreinte SHA-256) ni effet partiel invisible.
- **[PIPE-02] Lignage et validation aux frontières (`#159`)** [N4] : conserver trace de la source, de la date d'ingestion et de la version de règle de transformation ; rejeter ou isoler en file d'anomalie (*dead-letter*) toute ligne invalide plutôt que corrompre silencieusement une agrégation.

## 2. Gouvernance, dictionnaire & contrats (`[DGOV-01..02]`)

- **[DGOV-01] Dictionnaire métier et contrat de données (`#161`)** [N4] : documenter chaque champ critique (nom canonique, type, unité, contrainte de nullabilité, source autoritaire et propriétaire) et valider tout changement de schéma par test de contrat avant déploiement.
- **[DGOV-02] Compatibilité HTTP & dépréciation annoncée (`#141`)** [N4] : ne jamais casser un endpoint consommé sans versionnement (`/v2/` ou champ additif rétrocompatible), respecter la sémantique HTTP (`GET` sûr/idempotent, `PUT`/`DELETE` idempotents, `400`/`409`/`422`/`429` explicites) et annoncer une fenêtre de retrait.

## 3. Privacy by Design & cycle de vie (`[PRIV-01..02]`)

- **[PRIV-01] Minimisation et séparation des contextes (`#154`)** [N1]/[N4] : ne collecter que les attributs strictement nécessaires à la finalité déclarée (RGPD Art. 5 & 25) ; séparer identité civile, secrets/jetons et journaux analytiques via identifiants pseudonymisés.
- **[PRIV-02] Rétention bornée & effacement vérifiable (`#154`)** [N1]/[N4] : attacher une durée de conservation et un mécanisme réel de purge ou d'anonymisation (y compris dans exports, caches et sauvegardes documentées) ; consulter `legal-compliance` et faire valider les obligations juridiques par un conseil compétent.

## Contre-exemples & recette

- **À rejeter** : import CSV qui insère une seconde fois les mêmes lignes en cas de timeout ; endpoint `GET` qui déclenche une suppression ; colonne `amount` tantôt en centimes tantôt en euros ; conservation illimitée de logs nominatifs.
- **Recette** : rejouer deux fois le même lot d'import et vérifier l'absence de doublon, tester un champ invalide isolé sans blocage silencieux, et contrôler l'expiration/purge des données personnelles de test.
