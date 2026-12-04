# 03 — Outils et validation

Statut : référentiel Données synthétiques · Skill : synthetic-data. Sources au §6.

## 1. Choisir l'outil

| Outil | Pour | Limites | Reproductibilité |
| --- | --- | --- | --- |
| **Génération maison** (Python `random`, JS avec un générateur à graine) | Domaine métier spécifique (budget, stocks, abonnements), invariants forts, zéro dépendance | Noms et adresses à fournir soi-même (petites listes) | `random.Random(graine)` ; en JS, `Math.random()` n'accepte pas de graine : écrire un petit générateur (mulberry32, xorshift) |
| **Faker** (Python, locale `fr_FR` ; il existe des portages dans d'autres langages) | Noms, adresses, entreprises, textes, dates crédibles en français | Valeurs isolées : aucune cohérence entre champs ni entre tables ; e-mails parfois sur de vrais domaines (forcer `example.org`) | `Faker.seed(n)` ; les sorties peuvent changer entre versions : figer la version |
| **Mimesis** (Python) | Même usage, rapide, nombreuses locales (`Locale.FR`) | Mêmes limites de cohérence | Paramètre `seed` à la construction des fournisseurs ; figer la version |
| **SDV** (Synthetic Data Vault, Python) | Apprendre la structure d'une base réelle multi-tables et en produire une version synthétique | Part de données réelles : risques de la fiche `02` §3 ; lourd | Graine possible, mais l'apprentissage peut varier selon la version |
| **Hypothesis** (Python) / **fast-check** (JS) | Générer des entrées de test variées et réduire automatiquement un contre-exemple | Sert les tests, pas les démos | Graine et base d'exemples rejouables |

Règle pratique : Faker ou Mimesis pour **habiller** (noms, rues, raisons sociales), génération maison pour la **structure** (qui possède quoi, quand, combien). Les deux se combinent : le code maison tire les entités et appelle Faker pour les libellés. [N5]

Exemple Faker, graine fixée et domaine d'e-mail forcé :

```python
from faker import Faker

Faker.seed(42)
fake = Faker("fr_FR")
prenom, nom = fake.first_name(), fake.last_name()
email = f"{prenom}.{nom}".lower().replace(" ", "-") + "@example.org"
ville = fake.city()
```

Penser à translittérer les accents dans l'e-mail **et** à garder des noms accentués ailleurs pour tester l'affichage.

## 2. Générateur maison : structure recommandée

```text
parametres (graine, date_ref, volumes, options de cas limites)
  → rng = Random(graine)
  → entités de référence (catégories, produits) : listes fixes, triées
  → entités principales (foyers, clients) : tirées avec rng
  → événements dans l'ordre du temps (opérations, commandes, changements d'état)
  → agrégats calculés depuis les événements (soldes, totaux, stocks)
  → cas limites injectés et étiquetés
  → vérification des invariants (échec = code de sortie non nul)
  → sérialisation canonique (clés triées) + empreinte SHA-256 + métadonnées
```

Le script `assets/generer_foyers.py` suit exactement ce plan pour le domaine foyer/budget.

## 3. Validation par schéma

Le schéma vérifie la **forme** : types, champs obligatoires, formats, bornes, valeurs permises.

- JSON Schema 2020-12 pour du JSON (`assets/schema-foyers.json`) ; bibliothèque `jsonschema` en Python, Ajv en JS. [N4]
- Pour une base SQL : les contraintes de la base elle-même (`NOT NULL`, `CHECK`, `FOREIGN KEY`, `UNIQUE`) sont le meilleur schéma ; charger le jeu dans une base de test et laisser les contraintes refuser ce qui est faux.
- Pour un CSV : un schéma de colonnes (types, valeurs permises) et une lecture stricte (séparateur, encodage UTF-8, décimale).

Un schéma ne voit pas qu'un solde ne correspond pas à ses opérations : il faut aussi les invariants.

## 4. Tests d'invariants

Les invariants de la fiche `01` §3 deviennent des fonctions qui renvoient la liste des violations :

```python
def verifier_soldes(jeu):
    erreurs = []
    for compte in jeu["comptes"]:
        somme = sum(o["montant_centimes"] for o in jeu["operations"] if o["compte_id"] == compte["id"])
        if compte["solde_initial_centimes"] + somme != compte["solde_final_centimes"]:
            erreurs.append(f"solde incohérent sur {compte['id']}")
    return erreurs
```

- Chaque invariant est vérifié par le générateur **et** par un test séparé qui relit le fichier produit (le second attrape les erreurs de sérialisation).
- Un échec arrête la génération : on ne livre pas un jeu « presque cohérent ».
- **Tests par propriétés** : lancer le générateur sur 50 à 200 graines différentes et vérifier les invariants à chaque fois ; un invariant qui casse sur une graine sur cent est un bug réel [Claessen & Hughes 2000 ; MacIver et al. 2019, N2/N4].
- **Test de reproductibilité** : deux exécutions, même graine, même empreinte ; deux graines, deux empreintes différentes.
- **Test de plausibilité** : quelques statistiques descriptives (médiane, quantiles, répartition par jour de semaine) comparées aux paramètres voulus, avec une tolérance.

## 5. Ce que le compte rendu doit montrer

| Contrôle | Statut attendu | Preuve |
| --- | --- | --- |
| Schéma | Exécuté (ou Non fait si la bibliothèque manque, en le disant) | Sortie du validateur |
| Invariants | Exécuté | Liste des invariants et « 0 violation » |
| Reproductibilité | Exécuté | Deux empreintes identiques |
| Cas limites présents | Exécuté | Comptage par type de cas |
| Plausibilité | Exécuté ou Simulé | Statistiques descriptives |
| Absence de données réelles | Lu dans le code | Sources des listes de noms, domaines utilisés |

## 6. Sources

- Claessen, K. & Hughes, J. (2000). QuickCheck: a lightweight tool for random testing of Haskell programs. *Proc. ICFP '00*, 268–279.
- MacIver, D. R., Hatfield-Dodds, Z. et al. (2019). Hypothesis: A new approach to property-based testing. *Journal of Open Source Software*, 4(43), 1891.
- Patki, N., Wedge, R. & Veeramachaneni, K. (2016). The Synthetic Data Vault. *IEEE International Conference on Data Science and Advanced Analytics (DSAA)*, 399–410.
- JSON Schema, spécification 2020-12 (json-schema.org).
- Faker, documentation (faker.readthedocs.io) ; Mimesis, documentation (mimesis.name) ; fast-check, documentation (fast-check.dev). Vérifier l'API de la version installée avant de copier un exemple.
