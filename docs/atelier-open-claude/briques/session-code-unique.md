# Brique de référence : accès par code unique + session glissante

Statut : **fiche de référence**, code non copié ni modifié. Décision d'Axel (2026-12-19) : modèle Faim Maison retenu (cookie signé renouvelé, sans base de comptes).
Source lue : `Outils\Faim Maison\netlify\lib\auth.mjs`, `lib\ratelimit.mjs`, `lib\http.mjs`, `functions\auth-login.mjs`, `auth-session.mjs`, `auth-logout.mjs`.

## À quoi ça sert

Protéger un petit site ou une appli à 1 à quelques personnes qui partagent un code. Pas de comptes, pas d'e-mail, pas de base de données d'utilisateurs. Convient à Faim Maison, Ludéa, MariageWM (admin), WishSanta, Vot Avis et aux outils privés.
**Ne convient pas** : plusieurs personnes à distinguer, rôles et droits, données sensibles (santé, hôpital), site public à fort enjeu. Pour ces cas : comptes (modèle LunAndRun V2) ou Supabase (Jalyno, AM Flow).

## Principe

1. L'utilisateur saisit le code. `POST /api/auth/login { code }`.
2. Le serveur compare au code stocké dans les **variables d'environnement Netlify** (jamais dans Git ni dans le bundle).
3. Si bon : jeton `v1.<contenu>.<signature>` (HMAC-SHA256), contenu minimal : version, date d'émission, date d'expiration. Posé dans un cookie. Aucun secret dans le jeton.
4. À chaque ouverture, l'appli appelle `GET /api/auth/session`. Si le jeton a plus d'un jour, un jeton neuf de 30 jours remplace l'ancien. Tant qu'on ouvre l'appli au moins une fois par mois, on ne retape plus le code.
5. **Toute fonction qui lit ou écrit des données vérifie la session côté serveur** (`requestHasSession`). Cacher l'écran ne protège rien.
6. `POST /api/auth/logout` efface le cookie.

## Garde-fous présents dans la source (lus dans le code)

| Garde-fou | Réalisation | Où |
|---|---|---|
| Cookie `HttpOnly` | le JavaScript de la page ne lit jamais le jeton | `buildSessionCookie` |
| Cookie `Secure` | posé sauf en `http://localhost`, pour que le dev local marche | `buildSessionCookie` |
| Cookie `SameSite=Strict` | bloque l'envoi depuis un autre site | `buildSessionCookie` |
| Secret de signature en variable Netlify | `OPTICAL_SESSION_SECRET` (à renommer, voir plus bas) | `signSession` |
| Code d'accès en variable Netlify | `OPTICAL_ACCESS_CODE` | `auth-login` |
| Comparaison en temps constant | hachage SHA-256 des deux côtés puis `timingSafeEqual` | `compareSecret` |
| Signature vérifiée avant lecture du contenu | contenu non authentifié jamais lu | `verifySession` |
| Jamais d'exception sur jeton bricolé | renvoie `{ valid:false, reason }` | `verifySession` |
| Limite d'essais | 5 échecs par origine, blocage 15 min, compteur par origine (pas global) | `ratelimit.mjs` |
| IP non stockée | condensé tronqué, salé par le secret | `empreinteClient` |
| Contrôle d'origine sur les POST | `Origin` doit égaler l'hôte servi | `origineAcceptable` |
| Aucune fuite dans les journaux | ni code, ni jeton, ni secret loggés | `auth-login` |
| Saisie vide non comptée comme tentative | 400 sans incrément | `auth-login` |
| Corps limité | 4 Ko au login | `lireJson` |
| Réponses d'API jamais en cache | `Cache-Control: no-store` | `http.mjs` |
| Pas de CORS ouvert | API en même origine seulement | `http.mjs` |
| Échec fermé | si code ou secret manquant : 503, pas d'accès | `auth-login` |

## Ce que la brique ne fait pas (limites déclarées dans la source)

- **Pas de révocation d'un jeton volé.** Le logout efface seulement le cookie. Le jeton reste valide jusqu'à son expiration. Seule issue : changer le secret de signature, ce qui déconnecte **tout le monde**.
- **Session glissante : un jeton volé reste utilisable tant qu'il sert.** Le renouvellement prolonge un jeton volé aussi bien qu'un jeton légitime.
- **Limite d'essais non atomique.** Netlify Blobs n'a pas d'incrément atomique : des essais envoyés en rafale peuvent dépasser 5 avant le blocage (de l'ordre du parallélisme obtenu, pas des milliers). La vraie protection est la **longueur du code**.
- **Le compteur est une protection, pas une dépendance.** Si le stockage du compteur tombe, l'accès reste ouvert plutôt que fermé. Choix volontaire, à garder en tête.
- **Le champ `v` du jeton (`TOKEN_VERSION = 1`) est une version de format, pas de révocation.** Il ne permet pas d'invalider les sessions existantes.
- Pas d'authentification multi-facteur, pas d'identité individuelle, pas de journal de qui s'est connecté.

