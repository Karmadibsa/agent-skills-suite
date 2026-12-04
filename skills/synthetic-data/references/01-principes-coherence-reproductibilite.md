# 01 — Principes : plausibilité, cohérence, reproductibilité, cas limites

Statut : référentiel Données synthétiques · Skill : synthetic-data. Sources au §7.

## 1. Les quatre qualités d'un bon jeu fictif

| Qualité | Question à se poser | Signe d'échec |
| --- | --- | --- |
| **Plausible** | Un connaisseur du domaine y croirait-il en le parcourant ? | Montants ronds partout, ventes identiques chaque jour, tous les achats à 00:00:00 |
| **Cohérent** | Les totaux, dates, clés et états se recoupent-ils ? | Solde qui ne correspond pas aux opérations, commande livrée avant d'être payée, client supprimé encore référencé |
| **Reproductible** | Peut-on régénérer exactement le même jeu ? | Données différentes à chaque lancement, bug impossible à rejouer, capture impossible à refaire |
| **Utile** | Contient-il les cas que le produit doit montrer ou encaisser ? | Aucun foyer vide, aucun nom accentué, aucune valeur extrême : la démo passe, la production casse |

Un jeu « joli » mais incohérent est pire qu'un jeu pauvre : il fait croire à un bug qui n'existe pas, ou en cache un vrai. [N5]

## 2. Plausibilité : choisir la bonne loi

### Lois de base

