# 02 — Règles Métier, Modèle de Données Conceptuel & Cas Limites (Edge Cases)

Statut : Référentiel Cahier des Charges & Documentation Dev V1.0 · Skill : product-spec-docs

Gabarit à copier : `assets/gabarits/exigence.md` (exigence, règle, droits). Les règles, entités et valeurs de cette fiche sont des **exemples fictifs** : ne jamais les recopier dans un projet ni les tester comme les siennes.

## 1. Règles métier et exigences de qualité

### 1.1. Écrire une règle

Une règle de calcul, d'éligibilité, d'arrondi, de priorité ou de transition a un identifiant, une formule sans ambiguïté, un exemple chiffré et un **contre-exemple** qui nomme l'erreur plausible. Préciser les bornes : égalité, zéro, arrondi (ligne par ligne ou sur le total, `HALF_UP` ou autre), plafond, fuseau.

**Exemple fictif, calcul : remise plafonnée.** La remise s'applique au montant HT, s'arrondit au centime (`HALF_UP`), puis se limite au plafond.

- Montant 142,55 €, remise 15 %, plafond 20,00 €. Calcul : 21,3825 → 21,38 €, ramené à 20,00 €. Total : **122,55 €**.
- Contre-exemple : 121,17 €, le plafond est oublié.

