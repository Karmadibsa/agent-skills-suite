# Checklist 06 — Qualité et mise en ligne (portes 3, 4, 5, 6)

Statut : proposition. Cette checklist couvre le **cycle de livraison** : fin de lot (porte 3), prévisualisation (porte 4), mise en ligne (porte 5, volets sécurité, SEO/GEO, configuration Netlify, contenu) et après la mise en ligne (porte 6). Elle s'appuie sur `Open Claude/05-portes-et-checklists.md` et `07-verificateurs.md`.

## Comment lire cette checklist

- **[Auto]** vérifié par un script · **[Relecture]** vérifié par Claude, preuve citée · **[Responsable]** ton œil ou ta décision.
- **Bloquant par défaut.** *(conseillé)* = non bloquant. Dérogation seulement par le responsable, écrite dans `PORTES.md` (raison + date).
- **Preuve** : ce que le vérificateur doit pouvoir montrer (commande et sortie, fichier:ligne, requête, capture). Sans preuve : « non vérifiable », compté comme rouge.
- Statuts de preuve de la suite : **Exécuté**, **Lu dans le code**, **Simulé**, **Non fait**. On ne met jamais de vert sur du Simulé ou du Non fait pour un point bloquant.
- **Ce que cette checklist ne duplique pas** (un point = un seul propriétaire) :

| Domaine | Checklist dédiée | Ce qui reste ici |
| --- | --- | --- |
| Performance, EcoIndex, poids, images, polices | `04-performance-eco-conception.md` | Rien : porte 5 « Performance et sobriété » = cette checklist, à passer telle quelle |
| Accessibilité (clavier, contrastes, zoom, RGAA/WCAG) | `03-accessibilite.md` | Rien |
| Juridique et données (mentions, cookies, consentement, CGV) | `05-juridique.md` | Rien |
| Direction artistique, identité visuelle | `02-direction-artistique-landing.md` | Rien |

La porte 5 n'est verte que si **ces quatre checklists et celle-ci** sont vertes (les six spécialistes de `07-verificateurs.md`, plus le greffier).

---

## Porte 3 — Fin de lot

À passer après chaque lot, avant le suivant. Vérificateurs : relecteur de lot + testeur (`clean-code-security`, `qa-perf-observability`).

