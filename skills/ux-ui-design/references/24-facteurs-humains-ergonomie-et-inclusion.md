---
title: Facteurs humains, ergonomie prolongée, inclusion et design émotionnel
issues: "#71, #88, #90, #91, #95, #96, #100, #119, #120"
---

# 24 — Facteurs humains, ergonomie prolongée, inclusion et design émotionnel

Complète `01` (cognition) et `12` (COGA/éthique) lorsque l'interface sert un usage long, critique, grand public ou cherche du plaisir d'usage sans manipulation.

## 1. Ergonomie physique & fatigue visuelle (`[ERG-01..02]`)

- **[ERG-01] Confort sur usage prolongé (`#90`)** [N3] : proposer mode clair **et** sombre cohérents quand le poste varie, éviter le blanc pur `#FFFFFF` sur noir pur `#000000` (halos pour certains lecteurs astigmates) au profit de neutres légèrement adoucis tout en gardant un contraste ≥ 4,5:1 [N1], et limiter le scintillement ou les fonds animés sous les zones de travail.
- **[ERG-02] Aide à la décision sans biais d'interface (`#88`, `#119`)** [N2]/[N3] : pour les écrans d'arbitrage (comparaison d'offres, priorisation, validation), montrer critères homogènes et ordre neutre par défaut ; éviter d'utiliser une valeur pré-sélectionnée avantageuse pour le vendeur comme choix « recommandé ».

## 2. Facteurs humains & prévention des erreurs (`[ERR-01..03]`)

D'après Don Norman (*The Design of Everyday Things*, distinction *slips* / *mistakes* [N2]) :

- **[ERR-01] Prévenir le geste accidentel (*slip*) (`#96`)** [N2]/[N4] : séparer spatialement l'action destructive de l'action courante (`Enregistrer` vs `Supprimer`), interdire le double usage d'une même touche pour valider deux étapes consécutives critiques, et conserver le clic/clavier tolérant (`padding` généreux sur cibles `>= 24×24 px`, `44 px` au tactile).
- **[ERR-02] Prévenir l'erreur de modèle (*mistake*) (`#96`)** [N2]/[N3] : formuler les actions par leur conséquence concrète (« Archiver pour l'équipe » plutôt que « Confirmer ? ») et montrer la portée exacte avant validation (nombre d'éléments touchés, identifiant cible).
- **[ERR-03] Réversibilité avant confirmation systématique (`#96`)** [N3] : préférer « Exécuter + Annuler (toast `5–8 s`) » ou la corbeille avec restauration pour toute action réversible ; réserver la confirmation bloquante (avec saisie nommée ou résumé d'impact) aux actes irréversibles ou à fort risque financier/santé.

## 3. Conception universelle dès le départ (`[INCL-01..02]`)

- **[INCL-01] Capacités permanentes, temporaires et situationnelles (`#120`)** [N3] : concevoir chaque flux majeur pour une utilisation à une main (bras occupé/blessé), sous soleil fort, sans son (environnement bruyant/muet) et au clavier seul.
- **[INCL-02] Équité d'accès sans ghettos (« mode handicapé »)** [N3] : intégrer taille de texte adaptable (`200 %` sans perte), alternatives visuelles/textuelles et navigation clavier directement dans le tronc commun plutôt que dans une vue dégradée séparée.

## 4. Esthétique, plaisir éthique & sens (`[MOTV-01..02]`, `[SENS-01]`)

- **[MOTV-01] Limite stricte de l'effet esthétique-utilisabilité (`#100`)** [N2] : une belle interface suscite davantage de tolérance initiale (Tractinsky, Kurosu & Kashimura), **mais ne compense jamais une erreur bloquante ni une information manquante**. Ne jamais sacrifier contraste, libellé ou état d'erreur au nom du minimalisme visuel.
- **[MOTV-02] Motivation et plaisir sans manipulation (`#71`, `#91`)** [N3]/[N5] : célébrer les jalons réellement utiles (première livraison réussie, objectif personnel atteint) avec retenue ; proscrire séries punitives (*streaks* à perte), culpabilisation (« Non, je préfère payer plein tarif ») et récompenses aléatoires addictives.
- **[SENS-01] Retour audio ou haptique facultatif (`#95`)** [N1]/[N4] : tout son ou vibration reste silencieux par défaut ou réglable, jamais indispensable à la compréhension d'une alerte (toujours doublé visuellement et sémantiquement).

## Contre-exemples & recette

- **À rejeter** : bouton `Supprimer` collé à `Enregistrer` ; « Êtes-vous sûr ? » sur un simple archivage ; son de notification obligatoire pour repérer une erreur ; perte d'accès à `200 %` zoom.
- **Recette** : tester le flux clé au clavier seul + zoom `200 %` + son coupé ; vérifier que toute action réversible s'annule en 1 clic/touche et qu'aucun message n'emploie de formulation manipulatrice.
