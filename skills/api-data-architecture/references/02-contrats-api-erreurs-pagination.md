# 02 — Contrats d'API REST/JSON, erreurs RFC 9457 et pagination

## 1. Contrats clairs (OpenAPI 3.1) [N3]

### Ressources et verbes

- URL = noms de ressources du glossaire métier, en minuscules, au pluriel, avec des tirets : `GET /api/v1/workspaces`, `POST /api/v1/orders`, `GET /api/v1/orders/{id}`, `PATCH /api/v1/orders/{id}`.
- L'action passe par la méthode HTTP, pas par un verbe dans le chemin :
  - `GET` : lecture, sans effet de bord.
  - `POST` : création, ou opération qui n'est pas idempotente.
  - `PUT` : remplacement complet. `PATCH` : modification partielle. `DELETE` : suppression.
- **Ponts IPC (Tauri / Electron)** : commandes nommées `domaine:action` (`orders:create`, `workspaces:getById`), avec les mêmes schémas validés qu'une API HTTP.

### Validation à l'entrée

Avant tout code métier :

- valider avec un schéma typé (Zod, Pydantic, Serde…) ;
- rejeter les propriétés absentes du contrat ; une API publique qui choisit de les ignorer doit l'écrire dans son contrat ;
- vérifier types, bornes, longueurs et formats (UUID, date RFC 3339, e-mail).

## 2. Codes HTTP et erreurs RFC 9457 [N3]

| Code | Nom | Usage |
| --- | --- | --- |
| 200 | OK | Lecture ou mise à jour réussie |
| 201 | Created | Ressource créée, avec l'en-tête `Location` (ex. `/api/v1/orders/ord_12345`) |
| 204 | No Content | Succès sans corps (suppression) |
| 400 | Bad Request | Corps illisible (JSON mal formé, encodage) |
| 401 | Unauthorized | Authentification absente, expirée ou invalide |
| 403 | Forbidden | Identité connue mais droits insuffisants |
| 404 | Not Found | Ressource absente, ou masquée pour ne pas révéler son existence |
| 409 | Conflict | Unicité, dépendance ou conflit de version |
| 415 | Unsupported Media Type | `Content-Type` non pris en charge |
| 422 | Unprocessable Content | JSON lisible mais types ou règles métier non respectés |
| 429 | Too Many Requests | Quota dépassé, avec `Retry-After` |

### Format d'erreur

Toute réponse 4xx ou 5xx utilise `application/problem+json`. Pas de texte brut, de page HTML ni de trace de pile. Exemple fictif :

```
{
  "type": "https://api.example.com/errors/validation-error",
  "title": "Données de saisie invalides",
  "status": 422,
  "detail": "Le montant doit être supérieur à 0,00 €.",
  "instance": "/api/v1/orders",
  "errors": [
    { "field": "amount", "code": "MIN_VALUE", "message": "Le montant minimum est 0,01 €." }
  ]
}
```

La [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html) n'impose aucun de ces membres (sans `type`, il vaut `about:blank`). Ce référentiel demande les cinq suivants [N4] :

- `type` : URI qui identifie le type d'erreur ;
- `title` : résumé court de la catégorie ;
- `status` : le code HTTP de la réponse ;
- `detail` : explication de cette occurrence ;
- `instance` : URI de l'occurrence.

`errors` est une extension facultative pour les erreurs champ par champ. Aucune extension ne doit révéler de requête SQL ni de détail d'infrastructure.

**BOLA / IDOR** (OWASP API1:2023) : vérifier le droit de l'utilisateur sur l'objet demandé avant de répondre.

## 3. Pagination, tri et filtres [N4]

### Listes toujours bornées

Une liste qui peut grandir n'est jamais renvoyée en entier. Valeurs par défaut à adapter au projet :

- `limit=25` si la requête n'en donne pas ;
- plafond `100` : au-delà, ramener à 100 ;
- `page` et `limit` entiers supérieurs ou égaux à 1, sinon 422.

### Pagination par curseur (à préférer)

