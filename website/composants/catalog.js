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
    "status": "idea",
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
    "keyboard": "Bouton natif, aucun déplacement au focus."
  },
  {
    "slug": "tilt-card",
    "family": "Pointeur",
    "status": "idea",
    "name": "Carte inclinée en 3D",
    "terms": [
      "3D tilt card",
      "parallax tilt hover",
      "perspective hover"
    ],
    "what": "La carte pivote de quelques degrés pour suivre le curseur, avec un reflet lumineux qui glisse à sa surface.",
    "use": "Visuel produit, carte de membre, couverture d'album.",
    "avoid": "Cartes qui contiennent du texte long ou des formulaires.",
    "phone": "Carte fixe ; inclinaison au gyroscope seulement si l'utilisateur l'active.",
    "reduced": "Carte fixe, reflet statique.",
    "keyboard": "Aucun effet au focus ; le contour de focus reste visible."
  },
  {
    "slug": "spotlight-card",
    "family": "Pointeur",
    "status": "idea",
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
    "keyboard": "La carte focalisée reçoit l'éclairage complet."
  },
  {
    "slug": "parallax-layers",
    "family": "Défilement",
    "status": "idea",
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
    "keyboard": "Sans objet : décoratif, ne capte pas le focus."
  },
  {
    "slug": "scroll-reveal",
    "family": "Défilement",
    "status": "idea",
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
    "keyboard": "Le contenu reste lisible et focalisable avant son animation."
  },
  {
    "slug": "scroll-text-reveal",
    "family": "Défilement",
    "status": "idea",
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
    "keyboard": "Sans objet."
  },
  {
    "slug": "pinned-horizontal-scroll",
    "family": "Défilement",
    "status": "idea",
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
    "keyboard": "Chaque panneau est atteignable à la tabulation et se met à l'écran au focus."
  },
  {
    "slug": "reading-progress",
    "family": "Défilement",
    "status": "idea",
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
    "keyboard": "Sans objet : décorative."
  },
  {
    "slug": "text-scramble",
    "family": "Texte et chiffres",
    "status": "idea",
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
    "keyboard": "Sans objet ; le texte final est dans le DOM dès le départ pour les lecteurs d'écran."
  },
  {
    "slug": "number-ticker",
    "family": "Texte et chiffres",
    "status": "idea",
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
    "keyboard": "Sans objet ; la valeur finale est annoncée aux lecteurs d'écran."
  },
  {
    "slug": "sliding-tab-indicator",
    "family": "Transitions",
    "status": "idea",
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
    "keyboard": "Motif d'onglets ARIA : flèches pour changer d'onglet."
  },
  {
    "slug": "shared-element-transition",
    "family": "Transitions",
    "status": "idea",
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
    "reduced": "Simple fondu enchaîné.",
    "keyboard": "Le focus arrive sur le titre de la nouvelle vue."
  },
  {
    "slug": "smooth-accordion",
    "family": "Transitions",
    "status": "idea",
    "name": "Accordéon fluide",
    "terms": [
      "animated accordion",
      "interpolate-size",
      "details/summary height animation"
    ],
    "what": "Le contenu se déplie avec une hauteur animée, sans saut, et la flèche pivote.",
    "use": "FAQ, réglages avancés.",
    "avoid": "Contenu essentiel caché par défaut.",
    "phone": "Identique, zone d'appui sur toute la ligne.",
    "reduced": "Ouverture instantanée.",
    "keyboard": "details/summary natif : Entrée et Espace."
  },
  {
    "slug": "bottom-sheet",
    "family": "Pensés pour le doigt",
    "status": "idea",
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
    "keyboard": "Bouton d'ouverture, Échap pour fermer, focus piégé dans le panneau et rendu à l'ouverture."
  },
  {
    "slug": "swipe-deck",
    "family": "Pensés pour le doigt",
    "status": "idea",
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
    "keyboard": "Deux boutons visibles et les flèches gauche et droite."
  },
  {
    "slug": "marquee",
    "family": "Ambiance",
    "status": "idea",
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
    "keyboard": "Bouton pause visible (WCAG 2.2.2)."
  }
];
