# 04 — Recettes par domaine

Statut : référentiel Données synthétiques · Skill : synthetic-data. Principes dans la fiche `01`, identités dans la fiche `02`.

Chaque recette donne : le modèle, l'ordre de génération, les lois proposées, les invariants et les cas limites. Les paramètres chiffrés sont des points de départ **supposés** [N6], à remplacer par une source si le projet en a une. Montants en centimes entiers.

## 1. Foyers et budget (comptes, opérations, catégories, échéances)

**Modèle**

| Entité | Champs clés |
| --- | --- |
| `foyer` | id, libellé (« Foyer Martin — fictif »), composition (seul, couple, monoparental, colocation…), membres |
| `membre` | id, foyer_id, prénom, année de naissance (adultes ≥ 18 ans s'ils sont titulaires) |
| `compte` | id, foyer_id, type (courant, livret, joint), IBAN fictif à clé invalide, solde_initial, solde_final |
| `categorie` | id, libellé, sens (dépense / revenu), parent éventuel |
| `echeance` | id, compte_id, libellé, montant, jour du mois, catégorie, début, fin éventuelle |
| `operation` | id, compte_id, date, libellé, montant signé, catégorie_id, echeance_id éventuel, pointée oui/non |

**Ordre de génération** : catégories (liste fixe) → foyers et membres → comptes → échéances (salaire, loyer, énergie, téléphonie, assurance, abonnements) → opérations issues des échéances, mois par mois → opérations libres (courses, carburant, loisirs) → virements internes (débit d'un compte = crédit de l'autre, même date) → soldes finaux calculés.

**Lois proposées** [N6]

| Opération | Fréquence | Montant |
| --- | --- | --- |
| Salaire | 1/mois, dernier jour ouvré | Médiane 1 900 € net par adulte actif, log-normale σ ≈ 0,35, stable d'un mois à l'autre (± 2 %) |
| Loyer | 1/mois, le 1er à 5 | Fixe pour le foyer, 25–35 % des revenus |
| Énergie, téléphone, assurance | 1/mois, date fixe | Fixes ou légèrement variables (énergie plus forte en hiver) |
| Courses | 1 à 3 par semaine, surtout vendredi et samedi | Log-normale, médiane 45 € |
| Carburant | 2 à 4/mois si le foyer a une voiture | 40–80 € |
| Restaurants, loisirs | Poisson, λ ≈ 3/mois, plus en décembre et en été | Log-normale, médiane 25 € |
| Dépense exceptionnelle | Rare (0–2/an) | Log-normale, médiane 400 € |

**Invariants** : solde final = solde initial + Σ opérations ; chaque opération d'échéance a lieu dans la période de l'échéance, au bon jour (ou au jour ouvré décalé) ; virement interne équilibré ; aucune opération après la date de référence ; catégorie compatible avec le signe (dépense < 0, revenu > 0) ; un membre titulaire a 18 ans ou plus.

**Cas limites** : foyer sans opération, compte à découvert, libellé très long ou accentué, doublon d'opération étiqueté `doublon_voulu`, échéance arrêtée en cours de période, salaire du 31 décembre décalé.

Implémentation de référence : `assets/generer_foyers.py`.

## 2. Commerce (clients, commandes, lignes, retours, stocks)

**Modèle** : `client`, `produit` (sku, prix TTC, taux de TVA, catégorie), `commande` (client_id, états et dates), `ligne` (commande_id, produit_id, quantité, prix unitaire figé au moment de la commande), `paiement`, `expedition`, `retour` (ligne_id, quantité, motif, remis_en_stock), `mouvement_stock`.

**Machine à états d'une commande**

```text
panier → payée → préparée → expédiée → livrée → (retour partiel | retour total)
       ↘ abandonnée          ↘ annulée (avant expédition, avec remboursement)
```

**Ordre** : produits (popularité en loi de Zipf) → clients (date d'inscription) → commandes dans l'ordre du temps (une commande après l'inscription du client) → lignes (1 à 5 articles le plus souvent, longue traîne) → paiement, expédition, livraison avec délais log-normaux → retours sur 2 à 10 % des lignes selon la catégorie (plus sur l'habillement) → mouvements de stock déduits des événements.

**Invariants** : total commande = Σ (quantité × prix unitaire) − remises + port ; TVA = Σ des TVA de ligne, au centime près selon la règle d'arrondi choisie et écrite ; dates ordonnées selon la machine à états ; quantité retournée ≤ quantité livrée ; stock jamais négatif sauf si la vente à découvert est une règle du produit ; le prix unitaire d'une ligne ne change pas si le prix catalogue change ensuite ; Σ remboursements ≤ Σ paiements.

**Cas limites** : client sans commande, commande d'un produit ensuite supprimé du catalogue (la ligne garde son libellé), retour total, rupture de stock pendant le panier, panier de 150 lignes, produit à 0,01 €.

## 3. Ventes de magasin en séries temporelles

Pour un projet data (prévision, tableau de bord) : une ligne par magasin × produit (ou famille) × jour.

**Construction multiplicative**

```text
ventes(jour) = base(magasin, famille)
             × tendance(jour)              # ex. +3 %/an
             × saison(mois)                # ex. décembre 1,4 ; août 0,8 en ville
             × semaine(jour de semaine)    # ex. samedi 1,6 ; dimanche 0 si fermé
             × evenement(jour)             # soldes, fêtes, promotions
             × bruit                       # log-normal, σ ≈ 0,15
  puis tirage d'un entier (Poisson de moyenne ventes(jour))
```

**Ruptures et accidents à injecter, chacun étiqueté dans une table `evenements`** :

- **rupture de stock** : ventes à 0 pendant 2 à 10 jours alors que la demande existe (le stock tombe à 0, la demande perdue est notée à part) ;
- **fermeture** : magasin fermé (travaux, jours fériés), aucune vente ;
- **changement de niveau** : ouverture d'un concurrent ou rénovation, la base change durablement à une date ;
- **valeurs aberrantes** : un jour à × 5 (commande d'une collectivité), un jour à 0 (panne de caisse) ;
- **trous de données** : jours manquants dans l'export, à distinguer d'un vrai zéro.

**Invariants** : aucune vente un jour de fermeture ; ventes ≤ stock disponible ; Σ des ventes journalières = total mensuel affiché ; chaque anomalie a sa ligne dans `evenements` (le jeu sert à vérifier qu'un modèle la détecte).

**Contrôle de plausibilité** : tracer quelques séries, vérifier à l'œil saisonnalité et jours de semaine, puis calculer les coefficients moyens par mois et par jour et les comparer aux paramètres d'entrée.

## 4. Utilisateurs et comptes d'une appli SaaS

**Modèle** : `organisation` (taille, secteur, plan), `utilisateur` (organisation_id, rôle, invité par, dernière connexion), `abonnement` (états, dates), `facture`, `evenement_usage` (connexions, actions clés).

**Machine à états d'un abonnement** (calquée sur les statuts courants des prestataires de paiement, à adapter) :

```text
essai → actif → impayé → actif (régularisé) | résilié
essai → expiré (non converti)
actif → résilié (fin de période)
```

**Lois proposées** [N6] : taille d'organisation en loi de puissance (beaucoup de comptes de 1 à 5 personnes, peu de grands comptes) ; conversion de l'essai entre 10 et 25 % ; usage concentré en semaine et en heures ouvrées ; résiliation mensuelle de quelques pourcents ; utilisateurs inactifs depuis plus de 90 jours dans une proportion réaliste (pas tous actifs hier).

**Invariants** : chaque organisation a au moins un administrateur ; un utilisateur invité l'a été par un utilisateur existant, avant sa propre création ; l'état courant de l'abonnement = dernier état de l'historique ; une facture par période payée ; aucun événement d'usage après la suppression d'un compte ; nombre de sièges utilisés ≤ sièges du plan (sauf dépassement voulu et étiqueté).

**Cas limites** : organisation à un seul membre, organisation de 5 000 membres, utilisateur dans deux organisations, compte supprimé (et ses données traitées selon la politique de conservation), nom d'organisation avec caractères spéciaux, fuseau horaire hors Europe.

**Rôles et stéréotypes** : les rôles (admin, membre, invité) sont tirés indépendamment des prénoms (fiche `02` §6).

## 5. Patron commun à toutes les recettes

1. Écrire le modèle et la machine à états.
2. Lister les invariants en phrases.
3. Fixer les paramètres dans un seul bloc en tête du script, chacun avec son statut ([N6] supposé, ou sa source).
4. Générer dans l'ordre causal avec un seul générateur à graine.
5. Calculer les agrégats depuis les événements.
6. Injecter les cas limites, les étiqueter, les compter.
7. Vérifier schéma et invariants ; échouer bruyamment.
8. Écrire métadonnées (graine, date de référence, version) et empreinte.
