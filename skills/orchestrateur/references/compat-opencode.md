# Compatibilité OpenCode, Claude Code et Spec Kit

Principe : tout est en fichiers Markdown et un script Python. Aucun appel propre à un outil.

| Outil | Usage | Statut |
| --- | --- | --- |
| Claude Code | Un lot = un sous-agent ou une session avec `lots/NN-nom.md` comme consigne | Utilisable |
| OpenCode | Même consigne, par exemple `opencode run "$(cat lots/04-nav.md)"`, modèle léger au choix | À vérifier au pilote |
| Spec Kit | Remplace les étapes 1 à 3 ; garder `spec.md`, `plan.md`, `tasks.md` et `[P]` | À évaluer sur dépôt fictif |
| Context7 | Documentation de bibliothèque à la demande dans un lot | À évaluer |

- Instructions communes : un `AGENTS.md` à la racine (lu par OpenCode et Claude Code) avec le style télégraphique et le renvoi vers `relais.md`.
- Plan B sans OpenCode : sous-agents Claude Code sur un modèle plus léger. La méthode ne change pas.
- Relais automatique (`claude -p`) : manuel d'abord, automatique seulement si le pilote le justifie.
- Pilote : dépôt fictif et public uniquement. Aucun code privé, secret ou donnée de l'hôpital dans un test externe.
- Ne rien installer, migrer ni résilier sans gain mesuré et sans accord du responsable.
