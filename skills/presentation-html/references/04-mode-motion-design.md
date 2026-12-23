# 04 — Choisir le registre, et la mise en scène motion design

Statut : référentiel Présentations · Skill : presentation-html. Les principes généraux (courbes, durées, chorégraphie, accessibilité) sont dans le skill `ux-motion-design` ; cette fiche les applique au moteur `assets/starter.html`.

## 1. La question à poser au démarrage

Le registre se décide avant le fil et le brief, en une question :

> « Vous voulez une présentation plutôt :
> 1. **sobre et classique** : claire, rassurante, le mouvement aide à suivre et s'efface ;
> 2. **éditorial motion** : une vraie mise en scène, maîtrisée (titres qui s'animent, révélations, profondeur, chiffres qui arrivent au bon moment), zéro effet décoratif, preuves en 2D strictes ;
> 3. **spectaculaire** : une keynote de lancement, où le mouvement porte le propos (séquences longues, scènes en couches, ambiance) ? »

| Réponse | Réglage du moteur | Pour qui |
| --- | --- | --- |
| Sobre et classique | `<html data-motion="sobre">` (par défaut) | Comité, jury très académique, sujet sensible |
| Éditorial motion | `<html data-motion="editorial">` (l'ancien nom `expressif` reste accepté) | Pitch, démo produit, soutenance d'un projet appliqué, **jury académique avec un demandeur qui veut du « start-up »** |
| Spectaculaire | `<html data-motion="spectaculaire">` | Lancement, démo day, événement |
| Pas de réponse | Pitch, concours, lancement : **éditorial** ; soutenance purement académique, comité : **sobre**. Préférence du demandeur consignée dans le profil projet (`.agents/profile.md`) | — |

Le registre suit le public **et** le goût du demandeur : un jury académique n'impose pas le sobre, il impose des preuves solides. Dans tous les registres, les règles de fond restent : une idée par diapo, chiffres honnêtes (observé, simulé, supposé), notes de l'orateur, hors ligne, recette. Le registre change la mise en scène, pas l'exigence.

## 2. Ce que les registres éditorial et spectaculaire ajoutent au moteur

| Attribut | Effet | Usage conseillé |
| --- | --- | --- |
| `data-split` | Les mots du titre montent un à un dans un masque (45 ms d'écart, 900 ms, courbe expo) | Couverture, ouverture de chapitre, phrase « manifeste ». Un titre court (≤ 14 mots) |
| `data-mask` | Révélation par masque : `""` gauche → droite, `"up"` bas → haut, `"circle"` depuis le centre | Capture produit, photo plein cadre, schéma qu'on découvre |
| `data-depth="0.8"` | Entrée en profondeur : l'élément vient de côté et de plus près, d'autant plus que la valeur est grande | Couches d'une couverture (visuel loin, titre proche), 2 à 3 couches au plus |
| `style="--d: 200ms"` | Retard d'un effet | Chorégraphier : le titre, puis le visuel, puis la légende |
| `data-ambient` | Mouvement d'ambiance défini dans le thème (boucle lente) | Spectaculaire surtout ; une seule par diapo, seulement sur une diapo `data-bare`, jamais derrière du texte à lire |
| Changement de bloc | La diapo sortante s'estompe et recule (420 ms) pendant que la nouvelle joue ses entrées | Automatique ; **aucun balayage horizontal** (effet « diaporama des années 2000 », rejeté à l'usage) ; `data-transition="cut"` garde une coupe franche |

Tous ces effets se déclenchent à l'arrivée sur la diapo, ou à leur étape si l'élément porte aussi `data-beat`. Les compteurs (`data-count`), barres, tracés (`path.draw`), focus (`data-f`) et morphing (`data-morph`) restent disponibles et forment avec eux la palette de la mise en scène.

## 3. Chorégraphier : la scène phare d'abord

Storyboarder clic par clic la scène phare (fiche `00` §2.3), puis écrire la partition de chaque diapo dans le fil (colonne « Mouvement ») : ce qui bouge, dans quel ordre, pourquoi.

```html
<!-- Exemple fictif. Couverture éditoriale : le visuel arrive de loin, puis le titre mot à mot, puis la date -->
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
- **Le titre animé ouvre, il ne revient pas** : `data-split` sur la couverture, les ouvertures de chapitre et 2 à 4 phrases fortes, pas sur chaque titre.
- **Alterner les intensités** : après une diapo spectaculaire, une diapo de preuve sobre (graphique, chiffre). Le contraste fait l'effet.
- **Les objets qui continuent morphent** (fiche `01` §6) ; ne pas poser `data-split`, `data-mask` ou `data-depth` sur un objet `data-morph` : l'entrée masquerait le raccord.
- **Les chiffres arrivent quand l'orateur les dit** : `data-beat` + `data-count`, jamais au chargement de la diapo.

## 4. Direction artistique « start-up » sans slop

Le registre start-up se reconnaît à sa netteté et à son ancrage dans le produit, pas à ses halos. Commencer par l'identité tirée du sujet (fiche `01` §1 bis), puis :

| Ligne du brief | Pistes qui ne font pas gabarit |
| --- | --- |
| Registre | Lancement produit, démo day, keynote ; ancré dans le produit (sa couleur, son interface, ses formes, son personnage) |
| Fond | Clair très net, ou sombre profond **choisi pour la salle** ; une couleur pleine de la marque pour les ouvertures de chapitre |
| Typographie | Une grotesque expressive en très grand pour les titres (120–200 px sur les diapos de respiration), une police lisible pour le reste ; licence vérifiée |
| Signature de mouvement | Un seul geste répété : le masque qui monte, le titre mot à mot, ou le tracé qui dessine |
| Visuels | Captures réelles du produit en grand, cadrées, révélées par masque ; mockups d'appareil seulement si le support compte |
| Ambiance | Au plus une matière ou une forme tirée du produit qui bouge lentement sur les diapos de respiration |

Les clichés de la fiche `01` §2 restent interdits, et `ux-motion-design` (fiche `01` §5) ajoute ceux du mouvement : fondu vers le haut partout, dégradé de texte animé, halos violets flottants, rebonds sur tout.

## 5. Recette spécifique

| Critère | Méthode |
| --- | --- |
| Le registre est choisi, écrit dans le brief, et `data-motion` le reflète | Lecture |
| ≤ 1 effet majeur par diapo, `data-split` sur ≤ 4 titres + couverture | Lecture du fil et des diapos |
| Aucun `data-split`, `data-mask` ou `data-depth` sur un objet `data-morph` | Recherche |
| Ambiance : une seule, sur une diapo `data-bare` | `deckAudit()` (erreur sinon) |
| Titre animé ≤ 14 mots | `deckAudit()` (avertissement) |
| Aucune transition qui laisse l'écran vide ; mouvement réduit sans animation en cours | `recette.mjs` (fiche `03` §5) |
| Navigation possible pendant une animation (flèche pressée vite) | Test manuel |
| Fluidité sur le PC de soutenance, projecteur branché | Filage |
