# 02 — Techniques et recettes sans dépendance

Statut : référentiel Motion design · Skill : ux-motion-design. Toutes les recettes utilisent les jetons de la fiche `01` §3 et prévoient leur version immobile (fiche `03` §1). Les composants déjà prêts de la bibliothèque (`ux-component-library`) sont cités quand ils existent.

## 1. Quel outil pour quel effet

| Besoin | Outil natif | Quand prendre une bibliothèque |
| --- | --- | --- |
| Entrée, sortie, survol | Transition ou `@keyframes` CSS | Jamais |
| Séquence pilotée par le code (étapes, clics) | Web Animations API (`el.animate()`) | Jamais pour quelques éléments |
| Animation liée au défilement | `animation-timeline: scroll()` / `view()` (repli JS si non supporté) | Scènes longues avec de nombreux objets synchronisés : GSAP + ScrollTrigger (licence gratuite à vérifier selon l'usage) |
| Passage d'un état ou d'une page à l'autre | View Transitions API (`document.startViewTransition`, `@view-transition`) | Jamais |
| Déplacement d'un élément dans la mise en page | FLIP (mesurer, inverser, animer `transform`) | Listes réordonnées complexes |
| Illustration animée par un motion designer | — | Lottie ou Rive, avec un repli image fixe |
| 3D réelle | `transform` 3D CSS pour une carte ou un plan | Three.js pour une vraie scène, avec image de repli |

Règle : une bibliothèque se justifie par un besoin, se charge en local (pas de CDN quand le projet doit fonctionner hors ligne), et sa licence est vérifiée. [N5]

## 2. Typographie cinétique : les mots montent dans un masque

L'effet le plus « start-up » et le plus sûr : chaque mot sort d'une fente invisible, avec un léger décalage.

```html
<h1 class="kinetic" data-split>Relancer les bénévoles sans y penser</h1>
```

```css
.kinetic .w { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.08em; }
.kinetic .w > span { display: inline-block; animation: word-up var(--dur-4) var(--ease-out) both; animation-delay: calc(var(--wi) * 45ms); }
@keyframes word-up { from { transform: translateY(105%); } }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
```

```js
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
document.querySelectorAll('[data-split]').forEach((el) => {
  const text = el.textContent.trim().replace(/\s+/g, ' ');
  const words = text.split(' ').map((w, i) => `<span class="w" aria-hidden="true"><span style="--wi:${i}">${esc(w)}</span></span>`);
  el.innerHTML = `<span class="sr-only">${esc(text)}</span>` + words.join(' '); // tout le texte est échappé
});
```

Variantes : par lignes (grands titres courts), par lettres (un seul mot, logo), mot qui change dans une phrase (composant « Mot qui change dans une phrase »). Les lecteurs d'écran lisent le texte entier une fois (span `.sr-only`). Mouvement réduit : pas d'animation, le texte est là.

## 3. Révélations par masque (`clip-path`)

Plus élégant qu'un fondu : l'image ou le bloc se découvre comme un rideau.

```css
@keyframes reveal-left { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
@keyframes reveal-up { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0 0 0 0); } }
@keyframes reveal-circle { from { clip-path: circle(0% at 50% 50%); } to { clip-path: circle(75% at 50% 50%); } }
.reveal { animation: reveal-up var(--dur-4) var(--ease-out) both; }
```

Combiner avec un léger zoom inverse sur l'image (de `scale(1.15)` à `scale(1)`) donne l'effet « caméra ». Un seul masque majeur par écran.

## 4. Tracés SVG qui se dessinent

```html
<path d="…" pathLength="1" class="draw"/>
```

```css
.draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw var(--dur-4) var(--ease-in-out) forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
```

`pathLength="1"` évite de mesurer la longueur du tracé. Usages : schémas, courbes de graphique, soulignement manuscrit, logo. Pour un graphique, le tracé suit l'ordre de lecture des données (de gauche à droite).

## 5. Morphing et transitions de vue

Distinguer la transition entre états et l’entrée en cascade dans la destination. Si les deux sont retenues, laisser le repère commun en dehors de la cascade. Éviter de cumuler le délai de sortie de la page, une attente réseau et une entrée différée. Ne jamais bloquer la navigation pour jouer l’effet. Avec mouvement réduit, rendre la vue finale directement.

Détection et comportement de repli pour une mise à jour dans la même page, lorsque `afficher` rend l’état en cours sans lancer de soumission.

```js
let passage;
function changerDeVue(afficher) {
  passage?.skipTransition();
  passage = undefined;
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    afficher();
    return;
  }
  const courant = document.startViewTransition(() => {
    if (passage === courant) afficher();
  });
  passage = courant;
  courant.ready.catch(() => {}); // Une interruption peut supprimer la capture.
  courant.finished.finally(() => {
    if (passage === courant) passage = undefined;
  });
}
```

Repères techniques [MDN sur les transitions de vue](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) et [le décalage d’animation](https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay).

- **Même page** : `document.startViewTransition(() => mettreAJour())`, avec `view-transition-name` posé **uniquement pendant la transition** puis retiré dans `.finished` (laissé en permanence, `view-transition-name` crée une isolation qui empêche `backdrop-filter` / le verre optique de lire le fond) [N4].
- **Entre pages** : `@view-transition { navigation: auto; }` dans les deux pages, même `view-transition-name` de part et d'autre. Amélioration progressive seulement : la prise en charge entre documents est moins large que dans la même page ([caniuse](https://caniuse.com/cross-document-view-transitions), consulté en décembre 2026).
- **Changement de chapitre** : deux couches plutôt qu'un balayage. La vue sortante reste au-dessus, s'estompe et recule légèrement (`opacity` 1 → 0, `scale` 1 → 0,965, 400 ms environ) ; la vue entrante est déjà en place dessous, opaque, et joue ses propres entrées. Le fond ne disparaît jamais, donc aucun flash.

```js
from.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.965)' }],
  { duration: 420, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' });
```

Retours d'usage [N5] : le balayage horizontal d'une vue entière fait « diaporama des années 2000 » et a été rejeté en soutenance ; les View Transitions ont provoqué des flashs noirs sur certains PC de salle. Pour une présentation, préférer les deux couches en Web Animations et le FLIP (§6) pour les objets qui persistent ; garder les View Transitions pour le web, après test sur les navigateurs visés.

Si un retour ou une nouvelle navigation survient, interrompre l’effet et traiter la dernière destination demandée. Gérer le rejet possible de `ready`, observer le résultat de la mise à jour et nettoyer les ressources même si la transition échoue. Vérifier le focus après Échap en cours d’ouverture. Ne pas rejouer une soumission.

## 6. FLIP : animer un changement de mise en page

1. **First** : mesurer la position de départ (`getBoundingClientRect`).
2. **Last** : appliquer le changement (classe, réordonnancement), mesurer l'arrivée.
3. **Invert** : appliquer un `transform` qui remet visuellement l'élément au départ.
4. **Play** : animer ce `transform` vers zéro.

```js
const first = el.getBoundingClientRect();
changerLaMiseEnPage();
const last = el.getBoundingClientRect();
el.animate([{ transform: `translate(${first.left - last.left}px, ${first.top - last.top}px)` }, { transform: 'none' }],
  { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 400, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' });
```

## 7. Défilement piloté

- **Apparition à l'entrée** : `animation-timeline: view(); animation-range: entry 10% cover 30%;` (composant « Apparition au défilement » pour le repli JS). Les animations pilotées par le défilement sont prises en charge par les navigateurs à jour depuis Firefox 159, octobre 2026 ([web.dev](https://web.dev/blog/web-platform-10-2026)) : garder `@supports (animation-timeline: view())` et un état par défaut visible pour les versions antérieures.
- **Progression** : `animation-timeline: scroll(root)` (composant « Barre de progression de lecture »).
- **Scène épinglée pilotée par le défilement `[N4]`** :
  - `position: sticky` avec échelle normalisée `0 → 1000` pilotant des animations Web (`el.animate`) mises en pause via `.currentTime` et lissage exponentiel réversible ;
  - **une seule animation à étapes (`offset`)** par propriété et par élément (sinon deux animations de `transform` s'écrasent) ;
  - **clavier et ancre** : quand `:focus-visible` touche un élément encore masqué dans la scène, sauter immédiatement à la fin de la scène ; chaque lien du menu pointe vers une ancre de fin de scène (jamais un écran vide), et tout recalculer au redimensionnement ;
  - **sans JS ni mouvement réduit** : ne poser la classe d'activation de scène qu'en présence de JS *et* `prefers-reduced-motion: no-preference`, afin que tout le texte reste lisible et immobile par défaut.
- **Parallaxe** : plans à des vitesses différentes, amplitude réduite sur téléphone, supprimée en mouvement réduit (composant « Parallaxe multicouche »).

Règle : le défilement reste natif. On anime *en fonction* du défilement, on ne le remplace pas.

## 8. Profondeur et 3D légère

- Entrée en profondeur : les couches d'une scène arrivent avec des décalages proportionnels à leur « distance » (`--depth`), la plus lointaine bouge le moins.
- Carte inclinée vers le pointeur (composant « Carte inclinée en 3D »), seulement à la souris.
- `perspective` sur le parent, `transform-style: preserve-3d` seulement quand des enfants doivent garder leur profondeur.

## 9. Chiffres, ambiance et pointeur

- **Compteur** : de 0 à la valeur en 700–1200 ms, courbe de sortie, chiffres tabulaires, valeur finale dans le HTML (composant « Compteur animé »).
- **Ambiance** : un fond qui respire très lentement (20 s et plus par cycle), une seule par écran, sur un écran sans texte à lire ; elle s'arrête au mouvement réduit. Matière tirée du sujet, pas de halos génériques.
- **Pointeur** : un seul élément réagit (bouton magnétique, projecteur sur cartes), jamais toute la page.
- **Graphiques narratifs** — si le tracé guide la lecture, le jouer une fois dans `@media (prefers-reduced-motion: no-preference)` :
  - Courbes / sparklines / pentes : `pathLength="1"` sur `<path>`, `stroke-dasharray: 1` et `@keyframes` `stroke-dashoffset: 1 → 0` (650–850 ms, `ease-out`).
  - Barres / cascade / entonnoir / bullet / empilées : `scaleX` / `scaleY` depuis zéro avec léger décalage (`35–55 ms`) sans rejouer sur `ResizeObserver`.
  - Heatmaps / gaufres / treemaps : fondu + échelle légère balayée colonne par colonne (`--col` / `--i`) ; sous `prefers-reduced-motion: reduce`, état final direct sans animation.

## 10. Reflet animé sur bouton (`button sheen`) [N6]

- Dessiner le reflet en dégradé à bords doux incliné (`skewX(-20deg)`) sur un calque ou pseudo-élément **sous** le libellé (texte en `position: relative; z-index: 1`), découpé par `overflow: clip` sur le bouton — jamais via un filtre SVG `goo` sur le bouton qui déformerait ses coins.
- Vérifier sur **6 images fixes** espacées dans le cycle d'animation (animations mises en pause) que le texte reste net et les coins arrondis intacts.

## 11. Autocollant décollable (`peelable sticker`) [N4]

- **Géométrie animable** : pli découpé par un `clip-path: polygon(...)` à **4 points constants** ; dos papier obtenu par symétrie axiale le long de la droite du pli.
- **Performance à 60 fps** : convertir les illustrations SVG complexes en **WebP** avant le pli (évite au navigateur de redessiner le vectoriel à chaque image), cuire l'ombre dans l'image (pas de `filter: drop-shadow` animé) et lire les bords réels sur pixels opaques.
- **Tactile et clavier** : poser `touch-action: pan-y` pour ne jamais bloquer le défilement au doigt (1er toucher décolle, 2e pose ; appui maintenu permet de glisser) et `Entrée` au clavier pour décoller/recoller.

## 12. Personnage ou mascotte interactif [N1, N6]

- **Réactif, pas en spectacle** : zéro animation en boucle infinie ; réagit aux actions (survol, prise en main, saisie, secousse) par ressort amorti, revient au repos avec `Échap`, et reste totalement fixe sous `prefers-reduced-motion: reduce`.
- **Morphing et synchronisation** : toutes les expressions SVG partagent exactement le même nombre de points dans le même ordre ; synchroniser les états partagés (ex. lunettes retirées) entre occurrences et fournir un **bouton clavier équivalent** (WCAG 2.1.1, 2.2.2).
- **Chorégraphie avec objets** : calculer les points de contact des mains sur le bord réel de chaque objet (masque alpha + matrice de rotation, écart `<= 6 px`, jamais « dans le vide ») et interrompre toute la séquence au premier clic ou appui de l'utilisateur.
