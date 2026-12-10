# 10 — Répertoire des styles et directions artistiques nommés

Objectif : permettre à l'utilisateur et à l'assistant de nommer une esthétique avec exactitude [N5], au même titre qu'un composant, en expliquant **pourquoi elle fonctionne**, **ce qui la rend spéciale**, son vocabulaire international, sa mécanique CSS/motion, son domaine d'emploi et ses limites anti-slop.

Chaque direction reste soumise aux invariants [N1] (contrastes WCAG 2.2 AA, lisibilité, `prefers-reduced-motion`). Choisir **un style directeur** par produit et ne jamais empiler plusieurs effets signature ensemble.

---

## DA-01 · Style Suisse & Aplats géométriques
- **Termes IA :** `Swiss International Style`, `Flat Color-Blocking`, `Bauhaus Grid`
- **Pourquoi ça fonctionne :** supprimer toutes les décorations d'ombre et de relief force l'œil à lire exclusivement les proportions, les alignements et l'échelle typographique ; l'erreur de placement devient impossible à cacher et l'information se scanne en ligne droite.
- **Ce qui le rend spécial :** une grille apparente à angles vifs (`0–4 px`) structurée par filets noirs francs et de grands aplats mats ponctués par une unique couleur primaire signal.
- **Mécanique CSS :** `display: grid`, filets de `1–2 px`, `border-radius: 0` ou `2 px`, zéro `box-shadow`, zéro dégradé.
- **Idéal pour :** culture, architecture, exposition de données structurées, outils analytiques sobres.
- **À éviter :** cartes imbriquées à bords ronds, ombres portées molles, textes centrés en cascade.
- **Brief prêt à copier :** *« Direction Style Suisse (Swiss International / Flat Color-Blocking) : aplats mats sans ombre ni dégradé, grille stricte à filets 1–2 px, grands titres alignés à gauche, 1 seule couleur signal. »*

## DA-02 · Néo-Brutalisme maîtrisé
- **Termes IA :** `Neo-Brutalism`, `Hard-Edge Graphic`, `Offset Solid Shadow`
- **Pourquoi ça fonctionne :** la bordure franche (`2 px`) et l'ombre pleine sans flou (`0 px blur`) créent un modèle physique d'objet imprimé/découpé immédiat : on distingue en 50 ms ce qui est cliquable de ce qui ne l'est pas grâce au relief dur et au décalage mécanique au clic.
- **Ce qui le rend spécial :** des ombres dures noires nettes qui s'écrasent (`translate(2px, 2px)`) au clic, associées à 1 ou 2 couleurs saturées assumées sur fond crème/papier.
- **Mécanique CSS :** `inset 0 0 0 2px` + `box-shadow: 4px 4px 0 0` (zéro blur) ; décalage au `:active`.
- **Idéal pour :** outil créatif décalé, studio indépendant, produit éditorial ou événementiel énergique.
- **À éviter :** néo-brutalisme sur banque/santé critique, plus de 3 couleurs vives simultanées (effet « flyer » illisible).
- **Brief prêt à copier :** *« Direction Néo-Brutaliste maîtrisée (Neo-Brutalism) : bordures noires franches, ombres dures sans flou (4px 4px 0), couleurs vives limitées à 2 accents, enfoncement mécanique net au clic. »*

## DA-03 · Éditorial / Presse & Galerie
- **Termes IA :** `Editorial Print Magazine`, `Gallery Exhibition`, `Serif Display + Hairlines`
- **Pourquoi ça fonctionne :** la largeur de colonne contrôlée (`55–75 ch`), les blancs généreux et la dichotomie entre un `serif` expressif (voix) et un `sans-serif` neutre (service) créent une lecture posée sans fatigue ni boîtes fermées autour de chaque paragraphe.
- **Ce qui le rend spécial :** le calme typographique d'un catalogue d'exposition — des filets fins remplacent les cadres, et la chasse fixe (`tabular-nums`) joue le rôle d'étiquettes muséales.
- **Mécanique CSS :** paire serif contrasté + sans-serif lisible + monospace pour cotes et tableaux, séparation par filets `1 px`.
- **Idéal pour :** portfolio, média long, documentation vivante, vitrine de marque d'auteur.
- **À éviter :** badges pilules multicolores ou grille de 3 cartes identiques (`S18`).
- **Brief prêt à copier :** *« Direction Éditoriale & Galerie (Editorial Print Magazine) : grands titres serif expressifs, filets fins 1 px à la place des cartes, largeur de lecture 62ch, numérotation en monospace tabulaire. »*

