---
title: Perception visuelle, typographie cognitive et latence perçue
issues: "#88, #98, #99, #102"
---

# Perception visuelle, typographie et latence perçue

Complément opérationnel aux règles de hiérarchie (fiche 01) et de performance (fiche 09) : comment l'œil groupe l'information, lit du texte dense et tolère l'attente.

## 1. Lois de Gestalt appliquées à l'interface

- **Proximité avant bordures** : deux éléments séparés par `8 px` sont perçus comme un groupe plus nettement que deux éléments encadrés à `24 px`. Réduire les bordures inutiles et réguler par l'espacement (grille 4/8 px).
- **Similitude fonctionnelle** : les contrôles qui font la même chose doivent partager forme, couleur et rôle ; inversement, ne pas styler une étiquette informative comme un bouton cliquable.
- **Région commune modérée** : réserver les cartes bordées ou surfaces teintées aux groupes hétérogènes qui doivent former une unité autonome (formulaire, tuile KPI, panneau latéral), sans imbriquer 3 niveaux de cartes.
- **Continuité & alignement** : garder un axe vertical gauche fort pour les libellés et listes scannables ; éviter le centrage sur les paragraphes et formulaires.

*Sources : principes classiques de la psychologie de la Gestalt (Wertheimer / Koffka) appliqués à l'UI.*

## 2. Typographie cognitive & scan rapide

- **Longueur de ligne (`ch`)** : maintenir les blocs de lecture entre `55` et `75` caractères (`max-width: 65ch`) ; trop long augmente le coût de retour à la ligne, trop court fragmente la lecture.
- **Interlignage proportionnel** : vise `1.45` à `1.6` pour le corps de texte (`16 px+`) et `1.1` à `1.25` pour les grands titres ; les titres serrés restent lisibles, le corps serré fatigue.
- **Chiffres et tableaux** : activer `font-variant-numeric: tabular-nums` sur tous les compteurs, prix, durées et colonnes numériques pour aligner les unités verticalement sans saut de largeur lors d'une mise à jour.
- **Poids et hiérarchie** : distinguer par 2 variables max à la fois (taille + graisse ou taille + couleur neutre), sans capitales longues (`ALL CAPS` freine la reconnaissance de forme des mots au-delà de 2–3 mots).

*Sources : Bringhurst (*The Elements of Typographic Style*), critères de lisibilité WCAG 2.2 (1.4.8 / 1.4.12).*

## 3. Latence perçue & seuils de réactivité

Appliquer les trois seuils de Jakob Nielsen (*Response Times: The 3 Important Limits*) :

| Seuil | Perception utilisateur | Réponse attendue de l'interface |
|---|---|---|
| **<= 100 ms** | Réponse ressentie comme instantanée | Retour immédiat (`:active`, changement d'onglet, bascule locale) sans spinner |
| **100 ms – 1 s** | Délai perçu, fil de pensée maintenu | État `disabled`/occupé subtil sur le bouton ou mise à jour optimiste ; éviter le flash d'un squelette fugace |
| **> 1 s (et > 10 s)** | Rupture d'attention | Squelette structuré (forme proche du contenu final) ou barre de progression + estimation/annulation au-delà de 10 s |

**Garde-fou anti-scintillement et saisie** : appliquer un **délai d'apparition de `150–300 ms`** avant d'afficher un indicateur de chargement, puis un **maintien minimal de `300–500 ms`** une fois affiché (évite le flash blanc puis clignotement perçu comme plus lent qu'une attente brève). Conserver la hauteur du conteneur (`CLS <= 0.1`) et **ne jamais désactiver le copier-coller (`paste`) dans un champ de saisie**.

## Contre-exemples courants

- **Encadrer chaque champ ou item de liste dans une carte individuelle** alors qu'un espace blanc et un séparateur léger suffisent.
- **Paragraphes à `110ch`** pleine largeur sur écran 1440 px : l'utilisateur perd sa ligne au retour.
- **Spinner plein écran pour sauvegarder un interrupteur** au lieu d'un retour immédiat et d'une gestion d'erreur ciblée.
