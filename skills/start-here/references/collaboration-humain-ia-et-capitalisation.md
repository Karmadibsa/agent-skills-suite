---
title: Collaboration humain-IA, coordination, pédagogie et capitalisation
issues: "#146, #169, #171, #172, #173, #176"
---

# Collaboration humain-IA, coordination, pédagogie et capitalisation

Cadre transverse pour calibrer l'autonomie des agents, éviter les conflits multi-sessions, transmettre clairement et boucler le retour d'expérience (`#146`, `#169`, `#171`, `#172`, `#173`, `#176`).

## 1. Autonomie contrôlée & validation humaine (`[COOP-01..03]`)

- **[COOP-01] Matrice des 3 paliers d'autonomie (`#146`, `#171`)** [N3, N4] :

| Palier | Actions autorisées | Garde-fou obligatoire |
|---|---|---|
| **1 · Lecture & diagnostic** | Explorer le dépôt, exécuter lints/tests en lecture seule, analyser journaux | Signaler périmètre lu vs non vérifié |
| **2 · Édition réversible locale** | Modifier code/fiches sur branche dédiée, ajouter tests locaux, maquettes | Rester dans les fichiers du lot ; zéro action externe |
| **3 · Acte externe ou irréversible** | `git push`, fusion `main`/`dev`, publication, suppression définitive, paiement | **Arrêt obligatoire** jusqu'à accord humain explicite |

- **[COOP-02] Décision humain-dans-la-boucle calibrée (`#171`)** [N3] : devant une ambiguïté structurante (architecture, texte d'identité, suppression, compromis coût/risque), présenter les 2–3 options avec conséquences concrètes et recommandation motivée — ne jamais camoufler un choix incertain sous un aplomb artificiel ni bloquer pour des détails triviaux.
- **[COOP-03] Coordination multi-agents sans conflit (`#172`)** [N4] : dans un découpage multi-lots (`sessions-en-parallele.md`), chaque agent reçoit fichiers propriétaires exclusifs, entrées/sorties typées, commande de test propre et ordre d'intégration par le coordinateur. Aucun agent ne touche silencieusement aux modifications locales d'un autre chantier.

## 2. Pédagogie concise, recherche ciblée & capitalisation (`[CAP-01..02]`)

- **[CAP-01] Pédagogie progressive & récupération ciblée (`#169`, `#176`)** [N3, N4] : structurer toute restitution en **3 couches** — verdict/réponse directe en tête (`< 4` lignes), faits et preuves (`fichier:ligne`, commande exacte), puis pistes ou limites — en adaptant le vocabulaire au lecteur (non-technique vs développeur). Pour le chargement documentaire, passer par `index-fiches.md` et ne lire que les sections utiles afin d'éviter la dilution d'attention et le gaspillage de tokens.
- **[CAP-02] Boucle d'amélioration fermée (`#173`)** [N4] : une règle issue d'un incident ou d'un retour utilisateur (`retour-experience.md`) n'est considérée capitalisée que si elle combine : **(1)** règle datée avec contre-exemple dans `references/` ou `.agents/profile.md`, **(2)** scénario ajouté dans `evals/` ou contrôle statique dans `scripts/`, et **(3)** re-vérification lors du chantier suivant.

## 3. Sources & recette

- **Sources vérifiées** : Amershi et al. (2019, *Guidelines for Human-AI Interaction*, ACM CHI, notice `[N2]`), Minto (structure conclusion d'abord `[N4]`), retours multi-sessions de la suite (`HANDOFF.md` / `sessions-en-parallele.md`).
- **Recette** : vérifier pour tout agent configuré qu'aucune action de palier 3 ne s'exécute sans accord, que seules les fiches pertinentes sont chargées, et qu'une nouvelle règle ajoutée après incident possède un test/scénario associé.
