# 01 — Direction artistique et animations

Statut : référentiel Présentations · Skill : presentation-html. Pour l'identité visuelle complète, voir aussi `ux-art-direction` (section « Signature propre ») ; pour les graphiques, `ux-dataviz-admin`. Les sources citées entre crochets `[Auteur année]` sont détaillées au §11 (références vérifiées en ligne le 2 décembre 2026).

## 1. Brief de direction artistique (avant le premier CSS)

Le starter fournit un moteur et un thème **provisoire et neutre** (`data-theme="a-remplacer"`). On ne le « recolore » pas : on le remplace. Avant d'écrire la moindre règle CSS, rédiger un brief de cinq lignes et le faire valider avec la maquette initiale (SKILL.md, étape 3b) :

| Ligne du brief | Exemple |
| --- | --- |
| Registre ancré dans le sujet | « Carnet de terrain associatif » plutôt que « SaaS sombre » |
| Référence de mise en page | éditorial papier ou suisse, studio produit, plan technique (blueprint), magazine de data-journalisme… |
| Palette | 3 à 4 couleurs + **un** accent, avec son rôle (« l'accent marque le chiffre à retenir ») |
| Typographie | deux polices au plus, embarquées en WOFF2 (titres / texte) |
| Procédé de signature | un motif, une forme ou une mascotte tirés du sujet, utilisés avec logique |

Pourquoi c'est décisif : le public juge l'apparence en une fraction de seconde, avant de lire [Lindgaard 2006], et un style générique se reconnaît immédiatement. [N3 pour le jugement rapide ; N5 pour le choix du registre]

Règles permanentes :

- **Palette restreinte** et **un seul accent**, réservé à ce qui doit attirer l'œil *à ce moment-là* (le chiffre, l'étape en cours). Un seul accent ne veut pas dire « un mot coloré dans chaque titre ».
- **Icônes** : SVG d'une seule bibliothèque (Lucide, Heroicons, Phosphor, Tabler… en vérifiant la licence), embarquées, en `currentColor`. Jamais d'emoji ni de symbole typographique (✓, ✕, ▶) en guise d'icône.
- **Fond clair ou sombre : un choix de salle, pas un style.** À l'écran, le texte sombre sur fond clair se lit mieux [Piepenbrock 2013, N2]. Une salle très obscure peut justifier un fond sombre (moins d'éblouissement) : le décider après le test du projecteur, en le notant dans le brief [N5].
- **Cohérence des styles de base, variété des compositions** : les couleurs, polices, espacements et composants restent les mêmes partout ; la composition spatiale, elle, change d'une diapo à l'autre (§3).

## 1 bis. Une identité tirée du sujet (ce qui fait une présentation mémorable)

Les présentations que leur équipe juge les meilleures partagent une chose : on ne pourrait pas les réutiliser pour un autre sujet. Leur identité sort du produit ou du terrain, pas d'un gabarit. Exemple observé sur un projet d'assistant budgétaire, jugé de loin la meilleure soutenance de son équipe [N5, retour terrain] :

| Procédé | Dans l'exemple | Pourquoi ça marche |
| --- | --- | --- |
| **Palette du produit** | Les couleurs de l'application elle-même (vert profond, papier crème, un accent moutarde), reprises à l'identique | Le public voit le produit avant de le comprendre |
| **Un personnage** | La mascotte du produit, présente sur la couverture, qui réapparaît aux moments clés et « répond » sur la diapo de démo | Un fil rouge visuel et une touche d'humour, sans décor |
| **Du vrai, en grand** | Captures réelles de l'application, en perspective légère ou en plein cadre, jamais d'illustration générique | Crédibilité immédiate : la preuve est le visuel |
| **Des personnes** | Trois profils de foyers avec une citation chacun (« Il me reste combien pour finir le mois ? ») | Le besoin devient concret en trois secondes |
| **Une thèse en question / réponse** | La question posée au début, la réponse « Oui, avec des limites » à la fin, avec les chiffres mesurés | Le public sait où l'on va et se souvient de la conclusion |
| **L'honnêteté comme style** | Objectifs non atteints affichés, une diapo « ce qu'il reste à prouver » | La confiance du jury monte au lieu de baisser |
| **Un système de repères** | Petite étiquette de section sur chaque diapo, même place, même style | Un repère qui fait système n'est pas un cliché : c'est l'étiquette sporadique qui en est un |

