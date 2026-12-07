# 06 — États métier fiables et précision numérique

À charger dès qu'un module gère un cycle de vie critique (commande, paiement, dossier, synchronisation) ou des montants, quantités, unités et dates (issues #150 et #152).

## 1. Automates et machines à états métier (#150)

| ID | Niveau | Règle | Contre-exemple | Critère de recette |
| --- | --- | --- | --- | --- |
| STATE-01 | [N4] | Modéliser tout cycle de vie critique par un ensemble fini d'états et une table explicite des transitions autorisées `(état_actuel, événement) -> nouvel_état` | Multiplier des booléens (`isPaid`, `isCanceled`, `isRefunded`) permettant des états impossibles | Table/enum unique et lisible ; aucune combinaison contradictoire |
| STATE-02 | [N4] | Rejeter explicitement toute transition interdite (erreur typée / code HTTP 409) sans modifier l'état ni déclencher d'effet de bord | Ignorer silencieusement ou écraser le statut en base | Test unitaire vérifiant qu'une transition illégale échoue proprement |
| STATE-03 | [N4] | Rendre idempotentes les transitions exposées au réseau (paiement, webhook, file) via clé d'idempotence ou verrou optimiste | Rejouer un webhook débite ou expédie deux fois | Test de double soumission produisant un seul changement |
| STATE-04 | [N4] | Enregistrer l'horodatage, l'acteur et le motif sur les transitions sensibles ; isoler les effets externes (e-mail, appel tiers) hors transaction | Envoyer un reçu avant la validation de la base de données | Audit trail vérifiable ; aucun e-mail envoyé si rollback |

## 2. Précision numérique, monnaie, unités et dates (#152)

| ID | Niveau | Règle | Contre-exemple | Critère de recette |
| --- | --- | --- | --- | --- |
| NUM-01 | [N4] | **Zéro flottant binaire IEEE 754 (`float`, `double`, `Number` JS non entier) pour la monnaie** : stocker et calculer en plus petite unité entière (centimes) ou en type décimal exact (`Decimal` / `NUMERIC`) | `0.1 + 0.2 === 0.30000000000000004` sur un panier ou une facture | Inspection schéma/code (`CHK-DAT-01`) + test sur centimes/TVA |
| NUM-02 | [N4] | Fixer et tester la règle d'arrondi (ex. demi au pair / commercial, arrondi en fin de ligne ou de facture selon règle métier) et l'ordre des opérations | Arrondir différemment entre le front et le back (écart de 1 centime) | Test comparant somme des lignes et total arrondi |
| NUM-03 | [N4] | Expliciter l'unité dans le nom ou le type (ex. `durationMs`, `amountCents`, `distanceMeters`) et valider bornes, `NaN`, `Infinity` et division par zéro aux frontières | Passer des secondes à une fonction qui attend des millisecondes | Types/noms explicites + tests sur `0`, négatif et valeurs extrêmes |
| NUM-04 | [N4] | Stocker les instants en UTC (ISO 8601) et conserver le fuseau IANA quand une heure locale future compte (réunion, alarme) ; formater pour l'humain à l'affichage uniquement | Stocker une heure locale sans fuseau puis comparer lors du passage à l'heure d'été | Test couvrant changement d'heure et fuseaux distincts |

## 3. Sources

- Conventions d'ingénierie logicielle, IEEE 754 (limites des flottants binaires en base 2), ISO 8601 et base de données IANA Time Zone [N4].
