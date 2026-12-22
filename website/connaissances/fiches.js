/* Principes et conseils avec sources cliquables. */
window.CONNAISSANCES_FICHES = [
  {
    id: 'charge-cognitive-hick',
    num: '01',
    nature: 'principe',
    chapitre: 'I. Comment l’œil et le cerveau décident',
    domaine: 'Interface',
    titre: 'Limiter les choix simultanés (loi de Hick)',
    resume: 'Entre 2 et 4 options exclusives côte à côte se décident sans hésitation ; 9 réglages en vrac paralysent.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Le temps de décision augmente de façon logarithmique avec le nombre et la complexité des choix présentés au même niveau. Quand plusieurs vues ou modes s\'équivalent sur un même écran, exposer 2 à 4 bascules nettes accélère le repérage sans menu caché.' },
      { h: 'Ce que ça change concrètement', p: 'Sur une barre d\'outil ou un filtre temporel, un contrôle segmenté clair (Jour / Semaine / Mois) supprime les menus déroulants inutiles tout en gardant les options lisibles d\'un seul regard.' },
      { h: 'La limite à garder en tête', p: 'Si la liste dépasse 4 options ou représente des destinations entières d\'application, basculer sur un menu ou une liste filtrable pour éviter le débordement sur téléphone.' }
    ],
    source: 'Hick (1952) & Hyman (1953), temps de réaction face aux alternatives équiprobables.',
    sources: [
      {
        label: 'Hick (1952) · Quarterly Journal of Experimental Psychology',
        niveau: '[N2]',
        url: 'https://doi.org/10.1080/17470215208416600',
        ceQuelleDit: 'W. E. Hick mesure que le temps de réaction augmente proportionnellement au logarithme binaire du nombre d’alternatives probables (T = a + b · log₂(n + 1)), et Hyman (1953) l’étend aux probabilités inégales.',
        application: 'Plafonner les bascules visibles d’un groupe (2 à 4 options dans un contrôle segmenté) et regrouper les cas rares au second niveau.'
      }
    ],
    skill: { label: 'ux-forms-navigation · fiche 12', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-forms-navigation/references/12-guide-choix-navigation.md' },
    composant: { slug: 'segmented-control', nom: 'Contrôle segmenté', contexte: 'Sélecteur de période · Pilotage', legende: '3 options exclusives égales, flèches clavier et indicateur glissant.' }
  },
  {
    id: 'loi-fitts-pouce',
    num: '02',
    nature: 'principe',
    chapitre: 'I. Comment l’œil et le cerveau décident',
    domaine: 'Interface',
    titre: 'Mettre les actions fréquentes sous le pouce (loi de Fitts)',
    resume: 'Une cible fréquente doit être assez grande (≥ 44 px) et proche de la main qui tient l\'écran.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Le temps pour atteindre un bouton dépend de la distance à parcourir et de la taille de la cible. Sur un téléphone tenu à une main, le haut de l\'écran demande une extension du pouce et multiplie les erreurs de toucher.' },
      { h: 'Ce que ça change concrètement', p: 'Placer la navigation principale mobile en bas de l\'écran (3 à 5 entrées avec libellé visible) et respecter une hauteur tactile d\'au moins 44 px rend les allers-retours immédiats.' },
      { h: 'La limite à garder en tête', p: 'Ne jamais dépasser 5 onglets en bas et conserver le texte sous l\'icône : une icône seule reste ambiguë hors de quelques conventions universelles.' }
    ],
    source: 'Fitts (1954), index de difficulté du pointage ; WCAG 2.2 (2.5.8) & cible 44 px.',
    sources: [
      {
        label: 'Fitts (1954) · Journal of Experimental Psychology',
        niveau: '[N2]',
        url: 'https://doi.org/10.1037/h0055392',
        ceQuelleDit: 'Paul Fitts formalise l’indice de difficulté ID = log₂(2D / W) : plus une cible est petite (W) et éloignée du point de départ (D), plus le pointage est lent et source d’erreurs.',
        application: 'Imposer une zone d’action ≥ 44×44 px sur mobile et placer les commandes principales dans la zone naturelle du pouce.'
      },
      {
        label: 'W3C WCAG 2.2 · Critère 2.5.8 Target Size',
        niveau: '[N1]',
        url: 'https://www.w3.org/TR/WCAG22/#target-size-minimum',
        ceQuelleDit: 'La norme WCAG 2.2 fixe un plancher minimal de 24×24 CSS px (44×44 px en niveau AAA / recommandé en ergonomie tactile) pour éviter les frappes accidentelles.',
        application: 'Contrôle automatique des cibles d’action dans les grilles d’audit et les démos de composants.'
      }
    ],
    skill: { label: 'ux-forms-navigation · fiche 05', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-forms-navigation/references/05-desktop-et-mobile-une-main.md' },
    composant: { slug: 'bottom-tab-bar', nom: 'Barre d\'onglets du bas', contexte: 'Application mobile · Navigation pouce', legende: 'Cibles ≥ 44 px placées en bas pour l\'usage à une main.' }
  },
  {
    id: 'divulgation-progressive',
    num: '03',
    nature: 'principe',
    chapitre: 'I. Comment l’œil et le cerveau décident',
    domaine: 'Interface',
    titre: 'Divulgation progressive : l\'essentiel d\'abord, le détail au clic',
    resume: 'Un bon écran reste lisible en 3 secondes quand le détail secondaire reste replié tant qu\'on ne l\'a pas demandé.',
    niveau: '[N4]',
    article: [
      { h: 'Le principe', p: 'Tout afficher au même niveau transforme une page utile en mur d\'options. En hiérarchisant l\'essentiel puis des panneaux ouverts à la demande (<details>), chacun va droit au sujet qui le concerne.' },
      { h: 'Ce que ça change concrètement', p: 'Montrer au premier niveau <= 5 choix majeurs pour agir ; ranger options secondaires, filtres avancés et explications longues au clic.' },
      { h: 'La limite à garder en tête', p: 'Ne jamais cacher dans un accordéon une action primaire ou une contrainte bloquante que l\'utilisateur doit absolument voir avant de valider.' }
    ],
    source: 'Nielsen Norman Group (Progressive Disclosure) & HTML <details> natif.',
    sources: [
      {
        label: 'NN/g · Progressive Disclosure',
        niveau: '[N3]',
        url: 'https://www.nngroup.com/articles/progressive-disclosure/',
        ceQuelleDit: 'Reporter les réglages secondaires vers un second niveau améliore à la fois la prise en main des novices (moins de bruit) et la rapidité des experts.',
        application: 'Règle [COG-02] : jamais plus de 5 choix primaires visibles d’emblée dans un panneau.'
      }
    ],
    skill: { label: 'ux-ui-design · fiche 02', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/02-architecture-info-divulgation.md' },
    composant: { slug: 'smooth-accordion', nom: 'Accordéon fluide', contexte: 'Centre d\'aide · Sections repliables', legende: 'Contenu secondaire rangé proprement et ouvrable au clavier.' }
  },
  {
    id: 'semiotique-affordances',
    num: '04',
    nature: 'principe',
    chapitre: 'I. Comment l’œil et le cerveau décident',
    domaine: 'Interface',
    titre: 'Sémiotique & affordances : un signe = un sens unique',
    resume: 'Icône, indice, symbole : ce qui est cliquable doit le montrer sans survol, et une étiquette ne doit jamais mimer un bouton.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'En sémiotique (Peirce), un signe agit par ressemblance (icône), par lien d\'état réel (indice) ou par convention (symbole). Les affordances perçues (Don Norman) exigent qu\'un élément cliquable le montre immédiatement sans survol.' },
      { h: 'Ce que ça change concrètement', p: 'Chaque produit fixe une grammaire unique (une forme de bouton, un jeu SVG homogène, des états triple-codés couleur + icône + texte) au lieu de mélanger badges informatifs et actions.' },
      { h: 'La limite à garder en tête', p: 'Ne jamais détourner un signe universel (croix rouge pour ajouter) ni styler une puce statique comme un bouton.' }
    ],
    source: 'Peirce, Don Norman (Affordances) & NN/g Icon Usability.',
    sources: [
      {
        label: 'NN/g · Icon Usability',
        niveau: '[N3]',
        url: 'https://www.nngroup.com/articles/icon-usability/',
        ceQuelleDit: 'Hors de quelques icônes universelles (loupe, impression, croix), une icône seule ralentit la compréhension : la doubler d’un libellé textuel supprime l’ambiguïté.',
        application: 'Règle fiche 21 : triple codage des états (couleur + icône + texte) et interdiction des pastilles décoratives imitant un bouton.'
      }
    ],
    skill: { label: 'ux-ui-design · fiche 21', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/21-semiotique-et-affordances.md' },
    composant: { slug: 'status-history', nom: 'Historique d\'état en barrettes', contexte: 'Supervision API · Disponibilité 30 jours', legende: 'Indices d\'état horodatés, triple codage accessible et détail au focus.' }
  },
  {
    id: 'accessibilite-clavier-focus',
    num: '25',
    nature: 'principe',
    chapitre: 'I. Comment l’œil et le cerveau décident',
    domaine: 'Interface',
    titre: 'Navigation clavier complète, ordre logique et focus toujours visible',
    resume: 'Tout parcours utilisable à la souris doit fonctionner au clavier seul (Tab, flèches, Échap) avec anneau :focus-visible franc et retour du focus à la fermeture.',
    niveau: '[N1]',
    article: [
      { h: 'Le principe', p: 'Selon les critères WCAG 2.1.1 (Clavier), 2.4.7 (Focus visible) et 2.4.11 (Focus non masqué), aucune action ne doit piéger le focus ni exiger un survol de souris pour apparaître. Les contrôles gardent un indicateur visible d’au moins 3:1 et ne disparaissent jamais sous un bandeau collant.' },
      { h: 'Ce que ça change concrètement', p: 'Utiliser de vrais éléments natifs (<button>, <a>, <details>, <dialog>), gérer Escape et les touches fléchées dans les onglets, et rendre explicitement le focus à l’élément déclencheur après fermeture d’une modale ou suppression d’une ligne.' },
      { h: 'La limite à garder en tête', p: 'Ne jamais écrire outline: none sans remplaçant très contrasté, ni poser un tabindex positif (> 0) qui casse l’ordre naturel de lecture.' }
    ],
    source: 'W3C WCAG 2.2 · Critères 2.1.1 Clavier, 2.4.7 Focus visible et 2.4.11 Focus non masqué.',
    sources: [
      {
        label: 'W3C WCAG 2.2 · 2.4.7 Focus Visible & 2.4.11 Focus Not Obscured',
        niveau: '[N1]',
        url: 'https://www.w3.org/TR/WCAG22/#focus-visible',
        ceQuelleDit: 'Exige que tout élément interactif focalisé au clavier présente un repère visuel distinct et ne soit jamais entièrement recouvert par un en-tête ou panneau fixe.',
        application: 'Vérifié dans smoke_site.mjs (--flows, --journey), code_check.mjs et les démos via scroll-margin et :focus-visible.'
      }
    ],
    skill: { label: 'ux-fundamentals-audit · Socle WCAG', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-fundamentals-audit/SKILL.md' },
    controle: {
      regle: 'Parcours complet réalisable à Tab / Shift+Tab / Entrée / Espace / Échap avec :focus-visible net (>= 3:1) et retour du focus garanti.',
      verif: 'Débrancher la souris le temps d’un test complet (navigation, filtre, modale, suppression) et vérifier scroll-margin sous barres fixes.',
      eviter: 'Div cliquable sans rôle ni touche Entrée, outline: none global, ou modale qui rend le focus en haut de page à la fermeture.'
    }
  },
  {
    id: 'gestalt-saillance-hierarchie',
    num: '28',
    nature: 'principe',
    chapitre: 'I. Comment l’œil et le cerveau décident',
    domaine: 'Interface',
    titre: 'Gestalt et saillance : l’espace groupe mieux que les boîtes',
    resume: 'Deux éléments proches (8 px contre 24 px) s’unissent naturellement sans bordure superflue ; limiter la saillance visuelle à 2 variables maximum.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Les lois perceptives de la Gestalt montrent que la proximité spatiale crée des groupes bien plus vite qu’une multiplication de cartes bordées. En parallèle, n’utiliser qu’une ou deux variables de saillance (par exemple taille + graisse, ou contraste + position) dirige immédiatement le regard vers l’action principale.' },
      { h: 'Ce que ça change concrètement', p: 'Remplacer les boîtes imbriquées par du rythme d’espacement net (8 px dans un groupe, 24 px entre groupes) et réserver un seul bouton primaire très contrasté par bloc.' },
      { h: 'La limite à garder en tête', p: 'Ne jamais traduire la loi de Weber-Fechner en ratios CSS rigides universels (« ×1,618 obligatoire »), et traiter toute carte de chaleur prédictive produite par IA comme une hypothèse non mesurée [N6].' }
    ],
    source: 'Wagemans et al. (2012, Gestalt) · Cahier 01 [PER-01..05].',
    sources: [
      {
        label: 'Wagemans et al. (2012) · A Century of Gestalt Psychology (PMC3482144)',
        niveau: '[N2]',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144/',
        ceQuelleDit: 'Synthétise le regroupement perceptif (proximité, similarité, continuité) comme mécanisme pré-attentif structurant la lecture visuelle avant l’analyse consciente.',
        application: 'Règle [PER-01..02] dans ux-ui-design (fiche 20) et le Cahier 01 : privilégier l’espacement au cloisonnement en cartes.'
      }
    ],
    skill: { label: 'ux-ui-design · fiche 20', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/20-perception-gestalt-typo-latence.md' },
    controle: {
      regle: 'Proximité claire (<= 1 niveau d’encadrement) et <= 2 variables de saillance pour l’action principale.',
      verif: 'Flouter visuellement l’écran (test de squint) : l’œil doit distinguer immédiatement groupes et action n° 1 sans compter sur les bordures.',
      eviter: 'Enfermer chaque champ ou chiffre dans une carte séparée (Card Soup) ou multiplier 4 styles de boutons concurrents.'
    }
  },
  {
    id: 'typographie-cognitive-wcag',
    num: '29',
    nature: 'principe',
    chapitre: 'I. Comment l’œil et le cerveau décident',
    domaine: 'Interface',
    titre: 'Typographie cognitive, hauteur d’x et piège WCAG 1.4.12',
    resume: 'Juger la taille au rendu réel (hauteur d’x), imposer tabular-nums sur les chiffres et survivre aux surcharges d’espacement WCAG 1.4.12 sans rien couper.',
    niveau: '[N1]',
    article: [
      { h: 'Le principe', p: 'Deux polices déclarées à 16 px n’ont ni la même hauteur d’x ni le même encombrement réel (Legge & Bigelow, 2011). Quant au critère WCAG 2.2 1.4.12 (Espacement du texte), il n’impose pas un espacement large par défaut : il exige qu’aucun texte ni bouton ne soit tronqué ou superposé si l’utilisateur surcharge interligne (1,5×), paragraphes (2×), lettres (0,12×) et mots (0,16×).' },
      { h: 'Ce que ça change concrètement', p: 'Séparer lisibilité longue (55–75 caractères, max-width: 65ch), distinction stricte des glyphes proches (0/O, 1/l/I) en saisie, chiffres tabulaires (tabular-nums) et fontes WOFF2 auto-hébergées avec size-adjust.' },
      { h: 'La limite à garder en tête', p: 'Aucune police miracle ni règle absolue « sans-serif toujours supérieur au serif » : mesurer la lisibilité et le contraste sur écran réel.' }
    ],
    source: 'W3C WCAG 2.2 (1.4.12) · Legge & Bigelow (2011) · Cahier 01 [TYP-R01..05].',
    sources: [
      {
        label: 'W3C WCAG 2.2 · 1.4.12 Text Spacing',
        niveau: '[N1]',
        url: 'https://www.w3.org/TR/WCAG22/#text-spacing',
        ceQuelleDit: 'Exige qu’aucune perte de contenu ou de fonctionnalité ne survienne lorsque l’utilisateur applique des feuilles de style d’espacement allant jusqu’à 1,5× l’interligne et 0,12 em entre lettres.',
        application: 'Bannir les hauteurs fixes en pixels et overflow: hidden sur les boutons, onglets et cellules de texte.'
      },
      {
        label: 'Legge & Bigelow (2011) · Does Print Size Matter for Reading? (PMC3428264)',
        niveau: '[N2]',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264/',
        ceQuelleDit: 'Établit que la vitesse de lecture dépend de la taille angulaire perçue et de la hauteur d’x davantage que du corps nominal.',
        application: 'Calibrage des échelles typographiques et des polices de repli avec size-adjust.'
      }
    ],
    skill: { label: 'ux-ui-design · fiche 20', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/20-perception-gestalt-typo-latence.md' },
    controle: {
      regle: 'Pas de height fixe sur texte/bouton, tabular-nums sur tous les chiffres alignés, tolérance complète aux surcharges 1.4.12 et zoom 200 %.',
      verif: 'Injecter les 4 surcharges CSS WCAG 1.4.12 puis passer à 200 % : zéro texte coupé ni bouton débordant.',
      eviter: 'Bloquer un intitulé sur une ligne avec height: 36px + overflow: hidden ou laisser trembler des compteurs avec des chiffres proportionnels.'
    }
  },
  {
    id: 'latence-percue-etats',
    num: '05',
    nature: 'principe',
    chapitre: 'II. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Adapter l\'interface aux seuils de latence (et prévoir le vide)',
    resume: 'Sous 100 ms rien ne clignote ; au-delà d\'1 s il faut un squelette structuré, et toujours un plan en cas de vide ou d\'erreur.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Jakob Nielsen distingue trois seuils : <= 100 ms paraît instantané, 100 ms à 1 s maintient le fil de pensée, au-delà d\'1 s l\'attention décroche. Ajouter un squelette sur une réponse de 80 ms provoque un flash perçu comme une lenteur.' },
      { h: 'Ce que ça change concrètement', p: 'Réserver la hauteur du conteneur dès le départ, afficher un squelette fidèle seulement quand l\'attente dépasse 1 s, et livrer d\'emblée l\'état vide utile et l\'erreur avec action Réessayer.' },
      { h: 'La limite à garder en tête', p: 'Désactiver tout scintillement sous prefers-reduced-motion et ne jamais masquer un écran entier derrière un spinner bloquant.' }
    ],
    source: 'Nielsen (1993), Response Times: The 3 Important Limits.',
    sources: [
      {
        label: 'Jakob Nielsen (1993) · Response Times: The 3 Important Limits',
        niveau: '[N2]',
        url: 'https://www.nngroup.com/articles/response-times-3-important-limits/',
        ceQuelleDit: 'Les seuils perceptuels humains sont stables depuis 1968 (Miller) : 0,1 s (réaction directe), 1,0 s (continuité de pensée), 10 s (limite d’attention sans retour de progression).',
        application: 'Différer l’affichage des squelettes de 150 ms, réserver les dimensions (CLS = 0) et prévoir les 4 états : normal, chargement, vide, erreur.'
      }
    ],
    skill: { label: 'ux-ui-design · fiche 20', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/20-perception-gestalt-typo-latence.md' },
    composant: { slug: 'skeleton-empty-states', nom: 'Squelettes de chargement et états vides', contexte: 'Liste de factures · Gestion des 4 états', legende: 'Basculer entre chargement, vide, erreur et données sans saut de hauteur.' }
  },
  {
    id: 'continuite-spatiale',
    num: '06',
    nature: 'principe',
    chapitre: 'II. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Garder ses repères quand une vue s\'ouvre (View Transitions, Révélation circulaire & Transitions fluides)',
    resume: 'Relier l\'élément cliqué au détail, ancrer une Révélation circulaire au geste, ou enchaîner des transitions fluides entre écrans (fluid screen transitions / soft fade + slight slide).',
    niveau: '[N4]',
    article: [
      { h: 'Le principe', p: 'Une coupure sèche ou une animation linéaire brise le fil mental. Relier la vignette au panneau (View Transition) conserve le repère ; pour passer d\'un écran à l\'autre, utiliser des « transitions fluides entre écrans » (smooth page transitions / soft fade + slight slide en 180–260 ms avec cubic-bezier(0.22, 1, 0.36, 1)). Pour une bascule globale (thème clair ↔ sombre), la « Révélation circulaire ancrée au geste » (radial clip-path reveal) jaillit exactement du bouton cliqué sans ease-in.' },
      { h: 'Ce que ça change concrètement', p: 'Pour guider votre IA, nommez exactement l\'effet voulu : « fluid screen transitions » / « smooth page transitions (soft fade + slight slide) », « smooth morph / smart animate », ou « origin-anchored circular View Transition ».' },
      { h: 'La limite à garder en tête', p: 'Jamais plus de 300 ms pour un changement de vue, jamais de courbe linéaire ou ease-in molle, un seul élément morphé à la fois et arrêt complet sous prefers-reduced-motion.' }
    ],
    source: 'Spécification W3C CSS View Transitions Level 1.',
    sources: [
      {
        label: 'W3C · CSS View Transitions Module Level 1',
        niveau: '[N4]',
        url: 'https://drafts.csswg.org/css-view-transitions-1/',
        ceQuelleDit: 'La spécification définit document.startViewTransition() pour interpoler géométriquement un élément nommé (view-transition-name) entre deux états DOM sans bibliothèque.',
        application: 'Un seul élément nommé à la fois, nettoyage dans finally et désactivation complète sous prefers-reduced-motion: reduce.'
      }
    ],
    skill: { label: 'ux-motion-design · SKILL', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/SKILL.md' },
    composant: { slug: 'shared-element-transition', nom: 'Transition d\'élément partagé', contexte: 'Galerie média · Ouverture contextuelle', legende: 'Passage continu d\'une grille de vignettes au détail sans perdre le fil.' }
  },
  {
    id: 'filtres-manipulation-directe',
    num: '07',
    nature: 'principe',
    chapitre: 'II. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Manipulation directe : voir ses filtres actifs et agir dessus',
    resume: 'Un filtre appliqué doit rester visible sous forme de pastille supprimable, avec le compte exact de résultats restants.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Selon Ben Shneiderman, les interfaces efficaces rendent l\'état du système immédiatement visible et réversible : quand une liste paraît vide, l\'utilisateur doit voir quel filtre l\'a réduite et pouvoir le retirer en un geste.' },
      { h: 'Ce que ça change concrètement', p: 'Pastilles de filtres combinables, compteur live annoncé aux lecteurs d\'écran et action « Tout effacer ».' },
      { h: 'La limite à garder en tête', p: 'Rendre chaque pastille focalisable et supprimable au clavier avec un libellé explicite (« Retirer le filtre »).' }
    ],
    source: 'Shneiderman (1983), Direct Manipulation & 8 Golden Rules.',
    sources: [
      {
        label: 'Shneiderman · Eight Golden Rules of Interface Design',
        niveau: '[N2]',
        url: 'https://www.cs.umd.edu/users/ben/goldenrules.html',
        ceQuelleDit: 'Les principes fondateurs imposent la visibilité permanente de l’état système, le feedback informatif et la réversibilité immédiate des actions (easy reversal).',
        application: 'Chaque filtre actif reste manipulable individuellement avec compteur de résultats annoncé en aria-live.'
      }
    ],
    skill: { label: 'ux-forms-navigation · fiche 10', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-forms-navigation/references/10-navigation-listes-kanban-statuts.md' },
    composant: { slug: 'filter-chips', nom: 'Filtres en pastilles et vues enregistrées', contexte: 'Suivi tickets · Tri multicritères', legende: 'Pastilles combinables, raccourcis de vues et compteur mis à jour.' }
  },
  {
    id: 'retour-non-bloquant-annulation',
    num: '08',
    nature: 'principe',
    chapitre: 'II. Temps, mouvement et contrôle',
    domaine: 'Méthode',
    titre: 'Privilégier le droit à l\'erreur (Annuler) aux modales d\'alerte',
    resume: 'Demander « Êtes-vous sûr ? » à chaque action fatigue l\'attention ; exécuter puis offrir 5 secondes pour annuler est plus sûr.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'À force de cliquer machinalement sur « Oui, supprimer » dans des boîtes de confirmation répétitives, l\'utilisateur ne les lit plus. Pour toute action réversible, agir tout de suite et afficher un bandeau « Annuler » restaure le contrôle réel.' },
      { h: 'Ce que ça change concrètement', p: 'La confirmation modale redevient crédible parce qu\'on la réserve uniquement aux destructions irréversibles ou paiements.' },
      { h: 'La limite à garder en tête', p: 'Annoncer le message dans une zone aria-live polie et mettre le compte à rebours en pause quand l\'utilisateur survole ou focalise le bouton Annuler.' }
    ],
    source: 'Norman (Design of Everyday Things) & Shneiderman.',
    sources: [
      {
        label: 'Don Norman · Design of Everyday Things (Forcing Functions)',
        niveau: '[N2]',
        url: 'https://jnd.org/design-thinking-and-the-design-of-everyday-things/',
        ceQuelleDit: 'L’erreur humaine est souvent induite par des confirmations répétitives qui automatisent le clic réflexe ; rendre l’action annulable réduit les erreurs graves.',
        application: 'Snackbars avec bouton « Annuler » prioritaire sur les suppressions non critiques (composant #25 snackbar-undo).'
      }
    ],
    skill: { label: 'ux-ui-design · registre 00B', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/00B-registre-central-regles.md' },
    composant: { slug: 'snackbar-undo', nom: 'Message éphémère avec annulation', contexte: 'Boîte de réception · Archivage rapide', legende: 'Confirmation courte avec action Annuler sans interrompre le flux.' }
  },
  {
    id: 'couleurs-contraste-oklch',
    num: '26',
    nature: 'principe',
    chapitre: 'II. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Contraste mesuré (4,5:1 / 3:1) et jamais la couleur seule',
    resume: 'Un texte courant exige au moins 4,5:1 de contraste (3:1 pour grands titres et bordures d’état) et tout signal critique double la teinte d’un texte ou d’une icône.',
    niveau: '[N1]',
    article: [
      { h: 'Le principe', p: 'WCAG 2.2 (1.4.3 Contraste minimum, 1.4.11 Contraste non textuel et 1.4.1 Utilisation de la couleur) interdit de distinguer un succès, une erreur ou une courbe uniquement par la couleur. Les jetons en espace OKLCH permettent de calibrer la clarté perceptuelle à la fois en thème clair et en thème sombre.' },
      { h: 'Ce que ça change concrètement', p: 'Mesurer automatiquement les rapports sur fond réel (y compris sur surface translucide) et associer chaque statut à un signe explicite (icône + libellé + motif).' },
      { h: 'La limite à garder en tête', p: 'Attention aux textes blancs sur boutons bleu/orange vifs ou gris clairs sur fond crème : toujours mesurer sur les deux thèmes.' }
    ],
    source: 'W3C WCAG 2.2 · Critères 1.4.1, 1.4.3 et 1.4.11 · inspect-contrast.mjs.',
    sources: [
      {
        label: 'W3C WCAG 2.2 · 1.4.3 Contrast (Minimum) & 1.4.1 Use of Color',
        niveau: '[N1]',
        url: 'https://www.w3.org/TR/WCAG22/#contrast-minimum',
        ceQuelleDit: 'Fixe le seuil minimal de 4,5:1 pour le texte normal, 3:1 pour les composants d’interface/graphiques et interdit la couleur comme unique vecteur d’information.',
        application: 'Mesuré automatiquement sur chaque composant et sur l’accueil par inspect-contrast.mjs dans smoke_site.mjs.'
      }
    ],
    skill: { label: 'ux-art-direction · OKLCH & contrastes', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-art-direction/SKILL.md' },
    controle: {
      regle: 'Contraste texte >= 4,5:1, contrôles/bordures >= 3:1 en clair ET en sombre ; chaque état codé par couleur + texte/icône.',
      verif: 'Lancer inspect-contrast.mjs et simuler le mode forced-colors ainsi que la vision monochrome.',
      eviter: 'Libellés gris pastel (#999 sur blanc), texte sur dégradé non protégé ou pastille rouge/verte sans intitulé.'
    }
  },
  {
    id: 'microcopie-etats-limites',
    num: '27',
    nature: 'principe',
    chapitre: 'II. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Microcopie d’action et conception des 4 états réels',
    resume: 'Un écran n’est jamais livré uniquement sur données parfaites : prévoir vide utile, chargement calme, erreur actionnable et libellés ×3.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'Une interface crédible nomme chaque bouton par l’action précise qu’il déclenche (« Enregistrer les modifications » plutôt que « Envoyer »), explique quoi faire quand une liste est vide et survit à des intitulés trois fois plus longs ou aux données extrêmes (0, 99 999) sans casser la mise en page.' },
      { h: 'Ce que ça change concrètement', p: 'Utiliser tabular-nums sur tous les chiffres alignés, prévoir text-overflow / retour à la ligne sûr (min-width: 0) et tester la vue vide et la vue en panne avant de livrer.' },
      { h: 'La limite à garder en tête', p: 'Ne jamais inventer ni réécrire silencieusement les textes d’identité ou d’entreprise du propriétaire : proposer toute reformulation explicitement avant/après.' }
    ],
    source: 'ux-ui-design (fiche 16 & 20) · Bouchon de finition états limites.',
    sources: [
      {
        label: 'ux-ui-design · Surface, états limites et microcopie',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/SKILL.md',
        ceQuelleDit: 'Exige le test de tout écran sur 4 états (normal, chargement, vide, erreur) + débordement 320 px et textes 3× plus longs.',
        application: 'Contrôlé automatiquement dans test_knowledge.mjs (conversation très longue à 375 px) et test_reprise.mjs.'
      }
    ],
    skill: { label: 'ux-ui-design · Socle maître', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/SKILL.md' },
    controle: {
      regle: 'Verbes d’action directs, zéro Lorem ipsum, min-width: 0 sur les colonnes flex/grid, et plan de secours visible en erreur/vide.',
      verif: 'Injecter un intitulé 3× plus long, couper une ressource (503) et inspecter à 320 px sans débordement.',
      eviter: 'Boutons vagues (« Valider », « Cliquer ici »), écrans blancs sans message quand une liste vaut 0 ou saut vertical au chargement.'
    }
  },
  {
    id: 'cinq-temps-inp-anti-flicker',
    num: '30',
    nature: 'principe',
    chapitre: 'II. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Les 5 temps de l’interaction, INP <= 200 ms et anti-flicker',
    resume: 'Séparer retour immédiat, prochain rendu (INP <= 200 ms), réponse serveur, confirmation métier et animation ; temporiser le spinner 150–300 ms.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'En ingénierie web, l’INP (Interaction to Next Paint <= 200 ms au 75e percentile) ne mesure ni la durée d’un appel API lent ni la durée d’une animation de sortie : il mesure le délai jusqu’au prochain rendu visuel après l’action. Distinguer 5 temps évite d’accuser le réseau quand le fil principal JS est bloqué.' },
      { h: 'Ce que ça change concrètement', p: 'Attendre 150–300 ms avant d’afficher un indicateur de chargement, puis le maintenir au moins 300–500 ms pour éviter le flash visuel (anti-flicker). Réserver l’Optimistic UI aux gestes réversibles à faible risque avec retour arrière (rollback) explicite.' },
      { h: 'La limite à garder en tête', p: 'Ne jamais empêcher le collage (paste) dans un champ de saisie ou de mot de passe, et ne jamais masquer un paiement ou une suppression irréversible derrière une validation optimiste.' }
    ],
    tableau: {
      caption: 'Les 5 temps distincts à mesurer sans les confondre',
      headers: ['Temps', 'Ce qu’il mesure', 'Repère technique'],
      rows: [
        ['1. Retour immédiat', 'Accusé de réception visuel au clic ou à la touche', ':active / état pressé < 50 ms'],
        ['2. Prochain rendu (INP)', 'Du geste jusqu’à la première image peinte à l’écran', 'INP <= 200 ms au 75e percentile'],
        ['3. Réponse serveur', 'Temps réseau + traitement backend', 'Indicateur différé de 150–300 ms'],
        ['4. Achèvement métier', 'Confirmation persistée (sans doublon)', 'Mise à jour ou Toast Annuler / Rollback'],
        ['5. Animation de suite', 'Transition fluide vers l’état final', 'Interruptible, GPU uniquement']
      ]
    },
    source: 'web.dev (INP) · Cahier 01 [TIME-01..06] & [LOAD-01].',
    sources: [
      {
        label: 'web.dev · Interaction to Next Paint (INP)',
        niveau: '[N4]',
        url: 'https://web.dev/articles/inp',
        ceQuelleDit: 'Définit l’INP de l’entrée utilisateur au prochain rendu visuel peint et fixe 200 ms comme seuil « Bon » au 75e percentile.',
        application: 'Sépare le blocage du thread principal (INP) des attentes réseau gérées par délai anti-flicker [LOAD-01].'
      }
    ],
    skill: { label: 'qa-perf-observability · Latence & CWV', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/qa-perf-observability/SKILL.md' },
    controle: {
      regle: 'INP <= 200 ms, show-delay 150–300 ms et min-visible 300–500 ms sur indicateurs de chargement, collage (paste) toujours autorisé.',
      verif: 'Throttler le réseau à 400 ms puis 80 ms : aucun flash de spinner à 80 ms, et rollback visible si l’écriture optimiste échoue.',
      eviter: 'Afficher un spinner à t = 0 ms pendant 40 ms ou bloquer onpaste sur un formulaire de connexion ou de facturation.'
    }
  },
  {
    id: 'wayfinding-architecture-info',
    num: '31',
    nature: 'principe',
    chapitre: 'II. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Architecture d’information et 4 repères de wayfinding',
    resume: 'Nommer les menus selon les tâches utilisateur (pas selon les tables SQL) et garantir en permanence où l’on est et comment revenir sans rien perdre.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Une architecture d’information parle la langue des tâches (« Factures à relancer », « Préparer la paie ») plutôt que celle du schéma technique (« Entités / Référentiels »). Dès que le catalogue dépasse 20 entrées, coupler la navigation avec une recherche tolérante et un état « 0 résultat » constructif.' },
      { h: 'Ce que ça change concrètement', p: 'À tout endroit — même en ouvrant directement un lien profond partagé — l’écran répond immédiatement aux 4 repères de wayfinding : Où suis-je ? (titre h1 + onglet actif), D’où viens-je ? (fil d’Ariane hiérarchique), Où aller ensuite ?, Comment revenir en gardant filtres et saisie ?' },
      { h: 'La limite à garder en tête', p: 'Ne jamais confondre fil d’Ariane hiérarchique (structure du site) et bouton Précédent du navigateur (historique de session).' }
    ],
    source: 'Cahier 02 · [IA-01..02] & [WAY-01] · ux-forms-navigation.',
    sources: [
      {
        label: 'Cahier 02 · Architecture de l’information & Wayfinding',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/02-navigation-ecriture-i18n-et-ui-ia.md',
        ceQuelleDit: 'Impose l’alignement sur les tâches réelles et les 4 repères permanents même après arrivée par lien direct profond.',
        application: 'Appliqué entre l’accueil, l’Atelier /composants/ (liens directs #<slug>) et /connaissances/ (#<fiche>).'
      }
    ],
    skill: { label: 'ux-forms-navigation · Navigation', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-forms-navigation/SKILL.md' },
    controle: {
      regle: 'Libellés orientés tâche + 4 repères de wayfinding lisibles dès l’arrivée par lien direct profond.',
      verif: 'Ouvrir une URL interne dans un nouvel onglet, filtrer une liste, ouvrir un détail puis revenir : filtres et position restent intacts.',
      eviter: 'Renommer des menus avec des noms de tables internes ou perdre les critères de recherche au retour d’une fiche.'
    }
  },
  {
    id: 'internationalisation-i18n-rtl',
    num: '32',
    nature: 'principe',
    chapitre: 'II. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Internationalisation (i18n), expansion +40 % et RTL vérifiables',
    resume: 'Prévoir +40 % de longueur de texte, utiliser les propriétés logiques CSS (inline-start), isoler les valeurs mixtes avec <bdi> et respecter Intl.PluralRules.',
    niveau: '[N1]',
    article: [
      { h: 'Le principe', p: 'Un texte traduit du français ou de l’anglais vers l’allemand ou certaines langues européennes s’allonge couramment de 30 à 40 %. Les largeurs fixes en pixels et la concaténation naïve de pluriels cassent dès la première langue ajoutée.' },
      { h: 'Ce que ça change concrètement', p: 'Écrire margin-inline-start et text-align: start au lieu de left/right ; entourer URLs, montants et identifiants LTR par <bdi> en contexte RTL ; utiliser Intl.PluralRules (catégories CLDR zero/one/two/few/many/other) ; et séparer langue d’affichage, devise facturée et fuseau horaire IANA.' },
      { h: 'La limite à garder en tête', p: 'Ne jamais activer de langues factices non relues, et en mode RTL inverser les flèches de direction sans retourner les icônes universelles comme horloges ou coches.' }
    ],
    source: 'MDN Intl.PluralRules · CSS Logical Properties · Cahier 02 [I18N-01..04].',
    sources: [
      {
        label: 'MDN · Intl.PluralRules & CSS Logical Properties',
        niveau: '[N3]',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules',
        ceQuelleDit: 'Gère nativement les règles de pluralisation CLDR des langues et l’adaptation géométrique LTR/RTL sans duplication de feuilles CSS.',
        application: 'Socle de la fiche 12 d’ux-ui-design et du Cahier 02 sur les interfaces multilingues.'
      }
    ],
    skill: { label: 'ux-ui-design · fiche 12 (i18n)', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/12-i18n-et-localisation.md' },
    controle: {
      regle: 'Dimensionnement intrinsèque (+40 % d’expansion), propriétés logiques CSS, <bdi> sur données mixtes et Intl.PluralRules.',
      verif: 'Basculer une vue en texte +40 % puis en dir="rtl" : aucun bouton coupé ni numéro de téléphone inversé.',
      eviter: 'Représenter une langue par un drapeau national, figer width: 120px sur un CTA ou écrire (n > 1 ? "s" : "").'
    }
  },
  {
    id: 'encodage-cleveland-mcgill',
    num: '09',
    nature: 'principe',
    chapitre: 'III. Données et sincérité — Principes',
    domaine: 'Données',
    titre: 'Choisir la longueur avant l\'angle (Cleveland & McGill)',
    resume: 'L\'œil compare avec précision des barres alignées sur zéro, pas des parts de camembert ni des aires.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Les expériences de perception graphique de Cleveland & McGill établissent une hiérarchie nette : position sur une échelle commune et longueur sont lues bien plus justement que les angles, pentes ou surfaces.' },
      { h: 'Ce que ça change concrètement', p: 'Dès qu\'il faut classer ou comparer plus de 3 catégories, un diagramme en barres à ligne de base zéro remplace avantageusement un camembert.' },
      { h: 'La limite à garder en tête', p: 'Ne jamais tronquer l\'axe à zéro sur des barres : cela gonfle visuellement de petits écarts.' }
    ],
    source: 'Cleveland & McGill (1984), Graphical Perception.',
    sources: [
      {
        label: 'Cleveland & McGill (1984) · JASA (DOI)',
        niveau: '[N2]',
        url: 'https://doi.org/10.1080/01621459.1984.10478080',
        ceQuelleDit: 'Classement expérimental de 10 encodages graphiques élémentaires : la position sur échelle commune arrive en 1er, devant la longueur ; l’angle et l’aire génèrent le plus d’erreur d’estimation.',
        application: 'Privilégier bar-chart, diverging-bars ou waffle-chart à ligne de base 0 plutôt que camemberts ou jauges.'
      }
    ],
    skill: { label: 'ux-dataviz-admin · fiche 12', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-dataviz-admin/references/12-guide-question-graphique.md' },
    composant: { slug: 'bar-chart', nom: 'Diagramme en barres', contexte: 'Analyse ventes · Classement produits', legende: 'Comparaison directe sur axe commun à zéro et étiquettes lisibles.' }
  },
  {
    id: 'fraicheur-qualite-donnees',
    num: '10',
    nature: 'principe',
    chapitre: 'III. Données et sincérité — Principes',
    domaine: 'Données',
    titre: 'Afficher l\'âge d\'une donnée plutôt que feindre le temps réel',
    resume: 'Un chiffre obsolète présenté comme actuel fausse la décision ; toujours dater et donner le geste de mise à jour.',
    niveau: '[N4]',
    article: [
      { h: 'Le principe', p: 'Parmi les six dimensions classiques de qualité des données, l\'actualité (timeliness) conditionne la confiance dans un tableau de bord : l\'utilisateur doit savoir si le nombre vient d\'il y a 2 minutes ou d\'un import nocturne.' },
      { h: 'Ce que ça change concrètement', p: 'Un témoin discret affiche l\'horodatage exact, passe en avertissement si la source devient ancienne et propose un bouton Actualiser accessible.' },
      { h: 'La limite à garder en tête', p: 'Distinguer visuellement l\'état par icône et texte explicite, jamais uniquement par un point vert ou rouge.' }
    ],
    source: 'DAMA-DMBOK & WCAG 2.2 (1.4.1 Use of Color).',
    sources: [
      {
        label: 'W3C WCAG 2.2 · 1.4.1 Use of Color',
        niveau: '[N1]',
        url: 'https://www.w3.org/TR/WCAG22/#use-of-color',
        ceQuelleDit: 'La couleur ne doit jamais être le seul moyen visuel utilisé pour transmettre une information, indiquer une action, demander une réponse ou distinguer un élément visuel.',
        application: 'Chaque badge de fraîcheur combine texte explicite (« Mis à jour il y a 2 min » / « Données anciennes »), icône distincte et bouton Actualiser.'
      }
    ],
    skill: { label: 'ux-dataviz-admin · fiche 11', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-dataviz-admin/references/11-mesures-kpi-et-qualite-donnees.md' },
    composant: { slug: 'data-freshness', nom: 'Badge de fraîcheur des données', contexte: 'Synchronisation connecteur · État cache', legende: 'Horodatage net, simulation d\'ancienneté et relance immédiate.' }
  },
  {
    id: 'interface-potemkine',
    num: '11',
    nature: 'principe',
    chapitre: 'III. Données et sincérité — Principes',
    domaine: 'Méthode',
    titre: 'Bannir l\'Interface Potemkine (fausses maquettes HTML, règle S31)',
    resume: 'Ne jamais bricoler un faux mini-écran décoratif en HTML : soit une vraie capture vérifiée, soit un vrai composant manipulable, soit rien.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'En architecture logicielle et design produit, on appelle « Interface Potemkine » (fake-hero / fake-dashboard mockup) une façade HTML qui imite un écran d\'application — fausses fenêtres, boutons inertes, faux graphiques ou chiffres creux — sans vrai produit fonctionnel derrière.' },
      { h: 'Ce que ça change concrètement', p: 'La règle S31 d\'Agent Skills Suite l\'interdit absolument : pour prouver un rendu, on montre soit une capture réelle d\'écran généré et vérifié dans un navigateur, soit un composant autonome réellement cliquable et testable avec son code exact.' },
      { h: 'La limite à garder en tête', p: 'Utiliser des données factices (synthetic-data) dans un composant vivant reste parfaitement sain dès lors qu\'on affiche la mention « fictif » et que chaque contrôle fonctionne réellement au clavier, à la souris et au doigt.' }
    ],
    source: 'Agent Skills Suite · Registre central 00B & Règle S31 (15-signatures-slop-detectables.md).',
    sources: [
      {
        label: '15-signatures-slop-detectables.md · Signature S31',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/15-signatures-slop-detectables.md',
        ceQuelleDit: 'Définit l\'Interface Potemkine (S31) — mini-dashboard HTML décoratif avec boutons factices ou valeurs « [nombre] » — comme un défaut éliminatoire de slop IA.',
        application: 'Remplacement des faux écrans HTML par des captures 1440×900 vérifiées sur l\'accueil et par 75 vrais composants manipulables dans /composants/.'
      },
      {
        label: '00B — Registre central · Règle SLOP-02',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/00B-registre-central-regles.md',
        ceQuelleDit: 'Impose l\'audit systématique S1–S33 avant toute livraison UI, sans dérogation silencieuse.',
        application: 'Interdiction de montrer un faux code ou un aperçu simulé à la place d\'un vrai rendu vérifié.'
      }
    ],
    skill: { label: 'ux-ui-design · fiche 15 (S31)', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/15-signatures-slop-detectables.md' },
    composant: { slug: 'corner-cutout-card', nom: 'Carte à encoche d\'angle', contexte: 'Composant vivant #75 · Aucun décor factice', legende: 'Vrai composant manipulable et personnalisable avec son code autonome.' }
  },
  {
    id: 'confiance-calibree-couleurs',
    num: '33',
    nature: 'principe',
    chapitre: 'III. Données et sincérité — Principes',
    domaine: 'Méthode',
    titre: 'Confiance calibrée et vérité sur la psychologie des couleurs',
    resume: 'Séparer explicitement Observé, Estimé et Généré par IA ; aucune loi scientifique universelle ne relie une couleur à une émotion unique.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'En psychologie des facteurs humains (Lee & See, 2004), une interface sûre calibre la confiance : elle évite autant la méfiance que la sur-confiance aveugle envers une réponse d’IA. En parallèle, les études interculturelles (Elliot & Maier 2014, Jonauskaite et al. 2020) montrent que le sens des couleurs dépend du contexte de tâche, de la langue et de la culture.' },
      { h: 'Ce que ça change concrètement', p: 'Indiquer systématiquement la provenance d’un résultat (mesuré avec date, estimé avec intervalle, ou proposé par IA à relire). En direction artistique, tester la palette sur les vrais contenus et le public visé plutôt que d’appliquer des slogans figés ou d’ériger la règle « 60-30-10 » en vérité scientifique [N5].' },
      { h: 'La limite à garder en tête', p: 'La couleur ne peut jamais remplacer texte et icône pour un statut d’erreur ou d’alerte (WCAG 1.4.1).' }
    ],
    source: 'Lee & See (2004) · Jonauskaite et al. (2020) · Cahier 01 [TRUST-01], [COL-01].',
    sources: [
      {
        label: 'Jonauskaite et al. (2020) · Universal Patterns in Color-Emotion Associations',
        niveau: '[N2]',
        url: 'https://doi.org/10.1177/0956797620948810',
        ceQuelleDit: 'Analyse sur 30 nations que les associations couleur-émotion varient selon la culture, le langage et le contexte, interdisant toute règle chromatique simpliste.',
        application: 'Règle [COL-01] : ne jamais justifier une palette par des mythes pseudo-psychologiques ; privilégier contraste WCAG et cohérence de marque.'
      }
    ],
    skill: { label: 'ux-art-direction · Sens des couleurs', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-art-direction/SKILL.md' },
    controle: {
      regle: 'Distinguer visuellement Observé / Estimé / Généré par IA et justifier les couleurs par contraste, hiérarchie et contexte culturel réel.',
      verif: 'Relire chaque écran en vérifiant que l’utilisateur sait ce qui est certain et ce qui reste à vérifier ou relire.',
      eviter: 'Inventer « le bleu inspire 80 % de confiance » ou présenter une estimation d’IA comme une donnée comptable certifiée.'
    }
  },
  {
    id: 'vingt-deux-antipatterns-ux',
    num: '34',
    nature: 'principe',
    chapitre: 'III. Données et sincérité — Principes',
    domaine: 'Interface',
    titre: 'Les anti-patterns UX mesurables (Card Soup, Modal Hell, Disabled Trap…)',
    resume: 'Distinguer les défauts mesurables sans exception (faux cliquable, saut de mise en page, piège désactivé) des choix contextuels encadrés.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'Interdire un motif en bloc sans contexte conduit à des dogmes rigides : une modale est mauvaise en chaîne sur des micro-éditions (Modal Hell), mais utile avant une suppression irréversible. En revanche, certains défauts restent éliminatoires partout (fausse affordance, absence de retour, erreur silencieuse, bouton désactivé sans raison).' },
      { h: 'Ce que ça change concrètement', p: 'Face à un défaut identifié, l’agent applique l’alternative exacte et vérifiable : espacement plutôt que Card Soup, édition directe ou Toast Annuler plutôt que Modal Hell, explication claire plutôt qu’un bouton grisé muet.' },
      { h: 'La limite à garder en tête', p: 'Si une exception contextuelle s’impose (ex. vue comparative dense), la documenter explicitement avec son test clavier et mobile.' }
    ],
    tableau: {
      caption: 'Principaux anti-patterns UX et alternatives vérifiables (Cahier 02 · #182)',
      headers: ['Anti-pattern', 'Symptôme', 'Alternative attendue'],
      rows: [
        ['Card Soup / Nested Cards', 'Boîtes bordées empilées sur 3 niveaux', 'Rythme d’espace + filets 1 px, <= 2 surfaces'],
        ['Fake Affordance', 'Badge décoratif stylé comme un bouton', 'Séparer visuellement étiquette statique et action'],
        ['Disabled Trap', 'Bouton grisé sans dire ce qui manque', 'Libellé ou indice explicite de condition requise'],
        ['Modal Hell', 'Popups à répétition pour éditer ou confirmer', 'Édition en place ou action directe + Toast Annuler'],
        ['Mystery Meat / Hover-only', 'Icône seule ou menu invisible avant survol', 'Libellé visible + déclenchement clavier/tactile'],
        ['Scroll Hijacking', 'Détournement forcé du défilement natif', 'Scroll natif + animation réversible optionnelle']
      ]
    },
    source: 'Cahier 02 · Synthèse des 22 anti-patterns UX (#182).',
    sources: [
      {
        label: 'Cahier 02 · Synthèse des 22 anti-patterns UX (#182)',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/02-navigation-ecriture-i18n-et-ui-ia.md',
        ceQuelleDit: 'Classe les défauts UX mesurables (zéro exception) face aux choix contextuels avec exception documentée.',
        application: 'Grille de relecture de ux-ui-design et ux-fundamentals-audit sur les captures 1440×900 et 375×812 px.'
      }
    ],
    skill: { label: 'ux-fundamentals-audit · Anti-patterns', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-fundamentals-audit/SKILL.md' },
    controle: {
      regle: 'Zéro Fake Affordance, zéro Disabled Trap muet, zéro Layout Shift et alternance saine de densité sans Card Soup.',
      verif: 'Passer les 6 lignes du tableau sur chaque nouvel écran à la souris et au clavier.',
      eviter: 'Empiler des cartes vides de hiérarchie ou bloquer un formulaire sans indiquer le champ fautif.'
    }
  },
  {
    id: 'objectif-bullet-chart',
    num: 'C1',
    nature: 'conseil',
    chapitre: 'IV. Conseils et choix selon le cas',
    domaine: 'Données',
    titre: 'Situer chaque chiffre face à une cible (bullet chart)',
    resume: 'Un indicateur seul ne dit pas s\'il est bon : associer valeur, cible et zones qualitatives dans un espace compact.',
    niveau: '[N4]',
    article: [
      { h: 'Le conseil', p: 'Stephen Few a conçu le graphique en balle (bullet chart) pour remplacer les jauges demi-cercle encombrantes des tableaux de bord : sur une seule ligne, on lit la mesure actuelle, le repère d\'objectif et les seuils bas/moyen/bon.' },
      { h: 'Quand l\'utiliser', p: 'Quand plusieurs KPI suivent un objectif chiffré et doivent se comparer verticalement dans une colonne sans multiplier les graphiques décoratifs.' },
      { h: 'La limite à garder en tête', p: 'Toujours écrire les valeurs chiffrées et la cible à côté : ne jamais laisser une bande de couleur sans légende numérique.' }
    ],
    source: 'Stephen Few (2006), Bullet Graph Design Specification.',
    sources: [
      {
        label: 'Stephen Few (2006) · Bullet Graph Spec (PDF)',
        niveau: '[N4]',
        url: 'https://www.perceptualedge.com/articles/misc/Bullet_Graph_Design_Spec.pdf',
        ceQuelleDit: 'Remplace les compteurs de voiture sur les dashboards par une barre linéaire compacte associant valeur réelle, trait d’objectif et bandes d’arrière-plan qualitatives.',
        application: 'Chaque KPI cible est rendu avec ses bornes exactes et son écart textuel à l’objectif.'
      }
    ],
    skill: { label: 'ux-dataviz-admin · fiche 11', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-dataviz-admin/references/11-mesures-kpi-et-qualite-donnees.md' },
    composant: { slug: 'bullet-chart', nom: 'Barre-objectif (bullet chart)', contexte: 'Tableau de bord direction · KPI trimestriel', legende: 'Valeur mesurée, barre cible et zones de performance en ligne.' }
  },
  {
    id: 'ecart-waterfall-chart',
    num: 'C2',
    nature: 'conseil',
    chapitre: 'IV. Conseils et choix selon le cas',
    domaine: 'Données',
    titre: 'Décomposer un passage entre deux chiffres (cascade)',
    resume: 'Pour expliquer comment on passe d\'un solde de départ à un solde final, montrer chaque contribution positive et négative.',
    niveau: '[N4]',
    article: [
      { h: 'Le conseil', p: 'Comparer seulement « avant = 4 200 € » et « après = 3 370 € » laisse la cause invisible. Un pont en cascade accroche chaque barre là où la précédente s\'est arrêtée pour rendre visibles apports et pertes.' },
      { h: 'Quand l\'utiliser', p: 'Utile pour expliquer un écart budgétaire ou d\'audience : totaux neutres, variations signées (+ / −) en texte autant qu\'en couleur.' },
      { h: 'La limite à garder en tête', p: 'Rester sous 8 étapes intermédiaires sur un même graphique ; au-delà, regrouper les postes mineurs sous « Autres ».' }
    ],
    source: 'Graphiques décisionnels (ux-dataviz-admin · fiche 10).',
    sources: [
      {
        label: 'ux-dataviz-admin · Fiche 10 Graphiques décisionnels',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-dataviz-admin/references/10-graphiques-decisionnels.md',
        ceQuelleDit: 'Documente quand préférer un graphique en cascade à deux barres côte à côte, comment préserver les signes +/− au lecteur d’écran et comment traiter les totaux partiels.',
        application: 'Implémenté dans le composant #41 waterfall-chart avec cumul navigable au clavier.'
      }
    ],
    skill: { label: 'ux-dataviz-admin · fiche 10', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-dataviz-admin/references/10-graphiques-decisionnels.md' },
    composant: { slug: 'waterfall-chart', nom: 'Cascade (waterfall chart)', contexte: 'Suivi de trésorerie · Écart mensuel', legende: 'Hausses, baisses signées et solde cumulé inspectables au clavier.' }
  },
  {
    id: 'simulation-what-if',
    num: 'C3',
    nature: 'conseil',
    chapitre: 'IV. Conseils et choix selon le cas',
    domaine: 'Données',
    titre: 'Remplacer le formulaire figé par une simulation en direct',
    resume: 'Quand l\'utilisateur cherche un compromis, laisser glisser le paramètre clé et afficher le nouvel équilibre sans rechargement.',
    niveau: '[N4]',
    article: [
      { h: 'Le conseil', p: 'Un écran qui oblige à taper un montant, cliquer sur « Calculer » puis retenir l\'ancien résultat interdit l\'exploration. Un curseur relié directement au résultat calculé montre la sensibilité d\'un choix.' },
      { h: 'Quand l\'utiliser', p: 'Parfait sur un simulateur financier ou de quota : garder la valeur de départ comme repère visible face au réglage testé.' },
      { h: 'La limite à garder en tête', p: 'Assurer la manipulation au clavier (flèches sur input range) et utiliser tabular-nums pour éviter que les chiffres tremblent.' }
    ],
    source: 'Rétroaction immédiate & typographie numérique.',
    sources: [
      {
        label: 'ux-dataviz-admin · Fiche 10 & tabular-nums',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-dataviz-admin/references/10-graphiques-decisionnels.md',
        ceQuelleDit: 'Un simulateur direct doit garder la courbe ou le repère de référence figé en arrière-plan pour éviter de perdre l’ordre de grandeur pendant le glissement.',
        application: 'Mise en œuvre dans #59 what-if-slider avec mise à jour immédiate et tabular-nums.'
      }
    ],
    skill: { label: 'ux-ui-design · fiche 20', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/20-perception-gestalt-typo-latence.md' },
    composant: { slug: 'what-if-slider', nom: 'Simulateur à curseur', contexte: 'Prévision budgétaire · Hypothèse d\'épargne', legende: 'Recalcul en direct avec scénario initial visible en repère.' }
  },
  {
    id: 'matieres-optiques-verre',
    num: 'C8',
    nature: 'conseil',
    chapitre: 'IV. Conseils et choix selon le cas',
    domaine: 'Interface',
    titre: 'Matières optiques : choisir entre Liquid Glass, Acrylic, Mica et Glassmorphism',
    resume: 'Chaque matière translucide a un rôle précis (contrôles flottants, tiroirs transitoires, fond de fenêtre) et exige un repli opaque sous prefers-reduced-transparency.',
    niveau: '[N3]',
    article: [
      { h: 'Le conseil', p: 'Confondre toutes les translucidités sous le terme « verre flouté » mène à des pages illisibles et coûteuses en GPU. En pratique, Liquid Glass (Apple) s’applique aux contrôles flottants qui survolent du contenu riche ; Acrylic (Microsoft Fluent) aux panneaux transitoires ; Mica à l’arrière-plan de la fenêtre principale ; et le Glassmorphism classique à 2 ou 3 zones ponctuelles maximum.' },
      { h: 'Quand l’utiliser', p: 'Uniquement sur une barre de navigation flottante, un dock, un menu contextuel ou un panneau latéral transitoire lorsque la direction artistique choisie (comme Liquid Glass dans l’Atelier) le justifie.' },
      { h: 'La limite à garder en tête', p: 'Toujours fournir un repli opaque sous @media (prefers-reduced-transparency: reduce), garantir >= 4,5:1 sur le pire arrière-plan possible et ne jamais mettre de longs formulaires ou tableaux denses sur du verre flouté.' }
    ],
    tableau: {
      caption: 'Comparatif des 4 matières optiques (Cahier 03 · [MAT-01..02])',
      headers: ['Matière', 'Rôle exact', 'Limite & repli obligatoire'],
      rows: [
        ['Liquid Glass', 'Flou saturé + arête spéculaire + réfraction sur contrôles flottants', 'Contraste >= 4,5:1 sur pire fond + repli opaque'],
        ['Acrylic', 'Flou + teinte + micro-bruit sur tiroirs/menus transitoires', 'Couleur unie hors focus ou GPU contraint'],
        ['Mica', 'Légère teinte du fond d’écran sur la fenêtre de base seule', 'Jamais empilé sur plusieurs cartes successives'],
        ['Glassmorphism', 'Flou + transparence + bordure fine décorative', '<= 2–3 zones ; interdit sur texte long ou tableau']
      ]
    },
    source: 'Cahier 03 · Matières optiques [MAT-01..02] & MDN prefers-reduced-transparency.',
    sources: [
      {
        label: 'Cahier 03 · Matières optiques & design génératif',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/03-motion-moteurs-matieres-et-14-repos.md',
        ceQuelleDit: 'Distingue Liquid Glass, Acrylic, Mica et Glassmorphism avec leurs emplacements légitimes et l’obligation de repli réduit.',
        application: 'Différencie clairement les DA Liquid Glass et Organique & Gooey dans website/composants/styles-da.js.'
      }
    ],
    skill: { label: 'ux-art-direction · Matières optiques', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-art-direction/SKILL.md' },
    controle: {
      regle: 'Matière réservée aux contrôles/tiroirs transitoires, repli opaque prefers-reduced-transparency et contraste mesuré >= 4,5:1.',
      verif: 'Tester le rendu au-dessus d’une zone très claire puis très sombre et activer prefers-reduced-transparency.',
      eviter: 'Empiler 5 cartes backdrop-filter sur un tableau de données ou poser du texte gris fin sur une image mouvante.'
    }
  },
  {
    id: 'transition-de-vue', num: 'C4', nature: 'conseil', domaine: 'Mouvement',
    chapitre: 'V. Mouvement et continuité',
    titre: 'Transition de vue (View Transitions)',
    resume: 'Comment passer de la galerie à une œuvre sans perdre sa place ? Suivez le disque rouge à l’aller, puis revenez à la collection.',
    niveau: '[N5]',
    article: [
      { h: 'Le repère', p: 'Gardez un élément reconnaissable pendant le changement d’écran. Ici, la même estampe quitte la liste et prend sa place dans la fiche.' },
      { h: 'Le retour', p: 'Préservez les filtres et la position. Au retour, rendez le focus à l’œuvre choisie. Une nouvelle action interrompt le mouvement en cours.' },
      { h: 'Quand rester instantané', p: 'Respectez le choix du projet. Sans prise en charge des View Transitions ou en mouvement réduit, changez de vue immédiatement. Le titre et la sélection restent identifiables.' }
    ],
    source: 'MDN · View Transition API',
    sources: [{ label: 'View Transition API', niveau: '[N3]',
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API',
      ceQuelleDit: 'Cette API permet d’animer des changements de contenu au sein d’un document ou entre documents.',
      application: 'La démo nomme uniquement l’estampe de la collection. Le reste de la page conserve sa position.' }],
    skill: { label: 'ux-motion-design · fiche 02', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/02-techniques-recettes.md' },
    composant: { motion: 'view', nom: 'Galerie d’estampes', contexte: 'Collection et fiche' }
  },
  {
    id: 'entree-en-cascade', num: 'C5', nature: 'conseil', domaine: 'Mouvement',
    chapitre: 'V. Mouvement et continuité',
    titre: 'Entrée en cascade (staggered animation)',
    resume: 'Comment construire une page sous les yeux du lecteur ? Sur cette fiche d’exposition, le titre, la date et le lieu arrivent dans l’ordre de lecture.',
    niveau: '[N5]',
    article: [
      { h: 'Le rythme', p: 'Une entrée en cascade, ou stagger, décale le début de quelques apparitions. Regroupez les éléments qui se lisent ensemble.' },
      { h: 'La première visite', p: 'Essayez trois groupes de 240 ms, espacés de 50 ms. Le dernier finit après 340 ms. Comparez au ralenti, puis à vitesse normale. Ces durées sont un exemple.' },
      { h: 'Quand rester instantané', p: 'Gardez les commandes, les erreurs et les données urgentes disponibles. Au retour, au filtrage ou en mouvement réduit, affichez le résultat sans délai.' }
    ],
    source: 'MDN · animation-delay',
    sources: [{ label: 'Décalage des animations CSS', niveau: '[N3]',
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay',
      ceQuelleDit: 'Chaque animation peut commencer après un délai choisi indépendamment de sa durée.',
      application: 'La démo utilise trois départs à 0, 50 et 100 ms. Le ralenti multiplie les délais et la durée par quatre.' }],
    skill: { label: 'ux-motion-design · fiche 01', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/01-principes-systeme-choregraphie.md' },
    composant: { motion: 'stagger', nom: 'Invitation à une exposition', contexte: 'Titre, date et lieu' }
  },
  {
    id: 'motion-philosophie',
    num: '19',
    nature: 'principe',
    chapitre: 'V. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Philosophie Motion & accessibilité WCAG (jamais d’animation bloquante)',
    resume: 'Une interface doit sembler vivante, continue et réactive, sans que ses animations deviennent un obstacle à son utilisation.',
    niveau: '[N1]',
    article: [
      { h: 'Le principe', p: 'Le mouvement sert la compréhension, la continuité spatiale et la réactivité. Il ne doit jamais bloquer un clic, ralentir la lecture ni déclencher d’inconfort vestibulaire : les préférences système (prefers-reduced-motion, WCAG 2.3.3) et la prévention des clignotements ou boucles distrayantes (WCAG 2.2.2, 2.3.1) priment toujours sur l’esthétique.' },
      { h: 'Ce que ça change concrètement', p: 'Concevoir l’état final lisible sans animation dès le départ ; sous prefers-reduced-motion: reduce, supprimer translations, zooms, parallaxes et décalages longs (et arrêter toute animation infinie ou > 5 s sur le contenu).' },
      { h: 'La limite à garder en tête', p: 'Un profil « Sobre » conserve des transitions courtes fonctionnelles ; ce n’est pas un synonyme de suppression totale des repères, tandis qu’un profil « Expressif » ne justifie jamais d’entraver la saisie ou la navigation.' }
    ],
    source: 'W3C WCAG 2.2 (2.3.3, 2.2.2, 2.3.1) · ux-motion-design 1.9.0.',
    sources: [
      {
        label: 'W3C WCAG 2.2 · 2.3.3 Animation from Interactions',
        niveau: '[N1]',
        url: 'https://www.w3.org/TR/WCAG22/#animation-from-interactions',
        ceQuelleDit: 'Les animations déclenchées par une interaction doivent pouvoir être désactivées via prefers-reduced-motion lorsqu’elles ne sont pas indispensables à l’action.',
        application: 'Vérifié automatiquement sur chaque page et démo par smoke_site.mjs en mode reduce (0 animation infinie, 0 bloc masqué).'
      },
      {
        label: 'MDN · prefers-reduced-motion',
        niveau: '[N3]',
        url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion',
        ceQuelleDit: 'Documente l’adaptation CSS et JS (`matchMedia`) pour respecter la préférence utilisateur de mouvement réduit.',
        application: 'Appliqué dans demo.css, tokens.css, app.js, library.js et connaissances.css.'
      }
    ],
    skill: { label: 'ux-motion-design · fiche 03', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/03-accessibilite-performance-recette.md' },
    controle: {
      regle: 'État statique complet sous prefers-reduced-motion ; <= 3 flashs/s (WCAG 2.3.1) ; zéro animation bloquante ou scroll hijacking.',
      verif: 'Rejouer le site avec prefers-reduced-motion: reduce et vérifier que chaque panneau, dialogue et graphique répond immédiatement.',
      eviter: 'Bloquer pointer-events pendant une intro, cacher du texte avec opacity: 0 irrécupérable ou boucler sans bouton Pause.'
    }
  },
  {
    id: 'motion-interruptible-reversible',
    num: '20',
    nature: 'principe',
    chapitre: 'V. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Continuité : Interruptible Motion & Reversible Motion',
    resume: 'Une animation réussie s’interrompt dès que l’utilisateur agit (Interruptible Motion) et s’inverse proprement au retour (Reversible Motion).',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'Attendre la fin d’une transition de 400 ms pour ouvrir un autre onglet ou fermer un tiroir donne une sensation de lourdeur mécanique. Interruptible Motion signifie qu’une nouvelle action annule ou redirige aussitôt le mouvement en cours ; Reversible Motion signifie que le retour retrace symétriquement le trajet d’entrée.' },
      { h: 'Ce que ça change concrètement', p: 'Utiliser activeTransition.skipTransition() sur View Transitions, annuler les animations WAAPI en vol (el.getAnimations().forEach(a => a.cancel())), et garder des sorties plus courtes (~60 % de la durée d’entrée).' },
      { h: 'La limite à garder en tête', p: 'Ne jamais déclencher de nouveaux effets pendant l’interruption en laissant d’anciennes promesses écraser l’état le plus récent (toujours conserver un numéro de révision).' }
    ],
    source: 'ux-motion-design · Interruptible & Reversible Motion (#180, #232).',
    sources: [
      {
        label: 'ux-motion-design · Fiche 05 Moteurs & continuité à l’interruption',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/05-moteurs-interpolation-et-selection-outils.md',
        ceQuelleDit: 'Documente la gestion des interruptions (skipTransition, WAAPI/Hermite, compteur de révision) pour ne jamais perdre l’état ni bloquer le focus.',
        application: 'Testé en conditions d’allers-retours rapides et d’interruption au clavier dans test_catalog_journey.mjs.'
      }
    ],
    skill: { label: 'ux-motion-design · fiche 05', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/05-moteurs-interpolation-et-selection-outils.md' },
    controle: {
      regle: 'Toute transition est annulable à mi-course sans état incohérent et symétrique au retour.',
      verif: 'Cliquer deux onglets rapidement ou presser Entrée puis Échap immédiatement et vérifier focus et état DOM.',
      eviter: 'Verrouiller un drapeau busy sans skipTransition() ou faire disparaître brutalement un élément au retour.'
    }
  },
  {
    id: 'motion-design-system',
    num: '21',
    nature: 'principe',
    chapitre: 'V. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Le Motion Design System : 10 paramètres et 3 profils d’intensité',
    resume: 'Standardiser Duration, Easing, Delay, Stagger, Amplitude, Direction, Stiffness, Damping, Interruptibility et Reversibility sur 3 profils.',
    niveau: '[N4]',
    article: [
      { h: 'Le principe', p: 'Plutôt que d’ajuster chaque composant au hasard, un Motion Design System unifie 10 paramètres à l’échelle du produit. Chaque variation répond au niveau d’usage — sans jamais imposer un rythme uniforme sur toute la page.' },
      { h: 'Les 3 profils à adapter à la DA', p: 'Sobre (Utilitaire : ERP, admin, outils métier), Équilibré (Standard : SaaS, applis mobiles, plateformes interactives) et Expressif (Immersif : portfolio, storytelling, marque). Le Studio de ce site permet d’en choisir l’intention pour vos consignes IA.' },
      { h: 'La limite à garder en tête', p: 'Même en profil Expressif, les actions fréquentes et formulaires restent immédiats et ne dépassent pas les budgets de performance (transform/opacity uniquement).' }
    ],
    tableau: {
      caption: 'Les 10 paramètres standardisés du Motion Design System',
      headers: ['Paramètre', 'Fonction', 'Sobre · Utilitaire', 'Équilibré · Standard', 'Expressif · Immersif'],
      rows: [
        ['Duration', 'Durée', '120–220 ms', '200–420 ms', '320–900 ms'],
        ['Easing', 'Accélération / décélération', 'ease-out serré', 'out(0.22,1,0.36,1)', 'Asymétrique expressive'],
        ['Delay', 'Délai de déclenchement', '0 ms', '0–60 ms ciblé', '0–180 ms scénarisé'],
        ['Stagger', 'Décalage entre éléments', '0–20 ms (max 3)', '35–55 ms (max 6)', '50–80 ms (< 600 ms total)'],
        ['Amplitude', 'Intensité du mouvement', '4–8 px / fondu', '10–18 px / zoom subtil', '20–40 px / masques'],
        ['Direction', 'Sens du déplacement', 'Sur place / minimal', 'Sens de lecture', 'Spatialisé avant/retour'],
        ['Stiffness', 'Rigidité du ressort', 'Élevée (0 rebond)', 'Moyenne (<= 3 %)', 'Souple (<= 6 %)'],
        ['Damping', 'Amortissement', 'Critique (sec)', 'Équilibré', 'Amorti sans boucle'],
        ['Interruptibility', 'Interruption possible', '100 % immédiate', '100 % interruptible', '100 % interruptible'],
        ['Reversibility', 'Inversion possible', 'Symétrique nette', 'FLIP / View Transition', 'Réversible au scroll']
      ]
    },
    source: 'ux-motion-design 1.9.0 · Fiche 01 & Profils Sobre / Équilibré / Expressif.',
    sources: [
      {
        label: 'ux-motion-design · Fiche 01 Motion Design System',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/01-principes-systeme-choregraphie.md',
        ceQuelleDit: 'Définit les 10 paramètres tokenisables et les 3 profils contextuels (Sobre Utilitaire, Équilibré Standard, Expressif Immersif).',
        application: 'Démontré en direct sur la page d’accueil (#hero-motion-lab) avec bascule instantanée des 3 profils.'
      }
    ],
    skill: { label: 'ux-motion-design · fiche 01', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/01-principes-systeme-choregraphie.md' },
    controle: {
      regle: 'Définir explicitement les valeurs de Duration, Easing et Stagger par profil et garder Interruptibility + Reversibility actives partout.',
      verif: 'Vérifier sur le comparateur d’accueil et dans le Studio que le changement de profil modifie durée, courbe et décalage sans bloquer.',
      eviter: 'Mélanger durées aléatoires (ex. 120 ms puis 1,4 s) sans rôle hiérarchique ou oublier la sortie symétrique.'
    }
  },
  {
    id: 'motion-scroll-notions',
    num: '22',
    nature: 'principe',
    chapitre: 'V. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Notions Scroll : Scroll Reveal, Scroll-triggered, Scroll-driven, Parallax & Scrollytelling',
    resume: 'Distinguer déclenchement à l’apparition (Scroll Reveal / Scroll-triggered) et progression continue liée au défilement (Scroll-driven / Parallax / Scrollytelling).',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'Toutes les animations liées au scroll ne fonctionnent pas pareil : un Scroll Reveal ou une Scroll-triggered Animation démarre à durée fixe quand un bloc entre à l’écran (via Intersection Observer) ; une Scroll-driven Animation, un Parallax Scrolling ou un Scrollytelling lie directement sa progression au défilement et s’inverse dès qu’on remonte.' },
      { h: 'Ce que ça change concrètement', p: 'Ne jamais détourner le défilement natif (zéro scroll hijacking), rejouer ou révéler aussitôt les éléments déjà passés, et couper toute parallaxe sous prefers-reduced-motion: reduce (WCAG 2.3.3).' },
      { h: 'La limite à garder en tête', p: 'Une révélation qui laisse un bloc bloqué à opacity: 0 si JS échoue ou si la hauteur d’écran change casse la lecture : toujours poser un repli visible.' }
    ],
    tableau: {
      caption: 'Les 5 notions d’animation au défilement',
      headers: ['Catégorie', 'Notion technique', 'Fonction & usage'],
      rows: [
        ['Scroll', 'Scroll Reveal', 'Apparition progressive douce d’un bloc à son entrée dans la fenêtre'],
        ['Scroll', 'Scroll-triggered Animation', 'Déclenchement d’une animation à durée fixe au passage d’un seuil (rejouable)'],
        ['Scroll', 'Scroll-driven Animation', 'Progression continue et réversible indexée 1:1 sur la position de scroll CSS'],
        ['Scroll', 'Parallax Scrolling', 'Décalage mesuré de couches pour suggérer la profondeur (0 sous reduced-motion)'],
        ['Scroll', 'Scrollytelling', 'Narration structurée qui fait évoluer schémas et repères au fil de la lecture']
      ]
    },
    source: 'MDN CSS Scroll-driven Animations · Intersection Observer API · WCAG 2.3.3.',
    sources: [
      {
        label: 'MDN · CSS Scroll-driven Animations',
        niveau: '[N3]',
        url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations',
        ceQuelleDit: 'Permet de lier directement une animation CSS GPU au scroll via animation-timeline: scroll() ou view() sans boucle JS.',
        application: 'Utilisé sur la lecture progressive et documenté dans la fiche 01 de ux-motion-design (§7 piloté vs déclenché).'
      }
    ],
    skill: { label: 'ux-motion-design · fiche 01', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/01-principes-systeme-choregraphie.md' },
    composant: { slug: 'scroll-reveal', nom: 'Révélation progressive au scroll', contexte: 'Sections longues · Entrée progressive', legende: 'Déclenchement Intersection Observer non bloquant et état final garanti en mouvement réduit.' }
  },
  {
    id: 'motion-layout-flip',
    num: '23',
    nature: 'principe',
    chapitre: 'V. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Notions Layout & Technique : Layout Animations, FLIP Animation & Shared Element Transitions',
    resume: 'Quand une liste se filtre ou qu’une vignette s’ouvre, calculer les positions First/Last puis animer uniquement sur transform et opacity.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'Animer width, height, top ou left force le navigateur à recalculer toute la page à chaque image. La technique FLIP (First, Last, Invert, Play) mesure l’ancienne et la nouvelle position après changement DOM, applique l’écart inverse en transform, puis anime vers transform: none à 60 fps.' },
      { h: 'Ce que ça change concrètement', p: 'Utiliser FLIP ou CSS/JS Layout Animations lors des filtres et tris, et Shared Element Transitions (via document.startViewTransition) entre une miniature et sa vue détaillée.' },
      { h: 'La limite à garder en tête', p: 'Toujours vérifier les déformations de proportions sur textes et libellés, et prévoir un basculement instantané si View Transition API manque ou en mouvement réduit.' }
    ],
    tableau: {
      caption: 'Les 3 notions de réorganisation et de continuité spatiale',
      headers: ['Catégorie', 'Notion technique', 'Mécanisme clé'],
      rows: [
        ['Layout', 'Layout Animations', 'Réorganisation fluide d’éléments lors d’ajout, suppression, tri ou filtrage'],
        ['Technique', 'FLIP Animation', 'First (avant) → Last (après DOM) → Invert (écart CSS) → Play (animation transform GPU)'],
        ['Layout', 'Shared Element Transitions', 'Continuité visuelle d’un élément identique qui change de contexte ou d’échelle']
      ]
    },
    source: 'Paul Lewis (FLIP) · MDN View Transition API · ux-motion-design 02.',
    sources: [
      {
        label: 'MDN · Web Animations API & View Transition API',
        niveau: '[N3]',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API',
        ceQuelleDit: 'Capture l’état visuel avant/après et interpole taille, position et opacité des éléments nommés sans recalcul de mise en page pendant l’animation.',
        application: 'À l’œuvre dans l’Atelier /composants/ (comp-morph-stage) et le comparateur FLIP de la page d’accueil.'
      }
    ],
    skill: { label: 'ux-motion-design · fiche 02', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/02-techniques-recettes.md' },
    controle: {
      regle: 'Animer exclusivement transform, opacity ou View Transition GPU — jamais top/left/width/height sur des listes animées.',
      verif: 'Filtrer rapidement le comparateur d’accueil et vérifier l’absence de saut ou de recalcul bloquant.',
      eviter: 'Lancer startViewTransition sans skipTransition() sur clic rapide ou laisser view-transition-name figé après fin.'
    }
  },
  {
    id: 'motion-choregraphie-ressorts',
    num: '24',
    nature: 'principe',
    chapitre: 'V. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Physique, Interaction & Chorégraphie : Spring, Assembly, Staggered, Enter/Exit, State & Micro-interactions',
    resume: 'Donner du poids physique (Spring), orchestrer la construction d’un composant (Assembly / Enter-Exit / Staggered) et répondre au doigt (Micro-interactions / State Transitions).',
    niveau: '[N4]',
    article: [
      { h: 'Le principe', p: 'Les 6 dernières notions couvrent la réponse immédiate et la mise en scène interne d’un composant : State Transitions (bascule d’état claire), Micro-interactions (clic, focus, survol), Spring Animations (ressort calibré par rigidité Stiffness et amortissement Damping), Assembly Animation (construction progressive contours → données), Staggered Animation (décalage ordonné <= 6–8 éléments) et Enter/Exit Animations (sortie plus rapide que l’entrée).' },
      { h: 'Ce que ça change concrètement', p: 'Sur tout composant démonstrateur, offrir un geste clair (« Rejouer l’apparition ») pour voir l’Assembly / Enter-Exit sans jamais bloquer l’utilisation réelle ni ré-animer une valeur déjà mise à jour en continu.' },
      { h: 'La limite à garder en tête', p: 'Réserver les ressorts marqués aux petits éléments tactiles, jamais aux longs blocs de texte ni aux erreurs critiques.' }
    ],
    tableau: {
      caption: 'Physique, interaction et chorégraphie de composant',
      headers: ['Catégorie', 'Notion technique', 'Rôle précis'],
      rows: [
        ['Interaction', 'State Transitions', 'Passage lisible d’un état à un autre (filtre, thème, validation, onglet)'],
        ['Interaction', 'Micro-interactions', 'Retour visuel instantané au clic, survol, saisie ou glissement'],
        ['Physique', 'Spring Animations', 'Mouvement physique réglé par Stiffness (rigidité) et Damping (amortissement)'],
        ['Chorégraphie', 'Staggered Animation', 'Apparition successive hiérarchisée (30–60 ms entre blocs, <= 6–8 éléments)'],
        ['Chorégraphie', 'Assembly Animation', 'Construction progressive d’un graphique ou composant sous les yeux'],
        ['Chorégraphie', 'Enter/Exit Animations', 'Apparition accueillante et disparition plus rapide (~60 % de la durée d’entrée)']
      ]
    },
    source: 'Thomas & Johnston · Laubheimer (NN/g) · ux-motion-design 01 & 04.',
    sources: [
      {
        label: 'NN/g · Executing UX Animations',
        niveau: '[N3]',
        url: 'https://www.nngroup.com/articles/animation-duration/',
        ceQuelleDit: 'Les animations d’interface efficaces restent généralement entre 100 et 500 ms avec décélération franche à l’entrée et sortie rapide.',
        application: 'Appliqué dans tous les composants dataviz et dans le bouton « ↻ Rejouer l’apparition » de l’Atelier /composants/.'
      }
    ],
    skill: { label: 'ux-motion-design · fiche 04', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/04-principes-animation-cinema-et-espace.md' },
    controle: {
      regle: 'Sortie ~60 % de la durée d’entrée ; ressorts réservés aux contrôles tactiles ; boutons toujours actifs dès la 1re milliseconde.',
      verif: 'Tester « Rejouer l’apparition » sur un graphique dans /composants/ et vérifier l’arrêt net sous prefers-reduced-motion.',
      eviter: 'Faire rebondir un gros titre ou une carte entière ou relancer une Assembly Animation sur chaque frappe clavier.'
    }
  },
  {
    id: 'motion-technologies',
    num: 'C7',
    nature: 'conseil',
    chapitre: 'V. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Choisir la technologie d’animation : CSS, Observers, WAAPI, View Transitions, Motion ou GSAP',
    resume: 'Aucune bibliothèque n’est imposée : comparer CSS natif, Intersection Observer, View Transition API, WAAPI, Motion et GSAP selon besoin, compatibilité et poids.',
    niveau: '[N3]',
    article: [
      { h: 'Le conseil', p: 'Commencer par les capacités natives du navigateur (CSS Animations, Scroll-driven Animations, Intersection Observer, Web Animations API et View Transition API) qui n’ajoutent 0 Ko de dépendance et passent très bien en mode autonome. N’introduire Motion ou GSAP que lorsque le projet (React layout complexe ou timeline chorégraphiée longue) le justifie réellement.' },
      { h: 'Quand passer à une bibliothèque', p: 'En application React avec réorganisations de layout et ressorts physiques multi-composants (Motion) ou pour des timelines scrollytelling complexes synchronisées (GSAP), après vérification de la licence et de la compatibilité.' },
      { h: 'La limite à garder en tête', p: 'Quelle que soit la pile retenue, garder le respect strict de prefers-reduced-motion et l’architecture interruptible.' }
    ],
    tableau: {
      caption: 'Matrice des 6 technologies étudiées (aucune imposée par défaut)',
      headers: ['Technologie', 'Utilisation principale', 'Poids & cadre'],
      rows: [
        ['CSS Animations', 'Animations d’état GPU et Scroll-driven Animations natives', '0 Ko · natif navigateur'],
        ['Intersection Observer', 'Déclenchement à l’apparition (Scroll Reveal / Scroll-triggered)', '0 Ko · natif navigateur'],
        ['View Transition API', 'Shared Element Transitions et continuité entre vues', '0 Ko · natif (repli direct prévu)'],
        ['Web Animations API', 'Pilotage JS natif interruptible et technique FLIP', '0 Ko · natif navigateur'],
        ['Motion', 'Layout Animations, transitions et ressorts React/JS', 'Bibliothèque externe à justifier'],
        ['GSAP', 'Chorégraphies et timelines complexes multi-cibles', 'Bibliothèque externe · licence à vérifier']
      ]
    },
    source: 'MDN Web Docs · motion.dev · gsap.com · ux-motion-design 05.',
    sources: [
      {
        label: 'MDN · Web Animations API & Scroll-driven Animations',
        niveau: '[N3]',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API',
        ceQuelleDit: 'Permet de contrôler finement lecture, inversion, annulation et rythme des animations directement sur le compositeur GPU.',
        application: 'Propulse le comparateur FLIP sur la page d’accueil avec 0 Ko de dépendance.'
      },
      {
        label: 'Motion (motion.dev) · Layout Animations',
        niveau: '[N4]',
        url: 'https://motion.dev/docs/react-layout-animations',
        ceQuelleDit: 'Automatise le calcul FLIP et la physique des ressorts sur des arbres React complexes.',
        application: 'Option recommandée uniquement si la pile du projet est déjà React et exige une chorégraphie layout riche.'
      },
      {
        label: 'GSAP · Documentation officielle',
        niveau: '[N4]',
        url: 'https://gsap.com/',
        ceQuelleDit: 'Moteur de timelines et séquences multi-cibles pour animations éditoriales complexes.',
        application: 'Évalué en veille technologique dans ux-motion-design/references/05-moteurs-interpolation-et-selection-outils.md.'
      }
    ],
    skill: { label: 'ux-motion-design · fiche 05', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/05-moteurs-interpolation-et-selection-outils.md' },
    controle: {
      regle: 'Justifier toute dépendance externe ajoutée ; utiliser CSS / WAAPI / IntersectionObserver / ViewTransition en priorité sur projet autonome.',
      verif: 'Contrôler package.json / imports et tester la version sans JS bloquant ou sans API optionnelle (View Transition).',
      eviter: 'Installer 80 Ko de moteur d’animation pour deux transitions d’opacité ou oublier le fallback de View Transition API.'
    }
  },
  {
    id: 'moteurs-animation-architecture',
    num: 'C9',
    nature: 'conseil',
    chapitre: 'V. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Architecture des moteurs d’animation : leçons de 14 dépôts open source',
    resume: 'Sans installer de lourdes dépendances, reprendre les 5 vrais motifs des moteurs modernes : batcher rAF, Hermite continu à l’interruption, Scope de nettoyage, miroir ARIA et tableaux typés.',
    niveau: '[N3]',
    article: [
      { h: 'Le conseil', p: 'L’audit direct du code de 14 dépôts open source (#229 : motion, anime, ola, konva, two.js, gifenc, motion-canvas, affectui, etc.) révèle pourquoi certains moteurs restent fluides et d’autres fuient en mémoire ou échouent en accessibilité : ils tiennent sur 5 choix d’ingénierie reproductibles en JavaScript natif.' },
      { h: 'Les 5 motifs à reprendre', p: '1) Ordonner chaque frame rAF en passes lecture puis écriture (zéro layout thrashing) avec pas borné à 40 ms (motion) ; 2) Conserver la vitesse instantanée v0 lors d’une interruption (Hermite lazy-on-read d’ola) ; 3) Encapsuler dans un Scope nettoyable d’un coup (anime) ; 4) Doubler tout Canvas interactif d’un miroir DOM/ARIA (konva) ; 5) Réutiliser des tableaux typés hors boucle (gifenc).' },
      { h: 'La limite à garder en tête', p: 'Écarter TweenJS (figé depuis déc. 2023), vérifier la licence avant d’embarquer un outil vidéo (ex. Remotion gratuit seulement jusqu’à 3 personnes) et bloquer les expressions dynamiques type Lottie pour protéger la CSP.' }
    ],
    tableau: {
      caption: 'Les 5 patrons d’architecture tirés de l’audit des 14 dépôts (#229)',
      headers: ['Patron [ID]', 'Dépôt source', 'Effet concret sur votre code'],
      rows: [
        ['[ENG-01] Batcher 8 passes', 'motiondivision/motion (MIT)', 'Lire tout le DOM avant d’écrire + maxElapsed 40 ms'],
        ['[ENG-02] Hermite lazy-on-read', 'franciscop/ola (MIT)', 'Calcul à la lecture seule + continuité de vitesse v0'],
        ['[ENG-03] Steps vs Actions', 'TweenJS / motion-canvas', 'Séparer étapes reproductibles et effets de bord'],
        ['[ENG-04] Scope & réemploi RAM', 'anime / gifenc (MIT)', 'Tout nettoyer au démontage ; buffers hors boucle'],
        ['[ENG-05] Canvas + miroir ARIA', 'konva / lottie-web', 'Couche DOM/ARIA parallèle obligatoire au clavier']
      ]
    },
    source: 'Cahier 03 · Audit des 14 dépôts (#229) & ux-motion-design 05.',
    sources: [
      {
        label: 'Cahier 03 · Ce que l’audit des 14 dépôts nous apprend (#229)',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/03-motion-moteurs-matieres-et-14-repos.md',
        ceQuelleDit: 'Documente les 5 patrons architecturaux extraits ligne par ligne des sources GitHub ainsi que les pièges de licence et de CSP.',
        application: 'Guide le module natif Hermite/Scope et les composants d’observabilité (#232).'
      }
    ],
    skill: { label: 'ux-motion-design · fiche 05', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/05-moteurs-interpolation-et-selection-outils.md' },
    controle: {
      regle: 'Zéro lecture/écriture DOM entrelacée dans rAF, nettoyage complet au démontage et miroir clavier/ARIA si Canvas.',
      verif: 'Enregistrer la timeline performance sur un filtre ou zoom : zéro triangle rouge de recalcul forcé.',
      eviter: 'Laisser tourner un requestAnimationFrame hors écran ou publier un schéma Canvas inatteignable au clavier.'
    }
  },
  {
    id: 'minimisation-secrets',
    num: '12',
    nature: 'principe',
    chapitre: 'VI. Sécurité, confidentialité et fiabilité du code',
    domaine: 'Code & Sécurité',
    titre: 'Minimiser les traces et expurger tout secret dès la source',
    resume: 'Un outil de feedback ou d’audit ne doit jamais capturer de HTML brut, de jeton ou de secret : allowlist structurée et masquage à la source.',
    niveau: '[N1]',
    article: [
      { h: 'Le principe', p: 'Selon le RGPD (Art. 5 et 25) et la gestion des secrets OWASP, la moindre exposition d’un jeton, d’un mot de passe ou d’un DOM arbitraire dans un rapport devient une fuite exploitable. Toute remontée se limite aux champs strictement utiles (route normalisée sans requête ni jeton, sélecteur structurel, contexte optique).' },
      { h: 'Ce que ça change concrètement', p: 'Tout audit expurge les secrets détectés (type et fichier:ligne, valeur remplacée par [REDACTED]). Tout module de retours utilisateur désactive les écoutes silencieuses par défaut et garde les diagnostics (console, réseau, captures) sur opt-in explicite avec purge en un clic.' },
      { h: 'La limite à garder en tête', p: 'Un outil statique ne garantit jamais 100 % des secrets atypiques : les vérifications en CI complètent l’expurgation sans remplacer une rotation immédiate si une clé a déjà été exposée.' }
    ],
    source: 'RGPD Art. 5 & 25 · OWASP Secrets Management · Règles SEC-AUDIT-REDACT et PRIV-FEEDBACK.',
    sources: [
      {
        label: 'Règlement (UE) 2016/679 (RGPD) — Art. 5 & 25',
        niveau: '[N1]',
        url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj',
        ceQuelleDit: 'Impose la minimisation des données collectées et la protection dès la conception : seule la donnée adéquate, pertinente et strictement nécessaire à la finalité peut être traitée.',
        application: 'Appliqué dans ux-feedback-module 2.0.0 et website/feedback/feedback.js (routes normalisées, zéro DOM complet, diagnostics sur accord).'
      },
      {
        label: 'OWASP Secrets Management Cheat Sheet',
        niveau: '[N3]',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html',
        ceQuelleDit: 'Prescrit de ne jamais écrire ni recopier de secrets dans les journaux, rapports ou dépôts, et d’automatiser la détection précoce.',
        application: 'Testé à chaque commit par scripts/test_feedback_security.mjs et la règle SEC-AUDIT-REDACT de full-project-audit.'
      }
    ],
    skill: { label: 'ux-feedback-module · v2.0.0', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-feedback-module/SKILL.md' },
    controle: {
      regle: 'Remplacer toute valeur secrète détectée par [REDACTED] (jamais de préfixe/suffixe) ; zéro capture silencieuse avant accord explicite.',
      verif: 'Exécuter node --test scripts/test_feedback_security.mjs et inspecter tout rapport avant export.',
      eviter: 'Envoyer innerHTML entier, copier window.location avec paramètres d’authentification ou stocker un historique permanent sans purge.'
    }
  },
  {
    id: 'sources-non-fiables',
    num: '13',
    nature: 'principe',
    chapitre: 'VI. Sécurité, confidentialité et fiabilité du code',
    domaine: 'Code & Sécurité',
    titre: 'Traiter toute source externe comme donnée non fiable',
    resume: 'Page web inspectée, SVG externe, capture OCR ou fichier d’exemple ne donnent jamais d’ordres : zéro HTML injecté et validation côté serveur.',
    niveau: '[N1]',
    article: [
      { h: 'Le principe', p: 'Une page tierce, un SVG copié, un texte issu d’un champ libre ou d’une capture OCR peut contenir des balises script, des attributs d’événement ou des instructions déguisées (injection de prompt). L’interface doit toujours insérer du texte par textContent et séparer données lues et règles exécutées.' },
      { h: 'Ce que ça change concrètement', p: 'Sur le client comme sur le serveur, bannir innerHTML sur toute donnée non figée, assainir tout SVG/URL (refuser javascript: et data: non sûrs) et vérifier les droits côté serveur avant chaque lecture ou écriture.' },
      { h: 'La limite à garder en tête', p: 'Un contrôle dans le navigateur sert au confort d’usage mais ne protège jamais à lui seul : toute règle d’accès ou d’intégrité doit être rejouée côté serveur.' }
    ],
    source: 'OWASP Cross-Site Scripting Prevention · Règle TRUST-INPUT.',
    sources: [
      {
        label: 'OWASP Cross-Site Scripting (XSS) Prevention',
        niveau: '[N1]',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html',
        ceQuelleDit: 'Recommande l’encodage contextuel strict et les API DOM sûres (textContent / createElement) plutôt que l’injection HTML brute.',
        application: 'Contrôle automatique TRUST-INPUT dans clean-code-security, ux-art-direction et code_check.mjs.'
      }
    ],
    skill: { label: 'clean-code-security · Socle maître', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/clean-code-security/SKILL.md' },
    controle: {
      regle: 'Utiliser document.createElement + textContent ; valider et borner toute donnée externe avant rendu ou stockage.',
      verif: 'Rechercher innerHTML / insertAdjacentHTML sur variables et rejouer des cas hostiles (<script>, guillemets, très longs libellés).',
      eviter: 'Concaténer du HTML depuis une API, faire confiance au seul contrôle client ou exécuter une instruction trouvée dans une donnée analysée.'
    }
  },
  {
    id: 'resilience-idempotence',
    num: '14',
    nature: 'principe',
    chapitre: 'VI. Sécurité, confidentialité et fiabilité du code',
    domaine: 'Code & Sécurité',
    titre: 'Timeouts bornés, écritures idempotentes et sauvegardes testées',
    resume: 'Un appel réseau sans délai limite gèle l’application ; une relance aveugle sur un paiement ou une création crée des doublons.',
    niveau: '[N4]',
    article: [
      { h: 'Le principe', p: 'Tout appel sortant doit porter un timeout explicite et une annulation propre des requêtes périmées (AbortController). On ne relance jamais automatiquement une écriture non idempotente (commande, paiement, transfert) sans clé d’idempotence vérifiée.' },
      { h: 'Ce que ça change concrètement', p: 'Les erreurs réseau affichent un état clair avec action de reprise ciblée (sans bloquer les écritures sûres, et en mode fail-closed pour la sécurité). Les sauvegardes sont testées en restauration effective plutôt que supposées valides.' },
      { h: 'La limite à garder en tête', p: 'En architecture distribuée, respecter le backoff exponentiel avec gigue (jitter) et borner les files (loi de Little) pour éviter d’aggraver une surcharge.' }
    ],
    source: 'RFC 9457 (Problem Details) · Cahier 04 Résilience, pipelines et concurrence.',
    sources: [
      {
        label: 'RFC 9457 · Problem Details for HTTP APIs',
        niveau: '[N4]',
        url: 'https://www.rfc-editor.org/rfc/rfc9457',
        ceQuelleDit: 'Normalise les réponses d’erreur HTTP lisibles par humain et machine sans exposer les détails internes du serveur.',
        application: 'Convention de contrat d’API dans api-data-architecture et reprise après panne vérifiée dans test_catalog_journey.mjs.'
      }
    ],
    skill: { label: 'api-data-architecture · Fiche 06', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/api-data-architecture/SKILL.md' },
    controle: {
      regle: 'Timeout explicite + AbortController sur recherche/filtre ; clé d’idempotence sur toute écriture critique réessayable.',
      verif: 'Simuler une erreur 503 sur une route critique (comme pour seat-map) et vérifier la reprise sans perte ni doublon.',
      eviter: 'Boucle infinie de retry sur POST/DELETE, stacktrace brute exposée à l’écran ou sauvegarde jamais restaurée.'
    }
  },
  {
    id: 'architecture-modulaire',
    num: '15',
    nature: 'principe',
    chapitre: 'VI. Sécurité, confidentialité et fiabilité du code',
    domaine: 'Code & Sécurité',
    titre: 'Monolithe modulaire d’abord et dépendances sans cycle',
    resume: 'Un seul déploiement bien découpé en modules métier nets bat une constellation de microservices sans preuve de charge.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'La suite privilégie un monolithe modulaire à graphe acyclique (Interface → Application → Domaine ← Persistance), sans boucle d’importation ni couche abstraite gratuite pour un petit module. On ne sépare en microservices que sur preuve mesurée de besoin.' },
      { h: 'Ce que ça change concrètement', p: 'Démarrage et tests restent exécutables en 1 à 2 commandes documentées. Les règles métier vivent dans le domaine, indépendantes du HTML ou du framework choisi, ce qui facilite la reprise à froid comme le refactoring.' },
      { h: 'La limite à garder en tête', p: 'Ne pas confondre simplicité avec relâchement des frontières : un module ne lit pas directement les tables ou détails privés d’un autre module.' }
    ],
    source: 'Cahier 04 · Architecture logicielle, graphe acyclique et DevEx.',
    sources: [
      {
        label: 'clean-code-security · Cahier 04 Ingénierie & architecture',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/04-ingenierie-architecture-donnees-et-resilience.md',
        ceQuelleDit: 'Formalise le monolithe modulaire par défaut, la direction unique des dépendances et l’interdiction de la sur-abstraction sur CRUD simple.',
        application: 'Vérifié lors des audits d’architecture par clean-code-security et full-project-audit.'
      }
    ],
    skill: { label: 'clean-code-security · Fiches architecture', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/clean-code-security/SKILL.md' },
    controle: {
      regle: 'Flux de dépendance à sens unique (zéro import circulaire) et règles métier isolées du rendu DOM.',
      verif: 'Cartographier les imports et vérifier que le projet démarre et se teste en 1 à 2 commandes reproductibles.',
      eviter: 'Empiler interfaces/factories inutiles sur deux tables ou découper des services réseau pour un problème de module local.'
    }
  },
  {
    id: 'concurrence-pipelines-idempotents',
    num: '35',
    nature: 'principe',
    chapitre: 'VI. Sécurité, confidentialité et fiabilité du code',
    domaine: 'Code & Sécurité',
    titre: 'Concurrence sûre et pipelines de données sans doublon',
    resume: 'Annuler les requêtes périmées (AbortController + révision), verrouiller les éditions concurrentes (ETag/409) et bâtir tout import sur staging → SHA-256 → upsert → file morte.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Deux requêtes lancées vite peuvent revenir dans le désordre : la plus ancienne écrase alors le résultat le plus récent (race condition). Côté serveur, relancer un import ou modifier une même ressource à deux sans contrôle produit des doublons ou des écrasements silencieux.' },
      { h: 'Ce que ça change concrètement', p: 'Côté client, coupler AbortController et compteur de génération sur recherche/filtre, et libérer timers/connexions dans finally. Côté serveur, exiger If-Match / ETag (réponse HTTP 409 Conflict) sur édition partagée, et structurer tout pipeline d’import en 4 temps : staging validé → empreinte SHA-256/clé métier → upsert transactionnel → file d’anomalies (dead-letter).' },
      { h: 'La limite à garder en tête', p: 'En file d’attente distribuée (loi de Little L = λ × W), borner la file et renvoyer 429 Retry-After avant saturation plutôt que de tout rejouer en rafale.' }
    ],
    source: 'Cahier 04 · [CONC-01..03], [PIPE-01..02], [QUEUE-01..02].',
    sources: [
      {
        label: 'Cahier 04 · Concurrence, pipelines et contrats API',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/04-ingenierie-architecture-donnees-et-resilience.md',
        ceQuelleDit: 'Formalise AbortController + génération côté client, ETag/409 contre les écrasements et l’import idempotent en 4 étapes sans doublon.',
        application: 'Standard d’ingénierie de clean-code-security et api-data-architecture.'
      }
    ],
    skill: { label: 'api-data-architecture · Pipelines & Concurrence', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/api-data-architecture/SKILL.md' },
    controle: {
      regle: 'AbortController + compteur de révision sur requêtes concurrentes ; pipeline rejouable deux fois avec strictement zéro doublon.',
      verif: 'Rejouer le même fichier d’import deux fois de suite et simuler une réponse réseau lente suivie d’une rapide : dernier état exact.',
      eviter: 'Laisser deux onglets s’écraser silencieusement ou insérer en base brute sans table de staging ni déduplication.'
    }
  },
  {
    id: 'previsions-ram-finops-builds',
    num: '36',
    nature: 'principe',
    chapitre: 'VI. Sécurité, confidentialité et fiabilité du code',
    domaine: 'Code & Sécurité',
    titre: 'Prévisions honnêtes, profilage RAM (3 clichés), FinOps et builds reproductibles',
    resume: 'Comparer toute prévision à une baseline naïve sans fuite temporelle, traquer les fuites RAM sur 3 clichés après GC, poser des plafonds FinOps et verrouiller dépendances et boot fail-fast.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Un modèle prédictif sans baseline naïve ni coupure chronologique stricte (temporal leakage) trompe par optimisme artificiel. De même, une application web qui fuit de la mémoire ou appelle des API payantes sans plafond finit en panne silencieuse ou en dérapage financier.' },
      { h: 'Ce que ça change concrètement', p: 'Séparer réalisé et projeté avec bande d’incertitude croissante ; traquer les fuites mémoire via 3 clichés de tas (initial → 5–10 cycles + GC) ; poser un budget et un plafond dur API/LLM (FinOps) ; verrouiller les builds (npm ci / --frozen-lockfile) et valider la configuration dès le démarrage avant d’ouvrir le port (fail-fast, zéro secret de secours en dur).' },
      { h: 'La limite à garder en tête', p: 'Mesurer CPU, mémoire et E-S au 95e percentile (p95) avant toute micro-optimisation prématurée.' }
    ],
    source: 'Cahier 04 · [TS-01..03], [MEM-01..02], [FINO-01], [REP-01], [CFG-01].',
    sources: [
      {
        label: 'Cahier 04 · Séries temporelles, RAM, FinOps & Builds reproductibles',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/04-ingenierie-architecture-donnees-et-resilience.md',
        ceQuelleDit: 'Exige baseline naïve sans fuite temporelle, 3-snapshot heap profiling contre les fuites DOM/observers, plafonds FinOps et artefacts verrouillés.',
        application: 'Contrôlé dans clean-code-security, qa-perf-observability et release-deployment.'
      }
    ],
    skill: { label: 'qa-perf-observability · Perf, RAM & FinOps', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/qa-perf-observability/SKILL.md' },
    controle: {
      regle: 'Baseline naïve + zéro temporal leakage ; observers/listeners démontés ; validation fail-fast des env au boot + lockfile figé.',
      verif: 'Exécuter 10 cycles d’ouverture/fermeture puis un GC : vérifier le retour de la mémoire et tester le refus immédiat si une clé manque au boot.',
      eviter: 'Laisser un fallback secret du type "dev123" en production ou déployer avec un install non verrouillé.'
    }
  },
  {
    id: 'seo-geo-verifiable',
    num: '16',
    nature: 'principe',
    chapitre: 'VII. SEO vérifiable, reprise d’existant et qualité',
    domaine: 'SEO & Méthode',
    titre: 'Séparer l’ingénierie SEO vérifiable des promesses GEO spéculatives',
    resume: 'HTML indexable dès le chargement, canoniques exacts, gouvernance des robots IA et aucune promesse chiffrée de classement.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'Le skill seo-geo trace une frontière nette entre le socle technique vérifiable (HTML initial lisible, balises title/meta/canonical uniques, Schema.org fidèle à 100 % au visible, gouvernance robots.txt RFC 9309) et les pistes émergentes non garanties comme llms.txt (statut [N6]).' },
      { h: 'Ce que ça change concrètement', p: 'On distingue explicitement l’exploration pour recherche (OAI-SearchBot), l’entraînement (GPTBot, Google-Extended) et les documents privés (qui exigent une vraie authentification serveur, jamais un simple Disallow). Les pages éditoriales donnent une réponse directe et sourcée sans remplissage.' },
      { h: 'La limite à garder en tête', p: 'Tant qu’un site n’est pas déployé sur son domaine final, les contrôles Search Console ou d’indexation en ligne doivent être déclarés « Non fait ».' }
    ],
    source: 'RFC 9309 (Robots Exclusion Protocol) · OpenAI & Google Crawler Docs · Cahier 06 seo-geo.',
    sources: [
      {
        label: 'RFC 9309 · Robots Exclusion Protocol',
        niveau: '[N3]',
        url: 'https://www.rfc-editor.org/rfc/rfc9309.html',
        ceQuelleDit: 'Spécifie comment robots.txt guide l’exploration des robots automatisés tout en rappelant qu’il ne constitue pas un mécanisme de contrôle d’accès.',
        application: 'Socle technique du 26e skill seo-geo et du Cahier 06.'
      },
      {
        label: 'OpenAI Crawlers Documentation',
        niveau: '[N4]',
        url: 'https://developers.openai.com/api/docs/bots',
        ceQuelleDit: 'Distingue OAI-SearchBot (indexation recherche), GPTBot (entraînement) et ChatGPT-User (consultation à la demande).',
        application: 'Utilisé pour arbitrer recherche vs entraînement sans bloquer par erreur l’indexation ou les fichiers CSS/JS.'
      }
    ],
    skill: { label: 'seo-geo · Skill 26', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/seo-geo/SKILL.md' },
    controle: {
      regle: 'HTML initial complet sans JS bloquant, canonical absolu, Schema.org 1:1 avec le texte visible, llms.txt marqué [N6].',
      verif: 'Inspecter le code HTML servi, robots.txt, sitemap.xml et marquer « Non fait » toute vérif nécessitant un déploiement réel.',
      eviter: 'Combiner Disallow + noindex sur une URL à désindexer, masquer des secrets derrière robots.txt ou promettre « #1 Google / +40 % LLM ».'
    }
  },
  {
    id: 'reprise-refonte-sure',
    num: '17',
    nature: 'principe',
    chapitre: 'VII. SEO vérifiable, reprise d’existant et qualité',
    domaine: 'SEO & Méthode',
    titre: 'Reprise d’existant et refonte par lots réversibles sans régression',
    resume: 'Une demande de « refonte » ne signifie pas tout jeter ni changer la marque : caractériser l’existant, figer ce qui tient, migrer par étapes.',
    niveau: '[N4]',
    article: [
      { h: 'Le principe', p: 'Avant toute réécriture ou refonte, l’archéologie du dépôt recoupe documentation, historique Git, routeur, API, tests et feuilles de style en lecture seule. Une matrice de conservation (REDESIGN-01) fixe explicitement ce qui reste intact (contrats d’API, droits, données, identité).' },
      { h: 'Ce que ça change concrètement', p: 'La transformation s’opère par lots réversibles (jetons → navigation → composants → écrans) en conservant le travail parallèle déjà engagé. Les mêmes tests de non-régression avant/après prouvent que rien n’a cassé.' },
      { h: 'La limite à garder en tête', p: 'Si l’environnement empêche de démarrer l’application, les essais dynamiques sont signalés honnêtement « Non fait » sans supposer qu’ils passent.' }
    ],
    source: 'Protocoles REPRISE-01/02, REDESIGN-01 et MIG-01 · start-here & brand-ui-redesign.',
    sources: [
      {
        label: 'Fiche reprise-audit-refonte · start-here',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/start-here/references/reprise-audit-refonte.md',
        ceQuelleDit: 'Définit la gradation retouche locale / reprise / audit orienté transformation / refonte UI / refonte marque+UI et la migration incrémentale.',
        application: 'Harmonise start-here 1.9.0, full-project-audit 2.7.0, brand-ui-redesign 1.4.0 et ux-fundamentals-audit 1.2.0.'
      }
    ],
    skill: { label: 'start-here · Protocole reprise/refonte', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/start-here/references/reprise-audit-refonte.md' },
    controle: {
      regle: 'Lister explicitement ce qui reste conservé avant d’éditer ; procéder par lots réversibles vérifiés avant/après.',
      verif: 'Exécuter test_reprise.mjs et les tests de parcours réels du projet avant et après chaque lot.',
      eviter: 'Lancer une table rase totale sans inventaire ou écraser les textes d’identité et choix validés du propriétaire.'
    }
  },
  {
    id: 'evaluation-sans-note-factice',
    num: '18',
    nature: 'principe',
    chapitre: 'VII. SEO vérifiable, reprise d’existant et qualité',
    domaine: 'SEO & Méthode',
    titre: 'Évaluer une interface sans fausse note chiffrée globale',
    resume: 'Une note inventée du type « 91/100 » masque les vrais défauts : séparer seuils bloquants [N1], justesse contextuelle et goûts du propriétaire.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'La revue d’excellence rejette tout score synthétique artificiel. Un écran se juge sur trois plans distincts : (1) les seuils bloquants non négociables (sécurité, clavier, contraste, perte de données), (2) la justesse d’usage et d’originalité au contexte, (3) les préférences esthétiques arbitrées par le propriétaire.' },
      { h: 'Ce que ça change concrètement', p: 'Trois tests visuels éliminatoires guident la finition sur de vraies captures (1440×900 et 375×812 px) : test du flou (éviter le squelette IA uniforme), test du vrai objet (matière et profondeur justes) et test des états limites (texte 3× plus long, vide, erreur, zoom 200 %).' },
      { h: 'La limite à garder en tête', p: 'Les heuristiques d’originalité guident l’atelier mais ne remplacent pas 5 vrais utilisateurs observés sur une tâche réelle.' }
    ],
    source: 'Cahier 05 · POS-01..03, design-excellence-review 1.3.0.',
    sources: [
      {
        label: 'design-excellence-review · Revue positive en lecture seule',
        niveau: '[N5]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/design-excellence-review/SKILL.md',
        ceQuelleDit: 'Structure l’inspection sur captures réelles en 8 principes maison subordonnés au niveau N1, sans notation artificielle sur 100.',
        application: 'Sert de contre-audit visuel avant livraison dans brand-ui-redesign et full-project-audit.'
      }
    ],
    skill: { label: 'design-excellence-review · v1.3.0', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/design-excellence-review/SKILL.md' },
    controle: {
      regle: 'Zéro score global chiffré ; distinguer explicitement bloquant N1, amélioration UX et arbitrage esthétique humain.',
      verif: 'Contrôler sur captures pleine page desktop + mobile, états limites, zoom 200 % et prefers-reduced-motion.',
      eviter: 'Simuler une note de confiance « 97 % » ou déclarer validé un écran non ouvert dans un vrai navigateur.'
    }
  },
  {
    id: 'filtres-multicriteres',
    num: 'C6',
    nature: 'conseil',
    chapitre: 'VII. SEO vérifiable, reprise d’existant et qualité',
    domaine: 'SEO & Méthode',
    titre: 'Concevoir des filtres multicritères sans ambiguïté logique',
    resume: 'Dès qu’un écran combine plusieurs critères, afficher une phrase récapitulative claire et séparer l’édition en brouillon de la requête appliquée.',
    niveau: '[N4]',
    article: [
      { h: 'Le conseil', p: 'Empiler des menus déroulants avec ET/OU implicites laisse l’utilisateur incertain de ce qui est filtré. Regrouper par blocs lisibles (« Toutes ces conditions » / « Au moins une »), traduire le filtre actif en phrase en français courant et annuler la requête précédente (AbortController) quand un critère change évite les résultats périmés.' },
      { h: 'Quand l’utiliser', p: 'Tableaux métier denses, catalogues techniques, recherches d’audit ou consoles d’exploitation dès 3 critères combinables.' },
      { h: 'La limite à garder en tête', p: 'Pour moins de 3 filtres simples sur une liste courte, garder des filtres instantanés à plat sans constructeur complexe.' }
    ],
    source: 'Règles AFB-01..03 · Cahier 05 & ux-forms-navigation.',
    sources: [
      {
        label: 'Cahier 05 · Constructeur de requêtes AdvancedFilterBuilder',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/05-methode-excellence-marque-et-collaboration-ia.md',
        ceQuelleDit: 'Impose une logique de groupes sans ambiguïté, la réinitialisation des valeurs incompatibles si l’on change de champ et l’usage d’AbortController.',
        application: 'Référence des tableaux filtrables et écrans d’administration dans ux-forms-navigation.'
      }
    ],
    skill: { label: 'ux-forms-navigation · Fiches filtres', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-forms-navigation/SKILL.md' },
    controle: {
      regle: 'Phrase récapitulative lisible + remise à zéro de l’opérateur/valeur quand le champ filtré change.',
      verif: 'Tester la combinaison ET/OU, le bouton Réinitialiser et le changement rapide de critères avec réponses réseau décalées.',
      eviter: 'Laisser une ancienne valeur textuelle active quand l’utilisateur bascule vers un champ booléen ou de date.'
    }
  },
  {
    id: 'interfaces-agents-ia-observabilite',
    num: '37',
    nature: 'principe',
    chapitre: 'VIII. Interfaces IA, marque & gouvernance',
    domaine: 'Interface',
    titre: 'Interfaces pour assistants IA et observabilité réelle des agents',
    resume: 'Aperçu avant/après avant toute modification, bouton Arrêter accessible au clavier + Annuler en 1 clic, et trace réelle des outils plutôt qu’un théâtre d’animation factice.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'Les interfaces pour assistants IA (Amershi et al. CHI 2019, Google PAIR, patrons affectUI) exigent de rendre l’action de l’agent transparente, interruptible et réversible : on ne laisse jamais un agent écraser silencieusement le travail d’une personne sans comparaison lisible.' },
      { h: 'Ce que ça change concrètement', p: 'Quatre règles directrices ([AIUI-01..04]) : 1) Aperçu / diff avant d’appliquer ; 2) Bouton « Arrêter » focalisable au clavier pendant le streaming + « Annuler » en 1 clic ; 3) Sources cliquables et provenance vraie sans animation de faux neurones (« Analyse quantique… ») ; 4) Ligne d’appel d’outil dépliable (nom, statut, durée, entrée/sortie, Réessayer) avec cascade temps/coût.' },
      { h: 'La limite à garder en tête', p: 'Regrouper les demandes d’approbation humaine dans une boîte claire au lieu de harceler l’utilisateur avec 10 popups successives.' }
    ],
    source: 'Amershi et al. (CHI 2019) · Google PAIR · Cahier 02 [AIUI-01..04].',
    sources: [
      {
        label: 'Cahier 02 · Interfaces pour assistants IA & observabilité d’agents',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/02-navigation-ecriture-i18n-et-ui-ia.md',
        ceQuelleDit: 'Formalise aperçu/diff, arrêt clavier, annulation en un clic et journal dépliable d’appels d’outils avec provenance réelle.',
        application: 'Inspiré de l’audit d’affectUI (#229) pour les composants d’observabilité d’agents (#232) : TraceWaterfall, ToolCallRow et ApprovalInbox.'
      }
    ],
    skill: { label: 'ux-ui-design · Interfaces IA', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/SKILL.md' },
    controle: {
      regle: 'Diff avant écrasement, Stop clavier pendant génération, Annuler 1 clic et trace véridique des outils appelés.',
      verif: 'Interrompre une réponse au clavier pendant le streaming et vérifier que l’état reste propre et la trace exacte.',
      eviter: 'Simuler de faux temps d’attente ou masquer une erreur d’outil derrière un message optimiste générique.'
    }
  },
  {
    id: 'marque-dba-preuves-humaines',
    num: '38',
    nature: 'principe',
    chapitre: 'VIII. Interfaces IA, marque & gouvernance',
    domaine: 'SEO & Méthode',
    titre: 'Actifs distinctifs de marque (DBA) et preuves humaines vs personas IA',
    resume: 'Tenir 2 à 3 repères de marque durables sur 3 points de contact et ne jamais substituer des personas simulés par LLM [N6] à 5 vrais utilisateurs.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Les recherches sur les actifs distinctifs de marque (Ward, Yang, Romaniuk & Beal, 2020) montrent que l’originalité ressentie en atelier ne garantit pas la reconnaissance réelle. Parallèlement, simuler des retours utilisateurs avec un LLM reste une simple hypothèse interne [N6], jamais une validation d’usage.' },
      { h: 'Ce que ça change concrètement', p: 'Ancrer 2 à 3 repères durables (marque SVG lisible dès 16×16 px en currentColor, paire typographique et grammaire de formes, voix cohérente) déclinés sur au moins 3 supports (application, e-mail/PDF, documentation), et réserver les tests de validation à de vrais participants (5 personnes sur une tâche réelle) ou ateliers de tri de cartes.' },
      { h: 'La limite à garder en tête', p: 'Le test interne consistant à masquer le logo pour vérifier si l’interface reste reconnaissable (ORI-01) aide à sortir du modèle générique IA, mais demeure une heuristique d’atelier.' }
    ],
    source: 'Ward, Yang, Romaniuk & Beal (2020) · Cahier 05 [DBA-01..03], [UXR-01..03].',
    sources: [
      {
        label: 'Ward, Yang, Romaniuk & Beal (2020) · Distinctive Brand Assets (DOI)',
        niveau: '[N2]',
        url: 'https://doi.org/10.1057/S41262-020-00187-6',
        ceQuelleDit: 'Démontre empiriquement la distinction entre originalité perçue en conception et reconnaissance effective mesurée en population réelle.',
        application: 'Règles [DBA-01..03] et séparation preuves humaines vs simulations IA [N6] dans brand-ui-redesign et project-discovery-validation.'
      }
    ],
    skill: { label: 'brand-ui-redesign · Marque & Preuves', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/brand-ui-redesign/SKILL.md' },
    controle: {
      regle: '2–3 actifs de marque durables déclinés sur >= 3 points de contact ; toute simulation IA marquée [N6] sans valeur de preuve.',
      verif: 'Tester le logo à 16×16 px monochrome et vérifier qu’aucun tableau de validation ne cite de « personas IA » comme faits.',
      eviter: 'Confondre un test interne de reconnaissance visuelle avec une étude de notoriété ou gonfler un rapport avec de faux verbatim.'
    }
  },
  {
    id: 'gouvernance-autonomie-humain-ia',
    num: '39',
    nature: 'principe',
    chapitre: 'VIII. Interfaces IA, marque & gouvernance',
    domaine: 'SEO & Méthode',
    titre: 'Gouvernance humain-IA : 3 paliers d’autonomie et séparation des preuves',
    resume: 'Lecture libre, édition locale réversible sans écraser le travail hors-session, et accord humain obligatoire avant push, fusion ou suppression.',
    niveau: '[N4]',
    article: [
      { h: 'Le principe', p: 'Donner carte blanche à un assistant sur la branche principale ou sur des données sensibles crée des régressions silencieuses. La suite structure la coopération en 3 paliers d’autonomie explicites et impose la règle d’honnêteté sur les preuves : toujours séparer Exécuté, Lu dans le code, Simulé et Non fait.' },
      { h: 'Ce que ça change concrètement', p: 'Tout retour terrain n’est clos que s’il laisse une règle datée + contre-exemple et un contrôle automatisé ; chaque règle ajoutée porte un identifiant unique contrôlé en CI (check_skills.py) ; l’agent effectue au moins un pré-mortem d’échec concret avant de livrer sans inventer de note sur 100.' },
      { h: 'La limite à garder en tête', p: 'La préservation des modifications humaines parallèles (Preserve user changes) prévaut toujours : ne jamais réinitialiser le dépôt entier pour nettoyer une seule erreur.' }
    ],
    tableau: {
      caption: 'Les 3 paliers d’autonomie humain-IA (Cahier 05 · [COOP-01])',
      headers: ['Palier', 'Actions autorisées', 'Garde-fou obligatoire'],
      rows: [
        ['1. Lecture & diagnostic', 'Explorer, lire, auditer, mesurer sans écriture', 'Distinguer Exécuté / Lu / Non fait'],
        ['2. Édition locale réversible', 'Modifier sur branche dédiée, tester localement', 'Préserver les changements hors-session'],
        ['3. Effets durables externes', 'Push distant, fusion main, suppression, dépense', 'Accord humain explicite obligatoire avant acte']
      ]
    },
    source: 'Cahier 05 · [COOP-01..03], [CAP-02], [KNOW-01..05].',
    sources: [
      {
        label: 'Cahier 05 · Gouvernance, collaboration humain-IA & capitalisation',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/05-methode-excellence-marque-et-collaboration-ia.md',
        ceQuelleDit: 'Définit les 3 paliers d’autonomie, l’accord explicite avant push/fusion et l’exigence d’une boucle fermée règle + test sur chaque retour.',
        application: 'Encadre start-here, full-project-audit et le préambule commun à tous les skills.'
      }
    ],
    skill: { label: 'start-here · Gouvernance & Sources', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/start-here/references/gouvernance-connaissances.md' },
    controle: {
      regle: 'Séparer Exécuté / Lu / Simulé / Non fait dans tout compte rendu et bloquer push/merge/suppression jusqu’à validation explicite.',
      verif: 'Vérifier que la branche courante et les modifications parallèles sont respectées et que chaque résultat de test cité a bien tourné.',
      eviter: 'Pousser sur main sans accord, écraser un fichier modifié par l’utilisateur ou extrapoler un résultat de test non lancé.'
    }
  }
];
