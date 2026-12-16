/* Répertoire approfondi des 6 Directions Artistiques majeures :
   références réelles, anatomie optique/structurelle, psychologie, cas d'usage,
   pièges du « faux CSS superficiel » et brief IA complet. */
window.DESIGN_STYLES = [
  {
    id: 'liquid-glass',
    num: 'DA-01',
    nom: 'Liquid Glass (Verre optique)',
    refShort: 'Apple iOS 26 / macOS Tahoe',
    termes: 'Apple Liquid Glass · Verre translucide · Reflets spéculaires · Calque flottant',
    mode: 'dark',
    swatches: ['#092544', '#38BDF8'],
    references: [
      'Apple iOS 26 & macOS Tahoe (.glassEffect)',
      'visionOS — Dynamic Material & arêtes spéculaires',
      'Barres de navigation & Control Center iOS 26'
    ],
    anatomie: "À ne pas confondre avec Organique & Gooey : ici tout repose sur la transparence optique. Le verre n'habille QUE les commandes flottantes (barres, onglets, boutons, docks), jamais de grands murs de texte. L'optique combine 3 passes : flou saturé (blur(22px) saturate(1.9)) qui laisse réfracter un fond aurore lumineux dessous, liseré spéculaire supérieur net (inset 0 1px 1px) qui accroche la lumière, et rayons strictement concentriques (R_ext = R_int + padding).",
    pourquoi: "La hiérarchie se lit par profondeur optique plutôt que par une bordure opaque : l'œil sépare en un instant le calque d'action (verre translucide flottant devant) du contenu (qui glisse dessous), tout en conservant l'éclat coloré de la scène.",
    ouUtiliser: "Lecteurs média, barres d'outils flottantes, docks, contrôles HUD posés au-dessus d'une photo, d'une carte géographique ou d'une ambiance lumineuse riche.",
    piegeCss: "Mettre backdrop-filter: blur(8px) sur des cartes blanches au-dessus d'un fond gris plat ne fait PAS du Liquid Glass : s'il n'y a ni fond lumineux coloré dessous, ni liseré spéculaire haut, ni géométrie concentrique, ni tri fonctionnel des couches, on obtient juste un voile boueux illisible (slop S6).",
    technique: "Fond maillé lumineux bleu/émeraude/ambre en dessous, verre givré translucide + backdrop-filter: blur(22px) saturate(1.9), arête spéculaire top 1px inset blanche, capsules concentriques 999px sur les contrôles, contraste texte >= 4,5:1 garanti.",
    composants: [
      { slug: 'dock-magnification', nom: 'Dock avec magnification' },
      { slug: 'live-activity-pill', nom: "Pastille d'activité en cours" },
      { slug: 'command-palette', nom: 'Palette de commandes' }
    ],
    prompt: "Applique la direction Liquid Glass (réf. Apple iOS 26 / macOS Tahoe / visionOS) : sépare strictement la couche de contenu (nette et contrastée) des commandes flottantes en verre translucide. Sur ces contrôles uniquement, combine fond chromatique lumineux dessous + backdrop-filter: blur(22px) saturate(1.9) + liseré spéculaire supérieur net (inset 0 1px 1px) + ombre profonde douce + rayons strictement concentriques (capsules 999 px sur les boutons). N'empile jamais deux couches de verre l'une sur l'autre et vérifie un contraste texte >= 4,5:1."
  },
  {
    id: 'liquid-design',
    num: 'DA-02',
    nom: 'Organique & Gooey (Metaballs)',
    refShort: 'Dynamic Island / Tension de surface',
    termes: 'Organique & Gooey · Metaballs UI · Zéro flou de verre · Fusion liquide opaque',
    mode: 'dark',
    swatches: ['#070709', '#FF3B5C'],
    references: [
      'Apple Dynamic Island (morphing noir opaque sur écran)',
      'Active Theory / Lusion (studios interactifs)',
      'Interfaces organiques à tension de surface'
    ],
    anatomie: "À l'opposé du Liquid Glass : aucune transparence ni flou vitré. Tout repose sur une matière noire mate opaque (#070709 / #141418) et des formes pleines à tension de surface : deux gouttes proches s'attirent, tendent un pont liquide visqueux puis fusionnent ou se détachent net via un filtre SVG (<feGaussianBlur> + <feColorMatrix>), pendant que les icônes et libellés restent nets sur une couche séparée avec un rebond élastique au clic.",
    pourquoi: "Le pont liquide matérialise la continuité d'état entre le déclencheur et sa cible : l'utilisateur voit d'où vient un menu ou une pilule active sans avoir besoin de flèche ni de bulle explicative.",
    ouUtiliser: "Exclusivement sur 1 ou 2 moments focaux d'une interface sombre à fort caractère : menu flottant d'actions, dock actif ou mot-clé héroïque d'une marque créative ou produit dynamique.",
    piegeCss: "Ajouter du backdrop-filter ou du verre bleuté détruit le principe : l'Organique & Gooey doit rester net, opaque et sculptural. Appliquer le filtre SVG sur le texte le rend immédiatement illisible : seul le calque géométrique sous-jacent fusionne, avec arrêt complet en prefers-reduced-motion.",
    technique: "Noir mat profond opaque + accent corail vif (#FF3B5C), calque séparé sous filter: url(#goo) (feGaussianBlur 5.5 + feColorMatrix alpha 19 -8), rebond élastique au clic, capsules 999px et zéro flou de verre.",
    composants: [
      { slug: 'gooey-menu', nom: 'Menu goutte (Metaballs)' },
      { slug: 'notch-dock', nom: 'Dock latéral en encoche' },
      { slug: 'magnetic-button', nom: 'Bouton magnétique' }
    ],
    prompt: "Adopte une direction Organique & Gooey (Metaballs / Dynamic Island) sans aucun flou vitré : matière noire mate opaque (#070709), accent corail vif (#FF3B5C), capsules 999 px et tension de surface réservée à 1–2 éléments clés (calque de formes sous filtre SVG <feGaussianBlur> + <feColorMatrix>, icônes et textes 100 % nets au-dessus, repli immobile sous prefers-reduced-motion)."
  },
  {
    id: 'neo-brutalism',
    num: 'DA-03',
    nom: 'Néo-Brutalisme',
    refShort: 'Gumroad / Figma Config',
    termes: 'Neo-Brutalism · Hard-Edge Graphic · Offset Solid Shadow · Mechanical Crush',
    mode: 'light',
    swatches: ['#FDE047', '#2563EB'],
    references: [
      'Gumroad (refonte 2022–2025)',
      'Figma Config (système d’affiches & badges)',
      'Poolsuite & Bloomberg Businessweek'
    ],
    anatomie: "Structure hyper-visible inspirée de l'imprimé et des affiches découpées : traits noirs francs de 2 px, ombres portées dures sans aucun flou (4px 4px 0 #111), aplats saturés nets sans dégradé et physique d'écrasement mécanique au clic (:active translate(2px, 2px) réduisant le décalage d'ombre).",
    pourquoi: "Le modèle physique d'étiquette ou de touche imprimée supprime toute ambiguïté d'affordance : en 50 ms l'utilisateur sépare ce qui est cliquable (ombre décalée épaisse) de ce qui est posé à plat, et ressent un vrai déclic tactile.",
    ouUtiliser: "Outils créatifs indépendants, plateformes créateurs, produits communautaires ou événementiels, tableaux et catalogues à forte personnalité.",
    piegeCss: "Coller une ombre noire sur une boîte blanche ou multiplier 6 couleurs fluo transforme vite l'écran en tract illisible. Un vrai Néo-Brutalisme calibre hiérarchiquement le papier crème/blanc, 2 teintes franches max, le poids des filets et l'écrasement exact au clic.",
    technique: "inset 0 0 0 2px + ombre décalée blur 0 (4px 4px 0), écrasement physique au :active (translate(2px, 2px)), zéro dégradé mou, typographie sans-serif dense et contraste maximal.",
    composants: [
      { slug: 'corner-cutout-card', nom: "Carte à encoche d'angle" },
      { slug: 'kanban-board', nom: 'Kanban à glisser-déposer' },
      { slug: 'bar-chart', nom: 'Diagramme en barres' }
    ],
    prompt: "Adopte une direction Néo-Brutaliste maîtrisée (réf. Gumroad / Figma Config) : fond papier crème, contours noirs nets 2 px, ombres portées dures sans flou (4px 4px 0 #111), 2 teintes franches maximum (ex. jaune vif et bleu franc) sans dégradé, et écrasement mécanique physique au clic (translate(2px, 2px) réduisant l'ombre)."
  },
  {
    id: 'swiss-flat',
    num: 'DA-04',
    nom: 'Style Suisse & Aplats',
    refShort: 'Müller-Brockmann / SBB CFF FFS',
    termes: 'Swiss International Style · Modular Asymmetric Grid · Objective Clarity',
    mode: 'light',
    swatches: ['#F6F5F0', '#D92B2B'],
    references: [
      'Josef Müller-Brockmann (Grid Systems)',
      'Signalétique SBB CFF FFS (chemins de fer suisses)',
      'Massimo Vignelli (NYC Subway) & Bloomberg'
    ],
    anatomie: "Aucune béquille décorative : zéro ombre, zéro bord arrondi (0 px partout), zéro dégradé. Tout repose sur une grille modulaire mathématique souvent asymétrique, des alignements stricts au fer à gauche, un blanc tournant généreux, une sans-serif droite lisible et 1 seule couleur signal rouge suisse.",
    pourquoi: "Quand on retire ombres et effets, la moindre faute d'alignement ou de proportion saute aux yeux. En contrepartie, l'œil parcourt la hiérarchie en ligne droite à vitesse maximale sans fatigue visuelle.",
    ouUtiliser: "Tableaux de données denses, finance/analytics, architecture, documentation technique, signalétique produit exigeant une autorité calme.",
    piegeCss: "Mettre simplement border-radius: 0 et du rouge ne suffit pas : si la page reste centrée en blocs symétriques avec de petites cartes, elle perd toute la tension de la grille modulaire asymétrique et l'usage structurel du vide.",
    technique: "Angles vifs 0 px partout, display: grid strict avec filets noirs 1–2 px, bande signal haute 3–6 px, fer à gauche sur tous les titres, tabular-nums systématique, zéro box-shadow.",
    composants: [
      { slug: 'data-table', nom: 'Tableau de données dense' },
      { slug: 'bar-chart', nom: 'Diagramme en barres' },
      { slug: 'segmented-control', nom: 'Contrôle segmenté' }
    ],
    prompt: "Adopte une direction Style Suisse / International (réf. Josef Müller-Brockmann / SBB CFF FFS) : grille modulaire asymétrique stricte, alignement net au fer à gauche, blanc tournant généreux, border-radius: 0 px partout, zéro box-shadow, filets noirs structurels 1–2 px et 1 seule couleur signal rouge suisse avec chiffres en tabular-nums."
  },
  {
    id: 'industrial',
    num: 'DA-05',
    nom: 'Industriel / Instrument',
    refShort: 'Dieter Rams (Braun) / Teenage Eng.',
    termes: 'Dieter Rams Aesthetic · Braun ET66 · Teenage Engineering · Tactile Hardware',
    mode: 'light',
    swatches: ['#E3E3DD', '#EA580C'],
    references: [
      'Dieter Rams — Calculatrice Braun ET66 & Radio T3',
      'Teenage Engineering OP-1 / OB-4',
      'Nothing OS & matériel audio de studio'
    ],
    anatomie: "L'écran traité comme une façade d'instrument calibré : châssis aluminium mat (#E3E3DD) finement quadrillé, distinction franche entre les cuvettes encastrées (écrans de mesure, champs sombres) et les touches physiques biseautées (reflet supérieur blanc 1 px + ombre basse) qui s'enfoncent au clic. Chiffres en monospace tabular-nums avec unités écrites et unique orange sécurité Braun.",
    pourquoi: "L'utilisateur transfère immédiatement ses réflexes d'objets réels (interrupteur franc, cadran gradué, voyant d'état utile) vers le logiciel, réduisant l'apprentissage et inspirant une confiance mécanique immédiate.",
    ouUtiliser: "Outils audio/vidéo, simulateurs financiers ou physiques, monitoring infrastructure/IoT, configurations techniques précises.",
    piegeCss: "Ajouter du monospace et des faux voyants LED décoratifs qui ne reflètent aucun état réel tombe dans le gadget esthétique. Chaque diode, graduation ou touche en relief doit correspondre à une vraie grandeur ou commande.",
    technique: "Châssis gris pierre mat, touches biseautées (inset haut blanc + ombre basse courte) à course tactile :active, cuvettes encastrées (inset dark shadow), monospace tabular-nums + unités explicites, 1 orange sécurité (#EA580C).",
    composants: [
      { slug: 'what-if-slider', nom: 'Simulateur à curseur' },
      { slug: 'intensity-zones', nom: "Zones d'intensité" },
      { slug: 'notch-dock', nom: 'Dock latéral en encoche' }
    ],
    prompt: "Adopte une direction Industrielle / Instrument (réf. Dieter Rams Braun ET66 / Teenage Engineering) : châssis mat aluminium (#E3E3DD), distinction nette entre cuvettes encastrées (écrans et champs) et touches tactiles biseautées qui s'enfoncent au clic, typographie technique en tabular-nums avec unités écrites et 1 seul accent fonctionnel orange sécurité (#EA580C) pour les commandes vitales."
  },
  {
    id: 'editorial-galerie',
    num: 'DA-06',
    nom: 'Éditorial & Galerie',
    refShort: 'Stripe Press / Monocle',
    termes: 'Editorial Print · Exhibition Catalogue · Serif Display + Hairlines',
    mode: 'light',
    swatches: ['#FAF6EE', '#9F1239'],
    references: [
      'Stripe Press (édition technique soignée)',
      'Monocle & The New Yorker',
      "Catalogues d'exposition MoMA / Fondation Beyeler"
    ],
    anatomie: "Le calme typographique d'un bel ouvrage imprimé sur papier ivoire d'archive (#FAF6EE) : fort contraste d'échelle entre un serif expressif pour la voix (Fraunces), un sans-serif neutre pour lire et du monospace tabulaire pour indexer ([01]). Des filets d'imprimerie de 1 px remplacent les boîtes fermées.",
    pourquoi: "Retirer les boîtes inutiles et calibrer la colonne entre 58 et 68 caractères repose l'œil, donne du poids intellectuel aux textes et permet de faire dialoguer texte long, notes marginales et schémas sans friction.",
    ouUtiliser: "Portfolios d'auteur, documentation vivante, essais, produits éditoriaux, présentations de projets exigeants.",
    piegeCss: "Mettre une police serif sur fond beige avec des grilles de 3 cartes identiques et des pastilles colorées détruit immédiatement l'effet éditorial : on obtient un modèle générique déguisé. L'éditorial vit par ses filets, ses marges asymétriques et ses silences.",
    technique: "Papier ivoire chaud, serif expressif en grands corps, sans-serif haute lisibilité, indexation monospace tabulaire, filets 1 px à la place des cartes, encre bordeaux retenue (#9F1239).",
    composants: [
      { slug: 'reading-map', nom: 'Sommaire qui suit la lecture' },
      { slug: 'annotated-story', nom: 'Graphique raconté pas à pas' },
      { slug: 'scroll-reveal', nom: 'Révélation progressive au scroll' }
    ],
    prompt: "Adopte une direction Éditoriale & Galerie (réf. Stripe Press / Monocle / catalogues MoMA) : fond papier ivoire chaud (#FAF6EE), fort contraste typographique entre serif d'exposition (Fraunces) et sans-serif neutre, filets fins 1 px à la place des cartes fermées, colonnes calibrées à 60–68 ch et numérotation muséale en monospace tabulaire."
  }
];
