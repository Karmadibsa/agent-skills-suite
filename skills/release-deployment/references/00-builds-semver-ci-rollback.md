# 00 — Builds, SemVer, CI gratuite et retour arrière

Standards de référence : SemVer 2.0.0, Keep a Changelog, NIST SSDF.

## 1. Builds et coût [N4]

But : un commit donné produit le même résultat quelle que soit la machine.

### Verrouillage et installation stricte

| Écosystème | Fichier de verrouillage | En CI |
| --- | --- | --- |
| Node.js | `package-lock.json` ou `pnpm-lock.yaml` | `npm ci` ou `pnpm install --frozen-lockfile` (pas `npm install`) |
| Rust | `Cargo.lock` | `cargo build --locked`, `cargo test --locked` |
| Python (uv) | `uv.lock` | `uv sync --locked` |
| Python (Poetry) | `poetry.lock` | `poetry check`, puis `poetry sync` |

### Hébergements gratuits : limites à vérifier

Les offres changent. Les points ci-dessous ont été lus le 21 décembre 2026 ; revérifier avant de choisir.

| Hébergeur | Point à connaître |
| --- | --- |
| Netlify | Offre gratuite à 300 crédits par mois, avec limite ferme ; un déploiement en production en consomme 15 ([plans](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/), [crédits](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/)) |
| Vercel | Offre Hobby réservée à l'usage personnel ou non commercial ([conditions](https://vercel.com/legal/terms)) ; retour arrière limité au déploiement précédent ([doc](https://vercel.com/docs/instant-rollback)) |
| Cloudflare | Pour un nouveau projet, Cloudflare conseille Workers plutôt que Pages ([doc](https://developers.cloudflare.com/pages/)) ; Pages reste utilisable |
| GitHub Pages | Interdit comme hébergement gratuit d'une activité en ligne, d'une boutique ou d'un SaaS commercial ; pas pour des données sensibles ; limites de taille et de bande passante ([doc](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)) |

### CI économe

- Mettre les dépendances en cache (`actions/cache` ou le cache des actions `setup-*`).
- Éviter de relancer la CI pour un changement de documentation seule (`paths-ignore`), sauf si elle vérifie la documentation.

### Actions GitHub (chaîne d'approvisionnement)

Épingler par le SHA complet du commit, avec la version en commentaire. Exemple vérifié le 21 décembre 2026 :

```
uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
```

Une étiquette (`@v7`) peut être déplacée : ne s'en contenter que pour un éditeur de confiance ([GitHub](https://docs.github.com/en/actions/reference/security/secure-use)). Ne jamais viser une branche (`@main`, `@master`).

## 2. SemVer 2.0.0 et notes de version [N4]

Format `MAJEUR.MINEUR.CORRECTIF` (ex. `2.4.1`) :

- **MAJEUR** : changement incompatible (signature publique modifiée, route supprimée, comportement qui casse les utilisateurs).
- **MINEUR** : fonctionnalité ajoutée et rétrocompatible.
- **CORRECTIF** : correction rétrocompatible.

Avant `1.0.0` (`0.y.z`), tout peut changer : le dire aux utilisateurs ([semver.org](https://semver.org/)).

### Journal et tag

- Au fil de l'eau, noter les changements sous `## [Unreleased]` dans `CHANGELOG.md`.
- À la release : renommer en `## [1.2.0] - AAAA-MM-JJ` et recréer un `[Unreleased]` vide.
- Tag annoté du même numéro : `git tag -a v1.2.0 -m "Release v1.2.0"`, poussé avec accord (`git push origin v1.2.0`).

## 3. Smoke check et retour arrière [N4]

### Juste après le déploiement

`curl -sS -o /dev/null -w "%{http_code}\n" https://exemple.fr/` doit afficher `200`, puis :

- La page répond `200` sans erreur critique dans la console.
- Parcours principaux : connexion, navigation, formulaire important, export, selon ce que fait l'application.
- Pas de réponse 5xx de l'API.

### Retour arrière

| Cible | Revenir | À savoir (documentation lue le 22 décembre 2026) |
| --- | --- | --- |
| Netlify | Ouvrir un déploiement réussi précédent, « Publish deploy » | Avec la publication automatique, le prochain push l'écrase : verrouiller le déploiement ([doc](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/)) |
| Vercel | `vercel rollback` | Hobby : déploiement précédent seulement. Les nouveaux push ne passent plus en production tant que le retour n'est pas annulé, par `vercel promote` ([doc](https://vercel.com/docs/instant-rollback)) |
| Cloudflare Workers | `wrangler rollback` | Ne restaure ni KV, ni D1, ni les autres ressources liées ([doc](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/)) |
| Cloudflare Pages | Tableau de bord, « Rollback to this deployment » | Cible : un déploiement de production réussi ([doc](https://developers.cloudflare.com/pages/configuration/rollbacks/)) |
| GitHub Pages, serveur simple | `git revert` des commits de la release, puis même pipeline | Ne pas réécrire l'historique publié |
| Binaire ou paquet publié | Republier un correctif avec un numéro supérieur | Une version publiée sur un registre ne se réutilise pas |

Après le retour : rejouer le smoke check, le noter, puis corriger sur une branche. **Données** : aucune de ces méthodes n'annule une migration. La sauvegarde et le retour se préparent avant le déploiement (`api-data-architecture` fiche `01`, `maintenance-incident` fiche `01`). Un retour jamais essayé est « Non fait » : sur un service réel, l'essayer une fois à froid.

### CI minimale (exemple Node.js)

```yaml
# .github/workflows/ci.yml
name: ci
on: [push, pull_request]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
      - uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0
        with: { node-version-file: .nvmrc, cache: npm }
      - run: npm ci
      - run: npm test
      - run: npm run build
```

SHA relevés le 22 décembre 2026 : reprendre ceux de la dernière version au moment d’écrire le fichier, jamais de mémoire.

## 4. Grille de release

| ID | Point | Critère | Statut |
| --- | --- | --- | --- |
| CK-01 | Build et tests | Au vert sur le commit publié | ☐ |
| CK-02 | Verrouillage | Fichier à jour, installation stricte en CI | ☐ |
| CK-03 | SemVer | Le numéro correspond à l'impact des changements | ☐ |
| CK-04 | Journal | `[Unreleased]` passé sous `[X.Y.Z] - AAAA-MM-JJ` | ☐ |
| CK-05 | Tag | Tag annoté `vX.Y.Z` créé, et poussé avec accord | ☐ |
| CK-06 | Smoke check et retour | Parcours vérifiés en production, retour arrière prêt | ☐ |

## 5. « À regarder » et recette par un testeur (Retour terrain LunAndRun, novembre 2026)

### Liste « À regarder » à chaque livraison [N3]

Distincte du CHANGELOG technique, elle s'adresse au propriétaire et aux testeurs. Exemple fictif :

```markdown
## À regarder — version 1.4.0
1. Accueil de l'admin — le tableau de bord commence par « À faire maintenant ». Où : Admin > Accueil.
2. Formulaire d'inscription — les erreurs s'affichent sous chaque champ. Où : /inscription, valider le formulaire vide.
```

Recette : chaque livraison contient cette liste ; chaque ligne nomme l'écran et le geste pour voir le changement.

### Recette par un testeur non technique (option)

- La liste « À regarder » devient une checklist : pour chaque ligne, un lien « Voir », puis « Ça me va » ou « À revoir » avec un commentaire.
- Les réponses sont regroupées par version pour le propriétaire.
- Activable sur l'environnement de test, ou en production derrière un réglage réservé aux testeurs.
- Les points de sécurité et de conformité juridique ne sont jamais soumis à ce testeur : ils restent vérifiés par la recette technique.
- Mise en œuvre détaillée : skill `ux-feedback-module`, mode « recette ».
