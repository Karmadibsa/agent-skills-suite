# 03 — Technique, vérifications et jour J

Statut : référentiel Présentations · Skill : presentation-html.

## 1. Un seul fichier, hors ligne

- Tout dans un fichier `.html` : styles, scripts, polices (WOFF2 en base64) et images (base64, ou SVG en ligne). Aucun CDN, aucune police téléchargée en ligne.
- **Polices : licence d'abord.** Embarquer seulement une police dont la licence le permet (SIL OFL, licence achetée qui autorise l'embarquement). Une police de marque propriétaire non embarquable se remplace par une pile système documentée (par exemple `Bahnschrift, "Segoe UI", system-ui` sur Windows), testée sur le PC de la salle avec un repli Mac [N1 droit d'auteur, N4].
- Images compressées avant d'être embarquées (WebP ou AVIF, dimensions d'affichage) : viser moins de 15 Mo au total pour que le fichier s'ouvre vite.
- Rappeler à l'équipe de **télécharger** le fichier et de l'ouvrir dans un navigateur : les aperçus de Drive, Discord ou d'une messagerie bloquent souvent le JavaScript.

## 2. Modifier sans casser

- **Sauvegarder d'abord** : avant de réécrire un livrable qui n'est pas suivi par Git, en faire une copie horodatée (`deck-decideur.2026-12-03-1410.html`) et la citer dans le compte rendu. Écraser l'unique version d'un deck est irréversible.
- Ne jamais réécrire tout le fichier à la main : les blocs base64 sont longs et fragiles.
- Modifier par script (Python par exemple), en remplaçant des passages précis, et vérifier par empreinte SHA-256 que chaque bloc base64 est strictement identique avant et après.
- Quand une diapo est ajoutée, retirée ou déplacée, recalculer tout ce qui dépend des numéros : pieds de page, débuts de blocs, scripts de l'orateur, sommaire. Le moteur calcule ces index à partir des attributs des diapos : ne pas les coder en dur.
- **Plusieurs decks, un seul moteur** : quand une séance compte plusieurs decks, garder les sources séparées (diapos de chaque deck, thème et moteur communs) et assembler les fichiers autonomes par un petit script, en notant l'empreinte de chaque sortie. Corriger le moteur à la main dans chaque deck crée des divergences.

## 3. Valeurs provisoires (moteur)

Une valeur encore à confirmer s'écrit `<span class="fictif" data-slot="ca-2025">1,2 M€</span>` :

- elle apparaît soulignée en pointillés, lisibles au projecteur, et une note « valeurs provisoires » s'ajoute en pied de la diapo ;
- `deckAudit()` échoue sur une `.fictif` sans `data-slot`, et renvoie la liste des slots (`slots`) pour tenir à jour la fiche « données à compléter » de l'équipe ;
- aucune valeur provisoire le jour J : la liste des slots doit être vide.

## 4. Vérifications après chaque modification

1. Extraire chaque `<script>` et lancer `node --check` dessus.
2. **Recette interne** : ouvrir le fichier avec `?audit=1` (ou appeler `deckAudit()` dans la console) à 1920 × 1080. Il renvoie `{ ok, errors, warns, rows, slots, kickers }`.
3. **Script de recette** livré avec le skill (`assets/recette.mjs`, une commande, voir §5) : captures, planche contact, transitions, mouvement réduit, mode présentateur, temps de parole sur la séance.
4. Ouvrir le sommaire (`S`) : toutes les vignettes tiennent sans déborder.
5. Tester le deuxième écran (fiche `02`).
6. Générer le PDF de secours (impression, une diapo par page) et le relire.
7. **Relecture critique sur la planche contact** (§7), obligatoire avant toute livraison.

### Ce que `deckAudit()` contrôle

