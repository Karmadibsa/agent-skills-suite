# Socle commun : légal, tests, déploiement

## 1. Paramètres du site
Copier `socle/site.params.example.json` en `socle/site.params.json` et le remplir depuis le cahier des charges. Contenu public uniquement. Secrets : `.env` (voir `socle/.env.example`), variables Netlify ou GitHub, jamais dans ce fichier (le contrôle signale toute clé nommée secret, token, password, api_key).

## 2. Documents légaux
```
python scripts/check_legal.py socle/site.params.json --site-dir website
python scripts/check_legal.py socle/site.params.json --render socle/sortie/
```
Le contrôle signale : champs manquants (selon le type d'éditeur), incohérences (audience activée sans traitement, transfert hors UE sans garanties, https absent, SIRET invalide, page `mentions-legales.html` qui ne cite pas l'éditeur ou l'hébergeur déclarés) et texte factice (lorem, TODO, XXX, gabarit `{{…}}`, example.com). Les documents ne sont générés que si tout est vert. Ce sont des projets de textes à faire relire, pas un avis juridique.

## 3. Tests locaux
```
python scripts/run_local_checks.py            # rapide, sans navigateur
python scripts/run_local_checks.py --full     # + Playwright
python scripts/run_local_checks.py --params socle/site.params.json
```
Chaque étape est notée Exécuté, ÉCHEC ou Non fait.

## 4. CI GitHub Actions
`ci-rapide.yml` : annulation des runs obsolètes, cache pip, délais maximum, navigateur seulement si `website/` ou les scripts `.mjs` changent. `qualite-apercu.yml` : Lighthouse (3 passes) et EcoIndex, lancé à la main sur une prévisualisation. Mesure à faire avant de remplacer `check-skills.yml` : comparer les minutes consommées sur 10 runs avant/après (Settings > Billing > Usage). Gain non constaté tant que cette mesure n'est pas faite.

## 5. Parcours Netlify (sans production non validée)
1. Build : `netlify.toml` (voir `socle/netlify.toml.proposition`).
2. Prévisualisation : chaque PR produit un deploy preview, non indexé.
3. Contrôles : `run_local_checks.py`, puis `qualite-apercu.yml` sur l'URL d'aperçu.
4. Validation : Axel ouvre l'aperçu et dit oui. Rien d'autre ne publie.
5. Mise en ligne : publication manuelle depuis l'interface Netlify (désactiver l'auto-publication de la branche de production : réglage dans Deploys). Retour arrière : « Publish deploy » sur le déploiement précédent.
