# 03 — Données personnelles : protection, chiffrement, sauvegardes et export

À charger quand l'application stocke des données sur des personnes. Cette fiche ne remplace pas un avis juridique (`legal-compliance`).

## 1. Minimiser et isoler (RGPD art. 5 et 25) [N1]

### Collecter le minimum (art. 5.1.c)

Chaque champ personnel doit servir une fonctionnalité réelle.

- Données courantes (nom, e-mail, téléphone, adresse IP) : avec une justification.
- **Catégories particulières** (art. 9) : origine raciale ou ethnique, opinions politiques, convictions religieuses ou philosophiques, appartenance syndicale, données génétiques, biométriques d'identification, santé, vie ou orientation sexuelle. Traitement interdit sauf exception prévue ; protection renforcée et, souvent, analyse d'impact (AIPD) ([texte, CNIL](https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre2)).
- Les **données bancaires** ne sont pas dans l'art. 9, mais sont très sensibles : de préférence, les confier au prestataire de paiement et ne pas les stocker.
- Pas de colonne fourre-tout « au cas où » (ex. JSON libre) où des données personnelles finiront par entrer.

### Séparer identité et activité (pseudonymisation, art. 4.5)

Pour limiter les dégâts d'une fuite, isoler l'identité des données d'activité quand l'enjeu le justifie :

- `users_pii` : identité (e-mail, nom, téléphone, chiffrés si sensibles), accès réservé à l'authentification et à la gestion du compte ;
- `activity_records` : actions et données métier, liées par un identifiant technique non séquentiel ; le contenu libre est nettoyé de toute donnée personnelle.

### Durées de conservation (art. 5.1.e)

Fixer une durée par catégorie et automatiser la purge ou l'anonymisation. Le RGPD ne donne pas de durée unique : elle dépend de la finalité. **Exemples de départ, à adapter et à justifier** [N5] :

| Catégorie | Durée d'exemple | À l'échéance |
| --- | --- | --- |
| Journaux techniques | quelques semaines | Suppression ; pour la journalisation de sécurité, voir `qa-perf-observability` fiche `03` |
| Sessions | expiration + 14 jours | Suppression |
| Comptes inactifs | 24 mois, avertissement avant | Suppression ou anonymisation |
| Factures et pièces comptables | 10 ans (obligation légale en France) | Archivage à accès restreint |

## 2. Chiffrement et secrets (art. 32) [N1 / N4]

### En transit

TLS 1.2 ou 1.3 sur tout échange réseau (client, services, base). HTTPS, redirection et HSTS : voir `clean-code-security` fiche `02`, qui explique pourquoi les avancer par étapes.

### Mots de passe

Jamais en clair ni chiffrés de façon réversible.

- **Argon2id** : au minimum 19 Mio de mémoire, 2 itérations, parallélisme 1 ([OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)). Plus fort si le matériel le permet (ex. 64 Mio, 3 itérations, parallélisme 4).
- **bcrypt** (système existant) : facteur de coût de 10 au minimum selon OWASP ; ce référentiel demande 12 [N5]. Attention à sa limite de 72 octets.
- Pas de SHA-256, SHA-512 ou MD5 seuls, même salés.

Si un fournisseur d'identité gère les comptes, ne pas stocker de mots de passe.

### Données sensibles au repos

- AES-256-GCM, qui protège confidentialité et intégrité. Ne jamais réutiliser un même nonce avec la même clé (NIST SP 800-38D) : en tirer un aléatoire de 96 bits à chaque chiffrement.
- Base SQLite locale sensible : SQLCipher.

### Clés et secrets

Les clés ne vivent ni à côté des données chiffrées ni dans le code.

- Application cliente : coffre du système (DPAPI / Credential Manager sous Windows, Keychain sous macOS et iOS, Secret Service sous Linux, Keystore sous Android).
- Serveur : variables d'environnement protégées ou gestionnaire de secrets de l'hébergeur ; service dédié (Vault, KMS) si le budget et l'enjeu le justifient.
- Navigateur : ni clé maîtresse, ni secret d'administration, ni jeton longue durée dans `localStorage`, `sessionStorage` ou une variable globale.
- Prévoir la rotation des clés et une copie protégée hors site : sans la clé, les sauvegardes chiffrées sont perdues.