| # | Type | Point | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| 3.1 | [Auto] | `npm run verify` vert (tests, lint, build) | Oui | Sortie de la commande, code retour 0 |
| 3.2 | [Auto] | Installation déterministe : `package-lock.json` (ou équivalent) versionné et à jour, build lancé avec `npm ci` | Oui | `npm ci` réussi ; `git status` propre sur le lockfile |
| 3.3 | [Auto] | Aucune erreur dans la console du navigateur ni `unhandledrejection` sur les pages touchées | Oui | Log de la console (Playwright ou équivalent), 0 erreur |
| 3.4 | [Auto] | Aucun secret dans le code ni dans l'historique du lot (clé, mot de passe, jeton) | Oui | Sortie de l'outil de recherche de secrets ; en cas de trouvaille : `[REDACTED]` + type + `fichier:ligne`, jamais la valeur |
| 3.5 | [Auto] | `.gitignore` couvre `.env`, `*.pem`, `*.key`, bases locales ; `.env.example` à jour avec valeurs fictives uniquement | Oui | Lecture des deux fichiers ; `git ls-files` ne liste aucun `.env` |
| 3.6 | [Auto] | `npm audit --audit-level=high` sans vulnérabilité haute ou critique (voir Non vérifiable : portée de l'audit) | Oui | Code retour de la commande ; rapport joint |
| 3.7 | [Auto] | Aucun fichier mort : pas de `*_old`, `*_backup`, `*_copy`, `*_v2`, `.bak`, code commenté laissé | Oui | `git ls-files` filtré sur ces motifs |
| 3.8 | [Relecture] | Tests ajoutés pour ce qui a été construit (un test de non-régression par bogue corrigé) | Oui | Liste des tests ↔ critères de réussite du lot |
| 3.9 | [Relecture] | Le diff correspond au lot, rien de plus ; commits selon la nomenclature | Oui | `git diff` relu, écarts listés |
| 3.10 | [Relecture] | Critères de réussite du lot cochés, chacun avec sa preuve | Oui | Tableau critère → preuve |
| 3.11 | [Relecture] | Entrées utilisateur validées côté serveur/fonction ; pas d'`innerHTML` ni `eval()` sur du contenu externe ; pas de requête SQL concaténée (si applicable) | Oui | `fichier:ligne` ou « sans objet » (site statique) |
| 3.12 | [Relecture] | Aucun script ni feuille de style tiers ajouté sans `integrity` + `crossorigin="anonymous"`, ou hébergé en local (préféré) | Oui | `fichier:ligne` des balises concernées |
| 3.13 | [Relecture] | Journal des modifications (`CHANGELOG.md`, section `[Unreleased]`) et `docs/HANDOFF.md` mis à jour | (conseillé) | Diff des deux fichiers |

---

## Porte 4 — Prévisualisation

Vérificateur : testeur de parcours (navigateur réel sur la prévisualisation).

| # | Type | Point | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| 4.1 | [Auto] | Build de production réussi sur Netlify ; prévisualisation en ligne | Oui | Statut du déploiement, URL de la prévisualisation, journal de build sans erreur |
| 4.2 | [Auto] | Le build n'a pas été bloqué par l'analyse de secrets de Netlify (ou, si elle est désactivée, 3.4 a été passé à la main) | Oui | Journal de build ; variables `SECRETS_SCAN_*` listées si modifiées |
| 4.3 | [Auto] | Toutes les pages du cahier des charges répondent `200`, aucun lien interne cassé, aucune image `og:image` en erreur | Oui | Rapport du vérificateur de liens, une ligne par URL avec son code |
| 4.4 | [Auto] | Une URL inexistante renvoie un vrai code `404` avec la page 404 du site (pas de `200` « soft 404 ») | Oui | `curl -sI <url-inexistante>` : `HTTP 404` |
| 4.5 | [Auto] | Les en-têtes de sécurité prévus (voir 5.1 à 5.6) sont déjà présents sur la prévisualisation | Oui | `curl -sI` sur la prévisualisation, en-têtes relevés |
| 4.6 | [Auto] | La prévisualisation n'est pas indexable : `X-Robots-Tag: noindex` présent sur les URL de prévisualisation | Oui | `curl -sI` sur l'URL de prévisualisation |
| 4.7 | [Relecture] | Les parcours clés du cahier des charges fonctionnent bout en bout (formulaire envoyé et reçu, navigation, retour) | Oui | Parcours nommés, résultat de chacun, captures |
| 4.8 | [Relecture] | Aucun aspect de la prévisualisation ne dépend d'une ressource locale (localhost, chemin absolu, fichier non versionné) | Oui | Requêtes réseau : tous les hôtes listés |
| 4.9 | [Responsable] | Tu regardes la prévisualisation sur ordinateur **et** sur téléphone réel | Oui | Ton « OK » ou ta liste de retours |
| 4.10 | [Responsable] | Si le site est confidentiel avant lancement : protection par mot de passe ou accès restreint activée sur la prévisualisation | (conseillé) | Capture de la page de mot de passe (disponibilité selon l'offre Netlify : voir Non vérifiable) |

---

## Porte 5 — Mise en ligne

Mesures sur chaque page principale. Sont traités ici : sécurité, SEO/GEO, configuration Netlify, contenu. Le reste est renvoyé aux checklists dédiées (tableau en tête).

### 5A. Sécurité (en-têtes, HTTPS, secrets, dépendances)

Mise en œuvre sur Netlify : fichier `_headers` dans le dossier publié, ou `[[headers]]` dans `netlify.toml`. Les en-têtes ne s'appliquent qu'aux fichiers servis par Netlify lui-même, pas aux fonctions, edge functions ni contenus en proxy : ceux-ci doivent renvoyer leurs propres en-têtes.

| # | Type | Point | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| 5.1 | [Auto] | HTTPS partout : certificat valide sur le domaine final, `http://` redirige en `301` vers `https://` | Oui | `curl -sI http://domaine` → `301` vers `https://` ; certificat valide (date d'expiration relevée) |
| 5.2 | [Auto] | `Strict-Transport-Security` présent, `max-age` ≥ 31536000. Valeur de référence OWASP/MDN : `max-age=63072000; includeSubDomains; preload`. **N'ajouter `preload` qu'avec l'accord du responsable** (difficile à annuler) et si tous les sous-domaines sont en HTTPS | Oui (HSTS) ; `preload` : (conseillé) | `curl -sI https://domaine` |
| 5.3 | [Auto] | `X-Content-Type-Options: nosniff` | Oui | `curl -sI` |
| 5.4 | [Auto] | Protection contre l'inclusion en iframe : `Content-Security-Policy: frame-ancestors 'none'` (ou `X-Frame-Options: DENY` en complément) sauf besoin d'embarquement décidé et noté | Oui | `curl -sI` |
| 5.5 | [Auto] | `Content-Security-Policy` présent, sans `unsafe-inline` ni `unsafe-eval` pour les scripts. Sur un site statique Netlify, privilégier zéro script inline ou des scripts autorisés par empreinte (hash) ; les nonces exigent une réponse générée à chaque requête (voir Non vérifiable). Commencer par `Content-Security-Policy-Report-Only` pour repérer les blocages, puis passer en mode appliqué | Oui | `curl -sI` ; console du navigateur sans violation CSP sur chaque page principale |
| 5.6 | [Auto] | `Referrer-Policy: strict-origin-when-cross-origin` et `Permissions-Policy` désactivant ce qui n'est pas utilisé (ex. `geolocation=(), camera=(), microphone=()`) | (conseillé) | `curl -sI` |
| 5.7 | [Auto] | Pas d'en-têtes obsolètes ou trompeurs : pas de `X-XSS-Protection` activé (OWASP : ne pas le définir ou le mettre à `0`), pas de `Expect-CT`, pas de `Public-Key-Pins` | (conseillé) | `curl -sI` |
| 5.8 | [Auto] | Le CSP autorise uniquement les hôtes réellement utilisés (liste des hôtes tiers = liste des requêtes réseau relevées) | Oui | Comparaison politique ↔ requêtes réseau de la page la plus chargée |
| 5.9 | [Auto] | Aucun secret exposé côté client : recherche dans le dossier publié (`dist`/`_site`) de clés, jetons, URL privées | Oui | Sortie de la recherche, `[REDACTED]` + `fichier:ligne` |
| 5.10 | [Auto] | `npm audit --audit-level=high` sans vulnérabilité haute ou critique, relancé sur le commit de mise en ligne | Oui | Sortie et code retour |
| 5.11 | [Auto] | Toute ressource tierce chargée depuis un CDN a `integrity="sha384-…"` (ou sha256/sha512) et `crossorigin="anonymous"` ; sinon hébergée en local | Oui | `grep` des balises `<script src="https:` et `<link href="https:` ; lecture des attributs |
| 5.12 | [Auto] | Cookies éventuels (session, formulaire) : `HttpOnly`, `Secure`, `SameSite` ; aucun jeton en `localStorage` si le site a une surface XSS | Oui (si cookies) | En-têtes `Set-Cookie` relevés ; « sans objet » si aucun cookie |
| 5.13 | [Relecture] | Formulaires : protection anti-spam en place (champ piège ou équivalent), limite de taille, aucun envoi de données vers un domaine non listé au cahier des charges | Oui | `fichier:ligne` du formulaire ; requête réseau d'envoi relevée |
| 5.14 | [Relecture] | Fonctions serverless / edge (si présentes) : entrées validées, pas de requête vers une URL fournie par l'utilisateur sans liste blanche, secrets uniquement en variables d'environnement Netlify, en-têtes de sécurité renvoyés par la fonction elle-même | Oui (si fonctions) | `fichier:ligne` ; « sans objet » si aucune |
| 5.15 | [Relecture] | Aucun fichier sensible publié : `.env`, `.git`, sauvegardes, cartes sources (`*.map`) non voulues, dossiers de tests | Oui | Liste des fichiers du dossier publié ; tentative d'accès à `/.env` et `/.git/config` → `404` |

### 5B. SEO technique

Référence de la suite : `seo-geo` (références 01 et 04). Aucune promesse de classement n'est faite ni vérifiée ici : on contrôle des faits techniques.

| # | Type | Point | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| 5.16 | [Auto] | Sur chaque page publique : contenu principal présent dans le HTML initial sans JavaScript, un seul `<h1>`, `<title>` unique, `<meta name="description">`, `<html lang>` | Oui | `curl -sS <url>` analysé par script, une ligne par page |
| 5.17 | [Auto] | `<link rel="canonical">` en URL **absolue**, en HTTPS, autoréférente, identique à l'URL du `sitemap.xml` ; un seul mécanisme de canonical par page (balise ou en-tête, pas les deux) | Oui | Extraction des canonical vs sitemap, 0 écart |
| 5.18 | [Auto] | **Aucun `noindex` actif** sur une page publique (`<meta name="robots">` et en-tête `X-Robots-Tag`) en production, et aucun `Disallow: /` résiduel | Oui | `curl -sI` + extraction des balises sur toutes les URL du sitemap |
| 5.19 | [Auto] | `robots.txt` à la racine, syntaxe valide, ne bloque pas les CSS/JS/images de rendu, contient une ligne `Sitemap:` avec URL absolue | Oui | Contenu du fichier relevé, `200` |
| 5.20 | [Auto] | `sitemap.xml` : XML bien formé, UTF-8, URL absolues canoniques en `200`, aucune URL `noindex` ni erreur, ≤ 50 000 URL / 50 Mo ; `<lastmod>` seulement si exact (sinon l'omettre) | Oui | Validation XML, statut de chaque URL |
| 5.21 | [Auto] | Redirections : au plus un saut `301`/`308` vers l'URL canonique (pas de chaîne `http → https → www → /fr/`) ; pas de redirection en boucle | Oui | `curl -sIL` sur les variantes `http`/`https`, avec/sans `www`, avec/sans `/` final |
| 5.22 | [Auto] | Balises de partage : `og:title`, `og:description`, `og:image` (URL absolue qui répond `200`), `og:url`, `twitter:card` | Oui (pour `og:*` de base) | Extraction + `curl -sI` de l'image |
| 5.23 | [Auto] | Page 404 : `404.html` à la racine du dossier publié, code HTTP `404`, navigation de retour, `noindex` | Oui | `curl -sI` sur une URL inexistante |
| 5.24 | [Auto] | JSON-LD (si présent) : syntaxe JSON valide | Oui | `python -m json.tool` ou équivalent par bloc |
| 5.25 | [Relecture] | JSON-LD (si présent) : chaque propriété correspond à ce qui est **visible** sur la page (pas d'`AggregateRating`, de prix, d'auteur ou d'avis absents de l'écran) | Oui | Comparaison propriété ↔ texte visible, `fichier:ligne` |
| 5.26 | [Relecture] | Anti-slop SEO : pas de bourrage de mots-clés, pas de pages quasi identiques en série (une page par ville, etc.), pas de texte caché, pas de contenu différent selon le visiteur ou le robot | Oui | Relecture des pages ; liste des écarts |
| 5.27 | [Relecture] | Les textes d'identité du propriétaire (accroche, bio, titre) n'ont pas été réécrits pour des mots-clés sans son accord | Oui | Comparaison avec la source validée en porte 1 |
| 5.28 | [Responsable] | Propriété du site validée dans Google Search Console et `sitemap.xml` soumis (action sur ton compte) | (conseillé) | Capture du rapport Sitemaps |

### 5C. GEO honnête (visibilité dans les moteurs de réponse IA)

Principe vérifié sur la documentation Google : l'éligibilité aux fonctions IA de Google passe par les mêmes bases que le SEO (page indexée, éligible à l'extrait) ; Google indique qu'`llms.txt` et un balisage spécial ne sont pas nécessaires et ignorés par Google Search.

| # | Type | Point | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| 5.29 | [Relecture] | Le profil de robots IA choisi par le responsable (ouvert / citable sans entraînement / fermé) est écrit et **aligné exactement** avec `robots.txt` | Oui | Décision de `PORTES.md` ou cahier des charges ↔ lignes `User-agent` du fichier |
| 5.30 | [Relecture] | Aucune promesse chiffrée (« première page », « +X % de citations ») dans le contenu ou le rapport | Oui | Recherche de texte |
| 5.31 | [Relecture] | Contenu structuré et citable : réponses directes en début de section, sources et dates réelles, entités cohérentes (nom, activité, coordonnées identiques sur toutes les pages et dans `site.config.json`) | (conseillé) | Relecture, écarts listés |
| 5.32 | [Relecture] | Si un `llms.txt` est publié : il est présenté comme **hypothèse non garantie** (`[N6]`), exact, et ne contient rien qui contredise le site | (conseillé) | Contenu du fichier ; mention dans le rapport |

### 5D. Configuration Netlify

| # | Type | Point | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| 5.33 | [Auto] | Build de production reproductible : commande `npm ci && npm run build`, dossier publié correct, versions d'outils fixées (version de Node, lockfile) | Oui | `netlify.toml` lu (`fichier:ligne`), journal de build |
| 5.34 | [Auto] | `_headers` ou `netlify.toml` présent **dans le dossier publié** (pour `_headers`) et effectivement appliqué | Oui | `curl -sI` reflète le fichier |
| 5.35 | [Auto] | Aucune règle de redirection qui masque un fichier existant par erreur (« shadowing ») ; règles ordonnées, pas de boucle | Oui | Relecture de `_redirects`/`[[redirects]]` + test `curl -sIL` des chemins redirigés |
| 5.36 | [Auto] | Domaine principal défini ; les variantes (`www`/apex, `*.netlify.app`) mènent à l'URL canonique par un seul saut | Oui | `curl -sIL` sur chaque variante (voir Non vérifiable : comportement de `*.netlify.app`) |
| 5.37 | [Auto] | URL « propres » : comportement du réglage Pretty URLs connu et cohérent avec les canonical et le sitemap (avec ou sans `/` final) | Oui | `curl -sIL` : une seule forme répond `200`, l'autre redirige |
| 5.38 | [Auto] | Variables d'environnement : secrets marqués « secret » dans Netlify, aucune valeur dans `netlify.toml` ni dans le dépôt | Oui | `netlify.toml` lu ; liste des variables (noms seulement) |
| 5.39 | [Auto] | Analyse de secrets Netlify non désactivée (`SECRETS_SCAN_ENABLED` ≠ `false`) ; toute exclusion (`SECRETS_SCAN_OMIT_KEYS/PATHS`) justifiée par écrit | Oui | Variables du site relevées ; justification dans `PORTES.md` |
| 5.40 | [Relecture] | **Plan de retour arrière écrit** dans `docs/HANDOFF.md` : identifiant du déploiement précédent, procédure « Publish deploy » sur le déploiement précédent (sans nouveau build), et rappel : si la publication automatique Git est active, le prochain déploiement Git écrase le retour arrière → verrouiller la publication (« Lock to stop auto publishing ») pendant l'incident | Oui | Passage du fichier cité |
| 5.41 | [Relecture] | Le retour arrière a été **essayé** sur la prévisualisation ou un site de test, ou noté « non essayé » avec la raison | (conseillé) | Compte rendu de l'essai |
| 5.42 | [Relecture] | Si le formulaire passe par Netlify Forms ou une fonction : l'envoi de test arrive bien à destination (le responsable) | Oui (si formulaire) | Message de test reçu, capture |
| 5.43 | [Relecture] | Version et journal : `CHANGELOG.md` à jour, numéro de version (SemVer), tag Git annoté créé ; **poussé seulement avec l'accord du responsable** | Oui | `git tag -n`, section du changelog |
| 5.44 | [Relecture] | Liste « À regarder » de la livraison (écran + geste pour voir chaque changement) remise au responsable | (conseillé) | Fichier ou message |

### 5E. Contenu : aucun faux avis ni fausse preuve

| # | Type | Point | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| 5.45 | [Auto] | Aucun texte fictif (« Lorem », « XXX », « à définir », « TODO », « exemple@ »), aucun lien vide (`href="#"`, `href=""`), aucun lien `localhost`/prévisualisation | Oui | Recherche automatique sur le HTML construit, 0 occurrence |
| 5.46 | [Auto] | Pas de `AggregateRating`/`Review` en JSON-LD sans avis visibles et réels sur la page | Oui | Extraction JSON-LD ↔ page |
| 5.47 | [Relecture] | **Aucun faux avis** : chaque témoignage, note, étoile a une source réelle vérifiable (client nommé et d'accord, capture d'origine, plateforme tierce) | Oui | Source fournie par le responsable pour chaque avis, listée ligne à ligne |
| 5.48 | [Relecture] | **Aucun faux chiffre** : chaque chiffre (clients, années, résultats, « 98 % de satisfaction ») a sa source datée ; sinon retiré | Oui | Tableau chiffre → source |
| 5.49 | [Relecture] | **Aucun faux logo client, fausse récompense, faux label, fausse photo d'équipe** ; images génériques présentées pour ce qu'elles sont | Oui | Autorisation d'usage pour chaque logo ; origine de chaque photo |
| 5.50 | [Relecture] | Avis incités (remise, cadeau) : mention claire et visible, ou avis exclu (règle Google pour les avis balisés) | Oui (si avis) | Mention visible citée |
| 5.51 | [Relecture] | Orthographe, cohérence des coordonnées et noms avec `site.config.json` | Oui | Relecture, écarts listés |

### 5F. Décision

| # | Type | Point | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| 5.52 | [Relecture] | Les checklists `02`, `03`, `04`, `05` sont vertes (ou dérogation écrite dans `PORTES.md`) | Oui | Rapports des quatre vérificateurs |
| 5.53 | [Relecture] | Rapport du greffier : tous les points bloquants verts, « hors liste » et « non vérifié » listés | Oui | Rapport |
| 5.54 | [Responsable] | Tu dis oui. **Rien ne part en production sans ce oui.** | Oui | Ton accord écrit dans `PORTES.md` (date) |

---

## Porte 6 — Après la mise en ligne

Vérificateur : contrôleur de production (`release-deployment`, `maintenance-incident`). Fait sur la **vraie URL**, juste après la publication. En cas d'échec d'un point bloquant : appliquer le plan de retour arrière (5.40) puis ouvrir une tâche de correction.

| # | Type | Point | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| 6.1 | [Auto] | Code `200` sur l'URL de production et sur chaque page principale ; HTTPS valide | Oui | `curl -sI`, une ligne par page |
| 6.2 | [Auto] | Les en-têtes 5.1 à 5.7 sont présents **en production** (pas seulement sur la prévisualisation) | Oui | `curl -sI` sur l'URL finale |
| 6.3 | [Auto] | Aucune erreur console ni requête en erreur (`4xx`/`5xx`) sur les pages principales | Oui | Journal console et réseau |
| 6.4 | [Auto] | Les deux ou trois parcours essentiels fonctionnent en production (dont envoi réel d'un formulaire de test reçu) | Oui | Parcours nommés + résultat + message reçu |
| 6.5 | [Auto] | `robots.txt`, `sitemap.xml`, 404 et redirections en production ; aucun `noindex` ni `Disallow: /` résiduel (repasse de 5.18 à 5.23) | Oui | Sorties des commandes |
| 6.6 | [Auto] | Lighthouse (mobile, médiane de 3 passages) et EcoIndex relancés sur la vraie URL ; seuils de `04-performance-eco-conception.md` ; résultats archivés dans `.portes/` | Oui | Fichiers `.portes/` datés |
| 6.7 | [Auto] | Aucun traceur ni cookie non essentiel avant consentement, vérifié en production (`05-juridique.md`) | Oui | Requêtes réseau de première visite |
| 6.8 | [Relecture] | `docs/HANDOFF.md` mis à jour : état de production, tag, date, URL, commande/procédure de retour arrière, tableau des statuts, « reste à faire » | Oui | Diff du fichier |
| 6.9 | [Relecture] | Surveillance minimale en place : qui est prévenu si le site tombe, où lire les journaux de déploiement, où remontent les retours (formulaire « Bug ou idée ? » ou adresse de contact testée) | Oui | Description écrite ; test de réception |
| 6.10 | [Relecture] | Procédure de traitement d'un incident écrite en trois lignes : qualifier → retour arrière si critique → corriger avec un test de non-régression → noter dans `CHANGELOG.md` (section *Fixed*) | (conseillé) | Passage de `HANDOFF.md` |
| 6.11 | [Relecture] | Sauvegarde des contenus et données du site (formulaires, médias non versionnés) : où, qui, comment restaurer | Oui (si données hors Git) | Procédure écrite |
| 6.12 | [Relecture] | Dépendances : date de la prochaine revue (`npm audit`, mises à jour) fixée | (conseillé) | Date inscrite |
| 6.13 | [Responsable] | Tu regardes le site en production (ordinateur et téléphone) et confirmes | Oui | Ton « OK » |
| 6.14 | [Responsable] | Search Console : site validé, sitemap accepté, aucune erreur d'indexation dans les jours suivants (action sur ton compte, non automatisable ici) | (conseillé) | Capture à J+7 |

---

## Ce que j'ai changé et pourquoi

Par rapport à `05-portes-et-checklists.md` et aux skills lus :

1. **Porte 5 « Technique » (« HTTPS, en-têtes de sécurité, 404, robots, sitemap, Open Graph ») éclatée en points mesurables.** Le texte d'origine ne dit pas *quels* en-têtes ni quelles valeurs ; un script ne peut pas vérifier « en-têtes de sécurité ». J'ai nommé les en-têtes (HSTS, nosniff, CSP/`frame-ancestors`, Referrer-Policy, Permissions-Policy) avec les valeurs de référence OWASP/MDN.
2. **`X-Frame-Options` et `X-XSS-Protection`.** La suite (`clean-code-security` réf. 02) demande `X-Frame-Options: DENY` ; OWASP le dit supplanté par `frame-ancestors` quand c'est possible. Je retiens `frame-ancestors 'none'` (X-Frame-Options en complément). La suite ne mentionne pas `X-XSS-Protection` : OWASP recommande de ne pas l'activer. Ajouté en point conseillé (5.7).
3. **HSTS `preload` mis sous accord explicite du responsable.** MDN et Netlify avertissent qu'il est difficile à annuler et touche tous les sous-domaines.
4. **CSP : pas de `unsafe-inline`, avec une nuance pour Netlify statique.** MDN recommande nonces ou empreintes ; un nonce doit changer à chaque réponse, ce qu'un fichier statique ne fait pas. Je propose donc zéro script inline ou empreintes, et le mode `Report-Only` pour démarrer. C'est une déduction de ma part (non écrite telle quelle dans une doc), signalée en « Non vérifiable ».
5. **Ajout du retour arrière réel sur Netlify** (5.40) : la doc Netlify indique que le retour arrière « Publish deploy » est écrasé par le prochain déploiement Git si la publication automatique est active ; d'où le verrouillage. La porte 5 d'origine disait seulement « plan écrit ».
6. **Porte 3 enrichie** de points de la suite qui n'étaient pas dans la porte d'origine : installation déterministe (`npm ci`), audit des dépendances, `.env.example`/`.gitignore`, fichiers morts, SRI. Ce sont des points déjà exigés par `clean-code-security` et `release-deployment`, simplement non repris dans la porte.
7. **Porte 4 : ajout de la vérification `noindex` de la prévisualisation, du vrai code 404 et de la présence des en-têtes dès la prévisualisation**, pour ne pas découvrir les problèmes au dernier moment. Netlify ajoute `X-Robots-Tag: noindex` aux Deploy Previews ; je demande de le constater plutôt que de le supposer.
8. **SEO : ajout de points qui manquaient** (canonical absolu et identique au sitemap, un seul saut de redirection, aucun `noindex` oublié, `<lastmod>` seulement s'il est exact, soft 404). Tous sourcés Google Search Central.
9. **GEO : formulé honnêtement.** Google indique que les fonctions IA relèvent du même SEO et ignorent `llms.txt` ; je garde `llms.txt` en simple option conseillée marquée « hypothèse » (`[N6]`, comme dans la suite).
10. **Contenu sans faux avis détaillé en 7 points** (avis, chiffres, logos, récompenses, photos, avis incités, JSON-LD d'avis). Appuyé sur les consignes Google pour les avis balisés (avis non fabriqués, visibles, non incités sans mention, notes issues d'utilisateurs).
11. **Perf, accessibilité, juridique, DA : renvoyés** aux checklists 04, 03, 05, 02, sans copie des seuils, pour éviter des chiffres qui divergent entre fichiers.
12. **Porte 6 étoffée** : en plus de la vérification rapide et des mesures archivées, ajout de la surveillance minimale, de la sauvegarde, du retour d'incident et de la mise à jour de `HANDOFF.md` (repris de `release-deployment` et `maintenance-incident`).
13. **Numérotation OWASP.** La suite cite les catégories de la version 2021 (A01, A03, A06, A10…). La page OWASP consultée indique que l'édition courante est **OWASP Top 10:2025** ; je n'ai pas pu lire ses catégories, donc je ne cite aucune numérotation A0x dans cette checklist.

### Sources réellement consultées (récupérées pendant ce travail)

- OWASP HTTP Headers Cheat Sheet : https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html
- OWASP Top 10 (redirige vers l'édition 2025) : https://top10.owasp.org/ (la page `https://top10.owasp.org/2025/en/` ne listait pas les catégories)
- MDN, CSP : https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
- MDN, Strict-Transport-Security : https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security
- MDN, Subresource Integrity : https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity
- npm, `npm audit` : https://docs.npmjs.com/cli/v10/commands/npm-audit
- Netlify, en-têtes : https://docs.netlify.com/manage/routing/headers/
- Netlify, HTTPS/SSL : https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/
- Netlify, Deploy Previews : https://docs.netlify.com/deploy/deploy-types/deploy-previews/
- Netlify, gestion des déploiements (retour arrière, verrouillage) : https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/
- Netlify, redirections (vue d'ensemble) : https://docs.netlify.com/manage/routing/redirects/overview/
- Netlify, options de redirection (404, shadowing, Pretty URLs) : https://docs.netlify.com/manage/routing/redirects/redirect-options/
- Netlify, analyse de secrets : https://docs.netlify.com/build/environment-variables/secrets-controller/
- Google, robots.txt : https://developers.google.com/search/docs/crawling-indexing/robots/intro
- Google, construire un sitemap : https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Google, canonical : https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Google, codes HTTP et redirections : https://developers.google.com/search/docs/crawling-indexing/http-network-errors
- Google, `noindex` : https://developers.google.com/search/docs/crawling-indexing/block-indexing
- Google, règles anti-spam : https://developers.google.com/search/docs/essentials/spam-policies
- Google, données structurées : https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- Google, extraits d'avis : https://developers.google.com/search/docs/appearance/structured-data/review-snippet
- Google, fonctions IA : https://developers.google.com/search/docs/appearance/ai-features

Fichiers de la suite lus : `05-portes-et-checklists.md`, `07-verificateurs.md`, `release-deployment/SKILL.md` et `references/00`, `seo-geo/SKILL.md` et `references/04`, `clean-code-security/references/02` et `03` (début), `qa-perf-observability/SKILL.md`, `maintenance-incident/SKILL.md`.

## Non vérifiable

- **Visibilité par défaut des Deploy Previews Netlify** : la page ne dit pas si elles sont publiques par défaut ; elle indique seulement `X-Robots-Tag: noindex` et propose mot de passe ou visibilité de projet (« offres à crédits » pour ce dernier). Les plans qui offrent la protection par mot de passe ne sont pas confirmés : à vérifier dans ton compte (point 4.10 en conseillé pour cette raison).
- **Redirection `http` → `https` automatique sur Netlify** : la page HTTPS consultée n'en parle pas. Le point 5.1 la fait donc mesurer avec `curl`.
- **Redirection de `*.netlify.app` vers le domaine principal** : la page de gestion de domaine n'a pas pu être récupérée. Le point 5.36 le mesure au lieu de le supposer.
- **Précédence entre `_headers` et `netlify.toml`** quand les deux définissent le même en-tête : non précisée dans la page consultée. Recommandation de prudence : n'en utiliser qu'un seul (inférence, non sourcée).
- **Nonces CSP sur site statique Netlify** : MDN décrit les nonces générés par requête ; l'impossibilité de les faire avec des fichiers statiques seuls est ma déduction, non une phrase de la doc.
- **Portée de `npm audit`** : l'audit ne couvre que les vulnérabilités connues du registre npm ; la doc consultée ne précise pas l'effet de `--production` sur le code retour. Il ne remplace ni la revue de code ni l'examen des dépendances non-npm.
- **Catégories OWASP Top 10:2025** : liste non lue (voir point 13).
- **Seuils Lighthouse/EcoIndex, contrastes, RGAA/WCAG, droit (RGPD, CGV, cookies)** : non revérifiés ici, ils relèvent des checklists 03, 04, 05.
- **Rich Results Test / Search Console** : nécessitent un compte et des services en ligne ; non exécutés ici. Le résultat réel d'indexation n'est pas vérifiable avant plusieurs jours après la mise en ligne.
- **Lecteur d'écran réel, téléphone réel, relecture juridique d'une CGV** : restent au responsable ou à un professionnel (voir `07-verificateurs.md`).
- **Aucune des commandes de cette checklist n'a été exécutée** : le fichier est une spécification. Le script `npm run porte` et les vérificateurs n'existent pas encore (« à construire dans le kit de départ », selon `05-portes-et-checklists.md`).
- **Noms exacts des commandes du projet** (`npm run verify`, `npm run porte`) : repris de `05-portes-et-checklists.md`, non vérifiés dans un projet réel.
