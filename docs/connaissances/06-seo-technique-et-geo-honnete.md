# 06 · SEO technique vérifiable & GEO honnête (`seo-geo`, candidat #233)

> Statut : cahier associé au **26e skill candidat `seo-geo`** (issue [#233](https://github.com/Karmadibsa/agent-skills-suite/issues/233)), intégré sur `feat/retours-skills-dec12` pour décision **Go / Fusion / Rejet** lors de l'audit ChatGPT.

---

## 1. Le principe fondateur : séparer l'ingénierie vérifiable du marketing spéculatif

Le référencement classique (**SEO**) et l'optimisation pour les moteurs à réponse IA (**GEO**, *Generative Engine Optimization*) souffrent du même écueil : les promesses chiffrées impossibles à garantir. Notre approche trace une ligne nette entre trois registres :

| Registre | Niveau | Ce qui en fait partie | Ce qu'on interdit |
| --- | --- | --- | --- |
| **Socle technique vérifiable** | `[N3]` / `[N4]` | HTML initial lisible sans JS bloquant (`[SEO-03]`), `<title>`/`meta`/Open Graph uniques (`[SEO-04]`), `canonical` absolus et `hreflang` symétriques (`[SEO-05]`), `robots.txt` et `sitemap.xml` exacts (`[SEO-06]`), `Schema.org` JSON-LD 1:1 avec le visible (`[SEO-07..08]`). | Bloquer les ressources CSS/JS dans `robots.txt`, combiner `Disallow` + `noindex` sur une URL déjà indexée, falsifier `<lastmod>` ou les données structurées. |
| **Architecture éditoriale citable** | `[N3]` / `[N5]` | Réponse autonome directe en tête de section, entités nommées explicitement, dates et sources primaires liées, vrais tableaux HTML plutôt que du texte dans des images (`[GEO-02]`, `[GEO-04]`). | Modifier la voix ou les textes d'identité du propriétaire (`[SEO-02]`), ou écrire du remplissage répétitif. |
| **Pistes émergentes non garanties** | `[N6]` | Fichier `/llms.txt` (`llmstxt.org`) utile comme index Markdown propre pour certains outils, mais sans preuve d'adoption généralisée ni de pondération garantie (`[GEO-03]`). | Promettre « première page Google » ou « +40 % de citations LLM » (les résultats du papier *GEO-bench* d'Aggarwal et al., KDD 2024, sont liés à un banc synthétique). |

---

## 2. Gouvernance des crawlers IA (`[GEO-01]` `[N4]`)

Un site moderne distingue trois familles de robots dans `robots.txt` (en vérifiant les `User-agent` à date auprès des éditeurs) :
1. **Recherche et citation en direct** (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`) ;
2. **Entraînement de modèles** (`GPTBot`, `Google-Extended`, `ClaudeBot`, `CCBot`, `Bytespider`) ;
3. **Consultation à la demande par un utilisateur** (`ChatGPT-User`, `Claude-User`, `Perplexity-User`).

Le propriétaire choisit explicitement entre **Ouvert**, **Citable sans entraînement** (autoriser famille 1 et 3, bloquer famille 2) ou **Fermé**. Rappel technique indispensable : `robots.txt` (RFC 9309) est un protocole volontaire ; seule l'authentification serveur protège un contenu privé.

---

## 3. Anti-slop SEO (`[SEO-09]` `[N3]`) et recette

Tout livrable `seo-geo` rejette le *keyword stuffing*, les pages satellites générées en série (*doorway pages*), le *cloaking* et le JSON-LD mensonger. La recette vérifie sur le HTML réel, `robots.txt`, `sitemap.xml` et les blocs JSON-LD chaque point avec statut **Exécuté**, **Lu dans le code** ou **Non fait** (par exemple un test Search Console en ligne tant que le site reste en local).
