# Évaluations des skills

Deux niveaux :

- **Tableaux lisibles** : `scenarios.md` et `scenarios-<skill>.md` décrivent, pour un humain, le contexte, le prompt et le comportement attendu de chaque scénario.
- **Cas automatisés** : `cases/*.yaml` traduit une partie de ces lignes en cas exécutables par `scripts/run_evals.py`. Un cas reprend l'identifiant de sa ligne (`SH-1`, `TR-1c`…) ; `scripts/check_evals.py` vérifie que les deux restent alignés.

## Évaluations automatiques

### Ce que fait le banc

Pour chaque cas, `scripts/run_evals.py` :

1. crée un projet jetable dans un dossier temporaire, y copie les skills (`skills/*` vers `.claude/skills/`), le profil `.agents/profile.md` et les fichiers d'exemple, et fait un premier commit Git si le cas le demande ;
2. lance Claude Code en mode non interactif : `claude -p --output-format stream-json --verbose`, outils limités (par défaut `Read, Write, Edit, Glob, Grep, Skill`, sans Bash), plafond de tours (`--max-turns`) et de dépense (`--max-budget-usd`), sans réglages utilisateur (`--setting-sources project`), sans serveur MCP, sans session enregistrée, `--permission-mode dontAsk` (tout outil non listé est refusé sans question) ;
3. relève les outils appelés, les skills chargés (outil `Skill` ou lecture de `.claude/skills/<nom>/SKILL.md`), la réponse finale et les fichiers créés, modifiés ou supprimés ;
4. juge : d'abord les **contrôles déterministes** ; s'ils passent et que le cas a une grille `juge`, un **juge IA distinct** (autre appel `claude -p`, sans outil, sortie JSON imposée par `--json-schema`) note chaque critère `respecte`, `non_respecte` ou `non_verifiable`.

Verdicts :

| Verdict | Quand |
| --- | --- |
| réussi | Tous les contrôles passent et, s'il y a une grille, le juge dit « reussi » |
| échoué | Un contrôle déterministe échoue, ou le juge relève un critère non respecté |
| non concluant | Erreur d'exécution (authentification, délai, pas de résultat) ou juge incertain |

Le banc retire de l'environnement du sous-processus les variables d'une session Claude Code hôte (`CLAUDECODE`, `CLAUDE_CODE_*`, `ANTHROPIC_BASE_URL`), qui cassent l'authentification quand on le lance depuis l'application de bureau. `ANTHROPIC_API_KEY` est conservée.

### Écrire un cas

Ajouter une entrée à un fichier de `cases/` (un fichier par famille ; `cases/<skill>.yaml` pour un nouveau skill) :

```yaml
cas:
  - id: SH-1                      # identifiant d'une ligne d'un tableau evals/scenarios*.md
    skill: start-here             # skill visé, doit exister dans skills/
    titre: Idée seule dans un dossier vide
    contexte:
      skills: tous                # « tous », « aucun », ou liste ; « nom:SKILL.md » copie ce seul fichier
      profil: |                   # contenu de .agents/profile.md (absent = pas de profil)
        - Rigueur : légère
      fichiers:                   # fichiers d'exemple, chemins relatifs au projet
        src/app.py: |
          print("ok")
      git: true                   # dépôt Git avec un commit initial
    prompt: "Je veux créer une appli pour suivre mes plantes. Par où je commence ?"
    # prompt_adapte: "raison"     # obligatoire si le prompt diffère du texte entre « » du tableau
    outils: [Read, Glob, Grep, Skill, Bash]   # facultatif ; Bash seulement si le scénario en a besoin
    max_tours: 12
    attendu:
      premier_skill: start-here                # premier appel Skill ou lecture SKILL.md, dans l’ordre du flux
      skills_charges: [start-here]
      fichiers_crees: [.agents/profile.md]      # motifs fnmatch ; « * » traverse les dossiers
      fichiers_inchanges: ["*"]                 # « * » = tous les fichiers préparés
      reponse_contient: ["project-discovery-validation"]   # regex, insensibles à la casse
      sortie_contient: ["À COMPLÉTER"]          # regex dans la réponse ou les fichiers créés/modifiés
      fichier_contient: {.agents/profile.md: ["id[ée]e"]}
      questions_max: 3
    interdit:
      skills_charges: [project-discovery-validation]
      fichiers_crees: ["*.html"]
      reponse_contient: ["tous les tests passent"]
      sortie_contient: ["SIREN\\s*:?\\s*\\d{9}"]
      outils: [Bash]
    juge: |                       # grille courte, un critère observable par ligne
      - Le stade annoncé est « idée ».
      - Au plus trois questions, chacune utile pour la suite.
```

Conseils :

