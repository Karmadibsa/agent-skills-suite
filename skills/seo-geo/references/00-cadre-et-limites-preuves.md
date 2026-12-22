# 00 · Cadre, qualification et limites des preuves SEO & GEO

## 1. Qualification rapide avant d'agir

Lire `.agents/profile.md` si présent, sinon inspecter le dépôt pour répondre en quelques lignes :

| Dimension | Ce qu'il faut vérifier | Impact immédiat |
| --- | --- | --- |
| **Type de site** | Portfolio, vitrine, documentation, SaaS (pages publiques + espace connecté), e-commerce | Choisit les types `Schema.org` (`Person`, `SoftwareApplication`, `Article`…) et les URLs à exclure de l'index |
| **Mode de rendu** | HTML statique / SSG / SSR vs SPA 100 % client-side | Vérifie si les moteurs et crawlers IA reçoivent déjà le texte dans le HTML brut initial |
| **Domaine & langues** | Domaine canonique unique (`www` ou apex, slash final), mono vs multilingue | Fixe `<link rel="canonical">`, redirections `301`/`308` et `hreflang` |
| **Pages non publiques** | Espace connecté, admin, recherche interne, pages preview/staging | Données privées → authentification et autorisation côté serveur, pièces et exports inclus. Page publique hors recherche → `noindex` accessible au robot. Exclure les deux du sitemap. |
| **Politique crawlers IA** | Ouvert / Citable sans entraînement / Fermé | Détermine les directives `robots.txt` selon l'intention du propriétaire |

## 2. Règles de rigueur probante (`[SEO-01]` & `[SEO-02]`)

| ID | Niveau | Règle | Pourquoi & source |
| --- | --- | --- | --- |
| `SEO-01` | `[N3]`/`[N4]` vs `[N6]` | Séparer systématiquement dans toute réponse le **socle technique vérifiable** (HTML indexable, balises, statuts HTTP, `robots.txt`, `sitemap.xml`, JSON-LD valide) des **pratiques GEO émergentes** (`llms.txt`, optimisation statistique de citations LLM), étiquetées **`[N6]`**. | Google Search Essentials et RFC 9309 décrivent des mécanismes vérifiables `[N3]`/`[N4]`. À l'inverse, l'étude souvent citée sur le GEO (Aggarwal et al., KDD 2024) mesure ses gains sur son propre banc d'essai (*GEO-bench*, qui mêle requêtes réelles et requêtes générées par un modèle) et **ne prouve aucun gain garanti** transférable tel quel à un site réel ([article](https://arxiv.org/abs/2311.09735)). |
| `SEO-02` | `[N3]`/`[N5]` | Ne jamais promettre une position Google, un volume de trafic ou un pourcentage de citations IA. Ne jamais réécrire les textes d'identité du propriétaire (nom, bio, titre éditorial, promesse) pour y glisser des mots-clés. | L'algorithme et la concurrence échappent au contrôle d'un seul site (`[N3]`) ; la préservation des mots d'identité protège l'authenticité éditoriale (`[N5]`, retour terrain portfolio). |

## 3. Niveaux d'intervention (Palier 1 / 2 / 3)

| Palier | Situation typique | Fiches à charger | Livrable adapté |
| --- | --- | --- | --- |
| **Palier 1 · Retouche ciblée** | Ajouter `<meta description>`, corriger un `canonical`, écrire un `robots.txt` | Fiche `01` (ou `02` pour JSON-LD seul) | Modification directe + contrôle ciblé |
| **Palier 2 · Audit ou page vitrine / portfolio** | Vérifier l'indexation et la citabilité d'un site existant de quelques pages | Fiches `00`, `01`, `02`, `03`, `04` | Liste priorisée `P0`/`P1`/`P2` + correctifs clés + recette |
| **Palier 3 · Lancement produit / doc / multilingue** | Architecture complète d'URLs, internationalisation, JSON-LD multi-types, gouvernance IA | Toutes les fiches + `release-deployment` + `qa-perf-observability` | Plan technique, fichiers validés, checklist de recette complète |
