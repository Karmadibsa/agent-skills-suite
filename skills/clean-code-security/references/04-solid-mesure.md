# 04 — SOLID, mesuré par KISS

Statut : référentiel Code propre · Skill : clean-code-security.

## 1. Statut et sources

SOLID regroupe cinq principes de conception orientée objet popularisés par Robert C. Martin (*Design Principles and Design Patterns*, 2000). Ce sont des conventions d'ingénierie [N4], pas des lois : elles aident à garder un code facile à modifier, mais leur coût (indirections, fichiers en plus) n'est rentable qu'au-delà d'une certaine taille.

| Principe | Source d'origine | Niveau |
| --- | --- | --- |
| Responsabilité unique (SRP) | R. C. Martin, 2000 | [N4] |
| Ouvert / fermé (OCP) | B. Meyer, *Object-Oriented Software Construction*, 1988 | [N4] |
| Substitution de Liskov (LSP) | B. Liskov et J. Wing, « A behavioral notion of subtyping », ACM TOPLAS, 1994, [doi:10.1145/197320.197383](https://doi.org/10.1145/197320.197383) | [N4], fondement formel [N2] |
| Ségrégation des interfaces (ISP) | R. C. Martin, 2000 | [N4] |
| Inversion des dépendances (DIP) | R. C. Martin, 2000 | [N4] |

**Règle d'arbitrage : KISS l'emporte** (fiche `01`). Appliquer un principe quand il résout un problème présent ou attendu à court terme, jamais « au cas où ». Sur un script ou un petit outil, la plupart de ces principes se réduisent à : des fonctions courtes, des noms clairs et la logique métier séparée de l'interface.

## 2. Les cinq principes, en pratique

### S — Responsabilité unique

**Idée** : un module, une classe ou une fonction n'a qu'une seule raison de changer.

- **Appliquer quand** : une même fonction mélange règle métier, accès aux données et affichage ; un changement de présentation oblige à toucher un calcul.
- **Sur-ingénierie quand** : on découpe une fonction de dix lignes en cinq classes.
- **Avant** : `saveOrder()` valide la commande, calcule la TVA, écrit en base et envoie l'e-mail.
- **Après** : `validateOrder()` et `computeTotals()` (domaine, sans effets de bord), `orderRepository.save()` (données), l'envoi de l'e-mail déclenché après l'écriture.
- **Contrôle en revue** : peut-on décrire le rôle de l'élément en une phrase sans « et » ?

### O — Ouvert / fermé

**Idée** : on ajoute un comportement sans modifier le code existant et testé.

- **Appliquer quand** : un `switch` ou une chaîne de `if` sur un type grossit à chaque nouvelle variante (moyens de paiement, formats d'export).
- **Sur-ingénierie quand** : il n'existe qu'une ou deux variantes ; attendre la troisième (règle de trois, fiche `01`).
- **Avant** : `export(format)` avec un `if` par format, modifié à chaque ajout.
- **Après** : une table `{ csv: exportCsv, json: exportJson }` ; ajouter un format, c'est ajouter une entrée.
- **Contrôle** : ajouter une variante oblige-t-il à modifier une fonction existante déjà testée ?

### L — Substitution de Liskov

**Idée** : partout où un type est attendu, un sous-type doit pouvoir être utilisé sans surprise (mêmes garanties, pas de nouvelles exceptions, pas de préconditions plus fortes).

- **Appliquer quand** : il existe de l'héritage ou plusieurs implémentations d'une même interface (stockage local ou distant, fournisseur de paiement réel ou de test).
- **Signal d'alerte** : une sous-classe qui lève « non supporté » sur une méthode héritée, ou un appelant qui teste le type concret avant d'appeler.
- **Correction** : préférer la composition à l'héritage, ou séparer l'interface (voir ISP).
- **Contrôle** : les tests écrits pour l'interface passent-ils sur chaque implémentation ?

### I — Ségrégation des interfaces

**Idée** : aucun appelant ne doit dépendre de méthodes qu'il n'utilise pas.

- **Appliquer quand** : une interface « fourre-tout » oblige des implémentations à fournir des méthodes vides.
- **Sur-ingénierie quand** : on crée une interface par méthode dans un petit projet.
- **Après** : `ReadableStore` et `WritableStore` plutôt qu'un `Store` de vingt méthodes, si certains composants ne font que lire.
- **Contrôle** : une implémentation contient-elle des méthodes vides ou qui lèvent « non implémenté » ?

### D — Inversion des dépendances

**Idée** : la logique métier dépend d'abstractions qu'elle définit, pas des détails techniques (base de données, API externe, système de fichiers).

- **Appliquer quand** : le domaine importe directement un client HTTP ou un ORM, ce qui empêche de le tester sans réseau ni base.
- **Sur-ingénierie quand** : on ajoute un conteneur d'injection de dépendances à un projet de quelques fichiers ; passer la dépendance en paramètre suffit.
- **Avant** : `computeInvoice()` appelle directement `fetch("https://api.taux…")`.
- **Après** : `computeInvoice(rates)` reçoit les taux ; l'appel réseau vit dans la couche données et peut être remplacé par un faux en test.
- **Contrôle** : la logique métier se teste-t-elle sans base de données, sans réseau et sans interface ?

## 3. Proportionnalité selon le profil projet

| Rigueur du profil | Application attendue |
| --- | --- |
| `légère` | Séparer la logique métier de l'interface, fonctions courtes. Pas d'interfaces ni d'injection. |
| `standard` | SRP et DIP sur le domaine (testable sans base ni réseau) ; OCP dès la troisième variante. |
| `stricte` | Les cinq principes vérifiés en revue sur le code métier ; tests de contrat (LSP) pour chaque implémentation d'une interface. |

## 4. Checklist de revue

| N° | Point de contrôle | Critère |
| --- | --- | --- |
| 1 | Responsabilité unique | Chaque module se décrit en une phrase sans « et » |
| 2 | Ajout sans modification | Une nouvelle variante n'oblige pas à modifier une fonction testée (à partir de trois variantes) |
| 3 | Substitution | Les tests de l'interface passent sur chaque implémentation ; aucun test du type concret côté appelant |
| 4 | Interfaces ciblées | Aucune implémentation avec des méthodes vides ou « non implémenté » |
| 5 | Dépendances inversées | Le domaine se teste sans base, réseau ni interface |
| 6 | Proportionnalité | Aucune abstraction sans au moins deux usages réels ou un besoin de test démontré |
