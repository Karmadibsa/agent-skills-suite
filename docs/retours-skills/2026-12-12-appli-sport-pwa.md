# Retour d'expérience — appli de suivi sportif installable (2026-12-12)

Contexte : petite appli web installable (PWA) pour un groupe privé, TypeScript et Vite sans framework, fonctions serveur et stockage clé-valeur gratuits · Skills utilisés : start-here, project-discovery-validation, product-spec-docs, ux-ui-design, ux-art-direction, brand-ui-redesign, ux-motion-design, ux-forms-navigation, ux-component-library, api-data-architecture, clean-code-security, legal-compliance, release-deployment · Durée : plusieurs jours.

## Ce qui a manqué

### 1. Le mouvement réduit oubliait les pseudo-éléments
- Ce qui s'est passé : un reflet animé posé sur `::before` continuait de tourner avec « Moins d'animations », car la règle d'arrêt visait `*`, qui ne touche pas `::before` ni `::after`.
- Règle proposée : la règle qui coupe le mouvement vise `*, *::before, *::after, ::backdrop`. Le détecteur signale une animation posée sur un pseudo-élément quand la règle de mouvement réduit ne les couvre pas.
- Où l'ajouter : ux-motion-design/references/03-accessibilite-performance-recette.md, et ux-ui-design/scripts/code_check.mjs.
- Niveau de preuve : [N3] (sélecteurs CSS, WCAG 2.3.3)
- Critère de recette : avec `prefers-reduced-motion: reduce`, `element.getAnimations({ subtree: true })` renvoie 0 sur chaque écran.

### 2. Les tests de navigateur concluaient trop vite à un bug
- Ce qui s'est passé : sur un PC chargé, le serveur local répondait en 1 à 3 s. Les contrôles attendaient 3 s fixes et échouaient par moments. Deux passes complètes, plus longues que le délai de l'outil, ont été coupées sans aucun résultat.
- Règle proposée : attendre une condition (texte, élément) avec au moins 10 s de marge plutôt qu'un temps fixe. Mesurer la latence du serveur avant de déclarer un échec. Découper une longue suite de tests en morceaux plus courts que le délai de l'outil, ou la lancer en arrière-plan, et toujours imprimer un résultat partiel.
- Où l'ajouter : qa-perf-observability (fiche des tests de bout en bout).
- Niveau de preuve : [N6]
- Critère de recette : la même suite donne le même résultat trois fois de suite sur une machine chargée.

### 3. Les statistiques montrées n'ont pas été questionnées au départ
- Ce qui s'est passé : l'appli montrait un temps moyen par semaine, un pourcentage du mois et un progrès en pourcentage, qui mélangeaient des séances différentes. Le propriétaire a dû demander lui-même « un point sur ce qu'on peut calculer et ce qui est intéressant ».
- Règle proposée : avant de choisir un chiffre à montrer, écrire pour chacun ce qu'il compare, si cette comparaison est juste (même exercice, même version), et ce que l'utilisateur en fait. Écarter les moyennes qui mélangent des choses différentes. Donner un écart de temps en minutes et secondes plutôt qu'en pourcentage.
- Où l'ajouter : ux-dataviz-admin (fiche du choix selon l'intention), avec un renvoi depuis le pack sport de ux-ui-design/references/19-profils-sectoriels-socle.md.
- Niveau de preuve : [N6]
- Critère de recette : chaque chiffre affiché a sa ligne « compare quoi / juste ou pas / à quoi il sert ».

### 4. Le thème sombre demandé après coup, avec des couleurs écrites en dur
- Ce qui s'est passé : le thème sombre a été demandé une fois l'appli finie. Le CSS contenait de nombreuses couleurs translucides écrites en dur (blanc et encre à divers niveaux de transparence), en dehors des variables.
- Règle proposée : au cadrage d'une interface, demander si un thème sombre est voulu, même plus tard. Dès le premier écran, faire passer toute couleur (translucides comprises) par une variable nommée selon son rôle. Le détecteur signale les couleurs écrites en dur hors de `:root`.
- Où l'ajouter : ux-art-direction (section 5, « Thème sombre ») et ux-ui-design/scripts/code_check.mjs.
- Niveau de preuve : [N4]
- Critère de recette : changer le thème ne demande que de nouvelles valeurs dans `:root`.

