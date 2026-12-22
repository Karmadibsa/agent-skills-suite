# 02 — Sécurité Applicative OWASP Top 10 / ASVS & Gestion des Secrets

Numéros de catégories : [OWASP Top 10:2025](https://owasp.org/Top10/2025/).

## 1. Gestion Stricte des Secrets & Configuration [N1 / N3]

Un secret publié par erreur dans Git est une cause fréquente d'incident grave.

### À faire

- Fournir les secrets (clés d'API, secret JWT, mots de passe de base, clés de chiffrement) par variables d'environnement (`.env` en local), par le trousseau du système ou par le gestionnaire de secrets de l'hébergeur (service dédié si l'enjeu le justifie).

- Si l'application lit des variables d'environnement, versionner un `.env.example` qui les liste toutes avec des valeurs fictives.

- Avant de commiter, vérifier que `.env`, `*.pem`, `*.key`, `*.p12`, les bases avec des données réelles et tout fichier d'identifiants sont dans `.gitignore`. Un secret déjà commité est à révoquer : le retirer du fichier ne suffit pas.

### Interdictions (DON'T)

- Écrire en dur une clé API, un jeton d'accès, un mot de passe ou un secret d'environnement au sein du code source, des scripts de migration, des fichiers de test ou des configurations de déploiement.

- Mettre un secret dans le code distribué au client (SPA, mobile, bureau) : tout ce qui est distribué est public.

### Secret exposé : marche à suivre

« J'ai laissé une clé dans le code. » Dans cet ordre :

1. **Révoquer ou renouveler chez le fournisseur.** C'est la seule étape qui protège ; la personne propriétaire du compte la fait. Ne jamais tester la clé.
2. Lire les journaux d'usage du fournisseur depuis la date d'exposition (factures, appels inconnus).
3. Remplacer la valeur dans le code par une variable d'environnement, la poser chez l'hébergeur et en CI, redéployer, vérifier.
4. Chercher d'autres copies sans afficher de valeur : `gitleaks git --redact` (historique) et `gitleaks dir --redact` (fichiers). Sans cet outil, ne lister que les noms : `git grep -lIE "MOTIF"` et `git log --all --oneline -G "MOTIF"`, avec un motif qui décrit la forme de la clé, jamais sa valeur.
5. Réécrire l'historique (`git filter-repo`) seulement sur décision du propriétaire : il casse les clones, demande un envoi forcé et, sur GitHub, ne supprime ni les forks ni les caches. Une fois la clé révoquée, il est généralement inutile ([GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)).
6. Données personnelles accessibles avec cette clé : violation possible, voir `legal-compliance` (72 h) et `maintenance-incident`.
7. Prévenir la récidive : `.gitignore`, `.env.example`, analyse des secrets en CI ou avant commit.

## 2. Validation des entrées et injections (OWASP A05:2025) [N3]

La défense : valider strictement à l'entrée de l'application, puis ne jamais mélanger données et instructions.

### Zero Trust sur les entrées externes

Toute donnée provenant d'une source externe à la mémoire d'exécution directe de l'application est considérée comme malveillante par défaut jusqu'à validation formelle. Cela inclut :

- Les formulaires HTML et requêtes HTTP (headers, query parameters, body).

- Les fichiers importés (CSV, JSON, XML, OFX, images).

- Les webhooks et messages provenant d'un bus événementiel.

- Les données lues depuis le stockage local (cookies, localStorage, bases de données locales).

### Injection SQL (CWE-89)

L'injection SQL survient lorsque des données non fiables sont interprétées par le moteur de base de données comme des instructions exécutables.

- Utiliser des requêtes préparées / paramétrées (?, $1, :param) ou un ORM/Query Builder abstrayant et sécurisant la construction des requêtes SQL.

- Ne pas concaténer ou interpoler des chaînes issues d'entrées utilisateur directement dans des requêtes SQL :

```
// INTERDIT
"SELECT * FROM users WHERE id = " + input_id
```

### Cross-Site Scripting — XSS (CWE-79)

Le XSS permet l'exécution de scripts malveillants dans le contexte de navigateur de l'utilisateur.

- Échappement contextuel : S'appuyer en priorité sur les mécanismes d'échappement automatique des frameworks UI modernes (React, Angular, Vue, Svelte).

- Assainissement : pas de `innerHTML`, `outerHTML` ou dangerouslySetInnerHTML sur du contenu d'origine externe sans un assainissement rigoureux préalable au moyen d'une bibliothèque éprouvée (ex. DOMPurify).

- Pas d'évaluation dynamique : ni `eval()`, ni `new Function()`, ni `setTimeout`/`setInterval` avec une chaîne.

### Path Traversal (CWE-22)

Le traversement de répertoire permet à un attaquant d'accéder à des fichiers système arbitraires situés en dehors du répertoire racine de l'application.

- Normalisation et confinement : Lors du traitement d'accès aux fichiers (téléchargements, imports, génération de rapports), résoudre le chemin, puis vérifier qu'il reste dans le dossier autorisé. Un simple `resolved.startsWith(base)` ne suffit pas : avec `base = /srv/data`, il accepte `/srv/data-secret` ([CWE-22](https://cwe.mitre.org/data/definitions/22.html)). En Node.js :

```
const rel = path.relative(base, path.resolve(base, userInput));
const inside = rel !== "" && rel !== ".." && !rel.startsWith(".." + path.sep) && !path.isAbsolute(rel);
```

Si des liens symboliques sont possibles, comparer les chemins réels (`fs.realpath`).

### Server-Side Request Forgery — SSRF (OWASP A01:2025 / CWE-918)

Le SSRF survient lorsqu'une application web effectue une requête HTTP vers une ressource distante sans valider correctement l'URL fournie par l'utilisateur.

- Liste blanche de domaines & protocoles : Interdire les requêtes serveur (ex. fetch, curl, requests) vers une URL fournie par l'utilisateur sans validation préalable via une liste blanche stricte de domaines autorisés et restreinte au protocole https:// uniquement.

- Blocage des réseaux privés & métadonnées : Filtrer et bloquer les adresses IP privées et locales (ex. 127.0.0.1, 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) ainsi que l'accès aux services de métadonnées cloud (ex. 169.254.169.254) et leurs équivalents IPv6 (`::1`, `fc00::/7`, `fe80::/10`). Contrôler l'adresse réellement résolue, pas le texte de l'URL, et revérifier à chaque redirection (ou les refuser).

### Injection de Commandes Système (CWE-78)

L'injection de commandes se produit lorsque des entrées non assainies sont transmises directement à un interpréteur de commandes du système d'exploitation.

- Proscription des exécutions shell dynamiques : Interdire l'usage de exec(), spawn() avec shell: true, ou os.system() sur des entrées dépendant des utilisateurs.

- Passage d'arguments sous forme de tableau : Utiliser exclusivement des API d'exécution transmettant les arguments sous forme de tableau d'arguments séparés sans invoquer de shell système.

### Sécurité des Uploads de Fichiers (OWASP File Upload)

L'acceptation de fichiers téléchargés nécessite des contrôles stricts afin de prévenir le téléversement de fichiers malveillants ou d'exécutables sur le serveur.

- Vérification du contenu réel (Magic Bytes) : Valider le type MIME réel du fichier en vérifiant ses octets magiques (magic bytes) et non en se fiant à l'extension de fichier ou au header HTTP Content-Type fourni par le client.

- Contraintes de stockage et renommage : Plafonner la taille maximale autorisée des fichiers, générer un nom aléatoire unique (UUID) pour chaque fichier importé, et stocker le contenu en dehors du répertoire web public.

## 3. Authentification, Sessions & Contrôle d'Accès (OWASP A01 & A07:2025) [N1 / N3]

Hachage des mots de passe (Argon2id, bcrypt) : `api-data-architecture` fiche `03`, §2. Sans ce skill : Argon2id (19 Mio, 2 itérations au minimum), jamais SHA ou MD5 seuls.

Le contrôle d’accès définit si un utilisateur authentifié possède la légitimité requise pour exécuter une action spécifique sur une ressource donnée.

### Contrôle d'accès par défaut fermé (Fail-Safe Defaults)

- Principe du moindre privilège : Par défaut, toute route, endpoint d'API ou commande d'exécution sensible doit refuser l'accès. L'autorisation d'accès doit résulter d'une évaluation explicite des permissions accordées à l'identité demandeuse.

### Protection BOLA / IDOR (Broken Object Level Authorization)

L'absence ou le défaut de contrôle d'accès au niveau de l'objet (IDOR) permet à un utilisateur légitime d'accéder aux données d'un autre utilisateur en modifiant l'identifiant fourni dans la requête.

- Vérification d'appartenance : Valider de manière systématique que l'utilisateur authentifié est explicitement propriétaire ou dispose de droits suffisants sur l'objet métier demandé au moment de l'accès.

- Construction des requêtes :

```
SELECT * FROM documents WHERE id = $1 AND owner_id = $2
```

### Sécurité des jetons & cookies

- Gestion des sessions Web : Stocker préférentiellement les identifiants et jetons de session dans des cookies sécurisés configurés avec les attributs suivants :

- HttpOnly : Empêche la lecture du cookie par des scripts côté client (protection anti-XSS).

- Secure : Garantit la transmission du cookie exclusivement sur des canaux chiffrés (HTTPS).

- SameSite=Strict ou SameSite=Lax : Atténue l'exposition aux attaques de type Cross-Site Request Forgery (CSRF).

- Restriction du stockage local : Les jetons de session (JWT) ne doivent pas être conservés dans le localStorage ou le sessionStorage si l'application présente une surface d'exposition aux vulnérabilités XSS.

- Régulation du trafic : Appliquer une limitation de débit (Rate Limiting) et un mécanisme anti-brute-force sur l'ensemble des endpoints d'authentification et de réinitialisation de mot de passe.

### En-têtes HTTP de Sécurité & Politiques CORS (OWASP Secure Headers)

La configuration adéquate des en-têtes HTTP et de CORS restreint la capacité des attaquants à exploiter les faiblesses côté navigateur.

- En-têtes pour un site servi en HTTPS : `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `frame-ancestors 'none'` ou `X-Frame-Options: DENY` (sauf si la page doit être intégrée ailleurs) et `Strict-Transport-Security` (voir « HSTS par étapes » ci-dessous).

- Configuration CORS restrictive : Utiliser des listes blanches d'origines explicites pour CORS ; l'usage de joker (*) combiné avec des requêtes authentifiées avec identifiants (credentials) est strictement proscrit.

- **HTTPS partout** : redirection de HTTP vers HTTPS en un seul saut, certificat renouvelé automatiquement avec une alerte avant expiration.

- **HSTS par étapes** : durée courte, puis plus longue une fois tous les sous-domaines vérifiés. Il n'agit que reçu en HTTPS. `preload` demande au moins un an et `includeSubDomains`, et se défait lentement : décision du propriétaire.

- **Contenu mixte** : aucune ressource en `http://` sur une page HTTPS. Le navigateur bloque scripts et styles, et tente de passer images, sons et vidéos en HTTPS.

- **Cookie de session** : préférer le préfixe `__Host-` (exige `Secure`, `Path=/` et aucun `Domain`) quand un seul domaine l'utilise.

- **Note d'un service en ligne** (MDN HTTP Observatory) : un second avis sur les en-têtes, pas une preuve de sécurité. Il reçoit l'adresse : pas de préproduction sans accord. Sources : MDN, [HSTS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security), [contenu mixte](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Mixed_content), [cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie).

## 4. Sécurité de la chaîne logistique et dépendances (OWASP A03:2025 / NIST SSDF) [N3]

### Fichiers de verrouillage

- Versionner le fichier de verrouillage (`package-lock.json`, `Cargo.lock`, `uv.lock`, `poetry.lock`, `yarn.lock`) et installer en mode strict : mêmes dépendances en développement, en test et en production (`release-deployment` fiche `01`).

### Audit des dépendances

- Analyse automatisée : Intégrer un contrôle d'audit de sécurité dans la chaîne d'intégration continue (ex. npm audit, cargo audit, pip-audit, govulncheck).

- Une vulnérabilité critique ou élevée bloque la livraison : mettre à jour, remplacer, ou écrire pourquoi elle n'est pas exploitable ici (dérogation datée, `oss-governance`).

### Intégrité des ressources tierces (SRI)

- Intégrité sous-ressource (SRI) : un script ou une feuille de style à version fixe chargé depuis un CDN porte `integrity="sha384-..."` et `crossorigin="anonymous"`. SRI ne s'applique pas à un script dont le contenu change sans préavis : le signaler, ou s'en passer.

- Préférer héberger soi-même les ressources statiques : un fournisseur de moins à qui faire confiance.

### Agents IA et CI/CD

- Ne pas exécuter `curl | bash` ni un équivalent sans avoir vérifié l'empreinte du script.

- N'écrire ni secret, ni jeton, ni clé d'API dans la sortie, les journaux ou les rapports d'erreur.

- Épingler les actions de CI par leur SHA de commit complet : une étiquette comme `@v4` peut être déplacée ([GitHub](https://docs.github.com/en/actions/reference/security/secure-use)). Se contenter d'une étiquette seulement pour un éditeur de confiance.

## 5. Chercher des failles dans un projet existant

Pour « vérifie qu'il n'y a pas de faille » : lecture seule, puis corrections sur accord.

1. **Inventorier les entrées** : routes, commandes IPC, formulaires, imports, webhooks, tâches planifiées. Une entrée non listée n'est pas vérifiée.
2. **Droits d'abord** : pour chaque route qui reçoit un identifiant, chercher la comparaison avec l'utilisateur connecté (SEC-07). C'est la faille que les outils voient le moins.
3. **Motifs à risque** (signaux à lire, pas des preuves) :

```text
git grep -nE 'innerHTML|dangerouslySetInnerHTML|v-html|eval\(|new Function|shell: *true|os\.system|shell=True'
git grep -niE '(select|update|delete|insert) .*(\$\{|%s|\.format\(| \+ )'
```

4. **Secrets** : commandes de la section 1. **Dépendances** : `npm audit`, `pip-audit`, `cargo audit`, selon le projet.
5. **Rendre** : un constat par ligne (`fichier:ligne`, scénario d'attaque concret, correction, essai), puis ce qui n'a pas été examiné. Un motif trouvé sans chemin d'attaque est « à vérifier », pas une faille.

## 6. Grille de Validation QA Sécurité (10 points de contrôle)

En revue de code et avant mise en production, pour les points qui ont un objet dans le projet.

| ID | Point de Contrôle | Domaine OWASP / CWE | Critère d'Acceptation |
| --- | --- | --- | --- |
| SEC-01 | Absence de secrets en dur | CWE-798 / NIST SSDF PW.4 | Aucun mot de passe, clé API ou secret n'est présent dans le code source, les tests ou la configuration versionnée. |
| SEC-02 | Modèle de configuration | OWASP A02:2025 / NIST SSDF | Présence à jour du fichier .env.example contenant les variables requises sans aucune donnée réelle. |
| SEC-03 | Exclusion du versionnement | OWASP A02:2025 / CWE-538 | Le fichier .gitignore inclut .env, les clés privées (*.pem, *.key) et les bases locales. |
| SEC-04 | Requêtes SQL paramétrées | OWASP A05:2025 / CWE-89 | Absence totale de concaténation de chaînes dans les requêtes SQL. Emploi exclusif de paramètres liés ou d'un ORM. |
| SEC-05 | Protection XSS & Échappement | OWASP A05:2025 / CWE-79 | Absence d'utilisation directe d'injection DOM non assainie (innerHTML, dangerouslySetInnerHTML) et bannissement d'eval(). |
| SEC-06 | Isolation Path Traversal | OWASP A01:2025 / CWE-22 | Validation et normalisation des chemins de fichiers avec contrôle strict du dossier racine d'exécution. |
| SEC-07 | Contrôle BOLA / IDOR | OWASP A01:2025 / CWE-639 | Vérification explicite de la propriété de l'objet métier par rapport à l'identifiant de l'utilisateur connecté. |
| SEC-08 | Audit des Dépendances & SRI | OWASP A03:2025 / NIST SSDF | Absence de vulnérabilités critiques/élevées dans l'audit de sécurité des paquets et présence d'attributs SRI pour les CDN. |
| SEC-09 | Cookies, Sessions & Anti-CSRF | OWASP A07:2025 / CWE-613 | Paramétrage d'HttpOnly, Secure et SameSite sur les cookies de session, et protection anti-brute-force effective. |
| SEC-10 | SSRF, Uploads & Headers HTTP | OWASP A01:2025 / CWE-918 | Blocage des adresses IP locales/SSRF, validation des magic bytes pour les uploads et présence des en-têtes CSP/CORS explicites. |
