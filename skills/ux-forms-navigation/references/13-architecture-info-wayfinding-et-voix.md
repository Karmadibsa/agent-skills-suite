---
title: Architecture de l'information, wayfinding, cohérence systémique et UX writing
issues: "#74, #103, #104, #105, #106, #108, #118"
---

# 13 — Architecture de l'information, wayfinding, cohérence systémique et UX writing

À charger lorsqu'une application s'étoffe (multi-modules, menus profonds, recherche, parcours transverses) ou quand les libellés manquent de clarté.

## 1. Architecture de l'information & réduction du bruit (`[IA-01..03]`)

- **[IA-01] Classement par tâche et vocabulaire utilisateur (`#103`)** [N2]/[N3] : nommer rubriques et filtres avec les mots employés par le public (vérifiés par tri de cartes ou tests réels quand disponibles), jamais selon l'organigramme interne ou le nom des tables SQL.
- **[IA-02] Accès croisés & recherche tolérante (`#103`)** [N3] : sur > 20 items ou > 2 niveaux, coupler navigation structurelle et recherche tolérante aux fautes/synonymes courants avec résultat vide constructif (suggestions, réinitialisation des filtres en 1 clic).
- **[IA-03] Ratio signal / bruit (`#106`)** [N2]/[N4] : retirer les étiquettes redondantes, codes internes non actionnables et badges purement décoratifs au premier niveau ; rapprocher étiquette, valeur et unité pour éviter la lecture en aller-retour.

## 2. Wayfinding numérique (`[WAY-01..02]`)

Inspiré des principes d'orientation spatiale appliqués au numérique (`#118`) :

- **[WAY-01] Répondre à 4 questions à tout endroit** [N3] : chaque écran rend immédiatement lisibles *où je suis* (titre H1 + item actif), *d'où je viens* (fil d'Ariane hiérarchique distinct de l'historique navigateur), *où aller* (navigation stable) et *comment revenir* sans perdre les filtres ni la saisie.
- **[WAY-02] Repères constants entre vues** [N3] : conserver les mêmes noms, l'emplacement du retour et l'ordre des zones clés d'un écran à l'autre pour éviter la désorientation après recherche ou lien profond.

## 3. Cohérence systémique & sobriété fonctionnelle (`[SYSD-01..02]`)

- **[SYSD-01] Continuité multi-points de contact (`#104`)** [N3] : garder mêmes termes métier, états et liens d'action entre l'application web, mobile, les notifications, les e-mails transactionnels, les factures/exports et les messages d'aide.
- **[SYSD-02] Filtre de sobriété (Dieter Rams) (`#105`)** [N4]/[N5] : chaque bouton, icône, ombre ou texte ajouté doit prouver son utilité pour la compréhension ou l'action ; si un élément s'enlève sans perte de sens ni de repère, le retirer (« moins mais mieux », sans supprimer les indices d'interaction nécessaires).

## 4. UX Writing, Content Design & narration sobre (`[UXW-01..03]`)

- **[UXW-01] Libellés d'action explicites (`#74`)** [N3] : utiliser « verbe + objet » annonçant l'effet réel (« Exporter en CSV », « Supprimer le brouillon »), jamais « OK / Oui / Continuer » seuls sur une décision importante.
- **[UXW-02] Messages d'erreur en 3 temps (`#74`)** [N3] : énoncer *ce qui s'est passé* (sans code technique obscur), *pourquoi* (cause compréhensible) et *comment résoudre* (action directe), sans blâmer la personne.
- **[UXW-03] Voix mesurée & narration factuelle (`#74`, `#108`)** [N4] : adapter le ton à la gravité du moment (jamais d'humour ni d'émoji sur une erreur de paiement, un incident ou une suppression) ; pour un parcours guidé, raconter une progression vérifiable sans promesses hyperboliques.

## Contre-exemples & recette

- **À rejeter** : menu nommé « Entités / Référentiels » ; fil d'Ariane qui disparaît après ouverture d'un lien partagé ; erreur « Erreur 422 : validation failed » ; popup « Oups ! Quelque chose s'est mal passé 😅 » sur un échec de virement.
- **Recette** : atterrir directement sur une sous-page en lien profond et vérifier qu'on identifie contexte, parent, recherche et retour sans repasser par l'accueil ; relire chaque action et erreur critique hors contexte.