### 5. Les mouvements « qui font appli » n'ont pas été proposés d'office
- Ce qui s'est passé : le propriétaire a demandé lui-même, en fin de chantier, trois choses : un écran qui se construit à l'arrivée, un changement de semaine qui glisse et se fait au doigt, et un bouton principal « qui invite ». L'appli n'avait qu'un décalage de 14 à 22 px.
- Règle proposée : sur une appli mobile au niveau « expressif », la partition propose d'office une entrée par étapes pour chaque écran et un glissement suivi du doigt pour tout contenu découpé en pages (semaines, mois, fiches). Elle peut aussi proposer un signal discret et ponctuel sur l'action principale. Chaque proposition est faite au propriétaire, avec sa version immobile.
- Où l'ajouter : ux-motion-design/references/01-principes-systeme-choregraphie.md et ux-forms-navigation/references/05-desktop-et-mobile-une-main.md.
- Niveau de preuve : [N6]
- Critère de recette : la partition de chaque écran mentionne l'entrée, la navigation entre pages et l'action principale.

### 6. Le reflet animé passait devant le texte
- Ce qui s'est passé : le premier reflet du bouton avait des bords nets et passait par-dessus le libellé. Un élément coupé en deux par un filtre « goutte » a aussi déformé les coins du bouton. Il a fallu trois essais.
- Règle proposée : un reflet est un dégradé à bords doux, en `skewX`, placé sous le contenu (le contenu en `position: relative`), découpé par `overflow: clip`. On vérifie sur des images fixes prises à plusieurs moments de l'animation (en mettant les animations en pause à un instant donné).
- Où l'ajouter : ux-component-library (fiche d'un composant « reflet sur bouton »).
- Niveau de preuve : [N6]
- Critère de recette : sur 6 images fixes réparties dans l'animation, le texte reste net et les coins restent ronds.

### 7. Aucun modèle de passation vers une autre session ou un autre compte
- Ce qui s'est passé : le propriétaire a voulu confier la suite à un autre compte. Il a fallu inventer le format : règles du propriétaire, issues et skills à utiliser, pièges connus, état de ce qui a été testé ou non.
- Règle proposée : un modèle de « passation vers une autre IA » dans `docs/HANDOFF.md`, en tête du fichier. Il contient l'état (testé / non testé), les règles du propriétaire, un tableau issue → skills → fiches, les commandes et les pièges connus. Un `CLAUDE.md` ou `AGENTS.md` court y renvoie.
- Où l'ajouter : product-spec-docs/references/03-adr-changelog-memoire-projet.md, avec un renvoi depuis start-here.
- Niveau de preuve : [N6]
- Critère de recette : une session neuve peut reprendre la tâche prioritaire sans poser de question sur le contexte.

## Ce qui a bien marché
- La règle « tout tient dans l'écran, sans défilement », vérifiée par script sur 7 tailles de 320×568 à 1440×900.
- Les captures à plusieurs tailles avant chaque livraison : elles ont trouvé des textes qui se chevauchaient, des tuiles vides et des coupures en fin de ligne.
- Les statuts honnêtes (testé, jamais testé sur téléphone) dans chaque compte rendu.
- Les tests unitaires écrits avant l'écran : ils ont trouvé un plantage du tout premier message de bravo.
- Les noms de transition de vue posés seulement pendant le mouvement : posés en permanence, ils empêchent l'effet de verre de voir le fond.

## Règles propres au projet (déjà dans le profil, pas dans la suite)
- Orange = à faire, vert = fait seulement, le reste neutre.
- Jamais de classement ni de poids saisi ; on ne se compare qu'à soi-même.