À faire au brief : lister ce que le sujet offre de **propre** (couleurs, formes, objets, personnages, matières, captures, lieux) et en tirer la palette, le motif de signature et les visuels. Si le sujet n'offre rien, le dire et choisir un registre éditorial assumé plutôt qu'un thème « tech » par défaut.

## 2. Anti-slop : clichés interdits par défaut

Ces procédés signalent un gabarit généré, sans servir l'idée. Le décor qui ne porte pas le propos dégrade la compréhension (principe de cohérence et « détails séduisants » [Mayer 2020 ; Harp & Mayer 1998, N2]), et les diaporamas courants enfreignent souvent des principes psychologiques de base que même un public attentif ne sait pas nommer [Kosslyn 2012, N2].

| Interdit par défaut | À la place |
| --- | --- |
| Fond en grille de points, halos néon ou violets flous, dégradés décoratifs | Un fond uni ; une texture seulement si elle vient du sujet (papier, plan) |
| Grilles 2×2 ou 3×2 de cartes identiques à coins arrondis, avec icône en pastille | Une liste typographique, un schéma, ou une diapo par élément |
| Fausses fenêtres macOS (trois points colorés) autour des captures | La capture nue, cadrée et mise à l'échelle, ou dans un vrai cadre d'appareil si le support compte |
| Étiquette en petites majuscules (« kicker ») au-dessus de chaque titre | Le titre-assertion seul ; un repère de section seulement s'il fait système (chapitres) |
| Un mot du titre en couleur d'accent sur chaque diapo | **3 titres au plus par deck** contiennent un mot coloré [N6] |
| Boutons, pilules et badges à reflet ou à halo | Rien : l'écran projeté n'a pas de bouton |
| Animations en boucle (flottement, pulsation, rotation) sur le contenu | Un mouvement déclenché par l'orateur (§5) ; en registre éditorial ou spectaculaire, une ambiance lente seulement sur une diapo de respiration (fiche `04`) |
| Illustrations génériques : 3D isométrique façon banque d'images, rayons et cartons « clipart », personnages vectoriels sans visage | Une capture réelle, une photo du terrain, ou une 3D qui représente le terrain lui-même (§9) |
| Interface d'application posée sur une diapo : pastilles, curseurs, onglets de simulateur, tableaux denses | L'état qui compte, en image fixe et en grand ; le simulateur en annexe ou en démo |
| Trait doré ou lumineux sous une phrase, filet dégradé décoratif | Rien, ou un filet uni qui délimite vraiment quelque chose |
| Petit titre en haut à gauche et un grand blanc dessous | La preuve à l'échelle de la scène (§3) ; un blanc voulu se compose, il ne reste pas par défaut |
| Diapo finale « Merci. Place à vos questions. » seule | Le message clé, les noms et l'accès aux annexes (fiche `00` §6) |

