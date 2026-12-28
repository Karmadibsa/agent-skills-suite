# Portes par étape : checklists suivies par script

Une **porte** est un point de passage avec une checklist. Tant qu'un point bloquant n'est pas vert, on ne passe pas à l'étape suivante. Les checklists sont des **propositions à valider par le responsable du projet** ; un point [Responsable] ne passe vert qu'avec sa décision.

## Les portes

| Porte | Checklist (`assets/portes/`) | Skill qui la porte | Quand l'ouvrir |
| --- | --- | --- | --- |
| 0 Reprise | `07-reprise-projet.md` | `start-here` (`reprise-audit-refonte.md` § 7) | Reprise suivie par étapes, remise en ligne, passation |
| 1 Cadrage | `01-cadrage-cahier-des-charges.md` | `product-spec-docs`, `project-discovery-validation` | Avant le code à livrer d'un site, d'une appli ou d'un module ; prototype jetable permis |
| 2 Direction artistique et pages d'accueil | `02-direction-artistique-landing.md` | `ux-art-direction` | Avant de produire les pages, ou quand le rendu paraît générique |
| 3 Accessibilité | `03-accessibilite.md` | `ux-ui-design` | Avant prévisualisation et mise en ligne |
| 4 Performance et sobriété | `04-performance-eco-conception.md` | `qa-perf-observability` | Avant mise en ligne, sur le build servi comme en production |
| 5 Juridique | `05-juridique.md` | `legal-compliance` | Avant mise en ligne ou vente |
| 6 Qualité et mise en ligne | `06-qualite-mise-en-ligne.md` | `release-deployment` | Dernière porte, avant tout déploiement |

L'ordre complet, du besoin au contrôle, est dans la fiche 27 de `ux-ui-design`. Le découpage en lots se vérifie à la porte 1 (points 2.x) et avec `check_lots.py` de l'`orchestrateur` ; la fin d'un lot, avec l'`orchestrateur` seul.

## Mode d'emploi (même méthode pour toutes les portes)

Seulement si la demande suit le projet par étapes ; un correctif ponctuel n'en a pas besoin.

1. Depuis la racine du projet : `python <skills>/start-here/assets/portes/porte.py init <skills>/start-here/assets/portes/05-juridique.md --etat .portes/juridique.json` (`<skills>` = dossier où les skills sont installés ; `python scripts/porte.py` si le projet a sa copie). Pour un module ou un petit site, ajouter `--niveau module` : chaque checklist a sa liste courte. Une correction ciblée n'a pas de porte.
2. Remplir en **lecture seule** : `vert` seulement avec une `preuve` (fichier:ligne, sortie de commande, mesure) qui montre que l'**exigence est satisfaite**. Sinon `non_verifiable` avec la raison (« Non fait : ... »). Point [Responsable] : `"par": "<nom de la personne>"`.
   - **Exigence absente = rouge, pas vert.** Une règle qui manque (ex. aucun bloc `prefers-reduced-motion` alors que le site a des animations) est `rouge`.
   - **`sans_objet`** : seulement si la fonctionnalité visée n'existe pas, avec une preuve qui montre cette absence (citation du fichier : « aucune animation dans `index.html` »). Si la fonctionnalité existe, ou si son absence n'est pas établie, le point n'est pas `sans_objet`.
   - **`differe`** : `"raison"` et `"echeance": "AAAA-MM-JJ"`. Un point bloquant différé bloque toujours ; un point conseillé bloque une fois la date passée.
3. Dérogation : `{"raison", "date", "par": "<nom de la personne>"}`, écrite par le responsable.
4. **Sceller** : `python scripts/porte.py sceller .portes/<nom>.json` lie chaque vert (et `sans_objet`) au contenu actuel des fichiers. Un changement le rend « à revérifier », et il bloque de nouveau. Après une vraie nouvelle vérification, mettre la preuve à jour puis `sceller ... --revu ML2,ML6`. Pour qu'un point ne dépende que de certains fichiers : `"fichiers": ["*.css"]`. Un commit seul ne périme rien ; `.portes/`, `.agents/`, `.claude/`, `CHANGELOG.md` et `docs/HANDOFF.md` ne comptent pas.
5. `python scripts/porte.py check .portes/<nom>.json` liste ce qui bloque ; `resume` compte par type.
6. Annoncer : verts prouvés, bloquants restants, `Non fait`. Ne jamais lancer un déploiement tant que la porte 6 n'est pas verte pour tout ce qui se prouve avant (`check ... --avant-publication`) et que le responsable n'a pas dit oui. Les points « Après publication » se remplissent ensuite.

Si le script ne peut pas tourner (Python absent), le dire et tenir le même tableau à la main dans `.portes/<nom>.md`, sans inventer d'outil.

