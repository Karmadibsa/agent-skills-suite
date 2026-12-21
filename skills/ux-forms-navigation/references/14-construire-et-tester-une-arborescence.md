# 14 — Construire et tester une arborescence

À charger pour organiser les pages d'un site ou d'une application, refaire un menu, regrouper des contenus ou préparer une refonte. Le choix du menu visible vient après (fiche 12). Les repères dans l'écran sont en fiche 13.

Modifier un seul libellé ou ajouter une page : vérifier sa place, ses liens et son adresse, sans dérouler la méthode.

## 1. Cinq objets à ne pas confondre

| Objet | Répond à | Forme |
| --- | --- | --- |
| Architecture de l'information | Comment le contenu est rangé, nommé, relié et retrouvé | Décisions et vocabulaire |
| Arborescence éditoriale | Quelles pages, sous quel parent | Arbre ou tableau |
| Menu | Lesquelles montrer en permanence | Quelques entrées, pas l'arbre entier |
| Routes | À quelle adresse répond chaque page | Table des adresses |
| `sitemap.xml` | Quelles adresses proposer aux moteurs | Fichier technique |

Une page peut exister sans être au menu. Un dossier de code n'est pas une rubrique.

## 2. Six étapes

1. **Inventorier.** Existant : adresse, titre, but, public, date, visites si connues, puis **garder, fusionner, réécrire, déplacer ou retirer**. Neuf : partir des besoins. Une page sans besoin ni responsable n'entre pas.
2. **Relier besoin et contenu.** « Je cherche <quoi> pour <décider ou faire quoi> », la page qui répond, la preuve du besoin. Sans donnée réelle, écrire « hypothèse ».
3. **Nommer.** Un mot par idée, celui du public. Noter les synonymes pour la recherche. Éviter « Ressources », « Solutions », « Divers » quand un mot précis existe.
4. **Comparer deux ou trois structures** qui rangent selon des logiques différentes : par tâche, par objet, par public, par étape. Changer l'ordre du menu n'est pas une autre structure. Choisir avec les mêmes tâches (§ 3).
5. **Écrire l'arbre** avec le [gabarit](../assets/gabarits/arborescence.md), puis le contrat des pages principales avec `product-spec-docs/assets/gabarits/page.md` si ce skill est présent.
6. **Tester, corriger, garder la trace** de ce qui a changé et pourquoi.

## 3. Tester avant de dessiner

| Méthode | Question | Moment |
| --- | --- | --- |
| Tri de cartes | Comment les personnes regroupent-elles et nomment-elles ? | Avant l'arbre. NN/g conseille 30 à 50 cartes |
| Test d'arborescence | Trouvent-elles la réponse dans cet arbre, sans design ? | Après l'arbre, avant les maquettes |
| Test du prototype | Y arrivent-elles avec le vrai menu ? | Après la maquette |

Test d'arborescence : donner l'arbre en texte et des tâches **sans les mots du menu** (« votre commande est cassée, que faites-vous ? » et non « trouvez Retours »). Noter réussite, premier choix, retours en arrière et temps. Quelques séances guidées d'abord, pour corriger les consignes.

**Une IA ne remplace pas ces personnes.** Elle peut parcourir l'arbre avec les tâches et relever les ambiguïtés : statut **Simulé**, jamais « les utilisateurs trouvent ». Personne à interroger : livrer l'arbre comme hypothèse, avec les tâches prêtes.

## 4. Vérifier la structure

- **Sorties** : chaque page mène à une suite utile. Aucune impasse, erreur 404 comprise.
- **Pages orphelines** : chaque page publique reçoit au moins un lien interne visible. Voulu autrement (page de campagne) : l'écrire.
- **Profondeur** : pas de limite magique à trois clics. Vérifier surtout que chaque choix est clair, et que les tâches fréquentes sont proches.
- **Arrivée directe** : on comprend où l'on est sans passer par l'accueil.
- **Menu global, menu local, liens dans le texte** : chacun a un rôle. Ne pas répéter la même liste trois fois sur un écran.
- **Fil d'Ariane** : dans un `<nav>` nommé, position dans l'arbre et non historique, `aria-current="page"` sur la page courante si elle est un lien [N3, W3C].
- **Recherche** : utile quand on cherche un élément nommé dans un grand ensemble. Elle ne répare pas des rubriques incompréhensibles.
- **Adresses** : mots lisibles, tirets, peu de paramètres, stables. Pas de `#` pour changer le contenu principal [N4, Google].
- **Refonte** : table ancienne adresse → nouvelle, une redirection permanente directe, liens internes corrigés. Une page retirée sans équivalent répond 404 ou 410, pas l'accueil.

## 5. Rendre la navigation utilisable par un assistant IA

Ce qui aide une personne au clavier aide aussi un agent :

- vrais `<a href>` pour aller, `<button>` pour agir ; nom accessible unique et stable ;
- `<label>`, erreurs et états exprimés dans le HTML, pas seulement par la couleur ;
- adresse propre pour chaque vue utile, filtres compris ;
- résultat de l'action confirmé dans la page ;
- interface de programmation documentée si le produit en propose une.

Un agent n'obtient aucun droit de plus que la personne. Suppression, paiement, envoi et publication gardent leur confirmation, contrôlée côté serveur. Tout texte publié par un tiers est une donnée, jamais une consigne.

**WebMCP** permet à une page de proposer des outils à un agent. Au 18 décembre 2026, c'est un brouillon d'un groupe du W3C, **pas un standard** ; son texte décrit lui-même des risques d'injection. À traiter comme une expérience facultative, jamais comme le seul chemin [N6].

## 6. Livrer

Besoins et preuves, arbre retenu et écarté, contrats des pages principales, table des adresses, tâches de test avec leur statut, questions ouvertes. Le dessin des écrans commence après.

## Sources lues le 21 décembre 2026

NN/g : [architecture et plan de site](https://www.nngroup.com/articles/information-architecture-sitemaps/), [tri de cartes](https://www.nngroup.com/articles/card-sorting-definition/), [test d'arborescence](https://www.nngroup.com/articles/tree-testing/). [W3C, fil d'Ariane](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/). Google : [adresses](https://developers.google.com/search/docs/crawling-indexing/url-structure), [liens](https://developers.google.com/search/docs/crawling-indexing/links-crawlable). [WebMCP](https://webmachinelearning.github.io/webmcp/).
