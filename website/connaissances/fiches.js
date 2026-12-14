/* Quatorze fiches (11 principes, 3 conseils) vérifiées avec sources cliquables. */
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
        application: 'Contrôle automatique des cibles d’action dans les grilles d’audit et les 73 démos.'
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
  }
];
