/* Répertoire complet des 10 Styles & Directions Artistiques avec analyse approfondie
   (pourquoi ça fonctionne, ce qui le rend spécial, technique, limites, composants associés et brief IA). */
window.DESIGN_STYLES = [
  {
    id: 'swiss-flat',
    num: 'DA-01',
    nom: 'Style Suisse & Aplats géométriques',
    termes: 'Swiss International Style · Flat Color-Blocking · Bauhaus Grid',
    mode: 'light',
    pourquoi: "Supprimer toute décoration d'ombre ou de relief force l'œil à s'appuyer uniquement sur les proportions, les alignements et l'échelle typographique. La hiérarchie est comprise instantanément et toute approximation de placement devient impossible à masquer.",
    special: "Une grille orthogonale apparente à angles vifs (0 px), structurée par des filets noirs francs et de grands aplats mats où une unique couleur signal prend tout le relief.",
    technique: "display: grid strict, bordure supérieure d'accent, border-radius: 0, zéro box-shadow, sans-serif droit aligné à gauche.",
    limite: "Éviter les cartes molles arrondies, les ombres floues et les blocs centrés en cascade qui cassent l'alignement vertical.",
    composants: [
      { slug: 'bar-chart', nom: 'Diagramme en barres' },
      { slug: 'data-table', nom: 'Tableau de données dense' },
      { slug: 'segmented-control', nom: 'Contrôle segmenté' }
    ],
    prompt: "Adopte une direction Style Suisse (Swiss International / Flat Color-Blocking) : grands aplats mats sans ombre ni dégradé, angles droits (0 px), grille stricte séparée par filets 1–2 px, titres alignés à gauche et 1 seule couleur primaire."
  },
  {
    id: 'neo-brutalism',
    num: 'DA-02',
    nom: 'Néo-Brutalisme maîtrisé',
    termes: 'Neo-Brutalism · Hard-Edge Graphic · Offset Solid Shadow',
    mode: 'light',
    pourquoi: "La bordure franche (2 px) couplée à une ombre pleine sans flou (0 px blur) crée un modèle physique immédiat d'objet découpé : l'utilisateur reconnaît en 50 ms ce qui est cliquable et ressent un appui franc grâce au décalage mécanique.",
    special: "Des ombres dures noires (4px 4px 0) qui s'écrasent au clic, sur un fond crème réchauffé par une ou deux teintes franches assumées.",
    technique: "inset 0 0 0 2px + box-shadow décalée sans flou, angles vifs 4 px, translation +2 px / +2 px à l'état :active.",
    limite: "Limiter strictement à 2 couleurs saturées ; à éviter sur les outils critiques médicaux ou bancaires où la tension graphique fatigue.",
    composants: [
      { slug: 'corner-cutout-card', nom: 'Carte à encoche d\'angle' },
      { slug: 'kanban-board', nom: 'Kanban à glisser-déposer' }
    ],
    prompt: "Adopte une direction Néo-Brutaliste maîtrisée (Neo-Brutalism) : bordures noires nettes 2 px, ombres portées sans flou (4px 4px 0), 2 accents francs maximum et enfoncement mécanique net au clic."
  },
  {
    id: 'editorial-galerie',
    num: 'DA-03',
    nom: 'Éditorial / Presse & Galerie',
    termes: 'Editorial Print Magazine · Gallery Exhibition · Serif Display + Hairlines',
    mode: 'light',
    pourquoi: "La largeur de colonne calibrée (55–75 ch), les blancs généreux et le contraste entre un serif d'exposition (voix) et un sans-serif neutre (service) donnent une lecture calme et crédible sans enfermer chaque paragraphe dans une boîte.",
    special: "Le rythme d'un catalogue d'exposition imprimé : des filets fins 1 px structurent la page à la place des cartes et la chasse fixe numérote chaque bloc.",
    technique: "Couple serif expressif (Fraunces) + sans-serif hyperlisible + monospace tabulaire, séparation par filets sans ombre.",
    limite: "Bannir les pastilles colorées en pluie et les grilles de 3 cartes identiques (slop S18).",
    composants: [
      { slug: 'reading-map', nom: 'Sommaire qui suit la lecture' },
      { slug: 'annotated-story', nom: 'Graphique raconté pas à pas' }
    ],
    prompt: "Adopte une direction Éditoriale & Galerie (Editorial Print Magazine) : grands titres serif expressifs, filets fins 1 px à la place des cartes, largeur de lecture 62ch et indexation en monospace tabulaire."
  },
  {
    id: 'liquid-design',
    num: 'DA-04',
    nom: 'Liquid Design — Metaballs / Gooey Effect',
    termes: 'Liquid Design · Metaballs UI · SVG Gooey Effect · Surface-Tension Morph',
    mode: 'dark',
    pourquoi: "Le mouvement imite la tension de surface physique : deux gouttes proches s'attirent, tendent un pont liquide puis fusionnent ou se détachent net. Le cerveau perçoit immédiatement l'origine et le lien d'une action sans flèche ni texte.",
    special: "Un filtre SVG en deux passes (flou gaussien + recoupe alpha nette) appliqué uniquement aux formes de fond, pendant que les icônes restent parfaitement nettes au-dessus.",
    technique: "Calque décoratif filter: url(#goo) (feGaussianBlur + feColorMatrix alpha 19 -8) synchronisé avec des boutons accessibles, coupé en prefers-reduced-motion.",
    limite: "Parcimonie absolue : à réserver strictement au menu ou au grand mot d'ouverture (1 à 2 endroits max), jamais partout.",
    composants: [
      { slug: 'gooey-menu', nom: 'Menu goutte (Liquid Design / Metaballs)' },
      { slug: 'notch-dock', nom: 'Dock latéral en encoche' }
    ],
    prompt: "Applique un accent Liquid Design (Metaballs / Gooey Effect) uniquement sur le menu principal ou le mot-titre : formes simples floutées puis recoupées net à l'alpha (feGaussianBlur + feColorMatrix) avec icônes nettes superposées, coupé sous prefers-reduced-motion."
  },
  {
    id: 'liquid-glass',
    num: 'DA-05',
    nom: 'Liquid Glass — Verre optique',
    termes: 'Optical Liquid Glass · Specular Glassmorphism · Layered Frosted HUD',
    mode: 'dark',
    pourquoi: "La hiérarchie se fait par profondeur optique plutôt que par une bordure dure : l'arête lumineuse supérieure et le flou saturé laissent deviner la matière colorée dessous tout en isolant un plan lisible pour agir.",
    special: "Une fine lame translucide à reflet spéculaire supérieur sur un arrière-plan riche — bien distincte du Liquid Design (gouttes qui fusionnent) et du faux glassmorphism sans contraste (S6).",
    technique: "backdrop-filter: blur(20px) saturate(1.45), fine bordure inset lumineuse en haut, contraste texte >= 4,5:1 vérifié sur fond mouvant.",
    limite: "Jamais deux couches de verre empilées ni effet flou sur un fond plat uni qui n'a rien à réfracter.",
    composants: [
      { slug: 'dock-magnification', nom: 'Dock avec magnification' },
      { slug: 'live-activity-pill', nom: 'Pastille d\'activité en cours' }
    ],
    prompt: "Utilise une direction Liquid Glass optique : barres et panneaux translucides (backdrop-filter blur(20px) saturate(1.45) + fine arête spéculaire inset en haut) sur fond riche contrasté, sans jamais empiler deux couches de verre."
  },
  {
    id: 'industrial',
    num: 'DA-06',
    nom: 'Industriel / Instrument & Braun',
    termes: 'Industrial Hardware · Dieter Rams Aesthetic · Tactile Instrument Panel',
    mode: 'light',
    pourquoi: "Reprendre la grammaire d'un appareil calibré (surfaces mates, unités écrites, chiffres stables, bouton tactile franc) permet à l'utilisateur de transférer immédiatement ses réflexes du réel vers l'écran.",
    special: "Des surfaces aluminium/graphite à biseau subtil, des métriques alignées en tabular-nums et une seule couleur instrument (orange/rouge) réservée à l'action vitale.",
    technique: "Sans-serif droit, tabular-nums systématique, ombre basse + reflet haut inset 1 px, rayons sobres (4–8 px).",
    limite: "Chaque diode, étiquette ou repère chiffré doit représenter un état réel du système, jamais du décor.",
    composants: [
      { slug: 'what-if-slider', nom: 'Simulateur à curseur' },
      { slug: 'intensity-zones', nom: 'Zones d\'intensité' }
    ],
    prompt: "Adopte une direction Industrielle / Instrument (Dieter Rams / Braun) : surfaces mates aluminium, chiffres en font-variant-numeric: tabular-nums avec unités écrites, commandes tactiles calibrées et 1 seul accent fonctionnel orange."
  },
  {
    id: 'clinical-utility',
    num: 'DA-07',
    nom: 'Clinique / Utilitaire dense',
    termes: 'Precision Utility · High-Density SaaS · Linear / Vercel Minimal',
    mode: 'light',
    pourquoi: "Abaisser la température émotionnelle et retirer les ornements libère toute l'attention pour le scan rapide, la comparaison de lignes et l'exécution répétée sur de longues journées de travail.",
    special: "Une netteté chirurgicale portée par des filets de 1 px, des transitions quasi instantanées (<= 160 ms) et des raccourcis clavier visibles.",
    technique: "Neutres froids, filets 1 px nets, sans-serif droit haute lisibilité, animations courtes GPU uniquement.",
    limite: "À réserver aux interfaces métier ; sur une page vitrine pure, elle paraîtra trop froide si rien ne lui donne d'accroche.",
    composants: [
      { slug: 'data-table', nom: 'Tableau de données dense' },
      { slug: 'filter-chips', nom: 'Filtres en pastilles et vues enregistrées' }
    ],
    prompt: "Adopte une direction Utilitaire Clinique (High-Density SaaS) : neutres froids séparés par filets 1 px, sans-serif lisible en tabular-nums, transitions sèches <= 160 ms et zéro ombre décorative."
  },
  {
    id: 'organic-craft',
    num: 'DA-08',
    nom: 'Organique / Artisanal & Papier',
    termes: 'Warm Organic Tactile · Craft Paper · Concentric Botanical',
    mode: 'light',
    pourquoi: "Les neutres naturels (lin, argile, encre végétale) abaissent la dureté des écrans, et les rayons strictement concentriques (R_ext = R_int + padding) créent une douceur géométrique constante et rassurante.",
    special: "Des courbes généreuses emboîtées au millimètre et une palette végétale chaude qui reste accessible sans jamais utiliser les verts fluo clichés.",
    technique: "Rayons concentriques (12 / 18 / 26 px), serif chaleureux, grain papier très discret (<= 4 %).",
    limite: "Toujours vérifier le contraste texte >= 4,5:1 sur fonds teintés et éviter les tons pastel illisibles.",
    composants: [
      { slug: 'progress-rings', nom: 'Anneaux de progression concentriques' },
      { slug: 'waffle-chart', nom: 'Gaufre de proportions' }
    ],
    prompt: "Adopte une direction Organique & Papier (Warm Tactile Craft) : palette chaude naturelle lin et encre forêt, coins arrondis concentriques généreux (R_ext = R_int + padding) et rythme fluide sans verts néons clichés."
  },
  {
    id: 'terminal-tech',
    num: 'DA-09',
    nom: 'Terminal / Monospace Technique',
    termes: 'Technical Monospace · CLI Precision · Observability Console',
    mode: 'dark',
    pourquoi: "Aliner chaque caractère sur la même chasse fixe permet à l'œil de repérer immédiatement les décalages de colonnes, horodatages et codes d'erreur en lecture périphérique.",
    special: "Une écriture technique rigoureuse structurée par crochets [01] et filets verts précis sur charbon mat, sans tomber dans la fausse fenêtre décorative.",
    technique: "JetBrains Mono partout, angles nets 2 px, contrastes élevés >= 7:1, statuts triple-codés.",
    limite: "Ne jamais dessiner de fausse barre macOS ou faux prompt terminal factice (règle S31 Interface Potemkine).",
    composants: [
      { slug: 'status-history', nom: 'Historique d\'état en barrettes' },
      { slug: 'version-diff', nom: 'Comparateur de versions' }
    ],
    prompt: "Adopte une direction Technique Monospace (CLI Precision) : chasse fixe structurée par crochets [01] et horodatages réels, angles nets 2 px, contraste élevé sur charbon sans fausse fenêtre terminal décorative."
  },
  {
    id: 'kinetic-typo',
    num: 'DA-10',
    nom: 'Cinétique / Typo-First',
    termes: 'Kinetic Typography · Motion-Led Display · Fluid Screen Transitions',
    mode: 'dark',
    pourquoi: "Confier la hiérarchie et le rythme aux mots eux-mêmes donne une personnalité immédiate tout en gardant une architecture de page très simple, donc très rapide à comprendre.",
    special: "Une typographie monumentale mise en mouvement au GPU (sans saut de largeur lors du changement de mot) et des transitions fluides entre vues.",
    technique: "Conteneur à largeur stabilisée (sizer), GPU transform/opacity/clip-path, fluid screen transitions, arrêt total sous prefers-reduced-motion.",
    limite: "Ne jamais animer le corps de texte à lire ; limiter le mouvement aux accroches et passages d'écran.",
    composants: [
      { slug: 'magnetic-button', nom: 'Bouton magnétique' },
      { slug: 'tilt-card', nom: 'Carte inclinée en 3D' }
    ],
    prompt: "Adopte une direction Cinétique Typo-First (Motion-Led) : typographie d'affichage monumentale stable en largeur, fluid screen transitions (soft fade + slight slide, cubic-bezier(0.22, 1, 0.36, 1)) et repli immobile complet sous prefers-reduced-motion."
  }
];
