<!-- Relu avant envoi : aucune donnée personnelle, aucun secret, aucun nom de client ou de personne. -->

**Contexte** : portfolio personnel d'un candidat en alternance, en planches successives (V4 à V17). Site Astro statique, JS sans framework. Le propriétaire voulait un site **qui vit** : scènes pilotées par le défilement, autocollants qu'on décolle, avatar animé, terminal caché, page de liens pour un salon de recrutement. Environ 5 jours, retours dictés à la voix et envoyés par lots. · Skills utilisés : `ux-ui-design`, `ux-motion-design`, `ux-art-direction`, `ux-component-library`, `brand-ui-redesign`, `qa-perf-observability`, `product-spec-docs`, `legal-compliance`, `start-here`

Un premier retour, plus ancien, porte sur les planches du début : `docs/retours-skills/2026-12-08-portfolio-planches.md` dans le dépôt du projet. Celui-ci couvre la suite : le mouvement, les autocollants, l'avatar et la passation.

Légende : **[G]** vaut pour tout projet, **[P]** est propre à ce projet (déjà mis dans son profil, cité seulement pour le contexte).

## Ce qui a manqué

### 1. Aucun composant « scène qui arrête la page » [G]
- Ce qui s'est passé : il a fallu inventer le motif principal du site. La page s'arrête, le défilement joue une scène (texte qui s'écrit, objets qui arrivent, décor qui change), puis la page repart. Les pièges sont tous apparus en route :
  - deux animations de `transform` sur le même élément s'écrasent ;
  - suivre le défilement sans lissage donne des saccades ;
  - le focus clavier tombe sur un lien encore invisible ;
  - au redimensionnement, il faut tout recalculer ;
  - le menu doit amener à la fin de la scène, pas à un écran vide ;
  - sans JS ou en mouvement réduit, le contenu doit être là, immobile.
- Règle proposée : ajouter une recette « scène épinglée pilotée par le défilement » :
  - une échelle de 0 à 1000 et des Web Animations en pause, dont on règle `currentTime` ;
  - un lissage exponentiel, réversible ;
  - une seule animation à étapes (`offset`) par propriété et par élément ;
  - le focus clavier (`:focus-visible` seulement) fait sauter à la fin de la scène ;
  - la classe d'activation n'est posée que si JS est là et le mouvement autorisé ;
  - une ancre d'arrivée pour la navigation.
- Où l'ajouter : `ux-component-library` (nouveau composant), `ux-motion-design/references/02-techniques-recettes.md`
- Niveau de preuve : [N4] (Web Animations API, WCAG 2.4.7 et 2.3.3 pour le focus et le mouvement)
- Critère de recette : la démo se rejoue à l'envers sans saut ; Tab n'atteint jamais un élément invisible ; sans JS, tout le texte se lit.

### 2. Deux modes d'animation au défilement, sans règle pour choisir [G]
- Ce qui s'est passé : collés au défilement, les autocollants se posaient à moitié selon la vitesse, et le propriétaire ne voyait jamais le geste en entier. La bonne solution est hybride. Le défilement **déclenche**, l'animation dure un temps **fixe** (700 à 800 ms), un seul objet à la fois, et remonter **annule** l'animation.
- Règle proposée : un tableau de décision.
  - **Piloté** (lié au défilement) : décor, texte, progression.
  - **Déclenché à durée fixe** : gestes qui ont un début et une fin, comme coller, tamponner ou cliquer.
  - Les deux restent interruptibles et réversibles. Jamais deux gestes en même temps.
- Où l'ajouter : `ux-motion-design/references/01-principes-systeme-choregraphie.md`
- Niveau de preuve : [N3] (retour terrain répété) ; [N2] pour le principe (Doherty, lisibilité d'un geste complet)
- Critère de recette : défiler vite ou lentement montre chaque geste en entier ; remonter les défait.

### 3. Le même effet répété finit par lasser [G]
- Ce qui s'est passé : « l'effet du décollage est trop gros et toujours le même ». Il a fallu :
  - un coin replié différent pour chaque objet ;
  - quatre gestes de collage à tour de rôle (coin lissé, plaqué, accroché puis redressé, glissé puis pressé) ;
  - une amplitude divisée par deux environ (profondeur du pli ≤ 20 % de l'objet, grossissement ≤ 1,15 au lieu de 1,5).
- Règle proposée : quand un même effet s'applique à plus de 5 éléments d'une page, prévoir au moins 3 variantes qui tournent (angle, rythme, entrée). Viser la plus petite amplitude encore lisible, puis la monter seulement si on ne voit plus l'effet.
- Où l'ajouter : `ux-motion-design/references/01-principes-systeme-choregraphie.md`, `ux-component-library/references/03-lexique-effets.md`
- Niveau de preuve : [N6] (un seul projet, mais signal fort)
- Critère de recette : sur 10 éléments animés, au moins 3 variantes ; aucune ne dépasse 20 % de déformation.

### 4. Les illustrations « objets » : bien représenter la chose, sans faire enfantin [G]
- Ce qui s'est passé : les autocollants devaient **vraiment ressembler** à l'objet. Les modèles, les proportions et les détails qui le font reconnaître comptaient : une manette de PS5 et pas une manette générique, un vrai modèle d'appareil photo, une vraie caméra de poche. Puis le propriétaire a trouvé l'ensemble « trop enfantin ». Les causes identifiées :
  - un trait noir épais partout ;
  - des couleurs saturées sur tout ;
  - un seul style pour tous les objets ;
  - des objets un peu jouets (clap, dés, anneaux).
  Ce qui a corrigé :
  - un trait fin ;
  - des aplats et une palette réduite ;
  - des supports variés (découpe, badge rond, timbre, écusson, deux encres) ;
  - un grand écart de tailles ;
  - retirer les objets « gadget ».
- Règle proposée : ajouter une fiche « illustration d'objets ».
  - Fidélité : la silhouette juste avant les détails, et 2 ou 3 détails qui identifient l'objet. Il doit se reconnaître à 48 px, sans logo de marque, avec des objets inventés quand c'est une marque (cartes, jeux).
  - Registre : un curseur de « ludique enfantin » à « ludique adulte ». Côté adulte : trait fin ou absent, 2 à 4 couleurs par objet, styles variés, pas de rondeurs partout.
  - Méthode : une planche de tous les objets côte à côte, validée avant de les poser dans la page.
- Où l'ajouter : `ux-art-direction/references/` (nouvelle fiche, ou dans `10-repertoire-styles-et-da.md`)
- Niveau de preuve : [N6] pour le registre ; [N3] pour la reconnaissance à petite taille (iconographie, NN/g)
- Critère de recette : chaque objet se reconnaît à 48 px sans son nom ; pas plus de 3 objets dans le même style ; le propriétaire valide la planche avant l'intégration.

### 5. Recette technique d'un autocollant qui se décolle [G]
- Ce qui s'est passé : il a fallu trouver la technique. Les points qui ont compté :
  - pli en `clip-path` polygone, 4 points toujours, donc animable ;
  - le dos en papier passe par une symétrie le long du pli ;
  - les SVG sont **convertis en WebP**, sinon le navigateur redessine tout le vectoriel à chaque image du pli ;
  - pas de filtre `drop-shadow` pendant l'animation (ombre dessinée dans l'image) ;
  - le vrai bord du dessin se lit dans les pixels opaques, car l'image a une marge transparente ;
  - au doigt, un toucher décolle et un deuxième pose ; l'appui maintenu permet de glisser sans bloquer le défilement (`touch-action: pan-y`).
- Règle proposée : ajouter « autocollant décollable » à la bibliothèque, avec ces points et la version tactile.
- Où l'ajouter : `ux-component-library` (nouveau composant)
- Niveau de preuve : [N4]
- Critère de recette : 60 images/s sur un téléphone moyen pendant le pli ; au doigt, la page défile toujours ; au clavier, Entrée décolle et recolle.

### 6. Personnage ou mascotte interactif : aucune règle [G]
- Ce qui s'est passé : un avatar dessiné devait vivre sans agacer. Ce qui a marché :
  - toutes les expressions ont les mêmes points, dans le même ordre, donc on peut animer de l'une à l'autre ;
  - jamais d'animation en boucle ;
  - un clic sur les lunettes, et le même état partagé par toutes les têtes de la page ;
  - un bouton équivalent pour le clavier.
  Ensuite, on a pu **le prendre et le déplacer**. Il réagit (surprise, bouche ouverte, balancement par un ressort), perd ses lunettes si on le secoue, sourit quand on le pose. Échap le ramène.
  Enfin, un « rangeur » remet les objets en place un par un. Ses mains doivent tenir les **vrais bords** de l'objet, inclinaison comprise. Sinon il « tient dans le vide », et c'est le premier défaut que le propriétaire a vu.
- Règle proposée : ajouter une fiche « personnage interactif ».
  - Un personnage qui réagit, il ne se donne pas en spectacle.
  - Pas de boucle infinie, un équivalent clavier, et mouvement réduit = fixe.
  - Ressort amorti plutôt que des courbes figées.
  - Pour une chorégraphie avec des objets : points de contact calculés sur la forme réelle (masque alpha et matrice de rotation), et interruption à tout moment.
  - Les refus sur le style du visage vont dans le profil, pas dans la suite.
- Où l'ajouter : `ux-motion-design` (nouvelle fiche), `ux-component-library` (composants « mascotte déplaçable », « assistant qui range »)
- Niveau de preuve : [N6] ; [N1] pour l'équivalent clavier et la pause (WCAG 2.1.1, 2.2.2)
- Critère de recette : aucun point de contact à plus de 6 px du bord de l'objet ; tout s'arrête au premier clic de l'utilisateur.

### 7. Un terminal caché doit ressembler à un vrai terminal [G]
- Ce qui s'est passé : la première version était un terminal aux couleurs du site, sans police à chasse fixe (« pas de terminal noir et vert »). Elle a été rejetée : « il faut que ce soit vraiment un terminal ». Ce qui a été attendu :
  - une fenêtre moderne avec barre et onglet ;
  - une police à chasse fixe du système et une invite `utilisateur@hôte:~$` ;
  - un curseur bloc ;
  - la commande tapée qui reste affichée ;
  - Tab, ↑↓, Ctrl+L, Ctrl+C ;
  - des messages d'erreur dans le ton d'un shell.
- Règle proposée : ajouter la règle « métaphore fidèle ». Quand une interface imite un objet connu (terminal, fenêtre, ticket, carte), les codes qui le font reconnaître passent avant la charte du site. Prévoir un composant « terminal factice accessible » : `dialog`, `role="log"`, libellés pour les lecteurs d'écran, version tactile sans clavier, aucune vraie commande système.
- Où l'ajouter : `ux-component-library` (nouveau composant), `ux-art-direction/references/07-monde-visuel-et-planches.md`
- Niveau de preuve : [N2] (loi de Jakob, modèles mentaux) ; [N3] retour terrain
- Critère de recette : une personne qui le voit 3 s dit « un terminal » ; utilisable au doigt sans clavier physique.

### 8. Une métaphore qui demande une explication a échoué [G]
- Ce qui s'est passé : sur un tableau blanc, les compétences déjà démontrées étaient marquées par un **tampon** que le visiteur appliquait lui-même. Retour : « pas clair ». Une **liste cochée au feutre**, avec pour chaque ligne l'endroit où ça a été fait, a été comprise tout de suite.
- Règle proposée : un test des 5 secondes pour toute métaphore ou interaction ludique qui porte une information. Si on doit l'expliquer, ou si l'information n'est visible qu'après une action, remplacer par une forme connue (liste, case cochée, étiquette). Le jeu peut s'ajouter par-dessus, jamais porter seul l'information.
- Où l'ajouter : `ux-ui-design/references/21-semiotique-et-affordances.md`
- Niveau de preuve : [N3] (NN/g, test des 5 secondes ; RM du projet : rien d'essentiel derrière un jeu)
- Critère de recette : l'information se lit sans aucune interaction.

### 9. Le décor qui concurrence le sujet [G]
- Ce qui s'est passé : des photos en plein écran derrière les autocollants (« je fais de la photo ») ont été rejetées. Les deux se battaient. Un décor évocateur et sombre (grille de viseur, coins, réglages) a été préféré.
- Règle proposée : dans une scène, un seul plan porte le contenu. Le décor évoque le thème (signe, cadre, texture) mais ne montre pas un autre contenu. Une photo n'est pas un fond, sauf si rien n'est posé dessus.
- Où l'ajouter : `ux-art-direction/references/08-composition-matiere-et-critique-visuelle.md`
- Niveau de preuve : [N2] (figure-fond, Gestalt)
- Critère de recette : aucun contenu informatif (photo, texte) sous un autre contenu animé.

### 10. Nom au survol pour les éléments décoratifs interactifs [G]
- Ce qui s'est passé : le propriétaire a demandé qu'au survol d'un autocollant, on lise ce qu'il représente.
- Règle proposée : tout objet illustré qu'on peut manipuler affiche son nom :
  - au survol à la souris ;
  - au toucher sur téléphone, environ 1,8 s ;
  - avec un libellé accessible si l'objet est focalisable.
  Une étiquette partagée suffit, placée au-dessus de l'objet et dans l'écran.
- Où l'ajouter : `ux-ui-design/references/03-onboarding-icones-feedback.md`
- Niveau de preuve : [N3] (WCAG 1.1.1 pour l'équivalent ; NN/g, icônes sans libellé)
- Critère de recette : chaque objet manipulable a un nom lisible sans deviner.

### 11. Page de liens (« link in bio ») et sémiotique [G]
- Ce qui s'est passé : la première page de liens (pastilles colorées et penchées) a été jugée pas assez claire. Il a été demandé d'appliquer la sémiotique et l'affordance, avec des icônes. Ce qui a marché :
  - l'**icône** dit quoi, le **texte** dit pourquoi, le **signe à droite** dit ce qui va se passer (↗ autre site, ↓ téléchargement, → ouvrir) ;
  - les deux gestes principaux en grandes tuiles ;
  - des boutons qui ont l'air de boutons (arête basse plus foncée qui s'écrase à l'appui) ;
  - tout tient sur un écran de téléphone, avec un QR code en plein écran ;
  - la vCard sans numéro de téléphone si le propriétaire le refuse.
- Règle proposée : ajouter un gabarit « page de liens pour un salon ou une rencontre » dans les gabarits, avec cette grammaire en trois signes. La fiche 21 était la bonne base, mais elle n'a pas d'exemple concret de ce type.
- Où l'ajouter : `ux-ui-design/assets/gabarits/` et `references/21-semiotique-et-affordances.md`
- Niveau de preuve : [N3]
- Critère de recette : 375×664 sans défilement ; chaque lien annonce son effet avant le clic.

### 12. La 3D jugée moins bonne que la 2D dessinée [G]
- Ce qui s'est passé : des objets 3D faits en code (three.js, sans modèle téléchargé) ont été jugés « peu qualitatifs », puis remplacés par des autocollants 2D. Pièges rencontrés :
  - une lumière ajoutée dans un objet qui apparaît fige la page (recompilation des shaders) ;
  - il faut tout compiler à l'avance (`compileAsync`) ;
  - c'est une dépendance lourde pour un site « JS sans dépendance ».
- Règle proposée : dans le choix de l'intensité, ne proposer la 3D que si des modèles de qualité existent ou si le budget le permet. Sinon, viser une 2D illustrée soignée. Ajouter les pièges three.js à la fiche performance.
- Où l'ajouter : `ux-motion-design/references/02-techniques-recettes.md` et `03-accessibilite-performance-recette.md`
- Niveau de preuve : [N6] pour le jugement ; [N4] pour les pièges techniques
- Critère de recette : aucune image figée de plus de 100 ms à l'arrivée d'un objet.

### 13. Recette automatique des scènes animées et du tactile [G]
- Ce qui s'est passé : chaque lot a demandé des scripts Playwright maison :
  - captures d'une scène à plusieurs moments du défilement ;
  - appui maintenu puis glisser au doigt, simulé par CDP (`Input.dispatchTouchEvent`), car `touchscreen.tap` ne suffit pas ;
  - secousse simulée ;
  - vérification sans JS et en mouvement réduit ;
  - débordement horizontal de 320 à 1920 px ;
  - planche contact des captures.
  Ces scripts vivaient dans un dossier temporaire, et ont failli être perdus au changement de compte.
- Règle proposée : fournir un script de recette du mouvement (scène pilotée, geste tactile long, mouvement réduit, sans JS, planche contact), et la règle « les scripts de vérification vont dans le dépôt (`scripts/verif/`), pas dans un dossier temporaire ».
- Où l'ajouter : `ux-motion-design/references/03-accessibilite-performance-recette.md` (+ `assets/`), `qa-perf-observability`
- Niveau de preuve : [N4]
- Critère de recette : une commande produit la planche contact d'une scène à 375 et 1440 px.

### 14. Passation : les règles du propriétaire n'étaient que dans la mémoire de l'IA [G]
- Ce qui s'est passé : au changement de compte, beaucoup de règles données en conversation n'étaient écrites que dans la mémoire de l'assistant. Exemples : textes interdits, données à ne jamais publier, styles refusés, ce qui exige un accord. `HANDOFF.md` était un journal chronologique de 180 lignes, et sa section « Où on en est » datait du premier jour. Il a fallu écrire une rubrique « Reprendre ici » avec :
  - l'état ;
  - la manière de travailler avec le propriétaire ;
  - toutes ses règles ;
  - où est quoi ;
  - les outils de vérification ;
  - les prochaines étapes ;
  - un ticket récapitulatif des décisions en attente.
- Règle proposée :
  - `HANDOFF.md` commence toujours par un état courant d'une page, réécrit à chaque session, et non par un journal.
  - Toute règle donnée par le propriétaire en conversation est recopiée le jour même dans le profil ou la passation, jamais seulement dans la mémoire de l'outil.
  - Les décisions en attente vont dans un ticket unique.
- Où l'ajouter : `start-here` (nouvelle fiche « passation et changement d'outil »), `product-spec-docs/references/03-adr-changelog-memoire-projet.md`
- Niveau de preuve : [N3] (retour terrain)
- Critère de recette : une IA neuve qui lit seulement `CLAUDE.md`, la passation et le ticket peut citer toutes les règles du propriétaire.

### 15. « Avis avant d'agir » ne convient pas à tous les propriétaires [G]
- Ce qui s'est passé : le préambule commun demande un avis point par point et d'attendre l'accord avant de modifier. Le propriétaire envoyait des lots de 10 à 13 retours dictés et attendait qu'on les applique directement, puis il jugeait sur le rendu. Attendre l'aurait ralenti à chaque lot.
- Règle proposée : ajouter un champ au profil, `mode de retours : avis d'abord | appliquer puis montrer`. En mode « appliquer », on interprète au plus probable, on dit l'interprétation dans la réponse et on garde l'avis pour les points à risque (texte d'identité, suppression, données).
- Où l'ajouter : préambule commun (`shared/skill-preamble.md`), `start-here/references/profile-template.md`
- Niveau de preuve : [N6]
- Critère de recette : le profil indique le mode, et le skill le respecte.

### 16. Messages dictés à la voix et ambiguïtés [G]
- Ce qui s'est passé : les lots arrivaient avec des fautes de dictée (« stickets », « retrier » pour « re-trier », « fais-le toi alors »). Une phrase était ambiguë : « faut revoir peut-être ce truc-là ».
- Règle proposée : pour un propriétaire qui dicte, reformuler en une ligne chaque point compris, et signaler explicitement le point le plus ambigu et le choix fait. Ne bloquer que si les deux lectures mènent à des travaux opposés.
- Où l'ajouter : préambule commun, ou `start-here`
- Niveau de preuve : [N6]
- Critère de recette : la réponse liste les points compris et nomme l'interprétation retenue pour l'ambigu.

### 17. Composants à ajouter à la bibliothèque (récapitulatif) [G]
Faits sur ce projet, et absents de `ux-component-library` :
- scène épinglée pilotée par le défilement (n° 1) ;
- autocollant décollable, avec dos et pli (n° 5) ;
- pose d'autocollants déclenchée par le défilement, avec variantes (n° 2, 3) ;
- mascotte déplaçable qui réagit, avec humeurs interpolées (n° 6) ;
- assistant qui range les objets un par un (n° 6) ;
- terminal factice accessible (n° 7) ;
- page de liens pour une rencontre, avec QR code plein écran et vCard (n° 11) ;
- texte qui s'imprime couche par couche, avec la buse qui suit (effet « impression 3D », `clip-path` en aller-retour) ;
- tableau blanc : liste cochée au feutre qui se dessine au défilement (`pathLength`, `stroke-dashoffset`) ;
- étiquette de nom partagée au survol (n° 10) ;
- menu latéral en encoche, avec une goutte fondue par un filtre SVG (premières planches) ;
- frise de parcours pilotée, aux couleurs de chaque étape.

## Ce qui a bien marché

- **`ux-ui-design/references/21-semiotique-et-affordances.md`** : la grammaire « signe = ce qui se passe » a donné la page de liens en un seul essai.
- **Captures réelles à 375 et 1440 px, à chaque lot** : les défauts visibles (main dans le vide, texte caché par un objet, débordement sous le menu) se sont vus avant le propriétaire.
- **Mouvement réduit et sans JS d'abord** : aucune scène n'a cassé l'accès au contenu.
- **Montrer d'abord une planche de tous les objets** (dessins côte à côte) avant de les poser : le problème « enfantin » s'est vu sur la planche.
- **Les sessions en parallèle** (`start-here/references/sessions-en-parallele.md`) : CV et identité visuelle sur des branches à part, sans conflit avec le chantier principal.
- **Vérifier les données privées avant chaque commit** : une recherche automatique du numéro de téléphone et des prénoms interdits dans le diff, sans jamais les afficher.

## Règles propres au projet (déjà dans son profil ou sa passation, pas pour la suite)
- [P] Préférences de style de l'avatar, et visages refusés.
- [P] Liste des mots interdits et des données à ne pas publier.
- [P] Choix des loisirs montrés et de leurs objets.