**Exemple fictif, éligibilité : réservation sans chevauchement.** Deux créneaux [A, B[ et [C, D[ se chevauchent si A < D et C < B.

- Réservé de 14 h à 16 h. Demande de 16 h à 17 h : acceptée. Demande de 15 h 30 à 16 h 30 : refusée.
- Contre-exemple : refuser 16 h à 17 h, la borne de fin est comptée deux fois.

Chaque exemple devient un test, et le contre-exemple un test qui doit échouer si l'erreur revient.

### 1.2. Exigences de qualité

Choisir les qualités qui comptent pour ce projet, puis un seuil et un **protocole** : appareil, réseau, volume, nombre de mesures. Un seuil sans protocole ne se vérifie pas. Partir du profil : un outil gratuit tenu par une personne n'a ni la disponibilité ni la surveillance d'une banque. Ne jamais recopier un seuil d'entreprise par défaut.

| Qualité | Question à trancher | Exemple (fictif, à adapter) | Vérification |
| --- | --- | --- | --- |
| Performance | Quelle action doit paraître immédiate, sur quel appareil ? | Pages clés au 75e centile : LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1 | Terrain si disponible, sinon laboratoire, en le disant (`qa-perf-observability`) |
| Fiabilité | Que se passe-t-il en cas de panne, combien de données peut-on perdre ? | Saisie gardée hors ligne, sauvegarde quotidienne restaurée une fois | Coupure provoquée, essai de restauration |
| Sécurité et droits | Qui peut voir, modifier, supprimer ? | Un voisin ne lit que ses prêts | Test avec un autre compte (`clean-code-security`) |
| Vie privée | Quelle donnée, pourquoi, combien de temps ? | Aucune donnée personnelle dans les journaux | Relecture du registre (`legal-compliance`) |
| Accessibilité | Quel niveau, quels parcours ? | WCAG 2.2 AA sur emprunter et rendre | Contrôle automatique, puis clavier et lecteur d'écran |
| Compatibilité | Quels appareils sont vraiment utilisés ? | Deux dernières versions des navigateurs courants, 320 px | Essai sur les cibles |

Un bon score automatique ne prouve pas une conformité. Repère de vocabulaire : ISO/IEC 25010:2023, qui remplace l'édition 2011 ; texte non consulté.

## 2. Modèle de Données Conceptuel (MCD)

> Les entités Utilisateur, Commande et Produit ci-dessous sont un exemple fictif. À reprendre : la méthode (identifiant stable, contraintes, relations, effet d'une suppression, transitions permises et interdites).

Le Modèle de Données Conceptuel définit la structure et le sens des entités métier indépendamment de l'implémentation physique en base de données. Séparer l'identifiant technique, qui ne change pas (`id`), des noms affichés, qui peuvent changer (`label`, `display_name`).

Si le projet utilise des UUID, la référence est la RFC 9562, qui remplace la RFC 4122 : UUIDv4 aléatoire, ou UUIDv7 ordonné dans le temps, plus favorable aux index.

```mermaid
erDiagram
    Utilisateur ||--o{ Commande : "passe" 
    Utilisateur ||--o{ Session : "ouvre"
    Commande ||--|{ LigneCommande : "contient"
    LigneCommande }|--|| Produit : "référence"
```

### 2.1. Entité : Utilisateur (User)

Description : Représente un compte utilisateur inscrit au sein du système, qu'il soit client, administrateur ou gestionnaire.

| Attribut | Type | Obligatoire | Valeur par défaut | Contraintes de validation |
| --- | --- | --- | --- | --- |
| id | UUIDv4 | Oui | Auto-généré | Immuable, Clef primaire |
| email | String | Oui | Aucun | Unique, format RFC 5322, minuscules |
| display_name | String | Oui | Aucun | Min 2 car., Max 100 car., Trimmé |
| role | Enum | Oui | CUSTOMER | Valeurs : CUSTOMER, MANAGER, ADMIN |
| status | Enum | Oui | PENDING_VERIFICATION | Valeurs : PENDING_VERIFICATION, ACTIVE, SUSPENDED, ARCHIVED |
| created_at | Timestamp | Oui | NOW() UTC | Immuable |
| deleted_at | Timestamp | Non | NULL | Rempli uniquement lors du Soft-Delete |

- Relations :

- 1-à-N vers Commande : Un utilisateur peut passer plusieurs commandes. Suppression de l'utilisateur -> Interdiction si commandes actives, Soft-Delete du compte sinon.

- 1-à-N vers Session : Un utilisateur peut avoir plusieurs sessions ouvertes. Suppression de l'utilisateur -> Cascade (suppression des sessions).

- Automate d'états (Utilisateur.status) :

- PENDING_VERIFICATION → ACTIVE (Validation email réussie)

- ACTIVE → SUSPENDED (Verrouillage de sécurité ou impayé)

- SUSPENDED → ACTIVE (Résolution de l'incident)

- ACTIVE / SUSPENDED → ARCHIVED (Demande de suppression ; l'archivage ne suffit pas au droit à l'effacement : effacer ou anonymiser ensuite, sous réserve des conservations légales, voir `legal-compliance`)

- Transitions interdites : ARCHIVED → tout autre statut (état final irréversible).

```
   [PENDING_VERIFICATION] ---> (Email validé) ---> [ACTIVE] <---> [SUSPENDED]
                                                     |
                                            (Demande RGPD)
                                                     v
                                                [ARCHIVED] (Final)
```

### 2.2. Entité : Commande (Order)

Description : Représente une transaction d'achat initiée par un utilisateur.

| Attribut | Type | Obligatoire | Valeur par défaut | Contraintes de validation |
| --- | --- | --- | --- | --- |
| id | UUIDv4 | Oui | Auto-généré | Immuable, Clef primaire |
| user_id | UUIDv4 | Oui | Aucun | Clef étrangère vers Utilisateur.id |
| reference_code | String | Oui | Auto-généré | Format CMD-YYYYMM-XXXXX, unique |
| total_ht | Decimal(12,2) | Oui | 0.00 | >= 0.00 |
| total_tva | Decimal(12,2) | Oui | 0.00 | >= 0.00 |
| total_ttc | Decimal(12,2) | Oui | 0.00 | = total_ht + total_tva |
| status | Enum | Oui | DRAFT | Valeurs : DRAFT, VALIDATED, PAID, SHIPPED, CANCELLED |
| created_at | Timestamp | Oui | NOW() UTC | Immuable |

- Relations :

- N-à-1 vers Utilisateur : Chaque commande appartient à un seul utilisateur.

- 1-à-N vers LigneCommande : Une commande contient une ou plusieurs lignes. Suppression de la commande -> Cascade sur les lignes.

- Automate d'états (Commande.status) :

- DRAFT → VALIDATED (Validation du panier par le client)

- VALIDATED → PAID (Confirmation du paiement webhook)

- VALIDATED → CANCELLED (Échec de paiement ou annulation manuelle)

- PAID → SHIPPED (Expédition du colis)

- PAID → CANCELLED (Remboursement client avant expédition)

- Transitions interdites : SHIPPED → CANCELLED (Nécessite une procédure de retour distincte).

```
   [DRAFT] ---> [VALIDATED] ---> [PAID] ---> [SHIPPED]
                     |             |
                     +------>------+---> [CANCELLED]
```

### 2.3. Entité : Produit (Product)

Description : Article disponible dans le catalogue d'achat.

| Attribut | Type | Obligatoire | Valeur par défaut | Contraintes de validation |
| --- | --- | --- | --- | --- |
| id | UUIDv4 | Oui | Auto-généré | Immuable, Clef primaire |
| sku | String | Oui | Aucun | Format SKU-XXXX-XXXX, unique, immuable |
| name | String | Oui | Aucun | Min 1 car., Max 255 car. |
| unit_price_ht | Decimal(10,2) | Oui | Aucun | > 0.00 |
| tva_rate | Decimal(4,2) | Oui | 20.00 | Taux en % (ex. 5.50, 20.00) |
| stock_quantity | Integer | Oui | 0 | >= 0 |
| is_active | Boolean | Oui | true | Visibilité catalogue |

- Relations :

- 1-à-N vers LigneCommande : Un produit peut apparaître dans plusieurs lignes de commande. Suppression du produit -> Interdiction d'une suppression physique si présent dans au moins une commande (RESTRICT) ; passage de is_active à false (désactivation).

## 3. Matrice des Cas Limites (Edge Cases)

Parcourir les 8 catégories et traiter celles qui sont plausibles pour la fonction. Noter « sans objet » et la raison pour les autres. Les réponses techniques du tableau sont des exemples.

| Catégorie | Situation Limite (Edge Case) | Comportement Attendu & Mécanisme Technique / Code HTTP |
| --- | --- | --- |
| 1. Zero Data | Chargement d'un tableau d'onglets ou de listes sans aucun enregistrement en base. | Ne jamais afficher de page blanche ou d'erreur technique 500 (API renvoie HTTP 200 OK avec tableau vide []). Afficher un composant visuel dédié (Empty State) incluant une illustration claire, un texte explicatif ("Aucune commande enregistrée pour le moment") et un bouton d'action primaire ("Créer une commande"). |
| 2. Stress Data | A. Libellé de produit contenant 250 caractères sans espace.B. Panier comportant 10 000 lignes de commande.C. Saisie d'un montant égal à 0,00 € ou négatif. | A. Application de règles CSS strictes (text-overflow: ellipsis, overflow-hidden, break-words) empêchant le cassage du layout UI.B. Pagination obligatoire côté serveur (limit = 50 par appel API) et scroll virtuel (virtual scrolling) sur la vue UI.C. Validation DTO front/back (@Min(0.01)) et rejet immédiat via HTTP 422 Unprocessable Entity avec payload d'erreur détaillé. |
| 3. Données Partielles / Corrompues | A. Import d'un CSV d'utilisateurs avec encodage ISO-8859-1 au lieu de UTF-8.B. Champ optionnel telephone rempli avec des espaces vides uniquement ("   "). | A. Auto-détection du jeu de caractères et conversion UTF-8 en pipeline de traitement, ou rejet propre avec le code HTTP 400 Bad Request ("Le fichier doit être encodé en UTF-8").B. Nettoyage systématique (Sanitize / Trim) au niveau des DTO en entrée d'API pour convertir les chaînes vides ou composées d'espaces en la valeur NULL avant écriture SQL. |
| 4. Conflits & Doublons | A. Deux utilisateurs créent exactement au même instant un compte avec le même email.B. Double-clic frénétique de l'utilisateur sur le bouton "Valider le paiement". | A. Index d'unicité strict BDD (UNIQUE INDEX (email)). Le second appel est bloqué en BDD et renvoie une réponse HTTP 409 Conflict.B. Front-end : Désactivation immédiate du bouton (disabled) dès le 1er clic. Back-end : clé d'idempotence (en-tête `Idempotency-Key`) et contrainte d'unicité, pour qu'un second envoi ne crée rien. |
| 5. Suppression & Dépendances | Demande de suppression d'un utilisateur ayant 15 commandes associées dans l'historique comptable. | Interdiction de suppression physique SQL (rejet HTTP 400 Bad Request si tentative d'effacement direct). Exécution obligatoire du workflow de Soft-Delete & Anonymisation RGPD (deleted_at = NOW(), emails et noms masqués, conservation du user_id). Les pièces que la loi impose de garder, comme les factures, ne sont pas anonymisées (`legal-compliance`). |
| 6. Interruption & Reprise | Perte de connexion réseau (micro-coupure Wi-Fi) ou fermeture accidentelle du navigateur pendant la saisie d'un formulaire de 20 champs. | A. Mise en file d'attente locale (IndexedDB / localStorage) et sauvegarde automatique (Auto-save draft) toutes les 3 secondes.B. Mécanisme de reconnexion avec rejeu des requêtes en attente et bannière de restauration de brouillon UI. |
| 7. Dates, Fuseaux & Arrondis | A. Validation d'une souscription le 29 février d'une année bissextile (ex. 2024) pour une durée de 1 an.B. Opération bancaire effectuée entre deux fuseaux horaires différents (Paris et Tokyo, UTC+9). | A. Normalisation des calculs d'échéance ramenée au dernier jour valide du mois cible (28/02/2025).B. Instants passés échangés et stockés en UTC ISO 8601 ; un rendez-vous futur garde aussi son fuseau (YYYY-MM-DDTHH:mm:ss.sssZ). Arrondis monétaires exécutés via HALF_UP à 2 décimales (BigDecimal). |
| 8. Permissions & Confidentialité | A. Un utilisateur modifie l'URL pour accéder à la commande d'un autre client (/orders/550e8400-e29b-41d4-a716-446655440000).B. Journalisation des logs système lors d'un échec d'authentification. | A. Contrôle d'accès basé sur la propriété de ressource (Resource-Based Authorization). Renvoi immédiat de HTTP 403 Forbidden (ou HTTP 404 Not Found pour éviter le balayage d'IDs).B. Obfuscation / PII Redaction dans les logs système (zéro mot de passe ou token en clair, renvoi de HTTP 401 Unauthorized). |

## 4. Contrôle

La seule liste de contrôle est la porte 1 (points C, D et E) dans `01-cadrage-cahier-des-charges.md` de `start-here`. Si `start-here` n'est pas installé, vérifier la ligne « Prêt quand » de chaque gabarit de `assets/gabarits/` et le dire.
