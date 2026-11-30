# 01 — Direction artistique et animations

Statut : référentiel Présentations · Skill : presentation-html. Pour l'identité visuelle complète, voir aussi `ux-art-direction` (section « Signature propre »).

## 1. Direction artistique

- **Palette restreinte** : 3 à 4 couleurs et un seul accent, utilisé pour ce qui doit attirer l'œil (le mot-clé, le chiffre à retenir, l'étape en cours).
- **Deux polices au plus**, embarquées dans le fichier (WOFF2) : une pour les titres, une pour le texte.
- **Composants réutilisés partout** : deux colonnes, rangée de chiffres clés, carte, flux en étapes, tableau, citation. Une nouvelle diapo assemble ces composants ; on n'en invente pas un nouveau par diapo.
- **Icônes** : SVG d'une seule bibliothèque (Lucide, Heroicons, Phosphor, Tabler… en vérifiant la licence), embarquées dans le fichier, en `currentColor`. Jamais d'emoji ni de symbole typographique (✓, ✕, ▶) en guise d'icône : rendu différent selon l'ordinateur de soutenance, couleur non maîtrisée.
- **Un procédé de signature** tiré du sujet (un motif, une mascotte, une forme), utilisé avec logique, pas en décoration. Une mascotte « fil rouge » peut guider le regard (pointer, zoomer, écrire au tableau) avec des bulles très courtes et rares.

## 2. Contraintes du vidéoprojecteur [N3]

Un projecteur délave les couleurs et réduit le contraste :

- texte courant d'au moins 28 px sur la scène 1920 × 1080, titres d'au moins 56 px, chiffres clés de 96 px et plus ;
- contraste élevé (viser 7:1 pour le texte), éviter les gris clairs sur blanc et les graisses fines ;
- marges de sécurité de 64 px : les bords sont parfois coupés ;
- tester aussi en mode clair sur fond sombre et l'inverse, selon la salle.

## 3. Scène fixe 16:9

Concevoir toutes les diapos sur une scène de **1920 × 1080 px** mise à l'échelle de la fenêtre (le moteur le fait). Ce qui tient à 1920 × 1080 tient sur tous les écrans, sans recalcul par diapo.

## 4. Animations au service de l'attention

| Type | Usage | Règle |
| --- | --- | --- |
| Apparition échelonnée à l'arrivée sur la diapo | Faire entrer les éléments dans l'ordre de lecture | Décalage de 40 à 80 ms entre éléments, 300 ms au plus chacun |
| Étapes (`data-beat`) | Dévoiler un point, un écran, une étape au moment où l'orateur en parle (segmentation) | Une flèche ou un clic = une étape ; le script indique « [clic 2] » |
| Signalement | Surligner, zoomer, pointer l'élément commenté | Un seul signal à la fois |
| Transition qui morphe | Un même élément (logo, capture, chiffre) passe d'une diapo à la suivante en changeant de taille ou de place | API View Transitions avec `view-transition-name` identique sur les deux diapos ; repli en fondu simple |
| Compteur | Un chiffre clé monte jusqu'à sa valeur | Déclenché par l'étape, pas en boucle ; chiffres tabulaires |

Courbes : sortie franche (`cubic-bezier(0.23, 1, 0.32, 1)`) pour les entrées, jamais `ease-in` pour une apparition. Aucune animation qui bloque la navigation : une flèche passe toujours à l'étape suivante, même si l'animation précédente n'est pas finie.

## 5. Graphiques animés honnêtes

- Barres qui poussent depuis zéro, ligne qui se trace (`stroke-dashoffset`), part qui se remplit : l'animation suit l'ordre de lecture.
- L'axe des barres part de zéro ; les unités et la source sont écrites ; un seul message par graphique, dit dans le titre.
- Valeurs lisibles sans animation (si le mouvement est réduit, le graphique s'affiche directement dans son état final).
- SVG ou HTML/CSS embarqués, sans bibliothèque externe.

## 6. 3D légère

- **3D en CSS** (aucune dépendance, fluide) : captures produit en perspective (`perspective(1600px) rotateY(-9deg) rotateX(3deg)`), éventail de fenêtres, ombres de profondeur, légère parallaxe.
- **Objet 3D interactif** (Canvas, WebGL) seulement si le sujet s'y prête (produit physique, architecture), embarqué dans le fichier, en rotation lente, avec une image fixe de repli si le mouvement est réduit ou si l'ordinateur est modeste. Surveiller le poids du fichier et la fluidité sur le PC de soutenance.

## 7. Mouvement réduit et écran propre

- Avec `prefers-reduced-motion`, toutes les diapos s'affichent dans leur état final, sans transition ni compteur.
- Rien de parasite sur l'écran projeté : aucun bouton flottant, curseur masqué après 2,5 s d'inactivité.

## 8. Critères de recette

| Critère | Méthode |
| --- | --- |
| Texte projeté ≥ 28 px et contraste ≥ 7:1 | Inspection des styles et mesure |
| Chaque animation correspond à une étape du script | Comparaison script / `data-beat` |
| Navigation possible pendant une animation | Test en appuyant vite sur la flèche |
| État final complet avec mouvement réduit | Émulation de `prefers-reduced-motion` |
| Graphiques : axe à zéro, unité, source | Inspection |
