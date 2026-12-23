> 7 décembre 2026 · **Historique** : suite du travail dans [HANDOFF](../HANDOFF.md).

# Plan : des pages créées au niveau d'Impeccable

Statut : **lots 1 à 6 implémentés dans les skills le 7 décembre 2026 ; en attente du passage du banc de comparaison (`scripts/compare_skills.py`) avec Claude Code.**

## 1. Point de départ (comparaison du 6 décembre 2026)

Même demande (« crée la page d'accueil d'une appli de budget »), jouée par Claude Sonnet sans skill, avec la suite, avec `frontend-design` d'Anthropic et avec Impeccable.

- Impeccable donne la page la plus forte : un monde visuel assumé (fond citron vif plein cadre, titre très gras et serré, bloc sombre avec un seul gros chiffre), et un simulateur dans le haut de page (« je gagne … par mois ») qui montre le produit au lieu de le décrire.
- Après correction du déclenchement et ajout de la fiche 16 §1.1, notre page progresse (simulateur, titre fort) mais reste jugée « IA » par le propriétaire.

Diagnostic de notre page « après » :

| Constat | Pourquoi ça fait « IA » |
| --- | --- |
| Sur-titre « Suivi de budget personnel » au-dessus du titre | Signature S11 ; Impeccable l'interdit sans exception |
| Vert sapin / sarcelle pâle, fond presque blanc | Couleur attendue de la catégorie « finance », choisie par habitude, pas tirée d'un monde |
| Carte à coins arrondis et ombre douce à droite du titre | Gabarit « titre à gauche, carte à droite » vu partout |
| Logo « Reste. » avec un point | Tic de marque générée |
| Police système (Bahnschrift, Segoe) | Aucune voix typographique propre |
| Aucun regard sur le rendu | Le banc interdisait Bash : pas de capture, donc pas d'auto-critique visuelle |

Ce qui manque surtout : **choisir un monde visuel avant de dessiner**, et **s'engager à fond dedans**. Nos règles disent quoi éviter ; elles ne poussent pas assez vers une direction forte.

## 2. Ce qu'Impeccable fait et que nous ne faisons pas

