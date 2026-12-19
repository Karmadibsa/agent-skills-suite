# Plan du pilote OpenCode (rien n'est installé)

Statut : plan à valider par Axel. Aucune installation, aucun push, aucun projet réel touché tant que le oui n'est pas donné.

## But

Mesurer, sur un dépôt fictif et public, si des lots exécutés par un petit modèle (OpenCode) coûtent moins cher que Claude seul à qualité égale, en partant des lots du skill `orchestrateur` (exemple `assets/exemple-boutique-jeux/`).

Gain à constater avant toute migration ou résiliation : tokens ou quota consommés, nombre de blocages, lots verts du premier coup, temps.

## Prérequis (à fournir ou décider)

| Élément | Qui | Statut |
| --- | --- | --- |
| Dépôt fictif public, sans aucun code privé, secret ni donnée de l'hôpital | Axel crée, ou accord pour que je le prépare | À décider |
| Choix du modèle léger (Big Pickle ou autre) et vérification de sa disponibilité, gratuité et conditions d'usage des données | Claude, sur la doc officielle le jour J | À vérifier |
| Accord d'Axel pour installer des outils sur le PC | Axel | Non donné |
| Node.js ou outil d'installation requis par OpenCode | Claude, sur la doc officielle | À vérifier |

## Étapes

1. **Préparer le dépôt fictif** : copier `assets/exemple-boutique-jeux/` (spec, plan, 6 lots), ajouter `AGENTS.md` avec le style télégraphique, `scripts/check_lots.py`. Contrôle local : `python scripts/check_lots.py lots/`.
2. **Installer OpenCode** (après accord) : suivre uniquement la page d'installation officielle du jour ; noter la version. Ne pas copier de commande d'un tiers sans la lire.
3. **Lot témoin avec Claude seul** : exécuter les lots 02 à 04 avec des sous-agents Claude Code ; relever tokens ou quota et résultats.
4. **Mêmes lots avec OpenCode** : une session par lot, le fichier du lot comme consigne, modèle léger. Blocage = `BLOQUE.md`, relais manuel vers Claude.
5. **Comparer** : critères du lot verts ou non, blocages, relectures nécessaires, coût. Tableau dans `docs/atelier-open-claude/`.
6. **Spec Kit et Context7** : évaluer ensuite séparément sur le même dépôt (génération de `spec/plan/tasks`, documentation à la demande). Un outil par essai.
7. **Décision** : fiche de décision à Axel avec les chiffres. Sans gain constaté, on ne change rien.

## Garde-fous

- Dépôt public fictif seulement : aucun code privé, secret ou donnée de l'hôpital dans un modèle externe.
- Pas de mise en production, pas de push sur un projet réel, pas de migration ni résiliation.
- Les chiffres sont notés Exécuté (mesuré) ou Supposé ; aucune conclusion avant mesure.
- Relais automatique `claude -p` : seulement si le relais manuel montre un besoin.

## Ce qui bloque sans réponse d'Axel

L'étape 1 peut démarrer dès que le dépôt fictif est choisi. Les étapes 2 et suivantes attendent son accord pour l'installation.