## Écart avec la demande « version de session pour révoquer »

Le point demandé n'existe pas dans la source. Proposition d'amélioration (à implémenter dans la brique, pas dans Faim Maison sans accord) :

- Ajouter une variable `SESSION_EPOCH` (un entier, par défaut 1). Le jeton porte `ep: <epoch>`. `verifySession` refuse un jeton dont `ep` ≠ valeur courante.
- Pour déconnecter tout le monde (appareil perdu, doute) : incrémenter `SESSION_EPOCH` dans Netlify et redéployer. Plus besoin de changer le secret de signature.
- Gain : révocation explicite et lisible. Limite : toujours « tout le monde ou personne ». Pour révoquer un seul appareil, il faudrait un identifiant par session stocké côté serveur : c'est le modèle refresh token avec base, écarté pour l'instant.

## Réglages recommandés (par défaut de la brique)

| Réglage | Valeur de départ | Pourquoi |
|---|---|---|
| Durée de session | 30 jours | confort d'usage, comme Faim Maison |
| Renouvellement | si jeton ≥ 1 jour | un `Set-Cookie` par jour au plus |
| Essais avant blocage | 5 | |
| Durée de blocage | 15 min | |
| Longueur du code | **≥ 12 caractères, mélange** (le vrai rempart) | limite non atomique |
| Secret de signature | ≥ 32 octets aléatoires | `generate:session-secret` existe dans Faim Maison |
| Durée pour site plus sensible | 7 jours, sans renouvellement | à décider par projet |

## Variables d'environnement

| Variable | Rôle | Remarque |
|---|---|---|
| `…_ACCESS_CODE` | code partagé | hérité `OPTICAL_ACCESS_CODE` : **à renommer** dans la brique générique (`SITE_ACCESS_CODE`) |
| `…_SESSION_SECRET` | clé de signature | idem, `SITE_SESSION_SECRET` |
| `SESSION_EPOCH` | révocation globale | à ajouter |
| Nom du cookie | `optical_session` en dur | à paramétrer |

Les noms `OPTICAL_*` viennent d'un autre projet (Optical Center) : copier-coller non renommé. À corriger dans la brique, sans toucher aux projets existants.

## Tests à exiger avec la brique

À reprendre ou écrire (vérifier d'abord ce que Faim Maison a déjà) : signature falsifiée refusée, jeton expiré refusé, version inconnue refusée, comparaison du code correcte et fausse, 5 échecs puis blocage, blocage par origine (une origine bloquée n'empêche pas l'autre), saisie vide non comptée, renouvellement seulement après 1 jour, cookie avec `HttpOnly`/`Secure`/`SameSite`, cookie sans `Secure` en localhost seulement, fonction de données sans cookie refusée (401), `Origin` étranger refusé, secret manquant = 503, jeton d'une ancienne `SESSION_EPOCH` refusé.

## Intégration Netlify

- Fonctions : `/api/auth/login`, `/api/auth/session`, `/api/auth/logout`, plus le garde `requestHasSession` dans chaque fonction de données.
- Les trois fonctions et leur garde dépendent de Netlify Blobs pour le compteur d'essais seulement.
- En-têtes de sécurité du site : voir la base Netlify proposée en partie 1 (rang 2).
- Aucune mise en production sans validation d'Axel.

## Contre-indications à rappeler dans la brique

- Ne jamais mettre de données de l'hôpital ou de données personnelles sensibles derrière un simple code partagé.
- Un code partagé ne permet pas de savoir qui a fait quoi.
- Quand le groupe grandit ou que les droits diffèrent : passer à des comptes.

## Prochaines étapes (aucune faite)

1. Extraire le code dans `briques/session-code-unique/` avec noms génériques et `SESSION_EPOCH`.
2. Écrire les tests listés ci-dessus et la commande locale unique.
3. Vérifier la brique sur un dépôt fictif, pas sur un projet réel.
4. Seulement ensuite : proposer à Faim Maison, Ludéa, MariageWM de l'adopter.
