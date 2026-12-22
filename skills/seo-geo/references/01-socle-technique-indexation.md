# 01 · Socle technique & indexation

Règle directrice : un moteur de recherche ou un robot d'extraction doit pouvoir **accéder à l'URL**, **lire le sens du document dans le HTML initial**, **comprendre quelle URL fait foi**, et **savoir ce qui doit rester hors index**.

Le HTML initial, le H1 unique et les conventions de partage sont des choix de robustesse pour la suite. Ils ne constituent pas des conditions universelles d’indexation. Distinguer une convention locale d’une exigence du moteur.

## 1. Tableau des règles vérifiables

| ID | Niveau | Règle | Vérification concrète |
| --- | --- | --- | --- |
| `SEO-03` | `[N3]`/`[N4]` | **HTML initial lisible et sémantique.** Le texte principal, les titres et les liens critiques doivent être présents dans la réponse HTML initiale (HTML statique, SSG ou SSR). Chaque page comporte un seul `<h1>` clair, une cascade `<h2>`–`<h6>` sans saut arbitraire, et des repères sémantiques (`<header>`, `<main>`, `<nav>`, `<article>`, `<footer>`). | Inspecter le HTML brut (`curl -sS` ou code source sans exécuter JS) : le titre `<h1>` et les paragraphes clés apparaissent déjà. Avertir si une SPA 100 % client-side rend `<div id="root"></div>` vide (coût de rendu JS Google ; invisibilité fréquente sur les bots IA qui n'exécutent pas JS). |
| `SEO-04` | `[N3]`/`[N4]` | **Métadonnées uniques et partage propre.** Chaque page indexable possède : `<html lang="fr">` (ou code BCP 47 exact), un `<title>` unique et descriptif (~50–60 caractères à titre indicatif, jamais rigide), une `<meta name="description">` factuelle, une balise `<meta name="viewport" content="width=device-width, initial-scale=1">` et des balises Open Graph / Twitter (`og:title`, `og:description`, `og:type`, `og:url`, `og:image` en URL absolue avec dimensions si connues et `twitter:card`). | Vérifier l'unicité des `<title>` entre pages et l'accessibilité en `HTTP 200` de l'image `og:image` (sans redirection bloquante ni image locale relative cassée). |
| `SEO-05` | `[N4]` | **Canoniques, `hreflang` et statuts HTTP nets.** Chaque page indexable déclare un `<link rel="canonical" href="https://...">` en URL absolue auto-référente vers son domaine et schéma uniques. Les redirections vers la forme canonique (`http` → `https`, `www` vs apex) sont en `301`/`308` à **un seul saut**. Les URLs inexistantes renvoient un vrai statut `404` ou `410` (pas une page « introuvable » en `200`). En multilingue, chaque variante déclare `rel="alternate" hreflang="..."` de façon **symétrique** avec `x-default` si une page de repli existe. | Contrôler qu'aucun `<meta name="robots" content="noindex">` ne reste en production sur une page publique, et contrôler les droits sur les préversions privées. Pour une page publique hors index, vérifier la directive `noindex` dans le HTML ou l’en-tête HTTP. |
| `SEO-06` | `[N4]` | **`robots.txt` & `sitemap.xml` sans erreur classique.** `robots.txt` sert à la racine en `200` (`text/plain`). Ne jamais bloquer les fichiers CSS/JS/images nécessaires au rendu de la page. Rappel critique : `Disallow` bloque l'exploration, **pas** la désindexation ni la confidentialité (pour empêcher l'indexation d'une page déjà connue, utiliser `noindex` sans la bloquer dans `robots.txt`, ou protéger par authentification). `sitemap.xml` liste exclusivement les URLs canoniques `200` indexables, et `<lastmod>` reflète la vraie date de modification du contenu (ne pas mettre la date du build sur toutes les URLs inchangées). | Lire `robots.txt` et `sitemap.xml` : vérifier l'absence de `Disallow: /` oublié en production, la validité XML du sitemap et la présence de son URL dans `robots.txt` (`Sitemap: https://.../sitemap.xml`). |

## 2. Pièges fréquents à traquer

1. **Bloquer une page dans `robots.txt` ET y mettre `noindex`** : si le robot ne peut pas explorer l'URL, il ne lit pas la balise `noindex` dans le HTML et peut garder l'URL indexée sans extrait.
2. **Canonical qui pointe toujours vers l'accueil `/`** sur toutes les sous-pages : détruit l'indexation des fiches, articles ou projets d'un portfolio.
3. **Images critiques sans `alt` descriptif ni dimensions** : pénalise accessibilité (`ux-ui-design` `[ACC-01]`), CLS (`qa-perf-observability`) et compréhension visuelle par les moteurs.
4. **Paramètres de suivi (`?utm_source=...`, `?fbclid=...`) indexables sans canonical** : crée des URLs dupliquées si le `canonical` ne pointe pas vers l'URL propre.

### SPA rendue côté client

Si `curl -sS <url>` ne montre qu'un conteneur vide : proposer, du moins coûteux au plus coûteux, le pré-rendu des pages publiques au build, le rendu statique ou serveur du framework en place, puis seulement une migration. Ne pas migrer sans accord ; les pages derrière connexion n'en ont pas besoin.

## 3. Indexable ne veut pas dire indexé

| Question | Preuve | Statut possible sans accès du propriétaire |
| --- | --- | --- |
| La page **peut-elle** être indexée ? | Réponse 200, pas de `noindex`, exploration permise, canonique correcte, contenu présent | Exécuté |
| Est-elle **réellement** indexée par Google ? | Inspection d'URL dans la Search Console | Non fait |
| Est-elle visible sur une requête ? | Rapport de performance de la Search Console | Non fait |

- Une recherche `site:` donne un indice, pas une preuve ni un compte exact.
- Un sitemap aide à découvrir les adresses. Il ne garantit pas leur indexation.
- Un lien doit être un `<a href>` vers une vraie adresse pour être suivi de façon fiable par Google.
- **PageIndex** (VectifyAI) n'a rien à voir avec l'index de Google : c'est un outil qui range de longs documents en arbre pour qu'une IA y cherche. Ne pas le proposer pour le référencement.

Relevé rapide d'un site en ligne : `full-project-audit/assets/audit_url.py` si ce skill est présent. Sources lues le 21 décembre 2026 : Google, [noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing), [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview), [liens](https://developers.google.com/search/docs/crawling-indexing/links-crawlable) ; [PageIndex](https://github.com/VectifyAI/PageIndex).

## 4. Ce que ce skill délègue volontairement

- **Core Web Vitals (`LCP`, `INP`, `CLS`), compression, mise en cache et sobriété** → voir `qa-perf-observability/references/02-performance-cwv-sobriete-rgesn.md` (ne pas dupliquer les seuils ici).
- **Déploiement, certificats TLS et redirections domaine au niveau hébergeur** (`netlify.toml`, `_redirects`, headers) → voir `release-deployment`.
