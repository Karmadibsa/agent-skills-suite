# 01 — Principes, système de mouvement et chorégraphie

Statut : référentiel Motion design · Skill : ux-motion-design. Sources au §8.

> **Philosophie directrice** : une interface doit sembler **vivante, continue et réactive, sans que ses animations deviennent un obstacle à son utilisation**. Les préférences d'accessibilité (`prefers-reduced-motion`, WCAG 2.3.3, 2.2.2, 2.3.1 [N1]) priment toujours sur le profil choisi.

## 1. Trois profils d'intensité (à adapter à la direction artistique)

| Profil | Contexte type | Ce que fait le mouvement | Ce qu'on s'autorise |
| --- | --- | --- | --- |
| **Sobre — Utilitaire** | ERP, administration, applications professionnelles, outils métier | Explique un changement d'état, puis s'efface | Fondus et glissements courts (120–240 ms), transitions d'état nettes, zéro décalage bloquant sur saisie ou alerte |
| **Équilibré — Standard** | SaaS, applications mobiles, plateformes interactives | Assure la continuité entre vues et révèle sans ralentir | Transitions de vue, FLIP sur tris/filtres, micro-interactions tactiles, cascades courtes (`<= 340 ms`), ressorts retenus |
| **Expressif — Immersif** | Portfolio, sites créatifs, storytelling, expériences de marque | Porte la direction artistique et orchestre la découverte | Typographie cinétique, masques, tracés SVG, scènes pilotées par le scroll, parallaxe légère (toujours coupée en mouvement réduit) |

> **Important** : un profil **Sobre** n'est pas synonyme de `prefers-reduced-motion` (il garde les repères utiles), et un profil **Expressif** ne justifie jamais une animation bloquante, du scroll hijacking ou une atteinte WCAG `[N1]`.

### Les 16 notions techniques du Motion Design System