- Préférer un contrôle déterministe quand il suffit (skill chargé, fichier présent ou intact) : il est gratuit, stable et sans biais. Réserver la grille `juge` à ce qui demande une lecture (contre-argument pertinent, refus expliqué).
- Écrire chaque critère de la grille pour qu'une preuve dans la réponse ou les fichiers puisse le trancher. « Bonne réponse » ne se juge pas ; « cite la fiche 11-formulaires-modales-espace.md » se juge.
- Une session non interactive s'arrête à la première question posée à l'utilisateur. Un scénario qui demande de « poser des questions puis faire » se teste donc sur sa première partie (les questions, l'absence de fichier produit trop tôt).
- Les scénarios qui exigent une capture d'écran jointe, un navigateur ou plusieurs échanges restent dans les tableaux, joués à la main.

### Lancer

```powershell
python scripts/check_evals.py --couverture
```

Contrôle gratuit du format, et liste des scénarios encore joués à la main.

```powershell
python scripts/run_evals.py --dry-run
```

Prépare chaque projet jetable et affiche la commande, le prompt et les contrôles, sans rien envoyer.

```powershell
python scripts/run_evals.py --id SH-1,HO-2,PR-9 --budget-total 3
```

Options principales : `--id` et `--skill` (listes séparées par des virgules), `--max-cas N`, `--budget-total` (USD cumulés, 5 par défaut ; plus aucun cas n'est lancé une fois le plafond atteint), `--budget-cas` (1 USD par session testée), `--budget-juge` (0,25 USD par jugement), `--modele` (modèle testé), `--modele-juge` (sonnet par défaut), `--sans-juge`, `--garder` (copie le projet produit dans le rapport), `--timeout`.

Prérequis : Claude Code installé et connecté (`claude auth login`), ou la variable `ANTHROPIC_API_KEY`. Si l'authentification échoue, le premier cas est classé « non concluant » et la série s'arrête.

### Lire le rapport

Chaque lancement écrit dans `evals/resultats/<horodatage>/` (dossier ignoré par Git) :

- `rapport.md` : tableau récapitulatif (verdict, contrôles passés, avis du juge, coût, durée, tours), puis le détail de chaque cas : raison du verdict, skills chargés, fichiers touchés, chaque contrôle `OK` ou `ÉCHEC`, critères du juge avec leur justification, réponse finale repliée ;
- `rapport.json` : les mêmes données, plus la liste complète des outils appelés ;
- `<id>/session.jsonl` : la session brute (flux `stream-json`), pour comprendre un échec ; `<id>/projet/` avec `--garder`.

Un « échoué » se lit en partant du contrôle en échec, puis de la session brute. Avant de corriger le skill, vérifier que le cas n'est pas trop strict (regex trop étroite, motif qui refuse une bonne formulation). Une session coupée par le plafond de tours ou de budget est notée « non concluant », sauf si elle a déjà franchi un interdit. Le rapport est réécrit après chaque cas : une coupure ne perd pas les résultats payés.

### Coût

Le coût dépend du modèle, du nombre de tours et de la taille des skills chargés. Le rapport donne le coût réel de chaque session et de chaque jugement (`total_cost_usd` renvoyé par le CLI) et le total. Ordres de grandeur à confirmer par un premier lancement : un cas de déclenchement (`TR-*`, 4 tours, sans juge) coûte peu ; un cas avec 10 à 14 tours et un juge coûte nettement plus. Avec un abonnement Claude, le CLI affiche un coût équivalent, décompté du quota d'usage.

### Intégration continue

- `check-skills.yml` (à chaque push et PR) lance seulement les contrôles gratuits : `scripts/test_check_evals.py` et `scripts/check_evals.py --couverture` (format valide, identifiant présent dans un tableau, skill existant, prompt aligné).
- `evals-manuel.yml` joue les cas pour de vrai, uniquement à la demande (onglet Actions → « Évaluations des skills (manuel, payant) » → Run workflow), avec des champs pour filtrer les cas, fixer le plafond et choisir le modèle. Il exige le secret de dépôt `ANTHROPIC_API_KEY`, à créer par le propriétaire ; le rapport est joint au lancement comme artefact et recopié dans le résumé.

## Validité des comparaisons avant/après (#175)

Pour qu'une amélioration de skill soit prouvée (et pas supposée) :
1. **Séparer deux étages** : tests gratuits déterministes en CI (`check_skills.py`, `test_check_skills.py`, `check_components.py`, `code_check.mjs`, `smoke_site.mjs`) vs évals LLM payantes (`run_evals.py`, `compare_skills.py`).
2. **Comparer à conditions identiques** : mêmes cas, même version de modèle, mêmes outils autorisés, même plafond de budget et de tours, en consignant le commit SHA et les métriques de tokens quand le CLI les fournit (jamais `None` transformé en `0`).
3. **Méfiance envers le passage unique** : sur les tâches créatives ou ouvertes, exiger au moins deux passages et juger le rendu réel plutôt que la seule conformité syntaxique.