Une exception se justifie dans le brief (« la grille de points évoque le papier millimétré de l'ingénieur »), jamais par défaut. [N5]

## 3. Rythme spatial : varier les compositions

Répéter la même structure sur toutes les diapos (étiquette + titre + grille dessous) produit l'effet « template ». Varier la composition aide aussi le public à repérer qu'on change d'idée (segmentation [Mayer 2020, N2]). Archétypes disponibles dans le starter :

| Archétype | Usage | Exemple dans `starter.html` |
| --- | --- | --- |
| Titre + visuel à fond perdu | Couverture, mise en contexte | 01 |
| Plein cadre (photo, capture produit) | Respiration, preuve par l'image | 02 |
| Grand chiffre seul, sans boîte | Respiration, le chiffre à retenir | 03 |
| Graphique pleine largeur | Comparaison, tendance | 04 |
| Schéma natif à focus progressif | Fonctionnement, architecture | 05 |
| Rangée de chiffres clés | Résultats | 06 |
| Phrase seule centrée (« manifeste ») | Respiration, transition de chapitre, démo | 07 |
| Frise proportionnelle au temps | Trajectoire, planning | 08 |
| Deux visuels côte à côte | Avant / après, plan B | A2 |

Règles [N6, seuils à valider à l'usage] :

- Le plan visuel (colonne « Composition » du fil, fiche `00` §2) attribue un archétype à chaque diapo **avant** le montage.
- **Jamais 3 diapos principales consécutives avec la même composition** (contrôlé par `deckAudit()`).
- Au moins **4 compositions distinctes** et **2 diapos de respiration** (plein cadre, grand chiffre, phrase seule) par tranche de 10 diapos.

### Échelle

Une diapo se compose à l'échelle de la scène 1920 × 1080, pas comme une page web : la preuve (chiffre, capture, schéma) occupe la majeure partie de la surface, le titre-assertion se lit en un regard. Repères [N6, à valider à l'usage] : titres 60 à 96 px, chiffres clés 120 à 360 px, captures sur au moins la moitié de la largeur ; `deckAudit()` signale les diapos de contenu dont tout tient dans le haut.

## 4. Contraintes du vidéoprojecteur [N3]

Un projecteur délave les couleurs et réduit le contraste :

- texte courant d'au moins **28 px** sur la scène 1920 × 1080, légendes et sources d'au moins **24 px**, titres d'au moins 56 px, chiffres clés de 96 px et plus, **y compris dans les schémas SVG** (taille réellement rendue, contrôlée par `deckAudit()`) ;
- contraste élevé (viser 7:1 pour le texte), éviter les gris clairs sur blanc et les graisses fines ;
- marges de sécurité de 64 px : les bords sont parfois coupés (sauf visuel volontairement à fond perdu) ;
- scène fixe **1920 × 1080 px** mise à l'échelle par le moteur : ce qui tient à cette taille tient sur tous les écrans.

## 5. Animations au service de l'attention

Une animation aide quand elle montre un changement que le public doit comprendre, et qu'elle reste assez simple pour être suivie ; sinon une image fixe fait aussi bien [Tversky 2002, N2]. D'où :

| Type | Usage | Règle |
| --- | --- | --- |
| Étapes (`data-beat`) | Dévoiler un point au moment où l'orateur en parle (segmentation) | Une flèche = une étape ; le script indique « [clic 2] » |
| Focus progressif (`.focus` + `data-f`) | Commenter un schéma nœud par nœud (signalement) | Le nœud commenté reste net, les autres passent à 25 % d'opacité ; une étape de plus rend la vue d'ensemble |
| Apparition à l'arrivée (`data-r`) | Ordre de lecture d'une diapo dense | Décalage de 40 à 80 ms, 450 ms au plus ; l'échelonnement n'améliore pas le suivi des objets [Chevalier 2014, N2] : le garder court et rare |
| Compteur (`data-count`) | Un chiffre clé monte jusqu'à sa valeur | Déclenché par une étape, jamais en boucle ; chiffres tabulaires |
| Morphing (§6) | Un même objet change de place ou de taille entre deux diapos | Voir §6 |

Courbes : sortie franche (`cubic-bezier(0.23, 1, 0.32, 1)`) pour les entrées, jamais `ease-in` pour une apparition. En registre éditorial ou spectaculaire, le moteur ajoute titres animés, masques et profondeur (fiche `04`). Aucune animation ne bloque la navigation : une flèche passe toujours à l'étape suivante. **Aucune animation en boucle infinie sur le contenu** (contrôlé par `deckAudit()`).

## 6. Transitions : morphing dans un bloc, coupe franche entre chapitres

Garder visible l'identité d'un objet pendant qu'il change (« constance d'objet ») aide le public à suivre ce qui se passe, à condition que la transition soit simple et assez lente pour être suivie [Heer & Robertson 2007, N2]. Le moteur anime les transitions en Web Animations, sans View Transitions (qui ont provoqué des flashs noirs sur des PC de salle) : la diapo sortante reste au-dessus et s'estompe, la nouvelle est déjà en place dessous, le fond de scène ne disparaît jamais.

| Situation | Transition | Pourquoi |
| --- | --- | --- |
| Diapo suivante **du même bloc** | La sortante s'estompe (220 ms) ; les objets `data-morph` glissent de leur ancienne place à la nouvelle (FLIP, 640 ms) | Continuité : on développe la même idée |
| **Changement de bloc**, registre sobre | Coupe franche | Rupture voulue : nouveau chapitre |
| **Changement de bloc**, registres éditorial et spectaculaire | La sortante s'estompe et recule légèrement (420 ms) pendant que la nouvelle joue ses entrées | Rupture lisible sans effet « diaporama » ; **aucun balayage horizontal** |
| `data-transition="cut"` | Coupe franche, dans tous les registres | Changement de registre (clair ↔ sombre, plein cadre) |

