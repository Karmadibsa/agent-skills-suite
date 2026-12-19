# Règles de communication des agents

Statut : proposition. S'applique à tous les agents : petits modèles dans OpenCode, Claude, vérificateurs.

## 1. Entre agents et dans les rapports : style télégraphique (« homme des cavernes »)

Pour économiser des tokens, tout ce qu'un agent écrit pour un autre agent, pour un journal ou pour un compte rendu de lot est réduit au strict nécessaire :
- pas de politesse, pas d'introduction, pas de résumé de ce qui vient d'être dit ;
- pas de reformulation de la consigne ;
- des mots-clés, des listes, des chemins de fichiers, des chiffres ;
- uniquement ce qui a changé, ce qui bloque, ce qui reste.

Exemple de compte rendu de lot :

```
Lot 3 fini. nav.html, nav.css. Tests 12/12 verts.
Bloque : aucun.
Doute : Échap ferme menu mobile, pas testé lecteur d'écran.
Suite : lot 4.
```

Au lieu de : « J'ai bien terminé le lot 3 qui consistait à créer la navigation. Pour cela, j'ai modifié les fichiers… »

Ce style ne s'applique jamais au contenu du site (textes, pages légales) ni au code.

## 2. Quand une question te remonte : une fiche de décision complète

Le style télégraphique s'arrête là : une question pour Axel doit permettre de décider **sans rien aller chercher**. Courte, mais complète, en phrases claires.

```
DÉCISION — <le sujet en une ligne>

Contexte : ce qui se passe et pourquoi la question se pose (2-3 phrases).

Options :
A. <option> — avantage / inconvénient / coût ou délai
B. <option> — avantage / inconvénient / coût ou délai
(C. si utile)

Je recommande : <A, B ou C>, parce que <raison principale>.
Si tu ne réponds pas : <ce qui reste bloqué, ou ce qui se fera par défaut>.
```

Règles :
- **Une décision par fiche.** Plusieurs questions : plusieurs fiches, la plus urgente d'abord.
- **Toujours une recommandation**, avec sa raison. « À toi de voir » n'est pas une réponse.
- **Ne remonter que ce qui est vraiment à Axel** : goût, budget, client, juridique, risque. Ce qu'on peut trancher avec la checklist, la documentation ou le cahier des charges, l'agent le tranche seul et le note.
- Un petit modèle bloqué remonte d'abord à Claude, en style télégraphique. Claude ne remonte à Axel que si c'est une vraie décision, sous forme de fiche.

## 3. Ce que ça économise vraiment

Le style télégraphique réduit les tokens **écrits** par les agents. Une grande partie du coût vient aussi de ce qu'ils **lisent** (fichiers, documentation, historique). Les deux économies vont ensemble : style court, et ne charger que ce qui sert (« index court, détail à la demande »). Le gain sera mesuré pendant le pilote, avant toute conclusion.

## Où le mettre

Une règle courte dans le fichier d'instructions commun lu par tous les agents (`AGENTS.md`, lu par OpenCode comme par Claude Code), et le modèle de fiche de décision dans la suite.
