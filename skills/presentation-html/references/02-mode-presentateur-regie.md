# 02 — Mode présentateur, deuxième écran et répétitions

Statut : référentiel Présentations · Skill : presentation-html. Le moteur `assets/starter.html` implémente les points marqués « (moteur) ».

## 1. Mode présentateur (touche `P`) (moteur)

- **Invisible pour le public** : activable seulement au clavier, jamais affiché sur le vidéoprojecteur.
- **Sur un seul écran, pour répéter** : la diapo animée à gauche (environ 56 %), le panneau du présentateur à droite.
- **Sur deux écrans, le jour J** : la fenêtre projetée reste en plein écran propre (`F`) ; une deuxième fenêtre (`?regie=1`, bouton « 2e écran ») affiche le prompteur en grand sur l'ordinateur de l'orateur.

## 2. Synchronisation des deux fenêtres (moteur)

- `BroadcastChannel` quand la présentation est servie en `http://` ou `https://`.
- `window.opener` et `postMessage` en complément : ils fonctionnent aussi en ouvrant le fichier en double-clic (`file:///`), où `BroadcastChannel` peut être indisponible selon le navigateur.
- Synchroniser à la fois la diapo et l'étape d'animation en cours, avec un verrou contre les boucles (une fenêtre qui reçoit un changement ne le renvoie pas).

## 3. Onglets du panneau

| Onglet | Contenu |
| --- | --- |
| Script (moteur) | Le texte oral de la diapo découpé en étapes numérotées, l'étape en cours mise en avant, les marques « [clic 2] » alignées sur les animations ; aperçu de la diapo suivante et du prochain intervenant ; bouton « Copier » sur les requêtes de démo |
| Questions du jury (moteur) | Questions probables en accordéons, réponse courte et sourcée, renvoi vers l'annexe utile |
| Pense-bête | Checklist des 2 minutes avant de passer, plan B, raccourcis clavier, points à débriefer |
| Chrono (moteur) | Temps total, temps par bloc comparé à la cible (alerte en cas de dépassement), temps et part de parole par intervenant, temps par diapo, bouton « Copier le bilan » |

## 4. Équilibre de l'équipe (moteur)

- **Avant répétition** : nombre de diapos et de mots de script par intervenant, temps estimé à environ 135 mots par minute. Un déséquilibre se voit avant le premier filage.
- **Après répétition** : temps réellement parlé par intervenant et par bloc, à comparer aux cibles, puis bilan copié et envoyé au groupe.

## 5. Édition collaborative du script (option)

- Un bouton « Proposer une modification » ouvre l'édition du texte d'une diapo dans le navigateur de chaque membre (stockage local), en désactivant les raccourcis clavier pendant la saisie.
- Un export en un clic (JSON ou texte) contient, pour chaque diapo : numéro, titre, intervenant avant et après, commentaire, texte avant et après. L'équipe l'envoie, l'IA le fusionne dans le fichier.
- Incrémenter la clé de stockage local à chaque version publiée du script (`v1`, `v2`…) pour que les anciens brouillons ne masquent pas le nouveau texte.

## 6. Critères de recette

| Critère | Méthode |
| --- | --- |
| Rien du mode présentateur n'apparaît sur l'écran projeté | Test en plein écran avec deux fenêtres |
| Les deux fenêtres restent synchronisées, diapo et étape, en `file:///` et en `http://` | Test aller-retour dans les deux modes |
| Le chrono attribue le temps au bon bloc et au bon intervenant | Filage court de vérification |
| Le bilan copié contient blocs, intervenants et diapos | Collage dans un éditeur |
