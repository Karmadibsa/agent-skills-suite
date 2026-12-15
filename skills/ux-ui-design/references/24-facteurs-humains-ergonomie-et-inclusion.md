---
title: Facteurs humains, ergonomie prolongée, inclusion et design émotionnel
issues: "#71, #88, #90, #91, #95, #96, #100, #119, #120"
---

# 24 — Facteurs humains, ergonomie prolongée, inclusion et design émotionnel

Complète `01` (cognition) et `12` (COGA/éthique) pour les outils utilisés longtemps, en situation contrainte, par des publics variés ou cherchant une vraie qualité affective sans manipulation (`#71`, `#88`, `#90`, `#91`, `#95`, `#96`, `#100`, `#119`, `#120`).

## 1. Ergonomie physique & fatigue visuelle (`[ERG-01..02]`)

- **[ERG-01] Confort d'usage prolongé (`#90`)** [N3] : offrir clair **et** sombre cohérents quand la lumière ambiante varie ; éviter les contrastes agressifs `#FFFFFF` pur sur `#000000` pur sur longs textes (halos rapportés chez certains lecteurs astigmates) au profit de neutres légèrement adoucis gardant ≥ 4,5:1 [N1] ; proscrire animations de fond ou défilements continus derrière une zone de lecture.
- **[ERG-02] Aide au choix sans biais d'architecture (`#88`, `#119`)** [N2, N3] : sur les comparatifs et écrans de décision, aligner critères comparables (même période, même unité) dans un ordre neutre par défaut ; ne jamais pré-cocher ni baptiser « Recommandé » une option coûteuse sans critère transparent.

## 2. Prévention des erreurs : *Slips* vs *Mistakes* (`[ERR-01..03]`)

D'après Don Norman (*The Design of Everyday Things*, distinction *slips* / *mistakes*, notice `[N2]`) :

| Type d'erreur (`#96`) | Mécanisme humain | Contre-mesure interface concrète |
|---|---|---|
| ***Slip* (erreur de geste)** | L'intention est bonne, la main/touche dérape | Éloigner `Supprimer` de `Enregistrer` ; cibles ≥ 44 px au toucher ; jamais la même touche pour confirmer 2 étapes critiques d'affilée |
| ***Mistake* (erreur de modèle)** | Mauvaise compréhension de ce que fait l'action | Libellé *verbe + objet* exact (« Archiver pour 12 membres ») ; montrer nombre d'éléments touchés et cible avant d'agir |
| **Habituation (alarme-fatigue)** | Trop de popups « Êtes-vous sûr ? » lues sans réfléchir | **[ERR-03]** Exécuter + Toast *Annuler* pour le réversible ; réserver la modale bloquante (avec saisie du nom cible) aux actes irréversibles |

## 3. Conception universelle dès la conception (`[INCL-01..02]`)

- **[INCL-01] Sept principes du Universal Design transposés (`#120`)** [N3] : concevoir pour situations **permanentes, temporaires et contextuelles** (bras occupé/blessé, plein soleil, milieu silencieux/bruyant, fatigue) via équité d'usage, flexibilité (clavier/tactile/voix), simplicité intuitive, information perceptible (redondance forme + texte), tolérance à l'erreur, faible effort physique (réduire glissements obligatoires) et taille d'approche confortable.
- **[INCL-02] Tronc commun accessible sans vue « dégradée » (`#120`)** [N3] : intégrer zoom `200 %`, clavier intégral et alternatives visuelles directement dans l'interface principale plutôt que reléguer certains publics dans une version secondaire pauvre.

## 4. Esthétique, motivation éthique & sensoriel (`[MOTV-01..02]`, `[SENS-01]`)

- **[MOTV-01] Limite stricte de l'effet esthétique-utilisabilité (`#100`)** [N2] : une UI soignée augmente l'indulgence initiale (Kurosu & Kashimura ; Tractinsky, notice `[N2]`), **mais ne sauve jamais une tâche bloquée ni un contrôle illisible**. Ne jamais sacrifier contraste, libellé ou état d'erreur pour épurer visuellement.
- **[MOTV-02] Plaisir et motivation sans manipulation (`#71`, `#91`)** [N3, N5] : souligner les progrès réels utiles à l'utilisateur avec sobriété ; bannir séries culpabilisantes (*streaks* à perte), pression émotionnelle au refus (*confirmshaming*) et récompenses variables addictives.
- **[SENS-01] Retour audio/haptique opt-in et doublé (`#95`)** [N1, N4] : rester muet ou débrayable par défaut et ne jamais confier une information critique au seul son ou à la seule vibration.

## 5. Sources & recette

- **Sources vérifiées** : Norman (*DOET* `[N2]`), Universal Design Center NC State (7 principes `[N3]`), Tractinsky / Kurosu & Kashimura (aesthetic-usability effect, notice `[N2]`), WCAG 2.2 AA (`[N1]`).
- **Recette** : parcourir le flux clé au clavier seul + zoom `200 %` + son coupé ; vérifier la distance entre actions destructives et courantes, et le mécanisme `Annuler` sur chaque suppression ou archivage réversible.
