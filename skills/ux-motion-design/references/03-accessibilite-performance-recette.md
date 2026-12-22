# 03 — Accessibilité, performance et recette

Statut : référentiel Motion design · Skill : ux-motion-design.

## 1. Mouvement réduit et confort [N1, N3]

Certaines personnes ressentent des vertiges, des nausées ou des migraines face à certains mouvements : grands déplacements, parallaxe, zoom, rotation, défilement qui ne suit pas le doigt [Head 2015, N3]. Le système d'exploitation transmet leur préférence par `prefers-reduced-motion: reduce`.

| Effet | Version « mouvement réduit » |
| --- | --- |
| Titre mot à mot, révélation par masque, entrée en profondeur | État final directement, ou fondu de 150 ms au plus |
| Parallaxe, zoom, rotation, scène épinglée | Supprimés : scène immobile, liste ou carrousel natif |
| Morphing, transition de vue | Fondu enchaîné court, sans déplacement |
| Compteur | Valeur finale directement |
| Ambiance en boucle | Arrêtée |
| Tracé SVG | Tracé complet directement |

Écrire la règle **globale** et locale au même endroit que l'effet, avec les pseudo-éléments (`*` seul ne coupe pas `::before` ni `::after`) [N3, WCAG 2.3.3] :

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after, ::backdrop {
    animation-duration: 0.01ms !important;
    animation-delay: 0s !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
    scroll-behavior: auto !important;
  }
  .draw { stroke-dashoffset: 0; }
}
```

Sans les deux lignes `-delay`, un titre en cascade avec `animation-fill-mode: both` reste invisible jusqu'à la fin de son délai, même en mouvement réduit (essai dans Chrome, décembre 2026).

Critère vérifiable, sur chaque écran sous `prefers-reduced-motion: reduce`, après une image : `document.getAnimations().filter(a => a.playState === 'running').length === 0`. Une animation terminée avec `fill` reste listée par `getAnimations()` : la compter ne signale pas un mouvement.

Critères WCAG 2.2 concernés :

- **2.2.2 Mettre en pause, arrêter, masquer (A)** : tout mouvement automatique de plus de 5 secondes, présenté en parallèle d'autre contenu, peut être mis en pause, arrêté ou masqué.
- **2.3.1 Pas plus de trois flashs (A)**.
- **2.3.3 Animation issue d'une interaction (AAA)** : une animation déclenchée par une interaction peut être désactivée, sauf si elle est essentielle. `prefers-reduced-motion` est le moyen standard d'y répondre.

## 2. Performance : ce qui coûte et ce qui ne coûte rien

| Propriété animée | Coût | Usage |
| --- | --- | --- |
| `transform`, `opacity` | Faible : traitées par le compositeur, sans recalcul de mise en page | Toujours en premier choix |
| `clip-path`, `filter` légers | Moyen : repeinture de la zone | Révélations, une ou deux à la fois |
| `width`, `height`, `top`, `left`, `margin`, `font-size` | Élevé : recalcul de toute la mise en page à chaque image | À éviter ; FLIP à la place |
| `box-shadow`, `filter: blur()` sur de grandes surfaces | Élevé | Sur un pseudo-élément dont on anime l'opacité |

- `will-change: transform` seulement sur l'élément qui va bouger, juste avant, et retiré après.
- Une animation pilotée par le JS passe par `requestAnimationFrame` et ne lit pas la mise en page (`getBoundingClientRect`) après l'avoir modifiée dans la même image.
- Arrêter ce qui n'est pas visible : `IntersectionObserver`, `document.hidden`.
- Budget : 60 images par seconde, soit environ 16 ms par image ; tester sur un ordinateur modeste et un téléphone d'entrée de gamme, pas seulement sur la machine de développement.
- **3D (`Three.js`) vs 2D illustrée [N4, N6]** : ne proposer de la 3D temps réel que si des modèles soignés et le budget de dépendances existent (sinon préférer une 2D illustrée travaillée, plus qualitative et sans dépendance lourde). Avec `Three.js`, précompiler les shaders à l'avance (`renderer.compileAsync`) pour qu'une lumière ajoutée à l'apparition d'un objet ne fige jamais la page (`> 100 ms`).

## 3. Comportement

- **Interruptible** : une nouvelle action annule ou redirige l'animation en cours, sans attendre sa fin.
- **Premier affichage** : ce qui est déjà visible au chargement ne s'anime pas en boucle d'entrée à chaque visite ; une animation d'ouverture assumée (vitrine, pitch) se joue une fois et rapidement.
- **Lisible pendant** : un texte n'est jamais illisible plus de ~1 s à cause de son animation.
- **Clavier** : un élément qui reçoit le focus est visible tout de suite, même s'il n'a pas encore été « révélé ».

## 3 bis. Inventaire des transitions

Pour un produit entier ou un audit du mouvement, lister **tous** les changements visibles avant d'en régler un seul. Sinon l'accueil est soigné et le reste saute.

| Famille | À relever |
| --- | --- |
| Entre les vues | Aller, retour, lien direct, retour du navigateur, erreur 404 |
| Dans la vue | Onglet, filtre, tri, ajout et retrait dans une liste, repli |
| Au-dessus | Modale, tiroir, menu, message : ouverture **et** fermeture |
| États | Chargement vers contenu, vide, erreur, session expirée, succès |
| Geste | Appui, survol, focus, glisser, interruption |

Par ligne : déclencheur, ce que le mouvement explique, mouvement ou coupe nette, jetons utilisés, version réduite, interruption, statut. **« Immédiat » est une bonne réponse** si elle est choisie. Compter les lignes relevées, traitées et non faites.

## 4. Grille de recette

Chaque ligne avec son statut (Exécuté, Lu dans le code, Simulé, Non fait) et sa preuve.

| # | Test | Méthode |
| --- | --- | --- |
| 1 | Le niveau d'intensité et le système (courbes, durées, signature) sont écrits | Lecture du brief ou des variables CSS |
| 2 | Chaque animation a sa raison dans la partition | Lecture de la partition |
| 3 | Seules les propriétés peu coûteuses sont animées | Lecture du CSS ; onglet Performance des outils du navigateur |
| 4 | Fluidité : pas d'image perdue visible | Enregistrement Performance sur un appareil modeste |
| 5 | Mouvement réduit : état final complet, aucune boucle, aucun parallaxe | Émulation `prefers-reduced-motion` (outils du navigateur, ou `reducedMotion: 'reduce'` avec Playwright) |
| 6 | Interruption : agir pendant une animation ne casse rien | Cliquer ou appuyer vite plusieurs fois |
| 7 | Clavier : le focus rend visible ce qu'il touche | Parcours à la touche Tab |
| 8 | Aucun clignotement > 3 par seconde ; boucles d'ambiance pausables ou arrêtées après 5 s | Observation, lecture du code |
| 9 | Clichés de la fiche `01` §5 absents, ou justifiés par écrit | Relecture des captures côte à côte |
| 10 | Scènes pilotées, tactiles longs et reflets propres | Captures à plusieurs instants (planche contact 375 et 1440 px) ; glisser au doigt simulé par CDP (`Input.dispatchTouchEvent`) ; sans JS et aucune animation en cours en mouvement réduit (§1) via [`assets/verif-mouvement.mjs`](../assets/verif-mouvement.mjs). **Ranger les scripts adaptés dans `scripts/verif/` du dépôt, jamais dans un dossier temporaire** [N4] |

## 5. Sources

- Head, V. (2015). Designing Safer Web Animation For Motion Sensitivity. *A List Apart*.
- W3C (2023). Web Content Accessibility Guidelines (WCAG) 2.2 : critères 2.2.2, 2.3.1 et 2.3.3.
- Head, V. (2016). *Designing Interface Animation*. Rosenfeld Media.
