---
title: Architecture de l'information, repérage, cohérence et mots de l'interface
issues: "#74, #103, #104, #105, #106, #108, #118"
---

# 13 — Architecture de l'information, wayfinding, cohérence systémique et UX writing

À charger lorsque l'application comporte plusieurs niveaux, recherches et filtres, parcours multi-écrans ou besoins d'écriture d'interface (`#74`, `#103`, `#104`, `#105`, `#106`, `#108`, `#118`).

## 1. Ranger et retrouver

- **[IA-01] Les mots du public** [N3] : menus et filtres suivent les tâches et le vocabulaire des personnes, jamais les noms de tables ou d'équipes. Vérifier par tri de cartes avec de vraies personnes si possible (fiche 14), jamais simulé.
- **[IA-02] Recherche tolérante** [N3] : au-delà d'une vingtaine d'entrées ou de deux niveaux, ajouter une recherche qui accepte accents absents et synonymes du métier. Zéro résultat : proposer d'élargir ou d'effacer en un geste.
- **[IA-03] Signal avant bruit** [N4] : au premier niveau, ce qui sert à décider. Retirer répétitions, identifiants techniques et pastilles décoratives ; rapprocher libellé, valeur et unité.

## 2. Se repérer

- **[WAY-01] Quatre réponses depuis n'importe quel écran**, lien partagé compris [N3] : où suis-je (`<h1>` et entrée active du menu), où se situe cette vue (fil d'Ariane, distinct du retour), où aller ensuite, comment revenir sans perdre filtres ni saisie.
- **[WAY-02] Constance** [N3] : noms de rubriques, place du retour et icônes identiques partout.

## 3. Cohérence

- **[SYSD-01] D'un bout à l'autre du service** [N3] : mêmes termes, statuts et unités dans l'application, les e-mails, les PDF, les notifications et l'aide.
- **[SYSD-02] Sobriété** [N5] : si retirer un élément améliore le repérage sans supprimer une action ni cacher un état, le retirer.

## 4. Mots de l'interface

- **[UXW-01]** [N3] : verbe et objet exact, identiques sur le déclencheur et sur l'écran ouvert.
- **[UXW-02]** [N3] : une erreur dit ce qui bloque, pourquoi et comment corriger, sans code brut ni reproche.
- **[UXW-03]** [N5] : pas d'humour ni d'emoji sur un incident, un paiement ou une suppression ; accueil en étapes courtes orientées vers un résultat.

| Situation | À éviter | À écrire |
| --- | --- | --- |
| Action destructive | `Confirmer ? [OK]` | `Supprimer le dossier « Kora »` / `Annuler` |
| Erreur de saisie | `Erreur 422 : invalid_date` | `La date de fin précède le début. Choisissez une date après le 12/06.` |
| État vide | `Aucune donnée disponible.` | `Aucun devis en cours.` puis le bouton `Créer un devis` |

## 5. Recette

Ouvrir directement une page profonde en navigation privée et répondre aux quatre questions de `WAY-01` ; provoquer trois erreurs réelles et vérifier les trois temps ; comparer les termes entre l'écran et un e-mail ou un PDF.