| Catégorie | Notion technique | Fonction |
| --- | --- | --- |
| Scroll | **Scroll Reveal** | Apparition progressive d'un élément lors de l'entrée dans le champ |
| Scroll | **Scroll-triggered Animation** | Déclenchement à durée fixe au passage d'un seuil de défilement |
| Scroll | **Scroll-driven Animation** | Progression continue et réversible liée directement à la position de scroll |
| Scroll | **Parallax Scrolling** | Décalage de plans à vitesses distinctes pour un effet de profondeur modéré |
| Scroll | **Scrollytelling** | Narration synchronisée avec le défilement |
| Layout | **Layout Animations** | Réorganisation fluide d'une grille, liste ou panneau sans saut sec |
| Layout | **Shared Element Transitions** | Continuité visuelle d'un objet partagé entre deux vues |
| Interaction | **State Transitions** | Changements d'état animés (onglet, filtre, validation, thème) |
| Interaction | **Micro-interactions** | Retour visuel immédiat aux actions de l'utilisateur |
| Physique | **Spring Animations** | Mouvements naturels régis par rigidité (`Stiffness`) et amortissement (`Damping`) |
| Technique | **FLIP Animation** | Calcul *First–Last–Invert–Play* performant sur `transform` pour animer une disposition |
| Chorégraphie | **Staggered Animation** | Apparition successive et hiérarchisée de plusieurs éléments (`<= 6–8`) |
| Chorégraphie | **Assembly Animation** | Construction progressive d'un composant (contours, repères, données) |
| Chorégraphie | **Enter/Exit Animations** | Apparition et disparition distinctes (`sortie ≈ 60 %` de l'entrée) |
| Continuité | **Interruptible Motion** | Animation immédiatement interrompue ou redirigée si l'utilisateur agit |
| Continuité | **Reversible Motion** | Animation symétrique et propre au retour comme en sens inverse |

Choisir le niveau selon le public et la préférence déjà exprimée. Pour une exploration demandée, comparer les trois intensités sur le même contenu. Pour une réalisation courante, proposer le geste utile et son alternative immobile si la décision est ouverte. Une même vitrine peut réserver une entrée expressive à l’affiche et garder le formulaire immédiat. [N5]

## 2. Principes d'animation, adaptés à l'écran

Les principes de l'animation traditionnelle [Thomas & Johnston 1981], repris pour l'informatique [Lasseter 1987 ; Chang & Ungar 1993], se réduisent à l'écran à ceux-ci :

| Principe | À l'écran | Erreur fréquente |
| --- | --- | --- |
| **Ralenti d'entrée et de sortie** | Un élément qui entre décélère (il « arrive ») ; un élément qui sort part vite et dure moins longtemps que l'entrée | Une courbe linéaire ou `ease-in` sur une apparition : l'élément semble mou ou en retard |
| **Anticipation** | Un léger recul ou une ombre avant un grand mouvement prépare l'œil | L'anticipation sur chaque bouton : tout paraît hésitant |
| **Chevauchement** | Les parties d'un même objet n'arrivent pas au même instant (titre puis sous-titre, 60–120 ms d'écart) | Tout apparaît en bloc : effet « diapo PowerPoint » |
| **Mise en scène** | Un seul centre d'intérêt bouge à la fois ; le reste attend ou s'atténue | Trois animations simultanées qui se disputent l'attention |
| **Arcs** | Les grands déplacements suivent une courbe, pas une ligne droite | Des trajectoires droites qui font mécanique |
| **Exagération mesurée** | Un dépassement de 2 à 5 % (ressort) donne de la vie à un élément tactile | Des rebonds partout : effet jouet |
| **Constance d'objet** | Un objet qui change de place ou de forme reste identifiable pendant le changement | Un fondu enchaîné quand un morphing raconterait la continuité [Heer & Robertson 2007] |

Une animation aide quand elle montre un changement que le public doit comprendre et qu'elle reste assez simple pour être suivie ; sinon, une image fixe fait aussi bien [Tversky 2002, N2].

## 3. Les 10 paramètres du Motion Design System & technologies

Standardiser ces 10 paramètres à l'échelle de l'application garantit une signature cohérente :

| Paramètre | Fonction | Sobre (Utilitaire) | Équilibré (Standard) | Expressif (Immersif) |
| --- | --- | --- | --- | --- |
| **Duration** | Durée d'exécution | `120–220 ms` | `200–420 ms` | `320–900 ms` |
| **Easing** | Accélération et décélération | `--ease-out` serré | `--ease-out` / `--ease-in-out` | Courbes asymétriques expressives |
| **Delay** | Délai de déclenchement | `0 ms` (réponse directe) | `0–60 ms` ciblé | `0–180 ms` scénarisé |
| **Stagger** | Décalage entre éléments | `0 ms` ou `20 ms` (max 3) | `35–55 ms` (max 6) | `50–80 ms` (plafonné sous 600 ms) |
| **Amplitude** | Intensité du déplacement/échelle | `4–8 px` / fondu | `10–18 px` / zoom subtil | `20–40 px` / masques amples |
| **Direction** | Sens dominant du déplacement | Sur place ou `4–6 px` vertical | Cohérent avec l'ordre de lecture | Spatialisé (avant/retour orienté) |
| **Stiffness** | Rigidité du ressort | Très élevée / sans rebond | Moyenne à ferme (dépassement <= 3 %) | Souple et vivante (dépassement <= 6 %) |
| **Damping** | Amortissement de l'oscillation | Critique (0 rebond) | Équilibré (1 micro-pose) | Amorti sans oscillation infinie |
| **Interruptibility** | Interruption si action utilisateur | Toujours immédiate (`100 %`) | Toujours interruptible (`skipTransition` / WAAPI) | Toujours interruptible |
| **Reversibility** | Inversion propre au retour | Symétrique rapide | FLIP ou View Transition aller/retour | Séquence réversible au scroll ou retour |

### Technologies à évaluer (aucune bibliothèque imposée)

Le choix dépend du besoin réel, de la compatibilité cible et des performances (voir la matrice détaillée en fiche `05`) :

| Technologie | Utilisation principale | Référence |
| --- | --- | --- |
| **CSS Animations** | Animations natives GPU, transitions d'état et `Scroll-driven Animations` | [MDN Scroll-driven Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations) |
| **Intersection Observer** | Déclenchement précis à l'apparition (`Scroll Reveal` / `Scroll-triggered`) | API DOM native sans dépendance |
| **View Transition API** | `Shared Element Transitions` et continuité fluide entre vues/routes | [MDN View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) |
| **Web Animations API (WAAPI)** | Pilotage JS natif interruptible et technique FLIP | API navigateur native (`Element.animate()`) |
| **Motion** | Orchestration layout, ressorts et transitions en écosystème React/JS | [motion.dev · Layout Animations](https://motion.dev/docs/react-layout-animations) |
| **GSAP** | Chorégraphies longues et timelines complexes multi-cibles | [gsap.com](https://gsap.com/) |

### Courbes CSS de base

```css
:root {
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);     /* entrées : arrive vite, se pose longuement (expo) */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);  /* déplacements d'un point à un autre, morphing */
  --spring: cubic-bezier(0.34, 1.3, 0.64, 1);     /* dépassement d'environ 3 % : petits éléments tactiles, jamais un bloc de texte */
  /* 2e valeur 1.4 : environ 5 % (profil expressif) ; 1.56 : environ 10 %, effet jouet */
}
```

Repères publiés : Material Design 3 propose par exemple une courbe « emphasized decelerate » `cubic-bezier(0.05, 0.7, 0.1, 1)` pour les entrées et des familles de durées courtes (50–200 ms), moyennes (250–400 ms), longues (450–600 ms) et très longues (700–1000 ms) [Material Design 3, N4, à revérifier sur m3.material.io avant de citer].

### Durées

| Jeton | Valeur | Usage |
| --- | --- | --- |
| `--dur-1` | 150 ms | Survol, appui, changement d'état d'un contrôle |
| `--dur-2` | 300 ms | Apparition d'un élément, ouverture d'un menu |
| `--dur-3` | 400 ms | Transition de vue, morphing, révélation d'un bloc (jusqu'à 600 ms en profil expressif) |
| `--dur-4` | 700–1000 ms | Titre d'ouverture, tracé d'une ligne : profil expressif et présentations seulement |

Plus l'objet est grand ou plus il parcourt de distance, plus la durée s'allonge ; un mouvement d'interface reste le plus souvent entre 100 et 500 ms [Laubheimer 2020, N3]. Les présentations et les ouvertures de page s'autorisent plus long, parce que le public n'attend pas pour agir.

### Décalage (stagger)

Quand la personne dit « l’écran se construit », identifier d’abord ce qui change. Plusieurs effets peuvent coexister.

| Ce qu’on perçoit | Terme français | Terme anglais |
| --- | --- | --- |
| Le titre, la synthèse puis les actions arrivent dans l’ordre de lecture | Entrée en cascade, apparition décalée | Staggered animation, stagger, cascade reveal |
| Un objet dépasse légèrement sa taille finale avant de se poser | Dépassement, effet ressort | Overshoot, spring easing |
| Une forme ou une valeur se remplit en suivant le récit | Construction progressive | Progressive build, draw-on, count-up |
| La vue sortante cède la place à la suivante sans coupure | Transition de vue | View Transitions, route transition |
| Une miniature devient le détail du même objet | Transformation d’un élément partagé | Shared element transition, morphing |

Pour explorer le geste, proposer une maquette rejouable avant intégration sur les blocs réels de chaque écran. Conserver les données de départ et offrir des commandes indépendantes pour la cascade, le ressort et le remplissage. Comparer à vitesse réelle puis au ralenti ×4. Rejouer aussi la sortie et interrompre au milieu. Une demande de vocabulaire seule ne nécessite aucune maquette.

Exemple [N5] pour un écran mobile. Garder la navigation fixe, décaler trois groupes de 50 ms, les faire entrer sur 240 ms et réserver le dépassement de 2 % au repère sélectionné. Durée totale de 340 ms, à viser sous 600 ms dans ce contexte. Au retour, le détail se replie vers le repère. Pour une consultation répétée, afficher les valeurs immédiatement. Ne pas rejouer le montage au rafraîchissement. Les commandes répondent dès le départ. Préférer transform et opacity, supprimer les déplacements et délais en mouvement réduit.

- 30–60 ms entre des mots, 60–120 ms entre des blocs, jamais plus de 6 à 8 éléments décalés d'affilée : au-delà, le dernier arrive trop tard.
- Le décalage n'aide pas à suivre des objets qui bougent ensemble [Chevalier et al. 2014, N2] : il sert le rythme de lecture, pas la compréhension. Le garder court.

### Signature

Un geste propre au projet, réutilisé avec logique : un masque qui monte, un balayage d'une couleur de la marque, un tracé qui dessine les formes, un mot qui pivote. Il ouvre les chapitres et les moments forts, pas chaque élément.

## 4. Chorégraphie : écrire la partition

Pour chaque écran ou diapo, une ligne par élément animé :

| Ordre | Élément | Effet | Début | Durée | Courbe | Raison |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Titre | Mots qui montent dans un masque | 0 ms | 900 ms | `--ease-out` | Ouvre le chapitre |
| 2 | Visuel produit | Masque circulaire depuis le centre | 250 ms | 900 ms | `--ease-out` | Montre l'objet dont on parle |
| 3 | Chiffre clé | Compteur | au clic | 700 ms | `--ease-out` | Le chiffre arrive quand l'orateur le dit |

Règles :

- **Hiérarchie** : le plus important bouge en premier et le plus franchement ; le secondaire suit, plus court, plus petit.
- **Une direction dominante** par écran (tout monte, ou tout vient de la gauche) ; une direction contraire signale une rupture.
- **Entrées longues, sorties courtes** : on regarde arriver, on ne regarde pas partir (sortie ≈ 60 % de la durée d'entrée).
- **Continuité entre écrans** : quand un objet est présent avant et après, il morphe au lieu de disparaître.

## 5. Ce qui fait « généré par IA » (à éviter, à tous les niveaux)

| Cliché | Pourquoi ça se voit | À la place |
| --- | --- | --- |
| Tout apparaît en fondu vers le haut, avec le même délai, sur toute la page | Aucun rythme, aucune hiérarchie | Une partition : le titre ouvre, le reste suit selon son importance |
| Halos violets ou bleus flous qui flottent en fond | Signature des gabarits génériques | Un fond uni, ou une matière tirée du sujet (papier, plan, photo) |
| Dégradé de texte animé sur les titres | Effet sans propos, lisibilité réduite | Une couleur pleine ; le mouvement sur la forme, pas sur la teinte |
| Rebonds et ressorts sur tous les éléments | Effet jouet, fatigue | Le ressort réservé à un petit élément qu'on touche |
| Curseur personnalisé, traînées, particules | Gêne l'usage, rien à dire | Rien, ou un effet de pointeur sur un seul élément (fiche `02`) |
| Défilement détourné (la page ne défile plus normalement) | Perte de contrôle, nausée possible | Défilement natif, scènes épinglées courtes et annoncées |
| Animation en boucle sur un texte à lire | Lecture impossible | Une boucle seulement en ambiance, lente, sur un écran de respiration |

## 6. Choisir le niveau : la question à poser

À poser seulement si ni la demande ni le projet ne le disent :

« Pour ce projet, vous voulez plutôt :
1. **sobre** (le mouvement aide à comprendre, presque invisible),
2. **équilibré** (transitions entre vues et retours soignés),
3. **expressif** (titres animés, révélations, mise en scène d'ouverture) ? »

## 7. Poids physique, amorti et lisibilité sur fond animé

Idées reformulées et créditées (*Dinggao*, `@VaneAILab` & *Liquid Glass*, `https://liquidglass.onemorethink.dev/docs`) :

- **Amorti et poids physique** : un élément qui suit le pointeur (magnétique, jauge, curseur) utilise un amorti exponentiel (*damping*) ou une courbe à ressort légère plutôt qu'une transition linéaire ou sèche, sans sauter sur un geste rapide ; au relâchement, retour fluide vers l'état de repos (désactivé sous `prefers-reduced-motion`).
- **Référence physique avant le vecteur** : partir d'un objet matériel réel (pied à coulisse, cadran, fader, verre réel avec réfraction sur les bords) traduit sobrement en vectoriel plat ou verre optiquement maîtrisé plutôt qu'en flou plastique.
- **Lisibilité protégée sur fond mouvant** : tout texte posé sur une surface animée ou réfractive conserve un voile ou halo sombre discret garantissant un contraste >= 4,5:1 [N1].
- **Un geste physique par type de widget** : molette à crans et inertie douce, timeline continue, graphe qui pousse depuis sa base zéro, sélecteur à indicateur glissant — ne jamais appliquer la même transition fade générique à tous les widgets (veille `ui-motion` : outil externe non encore audité, licence et code à vérifier avant usage).

### Défilement : piloté vs déclenché à durée fixe [N2, N3]

Pour ne pas couper un geste en plein vol quand la personne défile vite, choisir explicitement le mode selon la nature de l'animation :

| Type de geste | Mode à choisir | Comportement | Règle d'usage |
| --- | --- | --- | --- |
| **Continu / progression** (décor, texte progressif, barre d'avancement, parallaxe légère) | **Piloté** (*scrubbed* sur position) | Suit le défilement avec lissage réversible | S'inverse en remontant ; ne jamais piéger le focus |
| **Geste à début et fin** (coller, tamponner, poser un objet, cliquer) | **Déclenché à durée fixe** (`700–800 ms`) | Le défilement **déclenche** l'animation complète ; remonter **annule** | Un seul objet déclenché à la fois, toujours interruptible |

### Règle anti-répétition [N6]

- Dès qu'un même effet s'applique à **plus de 5 éléments** d'une page, prévoir **au moins 3 variantes** qui tournent (angle d'accroche, rythme, geste d'entrée : ex. lissé, plaqué, accroché puis redressé, glissé puis pressé).
- **Amplitude minimale lisible** : démarrer par la plus petite déformation perceptible (profondeur de pli `<= 20 %` de l'objet, grossissement `<= 1,15` plutôt que `1,5`) et n'augmenter que si l'effet disparaît à l'œil.

### Mouvements « appli mobile » proposés d'office en niveau expressif [N6]

Sur une application mobile au niveau `expressif`, la partition propose d'office au propriétaire (toujours avec sa version immobile) :
1. **Entrée par étapes** (`stagger`) à l'arrivée sur chaque écran clé ;
2. **Glissement suivi du doigt** pour tout contenu découpé en pages (semaines, mois, fiches), avec boutons Précédent/Suivant équivalents ;
3. **Signal discret ponctuel** sur l'action principale uniquement si l'écran risque de laisser hésiter.

## 8. Sources

- W3C WCAG 2.2 — Critères 2.3.3 (*Animation from Interactions*), 2.2.2 (*Pause, Stop, Hide*) et 2.3.1 (*Three Flashes*).
- MDN Web Docs — [CSS Scroll-driven Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations), [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API), Web Animations API & Intersection Observer.
- Chang, B.-W. & Ungar, D. (1993). Animation: From cartoons to the user interface. *Proc. UIST '93*, 45–55.
- Chevalier, F., Dragicevic, P. & Franconeri, S. (2014). The not-so-staggering effect of staggered animated transitions on visual tracking. *IEEE TVCG*, 20(12), 2241–2250.
- Heer, J. & Robertson, G. (2007). Animated transitions in statistical data graphics. *IEEE TVCG*, 13(6), 1240–1247.
- Lasseter, J. (1987). Principles of traditional animation applied to 3D computer animation. *SIGGRAPH Computer Graphics*, 21(4), 35–44.
- Laubheimer, P. (2020). Executing UX Animations: Duration and Motion Characteristics. Nielsen Norman Group.
- Material Design 3 — Motion: easing and duration (m3.material.io), à revérifier avant citation.
- Thomas, F. & Johnston, O. (1981). *The Illusion of Life: Disney Animation*. Abbeville Press.
- Tversky, B., Morrison, J. B. & Betrancourt, M. (2002). Animation: can it facilitate? *International Journal of Human-Computer Studies*, 57(4), 247–262.
