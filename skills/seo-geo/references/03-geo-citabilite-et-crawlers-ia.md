# 03 · GEO honnête : gouvernance des crawlers IA & citabilité

Objectif : rendre le site **compréhensible, vérifiable et gouverné** face aux moteurs de recherche à réponse IA (ChatGPT Search, Perplexity, AI Overviews, Claude Search) **sans** vendre de recettes magiques ni sacrifier la maîtrise de vos données.

## 1. Gouvernance explicite des crawlers IA (`[GEO-01]` `[N4]`)

Ne jamais mélanger dans un seul bloc « tout bloquer » ou « tout ouvrir » sans avoir posé la question au propriétaire. On distingue **trois usages différents** (vérifier les noms exacts dans la documentation à date des éditeurs, car de nouveaux bots apparaissent régulièrement) :

| Famille d'usage | Exemples connus de User-Agent | Effet si autorisé | Effet si bloqué |
| --- | --- | --- | --- |
| **1. Indexation recherche & citation** | `Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot` | Le site peut apparaître et être cité avec lien source dans les réponses en direct | Le site disparaît ou n'est plus rafraîchi dans ces moteurs de recherche |
| **2. Entraînement de modèles** | `GPTBot`, `Google-Extended`, `ClaudeBot`, `CCBot`, `Bytespider` | Les contenus publics peuvent servir à entraîner ou ajuster des modèles | Les opérateurs conformes à `robots.txt` excluent le contenu des jeux d'entraînement |
| **3. Action utilisateur à la demande** | `ChatGPT-User`, `Claude-User`, `Perplexity-User` | Un assistant mandaté par un humain peut consulter la page demandée en session | L'assistant ne peut pas ouvrir la page quand l'utilisateur lui colle l'URL |

### Trois profils prêts à choisir avec le propriétaire

1. **Profil A · Ouvert** : aucune restriction sur les bots IA publics (hors zones privées/admin).
2. **Profil B · Citable sans entraînement** *(fréquent pour portfolios, documentations et médias)* : autoriser `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `ChatGPT-User` et `Claude-User` ; bloquer les bots d'entraînement (`GPTBot`, `Google-Extended`, `ClaudeBot`, `CCBot`, `Bytespider`).
3. **Profil C · Fermé aux crawlers IA** : bloquer les crawlers IA déclarés tout en gardant `Googlebot`/`Bingbot` si le SEO classique reste voulu (attention : Google indique que bloquer `Google-Extended` n'exclut pas la recherche Google ni certaines synthèses recherche).

**Limite technique à rappeler obligatoirement (`[N4]`)** : `robots.txt` (RFC 9309) est une **norme volontaire**. Les éditeurs conformes la respectent ; un scraper non coopératif l'ignore. Pour protéger un contenu réellement confidentiel, utiliser l'authentification serveur ou `X-Robots-Tag: noindex`, jamais `robots.txt` seul.

## 2. Structure éditoriale extractible & citable (`[GEO-02]` `[N3]`/`[N5]`)

Un contenu bien conçu pour être cité par un moteur RAG/LLM est d'abord un contenu plus clair pour un lecteur humain :

- **Réponse directe en tête** : sous chaque titre de section ou question, placer une réponse autonome et factuelle en 2 à 3 phrases avant de développer les nuances.
- **Entités explicites, pas de pronoms flous** : nommer le projet, la personne, la version, l'outil et le contexte dans le paragraphe lui-même (sinon un extrait isolé en RAG perd son sujet).
- **Preuves et tableaux lisibles** : préférer des tableaux HTML réels (`<table>` avec `<thead>`/`<th scope>`) et des listes sourcées (dates, unités, références primaires) plutôt que du texte enfermé dans des images PNG ou de longs tunnels sans intertitres.
- **Accessibilité sans JS ni mur inutile** : les pages publiques destinées à être citées doivent livrer leur texte complet dans le HTML initial sans pop-up bloquante.

## 3. Statut honnête de `llms.txt` et des promesses GEO (`[GEO-03]` `[N6]`)

| Élément | Statut honnête (`[N6]`) | Règle d'usage |
| --- | --- | --- |
| **`/llms.txt` (et `/llms-full.txt`)** | Convention communautaire émergente (`llmstxt.org`, Jeremy Howard) : sert d'index Markdown concis avec titres et résumés vers les pages clés. **Aucune garantie** qu'il soit lu ou pondéré par Google, ChatGPT Search ou Perplexity en production. | Pertinent à coût quasi nul pour une documentation technique ou un catalogue dense déjà généré proprement ; inutile sur un petit site si cela crée un fichier statique qui dérive vite. Toujours l'indiquer comme **`[N6]` expérimental**. |
| **Chiffres de gain GEO (« +30 % à +40 % de visibilité IA »)** | Extrapolations marketing issues d'un benchmark synthétique isolé ou de billets vendeurs non répliqués. | **Interdit** de présenter ces pourcentages comme des résultats attendus. |

## 4. Cohérence d'entité hors-site (`[GEO-04]` `[N3]`)

Les moteurs et modèles désambiguïsent une personne ou un produit par recoupage : conserver exactement le même nom canonique, la même description courte factuelle et des liens croisés `sameAs` cohérents entre le site officiel, GitHub, LinkedIn, ORCID ou les dépôts de paquets.
