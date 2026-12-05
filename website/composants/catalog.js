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
    "slug": "rotating-words",
    "family": "Texte et chiffres",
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
    "slug": "swipe-actions",
    "family": "Pensés pour le doigt",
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
    }
  },
  {
    "slug": "pull-to-refresh",
    "family": "Pensés pour le doigt",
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
  },
  {
    "slug": "bottom-tab-bar",
    "family": "Mobile et PWA",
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
    }
  },
  {
    "slug": "hide-on-scroll-header",
    "family": "Mobile et PWA",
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
    }
  },
  {
    "slug": "pwa-install-prompt",
    "family": "Mobile et PWA",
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
    }
  },
  {
    "slug": "offline-banner",
    "family": "Mobile et PWA",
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
    }
  },
  {
    "slug": "snackbar-undo",
    "family": "Mobile et PWA",
    "status": "ready",
    "name": "Message éphémère avec annulation",
    "terms": [
      "snackbar with undo",
      "toast with action",
      "undo pattern"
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
    }
  },
  {
    "slug": "indexed-list",
    "family": "Mobile et PWA",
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
    }
  },
  {
    "slug": "collapsible-sidebar",
    "family": "Navigation",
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
    }
  },
  {
    "slug": "stepper",
    "family": "Navigation",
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
    }
  },
  {
    "slug": "command-palette",
    "family": "Navigation",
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
    }
  },
  {
    "slug": "progress-rings",
    "family": "Graphiques",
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
    }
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
    }
  },
  {
    "slug": "bar-chart",
    "family": "Graphiques",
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
    }
  },
  {
    "slug": "line-chart",
    "family": "Graphiques",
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
    }
  },
  {
    "slug": "sankey-diagram",
    "family": "Graphiques",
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
    }
  }
];
