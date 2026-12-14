---
title: Principes d'animation, langage cinématographique et espace
issues: "#55, #107, #114, #115"
---

# 04 — Principes d'animation, langage cinématographique et espace

Complète `01` (chorégraphie) et `02` (recettes) pour les interfaces expressives, présentations scénarisées et transitions spatiales (`#55`, `#107`, `#114`, `#115`).

## 1. Transposition des principes de l'animation aux interfaces (`[ANIM-01..03]`)

Issus de l'animation traditionnelle (*The Illusion of Life*, Thomas & Johnston [N4]), ces principes s'adaptent aux outils interactifs — sans jamais transformer une action quotidienne en dessin animé :

- **[ANIM-01] À garder systématiquement (`#115`)** [N4] :
  - *Timing & Spacing* : courbes rapides au départ + décélération nette (`ease-out`) pour les réactions directes ; aucune vitesse uniforme mécanique sur les déplacements humains.
  - *Staging* (mise en scène) : diriger l'attention vers un seul changement majeur à la fois pendant que l'arrière-plan s'efface.
  - *Follow-through & Overlapping* : laisser le contenu secondaire arriver `30–60 ms` après son conteneur (et non en un bloc figé), tout en maintenant l'action principale disponible immédiatement.
- **[ANIM-02] À doser avec retenue (`#115`)** [N4] :
  - *Anticipation* : utile uniquement sur un geste ludique ou un glisser-déposer (micro-recul `≤ 60 ms`), **interdite** sur les boutons d'action fréquents où elle passe pour de la latence.
  - *Arcs* : pertinents pour déplacer un objet libre (badge, jeton vers panier), inutiles pour ouvrir une liste ou un menu aligné sur une grille.
- **[ANIM-03] À éviter sur les interfaces utilitaires (`#115`)** [N4] : *Squash & Stretch* caoutchouteux et *Exaggeration* prolongée fatiguent dès la 3e consultation et dégradent la lisibilité des textes.

## 2. Langage cinématographique & repères spatiaux (`[CINE-01..02]`)

- **[CINE-01] Continuité d'axe et raccords (`#55`, `#114`)** [N4] : conserver la direction logique entre deux vues (si la liste est à gauche et le détail à droite, le retour repart vers la gauche ; l'élément commun reste ancré par `view-transition-name` transitoire). Privilégier plan d'ensemble → gros plan (`overview → detail`) plutôt que des coupes sèches sans origine.
- **[CINE-02] Profondeur et confort vestibulaire (`#107`)** [N1]/[N3] : limiter parallaxes, zooms et rotations Z/3D à des amplitudes douces (jamais en plein défilement sur de grands aplats de texte), maintenir un horizon stable et couper tout déplacement spatial dès que `prefers-reduced-motion: reduce` est actif (`ACC-05`) [N1].

## 3. Production motion / vidéo exportable (`#55`)

- Pour enregistrer une séquence propre depuis le navigateur : verrouiller la résolution (`1920×1080` ou mobile `390×844`), utiliser des timings déterministes pilotés par Web Animations API ou horloge contrôlée plutôt que des délais aléatoires, et conserver le mode immobile en repli documentaire.

## Contre-exemples & recette

- **À rejeter** : bouton de validation avec recul de `150 ms` avant envoi ; zoom arrière simultané à un défilement rapide sur tout un écran ; liste qui entre par la droite quand l'utilisateur clique « Retour ».
- **Recette** : couper le mouvement (`prefers-reduced-motion: reduce`) puis rejouer à vitesse ×1 et au ralenti ×4 — vérifier que l'ordre d'apparition reste compréhensible sans blocage clavier ni déplacement désorientant.
