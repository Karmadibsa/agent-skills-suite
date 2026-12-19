# Accès par code unique + session glissante

Id : `session-code-unique` · Stack : Node 20+ / Netlify Functions v2 (Request → Response) · Statut : prototype
Dérivée de la fiche `docs/atelier-open-claude/briques/session-code-unique.md` (modèle Faim Maison), réécrite avec des noms génériques.

## À quoi ça sert
Protéger un petit site pour 1 à quelques personnes partageant un code, sans compte ni base d'utilisateurs.

## Principe
Login `POST` avec le code ; comparaison en temps constant avec `SITE_ACCESS_CODE` ; cookie `v1.<contenu>.<signature HMAC>` (HttpOnly, SameSite=Strict, Secure hors localhost) ; renouvellement si le jeton a ≥ 1 jour ; **toute fonction de données appelle `guard(request)`** (cacher l'écran ne protège rien).

## Utilisation
Copier `src/`. Variables Netlify : `SITE_ACCESS_CODE` (≥ 12 caractères), `SITE_SESSION_SECRET` (≥ 32 octets aléatoires), `SESSION_EPOCH` (défaut 1), `SESSION_COOKIE_NAME`, `SESSION_TTL_DAYS` (30). Pour déconnecter tout le monde : incrémenter `SESSION_EPOCH` et redéployer. Le stockage du compteur d'essais (`createLimiter(store)`) est en mémoire par défaut ; en production brancher Netlify Blobs.

## Limites déclarées
Révocation « tout le monde ou personne » ; un jeton volé reste utilisable tant qu'il sert ; compteur non atomique (la longueur du code est le vrai rempart) ; si le compteur tombe, l'accès reste ouvert ; pas d'identité individuelle ni de journal.

## Contre-indications
Jamais de données de l'hôpital ou sensibles derrière un code partagé. Plusieurs personnes à distinguer ou des droits différents : passer à des comptes ou à `refresh-token`.

## Tests
`node --test briques/session-code-unique/tests/*.test.mjs` (18 tests : signature, expiration, version, epoch, blocage par origine, renouvellement, cookie, 401/403/503).
