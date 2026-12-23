# 00 — Index, Taxonomie des Preuves & Anti-Complaisance IA (Version 2.0)

Statut : Référentiel Discovery & Roadmap V2.0 · Destiné aux agents IA avant toute rédaction de cahier des charges ou de code
Skill : project-discovery-validation

## 1. Mission du skill `project-discovery-validation`

Ce skill intervient avant la spécification (`product-spec-docs`) et la conception d'interface (`ux-ui-design`). Il sert à :

- **éviter les fonctionnalités inutiles** : chaque idée structurante passe par les mêmes questions ;
- **partir du terrain** : regarder ce qui existe déjà (dépôts, discussions, concurrents) avant de supposer un manque ;
- **garder une trace** : une roadmap par étapes, avec la preuve de chaque choix.

La profondeur suit la demande : une correction locale ne demande pas de cadrage, et un prototype jetable ou un essai technique restent permis avant la fin du cadrage.

## 2. Carte des documents

La table des fiches et de leurs moments de lecture est dans `SKILL.md` §2.

## 3. Taxonomie des Niveaux de Preuve

Afin d'éviter les décisions fondées sur de simples impressions, toute affirmation, exigence ou proposition de fonctionnalité doit être adossée à un Niveau de Preuve explicite (standardisé de [N1] à [N6]).

- [N1] Exigence réglementaire, conformité & sécurité vérifiées : Contrainte juridique stricte, conformité RGPD/privacy, sécurité, éthique IA, accessibilité légale (RGAA/WCAG) et évaluation précoce des risques majeurs.

- [N2] Résultat scientifique publié : Fait établi par la recherche scientifique (psychologie cognitive, économie comportementale, ergonomie, études empiriques peer-reviewed).

- [N3] Signal terrain vérifié, métriques & retours sourcés : Retours utilisateurs documentés, occurrences sur Reddit/GitHub, métriques d'impact mesurées, avis vérifiables ou benchmarks concurrentiels précis.

- [N4] Standard, contrainte technique & seuil d'interactivité : Limite d'API, contrainte d'infra, complexité algorithmique et respect du seuil de réactivité Doherty (~400 ms) aligné sur le référentiel UX/UI (00B).

- [N5] Hypothèse produit argumentée : Déduction logique basée sur une cohérence métier interne, mais ne disposant pas encore d'une confirmation directe sur le terrain.

- [N6] Intuition brute à tester : Idée non vérifiée, préférence personnelle ou concept abstrait à tester avant d'investir du temps de développement (risque élevé de gadget).

## 4. Règles anti-complaisance

Les modèles de langage ont une tendance documentée à approuver ce qu'on leur propose (*sycophancy* : Perez et al., 2022 ; Sharma et al., 2023).

Cinq règles la limitent. Leur profondeur suit l'enjeu (règle 1).

### Règle 1 : Interdiction de valider par réflexe

Pas de formule d'approbation automatique (« Excellente idée ! », « C'est très pertinent »). L'analyse reste sobre et regarde les risques, avec une profondeur proportionnée :

- Idées mineures / Ajustements secondaires : Arbitrage rapide sans sur-procédure, centré sur la cohérence globale et l'impact immédiat.

- Décisions structurantes / Features majeures : Analyse complète soumise aux 5 filtres d'évaluation et à la taxonomie des preuves.

### Règle 2 : Test du « Contre-Argument Obligatoire »

Pour chaque fonctionnalité structurante, rédiger une section intitulée (une phrase suffit pour un ajustement mineur) :
« Pourquoi cette fonctionnalité pourrait être inutile ou nuisible ».
Elle examine au minimum :

- La charge cognitive supplémentaire imposée à l'utilisateur.

- La friction d'usage ou la dégradation de l'expérience globale.

- Les effets secondaires psychologiques (ex. anxiété du choix, lassitude).

- La complexité de maintenance et la dette technique induite.

### Règle 3 : Proposition systématique d'une alternative minimaliste

Pour chaque fonctionnalité structurante, proposer une version minimaliste, visée « 3× plus simple » à développer et à utiliser (ex. remplacer un moteur de configuration dynamique par un paramètre par défaut intelligent, ou un tableau de bord 3D par une liste textuelle structurée).

### Règle 4 : Détection explicite des biais cognitifs

Signaler, quand ils semblent présents, les biais suivants :

- Biais de confirmation : Ne retenir que les signaux qui arrangent l'idée initiale.

- Effet IKEA : Survaloriser une fonctionnalité au seul motif qu'on a passé du temps à la concevoir.

- Syndrome de l'objet brillant (Shiny Object Syndrome) : Vouloir intégrer des technologies complexes (IA, Blockchain, 3D, animations lourdes) sans besoin utilisateur réel.

- Biais des coûts irrécupérables : Persister dans le développement d'un module bancal sous prétexte qu'il a déjà été commencé.

### Règle 5 : Grille d'arbitrage et Verdict tranché

Chaque évaluation se conclut par un seul des 4 statuts suivants, avec sa raison et ses niveaux de preuve :

- [VALIDÉ - CŒUR MVP] : Fonctionnalité indispensable au fonctionnement minimal du produit, adossée à une preuve [N1], [N2], [N3] ou [N4].

- [ADAPTÉ - VERSION SIMPLIFIÉE] : L'idée de base est retenue mais ramenée à sa version minimaliste pour réduire le coût et la complexité.

- [À TESTER AVANT DE CODER] : Hypothèse prometteuse mais relevant du niveau [N5] ou [N6]. Demande un test utilisateur ou un prototype rapide avant le développement destiné à être livré.

- [ÉCARTÉ / REPORTÉ] : Fonctionnalité identifiée comme gadget, inutile, nuisible à l'expérience utilisateur ou techniquement disproportionnée.
