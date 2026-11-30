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
2. Ouvrir le fichier dans un vrai navigateur et parcourir toutes les diapos et toutes les étapes à 1920 × 1080 puis 1280 × 720 : zéro erreur dans la console, zéro débordement, chaque cible d'animation existe.
3. Ouvrir le sommaire (`S`) : toutes les vignettes tiennent sans déborder.
4. Tester le mode présentateur et le deuxième écran (fiche `02`).
5. Émuler la réduction des animations : toutes les diapos sont complètes.
6. Générer le PDF de secours (impression, une diapo par page) et le relire.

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
| Blocs base64 inchangés après une modification | Comparaison des empreintes SHA-256 |
| PDF de secours généré et lisible | Relecture |
