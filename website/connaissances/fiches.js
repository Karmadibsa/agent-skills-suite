/* Principes et conseils avec sources cliquables. */
window.CONNAISSANCES_FICHES = [
  {
    id: 'onboarding-premier-resultat',
    pour: ['accueillir'],
    nature: 'principe',
    chapitre: 'I. Première utilisation',
    domaine: 'Interface',
    titre: 'Onboarding : mener au premier résultat utile, pas faire visiter',
    resume: 'L’onboarding, c’est tout ce qui se passe entre la première ouverture et le moment où l’outil a servi pour de vrai.',
    niveau: '[N3]',
    article: [
      { h: 'Ce que c’est', p: 'L’onboarding (accueil, prise en main) couvre la première ouverture, le réglage de départ et la première action réussie. Il se termine quand la personne a obtenu ce qu’elle venait chercher : une facture envoyée, une note enregistrée, un trajet trouvé.' },
      { h: 'Ce que ça change concrètement', p: 'Écrivez ce premier résultat en une phrase, puis retirez tout ce qui le précède sans l’aider. Demandez un compte seulement quand il sert. Partez d’un exemple réel que l’on peut supprimer. Donnez l’aide au moment du geste, puis faites-la disparaître.' },
      { h: 'La limite à garder en tête', p: 'Une visite guidée qui recouvre l’écran est souvent passée, puis oubliée. Gardez-la pour un risque à comprendre avant d’agir, et laissez toujours une façon de passer et de revoir l’aide plus tard.' }
    ],
    controle: { regle: 'La première action utile se fait sans lire de tutoriel.', verif: 'Ouvrez un compte neuf et comptez les écrans avant le premier résultat. Pour chacun, dites ce qui se passerait sans lui.', eviter: 'Un carrousel de bienvenue, cinq bulles d’aide à la suite, une adresse e-mail demandée avant d’avoir rien montré.' },
    tableau: { caption: 'Les phases d’un onboarding et leurs noms', headers: ['Phase', 'En anglais', 'À quoi elle sert'], rows: [
      ['Première ouverture', 'first-run experience', 'Dire ce que l’on va obtenir, en une phrase et un bouton'],
      ['Réglage de départ', 'setup, setup wizard', 'Poser les seules questions qui changent la suite'],
      ['État vide utile', 'empty state', 'Montrer quoi créer, avec un exemple supprimable'],
      ['Première action réussie', 'activation, aha moment', 'Obtenir le résultat que l’on venait chercher'],
      ['Liste de démarrage', 'onboarding checklist', 'Rappeler ce qui reste à faire, sans l’imposer'],
      ['Aide au bon moment', 'contextual help, tooltip', 'Expliquer un geste quand on s’apprête à le faire'],
      ['Découverte progressive', 'progressive onboarding', 'Présenter une fonction le jour où elle devient utile']
    ] },
    source: 'Nielsen Norman Group (2023), tutoriels d’accueil et aide contextuelle.',
    sources: [
      { label: 'Nielsen Norman Group (2023) · Onboarding Tutorials vs. Contextual Help', niveau: '[N3]', url: 'https://www.nngroup.com/articles/onboarding-tutorials/', ceQuelleDit: 'Les tutoriels interrompent, n’améliorent pas forcément la réussite des tâches et s’oublient vite. Une aide donnée au moment où elle sert évite ces défauts.', application: 'Remplacer la visite de départ par une première action guidée, puis par de l’aide au moment du geste.' }
    ],
    skill: { label: 'ux-ui-design · fiche 03', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/03-onboarding-icones-feedback.md' },
    composant: { slug: 'onboarding-checklist', nom: 'Liste de démarrage', contexte: 'Premiers jours', legende: 'Une liste courte que l’on peut replier ou masquer, avec un lien vers chaque action.' }
  },
  {
    id: 'assistant-de-configuration',
    pour: ['accueillir', 'saisir'],
    nature: 'conseil',
    chapitre: 'I. Première utilisation',
    domaine: 'Interface',
    titre: 'Assistant de configuration : régler l’outil une question à la fois',
    resume: 'Le formulaire par étapes de la première utilisation s’appelle un setup wizard. Une question par écran, un plan visible, une sortie à chaque étape.',
    niveau: '[N3]',
    article: [
      { h: 'Comment ça s’appelle', p: 'On dit assistant de configuration, ou setup wizard en anglais. La technique est la divulgation par étapes (staged disclosure) : tout le monde passe par chaque étape, l’une après l’autre. À ne pas confondre avec la divulgation progressive (progressive disclosure), où l’option avancée reste derrière un bouton que la plupart des gens n’ouvriront jamais.' },
      { h: 'Ce que ça change concrètement', p: 'Ne gardez que les questions dont la réponse change la suite. Une par écran, avec la réponse la plus courante déjà choisie. Montrez le nom et le nombre des étapes. N’affichez une étape particulière que si une réponse la rend utile. Finissez par un récapitulatif modifiable, puis par un vrai résultat.' },
      { h: 'La limite à garder en tête', p: 'Un assistant convient à une tâche rare ou nouvelle. Pour une saisie répétée chaque jour, il ralentit : préférez un formulaire sur une seule page. Et si l’outil marche bien avec des réglages courants, commencez sans rien demander.' }
    ],
    controle: { regle: 'Chaque étape a un nom, un retour et une façon de remettre à plus tard. Les réponses sont gardées.', verif: 'Avancez de trois étapes, revenez en arrière, fermez, rouvrez. Rien ne doit être perdu. Refaites le parcours au clavier.', eviter: 'Une étape qui ne change rien, un « Suivant » grisé sans explication, un récapitulatif que l’on ne peut pas corriger.' },
    tableau: { caption: 'Les phases d’un assistant et leurs noms', headers: ['Phase', 'En anglais', 'Le bon réflexe'], rows: [
      ['Écran d’accueil', 'welcome screen', 'Dire ce que l’on obtient à la fin et combien de questions il reste'],
      ['Question de profil', 'segmentation question', 'Demander l’usage, pas le métier ni l’âge, si seul l’usage compte'],
      ['Étape conditionnelle', 'branching, conditional step', 'La montrer seulement à ceux que la réponse concerne'],
      ['Réglage déjà rempli', 'smart default', 'Proposer la valeur courante, modifiable en un geste'],
      ['Options avancées', 'progressive disclosure', 'Les garder derrière « Plus de réglages »'],
      ['Indicateur d’étapes', 'stepper, progress indicator', 'Afficher le nom de l’étape et le nombre total'],
      ['Récapitulatif', 'review step', 'Un lien « Modifier » par ligne, qui ramène ensuite ici'],
      ['Remettre à plus tard', 'skip, save and resume', 'Garder les réponses et fonctionner avec des réglages courants'],
      ['Premier résultat', 'activation', 'Finir sur quelque chose d’utile, pas sur « Terminé »']
    ] },
    source: 'Nielsen Norman Group (2006 et 2017) ; système de design du gouvernement britannique.',
    sources: [
      { label: 'Nielsen Norman Group (2017) · Wizards', niveau: '[N3]', url: 'https://www.nngroup.com/articles/wizards/', ceQuelleDit: 'Un assistant fait saisir les informations dans un ordre fixé, et une étape peut dépendre des précédentes. Il convient aux débutants et aux tâches rares, comme une installation ou un réglage.', application: 'Réserver l’assistant au premier réglage, afficher la liste des étapes et l’étape en cours.' },
      { label: 'Nielsen Norman Group (2006) · Progressive Disclosure', niveau: '[N3]', url: 'https://www.nngroup.com/articles/progressive-disclosure/', ceQuelleDit: 'La divulgation par étapes fait avancer en ligne droite ; la divulgation progressive garde les options rares sur un second écran. La première gêne quand les étapes dépendent trop les unes des autres.', application: 'Séparer les étapes indépendantes, et cacher les réglages rares au lieu d’en faire des étapes.' },
      { label: 'GOV.UK Design System · Question pages', niveau: '[N3]', url: 'https://design-system.service.gov.uk/patterns/question-pages/', ceQuelleDit: 'Commencer par une seule question par page aide à comprendre ce qui est demandé et à se concentrer sur la réponse.', application: 'Une question par écran, avec la question comme titre.' },
      { label: 'GOV.UK Design System · Check answers', niveau: '[N3]', url: 'https://design-system.service.gov.uk/patterns/check-answers/', ceQuelleDit: 'Laisser relire et corriger ses réponses avant l’envoi.', application: 'Ajouter un récapitulatif avec un lien « Modifier » par réponse.' }
    ],
    skill: { label: 'ux-ui-design · fiche 03', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/03-onboarding-icones-feedback.md' },
    composant: { slug: 'setup-wizard', nom: 'Assistant de configuration', contexte: 'Première ouverture', legende: 'Avancez dans l’exemple : le nom de chaque phase s’affiche dessous. Choisissez « Électrique » pour faire apparaître une étape.' }
  },
  {
    id: 'nommer-les-parties',
    pour: ['dessiner', 'acces', 'ia'],
    nature: 'conseil',
    chapitre: 'I. Première utilisation',
    domaine: 'Interface',
    titre: 'Nommer les barres et les parties d’un écran pour bien demander',
    resume: 'Une IA comprend mieux « barre latérale repliable avec rail d’icônes » que « le menu à gauche ». Les noms utiles, en français et en anglais.',
    niveau: '[N4]',
    article: [
      { h: 'Le principe', p: 'Chaque partie d’un écran a un nom partagé par les designers, les développeurs et les bibliothèques de composants. L’employer évite de recevoir une barre du haut quand vous pensiez à une barre d’onglets.' },
      { h: 'Ce que ça change concrètement', p: 'Dans votre demande, donnez le nom de la barre, sa place, ce qu’elle contient, ce qui se passe au défilement et ce qu’elle devient sur téléphone. Exemple : « Une barre latérale (sidebar) à gauche, repliable en rail d’icônes, avec deux groupes de liens et le compte en bas ; sur téléphone, un tiroir (drawer) ouvert par un bouton menu. »' },
      { h: 'La limite à garder en tête', p: 'Un même mot change parfois de sens selon les bibliothèques : « tab bar » désigne la barre du bas sur mobile et une rangée d’onglets ailleurs. Ajoutez toujours la place et le rôle.' }
    ],
    controle: { regle: 'La demande cite le nom, la place, le contenu, le défilement et la version téléphone.', verif: 'Faites relire la demande à quelqu’un et demandez-lui de dessiner l’écran. Comparez.', eviter: '« Un menu moderne », « la barre », « le truc qui s’ouvre ».' },
    tableau: { caption: 'Les noms à connaître', headers: ['En français', 'En anglais', 'Où et à quoi ça sert'], rows: [
      ['Barre de navigation', 'navbar, top bar', 'En haut du site : logo, liens principaux, action'],
      ['En-tête collant', 'sticky header', 'La barre du haut reste visible au défilement'],
      ['Méga-menu', 'mega menu', 'Un grand panneau de liens rangés en colonnes'],
      ['Barre latérale', 'sidebar', 'Sur le côté d’une application : les espaces et leurs pages'],
      ['Rail d’icônes', 'navigation rail', 'La barre latérale repliée, icônes seules'],
      ['Tiroir', 'drawer', 'Un menu qui glisse depuis un bord'],
      ['Barre d’onglets', 'tab bar, bottom navigation', 'En bas du téléphone : trois à cinq destinations'],
      ['Bouton d’action flottant', 'floating action button, FAB', 'L’action principale, posée au-dessus du contenu'],
      ['Feuille du bas', 'bottom sheet', 'Un panneau qui monte depuis le bas'],
      ['Fil d’Ariane', 'breadcrumb', 'Le chemin de la page dans le site'],
      ['Ancres suivies', 'scrollspy', 'Un sommaire qui indique la partie lue'],
      ['Palette de commandes', 'command palette', 'Une recherche d’actions au clavier'],
      ['Hero', 'hero section', 'Le premier écran : une idée, une preuve, une action'],
      ['Pied de page', 'footer', 'En bas : plan du site, contact, mentions']
    ] },
    source: 'W3C, repères de page (landmarks) ; vocabulaire courant des bibliothèques de composants.',
    sources: [
      { label: 'W3C · Landmark Regions', niveau: '[N3]', url: 'https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/', ceQuelleDit: 'Les éléments header, nav, main, aside et footer donnent à chaque région un rôle que les lecteurs d’écran annoncent et permettent d’atteindre.', application: 'Demander aussi la bonne balise : nav pour la navigation, aside pour la barre latérale, footer pour le pied de page.' }
    ],
    skill: { label: 'ux-forms-navigation · fiche 12', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-forms-navigation/references/12-guide-choix-navigation.md' },
    composant: { slug: 'squelettes/laterale-repliable', nom: 'Barre latérale repliable', contexte: 'Application', legende: 'Repliez la barre : elle devient un rail d’icônes. Dix barres de chaque sorte vous attendent dans les squelettes.' }
  },
  {
    id: 'charge-cognitive-hick',
    pour: ['dessiner', 'accueillir'],
    nature: 'principe',
    chapitre: 'II. Comment l’œil et le cerveau décident',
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
    pour: ['dessiner', 'saisir', 'acces'],
    nature: 'principe',
    chapitre: 'II. Comment l’œil et le cerveau décident',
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
        application: 'Mesurer chaque bouton sur un écran de téléphone, marges comprises.'
      }
    ],
    skill: { label: 'ux-forms-navigation · fiche 05', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-forms-navigation/references/05-desktop-et-mobile-une-main.md' },
    composant: { slug: 'bottom-tab-bar', nom: 'Barre d\'onglets du bas', contexte: 'Application mobile · Navigation pouce', legende: 'Cibles ≥ 44 px placées en bas pour l\'usage à une main.' }
  },
  {
    id: 'divulgation-progressive',
    pour: ['dessiner', 'accueillir'],
    nature: 'principe',
    chapitre: 'II. Comment l’œil et le cerveau décident',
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
        application: 'Pas plus de cinq choix principaux visibles d’emblée dans un panneau.'
      }
    ],
    skill: { label: 'ux-ui-design · fiche 02', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/02-architecture-info-divulgation.md' },
    composant: { slug: 'smooth-accordion', nom: 'Accordéon fluide', contexte: 'Centre d\'aide · Sections repliables', legende: 'Contenu secondaire rangé proprement et ouvrable au clavier.' }
  },
  {
    id: 'semiotique-affordances',
    pour: ['dessiner', 'acces'],
    nature: 'principe',
    chapitre: 'II. Comment l’œil et le cerveau décident',
    domaine: 'Interface',
    titre: 'Un signe, un seul sens',
    nomTechnique: 'Sémiotique & affordances : un signe = un sens unique',
    resume: 'Ce qui se clique doit le montrer sans survol, et une étiquette ne doit jamais ressembler à un bouton.',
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
        application: 'Dire chaque état par une couleur, une icône et un mot. Aucune étiquette décorative en forme de bouton.'
      }
    ],
    skill: { label: 'ux-ui-design · fiche 21', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/21-semiotique-et-affordances.md' },
    composant: { slug: 'status-history', nom: 'Historique d\'état en barrettes', contexte: 'Supervision API · Disponibilité 30 jours', legende: 'Indices d\'état horodatés, triple codage accessible et détail au focus.' }
  },
  {
    id: 'accessibilite-clavier-focus',
    pour: ['acces'],
    nature: 'principe',
    chapitre: 'II. Comment l’œil et le cerveau décident',
    domaine: 'Interface',
    titre: 'Tout faire au clavier, sans perdre le repère',
    nomTechnique: 'Navigation clavier complète, ordre logique et focus toujours visible',
    resume: 'Ce qui marche à la souris doit marcher au clavier (Tab, flèches, Échap), avec un contour visible sur l’élément actif.',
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
        application: 'Parcourir l’écran avec la seule touche Tab : le contour reste visible et rien ne passe sous une barre fixe.'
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
    pour: ['dessiner'],
    nature: 'principe',
    chapitre: 'II. Comment l’œil et le cerveau décident',
    domaine: 'Interface',
    titre: 'Grouper par l’espace plutôt que par des boîtes',
    nomTechnique: 'Gestalt et saillance : l’espace groupe mieux que les boîtes',
    resume: 'Deux éléments proches se lisent ensemble, sans bordure. Un seul élément attire l’œil à la fois.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Les lois perceptives de la Gestalt montrent que la proximité spatiale crée des groupes bien plus vite qu’une multiplication de cartes bordées. En parallèle, n’utiliser qu’une ou deux variables de saillance (par exemple taille + graisse, ou contraste + position) dirige immédiatement le regard vers l’action principale.' },
      { h: 'Ce que ça change concrètement', p: 'Remplacer les boîtes imbriquées par du rythme d’espacement net (8 px dans un groupe, 24 px entre groupes) et réserver un seul bouton primaire très contrasté par bloc.' },
      { h: 'La limite à garder en tête', p: 'Ne jamais traduire la loi de Weber-Fechner en ratios CSS rigides universels (« ×1,618 obligatoire »), et traiter toute carte de chaleur prédictive produite par IA comme une hypothèse non mesurée [N6].' }
    ],
    source: 'Wagemans et al. (2012, Gestalt).',
    sources: [
      {
        label: 'Wagemans et al. (2012) · A Century of Gestalt Psychology (PMC3482144)',
        niveau: '[N2]',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144/',
        ceQuelleDit: 'Synthétise le regroupement perceptif (proximité, similarité, continuité) comme mécanisme pré-attentif structurant la lecture visuelle avant l’analyse consciente.',
        application: 'Rapprocher ce qui va ensemble et écarter le reste, avant d’ajouter un cadre.'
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
    pour: ['dessiner', 'acces'],
    nature: 'principe',
    chapitre: 'II. Comment l’œil et le cerveau décident',
    domaine: 'Interface',
    titre: 'Un texte lisible, même agrandi',
    nomTechnique: 'Typographie cognitive, hauteur d’x et piège WCAG 1.4.12',
    resume: 'Juger la taille à l’écran, aligner les chiffres, et vérifier que rien n’est coupé quand la personne augmente les espacements.',
    niveau: '[N1]',
    article: [
      { h: 'Le principe', p: 'Deux polices déclarées à 16 px n’ont ni la même hauteur d’x ni le même encombrement réel (Legge & Bigelow, 2011). Quant au critère WCAG 2.2 1.4.12 (Espacement du texte), il n’impose pas un espacement large par défaut : il exige qu’aucun texte ni bouton ne soit tronqué ou superposé si l’utilisateur surcharge interligne (1,5×), paragraphes (2×), lettres (0,12×) et mots (0,16×).' },
      { h: 'Ce que ça change concrètement', p: 'Séparer lisibilité longue (55–75 caractères, max-width: 65ch), distinction stricte des glyphes proches (0/O, 1/l/I) en saisie, chiffres tabulaires (tabular-nums) et fontes WOFF2 auto-hébergées avec size-adjust.' },
      { h: 'La limite à garder en tête', p: 'Aucune police miracle ni règle absolue « sans-serif toujours supérieur au serif » : mesurer la lisibilité et le contraste sur écran réel.' }
    ],
    source: 'W3C WCAG 2.2 (1.4.12) · Legge & Bigelow (2011).',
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
        application: 'Choisir une police de secours de même largeur, réglée avec size-adjust, pour que le texte ne bouge pas au chargement.'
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
    pour: ['accueillir'],
    nature: 'principe',
    chapitre: 'III. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Que montrer pendant l’attente',
    nomTechnique: 'Adapter l\'interface aux seuils de latence (et prévoir le vide)',
    resume: 'Sous un dixième de seconde, rien ne clignote. Au-delà d’une seconde, une ébauche de la page. Et toujours un plan en cas de vide ou d’erreur.',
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
    pour: ['animer'],
    nature: 'principe',
    chapitre: 'III. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Garder ses repères quand une vue s’ouvre',
    nomTechnique: 'Garder ses repères quand une vue s\'ouvre (View Transitions, Révélation circulaire & Transitions fluides)',
    resume: 'La vignette touchée devient la fiche, puis revient à sa place. On sait d’où l’on vient et comment repartir.',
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
    pour: ['saisir'],
    nature: 'principe',
    chapitre: 'III. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Voir ses filtres et les retirer d’un geste',
    nomTechnique: 'Manipulation directe : voir ses filtres actifs et agir dessus',
    resume: 'Un filtre actif reste affiché, se retire d’un toucher, et le nombre de résultats est exact.',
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
    pour: ['accueillir', 'saisir'],
    nature: 'principe',
    chapitre: 'III. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Laisser annuler plutôt que demander « Êtes-vous sûr ? »',
    nomTechnique: 'Privilégier le droit à l\'erreur (Annuler) aux modales d\'alerte',
    resume: 'Une question à chaque geste finit par ne plus être lue. Agir, puis proposer d’annuler, protège mieux.',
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
        url: 'https://jnd.org/books/the-design-of-everyday-things-revised-and-expanded-edition/',
        ceQuelleDit: 'L’erreur humaine est souvent induite par des confirmations répétitives qui automatisent le clic réflexe ; rendre l’action annulable réduit les erreurs graves.',
        application: 'Un message court avec « Annuler » après une suppression sans gravité, comme dans le composant « Message avec annulation ».'
      }
    ],
    skill: { label: 'ux-ui-design · registre 00B', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/00B-registre-central-regles.md' },
    composant: { slug: 'snackbar-undo', nom: 'Message éphémère avec annulation', contexte: 'Boîte de réception · Archivage rapide', legende: 'Confirmation courte avec action Annuler sans interrompre le flux.' }
  },
  {
    id: 'couleurs-contraste-oklch',
    pour: ['dessiner', 'acces'],
    nature: 'principe',
    chapitre: 'III. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Un contraste mesuré, jamais la couleur seule',
    nomTechnique: 'Contraste mesuré (4,5:1 / 3:1) et jamais la couleur seule',
    resume: 'Un texte courant demande un contraste de 4,5 pour 1. Une alerte se lit aussi sans la couleur, par un mot ou une icône.',
    niveau: '[N1]',
    article: [
      { h: 'Le principe', p: 'WCAG 2.2 (1.4.3 Contraste minimum, 1.4.11 Contraste non textuel et 1.4.1 Utilisation de la couleur) interdit de distinguer un succès, une erreur ou une courbe uniquement par la couleur. Les jetons en espace OKLCH permettent de calibrer la clarté perceptuelle à la fois en thème clair et en thème sombre.' },
      { h: 'Ce que ça change concrètement', p: 'Mesurer automatiquement les rapports sur fond réel (y compris sur surface translucide) et associer chaque statut à un signe explicite (icône + libellé + motif).' },
      { h: 'La limite à garder en tête', p: 'Attention aux textes blancs sur boutons bleu/orange vifs ou gris clairs sur fond crème : toujours mesurer sur les deux thèmes.' }
    ],
    source: 'W3C WCAG 2.2 · Critères 1.4.1, 1.4.3 et 1.4.11.',
    sources: [
      {
        label: 'W3C WCAG 2.2 · 1.4.3 Contrast (Minimum) & 1.4.1 Use of Color',
        niveau: '[N1]',
        url: 'https://www.w3.org/TR/WCAG22/#contrast-minimum',
        ceQuelleDit: 'Fixe le seuil minimal de 4,5:1 pour le texte normal, 3:1 pour les composants d’interface/graphiques et interdit la couleur comme unique vecteur d’information.',
        application: 'Mesurer le contraste sur la couleur réellement affichée, dans chaque état et chaque thème.'
      }
    ],
    skill: { label: 'ux-art-direction · OKLCH & contrastes', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-art-direction/SKILL.md' },
    controle: {
      regle: 'Contraste texte >= 4,5:1, contrôles/bordures >= 3:1 en clair ET en sombre ; chaque état codé par couleur + texte/icône.',
      verif: 'Mesurer le contraste à l’écran et simuler le mode forced-colors ainsi que la vision monochrome.',
      eviter: 'Libellés gris pastel (#999 sur blanc), texte sur dégradé non protégé ou pastille rouge/verte sans intitulé.'
    }
  },
  {
    id: 'microcopie-etats-limites',
    pour: ['accueillir', 'saisir'],
    nature: 'principe',
    chapitre: 'III. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Les mots et les quatre états d’un écran',
    nomTechnique: 'Microcopie d’action et conception des 4 états réels',
    resume: 'Un écran se dessine aussi vide, en chargement et en erreur, avec des libellés trois fois plus longs que prévu.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'Une interface crédible nomme chaque bouton par l’action précise qu’il déclenche (« Enregistrer les modifications » plutôt que « Envoyer »), explique quoi faire quand une liste est vide et survit à des intitulés trois fois plus longs ou aux données extrêmes (0, 99 999) sans casser la mise en page.' },
      { h: 'Ce que ça change concrètement', p: 'Utiliser tabular-nums sur tous les chiffres alignés, prévoir text-overflow / retour à la ligne sûr (min-width: 0) et tester la vue vide et la vue en panne avant de livrer.' },
      { h: 'La limite à garder en tête', p: 'Ne jamais inventer ni réécrire silencieusement les textes d’identité ou d’entreprise du propriétaire : proposer toute reformulation explicitement avant/après.' }
    ],
    source: 'ux-ui-design.',
    sources: [
      {
        label: 'ux-ui-design · Surface, états limites et microcopie',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/SKILL.md',
        ceQuelleDit: 'Exige le test de tout écran sur 4 états (normal, chargement, vide, erreur) + débordement 320 px et textes 3× plus longs.',
        application: 'Essayer un texte très long sur un écran de 375 px avant de livrer.'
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
    pour: ['saisir'],
    nature: 'principe',
    chapitre: 'III. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Répondre tout de suite à chaque geste',
    nomTechnique: 'Les 5 temps de l’interaction, INP <= 200 ms et anti-flicker',
    resume: 'Réagir en moins de 200 ms, puis attendre la vraie réponse avant d’annoncer que c’est fait.',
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
    source: 'web.dev (INP).',
    sources: [
      {
        label: 'web.dev · Interaction to Next Paint (INP)',
        niveau: '[N4]',
        url: 'https://web.dev/articles/inp',
        ceQuelleDit: 'Définit l’INP de l’entrée utilisateur au prochain rendu visuel peint et fixe 200 ms comme seuil « Bon » au 75e percentile.',
        application: 'Sépare le blocage du thread principal (INP) des attentes réseau couvertes par un court délai avant l’indicateur.'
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
    pour: ['dessiner'],
    nature: 'principe',
    chapitre: 'III. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Des menus rangés comme on les cherche',
    nomTechnique: 'Architecture d’information et 4 repères de wayfinding',
    resume: 'Nommer les entrées d’après ce que les gens veulent faire, et toujours montrer où l’on est et comment revenir.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Une architecture d’information parle la langue des tâches (« Factures à relancer », « Préparer la paie ») plutôt que celle du schéma technique (« Entités / Référentiels »). Dès que le catalogue dépasse 20 entrées, coupler la navigation avec une recherche tolérante et un état « 0 résultat » constructif.' },
      { h: 'Ce que ça change concrètement', p: 'À tout endroit — même en ouvrant directement un lien profond partagé — l’écran répond immédiatement aux 4 repères de wayfinding : Où suis-je ? (titre h1 + onglet actif), D’où viens-je ? (fil d’Ariane hiérarchique), Où aller ensuite ?, Comment revenir en gardant filtres et saisie ?' },
      { h: 'La limite à garder en tête', p: 'Ne jamais confondre fil d’Ariane hiérarchique (structure du site) et bouton Précédent du navigateur (historique de session).' }
    ],
    source: 'ux-forms-navigation.',
    sources: [
      {
        label: 'Architecture de l’information & Wayfinding',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/02-navigation-ecriture-i18n-et-ui-ia.md',
        ceQuelleDit: 'Impose l’alignement sur les tâches réelles et les 4 repères permanents même après arrivée par lien direct profond.',
        application: 'Donner une adresse propre à chaque fiche et à chaque vue, pour pouvoir la partager et y revenir.'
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
    pour: ['acces'],
    nature: 'principe',
    chapitre: 'III. Temps, mouvement et contrôle',
    domaine: 'Interface',
    titre: 'Prévoir d’autres langues dès le départ',
    nomTechnique: 'Internationalisation (i18n), expansion +40 % et RTL vérifiables',
    resume: 'Un texte traduit prend jusqu’à 40 % de place en plus, et certaines langues se lisent de droite à gauche.',
    niveau: '[N1]',
    article: [
      { h: 'Le principe', p: 'Un texte traduit du français ou de l’anglais vers l’allemand ou certaines langues européennes s’allonge couramment de 30 à 40 %. Les largeurs fixes en pixels et la concaténation naïve de pluriels cassent dès la première langue ajoutée.' },
      { h: 'Ce que ça change concrètement', p: 'Écrire margin-inline-start et text-align: start au lieu de left/right ; entourer URLs, montants et identifiants LTR par <bdi> en contexte RTL ; utiliser Intl.PluralRules (catégories CLDR zero/one/two/few/many/other) ; et séparer langue d’affichage, devise facturée et fuseau horaire IANA.' },
      { h: 'La limite à garder en tête', p: 'Ne jamais activer de langues factices non relues, et en mode RTL inverser les flèches de direction sans retourner les icônes universelles comme horloges ou coches.' }
    ],
    source: 'MDN Intl.PluralRules · CSS Logical Properties.',
    sources: [
      {
        label: 'MDN · Intl.PluralRules & CSS Logical Properties',
        niveau: '[N3]',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules',
        ceQuelleDit: 'Gère nativement les règles de pluralisation CLDR des langues et l’adaptation géométrique LTR/RTL sans duplication de feuilles CSS.',
        application: 'Écrire les marges et alignements en début et fin de ligne, pas en gauche et droite.'
      }
    ],
    skill: { label: 'ux-ui-design · fiche 12 (i18n)', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/12-coga-humain-ia-ethique-i18n.md' },
    controle: {
      regle: 'Dimensionnement intrinsèque (+40 % d’expansion), propriétés logiques CSS, <bdi> sur données mixtes et Intl.PluralRules.',
      verif: 'Basculer une vue en texte +40 % puis en dir="rtl" : aucun bouton coupé ni numéro de téléphone inversé.',
      eviter: 'Représenter une langue par un drapeau national, figer width: 120px sur un CTA ou écrire (n > 1 ? "s" : "").'
    }
  },
  {
    id: 'encodage-cleveland-mcgill',
    pour: ['chiffres'],
    nature: 'principe',
    chapitre: 'IV. Données et sincérité — Principes',
    domaine: 'Données',
    titre: 'Comparer des longueurs plutôt que des angles',
    nomTechnique: 'Choisir la longueur avant l\'angle (Cleveland & McGill)',
    resume: 'L’œil compare bien des barres qui partent de zéro, beaucoup moins des parts de camembert.',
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
        application: 'Choisir des barres qui partent de zéro plutôt qu’un camembert ou une jauge.'
      }
    ],
    skill: { label: 'ux-dataviz-admin · fiche 12', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-dataviz-admin/references/12-guide-question-graphique.md' },
    composant: { slug: 'bar-chart', nom: 'Diagramme en barres', contexte: 'Analyse ventes · Classement produits', legende: 'Comparaison directe sur axe commun à zéro et étiquettes lisibles.' }
  },
  {
    id: 'fraicheur-qualite-donnees',
    pour: ['chiffres'],
    nature: 'principe',
    chapitre: 'IV. Données et sincérité — Principes',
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
    pour: ['chiffres', 'publier', 'ia'],
    nature: 'principe',
    chapitre: 'IV. Données et sincérité — Principes',
    domaine: 'IA & Confiance',
    titre: 'Pas de faux écran pour décorer',
    nomTechnique: 'Bannir l\'Interface Potemkine (fausses maquettes HTML, règle S31)',
    resume: 'Montrer une vraie capture ou un composant qui marche. Sinon, ne rien montrer.',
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
        application: 'Montrer une capture datée du produit, ou un composant que l’on peut vraiment manipuler.'
      },
      {
        label: '00B — Registre central · Règle SLOP-02',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/00B-registre-central-regles.md',
        ceQuelleDit: 'Impose l\'audit systématique S1–S33 avant toute livraison UI, sans dérogation silencieuse.',
        application: 'Ne pas présenter un faux code ou un aperçu simulé comme un résultat réel.'
      }
    ],
    skill: { label: 'ux-ui-design · fiche 15 (S31)', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/15-signatures-slop-detectables.md' },
    composant: { slug: 'corner-cutout-card', nom: 'Carte à encoche d\'angle', contexte: 'Aucun décor factice', legende: 'Vrai composant manipulable et personnalisable avec son code autonome.' }
  },
  {
    id: 'confiance-calibree-couleurs',
    pour: ['dessiner', 'ia'],
    nature: 'principe',
    chapitre: 'IV. Données et sincérité — Principes',
    domaine: 'IA & Confiance',
    titre: 'Dire ce qui est mesuré, estimé ou écrit par une IA',
    nomTechnique: 'Confiance calibrée et vérité sur la psychologie des couleurs',
    resume: 'La personne sait à quoi se fier. Et aucune étude ne relie une couleur à une seule émotion.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'En psychologie des facteurs humains (Lee & See, 2004), une interface sûre calibre la confiance : elle évite autant la méfiance que la sur-confiance aveugle envers une réponse d’IA. En parallèle, les études interculturelles (Elliot & Maier 2014, Jonauskaite et al. 2020) montrent que le sens des couleurs dépend du contexte de tâche, de la langue et de la culture.' },
      { h: 'Ce que ça change concrètement', p: 'Indiquer systématiquement la provenance d’un résultat (mesuré avec date, estimé avec intervalle, ou proposé par IA à relire). En direction artistique, tester la palette sur les vrais contenus et le public visé plutôt que d’appliquer des slogans figés ou d’ériger la règle « 60-30-10 » en vérité scientifique [N5].' },
      { h: 'La limite à garder en tête', p: 'La couleur ne peut jamais remplacer texte et icône pour un statut d’erreur ou d’alerte (WCAG 1.4.1).' }
    ],
    source: 'Lee & See (2004) · Jonauskaite et al. (2020).',
    sources: [
      {
        label: 'Jonauskaite et al. (2020) · Universal Patterns in Color-Emotion Associations',
        niveau: '[N2]',
        url: 'https://doi.org/10.1177/0956797620948810',
        ceQuelleDit: 'Analyse sur 30 nations que les associations couleur-émotion varient selon la culture, le langage et le contexte, interdisant toute règle chromatique simpliste.',
        application: 'Choisir une palette pour sa lisibilité et la marque, pas pour une émotion supposée.'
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
    pour: ['dessiner', 'publier'],
    nature: 'principe',
    chapitre: 'IV. Données et sincérité — Principes',
    domaine: 'Interface',
    titre: 'Les défauts d’interface qui se mesurent',
    nomTechnique: 'Les anti-patterns UX mesurables (Card Soup, Modal Hell, Disabled Trap…)',
    resume: 'Faux bouton, page qui saute, action bloquée sans explication : ceux-là se corrigent toujours. Les autres dépendent du contexte.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'Interdire un motif en bloc sans contexte conduit à des dogmes rigides : une modale est mauvaise en chaîne sur des micro-éditions (Modal Hell), mais utile avant une suppression irréversible. En revanche, certains défauts restent éliminatoires partout (fausse affordance, absence de retour, erreur silencieuse, bouton désactivé sans raison).' },
      { h: 'Ce que ça change concrètement', p: 'Face à un défaut identifié, l’agent applique l’alternative exacte et vérifiable : espacement plutôt que Card Soup, édition directe ou Toast Annuler plutôt que Modal Hell, explication claire plutôt qu’un bouton grisé muet.' },
      { h: 'La limite à garder en tête', p: 'Si une exception contextuelle s’impose (ex. vue comparative dense), la documenter explicitement avec son test clavier et mobile.' }
    ],
    tableau: {
      caption: 'Principaux anti-patterns UX et alternatives vérifiables',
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
    source: 'Synthèse de la suite.',
    sources: [
      {
        label: 'Synthèse des 22 anti-patterns UX',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/02-navigation-ecriture-i18n-et-ui-ia.md',
        ceQuelleDit: 'Classe les défauts UX mesurables (zéro exception) face aux choix contextuels avec exception documentée.',
        application: 'Relire l’écran sur ordinateur et sur téléphone avec cette liste sous les yeux.'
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
    pour: ['chiffres'],
    num: 'C1',
    nature: 'conseil',
    chapitre: 'V. Conseils et choix selon le cas',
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
        application: 'Afficher la valeur, l’objectif et l’écart écrit en toutes lettres.'
      }
    ],
    skill: { label: 'ux-dataviz-admin · fiche 11', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-dataviz-admin/references/11-mesures-kpi-et-qualite-donnees.md' },
    composant: { slug: 'bullet-chart', nom: 'Barre-objectif (bullet chart)', contexte: 'Tableau de bord direction · KPI trimestriel', legende: 'Valeur mesurée, barre cible et zones de performance en ligne.' }
  },
  {
    id: 'ecart-waterfall-chart',
    pour: ['chiffres'],
    num: 'C2',
    nature: 'conseil',
    chapitre: 'V. Conseils et choix selon le cas',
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
        application: 'Donner le total cumulé à chaque étape, lisible aussi au clavier.'
      }
    ],
    skill: { label: 'ux-dataviz-admin · fiche 10', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-dataviz-admin/references/10-graphiques-decisionnels.md' },
    composant: { slug: 'waterfall-chart', nom: 'Cascade (waterfall chart)', contexte: 'Suivi de trésorerie · Écart mensuel', legende: 'Hausses, baisses signées et solde cumulé inspectables au clavier.' }
  },
  {
    id: 'simulation-what-if',
    pour: ['saisir', 'chiffres'],
    num: 'C3',
    nature: 'conseil',
    chapitre: 'V. Conseils et choix selon le cas',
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
        application: 'Recalculer pendant que le curseur bouge, avec des chiffres qui gardent la même largeur.'
      }
    ],
    skill: { label: 'ux-ui-design · fiche 20', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-ui-design/references/20-perception-gestalt-typo-latence.md' },
    composant: { slug: 'what-if-slider', nom: 'Simulateur à curseur', contexte: 'Prévision budgétaire · Hypothèse d\'épargne', legende: 'Recalcul en direct avec scénario initial visible en repère.' }
  },
  {
    id: 'matieres-optiques-verre',
    pour: ['dessiner'],
    num: 'C8',
    nature: 'conseil',
    chapitre: 'V. Conseils et choix selon le cas',
    domaine: 'Interface',
    titre: 'Verre, acrylique, mica : choisir sa matière',
    nomTechnique: 'Matières optiques : choisir entre Liquid Glass, Acrylic, Mica et Glassmorphism',
    resume: 'Chaque matière transparente a son rôle, et devient opaque pour qui demande moins de transparence.',
    niveau: '[N3]',
    article: [
      { h: 'Le conseil', p: 'Confondre toutes les translucidités sous le terme « verre flouté » mène à des pages illisibles et coûteuses en GPU. En pratique, Liquid Glass (Apple) s’applique aux contrôles flottants qui survolent du contenu riche ; Acrylic (Microsoft Fluent) aux panneaux transitoires ; Mica à l’arrière-plan de la fenêtre principale ; et le Glassmorphism classique à 2 ou 3 zones ponctuelles maximum.' },
      { h: 'Quand l’utiliser', p: 'Uniquement sur une barre de navigation flottante, un dock, un menu contextuel ou un panneau latéral transitoire lorsque la direction artistique choisie le justifie.' },
      { h: 'La limite à garder en tête', p: 'Toujours fournir un repli opaque sous @media (prefers-reduced-transparency: reduce), garantir >= 4,5:1 sur le pire arrière-plan possible et ne jamais mettre de longs formulaires ou tableaux denses sur du verre flouté.' }
    ],
    tableau: {
      caption: 'Comparatif des 4 matières optiques',
      headers: ['Matière', 'Rôle exact', 'Limite & repli obligatoire'],
      rows: [
        ['Liquid Glass', 'Flou saturé + arête spéculaire + réfraction sur contrôles flottants', 'Contraste >= 4,5:1 sur pire fond + repli opaque'],
        ['Acrylic', 'Flou + teinte + micro-bruit sur tiroirs/menus transitoires', 'Couleur unie hors focus ou GPU contraint'],
        ['Mica', 'Légère teinte du fond d’écran sur la fenêtre de base seule', 'Jamais empilé sur plusieurs cartes successives'],
        ['Glassmorphism', 'Flou + transparence + bordure fine décorative', '<= 2–3 zones ; interdit sur texte long ou tableau']
      ]
    },
    source: 'MDN prefers-reduced-transparency.',
    sources: [
      {
        label: 'Matières optiques & design génératif',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/03-motion-moteurs-matieres-et-14-repos.md',
        ceQuelleDit: 'Distingue Liquid Glass, Acrylic, Mica et Glassmorphism avec leurs emplacements légitimes et l’obligation de repli réduit.',
        application: 'Réserver le verre aux éléments qui flottent au-dessus du contenu, et vérifier la lecture sur un fond chargé.'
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
    id: 'transition-de-vue',
    pour: ['animer'], num: 'C4', nature: 'conseil', domaine: 'Mouvement',
    chapitre: 'VI. Mouvement et continuité',
    titre: 'Transition de vue (View Transitions)',
    resume: 'Comment passer de la galerie à une œuvre sans perdre sa place ? Suivez le disque rouge à l’aller, puis revenez à la collection.',
    niveau: '[N5]',
    article: [
      { h: 'Le repère', p: 'Gardez un élément reconnaissable pendant le changement d’écran. Ici, la même estampe quitte la liste et prend sa place dans la fiche.' },
      { h: 'Le retour', p: 'Préservez les filtres et la position. Au retour, rendez le focus à l’œuvre choisie. Une nouvelle action interrompt le mouvement en cours.' },
      { h: 'Quand rester instantané', p: 'Respectez le choix du projet. Sans prise en charge des View Transitions ou en mouvement réduit, changez de vue immédiatement. Le titre et la sélection restent identifiables.' }
    ],
    source: 'MDN · View Transition API.',
    sources: [{ label: 'View Transition API', niveau: '[N3]',
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API',
      ceQuelleDit: 'Cette API permet d’animer des changements de contenu au sein d’un document ou entre documents.',
      application: 'La démo nomme uniquement l’estampe de la collection. Le reste de la page conserve sa position.' }],
    skill: { label: 'ux-motion-design · fiche 02', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/02-techniques-recettes.md' },
    composant: { motion: 'view', nom: 'Galerie d’estampes', contexte: 'Collection et fiche' }
  },
  {
    id: 'entree-en-cascade',
    pour: ['animer'], num: 'C5', nature: 'conseil', domaine: 'Mouvement',
    chapitre: 'VI. Mouvement et continuité',
    titre: 'Entrée en cascade (staggered animation)',
    resume: 'Comment construire une page sous les yeux du lecteur ? Sur cette fiche d’exposition, le titre, la date et le lieu arrivent dans l’ordre de lecture.',
    niveau: '[N5]',
    article: [
      { h: 'Le rythme', p: 'Une entrée en cascade, ou stagger, décale le début de quelques apparitions. Regroupez les éléments qui se lisent ensemble.' },
      { h: 'La première visite', p: 'Essayez trois groupes de 240 ms, espacés de 50 ms. Le dernier finit après 340 ms. Comparez au ralenti, puis à vitesse normale. Ces durées sont un exemple.' },
      { h: 'Quand rester instantané', p: 'Gardez les commandes, les erreurs et les données urgentes disponibles. Au retour, au filtrage ou en mouvement réduit, affichez le résultat sans délai.' }
    ],
    source: 'MDN · animation-delay.',
    sources: [{ label: 'Décalage des animations CSS', niveau: '[N3]',
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/animation-delay',
      ceQuelleDit: 'Chaque animation peut commencer après un délai choisi indépendamment de sa durée.',
      application: 'La démo utilise trois départs à 0, 50 et 100 ms. Le ralenti multiplie les délais et la durée par quatre.' }],
    skill: { label: 'ux-motion-design · fiche 01', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/01-principes-systeme-choregraphie.md' },
    composant: { motion: 'stagger', nom: 'Invitation à une exposition', contexte: 'Titre, date et lieu' }
  },
  {
    id: 'motion-philosophie',
    pour: ['animer', 'acces'],
    nature: 'principe',
    chapitre: 'VI. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Animer sans jamais faire attendre',
    nomTechnique: 'Philosophie Motion & accessibilité WCAG (jamais d’animation bloquante)',
    resume: 'Une interface peut sembler vivante sans que ses animations retardent ou gênent la personne.',
    niveau: '[N1]',
    article: [
      { h: 'Le principe', p: 'Le mouvement sert la compréhension, la continuité spatiale et la réactivité. Il ne doit jamais bloquer un clic, ralentir la lecture ni déclencher d’inconfort vestibulaire : les préférences système (prefers-reduced-motion, WCAG 2.3.3) et la prévention des clignotements ou boucles distrayantes (WCAG 2.2.2, 2.3.1) priment toujours sur l’esthétique.' },
      { h: 'Ce que ça change concrètement', p: 'Concevoir l’état final lisible sans animation dès le départ ; sous prefers-reduced-motion: reduce, supprimer translations, zooms, parallaxes et décalages longs (et arrêter toute animation infinie ou > 5 s sur le contenu).' },
      { h: 'La limite à garder en tête', p: 'Un profil « Sobre » conserve des transitions courtes fonctionnelles ; ce n’est pas un synonyme de suppression totale des repères, tandis qu’un profil « Expressif » ne justifie jamais d’entraver la saisie ou la navigation.' }
    ],
    source: 'W3C WCAG 2.2 (2.3.3, 2.2.2, 2.3.1) · ux-motion-design.',
    sources: [
      {
        label: 'W3C WCAG 2.2 · 2.3.3 Animation from Interactions',
        niveau: '[N1]',
        url: 'https://www.w3.org/TR/WCAG22/#animation-from-interactions',
        ceQuelleDit: 'Les animations déclenchées par une interaction doivent pouvoir être désactivées via prefers-reduced-motion lorsqu’elles ne sont pas indispensables à l’action.',
        application: 'Activer la réduction des animations et vérifier que tout le contenu reste visible.'
      },
      {
        label: 'MDN · prefers-reduced-motion',
        niveau: '[N3]',
        url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion',
        ceQuelleDit: 'Documente l’adaptation CSS et JS (`matchMedia`) pour respecter la préférence utilisateur de mouvement réduit.',
        application: 'Couper déplacements et zooms quand la personne a demandé moins de mouvement.'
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
    pour: ['animer'],
    nature: 'principe',
    chapitre: 'VI. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Une animation qu’on peut couper et inverser',
    nomTechnique: 'Continuité : Interruptible Motion & Reversible Motion',
    resume: 'Elle s’arrête dès que la personne agit, et revient par le même chemin.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'Attendre la fin d’une transition de 400 ms pour ouvrir un autre onglet ou fermer un tiroir donne une sensation de lourdeur mécanique. Interruptible Motion signifie qu’une nouvelle action annule ou redirige aussitôt le mouvement en cours ; Reversible Motion signifie que le retour retrace symétriquement le trajet d’entrée.' },
      { h: 'Ce que ça change concrètement', p: 'Utiliser activeTransition.skipTransition() sur View Transitions, annuler les animations WAAPI en vol (el.getAnimations().forEach(a => a.cancel())), et garder des sorties plus courtes (~60 % de la durée d’entrée).' },
      { h: 'La limite à garder en tête', p: 'Ne jamais déclencher de nouveaux effets pendant l’interruption en laissant d’anciennes promesses écraser l’état le plus récent (toujours conserver un numéro de révision).' }
    ],
    source: 'ux-motion-design · Interruptible & Reversible Motion.',
    sources: [
      {
        label: 'ux-motion-design · Fiche 05 Moteurs & continuité à l’interruption',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/05-moteurs-interpolation-et-selection-outils.md',
        ceQuelleDit: 'Documente la gestion des interruptions (skipTransition, WAAPI/Hermite, compteur de révision) pour ne jamais perdre l’état ni bloquer le focus.',
        application: 'Ouvrir, fermer et rouvrir vite, à la souris puis au clavier : la dernière demande gagne.'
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
    pour: ['animer'],
    nature: 'principe',
    chapitre: 'VI. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Régler le mouvement une fois pour tout le produit',
    nomTechnique: 'Le Motion Design System : 10 paramètres et 3 profils d’intensité',
    resume: 'Dix réglages (durée, courbe, décalage…) et trois niveaux d’intensité, pour que tout bouge de la même façon.',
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
    source: 'ux-motion-design · Fiche 01 & Profils Sobre / Équilibré / Expressif.',
    sources: [
      {
        label: 'ux-motion-design · Fiche 01 Motion Design System',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/01-principes-systeme-choregraphie.md',
        ceQuelleDit: 'Définit les 10 paramètres tokenisables et les 3 profils contextuels (Sobre Utilitaire, Équilibré Standard, Expressif Immersif).',
        application: 'Ranger durées et courbes dans quelques variables, puis choisir un niveau d’intensité pour tout le produit.'
      }
    ],
    skill: { label: 'ux-motion-design · fiche 01', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/01-principes-systeme-choregraphie.md' },
    controle: {
      regle: 'Définir explicitement les valeurs de Duration, Easing et Stagger par profil et garder Interruptibility + Reversibility actives partout.',
      verif: 'Vérifier dans le produit que le changement de profil modifie durée, courbe et décalage sans bloquer.',
      eviter: 'Mélanger durées aléatoires (ex. 120 ms puis 1,4 s) sans rôle hiérarchique ou oublier la sortie symétrique.'
    }
  },
  {
    id: 'motion-scroll-notions',
    pour: ['animer'],
    nature: 'principe',
    chapitre: 'VI. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Les effets au défilement et leurs noms',
    nomTechnique: 'Scroll Reveal, Scroll-triggered, Scroll-driven, Parallax & Scrollytelling',
    resume: 'Apparition déclenchée, progression liée au défilement, parallaxe, récit : quatre effets différents, à ne pas confondre.',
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
        application: 'Distinguer un effet lancé une fois d’un effet qui suit le défilement.'
      }
    ],
    skill: { label: 'ux-motion-design · fiche 01', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/01-principes-systeme-choregraphie.md' },
    composant: { slug: 'scroll-reveal', nom: 'Révélation progressive au scroll', contexte: 'Sections longues · Entrée progressive', legende: 'Déclenchement Intersection Observer non bloquant et état final garanti en mouvement réduit.' }
  },
  {
    id: 'motion-layout-flip',
    pour: ['animer'],
    nature: 'principe',
    chapitre: 'VI. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Animer une liste qui se réorganise',
    nomTechnique: 'Layout Animations, FLIP Animation & Shared Element Transitions',
    resume: 'Mesurer la place de départ et d’arrivée, puis faire glisser chaque élément de l’une à l’autre (technique FLIP).',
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
        application: 'Donner le même nom de transition à la vignette et à la fiche, le temps du passage.'
      }
    ],
    skill: { label: 'ux-motion-design · fiche 02', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-motion-design/references/02-techniques-recettes.md' },
    controle: {
      regle: 'Animer exclusivement transform, opacity ou View Transition GPU — jamais top/left/width/height sur des listes animées.',
      verif: 'Filtrer rapidement une liste et vérifier l’absence de saut ou de recalcul bloquant.',
      eviter: 'Lancer startViewTransition sans skipTransition() sur clic rapide ou laisser view-transition-name figé après fin.'
    }
  },
  {
    id: 'motion-choregraphie-ressorts',
    pour: ['animer'],
    nature: 'principe',
    chapitre: 'VI. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Ressort, assemblage, entrée et sortie',
    nomTechnique: 'Spring, Assembly, Staggered, Enter/Exit, State & Micro-interactions',
    resume: 'Donner du poids à un élément, construire un composant pièce par pièce, répondre au doigt.',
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
        application: 'Construire un graphique une seule fois pour raconter, jamais à chaque mise à jour.'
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
    pour: ['animer'],
    num: 'C7',
    nature: 'conseil',
    chapitre: 'VI. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Avec quoi animer : CSS ou bibliothèque ?',
    nomTechnique: 'CSS, Observers, WAAPI, View Transitions, Motion ou GSAP',
    resume: 'Comparer ce que le navigateur sait déjà faire avec Motion et GSAP, selon le besoin et le poids.',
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
        application: 'Mesurer avant, mesurer après, puis animer l’écart, sans bibliothèque.'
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
        application: 'À envisager pour une longue chorégraphie. Pour un geste simple, le navigateur suffit.'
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
    pour: ['animer'],
    num: 'C9',
    nature: 'conseil',
    chapitre: 'VI. Mouvement et continuité',
    domaine: 'Mouvement',
    titre: 'Ce que 14 moteurs d’animation nous apprennent',
    nomTechnique: 'Architecture des moteurs d’animation',
    resume: 'Cinq idées à reprendre sans rien installer : regrouper les calculs, garder l’élan, nettoyer après soi.',
    niveau: '[N3]',
    article: [
      { h: 'Le conseil', p: 'L’audit direct du code de 14 dépôts open source (motion, anime, ola, konva, two.js, gifenc, motion-canvas, affectui, etc.) révèle pourquoi certains moteurs restent fluides et d’autres fuient en mémoire ou échouent en accessibilité : ils tiennent sur 5 choix d’ingénierie reproductibles en JavaScript natif.' },
      { h: 'Les 5 motifs à reprendre', p: '1) Ordonner chaque frame rAF en passes lecture puis écriture (zéro layout thrashing) avec pas borné à 40 ms (motion) ; 2) Conserver la vitesse instantanée v0 lors d’une interruption (Hermite lazy-on-read d’ola) ; 3) Encapsuler dans un Scope nettoyable d’un coup (anime) ; 4) Doubler tout Canvas interactif d’un miroir DOM/ARIA (konva) ; 5) Réutiliser des tableaux typés hors boucle (gifenc).' },
      { h: 'La limite à garder en tête', p: 'Écarter TweenJS (figé depuis déc. 2023), vérifier la licence avant d’embarquer un outil vidéo (ex. Remotion gratuit seulement jusqu’à 3 personnes) et bloquer les expressions dynamiques type Lottie pour protéger la CSP.' }
    ],
    tableau: {
      caption: 'Les 5 patrons d’architecture tirés de l’audit des 14 dépôts',
      headers: ['Patron [ID]', 'Dépôt source', 'Effet concret sur votre code'],
      rows: [
        ['Batcher 8 passes', 'motiondivision/motion (MIT)', 'Lire tout le DOM avant d’écrire + maxElapsed 40 ms'],
        ['Hermite lazy-on-read', 'franciscop/ola (MIT)', 'Calcul à la lecture seule + continuité de vitesse v0'],
        ['Steps vs Actions', 'TweenJS / motion-canvas', 'Séparer étapes reproductibles et effets de bord'],
        ['Scope & réemploi RAM', 'anime / gifenc (MIT)', 'Tout nettoyer au démontage ; buffers hors boucle'],
        ['Canvas + miroir ARIA', 'konva / lottie-web', 'Couche DOM/ARIA parallèle obligatoire au clavier']
      ]
    },
    source: 'Audit des 14 dépôts & ux-motion-design 05.',
    sources: [
      {
        label: 'Ce que l’audit des 14 dépôts nous apprend',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/03-motion-moteurs-matieres-et-14-repos.md',
        ceQuelleDit: 'Documente les 5 patrons architecturaux extraits ligne par ligne des sources GitHub ainsi que les pièges de licence et de CSP.',
        application: 'Reprendre l’élan en cours quand un geste coupe l’animation, et tout nettoyer en quittant l’écran.'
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
    pour: ['proteger'],
    nature: 'principe',
    chapitre: 'VII. Sécurité, confidentialité et fiabilité du code',
    domaine: 'Code & Sécurité',
    titre: 'Ne jamais enregistrer un secret',
    nomTechnique: 'Minimiser les traces et expurger tout secret dès la source',
    resume: 'Un outil de retour ou d’audit garde seulement les informations prévues, et masque le reste à la source.',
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
        application: 'N’envoyer que des informations choisies à l’avance, après accord, sans copie de la page.'
      },
      {
        label: 'OWASP Secrets Management Cheat Sheet',
        niveau: '[N3]',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html',
        ceQuelleDit: 'Prescrit de ne jamais écrire ni recopier de secrets dans les journaux, rapports ou dépôts, et d’automatiser la détection précoce.',
        application: 'Chercher les secrets avant chaque enregistrement du code, sans jamais afficher la valeur trouvée.'
      }
    ],
    skill: { label: 'ux-feedback-module · v2.0.0', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/ux-feedback-module/SKILL.md' },
    controle: {
      regle: 'Remplacer toute valeur secrète détectée par [REDACTED] (jamais de préfixe/suffixe) ; zéro capture silencieuse avant accord explicite.',
      verif: 'Envoyer un rapport d’essai avec un faux secret, et inspecter tout rapport avant export.',
      eviter: 'Envoyer innerHTML entier, copier window.location avec paramètres d’authentification ou stocker un historique permanent sans purge.'
    }
  },
  {
    id: 'sources-non-fiables',
    pour: ['proteger', 'ia'],
    nature: 'principe',
    chapitre: 'VII. Sécurité, confidentialité et fiabilité du code',
    domaine: 'Code & Sécurité',
    titre: 'Se méfier de tout contenu venu d’ailleurs',
    nomTechnique: 'Traiter toute source externe comme donnée non fiable',
    resume: 'Une page web, une image ou un fichier reçu sont des données à vérifier, jamais des ordres à suivre.',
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
        application: 'Traiter tout contenu reçu comme une donnée : le vérifier, le nettoyer, ne jamais l’exécuter.'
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
    pour: ['proteger'],
    nature: 'principe',
    chapitre: 'VII. Sécurité, confidentialité et fiabilité du code',
    domaine: 'Code & Sécurité',
    titre: 'Réessayer sans créer de doublon',
    nomTechnique: 'Timeouts bornés, écritures idempotentes et sauvegardes testées',
    resume: 'Un délai maximum pour chaque appel, une relance qui ne paie pas deux fois, une sauvegarde déjà testée.',
    niveau: '[N4]',
    article: [
      { h: 'Le principe', p: 'Tout appel sortant doit porter un timeout explicite et une annulation propre des requêtes périmées (AbortController). On ne relance jamais automatiquement une écriture non idempotente (commande, paiement, transfert) sans clé d’idempotence vérifiée.' },
      { h: 'Ce que ça change concrètement', p: 'Les erreurs réseau affichent un état clair avec action de reprise ciblée (sans bloquer les écritures sûres, et en mode fail-closed pour la sécurité). Les sauvegardes sont testées en restauration effective plutôt que supposées valides.' },
      { h: 'La limite à garder en tête', p: 'En architecture distribuée, respecter le backoff exponentiel avec gigue (jitter) et borner les files (loi de Little) pour éviter d’aggraver une surcharge.' }
    ],
    source: 'RFC 9457 (Problem Details).',
    sources: [
      {
        label: 'RFC 9457 · Problem Details for HTTP APIs',
        niveau: '[N4]',
        url: 'https://www.rfc-editor.org/rfc/rfc9457',
        ceQuelleDit: 'Normalise les réponses d’erreur HTTP lisibles par humain et machine sans exposer les détails internes du serveur.',
        application: 'Joindre une clé unique à chaque création, pour qu’une relance ne la fasse pas deux fois.'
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
    pour: ['proteger'],
    nature: 'principe',
    chapitre: 'VII. Sécurité, confidentialité et fiabilité du code',
    domaine: 'Code & Sécurité',
    titre: 'Une seule application, bien rangée',
    nomTechnique: 'Monolithe modulaire d’abord et dépendances sans cycle',
    resume: 'Des modules nets dans un même projet suffisent, tant que rien ne prouve qu’il faut le découper.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'La suite privilégie un monolithe modulaire à graphe acyclique (Interface → Application → Domaine ← Persistance), sans boucle d’importation ni couche abstraite gratuite pour un petit module. On ne sépare en microservices que sur preuve mesurée de besoin.' },
      { h: 'Ce que ça change concrètement', p: 'Démarrage et tests restent exécutables en 1 à 2 commandes documentées. Les règles métier vivent dans le domaine, indépendantes du HTML ou du framework choisi, ce qui facilite la reprise à froid comme le refactoring.' },
      { h: 'La limite à garder en tête', p: 'Ne pas confondre simplicité avec relâchement des frontières : un module ne lit pas directement les tables ou détails privés d’un autre module.' }
    ],
    source: 'Architecture logicielle, graphe acyclique et DevEx.',
    sources: [
      {
        label: 'clean-code-security · Ingénierie & architecture',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/04-ingenierie-architecture-donnees-et-resilience.md',
        ceQuelleDit: 'Formalise le monolithe modulaire par défaut, la direction unique des dépendances et l’interdiction de la sur-abstraction sur CRUD simple.',
        application: 'Interdire qu’un module lise directement les données d’un autre, et le vérifier par un test.'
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
    pour: ['proteger'],
    nature: 'principe',
    chapitre: 'VII. Sécurité, confidentialité et fiabilité du code',
    domaine: 'Code & Sécurité',
    titre: 'Deux personnes, un import : rien ne s’écrase',
    nomTechnique: 'Concurrence sûre et pipelines de données sans doublon',
    resume: 'Ignorer une réponse périmée, prévenir en cas de modification simultanée, relancer un import sans doublon.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Deux requêtes lancées vite peuvent revenir dans le désordre : la plus ancienne écrase alors le résultat le plus récent (race condition). Côté serveur, relancer un import ou modifier une même ressource à deux sans contrôle produit des doublons ou des écrasements silencieux.' },
      { h: 'Ce que ça change concrètement', p: 'Côté client, coupler AbortController et compteur de génération sur recherche/filtre, et libérer timers/connexions dans finally. Côté serveur, exiger If-Match / ETag (réponse HTTP 409 Conflict) sur édition partagée, et structurer tout pipeline d’import en 4 temps : staging validé → empreinte SHA-256/clé métier → upsert transactionnel → file d’anomalies (dead-letter).' },
      { h: 'La limite à garder en tête', p: 'En file d’attente distribuée (loi de Little L = λ × W), borner la file et renvoyer 429 Retry-After avant saturation plutôt que de tout rejouer en rafale.' }
    ],
    source: 'Synthèse de la suite.',
    sources: [
      {
        label: 'Concurrence, pipelines et contrats API',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/04-ingenierie-architecture-donnees-et-resilience.md',
        ceQuelleDit: 'Formalise AbortController + génération côté client, ETag/409 contre les écrasements et l’import idempotent en 4 étapes sans doublon.',
        application: 'Garder un numéro de version par donnée et refuser une écriture faite sur une version périmée.'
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
    pour: ['chiffres', 'proteger'],
    nature: 'principe',
    chapitre: 'VII. Sécurité, confidentialité et fiabilité du code',
    domaine: 'Code & Sécurité',
    titre: 'Prévisions, mémoire et coûts sous contrôle',
    nomTechnique: 'Prévisions honnêtes, profilage RAM (3 clichés), FinOps et builds reproductibles',
    resume: 'Comparer une prévision à une méthode simple, repérer une fuite de mémoire, plafonner les dépenses.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Un modèle prédictif sans baseline naïve ni coupure chronologique stricte (temporal leakage) trompe par optimisme artificiel. De même, une application web qui fuit de la mémoire ou appelle des API payantes sans plafond finit en panne silencieuse ou en dérapage financier.' },
      { h: 'Ce que ça change concrètement', p: 'Séparer réalisé et projeté avec bande d’incertitude croissante ; traquer les fuites mémoire via 3 clichés de tas (initial → 5–10 cycles + GC) ; poser un budget et un plafond dur API/LLM (FinOps) ; verrouiller les builds (npm ci / --frozen-lockfile) et valider la configuration dès le démarrage avant d’ouvrir le port (fail-fast, zéro secret de secours en dur).' },
      { h: 'La limite à garder en tête', p: 'Mesurer CPU, mémoire et E-S au 95e percentile (p95) avant toute micro-optimisation prématurée.' }
    ],
    source: 'Synthèse de la suite.',
    sources: [
      {
        label: 'Séries temporelles, RAM, FinOps & Builds reproductibles',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/04-ingenierie-architecture-donnees-et-resilience.md',
        ceQuelleDit: 'Exige baseline naïve sans fuite temporelle, 3-snapshot heap profiling contre les fuites DOM/observers, plafonds FinOps et artefacts verrouillés.',
        application: 'Fixer les versions des dépendances et refuser de démarrer si un réglage manque.'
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
    pour: ['publier'],
    nature: 'principe',
    chapitre: 'VIII. SEO vérifiable, reprise d’existant et qualité',
    domaine: 'Mise en ligne',
    titre: 'Être trouvé par Google et les IA, sans fausse promesse',
    nomTechnique: 'Séparer l’ingénierie SEO vérifiable des promesses GEO spéculatives',
    resume: 'Des pages lisibles dès le chargement, des adresses exactes, et aucune garantie de classement.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'Le skill seo-geo trace une frontière nette entre le socle technique vérifiable (HTML initial lisible, balises title/meta/canonical uniques, Schema.org fidèle à 100 % au visible, gouvernance robots.txt RFC 9309) et les pistes émergentes non garanties comme llms.txt (statut [N6]).' },
      { h: 'Ce que ça change concrètement', p: 'On distingue explicitement l’exploration pour recherche (OAI-SearchBot), l’entraînement (GPTBot, Google-Extended) et les documents privés (qui exigent une vraie authentification serveur, jamais un simple Disallow). Les pages éditoriales donnent une réponse directe et sourcée sans remplissage.' },
      { h: 'La limite à garder en tête', p: 'Tant qu’un site n’est pas déployé sur son domaine final, les contrôles Search Console ou d’indexation en ligne doivent être déclarés « Non fait ».' }
    ],
    source: 'RFC 9309 (Robots Exclusion Protocol) · OpenAI & Google Crawler Docs.',
    sources: [
      {
        label: 'RFC 9309 · Robots Exclusion Protocol',
        niveau: '[N3]',
        url: 'https://www.rfc-editor.org/rfc/rfc9309.html',
        ceQuelleDit: 'Spécifie comment robots.txt guide l’exploration des robots automatisés tout en rappelant qu’il ne constitue pas un mécanisme de contrôle d’accès.',
        application: 'Vérifier que le texte utile est déjà dans la page reçue, avant tout script.'
      },
      {
        label: 'OpenAI Crawlers Documentation',
        niveau: '[N4]',
        url: 'https://developers.openai.com/api/docs/bots',
        ceQuelleDit: 'Distingue OAI-SearchBot (indexation recherche), GPTBot (entraînement) et ChatGPT-User (consultation à la demande).',
        application: 'Autoriser les robots de recherche et décider à part pour ceux qui entraînent des modèles.'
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
    pour: ['publier'],
    nature: 'principe',
    chapitre: 'VIII. SEO vérifiable, reprise d’existant et qualité',
    domaine: 'Mise en ligne',
    titre: 'Refaire un produit sans le casser',
    nomTechnique: 'Reprise d’existant et refonte par lots réversibles sans régression',
    resume: 'Noter ce qui marche, garder la marque, avancer par petites étapes qu’on peut annuler.',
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
        application: 'Noter l’existant, changer une partie à la fois, garder un retour possible.'
      }
    ],
    skill: { label: 'start-here · Protocole reprise/refonte', url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/start-here/references/reprise-audit-refonte.md' },
    controle: {
      regle: 'Lister explicitement ce qui reste conservé avant d’éditer ; procéder par lots réversibles vérifiés avant/après.',
      verif: 'Exécuter les tests de parcours réels du projet avant et après chaque lot.',
      eviter: 'Lancer une table rase totale sans inventaire ou écraser les textes d’identité et choix validés du propriétaire.'
    }
  },
  {
    id: 'evaluation-sans-note-factice',
    pour: ['chiffres', 'publier'],
    nature: 'principe',
    chapitre: 'VIII. SEO vérifiable, reprise d’existant et qualité',
    domaine: 'IA & Confiance',
    titre: 'Évaluer une interface sans note inventée',
    nomTechnique: 'Évaluer une interface sans fausse note chiffrée globale',
    resume: 'Un « 91/100 » cache les vrais défauts. Séparer ce qui bloque, ce qui dépend du contexte et les goûts.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'La revue d’excellence rejette tout score synthétique artificiel. Un écran se juge sur trois plans distincts : (1) les seuils bloquants non négociables (sécurité, clavier, contraste, perte de données), (2) la justesse d’usage et d’originalité au contexte, (3) les préférences esthétiques arbitrées par le propriétaire.' },
      { h: 'Ce que ça change concrètement', p: 'Trois tests visuels éliminatoires guident la finition sur de vraies captures (1440×900 et 375×812 px) : test du flou (éviter le squelette IA uniforme), test du vrai objet (matière et profondeur justes) et test des états limites (texte 3× plus long, vide, erreur, zoom 200 %).' },
      { h: 'La limite à garder en tête', p: 'Les heuristiques d’originalité guident l’atelier mais ne remplacent pas 5 vrais utilisateurs observés sur une tâche réelle.' }
    ],
    source: 'Synthèse de la suite.',
    sources: [
      {
        label: 'design-excellence-review · Revue positive en lecture seule',
        niveau: '[N5]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/skills/design-excellence-review/SKILL.md',
        ceQuelleDit: 'Structure l’inspection sur captures réelles en 8 principes maison subordonnés au niveau N1, sans notation artificielle sur 100.',
        application: 'Dire pour chaque remarque si elle vient d’une norme, d’une étude ou d’un avis.'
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
    pour: ['saisir'],
    num: 'C6',
    nature: 'conseil',
    chapitre: 'VIII. SEO vérifiable, reprise d’existant et qualité',
    domaine: 'Interface',
    titre: 'Combiner plusieurs filtres sans se tromper',
    nomTechnique: 'Concevoir des filtres multicritères sans ambiguïté logique',
    resume: 'Une phrase résume les critères choisis, et rien ne change avant d’avoir validé.',
    niveau: '[N4]',
    article: [
      { h: 'Le conseil', p: 'Empiler des menus déroulants avec ET/OU implicites laisse l’utilisateur incertain de ce qui est filtré. Regrouper par blocs lisibles (« Toutes ces conditions » / « Au moins une »), traduire le filtre actif en phrase en français courant et annuler la requête précédente (AbortController) quand un critère change évite les résultats périmés.' },
      { h: 'Quand l’utiliser', p: 'Tableaux métier denses, catalogues techniques, recherches d’audit ou consoles d’exploitation dès 3 critères combinables.' },
      { h: 'La limite à garder en tête', p: 'Pour moins de 3 filtres simples sur une liste courte, garder des filtres instantanés à plat sans constructeur complexe.' }
    ],
    source: 'Synthèse de la suite.',
    sources: [
      {
        label: 'Constructeur de requêtes AdvancedFilterBuilder',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/05-methode-excellence-marque-et-collaboration-ia.md',
        ceQuelleDit: 'Impose une logique de groupes sans ambiguïté, la réinitialisation des valeurs incompatibles si l’on change de champ et l’usage d’AbortController.',
        application: 'Reprendre ce modèle dès que deux critères se combinent dans une liste ou un tableau.'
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
    pour: ['ia'],
    nature: 'principe',
    chapitre: 'IX. Interfaces IA, marque & gouvernance',
    domaine: 'IA & Confiance',
    titre: 'Une IA qu’on peut suivre et arrêter',
    nomTechnique: 'Interfaces pour assistants IA et observabilité réelle des agents',
    resume: 'Voir le changement avant de l’accepter, pouvoir arrêter et annuler, lire ce qu’elle a vraiment fait.',
    niveau: '[N3]',
    article: [
      { h: 'Le principe', p: 'Les interfaces pour assistants IA (Amershi et al. CHI 2019, Google PAIR, patrons affectUI) exigent de rendre l’action de l’agent transparente, interruptible et réversible : on ne laisse jamais un agent écraser silencieusement le travail d’une personne sans comparaison lisible.' },
      { h: 'Ce que ça change concrètement', p: 'Quatre règles directrices : 1) Aperçu / diff avant d’appliquer ; 2) Bouton « Arrêter » focalisable au clavier pendant le streaming + « Annuler » en 1 clic ; 3) Sources cliquables et provenance vraie sans animation de faux neurones (« Analyse quantique… ») ; 4) Ligne d’appel d’outil dépliable (nom, statut, durée, entrée/sortie, Réessayer) avec cascade temps/coût.' },
      { h: 'La limite à garder en tête', p: 'Regrouper les demandes d’approbation humaine dans une boîte claire au lieu de harceler l’utilisateur avec 10 popups successives.' }
    ],
    source: 'Amershi et al. (CHI 2019) · Google PAIR.',
    sources: [
      {
        label: 'Interfaces pour assistants IA & observabilité d’agents',
        niveau: '[N3]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/02-navigation-ecriture-i18n-et-ui-ia.md',
        ceQuelleDit: 'Formalise aperçu/diff, arrêt clavier, annulation en un clic et journal dépliable d’appels d’outils avec provenance réelle.',
        application: 'Montrer les étapes réelles, les outils appelés et ce qui attend un accord.'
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
    pour: ['dessiner', 'publier'],
    nature: 'principe',
    chapitre: 'IX. Interfaces IA, marque & gouvernance',
    domaine: 'Mise en ligne',
    titre: 'Une marque reconnaissable, de vrais avis',
    nomTechnique: 'Actifs distinctifs de marque (DBA) et preuves humaines vs personas IA',
    resume: 'Deux ou trois signes gardés partout. Et cinq vraies personnes plutôt que des profils simulés.',
    niveau: '[N2]',
    article: [
      { h: 'Le principe', p: 'Les recherches sur les actifs distinctifs de marque (Ward, Yang, Romaniuk & Beal, 2020) montrent que l’originalité ressentie en atelier ne garantit pas la reconnaissance réelle. Parallèlement, simuler des retours utilisateurs avec un LLM reste une simple hypothèse interne [N6], jamais une validation d’usage.' },
      { h: 'Ce que ça change concrètement', p: 'Ancrer 2 à 3 repères durables (marque SVG lisible dès 16×16 px en currentColor, paire typographique et grammaire de formes, voix cohérente) déclinés sur au moins 3 supports (application, e-mail/PDF, documentation), et réserver les tests de validation à de vrais participants (5 personnes sur une tâche réelle) ou ateliers de tri de cartes.' },
      { h: 'La limite à garder en tête', p: 'Le test interne consistant à masquer le logo pour vérifier si l’interface reste reconnaissable (ORI-01) aide à sortir du modèle générique IA, mais demeure une heuristique d’atelier.' }
    ],
    source: 'Ward, Yang, Romaniuk & Beal (2020).',
    sources: [
      {
        label: 'Ward, Yang, Romaniuk & Beal (2020) · Distinctive Brand Assets (DOI)',
        niveau: '[N2]',
        url: 'https://doi.org/10.1057/S41262-020-00187-6',
        ceQuelleDit: 'Démontre empiriquement la distinction entre originalité perçue en conception et reconnaissance effective mesurée en population réelle.',
        application: 'Garder deux ou trois signes de marque partout, et observer de vraies personnes avant de conclure.'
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
    pour: ['ia'],
    nature: 'principe',
    chapitre: 'IX. Interfaces IA, marque & gouvernance',
    domaine: 'IA & Confiance',
    titre: 'Ce que l’IA peut faire seule, et ce qu’elle demande',
    nomTechnique: 'Gouvernance humain-IA : 3 paliers d’autonomie et séparation des preuves',
    resume: 'Lire librement, modifier ce qui s’annule, demander avant d’envoyer, de fusionner ou de supprimer.',
    niveau: '[N4]',
    article: [
      { h: 'Le principe', p: 'Donner carte blanche à un assistant sur la branche principale ou sur des données sensibles crée des régressions silencieuses. La suite structure la coopération en 3 paliers d’autonomie explicites et impose la règle d’honnêteté sur les preuves : toujours séparer Exécuté, Lu dans le code, Simulé et Non fait.' },
      { h: 'Ce que ça change concrètement', p: 'Tout retour terrain n’est clos que s’il laisse une règle datée + contre-exemple et un contrôle automatisé ; chaque règle ajoutée porte un identifiant unique contrôlé automatiquement ; l’agent effectue au moins un pré-mortem d’échec concret avant de livrer sans inventer de note sur 100.' },
      { h: 'La limite à garder en tête', p: 'La préservation des modifications humaines parallèles (Preserve user changes) prévaut toujours : ne jamais réinitialiser le dépôt entier pour nettoyer une seule erreur.' }
    ],
    tableau: {
      caption: 'Les 3 paliers d’autonomie humain-IA',
      headers: ['Palier', 'Actions autorisées', 'Garde-fou obligatoire'],
      rows: [
        ['1. Lecture & diagnostic', 'Explorer, lire, auditer, mesurer sans écriture', 'Distinguer Exécuté / Lu / Non fait'],
        ['2. Édition locale réversible', 'Modifier sur branche dédiée, tester localement', 'Préserver les changements hors-session'],
        ['3. Effets durables externes', 'Push distant, fusion main, suppression, dépense', 'Accord humain explicite obligatoire avant acte']
      ]
    },
    source: 'Synthèse de la suite.',
    sources: [
      {
        label: 'Gouvernance, collaboration humain-IA & capitalisation',
        niveau: '[N4]',
        url: 'https://github.com/Karmadibsa/agent-skills-suite/blob/main/docs/connaissances/05-methode-excellence-marque-et-collaboration-ia.md',
        ceQuelleDit: 'Définit les 3 paliers d’autonomie, l’accord explicite avant push/fusion et l’exigence d’une boucle fermée règle + test sur chaque retour.',
        application: 'Écrire à l’avance ce que l’IA fait seule et ce qui demande votre accord.'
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
