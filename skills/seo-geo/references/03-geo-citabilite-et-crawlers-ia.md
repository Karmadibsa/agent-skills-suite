# 03 · GEO honnête : gouvernance des crawlers IA & citabilité

Objectif : rendre le site **compréhensible, vérifiable et gouverné** face aux moteurs de recherche à réponse IA (ChatGPT Search, Perplexity, AI Overviews, Claude Search) **sans** vendre de recettes magiques ni sacrifier la maîtrise de vos données.

## 1. Choisir la politique par usage et par éditeur · GEO-01

Commencer par le niveau d’accès. Une ressource privée exige authentification et contrôle des droits côté serveur pour la page, ses API, ses téléchargements et son index. Vérifier le refus sans session et avec un rôle insuffisant, puis le succès attendu avec le bon rôle. Une page publique exclue de la recherche peut employer [noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) à condition que le moteur puisse la consulter. Ni cette directive ni [robots.txt](https://www.rfc-editor.org/rfc/rfc9309.html#section-1) ne protègent un secret.

| Usage | Exemple documenté | Limite à transmettre |
| --- | --- | --- |
| Recherche automatique | `OAI-SearchBot` pour la recherche OpenAI | L’autorisation ne garantit ni citation ni position. Une URL bloquée peut rester connue. |
| Entraînement | `GPTBot` est une préférence distincte. Pour une recherche ouverte avec opposition à l’entraînement OpenAI, autoriser le premier et refuser celui-ci. | Décrire la préférence pour cet éditeur sans promettre un effet universel ou rétroactif. |
| Visite sur demande | `ChatGPT-User` intervient pour certaines actions de la personne. | Les règles robots peuvent ne pas s’appliquer à ces visites. |
| Usages combinés | `Google-Extended` est un jeton de produit dans robots.txt, sans agent HTTP distinct. | Il regroupe certains usages d’entraînement et de contextualisation des réponses hors Search. L’indexation dans Google Search se traite séparément. |

Vérifier au moment du projet les [usages OpenAI](https://developers.openai.com/api/docs/bots) et le [périmètre Google-Extended](https://developers.google.com/crawling/docs/google-extended). Pour les autres éditeurs, rechercher leur règle actuelle avant de généraliser. Respecter les décisions déjà prises et les restrictions de chemin existantes, y compris dans les groupes spécifiques. Signaler les usages indissociables avant de changer une préférence.

### Écrire le `robots.txt`

Noms relevés le 22 décembre 2026 chez [OpenAI](https://developers.openai.com/api/docs/bots), [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) et [Google](https://developers.google.com/crawling/docs/google-extended) : les revérifier au moment du projet.

| Éditeur | Recherche | Entraînement | Visite à la demande |
| --- | --- | --- | --- |
| OpenAI | `OAI-SearchBot` | `GPTBot` | `ChatGPT-User` |
| Anthropic | `Claude-SearchBot` | `ClaudeBot` | `Claude-User` |
| Perplexity | `PerplexityBot` | non déclaré | `Perplexity-User` |

Exemple « citable sans entraînement », à adapter :

```text
User-agent: *
Disallow: /admin/

User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
Disallow: /

Sitemap: https://exemple.fr/sitemap.xml
```

Les moteurs de recherche à réponse IA non cités suivent le groupe `*`. Piège : un robot n'applique **que** le groupe le plus précis qui le nomme. Ajouter un groupe `OAI-SearchBot` sans y recopier `Disallow: /admin/` lui ouvre `/admin/` ([Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt), RFC 9309).

## 2. Structure éditoriale extractible & citable (`[GEO-02]` `[N3]`/`[N5]`)

Un contenu bien conçu pour être cité par un moteur RAG/LLM est d'abord un contenu plus clair pour un lecteur humain :

- **Réponse directe en tête** : sous chaque titre de section ou question, placer une réponse autonome et factuelle en 2 à 3 phrases avant de développer les nuances.
- **Entités explicites, pas de pronoms flous** : nommer le projet, la personne, la version, l'outil et le contexte dans le paragraphe lui-même (sinon un extrait isolé en RAG perd son sujet).
- **Preuves et tableaux lisibles** : préférer des tableaux HTML réels (`<table>` avec `<thead>`/`<th scope>`) et des listes sourcées (dates, unités, références primaires) plutôt que du texte enfermé dans des images PNG ou de longs tunnels sans intertitres.
- **Accessibilité sans JS ni mur inutile** : les pages publiques destinées à être citées doivent livrer leur texte complet dans le HTML initial sans pop-up bloquante.

## 3. Statut honnête de `llms.txt` et des promesses GEO (`[GEO-03]` `[N6]`)

| Élément | Statut honnête (`[N6]`) | Règle d'usage |
| --- | --- | --- |
| **`/llms.txt` (et `/llms-full.txt`)** | Convention communautaire émergente (`llmstxt.org`, Jeremy Howard) : sert d'index Markdown concis avec titres et résumés vers les pages clés. [Google Search indique que ce fichier ne change pas la visibilité ou le classement](https://developers.google.com/search/updates). Vérifier séparément les autres consommateurs. | Pertinent à coût quasi nul pour une documentation technique ou un catalogue dense déjà généré proprement ; inutile sur un petit site si cela crée un fichier statique qui dérive vite. Toujours l'indiquer comme **`[N6]` expérimental**. |
| **Chiffres de gain GEO (« +30 % à +40 % de visibilité IA »)** | Extrapolations tirées d'un seul banc d'essai de recherche (l'article annonce « jusqu'à 40 % » sur ce banc) ou de billets de vendeurs. | **Interdit** de présenter ces pourcentages comme des résultats attendus. |

## 4. Cohérence d'entité hors-site (`[GEO-04]` `[N3]`)

Les moteurs et modèles désambiguïsent une personne ou un produit par recoupage : conserver exactement le même nom canonique, la même description courte factuelle et des liens croisés `sameAs` cohérents entre le site officiel, GitHub, LinkedIn, ORCID ou les dépôts de paquets.
