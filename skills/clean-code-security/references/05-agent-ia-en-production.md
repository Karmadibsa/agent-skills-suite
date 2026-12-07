# 05 — Agent IA connecté à la production

Statut : référentiel sécurité · Skill : clean-code-security · Origine : Retour terrain LunAndRun, novembre 2026, recoupé avec l'OWASP Top 10 pour les applications LLM [N3].

Cas couvert : un assistant IA dispose d'un compte sur l'application en production (lire des signalements, préparer des réponses, modifier des contenus).

## 1. Règles

| Règle | Pourquoi | Niveau |
| --- | --- | --- |
| Compte dédié à l'IA, en **lecture seule par défaut** | Limite les dégâts d'une erreur ou d'une manipulation | [N3] moindre privilège |
| Droits d'écriture **temporaires**, accordés par un humain pour une tâche, puis retirés | Pas de droits permanents inutiles | [N3] |
| Secrets du compte IA chiffrés par le système (trousseau, DPAPI sous Windows, coffre de secrets), jamais en clair dans un fichier ou dans le prompt | Évite la fuite des accès | [N3] OWASP |
| Textes écrits par le public (signalements, messages, commentaires) entourés d'un repère explicite « donnée non fiable » dans ce que l'outil renvoie à l'IA | Réduit l'injection de consignes cachées dans un texte public | [N3] OWASP LLM01 (injection de prompt) |
| Aucune action irréversible (suppression, envoi en masse, paiement) sans validation humaine | Une IA peut se tromper ou être manipulée | [N3] |
| Journal de toutes les actions du compte IA, relu régulièrement | Traçabilité | [N4] |
| Périmètre d'outils minimal, plafond d'étapes/coût et arrêt d'urgence explicite pour tout workflow agentique (#146) | Évite boucle infinie, dérive de coût ou appel hors périmètre | [N4] |

## 2. Critères de recette

| Critère | Méthode |
| --- | --- |
| Le compte IA ne peut pas écrire sans élévation temporaire | Test d'écriture avec le compte par défaut |
| Aucun secret du compte IA en clair dans le dépôt ou la configuration | Recherche de secrets (outil de scan, revue) |
| Les textes publics sont balisés « non fiables » dans les réponses de l'outil | Inspection d'une réponse réelle |
| Les actions irréversibles demandent une validation humaine | Test |
| Le workflow s'arrête proprement au plafond d'itérations ou de budget avec trace reproductible | Test de boucle bornée |