| Contrôle | Seuil (réglable dans `AUDIT` ou `DECK`) | Niveau |
| --- | --- | --- |
| Mots projetés par diapo principale, hors notes, sources et légendes | alerte > 30, **échec > 45** ; annexes : échec > 60 | [N6] seuil ; [N2] principe de redondance (Mayer) |
| Plus petite taille de texte **rendue**, SVG compris | **échec < 28 px** pour le corps, < 24 px pour les libellés de `AUDIT.captionSelectors` (sources, légendes, en-têtes de tableau, graduations, dates) | [N3] lisibilité en projection |
| Élément qui dépasse de la scène | échec | [N4] |
| Compositions identiques consécutives (diapos principales) | échec à 3 d'affilée | [N6] |
| Titres `h1`/`h2` contenant un `.accent` | échec au-delà de 3 | [N6] |
| Animation en boucle infinie dans une diapo (hors `data-ambient` sur une diapo de respiration) | échec | [N5] |
| Ressource chargée hors du fichier (hors `data:` et `blob:`) | échec | [N4] |
| Mot de la liste noire du public (`DECK.forbidden`) dans une diapo, une note ou une question anticipée | échec | [N5] |
| Valeur provisoire sans `data-slot` ; identifiant présent deux fois dans la page (sommaire compris) | échec | [N4] |
| **Blanc mort** : sur une diapo de contenu, tout tient dans le haut (moins de 60 % de la hauteur utilisée) | avertissement | [N6] |
| **Étiquette au-dessus des titres** sporadique (moins de 70 % des diapos) | avertissement : en faire un système ou la retirer | [N6] |
| **Traits dégradés et halos colorés** décoratifs | avertissement | [N6] |
| **Titres en police système** par défaut | avertissement | [N5] |
| Canvas présent (son texte n'est pas mesuré) | avertissement : vérifier sur capture, texte ≥ 26 px en coordonnées de scène | [N3] |
| Diapo de fin limitée à « Merci » | avertissement | [N5] |
| Thème provisoire du starter encore en place | avertissement | [N5] |

L'audit mesure ce qui se compte. Il ne dit pas si le deck est beau : c'est le rôle de la planche contact.

## 5. Le script de recette (`assets/recette.mjs`)

```bash
# copier d'abord assets/recette.mjs du skill dans le dossier du projet
npm install --no-save --no-package-lock playwright@1.65.2
npx playwright install chromium          # ou --chrome pour utiliser le Chrome installé
node recette.mjs deck-decideur.html deck-technique.html --out recette
```

Il produit dans `recette/` :

| Sortie | Ce qu'on en fait |
| --- | --- |
| `<deck>/NN.png` | Chaque diapo dans son état final, à 1920 × 1080 |
| `planche-<deck>.png` | La planche contact de la relecture « slop » (§7) |
| `presentateur-<deck>.png` | Vérifier que la diapo n'est pas rognée en mode présentateur |
| `recette.json` | `deckAudit()` de chaque deck ; transitions (une diapo opaque reste à l'écran à 40, 140 et 260 ms : aucun flash noir) ; mouvement réduit (aucune animation en cours 60 ms après un clic, Canvas compris) ; temps de parole par intervenant sur toute la séance |

Code de sortie 1 si un point est bloquant : `deckAudit()` en échec, erreur JavaScript, écran vide pendant une transition, animation active en mouvement réduit, diapo rognée en mode présentateur.

Les animations JavaScript (Web Animations, Canvas, `requestAnimationFrame`) lisent le même indicateur de mouvement réduit que le CSS et sautent à leur état final ; c'est ce que vérifie la recette.

## 6. Le jour J

| Avant | Pendant | Après |
| --- | --- | --- |
| Fichier copié en local sur le PC de soutenance et sur une clé USB, PDF de secours à côté | Fenêtre projetée en plein écran (`F`), prompteur sur l'écran de l'orateur | Bilan du chrono copié |
| Test du projecteur : résolution, contraste, son si besoin ; transitions jouées sur ce PC | Mise en veille de l'écran et notifications désactivées | Retour d'expérience de l'équipe noté |
| Démo répétée hors ligne, annexe plan B prête ; liste des valeurs provisoires vide | Écran noir (`B`) pour reprendre l'attention pendant une question | Corrections reportées dans le fichier source |

## 7. Relecture critique sur la planche contact (test du « slop »)

Avant livraison, ouvrir `planche-<deck>.png` (ou le sommaire `S`) et répondre par écrit, diapo par diapo si besoin. Une réponse négative sans justification bloque la livraison.

1. **Ce deck pourrait-il porter sur n'importe quel autre sujet** en changeant seulement les textes ? Si oui, l'identité n'est pas tirée du sujet (fiche `01` §1 bis).
2. **Voit-on du vrai** : captures du produit, photos du terrain, données réelles, le personnage du projet ? Ou des illustrations génériques (3D isométrique, icônes en pastille, formes floues) ?
3. **Échelle** : le titre et la preuve occupent-ils la scène, ou la diapo est-elle à moitié vide, avec un petit titre en haut à gauche et un grand blanc dessous ?
4. **Un seul point d'entrée** par diapo, trouvé en moins de 2 secondes ?
5. **Silhouettes variées** sur la planche (fond perdu, chiffre seul, schéma, phrase seule, capture en grand) ou la même silhouette répétée ?
6. **Clichés** de la fiche `01` §2 présents sans justification écrite ?
7. **Interface posée sur une diapo** (pastilles, curseurs, onglets de simulateur, tableaux denses) alors qu'une image fixe dirait la même chose ?
8. **Lisible depuis le fond de la salle** : chaque schéma et graphique se lit-il sur la planche réduite ?

Consigner les réponses et les corrections dans le compte rendu de livraison, avec la planche avant / après.

## 8. Critères de recette

| Critère | Méthode |
| --- | --- |
| Aucune requête réseau à l'ouverture | Onglet Réseau des outils de développement |
| Tous les scripts passent `node --check` | Commande |
| `recette.mjs` sans point bloquant | Commande (code de sortie 0) |
| `deckAudit()` renvoie `ok: true`, avertissements traités ou justifiés | `recette.json` |
| Relecture de la planche contact consignée (§7) | Compte rendu de livraison |
| Copie de sauvegarde faite avant toute réécriture d'un livrable non suivi par Git | Compte rendu |
| Blocs base64 inchangés après une modification | Comparaison des empreintes SHA-256 |
| PDF de secours généré et lisible | Relecture |