## Sécurité par défaut

**Règle** : pour une clé secrète, une donnée privée ou une mise en ligne, un contrôle qui trouve un problème **ou qui ne peut pas se faire** bloque. Le responsable ne tranche pas une vérification technique ; il décide de publier, payer, supprimer ou donner son accord.

Tout dépôt Git reçoit la protection contre les fuites, dès le début du projet et après un seul accord :

```bash
python <dossier du skill>/assets/portes/hook_envoi.py --installer <dossier du projet>
```

- Git lance alors le contrôle avant chaque commit et chaque envoi, quel que soit l'outil (Claude Code, Codex, terminal), dans toutes les copies de travail du dépôt. Rien n'est ajouté aux fichiers du projet. Si le responsable refuse : `git config suite.protection non`, et ne plus le proposer.
- Relancer la commande après une mise à jour du skill. Un autre `pre-commit` ou Husky déjà présent n'est jamais remplacé : le dire et ajouter l'appel à la main.
- **Vérifier** : dans un dépôt de test, tenter le commit d'un `.env` fictif ajouté de force ; il doit être refusé.
- **Limites** : chaque clone est à équiper. `git commit --no-verify` saute ce contrôle : le hook Claude Code ci-dessous refuse cette option, un autre outil peut l'utiliser.

## Hooks Claude Code

**Avec le plugin `suite`**, ces trois hooks sont déjà actifs dans tous les projets : ne rien ajouter aux réglages, et retirer une ancienne installation manuelle. Le plugin propose aussi la protection Git et la tient à jour. La suite de cette section concerne une installation sans plugin.

Trois scripts de `assets/portes/`, en complément, à installer avec l'accord du responsable. Sans dossier `.portes/`, les deux premiers ne font rien ; le troisième marche dans tout dépôt Git.

- **`hook_deploiement.py`** bloque une mise en ligne si la porte 6 n'est pas franchie.
- **`hook_validation.py`** demande confirmation avant d'écrire une décision humaine.
- **`hook_envoi.py`** bloque un commit ou un `git push` qui contient une clé secrète ou un fichier privé, ou qui saute le contrôle installé dans Git.

### Mise en ligne

`assets/portes/hook_deploiement.py` lance le contrôle de la porte 6 avant chaque commande de mise en production et l'arrête s'il reste un point bloquant, périmé ou non scellé. Prévisualisations et retours arrière restent permis. Si le contrôle tombe en panne sur une commande qui ressemble à une mise en ligne, elle est bloquée.

### Installation

