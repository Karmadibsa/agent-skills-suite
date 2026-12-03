# 04 — Choisir le style, et le mode « motion design »

Statut : référentiel Présentations · Skill : presentation-html. Les principes généraux (courbes, durées, chorégraphie, accessibilité) sont dans le skill `ux-motion-design` ; cette fiche les applique au moteur `assets/starter.html`.

## 1. La question à poser au démarrage

Le style se décide avant le fil et le brief, en une question :

> « Vous voulez une présentation plutôt :
> 1. **sobre et classique** : claire, rassurante, le mouvement aide à suivre et s'efface (soutenance académique, comité, jury exigeant) ;
> 2. **start-up, motion design** : titres qui s'animent, révélations, transitions de chapitre, un vrai rythme visuel (pitch, lancement, démo produit, concours) ? »

| Réponse | Réglage du moteur | Référence |
| --- | --- | --- |
| Sobre et classique | `<html data-motion="sobre">` (par défaut) | Fiches `00` à `03` telles quelles |
| Start-up, motion design | `<html data-motion="expressif">` | Cette fiche + `ux-motion-design` |
| Pas de réponse | Pitch, concours, lancement : **expressif** ; soutenance, jury académique, comité : **sobre**. L'écrire dans le brief | — |

Dans les deux cas, les règles de fond restent : une idée par diapo, chiffres honnêtes, notes de l'orateur, hors ligne, recette `deckAudit()`. Le mode expressif change la mise en scène, pas l'exigence.

## 2. Ce que le mode expressif ajoute au moteur

| Attribut | Effet | Usage conseillé |
| --- | --- | --- |
| `data-split` | Les mots du titre montent un à un dans un masque (45 ms d'écart, 900 ms, courbe expo) | Couverture, ouverture de chapitre, phrase « manifeste ». Un titre court (≤ 14 mots) |
| `data-mask` | Révélation par masque : `""` gauche → droite, `"up"` bas → haut, `"circle"` depuis le centre | Capture produit, photo plein cadre, schéma qu'on découvre |
| `data-depth="0.8"` | Entrée en profondeur : l'élément vient de côté et de plus près, d'autant plus que la valeur est grande | Couches d'une couverture (visuel loin, titre proche), 2 à 3 couches au plus |
| `style="--d: 200ms"` | Retard d'un effet | Chorégraphier : le titre, puis le visuel, puis la légende |
| `data-ambient` | Mouvement d'ambiance défini dans le thème (boucle lente) | Une seule par diapo, seulement sur une diapo `data-bare` (respiration), jamais derrière du texte à lire |
| Changement de bloc | Balayage de chapitre (la nouvelle diapo se découvre de droite à gauche, 800 ms) au lieu de la coupe franche | Automatique ; `data-transition="cut"` garde la coupe |

Tous ces effets se déclenchent à l'arrivée sur la diapo, ou à leur étape si l'élément porte aussi `data-beat`. Les compteurs (`data-count`), barres, tracés (`path.draw`), focus (`data-f`) et morphing (`view-transition-name`) restent disponibles et forment avec eux la palette du mode expressif.

## 3. Chorégraphier une diapo

Écrire la partition dans le fil (fiche `00` §2, colonne « Mouvement ») : ce qui bouge, dans quel ordre, pourquoi.

```html
<!-- Couverture expressive : le visuel arrive de loin, puis le titre mot à mot, puis la date -->
<section class="slide" data-block="Pitch" data-speaker="Julie" data-title="Couverture">
  <div class="split">
    <div>
      <h1 data-split style="--d: 250ms">Relancer les bénévoles sans y penser.</h1>
      <p data-mask="up" style="--d: 900ms">Démo day · 12 décembre 2026</p>
    </div>
    <figure class="cover-shot" data-depth="0.8"><img src="data:image/webp;base64,…" alt="L'application sur un téléphone"></figure>
  </div>
</section>
```

Règles de rythme [N5, à valider à l'usage] :

- **Un effet majeur par diapo** (titre animé, masque ou profondeur), les autres éléments suivent plus discrètement ou apparaissent aux clics.
- **Le titre animé ouvre, il ne revient pas** : `data-split` sur la couverture, les ouvertures de chapitre et 2 à 4 phrases fortes, pas sur chaque titre. Au-delà, l'effet s'use et ralentit la lecture.
- **Alterner les intensités** : après une diapo spectaculaire, une diapo de preuve sobre (graphique, chiffre). Le contraste fait l'effet.
- **Les objets qui continuent morphent** (fiche `01` §6) ; ne pas poser `data-split`, `data-mask` ou `data-depth` sur un élément qui morphe : l'entrée masquerait le raccord.
- **Les chiffres arrivent quand l'orateur les dit** : `data-beat` + `data-count`, jamais au chargement de la diapo.

## 4. Direction artistique « start-up » sans slop

Le registre start-up se reconnaît à sa netteté, pas à ses halos. Brief (fiche `01` §1) adapté :

| Ligne du brief | Pistes « start-up » qui ne font pas gabarit |
| --- | --- |
| Registre | Lancement produit, démo day, keynote ; ancré dans le produit (sa couleur, son interface, ses formes) |
| Fond | Clair très net, ou sombre profond **choisi pour la salle** ; une couleur pleine de la marque pour les ouvertures de chapitre |
| Typographie | Une grotesque expressive en très grand pour les titres (120–200 px sur les diapos de respiration), une police lisible pour le reste |
| Signature de mouvement | Un seul geste répété : le masque qui monte, le balayage de chapitre de la couleur de marque, ou le tracé qui dessine |
| Visuels | Captures réelles du produit en grand, cadrées, révélées par masque ; mockups d'appareil seulement si le support compte |
| Ambiance | Au plus une texture ou une forme tirée du produit qui bouge lentement sur les diapos de respiration |

Les clichés de la fiche `01` §2 restent interdits, et le skill `ux-motion-design` (fiche `01` §5) ajoute ceux du mouvement : fondu vers le haut partout, dégradé de texte animé, halos violets flottants, rebonds sur tout.

## 5. Recette spécifique

| Critère | Méthode |
| --- | --- |
| Le style est choisi et écrit dans le brief (`data-motion` cohérent) | Lecture |
| ≤ 1 effet majeur par diapo, `data-split` sur ≤ 4 titres + couverture | Lecture du fil et des diapos |
| Aucun `data-split`, `data-mask` ou `data-depth` sur un objet qui morphe | Recherche de `view-transition-name` |
| Ambiance : une seule, sur une diapo `data-bare` | `deckAudit()` (erreur sinon) |
| Titre animé ≤ 14 mots | `deckAudit()` (avertissement) |
| Mouvement réduit : tout s'affiche dans l'état final, coupe franche entre blocs | Émulation `prefers-reduced-motion` |
| Navigation possible pendant une animation (flèche pressée vite) | Test manuel |
| Fluidité sur le PC de soutenance, projecteur branché | Filage (fiche `03`) |