Lu dans son dépôt (Apache 2.0, https://github.com/pbakaus/impeccable), idées à reformuler, jamais à copier :

1. **Des modes selon la surface** : persuader (vitrine, tarifs), opérer (outil, dashboard), lire (doc, article), exposer (portfolio). L'audace est totale pour persuader et exposer ; pour opérer et lire, elle devient précision et retenue.
2. **Construire un monde avant la page** : nommer le mécanisme unique du produit en une phrase, la scène réelle de l'utilisateur, son univers culturel ; nommer la page que la catégorie sort toujours **et son contraire prévisible** (les deux sont des ornières) ; lister sept objets, lieux ou rituels que ce public connaît par cœur ; en tirer des directions complètes.
3. **Un tirage pour sortir des habitudes** : un script tire la direction à développer, pour que le modèle ne retombe pas toujours sur la même.
4. **Un plancher de finition vérifié sur le rendu** (contraste, espacements, typographie, états, éléments du navigateur comme la sélection et les barres de défilement) et une **liste de refus** (sur-titre, gabarit « gros chiffre », grille de cartes identiques, police système en titre, emoji comme icônes).
5. **Regarder le rendu** à chaque étape (capture), et corriger avant de regarder à nouveau.
6. **Des commandes nommées par action** : plus audacieux, plus calme, épurer, typographie, couleur, finition.

## 3. Lots d'amélioration

Chaque lot se termine par un passage du banc (§4). Ordre conseillé : 1 → 2 → 3, puis 4 à 6.

| Lot | Contenu | Où | Critère de fin |
| --- | --- | --- | --- |
| 1. Modes | Quatre modes (persuader, opérer, lire, exposer) avec le niveau d'audace de chacun ; la ligne 1 du brief devient le mode | `ux-ui-design` fiche 16, `ux-art-direction` | Le brief de la page d'accueil annonce « persuader » et un engagement fort |
| 2. Monde visuel | Étape « monde » avant le brief : mécanisme, scène, univers culturel, ornière et son contraire, sept références du public, trois directions, une retenue ; exemples hors budget | `ux-art-direction` (nouvelle fiche 07) | La page ne ressemble plus à la catégorie ; le monde est nommé dans la réponse |
| 2 bis. Découverte de DA par planches d'ambiance | Étape du skill lui-même, juste avant de créer les interfaces d'un projet (pas un outil de test) : avant de coder une nouvelle page ou une nouvelle identité, produire 3 planches d'ambiance courtes dans un seul fichier `docs/da/planches.html` (pour chacune : nom de l'univers, 4 à 6 couleurs, couple typographique, un bouton, une carte et un titre rendus dans ce style, 3 mots d'ambiance, les références du public dont elle vient). L'utilisateur choisit ou mélange ; la planche retenue devient le brief. En mode non interactif (banc de test), l'assistant choisit lui-même et dit pourquoi | `ux-art-direction` (fiche 07, avec le lot 2), gabarit `assets/planches.html` | Les 3 planches sont vraiment différentes entre elles et aucune ne ressemble à l'ornière de la catégorie ; le choix est écrit dans le brief |
| 3. Tirage | `scripts/tirage_direction.mjs` sans dépendance : tire, avec une graine, une famille de couleur, un couple typographique et un principe de composition parmi des listes écrites par nous, en excluant les ornières de la catégorie | `ux-art-direction/scripts/` | Deux lancements sur la même demande donnent deux directions différentes |
| 4. Refus et plancher | Compléter la fiche 15 : gabarit « titre + carte à droite », logo à point final, couleur de catégorie par défaut, police système en titre ; contrôles automatiques quand c'est possible (K27+) | `ux-ui-design` fiches 15 et 17, `code_check.mjs` | Le détecteur relève ces motifs sur notre page « après » actuelle |
| 5. Regarder le rendu | Étape obligatoire : capture à 1440 et 375 px, critique en trois points, correction, nouvelle capture ; script de capture sans dépendance quand un navigateur est disponible | `ux-ui-design` étape 8 | La réponse cite ce qui a été corrigé après la capture |
| 6. Commandes par action | Modes de travail nommés : « plus audacieux », « plus calme », « épurer », « finition » | `ux-ui-design` SKILL.md | Chaque mode a sa fiche courte et un scénario d'évaluation |

Crédits à ajouter dans chaque fiche touchée : Impeccable (Paul Bakaus, Apache 2.0) et `frontend-design` (Anthropic, Apache 2.0), idées reformulées.

## 4. Protocole de test

Banc : `scripts/compare_skills.py` (voir son en-tête).

1. Demandes publiques (dans le script) : page d'accueil (budget), page d'accueil d'un autre sujet (location de vélos), dashboard des ventes, formulaire d'inscription.
   Demandes tirées des vrais projets du propriétaire (sport, batch cooking, suivi menstruel, bibliothèque musicale locale, wishlist et Secret Santa familial, mini-jeux d'ambiance sur téléphone) : il fournit une description du **produit** sans décrire l'interface ; elles restent dans un fichier local ignoré par Git (`evals/comparaison/taches-privees.json`, passé avec `--taches-fichier`) et ne sont jamais publiées. Chaque projet donne un écran clé différent (accueil, écran principal, parcours mobile), ce qui teste les modes persuader, opérer et lire.
2. Quatre variantes : aucun skill, la suite, Anthropic, Impeccable. Deux passages chacune (le résultat varie d'un passage à l'autre).
3. Outils autorisés : `Read, Write, Edit, Glob, Grep, Skill`, plus une variante avec capture d'écran autorisée pour tous, une fois le lot 5 fait.
4. **Jugement à l'aveugle par le propriétaire** : planche par demande, pages marquées A, B, C, D dans un ordre tiré au hasard ; il classe, puis on lève l'anonymat. Objectif : la suite classée première ou deuxième sur les pages d'accueil, première sur dashboard et formulaire.
5. Mesures d'appoint : `code_check.mjs`, débordement à 375 px, erreurs de console.

Consommation estimée : 32 sessions (4 demandes × 4 variantes × 2 passages), à étaler sur deux créneaux pour ne pas atteindre la limite de session de l'abonnement.

## 5. Ce qui reste hors de ce plan

- Les autres skills de l'issue n° 35 (Interface Design, Hallmark, Taste, Superdesign) : à comparer avec le même banc après le lot 3.
- L'audit : les quatre variantes ont trouvé presque tous les défauts semés ; il faudra une page piégée plus subtile pour départager.
