/* Catalogue de la bibliothèque de composants : source unique des fiches.
   Le tableau est du JSON strict (guillemets doubles, pas de virgule finale) : la page le lit,
   et scripts/check_components.py le vérifie. Format des champs : skill ux-component-library, fiche 02.
   Une fiche "ready" a un dossier <slug>/ avec demo.html (l'élément [data-snippet] est le HTML à copier)
   et les fichiers listés dans "code". Une fiche "idea" n'a pas encore de démo, mais déjà son prompt.
   terms[0] est le nom de référence en anglais, celui qu'une IA ou un moteur de recherche reconnaît. */
window.COMPONENT_CATALOG = [
  {
    "slug": "setup-wizard",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Assistant de configuration",
    "terms": [
      "setup wizard",
      "onboarding wizard",
      "first-run experience",
      "staged disclosure"
    ],
    "question": "Comment régler l’outil à la première ouverture, sans tout demander d’un coup ?",
    "what": "À la première ouverture, une question par écran règle l’outil et mène à un premier résultat. Le plan reste visible, une étape n’apparaît que si une réponse la rend utile, et l’on peut remettre à plus tard.",
    "use": "Réglages nécessaires avant de commencer : profil, usage, unités, premier rappel. Aussi pour une tâche rare comme une déclaration.",
    "avoid": "Présenter les fonctions de l’outil, ou une saisie répétée souvent : un formulaire sur une page va plus vite.",
    "phone": "Le plan devient une ligne « Étape 2 sur 4 ». Les choix restent assez grands pour le pouce.",
    "reduced": "Les étapes se remplacent sans glissement.",
    "keyboard": "Tab parcourt l’étape, les flèches changent de choix, Entrée continue. Le titre de la nouvelle étape reçoit le focus.",
    "code": {
      "css": "wizard.css",
      "js": "wizard.js",
      "note": "Chaque étape est une section avec data-etape et data-nom. data-si=\"champ=valeur\" la réserve à une réponse. Remplacez les fonctions bilan() et resultat() par les vôtres, et enregistrez les réponses pour permettre la reprise."
    },
    "parts": [{"fr": "Écran d’accueil", "en": "welcome screen"}, {"fr": "Question de profil", "en": "segmentation question"}, {"fr": "Étape conditionnelle", "en": "branching step"}, {"fr": "Réglage déjà rempli", "en": "smart default"}, {"fr": "Récapitulatif", "en": "review step"}, {"fr": "Premier résultat utile", "en": "activation, aha moment"}, {"fr": "Remettre à plus tard", "en": "skip, save and resume"}],
    "controls": [
      {"id": "plan", "label": "Plan des étapes", "type": "segmented", "default": "gauche", "options": [{"value": "gauche", "label": "À gauche"}, {"value": "droite", "label": "À droite", "css": ".wz{grid-template-columns:minmax(0,1fr) 13.5rem !important}.wz-cote{order:2 !important}"}, {"value": "sans", "label": "Sans", "css": ".wz-cote{display:none !important}.wz{grid-template-columns:minmax(0,1fr) !important}"}]},
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 40, "step": 2, "default": 22, "unit": "px", "css": ".wz{border-radius:$px !important}"},
      {"id": "duree", "label": "Durée du passage", "type": "range", "min": 80, "max": 800, "step": 20, "default": 260, "unit": "ms", "css": ".wz section.vient > *{animation-duration:$ms !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "dock-magnification",
    "carte": [1, 2, 300],
    "family": "Saisir et agir",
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
    },
    "parts": [{"fr": "Dock", "en": "dock", "sel": ".dock"}, {"fr": "Tuile", "en": "dock tile", "sel": ".dock-tile"}, {"fr": "Libellé au survol", "en": "tooltip"}],
    "controls": [{"id": "max", "label": "Taille max au survol", "type": "range", "target": "[data-dock]", "attr": "data-max", "default": 80, "min": 56, "max": 104, "step": 4, "unit": "px"}, {"id": "range", "label": "Portée de la vague", "type": "range", "target": "[data-dock]", "attr": "data-range", "default": 140, "min": 80, "max": 220, "step": 10, "unit": "px"}, {"id": "rayon", "label": "Arrondi des tuiles", "type": "range", "min": 0, "max": 50, "step": 2, "default": 24, "unit": "%", "css": ".dock-tile{border-radius:$% !important}"}]
  },
  {
    "slug": "magnetic-button", "carte": [1, 2, 300],
    "family": "Saisir et agir",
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
    },
    "controls": [
      {
        "id": "strength",
        "label": "Force magnétique",
        "type": "range",
        "target": "[data-magnetic]",
        "attr": "data-magnetic",
        "default": 0.35,
        "min": 0.1,
        "max": 0.65,
        "step": 0.05
      },
      {
        "id": "radius",
        "label": "Rayon d'attraction",
        "type": "range",
        "target": "[data-magnetic]",
        "attr": "data-radius",
        "default": 80,
        "min": 40,
        "max": 160,
        "step": 10,
        "unit": "px"
      },
      {
        "id": "btnRadius",
        "label": "Forme du bouton",
        "type": "segmented",
        "target": ":root",
        "cssVar": "--mag-radius",
        "default": "999px",
        "options": [
          { "value": "8px", "label": "Rectangle" },
          { "value": "14px", "label": "Adouci" },
          { "value": "999px", "label": "Pilule" }
        ]
      }
    ]
  },
  {
    "slug": "tilt-card",
    "family": "Donner du caractère",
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
    },
    "controls": [
      {
        "id": "tilt",
        "label": "Inclinaison max",
        "type": "range",
        "target": "[data-tilt]",
        "attr": "data-tilt",
        "default": 8,
        "min": 2,
        "max": 16,
        "step": 1,
        "unit": "deg"
      },
      {
        "id": "glare",
        "label": "Intensité du reflet",
        "type": "range",
        "target": ":root",
        "cssVar": "--tilt-glare-max",
        "default": 0.28,
        "min": 0,
        "max": 0.55,
        "step": 0.05
      },
      {
        "id": "cardRadius",
        "label": "Rayon de la carte",
        "type": "range",
        "target": ":root",
        "cssVar": "--tilt-radius",
        "unit": "px",
        "default": 16,
        "min": 6,
        "max": 28,
        "step": 2
      }
    ]
  },
  {
    "slug": "spotlight-card",
    "family": "Donner du caractère",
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
    },
    "controls": [
      {"id": "spotSize", "label": "Diamètre du faisceau", "type": "range", "target": ":root", "cssVar": "--spot-size", "unit": "px", "default": 260, "min": 140, "max": 420, "step": 20},
      {"id": "accent", "label": "Couleur du projecteur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "parallax-layers", "carte": [2, 3, 400], "defile": true,
    "family": "Donner du caractère",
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
    },
    "controls": [
      {"id": "ciel", "label": "Moment du jour", "type": "segmented", "default": "jour", "options": [{"value": "jour", "label": "Jour"}, {"value": "soir", "label": "Soir", "css": ".plx{background:linear-gradient(#5b3a7a,#ff9a6b) !important}.plx-content{color:#fff !important}"}, {"value": "nuit", "label": "Nuit", "css": ".plx{background:linear-gradient(#0d1330,#2c3a6e) !important}.plx-content{color:#fff !important}"}]},
      {"id": "titre", "label": "Taille du titre", "type": "range", "min": 28, "max": 96, "step": 2, "default": 64, "unit": "px", "css": ".plx-content h1{font-size:$px !important}"},
      {"id": "relief", "label": "Hauteur du relief", "type": "range", "min": 160, "max": 460, "step": 10, "default": 340, "unit": "px", "css": ".plx-layer svg{height:$px !important}"}
    ]
  },
  {
    "slug": "scroll-reveal", "carte": [1, 3, 460], "defile": true,
    "family": "Donner du caractère",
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
    },
    "controls": [
      {"id": "duree", "label": "Durée", "type": "range", "min": 100, "max": 1500, "step": 50, "default": 500, "unit": "ms", "css": ".reveal-ready [data-reveal]{transition-duration:$ms !important}"},
      {"id": "distance", "label": "Distance parcourue", "type": "range", "min": 0, "max": 120, "step": 4, "default": 16, "unit": "px", "css": ".reveal-ready [data-reveal]:not(.is-in){transform:translateY($px) !important}"},
      {"id": "decalage", "label": "Écart entre les blocs", "type": "range", "min": 0, "max": 500, "step": 20, "default": 0, "unit": "ms", "css": ".reveal-ready [data-reveal]:nth-child(2){transition-delay:$ms !important}.reveal-ready [data-reveal]:nth-child(3){transition-delay:calc($ms * 2) !important}"}
    ]
  },
  {
    "slug": "scroll-text-reveal", "carte": [1, 3, 460], "defile": true,
    "family": "Donner du caractère",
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
    },
    "controls": [
      {"id": "taille", "label": "Taille du texte", "type": "range", "min": 24, "max": 80, "step": 2, "default": 48, "unit": "px", "css": ".txr{font-size:$px !important}"},
      {"id": "attente", "label": "Force des mots à venir", "type": "range", "min": 10, "max": 70, "step": 5, "default": 35, "unit": "%", "css": ".txr-ready .txr-word:not(.is-lit){opacity:calc($ / 100) !important}"},
      {"id": "aligne", "label": "Alignement", "type": "segmented", "default": "gauche", "options": [{"value": "gauche", "label": "À gauche"}, {"value": "centre", "label": "Au centre", "css": ".txr{text-align:center !important}"}]}
    ]
  },
  {
    "slug": "pinned-horizontal-scroll", "carte": [2, 3, 460], "defile": true,
    "family": "Donner du caractère",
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
    },
    "controls": [
      {"id": "hauteur", "label": "Hauteur des panneaux", "type": "range", "min": 200, "max": 420, "step": 10, "default": 260, "unit": "px", "css": ".pin-panel{min-height:$px !important;height:$px !important}"},
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 40, "step": 2, "default": 12, "unit": "px", "css": ".pin-panel{border-radius:$px !important}"},
      {"id": "titre", "label": "Taille des titres", "type": "range", "min": 16, "max": 36, "step": 1, "default": 20, "unit": "px", "css": ".pin-panel h3{font-size:$px !important}"},
      {"id": "numeros", "label": "Numéros", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichés", "offLabel": "Masqués", "css": ".pin-num{display:none !important}"}
    ]
  },
  {
    "slug": "reading-progress", "carte": [1, 3, 460], "defile": true,
    "family": "Se repérer et naviguer",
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
    },
    "controls": [
      {"id": "hauteur", "label": "Épaisseur", "type": "range", "min": 2, "max": 16, "step": 1, "default": 3, "unit": "px", "css": ".rp{height:$px !important}"},
      {"id": "place", "label": "Place", "type": "segmented", "default": "haut", "options": [{"value": "haut", "label": "En haut"}, {"value": "bas", "label": "En bas", "css": ".rp{top:auto !important;bottom:0 !important}"}]},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "text-scramble",
    "family": "Donner du caractère",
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
    },
    "controls": [
      {"id": "taille", "label": "Taille du texte", "type": "range", "min": 22, "max": 80, "step": 2, "default": 60, "unit": "px", "css": ".scr{font-size:$px !important}"},
      {"id": "police", "label": "Lettres", "type": "segmented", "default": "texte", "options": [{"value": "texte", "label": "Du texte"}, {"value": "mono", "label": "Chasse fixe", "css": ".scr{font-family:ui-monospace,Consolas,monospace !important}"}]}
    ]
  },
  {
    "slug": "number-ticker",
    "family": "Comprendre une donnée",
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
    },
    "controls": [
      {"id": "taille", "label": "Taille des chiffres", "type": "range", "min": 24, "max": 88, "step": 2, "default": 48, "unit": "px", "css": ".tick-value{font-size:$px !important}"},
      {"id": "aligne", "label": "Alignement", "type": "segmented", "default": "gauche", "options": [{"value": "gauche", "label": "À gauche"}, {"value": "centre", "label": "Au centre", "css": ".tick-item{text-align:center !important;justify-items:center !important;align-items:center !important}"}]},
      {"id": "filets", "label": "Filets", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".tick-item{border-color:transparent !important}"}
    ]
  },
  {
    "slug": "rotating-words",
    "family": "Donner du caractère",
    "status": "ready",
    "name": "Mot qui change dans une phrase",
    "terms": [
      "rotating words",
      "text rotate",
      "word carousel",
      "animated headline"
    ],
    "what": "Dans une phrase fixe, un mot glisse vers le haut et laisse la place au suivant, en boucle toutes les 2,2 s. La largeur réservée est celle du mot le plus long : la phrase ne saute pas.",
    "use": "Un titre qui s'adresse à plusieurs publics (3 à 5 mots courts).",
    "avoid": "Information que l'utilisateur doit lire en entier, plus de 5 mots.",
    "phone": "Identique ; la rotation s'arrête quand la phrase sort de l'écran.",
    "reduced": "Aucune rotation : la phrase cite tous les mots (« artisans, associations et commerçants »).",
    "keyboard": "Bouton pause visible (WCAG 2.2.2). Les lecteurs d'écran lisent une phrase fixe qui cite tous les mots.",
    "code": {
      "css": "rotating.css",
      "js": "rotating.js",
      "note": "Entourez le mot variable d'un span data-rotate=\"mot1, mot2, mot3\" dans un titre data-rotate-sentence, avec un bouton .rot-pause juste après. data-interval règle le rythme en ms."
    },
    "controls": [
      {"id": "style", "label": "Mise en valeur", "type": "segmented", "default": "origine", "options": [{"value": "origine", "label": "D’origine"}, {"value": "surligne", "label": "Surligné", "css": ".rot-word{background:#ffc21f !important;color:#1a1220 !important;padding-inline:.15em !important;border-radius:.12em !important}"}, {"value": "souligne", "label": "Souligné", "css": ".rot-word{text-decoration:underline !important;text-decoration-thickness:.08em !important;text-underline-offset:.14em !important}"}]},
      {"id": "taille", "label": "Taille de la phrase", "type": "range", "min": 22, "max": 72, "step": 2, "default": 48, "unit": "px", "css": ".rot{font-size:$px !important}"},
      {"id": "duree", "label": "Durée du passage", "type": "range", "min": 80, "max": 900, "step": 20, "default": 300, "unit": "ms", "css": ".rot-word{transition-duration:$ms !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "sliding-tab-indicator",
    "family": "Se repérer et naviguer",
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
    },
    "parts": [{"fr": "Barre d’onglets", "en": "tab list", "sel": ".tabs-list"}, {"fr": "Onglet", "en": "tab", "sel": "[role=tab]"}, {"fr": "Indicateur", "en": "active indicator", "sel": "[aria-selected=true]"}, {"fr": "Panneau", "en": "tab panel", "sel": ".tabs-panel"}],
    "controls": [{"id": "trait", "label": "Épaisseur du trait", "type": "range", "min": 1, "max": 10, "step": 1, "default": 2, "unit": "px", "css": ".tabs-indicator{height:$px !important}"}, {"id": "duree", "label": "Durée du glissement", "type": "range", "min": 60, "max": 900, "step": 20, "default": 300, "unit": "ms", "css": ".tabs-indicator{transition-duration:$ms !important}"}, {"id": "ecart", "label": "Espace entre les onglets", "type": "range", "min": 0, "max": 32, "step": 2, "default": 4, "unit": "px", "css": ".tabs-list{gap:$px !important}"}, {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}]
  },
  {
    "slug": "shared-element-transition",
    "family": "Se repérer et naviguer",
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
    },
    "controls": [
      {"id": "duree", "label": "Durée du passage", "type": "range", "min": 100, "max": 1200, "step": 50, "default": 350, "unit": "ms", "css": "::view-transition-group(*){animation-duration:$ms !important}"},
      {"id": "rayon", "label": "Arrondi des images", "type": "range", "min": 0, "max": 48, "step": 2, "default": 10, "unit": "px", "css": ".morph-img{border-radius:$px !important}"},
      {"id": "colonne", "label": "Largeur des vignettes", "type": "range", "min": 110, "max": 280, "step": 10, "default": 150, "unit": "px", "css": ".morph-grid{grid-template-columns:repeat(auto-fill,minmax($px,1fr)) !important}"}
    ]
  },
  {
    "slug": "smooth-accordion",
    "family": "Se repérer et naviguer",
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
    },
    "controls": [
      {"id": "duree", "label": "Durée d’ouverture", "type": "range", "min": 60, "max": 900, "step": 20, "default": 250, "unit": "ms", "css": ".acc details::details-content,.acc summary::after{transition-duration:$ms !important}"},
      {"id": "ligne", "label": "Hauteur des questions", "type": "range", "min": 44, "max": 88, "step": 2, "default": 56, "unit": "px", "css": ".acc summary{min-height:$px !important}"},
      {"id": "texte", "label": "Taille des questions", "type": "range", "min": 15, "max": 26, "step": 1, "default": 16, "unit": "px", "css": ".acc summary{font-size:$px !important}"}
    ]
  },
  {
    "slug": "bottom-sheet",
    "carte": [1, 3, 460],
    "family": "Saisir et agir",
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
    },
    "parts": [{"fr": "Feuille du bas", "en": "bottom sheet", "sel": ".sheet"}, {"fr": "Poignée", "en": "drag handle", "sel": ".sheet-handle"}, {"fr": "Voile", "en": "backdrop"}, {"fr": "Zone qui défile", "en": "sheet body", "sel": ".sheet-body"}],
    "controls": [{"id": "rayon", "label": "Arrondi du haut", "type": "range", "min": 0, "max": 44, "step": 2, "default": 32, "unit": "px", "css": ".sheet{border-radius:$px $px 0 0 !important}"}, {"id": "poignee", "label": "Poignée", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Visible", "offLabel": "Cachée", "css": ".sheet-handle::before{visibility:hidden !important}"}, {"id": "voile", "label": "Voile derrière", "type": "segmented", "default": "normal", "options": [{"value": "normal", "label": "Normal"}, {"value": "leger", "label": "Léger", "css": ".sheet::backdrop{background:rgb(0 0 0 / .14) !important}"}, {"value": "fort", "label": "Fort", "css": ".sheet::backdrop{background:rgb(0 0 0 / .7) !important}"}]}],
    "ecran": "telephone",
    "vise": ".sheet",
    "montre": "[data-sheet-open]"
  },
  {
    "slug": "swipe-deck",
    "family": "Saisir et agir",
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
    },
    "controls": [{"id": "rayon", "label": "Arrondi des cartes", "type": "range", "min": 0, "max": 44, "step": 2, "default": 32, "unit": "px", "css": ".deck-card{border-radius:$px !important}"}, {"id": "largeur", "label": "Largeur de la pile", "type": "range", "min": 240, "max": 400, "step": 10, "default": 360, "unit": "px", "css": ".deck{width:min($px,100%) !important}"}, {"id": "duree", "label": "Durée du départ", "type": "range", "min": 80, "max": 900, "step": 20, "default": 300, "unit": "ms", "css": ".deck-card{transition-duration:$ms !important}"}],
    "ecran": "telephone",
    "vise": ".deck",
    "parts": [{"fr": "Pile de cartes", "en": "swipe deck", "sel": ".deck-stack"}, {"fr": "Boutons équivalents", "en": "swipe actions", "sel": ".deck-actions"}]
  },
  {
    "slug": "swipe-actions",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Actions au glissement",
    "terms": [
      "swipe actions",
      "swipe to delete",
      "swipe row",
      "leading and trailing swipe actions"
    ],
    "what": "On glisse une ligne de liste vers la gauche pour révéler ses actions (archiver, supprimer). Relâchée après la moitié, elle reste ouverte ; une seule ligne ouverte à la fois.",
    "use": "Listes de messages, tâches ou fichiers avec deux actions fréquentes.",
    "avoid": "Seul moyen d'accéder à une action, actions destructrices sans annulation possible.",
    "phone": "Format natif ; le geste vertical continue de faire défiler la liste.",
    "reduced": "La ligne s'ouvre et se ferme sans glisser.",
    "keyboard": "Bouton « Actions » sur chaque ligne (aria-expanded), focus sur la première action, Échap referme. Actions fermées inertes.",
    "code": {
      "css": "swipe-actions.css",
      "js": "swipe-actions.js",
      "note": "Chaque .swa-row contient .swa-actions puis .swa-content avec son bouton .swa-toggle. Écoutez l'événement swipe-action sur la liste pour exécuter l'action ; prévoyez une annulation pour la suppression."
    },
    "controls": [{"id": "ligne", "label": "Hauteur des lignes", "type": "range", "min": 64, "max": 112, "step": 2, "default": 84, "unit": "px", "css": ".swa-content{min-height:$px !important}"}, {"id": "duree", "label": "Durée du retour", "type": "range", "min": 60, "max": 800, "step": 20, "default": 260, "unit": "ms", "css": ".swa-content{transition-duration:$ms !important}"}, {"id": "points", "label": "Bouton ⋯", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Marqué", "offLabel": "Discret", "css": ".swa-toggle svg{opacity:.35 !important}"}],
    "ecran": "telephone",
    "vise": ".swa-row:nth-child(2)",
    "montre": ".swa-row:nth-child(2) .swa-toggle",
    "parts": [{"fr": "Ligne glissable", "en": "swipeable row", "sel": ".swa-row:nth-child(2)"}, {"fr": "Actions révélées", "en": "revealed actions", "sel": ".swa-row:nth-child(2) .swa-actions"}, {"fr": "Bouton d’options", "en": "overflow button", "sel": ".swa-row:nth-child(2) .swa-toggle"}]
  },
  {
    "slug": "pull-to-refresh",
    "carte": [1, 3, 460],
    "defile": true,
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Tirer pour actualiser",
    "terms": [
      "pull to refresh",
      "pull-down refresh",
      "elastic overscroll"
    ],
    "what": "Tout en haut d'une liste qui défile, on tire vers le bas : la liste descend avec de la résistance, une flèche tourne, et au-delà de 70 px la liste se recharge.",
    "use": "Fils d'actualité, boîtes de réception, listes qui changent souvent.",
    "avoid": "Page entière (le navigateur a déjà son propre geste), contenu qui ne change pas.",
    "phone": "Format natif, dans une zone qui défile. Sur ordinateur : bouton « Actualiser ».",
    "reduced": "Pas de glissement ni de rotation : la liste se recharge, l'état est annoncé en texte.",
    "keyboard": "Bouton « Actualiser » visible, état annoncé par une zone role=status.",
    "code": {
      "css": "pull.css",
      "js": "pull.js",
      "note": "Écoutez l'événement pull-refresh sur [data-pull-refresh], chargez vos données, puis appelez event.detail.done() (avec un message facultatif). Un délai de sécurité de 10 s libère le composant si rien ne répond."
    },
    "controls": [{"id": "ligne", "label": "Espace des lignes", "type": "range", "min": 6, "max": 28, "step": 1, "default": 10, "unit": "px", "css": ".ptr-list li{padding-block:$px !important}"}, {"id": "photos", "label": "Photos", "type": "toggle", "default": "oui", "css": ".ptr-list img{display:none !important}.ptr-list .rang{grid-template-columns:1fr !important}", "onValue": "oui", "offValue": "non", "onLabel": "Affichées", "offLabel": "Masquées"}, {"id": "rond", "label": "Taille du témoin", "type": "range", "min": 28, "max": 64, "step": 2, "default": 44, "unit": "px", "css": ".ptr-indicator{width:$px !important;height:$px !important}"}, {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}],
    "ecran": "telephone",
    "vise": ".ptr-refresh",
    "parts": [{"fr": "Liste à tirer", "en": "pull to refresh", "sel": ".ptr-scroll"}, {"fr": "Bouton équivalent", "en": "refresh button", "sel": ".ptr-refresh"}, {"fr": "Message d’état", "en": "status message", "sel": "[data-ptr-status]"}]
  },
  {
    "slug": "marquee", "carte": [2, 2, 352],
    "family": "Donner du caractère",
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
    },
    "controls": [
      {"id": "duree", "label": "Durée d’un tour", "type": "range", "min": 6, "max": 80, "step": 2, "default": 26, "unit": "s", "css": ".mq-track{animation-duration:$s !important}"},
      {"id": "ecart", "label": "Espace entre les noms", "type": "range", "min": 12, "max": 120, "step": 4, "default": 48, "unit": "px", "css": ".mq-list{gap:$px !important;padding-inline:calc($px / 2) !important}"},
      {"id": "sens", "label": "Sens", "type": "segmented", "default": "gauche", "options": [{"value": "gauche", "label": "Vers la gauche"}, {"value": "droite", "label": "Vers la droite", "css": ".mq-track{animation-direction:reverse !important}"}]},
      {"id": "texte", "label": "Taille des noms", "type": "range", "min": 14, "max": 48, "step": 2, "default": 20, "unit": "px", "css": ".mq-list li{font-size:$px !important}"}
    ]
  },
  {
    "slug": "bottom-tab-bar",
    "carte": [1, 3, 460],
    "defile": true,
    "family": "Se repérer et naviguer",
    "status": "ready",
    "name": "Barre d'onglets du bas",
    "terms": [
      "bottom tab bar",
      "bottom navigation bar",
      "tab bar"
    ],
    "what": "La navigation principale d'une application mobile : trois à cinq destinations en bas de l'écran, à portée de pouce, avec l'onglet courant marqué et un badge de compteur.",
    "use": "PWA ou site mobile avec trois à cinq sections de même niveau consultées souvent.",
    "avoid": "Plus de cinq destinations, actions (créer, supprimer), parcours linéaire.",
    "phone": "Format natif : la barre respecte la zone de sécurité du bas (encoche, barre de geste).",
    "reduced": "Aucune animation.",
    "keyboard": "Liens ordinaires dans un nav nommé ; aria-current=\"page\" sur l'onglet courant, badge lu avec son libellé.",
    "code": {
      "css": "tabbar.css",
      "note": "Réglez le nombre d'onglets avec --tb-n sur le nav et ajoutez la classe has-tabbar au body pour que le contenu ne passe pas dessous. data-hide-desktop masque la barre au-delà de 900 px, quand une barre latérale prend le relais. Pensez à viewport-fit=cover dans la balise meta viewport."
    },
    "parts": [{"fr": "Barre d’onglets", "en": "tab bar", "sel": ".tabbar"}, {"fr": "Onglet actif", "en": "active tab", "sel": ".tabbar [aria-current]"}, {"fr": "Pastille de compteur", "en": "badge", "sel": ".tb-badge"}],
    "controls": [{"id": "hauteur", "label": "Hauteur de la barre", "type": "range", "min": 52, "max": 88, "step": 2, "default": 68, "unit": "px", "css": ".tabbar a{min-height:$px !important;height:$px !important}"}, {"id": "repere", "label": "Repère de l’onglet actif", "type": "segmented", "default": "trait", "options": [{"value": "trait", "label": "Trait en haut"}, {"value": "fond", "label": "Fond teinté", "css": ".tabbar a[aria-current=\"page\"]::before{height:0 !important}.tabbar a[aria-current=\"page\"]{background:color-mix(in srgb,currentColor 12%,transparent) !important}"}, {"value": "couleur", "label": "Couleur seule", "css": ".tabbar a[aria-current=\"page\"]::before{height:0 !important}"}]}, {"id": "icone", "label": "Taille des icônes", "type": "range", "min": 18, "max": 32, "step": 2, "default": 24, "unit": "px", "css": ".tabbar svg{width:$px !important;height:$px !important}"}, {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}],
    "ecran": "telephone",
    "vise": ".tabbar"
  },
  {
    "slug": "hide-on-scroll-header",
    "carte": [1, 3, 460],
    "defile": true,
    "family": "Se repérer et naviguer",
    "status": "ready",
    "name": "En-tête qui se cache au défilement",
    "terms": [
      "hide on scroll header",
      "auto-hiding header",
      "headroom"
    ],
    "what": "L'en-tête disparaît quand on descend pour laisser la place au contenu, et revient dès qu'on remonte un peu.",
    "use": "Pages de lecture longues sur mobile, listes à faire défiler.",
    "avoid": "En-tête qui porte une action indispensable en permanence (panier d'achat, recherche active), pages courtes.",
    "phone": "Format natif : le gain de hauteur compte surtout sur téléphone.",
    "reduced": "L'en-tête reste affiché en permanence.",
    "keyboard": "Revient dès qu'un de ses éléments reçoit le focus ; jamais caché près du haut de la page.",
    "code": {
      "css": "header.css",
      "js": "header.js",
      "note": "Ajoutez data-hide-on-scroll sur l'en-tête .hd. Les seuils (12 px vers le bas pour cacher, 6 px vers le haut pour montrer) sont en haut du JS."
    },
    "parts": [{"fr": "En-tête qui se retire", "en": "hide-on-scroll header", "sel": ".hd"}, {"fr": "Titre de page", "en": "page title", "sel": ".hd h1"}, {"fr": "Action d’en-tête", "en": "header action", "sel": "#garder"}],
    "controls": [{"id": "hauteur", "label": "Hauteur", "type": "range", "min": 52, "max": 88, "step": 2, "default": 64, "unit": "px", "css": ".hd{height:$px !important;min-height:$px !important}"}, {"id": "duree", "label": "Durée du retrait", "type": "range", "min": 80, "max": 700, "step": 10, "default": 250, "unit": "ms", "css": ".hd{transition-duration:$ms !important}"}, {"id": "fond", "label": "Fond", "type": "segmented", "default": "uni", "options": [{"value": "uni", "label": "Uni"}, {"value": "voile", "label": "Translucide", "css": ".hd{background:color-mix(in srgb,var(--hd-surface) 72%,transparent) !important;backdrop-filter:blur(14px) !important}"}]}],
    "ecran": "telephone",
    "vise": ".hd"
  },
  {
    "slug": "pwa-install-prompt",
    "carte": [1, 3, 420],
    "family": "Informer d'un état",
    "status": "ready",
    "name": "Invitation à installer l'application",
    "terms": [
      "PWA install prompt",
      "add to home screen",
      "beforeinstallprompt"
    ],
    "what": "Un encart discret propose d'installer l'application sur l'écran d'accueil, au bon moment (après quelques visites), avec les instructions adaptées sur iPhone.",
    "use": "PWA utilisée régulièrement : outil interne, application de suivi, carnet.",
    "avoid": "Première visite, site vitrine, fenêtre modale qui bloque la page.",
    "phone": "Format natif ; sur iPhone, explique le geste « Partager, puis Sur l'écran d'accueil » puisque le navigateur n'offre pas de bouton.",
    "reduced": "Apparition sans glissement.",
    "keyboard": "Région nommée avec deux vrais boutons (Installer, Plus tard) ; jamais affichée une fois l'application installée.",
    "code": {
      "css": "install.css",
      "js": "install.js",
      "note": "Placez l'aside data-pwa-install dans la page ; data-after-visits règle le nombre de visites avant l'invitation. « Plus tard » la repousse de 30 jours. L'événement pwa:installed signale l'installation. Il faut un manifeste et un service worker pour que le navigateur propose l'installation."
    },
    "controls": [{"id": "icone", "label": "Taille de l’icône", "type": "range", "min": 36, "max": 84, "step": 2, "default": 60, "unit": "px", "css": ".pi-icon{width:$px !important;height:$px !important}"}, {"id": "teinte", "label": "Couleur de l’icône", "type": "segmented", "default": "bleu", "options": [{"value": "bleu", "label": "D’origine"}, {"value": "vert", "label": "Verte", "css": ".pi{--pi-icon:#1d7a4f !important}"}, {"value": "noir", "label": "Noire", "css": ".pi{--pi-icon:#1a1220 !important}"}]}, {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 36, "step": 2, "default": 28, "unit": "px", "css": ".pi{border-radius:$px !important}"}, {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}],
    "ecran": "telephone",
    "vise": ".pi",
    "montre": "#ajouter",
    "parts": [{"fr": "Invite d’installation", "en": "install prompt", "sel": ".pi"}, {"fr": "Icône de l’application", "en": "app icon", "sel": ".pi-icon"}, {"fr": "Refus sans insistance", "en": "snooze", "sel": ".pi-later"}]
  },
  {
    "slug": "offline-banner",
    "carte": [1, 3, 400],
    "family": "Informer d'un état",
    "status": "ready",
    "name": "Bandeau hors ligne",
    "terms": [
      "offline indicator",
      "connectivity banner",
      "offline-first status"
    ],
    "what": "Un bandeau dit clairement que la connexion est perdue, combien d'actions attendent d'être envoyées, puis confirme le retour en ligne.",
    "use": "PWA qui fonctionne hors ligne, formulaires de terrain, applications de saisie.",
    "avoid": "Pages entièrement statiques, alerte rouge alarmiste pour une simple coupure.",
    "phone": "Format natif, collé en haut sous l'en-tête.",
    "reduced": "Apparition sans glissement.",
    "keyboard": "Annoncé par role=\"status\" ; le bouton « Réessayer » est un vrai bouton.",
    "code": {
      "css": "offline.css",
      "js": "offline.js",
      "note": "Placez l'élément data-offline-banner ; il suit navigator.onLine. Appelez element.queue(n) pour afficher le nombre d'actions en attente ; l'événement offline:back est émis au retour de la connexion."
    },
    "controls": [{"id": "place", "label": "Place", "type": "segmented", "default": "haut", "options": [{"value": "haut", "label": "En haut"}, {"value": "bas", "label": "En bas", "css": ".off{top:auto !important;bottom:0 !important}"}]}, {"id": "air", "label": "Hauteur du bandeau", "type": "range", "min": 4, "max": 24, "step": 1, "default": 12, "unit": "px", "css": ".off{padding-block:$px !important}"}, {"id": "ton", "label": "Ton", "type": "segmented", "default": "fonce", "options": [{"value": "fonce", "label": "D’origine"}, {"value": "alerte", "label": "Orange", "css": ".off:not(.is-back){background:#ffb648 !important;color:#1a1220 !important}.off:not(.is-back) button{color:#1a1220 !important;border-color:currentColor !important}"}]}],
    "ecran": "telephone",
    "vise": ".off",
    "montre": "#reseau",
    "parts": [{"fr": "Bandeau hors ligne", "en": "offline banner", "sel": ".off"}, {"fr": "Bouton réessayer", "en": "retry", "sel": ".off-retry"}, {"fr": "Saisie gardée hors ligne", "en": "queued action", "sel": "#form"}]
  },
  {
    "slug": "snackbar-undo",
    "carte": [1, 2, 320],
    "family": "Informer d'un état",
    "status": "ready",
    "name": "Message éphémère avec annulation",
    "terms": [
      "snackbar with undo",
      "toast with action",
      "undo pattern",
      "annuler une suppression",
      "rétablir"
    ],
    "what": "Après une action, un court message en bas de l'écran confirme ce qui s'est passé et propose « Annuler » pendant quelques secondes.",
    "use": "Suppression, archivage, déplacement : remplace la fenêtre « Êtes-vous sûr ? ».",
    "avoid": "Erreurs qui demandent une décision, actions irréversibles, plusieurs messages empilés.",
    "phone": "Pleine largeur au-dessus de la barre d'onglets, à portée de pouce.",
    "reduced": "Apparition sans glissement.",
    "keyboard": "Annoncé par role=\"status\" ; le minuteur s'arrête au survol et au focus pour laisser le temps d'agir.",
    "code": {
      "css": "snackbar.css",
      "js": "snackbar.js",
      "note": "Placez la région data-snackbar une fois dans la page, puis appelez window.snackbar({ message, action: 'Annuler', onAction, onTimeout, duration }). Ne supprimez réellement qu'au onTimeout."
    },
    "controls": [{"id": "place", "label": "Place", "type": "segmented", "default": "bas", "options": [{"value": "bas", "label": "En bas"}, {"value": "haut", "label": "En haut", "css": ".sb-region{bottom:auto !important;top:16px !important}"}]}, {"id": "largeur", "label": "Largeur", "type": "range", "min": 260, "max": 560, "step": 20, "default": 560, "unit": "px", "css": ".sb{width:min($px,100%) !important}"}, {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 32, "step": 2, "default": 22, "unit": "px", "css": ".sb{border-radius:$px !important}"}],
    "ecran": "telephone",
    "vise": ".sb",
    "montre": ".notes li button",
    "parts": [{"fr": "Message d’annulation", "en": "snackbar, toast", "sel": ".sb"}, {"fr": "Bouton annuler", "en": "undo action", "sel": ".sb button"}]
  },
  {
    "slug": "indexed-list",
    "defile": true,
    "family": "Se repérer et naviguer",
    "status": "ready",
    "name": "Liste avec index alphabétique",
    "terms": [
      "indexed list",
      "alphabet scrubber",
      "section index",
      "sticky section headers"
    ],
    "what": "Une longue liste triée avec des en-têtes de lettre collants et une colonne A–Z sur le côté : on glisse le pouce dessus pour sauter à la lettre voulue.",
    "use": "Contacts, membres, catalogue triés par nom, plus d'une cinquantaine d'éléments.",
    "avoid": "Liste courte, liste non triée par nom, recherche plus rapide que le défilement.",
    "phone": "Format natif : la colonne se parcourt au pouce et une bulle affiche la lettre courante.",
    "reduced": "Sauts instantanés, sans défilement animé.",
    "keyboard": "Chaque lettre est un bouton ; les lettres absentes sont désactivées. La zone de défilement est focalisable.",
    "code": {
      "css": "indexed.css",
      "js": "indexed.js",
      "note": "Regroupez les éléments dans des section data-letter avec un h3 ; le JS construit la colonne de lettres. Réglez la hauteur avec --ix-height."
    },
    "parts": [{"fr": "Liste à index", "en": "indexed list", "sel": ".ix-scroll"}, {"fr": "En-tête collant", "en": "sticky section header", "sel": ".ix-tete"}, {"fr": "Index alphabétique", "en": "A–Z index", "sel": ".ix-letters"}],
    "controls": [{"id": "ligne", "label": "Hauteur des lignes", "type": "range", "min": 6, "max": 26, "step": 1, "default": 9, "unit": "px", "css": ".ix li{padding-block:$px !important}"}, {"id": "lettres", "label": "Taille des lettres", "type": "range", "min": 11, "max": 18, "step": 1, "default": 12, "unit": "px", "css": ".ix-letters button{font-size:$px !important}"}, {"id": "role", "label": "Rôle de chaque personne", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".ix li small{display:none !important}"}],
    "ecran": "telephone",
    "vise": ".ix-letters"
  },
  {
    "slug": "collapsible-sidebar",
    "carte": [2, 3, 460],
    "family": "Se repérer et naviguer",
    "status": "ready",
    "name": "Barre latérale repliable",
    "terms": [
      "collapsible sidebar",
      "side navigation",
      "navigation rail",
      "mini variant drawer"
    ],
    "what": "La navigation d'un outil sur le côté, en sections nommées, avec la page courante visible ; repliée, elle ne garde que les icônes. Sur téléphone, elle s'ouvre par-dessus le contenu.",
    "use": "Outils métier, back-offices, applications à plus de cinq sections.",
    "avoid": "Site vitrine, application de trois écrans (préférez une barre d'onglets).",
    "phone": "Panneau fermé par défaut, ouvert par un bouton menu ; un lien ou Échap le referme.",
    "reduced": "Repli et ouverture sans animation.",
    "keyboard": "Bouton de repli avec aria-expanded ; repliée, chaque lien garde son nom accessible et une infobulle. Échap ferme le panneau sur téléphone et rend le focus au bouton menu.",
    "code": {
      "css": "sidebar.css",
      "js": "sidebar.js",
      "note": "Le choix replié ou déplié est gardé dans le navigateur (clé sidebar-collapsed:<id>). Marquez la page courante avec aria-current=\"page\". Le passage en panneau se fait sous 760 px."
    },
    "parts": [{"fr": "Barre latérale", "en": "sidebar", "sel": ".sd"}, {"fr": "Bouton de repli", "en": "collapse toggle", "sel": ".sd-toggle"}, {"fr": "Groupe de liens", "en": "nav group", "sel": ".sd-group"}, {"fr": "Compteur", "en": "badge", "sel": ".sd-count"}, {"fr": "Rail d’icônes, une fois repliée", "en": "icon rail"}],
    "controls": [{"id": "largeur", "label": "Largeur ouverte", "type": "range", "min": 200, "max": 340, "step": 4, "default": 248, "unit": "px", "css": ".app:not(.is-collapsed) .sd{width:$px !important}"}, {"id": "ligne", "label": "Hauteur des lignes", "type": "range", "min": 36, "max": 56, "step": 2, "default": 40, "unit": "px", "css": ".sd a{height:$px !important}"}, {"id": "repere", "label": "Repère de la page ouverte", "type": "segmented", "default": "fond", "options": [{"value": "fond", "label": "Fond"}, {"value": "barre", "label": "Barre à gauche", "css": ".sd a[aria-current=\"page\"]{background:none !important;box-shadow:inset 3px 0 0 currentColor !important;border-radius:0 !important}"}, {"value": "contour", "label": "Contour", "css": ".sd a[aria-current=\"page\"]{background:none !important;box-shadow:inset 0 0 0 1.5px currentColor !important}"}]}]
  },
  {
    "slug": "stepper",
    "family": "Se repérer et naviguer",
    "status": "ready",
    "name": "Indicateur d'étapes",
    "terms": [
      "stepper",
      "progress steps",
      "wizard steps",
      "multi-step progress indicator"
    ],
    "what": "Une rangée de pastilles numérotées montre où l'on en est dans un parcours : étapes faites (cochées), étape en cours, étapes à venir.",
    "use": "Commande, inscription, formulaire en plusieurs pages, trois à six étapes.",
    "avoid": "Plus de six étapes, parcours non linéaire, une seule page.",
    "phone": "Pastilles seules avec la ligne « Étape 2 sur 4 · Livraison » au-dessus ; les étapes faites restent touchables.",
    "reduced": "Aucune animation.",
    "keyboard": "Liste ordonnée dans un nav nommé ; aria-current=\"step\" sur l'étape en cours, « (terminée) » lu sur les étapes faites, qui sont des liens pour revenir.",
    "code": {
      "css": "stepper.css",
      "note": "Pas de JS : marquez les étapes faites avec data-state=\"done\" et l'étape en cours avec aria-current=\"step\". Mettez à jour la ligne .st-compact côté serveur ou dans votre code."
    },
    "parts": [{"fr": "Indicateur d’étapes", "en": "stepper", "sel": ".st"}, {"fr": "Étape terminée", "en": "completed step", "sel": "[data-state=done]"}, {"fr": "Étape en cours", "en": "current step", "sel": "[aria-current]"}, {"fr": "Trait de liaison", "en": "connector"}],
    "controls": [{"id": "rond", "label": "Taille des ronds", "type": "range", "min": 24, "max": 52, "step": 2, "default": 32, "unit": "px", "css": ".st-dot{width:$px !important;height:$px !important}"}, {"id": "trait", "label": "Épaisseur du trait", "type": "range", "min": 1, "max": 10, "step": 1, "default": 2, "unit": "px", "css": ".st li:not(:last-child)::after{height:$px !important}"}, {"id": "noms", "label": "Nom des étapes", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".st .st-label{visibility:hidden !important}"}, {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}]
  },
  {
    "slug": "command-palette",
    "carte": [2, 3, 460],
    "family": "Se repérer et naviguer",
    "status": "ready",
    "name": "Palette de commandes",
    "terms": [
      "command palette",
      "command menu",
      "cmd+k",
      "quick switcher"
    ],
    "what": "Ctrl + K ouvre une boîte de recherche qui liste pages et actions ; on tape quelques lettres, on choisit aux flèches et Entrée lance.",
    "use": "Outils riches utilisés tous les jours : aller vite sans quitter le clavier.",
    "avoid": "Seul moyen d'accéder à une fonction, public qui découvre l'outil, site vitrine.",
    "phone": "Ouverte par le bouton de recherche visible, en haut de l'écran ; le pied qui liste les raccourcis est masqué.",
    "reduced": "Ouverture sans zoom.",
    "keyboard": "Dialogue modal natif ; champ en combobox avec aria-activedescendant ; flèches, Entrée, Échap ; le focus revient où il était. Filtre insensible aux accents.",
    "code": {
      "css": "palette.css",
      "js": "palette.js",
      "note": "Chaque commande est un li.cp-item avec un .cp-label, un data-group et soit data-href, soit data-action (émet palette:action). data-keywords ajoute des synonymes. Tout bouton data-open-palette ouvre la palette."
    },
    "parts": [{"fr": "Palette de commandes", "en": "command palette", "sel": ".cp"}, {"fr": "Champ de recherche", "en": "search input", "sel": ".cp-search"}, {"fr": "Groupe de résultats", "en": "result group", "sel": ".cp-label"}, {"fr": "Raccourci", "en": "keyboard shortcut", "sel": "kbd"}],
    "controls": [{"id": "largeur", "label": "Largeur de la palette", "type": "range", "min": 380, "max": 760, "step": 20, "default": 600, "unit": "px", "css": ".cp{width:min($px,calc(100vw - 24px)) !important}"}, {"id": "ligne", "label": "Hauteur des résultats", "type": "range", "min": 36, "max": 60, "step": 2, "default": 44, "unit": "px", "css": ".cp-item{min-height:$px !important;height:$px !important}"}, {"id": "aide", "label": "Aide des touches", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichée", "offLabel": "Masquée", "css": ".cp-foot{display:none !important}"}, {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 28, "step": 2, "default": 22, "unit": "px", "css": ".cp{border-radius:$px !important}"}],
    "montre": "[data-open-palette]"
  },
  {
    "slug": "progress-rings",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Anneaux de progression concentriques",
    "terms": [
      "concentric progress rings",
      "activity rings",
      "radial progress",
      "multi-ring progress chart"
    ],
    "what": "Deux à quatre anneaux emboîtés montrent l'avancement de plusieurs objectifs du jour d'un seul coup d'œil ; au-delà de l'objectif, l'anneau fait un deuxième tour. Les chiffres restent écrits à côté.",
    "use": "Objectifs quotidiens ou hebdomadaires : activité, habitudes, quotas, budget consommé.",
    "avoid": "Comparer des valeurs entre elles (une barre est plus lisible), plus de quatre objectifs, valeurs sans objectif.",
    "phone": "Format natif : anneaux au-dessus de la légende.",
    "reduced": "Anneaux remplis directement, sans animation.",
    "keyboard": "Les anneaux sont décoratifs pour les lecteurs d'écran : la légende porte le texte (valeur, objectif, pourcentage).",
    "code": {
      "css": "rings.css",
      "js": "rings.js",
      "note": "Un anneau par li de .rings-legend, de l'extérieur vers l'intérieur : data-value, data-goal, data-unit et --ring pour la couleur. element.update([v1, v2, v3]) change les valeurs. Épaisseur et écart avec data-stroke et data-gap."
    },
    "controls": [
      {
        "id": "ringsSize",
        "label": "Diamètre des anneaux",
        "type": "range",
        "target": ":root",
        "cssVar": "--rings-size",
        "unit": "px",
        "default": 200,
        "min": 140,
        "max": 280,
        "step": 10
      },
      {
        "id": "accent",
        "label": "Couleur de l'anneau principal",
        "type": "accent",
        "default": "default"
      }
    ]
  },
  {
    "slug": "chat-layout",
    "family": "Écrans complets",
    "status": "ready",
    "name": "Interface de conversation",
    "terms": [
      "chat interface layout",
      "AI chat UI",
      "conversation sidebar",
      "sticky message composer"
    ],
    "what": "La mise en page d'un assistant conversationnel : historique des conversations à gauche, fil au centre sur une colonne de lecture, champ de saisie collé en bas et aligné sur le fil.",
    "use": "Assistant IA, messagerie, support client, tout outil où l'on échange par messages.",
    "avoid": "Formulaire déguisé en conversation, page de contenu.",
    "phone": "L'historique s'ouvre par-dessus ; le champ reste en bas, au-dessus du clavier et de la barre de geste.",
    "reduced": "Ouverture de l'historique et réponses sans animation.",
    "keyboard": "Entrée envoie, Maj + Entrée va à la ligne (respecte la saisie IME). Fil en role=log annoncé poliment ; Échap ferme l'historique sur téléphone ; bouton pour revenir aux derniers messages.",
    "code": {
      "css": "chat.css",
      "js": "chat.js",
      "note": "Branchez l'événement chat:send (detail.text) sur votre modèle, puis element.addMessage('ai', texte) et element.setPending(nœud, false). Le texte est inséré sans HTML. La largeur de lecture se règle avec --chat-col."
    },
    "controls": [
      {"id": "colonne", "label": "Largeur de lecture", "type": "range", "min": 420, "max": 1000, "step": 20, "default": 760, "unit": "px", "css": ".chat{--chat-col:$px !important}"},
      {"id": "texte", "label": "Taille du texte", "type": "range", "min": 14, "max": 20, "step": 1, "default": 16, "unit": "px", "css": ".msg{font-size:$px !important}"},
      {"id": "bulle", "label": "Arrondi de la bulle", "type": "range", "min": 2, "max": 28, "step": 2, "default": 18, "unit": "px", "css": ".msg-user{border-radius:$px !important}"}
    ]
  },
  {
    "slug": "bar-chart",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Diagramme en barres",
    "terms": [
      "horizontal bar chart",
      "ranked bar chart",
      "highlighted bar chart"
    ],
    "what": "Des barres horizontales triées, chaque libellé et chaque valeur écrits, une seule barre mise en avant et un titre qui dit ce qu'il faut retenir.",
    "use": "Comparer des catégories : ventes par rayon, temps par étape, répartition d'un budget.",
    "avoid": "Évolution dans le temps (préférez la courbe), plus d'une quinzaine de catégories, valeurs négatives.",
    "phone": "Le libellé passe au-dessus de sa barre pour lui laisser toute la largeur.",
    "reduced": "Aucune animation.",
    "keyboard": "Liste ordonnée lue dans l'ordre, valeurs en texte : rien n'est porté par la seule couleur.",
    "code": {
      "css": "bars.css",
      "note": "Sans JS : --bars-max sur la liste (plus grande valeur), --v sur chaque li, classe is-focus sur la barre à mettre en avant. Triez les données avant de les écrire."
    },
    "controls": [
      {
        "id": "barHeight",
        "label": "Épaisseur des barres",
        "type": "range",
        "target": ":root",
        "cssVar": "--bars-h",
        "unit": "px",
        "default": 22,
        "min": 12,
        "max": 36,
        "step": 2
      },
      {
        "id": "accent",
        "label": "Couleur de la barre clé",
        "type": "accent",
        "default": "default"
      }
    ]
  },
  {
    "slug": "line-chart",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Courbe",
    "terms": [
      "line chart",
      "time series chart",
      "direct-labeled line chart",
      "interactive line chart with crosshair"
    ],
    "what": "L'évolution d'une à trois séries dans le temps, libellées au bout des lignes ; on lit chaque point au survol, au doigt ou au clavier, et le tableau des données est sous le graphique.",
    "use": "Tendances mensuelles, comparaison avec l'année précédente, suivi d'un indicateur.",
    "avoid": "Catégories sans ordre (préférez les barres), plus de trois séries, deux échelles différentes.",
    "phone": "Les mois s'espacent automatiquement ; lecture d'un point au doigt.",
    "reduced": "Aucune animation.",
    "keyboard": "Graphique focalisable : flèches gauche et droite, Début, Fin ; la valeur lue est annoncée. Tableau des données dans un details.",
    "code": {
      "css": "line.css",
      "js": "line.js",
      "note": "Les données sont dans le script JSON .line-json (unit, zero, labels, series). La première série est mise en avant, les autres en retrait. Hauteur avec --line-height ; redessinée quand la largeur change."
    },
    "controls": [
      {
        "id": "lineHeight",
        "label": "Hauteur du tracé",
        "type": "range",
        "target": ":root",
        "cssVar": "--line-height",
        "unit": "px",
        "default": 320,
        "min": 200,
        "max": 420,
        "step": 20
      },
      {
        "id": "accent",
        "label": "Couleur de la série principale",
        "type": "accent",
        "default": "default"
      }
    ]
  },
  {
    "slug": "sankey-diagram",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Diagramme de Sankey",
    "terms": [
      "Sankey diagram",
      "flow diagram",
      "alluvial diagram",
      "budget flow chart"
    ],
    "what": "D'où vient un flux et où il va : des bandes dont l'épaisseur suit la quantité relient les sources aux destinations, par étapes.",
    "use": "Budget (revenus vers dépenses), parcours d'utilisateurs, flux d'énergie ou de matière, répartition d'un financement.",
    "avoid": "Moins de trois flux (une barre suffit), boucles, plus d'une vingtaine de nœuds.",
    "phone": "Le diagramme garde une largeur lisible et défile horizontalement dans son cadre.",
    "reduced": "Mise en avant des flux sans transition.",
    "keyboard": "Chaque nœud est focalisable avec son nom et son total ; le focus met ses flux en avant. Tableau des flux dans un details.",
    "code": {
      "css": "sankey.css",
      "js": "sankey.js",
      "note": "Données dans le script JSON .sankey-json (unit, nodes, links). Les colonnes se déduisent des liens. Un flux prend la couleur de sa source, sauf si elle est neutre (color 5). Mettez la couleur de votre fond dans --sk-bg pour le halo des libellés."
    },
    "controls": [
      {"id": "opacite", "label": "Force des rubans", "type": "range", "min": 10, "max": 90, "step": 5, "default": 40, "unit": "%", "css": ".sankey-link{stroke-opacity:calc($ / 100) !important}"},
      {"id": "rayon", "label": "Arrondi des blocs", "type": "range", "min": 0, "max": 10, "step": 1, "default": 2, "unit": "px", "css": ".sankey-node rect{rx:$px !important}"},
      {"id": "hauteur", "label": "Hauteur", "type": "range", "min": 280, "max": 560, "step": 10, "default": 380, "unit": "px", "css": ".sankey-plot{height:$px !important}"}
    ]
  },
  {
    "slug": "kpi-tile",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Tuile d'indicateur avec mini-courbe et écart",
    "terms": [
      "KPI tile with sparkline",
      "stat card with delta",
      "metric card"
    ],
    "question": "Ce chiffre est-il bon, par rapport à avant ?",
    "what": "Une tuile qui donne un chiffre clé, son écart par rapport à la période précédente (avec le sens : hausse bonne ou mauvaise) et une mini-courbe des dernières semaines. Inspiration : le tableau de bord de Stripe (principe repris, pas l'apparence).",
    "use": "Haut d'un tableau de bord, 3 à 6 indicateurs.",
    "avoid": "Plus de 6 tuiles, écart sans période de référence, couleur verte pour une hausse qui est une mauvaise nouvelle.",
    "phone": "Tuiles en grille de deux colonnes, chiffre toujours lisible.",
    "reduced": "Aucune animation du chiffre ni de la courbe.",
    "keyboard": "Tuile focalisable ; écart lu en texte, la couleur ne porte jamais seule le sens.",
    "note": "Comportement attendu : Chiffre en tabular-nums, écart avec flèche et texte (« +12 % vs octobre »), mini-courbe décorative avec valeur lisible au survol ou au focus ; état de chargement en squelette ; tuile cliquable vers le détail.",
    "issue": 9,
    "code": {
      "css": "kpi.css",
      "js": null,
      "note": "100 % CSS + SVG inline : gardez l'écart comparé à une période précise (.kpi-good / .kpi-bad selon le sens favorable) et la ligne de décision sous la tuile."
    },
    "controls": [
      {"id": "valeur", "label": "Taille du chiffre", "type": "range", "min": 18, "max": 44, "step": 1, "default": 29, "unit": "px", "css": ".kpi-val{font-size:$px !important}"},
      {"id": "courbe", "label": "Hauteur de la courbe", "type": "range", "min": 24, "max": 96, "step": 4, "default": 44, "unit": "px", "css": ".kpi-spark{height:$px !important}"},
      {"id": "seuil", "label": "Seuil d’alerte", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".kpi-decision{display:none !important}"},
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 28, "step": 1, "default": 14, "unit": "px", "css": ".kpi-card{border-radius:$px !important}"}
    ]
  },
  {
    "slug": "calendar-heatmap",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Calendrier de chaleur",
    "terms": [
      "calendar heatmap",
      "contribution graph",
      "activity calendar"
    ],
    "question": "Quels jours ai-je été régulier, et quand ai-je décroché ?",
    "what": "Une grille de jours sur un an ou un trimestre, chaque case teintée selon l'activité du jour. Inspiration : le calendrier de contributions de GitHub (principe repris, pas l'apparence).",
    "use": "Régularité d'une habitude, d'une activité, de ventes quotidiennes.",
    "avoid": "Comparer des valeurs précises, données hebdomadaires ou mensuelles.",
    "phone": "Trimestre plutôt qu'année, ou défilement horizontal dans le cadre.",
    "reduced": "Aucune animation.",
    "keyboard": "Flèches dans la grille, date et valeur annoncées ; tableau des données accessible.",
    "note": "Comportement attendu : Échelle de 5 niveaux expliquée sous la grille, valeur et date au survol, au doigt et au clavier (flèches dans la grille), semaines qui commencent le lundi, mois en français ; sur téléphone, défilement horizontal limité au cadre ou passage au trimestre.",
    "issue": 10,
    "code": {
      "css": "heatmap.css",
      "js": "heatmap.js",
      "note": "Renseignez les valeurs quotidiennes dans COUNTS (par colonnes de 7 jours du lundi au dimanche) ; la navigation par flèches gère le focus."
    },
    "controls": [
      {"id": "rayon", "label": "Arrondi des jours", "type": "range", "min": 0, "max": 14, "step": 1, "default": 4, "unit": "px", "css": ".hm-cell{border-radius:$px !important}"},
      {"id": "ecart", "label": "Espace entre les jours", "type": "range", "min": 0, "max": 8, "step": 1, "default": 3, "unit": "px", "css": ".hm-grid{gap:$px !important}"},
      {"id": "legende", "label": "Légende", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".hm-legend{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "range-bar",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Barre de fourchette mini–maxi",
    "terms": [
      "range bar chart",
      "min-max chart",
      "dumbbell chart"
    ],
    "question": "Entre quoi et quoi ça varie, et où suis-je dans cet intervalle ?",
    "what": "Pour chaque ligne, une barre qui va du minimum au maximum sur une échelle commune, avec un repère pour la valeur actuelle ou médiane. Inspiration : les températures de la semaine d'Apple Météo (principe repris, pas l'apparence).",
    "use": "Prévisions, fourchettes de prix ou de salaires, estimations basse–haute.",
    "avoid": "Une seule valeur par ligne (préférer les barres).",
    "phone": "Échelle commune conservée, valeurs mini et maxi au-dessus de la barre.",
    "reduced": "Aucune animation.",
    "keyboard": "Lecture ligne par ligne au clavier, valeurs en texte.",
    "note": "Comportement attendu : Échelle commune à toutes les lignes, valeurs mini et maxi écrites, dégradé seulement s'il encode la valeur (froid–chaud) ; lecture clavier ligne par ligne.",
    "issue": 11,
    "code": {
      "css": "range.css",
      "js": "range.js",
      "note": "Renseignez ROWS (min, med, max) et les bornes SCALE_MIN / SCALE_MAX pour aligner toutes les fourchettes sur une même échelle."
    },
    "controls": [
      {"id": "hauteur", "label": "Épaisseur des barres", "type": "range", "min": 4, "max": 28, "step": 2, "default": 10, "unit": "px", "css": ".rb-track{height:$px !important}"},
      {"id": "mediane", "label": "Taille du point médian", "type": "range", "min": 6, "max": 26, "step": 2, "default": 12, "unit": "px", "css": ".rb-med{width:$px !important;height:$px !important}"},
      {"id": "bornes", "label": "Bornes chiffrées", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichées", "offLabel": "Masquées", "css": ".rb-num{visibility:hidden !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "stacked-bars",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Barres empilées par période et catégorie",
    "terms": [
      "stacked bar chart",
      "stacked column chart by category",
      "daily breakdown chart"
    ],
    "question": "Comment se répartit chaque période, et qu'est-ce qui grossit ?",
    "what": "Une barre par jour (ou semaine), découpée par catégorie, avec le total au-dessus et une légende cliquable qui isole une catégorie. Inspiration : l'écran Temps d'écran d'Apple (principe repris, pas l'apparence).",
    "use": "Où passe le temps ou l'argent jour après jour.",
    "avoid": "Plus de 5 catégories (regrouper en « Autres »), comparer précisément une catégorie du milieu.",
    "phone": "Barres plus fines, détail du jour en dessous au toucher.",
    "reduced": "Sélection sans transition.",
    "keyboard": "Barres focalisables, détail annoncé ; légende en boutons qui isolent une catégorie.",
    "note": "Comportement attendu : Catégorie principale en bas (base commune), couleurs du socle, sélection d'une barre qui affiche le détail, tableau des données accessible.",
    "issue": 12,
    "code": {
      "css": "stacked.css",
      "js": "stacked.js",
      "note": "Placez la série principale en premier dans CATS pour qu'elle reste posée sur la base commune en bas ; cliquez la légende pour isoler une catégorie."
    },
    "controls": [
      {"id": "rayon", "label": "Arrondi des blocs", "type": "range", "min": 0, "max": 14, "step": 1, "default": 3, "unit": "px", "css": ".sb-seg{border-radius:$px !important}"},
      {"id": "hauteur", "label": "Hauteur du graphique", "type": "range", "min": 110, "max": 320, "step": 10, "default": 148, "unit": "px", "css": ".sb-stack{height:$px !important}"},
      {"id": "totaux", "label": "Total de chaque jour", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".sb-total{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "bullet-chart",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Barre-objectif (bullet chart)",
    "terms": [
      "bullet chart",
      "progress against target",
      "target bar"
    ],
    "question": "Suis-je au-dessus ou en dessous de l'objectif ?",
    "what": "Une barre fine pour la valeur, posée sur des bandes de qualité (insuffisant, correct, bon), avec un trait pour l'objectif. Inspiration : le bullet chart de Stephen Few (principe repris, pas l'apparence).",
    "use": "Indicateur face à sa cible dans un tableau de bord : plus précis et plus compact qu'une jauge.",
    "avoid": "Pas d'objectif défini.",
    "phone": "Une ligne par indicateur, pleine largeur.",
    "reduced": "Aucune animation.",
    "keyboard": "Valeur, objectif et niveau écrits en texte.",
    "note": "Comportement attendu : Valeur et objectif écrits, bandes en niveaux de gris, une ligne par indicateur alignée sur une même échelle quand c'est possible.",
    "issue": 13,
    "code": {
      "css": "bullet.css",
      "js": null,
      "note": "100 % CSS : réglez --low, --mid, --val (0–100) et --target sur chaque <li>. Les trois bandes neutres viennent de tokens.css."
    },
    "controls": [
      {"id": "hauteur", "label": "Épaisseur des barres", "type": "range", "min": 14, "max": 44, "step": 2, "default": 26, "unit": "px", "css": ".bullet-track{height:$px !important}"},
      {"id": "cible", "label": "Épaisseur de la cible", "type": "range", "min": 2, "max": 10, "step": 1, "default": 3, "unit": "px", "css": ".bullet-target{width:$px !important}"},
      {"id": "zones", "label": "Zones de fond", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".bullet-band{visibility:hidden !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "funnel-chart",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Entonnoir de conversion",
    "terms": [
      "funnel chart",
      "conversion funnel",
      "drop-off chart"
    ],
    "question": "À quelle étape perd-on le plus de monde ?",
    "what": "Les étapes d'un parcours en barres décroissantes, avec le taux de passage entre chaque étape et la perte en nombre. Inspiration : les entonnoirs de Mixpanel et Amplitude (principe repris, pas l'apparence).",
    "use": "Inscription, achat, adoption d'une fonctionnalité.",
    "avoid": "Étapes non séquentielles.",
    "phone": "Barres pleine largeur, pourcentages sous chaque étape.",
    "reduced": "Aucune animation.",
    "keyboard": "Liste ordonnée des étapes avec nombres et taux écrits.",
    "note": "Comportement attendu : Barres horizontales alignées à gauche (pas de trapèzes), pourcentage depuis le départ et depuis l'étape précédente, plus grosse perte mise en avant.",
    "issue": 14,
    "code": {
      "css": "funnel.css",
      "js": "funnel.js",
      "note": "Remplissez STEPS dans l'ordre du parcours : le script calcule les taux cumulés, les passages étape par étape et met en avant la plus forte perte."
    },
    "controls": [
      {"id": "aligne", "label": "Alignement", "type": "segmented", "default": "gauche", "options": [{"value": "gauche", "label": "À gauche"}, {"value": "centre", "label": "Au centre", "css": ".fn-fill{transform-origin:center !important;margin-inline:auto !important}"}]},
      {"id": "hauteur", "label": "Épaisseur des barres", "type": "range", "min": 6, "max": 40, "step": 2, "default": 12, "unit": "px", "css": ".fn-track{height:$px !important}"},
      {"id": "taux", "label": "Taux de passage", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".fn-meta{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "waterfall-chart",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Cascade",
    "terms": [
      "waterfall chart",
      "bridge chart",
      "cascade chart"
    ],
    "question": "Qu'est-ce qui fait passer du chiffre de départ au chiffre d'arrivée ?",
    "what": "Passer d'un chiffre de départ à un chiffre d'arrivée en montrant chaque hausse et chaque baisse intermédiaire. Inspiration : les ponts de résultat des rapports financiers (principe repris, pas l'apparence).",
    "use": "Évolution d'un budget, d'un résultat, d'un effectif.",
    "avoid": "Plus de 8 étapes, étapes sans lien de causalité.",
    "phone": "Barres horizontales empilées de haut en bas si la largeur manque.",
    "reduced": "Aucune animation.",
    "keyboard": "Chaque étape lue avec son signe et son cumul ; tableau des données.",
    "note": "Comportement attendu : Totaux en couleur neutre, hausses et baisses distinguées aussi par le signe écrit, traits de liaison entre barres ; cohérent avec la fiche 10 de `ux-dataviz-admin`.",
    "issue": 15,
    "code": {
      "css": "waterfall.css",
      "js": "waterfall.js",
      "note": "Renseignez les étapes de variation (+/−) et les totaux dans STEPS ; les barres pointent le cumul à chaque point."
    },
    "controls": [
      {"id": "rayon", "label": "Arrondi des barres", "type": "range", "min": 0, "max": 14, "step": 1, "default": 4, "unit": "px", "css": ".wf-bar{rx:$px !important}"},
      {"id": "liens", "label": "Traits de liaison", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichés", "offLabel": "Masqués", "css": ".wf-link{display:none !important}"},
      {"id": "couleurs", "label": "Couleurs", "type": "segmented", "default": "usage", "options": [{"value": "usage", "label": "D’origine"}, {"value": "daltonien", "label": "Bleu et orange", "css": ".wf-bar.is-up{fill:#2f6fde !important}.wf-bar.is-down{fill:#c2570c !important}"}]}
    ]
  },
  {
    "slug": "intensity-zones",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Zones d'intensité",
    "terms": [
      "intensity zones chart",
      "heart rate zones",
      "segmented progress bar by threshold"
    ],
    "question": "Combien de temps ai-je passé dans chaque zone d'effort ?",
    "what": "Une barre horizontale découpée en zones (de facile à maximal) avec le temps passé dans chacune. Inspiration : les zones de fréquence cardiaque de Strava et d'Apple Forme (principe repris, pas l'apparence).",
    "use": "Sport, charge de travail, niveaux de priorité, répartition par seuil.",
    "avoid": "Zones sans ordre naturel.",
    "phone": "Barre pleine largeur, légende des zones en liste dessous.",
    "reduced": "Aucune animation.",
    "keyboard": "Durée et part de chaque zone écrites ; aucune information portée par la seule couleur.",
    "note": "Comportement attendu : Zones ordonnées, couleurs en progression, durée et part écrites pour chaque zone.",
    "issue": 16,
    "code": {
      "css": "zones.css",
      "js": "zones.js",
      "note": "Renseignez ZONES (ordre croissant de seuil et durée en secondes) : les proportions, la barre et la liste interactive s'actualisent ensemble."
    },
    "controls": [
      {"id": "hauteur", "label": "Hauteur de la barre", "type": "range", "min": 20, "max": 80, "step": 2, "default": 36, "unit": "px", "css": ".iz-bar{height:$px !important}"},
      {"id": "ecart", "label": "Espace entre les zones", "type": "range", "min": 0, "max": 12, "step": 1, "default": 3, "unit": "px", "css": ".iz-bar{gap:$px !important}"},
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 16, "step": 1, "default": 3, "unit": "px", "css": ".iz-seg{border-radius:$px !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "project-timeline",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Frise de projet",
    "terms": [
      "project timeline",
      "roadmap timeline",
      "simple Gantt chart"
    ],
    "question": "Qu'est-ce qui se passe quand, et qu'est-ce qui est en retard ?",
    "what": "Des barres de tâches ou de jalons sur un axe de temps, groupées par équipe ou par thème, avec la date du jour marquée. Inspiration : la feuille de route de Linear (principe repris, pas l'apparence).",
    "use": "Planning, roadmap, jalons d'un projet.",
    "avoid": "Dépendances complexes (outil de Gantt complet).",
    "phone": "Vue mois par défaut, défilement horizontal au doigt dans le cadre.",
    "reduced": "Zoom et défilement sans animation.",
    "keyboard": "Jalons et tâches au clavier, dates annoncées ; liste équivalente disponible.",
    "note": "Comportement attendu : Zoom semaine, mois, trimestre ; défilement horizontal au doigt ; jalons au clavier ; libellés jamais coupés sans infobulle.",
    "issue": 17,
    "code": {
      "css": "timeline.css",
      "js": "timeline.js",
      "note": "Déclarez les tâches dans TASKS et ajustez les échelles dans SCALES ; le repère vertical indique la semaine en cours."
    },
    "controls": [
      {"id": "hauteur", "label": "Hauteur des lignes", "type": "range", "min": 28, "max": 60, "step": 2, "default": 34, "unit": "px", "css": ".tl-lane{height:$px !important}"},
      {"id": "rayon", "label": "Arrondi des lots", "type": "range", "min": 0, "max": 30, "step": 1, "default": 5, "unit": "px", "css": ".tl-bar{border-radius:$px !important}"},
      {"id": "jour", "label": "Repère du jour", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".tl-today{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "slope-chart",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Avant / après (slope chart)",
    "terms": [
      "slope chart",
      "before and after chart",
      "slopegraph"
    ],
    "question": "Qui a monté, qui a baissé, entre ces deux moments ?",
    "what": "Deux colonnes (deux dates) reliées par une ligne par élément : on voit d'un coup qui monte, qui baisse et qui dépasse qui. Inspiration : la presse économique (principe repris, pas l'apparence).",
    "use": "Comparer deux moments pour 3 à 12 éléments.",
    "avoid": "Plus de deux dates (préférer la courbe).",
    "phone": "Libellés raccourcis, survol remplacé par le toucher.",
    "reduced": "Aucune animation.",
    "keyboard": "Chaque ligne lue avec ses deux valeurs et l'écart.",
    "note": "Comportement attendu : Libellés et valeurs aux deux bouts, éléments qui se croisent mis en avant, survol qui isole une ligne.",
    "issue": 18,
    "code": {
      "css": "slope.css",
      "js": "slope.js",
      "note": "Chaque série de DATA comporte deux mesures avant/après ; le survol ou le focus isole une ligne et affiche l'écart."
    },
    "controls": [
      {"id": "trait", "label": "Épaisseur des lignes", "type": "range", "min": 1, "max": 7, "step": 0.5, "default": 2.5, "unit": "px", "css": ".sl-stroke{stroke-width:$px !important}"},
      {"id": "point", "label": "Taille des points", "type": "range", "min": 2, "max": 10, "step": 0.5, "default": 4.5, "unit": "px", "css": ".sl-dot{r:$px !important}"},
      {"id": "axes", "label": "Axes", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichés", "offLabel": "Masqués", "css": ".sl-axis{display:none !important}"}
    ]
  },
  {
    "slug": "live-activity-pill", "carte": [1, 2, 300],
    "family": "Informer d'un état",
    "status": "ready",
    "name": "Pastille d'activité en cours",
    "terms": [
      "live activity pill",
      "dynamic island style status",
      "expanding status pill"
    ],
    "question": "Où en est ce qui se passe en ce moment, sans ouvrir l'application ?",
    "what": "Une pastille compacte en haut de l'écran qui suit une tâche en cours (minuteur, envoi, livraison) et s'agrandit au toucher pour montrer le détail et les actions. Inspiration : la Dynamic Island d'Apple (principe repris, pas l'apparence).",
    "use": "Tâche longue qu'on veut suivre en continuant à naviguer.",
    "avoid": "Notifications ponctuelles (préférer le message éphémère), plusieurs tâches à la fois.",
    "phone": "Format natif, en haut sous la zone de sécurité.",
    "reduced": "Passage compact / étendu sans morphing.",
    "keyboard": "Bouton qui déplie le détail (aria-expanded) ; fin de tâche annoncée.",
    "note": "Comportement attendu : État compact et état étendu, transition qui morphe la forme (pas de fondu), annonce de la fin par une région live, mouvement réduit sans morphing.",
    "issue": 19,
    "code": {
      "css": "pill.css",
      "js": "pill.js",
      "note": "La pastille bascule son attribut aria-expanded et son panneau #lap-panel ; la région aria-live annonce les changements d'état."
    },
    "controls": [
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 28, "step": 2, "default": 28, "unit": "px", "css": ".lap-pill{border-radius:$px !important}"},
      {"id": "hauteur", "label": "Hauteur repliée", "type": "range", "min": 44, "max": 68, "step": 2, "default": 46, "unit": "px", "css": ".lap-trigger{min-height:$px !important}"},
      {"id": "barre", "label": "Épaisseur de l’avancement", "type": "range", "min": 3, "max": 20, "step": 1, "default": 8, "unit": "px", "css": ".lap-track{height:$px !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "segmented-control",
    "family": "Se repérer et naviguer",
    "status": "ready",
    "name": "Contrôle segmenté",
    "terms": [
      "segmented control",
      "segmented button group",
      "view switcher"
    ],
    "question": "Quelle vue est affichée, et quelles sont les autres ?",
    "what": "2 à 4 options côte à côte dans une même pastille, la sélection glisse de l'une à l'autre. Inspiration : le contrôle segmenté d'iOS (principe repris, pas l'apparence).",
    "use": "Changer de vue sur un même contenu (jour, semaine, mois ; liste, carte).",
    "avoid": "Plus de 4 options, navigation entre pages (préférer des onglets).",
    "phone": "Pleine largeur, segments égaux.",
    "reduced": "L'indicateur saute au lieu de glisser.",
    "keyboard": "Groupe radio, flèches gauche et droite.",
    "note": "Comportement attendu : Groupe de boutons radio, flèches gauche et droite, indicateur qui glisse en transform, largeur égale des segments.",
    "issue": 20,
    "code": {
      "css": "segmented.css",
      "js": "segmented.js",
      "note": "Placez 2 à 4 boutons [role='radio'] dans .seg-ctrl[data-segmented] ; écoutez l'événement 'segmented:change' (detail.value)."
    },
    "parts": [{"fr": "Contrôle segmenté", "en": "segmented control", "sel": ".seg-ctrl"}, {"fr": "Segment", "en": "segment", "sel": "[role=radio]"}, {"fr": "Curseur", "en": "thumb", "sel": ".seg-thumb"}],
    "controls": [{"id": "segRadius", "label": "Arrondi", "type": "range", "target": ":root", "cssVar": "--seg-radius", "unit": "px", "default": 10, "min": 4, "max": 24, "step": 2}, {"id": "hauteur", "label": "Hauteur", "type": "range", "min": 36, "max": 64, "step": 2, "default": 40, "unit": "px", "css": ".seg-ctrl [role=\"radio\"]{min-height:$px !important}"}, {"id": "duree", "label": "Durée du glissement", "type": "range", "min": 60, "max": 800, "step": 20, "default": 200, "unit": "ms", "css": ".seg-thumb{transition-duration:$ms !important}"}]
  },
  {
    "slug": "toast-stack", "carte": [1, 3, 420],
    "family": "Informer d'un état",
    "status": "ready",
    "name": "Pile de notifications éphémères",
    "terms": [
      "toast stack",
      "stacked notifications",
      "sonner style toasts"
    ],
    "question": "Qu'est-ce qui vient de se passer, et puis-je revenir en arrière ?",
    "what": "Les confirmations s'empilent en bas, les plus anciennes se tassent derrière ; survoler déplie la pile. Inspiration : Sonner, la bibliothèque de Vercel (principe repris, pas l'apparence).",
    "use": "Plusieurs confirmations rapprochées (envois, copies, enregistrements).",
    "avoid": "Erreurs qui demandent une décision.",
    "phone": "Pleine largeur au-dessus de la barre d'onglets, glisser pour fermer.",
    "reduced": "Empilement sans animation.",
    "keyboard": "Région live polie ; pause au focus ; raccourci pour atteindre la pile.",
    "note": "Comportement attendu : Région live polie, pause au survol et au focus, glisser pour fermer au doigt, plafond de 3 visibles, mouvement réduit sans empilement animé.",
    "issue": 21,
    "code": {
      "css": "toast.css",
      "js": "toast.js",
      "note": "Utilisez push(msg) pour empiler jusqu'à 3 notifications visibles ; le survol et le focus mettent automatiquement la minuterie en pause."
    },
    "controls": [
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 28, "step": 2, "default": 14, "unit": "px", "css": ".ts-toast{border-radius:$px !important}"},
      {"id": "decalage", "label": "Décalage de la pile", "type": "range", "min": 2, "max": 28, "step": 1, "default": 12, "unit": "px", "css": ".ts-toast[data-idx=\"1\"]{--ts-y:$px !important}.ts-toast[data-idx=\"2\"]{--ts-y:calc($px * 2) !important}"},
      {"id": "duree", "label": "Durée du mouvement", "type": "range", "min": 60, "max": 800, "step": 20, "default": 200, "unit": "ms", "css": ".ts-toast{transition-duration:$ms !important}"}
    ]
  },
  {
    "slug": "data-table",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Tableau de données dense",
    "terms": [
      "data table",
      "data grid",
      "sortable table with sticky header"
    ],
    "question": "Quelles lignes comptent, et comment les comparer ?",
    "what": "Un tableau pour travailler : en-tête et première colonne figés, tri, densité réglable, sélection de lignes avec barre d'actions, colonnes redimensionnables. Inspiration : Airtable et les listes de Linear (principe repris, pas l'apparence).",
    "use": "Back-office, listes de clients, commandes, tickets.",
    "avoid": "Moins de 10 lignes ou données de lecture (préférer une liste).",
    "phone": "Colonnes prioritaires, détail d'une ligne en feuille du bas.",
    "reduced": "Tri et redimensionnement sans animation.",
    "keyboard": "Vrai tableau, aria-sort, navigation dans les cellules, sélection à l'espace.",
    "note": "Comportement attendu : Vrai `table` avec `aria-sort`, navigation au clavier dans les cellules, nombres alignés à droite en tabular-nums, état vide, chargement et erreur ; sur téléphone, colonnes prioritaires puis détail en feuille du bas.",
    "issue": 22,
    "code": {
      "css": "table.css",
      "js": "table.js",
      "note": "Vrai <table> à en-tête et première colonne figés, tri aria-sort, bascule de densité et simulation des états vide, chargement et erreur."
    },
    "controls": [
      {"id": "lignes", "label": "Repère des lignes", "type": "segmented", "default": "filets", "options": [{"value": "filets", "label": "Filets"}, {"value": "zebre", "label": "Une sur deux", "css": ".dt-table tbody tr:nth-child(even) td{background:var(--dt-bg) !important}"}, {"value": "aucun", "label": "Aucun", "css": ".dt-table td{border-color:transparent !important}"}]},
      {"id": "hauteur", "label": "Hauteur des lignes", "type": "range", "min": 2, "max": 24, "step": 1, "default": 10, "unit": "px", "css": ".dt-table td{padding-block:$px !important}"},
      {"id": "texte", "label": "Taille du texte", "type": "range", "min": 13, "max": 18, "step": 1, "default": 14, "unit": "px", "css": ".dt-table{font-size:$px !important}"}
    ]
  },
  {
    "slug": "filter-chips",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Filtres en pastilles et vues enregistrées",
    "terms": [
      "filter chips",
      "filter bar with saved views",
      "faceted filters"
    ],
    "question": "Qu'est-ce que je suis en train de filtrer, et combien de résultats restent ?",
    "what": "Chaque filtre actif est une pastille (« Statut est Ouvert ») modifiable ou supprimable ; la combinaison s'enregistre comme vue nommée. Inspiration : les filtres de Linear (principe repris, pas l'apparence).",
    "use": "Listes et tableaux qu'on filtre souvent de la même façon.",
    "avoid": "Un seul filtre possible.",
    "phone": "Pastilles en défilement horizontal, ajout en feuille du bas.",
    "reduced": "Aucune animation.",
    "keyboard": "Pastilles focalisables et supprimables au clavier ; nombre de résultats annoncé.",
    "note": "Comportement attendu : Ajout par menu avec recherche, pastilles au clavier, nombre de résultats annoncé, filtres reflétés dans l'URL, « Tout effacer ».",
    "issue": 23,
    "code": {
      "css": "filters.css",
      "js": "filters.js",
      "note": "Chaque pastille active se retire individuellement au clavier ; les vues enregistrées appliquent un jeu complet en un clic."
    },
    "controls": [
      {"id": "forme", "label": "Forme des pastilles", "type": "segmented", "default": "mixte", "options": [{"value": "mixte", "label": "D’origine"}, {"value": "ronde", "label": "Rondes", "css": ".fc-chip,.fc-views button{border-radius:999px !important}"}, {"value": "carree", "label": "Carrées", "css": ".fc-chip,.fc-views button{border-radius:3px !important}"}]},
      {"id": "hauteur", "label": "Hauteur", "type": "range", "min": 32, "max": 50, "step": 2, "default": 34, "unit": "px", "css": ".fc-chip,.fc-views button{height:$px !important;min-height:$px !important}"},
      {"id": "vues", "label": "Vues enregistrées", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichées", "offLabel": "Masquées", "css": ".fc-views{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "date-range-picker",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Sélecteur de période avec raccourcis",
    "terms": [
      "date range picker with presets",
      "date range selector",
      "calendar range picker"
    ],
    "question": "Sur quelle période est-ce que je regarde ?",
    "what": "Des raccourcis (« 7 derniers jours », « Ce mois-ci », « Mois dernier ») à côté d'un calendrier deux mois pour une période sur mesure. Inspiration : le sélecteur de dates de Stripe (principe repris, pas l'apparence).",
    "use": "Tableaux de bord, exports, rapports.",
    "avoid": "Saisie d'une date de naissance (préférer des champs).",
    "phone": "Raccourcis d'abord, calendrier dans une feuille du bas.",
    "reduced": "Changement de mois sans glissement.",
    "keyboard": "Grille de dates au clavier, saisie directe possible.",
    "note": "Comportement attendu : Semaine qui commence le lundi, dates au format français, saisie clavier possible, comparaison avec la période précédente en option ; sur téléphone, en feuille du bas.",
    "issue": 24,
    "code": {
      "css": "daterange.css",
      "js": "daterange.js",
      "note": "Les semaines démarrent le lundi, les champs <input type=\"date\"> restent synchronisés avec la grille et les flèches déplacent le focus jour par jour."
    },
    "controls": [
      {"id": "rayon", "label": "Arrondi des jours", "type": "range", "min": 0, "max": 24, "step": 2, "default": 8, "unit": "px", "css": ".drp-day{border-radius:$px !important}"},
      {"id": "mois", "label": "Mois visibles", "type": "segmented", "default": "deux", "options": [{"value": "deux", "label": "Deux"}, {"value": "un", "label": "Un seul", "css": ".drp-month:nth-child(2){display:none !important}.drp-months{grid-template-columns:1fr !important}"}]},
      {"id": "raccourcis", "label": "Raccourcis", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichés", "offLabel": "Masqués", "css": ".drp-presets{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "kanban-board",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Kanban à glisser-déposer",
    "terms": [
      "kanban board",
      "drag and drop board",
      "task board"
    ],
    "question": "Où en est chaque tâche, et où ça bloque ?",
    "what": "Des colonnes de statut avec des cartes qu'on déplace au glisser, au doigt ou au clavier. Inspiration : Trello et Linear (principe repris, pas l'apparence).",
    "use": "Suivi de tâches, candidatures, commandes par statut.",
    "avoid": "Plus de 7 colonnes, données sans statut.",
    "phone": "Une colonne à la fois avec défilement horizontal aimanté.",
    "reduced": "Déplacement sans animation.",
    "keyboard": "Prendre une carte, la déplacer aux flèches, la poser ; chaque étape annoncée.",
    "note": "Comportement attendu : Déplacement clavier (prendre, flèches, poser) annoncé, limite par colonne visible, défilement horizontal au doigt, compteur par colonne.",
    "issue": 25,
    "code": {
      "css": "kanban.css",
      "js": "kanban.js",
      "note": "Réglez COLS (avec limite d'en-cours optionnelle) et INITIAL_CARDS : chaque carte se déplace à la souris et au clavier (Entrée, flèches, Échap)."
    },
    "controls": [
      {"id": "carte", "label": "Espace dans les cartes", "type": "range", "min": 4, "max": 24, "step": 1, "default": 10, "unit": "px", "css": ".kb-card{padding:$px !important}"},
      {"id": "colonne", "label": "Colonnes", "type": "segmented", "default": "fond", "options": [{"value": "fond", "label": "Fond teinté"}, {"value": "contour", "label": "Contour", "css": ".kb-col{background:none !important;box-shadow:inset 0 0 0 1px var(--ui-line,#8886) !important}"}, {"value": "nu", "label": "Sans fond", "css": ".kb-col{background:none !important;padding-inline:0 !important}"}]},
      {"id": "meta", "label": "Service concerné", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".kb-card-meta{display:none !important}"}
    ]
  },
  {
    "slug": "notification-inbox",
    "family": "Informer d'un état",
    "status": "ready",
    "name": "Boîte de réception de notifications",
    "terms": [
      "notification inbox",
      "activity inbox",
      "notification center"
    ],
    "question": "Qu'est-ce qui demande mon attention, et qu'ai-je déjà vu ?",
    "what": "Tout ce qui demande l'attention de l'utilisateur, groupé par jour, avec lu / non lu, archivage et action directe. Inspiration : la boîte de réception de Linear (principe repris, pas l'apparence).",
    "use": "Applications collaboratives, outils métier.",
    "avoid": "Fil d'actualité ou historique complet.",
    "phone": "Glisser pour archiver ou marquer lu.",
    "reduced": "Archivage sans glissement.",
    "keyboard": "Raccourcis (archiver, lu), liste navigable aux flèches.",
    "note": "Comportement attendu : Raccourcis clavier (archiver, marquer lu), compteur non lus, état vide encourageant, glisser pour archiver au doigt.",
    "issue": 26,
    "code": {
      "css": "inbox.css",
      "js": "inbox.js",
      "note": "Raccourcis clavier R (lu/non lu) et E (archiver) sur chaque ligne focalisable ; au doigt, glisser vers la gauche au-delà de 56 px archive."
    },
    "controls": [
      {"id": "ligne", "label": "Espace des lignes", "type": "range", "min": 4, "max": 26, "step": 1, "default": 10, "unit": "px", "css": ".ib-row{padding-block:$px !important}"},
      {"id": "nonlu", "label": "Repère du non-lu", "type": "segmented", "default": "point", "options": [{"value": "point", "label": "Point"}, {"value": "fond", "label": "Fond teinté", "css": ".ib-dot{visibility:hidden !important}.ib-row{background:color-mix(in srgb,var(--ui-accent,#e8431c) 9%,transparent) !important}"}]},
      {"id": "jours", "label": "Titres de jour", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichés", "offLabel": "Masqués", "css": ".ib-day{display:none !important}"}
    ]
  },
  {
    "slug": "onboarding-checklist",
    "family": "Informer d'un état",
    "status": "ready",
    "name": "Liste de démarrage",
    "terms": [
      "onboarding checklist",
      "getting started checklist",
      "setup guide"
    ],
    "question": "Que me reste-t-il à faire pour bien démarrer ?",
    "what": "Une courte liste des premières actions à faire, avec la progression et un lien direct vers chaque action. Inspiration : les listes de démarrage de Notion et Linear (principe repris, pas l'apparence).",
    "use": "Premiers jours d'un nouvel utilisateur.",
    "avoid": "Tutoriel imposé en surimpression.",
    "phone": "Carte repliable en haut de l'accueil.",
    "reduced": "Coche sans animation.",
    "keyboard": "Liste de cases à cocher ou de liens ; progression annoncée.",
    "note": "Comportement attendu : 3 à 6 étapes, coche automatique quand l'action est faite, masquable, progression lue par les lecteurs d'écran.",
    "issue": 27,
    "code": {
      "css": "onboarding.css",
      "js": "onboarding.js",
      "note": "Gardez 3 à 6 étapes dans ITEMS ; la barre de progression utilise transform: scaleX(...) et chaque action valide l'étape avec annonce aria-live."
    },
    "parts": [{"fr": "Liste de démarrage", "en": "onboarding checklist", "sel": ".ob-card"}, {"fr": "Barre d’avancement", "en": "progress bar", "sel": ".ob-progress"}, {"fr": "Étape", "en": "checklist item", "sel": ".ob-list li"}, {"fr": "Action de l’étape", "en": "call to action", "sel": ".ob-list a, .ob-list button"}, {"fr": "Bouton pour la masquer", "en": "dismiss", "sel": "[data-dismiss]"}],
    "controls": [{"id": "case", "label": "Taille des cases", "type": "range", "min": 18, "max": 34, "step": 2, "default": 22, "unit": "px", "css": ".ob-check{width:$px !important;height:$px !important}"}, {"id": "barre", "label": "Épaisseur de l’avancement", "type": "range", "min": 3, "max": 22, "step": 1, "default": 8, "unit": "px", "css": ".ob-progress{height:$px !important}"}, {"id": "aides", "label": "Explication de chaque étape", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichée", "offLabel": "Masquée", "css": ".ob-desc{display:none !important}"}, {"id": "ligne", "label": "Espace des étapes", "type": "range", "min": 4, "max": 26, "step": 1, "default": 10, "unit": "px", "css": ".ob-item{padding-block:$px !important}"}]
  },
  {
    "slug": "skeleton-empty-states",
    "family": "Informer d'un état",
    "status": "ready",
    "name": "Squelettes de chargement et états vides",
    "terms": [
      "skeleton loading",
      "shimmer",
      "reflet commun",
      "empty state",
      "error state"
    ],
    "question": "Le chargement est-il en cours, terminé sans résultat ou en échec ?",
    "twist": "Un seul reflet traverse les six zones du squelette. Les montants et les libellés partagent la même vitesse.",
    "what": "La liste de factures réserve son espace pendant le chargement, puis affiche les données, une explication si elle est vide ou un bouton de reprise en cas d’erreur. Le reflet s’arrête après trois passages.",
    "use": "Toute liste, tout tableau, tout graphique alimenté par des données.",
    "avoid": "Animation de chargement plein écran, état vide sans action.",
    "phone": "Squelettes à la forme exacte du contenu mobile.",
    "reduced": "Squelette fixe, sans scintillement.",
    "keyboard": "aria-busy pendant le chargement ; état vide et erreur avec bouton d'action.",
    "note": "Comportement attendu : Squelette sans scintillement en mouvement réduit, `aria-busy`, texte d'état vide qui dit quoi faire, erreur avec bouton Réessayer.",
    "issue": 28,
    "code": {
      "css": "states.css",
      "js": "states.js",
      "note": "Conservez une hauteur minimale constante sur le conteneur .st-body pour éviter tout décalage lors de la transition chargement -> données."
    },
    "controls": [
      {"id": "reflet", "label": "Reflet pendant le chargement", "type": "segmented", "default": "passe", "options": [{"value": "passe", "label": "Passe trois fois"}, {"value": "fixe", "label": "Immobile", "css": ".st-skel::after{animation:none !important;opacity:0 !important}"}, {"value": "lent", "label": "Lent", "css": ".st-skel::after{animation-duration:3.2s !important}"}]},
      {"id": "hauteur", "label": "Hauteur réservée", "type": "range", "min": 160, "max": 320, "step": 8, "default": 184, "unit": "px", "css": ".st-body{min-height:$px !important}"},
      {"id": "rayon", "label": "Arrondi de la fiche", "type": "range", "min": 0, "max": 32, "step": 2, "default": 14, "unit": "px", "css": ".st-wrap{border-radius:$px !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "settings-page",
    "family": "Écrans complets",
    "status": "ready",
    "name": "Page de réglages",
    "terms": [
      "settings page layout",
      "account settings",
      "preferences page"
    ],
    "question": "Où se règle ceci, et qu'est-ce qui a changé ?",
    "what": "Un menu de sections à gauche, des réglages groupés en blocs avec leur explication, l'enregistrement par bloc et une zone de danger séparée. Inspiration : les réglages de Vercel et de GitHub (principe repris, pas l'apparence).",
    "use": "Compte, organisation, préférences d'une application.",
    "avoid": "Un formulaire unique interminable avec un seul bouton tout en bas.",
    "phone": "Menu des sections en liste, puis page par section.",
    "reduced": "Défilement vers une section sans animation.",
    "keyboard": "Menu de sections qui suit, formulaires étiquetés, confirmation d'enregistrement annoncée.",
    "note": "Comportement attendu : Menu qui suit le défilement, enregistrement clair par bloc avec confirmation, modifications non enregistrées signalées, zone de danger avec confirmation par saisie.",
    "issue": 29,
    "code": {
      "css": "settings.css",
      "js": "settings.js",
      "note": "Chaque [data-block] suit ses modifications non enregistrées indépendamment ; la zone de danger exige la saisie exacte du nom de l'espace."
    },
    "controls": [
      {"id": "menu", "label": "Place du menu", "type": "segmented", "default": "gauche", "options": [{"value": "gauche", "label": "À gauche"}, {"value": "haut", "label": "En haut", "css": ".st-shell{grid-template-columns:1fr !important}.st-nav{flex-direction:row !important;flex-wrap:wrap !important;display:flex !important}"}]},
      {"id": "ligne", "label": "Hauteur du menu", "type": "range", "min": 40, "max": 64, "step": 2, "default": 44, "unit": "px", "css": ".st-link{min-height:$px !important}"},
      {"id": "bloc", "label": "Espace entre les blocs", "type": "range", "min": 8, "max": 48, "step": 2, "default": 18, "unit": "px", "css": ".st-scroll{gap:$px !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "map-list-split",
    "family": "Écrans complets",
    "status": "ready",
    "name": "Carte et liste côte à côte",
    "terms": [
      "map and list split view",
      "search results with map",
      "map list layout"
    ],
    "question": "Qu'est-ce qui est près de moi, et lequel choisir ?",
    "what": "Une liste de résultats à gauche et la carte à droite ; survoler un résultat le montre sur la carte, déplacer la carte met la liste à jour. Inspiration : la recherche d'Airbnb (principe repris, pas l'apparence).",
    "use": "Recherche de lieux, de logements, de points de retrait.",
    "avoid": "Résultats sans position.",
    "phone": "Bascule liste / carte et feuille du bas.",
    "reduced": "Déplacements de carte sans animation.",
    "keyboard": "La liste reste l'accès principal au clavier ; la carte est un complément.",
    "note": "Comportement attendu : Sur téléphone, bascule liste / carte et feuille du bas ; carte sans dépendance lourde (image ou SVG dans la démo), liste toujours accessible au clavier.",
    "issue": 30,
    "code": {
      "css": "maplist.css",
      "js": "maplist.js",
      "note": "Remplacez PLACES par vos coordonnées : la liste garde la main au clavier, les repères SVG se synchronisent et mobile bascule liste/carte."
    },
    "controls": [
      {"id": "partage", "label": "Partage", "type": "segmented", "default": "egal", "options": [{"value": "egal", "label": "Moitié moitié"}, {"value": "liste", "label": "Liste large", "css": ".ml-split{grid-template-columns:minmax(0,2fr) minmax(0,1fr) !important}"}, {"value": "carte", "label": "Carte large", "css": ".ml-split{grid-template-columns:minmax(0,1fr) minmax(0,2fr) !important}"}]},
      {"id": "ligne", "label": "Espace des lieux", "type": "range", "min": 4, "max": 24, "step": 1, "default": 10, "unit": "px", "css": ".ml-item{padding-block:$px !important}"},
      {"id": "rayon", "label": "Arrondi de la carte", "type": "range", "min": 0, "max": 32, "step": 2, "default": 0, "unit": "px", "css": ".ml-map{border-radius:$px !important}"}
    ]
  },
  {
    "slug": "mega-menu",
    "carte": [2, 3, 460],
    "family": "Se repérer et naviguer",
    "status": "ready",
    "name": "Méga-menu",
    "terms": [
      "mega menu",
      "large dropdown navigation",
      "navigation panel"
    ],
    "question": "Où se trouve ce que je cherche dans un grand site ?",
    "what": "Un menu d'en-tête qui s'ouvre sur un grand panneau organisé en colonnes, avec descriptions courtes. Inspiration : le menu de Stripe (principe repris, pas l'apparence).",
    "use": "Site vitrine avec beaucoup de produits ou de ressources.",
    "avoid": "Application (préférer la barre latérale), moins de 8 liens.",
    "phone": "Devient un accordéon dans un panneau.",
    "reduced": "Ouverture sans fondu.",
    "keyboard": "Ouverture au clic et au clavier, Échap ferme, focus rendu au bouton.",
    "note": "Comportement attendu : Ouverture au clic et au clavier (pas seulement au survol), délai de tolérance quand la souris passe en diagonale, Échap ferme, sur téléphone en accordéon.",
    "issue": 31,
    "code": {
      "css": "megamenu.css",
      "js": "megamenu.js",
      "note": "Associez chaque [data-menu-btn] à son [data-menu-panel] par nom : clic, clavier, délai de tolérance au survol et repli mobile en accordéon sont gérés."
    },
    "parts": [{"fr": "Barre de navigation", "en": "navbar", "sel": ".mm-bar"}, {"fr": "Déclencheur", "en": "menu trigger", "sel": ".mm-trigger"}, {"fr": "Panneau déroulant", "en": "dropdown panel", "sel": ".mm-panel"}, {"fr": "Colonne de liens", "en": "link column", "sel": ".mm-col"}, {"fr": "Tiroir mobile", "en": "mobile drawer"}],
    "controls": [{"id": "colonnes", "label": "Colonnes", "type": "segmented", "default": "trois", "options": [{"value": "trois", "label": "Trois"}, {"value": "deux", "label": "Deux", "css": ".mm-cols{grid-template-columns:repeat(2,minmax(0,1fr)) !important}"}]}, {"id": "aides", "label": "Phrase sous chaque lien", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichée", "offLabel": "Masquée", "css": ".mm-item span{display:none !important}"}, {"id": "air", "label": "Espace du panneau", "type": "range", "min": 8, "max": 44, "step": 2, "default": 18, "unit": "px", "css": ".mm-panel{padding:$px !important}"}],
    "montre": ".mm-trigger"
  },
  {
    "slug": "inline-sparkline",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Mini-courbe dans la phrase",
    "terms": [
      "inline sparkline",
      "word-sized graphics",
      "sparkline in text"
    ],
    "question": "Ce chiffre monte ou descend, et depuis quand ?",
    "twist": "La tendance vit dans la phrase, à la taille d'un mot, au lieu d'un graphique à part qu'il faut aller lire.",
    "what": "Un chiffre dans un texte courant suivi d'une mini-courbe de la hauteur d'une ligne (inspiration : les « sparklines » d'Edward Tufte). Le dernier point est marqué, le minimum et le maximum aussi si utile.",
    "use": "Rapports, résumés, cartes de synthèse, fils d'actualité chiffrés : partout où un chiffre seul ne dit pas s'il est bon.",
    "avoid": "Plus de deux mini-courbes par phrase, séries de moins de 5 points, axes ou légendes (ce n'est plus une mini-courbe).",
    "phone": "Même rendu ; un toucher sur la courbe ouvre une petite feuille avec la série en tableau.",
    "reduced": "Aucune animation : la courbe est dessinée d'emblée.",
    "keyboard": "La courbe est un bouton qui ouvre le détail ; son nom accessible résume la tendance (« en hausse de 12 % sur 8 semaines »).",
    "note": "Comportement attendu : SVG en ligne, hauteur 1em, couleur héritée du texte ; données dans data-values ; résumé textuel généré (hausse, baisse, stable) ; tableau des valeurs dans la feuille ou l'infobulle.",
    "issue": 37,
    "code": {
      "css": "sparkline.css",
      "js": "sparkline.js",
      "note": "Posez <button data-sparkline data-values=\"...\" data-periods=\"...\"> dans le texte : le SVG 1em, le résumé aria-label et le tableau de détail sont générés automatiquement."
    },
    "controls": [
      {"id": "trait", "label": "Épaisseur du trait", "type": "range", "min": 1, "max": 6, "step": 0.5, "default": 2, "unit": "px", "css": ".sp-path{stroke-width:$px !important}"},
      {"id": "largeur", "label": "Largeur de la courbe", "type": "range", "min": 2, "max": 9, "step": 0.5, "default": 4, "unit": "em", "css": ".sp-svg{width:$em !important}"},
      {"id": "point", "label": "Dernier point", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".sp-dot{display:none !important}"}
    ]
  },
  {
    "slug": "what-if-slider",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Simulateur à curseur",
    "terms": [
      "what-if slider",
      "scenario simulator",
      "interactive projection"
    ],
    "question": "Que se passe-t-il si je change ce paramètre ?",
    "twist": "On ne montre pas un résultat figé : on laisse bouger l'hypothèse et le graphique, le chiffre clé et la phrase d'explication se mettent à jour ensemble.",
    "what": "Un ou deux curseurs (épargne par mois, prix, taux) pilotent une courbe de projection et un chiffre clé écrit en phrase (« Objectif atteint en mars 2028, 7 mois plus tôt »). La situation actuelle reste en pointillé pour comparer.",
    "use": "Simulateurs de budget, d'épargne, de prix, de charge de travail ; aide à la décision.",
    "avoid": "Plus de deux curseurs visibles à la fois ; projection présentée comme certaine (toujours écrire l'hypothèse).",
    "phone": "Curseur pleine largeur, grosse poignée de 44 px, chiffre clé collé au-dessus ; graphique sous le curseur pour que le pouce ne le cache pas.",
    "reduced": "La courbe saute à sa nouvelle forme sans transition.",
    "keyboard": "Curseurs natifs (input range) : flèches, Pas, Origine, Fin ; la phrase de résultat est annoncée (aria-live poli, après une pause de saisie).",
    "note": "Comportement attendu : fonction de calcul séparée et testable ; écart avec la situation actuelle écrit en texte ; bouton « Revenir à ma situation » ; hypothèses listées sous le graphique.",
    "issue": 38,
    "code": {
      "css": "slider.css",
      "js": "slider.js",
      "note": "Réglez data-target et data-base-save sur .whatif[data-whatif] ; la trajectoire actuelle reste en pointillés pour comparer immédiatement."
    },
    "controls": [
      {"id": "trait", "label": "Épaisseur des courbes", "type": "range", "min": 1, "max": 8, "step": 0.5, "default": 3, "unit": "px", "css": ".wi-sim-path{stroke-width:$px !important}"},
      {"id": "base", "label": "Courbe actuelle", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichée", "offLabel": "Masquée", "css": ".wi-base-path{display:none !important}"},
      {"id": "objectif", "label": "Ligne d’objectif", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichée", "offLabel": "Masquée", "css": ".wi-goal-line,.wi-goal{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "waffle-chart",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Gaufre de proportions",
    "terms": [
      "waffle chart",
      "unit chart",
      "10x10 grid"
    ],
    "question": "Quelle part du tout, concrètement ?",
    "twist": "100 carrés comptables à l'œil remplacent l'angle d'un camembert, que personne ne lit correctement.",
    "what": "Une grille de 10 × 10 carrés où chaque carré vaut 1 %. Les catégories remplissent la grille dans l'ordre ; le pourcentage et le libellé sont écrits à côté.",
    "use": "Une proportion à rendre tangible (« 37 personnes sur 100 »), 1 à 4 catégories.",
    "avoid": "Plus de 4 catégories, valeurs à la décimale près, comparaison de plusieurs gaufres très proches.",
    "phone": "Grille de 10 × 10 sur toute la largeur, légende en liste dessous.",
    "reduced": "Pas de remplissage carré par carré : la grille s'affiche remplie.",
    "keyboard": "La figure a un résumé textuel ; la légende est une liste ; survoler ou focaliser une catégorie met ses carrés en avant.",
    "note": "Comportement attendu : construite depuis une liste [libellé, valeur] ; arrondi qui garde un total de 100 (plus fort reste) ; motifs ou libellés directs en plus de la couleur.",
    "issue": 39,
    "code": {
      "css": "waffle.css",
      "js": "waffle.js",
      "note": "Renseignez RAW (1 à 4 catégories) : apportion100() garantit exactement 100 carrés par la méthode du plus fort reste et relie chaque bouton de légende à la grille."
    },
    "controls": [
      {"id": "rayon", "label": "Arrondi des cases", "type": "range", "min": 0, "max": 16, "step": 1, "default": 3, "unit": "px", "css": ".wf-cell{border-radius:$px !important}"},
      {"id": "ecart", "label": "Espace entre les cases", "type": "range", "min": 0, "max": 10, "step": 1, "default": 4, "unit": "px", "css": ".wf-grid{gap:$px !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "diverging-bars",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Barres divergentes",
    "terms": [
      "diverging bar chart",
      "variance bars",
      "deviation chart"
    ],
    "question": "Qui est au-dessus ou en dessous de la référence, et de combien ?",
    "twist": "L'axe zéro est au centre : les écarts positifs et négatifs se lisent d'un coup d'œil, au lieu de deux couleurs mélangées dans des barres classiques.",
    "what": "Des barres horizontales qui partent d'un axe central (objectif, moyenne, budget) vers la droite ou la gauche, triées par écart, avec la valeur écrite au bout.",
    "use": "Écarts au budget, à l'objectif, à la moyenne ; enquêtes d'accord/désaccord.",
    "avoid": "Référence non écrite ; couleurs rouge/vert sans texte ni signe.",
    "phone": "Libellés au-dessus des barres, axe central gardé ; valeurs avec signe (+ ou −).",
    "reduced": "Barres affichées à leur longueur finale.",
    "keyboard": "Liste sémantique (une ligne par élément) ; valeur et sens lus en texte (« 12 % au-dessus du budget »).",
    "note": "Comportement attendu : CSS seul possible (variables --v et --max) ; référence nommée au-dessus de l'axe ; tri par écart avec option par ordre d'origine.",
    "issue": 40,
    "code": {
      "css": "diverging.css",
      "js": "diverging.js",
      "note": "Modifiez ROWS et MAX : l'axe central, le tri par écart ou d'origine et la lecture signée (+ / −) en texte sont générés automatiquement."
    },
    "controls": [
      {"id": "hauteur", "label": "Épaisseur des barres", "type": "range", "min": 6, "max": 30, "step": 2, "default": 16, "unit": "px", "css": ".dv-track{height:$px !important}"},
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 14, "step": 1, "default": 3, "unit": "px", "css": ".dv-bar{border-radius:$px !important}"},
      {"id": "couleurs", "label": "Couleurs du signe", "type": "segmented", "default": "usage", "options": [{"value": "usage", "label": "Vert et rouge"}, {"value": "daltonien", "label": "Bleu et orange", "css": ".dv-bar.is-pos{background:#2f6fde !important}.dv-bar.is-neg{background:#c2570c !important}.dv-val.is-pos{color:light-dark(#1f57bd,#8fb6ff) !important}.dv-val.is-neg{color:light-dark(#a34708,#ffb07a) !important}"}]}
    ]
  },
  {
    "slug": "quota-forecast",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Jauge avec projection",
    "terms": [
      "usage meter with forecast",
      "quota bar with projection",
      "burn rate meter"
    ],
    "question": "Est-ce que je vais dépasser, et quand ?",
    "twist": "La jauge ne dit pas seulement « 62 % utilisés » : elle prolonge en pointillé au rythme actuel et écrit la date de dépassement.",
    "what": "Une barre de consommation (stockage, budget, forfait) avec la part utilisée, un prolongement pointillé jusqu'à la fin de la période au rythme actuel et une phrase : « Au rythme actuel, plein le 14 décembre ».",
    "use": "Forfaits, quotas, budgets mensuels, crédits d'API, congés.",
    "avoid": "Projection sur moins de trois jours de données ; alarme rouge pour une projection lointaine.",
    "phone": "Même composant pleine largeur ; la phrase passe sous la barre.",
    "reduced": "Pas d'animation de remplissage.",
    "keyboard": "Élément meter ou rôle progressbar avec valeur textuelle ; la projection est dans le texte, pas seulement dans le pointillé.",
    "note": "Comportement attendu : calcul du rythme sur une fenêtre glissante paramétrable ; trois états (dans les clous, à surveiller, dépassement prévu) écrits en mots ; marqueur de « aujourd'hui ».",
    "issue": 41,
    "code": {
      "css": "quota.css",
      "js": "quota.js",
      "note": "Passez consommation actuelle, quota et rythme journalier (fenêtre 7 ou 14 j) : l'état (dans les clous / à surveiller / dépassement) et la date estimée s'actualisent dans la phrase."
    },
    "controls": [
      {"id": "hauteur", "label": "Épaisseur de la jauge", "type": "range", "min": 8, "max": 48, "step": 2, "default": 18, "unit": "px", "css": ".qf-meter{height:$px !important}"},
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 24, "step": 2, "default": 24, "unit": "px", "css": ".qf-meter{border-radius:$px !important}"},
      {"id": "echelle", "label": "Échelle chiffrée", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichée", "offLabel": "Masquée", "css": ".qf-scale{display:none !important}"},
      {"id": "phrase", "label": "Phrase de prévision", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichée", "offLabel": "Masquée", "css": ".qf-sentence{display:none !important}"}
    ]
  },
  {
    "slug": "total-breakdown",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Total décomposable",
    "terms": [
      "drill-down total",
      "number breakdown popover",
      "explainable number"
    ],
    "question": "D'où vient ce total ?",
    "twist": "Chaque grand chiffre peut s'ouvrir sur place pour montrer de quoi il est fait, sans changer de page.",
    "what": "Un chiffre clé souligné en pointillé. Au clic (ou au toucher), une petite fenêtre montre sa décomposition : lignes triées avec mini-barres, total rappelé, lien vers le détail complet.",
    "use": "Totaux de facture, de budget, de score, de délai ; tout chiffre dont on se demande « pourquoi ce nombre ».",
    "avoid": "Décomposition de plus de 7 lignes (regrouper en « Autres ») ; chiffre qui n'est pas une somme.",
    "phone": "La décomposition s'ouvre en feuille du bas, poignée de fermeture, lignes de 48 px.",
    "reduced": "Ouverture sans glissement ni agrandissement.",
    "keyboard": "Le chiffre est un bouton avec aria-expanded ; Échap referme et rend le focus ; la décomposition est un tableau.",
    "note": "Comportement attendu : popover natif (attribut popover) sur ordinateur, feuille sur téléphone ; somme vérifiée (écart d'arrondi affiché s'il y en a un).",
    "issue": 42,
    "code": {
      "css": "breakdown.css",
      "js": "breakdown.js",
      "note": "Passez DISPLAYED_TOTAL et PARTS : le tableau trie les postes par montant décroissant, trace les barres et vérifie l'écart éventuel avec le total affiché."
    },
    "controls": [
      {"id": "montant", "label": "Taille du montant", "type": "range", "min": 22, "max": 72, "step": 2, "default": 32, "unit": "px", "css": ".tb-amount{font-size:$px !important}"},
      {"id": "barre", "label": "Épaisseur des parts", "type": "range", "min": 3, "max": 20, "step": 1, "default": 8, "unit": "px", "css": ".tb-bar-track{height:$px !important}"},
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 32, "step": 2, "default": 14, "unit": "px", "css": ".tb-card{border-radius:$px !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "percentile-strip",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Où je me situe",
    "terms": [
      "percentile strip",
      "strip plot with you marker",
      "beeswarm position"
    ],
    "question": "Est-ce normal, par rapport aux autres ?",
    "twist": "Au lieu d'une moyenne seule, on voit toute la distribution en points, avec « vous » marqué dedans.",
    "what": "Une bande horizontale de points (un par personne, magasin ou mois), une zone « habituelle » (du 25e au 75e centile) et le point de l'utilisateur mis en avant avec une phrase : « Plus élevé que 82 % des foyers comparables ».",
    "use": "Comparer une valeur à un groupe : consommation, prix, performance, délai.",
    "avoid": "Groupe de moins de 20 valeurs ; comparaison à un groupe non comparable (le dire).",
    "phone": "Bande pleine largeur ; la phrase au-dessus ; toucher ou glisser sur la bande affiche le point le plus proche.",
    "reduced": "Points placés d'emblée, sans regroupement animé.",
    "keyboard": "Résumé textuel ; la bande est un curseur : flèches pour passer de point en point, Début et Fin pour les extrêmes.",
    "note": "Comportement attendu : points empilés sans chevauchement (essaim simple) ; centiles calculés et écrits ; jamais de donnée personnelle d'autrui affichée.",
    "issue": 43,
    "code": {
      "css": "strip.css",
      "js": "strip.js",
      "note": "Alimentez VALUES (au moins 20 valeurs anonymisées) et YOU_INDEX : les quartiles P25/P50/P75 et l'essaim sans chevauchement sont calculés automatiquement."
    },
    "controls": [
      {"id": "point", "label": "Taille des points", "type": "range", "min": 6, "max": 20, "step": 1, "default": 12, "unit": "px", "css": ".ps-dot:not(.is-you){width:$px !important;height:$px !important}"},
      {"id": "vous", "label": "Taille de votre point", "type": "range", "min": 10, "max": 34, "step": 2, "default": 16, "unit": "px", "css": ".ps-dot.is-you{width:$px !important;height:$px !important}"},
      {"id": "zone", "label": "Zone habituelle", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichée", "offLabel": "Masquée", "css": ".ps-iqr{visibility:hidden !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "status-history",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Historique d'état en barrettes",
    "terms": [
      "uptime bars",
      "status history strip",
      "incident timeline bars"
    ],
    "question": "Est-ce que ça marche, et est-ce que ça a bien marché ces derniers temps ?",
    "twist": "90 barrettes d'un jour chacune résument trois mois d'un coup d'œil, et chaque incident se retrouve en un survol.",
    "what": "Une rangée de barrettes verticales, une par jour, colorées selon l'état (normal, dégradé, panne), avec le taux de disponibilité écrit à droite et le détail d'un jour au survol ou au toucher.",
    "use": "Pages d'état, suivi de tâches récurrentes, habitudes, sauvegardes, livraisons.",
    "avoid": "Plus de 90 barrettes à l'écran ; état porté par la couleur seule.",
    "phone": "30 derniers jours par défaut, bouton pour passer à 90 ; détail en feuille du bas.",
    "reduced": "Aucune animation.",
    "keyboard": "Les barrettes forment une liste parcourable aux flèches ; chaque barrette annonce date et état en texte.",
    "note": "Comportement attendu : motif (hachures) en plus de la couleur pour les jours dégradés ; résumé en tête (« 2 incidents en 90 jours »).",
    "issue": 44,
    "code": {
      "css": "status-history.css",
      "js": "status-history.js",
      "note": "Chaque barrette est un bouton role='option' navigable aux flèches, avec hauteur + hachures sur ralentissement + détail en dessous."
    },
    "controls": [
      {"id": "ecart", "label": "Espace entre les jours", "type": "range", "min": 0, "max": 7, "step": 1, "default": 3, "unit": "px", "css": ".sh-bars{gap:$px !important}"},
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 10, "step": 1, "default": 3, "unit": "px", "css": ".sh-bar{border-radius:$px !important}"},
      {"id": "couleurs", "label": "Couleurs", "type": "segmented", "default": "usage", "options": [{"value": "usage", "label": "D’origine"}, {"value": "daltonien", "label": "Bleu et orange", "css": ".sh{--sh-ok:#2f6fde !important;--sh-warn:#c2570c !important;--sh-down:#7a1f4b !important}"}]}
    ]
  },
  {
    "slug": "overview-detail",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Vue d'ensemble et détail",
    "terms": [
      "overview + detail chart",
      "brush and zoom",
      "range selector"
    ],
    "question": "À quoi ressemble cette période, replacée dans le temps long ?",
    "twist": "Une mini-frise de toute l'histoire sert de télécommande : on y glisse une fenêtre et le graphique principal zoome dessus.",
    "what": "Un graphique principal et, dessous, une mini-version de toute la série avec une fenêtre déplaçable et redimensionnable qui choisit la période affichée au-dessus.",
    "use": "Longues séries temporelles : cours, températures, trafic, consommation.",
    "avoid": "Séries courtes (un graphique simple suffit) ; fenêtre impossible à attraper au doigt.",
    "phone": "Boutons de période (1 S, 1 M, 1 A, Tout) au-dessus et fenêtre aux poignées larges ; glisser la fenêtre, pas le graphique.",
    "reduced": "Le graphique change de période sans glissement.",
    "keyboard": "Fenêtre pilotable aux flèches (déplacer) et Maj + flèches (redimensionner) ; période choisie annoncée en texte.",
    "note": "Comportement attendu : réutilise la courbe de la bibliothèque (line-chart) ; période en dates lisibles ; l'URL garde la période choisie.",
    "issue": 45,
    "code": {
      "css": "overview.css",
      "js": "overview.js",
      "note": "Alimentez DATA : la fenêtre du bas se glisse à la souris/doigt ou aux flèches (Maj + flèches pour redimensionner) et met la courbe principale à jour."
    },
    "controls": [
      {"id": "trait", "label": "Épaisseur de la courbe", "type": "range", "min": 1, "max": 6, "step": 0.5, "default": 2.5, "unit": "px", "css": ".od-main-svg path{stroke-width:$px !important}"},
      {"id": "mini", "label": "Hauteur de la vue d’ensemble", "type": "range", "min": 36, "max": 110, "step": 2, "default": 54, "unit": "px", "css": ".od-mini-wrap{height:$px !important}"},
      {"id": "aide", "label": "Phrase d’aide", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichée", "offLabel": "Masquée", "css": ".od-hint{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "small-multiples",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Petits multiples synchronisés",
    "terms": [
      "small multiples",
      "trellis chart",
      "synchronized crosshair"
    ],
    "question": "Comment ces séries se comparent, sans les empiler dans un seul graphique illisible ?",
    "twist": "Un graphique par série, même échelle, et le curseur se déplace en même temps dans tous : la comparaison se fait toute seule.",
    "what": "Une grille de petits graphiques identiques (un par région, produit ou personne), même axe, même échelle. Survoler l'un place le curseur au même moment dans tous et affiche les valeurs.",
    "use": "4 à 12 séries comparables, quand une courbe à 8 couleurs serait illisible.",
    "avoid": "Échelles différentes sans le dire ; plus de 12 cases.",
    "phone": "Une colonne, cases plus basses ; le curseur suit le doigt et reste synchronisé.",
    "reduced": "Aucune animation.",
    "keyboard": "Flèches gauche et droite déplacent le curseur commun ; les valeurs du moment sont annoncées pour la case focalisée.",
    "note": "Comportement attendu : échelle commune par défaut, option « échelle propre » signalée ; cases triées par une valeur utile, pas par ordre alphabétique.",
    "issue": 46,
    "code": {
      "css": "multiples.css",
      "js": "multiples.js",
      "note": "Renseignez PERIODS et SERIES : le tri par dernière valeur, l'échelle commune par défaut et le curseur synchronisé souris/clavier sont prêts."
    },
    "controls": [
      {"id": "colonnes", "label": "Colonnes", "type": "segmented", "default": "trois", "options": [{"value": "trois", "label": "Trois"}, {"value": "deux", "label": "Deux", "css": ".sm-grid{grid-template-columns:repeat(2,minmax(0,1fr)) !important}"}, {"value": "six", "label": "Six", "css": ".sm-grid{grid-template-columns:repeat(6,minmax(0,1fr)) !important}"}]},
      {"id": "trait", "label": "Épaisseur des courbes", "type": "range", "min": 1, "max": 6, "step": 0.5, "default": 2, "unit": "px", "css": ".sm-path{stroke-width:$px !important}"},
      {"id": "bornes", "label": "Dates de début et de fin", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichées", "offLabel": "Masquées", "css": ".sm-tile-foot{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "annotated-story", "defile": true,
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Graphique raconté pas à pas",
    "terms": [
      "guided chart walkthrough",
      "annotated chart steps",
      "scrollytelling chart"
    ],
    "question": "Que faut-il retenir de ce graphique ?",
    "twist": "Le graphique arrive avec sa lecture : trois ou quatre étapes surlignent chacune un passage et l'expliquent en une phrase.",
    "what": "Un graphique avec des étapes numérotées. Chaque étape met en avant une zone (pic, rupture, comparaison) et affiche une annotation courte. Sur ordinateur, les étapes défilent à côté ; sur téléphone, on les passe avec des boutons.",
    "use": "Rapports, pages publiques, présentations, onboarding d'un tableau de bord.",
    "avoid": "Défilement détourné ; étapes obligatoires pour voir le graphique entier.",
    "phone": "Graphique fixe en haut, carte d'étape en bas avec « Précédent » et « Suivant », tout visible sans défilement piégé.",
    "reduced": "Les mises en avant changent sans transition.",
    "keyboard": "Étapes en liste de boutons ; l'annotation courante est annoncée ; « Tout voir » enlève les mises en avant.",
    "note": "Comportement attendu : annotations écrites dans le HTML (lisibles sans JS) ; IntersectionObserver sur ordinateur, sans bloquer le défilement.",
    "issue": 47,
    "code": {
      "css": "story.css",
      "js": "story.js",
      "note": "Écrivez les étapes dans le HTML avec data-range=\"debut,fin\" et data-focus ; le script surligne la zone et laisse « Tout voir » libérer l'ensemble."
    },
    "controls": [
      {"id": "place", "label": "Place du récit", "type": "segmented", "default": "droite", "options": [{"value": "droite", "label": "À droite"}, {"value": "gauche", "label": "À gauche", "css": ".as-chart-wrap{order:2 !important}"}, {"value": "dessous", "label": "Dessous", "css": ".as-layout{grid-template-columns:1fr !important}"}]},
      {"id": "trait", "label": "Épaisseur de la courbe", "type": "range", "min": 1, "max": 6, "step": 0.5, "default": 2.5, "unit": "px", "css": ".as-svg path{stroke-width:$px !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "treemap-drill",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Carte proportionnelle navigable",
    "terms": [
      "zoomable treemap",
      "drill-down treemap",
      "hierarchical treemap"
    ],
    "question": "Qu'est-ce qui pèse le plus, et à l'intérieur de quoi ?",
    "twist": "On entre dans une case pour voir ce qu'elle contient, avec un fil d'Ariane pour remonter ; sur téléphone, elle devient une liste à barres.",
    "what": "Des rectangles proportionnels à leur poids (dépenses, stockage, temps). Un clic sur un rectangle le fait remplir le cadre et montre ses sous-parties ; un fil d'Ariane permet de remonter.",
    "use": "Données hiérarchiques à 2 ou 3 niveaux : budget, disque, portefeuille, temps passé.",
    "avoid": "Plus de 3 niveaux, comparaisons fines entre rectangles proches.",
    "phone": "Liste triée avec barres proportionnelles ; toucher une ligne descend d'un niveau.",
    "reduced": "Changement de niveau sans zoom animé.",
    "keyboard": "Les rectangles sont des boutons dans l'ordre de taille ; Entrée descend, Retour arrière remonte ; le fil d'Ariane est une nav.",
    "note": "Comportement attendu : algorithme « squarified » maison, sans bibliothèque ; libellés seulement s'ils tiennent, sinon au survol ; même données que la liste mobile.",
    "issue": 48,
    "code": {
      "css": "treemap.css",
      "js": "treemap.js",
      "note": "Alimentez l'arbre TREE sur 2 ou 3 niveaux : la mise en page binaire sur ordinateur et la liste triée sur mobile lisent exactement les mêmes données."
    },
    "controls": [
      {"id": "hauteur", "label": "Hauteur", "type": "range", "min": 200, "max": 460, "step": 10, "default": 260, "unit": "px", "css": ".tm-canvas{height:$px !important}"},
      {"id": "rayon", "label": "Arrondi des blocs", "type": "range", "min": 0, "max": 28, "step": 2, "default": 8, "unit": "px", "css": ".tm-box{border-radius:$px !important}"},
      {"id": "nom", "label": "Taille des noms", "type": "range", "min": 13, "max": 24, "step": 1, "default": 15, "unit": "px", "css": ".tm-box-name{font-size:$px !important}"}
    ]
  },
  {
    "slug": "semantic-zoom-timeline",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Frise à zoom sémantique",
    "terms": [
      "semantic zoom timeline",
      "zoomable timeline",
      "multi-scale timeline"
    ],
    "question": "Que s'est-il passé, à l'échelle des années comme à celle des jours ?",
    "twist": "En zoomant, la frise ne grossit pas seulement : elle change de niveau de détail (années, puis mois, puis événements).",
    "what": "Une frise horizontale qui regroupe les événements par année quand on est loin, puis par mois, puis les montre un par un en se rapprochant. Les groupes affichent leur nombre d'événements.",
    "use": "Historique d'un projet, d'un dossier, d'un compte, d'une personne.",
    "avoid": "Moins de 30 événements (une liste suffit).",
    "phone": "Frise verticale, pincer ou boutons + / − ; un toucher sur un groupe zoome dessus.",
    "reduced": "Changement de niveau sans zoom animé.",
    "keyboard": "+ et − zooment, flèches déplacent, Entrée ouvre un groupe ; le niveau courant est annoncé.",
    "note": "Comportement attendu : niveaux calculés depuis la densité ; lien direct vers une date (URL) ; liste textuelle équivalente.",
    "issue": 49,
    "code": {
      "css": "timeline.css",
      "js": "timeline.js",
      "note": "Renseignez EVENTS (30+ jalons datés) : le composant regroupe par année, mois ou jour selon le zoom (+ / − ou clic sur un groupe)."
    },
    "controls": [
      {"id": "hauteur", "label": "Hauteur des groupes", "type": "range", "min": 64, "max": 160, "step": 4, "default": 84, "unit": "px", "css": ".szt-item{min-height:$px !important}"},
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 28, "step": 2, "default": 8, "unit": "px", "css": ".szt-item{border-radius:$px !important}"},
      {"id": "meta", "label": "Jalons", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichés", "offLabel": "Masqués", "css": ".szt-item-meta{display:none !important}"}
    ]
  },
  {
    "slug": "version-diff",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Comparateur de versions",
    "terms": [
      "diff view",
      "side-by-side diff",
      "change comparison"
    ],
    "question": "Qu'est-ce qui a changé entre les deux versions ?",
    "twist": "Pas seulement du code : textes, paramètres ou contrats, avec un résumé en tête (« 3 ajouts, 1 suppression ») et une navigation de changement en changement.",
    "what": "Deux versions côte à côte (ordinateur) ou fusionnées (téléphone), ajouts et suppressions marqués par un fond et un signe, avec le résumé des changements en tête et des boutons « changement suivant / précédent ».",
    "use": "Historique d'un document, comparaison de paramètres, relecture de contrat ou de prix.",
    "avoid": "Couleur seule pour marquer un changement.",
    "phone": "Vue fusionnée unique, changements dépliables, navigation par boutons en bas.",
    "reduced": "Défilement vers le changement sans glissement doux.",
    "keyboard": "N et P passent au changement suivant et précédent ; chaque changement est annoncé (« ajouté : … »).",
    "note": "Comportement attendu : diff par mots pour le texte, par lignes pour les paramètres ; signes + et − en plus des couleurs ; contenu inséré en textContent.",
    "issue": 50,
    "code": {
      "css": "diff.css",
      "js": "diff.js",
      "note": "Insère tout le texte en textContent avec signes + et − ; les touches N et P sautent d'un changement à l'autre avec annonce aria-live."
    },
    "controls": [
      {"id": "couleurs", "label": "Couleurs", "type": "segmented", "default": "usage", "options": [{"value": "usage", "label": "Vert et rouge"}, {"value": "daltonien", "label": "Bleu et orange", "css": ".vd-card{--vd-add:#2f6fde !important;--vd-del:#c2570c !important}"}]},
      {"id": "texte", "label": "Taille du texte", "type": "range", "min": 13, "max": 20, "step": 1, "default": 14, "unit": "px", "css": ".vd-cell{font-size:$px !important}"},
      {"id": "ecart", "label": "Espace entre les lignes", "type": "range", "min": 0, "max": 20, "step": 2, "default": 6, "unit": "px", "css": ".vd-rows{gap:$px !important}"}
    ]
  },
  {
    "slug": "data-freshness",
    "family": "Informer d'un état",
    "status": "ready",
    "name": "Badge de fraîcheur des données",
    "terms": [
      "data freshness indicator",
      "last updated badge",
      "stale data warning"
    ],
    "question": "Est-ce que je peux me fier à ce chiffre en ce moment ?",
    "twist": "Un tableau de bord ne ment plus en silence : le badge dit l'âge des données et change d'état quand elles deviennent périmées.",
    "what": "Un petit libellé « Mis à jour il y a 3 min » à côté d'un titre de tableau de bord ou de graphique, qui passe en état « à vérifier » au-delà d'un seuil et propose « Actualiser ».",
    "use": "Tableaux de bord, données synchronisées, applications hors ligne.",
    "avoid": "Horodatage brut ; badge qui clignote.",
    "phone": "Même badge, action « Actualiser » dans le menu de l'écran si la place manque.",
    "reduced": "Aucun clignotement ; changement d'état sans animation.",
    "keyboard": "Texte lisible par le lecteur d'écran ; changement d'état annoncé une fois (aria-live poli) ; date exacte au survol et au focus.",
    "note": "Comportement attendu : Intl.RelativeTimeFormat en français ; trois états (frais, à vérifier, périmé) écrits en mots ; seuils réglables par graphique.",
    "issue": 51,
    "code": {
      "css": "freshness.css",
      "js": "freshness.js",
      "note": "Passez l'âge en minutes dans data-age-min sur [data-freshness] ; les états À jour / À vérifier / Périmé basculent automatiquement."
    },
    "controls": [
      {"id": "forme", "label": "Forme du badge", "type": "segmented", "default": "pastille", "options": [{"value": "pastille", "label": "Pastille"}, {"value": "carre", "label": "Carré", "css": ".fresh-badge{border-radius:4px !important}"}, {"value": "nu", "label": "Sans fond", "css": ".fresh-badge{background:none !important;border-color:transparent !important;padding-inline:0 !important}"}]},
      {"id": "texte", "label": "Taille du texte", "type": "range", "min": 12, "max": 20, "step": 1, "default": 14, "unit": "px", "css": ".fresh-badge{font-size:$px !important}"},
      {"id": "bouton", "label": "Bouton Actualiser", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".fresh-btn{display:none !important}"}
    ]
  },
  {
    "slug": "reading-map",
    "defile": true,
    "family": "Se repérer et naviguer",
    "status": "ready",
    "name": "Sommaire qui suit la lecture",
    "terms": [
      "scrollspy table of contents",
      "reading progress outline",
      "toc with section progress"
    ],
    "question": "Où suis-je dans ce long document, et que reste-t-il ?",
    "twist": "Chaque entrée du sommaire montre sa propre progression de lecture et son temps estimé, pas seulement la section active.",
    "what": "Un sommaire collant à côté d'un long texte. La section en cours est mise en avant, chaque entrée a une fine barre de progression et le temps de lecture restant.",
    "use": "Documentation, articles longs, rapports, CGU, fiches de la suite.",
    "avoid": "Plus de 12 entrées de premier niveau ; sommaire qui cache le texte sur petit écran.",
    "phone": "Bouton « Sommaire » en bas qui ouvre une feuille ; la progression générale reste visible dans la barre.",
    "reduced": "Pas de défilement doux vers la section.",
    "keyboard": "Sommaire en nav avec aria-current sur la section active ; liens d'ancre standards.",
    "note": "Comportement attendu : construit depuis les h2 et h3 de la page ; IntersectionObserver ; temps de lecture calculé sur 230 mots par minute.",
    "issue": 52,
    "code": {
      "css": "reading.css",
      "js": "reading.js",
      "note": "Le script lit les h2[id] dans [data-reader], estime la durée à 230 mots/min et met à jour aria-current=\"location\" ainsi que les barres de progression."
    },
    "parts": [{"fr": "Sommaire suivi", "en": "scrollspy table of contents", "sel": ".rm-aside"}, {"fr": "Section en cours", "en": "active section", "sel": ".rm-toc [aria-current]"}, {"fr": "Avancement", "en": "reading progress", "sel": ".rm-toc"}],
    "controls": [{"id": "cote", "label": "Place du sommaire", "type": "segmented", "default": "gauche", "options": [{"value": "gauche", "label": "À gauche"}, {"value": "droite", "label": "À droite", "css": ".rm-shell{grid-template-columns:minmax(0,1fr) 230px !important}.rm-aside{order:2 !important}"}]}, {"id": "texte", "label": "Taille du texte lu", "type": "range", "min": 14, "max": 22, "step": 1, "default": 15, "unit": "px", "css": ".rm-reader p{font-size:$px !important}"}, {"id": "barre", "label": "Épaisseur de l’avancement", "type": "range", "min": 2, "max": 12, "step": 1, "default": 3, "unit": "px", "css": ".rm-bar{height:$px !important}"}, {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}]
  },
  {
    "slug": "notch-dock",
    "carte": [1, 3, 400],
    "family": "Se repérer et naviguer",
    "status": "ready",
    "name": "Dock latéral en encoche",
    "terms": [
      "edge-docked side dock",
      "notch dock",
      "concave corner dock",
      "satellite dock"
    ],
    "question": "Comment garder une navigation latérale expressive et soudée au bord sans manger la largeur utile ?",
    "twist": "Une encoche soudée au bord par deux arrondis inversés en S, prolongée par une bulle détachée et un effet loupe au survol.",
    "what": "Une pilule verticale ancrée à même le bord gauche ou droit de la fenêtre, raccordée par deux épaules concaves sans coupure ni carte flottante. Les icônes grossissent en courbe en cloche au survol et un bouton satellite circulaire complète l'encoche en dessous.",
    "use": "Portfolio, outil créatif, application pleine largeur où chaque pixel compte et où les repères restent toujours à portée de main.",
    "avoid": "Navigation profonde à plus de 6 rubriques, barre contenant des libellés permanents ou du texte long.",
    "phone": "L'encoche descend se souder au bord inférieur au centre avec ses deux épaules concaves latérales, les cibles passent à 44 px et la bulle détachée vient se placer à droite.",
    "reduced": "Effet loupe et transitions coupés net : seul le fond contrasté et l'indicateur de page active signalent l'élément focalisé ou sélectionné.",
    "keyboard": "Tabindex itinérant sur les boutons d'icônes (flèches haut/bas sur ordinateur, gauche/droite sur mobile, Origine et Fin) ; bulle détachée avec aria-pressed.",
    "note": "Comportement attendu : 5 icônes au plus, SVG d'arrondis inversés héritant de --nd-surface, effet loupe sur courbe en cloche pilotable en direct et bulle détachée optionnelle.",
    "code": {
      "css": "notch-dock.css",
      "js": "notch-dock.js",
      "note": "Réglez data-side (left|right), data-mag (facteur loupe), data-satellite (true|false) et data-surface (obsidian|surface|accent) sur [data-notch-dock], ainsi que --nd-shoulder et --nd-icon en CSS."
    },
    "parts": [{"fr": "Rail latéral", "en": "side rail", "sel": ".nd-wrap"}, {"fr": "Encoche", "en": "notch", "sel": ".nd-notch"}, {"fr": "Action détachée", "en": "satellite action", "sel": ".nd-satellite"}],
    "controls": [{"id": "side", "label": "Bord d'ancrage", "type": "segmented", "target": "[data-notch-dock]", "attr": "data-side", "default": "left", "options": [{"value": "left", "label": "Gauche"}, {"value": "right", "label": "Droite"}]}, {"id": "surface", "label": "Finition de l'encoche", "type": "segmented", "target": "[data-notch-dock]", "attr": "data-surface", "default": "obsidian", "options": [{"value": "obsidian", "label": "Obsidienne"}, {"value": "surface", "label": "Surface du site"}, {"value": "accent", "label": "Couleur accent"}]}, {"id": "mag", "label": "Effet loupe", "type": "segmented", "target": "[data-notch-dock]", "attr": "data-mag", "default": "1.32", "options": [{"value": "1.0", "label": "Aucun"}, {"value": "1.22", "label": "Subtil"}, {"value": "1.32", "label": "Standard"}, {"value": "1.48", "label": "Appuyé"}]}, {"id": "shoulder", "label": "Arrondis inversés", "type": "range", "target": ":root", "cssVar": "--nd-shoulder", "unit": "px", "default": 18, "min": 8, "max": 30, "step": 2}, {"id": "iconSize", "label": "Taille des icônes", "type": "range", "target": ":root", "cssVar": "--nd-icon", "unit": "px", "default": 42, "min": 36, "max": 52, "step": 2}, {"id": "satellite", "label": "Bulle détachée", "type": "toggle", "target": "[data-notch-dock]", "attr": "data-satellite", "default": "true", "onValue": "true", "offValue": "false", "onLabel": "Affichée", "offLabel": "Masquée"}, {"id": "accent", "label": "Couleur accent de l'encoche", "type": "accent", "default": "default"}]
  },
  {
    "slug": "corner-cutout-card",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Carte à encoche d'angle",
    "terms": [
      "inverted corner cutout card",
      "concave corner badge card",
      "notched corner card",
      "cutout close button card"
    ],
    "question": "Comment loger une validation ou une croix de fermeture dans le coin d'une carte sans casser sa silhouette ?",
    "twist": "Une découpe concave concentrique embrasse le bouton circulaire grâce à deux raccordements en S tangents au bord.",
    "what": "Une carte à bord continu ou plein fond dont un angle supérieur s'incurve vers l'intérieur autour d'un bouton rond (coche de sélection ou croix de fermeture ×). Le tracé SVG s'ajuste automatiquement à la taille de la carte et à l'écartement souhaité.",
    "use": "Option additionnelle sélectionnable (garantie, tarif), panneau refermable par croix intégrée à l'angle, carte produit mise en avant.",
    "avoid": "Cartes denses à plus de 3 lignes d'informations, plusieurs boutons dans le même angle.",
    "phone": "Le bouton d'angle passe à 44 × 44 px pour rester confortable au doigt sans rogner le prix ni le titre.",
    "reduced": "Aucune transition d'échelle ni de remplissage : l'état sélectionné ou fermé change immédiatement.",
    "keyboard": "Le bouton d'angle reste un vrai <button> focalisable au clavier (aria-pressed en mode coche, fermeture nette en mode croix).",
    "note": "Comportement attendu : raccordement C1 tangent aux deux bords de l'angle, bouton rond concentrique à l'encoche (--cc-gap) et support coche ou croix (data-action).",
    "code": {
      "css": "corner-cutout.css",
      "js": "corner-cutout.js",
      "note": "Réglez data-action (check|close), data-corner (top-left|top-right) et data-outline (true|false) sur .cc-card[data-corner-cutout], et ajustez --cc-gap ou --cc-shoulder en CSS."
    },
    "controls": [
      {"id": "action", "label": "Bouton d'angle", "type": "segmented", "target": "[data-corner-cutout]", "attr": "data-action", "default": "check", "options": [{"value": "check", "label": "Coche (✓)"}, {"value": "close", "label": "Croix fermer (×)"}]},
      {"id": "corner", "label": "Angle de l'encoche", "type": "segmented", "target": "[data-corner-cutout]", "attr": "data-corner", "default": "top-left", "options": [{"value": "top-left", "label": "Haut gauche"}, {"value": "top-right", "label": "Haut droite"}]},
      {"id": "gap", "label": "Jeu autour du bouton", "type": "range", "target": ":root", "cssVar": "--cc-gap", "unit": "px", "default": 7, "min": 4, "max": 16, "step": 1},
      {"id": "shoulder", "label": "Arrondi d'épaule (S)", "type": "range", "target": ":root", "cssVar": "--cc-shoulder", "unit": "px", "default": 14, "min": 6, "max": 24, "step": 2},
      {"id": "outline", "label": "Liseré extérieur", "type": "toggle", "target": "[data-corner-cutout]", "attr": "data-outline", "default": "true", "onValue": "true", "offValue": "false", "onLabel": "Affiché", "offLabel": "Masqué"},
      {"id": "accent", "label": "Couleur de sélection", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "gooey-menu", "carte": [1, 3, 400],
    "family": "Donner du caractère",
    "status": "ready",
    "name": "Menu goutte (Liquid Design / Metaballs)",
    "terms": [
      "gooey menu",
      "metaballs menu",
      "liquid design effect",
      "svg gooey filter"
    ],
    "question": "Comment donner à une action phare une sensation liquide organique (tension de surface) sans dégrader la lisibilité ?",
    "twist": "Deux calques synchronisés : des gouttes floutées puis recoupées net à l'alpha pour souder le pont liquide, et de vrais boutons nets au-dessus.",
    "what": "Un bouton rond central libère 3 bulles satellites qui s'étirent et se détachent avec un effet goutte (metaballs / gooey effect) puis refusionnent en revenant au centre.",
    "use": "Menu d'actions flottant ponctuel ou moment signature fort — à limiter strictement à 1 ou 2 points focaux par site (menu ou grand mot).",
    "avoid": "Plusieurs menus gouttes sur le même écran, formulaires, tableaux de données, texte ou icônes floutés directement dans le filtre.",
    "phone": "Bouton central 58 px, bulles satellites 46 px écartées sans sortir du cadre, fermeture au toucher extérieur.",
    "reduced": "Le filtre gooey est désactivé et les bulles apparaissent sur place sans mouvement élastique.",
    "keyboard": "Bouton avec aria-expanded, navigation par Tab entre les actions ouvertes, Échap referme et rend le focus.",
    "note": "Comportement attendu : calque décoratif SVG filter: url(#gm-goo) séparé des icônes nettes, 3 directions d'ouverture (éventail, vertical, horizontal) et tension de surface réglable.",
    "code": {
      "css": "gooey.css",
      "js": "gooey.js",
      "note": "Réglez data-dir (fan|up|right), data-fusion (low|medium|high) et --gm-spread sur [data-gooey-menu]. Écoutez l'événement 'gooey:select'."
    },
    "controls": [
      {
        "id": "dir",
        "label": "Direction d'ouverture",
        "type": "segmented",
        "target": "[data-gooey-menu]",
        "attr": "data-dir",
        "default": "fan",
        "options": [
          { "value": "fan", "label": "Éventail" },
          { "value": "up", "label": "Vertical" },
          { "value": "right", "label": "Horizontal" }
        ]
      },
      {
        "id": "fusion",
        "label": "Tension de surface",
        "type": "segmented",
        "target": "[data-gooey-menu]",
        "attr": "data-fusion",
        "default": "medium",
        "options": [
          { "value": "low", "label": "Subtile" },
          { "value": "medium", "label": "Équilibrée" },
          { "value": "high", "label": "Visqueuse" }
        ]
      },
      {
        "id": "spread",
        "label": "Écartement des gouttes",
        "type": "range",
        "target": ":root",
        "cssVar": "--gm-spread",
        "unit": "px",
        "default": 74,
        "min": 54,
        "max": 88,
        "step": 2
      },
      {
        "id": "accent",
        "label": "Couleur du bouton central",
        "type": "accent",
        "default": "default"
      }
    ]
  },
  {
    "slug": "histogram",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Histogramme",
    "terms": [
      "histogram",
      "distribution chart",
      "frequency chart"
    ],
    "what": "Une mesure découpée en tranches égales : la hauteur de chaque barre dit combien de cas tombent dans la tranche. Le nombre est écrit au-dessus de chaque barre et la médiane est tracée.",
    "use": "Voir la forme d'une distribution : délais, notes, montants, durées, âges.",
    "avoid": "Comparer des catégories (préférez les barres), moins de 30 valeurs, tranches inégales.",
    "phone": "Les dix tranches restent visibles ; l'étiquette de l'axe passe sous le graphique et le tableau de données prend le relais.",
    "reduced": "Aucune animation.",
    "keyboard": "Le graphique est une image décrite (role=img) ; le tableau de données se déplie au clavier (Entrée ou Espace) et donne toutes les tranches.",
    "code": {
      "css": "hist.css",
      "note": "Sans JS : une <rect> par tranche (hauteur proportionnelle au nombre), la classe is-focus sur la tranche mise en avant, la médiane en <line class=\"median\">. Gardez la base à zéro et des tranches de même largeur. Remplissez le tableau avec les mêmes valeurs."
    },
    "controls": [
      {"id": "ecart", "label": "Espace entre les barres", "type": "range", "min": 0, "max": 10, "step": 1, "default": 0, "unit": "px", "css": ".hist rect:not(.is-focus){stroke:var(--ui-bg,#fff) !important;stroke-width:$px !important}"},
      {"id": "mediane", "label": "Médiane", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichée", "offLabel": "Masquée", "css": ".hist .median,.hist svg .t-strong{display:none !important}"},
      {"id": "axe", "label": "Ligne de base", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".hist .axis{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "scatter-plot",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Nuage de points",
    "terms": [
      "scatter plot",
      "scatterplot",
      "XY plot"
    ],
    "what": "Chaque cas est un point placé selon deux mesures. La droite de tendance résume la relation et un point mis en avant porte son étiquette.",
    "use": "Voir si deux mesures évoluent ensemble : prix et surface, temps et coût, effort et résultat.",
    "avoid": "Moins de 8 points (écrivez-les), mesures non numériques, plusieurs centaines de points sans transparence.",
    "phone": "Les points passent à 6 px de rayon et seuls les axes et le point clé gardent leurs étiquettes ; le tableau donne le reste.",
    "reduced": "Aucune animation.",
    "keyboard": "Image décrite (role=img) avec la corrélation dans le résumé ; tous les points sont dans le tableau de données, déplié au clavier.",
    "code": {
      "css": "scat.css",
      "note": "Sans JS : un <circle> par point (cx, cy calculés sur l'échelle), la droite en <line class=\"trend\">, is-focus sur le point à nommer. Écrivez la corrélation dans le résumé : « le loyer croît d'environ 8 € par m² ». Corrélation n'est pas causalité."
    },
    "controls": [
      {"id": "point", "label": "Taille des points", "type": "range", "min": 2, "max": 12, "step": 0.5, "default": 5, "unit": "px", "css": ".scat circle{r:$px !important}"},
      {"id": "opacite", "label": "Force des points", "type": "range", "min": 20, "max": 100, "step": 5, "default": 100, "unit": "%", "css": ".scat circle:not(.is-focus){opacity:calc($ / 100) !important}"},
      {"id": "tendance", "label": "Droite de tendance", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichée", "offLabel": "Masquée", "css": ".scat .trend{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "donut-chart",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Anneau de répartition",
    "terms": [
      "donut chart",
      "ring chart",
      "part-to-whole chart"
    ],
    "what": "Un anneau divisé en 2 à 5 parts, avec le total au centre et chaque part nommée avec son pourcentage et son montant à côté.",
    "use": "Montrer la part de chaque poste dans un tout : budget, temps, ventes par canal.",
    "avoid": "Plus de 5 parts, parts très proches à comparer (préférez les barres), évolution dans le temps.",
    "phone": "La légende passe sous l'anneau, une part par ligne, avec son nom, son pourcentage et son montant.",
    "reduced": "Aucune animation.",
    "keyboard": "Image décrite (role=img) : les parts sont lues dans le résumé et dans la légende écrite, jamais par la seule couleur ; tableau de données dépliable au clavier.",
    "code": {
      "css": "ring.css",
      "note": "Sans JS : un <circle> par part avec stroke-dasharray = part × circonférence, décalé de la somme des parts précédentes. Triez de la plus grande à la plus petite, totalisez 100 %. Chaque part a son nom et sa valeur en texte."
    },
    "controls": [
      {"id": "trait", "label": "Épaisseur de l’anneau", "type": "range", "min": 8, "max": 46, "step": 2, "default": 28, "unit": "px", "css": ".ring circle{stroke-width:$px !important}"},
      {"id": "centre", "label": "Total au centre", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".ring svg .t-strong,.ring svg .t-muted{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "stacked-area-chart",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Aire empilée",
    "terms": [
      "stacked area chart",
      "area chart",
      "cumulative area"
    ],
    "what": "Plusieurs séries empilées dans le temps : la hauteur totale dit le volume global, l'épaisseur de chaque bande dit sa part. Chaque bande est nommée à sa droite avec sa dernière valeur.",
    "use": "Voir à la fois le total et la composition dans le temps : ventes par canal, trafic par source.",
    "avoid": "Plus de 4 séries, séries à comparer finement entre elles (préférez les petits multiples), valeurs négatives.",
    "phone": "Le graphique garde sa largeur, les noms de séries se placent sous l'axe et le tableau donne toutes les valeurs.",
    "reduced": "Aucune animation.",
    "keyboard": "Image décrite (role=img) avec le total et la tendance dans le résumé ; tableau de données dépliable au clavier.",
    "code": {
      "css": "area.css",
      "note": "Sans JS : un <polygon> par série (bord haut puis bord bas inversé), base à zéro, séries triées de la plus stable (en bas) à la plus variable. Nommez chaque bande directement, sans légende séparée."
    },
    "controls": [
      {"id": "trait", "label": "Trait entre les canaux", "type": "range", "min": 0, "max": 6, "step": 0.5, "default": 1.5, "unit": "px", "css": ".area .aires polygon{stroke-width:$px !important}"},
      {"id": "opacite", "label": "Force des couleurs", "type": "range", "min": 40, "max": 100, "step": 5, "default": 100, "unit": "%", "css": ".area .aires{opacity:calc($ / 100) !important}"},
      {"id": "axes", "label": "Lignes de repère", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichées", "offLabel": "Masquées", "css": ".area .axis{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "gauge",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Jauge",
    "terms": [
      "gauge chart",
      "radial gauge",
      "speedometer"
    ],
    "what": "Un demi-cercle qui se remplit jusqu'à la valeur, avec la valeur écrite au centre et un repère pour la cible.",
    "use": "Une seule valeur face à une cible : avancement d'un objectif, taux de remplissage, niveau de batterie.",
    "avoid": "Plusieurs valeurs à comparer (barres ou barre-objectif), évolution dans le temps.",
    "phone": "La jauge occupe la largeur ; la valeur et la cible restent écrites, en gros caractères.",
    "reduced": "Aucune animation.",
    "keyboard": "Image décrite (role=img) : valeur, cible et écart sont dans le résumé et dans le tableau dépliable au clavier.",
    "code": {
      "css": "gauge.css",
      "note": "Sans JS : deux arcs avec pathLength=\"100\", le trait plein a stroke-dasharray=\"<valeur> 100\". La cible est un trait au même angle. Écrivez toujours la valeur au centre et la cible en texte."
    },
    "controls": [
      {"id": "trait", "label": "Épaisseur", "type": "range", "min": 6, "max": 34, "step": 2, "default": 18, "unit": "px", "css": ".gauge .trk,.gauge .val{stroke-width:$px !important}"},
      {"id": "bouts", "label": "Extrémités", "type": "segmented", "default": "droit", "options": [{"value": "droit", "label": "Droites"}, {"value": "rond", "label": "Rondes", "css": ".gauge .trk,.gauge .val{stroke-linecap:round !important}"}]},
      {"id": "objectif", "label": "Repère d’objectif", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".gauge .tgt{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "box-plot",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Boîte à moustaches",
    "terms": [
      "box plot",
      "box-and-whisker plot",
      "distribution comparison"
    ],
    "what": "Pour chaque groupe, une boîte (du premier au troisième quartile), un trait pour la médiane et des moustaches jusqu'aux extrêmes. La médiane est écrite à droite.",
    "use": "Comparer la dispersion de plusieurs groupes : durées, prix, notes par ville ou par équipe.",
    "avoid": "Public non initié sans explication, moins de 20 valeurs par groupe (montrez les points), un seul groupe (préférez l'histogramme).",
    "phone": "Les groupes restent en lignes ; les étiquettes de médiane passent sous la boîte et le tableau donne les cinq valeurs.",
    "reduced": "Aucune animation.",
    "keyboard": "Image décrite (role=img) ; le tableau donne min, quartiles, médiane et max de chaque groupe, déplié au clavier.",
    "code": {
      "css": "box.css",
      "note": "Sans JS : une <rect class=\"bx\"> du Q1 au Q3, un trait de médiane, des moustaches min–max. Expliquez la lecture une fois (« la boîte contient la moitié des trajets ») et écrivez les médianes."
    },
    "controls": [
      {"id": "rayon", "label": "Arrondi des boîtes", "type": "range", "min": 0, "max": 14, "step": 1, "default": 3, "unit": "px", "css": ".box .bx{rx:$px !important}"},
      {"id": "mediane", "label": "Épaisseur de la médiane", "type": "range", "min": 1, "max": 8, "step": 1, "default": 3, "unit": "px", "css": ".box .md{stroke-width:$px !important}"},
      {"id": "axes", "label": "Lignes de repère", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".box .axis{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "tile-grid-map",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Carte en tuiles par région",
    "terms": [
      "tile grid map",
      "choropleth",
      "cartogram"
    ],
    "what": "Chaque région est une tuile de même taille placée comme sur la carte. La teinte dit la classe, le taux est écrit dans la tuile : aucune région n'est écrasée par sa surface.",
    "use": "Comparer une valeur entre régions ou départements : taux, scores, délais, sans que l'Île-de-France disparaisse.",
    "avoid": "Besoin de la géographie exacte (frontières, distances), plus de 40 zones, données sans découpage administratif.",
    "phone": "Les tuiles gardent leur taille ; la légende des classes passe sous la carte et le tableau liste toutes les régions.",
    "reduced": "Aucune animation.",
    "keyboard": "Image décrite (role=img) : valeurs écrites dans chaque tuile, classes décrites dans la légende en texte, tableau dépliable au clavier.",
    "code": {
      "css": "map.css",
      "note": "Sans JS : une <g class=\"tile k1..k4\"> par région (positions en grille), 4 classes au plus, valeur écrite. Ce n'est pas une carte aux frontières réelles : dites-le dans la note."
    },
    "controls": [
      {"id": "rayon", "label": "Arrondi des régions", "type": "range", "min": 0, "max": 34, "step": 2, "default": 6, "unit": "px", "css": ".map .tile rect{rx:$px !important}"},
      {"id": "valeurs", "label": "Taux dans les cases", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichés", "offLabel": "Masqués", "css": ".map .tile text:not(.t-strong){display:none !important}"},
      {"id": "legende", "label": "Légende", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".map-leg{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "gantt-chart",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Diagramme de Gantt",
    "terms": [
      "gantt chart",
      "project schedule",
      "task dependencies"
    ],
    "what": "Une ligne par tâche, une barre par durée sur l'échelle des semaines, des flèches pour les dépendances et un repère « aujourd'hui ». Le nom et la durée sont écrits.",
    "use": "Planifier un projet de 4 à 15 tâches avec des dépendances : lancement, chantier, refonte de site.",
    "avoid": "Plus de 20 tâches (découpez par lot), jalons seuls (préférez la frise de projet), plannings sans dépendances.",
    "phone": "Le diagramme défile horizontalement dans son cadre ; le tableau des tâches, début, durée et dépendance prend le relais.",
    "reduced": "Aucune animation.",
    "keyboard": "Image décrite (role=img) ; le tableau liste chaque tâche avec son début, sa durée et son prédécesseur, dépliable au clavier.",
    "code": {
      "css": "gantt.css",
      "note": "Sans JS : une <rect class=\"tk\"> par tâche (x = début × largeur de semaine, largeur = durée), un <path class=\"dep\"> par dépendance, une ligne « aujourd'hui ». Écrivez les dépendances aussi dans le tableau."
    },
    "controls": [
      {"id": "rayon", "label": "Arrondi des tâches", "type": "range", "min": 0, "max": 14, "step": 1, "default": 4, "unit": "px", "css": ".gantt .tk{rx:$px !important}"},
      {"id": "liens", "label": "Dépendances", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichées", "offLabel": "Masquées", "css": ".gantt .dep{display:none !important}"},
      {"id": "durees", "label": "Durées dans les barres", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichées", "offLabel": "Masquées", "css": ".gantt .in{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "network-graph",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Graphe de relations",
    "terms": [
      "network graph",
      "node-link diagram",
      "relationship map"
    ],
    "what": "Des nœuds nommés reliés par des liens : la taille du nœud dit son importance, la position centrale dit le pivot. Chaque lien est aussi listé dans un tableau.",
    "use": "Montrer qui est relié à qui : écosystème de partenaires, dépendances entre services, organisation.",
    "avoid": "Plus de 25 nœuds (illisible), relations hiérarchiques simples (préférez un arbre), données sans liens.",
    "phone": "Le graphe se réduit proportionnellement ; les noms restent à côté des nœuds et le tableau des relations donne chaque lien.",
    "reduced": "Aucune animation.",
    "keyboard": "Image décrite (role=img) ; la liste des relations (de, vers, nature) est dans le tableau dépliable au clavier.",
    "code": {
      "css": "net.css",
      "note": "Sans JS : un <circle> par nœud (position fixée à la main ou par un calcul hors ligne), une <line> par lien. Placez les nœuds pour limiter les croisements, écrivez chaque nom et listez tous les liens dans le tableau."
    },
    "controls": [
      {"id": "noeuds", "label": "Taille des nœuds", "type": "range", "min": 60, "max": 170, "step": 5, "default": 100, "unit": "%", "css": ".net .nd{transform-box:fill-box !important;transform-origin:center !important;transform:scale(calc($ / 100)) !important}"},
      {"id": "liens", "label": "Épaisseur des liens", "type": "range", "min": 1, "max": 8, "step": 0.5, "default": 2, "unit": "px", "css": ".net .ed{stroke-width:$px !important}"},
      {"id": "trait", "label": "Dessin des liens", "type": "segmented", "default": "plein", "options": [{"value": "plein", "label": "Pleins"}, {"value": "tirets", "label": "Tirets", "css": ".net .ed{stroke-dasharray:6 5 !important}"}]},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "ink-proof",
    "family": "Donner du caractère",
    "status": "ready",
    "name": "Épreuve deux encres",
    "terms": [
      "overprint preview",
      "sérigraphie",
      "superposition",
      "impression",
      "affiche",
      "risographie"
    ],
    "question": "Que produit la superposition de deux encres ?",
    "twist": "Les deux calques du tirage se séparent à la demande. Leur rencontre produit un troisième ton.",
    "what": "Retirer ou rétablir chaque passe sur une même affiche, du papier nu au tirage complet.",
    "use": "Expliquer une technique d’impression ou explorer les couches d’une illustration.",
    "avoid": "Bon à tirer colorimétrique ou page sans visuel à décomposer.",
    "phone": "Le tirage précède les commandes, chacune sur une ligne.",
    "reduced": "Les couches changent instantanément.",
    "keyboard": "Tab puis Espace ou Entrée. Les boutons exposent leur état et une phrase décrit le résultat.",
    "code": {
      "css": "ink-proof.css",
      "js": "ink-proof.js",
      "note": "Remplacer les tracés SVG en conservant les couples data-ink et data-pass. Le papier reste clair dans les deux thèmes."
    },
    "controls": [
      {"id": "calage", "label": "Décalage du rouge", "type": "range", "min": -14, "max": 14, "step": 1, "default": 0, "unit": "px", "css": ".proof [data-pass=\"red\"]{transform:translate($px,calc($px * .6)) !important}"},
      {"id": "melange", "label": "Superposition", "type": "segmented", "default": "encre", "options": [{"value": "encre", "label": "Encres mêlées"}, {"value": "opaque", "label": "Opaque", "css": ".proof [data-pass]{mix-blend-mode:normal !important}"}]},
      {"id": "papier", "label": "Papier", "type": "segmented", "default": "creme", "options": [{"value": "creme", "label": "D’origine"}, {"value": "gris", "label": "Recyclé", "css": ".proof-print{background:#d9d3c3 !important}"}, {"value": "jaune", "label": "Jaune", "css": ".proof-print{background:#ffe27a !important}"}]}
    ]
  },
  {
    "slug": "batch-scale",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Pesée par fournée",
    "terms": [
      "recipe scaler",
      "recette",
      "pain",
      "portions",
      "ingrédients",
      "quantités",
      "boulangerie"
    ],
    "question": "Que faut-il peser pour toute la fournée ?",
    "twist": "La liste de pesée et la masse totale changent ensemble, sans perdre les unités.",
    "what": "Ajouter ou retirer un pain entre 1 et 24. Les quatre pesées sont calculées depuis la recette unitaire.",
    "use": "Adapter des quantités proportionnelles, portions ou fournitures par lot.",
    "avoid": "Températures, temps de cuisson et quantités non linéaires.",
    "phone": "Deux commandes entourent le nombre de pains. Les masses restent alignées à droite.",
    "reduced": "Le retour de pression est supprimé.",
    "keyboard": "Tab puis Entrée ou Espace. Les bornes sont annoncées et le bilan est lu après chaque modification.",
    "code": {
      "css": "batch-scale.css",
      "js": "batch-scale.js",
      "note": "Renseigner data-grams par pain et data-count pour la fournée initiale. Les valeurs sont fictives."
    },
    "controls": [
      {"id": "bouton", "label": "Taille des boutons − et +", "type": "range", "min": 44, "max": 72, "step": 4, "default": 48, "unit": "px", "css": ".batch button{width:$px !important;height:$px !important}"},
      {"id": "poids", "label": "Taille des poids", "type": "range", "min": 14, "max": 26, "step": 1, "default": 18, "unit": "px", "css": ".batch dd{font-size:$px !important}"},
      {"id": "conduite", "label": "Points de conduite", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".batch dl div::before{display:none !important}"}
    ]
  },
  {
    "slug": "seat-map",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Plan de salle",
    "terms": [
      "seat picker",
      "cinéma",
      "places",
      "fauteuils",
      "billet",
      "réservation",
      "sièges"
    ],
    "question": "Quelles places voisines restent libres ?",
    "twist": "Le vide dessine l’allée et les numéros retenus suivent le prix du billet.",
    "what": "Choisir ou retirer une place parmi trois rangées de cinq. Les places occupées sont barrées et le total est recalculé.",
    "use": "Petite salle numérotée ou choix de postes proches.",
    "avoid": "Très grandes salles sans recherche par rangée ou confirmation de réservation sans serveur.",
    "phone": "Les cinq sièges de chaque rangée restent dans le même ordre de part et d’autre de l’allée.",
    "reduced": "Aucun déplacement à la pression.",
    "keyboard": "Tab passe les places occupées. Entrée ou Espace change la sélection. Le récapitulatif annonce numéros et total.",
    "code": {
      "css": "seat-map.css",
      "js": "seat-map.js",
      "note": "Renseigner data-rows et data-taken, séparés par des espaces. Tarif fictif unique de 8 €. Aucune place bloquée."
    },
    "controls": [
      {"id": "siege", "label": "Hauteur des sièges", "type": "range", "min": 44, "max": 68, "step": 2, "default": 46, "unit": "px", "css": ".seats-map button{height:$px !important}"},
      {"id": "dossier", "label": "Arrondi du dossier", "type": "range", "min": 0, "max": 28, "step": 2, "default": 14, "unit": "px", "css": ".seats-map button{border-radius:$px $px 4px 4px !important}"},
      {"id": "ecran", "label": "Repère de l’écran", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".seats-screen{display:none !important}"}
    ]
  },
  {
    "slug": "transfer-margin",
    "family": "Comprendre une donnée",
    "status": "ready",
    "name": "Marge de correspondance",
    "terms": [
      "transfer buffer",
      "train",
      "horaire",
      "retard",
      "correspondance",
      "trajet",
      "marge"
    ],
    "question": "Avec ce retard, reste-t-il du temps pour changer de quai ?",
    "twist": "Le temps de marche occupe six minutes réelles sur le même axe que les deux trains.",
    "what": "Simuler un retard de 0 à 20 minutes. Comparer l’arrivée à pied au départ fixe de 18 h 16. Distinguer marge positive, nulle et départ manqué.",
    "use": "Expliquer un délai incompressible et un seuil de bascule.",
    "avoid": "Prédiction en direct ou promesse de correspondance garantie.",
    "phone": "Les trois horaires restent lisibles au-dessus du curseur tactile.",
    "reduced": "Les repères suivent la valeur sans animation.",
    "keyboard": "Flèches par minute, Début et Fin aux bornes. Le bilan est annoncé à chaque changement.",
    "code": {
      "css": "transfer-margin.css",
      "js": "transfer-margin.js",
      "note": "Exemple local de 18 h 00 à 18 h 26. Conserver un axe commun pour les trois repères et adapter les horaires ensemble."
    },
    "controls": [
      {"id": "rail", "label": "Épaisseur des voies", "type": "range", "target": ":root", "cssVar": "--rail", "unit": "px", "default": 5, "min": 2, "max": 10, "step": 1},
      {"id": "train", "label": "Taille des repères", "type": "range", "min": 10, "max": 30, "step": 2, "default": 14, "unit": "px", "css": ".transfer-track span::after{width:$px !important;height:$px !important}"},
      {"id": "heure", "label": "Taille des heures", "type": "range", "min": 14, "max": 34, "step": 1, "default": 18, "unit": "px", "css": ".transfer-track time{font-size:$px !important}"}
    ]
  },
  {
    "slug": "combobox-autocomplete",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Saisie avec suggestions",
    "terms": [
      "combobox autocomplete",
      "autosuggest",
      "typeahead",
      "liste de suggestions",
      "recherche d’arrêt"
    ],
    "question": "Quel est le nom exact de l’arrêt, et quelles lignes y passent ?",
    "twist": "Chaque suggestion montre les lignes qui desservent l’arrêt, et les accents ne sont pas exigés.",
    "what": "Trois départs récents en raccourci. La liste s’ouvre à la frappe, filtre sans tenir compte des accents ni des traits d’union et souligne le passage trouvé. Le choix annonce le prochain passage.",
    "use": "Choisir dans une liste longue et connue dont on se rappelle un morceau du nom.",
    "avoid": "Moins de dix options, mieux servies par une liste native ou des boutons radio ; recherche libre sans liste fermée.",
    "phone": "Lignes de 52 px et liste qui défile sur elle-même. La suggestion passe à la ligne si le nom est long.",
    "reduced": "La surbrillance change sans transition.",
    "keyboard": "Flèches haut et bas parcourent les suggestions, Alt + Flèche bas ouvre la liste, Entrée choisit, Échap ferme puis efface. Le nombre de résultats est annoncé. Le focus reste dans le champ.",
    "code": {
      "css": "combobox.css",
      "js": "combobox.js",
      "note": "Remplacer le JSON de la balise .cbx-data (nom, lignes, minutes) ou le brancher sur votre service. data-recent liste les raccourcis. Écouter l’événement combobox:choose pour récupérer la valeur."
    },
    "controls": [
      {"id": "champ", "label": "Hauteur du champ", "type": "range", "min": 44, "max": 72, "step": 2, "default": 56, "unit": "px", "css": ".cbx input{height:$px !important}"},
      {"id": "ligne", "label": "Hauteur des réponses", "type": "range", "min": 44, "max": 72, "step": 2, "default": 50, "unit": "px", "css": ".cbx-recent button,.cbx [role=\"option\"]{min-height:$px !important}"},
      {"id": "lignes", "label": "Numéros de ligne", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichés", "offLabel": "Masqués", "css": ".cbx-lines{display:none !important}"}
    ]
  },
  {
    "slug": "code-verification",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Code à 6 chiffres",
    "terms": [
      "one-time code input",
      "OTP input",
      "verification code",
      "code SMS",
      "saisie de code"
    ],
    "question": "Mon code est-il bon, et quel casier s’ouvre ?",
    "twist": "Le message entier peut être collé, et le casier à ouvrir est désigné sur le mur avant et après la saisie.",
    "what": "Un seul champ natif est posé sur six cases groupées par trois. Le collage garde les six chiffres utiles. La porte du casier s’entrouvre quand le code est accepté.",
    "use": "Retrait de colis, confirmation d’adresse ou connexion avec un code reçu.",
    "avoid": "Mot de passe, référence longue ou code contenant des lettres sans adapter le champ.",
    "phone": "Clavier numérique et remplissage proposé depuis le SMS (autocomplete one-time-code). Le mur passe au-dessus du champ.",
    "reduced": "La porte s’ouvre sans mouvement de rotation.",
    "keyboard": "Saisie, collage et effacement natifs dans un seul champ. Entrée envoie. Les erreurs sont écrites, annoncées et le focus reste dans le champ.",
    "code": {
      "css": "code.css",
      "js": "code.js",
      "note": "data-code ne sert qu’à la démonstration : vérifiez le code côté serveur et limitez les essais. data-locker choisit la porte. Événement otp:success."
    },
    "controls": [
      {"id": "cases", "label": "Dessin des cases", "type": "segmented", "default": "cadre", "options": [{"value": "cadre", "label": "Cadre"}, {"value": "trait", "label": "Trait du bas", "css": ".otp-slots i{border-width:0 0 3px !important;background:none !important}"}, {"value": "plein", "label": "Pleine", "css": ".otp-slots i{border-color:transparent !important;background:color-mix(in srgb,currentColor 12%,transparent) !important}"}]},
      {"id": "hauteur", "label": "Hauteur des cases", "type": "range", "min": 46, "max": 84, "step": 2, "default": 58, "unit": "px", "css": ".otp-slots i{height:$px !important}"},
      {"id": "mur", "label": "Mur de casiers", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".otp-wall{display:none !important}"}
    ]
  },
  {
    "slug": "file-dropzone",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Dépôt de fichiers",
    "terms": [
      "file dropzone",
      "drag and drop upload",
      "file upload",
      "téléversement",
      "justificatifs"
    ],
    "question": "Quels justificatifs sont prêts, et que faut-il remplacer ?",
    "twist": "Un fichier refusé reste dans la liste avec sa raison et la correction à faire.",
    "what": "Dépôt par glisser ou par le sélecteur natif, contrôle du format et du poids, progression simulée par fichier, retrait, total des pièces prêtes.",
    "use": "Note de frais, dossier d’inscription ou pièces d’une demande.",
    "avoid": "Une seule photo de profil, ou un envoi sans possibilité de reprise sur de très gros fichiers.",
    "phone": "Le bouton ouvre le sélecteur du téléphone (fichiers ou appareil photo selon le système). Le glisser n’est pas nécessaire.",
    "reduced": "La barre de progression avance par paliers sans transition.",
    "keyboard": "Tab atteint « Choisir des fichiers » puis chaque « Retirer ». Après un retrait le focus passe au fichier voisin. Refus, fin d’envoi et total sont annoncés.",
    "code": {
      "css": "dropzone.css",
      "js": "dropzone.js",
      "note": "data-max-mb et data-types règlent les limites. L’envoi est simulé : remplacez la temporisation par votre requête et revérifiez format et poids côté serveur."
    },
    "controls": [
      {"id": "bord", "label": "Bord de la zone", "type": "segmented", "default": "pointille", "options": [{"value": "pointille", "label": "Tirets"}, {"value": "plein", "label": "Plein", "css": ".drop{border-style:solid !important}"}, {"value": "double", "label": "Double", "css": ".drop{border-style:double !important;border-width:5px !important}"}]},
      {"id": "air", "label": "Espace intérieur", "type": "range", "min": 12, "max": 56, "step": 1, "default": 26, "unit": "px", "css": ".drop{padding:$px !important}"},
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 32, "step": 2, "default": 0, "unit": "px", "css": ".drop{border-radius:$px !important}"}
    ]
  },
  {
    "slug": "dual-range",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Plage à deux curseurs",
    "terms": [
      "dual range slider",
      "range slider",
      "min max slider",
      "double curseur",
      "fourchette de prix"
    ],
    "question": "Combien de résultats restent dans ma fourchette, et qu’est-ce qu’elle écarte ?",
    "twist": "La répartition des annonces montre ce que la plage garde en plein et ce qu’elle écarte en hachures.",
    "what": "Deux curseurs natifs superposés et deux champs chiffrés restent synchronisés par pas de 50 €. Le titre donne le nombre de logements dans la fourchette.",
    "use": "Filtrer par prix, surface ou durée quand la répartition des résultats aide à choisir.",
    "avoid": "Valeur unique, ou bornes exactes à saisir sans intérêt pour la répartition.",
    "phone": "Poignées de 44 px, appui sur le rail pour déplacer la plus proche, champs numériques sous la piste.",
    "reduced": "Les barres changent d’état sans transition.",
    "keyboard": "Tab atteint le minimum puis le maximum. Flèches, Page, Début et Fin natifs. La valeur est lue en euros, le résultat annoncé. Les champs s’appliquent à la sortie ou à Entrée.",
    "code": {
      "css": "range.css",
      "js": "range.js",
      "note": "data-min, data-max, data-step et le tableau .rng-data (une valeur par annonce). La hauteur de la répartition se règle avec --rng-chart."
    },
    "controls": [
      {"id": "chart", "label": "Hauteur du graphique", "type": "range", "min": 40, "max": 180, "step": 4, "default": 96, "unit": "px", "css": ".rng-chart{height:$px !important}"},
      {"id": "barre", "label": "Arrondi des barres", "type": "range", "min": 0, "max": 12, "step": 1, "default": 0, "unit": "px", "css": ".rng-chart span{border-radius:$px $px 0 0 !important}"},
      {"id": "rail", "label": "Épaisseur du rail", "type": "range", "min": 2, "max": 16, "step": 1, "default": 5, "unit": "px", "css": ".rng-rail::before,.rng-fill{height:$px !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "quantity-stepper",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Quantité par unité de vente",
    "terms": [
      "quantity stepper",
      "number stepper",
      "spinbutton",
      "quantité",
      "panier"
    ],
    "question": "Combien puis-je commander, et pour quel total ?",
    "twist": "Le pas suit l’unité de vente : une saisie libre est arrondie à la boîte ou au demi-kilo, et la raison est écrite.",
    "what": "Boutons plus et moins, saisie au clavier, pas et stock propres à chaque produit, total recalculé. Distinct de la pesée par fournée, qui met à l’échelle une recette entière.",
    "use": "Petite commande avec lots, poids ou stock limité.",
    "avoid": "Grandes quantités saisies en série, ou choix parmi deux ou trois valeurs fixes.",
    "phone": "Boutons de 48 px, clavier numérique ou décimal. Le contrôle passe sous le nom si la place manque.",
    "reduced": "Aucun rétrécissement à la pression.",
    "keyboard": "Flèches haut et bas ajoutent ou retirent un pas, Début met à zéro, Fin au stock. Les boutons à la limite restent focalisables et annoncés indisponibles.",
    "code": {
      "css": "stepper.css",
      "js": "stepper.js",
      "note": "Chaque ligne porte data-step, data-max, data-price, data-value, data-unit et data-rule. Revérifiez stock et prix côté serveur."
    },
    "controls": [
      {"id": "bouton", "label": "Taille des boutons", "type": "range", "min": 44, "max": 68, "step": 2, "default": 48, "unit": "px", "css": ".qty-control button{width:$px !important;height:$px !important}"},
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 34, "step": 2, "default": 8, "unit": "px", "css": ".qty-control{border-radius:$px !important;overflow:hidden !important}"},
      {"id": "regle", "label": "Prix et conditionnement", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".qty-rule{display:none !important}"}
    ]
  },
  {
    "slug": "password-criteria",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Mot de passe avec critères",
    "terms": [
      "password strength criteria",
      "password requirements",
      "show password",
      "mot de passe",
      "création de compte"
    ],
    "question": "Mon mot de passe sera-t-il accepté ?",
    "twist": "La longueur se lit sur une règle graduée et aucun symbole n’est imposé.",
    "what": "Trois critères écrits avec leur état (longueur, mot trop courant, nom), règle de douze crans, bouton Afficher, alerte majuscules.",
    "use": "Création ou changement de mot de passe.",
    "avoid": "Écran de connexion, où les critères n’aident pas et renseignent un attaquant.",
    "phone": "Champ et bouton Afficher sur une ligne, correcteur et majuscule automatique coupés.",
    "reduced": "La règle se remplit sans transition.",
    "keyboard": "Tab : champ, Afficher (état pressé annoncé), Créer. Une annonce seulement quand un critère change d’état. À l’envoi, ce qui manque est écrit et le focus revient au champ.",
    "code": {
      "css": "password.css",
      "js": "password.js",
      "note": "data-min règle la longueur. La liste de mots courants est une démonstration : contrôlez côté serveur contre les mots de passe divulgués."
    },
    "controls": [
      {"id": "champ", "label": "Hauteur du champ", "type": "range", "min": 44, "max": 70, "step": 2, "default": 50, "unit": "px", "css": ".pwd-field input{height:$px !important}"},
      {"id": "regle", "label": "Hauteur de la règle", "type": "range", "min": 4, "max": 34, "step": 2, "default": 14, "unit": "px", "css": ".pwd-ruler{height:$px !important}"},
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 26, "step": 2, "default": 8, "unit": "px", "css": ".pwd-field,.pwd button{border-radius:$px !important}"},
      {"id": "conseil", "label": "Conseil", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".pwd-tip{display:none !important}"}
    ]
  },
  {
    "slug": "tag-input",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Liste d’adresses à étiquettes",
    "terms": [
      "tag input",
      "token field",
      "multi-value input",
      "chips input",
      "destinataires"
    ],
    "question": "Qui recevra le message, et quelle adresse faut-il corriger ?",
    "twist": "Une liste entière se colle d’un coup : doublons écartés, adresses incomplètes marquées et reprises dans le champ.",
    "what": "Entrée, virgule, point-virgule ou collage ajoutent les adresses en lignes retirables et modifiables. Les noms entre chevrons sont compris.",
    "use": "Inviter un petit groupe à partir d’une liste copiée d’un message ou d’un tableur.",
    "avoid": "Mots-clés issus d’une liste fermée (préférer des cases), ou des centaines d’adresses (préférer un import).",
    "phone": "Une adresse par ligne, lisible en entier, retrait de 48 px. La liste défile au-delà de six lignes.",
    "reduced": "La surbrillance change sans transition.",
    "keyboard": "Entrée ou virgule ajoute. Retour arrière dans le champ vide vise le retrait de la dernière adresse sans la supprimer. Après un retrait, le focus passe à la voisine. Ajouts et doublons annoncés.",
    "code": {
      "css": "tags.css",
      "js": "tags.js",
      "note": "Les li initiaux fixent les valeurs de départ. La vérification d’adresse est volontairement simple : confirmez côté serveur."
    },
    "controls": [
      {"id": "forme", "label": "Présentation", "type": "segmented", "default": "liste", "options": [{"value": "liste", "label": "En lignes"}, {"value": "pastilles", "label": "En pastilles", "css": ".tags ul{display:flex !important;flex-wrap:wrap !important;gap:6px !important;padding:8px !important}.tags li{border:1px solid currentColor !important;border-radius:22px !important}"}]},
      {"id": "champ", "label": "Hauteur du champ", "type": "range", "min": 44, "max": 68, "step": 2, "default": 48, "unit": "px", "css": ".tags input{height:$px !important}"},
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 28, "step": 2, "default": 8, "unit": "px", "css": ".tags-box{border-radius:$px !important}"}
    ]
  },
  {
    "slug": "inline-edit",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Modifier sur place",
    "terms": [
      "inline edit",
      "edit in place",
      "click to edit",
      "édition en ligne",
      "cartel"
    ],
    "question": "Comment corriger une ligne sans quitter ce que je lis, et revenir en arrière ?",
    "twist": "Le champ reprend la typographie du texte au même endroit, puis la dernière correction reste annulable.",
    "what": "Chaque ligne d’un cartel a son bouton Modifier. Enregistrer, Abandonner, valeur vide refusée, annulation de la dernière correction.",
    "use": "Corriger quelques valeurs courtes dans une fiche lue bien plus souvent qu’elle n’est modifiée.",
    "avoid": "Saisie de plusieurs champs liés : préférer un formulaire avec un seul envoi.",
    "phone": "Boutons toujours visibles, sans survol. Les actions passent sous le champ si la largeur manque.",
    "reduced": "Aucun rétrécissement à la pression.",
    "keyboard": "Tab jusqu’à Modifier, Entrée ouvre et sélectionne le texte, Entrée enregistre, Échap abandonne et rend le focus au bouton. Quitter le champ n’enregistre rien.",
    "code": {
      "css": "inline.css",
      "js": "inline.js",
      "note": "Un élément .ied-value par ligne avec data-field sur la ligne. Enregistrez côté serveur dans commit et affichez l’échec s’il y en a un."
    },
    "controls": [
      {"id": "texte", "label": "Taille des valeurs", "type": "range", "min": 14, "max": 28, "step": 1, "default": 32, "unit": "px", "css": ".ied-value{font-size:$px !important}"},
      {"id": "ligne", "label": "Hauteur des lignes", "type": "range", "min": 48, "max": 96, "step": 2, "default": 58, "unit": "px", "css": ".ied-row{min-height:$px !important}"},
      {"id": "filets", "label": "Filets entre les lignes", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".ied-row + .ied-row{border-color:transparent !important}"}
    ]
  },
  {
    "slug": "confirm-destructive",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Confirmation de suppression",
    "terms": [
      "destructive action confirmation",
      "confirm dialog",
      "delete modal",
      "confirmer la suppression",
      "supprimer définitivement",
      "type to confirm"
    ],
    "question": "Qu’est-ce que je perds exactement si je confirme ?",
    "twist": "La fenêtre oppose ce qui disparaît à ce qui reste, avec les quantités.",
    "what": "Dialogue natif avec conséquence écrite, nom à recopier, bouton actif qui dit ce qui manque, focus rendu au déclencheur ou au titre après suppression.",
    "use": "Suppression définitive d’un ensemble que l’on ne peut pas reconstituer.",
    "avoid": "Toute action réversible : agir puis proposer d’annuler.",
    "phone": "Fenêtre ajustée à l’écran, boutons empilés pleine largeur, contenu défilant si le clavier est ouvert.",
    "reduced": "Aucun rétrécissement à la pression.",
    "keyboard": "Focus d’abord sur « Garder le dossier », Échap ferme sans rien supprimer, focus piégé par le dialogue natif puis rendu. Erreur et résultat annoncés.",
    "code": {
      "css": "confirm.css",
      "js": "confirm.js",
      "note": "data-name est le nom à recopier. Écoutez confirm:delete pour supprimer côté serveur, et n’annoncez la réussite qu’après sa réponse."
    },
    "controls": [
      {"id": "ordre", "label": "Ordre des boutons", "type": "segmented", "default": "garder", "options": [{"value": "garder", "label": "Garder d’abord"}, {"value": "supprimer", "label": "Supprimer d’abord", "css": ".cfm-actions{flex-direction:row-reverse !important}"}]},
      {"id": "danger", "label": "Bouton Supprimer", "type": "segmented", "default": "plein", "options": [{"value": "plein", "label": "Plein"}, {"value": "contour", "label": "Contour", "css": ".cfm .cfm-delete{background:transparent !important;color:var(--ui-danger,#b42318) !important;border-color:currentColor !important}"}]},
      {"id": "largeur", "label": "Largeur de la fenêtre", "type": "range", "min": 320, "max": 620, "step": 4, "default": 464, "unit": "px", "css": ".cfm dialog{width:min($px,calc(100vw - 24px)) !important}"}
    ]
  },
  {
    "slug": "context-actions",
    "family": "Saisir et agir",
    "status": "ready",
    "name": "Menu d’actions d’une ligne",
    "terms": [
      "context menu",
      "action menu",
      "overflow menu",
      "menu contextuel",
      "menu d’actions"
    ],
    "question": "Que puis-je faire sur cette ligne, et pourquoi pas le reste ?",
    "twist": "Une action indisponible reste dans le menu avec sa raison, et le résultat s’écrit sur la ligne concernée.",
    "what": "Bouton « Actions » ou clic droit ouvrent un menu ARIA propre à la ligne : prolonger, signaler, référence, retour.",
    "use": "Liste d’objets avec trois à six actions secondaires.",
    "avoid": "Une ou deux actions fréquentes, à laisser visibles en boutons.",
    "phone": "Le bouton Actions ouvre le menu ; l’appui long peut aussi le faire selon le navigateur, sans être nécessaire. Cibles de 44 px.",
    "reduced": "Le menu apparaît sans agrandissement.",
    "keyboard": "Entrée, Espace ou flèches ouvrent. Flèches, Début, Fin et première lettre parcourent, Échap et Tab ferment et rendent le focus. Touche Menu ou Maj + F10 ouvrent aussi.",
    "code": {
      "css": "actions.css",
      "js": "actions.js",
      "note": "Adaptez le tableau actions dans le JS : libellé, blocked() qui renvoie la raison, run() qui renvoie le message."
    },
    "parts": [{"fr": "Menu d’actions", "en": "context menu", "sel": ".act-list"}, {"fr": "Bouton d’ouverture", "en": "menu trigger", "sel": ".act button"}, {"fr": "Action", "en": "menu item", "sel": ".act-item"}],
    "controls": [{"id": "bouton", "label": "Bouton Actions", "type": "segmented", "default": "contour", "options": [{"value": "contour", "label": "Contour"}, {"value": "nu", "label": "Sans contour", "css": ".act-trigger{border-color:transparent !important}"}, {"value": "plein", "label": "Plein", "css": ".act-trigger{background:var(--ui-text,#11161a) !important;color:var(--ui-bg,#fff) !important}"}]}, {"id": "ligne", "label": "Espace des lignes", "type": "range", "min": 4, "max": 26, "step": 1, "default": 11, "unit": "px", "css": ".act-list li{padding-block:$px !important}"}, {"id": "filets", "label": "Filets entre les lignes", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".act-list li{border-color:transparent !important}"}],
    "montre": ".act button"
  },
  {
    "slug": "sign-in-screen",
    "family": "Écrans complets",
    "status": "ready",
    "name": "Écran de connexion qui garde la demande",
    "terms": [
      "sign in screen",
      "login page",
      "connexion",
      "mot de passe oublié",
      "identification"
    ],
    "question": "Pourquoi me demande-t-on de me connecter, et que se passe-t-il après ?",
    "twist": "La demande en attente reste affichée à côté du formulaire, comme une fiche de réservation.",
    "what": "Adresse et mot de passe, erreurs sous le champ concerné, échec qui conserve l'adresse sans dire lequel des deux est faux, affichage du mot de passe, puis oubli avec la même réponse que le compte existe ou non. Aucun envoi réel.",
    "use": "Connexion demandée au milieu d'une action : réserver, commander, publier.",
    "avoid": "Page publique qui n'a pas besoin de compte. La démo n'authentifie personne : le contrôle se fait sur votre serveur.",
    "phone": "La demande passe au-dessus du formulaire, en plus compact, avec les mêmes informations.",
    "reduced": "Aucune réduction de taille à l'appui ; les vues changent sans transition.",
    "keyboard": "Formulaire natif : Entrée valide. Le focus va au premier champ en erreur, au mot de passe après un refus, au titre quand la vue change. L'échec est lu par role=\"alert\".",
    "code": {
      "css": "sign-in.css",
      "js": "sign-in.js",
      "note": "Définissez element.check(mail, motDePasse), qui renvoie vrai ou faux, avant le premier envoi. Sans elle, la démo accepte « maree-haute ». Le texte de la demande en attente est à remplacer."
    },
    "controls": [
      {"id": "rappel", "label": "Rappel de la demande", "type": "segmented", "default": "gauche", "options": [{"value": "gauche", "label": "À gauche"}, {"value": "droite", "label": "À droite", "css": ".sgn-slip{order:2 !important}"}, {"value": "sans", "label": "Sans", "css": ".sgn-slip{display:none !important}.sgn{grid-template-columns:1fr !important;max-width:26rem !important}"}]},
      {"id": "champ", "label": "Hauteur des champs", "type": "range", "min": 44, "max": 66, "step": 2, "default": 48, "unit": "px", "css": ".sgn-field input{height:$px !important;min-height:$px !important}"},
      {"id": "rayon", "label": "Arrondi de la fiche", "type": "range", "min": 0, "max": 40, "step": 2, "default": 22, "unit": "px", "css": ".sgn{border-radius:$px !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "order-summary",
    "family": "Écrans complets",
    "status": "ready",
    "name": "Récapitulatif avant paiement",
    "terms": [
      "order summary",
      "checkout review",
      "récapitulatif de commande",
      "panier",
      "total détaillé",
      "frais"
    ],
    "question": "Combien vais-je payer, et pour quoi exactement ?",
    "twist": "L'objet commandé est dessiné et change avec les options, à côté d'un ticket où chaque frais est nommé.",
    "what": "Choix du verre, de la remise et d'un emballage facultatif non coché. Le ticket détaille chaque ligne, les frais fixes, le total et la TVA comprise ; l'écart est annoncé à chaque choix. Aucun champ bancaire.",
    "use": "Dernière étape avant le paiement d'un produit configuré.",
    "avoid": "Panier de dizaines d'articles sans regroupement ; saisie de carte sur le même écran.",
    "phone": "Objet, options puis ticket, dans l'ordre de lecture ; rien n'est retiré.",
    "reduced": "Aucune réduction de taille à l'appui.",
    "keyboard": "Boutons radio aux flèches, case à Espace, bouton à Entrée. Le nouveau total et l'écart sont lus par une zone d'état.",
    "code": {
      "css": "order.css",
      "js": "order.js",
      "note": "Montants en centimes dans les attributs value et la constante FIXED. L'événement order:pay donne le total ; recalculez-le toujours côté serveur."
    },
    "controls": [
      {"id": "cadre", "label": "Taille de l’aperçu", "type": "range", "min": 96, "max": 240, "step": 4, "default": 152, "unit": "px", "css": ".ord-frame{width:$px !important}"},
      {"id": "marge", "label": "Passe-partout", "type": "segmented", "default": "ecru", "options": [{"value": "ecru", "label": "D’origine"}, {"value": "noir", "label": "Noir", "css": ".ord-mat{background:#1a1a1a !important}"}, {"value": "bleu", "label": "Bleu", "css": ".ord-mat{background:#234a7c !important}"}]},
      {"id": "total", "label": "Taille du total", "type": "range", "min": 20, "max": 56, "step": 2, "default": 34, "unit": "px", "css": ".ord-total strong{font-size:$px !important}"}
    ]
  },
  {
    "slug": "search-results",
    "family": "Écrans complets",
    "status": "ready",
    "name": "Résultats de recherche avec sortie de zéro",
    "terms": [
      "search results page",
      "faceted search",
      "zero results state",
      "résultats de recherche",
      "filtres actifs",
      "aucun résultat"
    ],
    "question": "Qu'est-ce qui répond à mes critères, et lequel lâcher s'il n'y a rien ?",
    "twist": "Quand rien ne correspond, chaque critère dit combien de résultats son retrait rendrait.",
    "what": "Recherche par nom et cinq filtres cumulés, filtres actifs retirables, nombre annoncé, profils d'altitude dessinés à la même échelle. À zéro résultat, les critères à retirer sont classés par gain.",
    "use": "Catalogue à filtres : balades, annonces, stock, créneaux.",
    "avoid": "Des milliers de résultats sans tri ni pagination.",
    "phone": "Les filtres se replient sous un bouton qui porte leur nombre ; le profil passe sous le texte.",
    "reduced": "Aucun déplacement à l'appui.",
    "keyboard": "Champ et cases natifs, filtres repliés à Entrée. Après un retrait, le focus va au filtre restant ou au champ. Le nombre de résultats est annoncé.",
    "code": {
      "css": "search.css",
      "js": "search.js",
      "note": "Remplacez TRAILS et FILTERS. Avec un serveur, demandez-lui le nombre obtenu sans chaque critère."
    },
    "controls": [
      {"id": "filtres", "label": "Place des filtres", "type": "segmented", "default": "gauche", "options": [{"value": "gauche", "label": "À gauche"}, {"value": "droite", "label": "À droite", "css": ".srch{direction:rtl !important}.srch > *{direction:ltr !important}"}]},
      {"id": "titre", "label": "Taille des titres", "type": "range", "min": 16, "max": 30, "step": 1, "default": 18, "unit": "px", "css": ".srch-list h2{font-size:$px !important}"},
      {"id": "profil", "label": "Dessin du dénivelé", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affiché", "offLabel": "Masqué", "css": ".srch-list svg{display:none !important}"}
    ]
  },
  {
    "slug": "pricing-comparison",
    "family": "Écrans complets",
    "status": "ready",
    "name": "Comparaison de formules selon l'usage",
    "terms": [
      "pricing comparison",
      "pricing table",
      "plan calculator",
      "tarifs",
      "abonnement",
      "comparatif des offres"
    ],
    "question": "Quelle formule me coûte le moins, avec mon usage à moi ?",
    "twist": "La colonne mise en avant n'est pas choisie par le vendeur : elle suit le calcul, même quand c'est « pas d'abonnement ».",
    "what": "Trajets par mois, mois roulés et vélo électrique. Le coût sur un an des trois formules se recalcule, une phrase dit laquelle gagne et de combien, et les conditions d'arrêt et de caution restent dans le tableau.",
    "use": "Deux à trois formules dont le coût dépend de l'usage.",
    "avoid": "Offres qui ne se chiffrent pas, ou plus de quatre colonnes.",
    "phone": "Le critère passe au-dessus et les trois colonnes restent côte à côte.",
    "reduced": "Les barres changent de longueur sans transition.",
    "keyboard": "Curseurs aux flèches, case à Espace, un bouton par formule au nom explicite. La phrase de conclusion est annoncée.",
    "code": {
      "css": "pricing.css",
      "js": "pricing.js",
      "note": "Adaptez les prix du tableau et le calcul costs, en centimes. L'événement pricing:choice donne la formule choisie."
    },
    "controls": [
      {"id": "choix", "label": "Formule conseillée", "type": "segmented", "default": "fond", "options": [{"value": "fond", "label": "Fond teinté"}, {"value": "contour", "label": "Contour", "css": ".prc [data-col].is-best{background:none !important;border-inline:3px solid currentColor !important}"}]},
      {"id": "barre", "label": "Épaisseur des barres", "type": "range", "min": 3, "max": 24, "step": 1, "default": 8, "unit": "px", "css": ".prc-bar{height:$px !important}"},
      {"id": "ligne", "label": "Hauteur des lignes", "type": "range", "min": 4, "max": 22, "step": 1, "default": 9, "unit": "px", "css": ".prc th,.prc td{padding-block:$px !important}"}
    ]
  },
  {
    "slug": "not-found-page",
    "family": "Écrans complets",
    "status": "ready",
    "name": "Page introuvable qui montre où le lien casse",
    "terms": [
      "404 page",
      "not found page",
      "page introuvable",
      "erreur 404",
      "lien cassé"
    ],
    "question": "Jusqu'où mon adresse était-elle bonne, et où aller maintenant ?",
    "twist": "L'adresse demandée devient un fil découpé par niveaux, rompu au premier qui n'existe pas.",
    "what": "Chaque niveau de l'adresse est marqué existe ou introuvable. Les pages les plus proches par leurs mots sont proposées, avec une recherche et le retour à l'accueil.",
    "use": "Site à adresses hiérarchiques : musée, documentation, boutique.",
    "avoid": "Adresses opaques à identifiants, ou contenu dont l'existence doit rester secrète.",
    "phone": "Le fil devient vertical ; les deux colonnes s'empilent.",
    "reduced": "Aucune réduction de taille à l'appui.",
    "keyboard": "Liens et champ natifs ; Entrée dans la recherche va au premier résultat. Le nombre de pages trouvées est annoncé.",
    "code": {
      "css": "not-found.css",
      "js": "not-found.js",
      "note": "Remplacez PAGES par votre plan de site, retirez data-path pour lire l'adresse réelle, et renvoyez bien le statut HTTP 404."
    },
    "controls": [
      {"id": "titre", "label": "Taille du titre", "type": "range", "min": 24, "max": 64, "step": 2, "default": 40, "unit": "px", "css": ".nf h1{font-size:$px !important}"},
      {"id": "point", "label": "Taille des nœuds", "type": "range", "min": 7, "max": 20, "step": 1, "default": 11, "unit": "px", "css": ".nf-thread li::after{width:$px !important;height:$px !important}"},
      {"id": "recherche", "label": "Recherche et suggestions", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Affichées", "offLabel": "Masquées", "css": ".nf-cols{display:none !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "save-status",
    "family": "Informer d'un état",
    "status": "ready",
    "name": "État d'enregistrement avec reprise",
    "terms": [
      "autosave indicator",
      "save status",
      "saving saved failed",
      "enregistrement automatique",
      "brouillon",
      "réessayer"
    ],
    "question": "Ce que je viens d'écrire est-il bien parti ?",
    "twist": "En cas d'échec, il nomme les champs qui ne sont pas partis et garde une copie sur l'appareil.",
    "what": "Enregistrement 1,2 s après la dernière frappe : à enregistrer, en cours, enregistré avec l'heure, échec. Reprise au bouton ou au retour du réseau, brouillon local, alerte à la fermeture tant qu'il reste du non envoyé.",
    "use": "Saisie longue sans bouton Enregistrer : notes de terrain, éditeur, fiche.",
    "avoid": "Paiement, publication ou toute action qui doit être décidée ; données sensibles gardées en local.",
    "phone": "Les champs s'empilent, l'état passe sous le titre.",
    "reduced": "L'icône d'envoi ne tourne pas ; le mot « Enregistrement » suffit.",
    "keyboard": "Champs natifs. Seuls l'échec, le nouvel essai et le rétablissement sont annoncés. Si le bouton disparaît, le focus revient dans le texte.",
    "code": {
      "css": "save.css",
      "js": "save.js",
      "note": "Définissez element.send(valeurs), qui renvoie une promesse. data-draft-key distingue les brouillons ; retirez le stockage local pour des données sensibles."
    },
    "controls": [
      {"id": "etat", "label": "État affiché", "type": "segmented", "default": "deux", "options": [{"value": "deux", "label": "Icône et texte"}, {"value": "texte", "label": "Texte seul", "css": ".sv-state svg{display:none !important}"}]},
      {"id": "taille", "label": "Taille de l’état", "type": "range", "min": 13, "max": 22, "step": 1, "default": 15, "unit": "px", "css": ".sv-state{font-size:$px !important}"},
      {"id": "rayon", "label": "Arrondi de la fiche", "type": "range", "min": 0, "max": 36, "step": 2, "default": 14, "unit": "px", "css": ".sv{border-radius:$px !important}"}
    ]
  },
  {
    "slug": "session-timeout",
    "family": "Informer d'un état",
    "status": "ready",
    "name": "Fin de session annoncée sans perdre la saisie",
    "terms": [
      "session timeout warning",
      "session expired dialog",
      "expiration de session",
      "déconnexion automatique",
      "rester connecté"
    ],
    "question": "Vais-je perdre ce que je suis en train d'écrire ?",
    "twist": "La fenêtre compte les champs remplis qui restent, et la reconnexion se fait sans quitter la page.",
    "what": "Deux minutes avant la fin, une fenêtre propose de rester connecté, avec un compte à rebours. Chaque saisie prolonge la session. Après expiration, reconnexion sur place ou relecture de la saisie.",
    "use": "Formulaire long derrière une session à durée limitée.",
    "avoid": "Pages publiques ; postes partagés où la saisie ne doit pas rester visible.",
    "phone": "Fenêtre centrée sur la largeur, boutons pleine largeur empilés.",
    "reduced": "La fenêtre apparaît sans glissement.",
    "keyboard": "Dialog natif : le focus va sur « Rester connecté », Échap prolonge, puis revient au champ quitté. Annonces au début puis à 60, 30 et 10 secondes.",
    "code": {
      "css": "session.css",
      "js": "session.js",
      "note": "data-duration et data-warn en secondes. Définissez element.extend et element.login ; la durée qui fait foi reste celle du serveur."
    },
    "controls": [
      {"id": "jauge", "label": "Épaisseur de la jauge", "type": "range", "min": 2, "max": 24, "step": 2, "default": 6, "unit": "px", "css": ".ses-gauge{height:$px !important}"},
      {"id": "champ", "label": "Hauteur des champs", "type": "range", "min": 44, "max": 66, "step": 2, "default": 46, "unit": "px", "css": ".ses input{min-height:$px !important;height:$px !important}"},
      {"id": "rayon", "label": "Arrondi", "type": "range", "min": 0, "max": 26, "step": 2, "default": 8, "unit": "px", "css": ".ses input,.ses textarea,.ses button{border-radius:$px !important}"},
      {"id": "accent", "label": "Couleur", "type": "accent", "default": "default"}
    ]
  },
  {
    "slug": "inline-alert",
    "family": "Informer d'un état",
    "status": "ready",
    "name": "Messages dans la page à quatre niveaux",
    "terms": [
      "inline alert",
      "callout",
      "banner message",
      "message d'erreur dans la page",
      "avertissement",
      "information"
    ],
    "question": "Qu'est-ce qui bloque, et qu'est-ce qui peut attendre ?",
    "twist": "Chaque niveau a sa silhouette, son mot et son trait, et le message bloquant se transforme sur place une fois réglé.",
    "what": "Bloquant, À prévoir, À savoir et Fait. Un compte dit ce qui bloque, les deux derniers niveaux se masquent et se réaffichent, joindre la fiche change le message bloquant en confirmation.",
    "use": "État d'un dossier, d'une inscription ou d'un compte, là où il se traite.",
    "avoid": "Confirmation passagère (pile de notifications) ou coupure réseau (bandeau hors ligne).",
    "phone": "Même ordre et mêmes textes sur une colonne.",
    "reduced": "Le message résolu change sans glissement.",
    "keyboard": "Boutons natifs. Après masquage le focus va à « Réafficher » ; après résolution, au message confirmé. Les changements sont annoncés par une zone d'état.",
    "code": {
      "css": "alert.css",
      "js": "alert.js",
      "note": "data-level vaut danger, warning, info ou success. element.resolveBlocking(nom) marque le blocage comme réglé ; la démo n'envoie aucun fichier."
    },
    "controls": [
      {"id": "style", "label": "Dessin", "type": "segmented", "default": "teinte", "options": [{"value": "teinte", "label": "D’origine"}, {"value": "barre", "label": "Barre à gauche", "css": ".ia-item{background:none !important;border-width:0 0 0 5px !important;border-radius:0 !important;border-color:var(--tone) !important}"}, {"value": "contour", "label": "Contour", "css": ".ia-item{background:none !important;border:1.5px solid var(--tone) !important}"}]},
      {"id": "icone", "label": "Taille des icônes", "type": "range", "min": 20, "max": 44, "step": 2, "default": 32, "unit": "px", "css": ".ia-item svg{width:$px !important;height:$px !important}"},
      {"id": "air", "label": "Espace intérieur", "type": "range", "min": 6, "max": 30, "step": 1, "default": 14, "unit": "px", "css": ".ia-item{padding-block:$px !important}"}
    ]
  },
  {
    "slug": "breadcrumb-trail",
    "family": "Se repérer et naviguer",
    "status": "ready",
    "name": "Fil d'Ariane repliable",
    "terms": [
      "breadcrumb trail",
      "collapsing breadcrumbs",
      "fil d'Ariane",
      "arborescence",
      "chemin de navigation"
    ],
    "question": "Où suis-je, et comment remonter ?",
    "twist": "Les niveaux repliés s'ouvrent en escalier, chacun avec sa nature : fonds, commune, registre.",
    "what": "Le chemin complet tant qu'il tient sur une ligne. Sinon le milieu se replie derrière un bouton qui dit combien de niveaux ; sur écran étroit, le parent reste en clair comme retour.",
    "use": "Arborescence profonde : archives, documentation, catalogue.",
    "avoid": "Site à un ou deux niveaux, ou parcours par étapes (indicateur d'étapes).",
    "phone": "Bouton des niveaux, retour au parent, page courante sur sa propre ligne.",
    "reduced": "La liste repliée s'ouvre sans glissement.",
    "keyboard": "Liens natifs et aria-current=\"page\". Entrée ouvre les niveaux, Tab les parcourt, Échap ferme et rend le focus au bouton.",
    "code": {
      "css": "breadcrumb.css",
      "js": "breadcrumb.js",
      "note": "Écrivez la liste complète en HTML avec data-kind sur chaque niveau ; le repli suit la largeur disponible."
    },
    "parts": [{"fr": "Fil d’Ariane", "en": "breadcrumb", "sel": ".bc-nav"}, {"fr": "Niveau parent", "en": "parent item", "sel": ".bc-nav a"}, {"fr": "Séparateur", "en": "separator"}, {"fr": "Page courante", "en": "current page", "sel": "[aria-current]"}],
    "controls": [{"id": "sep", "label": "Séparateur", "type": "segmented", "default": "chevron", "options": [{"value": "chevron", "label": "Chevron"}, {"value": "barre", "label": "Barre", "css": ".bc-nav > ol:first-child > li + li::before{width:0 !important;height:1rem !important;border-width:0 2px 0 0 !important;transform:rotate(18deg) !important}"}, {"value": "point", "label": "Point", "css": ".bc-nav > ol:first-child > li + li::before{width:4px !important;height:4px !important;border-width:0 !important;border-radius:50% !important;background:currentColor !important;transform:none !important}"}]}, {"id": "texte", "label": "Taille du texte", "type": "range", "min": 14, "max": 20, "step": 1, "default": 16, "unit": "px", "css": ".bc-nav a,.bc-nav button{font-size:$px !important}"}, {"id": "souligne", "label": "Liens soulignés", "type": "toggle", "default": "oui", "onValue": "oui", "offValue": "non", "onLabel": "Oui", "offLabel": "Non", "css": ".bc-nav a{text-decoration:none !important}"}]
  },
  {
    "slug": "pagination-load-more",
    "family": "Se repérer et naviguer",
    "status": "ready",
    "name": "Afficher plus sans perdre sa place",
    "terms": [
      "load more button",
      "pagination",
      "infinite scroll alternative",
      "charger plus",
      "liste paginée"
    ],
    "question": "Combien en ai-je vu, combien reste-t-il, et où commence la suite ?",
    "twist": "Chaque lot laisse un repère dans la liste et la lecture reprend à son premier élément.",
    "what": "Dix observations de plus à la demande. La page ne bouge pas, un repère numérote le lot, le focus va au premier ajout, le nombre est annoncé et un rechargement retrouve la même quantité.",
    "use": "Fil, carnet ou résultats qu'on parcourt dans l'ordre, avec un pied de page à garder accessible.",
    "avoid": "Recherche d'un élément précis : préférer des pages numérotées et une recherche.",
    "phone": "Mêmes colonnes, resserrées ; bouton pleine largeur.",
    "reduced": "La barre de progression change sans transition.",
    "keyboard": "Un bouton natif ; après chargement, le focus est sur le premier élément ajouté et le nombre est lu. En cas d'échec, le bouton propose de réessayer.",
    "code": {
      "css": "load-more.css",
      "js": "load-more.js",
      "note": "Définissez element.load(depuis, combien) avec data-total. La démo restaure ses données locales ; avec un serveur, gardez aussi les éléments déjà reçus."
    },
    "controls": [
      {"id": "ligne", "label": "Hauteur des lignes", "type": "range", "min": 44, "max": 92, "step": 2, "default": 58, "unit": "px", "css": ".lm-list li{min-height:$px !important}"},
      {"id": "barre", "label": "Épaisseur de l’avancement", "type": "range", "min": 2, "max": 18, "step": 1, "default": 6, "unit": "px", "css": ".lm-track{height:$px !important}"},
      {"id": "bouton", "label": "Bouton", "type": "segmented", "default": "contour", "options": [{"value": "contour", "label": "Contour"}, {"value": "plein", "label": "Plein", "css": ".lm button{background:var(--ui-text,#11161a) !important;color:var(--ui-bg,#fff) !important}"}]}
    ]
  }
];
