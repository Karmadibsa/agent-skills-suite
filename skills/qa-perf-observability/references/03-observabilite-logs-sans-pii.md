# 03 — Observabilité, Logs Structurés Sans PII & Alertes Actionnables

## 1. Journalisation Structurée & Niveaux de Logs (OWASP Logging Cheat Sheet) [N3 / N4]

Pour un service en production, écrire des journaux structurés en JSON (recommandations OWASP, OpenTelemetry). Aucun collecteur payant n'est nécessaire : la sortie standard ou un fichier local avec rotation suffit pour démarrer, avec un nombre maîtrisé de noms d'événements. Un script ou un petit outil local peut garder des messages simples.

### 1.1 Champs de chaque entrée

- timestamp : Horodatage exact au format UTC ISO 8601 / RFC 3339 avec précision en millisecondes (ex. 2023-10-24T14:32:01.045Z).

- level : Niveau de sévérité strict (DEBUG, INFO, WARN, ERROR, FATAL).

- event : Identifiant court, hiérarchique et stable de l'événement (ex. auth.login.failed, import.csv.completed, db.query.timeout).

- correlation_id / request_id : Identifiant unique universel (UUIDv4) créé à l'entrée de la requête, puis propagé à toutes les couches.

- duration_ms : durée en millisecondes des opérations réseau, E/S ou critiques.

- service : composant émetteur, utile seulement avec plusieurs services.

### 1.2 Exemple (fictif)

```
{
  "timestamp": "2023-10-24T14:32:01.045Z",
  "level": "WARN",
  "event": "auth.login.failed",
  "correlation_id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "duration_ms": 142,
  "service": "api-gateway",
  "context": {
    "attempt_count": 3,
    "reason": "invalid_credentials"
  }
}
```

### 1.3 Matrice d'Usage Strict des Niveaux de Log

| Niveau | Cas d'usage autorisés | Comportement en Production |
| --- | --- | --- |
| DEBUG | Traces détaillées d'exécution, variables internes, flux de contrôle pas-à-pas lors des phases de développement. | Désactivé par défaut. Activation temporaire ciblée sur périmètre restreint. |
| INFO | Événements métier notables, cycles de vie de l'application (démarrage/arrêt serveur, migrations de BD réussies, génération d'exports). | Activé. Exploité pour les statistiques d'usage et le suivi nominal. |
| WARN | Anomalies récupérables, dégradations de service sans interruption (échec d'une tentative de connexion, seuil de quota proche, repli sur cache). | Activé. Fait l'objet d'une surveillance globale et de métriques d'analyse. |
| ERROR | Échecs d'opérations nécessitant une intervention ou une investigation (exceptions non gérées, rupture de connectivité BD, rejets d'API tierces). | Activé. Déclenche un enregistrement prioritaire et alimente les dashboards d'incidents. |
| FATAL | Incapacité critique du système à poursuivre son exécution (configuration vitale absente, port bloqué). | Activé. Alerte immédiate et arrêt du processus. |

## 2. Pas de données personnelles ni de secrets dans les journaux (RGPD art. 5 et 32) [N1]

### 2.1 Règle d'Étanchéité des Fichiers de Log

Un fichier de journal voyage : agrégé, archivé, copié, joint à un ticket (par exemple via « Bug ou idée ? »). Les journaux applicatifs ne contiennent donc ni secret ni donnée personnelle (minimisation, art. 5.1.c).

**Cas à part : la journalisation de sécurité** (qui a accédé à quoi, et quand) contient forcément un identifiant d'utilisateur. La tenir séparée, à accès restreint. La [CNIL recommande](https://www.cnil.fr/fr/la-cnil-publie-une-recommandation-relative-aux-mesures-de-journalisation) de la conserver entre six mois et un an, sauf obligation ou risque particulier. Les journaux techniques peuvent être gardés moins longtemps. Dans tous les cas : durée fixée et purge automatique.

#### Ne jamais écrire dans les journaux applicatifs :

- Secrets & Authentifiants : Mots de passe en clair ou hashés, jetons JWT (access & refresh tokens), clés d'API, cookies de session, en-têtes Authorization.

- Données Personnelles Directes (PII) : Noms, prénoms, adresses email, numéros de téléphone, adresses IP publiques, numéros de sécurité sociale, coordonnées bancaires (IBAN/PAN), données de santé ou géolocalisation précise.

### 2.2 Technique de Masquage Automatique (Redaction)

Contre les oublis, placer un filtre central avant l'écriture (intercepteur ou middleware).

#### Algorithme de filtrage et d'assainissement :

- Inspection récursive des clés du payload JSON.

- Détection par liste noire de clés régulières : password, passwd, secret, token, authorization, email, iban, creditcard, ssn.

- Remplacer la valeur détectée par `"[REDACTED]"`.

- Si un identifiant doit servir à relier des événements, le hacher avec une clé secrète (HMAC-SHA256). C'est une pseudonymisation : la donnée reste personnelle.

