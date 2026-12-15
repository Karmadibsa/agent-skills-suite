---
title: Architecture de l'information, wayfinding, cohérence systémique et UX writing
issues: "#74, #103, #104, #105, #106, #108, #118"
---

# 13 — Architecture de l'information, wayfinding, cohérence systémique et UX writing

À charger lorsque l'application comporte plusieurs niveaux, recherches et filtres, parcours multi-écrans ou besoins d'écriture d'interface (`#74`, `#103`, `#104`, `#105`, `#106`, `#108`, `#118`).

## 1. Architecture de l'information & réduction du bruit (`[IA-01..03]`)

- **[IA-01] Catégories et mots des utilisateurs (`#103`)** [N2, N3] : organiser menus et filtres selon les tâches réelles et termes employés par le public (vérifier si possible par tri de cartes ouvert/fermé auprès de vrais utilisateurs, jamais simulé), en bannissant noms de tables SQL ou d'équipes internes.
- **[IA-02] Découvrabilité & recherche tolérante (`#103`)** [N3] : dès `> 20` entrées ou `> 2` niveaux, combiner arborescence simple et recherche tolérante (accents, synonymes métier FR/EN courants), sans jamais laisser un « 0 résultat » sec (proposer élargissement ou réinitialisation en 1 clic).
- **[IA-03] Ratio signal / bruit (`#106`)** [N2, N4] : limiter l'étage 1 aux informations nécessaires à la décision ; supprimer répétitions, identifiants techniques sans utilité et pastilles décoratives ; rapprocher libellé, valeur et unité.

## 2. Wayfinding numérique (`[WAY-01..02]`)

Transposition des repères d'orientation spatiale (`#118`) :
- **[WAY-01] Quatre repères permanents** [N3] : depuis n'importe quel écran (y compris après ouverture directe d'un lien partagé), la personne identifie : **(1)** *où elle est* (`<h1>` + item actif du menu), **(2)** *où se situe la vue* (fil d'Ariane hiérarchique distinct du bouton `Précédent`), **(3)** *où aller ensuite*, et **(4)** *comment revenir* sans perdre filtres ni saisie.
- **[WAY-02] Constances inter-écrans** [N3] : garder noms de rubriques, emplacement du retour et grammaire d'icônes stables sur tout le produit.

## 3. Cohérence systémique & filtre de sobriété (`[SYSD-01..02]`)

- **[SYSD-01] Cohérence de service de bout en bout (`#104`)** [N3] : aligner terminologie, statuts, unités et liens directs entre app web, mobile, e-mails, PDF exportés, notifications et centre d'aide (`ux-forms-navigation` + `product-spec-docs`).
- **[SYSD-02] Sobriété fonctionnelle inspirée de Dieter Rams (`#105`)** [N4, N5] : « moins mais mieux » — chaque élément visible justifie sa place par la compréhension ou l'action ; si le retirer améliore le repérage sans casser une affordance ni cacher un état, l'enlever (doctrine professionnelle, pas loi scientifique).

## 4. UX Writing, Content Design & narration (`[UXW-01..03]`)

- **[UXW-01] Libellés explicites (`#74`)** [N3] : privilégier *verbe d'action + objet exact* et rester constant entre le lien déclencheur et le titre de l'écran ouvert.
- **[UXW-02] Erreurs constructives en 3 temps (`#74`)** [N3] : énoncer **ce qui bloque** (en français clair), **pourquoi** et **comment résoudre**, sans code HTTP brut ni reproche.
- **[UXW-03] Ton proportionné & narration guidée (`#74`, `#108`)** [N4] : proscrire humour ou emojis sur incident, paiement ou suppression ; sur un parcours narratif ou onboarding, garder des étapes brèves orientées bénéfice concret.

| Situation | À éviter | Formulation juste (`UXW`) |
|---|---|---|
| CTA destructif | `Confirmer ? [OK]` | `Supprimer le dossier « Kora »` / `Annuler` |
| Erreur saisie | `Erreur 422 : invalid_date` | `La date de fin précède le début. Choisissez une date après le 12/06.` |
| État vide | `Aucune donnée disponible.` | `Aucun devis en cours. [Créer un premier devis]` |

## 5. Sources & recette

- **Sources vérifiées** : Rosenfeld, Morville & Arango (*Information Architecture*, notice `[N3]`), Lynch (*The Image of the City* appliqué au wayfinding numérique, notice `[N3]`), Dieter Rams / Vitsœ (*Ten Principles*, doctrine `[N4]/[N5]`), Shannon (réduction du bruit `[N2]`).
- **Recette** : ouvrir directement une page profonde en navigation privée, vérifier la réponse aux 4 questions de wayfinding, passer les 3 temps sur 3 messages d'erreur réels et comparer les termes entre écran et e-mail/PDF.