| Grandeur | Loi raisonnable | Pourquoi | Piège |
| --- | --- | --- | --- |
| Montant d'achat, panier, facture, salaire dans une population | **Log-normale** (asymétrique, longue traîne à droite, jamais négative) | Beaucoup de grandeurs positives issues de facteurs multiplicatifs suivent cette forme [Limpert et al. 2001, N2] | Une loi normale donne des montants négatifs et trop de valeurs symétriques |
| Nombre d'événements par intervalle (passages en caisse par heure, tickets par jour) | **Poisson** de paramètre λ variable dans le temps | Arrivées indépendantes à un rythme donné [N2] | λ constant : aucune heure de pointe |
| Popularité de produits, pages, catégories | **Zipf / loi de puissance** (quelques articles font l'essentiel) | Répartition très inégale observée dans de nombreux catalogues [Newman 2005, N2] | Tirage uniforme : chaque produit vendu autant, aucun « best-seller » |
| Durée (session, délai de livraison) | Log-normale ou gamma, bornée | Positive, asymétrique | Délais négatifs ou nuls |
| Choix parmi des catégories | Tirage pondéré avec des poids écrits dans le code | Les poids sont des paramètres visibles et discutables | Poids cachés dans des `if` successifs |

Paramétrer une log-normale par sa **médiane** et un facteur de dispersion est plus lisible que par μ et σ : `montant = médiane × exp(σ × N(0,1))`. Avec σ = 0,6, environ deux tiers des valeurs tombent entre médiane ÷ 1,8 et médiane × 1,8. [N2 pour la loi, N6 pour les valeurs choisies]

Arrondir comme le vrai monde : prix en ,99 ou ,90 en commerce, loyers et abonnements à l'euro ou au centime fixe, courses au centime quelconque. Stocker les montants en **centimes entiers**, jamais en flottants. [N4]

### Le temps

- **Jours de semaine** : le profil change selon le jour (courses le samedi, peu d'opérations bancaires le dimanche, B2B quasi nul le week-end). Écrire un coefficient par jour.
- **Heures** : heures ouvrées pour le B2B (9 h–18 h, creux à midi), soirée pour le e-commerce grand public, horaires d'ouverture pour un magasin (aucune vente à 3 h du matin dans un commerce physique).
- **Saisonnalité** : multiplicative le plus souvent (un mois de décembre à +40 % sur un magasin qui grossit reste à +40 %) [Hyndman & Athanasopoulos 2021, N3].
- **Tendance et bruit** : une série = tendance × saison × jour de semaine × événements × bruit. Le bruit seul ne suffit pas ; la saison seule fait « trop propre ».

### Calendrier français

| Effet | Règle à coder | Source |
| --- | --- | --- |
| 11 jours fériés légaux | 1er janvier, lundi de Pâques, 1er mai, 8 mai, Ascension (Pâques + 39 j), lundi de Pentecôte (Pâques + 50 j), 14 juillet, 15 août, 1er novembre, 11 novembre, 25 décembre | Code du travail, art. L3133-1 [N1] |
| Alsace-Moselle | 26 décembre en plus, et Vendredi saint dans les communes concernées | Code du travail, art. L3134-13 [N1] |
| Date de Pâques | Algorithme de calcul (Meeus/Butcher), jamais une table recopiée à la main | [N4] |
| Soldes d'hiver et d'été | Deux périodes de quatre semaines, dates fixées par arrêté : pic de ventes, baisse du panier moyen | Code de commerce, art. L310-3 [N1 pour le cadre, dates à vérifier chaque année] |
| Salaire | Versé en fin de mois ; si le jour tombe un week-end ou un jour férié, avancé au jour ouvré précédent | Usage courant [N5] |
| Prélèvements | Loyer et abonnements en début de mois, à date fixe | Usage courant [N5] |
| Vacances scolaires | Trois zones (A, B, C) pour l'hiver et le printemps : effet sur le tourisme, les loisirs, la garde d'enfants | Calendrier publié par le ministère de l'Éducation nationale [N1, dates à vérifier] |
| Rentrée, fêtes, Black Friday | Pics ponctuels : fournitures fin août, jouets en décembre, électronique fin novembre | [N6 pour l'amplitude] |

Une heure locale se stocke avec son fuseau (`Europe/Paris`) : deux nuits par an n'ont pas 24 heures. [N4]

## 3. Cohérence interne : écrire les invariants

Un invariant est une phrase vraie pour **tout** le jeu, vérifiée par du code. Les écrire avant de générer.

| Famille | Exemples d'invariants |
| --- | --- |
| Sommes | Solde final = solde initial + Σ opérations ; total commande = Σ lignes − remises + port ; stock final = stock initial + entrées − sorties + retours remis en stock |
| Ordre des dates | Création ≤ première opération ≤ dernière opération ≤ date de référence ; commande ≤ paiement ≤ expédition ≤ livraison ≤ retour |
| Clés étrangères | Toute opération pointe vers un compte existant ; toute ligne vers une commande et un produit existants ; aucun orphelin |
| Machines à états | Seules les transitions permises existent (ex. `essai → actif → impayé → résilié`, jamais `résilié → essai`) ; l'état courant est le dernier de l'historique |
| Unicité | Un e-mail par compte, un numéro de commande unique, pas deux échéances identiques le même jour sur le même compte (sauf doublon voulu, étiqueté) |
| Recoupements | Le chiffre d'affaires mensuel du tableau de bord = Σ des commandes du mois ; le nombre d'abonnés actifs = comptage des états `actif` à la date |
| Bornes | Montants dans une plage écrite ; âges ≥ 18 pour un titulaire de compte ; quantités > 0 sauf retour |

**Générer dans l'ordre causal** : d'abord les entités, puis les événements dans l'ordre du temps, et calculer les agrégats **à partir** des événements. Ne jamais tirer un solde ou un total au hasard puis « ajuster » les détails. [N4]

## 4. Reproductibilité

- **Graine en paramètre** (`--graine 42`), écrite dans les métadonnées du jeu. Un seul générateur aléatoire instancié (`random.Random(graine)`), passé partout ; jamais l'aléa global ni l'horloge.
- **Date de référence fixe** (`--date-ref 2026-06-30`) : un jeu qui dépend de « aujourd'hui » change chaque jour et casse les tests.
- **Ordre stable** : itérer sur des listes triées, pas sur des ensembles ou des dictionnaires dont l'ordre n'est pas garanti dans le langage utilisé.
- **Versions** : la documentation Python ne garantit d'une version à l'autre que la séquence de `random()` pour une même graine, pas celle de toutes les autres méthodes [Python docs, N4] ; Faker prévient que ses valeurs peuvent changer entre versions [Faker docs, N4]. Noter la version du langage et des bibliothèques, figer les dépendances.
- **Empreinte** : calculer un SHA-256 du jeu sérialisé de façon canonique (clés triées). Deux lancements, même graine, même empreinte : c'est le test de reproductibilité. [N4]
- **Indépendance des sous-flux** : dériver une graine par entité (`graine × 1000 + index`) si l'on veut qu'ajouter un foyer ne change pas les foyers précédents. [N5]

## 5. Volumes et cas limites voulus

Le volume suit l'usage : 3 à 10 entités lisibles pour une capture, quelques centaines pour une démo navigable, des dizaines de milliers pour tester la performance d'une liste ou d'une requête.

Cas limites à prévoir **volontairement**, chacun étiqueté dans les données ou la documentation :

| Cas | Exemples |
| --- | --- |
| Vide | Foyer sans opération, client sans commande, catégorie inutilisée, recherche sans résultat |
| Énorme | Libellé de 200 caractères, 10 000 opérations sur un compte, panier de 150 lignes |
| Texte difficile | Accents et ligatures (Éloïse, Œuvre, Ångström), apostrophes typographiques, tirets, noms composés, emoji dans un commentaire, écriture de droite à gauche si l'application est internationale |
| Doublons | Deux clients homonymes, une opération saisie deux fois (doublon à détecter), deux produits au même nom |
| Valeurs extrêmes | Montant à 0,01 € et à 99 999,99 €, solde négatif, quantité maximale, date au 29 février, au 31 décembre, au changement d'heure |
| Bornes de format | Code postal corse (2A, 2B), DOM (971…976), adresse sans numéro, nom d'une seule lettre |

Un cas limite non voulu (un doublon accidentel) est un bug du générateur ; un cas limite voulu est documenté et compté.

## 6. Statut des chiffres

- Tout chiffre calculé sur un jeu synthétique est **simulé**. Sur une capture ou une diapo, il porte la mention « données fictives ».
- Les paramètres des lois (médiane des courses, amplitude de décembre) sont **supposés** [N6] tant qu'aucune source publique ne les donne ; s'ils viennent d'une source (statistique publique agrégée), la citer.
- Un résultat obtenu sur données synthétiques (performance, taux de détection) n'est pas une preuve en conditions réelles : l'écrire.

## 7. Sources

- Code du travail, art. L3133-1 (jours fériés) et L3134-13 (Alsace-Moselle), Légifrance.
- Code de commerce, art. L310-3 (soldes), Légifrance.
- Hyndman, R. J. & Athanasopoulos, G. (2021). *Forecasting: Principles and Practice*, 3e éd. OTexts (otexts.com/fpp3).
- Limpert, E., Stahel, W. A. & Abbt, M. (2001). Log-normal distributions across the sciences: keys and clues. *BioScience*, 51(5), 341–352.
- Newman, M. E. J. (2005). Power laws, Pareto distributions and Zipf's law. *Contemporary Physics*, 46(5), 323–351.
- Python Software Foundation. Documentation du module `random`, section « Notes on Reproducibility ».
- Faker, documentation (faker.readthedocs.io), section « Seeding the Generator ».
