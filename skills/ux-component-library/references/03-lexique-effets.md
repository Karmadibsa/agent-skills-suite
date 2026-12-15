# 03 — Lexique des effets

Pour répondre à « comment ça s'appelle ? ». Le terme en gras est le nom de référence à mettre en premier dans `terms` ; les autres servent à la recherche.

## Matière, attente et récit

Voir les [trois démonstrations en contexte](07-demonstration-en-contexte.md) pour comparer les rendus et les replis.

| Ce qu’on voit | Nom de référence | Autres noms | À ne pas confondre avec |
| --- | --- | --- | --- |
| Une lentille courbe les lignes du fond au bord du verre | **liquid glass** | verre liquide, réfraction, lentille optique | verre dépoli, qui diffuse le fond |
| Un reflet traverse en même temps les montants et les libellés | **shared shimmer** | reflet commun, squelette synchronisé | un dégradé par barre |
| Un reflet oblique glisse brièvement sur un bouton d'appel | **button sheen** | reflet sur bouton, sweep shine | filtre gooey ou reflet devant le texte |
| Un schéma évolue à mesure qu’on lit les étapes | **scrollytelling** | récit au défilement, section commentée | défilement forcé |

## Pointeur

| Ce qu'on voit | Nom de référence | Autres noms | À ne pas confondre avec |
| --- | --- | --- | --- |
| Des icônes qui grossissent selon leur distance au pointeur, en vague | **dock magnification** | macOS Dock, floating dock, fisheye menu, proximity-based scaling | menu burger (bouton à trois traits) |
| Un bouton attiré par le curseur | **magnetic button** | magnetic hover | bouton qui grossit au survol (simple hover scale) |
| Une carte qui pivote vers le curseur | **3D tilt card** | parallax tilt, perspective hover | card flip (la carte se retourne) |
| Une lumière qui suit le curseur sur des cartes | **spotlight card** | cursor glow, mouse-tracking gradient | glow permanent en fond (refusé par défaut) |
| Un élément qui suit le curseur avec retard | **cursor follower** | trailing cursor | curseur personnalisé (refusé par défaut) |

## Défilement

| Ce qu'on voit | Nom de référence | Autres noms | À ne pas confondre avec |
| --- | --- | --- | --- |
| Des plans qui avancent à des vitesses différentes | **parallax scrolling** | multi-layer parallax, depth parallax | scroll-jacking (le défilement est détourné) |
| Des blocs qui apparaissent en entrant à l'écran | **scroll reveal** | fade-in on scroll, animate on scroll | lazy loading (chargement différé, pas un effet) |
| Une animation pilotée par la position de défilement | **scroll-driven animation** | scroll-linked animation, `animation-timeline` | animation déclenchée une fois à l'apparition |
| Une section qui reste en place pendant que son contenu change | **pinned section** | sticky section, scrollytelling | sticky header (seulement l'en-tête) |
| Du texte qui s'éclaire mot à mot en défilant | **scroll text reveal** | text highlight on scroll | typewriter (dépend du temps, pas du défilement) |
| Une barre fine qui indique l'avancement | **reading progress bar** | scroll progress indicator | barre de chargement |

## Texte et chiffres

| Ce qu'on voit | Nom de référence | Autres noms | À ne pas confondre avec |
| --- | --- | --- | --- |
| Des lettres aléatoires qui se figent sur un mot | **text scramble** | decode effect, glitch text | typewriter |
| Des lettres qui apparaissent une à une | **typewriter effect** | typing animation | text scramble |
| Des chiffres qui roulent jusqu'à leur valeur | **number ticker** | count-up, rolling digits, odometer | compteur en temps réel |
| Un mot qui change en boucle dans une phrase | **rotating words** | text rotate, word carousel | marquee |

## Transitions

| Ce qu'on voit | Nom de référence | Autres noms | À ne pas confondre avec |
| --- | --- | --- | --- |
| Un élément qui se transforme en sa version détaillée | **shared element transition** | View Transitions API, morph, magic move | simple fondu entre pages |
| Le soulignement d'onglet qui glisse | **sliding tab indicator** | magic line, animated underline | onglets sans animation |
| Une hauteur qui s'ouvre en douceur | **animated accordion** | expand/collapse, `interpolate-size` | modale |
| Un contenu qui se met en place en cascade | **staggered animation** | stagger, sequential reveal | scroll reveal (lié au défilement) |

## Pensés pour le doigt

| Ce qu'on voit | Nom de référence | Autres noms | À ne pas confondre avec |
| --- | --- | --- | --- |
| Un panneau qui monte du bas et s'arrête à plusieurs hauteurs | **bottom sheet** | drawer, snap points | modale centrée |
| Une pile de cartes qu'on jette d'un geste | **swipe deck** | swipeable cards | carrousel |
| Un rebond quand on tire en haut d'une liste | **pull to refresh** | elastic overscroll | défilement infini |
| Une ligne qui révèle des actions quand on la glisse | **swipe actions** | swipe to delete, swipe row | menu contextuel |

## Ambiance

| Ce qu'on voit | Nom de référence | Autres noms | À ne pas confondre avec |
| --- | --- | --- | --- |
| Une bande qui défile en boucle | **infinite marquee** | ticker, logo cloud | carrousel (défilement par étapes) |
| Une grille de blocs de tailles différentes | **bento grid** | bento layout | grille de cartes identiques (refusée par défaut) |
| Des formes de couleur qui se fondent en fond | **mesh gradient** | aurora background | refusé par défaut, sauf identité qui le justifie |

## Objets manipulables et métaphores réelles

| Ce qu’on voit | Nom de référence | Autres noms | À ne pas confondre avec |
| --- | --- | --- | --- |
| Un autocollant se décolle du coin au toucher en montrant son dos papier | **peelable sticker** | sticker peel, fold-back sticker | carte retournée à plat |
| Un avatar ou personnage suit l'action sans boucle infinie | **reactive mascot** | interactive avatar, spring character | mascotte qui s'agite en boucle |
| Une invite de commande interactive dans une modale respectant les codes shell | **accessible mock terminal** | interactive web terminal | bloc de code statique aux couleurs du site |

Règle anti-répétition : dès que plus de 5 éléments reçoivent le même effet d'entrée ou de pli, prévoir au moins 3 variantes qui tournent et borner la déformation sous `20 %`.

Si l'effet n'est dans aucun tableau : décrire ce qu'on voit avec les questions de la fiche `01`, chercher le nom avec ces mots-clés, et ajouter la ligne ici une fois le nom vérifié.