## DA-04 · Liquid Design — Metaballs / Gooey Effect
- **Termes IA :** `Liquid Design`, `Metaballs UI`, `SVG Gooey Effect`, `Surface-Tension Morph`
- **Pourquoi ça fonctionne :** le mouvement imite la **tension de surface physique** de gouttes d'eau qui s'attirent, tendent un pont liquide puis fusionnent ou se détachent net — le cerveau lit l'origine et la continuité d'une action sans avoir besoin de flèche ni d'étiquette explicative.
- **Ce qui le rend spécial :** deux formes simples floutées puis recoupées au seuil alpha (`feColorMatrix`) pour créer une soudure liquide élastique en temps réel entre éléments frères.
- **Mécanique CSS / SVG :** flou gaussien (`<feGaussianBlur>`) suivi d'un seuillage alpha net (`<feColorMatrix values="... 19 -8">`) sur un **calque de gouttes décoratif séparé**, pendant que les icônes et libellés restent 100 % nets au-dessus (et désactivé sous `prefers-reduced-motion`).
- **Règle d'or — parcimonie absolue :** **réserver à 1 ou 2 endroits clés au plus** (ex. le menu d'action ou le grand mot d'ouverture), **rien d'autre**. Ne jamais l'appliquer à des formulaires, tableaux ou blocs de texte.
- **Composant de référence :** `gooey-menu` (`website/composants/gooey-menu/`).
- **Brief prêt à copier :** *« Accent Liquid Design (Metaballs / Gooey Effect) réservé uniquement au menu principal ou au mot-titre : calque de gouttes sous filtre SVG (feGaussianBlur + feColorMatrix alpha net) qui s'étirent et fusionnent par tension de surface, icônes nettes au-dessus, coupé en mouvement réduit. »*

## DA-05 · Liquid Glass — Verre optique maîtrisé
- **Termes IA :** `Optical Liquid Glass`, `Refractive Specular Glass`, `Layered Frosted HUD`
- **Pourquoi ça fonctionne :** la séparation figure-fond se fait par **profondeur optique** plutôt que par une bordure opaque : l'arête lumineuse supérieure (`inset 0 1px 0`) et le flou saturé laissent deviner la scène en dessous tout en ancrant une surface nette pour lire les commandes flottantes.
- **Ce qui le rend spécial :** une fine réfraction spéculaire sur fond riche et vivant — à l'opposé du Liquid Design (gouttes qui fusionnent) et du faux glassmorphism slop sans contraste (`S6`).
- **Mécanique CSS :** `backdrop-filter: blur(20px) saturate(1.45)` + arête lumineuse inset supérieure `1 px` + vérification stricte de contraste WCAG >= 4,5:1 même quand le fond derrière défile.
- **Idéal pour :** barre de lecture média, contrôle flottant sur carte/scène riche, HUD d'outil créatif.
- **À éviter :** empiler du verre sur du verre (`S6`), appliquer le flou sur fond plat uni sans rien à réfracter.
- **Brief prêt à copier :** *« Direction Liquid Glass optique : panneaux flottants translucides sur fond coloré riche (backdrop-filter blur + saturate + arête lumineuse supérieure 1px inset), jamais deux couches de verre empilées, contraste texte >= 4,5:1 garanti. »*

## DA-06 · Industriel / Instrument & Braun
- **Termes IA :** `Industrial Hardware`, `Braun / Dieter Rams Aesthetic`, `Tactile Instrument Panel`
- **Pourquoi ça fonctionne :** l'interface emprunte la grammaire des appareils physiques calibrés (repères gravés, unités écrites à côté de chaque chiffre, états binaires francs) ; l'utilisateur transfère instinctivement ses réflexes d'usage sans mode d'emploi.
- **Ce qui le rend spécial :** des surfaces mates aluminium/graphite sans fioriture, une typographie droite en `tabular-nums`, et une **unique couleur d'action ou d'état** (orange instrument / rouge signal).
- **Mécanique CSS :** `font-variant-numeric: tabular-nums`, rayons modérés (`4–8 px`), filets gravés et états tactiles francs.
- **Idéal pour :** audio, studio photo/vidéo, monitoring matériel/IoT, tableau de contrôle technique.
- **Brief prêt à copier :** *« Direction Industriel / Instrument (Dieter Rams / Braun) : surfaces mates aluminium à contraste net, repères chiffrés en tabular-nums avec unités écrites, commandes tactiles calibrées, 1 seul accent fonctionnel. »*