Pour les flux continus et les grandes tables. Le curseur est un jeton opaque qui contient les clés de tri du dernier élément (ex. `created_at` + `id`). Avec un index adapté, le coût d'une page ne grandit presque pas avec la profondeur, alors qu'avec `OFFSET` la base calcule les lignes sautées ([PostgreSQL](https://www.postgresql.org/docs/current/queries-limit.html)).

```
{
  "data": [ { "id": "ord_01H12345678", "total_amount_cents": 15000 } ],
  "pagination": { "next_cursor": "<jeton opaque>", "has_more": true, "limit": 25 }
}
```

### Pagination par numéro de page

Quand l'interface affiche des numéros de page (administration, petits volumes) :

```
{
  "data": [ { "id": "ord_01H12345678", "total_amount_cents": 15000 } ],
  "pagination": { "current_page": 1, "per_page": 25, "total_pages": 4, "total_items": 98 }
}
```

### Tri par liste blanche

Le paramètre `sort` peut ouvrir une injection SQL dans `ORDER BY`. N'accepter que des champs déclarés dans une liste fixe (ex. `sort=created_at:desc,status:asc`) ; tout autre champ renvoie 422.

## 4. Idempotence et concurrence [N4]

### `Idempotency-Key`

Pour les `POST` à ne pas exécuter deux fois (paiement, commande, facturation), le client envoie une clé unique. Ce référentiel demande un UUIDv4.

```
POST /api/v1/orders HTTP/1.1
Host: api.example.com
Idempotency-Key: 9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d
Content-Type: application/json

{ "workspace_id": "wsp_01H9988", "amount_cents": 9990 }
```

Côté serveur :

- clé inconnue : la réserver (état « en cours »), exécuter, enregistrer la réponse (statut, corps, en-têtes) avec une durée de vie (ex. 24 heures) ;
- clé terminée : renvoyer la réponse enregistrée sans rien réexécuter ;
- clé « en cours » : refuser la requête simultanée (409 Conflict).

Où stocker la clé : en local, une transaction SQLite ou un verrou en mémoire suffit. Sur un serveur, une table `idempotency_keys` avec expiration, ou un cache partagé comme Redis s'il est déjà là (voir aussi fiche `04`).

### Concurrence optimiste (ETag ou version)

Elle évite qu'un utilisateur écrase sans le savoir la modification d'un autre.

```
PATCH /api/v1/orders/ord_12345 HTTP/1.1
Host: api.example.com
If-Match: "v3-7f8a9b"
Content-Type: application/json

{ "status": "APPROVED" }
```

- La ressource renvoie sa version (`ETag`, ou champ `version`), changée à chaque écriture.
- Le client la renvoie dans `If-Match` à la mise à jour.
- Si elle correspond : appliquer, changer la version, renvoyer 200 et le nouvel `ETag`. Sinon : 412 Precondition Failed (ou 409 Conflict pour un champ `version` dans le corps).

### CORS, CSRF, limitation de débit, versions

- **CORS** : liste explicite d'origines ; jamais `Access-Control-Allow-Origin: *` avec des identifiants.
- **CSRF** : dès que la session repose sur des cookies, `SameSite=Lax` ou `Strict` et jeton anti-CSRF.
- **Limitation de débit** par IP ou par compte sur une API exposée : 429 avec `Retry-After`.
- **Versions** : une rupture de contrat passe par un préfixe (`/api/v2/`) ; les clients en service continuent de fonctionner.

## 5. Grille de recette

| ID | Point | Essai | Attendu |
| --- | --- | --- | --- |
| QA-01 | Validation d'entrée | Champs inconnus et mauvais types | 422, sans appel au code métier |
| QA-02 | RFC 9457 | Une erreur métier et une erreur d'authentification | `application/problem+json` avec les cinq membres |
| QA-03 | Pas de fuite | Requête corrompue provoquant une panne | Ni trace de pile, ni SQL, ni détail interne |
| QA-04 | Pagination bornée | Sans `limit`, puis `limit=500` | 25 éléments, puis 100 au maximum |
| QA-05 | Tri | `sort=password_hash:asc` ou injection | 422 |
| QA-06 | Requêtes rejouées | Deux `POST` avec la même clé | Même statut, même corps, une seule création |
| QA-07 | Concurrence | `If-Match` périmé | 412 ou 409 |