```
[Payload Bruts] ---> [ Logger Interceptor (Redaction Filter) ] ---> [ Payload Assaini / Fichier JSON ]
                           |
                           +-- Clé sensible détectée ? 
                               ├── OUI  ==> Remplacer valeur par "[REDACTED]"
                               └── NON  ==> Conserver valeur exacte
```

## 3. Gestion Globale des Erreurs & Diagnostic Utilisateur [N4]

### 3.1 Front-end : Isolation via Error Boundaries

Pour éviter l'écran blanc, isoler les erreurs avec des composants dédiés (Error Boundaries en React, équivalent ailleurs).

- Confinement de l'erreur : L'échec d'un composant UI localisé (ex. un widget de graphique ou un module d'export) ne doit pas faire tomber l'ensemble de l'application.

- Affichage de secours (Fallback UI) : Présentation d'un message clair et rassurant pour l'utilisateur :« Une erreur inattendue est survenue lors de l'affichage de ce module. Vos données locales sont intactes et en sécurité. [Recharger l'écran] »

- Remontée contextuelle : L'Error Boundary capture l'exception JS, l'associe au correlation_id courant et transmet un rapport d'erreur anonymisé au service de suivi d'incidents.

### 3.2 Capture Systématique des Erreurs Globales Non Gérées

Toutes les exceptions et promesses rejetées non interceptées au niveau applicatif doivent être capturées par des écouteurs globaux centralisés et journalisées de manière structurée sans PII :

- Côté client (navigateur, mobile) : écouter les événements globaux window.onerror et unhandledrejection pour intercepter les plantages JS asymptomatiques.

- Côté Serveur / Processus : Écoute des signaux de niveau processus (ex. uncaughtException et unhandledRejection sous Node.js) afin d'enregistrer un crash log JSON valide avant toute tentative de redémarrage ou d'arrêt propre du service.

### 3.3 Point de santé serveur (healthcheck)

Une application serveur surveillée expose un point léger et non authentifié, qui ne révèle aucun détail sensible.

- Endpoint : GET /health

- Sous-systèmes contrôlés : Disponibilité de l'application, connectivité à la base de données principale, état des pools de connexions et disponibilité des caches critiques.

- Format de réponse :

```
{
  "status": "UP",
  "timestamp": "2023-10-24T14:35:00.000Z",
  "checks": [
    { "name": "database", "status": "UP", "latency_ms": 4 },
    { "name": "redis_cache", "status": "UP", "latency_ms": 1 }
  ]
}
```

En cas de défaillance d'un composant critique, le statut global passe en DOWN avec un code d'état HTTP 503 Service Unavailable.

## 4. Grille de Validation QA Observabilité

Avant une mise en production, pour les points qui ont un objet.

| N° | Point de Contrôle | Description de la Vérification | Méthode de Test / Script |
| --- | --- | --- | --- |
| 1 | Format JSON Structuré | Vérifier que les journaux émis respectent le schéma choisi, avec ses champs (timestamp, level, event, correlation_id). | Valider un échantillon de lignes avec un JSON Schema. |
| 2 | Étanchéité PII & Secrets | Exécuter des requêtes contenant des mdp incorrects, des jetons invalides, des créations de compte et des envois d'email pour garantir qu'aucune donnée sensible n'apparaît dans les fichiers ou agrégateurs de logs. | Test d'injection : Envoi d'une requête POST /login en échec et POST /register / envoi d'email, puis vérification que password, email et jetons sont marqués "[REDACTED]". |
| 3 | Propagation Correlation ID | S'assurer qu'un correlation_id généré côté client est correctement transmis via les en-têtes HTTP (X-Correlation-ID) et conservé à chaque étape de traitement logguée. | Traçage d'une transaction de bout en bout de l'UI jusqu'à la BD et vérification de l'unicité de l'UUID dans les logs. |
| 4 | Résilience Front-End (Error Boundaries) | Provoquer artificiellement un crash JS dans un composant enfant de l'UI pour vérifier le confinement et le rendu du composant de fallback. | Injection d'une exception throw new Error() dans la méthode render d'un composant et contrôle visuel de l'écran de secours. |
| 5 | Endpoint Healthcheck | S'assurer de l'accessibilité de GET /health et de l'exactitude des codes HTTP retournés selon l'état des dépendances système. | Simulation d'une coupure de base de données en staging et vérification du passage du statut de 200 OK à 503 Service Unavailable. |
| 6 | Rotation & Purge des Logs | Vérifier l'application des règles de rotation automatique des fichiers de log (taille max, conservation) pour éviter la saturation des volumes disques. | Inspection des fichiers de configuration (logrotate / appendertracking) et vérification de la durée de conservation choisie (section 2). |
| 7 | Capture Erreurs Globales | S'assurer que toutes les erreurs non gérées (client: window.onerror, unhandledrejection ; serveur: uncaughtException, unhandledRejection) sont remontées et journalisées au format JSON sans PII. | Provoquer une exception non interceptée dans un composant UI et un rejet de promesse serveur non géré, puis vérifier la génération du log JSON structuré. |
