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

Il définit les entités métier sans dépendre de la base choisie. Pour chaque entité : description, attributs (type, obligatoire, défaut, contraintes), relations **avec l'effet d'une suppression**, et, si elle a un statut, les transitions permises et interdites. L'identifiant technique (`id`) ne change jamais ; les noms affichés (`display_name`) peuvent changer. UUID : RFC 9562 (remplace la RFC 4122), v4 aléatoire ou v7 ordonné dans le temps, plus favorable aux index.

Exemple fictif, à ne pas recopier comme règle du projet.

```mermaid
erDiagram
    Membre ||--o{ Pret : "emprunte"
    Outil ||--o{ Pret : "est prêté par"
```

**Entité Prêt** : un outil confié à un membre pour une période.

| Attribut | Type | Obligatoire | Défaut | Contraintes |
| --- | --- | --- | --- | --- |
| id | UUID | oui | généré | immuable, clé primaire |
| membre_id, outil_id | UUID | oui | aucun | clés étrangères |
| debut, fin_prevue | instant UTC | oui | aucun | `fin_prevue` > `debut` |
| statut | énumération | oui | `demande` | `demande`, `en_cours`, `rendu`, `annule` |

- Transitions : `demande` → `en_cours` ou `annule` ; `en_cours` → `rendu`. Interdites : toute sortie de `rendu` ou `annule`.
- Suppression d'un membre : refusée tant qu'un prêt est `en_cours` ; sinon le compte est archivé. L'archivage ne suffit pas au droit à l'effacement : effacer ou anonymiser ensuite, sous réserve des conservations légales (`legal-compliance`).

## 3. Matrice des Cas Limites (Edge Cases)

Parcourir les 8 catégories et traiter celles qui sont plausibles pour la fonction. Noter « sans objet » et la raison pour les autres. Les réponses techniques du tableau sont des exemples.

| Catégorie | Situations à essayer | Comportement attendu (exemples) |
| --- | --- | --- |
| 1. Aucune donnée | Liste vide au premier lancement | L'API répond 200 avec `[]` ; l'écran explique l'état vide et propose l'action principale |
| 2. Volume et bornes | Libellé de 250 caractères sans espace ; 10 000 lignes ; montant nul ou négatif | Césure ou ellipse sans casser la mise en page ; pagination côté serveur ; refus 422 avec le champ fautif |
| 3. Données abîmées | CSV en ISO-8859-1 ; champ rempli d'espaces | Conversion ou refus 400 qui dit l'encodage attendu ; chaîne vide ramenée à `NULL` |
| 4. Conflits et doublons | Deux comptes créés au même instant ; double clic sur « Payer » | Contrainte d'unicité, 409 ; bouton désactivé et clé d'idempotence côté serveur |
| 5. Suppression et dépendances | Supprimer un membre qui a un historique | Refus 409 de l'effacement direct ; archivage puis anonymisation ; les pièces à conserver par la loi, comme les factures, restent intactes (`legal-compliance`) |
| 6. Interruption et reprise | Réseau coupé ou onglet fermé pendant une longue saisie | Brouillon gardé localement et proposé au retour ; aucun double envoi à la reconnexion |
| 7. Dates, fuseaux, arrondis | Durée d'un an posée un 29 février ; Paris et Tokyo | Dernier jour valide du mois (28/02) ; instants passés en UTC ISO 8601, rendez-vous futur avec son fuseau ; arrondi annoncé (`HALF_UP`, au centime) |
| 8. Permissions et confidentialité | URL modifiée pour lire la fiche d'un autre ; échec de connexion journalisé | Contrôle par propriétaire : 403, ou 404 pour ne pas révéler l'existence ; aucun mot de passe ni jeton dans les journaux |

## 4. Contrôle

La seule liste de contrôle est la porte 1 (points C, D et E) dans `01-cadrage-cahier-des-charges.md` de `start-here`. Si `start-here` n'est pas installé, vérifier la ligne « Prêt quand » de chaque gabarit de `assets/gabarits/` et le dire.
