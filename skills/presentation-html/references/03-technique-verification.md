# 03 — Technique, vérifications et jour J

Statut : référentiel Présentations · Skill : presentation-html.

## 1. Un seul fichier, hors ligne

- Tout dans un fichier `.html` : styles, scripts, polices (WOFF2 en base64) et images (base64, ou SVG en ligne). Aucun CDN, aucune police téléchargée en ligne.
- Images compressées avant d'être embarquées (WebP ou AVIF, dimensions d'affichage) : viser moins de 15 Mo au total pour que le fichier s'ouvre vite.
- Rappeler à l'équipe de **télécharger** le fichier et de l'ouvrir dans un navigateur : les aperçus de Drive, Discord ou d'une messagerie bloquent souvent le JavaScript.

## 2. Modifier sans casser

- Ne jamais réécrire tout le fichier à la main : les blocs base64 sont longs et fragiles.
- Modifier par script (Python par exemple), en remplaçant des passages précis, et vérifier par empreinte SHA-256 que chaque bloc base64 est strictement identique avant et après.
- Quand une diapo est ajoutée, retirée ou déplacée, recalculer tout ce qui dépend des numéros : pieds de page, débuts de blocs, scripts de l'orateur, sommaire. Le moteur calcule ces index à partir des attributs des diapos : ne pas les coder en dur.

## 3. Vérifications après chaque modification

1. Extraire chaque `<script>` et lancer `node --check` dessus.
2. **Recette automatique** : ouvrir le fichier avec `?audit=1` (ou appeler `deckAudit()` dans la console) à 1920 × 1080. Le moteur parcourt chaque diapo, toutes étapes dévoilées, et imprime un tableau par diapo (mots projetés, plus petite taille de texte rendue, débordement), puis les erreurs. Il renvoie `{ ok, errors, warns, rows }`, exploitable par Playwright.
3. Parcourir toutes les diapos et toutes les étapes à 1920 × 1080 puis 1280 × 720 : zéro erreur dans la console, chaque cible d'animation existe, chaque raccord morphé fonctionne.
4. Ouvrir le sommaire (`S`) : toutes les vignettes tiennent sans déborder.
5. Tester le mode présentateur et le deuxième écran (fiche `02`).
6. Émuler la réduction des animations : toutes les diapos sont complètes.
7. Générer le PDF de secours (impression, une diapo par page) et le relire.
8. **Relecture critique des captures** (ci-dessous).

### Ce que `deckAudit()` contrôle

| Contrôle | Seuil (réglable dans `AUDIT`) | Niveau |
| --- | --- | --- |
| Mots projetés par diapo principale, hors notes, sources et légendes | alerte > 30, **échec > 45** ; annexes : échec > 60 | [N6] seuil ; [N2] principe de redondance (Mayer) |
| Plus petite taille de texte **rendue**, SVG compris (mise à l'échelle prise en compte) | **échec < 28 px** pour le corps, < 24 px pour `.src` et `figcaption` | [N3] lisibilité en projection |
| Élément qui dépasse de la scène | échec | [N4] |
| Compositions identiques consécutives (diapos principales) | échec à 3 d'affilée | [N6] |
| Titres `h1`/`h2` contenant un `.accent` | échec au-delà de 3 | [N6] |
| Animation en boucle infinie dans une diapo | échec | [N5] |
| Ressource chargée hors du fichier (hors `data:` et `blob:`) | échec | [N4] |
| Thème provisoire du starter encore en place | avertissement | [N5] |

L'audit mesure ce qui se compte. Il ne dit pas si le deck est beau : c'est le rôle de la relecture qui suit.

### Relecture critique des captures (test du « slop »)

Avant livraison, faire une capture de chaque diapo et les regarder **côte à côte** (le sommaire `S` y suffit). Répondre par écrit, diapo par diapo si besoin :

- Ce deck pourrait-il porter sur n'importe quel autre sujet en changeant seulement les textes ? Si oui, le registre visuel n'est pas ancré dans le sujet (fiche `01` §1).
- Voit-on un des clichés de la fiche `01` §2 ?
- Le regard sait-il où aller en moins de 2 secondes sur chaque diapo ? Un seul point d'entrée par diapo.
- Les vignettes montrent-elles des silhouettes différentes (fond perdu, chiffre seul, schéma, phrase seule) ou la même silhouette répétée ?
- Chaque schéma et chaque graphique se lit-il depuis le fond de la salle (capture réduite au quart) ?

Consigner les réponses et les corrections dans le compte rendu de livraison. Ne pas déclarer la présentation terminée tant qu'une réponse est négative sans justification.

## 4. Le jour J

| Avant | Pendant | Après |
| --- | --- | --- |
| Fichier copié en local sur le PC de soutenance et sur une clé USB, PDF de secours à côté | Fenêtre projetée en plein écran (`F`), prompteur sur l'écran de l'orateur | Bilan du chrono copié |
| Test du projecteur : résolution, contraste, son si besoin | Mise en veille de l'écran et notifications désactivées | Retour d'expérience de l'équipe noté |
| Démo répétée hors ligne, annexe plan B prête | Écran noir (`B`) pour reprendre l'attention pendant une question | Corrections reportées dans le fichier source |

## 5. Critères de recette

| Critère | Méthode |
| --- | --- |
| Aucune requête réseau à l'ouverture | Onglet Réseau des outils de développement |
| Tous les scripts passent `node --check` | Commande |
| Zéro erreur console sur toutes les diapos | Parcours complet |
| `deckAudit()` renvoie `ok: true` | Console ou Playwright |
| Relecture critique des captures consignée | Compte rendu de livraison |
| Blocs base64 inchangés après une modification | Comparaison des empreintes SHA-256 |
| PDF de secours généré et lisible | Relecture |
