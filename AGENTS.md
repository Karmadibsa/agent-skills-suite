# AGENTS.md — Point d'entrée court

Dépôt Git : exécuter toutes les commandes depuis la racine du dépôt.

## À lire en premier
- [.agents/profile.md](.agents/profile.md) — préférences durables du projet.
- [docs/HANDOFF.md](docs/HANDOFF.md) — état réel vérifié, priorités et décisions en attente.
- [docs/README.md](docs/README.md) — quels documents sont à jour, historiques ou dépassés.

## Commandes de vérification
- Rapide hors-ligne : `python scripts/run_local_checks.py`
- Complète avec navigateur local : `SMOKE_CHANNEL=chrome python scripts/run_local_checks.py --full`
- Skills, liens et budget tokens : `python scripts/check_skills.py --strict --budget`
- Synchronisation bloc commun / registre 00B / `index-fiches.md` / portes : `python scripts/check_skills.py --fix`
- Cohérence des compteurs (`28` skills / `110` composants / `51` fiches) : `python scripts/check_counts.py`

- Plugin et version de la suite : `python scripts/check_plugin.py`

## Publier une version
Dans Claude Code, un changement n'arrive aux utilisateurs du plugin que si la version augmente ; Codex prend la dernière version de `main` à chaque mise à jour demandée. Après accord d'Axel : même numéro dans `.claude-plugin/plugin.json` et `.codex-plugin/plugin.json`, et passer « Non publié » sous `## <version> — <date>` dans `CHANGELOG.md`.

## Règles non négociables
- Ne jamais pousser ni fusionner sur `main` ou `dev`, ni fermer d'issue sans accord explicite d'Axel.
- Ne jamais ajouter au staging `socle/ci-proposition/` (fichiers locaux laissés hors suivi).
- Licence : contenus sous **CC BY-SA 4.0** (`LICENSE-DOCS`), code et scripts sous **MIT** (`LICENSE`), nom/logo/brand réservés.
- Priorité actuelle : **finir et consolider les 28 skills** avant de reprendre la DA et la vitrine (`website/`).
- Preuves honnêtes : distinguer **Exécuté**, **Lu dans le code**, **Simulé** et **Non fait**.
