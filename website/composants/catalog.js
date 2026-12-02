/* Catalogue de la bibliothèque de composants : source unique des fiches.
   Le tableau est du JSON strict (guillemets doubles, pas de virgule finale) : la page le lit,
   et scripts/check_components.py le vérifie. Format des champs : skill ux-component-library, fiche 02.
   Une fiche "ready" a un dossier <slug>/ avec demo.html (l'élément [data-snippet] est le HTML à copier)
   et les fichiers listés dans "code". Une fiche "idea" n'a pas encore de démo, mais déjà son prompt.
   terms[0] est le nom de référence en anglais, celui qu'une IA ou un moteur de recherche reconnaît. */
window.COMPONENT_CATALOG = [
  {
    "slug": "dock-magnification",
    "family": "Pointeur",
    "status": "ready",
    "name": "Dock avec magnification",
    "terms": [
      "macOS Dock magnification",
      "floating dock",
      "fisheye menu",
      "proximity-based scaling"
    ],
    "what": "Une barre d'icônes flottante en bas de l'écran. L'icône sous le pointeur grossit et se soulève, ses voisines un peu moins, selon une courbe en cloche : les icônes forment une vague qui suit le pointeur.",
    "use": "Lanceur de 5 à 10 actions fréquentes, portfolio, démo produit.",
    "avoid": "Navigation principale d'un outil métier, plus de 12 éléments.",
    "phone": "Cinq places au plus, dont un bouton « Plus » qui ouvre les autres. Un appui simple ouvre tout de suite ; appui puis glissement : les icônes grossissent et montent au-dessus du doigt, avec le libellé.",
    "reduced": "Aucune animation de taille : un fond teinté sous l'icône active et le libellé.",
    "keyboard": "Barre d'outils à tabindex itinérant : Tab pour entrer, flèches, Début et Fin, Entrée pour ouvrir. Le grossissement suit le focus.",
    "code": {
      "css": "dock.css",
      "js": "dock.js",
      "note": "Collez le HTML là où vous voulez le dock, puis chargez dock.css et dock.js. Les couleurs se règlent avec les variables --dock-* en haut du CSS ; branchez vos actions sur le clic de chaque bouton."
    }
  },
  {
    "slug": "magnetic-button",
    "family": "Pointeur",
    "status": "ready",
    "name": "Bouton magnétique",
    "terms": [
      "magnetic button",
      "magnetic hover effect"
    ],
    "what": "Le bouton se déplace légèrement vers le curseur quand celui-ci s'approche, puis revient en place avec un ressort.",
    "use": "Un seul appel à l'action principal par page.",
    "avoid": "Boutons de formulaire, listes de boutons, interfaces denses.",
    "phone": "Désactivé : simple retour d'appui (échelle 0,96).",
    "reduced": "Désactivé : le bouton ne bouge pas.",
    "keyboard": "Bouton natif, aucun déplacement au focus.",
    "code": {
      "css": "magnetic.css",
      "js": "magnetic.js",
      "note": "Ajoutez data-magnetic (force, 0.35 par défaut) et data-radius (zone d'attraction en px) sur un bouton ou un lien, avec le libellé dans .mag-label. Le déplacement est plafonné à 14 px."
    }
  },
  {
    "slug": "tilt-card",
    "family": "Pointeur",
    "status": "ready",
    "name": "Carte inclinée en 3D",
    "terms": [
      "3D tilt card",
      "parallax tilt hover",
      "perspective hover"
    ],
    "what": "La carte pivote de quelques degrés pour suivre le curseur, avec un reflet lumineux qui glisse à sa surface.",
    "use": "Visuel produit, carte de membre, couverture d'album.",
    "avoid": "Cartes qui contiennent du texte long ou des formulaires.",
    "phone": "Carte fixe : l'inclinaison au doigt gênerait le défilement.",
    "reduced": "Carte fixe, reflet statique.",
    "keyboard": "Aucun effet au focus ; le contour de focus reste visible.",
    "code": {
      "css": "tilt.css",
      "js": "tilt.js",
      "note": "Placez la carte .tilt dans un .tilt-wrap (qui porte la perspective). data-tilt règle l'inclinaison maximale en degrés. Le contenu reste un vrai lien ou bouton."
    }
  },
  {
    "slug": "spotlight-card",
    "family": "Pointeur",
    "status": "ready",
    "name": "Projecteur sur cartes",
    "terms": [
      "spotlight card",
      "cursor glow border",
      "mouse-tracking radial gradient"
    ],
    "what": "Une lumière douce suit le curseur et éclaire la bordure des cartes voisines, comme une lampe qu'on promène sur une grille.",
    "use": "Grille de fonctionnalités ou de tarifs, avec parcimonie.",
    "avoid": "Fond de page entier, plusieurs grilles sur la même page.",
    "phone": "Lumière au point de contact pendant l'appui.",
    "reduced": "Bordure statique légèrement éclairée sur la carte survolée.",
    "keyboard": "La carte focalisée reçoit l'éclairage complet.",
    "code": {
      "css": "spotlight.css",
      "js": "spotlight.js",
      "note": "Mettez data-spotlight sur la grille et la classe .spot sur chaque carte. La couleur de la lumière se règle avec --spot-light ; un lien dans le titre rend toute la carte cliquable."
    }
  },
  {
    "slug": "parallax-layers",
    "family": "Défilement",
    "status": "ready",
    "name": "Parallaxe multicouche",
    "terms": [
      "multi-layer parallax scrolling",
      "scroll-driven animations",
      "depth parallax"
    ],
    "what": "Plusieurs plans d'une même scène avancent à des vitesses différentes pendant le défilement et créent de la profondeur.",
    "use": "Héros d'une page vitrine, récit visuel.",
    "avoid": "Pages de lecture ou d'outil, plus d'une scène par page.",
    "phone": "Amplitude réduite de moitié, pas de couche fixe.",
    "reduced": "Scène immobile, tous les plans à leur place finale.",
    "keyboard": "Sans objet : décoratif, ne capte pas le focus.",
    "code": {
      "css": "parallax.css",
      "js": "parallax.js",
      "note": "Dans la section [data-parallax], chaque couche porte data-depth : 0 suit la page, 0.9 est presque immobile. Gardez le texte sur une couche lente mais lisible ; les décors sont aria-hidden."
    }
  },
  {
    "slug": "scroll-reveal",
    "family": "Défilement",
    "status": "ready",
    "name": "Apparition au défilement",
    "terms": [
      "scroll reveal",
      "animation-timeline: view()",
      "fade-up on scroll"
    ],
    "what": "Les blocs apparaissent en fondu et remontent de quelques pixels quand ils entrent à l'écran.",
    "use": "Longues pages de présentation.",
    "avoid": "Contenu au-dessus de la ligne de flottaison, tableaux, texte qu'on relit.",
    "phone": "Identique, déplacement plus court.",
    "reduced": "Contenu visible directement, sans animation.",
    "keyboard": "Le contenu reste lisible et focalisable avant son animation.",
    "code": {
      "css": "reveal.css",
      "js": "reveal.js",
      "note": "Ajoutez data-reveal sur chaque bloc ; un parent data-reveal-group crée la cascade. Sans JS, tout reste visible."
    }
  },
  {
    "slug": "scroll-text-reveal",
    "family": "Défilement",
    "status": "ready",
    "name": "Texte révélé mot à mot",
    "terms": [
      "scroll-linked text reveal",
      "text highlight on scroll",
      "word-by-word reveal"
    ],
    "what": "Un paragraphe s'éclaire mot après mot au rythme du défilement, du gris vers la couleur du texte.",
    "use": "Une phrase manifeste, pas un texte entier.",
    "avoid": "Texte d'information ou de lecture.",
    "phone": "Identique.",
    "reduced": "Texte entièrement visible.",
    "keyboard": "Sans objet.",
    "code": {
      "css": "text-reveal.css",
      "js": "text-reveal.js",
      "note": "Mettez data-text-reveal sur un paragraphe court de texte simple (le balisage interne est remplacé). Le texte complet reste lu une seule fois par les lecteurs d'écran."
    }
  },
  {
    "slug": "pinned-horizontal-scroll",
    "family": "Défilement",
    "status": "ready",
    "name": "Section épinglée qui défile à l'horizontale",
    "terms": [
      "pinned horizontal scroll",
      "scrollytelling",
      "sticky horizontal section"
    ],
    "what": "La section reste en place pendant que son contenu glisse de côté au fil du défilement vertical.",
    "use": "Étapes d'un processus, frise, galerie de réalisations.",
    "avoid": "Contenu essentiel, plus d'une section de ce type par page.",
    "phone": "Carrousel natif au balayage (scroll-snap) au lieu de l'épinglage.",
    "reduced": "Liste verticale classique.",
    "keyboard": "Chaque panneau est atteignable à la tabulation et se met à l'écran au focus.",
    "code": {
      "css": "pinned.css",
      "js": "pinned.js",
      "note": "Structure : [data-pinned] > .pin-sticky > .pin-track > .pin-panel. La hauteur de la section est calculée par le JS. Sur téléphone et en mouvement réduit, la piste devient un carrousel natif."
    }
  },
  {
    "slug": "reading-progress",
    "family": "Défilement",
    "status": "ready",
    "name": "Barre de progression de lecture",
    "terms": [
      "reading progress bar",
      "scroll progress indicator"
    ],
    "what": "Une fine barre en haut de la page indique où on en est dans l'article.",
    "use": "Articles et documentation longs.",
    "avoid": "Pages courtes, pages sans lecture linéaire.",
    "phone": "Identique.",
    "reduced": "Identique : elle suit le défilement sans animation propre.",
    "keyboard": "Sans objet : décorative.",
    "code": {
      "css": "progress.css",
      "js": "progress.js",
      "note": "Placez la barre une fois en haut du body. Les navigateurs récents la pilotent en CSS pur ; progress.js ne sert que de repli."
    }
  },
  {
    "slug": "text-scramble",
    "family": "Texte et chiffres",
    "status": "ready",
    "name": "Texte qui se décode",
    "terms": [
      "text scramble effect",
      "decode text animation"
    ],
    "what": "Les lettres défilent au hasard puis se figent une à une sur le bon mot.",
    "use": "Titre court d'un produit technique, une seule fois par page.",
    "avoid": "Texte long, texte que les lecteurs d'écran annoncent en boucle.",
    "phone": "Identique.",
    "reduced": "Texte final affiché directement.",
    "keyboard": "Sans objet ; le texte final est dans le DOM dès le départ pour les lecteurs d'écran.",
    "code": {
      "css": "scramble.css",
      "js": "scramble.js",
      "note": "Ajoutez data-scramble sur un titre court (data-scramble=\"load\" pour le jouer au chargement). replayScramble() le rejoue. Préférez une police à chasse fixe pour éviter que le mot change de largeur."
    }
  },
  {
    "slug": "number-ticker",
    "family": "Texte et chiffres",
    "status": "ready",
    "name": "Compteur animé",
    "terms": [
      "number ticker",
      "rolling digits",
      "count-up animation"
    ],
    "what": "Les chiffres roulent jusqu'à leur valeur quand ils arrivent à l'écran.",
    "use": "Quelques chiffres clés réels et sourcés.",
    "avoid": "Chiffres inventés, tableaux de données.",
    "phone": "Identique.",
    "reduced": "Valeur finale affichée directement.",
    "keyboard": "Sans objet ; la valeur finale est annoncée aux lecteurs d'écran.",
    "code": {
      "css": "ticker.css",
      "js": "ticker.js",
      "note": "Écrivez la valeur finale dans le HTML et répétez-la dans data-ticker (data-decimals, data-prefix, data-suffix facultatifs). N'animez que des chiffres réels et sourcés."
    }
  },
  {
    "slug": "sliding-tab-indicator",
    "family": "Transitions",
    "status": "ready",
    "name": "Indicateur d'onglet qui glisse",
    "terms": [
      "sliding tab indicator",
      "animated underline tabs",
      "magic line"
    ],
    "what": "Le soulignement de l'onglet actif glisse et s'étire jusqu'au nouvel onglet.",
    "use": "Onglets, sélecteur segmenté, filtres.",
    "avoid": "Plus de sept onglets.",
    "phone": "Identique, onglets défilables à l'horizontale s'ils débordent.",
    "reduced": "Le soulignement change de place sans glisser.",
    "keyboard": "Motif d'onglets ARIA : flèches, Début et Fin pour se déplacer, Entrée ou Espace pour activer.",
    "code": {
      "css": "tabs.css",
      "js": "tabs.js",
      "note": "Motif d'onglets ARIA complet (role=tablist, tab, tabpanel, aria-controls). L'indicateur est créé par le JS ; sa couleur vient de --tabs-accent."
    }
  },
  {
    "slug": "shared-element-transition",
    "family": "Transitions",
    "status": "ready",
    "name": "Transition d'élément partagé",
    "terms": [
      "shared element transition",
      "View Transitions API",
      "morph transition"
    ],
    "what": "Une vignette se transforme en page détaillée au lieu de disparaître : l'image s'agrandit jusqu'à sa nouvelle place.",
    "use": "Galerie vers fiche, liste vers détail.",
    "avoid": "Navigation entre pages sans élément commun.",
    "phone": "Identique, c'est là qu'elle aide le plus à garder le fil.",
    "reduced": "Simple fondu enchaîné, sans déplacement.",
    "keyboard": "Le focus arrive sur le titre de la nouvelle vue.",
    "code": {
      "css": "morph.css",
      "js": "morph.js",
      "note": "Repose sur la View Transitions API (Chrome, Edge, Safari 18). Ailleurs, la vue change sans animation. Pour une navigation entre pages, utilisez @view-transition { navigation: auto } avec le même view-transition-name."
    }
  },
  {
    "slug": "smooth-accordion",
    "family": "Transitions",
    "status": "ready",
    "name": "Accordéon fluide",
    "terms": [
      "animated accordion",
      "interpolate-size",
      "details/summary height animation"
    ],
    "what": "Le contenu se déplie avec une hauteur animée par le navigateur, sans saut, et le chevron pivote. Un seul élément ouvert à la fois (attribut name).",
    "use": "FAQ, réglages avancés.",
    "avoid": "Contenu essentiel caché par défaut.",
    "phone": "Identique, zone d'appui sur toute la ligne.",
    "reduced": "Ouverture instantanée, chevron sans rotation animée.",
    "keyboard": "details/summary natif : Entrée et Espace.",
    "code": {
      "css": "accordion.css",
      "note": "Aucun JS : details/summary natifs et interpolate-size. L'attribut name commun n'ouvre qu'un élément à la fois ; retirez-le pour en ouvrir plusieurs. Exception assumée : la hauteur est animée par le navigateur."
    }
  },
  {
    "slug": "bottom-sheet",
    "family": "Pensés pour le doigt",
    "status": "ready",
    "name": "Feuille du bas déplaçable",
    "terms": [
      "draggable bottom sheet",
      "bottom sheet with snap points",
      "drawer"
    ],
    "what": "Un panneau monte du bas de l'écran ; on le tire par sa poignée et il s'arrête à mi-hauteur ou en plein écran.",
    "use": "Filtres, détails sur une carte, actions contextuelles.",
    "avoid": "Formulaires longs, contenu principal.",
    "phone": "Format natif.",
    "reduced": "Ouverture et fermeture sans glissement animé.",
    "keyboard": "Dialogue modal natif : focus piégé, Échap ferme, focus rendu au bouton d'ouverture. Poignée réglable aux flèches haut et bas.",
    "code": {
      "css": "sheet.css",
      "js": "sheet.js",
      "note": "Un bouton data-sheet-open=\"id\" ouvre le dialog.sheet correspondant. Les arrêts (mi-hauteur, plein écran) se règlent dans STOPS en haut du JS. Au-delà de 720 px, panneau latéral."
    }
  },
  {
    "slug": "swipe-deck",
    "family": "Pensés pour le doigt",
    "status": "ready",
    "name": "Pile de cartes à balayer",
    "terms": [
      "swipe deck",
      "swipeable card stack"
    ],
    "what": "On jette la carte du dessus d'un geste vers la gauche ou la droite pour passer à la suivante.",
    "use": "Choix rapides un par un, onboarding.",
    "avoid": "Décisions importantes ou irréversibles.",
    "phone": "Format natif.",
    "reduced": "La carte disparaît sans s'envoler.",
    "keyboard": "Deux boutons visibles et les flèches gauche et droite.",
    "code": {
      "css": "deck.css",
      "js": "deck.js",
      "note": "Écoutez l'événement deck:choice sur [data-swipe-deck] pour enregistrer le choix. Les boutons et les flèches du clavier donnent le même résultat que le geste."
    }
  },
  {
    "slug": "marquee",
    "family": "Ambiance",
    "status": "ready",
    "name": "Défilement infini de logos",
    "terms": [
      "infinite marquee",
      "logo ticker",
      "logo cloud"
    ],
    "what": "Une bande de logos ou de mots défile en boucle, sans couture visible.",
    "use": "Références clients réelles.",
    "avoid": "Logos sans autorisation, information à lire.",
    "phone": "Identique, pause au toucher.",
    "reduced": "Bande immobile, logos alignés.",
    "keyboard": "Bouton pause visible (WCAG 2.2.2).",
    "code": {
      "css": "marquee.css",
      "js": "marquee.js",
      "note": "Une seule liste dans le HTML : le JS crée la copie masquée pour la boucle. data-speed règle la vitesse en pixels par seconde. N'affichez que des références autorisées."
    }
  }
];