## 3. Droit à l'effacement (art. 17) [N1]

L'effacement n'est pas absolu : il ne s'applique pas aux données qu'une obligation légale impose de garder (art. 17.3.b, [texte](https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre3)). Une facture doit par exemple garder l'identité et l'adresse du client exigées par la loi pendant sa durée légale ([mentions obligatoires](https://entreprendre.service-public.fr/vosdroits/F31808)) : on ne les écrase pas avant.

À la suppression d'un compte :

1. **Effacer** les données d'identification, sessions et jetons qui n'ont plus de raison d'être.
2. **Garder à accès restreint** les pièces obligatoires avec leurs mentions requises, jusqu'à la fin du délai, puis les purger.
3. **Anonymiser ou effacer** ce qui, dans ces tables, n'est pas exigé (notes libres, métadonnées).
4. **Tracer** l'effacement sans donnée personnelle.

Un identifiant interne conservé reste de la pseudonymisation, pas une anonymisation : les données restent personnelles.

Exemple fictif (PostgreSQL), à adapter au schéma :

```
BEGIN;
-- commandes non facturées : rien n'oblige à garder l'identité
UPDATE orders
SET customer_email = NULL, customer_name = NULL, shipping_address = NULL, metadata = '{}'::jsonb
WHERE user_id = 'target-user-uuid' AND invoiced_at IS NULL;

DELETE FROM user_sessions WHERE user_id = 'target-user-uuid';
DELETE FROM user_oauth_tokens WHERE user_id = 'target-user-uuid';
-- les factures portent leur propre copie des mentions obligatoires
DELETE FROM users_pii WHERE id = 'target-user-uuid';

INSERT INTO gdpr_deletion_logs (erasure_receipt_id, erased_at)
VALUES (gen_random_uuid(), CURRENT_TIMESTAMP);
COMMIT;
```

## 4. Sauvegardes, restauration et portabilité [N1 / N4]

### Sauvegardes (art. 32.1.c : pouvoir rétablir la disponibilité des données)

- Repère 3-2-1 : trois copies, deux supports, une hors site et chiffrée. Adapter à l'enjeu.
- Chiffrer les exports avant de les envoyer ailleurs (AES-256, GPG).
- Application locale : garder les dernières copies (ex. 5) et proposer un export manuel en un clic.
- Une sauvegarde jamais restaurée n'est pas prouvée. Essayer la restauration dans un environnement séparé, à une fréquence fixée (mensuelle pour un service en production).

### Synchronisation locale et multi-appareils

Si l'application synchronise : file d'événements sortants (outbox) et règle de conflit écrite (horodatage logique ou version ; CRDT seulement pour de l'édition collaborative en temps réel). Voir fiche `05`.

### Portabilité (art. 20)

Le droit porte sur les données **fournies par la personne**, traitées de façon automatisée sur la base de son consentement ou d'un contrat. Les rendre dans un format structuré, courant et lisible par machine. Proposer un export reste utile au-delà.

```
export.zip
├── export_metadata.json   (date, version du schéma)
├── profile.json
├── activity_history.json
└── tabular_data/*.csv
```

Endpoint possible : `GET /api/v1/user/me/export`, ou une tâche asynchrone (`POST …/export-job`) pour les gros volumes, avec contrôle d'identité.

## 5. Grille de recette

| # | Point | Critère | Statut |
| --- | --- | --- | --- |
| 1 | Minimisation | Aucune colonne personnelle sans justification | ☐ |
| 2 | Isolation | Activité et journaux n'utilisent que l'identifiant technique | ☐ |
| 3 | Mots de passe | Argon2id ou bcrypt selon la section 2 | ☐ |
| 4 | Chiffrement et secrets | Données sensibles chiffrées ; aucun secret en clair ou dans `localStorage` | ☐ |
| 5 | Effacement | Suppression de compte conforme à la section 3 | ☐ |
| 6 | Journaux applicatifs | Ni jeton, ni mot de passe, ni e-mail ; IP masquée hors journal de sécurité | ☐ |
| 7 | Export et restauration | Export valide ; restauration réellement essayée | ☐ |
