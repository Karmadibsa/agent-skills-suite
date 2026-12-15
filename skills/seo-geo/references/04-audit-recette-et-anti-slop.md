# 04 · Audit, recette exécutable & liste noire anti-slop SEO

## 1. Liste noire anti-slop SEO (`[SEO-09]` `[N3]`)

Refuser ou corriger immédiatement ces dérives typiques du contenu SEO généré à la chaîne :

| Anti-pattern | Pourquoi c'est nocif / slop | Alternative propre |
| --- | --- | --- |
| **Bourrage de mots-clés (*keyword stuffing*)** | Répétitions artificielles dans `<title>`, `<h1>`, alt d'images ou bas de page ; dégrade la lisibilité humaine et contrevient aux règles anti-spam Google. | Un intitulé naturel, précis, aligné avec ce que cherche le lecteur. |
| **Pages satellites / *doorway pages* en série** | Cloner 30 ou 50 pages presque identiques (« Développeur à Lyon / Lille / Nantes… ») sans valeur locale réelle : risque de déclassement manuel ou algorithmique. | N'ouvrir une page dédiée que si son contenu, ses preuves et ses cas d'usage sont réellement distincts. |
| **JSON-LD mensonger ou hors-écran** | Déclarer des étoiles `AggregateRating`, des prix promo ou des auteurs fictifs absents du DOM visible. | N'exposer en JSON-LD que des faits vérifiables dans le contenu rendu. |
| ***Cloaking* bot vs humain** | Servir un HTML différent selon le `User-Agent` pour tricher sur le classement ou l'extraction IA. | Servir la même information publique aux humains et aux crawlers (SSR/SSG légitime accepté car identique). |
| **Réécriture de la voix du propriétaire** | Remplacer une accroche personnelle d'un portfolio par du jargon générique (« Expert full-stack passionné orienté résultats… »). | Garder les mots exacts du propriétaire ; proposer d'éventuelles améliorations à part, avant/après. |
| **Fausses dates `<lastmod>` ou redirections en chaîne** | Actualiser artificiellement `<lastmod>` sans changer la page, ou empiler `http` → `https` → `www` → `/fr/`. | Vraie date d'édition, et 1 saut `301`/`308` max vers l'URL canonique. |

## 2. Protocole de recette exécutable

Avant de déclarer un chantier SEO/GEO prêt, exécuter ces vérifications sur les fichiers ou URLs réelles (et noter **`Non fait`** avec la raison pour tout contrôle non exécuté) :

### A. HTML initial & sémantique
1. Inspecter les fichiers HTML générés (ou la réponse `curl -sS` en local) : vérifier la présence du contenu textuel principal **sans JS**, un seul `<h1>`, un `<title>` unique, une `<meta description>`, `<html lang="...">`, `<link rel="canonical">`, et les balises `og:*` + `twitter:card`.
2. Vérifier qu'aucun `<meta name="robots" content="noindex">` n'est actif par erreur sur une page publique (et vérifier séparément que la préversion privée refuse les accès anonymes et hors rôle).

### B. `robots.txt` & `sitemap.xml`
1. Contrôler la syntaxe `robots.txt` (RFC 9309 : `User-agent`, `Allow`, `Disallow`, `Sitemap:`), l'absence de blocage des CSS/JS de rendu, et l'alignement exact sur le profil bots IA choisi par le propriétaire (`Ouvert`, `Citable sans entraînement`, `Fermé`).
2. Vérifier que `sitemap.xml` est du XML bien formé, ne contient que des URLs canoniques `200` publiques, et sans URLs `noindex` ni pages d'erreur.

### C. Validation JSON-LD & liens internes
1. Extraire chaque bloc `<script type="application/ld+json">` et valider sa syntaxe JSON (`python -m json.tool` ou équivalent Node), puis contrôler à l'œil la correspondance 1:1 avec le texte visible.
2. Vérifier l'absence de liens internes cassés (`href` vers ancre ou route inexistante) et le statut `200` des images `og:image`.

## 3. Format de restitution obligatoire

Restituer un tableau synthétique sans rien enjoliver :

| Contrôle | Statut (`Exécuté` / `Lu dans le code` / `Non fait`) | Preuve / Constat exact | Action ou risque résiduel |
| --- | --- | --- | --- |
| HTML brut & balises `<head>` | … | … | … |
| `canonical`, `hreflang` & statuts HTTP | … | … | … |
| `robots.txt` (dont bots IA) & `sitemap.xml` | … | … | … |
| JSON-LD `Schema.org` (syntaxe + fidélité 1:1) | … | … | … |
| Validation Rich Results en ligne / Search Console | `Non fait` (si non exécuté) | … | À contrôler après mise en ligne |