Patron de morphing (« Magic Move ») : donner le même `data-morph` à **un objet** présent sur deux diapos consécutives du même bloc (l'ancienne écriture `style="view-transition-name: …"` reste acceptée).

```html
<!-- Diapo 03 : le chiffre seul, en très grand -->
<p class="big"><span data-morph="chiffre">3 h</span></p>
<!-- Diapo 04 : le même chiffre devient l'étiquette de la barre -->
<span class="val" data-morph="chiffre">3 h</span>
```

Règles :

- Morpher un **objet** : capture produit, chiffre clé, nœud de schéma, repère de section. Pas un titre vers un autre titre.
- Un nom n'existe qu'une fois par diapo ; jamais de `data-r` sur un élément qui morphe (l'apparition masquerait le raccord).
- Quand un objet persiste d'une diapo à la suivante, il morphe : viser au moins **2 raccords** dans un deck de 10 diapos ou plus [N6].
- Avec `prefers-reduced-motion`, la diapo change sans animation. Le script de recette (fiche `03` §5) vérifie qu'aucune transition ne laisse l'écran vide ; les jouer aussi sur le PC de soutenance.

## 7. Schémas : redessiner, jamais coller un PNG de document

Une figure conçue pour une page A4 (Word, PDF, Mermaid exporté) est trop dense pour un projecteur, casse la cohérence graphique et ne peut pas être dévoilée par étapes.

- **Redessiner nativement** en SVG ou HTML dans la scène 16:9, avec la typographie du deck (≥ 28 px dans les nœuds, ≥ 24 px pour les libellés secondaires).
- **3 à 5 blocs** au plus par schéma : au-delà, le public ne les garde plus en tête en même temps [Cowan 2001, N2]. Un schéma plus riche se découpe en plusieurs diapos ou passe en annexe.
- **Focus progressif** (`.focus` + `data-f`) : chaque étape éclaire le nœud commenté [Mayer 2020, signalement, N2].
- Image matricielle réservée aux **captures réelles et photos**. Exception : quand la figure d'origine *est* la preuve (graphique d'un article cité, document scanné), la garder, recadrée sur la partie utile, avec sa source.
- En PDF et avec le mouvement réduit, l'état final affiche tous les nœuds à pleine opacité.

## 8. Graphiques honnêtes

Le choix du graphique suit la précision de lecture : une position sur une échelle commune (barres, points) se compare mieux qu'une longueur sans base commune, un angle ou une surface (camembert, bulles) [Cleveland & McGill 1984, N2].

| Donnée | Encodage | À éviter |
| --- | --- | --- |
| Catégories à comparer | **Barres horizontales** triées, étiquetées directement (libellés français souvent longs) [N4, convention de dataviz] ; ou barres verticales **fines** | Colonnes très larges en « blocs », 3D, camembert à plus de 3 parts |
| Évolution d'une quantité | Ligne sur un axe du temps proportionnel | Barres pour une série longue |
| Chronologie, jalons | **Ligne horizontale**, positions proportionnelles aux dates | Courbe montante : elle suggère une hausse qui n'existe pas |
| Un chiffre clé | Le chiffre en grand, avec unité et source | Jauge ou compteur décoratif |

Règles :

- Axe des barres à zéro ; unité et source écrites ; **un seul message par graphique, dit dans le titre**.
- Encre utile : retirer quadrillage lourd, bordures, ombres, légende séparée quand l'étiquetage direct suffit [Tufte 2001, N3]. Nuance : un habillage lié au sujet peut aider la mémorisation sans nuire à la lecture [Bateman 2010 ; Borkin 2013, N2] ; ce qui est interdit, c'est l'habillage qui **déforme** les données (pente décorative, perspective, axe tronqué).
- L'animation suit l'ordre de lecture (barres qui poussent depuis zéro, ligne qui se trace) ; avec le mouvement réduit, l'état final s'affiche directement.
- SVG ou HTML/CSS embarqués, sans bibliothèque externe, générés depuis les données par une seule fonction (même source que le titre et le simulateur).
- Graphiques qui aident à décider (cascade, fourchette bas–central–haut, sensibilité avec point de bascule calculé, rupture d'axe datée) : recettes de `ux-dataviz-admin`, fiche `10`.

## 9. 3D, Canvas et écran propre

### Quand la 3D a le droit d'exister [N2 perception ; N5]

- **Pour une métaphore du terrain**, pas pour décorer : le rayon du magasin dont on parle, le produit physique, un bâtiment. Une même scène 3D ne se recycle pas pour trois idées différentes.
- **Jamais pour une quantité** : une hauteur ou un volume en perspective se lit mal [Cleveland & McGill 1984]. Si la 3D montre des quantités, c'est un isotype avec son échelle écrite (« 1 emplacement rouge ≈ 5 000 unités »), et les montants restent à côté, en 2D, axe à zéro.
- **3D en CSS** pour une carte ou un plan incliné ; jamais comme effet par défaut sur une capture d'écran.

### Recette technique d'une scène Canvas hors ligne [N4]

- Résolution du canvas = taille dans la scène × échelle de la scène × `devicePixelRatio`, sinon l'image est floue au projecteur.
- Dessiner par couches (fond, structure, objets, avant-plan, étiquettes) plutôt que par profondeur seule : moins d'erreurs de recouvrement.
- Fond transparent et fondu par masque sur les bords, pour ne pas créer une « carte » grise posée sur la diapo.
- Texte dessiné dans le canvas ≥ 26 px en coordonnées de scène : `deckAudit()` ne le mesure pas, la planche contact le vérifie (fiche `03` §7).
- Le canvas lit `prefers-reduced-motion` et saute à l'état final ; image fixe de repli si le contexte graphique échoue ; vignette du sommaire copiée par `toDataURL` (le moteur le fait).

### Écran propre

- Avec `prefers-reduced-motion`, toutes les diapos s'affichent dans leur état final.
- Rien de parasite sur l'écran projeté : aucun bouton flottant, curseur masqué après 2,5 s d'inactivité.

## 10. Critères de recette

| Critère | Méthode |
| --- | --- |
| Le thème provisoire du starter est remplacé (`data-theme="a-remplacer"` retiré) | `deckAudit()` (avertissement) |
| Aucun cliché du §2 sans justification écrite dans le brief | Relecture des captures (fiche `03` §3) |
| Jamais 3 diapos principales consécutives de même composition ; ≤ 3 titres avec un mot coloré | `deckAudit()` |
| Texte rendu ≥ 28 px, légendes ≥ 24 px, y compris dans les SVG | `deckAudit()` |
| Au moins 2 raccords morphés sur des objets (deck ≥ 10 diapos) | Recherche de `data-morph` |
| L'identité vient du sujet (palette, personnage, captures réelles) | Planche contact, question 1 (fiche `03` §7) |
| Chaque schéma est natif et réagit aux étapes | Inspection |
| Graphiques : encodage adapté, axe à zéro, unité, source, aucune pente décorative | Inspection |
| Navigation possible pendant une animation ; aucune boucle infinie | Test en appuyant vite sur la flèche ; `deckAudit()` |
| État final complet avec mouvement réduit | Émulation de `prefers-reduced-motion` |

## 11. Sources

- Bateman, S. et al. (2010). Useful junk? The effects of visual embellishment on comprehension and memorability of charts. *Proc. CHI 2010*, 2573–2582.
- Borkin, M. A. et al. (2013). What makes a visualization memorable? *IEEE TVCG*, 19(12), 2306–2315.
- Chevalier, F., Dragicevic, P. & Franconeri, S. (2014). The not-so-staggering effect of staggered animated transitions on visual tracking. *IEEE TVCG*, 20(12), 2241–2250.
- Cleveland, W. S. & McGill, R. (1984). Graphical perception: Theory, experimentation, and application to the development of graphical methods. *JASA*, 79(387), 531–554.
- Cowan, N. (2001). The magical number 4 in short-term memory. *Behavioral and Brain Sciences*, 24(1), 87–114.
- Harp, S. F. & Mayer, R. E. (1998). How seductive details do their damage. *Journal of Educational Psychology*, 90(3), 414–434.
- Heer, J. & Robertson, G. (2007). Animated transitions in statistical data graphics. *IEEE TVCG*, 13(6), 1240–1247.
- Kosslyn, S. M., Kievit, R. A., Russell, A. G. & Shephard, J. M. (2012). PowerPoint presentation flaws and failures: a psychological analysis. *Frontiers in Psychology*, 3, 230.
- Lindgaard, G., Fernandes, G., Dudek, C. & Brown, J. (2006). Attention web designers: You have 50 milliseconds to make a good first impression! *Behaviour & Information Technology*, 25(2), 115–126.
- Mayer, R. E. (2020). *Multimedia Learning* (3e éd.). Cambridge University Press.
- Piepenbrock, C., Mayr, S., Mund, I. & Buchner, A. (2013). Positive display polarity is advantageous for both younger and older adults. *Ergonomics*, 56(7). doi:10.1080/00140139.2013.790485
- Tufte, E. R. (2001). *The Visual Display of Quantitative Information* (2e éd.). Graphics Press.
- Tversky, B., Morrison, J. B. & Betrancourt, M. (2002). Animation: can it facilitate? *International Journal of Human-Computer Studies*, 57(4), 247–262.
