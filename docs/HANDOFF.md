# Reprendre ici — Agent Skills Suite

Mise à jour du **22 décembre 2026**. À lire en premier (voir aussi [AGENTS.md](../AGENTS.md) et [.agents/profile.md](../.agents/profile.md)). Le détail des lots est dans [CHANGELOG.md](../CHANGELOG.md), les versions précédentes de cette fiche dans l'historique Git.

## 1. Où on en est

- **Branche de travail** : `chore/lot5-skills-detecteur`, poussée sur GitHub le 22 décembre avec l’accord d’Axel. Elle contient tout le travail validé, lots 1 à 12 (les lots 11 et 12 sont locaux, pas encore poussés). Ni demande de fusion, ni fusion sur `main`.
- **Contenu** : 28 skills, 110 composants, 51 fiches de connaissances sur le site.
- **Ordre décidé par Axel (22 décembre)** : 1. finir et nettoyer les skills et le dépôt ; 2. pousser sur GitHub, sur son accord ; 3. refaire notre site vitrine avec nos skills, ce qui servira d'essai final.
- **Site refait (lot 13)** : branche `feat/vitrine-refonte`, commit local, rien de poussé. Accueil accepté par Axel le 22 décembre ; logo **04. Le Vérificateur à l’œil fort** validé par Axel le 22 décembre et intégré dans `website/assets/site/` (`favicon.svg`, `logo.svg`, `logo-mono.svg`) et les 4 pages du site.
- **Retours d'Axel sur le site (lot 14)** : traités sur la même branche, voir [l'audit](audit/2026-12-22-audit-site.md). Pour ajouter du contenu : [AJOUTER_AU_SITE.md](AJOUTER_AU_SITE.md).
- **Seconde série de retours d'Axel (lot 15)** : traitée sur la même branche. Règle durable : **pas d'interface factice** ; `scripts/test_vivant.mjs` touche chaque commande des démos. Local : `start.bat` (serveur `scripts/servir.py`).
- **Prochaine étape** : § 5.

| Autre branche | État |
| --- | --- |
| `main` (`e1d2ad8`), `dev` (`e976f18`) | En retard sur la branche de travail ; ne pas y toucher sans accord |
| `feat/vitrine-correction` (`f4d5ee4`) | Essai d'accueil en pause, jugé trop chargé. Ne pas le reprendre tel quel |
| `chore/lot3-prototype-da-abc` (`51f236d`) | Prototype graphique rejeté |

## 2. Ce qui est vérifié, ce qui ne l'est pas

- **Exécuté** (lot 15, site) : 39 contrôles sur 39 avec navigateur, 160 démos sans commande morte, contrastes clair, sombre et six styles, Lighthouse local 100 partout sur 4 pages, EcoIndex local A. **Non fait** : vrai téléphone, lecteur d'écran, mesures en ligne.
- **Exécuté** (lot 14, site) : 28 contrôles rapides sur 28, 730 chargements sans échec, 160 démos et leurs 544 réglages, contrastes des 160 démos sous six styles, Lighthouse local 100 partout sur 4 pages. **Non fait** : vrai téléphone, lecteur d'écran, mesures en ligne.
- **Exécuté** (lot 12, nettoyage) : même série complète, plus captures des planches et du mémo à 390 et 1440 px, et un PDF d'une page.
- **Exécuté** (lot 11, retour d'une refonte réelle) : `run_local_checks.py --full --jobs 2`, 35 contrôles sur 35, navigateur compris (Chrome). **Non fait** : nouvelle refonte avec les skills corrigés.
- **Exécuté** (lot 10) : `run_local_checks.py --jobs 2`, 26 contrôles rapides sur 26. **Non fait** : série avec navigateur depuis ce lot (deux phrases changées sur le site, aucun composant).
- **Exécuté** (lot 9) : série complète avec navigateur (Chrome), 33/34 ; la recherche par usage a échoué, a été corrigée puis rejouée seule avec succès.
- **Exécuté** (lot 4, 21 décembre) : 11 cas de déclenchement avec modèle, le bon skill choisi 11 fois sur 11.
- **Non fait** : comparaison avec et sans skills par un modèle depuis les réécritures. Aucun gain de qualité ou de tokens n'est donc démontré.
- **Non fait** : lecteur d'écran et vrai téléphone sur les 110 composants du lot 9.
- **À relire avant publication** : article 1-1 de la LCEN, articles L221-21 et D221-5 du code de la consommation, L122-5 du CPI. Établis sur sources secondaires, car Légifrance refuse la lecture automatique.
- `~/.claude/skills/` : resynchronisé le 22 décembre, 28 skills identiques au dépôt. À refaire sur demande après chaque changement.

## 3. Règles du propriétaire

- Ne rien pousser ni fusionner sur `main` ou `dev`, ne fermer aucune issue, ne pas déployer sans son accord.
- Une seule campagne d'essais payante, quand tout est prêt, sur son accord explicite.
- Laisser `socle/ci-proposition/` hors suivi. `docs/prive/` et `evals/comparaison/taches-privees.json` restent locaux : le dépôt est public. Aucun secret brut (`[REDACTED]`).
- **Direction artistique** : logo **04. Le Vérificateur à l’œil fort** validé le 22 décembre 2026 (`#e8431c`, `#fff6e6`, `#130d1b`, 5 primitives, `viewBox="0 0 64 64"`) ; reste du futur site aligné sur nos propres skills.
- **Hero** : garder « Votre IA code vite. Faites-la [vérifier] juste. » et son mot qui change (`#241`) ; ouverture légère, une idée, une preuve, une action.
- **Licence** : contenus CC BY-SA 4.0 (`LICENSE-DOCS`), code MIT (`LICENSE`), nom et logo réservés.

## 4. Pièges connus

- Playwright en local : préfixer par `SMOKE_CHANNEL=chrome`.
- Après une modification de skill : `python scripts/check_skills.py --fix`, puis `--strict --budget`. Après une modification de `catalog.js` : `python scripts/index_components.py --fix`.
- Les 21 briques de page (`nav-*`, `hero-*`, `footer-*`) ont leur propre `catalogue.jsonl` et ne comptent pas dans les 109.
- `run_local_checks.py --full --jobs 3` dure environ 9 minutes ; avec une mémoire saturée, un contrôle peut dépasser son délai sans être en panne : le rejouer seul.
- Publication automatique Netlify : le 28 décembre 2026, une fusion dans `main` n'a pas mis le site à jour (verrou probable). Après une fusion, publier depuis Netlify (« Publish deploy ») puis vérifier le site public.

## 5. Reste à faire

1. **Skills**, mis de côté par Axel le 22 décembre : démonstrations du retour « site qui vit » (`#188`, § 17) encore absentes, notamment : autocollant décollable, mascotte déplaçable, terminal factice accessible, page de liens avec QR et vCard, texte imprimé couche par couche.
2. **GitHub** : après accord, ouvrir la demande de fusion (elle lance les contrôles en ligne) et relire les issues à fermer.
3. **Essais** (accord requis) : `CDC-1` à `CDC-8` avant (`57bdf70`) et après, `WEB-1` à `WEB-8`, `HE-1`, `SG-3`, `PR-1`, `PR-9`, `ORC-1`. Régler `--budget-total` avec `--dry-run`.
4. **Site** : essai local par Axel, puis mise en ligne sur son accord, puis Lighthouse et EcoIndex en ligne. Issues à trier avec lui (`#6`, `#7`, `#179`, `#227`, `#237`, `#241`, `#244`, `#248`, `#256`, `#257`).
