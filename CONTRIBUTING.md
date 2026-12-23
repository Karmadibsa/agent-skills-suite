# Contribuer

Les corrections de sources sont particulièrement bienvenues : indiquez la règle, la source et le niveau de preuve contesté.

## Proposer une modification

1. Modifier un skill, ou `shared/skill-preamble.md` pour le bloc commun.
2. Recopier le bloc commun et vérifier :

   ```bash
   python scripts/check_skills.py --fix
   python scripts/check_skills.py
   ```

   Le script contrôle le frontmatter, la taille des `SKILL.md`, les liens vers `references/`, la synchronisation du bloc commun et du registre 00B partagé entre les skills UX, la fraîcheur de l'index des fiches et l'absence de tableaux cassés. `--fix` régénère tout ce qui est généré. La même vérification tourne sur GitHub à chaque push et pull request.
3. Pour le site, suivre [docs/AJOUTER_AU_SITE.md](docs/AJOUTER_AU_SITE.md). Pour la bibliothèque de composants (`website/composants/`) :

   ```bash
   python scripts/check_components.py
   ```

   Il vérifie chaque fiche du catalogue, la démo, le CSS et le JS, la gestion du mouvement réduit et l'absence de ressource externe.
4. Pour le site, le test de fumée charge chaque page dans un navigateur, à 1280 et 375 px, avec et sans mouvement réduit :

   ```bash
   npm install --no-save --no-package-lock playwright@1.65.2
   npx playwright install chromium
   node scripts/smoke_site.mjs
   ```

5. Avant de proposer la modification, lancer tous les contrôles rapides :

   ```bash
   python scripts/run_local_checks.py
   ```

6. Jouer les scénarios concernés de [evals/scenarios.md](evals/scenarios.md) et noter le résultat dans la PR, puis compléter [CHANGELOG.md](CHANGELOG.md).

## Retours d'expérience

À la fin d'un chantier, les skills proposent un court retour d'expérience : ce qui a manqué, la règle proposée et le skill visé (modèle dans [skills/start-here/references/retour-experience.md](skills/start-here/references/retour-experience.md)). Rien n'est envoyé automatiquement ; pour le partager, ouvrez une issue avec le modèle « Retour d'expérience ».
