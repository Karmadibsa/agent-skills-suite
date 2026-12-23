/* Squelettes : structures de page à remplir. Même format que catalog.js (JSON strict). */
window.COMPONENT_SQUELETTES = [
 {
  "slug": "squelettes/hero-centre",
  "family": "Hero",
  "status": "ready",
  "name": "Hero centré",
  "terms": [
   "centered hero"
  ],
  "parts": [
   {
    "fr": "titre principal",
    "en": "headline",
    "sel": "h1"
   },
   {
    "fr": "phrase d’appui",
    "en": "subheadline",
    "sel": ".chapo"
   },
   {
    "fr": "action principale",
    "en": "primary CTA",
    "sel": ".btn"
   },
   {
    "fr": "action secondaire",
    "en": "secondary CTA",
    "sel": ".btn.sec"
   },
   {
    "fr": "visuel du produit",
    "en": "hero image",
    "sel": ".vis"
   }
  ],
  "what": "Le titre et l’action au milieu, le produit en grand dessous.",
  "use": "Un produit qui se comprend en une image.",
  "avoid": "Un titre de plus de trois lignes : centré, il devient dur à lire.",
  "phone": "Une colonne : le texte d’abord, puis le visuel. L’action reste visible sans défiler.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Un seul h1. Tab suit l’ordre de lecture : texte, action, puis le reste.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "titre",
    "label": "Taille du titre",
    "type": "range",
    "min": 60,
    "max": 140,
    "step": 5,
    "default": 100,
    "unit": "%",
    "css": ".hero h1{font-size:calc(clamp(32px,6cqi,68px)*$/100)}"
   },
   {
    "id": "air",
    "label": "Espace autour",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Normal",
      "css": ""
     },
     {
      "value": "1",
      "label": "Serré",
      "css": ".hero{padding-block:20px}"
     },
     {
      "value": "2",
      "label": "Large",
      "css": ".hero{padding-block:clamp(56px,11cqi,130px)}"
     }
    ]
   },
   {
    "id": "deux",
    "label": "Deuxième action",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".actions .sec{display:none}"
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ]
 },
 {
  "slug": "squelettes/hero-scinde",
  "family": "Hero",
  "status": "ready",
  "name": "Hero en deux colonnes",
  "terms": [
   "split hero"
  ],
  "parts": [
   {
    "fr": "titre principal",
    "en": "headline",
    "sel": "h1"
   },
   {
    "fr": "phrase d’appui",
    "en": "subheadline",
    "sel": ".chapo"
   },
   {
    "fr": "action principale",
    "en": "primary CTA",
    "sel": ".btn"
   },
   {
    "fr": "colonne de texte",
    "en": "copy column",
    "sel": "h1"
   },
   {
    "fr": "colonne visuelle",
    "en": "media column",
    "sel": ".vis"
   }
  ],
  "what": "Le texte d’un côté, l’image de l’autre, jamais l’un sur l’autre.",
  "use": "Un service raconté par une vraie photo.",
  "avoid": "Une image décorative : le texte seul serait plus fort.",
  "phone": "Une colonne : le texte d’abord, puis le visuel. L’action reste visible sans défiler.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Un seul h1. Tab suit l’ordre de lecture : texte, action, puis le reste.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "titre",
    "label": "Taille du titre",
    "type": "range",
    "min": 60,
    "max": 140,
    "step": 5,
    "default": 100,
    "unit": "%",
    "css": ".hero h1{font-size:calc(clamp(32px,6cqi,68px)*$/100)}"
   },
   {
    "id": "air",
    "label": "Espace autour",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Normal",
      "css": ""
     },
     {
      "value": "1",
      "label": "Serré",
      "css": ".hero{padding-block:20px}"
     },
     {
      "value": "2",
      "label": "Large",
      "css": ".hero{padding-block:clamp(56px,11cqi,130px)}"
     }
    ]
   },
   {
    "id": "cote",
    "label": "Le visuel est",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "À droite",
      "css": ""
     },
     {
      "value": "1",
      "label": "À gauche",
      "css": ".hero>:first-child{order:2}"
     }
    ]
   },
   {
    "id": "deux",
    "label": "Deuxième action",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".actions .sec{display:none}"
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ]
 },
 {
  "slug": "squelettes/hero-plein-cadre",
  "family": "Hero",
  "status": "ready",
  "name": "Hero plein cadre",
  "terms": [
   "full-bleed hero",
   "background image hero"
  ],
  "parts": [
   {
    "fr": "titre principal",
    "en": "headline",
    "sel": "h1"
   },
   {
    "fr": "phrase d’appui",
    "en": "subheadline",
    "sel": ".chapo"
   },
   {
    "fr": "action principale",
    "en": "primary CTA",
    "sel": ".btn"
   },
   {
    "fr": "image de fond",
    "en": "background image",
    "sel": ".vis"
   },
   {
    "fr": "voile de contraste",
    "en": "scrim"
   }
  ],
  "what": "Une photo occupe tout l’écran, le texte se pose en bas à gauche.",
  "use": "Un lieu, un voyage, un restaurant, un événement.",
  "avoid": "Une photo claire ou chargée : le texte perd son contraste.",
  "phone": "L’image reste en fond, le texte en bas. Vérifiez le cadrage en hauteur.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Un seul h1. Tab suit l’ordre de lecture : texte, action, puis le reste.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "titre",
    "label": "Taille du titre",
    "type": "range",
    "min": 60,
    "max": 140,
    "step": 5,
    "default": 100,
    "unit": "%",
    "css": ".hero h1{font-size:calc(clamp(32px,6cqi,68px)*$/100)}"
   },
   {
    "id": "air",
    "label": "Espace autour",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Normal",
      "css": ""
     },
     {
      "value": "1",
      "label": "Serré",
      "css": ".hero{padding-block:20px}"
     },
     {
      "value": "2",
      "label": "Large",
      "css": ".hero{padding-block:clamp(56px,11cqi,130px)}"
     }
    ]
   },
   {
    "id": "deux",
    "label": "Deuxième action",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".actions .sec{display:none}"
   },
   {
    "id": "place",
    "label": "Place du texte",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "En bas à gauche",
      "css": ""
     },
     {
      "value": "1",
      "label": "Au centre",
      "css": ".plein{align-content:center}.plein .legende{display:none}.plein .bas{margin-inline:auto;text-align:center}.plein .actions{justify-content:center}.plein .chapo{margin-inline:auto}"
     }
    ]
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ]
 },
 {
  "slug": "squelettes/hero-produit",
  "family": "Hero",
  "status": "ready",
  "name": "Hero avec produit qui dépasse",
  "terms": [
   "product screenshot hero"
  ],
  "parts": [
   {
    "fr": "titre principal",
    "en": "headline",
    "sel": "h1"
   },
   {
    "fr": "phrase d’appui",
    "en": "subheadline",
    "sel": ".chapo"
   },
   {
    "fr": "action principale",
    "en": "primary CTA",
    "sel": ".btn"
   },
   {
    "fr": "capture coupée",
    "en": "cropped product shot",
    "sel": ".vis"
   },
   {
    "fr": "ligne de flottaison",
    "en": "fold"
   }
  ],
  "what": "La capture du produit monte depuis le bas et donne envie de défiler.",
  "use": "Une application ou un logiciel qui se montre.",
  "avoid": "Un faux écran dessiné : mettez une vraie capture ou changez de hero.",
  "phone": "La capture se recadre sur la zone la plus parlante.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Un seul h1. Tab suit l’ordre de lecture : texte, action, puis le reste.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "titre",
    "label": "Taille du titre",
    "type": "range",
    "min": 60,
    "max": 140,
    "step": 5,
    "default": 100,
    "unit": "%",
    "css": ".hero h1{font-size:calc(clamp(32px,6cqi,68px)*$/100)}"
   },
   {
    "id": "air",
    "label": "Espace autour",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Normal",
      "css": ""
     },
     {
      "value": "1",
      "label": "Serré",
      "css": ".hero{padding-block:20px}"
     },
     {
      "value": "2",
      "label": "Large",
      "css": ".hero{padding-block:clamp(56px,11cqi,130px)}"
     }
    ]
   },
   {
    "id": "deux",
    "label": "Deuxième action",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".actions .sec{display:none}"
   }
  ]
 },
 {
  "slug": "squelettes/hero-recherche",
  "family": "Hero",
  "status": "ready",
  "name": "Hero avec recherche",
  "terms": [
   "search hero"
  ],
  "parts": [
   {
    "fr": "titre principal",
    "en": "headline",
    "sel": "h1"
   },
   {
    "fr": "champ de recherche",
    "en": "search field",
    "sel": ".rech"
   },
   {
    "fr": "bouton de recherche",
    "en": "submit button",
    "sel": ".btn"
   },
   {
    "fr": "suggestions",
    "en": "popular searches",
    "sel": ".aides"
   }
  ],
  "what": "Le champ de recherche est l’action principale, avec trois exemples.",
  "use": "Annuaire, billetterie, immobilier, documentation.",
  "avoid": "Moins de cinquante résultats possibles : montrez-les directement.",
  "phone": "Le champ prend toute la largeur, le bouton passe dessous.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Un seul h1. Tab suit l’ordre de lecture : texte, action, puis le reste.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "titre",
    "label": "Taille du titre",
    "type": "range",
    "min": 60,
    "max": 140,
    "step": 5,
    "default": 100,
    "unit": "%",
    "css": ".hero h1{font-size:calc(clamp(32px,6cqi,68px)*$/100)}"
   },
   {
    "id": "air",
    "label": "Espace autour",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Normal",
      "css": ""
     },
     {
      "value": "1",
      "label": "Serré",
      "css": ".hero{padding-block:20px}"
     },
     {
      "value": "2",
      "label": "Large",
      "css": ".hero{padding-block:clamp(56px,11cqi,130px)}"
     }
    ]
   },
   {
    "id": "idees",
    "label": "Exemples sous le champ",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".recherche .aides{display:none}"
   }
  ]
 },
 {
  "slug": "squelettes/hero-formulaire",
  "family": "Hero",
  "status": "ready",
  "name": "Hero avec formulaire",
  "terms": [
   "lead form hero"
  ],
  "parts": [
   {
    "fr": "titre principal",
    "en": "headline",
    "sel": "h1"
   },
   {
    "fr": "points rassurants",
    "en": "benefit list",
    "sel": ".points"
   },
   {
    "fr": "carte de formulaire",
    "en": "lead form",
    "sel": "form"
   },
   {
    "fr": "mention sur les données",
    "en": "privacy note",
    "sel": "form small, form p"
   }
  ],
  "what": "La demande se fait dès le premier écran, sans page de plus.",
  "use": "Artisan, cabinet, devis, prise de rendez-vous.",
  "avoid": "Plus de trois champs, ou une offre qui demande des explications.",
  "phone": "Le formulaire suit le titre, un champ par ligne.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Un seul h1. Tab suit l’ordre de lecture : texte, action, puis le reste.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "titre",
    "label": "Taille du titre",
    "type": "range",
    "min": 60,
    "max": 140,
    "step": 5,
    "default": 100,
    "unit": "%",
    "css": ".hero h1{font-size:calc(clamp(32px,6cqi,68px)*$/100)}"
   },
   {
    "id": "air",
    "label": "Espace autour",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Normal",
      "css": ""
     },
     {
      "value": "1",
      "label": "Serré",
      "css": ".hero{padding-block:20px}"
     },
     {
      "value": "2",
      "label": "Large",
      "css": ".hero{padding-block:clamp(56px,11cqi,130px)}"
     }
    ]
   },
   {
    "id": "cote",
    "label": "Le formulaire est",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "À droite",
      "css": ""
     },
     {
      "value": "1",
      "label": "À gauche",
      "css": ".hero>:first-child{order:2}"
     }
    ]
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ]
 },
 {
  "slug": "squelettes/hero-typographique",
  "family": "Hero",
  "status": "ready",
  "name": "Hero tout en lettres",
  "terms": [
   "typographic hero",
   "big type hero"
  ],
  "parts": [
   {
    "fr": "titre géant",
    "en": "display headline",
    "sel": "h1"
   },
   {
    "fr": "phrase d’appui",
    "en": "subheadline",
    "sel": ".chapo"
   },
   {
    "fr": "action unique",
    "en": "single CTA",
    "sel": ".btn"
   }
  ],
  "what": "Aucune image : le titre remplit la largeur et porte tout.",
  "use": "Studio, portfolio, manifeste, conférence.",
  "avoid": "Un titre qui ne tient pas en trois mots.",
  "phone": "Le titre passe sur deux ou trois lignes et garde sa taille.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Un seul h1. Tab suit l’ordre de lecture : texte, action, puis le reste.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "titre",
    "label": "Taille du titre",
    "type": "range",
    "min": 60,
    "max": 140,
    "step": 5,
    "default": 100,
    "unit": "%",
    "css": ".hero h1{font-size:calc(17cqi*$/100)}"
   },
   {
    "id": "air",
    "label": "Espace autour",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Normal",
      "css": ""
     },
     {
      "value": "1",
      "label": "Serré",
      "css": ".hero{padding-block:20px}"
     },
     {
      "value": "2",
      "label": "Large",
      "css": ".hero{padding-block:clamp(56px,11cqi,130px)}"
     }
    ]
   }
  ]
 },
 {
  "slug": "squelettes/hero-preuve",
  "family": "Hero",
  "status": "ready",
  "name": "Hero par la preuve",
  "terms": [
   "testimonial hero",
   "social proof hero"
  ],
  "parts": [
   {
    "fr": "titre principal",
    "en": "headline",
    "sel": "h1"
   },
   {
    "fr": "phrase d’appui",
    "en": "subheadline",
    "sel": ".chapo"
   },
   {
    "fr": "action principale",
    "en": "primary CTA",
    "sel": ".btn"
   },
   {
    "fr": "citation",
    "en": "testimonial",
    "sel": "blockquote"
   },
   {
    "fr": "auteur de la citation",
    "en": "attribution",
    "sel": "blockquote ~ *, figcaption, cite"
   },
   {
    "fr": "ligne de faits",
    "en": "stats row",
    "sel": "dl, .chiffres"
   }
  ],
  "what": "Une citation réelle ouvre la page, les faits vérifiables la ferment.",
  "use": "Un métier où la confiance décide : santé, travaux, formation.",
  "avoid": "Aucun avis ni chiffre réel : n’en inventez pas, prenez un autre hero.",
  "phone": "La citation passe avant le titre.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Un seul h1. Tab suit l’ordre de lecture : texte, action, puis le reste.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "titre",
    "label": "Taille du titre",
    "type": "range",
    "min": 60,
    "max": 140,
    "step": 5,
    "default": 100,
    "unit": "%",
    "css": ".hero h1{font-size:calc(clamp(32px,6cqi,68px)*$/100)}"
   },
   {
    "id": "air",
    "label": "Espace autour",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Normal",
      "css": ""
     },
     {
      "value": "1",
      "label": "Serré",
      "css": ".hero{padding-block:20px}"
     },
     {
      "value": "2",
      "label": "Large",
      "css": ".hero{padding-block:clamp(56px,11cqi,130px)}"
     }
    ]
   },
   {
    "id": "faits",
    "label": "Ligne de faits",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".preuve dl{display:none}"
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ]
 },
 {
  "slug": "squelettes/hero-mosaique",
  "family": "Hero",
  "status": "ready",
  "name": "Hero en mosaïque",
  "terms": [
   "bento hero",
   "mosaic hero"
  ],
  "parts": [
   {
    "fr": "titre principal",
    "en": "headline",
    "sel": "h1"
   },
   {
    "fr": "phrase d’appui",
    "en": "subheadline",
    "sel": ".chapo"
   },
   {
    "fr": "action principale",
    "en": "primary CTA",
    "sel": ".btn"
   },
   {
    "fr": "grille en mosaïque",
    "en": "bento grid",
    "sel": ".hero"
   },
   {
    "fr": "case",
    "en": "tile",
    "sel": ".vis"
   }
  ],
  "what": "Le texte occupe une case parmi des images de tailles différentes.",
  "use": "Restaurant, hôtel, atelier, école : un lieu à plusieurs visages.",
  "avoid": "Des photos de banque d’images, ou moins de quatre bonnes photos.",
  "phone": "Deux colonnes d’images sous le texte.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Un seul h1. Tab suit l’ordre de lecture : texte, action, puis le reste.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "titre",
    "label": "Taille du titre",
    "type": "range",
    "min": 60,
    "max": 140,
    "step": 5,
    "default": 100,
    "unit": "%",
    "css": ".hero h1{font-size:calc(clamp(32px,6cqi,68px)*$/100)}"
   },
   {
    "id": "air",
    "label": "Espace autour",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Normal",
      "css": ""
     },
     {
      "value": "1",
      "label": "Serré",
      "css": ".hero{padding-block:20px}"
     },
     {
      "value": "2",
      "label": "Large",
      "css": ".hero{padding-block:clamp(56px,11cqi,130px)}"
     }
    ]
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ]
 },
 {
  "slug": "squelettes/hero-avant-apres",
  "family": "Hero",
  "status": "ready",
  "name": "Hero avant / après",
  "terms": [
   "before after slider hero"
  ],
  "parts": [
   {
    "fr": "titre principal",
    "en": "headline",
    "sel": "h1"
   },
   {
    "fr": "phrase d’appui",
    "en": "subheadline",
    "sel": ".chapo"
   },
   {
    "fr": "action principale",
    "en": "primary CTA",
    "sel": ".btn"
   },
   {
    "fr": "comparateur",
    "en": "before/after slider",
    "sel": ".ab"
   },
   {
    "fr": "poignée",
    "en": "handle",
    "sel": ".ab input"
   },
   {
    "fr": "étiquettes",
    "en": "labels",
    "sel": ".ab .et"
   }
  ],
  "what": "Un curseur sépare les deux états : la personne vérifie elle-même.",
  "use": "Rénovation, retouche, nettoyage, refonte de site.",
  "avoid": "Deux photos prises sous des angles différents.",
  "phone": "Le doigt déplace la limite, la page défile toujours à la verticale.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Un seul h1. Tab suit l’ordre de lecture : texte, action, puis le reste.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "titre",
    "label": "Taille du titre",
    "type": "range",
    "min": 60,
    "max": 140,
    "step": 5,
    "default": 100,
    "unit": "%",
    "css": ".hero h1{font-size:calc(clamp(32px,6cqi,68px)*$/100)}"
   },
   {
    "id": "air",
    "label": "Espace autour",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Normal",
      "css": ""
     },
     {
      "value": "1",
      "label": "Serré",
      "css": ".hero{padding-block:20px}"
     },
     {
      "value": "2",
      "label": "Large",
      "css": ".hero{padding-block:clamp(56px,11cqi,130px)}"
     }
    ]
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ]
 },
 {
  "slug": "squelettes/nav-classique",
  "family": "Barre de navigation",
  "status": "ready",
  "name": "Barre classique",
  "terms": [
   "classic navbar"
  ],
  "parts": [
   {
    "fr": "logo",
    "en": "logo",
    "sel": ".logo"
   },
   {
    "fr": "liens principaux",
    "en": "primary navigation",
    "sel": ".liens"
   },
   {
    "fr": "page courante",
    "en": "active link",
    "sel": ".liens [aria-current]"
   },
   {
    "fr": "bouton de menu",
    "en": "hamburger button"
   }
  ],
  "what": "Le nom à gauche, les liens à droite. Tout le monde la comprend.",
  "use": "Presque tous les sites de trois à six pages.",
  "avoid": "Plus de six liens : regroupez-les.",
  "phone": "Les liens passent derrière un bouton Menu, l’action principale reste visible quand la place le permet.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens, Entrée ouvre le menu, Échap le referme et rend le focus au bouton.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "haut",
    "label": "Hauteur de la barre",
    "type": "range",
    "min": 52,
    "max": 96,
    "step": 2,
    "default": 68,
    "unit": "px",
    "css": ".barre{min-height:$px}"
   },
   {
    "id": "fond",
    "label": "Fond de la barre",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Clair",
      "css": ""
     },
     {
      "value": "1",
      "label": "Sombre",
      "css": ".barre{background:var(--ui-text);color:var(--ui-surface)}.sq .barre .champ{color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".barre{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .barre .btn{background:var(--ui-accent-text);color:var(--ui-accent);border-color:transparent}.sq .barre .champ{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "actif",
    "label": "Page courante",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Soulignée",
      "css": ""
     },
     {
      "value": "1",
      "label": "Pleine",
      "css": ".sq .liens [aria-current]{background:var(--ui-text);color:var(--ui-surface);text-decoration:none;box-shadow:none}"
     },
     {
      "value": "2",
      "label": "En gras seulement",
      "css": ".sq .liens [aria-current]{text-decoration:none;box-shadow:none;background:none;font-weight:800}.sq .liens a:not([aria-current]){font-weight:400}"
     }
    ]
   }
  ],
  "vise": ".barre"
 },
 {
  "slug": "squelettes/nav-centree",
  "family": "Barre de navigation",
  "status": "ready",
  "name": "Barre à logo central",
  "terms": [
   "centered logo navbar"
  ],
  "parts": [
   {
    "fr": "liens de gauche",
    "en": "left links",
    "sel": ".liens"
   },
   {
    "fr": "logo central",
    "en": "centered logo",
    "sel": ".logo"
   },
   {
    "fr": "icônes d’outils",
    "en": "utility icons",
    "sel": ".bouts, .outils"
   }
  ],
  "what": "Le nom trône au milieu, les liens et les outils l’entourent.",
  "use": "Mode, restaurant, magazine, boutique.",
  "avoid": "Un nom très long ou beaucoup de liens.",
  "phone": "Menu à gauche, nom au centre, compte à droite.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens, Entrée ouvre le menu, Échap le referme et rend le focus au bouton.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "haut",
    "label": "Hauteur de la barre",
    "type": "range",
    "min": 52,
    "max": 96,
    "step": 2,
    "default": 68,
    "unit": "px",
    "css": ".barre{min-height:$px}"
   },
   {
    "id": "fond",
    "label": "Fond de la barre",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Clair",
      "css": ""
     },
     {
      "value": "1",
      "label": "Sombre",
      "css": ".barre{background:var(--ui-text);color:var(--ui-surface)}.sq .barre .champ{color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".barre{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .barre .btn{background:var(--ui-accent-text);color:var(--ui-accent);border-color:transparent}.sq .barre .champ{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "actif",
    "label": "Page courante",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Soulignée",
      "css": ""
     },
     {
      "value": "1",
      "label": "Pleine",
      "css": ".sq .liens [aria-current]{background:var(--ui-text);color:var(--ui-surface);text-decoration:none;box-shadow:none}"
     },
     {
      "value": "2",
      "label": "En gras seulement",
      "css": ".sq .liens [aria-current]{text-decoration:none;box-shadow:none;background:none;font-weight:800}.sq .liens a:not([aria-current]){font-weight:400}"
     }
    ]
   }
  ],
  "vise": ".barre"
 },
 {
  "slug": "squelettes/nav-action",
  "family": "Barre de navigation",
  "status": "ready",
  "name": "Barre avec action",
  "terms": [
   "navbar with CTA"
  ],
  "parts": [
   {
    "fr": "logo",
    "en": "logo",
    "sel": ".logo"
   },
   {
    "fr": "liens principaux",
    "en": "primary navigation",
    "sel": ".liens"
   },
   {
    "fr": "lien de connexion",
    "en": "log in link",
    "sel": ".bouts .lien"
   },
   {
    "fr": "bouton d’action",
    "en": "navbar CTA",
    "sel": ".btn"
   }
  ],
  "what": "Une seule action pleine au bout de la barre, la connexion en simple lien.",
  "use": "Logiciel, service en ligne, billetterie.",
  "avoid": "Deux boutons pleins côte à côte : aucun ne ressort.",
  "phone": "L’action reste dans la barre, à côté du bouton Menu.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens, Entrée ouvre le menu, Échap le referme et rend le focus au bouton.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "haut",
    "label": "Hauteur de la barre",
    "type": "range",
    "min": 52,
    "max": 96,
    "step": 2,
    "default": 68,
    "unit": "px",
    "css": ".barre{min-height:$px}"
   },
   {
    "id": "fond",
    "label": "Fond de la barre",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Clair",
      "css": ""
     },
     {
      "value": "1",
      "label": "Sombre",
      "css": ".barre{background:var(--ui-text);color:var(--ui-surface)}.sq .barre .champ{color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".barre{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .barre .btn{background:var(--ui-accent-text);color:var(--ui-accent);border-color:transparent}.sq .barre .champ{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "actif",
    "label": "Page courante",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Soulignée",
      "css": ""
     },
     {
      "value": "1",
      "label": "Pleine",
      "css": ".sq .liens [aria-current]{background:var(--ui-text);color:var(--ui-surface);text-decoration:none;box-shadow:none}"
     },
     {
      "value": "2",
      "label": "En gras seulement",
      "css": ".sq .liens [aria-current]{text-decoration:none;box-shadow:none;background:none;font-weight:800}.sq .liens a:not([aria-current]){font-weight:400}"
     }
    ]
   }
  ],
  "vise": ".barre"
 },
 {
  "slug": "squelettes/nav-panneau",
  "family": "Barre de navigation",
  "status": "ready",
  "name": "Barre à grand panneau",
  "terms": [
   "mega menu"
  ],
  "parts": [
   {
    "fr": "bouton à panneau",
    "en": "menu trigger",
    "sel": ".deplie, .btn.sec"
   },
   {
    "fr": "grand panneau",
    "en": "mega menu",
    "sel": ".g1, [id=\"g1\"]"
   },
   {
    "fr": "colonne titrée",
    "en": "menu column",
    "sel": "[id=\"g1\"] h3"
   },
   {
    "fr": "mise en avant",
    "en": "featured card",
    "sel": ".nouv"
   }
  ],
  "what": "Un clic ouvre un panneau large, rangé en colonnes titrées.",
  "use": "Beaucoup de pages réparties en deux ou trois familles claires.",
  "avoid": "Moins de huit pages : une barre simple suffit.",
  "phone": "Le panneau s’ouvre sous la barre, une colonne à la fois.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens, Entrée ouvre le menu, Échap le referme et rend le focus au bouton.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "haut",
    "label": "Hauteur de la barre",
    "type": "range",
    "min": 52,
    "max": 96,
    "step": 2,
    "default": 68,
    "unit": "px",
    "css": ".barre{min-height:$px}"
   },
   {
    "id": "fond",
    "label": "Fond de la barre",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Clair",
      "css": ""
     },
     {
      "value": "1",
      "label": "Sombre",
      "css": ".barre{background:var(--ui-text);color:var(--ui-surface)}.sq .barre .champ{color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".barre{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .barre .btn{background:var(--ui-accent-text);color:var(--ui-accent);border-color:transparent}.sq .barre .champ{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "aide",
    "label": "Lien « Aide »",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".barre .liens a:last-child{display:none}"
   }
  ],
  "vise": ".barre",
  "montre": ".deplie"
 },
 {
  "slug": "squelettes/nav-recherche",
  "family": "Barre de navigation",
  "status": "ready",
  "name": "Barre de recherche centrale",
  "terms": [
   "search-first navbar",
   "e-commerce header"
  ],
  "parts": [
   {
    "fr": "recherche",
    "en": "search bar",
    "sel": "form"
   },
   {
    "fr": "icônes d’outils",
    "en": "utility icons",
    "sel": ".bouts, .outils"
   },
   {
    "fr": "barre de rayons",
    "en": "category bar",
    "sel": ".liens"
   }
  ],
  "what": "La recherche tient le centre, les rayons défilent dessous.",
  "use": "Boutique, catalogue, bibliothèque de plus de cent éléments.",
  "avoid": "Un petit site : le champ vide attire l’œil pour rien.",
  "phone": "La recherche passe sur sa propre ligne, en pleine largeur.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens, Entrée ouvre le menu, Échap le referme et rend le focus au bouton.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "haut",
    "label": "Hauteur de la barre",
    "type": "range",
    "min": 52,
    "max": 96,
    "step": 2,
    "default": 68,
    "unit": "px",
    "css": ".barre{min-height:$px}"
   },
   {
    "id": "fond",
    "label": "Fond de la barre",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Clair",
      "css": ""
     },
     {
      "value": "1",
      "label": "Sombre",
      "css": ".barre{background:var(--ui-text);color:var(--ui-surface)}.sq .barre .champ{color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".barre{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .barre .btn{background:var(--ui-accent-text);color:var(--ui-accent);border-color:transparent}.sq .barre .champ{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "actif",
    "label": "Page courante",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Soulignée",
      "css": ""
     },
     {
      "value": "1",
      "label": "Pleine",
      "css": ".sq .liens [aria-current]{background:var(--ui-text);color:var(--ui-surface);text-decoration:none;box-shadow:none}"
     },
     {
      "value": "2",
      "label": "En gras seulement",
      "css": ".sq .liens [aria-current]{text-decoration:none;box-shadow:none;background:none;font-weight:800}.sq .liens a:not([aria-current]){font-weight:400}"
     }
    ]
   }
  ],
  "vise": ".barre"
 },
 {
  "slug": "squelettes/nav-deux-etages",
  "family": "Barre de navigation",
  "status": "ready",
  "name": "Barre à deux étages",
  "terms": [
   "two-tier header",
   "utility bar"
  ],
  "parts": [
   {
    "fr": "barre pratique",
    "en": "utility bar",
    "sel": ".utile"
   },
   {
    "fr": "barre principale",
    "en": "main navbar",
    "sel": ".barre"
   },
   {
    "fr": "liens principaux",
    "en": "primary navigation",
    "sel": ".liens"
   }
  ],
  "what": "Une ligne fine pour les infos pratiques, une barre pour naviguer.",
  "use": "Commerce local, mairie, cabinet : horaires et téléphone comptent.",
  "avoid": "Remplir la ligne du haut avec des annonces.",
  "phone": "Seuls l’horaire et le téléphone restent sur la première ligne.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens, Entrée ouvre le menu, Échap le referme et rend le focus au bouton.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "haut",
    "label": "Hauteur de la barre",
    "type": "range",
    "min": 52,
    "max": 96,
    "step": 2,
    "default": 68,
    "unit": "px",
    "css": ".barre{min-height:$px}"
   },
   {
    "id": "fond",
    "label": "Fond de la barre",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Clair",
      "css": ""
     },
     {
      "value": "1",
      "label": "Sombre",
      "css": ".barre{background:var(--ui-text);color:var(--ui-surface)}.sq .barre .champ{color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".barre{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .barre .btn{background:var(--ui-accent-text);color:var(--ui-accent);border-color:transparent}.sq .barre .champ{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "actif",
    "label": "Page courante",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Soulignée",
      "css": ""
     },
     {
      "value": "1",
      "label": "Pleine",
      "css": ".sq .liens [aria-current]{background:var(--ui-text);color:var(--ui-surface);text-decoration:none;box-shadow:none}"
     },
     {
      "value": "2",
      "label": "En gras seulement",
      "css": ".sq .liens [aria-current]{text-decoration:none;box-shadow:none;background:none;font-weight:800}.sq .liens a:not([aria-current]){font-weight:400}"
     }
    ]
   }
  ],
  "vise": ".barre"
 },
 {
  "slug": "squelettes/nav-flottante",
  "family": "Barre de navigation",
  "status": "ready",
  "name": "Barre flottante",
  "terms": [
   "floating navbar"
  ],
  "parts": [
   {
    "fr": "barre flottante",
    "en": "floating navbar",
    "sel": ".barre"
   },
   {
    "fr": "conteneur arrondi",
    "en": "pill container",
    "sel": ".barre"
   },
   {
    "fr": "fond du premier écran",
    "en": "hero background",
    "sel": ".fond"
   }
  ],
  "what": "La barre se détache et flotte au-dessus d’un fond fort.",
  "use": "Page de lancement, portfolio, site très visuel.",
  "avoid": "Un fond blanc : la barre flotte sur rien.",
  "phone": "La barre garde ses marges, le menu s’ouvre en dessous.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens, Entrée ouvre le menu, Échap le referme et rend le focus au bouton.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "haut",
    "label": "Hauteur de la barre",
    "type": "range",
    "min": 52,
    "max": 96,
    "step": 2,
    "default": 60,
    "unit": "px",
    "css": ".barre{min-height:$px}"
   },
   {
    "id": "fond",
    "label": "Fond de la barre",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Clair",
      "css": ""
     },
     {
      "value": "1",
      "label": "Sombre",
      "css": ".barre{background:var(--ui-text);color:var(--ui-surface)}.sq .barre .champ{color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".barre{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .barre .btn{background:var(--ui-accent-text);color:var(--ui-accent);border-color:transparent}.sq .barre .champ{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "actif",
    "label": "Page courante",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Soulignée",
      "css": ""
     },
     {
      "value": "1",
      "label": "Pleine",
      "css": ".sq .liens [aria-current]{background:var(--ui-text);color:var(--ui-surface);text-decoration:none;box-shadow:none}"
     },
     {
      "value": "2",
      "label": "En gras seulement",
      "css": ".sq .liens [aria-current]{text-decoration:none;box-shadow:none;background:none;font-weight:800}.sq .liens a:not([aria-current]){font-weight:400}"
     }
    ]
   }
  ],
  "vise": ".barre"
 },
 {
  "slug": "squelettes/nav-ancres",
  "family": "Barre de navigation",
  "status": "ready",
  "name": "Barre de chapitres",
  "terms": [
   "scrollspy navbar",
   "in-page navigation"
  ],
  "parts": [
   {
    "fr": "barre collante",
    "en": "sticky header",
    "sel": ".barre"
   },
   {
    "fr": "liens de chapitre",
    "en": "anchor links",
    "sel": ".liens"
   },
   {
    "fr": "repère de lecture",
    "en": "scrollspy indicator",
    "sel": ".liens [aria-current], .som [aria-current]"
   }
  ],
  "what": "Une seconde ligne liste les parties de la page et marque celle qu’on lit.",
  "use": "Longue page unique : événement, formation, fiche produit.",
  "avoid": "Une page courte, ou des liens qui mènent ailleurs.",
  "phone": "La ligne défile du doigt, le chapitre courant reste visible.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens, Entrée ouvre le menu, Échap le referme et rend le focus au bouton.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "haut",
    "label": "Hauteur de la barre",
    "type": "range",
    "min": 52,
    "max": 96,
    "step": 2,
    "default": 68,
    "unit": "px",
    "css": ".barre{min-height:$px}"
   },
   {
    "id": "fond",
    "label": "Fond de la barre",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Clair",
      "css": ""
     },
     {
      "value": "1",
      "label": "Sombre",
      "css": ".barre{background:var(--ui-text);color:var(--ui-surface)}.sq .barre .champ{color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".barre{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .barre .btn{background:var(--ui-accent-text);color:var(--ui-accent);border-color:transparent}.sq .barre .champ{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "actif",
    "label": "Page courante",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Soulignée",
      "css": ""
     },
     {
      "value": "1",
      "label": "Pleine",
      "css": ".sq .liens [aria-current]{background:var(--ui-text);color:var(--ui-surface);text-decoration:none;box-shadow:none}"
     },
     {
      "value": "2",
      "label": "En gras seulement",
      "css": ".sq .liens [aria-current]{text-decoration:none;box-shadow:none;background:none;font-weight:800}.sq .liens a:not([aria-current]){font-weight:400}"
     }
    ]
   }
  ],
  "vise": ".barre"
 },
 {
  "slug": "squelettes/nav-onglets",
  "family": "Barre de navigation",
  "status": "ready",
  "name": "Barre d’application",
  "terms": [
   "app header with tabs"
  ],
  "parts": [
   {
    "fr": "fil d’Ariane",
    "en": "breadcrumb",
    "sel": ".logo"
   },
   {
    "fr": "onglets",
    "en": "tabs",
    "sel": ".onglets"
   },
   {
    "fr": "onglet actif",
    "en": "active tab",
    "sel": ".onglets [aria-current]"
   },
   {
    "fr": "cloche",
    "en": "notification bell",
    "sel": ".outils .rond"
   }
  ],
  "what": "Où je suis en haut, ce que je peux y faire en onglets dessous.",
  "use": "Outil métier avec un objet ouvert : projet, client, dossier.",
  "avoid": "Mélanger dans les onglets des pages sans rapport.",
  "phone": "Les onglets défilent, le fil se réduit au nom.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens, Entrée ouvre le menu, Échap le referme et rend le focus au bouton.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "haut",
    "label": "Hauteur de la barre",
    "type": "range",
    "min": 52,
    "max": 96,
    "step": 2,
    "default": 68,
    "unit": "px",
    "css": ".barre{min-height:$px}"
   },
   {
    "id": "fond",
    "label": "Fond de la barre",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Clair",
      "css": ""
     },
     {
      "value": "1",
      "label": "Sombre",
      "css": ".barre{background:var(--ui-text);color:var(--ui-surface)}.sq .barre .champ{color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".barre{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .barre .btn{background:var(--ui-accent-text);color:var(--ui-accent);border-color:transparent}.sq .barre .champ{color:var(--ui-text)}"
     }
    ]
   }
  ],
  "vise": ".barre"
 },
 {
  "slug": "squelettes/nav-plein-ecran",
  "family": "Barre de navigation",
  "status": "ready",
  "name": "Menu plein écran",
  "terms": [
   "fullscreen overlay menu"
  ],
  "parts": [
   {
    "fr": "bouton de menu",
    "en": "menu trigger",
    "sel": ".deplie, .btn.sec"
   },
   {
    "fr": "calque plein écran",
    "en": "fullscreen overlay",
    "sel": ".p1, [id=\"p1\"]"
   },
   {
    "fr": "bouton de fermeture",
    "en": "close button",
    "sel": "[id=\"p1\"] .btn"
   }
  ],
  "what": "Le menu recouvre tout et devient un moment à part.",
  "use": "Portfolio, architecte, marque avec peu de pages.",
  "avoid": "Un outil ou une boutique : cacher les liens coûte un clic à chaque fois.",
  "phone": "Identique : le menu est déjà pensé pour le téléphone.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens, Entrée ouvre le menu, Échap le referme et rend le focus au bouton.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "haut",
    "label": "Hauteur de la barre",
    "type": "range",
    "min": 52,
    "max": 96,
    "step": 2,
    "default": 68,
    "unit": "px",
    "css": ".barre{min-height:$px}"
   },
   {
    "id": "fond",
    "label": "Fond de la barre",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Clair",
      "css": ""
     },
     {
      "value": "1",
      "label": "Sombre",
      "css": ".barre{background:var(--ui-text);color:var(--ui-surface)}.sq .barre .champ{color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".barre{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .barre .btn{background:var(--ui-accent-text);color:var(--ui-accent);border-color:transparent}.sq .barre .champ{color:var(--ui-text)}"
     }
    ]
   }
  ],
  "vise": ".barre",
  "montre": ".scene .btn.sec"
 },
 {
  "slug": "squelettes/laterale-simple",
  "family": "Barre latérale",
  "status": "ready",
  "name": "Latérale simple",
  "terms": [
   "sidebar navigation"
  ],
  "parts": [
   {
    "fr": "barre latérale",
    "en": "sidebar",
    "sel": ".cote"
   },
   {
    "fr": "élément de menu",
    "en": "nav item",
    "sel": ".cote a:not([aria-current])"
   },
   {
    "fr": "élément actif",
    "en": "active item",
    "sel": ".cote [aria-current]"
   },
   {
    "fr": "zone de contenu",
    "en": "main content",
    "sel": ".page"
   }
  ],
  "what": "Une icône et un mot par ligne, la page courante en plein.",
  "use": "Outil de cinq à neuf sections.",
  "avoid": "Trois sections : une barre du haut suffit.",
  "phone": "Elle passe au-dessus du contenu, ou devient un tiroir ouvert par un bouton.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens dans l’ordre affiché ; la page courante porte aria-current.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "large",
    "label": "Largeur",
    "type": "range",
    "min": 180,
    "max": 340,
    "step": 10,
    "default": 230,
    "unit": "px",
    "css": ".appli{--cote:$px}"
   },
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Teinté",
      "css": ""
     },
     {
      "value": "1",
      "label": "Comme la page",
      "css": ".cote{background:var(--ui-surface);box-shadow:0 0 0 1.5px var(--ui-line)}"
     },
     {
      "value": "2",
      "label": "Sombre",
      "css": ".cote{background:var(--ui-text);color:var(--ui-surface)}.cote h3{color:inherit}.sq .cote [aria-current]{background:var(--ui-surface);color:var(--ui-text)}.cote .champ,.choix{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "ligne",
    "label": "Hauteur des lignes",
    "type": "range",
    "min": 40,
    "max": 60,
    "step": 2,
    "default": 44,
    "unit": "px",
    "css": ".sq .cote :is(nav a,.ligne,summary,label){min-height:$px}"
   },
   {
    "id": "ic",
    "label": "Icônes",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".cote nav svg{display:none}"
   },
   {
    "id": "cote",
    "label": "Côté",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Gauche",
      "css": ""
     },
     {
      "value": "1",
      "label": "Droite",
      "css": "@container (min-width:600px){.appli{grid-template-columns:1fr var(--cote,230px)}.cote{order:2}}"
     }
    ]
   }
  ],
  "vise": ".cote"
 },
 {
  "slug": "squelettes/laterale-icones",
  "family": "Barre latérale",
  "status": "ready",
  "name": "Rail d’icônes",
  "terms": [
   "navigation rail"
  ],
  "parts": [
   {
    "fr": "rail",
    "en": "navigation rail",
    "sel": ".cote"
   },
   {
    "fr": "icône légendée",
    "en": "icon with label",
    "sel": ".cote a"
   },
   {
    "fr": "élément actif",
    "en": "active item",
    "sel": ".cote [aria-current]"
   }
  ],
  "what": "Une colonne étroite, l’icône au-dessus de son mot.",
  "use": "Outil où l’espace de travail compte : carte, éditeur, messagerie.",
  "avoid": "Des icônes sans mot : personne ne les devine.",
  "phone": "Le rail devient une barre d’onglets.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens dans l’ordre affiché ; la page courante porte aria-current.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "large",
    "label": "Largeur",
    "type": "range",
    "min": 76,
    "max": 130,
    "step": 2,
    "default": 92,
    "unit": "px",
    "css": ".appli{--cote:$px}"
   },
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Teinté",
      "css": ""
     },
     {
      "value": "1",
      "label": "Comme la page",
      "css": ".cote{background:var(--ui-surface);box-shadow:0 0 0 1.5px var(--ui-line)}"
     },
     {
      "value": "2",
      "label": "Sombre",
      "css": ".cote{background:var(--ui-text);color:var(--ui-surface)}.cote h3{color:inherit}.sq .cote [aria-current]{background:var(--ui-surface);color:var(--ui-text)}.cote .champ,.choix{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "ligne",
    "label": "Hauteur des lignes",
    "type": "range",
    "min": 56,
    "max": 88,
    "step": 2,
    "default": 64,
    "unit": "px",
    "css": ".sq .rail nav a{min-height:$px}"
   },
   {
    "id": "cote",
    "label": "Côté",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Gauche",
      "css": ""
     },
     {
      "value": "1",
      "label": "Droite",
      "css": "@container (min-width:600px){.appli{grid-template-columns:1fr var(--cote,230px)}.cote{order:2}}"
     }
    ]
   }
  ],
  "vise": ".cote"
 },
 {
  "slug": "squelettes/laterale-repliable",
  "family": "Barre latérale",
  "status": "ready",
  "name": "Latérale repliable",
  "terms": [
   "collapsible sidebar"
  ],
  "parts": [
   {
    "fr": "barre repliable",
    "en": "collapsible sidebar",
    "sel": ".cote"
   },
   {
    "fr": "bouton de repli",
    "en": "collapse toggle",
    "sel": ".cote button"
   },
   {
    "fr": "mode réduit",
    "en": "mini variant",
    "sel": ".cote"
   }
  ],
  "what": "La personne choisit : des mots pour apprendre, des icônes pour gagner de la place.",
  "use": "Outil utilisé toute la journée.",
  "avoid": "Oublier son choix d’une visite à l’autre : enregistrez-le.",
  "phone": "Le même bouton ouvre et ferme la liste.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens dans l’ordre affiché ; la page courante porte aria-current.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "large",
    "label": "Largeur",
    "type": "range",
    "min": 180,
    "max": 340,
    "step": 10,
    "default": 230,
    "unit": "px",
    "css": ".appli{--cote:$px}"
   },
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Teinté",
      "css": ""
     },
     {
      "value": "1",
      "label": "Comme la page",
      "css": ".cote{background:var(--ui-surface);box-shadow:0 0 0 1.5px var(--ui-line)}"
     },
     {
      "value": "2",
      "label": "Sombre",
      "css": ".cote{background:var(--ui-text);color:var(--ui-surface)}.cote h3{color:inherit}.sq .cote [aria-current]{background:var(--ui-surface);color:var(--ui-text)}.cote .champ,.choix{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "ligne",
    "label": "Hauteur des lignes",
    "type": "range",
    "min": 40,
    "max": 60,
    "step": 2,
    "default": 44,
    "unit": "px",
    "css": ".sq .cote :is(nav a,.ligne,summary,label){min-height:$px}"
   },
   {
    "id": "cote",
    "label": "Côté",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Gauche",
      "css": ""
     },
     {
      "value": "1",
      "label": "Droite",
      "css": "@container (min-width:600px){.appli{grid-template-columns:1fr var(--cote,230px)}.cote{order:2}}"
     }
    ]
   }
  ],
  "vise": ".cote"
 },
 {
  "slug": "squelettes/laterale-groupes",
  "family": "Barre latérale",
  "status": "ready",
  "name": "Latérale à groupes",
  "terms": [
   "grouped sidebar"
  ],
  "parts": [
   {
    "fr": "titre de groupe",
    "en": "section label",
    "sel": ".cote h3, .cote p, .cote b"
   },
   {
    "fr": "groupe de liens",
    "en": "nav group",
    "sel": ".cote h3"
   },
   {
    "fr": "élément actif",
    "en": "active item",
    "sel": ".cote [aria-current]"
   }
  ],
  "what": "Les sections se rangent par fréquence ou par métier, sous un petit titre.",
  "use": "Plus de sept sections.",
  "avoid": "Des groupes d’un seul lien.",
  "phone": "Elle passe au-dessus du contenu, ou devient un tiroir ouvert par un bouton.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens dans l’ordre affiché ; la page courante porte aria-current.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "large",
    "label": "Largeur",
    "type": "range",
    "min": 180,
    "max": 340,
    "step": 10,
    "default": 230,
    "unit": "px",
    "css": ".appli{--cote:$px}"
   },
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Teinté",
      "css": ""
     },
     {
      "value": "1",
      "label": "Comme la page",
      "css": ".cote{background:var(--ui-surface);box-shadow:0 0 0 1.5px var(--ui-line)}"
     },
     {
      "value": "2",
      "label": "Sombre",
      "css": ".cote{background:var(--ui-text);color:var(--ui-surface)}.cote h3{color:inherit}.sq .cote [aria-current]{background:var(--ui-surface);color:var(--ui-text)}.cote .champ,.choix{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "ligne",
    "label": "Hauteur des lignes",
    "type": "range",
    "min": 40,
    "max": 60,
    "step": 2,
    "default": 44,
    "unit": "px",
    "css": ".sq .cote :is(nav a,.ligne,summary,label){min-height:$px}"
   },
   {
    "id": "ic",
    "label": "Icônes",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".cote nav svg{display:none}"
   },
   {
    "id": "cote",
    "label": "Côté",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Gauche",
      "css": ""
     },
     {
      "value": "1",
      "label": "Droite",
      "css": "@container (min-width:600px){.appli{grid-template-columns:1fr var(--cote,230px)}.cote{order:2}}"
     }
    ]
   }
  ],
  "vise": ".cote"
 },
 {
  "slug": "squelettes/laterale-arbre",
  "family": "Barre latérale",
  "status": "ready",
  "name": "Latérale en arbre",
  "terms": [
   "tree view sidebar"
  ],
  "parts": [
   {
    "fr": "arborescence",
    "en": "tree view",
    "sel": ".arbre"
   },
   {
    "fr": "dossier",
    "en": "tree node",
    "sel": ".arbre a"
   },
   {
    "fr": "chevron",
    "en": "disclosure chevron",
    "sel": "summary"
   }
  ],
  "what": "Des dossiers dans des dossiers, dépliés à la demande.",
  "use": "Documentation, notes, gestion de fichiers.",
  "avoid": "Plus de trois niveaux : ajoutez une recherche.",
  "phone": "Elle passe au-dessus du contenu, ou devient un tiroir ouvert par un bouton.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens dans l’ordre affiché ; la page courante porte aria-current.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "large",
    "label": "Largeur",
    "type": "range",
    "min": 180,
    "max": 340,
    "step": 10,
    "default": 230,
    "unit": "px",
    "css": ".appli{--cote:$px}"
   },
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Teinté",
      "css": ""
     },
     {
      "value": "1",
      "label": "Comme la page",
      "css": ".cote{background:var(--ui-surface);box-shadow:0 0 0 1.5px var(--ui-line)}"
     },
     {
      "value": "2",
      "label": "Sombre",
      "css": ".cote{background:var(--ui-text);color:var(--ui-surface)}.cote h3{color:inherit}.sq .cote [aria-current]{background:var(--ui-surface);color:var(--ui-text)}.cote .champ,.choix{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "ligne",
    "label": "Hauteur des lignes",
    "type": "range",
    "min": 40,
    "max": 60,
    "step": 2,
    "default": 44,
    "unit": "px",
    "css": ".sq .cote :is(nav a,.ligne,summary,label){min-height:$px}"
   },
   {
    "id": "cote",
    "label": "Côté",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Gauche",
      "css": ""
     },
     {
      "value": "1",
      "label": "Droite",
      "css": "@container (min-width:600px){.appli{grid-template-columns:1fr var(--cote,230px)}.cote{order:2}}"
     }
    ]
   }
  ],
  "vise": ".cote"
 },
 {
  "slug": "squelettes/laterale-double",
  "family": "Barre latérale",
  "status": "ready",
  "name": "Double latérale",
  "terms": [
   "two-level sidebar"
  ],
  "parts": [
   {
    "fr": "rail principal",
    "en": "primary rail",
    "sel": ".rail2"
   },
   {
    "fr": "panneau secondaire",
    "en": "secondary sidebar",
    "sel": ".cote > :last-child"
   },
   {
    "fr": "élément actif",
    "en": "active item",
    "sel": ".cote [aria-current]"
   }
  ],
  "what": "Une première colonne choisit l’espace, la seconde ses pages.",
  "use": "Messagerie d’équipe, suite de plusieurs outils.",
  "avoid": "Un outil avec un seul espace.",
  "phone": "Une colonne à la fois, avec un retour.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens dans l’ordre affiché ; la page courante porte aria-current.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "large",
    "label": "Largeur",
    "type": "range",
    "min": 180,
    "max": 340,
    "step": 10,
    "default": 270,
    "unit": "px",
    "css": ".appli{--cote:$px}"
   },
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Teinté",
      "css": ""
     },
     {
      "value": "1",
      "label": "Comme la page",
      "css": ".cote{background:var(--ui-surface);box-shadow:0 0 0 1.5px var(--ui-line)}"
     },
     {
      "value": "2",
      "label": "Sombre",
      "css": ".cote{background:var(--ui-text);color:var(--ui-surface)}.cote h3{color:inherit}.sq .cote [aria-current]{background:var(--ui-surface);color:var(--ui-text)}.cote .champ,.choix{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "ligne",
    "label": "Hauteur des lignes",
    "type": "range",
    "min": 40,
    "max": 60,
    "step": 2,
    "default": 44,
    "unit": "px",
    "css": ".sq .cote :is(nav a,.ligne,summary,label){min-height:$px}"
   },
   {
    "id": "cote",
    "label": "Côté",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Gauche",
      "css": ""
     },
     {
      "value": "1",
      "label": "Droite",
      "css": "@container (min-width:600px){.appli{grid-template-columns:1fr var(--cote,230px)}.cote{order:2}}"
     }
    ]
   }
  ],
  "vise": ".cote"
 },
 {
  "slug": "squelettes/laterale-espaces",
  "family": "Barre latérale",
  "status": "ready",
  "name": "Latérale avec choix d’espace",
  "terms": [
   "workspace switcher sidebar"
  ],
  "parts": [
   {
    "fr": "sélecteur d’espace",
    "en": "workspace switcher",
    "sel": ".espace"
   },
   {
    "fr": "liens principaux",
    "en": "primary navigation",
    "sel": ".cote nav"
   },
   {
    "fr": "menu du compte",
    "en": "account menu",
    "sel": ".cote .ligne.bas"
   }
  ],
  "what": "En haut, l’espace de travail ; en bas, le compte.",
  "use": "Service où une personne gère plusieurs clients ou équipes.",
  "avoid": "Un seul espace par personne.",
  "phone": "Elle passe au-dessus du contenu, ou devient un tiroir ouvert par un bouton.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens dans l’ordre affiché ; la page courante porte aria-current.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "large",
    "label": "Largeur",
    "type": "range",
    "min": 180,
    "max": 340,
    "step": 10,
    "default": 230,
    "unit": "px",
    "css": ".appli{--cote:$px}"
   },
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Teinté",
      "css": ""
     },
     {
      "value": "1",
      "label": "Comme la page",
      "css": ".cote{background:var(--ui-surface);box-shadow:0 0 0 1.5px var(--ui-line)}"
     },
     {
      "value": "2",
      "label": "Sombre",
      "css": ".cote{background:var(--ui-text);color:var(--ui-surface)}.cote h3{color:inherit}.sq .cote [aria-current]{background:var(--ui-surface);color:var(--ui-text)}.cote .champ,.choix{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "ligne",
    "label": "Hauteur des lignes",
    "type": "range",
    "min": 40,
    "max": 60,
    "step": 2,
    "default": 56,
    "unit": "px",
    "css": ".sq .cote :is(nav a,.ligne,summary,label){min-height:$px}"
   },
   {
    "id": "cote",
    "label": "Côté",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Gauche",
      "css": ""
     },
     {
      "value": "1",
      "label": "Droite",
      "css": "@container (min-width:600px){.appli{grid-template-columns:1fr var(--cote,230px)}.cote{order:2}}"
     }
    ]
   }
  ],
  "vise": ".cote"
 },
 {
  "slug": "squelettes/laterale-filtres",
  "family": "Barre latérale",
  "status": "ready",
  "name": "Latérale de filtres",
  "terms": [
   "filter sidebar",
   "faceted navigation"
  ],
  "parts": [
   {
    "fr": "filtres à facettes",
    "en": "faceted filters",
    "sel": ".cote"
   },
   {
    "fr": "groupe de filtres",
    "en": "filter group",
    "sel": "fieldset, details"
   },
   {
    "fr": "remise à zéro",
    "en": "clear all",
    "sel": ".cote .btn"
   },
   {
    "fr": "grille de résultats",
    "en": "results grid",
    "sel": ".gri"
   }
  ],
  "what": "Les critères à gauche, les résultats à droite, le tri immédiat.",
  "use": "Catalogue, annonces, annuaire.",
  "avoid": "Moins de vingt résultats.",
  "phone": "Les filtres s’ouvrent en feuille, avec le nombre de résultats sur le bouton.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens dans l’ordre affiché ; la page courante porte aria-current.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "large",
    "label": "Largeur",
    "type": "range",
    "min": 180,
    "max": 340,
    "step": 10,
    "default": 230,
    "unit": "px",
    "css": ".appli{--cote:$px}"
   },
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Teinté",
      "css": ""
     },
     {
      "value": "1",
      "label": "Comme la page",
      "css": ".cote{background:var(--ui-surface);box-shadow:0 0 0 1.5px var(--ui-line)}"
     },
     {
      "value": "2",
      "label": "Sombre",
      "css": ".cote{background:var(--ui-text);color:var(--ui-surface)}.cote h3{color:inherit}.sq .cote [aria-current]{background:var(--ui-surface);color:var(--ui-text)}.cote .champ,.choix{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "ligne",
    "label": "Hauteur des lignes",
    "type": "range",
    "min": 40,
    "max": 60,
    "step": 2,
    "default": 44,
    "unit": "px",
    "css": ".sq .cote :is(nav a,.ligne,summary,label){min-height:$px}"
   },
   {
    "id": "cote",
    "label": "Côté",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Gauche",
      "css": ""
     },
     {
      "value": "1",
      "label": "Droite",
      "css": "@container (min-width:600px){.appli{grid-template-columns:1fr var(--cote,230px)}.cote{order:2}}"
     }
    ]
   }
  ],
  "vise": ".cote"
 },
 {
  "slug": "squelettes/laterale-sommaire",
  "family": "Barre latérale",
  "status": "ready",
  "name": "Sommaire de lecture",
  "terms": [
   "table of contents sidebar"
  ],
  "parts": [
   {
    "fr": "sommaire",
    "en": "table of contents",
    "sel": ".som"
   },
   {
    "fr": "repère de lecture",
    "en": "scrollspy indicator",
    "sel": ".som [aria-current]"
   },
   {
    "fr": "colonne de lecture",
    "en": "article column",
    "sel": ".page"
   }
  ],
  "what": "Les titres de l’article, avec un repère sur la partie lue.",
  "use": "Guide, documentation, article long.",
  "avoid": "Un texte qui tient sur deux écrans.",
  "phone": "Un bouton « Sommaire » le déplie en haut de l’article.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens dans l’ordre affiché ; la page courante porte aria-current.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "large",
    "label": "Largeur",
    "type": "range",
    "min": 180,
    "max": 340,
    "step": 10,
    "default": 230,
    "unit": "px",
    "css": ".appli{--cote:$px}"
   },
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Teinté",
      "css": ""
     },
     {
      "value": "1",
      "label": "Comme la page",
      "css": ".cote{background:var(--ui-surface);box-shadow:0 0 0 1.5px var(--ui-line)}"
     },
     {
      "value": "2",
      "label": "Sombre",
      "css": ".cote{background:var(--ui-text);color:var(--ui-surface)}.cote h3{color:inherit}.sq .cote [aria-current]{background:var(--ui-surface);color:var(--ui-text)}.cote .champ,.choix{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "ligne",
    "label": "Hauteur des lignes",
    "type": "range",
    "min": 40,
    "max": 60,
    "step": 2,
    "default": 44,
    "unit": "px",
    "css": ".sq .cote :is(nav a,.ligne,summary,label){min-height:$px}"
   },
   {
    "id": "cote",
    "label": "Côté",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Gauche",
      "css": ""
     },
     {
      "value": "1",
      "label": "Droite",
      "css": "@container (min-width:600px){.appli{grid-template-columns:1fr var(--cote,230px)}.cote{order:2}}"
     }
    ]
   }
  ],
  "vise": ".cote"
 },
 {
  "slug": "squelettes/laterale-inspecteur",
  "family": "Barre latérale",
  "status": "ready",
  "name": "Inspecteur à droite",
  "terms": [
   "inspector panel",
   "properties sidebar"
  ],
  "parts": [
   {
    "fr": "inspecteur",
    "en": "inspector panel",
    "sel": ".cote"
   },
   {
    "fr": "espace de travail",
    "en": "canvas",
    "sel": ".page"
   },
   {
    "fr": "cadre de sélection",
    "en": "selection outline",
    "sel": ".sel"
   },
   {
    "fr": "propriété",
    "en": "property field",
    "sel": ".cote label"
   }
  ],
  "what": "À gauche ce que l’on fait, à droite les réglages de ce qui est choisi.",
  "use": "Éditeur, plan, gestion de fiches.",
  "avoid": "Afficher des réglages qui ne concernent pas la sélection.",
  "phone": "Les réglages montent en feuille depuis le bas.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Tab parcourt les liens dans l’ordre affiché ; la page courante porte aria-current.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "large",
    "label": "Largeur",
    "type": "range",
    "min": 180,
    "max": 340,
    "step": 10,
    "default": 260,
    "unit": "px",
    "css": "@container (min-width:600px){.insp{grid-template-columns:1fr $px}}"
   },
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Teinté",
      "css": ""
     },
     {
      "value": "1",
      "label": "Comme la page",
      "css": ".cote{background:var(--ui-surface);box-shadow:0 0 0 1.5px var(--ui-line)}"
     },
     {
      "value": "2",
      "label": "Sombre",
      "css": ".cote{background:var(--ui-text);color:var(--ui-surface)}.cote h3{color:inherit}.sq .cote [aria-current]{background:var(--ui-surface);color:var(--ui-text)}.cote .champ,.choix{color:var(--ui-text)}"
     }
    ]
   },
   {
    "id": "ligne",
    "label": "Hauteur des lignes",
    "type": "range",
    "min": 40,
    "max": 60,
    "step": 2,
    "default": 44,
    "unit": "px",
    "css": ".sq .cote :is(nav a,.ligne,summary,label){min-height:$px}"
   }
  ],
  "vise": ".cote"
 },
 {
  "slug": "squelettes/mobile-onglets",
  "family": "Navigation mobile",
  "status": "ready",
  "name": "Onglets du bas",
  "terms": [
   "bottom tab bar"
  ],
  "parts": [
   {
    "fr": "barre d’onglets",
    "en": "bottom tab bar",
    "sel": ".bas"
   },
   {
    "fr": "onglet actif",
    "en": "active tab",
    "sel": ".bas [aria-current]"
   },
   {
    "fr": "pastille de compteur",
    "en": "badge",
    "sel": "[data-vers=favoris]"
   }
  ],
  "what": "Quatre destinations toujours sous le pouce, et chacune ouvre son écran.",
  "use": "Application à trois, quatre ou cinq sections.",
  "avoid": "Six sections, ou une action déguisée en onglet.",
  "phone": "Conçue pour le pouce. À partir de 700 px, remplacez-la par une barre du haut ou latérale.",
  "reduced": "Les écrans changent d’un coup, sans glissement.",
  "keyboard": "Tab et Entrée suffisent ; Échap referme ce qui est ouvert et rend le focus au bouton d’origine.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Écran complet et fonctionnel. Remplacez les textes, les images et les données d’exemple par les vôtres."
  },
  "controls": [
   {
    "id": "mots",
    "label": "Mots sous les icônes",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".sq .bas button{font-size:0;gap:0}"
   },
   {
    "id": "forme",
    "label": "Forme de la barre",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Collée au bas",
      "css": ""
     },
     {
      "value": "1",
      "label": "Flottante",
      "css": ".sq .bas{margin:0 14px 16px;padding:7px;border:0;border-radius:26px;box-shadow:0 12px 30px rgb(20 10 30/.24)}"
     },
     {
      "value": "2",
      "label": "Sombre",
      "css": ".sq .bas{background:var(--ui-text);border:0}.sq .bas button{color:var(--ui-on-text)}.sq .bas [aria-current]{color:var(--ui-text);background:var(--ui-surface)}"
     }
    ]
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ],
  "ecran": "telephone",
  "vise": ".bas"
 },
 {
  "slug": "squelettes/mobile-action-centrale",
  "family": "Navigation mobile",
  "status": "ready",
  "name": "Onglets avec action centrale",
  "terms": [
   "bottom bar with center action"
  ],
  "parts": [
   {
    "fr": "bouton central",
    "en": "center action button",
    "sel": ".plus"
   },
   {
    "fr": "barre d’onglets",
    "en": "bottom tab bar",
    "sel": ".bas"
   },
   {
    "fr": "onglet actif",
    "en": "active tab",
    "sel": ".bas [aria-current]"
   }
  ],
  "what": "L’action la plus fréquente sort du rang, au centre. Ici, elle ajoute vraiment un plat.",
  "use": "On vient pour créer : note, annonce, course, photo.",
  "avoid": "On vient surtout pour lire.",
  "phone": "Conçue pour le pouce. À partir de 700 px, remplacez-la par une barre du haut ou latérale.",
  "reduced": "Les écrans changent d’un coup, sans glissement.",
  "keyboard": "Tab et Entrée suffisent ; Échap referme ce qui est ouvert et rend le focus au bouton d’origine.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Écran complet et fonctionnel. Remplacez les textes, les images et les données d’exemple par les vôtres."
  },
  "controls": [
   {
    "id": "mots",
    "label": "Mots sous les icônes",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".sq .bas button{font-size:0;gap:0}"
   },
   {
    "id": "forme",
    "label": "Forme de la barre",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Collée au bas",
      "css": ""
     },
     {
      "value": "1",
      "label": "Flottante",
      "css": ".sq .bas{margin:0 14px 16px;padding:7px;border:0;border-radius:26px;box-shadow:0 12px 30px rgb(20 10 30/.24)}"
     },
     {
      "value": "2",
      "label": "Sombre",
      "css": ".sq .bas{background:var(--ui-text);border:0}.sq .bas button{color:var(--ui-on-text)}.sq .bas [aria-current]{color:var(--ui-text);background:var(--ui-surface)}"
     }
    ]
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ],
  "ecran": "telephone",
  "vise": ".plus"
 },
 {
  "slug": "squelettes/mobile-tiroir",
  "family": "Navigation mobile",
  "status": "ready",
  "name": "Tiroir latéral",
  "terms": [
   "navigation drawer",
   "hamburger menu"
  ],
  "parts": [
   {
    "fr": "bouton de menu",
    "en": "hamburger button",
    "sel": "#menu"
   },
   {
    "fr": "tiroir",
    "en": "navigation drawer",
    "sel": "dialog"
   },
   {
    "fr": "entrée active",
    "en": "active item",
    "sel": "dialog [aria-current]"
   }
  ],
  "what": "Un bouton Menu fait glisser la liste depuis le bord ; on la repousse du doigt.",
  "use": "Beaucoup de sections, visitées rarement.",
  "avoid": "Les sections de tous les jours : cachées, elles sont oubliées.",
  "phone": "Conçue pour le pouce. À partir de 700 px, remplacez-la par une barre du haut ou latérale.",
  "reduced": "Les écrans changent d’un coup, sans glissement.",
  "keyboard": "Tab et Entrée suffisent ; Échap referme ce qui est ouvert et rend le focus au bouton d’origine.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Écran complet et fonctionnel. Remplacez les textes, les images et les données d’exemple par les vôtres."
  },
  "controls": [
   {
    "id": "taille",
    "label": "Largeur du tiroir",
    "type": "range",
    "min": 64,
    "max": 92,
    "step": 2,
    "default": 82,
    "unit": "%",
    "css": "dialog{width:$%}"
   },
   {
    "id": "voile",
    "label": "Voile derrière",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Moyen",
      "css": ""
     },
     {
      "value": "1",
      "label": "Léger",
      "css": "dialog::backdrop{background:rgb(10 8 16/.25)}"
     },
     {
      "value": "2",
      "label": "Fort",
      "css": "dialog::backdrop{background:rgb(10 8 16/.86)}"
     }
    ]
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ],
  "ecran": "telephone",
  "vise": "dialog",
  "montre": "#menu"
 },
 {
  "slug": "squelettes/mobile-plein-ecran",
  "family": "Navigation mobile",
  "status": "ready",
  "name": "Menu plein écran",
  "terms": [
   "fullscreen mobile menu"
  ],
  "parts": [
   {
    "fr": "bouton de menu",
    "en": "menu trigger",
    "sel": "#menu"
   },
   {
    "fr": "calque plein écran",
    "en": "fullscreen overlay",
    "sel": "dialog"
   },
   {
    "fr": "infos pratiques",
    "en": "contact details",
    "sel": "dialog p"
   }
  ],
  "what": "De grands mots, puis les infos pratiques. Chaque mot change la page.",
  "use": "Site vitrine de quatre à six pages.",
  "avoid": "Une application ouverte dix fois par jour.",
  "phone": "Conçue pour le pouce. À partir de 700 px, remplacez-la par une barre du haut ou latérale.",
  "reduced": "Les écrans changent d’un coup, sans glissement.",
  "keyboard": "Tab et Entrée suffisent ; Échap referme ce qui est ouvert et rend le focus au bouton d’origine.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Écran complet et fonctionnel. Remplacez les textes, les images et les données d’exemple par les vôtres."
  },
  "controls": [
   {
    "id": "mots",
    "label": "Taille des mots",
    "type": "range",
    "min": 34,
    "max": 58,
    "step": 2,
    "default": 48,
    "unit": "px",
    "css": ".sq dialog nav button{font-size:$px}"
   },
   {
    "id": "fond",
    "label": "Fond du menu",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Sombre",
      "css": ""
     },
     {
      "value": "1",
      "label": "Couleur",
      "css": ".sq dialog,.sq dialog nav [aria-current]{background:var(--ui-accent);color:var(--ui-accent-text)}.sq dialog nav [aria-current]{text-decoration:underline;text-decoration-thickness:4px}"
     },
     {
      "value": "2",
      "label": "Clair",
      "css": ".sq dialog{background:var(--ui-surface);color:var(--ui-text)}.sq dialog nav [aria-current]{color:var(--ui-accent)}.sq dialog .ouvrir{background:var(--ui-text);color:var(--ui-on-text)}"
     }
    ]
   },
   {
    "id": "infos",
    "label": "Infos pratiques",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": "dialog p{visibility:hidden}"
   }
  ],
  "ecran": "telephone",
  "vise": "dialog",
  "montre": "#menu"
 },
 {
  "slug": "squelettes/mobile-feuille",
  "family": "Navigation mobile",
  "status": "ready",
  "name": "Feuille du bas",
  "terms": [
   "bottom sheet navigation"
  ],
  "parts": [
   {
    "fr": "bouton d’ouverture",
    "en": "sheet trigger",
    "sel": "#menu"
   },
   {
    "fr": "feuille du bas",
    "en": "bottom sheet",
    "sel": "dialog"
   },
   {
    "fr": "poignée",
    "en": "drag handle",
    "sel": ".poignee"
   }
  ],
  "what": "Le menu monte du bas, là où le pouce se trouve déjà. On la tire pour la fermer.",
  "use": "Sections nombreuses sur grand téléphone.",
  "avoid": "Une feuille plus haute que l’écran.",
  "phone": "Conçue pour le pouce. À partir de 700 px, remplacez-la par une barre du haut ou latérale.",
  "reduced": "Les écrans changent d’un coup, sans glissement.",
  "keyboard": "Tab et Entrée suffisent ; Échap referme ce qui est ouvert et rend le focus au bouton d’origine.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Écran complet et fonctionnel. Remplacez les textes, les images et les données d’exemple par les vôtres."
  },
  "controls": [
   {
    "id": "taille",
    "label": "Hauteur des lignes",
    "type": "range",
    "min": 60,
    "max": 96,
    "step": 2,
    "default": 76,
    "unit": "px",
    "css": ".sq dialog nav button{min-height:$px}"
   },
   {
    "id": "voile",
    "label": "Voile derrière",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Moyen",
      "css": ""
     },
     {
      "value": "1",
      "label": "Léger",
      "css": "dialog::backdrop{background:rgb(10 8 16/.25)}"
     },
     {
      "value": "2",
      "label": "Fort",
      "css": "dialog::backdrop{background:rgb(10 8 16/.86)}"
     }
    ]
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ],
  "ecran": "telephone",
  "vise": "dialog",
  "montre": "#menu"
 },
 {
  "slug": "squelettes/mobile-niveaux",
  "family": "Navigation mobile",
  "status": "ready",
  "name": "Liste à niveaux",
  "terms": [
   "drill-down navigation"
  ],
  "parts": [
   {
    "fr": "liste à niveaux",
    "en": "drill-down list",
    "sel": ".niveaux"
   },
   {
    "fr": "chevron",
    "en": "disclosure chevron",
    "sel": ".niveaux svg"
   },
   {
    "fr": "bouton de retour",
    "en": "back button",
    "sel": "header"
   }
  ],
  "what": "Un niveau par écran, un retour clair, jamais de menu dans le menu.",
  "use": "Boutique ou administration à plusieurs niveaux.",
  "avoid": "Un seul niveau : montrez tout.",
  "phone": "Conçue pour le pouce. À partir de 700 px, remplacez-la par une barre du haut ou latérale.",
  "reduced": "Les écrans changent d’un coup, sans glissement.",
  "keyboard": "Tab et Entrée suffisent ; Échap referme ce qui est ouvert et rend le focus au bouton d’origine.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Écran complet et fonctionnel. Remplacez les textes, les images et les données d’exemple par les vôtres."
  },
  "controls": [
   {
    "id": "ligne",
    "label": "Hauteur des lignes",
    "type": "range",
    "min": 54,
    "max": 96,
    "step": 2,
    "default": 76,
    "unit": "px",
    "css": ".sq .niveaux button{min-height:$px}"
   },
   {
    "id": "traits",
    "label": "Traits entre les lignes",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".niveaux li+li{border:0}"
   }
  ],
  "ecran": "telephone",
  "vise": ".niveaux"
 },
 {
  "slug": "squelettes/mobile-onglets-haut",
  "family": "Navigation mobile",
  "status": "ready",
  "name": "Onglets qui défilent",
  "terms": [
   "scrollable tabs"
  ],
  "parts": [
   {
    "fr": "onglets défilants",
    "en": "scrollable tabs",
    "sel": ".rubriques"
   },
   {
    "fr": "repère actif",
    "en": "active indicator",
    "sel": ".rubriques [aria-selected=true]"
   },
   {
    "fr": "volet",
    "en": "tab panel",
    "sel": ".volets"
   }
  ],
  "what": "Des rubriques du même rang : on touche le mot ou on fait glisser la page.",
  "use": "Presse, menu de restaurant, catalogue.",
  "avoid": "Des sections sans lien entre elles.",
  "phone": "Conçue pour le pouce. À partir de 700 px, remplacez-la par une barre du haut ou latérale.",
  "reduced": "Les écrans changent d’un coup, sans glissement.",
  "keyboard": "Flèches gauche et droite entre les rubriques, Début et Fin aux extrémités, Tab pour entrer dans la page.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Écran complet et fonctionnel. Remplacez les textes, les images et les données d’exemple par les vôtres."
  },
  "controls": [
   {
    "id": "actif",
    "label": "Rubrique courante",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Trait",
      "css": ""
     },
     {
      "value": "1",
      "label": "Pastille",
      "css": ".sq .rubriques{box-shadow:none;padding-block:6px}.sq .rubriques button{min-height:46px;padding:0 16px;border-radius:23px}.sq .rubriques [aria-selected=true]{box-shadow:none;background:var(--ui-text);color:var(--ui-on-text)}"
     }
    ]
   },
   {
    "id": "taille",
    "label": "Taille des mots",
    "type": "range",
    "min": 15,
    "max": 24,
    "step": 1,
    "default": 18,
    "unit": "px",
    "css": ".sq .rubriques button{font-size:$px}"
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ],
  "ecran": "telephone",
  "vise": ".rubriques"
 },
 {
  "slug": "squelettes/mobile-recherche",
  "family": "Navigation mobile",
  "status": "ready",
  "name": "Recherche en premier",
  "terms": [
   "search-first mobile"
  ],
  "parts": [
   {
    "fr": "recherche",
    "en": "search bar",
    "sel": ".barre form"
   },
   {
    "fr": "raccourcis",
    "en": "saved places",
    "sel": ".raccourcis"
   },
   {
    "fr": "carte",
    "en": "map view",
    "sel": ".carte"
   },
   {
    "fr": "fiche du lieu",
    "en": "place card",
    "sel": ".lieu"
   }
  ],
  "what": "Un champ, des raccourcis : la personne sait déjà ce qu’elle veut. La carte suit son choix.",
  "use": "Trajet, livraison, annuaire.",
  "avoid": "La personne vient flâner sans idée précise.",
  "phone": "Conçue pour le pouce. À partir de 700 px, remplacez-la par une barre du haut ou latérale.",
  "reduced": "Les écrans changent d’un coup, sans glissement.",
  "keyboard": "Tapez, choisissez avec les flèches, validez avec Entrée ; Échap vide le champ.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Écran complet et fonctionnel. Remplacez les textes, les images et les données d’exemple par les vôtres."
  },
  "controls": [
   {
    "id": "taille",
    "label": "Hauteur du champ",
    "type": "range",
    "min": 52,
    "max": 84,
    "step": 2,
    "default": 64,
    "unit": "px",
    "css": ".sq .barre form{min-height:$px}"
   },
   {
    "id": "raccourcis",
    "label": "Raccourcis",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".raccourcis{display:none}"
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ],
  "ecran": "telephone",
  "vise": ".barre form"
 },
 {
  "slug": "squelettes/mobile-bouton-flottant",
  "family": "Navigation mobile",
  "status": "ready",
  "name": "Bouton flottant",
  "terms": [
   "floating action button",
   "speed dial"
  ],
  "parts": [
   {
    "fr": "bouton flottant",
    "en": "floating action button (FAB)",
    "sel": ".gros"
   },
   {
    "fr": "menu d’actions",
    "en": "speed dial",
    "sel": ".actions"
   }
  ],
  "what": "Une action unique flotte au-dessus du contenu et en ouvre trois. Chacune ajoute un souvenir.",
  "use": "Créer est le geste principal, dans une liste longue.",
  "avoid": "Le bouton cache le dernier élément : laissez de la marge en bas.",
  "phone": "Conçue pour le pouce. À partir de 700 px, remplacez-la par une barre du haut ou latérale.",
  "reduced": "Les écrans changent d’un coup, sans glissement.",
  "keyboard": "Tab et Entrée suffisent ; Échap referme ce qui est ouvert et rend le focus au bouton d’origine.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Écran complet et fonctionnel. Remplacez les textes, les images et les données d’exemple par les vôtres."
  },
  "controls": [
   {
    "id": "cote",
    "label": "Côté du bouton",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Droite",
      "css": ""
     },
     {
      "value": "1",
      "label": "Gauche",
      "css": ".flot{right:auto;left:18px;justify-items:start}.actions{justify-items:start}"
     },
     {
      "value": "2",
      "label": "Centre",
      "css": ".flot{right:0;left:0;justify-items:center}.actions{justify-items:center}"
     }
    ]
   },
   {
    "id": "taille",
    "label": "Taille du bouton",
    "type": "range",
    "min": 56,
    "max": 92,
    "step": 4,
    "default": 72,
    "unit": "px",
    "css": ".sq .gros{width:$px;height:$px}"
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ],
  "ecran": "telephone",
  "vise": ".flot",
  "montre": "#gros"
 },
 {
  "slug": "squelettes/mobile-detail",
  "family": "Navigation mobile",
  "status": "ready",
  "name": "Écran de détail",
  "terms": [
   "detail screen app bar"
  ],
  "parts": [
   {
    "fr": "action collée en bas",
    "en": "sticky bottom CTA",
    "sel": ".collee"
   },
   {
    "fr": "bouton de retour",
    "en": "back button",
    "sel": "#retour"
   },
   {
    "fr": "photo d’ouverture",
    "en": "hero image",
    "sel": ".photo"
   },
   {
    "fr": "sélecteur de quantité",
    "en": "stepper",
    "sel": ".places"
   }
  ],
  "what": "Retour en haut, action et prix en bas : la barre d’onglets disparaît, on ne pense plus qu’à ce choix.",
  "use": "Fiche produit, réservation, profil.",
  "avoid": "Garder les onglets sous le bouton : deux barres se disputent le pouce.",
  "phone": "Conçue pour le pouce. À partir de 700 px, remplacez-la par une barre du haut ou latérale.",
  "reduced": "Les écrans changent d’un coup, sans glissement.",
  "keyboard": "Tab et Entrée suffisent ; Échap referme ce qui est ouvert et rend le focus au bouton d’origine.",
  "code": {
   "css": "style.css",
   "js": "script.js",
   "note": "Écran complet et fonctionnel. Remplacez les textes, les images et les données d’exemple par les vôtres."
  },
  "controls": [
   {
    "id": "photo",
    "label": "Arrondi du panneau",
    "type": "range",
    "min": 0,
    "max": 48,
    "step": 2,
    "default": 34,
    "unit": "px",
    "css": ".infos{border-radius:$px $px 0 0}"
   },
   {
    "id": "fav",
    "label": "Bouton favori",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": "#coeur{visibility:hidden}"
   },
   {
    "id": "accent",
    "label": "Couleur de l’action",
    "type": "accent",
    "default": "default"
   }
  ],
  "ecran": "telephone",
  "vise": ".collee"
 },
 {
  "slug": "squelettes/pied-minimal",
  "family": "Pied de page",
  "status": "ready",
  "name": "Pied minimal",
  "terms": [
   "minimal footer"
  ],
  "parts": [
   {
    "fr": "nom",
    "en": "wordmark",
    "sel": ".logo, .nomgeant"
   },
   {
    "fr": "liens légaux",
    "en": "legal links",
    "sel": ".fine"
   }
  ],
  "what": "Une ligne : qui, comment écrire, le cadre légal.",
  "use": "Page unique, application, page de paiement.",
  "avoid": "Un site de plus de dix pages.",
  "phone": "Tout passe sur une colonne, les liens gardent une hauteur confortable pour le doigt.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Balise footer, liens dans l’ordre des colonnes, focus visible sur fond sombre.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Sombre",
      "css": ""
     },
     {
      "value": "1",
      "label": "Clair",
      "css": ".pied{background:var(--ui-bg);color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".pied{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .pied .btn{background:var(--ui-accent-text);color:var(--ui-accent)}"
     }
    ]
   },
   {
    "id": "air",
    "label": "Hauteur libre",
    "type": "range",
    "min": 0,
    "max": 120,
    "step": 8,
    "default": 22,
    "unit": "px",
    "css": ".pied{padding-block:$px}"
   }
  ]
 },
 {
  "slug": "squelettes/pied-colonnes",
  "family": "Pied de page",
  "status": "ready",
  "name": "Pied en colonnes",
  "terms": [
   "multi-column footer",
   "sitemap footer"
  ],
  "parts": [
   {
    "fr": "bloc de marque",
    "en": "brand block",
    "sel": ".cols > :first-child"
   },
   {
    "fr": "colonnes de liens",
    "en": "link columns",
    "sel": ".cols"
   },
   {
    "fr": "ligne légale",
    "en": "legal bar",
    "sel": ".fine"
   }
  ],
  "what": "Les pages rangées par thème, pour qui n’a pas trouvé plus haut.",
  "use": "Site de dix pages ou plus.",
  "avoid": "Répéter le menu du haut à l’identique.",
  "phone": "Tout passe sur une colonne, les liens gardent une hauteur confortable pour le doigt.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Balise footer, liens dans l’ordre des colonnes, focus visible sur fond sombre.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Sombre",
      "css": ""
     },
     {
      "value": "1",
      "label": "Clair",
      "css": ".pied{background:var(--ui-bg);color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".pied{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .pied .btn{background:var(--ui-accent-text);color:var(--ui-accent)}"
     }
    ]
   },
   {
    "id": "air",
    "label": "Hauteur libre",
    "type": "range",
    "min": 0,
    "max": 120,
    "step": 8,
    "default": 55,
    "unit": "px",
    "css": ".pied{padding-block:$px}"
   },
   {
    "id": "trait",
    "label": "Trait au-dessus du cadre légal",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".pied .fine{border:0}"
   }
  ]
 },
 {
  "slug": "squelettes/pied-appel",
  "family": "Pied de page",
  "status": "ready",
  "name": "Pied avec dernier appel",
  "terms": [
   "CTA footer"
  ],
  "parts": [
   {
    "fr": "dernier appel",
    "en": "closing CTA",
    "sel": ".appel"
   },
   {
    "fr": "ligne légale",
    "en": "legal bar",
    "sel": ".fine"
   }
  ],
  "what": "La page se termine par une invitation, pas par une liste de liens.",
  "use": "Site vitrine, page de vente.",
  "avoid": "La même phrase que le hero, mot pour mot.",
  "phone": "Tout passe sur une colonne, les liens gardent une hauteur confortable pour le doigt.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Balise footer, liens dans l’ordre des colonnes, focus visible sur fond sombre.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Sombre",
      "css": ""
     },
     {
      "value": "1",
      "label": "Clair",
      "css": ".pied{background:var(--ui-bg);color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".pied{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .pied .btn{background:var(--ui-accent-text);color:var(--ui-accent)}"
     }
    ]
   },
   {
    "id": "air",
    "label": "Hauteur libre",
    "type": "range",
    "min": 0,
    "max": 120,
    "step": 8,
    "default": 55,
    "unit": "px",
    "css": ".pied{padding-block:$px}"
   },
   {
    "id": "titre",
    "label": "Taille du titre",
    "type": "range",
    "min": 22,
    "max": 90,
    "step": 2,
    "default": 60,
    "unit": "px",
    "css": ".pied h2{font-size:min($px,11cqi)}"
   },
   {
    "id": "trait",
    "label": "Trait au-dessus du cadre légal",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".pied .fine{border:0}"
   }
  ]
 },
 {
  "slug": "squelettes/pied-lettre",
  "family": "Pied de page",
  "status": "ready",
  "name": "Pied avec infolettre",
  "terms": [
   "newsletter footer"
  ],
  "parts": [
   {
    "fr": "inscription à la lettre",
    "en": "newsletter signup",
    "sel": "form"
   },
   {
    "fr": "mention de désabonnement",
    "en": "unsubscribe note",
    "sel": "form small, form p"
   },
   {
    "fr": "ligne légale",
    "en": "legal bar",
    "sel": ".fine"
   }
  ],
  "what": "Dit la fréquence et le contenu avant de demander l’adresse.",
  "use": "Média, association, boutique qui écrit vraiment.",
  "avoid": "Une lettre que personne n’a le temps d’écrire.",
  "phone": "Tout passe sur une colonne, les liens gardent une hauteur confortable pour le doigt.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Balise footer, liens dans l’ordre des colonnes, focus visible sur fond sombre.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Sombre",
      "css": ""
     },
     {
      "value": "1",
      "label": "Clair",
      "css": ".pied{background:var(--ui-bg);color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".pied{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .pied .btn{background:var(--ui-accent-text);color:var(--ui-accent)}"
     }
    ]
   },
   {
    "id": "air",
    "label": "Hauteur libre",
    "type": "range",
    "min": 0,
    "max": 120,
    "step": 8,
    "default": 55,
    "unit": "px",
    "css": ".pied{padding-block:$px}"
   },
   {
    "id": "titre",
    "label": "Taille du titre",
    "type": "range",
    "min": 22,
    "max": 90,
    "step": 2,
    "default": 36,
    "unit": "px",
    "css": ".pied h2{font-size:min($px,11cqi)}"
   },
   {
    "id": "trait",
    "label": "Trait au-dessus du cadre légal",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".pied .fine{border:0}"
   }
  ]
 },
 {
  "slug": "squelettes/pied-contact",
  "family": "Pied de page",
  "status": "ready",
  "name": "Pied de contact",
  "terms": [
   "contact footer"
  ],
  "parts": [
   {
    "fr": "bloc d’adresse",
    "en": "address block",
    "sel": ".trois > :nth-child(2)"
   },
   {
    "fr": "horaires",
    "en": "opening hours",
    "sel": ".trois > :nth-child(3)"
   },
   {
    "fr": "ligne légale",
    "en": "legal bar",
    "sel": ".fine"
   }
  ],
  "what": "Trois façons de joindre une vraie personne, avec les horaires.",
  "use": "Commerce, cabinet, artisan, association.",
  "avoid": "Un formulaire seul, sans numéro ni adresse.",
  "phone": "Le numéro lance l’appel, l’adresse ouvre le plan.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Balise footer, liens dans l’ordre des colonnes, focus visible sur fond sombre.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Sombre",
      "css": ""
     },
     {
      "value": "1",
      "label": "Clair",
      "css": ".pied{background:var(--ui-bg);color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".pied{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .pied .btn{background:var(--ui-accent-text);color:var(--ui-accent)}"
     }
    ]
   },
   {
    "id": "air",
    "label": "Hauteur libre",
    "type": "range",
    "min": 0,
    "max": 120,
    "step": 8,
    "default": 55,
    "unit": "px",
    "css": ".pied{padding-block:$px}"
   },
   {
    "id": "titre",
    "label": "Taille du titre",
    "type": "range",
    "min": 22,
    "max": 90,
    "step": 2,
    "default": 36,
    "unit": "px",
    "css": ".pied h2{font-size:min($px,11cqi)}"
   },
   {
    "id": "trait",
    "label": "Trait au-dessus du cadre légal",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".pied .fine{border:0}"
   }
  ]
 },
 {
  "slug": "squelettes/pied-grand-nom",
  "family": "Pied de page",
  "status": "ready",
  "name": "Pied en grand nom",
  "terms": [
   "oversized wordmark footer"
  ],
  "parts": [
   {
    "fr": "nom géant",
    "en": "oversized wordmark",
    "sel": ".nomgeant"
   },
   {
    "fr": "liens en ligne",
    "en": "inline links",
    "sel": ".rangs"
   },
   {
    "fr": "ligne légale",
    "en": "legal bar",
    "sel": ".fine"
   }
  ],
  "what": "Le nom remplit toute la largeur et signe la page.",
  "use": "Studio, marque, portfolio.",
  "avoid": "Un nom de plus de douze lettres.",
  "phone": "Le nom suit la largeur de l’écran.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Balise footer, liens dans l’ordre des colonnes, focus visible sur fond sombre.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Sombre",
      "css": ""
     },
     {
      "value": "1",
      "label": "Clair",
      "css": ".pied{background:var(--ui-bg);color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".pied{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .pied .btn{background:var(--ui-accent-text);color:var(--ui-accent)}"
     }
    ]
   },
   {
    "id": "air",
    "label": "Hauteur libre",
    "type": "range",
    "min": 0,
    "max": 120,
    "step": 8,
    "default": 55,
    "unit": "px",
    "css": ".pied{padding-block:$px}"
   },
   {
    "id": "trait",
    "label": "Trait au-dessus du cadre légal",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".pied .fine{border:0}"
   },
   {
    "id": "nom",
    "label": "Taille du nom",
    "type": "range",
    "min": 10,
    "max": 30,
    "step": 1,
    "default": 20,
    "unit": "%",
    "css": ".nomgeant{font-size:$cqi}"
   }
  ]
 },
 {
  "slug": "squelettes/pied-application",
  "family": "Pied de page",
  "status": "ready",
  "name": "Pied d’application",
  "terms": [
   "app footer",
   "status footer"
  ],
  "parts": [
   {
    "fr": "état du service",
    "en": "status indicator",
    "sel": ".fine span"
   },
   {
    "fr": "liens d’aide",
    "en": "help links",
    "sel": ".fine a"
   }
  ],
  "what": "Une ligne discrète : l’état du service et l’aide.",
  "use": "Outil métier, tableau de bord.",
  "avoid": "Une pastille verte qui ne dépend d’aucune vraie mesure.",
  "phone": "L’état d’abord, les liens dessous.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Balise footer, liens dans l’ordre des colonnes, focus visible sur fond sombre.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Clair",
      "css": ""
     },
     {
      "value": "1",
      "label": "Sombre",
      "css": ".pied{background:var(--ui-text);color:var(--ui-surface)}"
     }
    ]
   },
   {
    "id": "air",
    "label": "Hauteur libre",
    "type": "range",
    "min": 0,
    "max": 120,
    "step": 8,
    "default": 8,
    "unit": "px",
    "css": ".pied{padding-block:$px}"
   },
   {
    "id": "etat",
    "label": "Pastille d’état",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".appl i{display:none}"
   }
  ]
 },
 {
  "slug": "squelettes/pied-boutique",
  "family": "Pied de page",
  "status": "ready",
  "name": "Pied de boutique",
  "terms": [
   "e-commerce footer"
  ],
  "parts": [
   {
    "fr": "réassurance",
    "en": "trust bar",
    "sel": ".gar"
   },
   {
    "fr": "colonnes de liens",
    "en": "link columns",
    "sel": ".cols"
   },
   {
    "fr": "ligne légale",
    "en": "legal bar",
    "sel": ".fine"
   }
  ],
  "what": "Répond d’abord aux quatre craintes de l’acheteur.",
  "use": "Vente en ligne.",
  "avoid": "Des promesses que les conditions de vente contredisent.",
  "phone": "Tout passe sur une colonne, les liens gardent une hauteur confortable pour le doigt.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Balise footer, liens dans l’ordre des colonnes, focus visible sur fond sombre.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Sombre",
      "css": ""
     },
     {
      "value": "1",
      "label": "Clair",
      "css": ".pied{background:var(--ui-bg);color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".pied{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .pied .btn{background:var(--ui-accent-text);color:var(--ui-accent)}"
     }
    ]
   },
   {
    "id": "air",
    "label": "Hauteur libre",
    "type": "range",
    "min": 0,
    "max": 120,
    "step": 8,
    "default": 55,
    "unit": "px",
    "css": ".pied{padding-block:$px}"
   },
   {
    "id": "trait",
    "label": "Trait au-dessus du cadre légal",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".pied .fine{border:0}"
   }
  ]
 },
 {
  "slug": "squelettes/pied-adresses",
  "family": "Pied de page",
  "status": "ready",
  "name": "Pied à plusieurs adresses",
  "terms": [
   "multi-location footer"
  ],
  "parts": [
   {
    "fr": "cartes de lieu",
    "en": "location cards",
    "sel": ".adr > *"
   },
   {
    "fr": "plan",
    "en": "map",
    "sel": ".vis"
   },
   {
    "fr": "ligne légale",
    "en": "legal bar",
    "sel": ".fine"
   }
  ],
  "what": "Chaque lieu a son horaire et son itinéraire.",
  "use": "Restaurants, salles de sport, agences.",
  "avoid": "Plus de six lieux : faites une page avec recherche.",
  "phone": "Le lieu le plus proche en premier, si la personne partage sa position.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Balise footer, liens dans l’ordre des colonnes, focus visible sur fond sombre.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Sombre",
      "css": ""
     },
     {
      "value": "1",
      "label": "Clair",
      "css": ".pied{background:var(--ui-bg);color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".pied{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .pied .btn{background:var(--ui-accent-text);color:var(--ui-accent)}"
     }
    ]
   },
   {
    "id": "air",
    "label": "Hauteur libre",
    "type": "range",
    "min": 0,
    "max": 120,
    "step": 8,
    "default": 55,
    "unit": "px",
    "css": ".pied{padding-block:$px}"
   },
   {
    "id": "titre",
    "label": "Taille du titre",
    "type": "range",
    "min": 22,
    "max": 90,
    "step": 2,
    "default": 36,
    "unit": "px",
    "css": ".pied h2{font-size:min($px,11cqi)}"
   },
   {
    "id": "trait",
    "label": "Trait au-dessus du cadre légal",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".pied .fine{border:0}"
   }
  ]
 },
 {
  "slug": "squelettes/pied-accordeon",
  "family": "Pied de page",
  "status": "ready",
  "name": "Pied à déplier",
  "terms": [
   "accordion footer"
  ],
  "parts": [
   {
    "fr": "accordéon",
    "en": "accordion",
    "sel": "details"
   },
   {
    "fr": "titre dépliable",
    "en": "accordion header",
    "sel": "summary"
   },
   {
    "fr": "chevron",
    "en": "disclosure chevron",
    "sel": "summary"
   },
   {
    "fr": "ligne légale",
    "en": "legal bar",
    "sel": ".fine"
   }
  ],
  "what": "Chaque thème se déplie : le pied reste court sur téléphone.",
  "use": "Beaucoup de liens, un public surtout mobile.",
  "avoid": "Sur grand écran, où les colonnes se lisent d’un coup.",
  "phone": "C’est sa raison d’être : des lignes hautes, faciles à toucher.",
  "reduced": "Tout s’affiche directement ; aucun mouvement n’est nécessaire.",
  "keyboard": "Balise footer, liens dans l’ordre des colonnes, focus visible sur fond sombre.",
  "code": {
   "css": "style.css",
   "js": null,
   "note": "Structure à remplir : remplacez chaque texte par le vôtre et chaque dessin par une vraie image. Les noms et les prix sont des exemples."
  },
  "controls": [
   {
    "id": "fond",
    "label": "Fond",
    "type": "segmented",
    "default": "0",
    "options": [
     {
      "value": "0",
      "label": "Sombre",
      "css": ""
     },
     {
      "value": "1",
      "label": "Clair",
      "css": ".pied{background:var(--ui-bg);color:var(--ui-text)}"
     },
     {
      "value": "2",
      "label": "Couleur",
      "css": ".pied{background:var(--ui-accent);color:var(--ui-accent-text)}.sq .pied .btn{background:var(--ui-accent-text);color:var(--ui-accent)}"
     }
    ]
   },
   {
    "id": "air",
    "label": "Hauteur libre",
    "type": "range",
    "min": 0,
    "max": 120,
    "step": 8,
    "default": 55,
    "unit": "px",
    "css": ".pied{padding-block:$px}"
   },
   {
    "id": "trait",
    "label": "Trait au-dessus du cadre légal",
    "type": "toggle",
    "default": "oui",
    "onValue": "oui",
    "offValue": "non",
    "onLabel": "Affiché",
    "offLabel": "Masqué",
    "css": ".pied .fine{border:0}"
   }
  ]
 }
];