## DA-07 · Clinique / Utilitaire dense
- **Termes IA :** `Precision Utility`, `High-Density SaaS`, `Linear / Vercel Minimal`
- **Pourquoi ça fonctionne :** en abaissant la température chromatique et le poids des ornements vers zéro, toute l'attention cognitive reste libre pour les données, les filtres et le débit de travail sur de longues sessions.
- **Ce qui le rend spécial :** une hiérarchie chirurgicale obtenue par filets `1 px`, espacement millimétré, raccourcis clavier visibles (`kbd`) et gestes quasi instantanés (`<= 160 ms`).
- **Mécanique CSS :** fond quasi blanc ou neutre froid, filets `1 px`, colonnes strictes, `tabular-nums`, transitions ultra-courtes.
- **Idéal pour :** CRM, facturation, back-office, outil quotidien à forte densité d'information.
- **Brief prêt à copier :** *« Direction Utilitaire Clinique (High-Density SaaS) : neutres propres séparés par filets 1 px, typographie sans-serif lisible en tabular-nums, transitions sèches <= 160 ms, zéro ombre décorative. »*

## DA-08 · Organique / Artisanal & Papier
- **Termes IA :** `Warm Organic Tactile`, `Craft Paper Editorial`, `Concentric Botanical`
- **Pourquoi ça fonctionne :** la chaleur des neutres naturels (lin, argile, encre végétale) et les rayons **strictement concentriques** (`R_ext = R_int + padding`) suppriment la tension géométrique froide et donnent une prise en main accueillante et reposante.
- **Ce qui le rend spécial :** l'alliance entre des teintes terreuses apaisées et une géométrie courbe mathématiquement douce sans tomber dans le cliché vert fluo.
- **Mécanique CSS :** rayons concentriques généreux (`14–24 px`), grain SVG discret (`opacity <= 0.04`), décélération souple.
- **Idéal pour :** artisanat, alimentation locale, culture, santé/bien-être apaisé (hors néons verts).
- **Brief prêt à copier :** *« Direction Organique & Papier (Warm Tactile Craft) : palette chaude naturelle lin/encre forêt, coins arrondis concentriques généreux, rythme fluide sans néons clichés. »*

## DA-09 · Terminal / Monospace Technique
- **Termes IA :** `Technical Monospace`, `CLI Precision`, `Observability Console`
- **Pourquoi ça fonctionne :** aligner identifiants, codes, horodatages et métriques sur une grille à largeur fixe permet de repérer instantanément toute anomalie d'une ligne à l'autre, même en lecture périphérique.
- **Ce qui le rend spécial :** les crochets structurels (`[01]`), la précision tabulaire totale et des statuts contrastés haute lisibilité sans aucune fausse fenêtre décorative (`S31`).
- **Mécanique CSS :** `JetBrains Mono` / chasse fixe partout ou sur tous les repères, angles nets `2 px`, contrastes >= 7:1 sur charbon mat.
- **Idéal pour :** console DevOps, journal d'audit, documentation d'API, suivi d'incidents.
- **Brief prêt à copier :** *« Direction Technique Monospace (CLI Precision) : chasse fixe structurée par crochets [01] et horodatages réels, angles nets 2 px, contraste élevé sans fausse fenêtre terminal décorative. »*

## DA-10 · Cinétique / Typo-First
- **Termes IA :** `Kinetic Typography`, `Motion-Led Display`, `Fluid Screen Transitions`
- **Pourquoi ça fonctionne :** en confiant 90 % de l'expression à l'échelle typographique et à la chorégraphie des entrées/sorties, la page reste extrêmement dépouillée visuellement tout en paraissant vivante et mémorable dès la première seconde.
- **Ce qui le rend spécial :** une hiérarchie typographique monumentale animée uniquement au GPU (`transform`, `clip-path`, `opacity`), sans saut de largeur lors des changements de mots ni perte de lisibilité immobile.
- **Mécanique CSS / JS :** bascules de mots sans saut (`sizer` + masque), transitions fluides entre écrans (`fluid screen transitions`), révélation circulaire ancrée au geste, coupe totale en `prefers-reduced-motion`.
- **Idéal pour :** lancement produit, page d'accueil startup, portfolio interactif, soutenance HTML.
- **Brief prêt à copier :** *« Direction Cinétique Typo-First (Motion-Led) : typographie d'affichage monumentale stable en largeur, fluid screen transitions (soft fade + slight slide, cubic-bezier(0.22, 1, 0.36, 1)) et coupe totale sous prefers-reduced-motion. »*