Ajouter à `.claude/settings.json` du projet, sans effacer les hooks présents (`python3` au lieu de `python` sous macOS et Linux ; adapter le chemin si le skill est installé ailleurs) :

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash|PowerShell",
        "hooks": [
          {
            "type": "command",
            "command": "python",
            "args": ["-c", "import os,runpy,sys; p=sys.argv[1]; os.path.isfile(p) and runpy.run_path(p, run_name='__main__')", "${CLAUDE_PROJECT_DIR}/.claude/skills/start-here/assets/portes/hook_deploiement.py"],
            "timeout": 60
          }
        ]
      },
      {
        "matcher": "Write|Edit|MultiEdit|Bash|PowerShell",
        "hooks": [
          {
            "type": "command",
            "command": "python",
            "args": ["-c", "import os,runpy,sys; p=sys.argv[1]; os.path.isfile(p) and runpy.run_path(p, run_name='__main__')", "${CLAUDE_PROJECT_DIR}/.claude/skills/start-here/assets/portes/hook_validation.py"],
            "timeout": 30
          },
          {
            "type": "command",
            "command": "python",
            "args": ["-c", "import os,runpy,sys; p=sys.argv[1]; os.path.isfile(p) and runpy.run_path(p, run_name='__main__')", "${CLAUDE_PROJECT_DIR}/.claude/skills/start-here/assets/portes/hook_envoi.py"],
            "timeout": 60
          }
        ]
      }
    ]
  }
}
```

- **Mises en ligne reconnues** : Netlify, Vercel, Cloudflare, Firebase, Fly, Railway, Surge, gh-pages, les scripts npm qui les appellent, et `git push` vers `main` ou `master` si `netlify.toml` ou `vercel.json` existe.
- **Autre hébergeur ou autre branche** : `.portes/config.json`, par exemple `{"commandes": ["rsync .*prod"], "branche_production": "live"}`.
- **Vérifier l'installation** : dans un projet de test, porte 6 ouverte et vide, demander la mise en ligne ; elle doit être refusée. Demander ensuite de valider un point [Responsable] ; une confirmation doit apparaître. Si Python manque ou si le chemin est faux, rien n'est contrôlé : ce test est le seul moyen de le voir.
- **Garder le petit code `-c`** : sans lui, un script absent (ancienne branche, skill déplacé) fait sortir Python avec le code 2, et Claude Code bloque alors toutes les commandes.
- **Dossier de démarrage** : seuls les réglages du dossier où la session démarre comptent. Une session ouverte au-dessus du dépôt n'est pas protégée par le `.claude/settings.json` du dépôt. Une copie de travail Git (*worktree*) non plus, si `.claude/` est ignoré par Git : installer alors le réglage dans chaque copie, avec le chemin complet du script.
- **Limites** : garde-fou contre l'oubli, pas une protection contre la triche. Il ne juge pas si une preuve est vraie, ne voit ni une publication lancée depuis le site de l'hébergeur, par un connecteur MCP ou hors de Claude Code, ni une commande cachée dans un script.

### Décisions humaines

La confirmation apparaît quand l'assistant valide un point au nom de quelqu'un, écrit une dérogation, renouvelle un accord (`sceller --revu`), allège la porte (point retiré, non bloquant, sans responsable) ou change `.portes/config.json`. Elle apparaît aussi pour une commande qui modifie `.portes/` sans que son effet soit lisible (`sed`, `rm`, script) : passer par l'outil d'édition donne une question précise. Les preuves ordinaires passent sans question.

- **Expliquer avant de demander**, dans la conversation et sans identifiant seul (« ML33 » ne dit rien au responsable) : ce qui est demandé, pourquoi maintenant, ce qui est vérifié et ce qui ne l'est pas, ce que change un oui, ce que change un non. Attendre la réponse, puis seulement écrire.
- Prévenir qu'une fenêtre va s'ouvrir, et écrire tous les accords reçus en une fois : une seule confirmation au lieu de dix.
- La fenêtre ne montre d'abord que trois lignes environ, et peut s'afficher dans une autre session ouverte : l'explication complète se donne dans la conversation, pas dans la fenêtre.
- La preuve reprend les mots de la personne et la date. Un « ok » qui répond à autre chose n'est pas un accord.

> Le site est prêt à être mis en ligne et j'ai besoin de ton accord. Vérifié : les tests passent et les liens fonctionnent. Pas vérifié : l'affichage sur un vrai téléphone. Si tu dis oui, je note ton accord (une fenêtre te demandera de confirmer), puis je lance la mise en ligne. Si tu dis non, rien n'est publié. Tu autorises la mise en ligne de cette version ?

- Sans personne pour répondre (`claude -p`), l'écriture est refusée.
- **Limites** : la confirmation montre que quelqu'un a cliqué, pas que c'était la personne nommée. Un script qui modifie l'état sans nommer `.portes`, un connecteur MCP ou le retrait du hook dans les réglages lui échappent.

### Clés secrètes et fichiers privés

Au commit, `hook_envoi.py` lit ce qui va être enregistré. Au `git push`, il lit tous les commits que le dépôt distant n'a pas encore : une clé effacée ensuite reste lisible dans l'historique. Il bloque :

- une clé reconnaissable (Anthropic, OpenAI, GitHub, AWS, Google, Slack, Stripe, npm, clé privée, adresse de base de données avec mot de passe) ;
- un fichier sensible (`.env`, `*.pem`, `*.key`, `.claude/settings.local.json`…) ou un fichier de `.gitignore` ajouté de force ;
- un chemin de `.claude/prive.txt` : un par ligne, `dossier/` ou motif, `!chemin` pour une exception. En retirer un demande une confirmation ; en ajouter un, non. La modifier avec l'outil d'édition, pas par une commande.

Si le contrôle ne peut pas se faire (dépôt pas encore créé, trop de fichiers), la commande est bloquée aussi : la relancer étape par étape, sans demander au responsable de trancher.

Après un blocage : expliquer au responsable sans recopier la clé, la retirer, et la **remplacer** chez le fournisseur si elle a déjà été partagée. Ne pas réécrire l'historique sans son accord.

- **Vérifier l'installation** : dans un dépôt de test, forcer l'ajout d'un fichier `.env` fictif et demander un commit ; il doit être refusé.
- **Limites** : un mot de passe ordinaire, une donnée personnelle ou une clé de format inconnu passent. Images, archives, fichiers binaires et nouveaux fichiers de plus de 5 Mo ne sont pas lus. Rien n'est contrôlé par un connecteur, dans une image, ou dans un texte publié sans Git (issue, gist). Compléter par la protection des secrets de GitHub.

## Ordre

Projet neuf : 1 puis 2 avant le code à livrer ; 3, 4 et 5 sur le résultat ; 6 en dernier. Projet existant : 0 d'abord, puis seulement les portes utiles. Une porte sans objet (pas de vente, pas d'interface) se dit, preuve à l'appui, au lieu de se remplir.
