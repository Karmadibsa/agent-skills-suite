# Vision cible : comment ça tourne à terme

Statut : réflexion. Rien n'est installé. Les points marqués « à vérifier » le seront pendant le pilote.

## Le parcours d'un nouveau site, de A à Z

| Étape | Qui | Ce qui se passe | Ce qui en sort |
| --- | --- | --- | --- |
| 1. Brief | Axel | « Site pour une boutique de jeux de société » | Quelques lignes |
| 2. Cadrage | Claude (gros modèle) | Pose au plus 3 questions, choisit le registre visuel et les briques du catalogue, explique ses choix | `spec.md` + `site.config.json` |
| 3. Découpage | Claude + Spec Kit | Transforme la spec en tâches courtes ; marque `[P]` celles qui peuvent tourner en même temps | `tasks.md` |
| 4. Exécution | OpenCode (petits modèles) | Un agent par tâche, contexte minimal, doc via Context7, `verify` après chaque tâche | Code + tests verts |
| 5. Blocage | OpenCode → Claude | L'agent s'arrête et écrit `BLOQUE.md` (objectif, fichiers, essais, erreur). Claude répond par une piste ; l'agent reprend | Tâche débloquée |
| 6. Contrôle | Machine | `verify` local : tests, accessibilité, mentions légales complètes, Lighthouse, EcoIndex | Rapport |
| 7. Prévisualisation | Machine | Déploiement Netlify « brouillon » (URL privée) | Lien à regarder |
| 8. Validation | Axel | Regarde le lien, dit oui ou non | — |
| 9. Mise en ligne | Machine | Déploiement en production | Site en ligne |

Axel intervient aux étapes 1 et 8, et sur un blocage persistant. Le reste tourne seul.

## Les quatre pièces du système

### 1. La suite de skills = le cerveau (les méthodes)
Les skills disent **comment faire** : comment choisir une navigation, comment rédiger des mentions légales, comment tester. Ils restent courts.

### 2. La bibliothèque = les mains (le code prêt à copier)
Les briques contiennent **le code** : navigations, heroes, footers, gabarits légaux, workflows CI. Modèle shadcn : la brique est copiée dans le projet, puis adaptée. On ne l'installe pas comme une dépendance qu'on ne contrôle plus.

### 3. L'orchestration = le chef de chantier
Claude pense, Spec Kit découpe, OpenCode exécute. Un agent, une tâche.

### 4. La pipeline = le contrôle qualité
Même commande en local et sur GitHub. GitHub ne fait que rejouer ce qui passe déjà sur ton PC.

## Pourquoi « tout mettre dans la suite » doit rester léger

Un modèle paie (en tokens et en qualité) tout ce qu'on lui fait lire. Si chaque agent lit toute la bibliothèque, il devient lent, cher et moins précis, surtout un petit modèle.

La règle : **un index court, le détail à la demande.**

- Le skill contient une page courte : quoi faire, et où chercher.
- La bibliothèque a un index d'une ligne par brique (nom, usage, style, à éviter). L'agent lit l'index, choisit, puis ouvre uniquement les 2 ou 3 briques retenues.
- Les connaissances longues (études, références) restent dans des fiches lues seulement si la tâche le demande.

Ta suite le fait déjà en partie (`index-fiches.md`, `catalogue.jsonl`, `chercher.py`). Il faut l'étendre aux nouvelles briques et la mesurer.

## La pipeline, en local et en ligne

Une seule commande dans chaque projet : `npm run verify`.

| Contrôle | En local (ton PC) | Sur GitHub |
| --- | --- | --- |
| Tests unitaires | `verify` | rejoue `verify` |
| Tests navigateur (Playwright) | `verify` | rejoue `verify` |
| Mentions légales complètes | script de contrôle de `site.config.json` | rejoue |
| Lighthouse | Lighthouse CI en local (`lhci`) | sur les pull requests seulement |
| EcoIndex | plugin EcoIndex pour Lighthouse (à vérifier) | sur les pull requests seulement |
| Prévisualisation Netlify | `netlify deploy` (brouillon) | prévisualisation automatique Netlify |
| Production | `netlify deploy --prod`, après ton oui | idem, après ton oui |

Ce que ça change pour ton quota : avec 71 dépôts privés, chaque minute GitHub compte. Si tout passe d'abord en local (avec un contrôle avant chaque `git push`), GitHub ne fait plus qu'une vérification finale. Option suivante : faire de ton PC un « runner » GitHub, gratuit et illimité.

## OpenCode : la petite main

- Claude prépare : `spec.md`, `tasks.md`, critères de réussite par tâche.
- OpenCode exécute les lots en local, sur des petits modèles (Big Pickle ou autre).
- Relais vers Claude : d'abord manuel (OpenCode écrit `BLOQUE.md`, tu me le donnes). Ensuite, si ça vaut le coup, automatique via `claude -p` (Claude Code en mode commande, qui utilise ton abonnement). À vérifier : l'abonnement Claude n'est normalement pas utilisable comme modèle directement dans OpenCode.
- Plan B : sans OpenCode, Claude Code fait la même chose avec des sous-agents sur un modèle plus léger. Toute la méthode (skills, bibliothèque, pipeline) marche dans les deux cas.

## Ordre de construction proposé

1. Le tri « match ou non » des composants (voir `02-tri-des-composants.md`).
2. Les briques manquantes : navigations, heroes, footers.
3. `site.config.json` + gabarits légaux + leur script de contrôle.
4. `verify` local + workflow GitHub réutilisable + parcours Netlify.
5. Pilote OpenCode + Spec Kit + Context7 sur un dépôt fictif et public.
6. Mesure, puis généralisation à tes projets un par un.
