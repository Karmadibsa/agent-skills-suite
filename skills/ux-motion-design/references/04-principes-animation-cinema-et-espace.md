---
title: Principes d'animation, langage cinématographique et espace
issues: "#55, #107, #114, #115"
---

# 04 — Principes d'animation, langage cinématographique et espace

Complète `01` (chorégraphie) et `02` (recettes) pour les produits expressifs, présentations animées, transitions spatiales et séquences motion (`#55`, `#107`, `#114`, `#115`).

## 1. Transposition des 12 principes d'animation à l'UI (`[ANIM-01..03]`)

D'après Thomas & Johnston (*The Illusion of Life*, doctrine d'animation transposée au numérique `[N4]`) — **tous les principes ne conviennent pas aux interfaces de travail** :

| Principe (`#115`) | Statut UI | Usage concret et limite |
|---|---|---|
| **Timing & Spacing** | `[ANIM-01]` Garder | `150–280 ms` en `ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`) sur actions directes ; jamais linéaire pour un déplacement humain |
| **Staging** | `[ANIM-01]` Garder | Attirer l'œil sur un seul changement majeur ; atténuer l'arrière-plan |
| **Follow-through / Overlapping** | `[ANIM-01]` Garder | Décalage `35–55 ms` du contenu secondaire après son conteneur (sauf vues opérationnelles répétées) |
| **Slow In and Slow Out** | `[ANIM-01]` Garder | Accélération/décélération lisse entre deux états ; pas d'`ease-in` mou au clic |
| **Appeal** | `[ANIM-01]` Garder | Justesse liée à l'identité produit, jamais d'effet gratuit |
| **Anticipation** | `[ANIM-02]` Doser | Micro-recul `<= 60 ms` possible sur geste ludique ou drag ; **interdit** sur boutons fréquents (sensation de latence) |
| **Arcs** | `[ANIM-02]` Doser | Utile pour trajectoire libre (badge vers panier) ; inutile pour alignements sur grille/menu |
| **Secondary Action / Pose-to-pose** | `[ANIM-02]` Doser | Réservé aux moments d'illustration ou transitions phares (`02`) |
| **Squash & Stretch / Exaggeration / Straight Ahead / Solid Drawing** | `[ANIM-03]` Éviter en UI utile | Effet caoutchouc ou rebond exagéré fatigue dès la 3e visite ; acceptable seulement en mascotte discrète réversible ou animation illustrative |

## 2. Langage cinématographique & interaction spatiale (`[CINE-01..02]`)

- **[CINE-01] Continuité d'axe et raccords (`#55`, `#114`)** [N4] : respecter les lois de montage spatial :
  - **Raccord directionnel** : ce qui entre depuis la droite repart vers la droite au retour ; une liste qui s'ouvre vers une fiche détail ancre l'élément partagé (`view-transition-name` transitoire).
  - **Plan général → plan serré** : passer d'une vue d'ensemble à un détail sans téléporter l'utilisateur sans repère.
  - **Rythme** : alterner transition phare et coupes nettes immédiates sur actions répétées.
- **[CINE-02] Profondeur & sécurité vestibulaire (`#107`)** [N1, N3] : garder un horizon stable, éviter zooms plein écran ou parallaxes en sens inverses sur zones de texte dense, et annuler toute translation/rotation/échelle sous `prefers-reduced-motion: reduce` (`ACC-05` `[N1]`).

## 3. Séquences vidéo / présentation déterministes (`#55`)

- Pour capturer une animation web propre en MP4/WebM ou piloter un deck (`presentation-html`) : fixer dimensions (`1920×1080` ou `390×844`), synchroniser via Web Animations API (`animation.currentTime`) plutôt que `setTimeout` aléatoire, et maintenir les repères clavier et version immobile.

## 4. Sources & recette

- **Sources vérifiées** : Thomas & Johnston (*The Illusion of Life*, convention métier `[N4]`), Google Material Motion & Apple HIG Motion (`[N3]`), WCAG 2.2 (`2.2.2`, `2.3.1`, `2.3.3` `[N1]`).
- **Recette** : tester à vitesse réelle ×1, ralenti ×4, interruption en cours de trajet et `prefers-reduced-motion: reduce` ; vérifier qu'aucune anticipation ne retarde un bouton principal.
