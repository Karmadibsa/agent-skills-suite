# Comment ça marche, concrètement

Améliorer la suite de skills ne suffit pas. La suite, c'est le **savoir** : elle dit comment faire. Il faut trois autres pièces pour que le travail se fasse vraiment, et pour qu'il se fasse avec des petits modèles.

## Les quatre pièces

| Pièce | C'est quoi | Où ça vit | Ça règle quel problème |
| --- | --- | --- | --- |
| **1. La suite de skills** | Les méthodes, la bibliothèque de composants, la nomenclature | Dépôt Agent Skills Suite, installé dans chaque projet | Les agents savent quoi faire et où chercher, sans tout relire |
| **2. Le kit de départ** | Un modèle de projet prêt : `site.config.json`, gabarits légaux, commande `verify`, workflow GitHub, `netlify.toml`, consignes pour les agents | Un dépôt modèle, copié à chaque nouveau site | Tu ne refais plus les mentions légales, la CI ni le déploiement |
| **3. Le découpage** | Spec Kit : cahier des charges → lots de tâches, une issue GitHub par lot | Dans chaque projet (`specs/`) | Le travail est rangé en petites tâches claires, que même un petit modèle peut faire |
| **4. L'exécution** | OpenCode avec des petits modèles, Context7 pour la doc, des sous-agents spécialisés | Installé sur ton PC | Le gros du code est écrit sans consommer tes comptes Claude |

## Le parcours d'un nouveau site

1. **Tu donnes le brief à Claude Code** : « site pour une boutique de jeux de société ».
2. **Claude prépare** (gros modèle, court et à forte valeur) :
   - pose quelques questions, une à la fois ;
   - choisit le style et les briques de la bibliothèque, et explique pourquoi ;
   - remplit `site.config.json` (nom, URL, éditeur, données collectées) ;
   - écrit le cahier des charges, puis le découpe avec Spec Kit en lots, avec une issue par lot.
3. **Un script crée le projet** à partir du kit de départ : mentions légales, CI et Netlify sont déjà là.
4. **Tu lances OpenCode** sur un lot. Un petit modèle :
   - fait les tâches du lot une par une ;
   - consulte Context7 avant d'utiliser une bibliothèque ;
   - lance `npm run verify` après chaque tâche, puis fait un commit ;
   - si ça échoue deux fois de suite, s'arrête et écrit `BLOQUE.md` (objectif, fichiers, essais, erreur).
5. **Claude relit** : le diff du lot terminé, ou le `BLOQUE.md` s'il y en a un. Il donne une piste ou valide.
6. **On passe au lot suivant.** Les lots marqués parallèles peuvent tourner en même temps dans plusieurs terminaux OpenCode.
7. **À la fin**, `verify` passe, la prévisualisation Netlify part, **tu regardes et tu valides**, puis mise en ligne.

## Où se fait l'économie

- Claude ne travaille qu'aux étapes 2 et 5 : réfléchir et relire. C'est peu de tokens pour beaucoup de valeur.
- L'étape 4, la plus longue (écrire le code), tourne sur un petit modèle dans OpenCode.
- Les index courts de la suite et le cache de documentation évitent de recharger les mêmes contenus.
- `verify` en local évite les minutes GitHub Actions gaspillées.

## Pourquoi un contrôle entre chaque lot

Le dépôt d'Addy Osmani le confirme : un orchestrateur IA qui enchaîne tout seul perd des nuances, saute les contrôles et coûte plus cher. On garde donc un point de contrôle entre les lots, mais il est rapide : Claude relit, et tu n'interviens que si quelque chose le demande.

## Et sans OpenCode ?

Tout fonctionne pareil, sauf l'étape 4 : Claude Code la fait avec des sous-agents sur un modèle plus léger. C'est la base de comparaison du pilote.

## Ce qu'on installera pour le pilote (rien n'est installé)

| Outil | Rôle | Source |
| --- | --- | --- |
| OpenCode | Exécuter les lots avec des petits modèles | opencode.ai |
| Spec Kit (`specify`) | Découper en lots | github.com/github/spec-kit, via `uv` (déjà sur ton PC) |
| Context7 (serveur MCP) | Doc officielle à jour pour les agents | context7.com |
| Netlify CLI | Prévisualisation et mise en ligne depuis ton PC | npm |
| Lighthouse CI, plugin EcoIndex | Audits dans `verify` | npm |
