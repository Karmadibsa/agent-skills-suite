# 02 — Mode présentateur, deuxième écran, script en équipe et répétitions

Statut : référentiel Présentations · Skill : presentation-html. Le moteur `assets/starter.html` implémente les points marqués « (moteur) ».

## 1. Mode présentateur (touche `P`) (moteur)

- **Invisible pour le public** : activable seulement au clavier, jamais affiché sur le vidéoprojecteur.
- **Sur un seul écran, pour répéter** : la diapo animée à gauche (environ 56 %), entière et jamais rognée, le panneau du présentateur à droite.
- **Sur deux écrans, le jour J** : la fenêtre projetée reste en plein écran propre (`F`) ; une deuxième fenêtre (`?regie=1`, bouton « 2e écran ») affiche le prompteur en grand sur l'ordinateur de l'orateur.
- **Outils réservés à l'équipe** (module « Bug ou idée ? », édition du script) : visibles seulement en mode présentateur, jamais sur l'écran projeté ni dans la régie du jour J.

## 2. Synchronisation des deux fenêtres (moteur)

- `BroadcastChannel` quand la présentation est servie en `http://` ou `https://`.
- `window.opener` et `postMessage` en complément : ils fonctionnent aussi en ouvrant le fichier en double-clic (`file:///`), où `BroadcastChannel` peut être indisponible selon le navigateur.
- Un message n'est accepté que s'il vient de la fenêtre partenaire (`e.source`), porte l'identifiant du deck et des numéros de diapo et d'étape entiers et bornés ; tout le reste est ignoré [N3, OWASP].
- Synchroniser à la fois la diapo et l'étape d'animation en cours, avec un verrou contre les boucles (une fenêtre qui reçoit un changement ne le renvoie pas).

## 3. Onglets du panneau

| Onglet | Contenu |
| --- | --- |
| Script (moteur) | Le texte oral de la diapo découpé en étapes numérotées, l'étape en cours mise en avant, les marques « [clic 2] » alignées sur les animations ; aperçu de la diapo suivante et du prochain intervenant ; bouton « Copier » sur les requêtes de démo ; « Modifier ce script » (§5) |
| Questions du jury (moteur) | Questions probables en accordéons, réponse courte et sourcée, renvoi vers l'annexe utile |
| Pense-bête | Checklist des 2 minutes avant de passer, plan B, raccourcis clavier, points à débriefer |
| Chrono (moteur) | Temps total, temps par bloc comparé à la cible (alerte en cas de dépassement), temps et part de parole par intervenant, temps par diapo, bouton « Copier le bilan » |

## 4. Équilibre de l'équipe

- **Avant répétition** (moteur) : nombre de diapos et de mots de script par intervenant, temps estimé à environ 135 mots par minute, en tenant compte des modifications en cours (§5). Un déséquilibre se voit avant le premier filage.
- **Sur toute la séance** (script de recette, fiche `03`) : quand plusieurs decks forment une même soutenance, `recette.mjs` additionne le temps de chaque intervenant sur tous les decks et alerte au-delà de ±20 % d'écart à la moyenne.
- **Après répétition** (moteur) : temps réellement parlé par intervenant et par bloc, à comparer aux cibles, puis bilan copié et envoyé au groupe.

## 5. Le script en équipe (moteur)

Le problème : chacun annote son texte dans son coin (messages, documents, papier), les versions se mélangent, certains ne maîtrisent pas ce qu'ils doivent dire et le temps de parole se déséquilibre. Le moteur fait de la présentation elle-même l'endroit où l'équipe relit et corrige son texte.

### Le circuit

1. **Chacun relit sa partie en conditions réelles** : il ouvre le mode présentateur (`P`), voit son texte diapo par diapo, la durée estimée, la transition vers la personne suivante.
2. **Il ajuste ou questionne directement** : « Modifier ce script » ouvre trois champs pour la diapo en cours :
   - **Intervenant** (pour échanger une diapo) ;
   - **Texte à dire**, un paragraphe par étape, « [clic n] » en tête d'une étape alignée sur l'animation n ;
   - **Questions ou consignes** (« je ne sais pas lire ce graphique », « trop long à dire »).
   Tout s'enregistre au fil de la saisie dans ce navigateur ; le visuel des diapos n'est jamais modifié. Le prompteur et le chrono utilisent aussitôt le texte modifié.
3. **Un clic pour envoyer** : « Copier mes retours » copie un texte Markdown qui ne contient **que les diapos touchées** : intervenant avant → après, nombre de mots avant → après, texte d'origine, texte proposé, questions ; signé du prénom saisi en haut du panneau. On le colle dans un message ou directement à l'assistant.
4. **L'assistant répond, fusionne et publie** : le Markdown commence par une consigne prête à l'emploi. L'assistant répond d'abord aux questions de fond, réécrit le script pour qu'il soit naturel à dire et fidèle aux faits (aucun chiffre nouveau, statuts observé / simulé / supposé conservés), vérifie les transitions entre intervenants et la durée des blocs, puis remplace les notes de l'orateur dans le fichier et publie la nouvelle version.

### Règles

- **Nouvelle version, nouvelle clé** : changer `DECK.id` (ou son suffixe `-v2`, `-v3`) à chaque version publiée, pour que les anciens brouillons stockés dans les navigateurs ne se mélangent pas au nouveau texte.
- **Plusieurs retours** : l'assistant les fusionne diapo par diapo ; en cas de propositions contradictoires sur la même diapo, il garde la version de l'intervenant de la diapo et signale l'autre.
- **Rien n'est envoyé automatiquement** : les retours restent dans le navigateur tant que la personne ne les copie pas.

## 6. Critères de recette

| Critère | Méthode |
| --- | --- |
| Rien du mode présentateur n'apparaît sur l'écran projeté | Test en plein écran avec deux fenêtres |
| La diapo n'est pas rognée en mode présentateur | Capture `presentateur-<deck>.png` du script de recette |
| Les deux fenêtres restent synchronisées, diapo et étape, en `file:///` et en `http://` ; un message forgé est ignoré | Test aller-retour dans les deux modes ; `postMessage` depuis la console |
| Le chrono attribue le temps au bon bloc et au bon intervenant | Filage court de vérification |
| Une modification de script est gardée après rechargement, le prompteur et le chrono l'utilisent | Modifier, recharger, ouvrir le chrono |
| « Copier mes retours » ne contient que les diapos touchées, avec avant / après et questions | Collage dans un éditeur |
| Temps de parole équilibré à ±20 % sur toute la séance | `recette.mjs` (fiche `03`) |
