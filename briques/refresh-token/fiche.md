# Jeton d'accès court + jeton de rafraîchissement

Id : `refresh-token` · Stack : Node 20+ · Statut : prototype

## À quoi ça sert
Sessions avec comptes : l'accès (15 min) est vérifiable sans base ; le rafraîchissement (30 jours) est opaque, stocké haché, et révocable appareil par appareil (contrairement à `session-code-unique`).

## Principe
`login(sub)` → `{access, refresh, family}`. `refresh(token)` consomme le jeton et en émet un neuf (rotation). Réutiliser un jeton déjà consommé = vol présumé : toute la famille est révoquée. `logout` révoque la famille. Le jeton brut n'est jamais stocké (SHA-256).

## Utilisation
Copier `src/refresh.mjs`. Fournir un `store` (`get`, `set`, `revokeFamily`) : `memoryStore` pour les tests, une table (Supabase, Blobs) en production. Secret ≥ 32 caractères en variable d'environnement. Poser le jeton de rafraîchissement en cookie HttpOnly, SameSite=Strict, limité au chemin de rafraîchissement.

## Limites déclarées
Le jeton d'accès n'est pas révocable avant son expiration (15 min). Deux onglets rafraîchissant en même temps déclenchent la détection de réutilisation : prévoir une file côté client. Pas de limite d'essais ici (voir `session-code-unique`).

## Contre-indications
Un site à code partagé sans comptes n'en a pas besoin.

## Tests
`node --test briques/refresh-token/tests/*.test.mjs` (8 tests : rotation, réutilisation, expiration, révocation, jeton brut non stocké).
