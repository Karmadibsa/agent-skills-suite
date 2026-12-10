# 10 — Répertoire des styles et directions artistiques nommés

Objectif : permettre à l'utilisateur et à l'assistant de nommer une esthétique avec exactitude [N5], au même titre qu'un composant, en connaissant son vocabulaire international, sa mécanique technique, son domaine d'emploi et ses limites anti-slop.

Chaque direction reste soumise aux invariants [N1] (contrastes WCAG 2.2 AA, lisibilité, `prefers-reduced-motion`). Choisir **un style directeur** par produit et ne jamais empiler plusieurs effets signature ensemble.

---

## DA-01 · Style Suisse & Aplats géométriques
- **Termes IA :** `Swiss International Style`, `Flat Color-Blocking`, `Bauhaus Grid`
- **Signature visuelle :** grille apparente stricte, grands aplats francs sans ombre ni dégradé, alignement typographique au cordeau, contraste binaire fort + 1 couleur primaire.
- **Mécanique CSS :** `display: grid`, filets de `1 px`, `border-radius: 0` ou minimal (`<= 4 px`), zéro `box-shadow`.
- **Idéal pour :** culture, architecture, exposition de données structurées, outils analytiques sobres.
- **À éviter :** cartes imbriquées à bords ronds, ombres portées molles, textes centrés en cascade.
- **Brief prêt à copier :** *« Direction Style Suisse (Swiss International / Flat Color-Blocking) : aplats mats sans ombre ni dégradé, grille stricte à filets 1 px, grands titres alignés à gauche, 1 seule couleur signal. »*

## DA-02 · Néo-Brutalisme maîtrisé
- **Termes IA :** `Neo-Brutalism`, `Hard-Edge Graphic`, `Raw Editorial`
- **Signature visuelle :** surfaces saturées ou papier brut, traits de contour francs `2–3 px`, ombres portées nettes sans flou (`offset-x offset-y 0`), typographie grasse.
- **Mécanique CSS :** `border: 2px solid`, décalage net au `:active` (`translate(2px, 2px)`), contraste fort.
- **Idéal pour :** outil créatif décalé, studio indépendant, produit éditorial ou événementiel énergique.
- **À éviter :** néo-brutalisme sur banque/santé critique, plus de 3 couleurs vives simultanées (effet « flyer » illisible).
- **Brief prêt à copier :** *« Direction Néo-Brutalisme maîtrisé (Neo-Brutalism) : bordures noires franches, ombres dures sans flou (0px blur), couleurs franches limitées à 2 accents, micro-décalage mécanique au clic. »*

## DA-03 · Éditorial / Presse & Galerie
- **Termes IA :** `Editorial Print Magazine`, `Gallery Exhibition`, `Serif Display + Hairlines`
- **Signature visuelle :** grande typographie `serif` d'exposition (`Fraunces`, `Newsreader`), colonnes aérées `55–75 ch`, filets fins, numéro d'ordre en chasse fixe, calme visuel.
- **Mécanique CSS :** paire serif expressif + sans-serif lisible + monospace pour cotes et tableaux, hiérarchie par taille et espace blanc sans boîtes autour de chaque bloc.
- **Idéal pour :** portfolio, média long, documentation vivante, vitrine de marque d'auteur.
- **À éviter :** badges pilules multicolores ou grille de 3 cartes identiques (`S18`).
- **Brief prêt à copier :** *« Direction Éditoriale & Galerie (Editorial Print) : grands titres serif expressifs, filets fins 1 px à la place des cartes, numérotation en monospace tabulaire, respiration généreuse. »*

## DA-04 · Liquid Design — Metaballs / Gooey Effect
- **Termes IA :** `Liquid Design`, `Metaballs UI`, `SVG Gooey Effect`, `Surface-Tension Morph`
- **Signature visuelle :** imite la tension de surface physique — deux formes simples proches s'attirent, forment un pont liquide puis fusionnent ou se détachent net.
- **Mécanique CSS / SVG :** flou gaussien (`<feGaussianBlur>`) suivi d'un seuillage alpha net (`<feColorMatrix values="... 22 -10">`) sur un **calque de formes décoratif séparé**, pendant que les icônes et textes restent nets sur un calque supérieur (et désactivé sous `prefers-reduced-motion`).
- **Règle d'or — parcimonie absolue :** **réserver à 1 ou 2 endroits clés au plus** (ex. le menu d'action ou le grand mot d'ouverture), **rien d'autre**. Ne jamais l'appliquer à des formulaires, tableaux ou blocs de texte.
- **Composant de référence :** `gooey-menu` (`website/composants/gooey-menu/`).
- **Brief prêt à copier :** *« Accent Liquid Design (Metaballs / Gooey Effect) réservé uniquement au menu d'actions principal : calque de gouttes sous filtre SVG (feGaussianBlur + feColorMatrix alpha net) qui s'étirent et fusionnent par tension de surface, icônes nettes au-dessus, coupé en mouvement réduit. »*

## DA-05 · Liquid Glass — Verre optique maîtrisé
- **Termes IA :** `Optical Liquid Glass`, `Refractive Specular Glass`, `Layered Frosted HUD`
- **Signature visuelle :** surfaces translucides à épaisseur optique perceptible (léger liseré spéculaire supérieur en `inset 0 1px 0`, réfraction sur fond réel contrasté) — bien distinct du Liquid Design (gouttes qui fusionnent) et du faux glassmorphism slop (`S6`).
- **Mécanique CSS :** `backdrop-filter: blur(18px) saturate(1.35)` + ombre/liseré inset + vérification stricte de contraste WCAG >= 4,5:1 même quand le fond derrière défile (`tokens` opaques de secours sur faible lisibilité).
- **Idéal pour :** barre de lecture média, contrôle flottant léger sur carte/carte photo, dock d'outils.
- **À éviter :** empiler du verre sur du verre (`S6`), appliquer le flou sur de grandes zones de texte ou en l'absence d'arrière-plan réel.
- **Brief prêt à copier :** *« Direction Liquid Glass optique : barre flottante translucide (backdrop-filter blur + saturate + arête lumineuse supérieure 1px inset), jamais deux couches de verre empilées, contraste texte >= 4,5:1 garanti. »*

## DA-06 · Industriel / Instrument & Braun
- **Termes IA :** `Industrial Hardware`, `Braun / Dieter Rams`, `Tactile Instrument Panel`
- **Signature visuelle :** précision mécanique, cadrans mats, repères gravés, diodes d'état sobres, typographie droite, un seul accent fonctionnel (orange/laiton/rouge sécurité).
- **Mécanique CSS :** `tabular-nums`, rayons modérés, états enfoncés/relevés tactiles, unités toujours visibles.
- **Idéal pour :** audio, studio photo/vidéo, monitoring matériel/IoT, tableau de contrôle technique.
- **Brief prêt à copier :** *« Direction Industriel / Instrument (Braun-inspired) : surfaces mates à contraste net, repères chiffrés en tabular-nums, commandes tactiles calibrées, 1 accent fonctionnel unique. »*

## DA-07 · Clinique / Utilitaire dense
- **Termes IA :** `Precision Utility`, `High-Density SaaS`, `Linear / Vercel Minimal`
- **Signature visuelle :** neutralité extrême, surfaces proches hiérarchisées par filets de `1 px`, typographie neutre à haute lisibilité, vitesse de scan maximal.
- **Mécanique CSS :** colonnes alignées, raccourcis clavier visibles (`kbd`), `tabular-nums`, animations `<= 160 ms` ultra nettes, zéro fioriture.
- **Idéal pour :** CRM, facturation, back-office, outil quotidien à forte densité d'information.
- **Brief prêt à copier :** *« Direction Utilitaire Clinique (High-Density SaaS) : neutres propres séparés par filets 1 px, typographie sans-serif lisible en tabular-nums, transitions rapides <= 160 ms, zéro ombre décorative. »*

## DA-08 · Organique / Artisanal & Papier
- **Termes IA :** `Warm Organic Tactile`, `Craft Paper Editorial`, `Rounded Botanical`
- **Signature visuelle :** tons chauds naturels (lin, argile, sauge, encre sépia), courbes généreuses concentriques, rythme posé, matière grain discret.
- **Mécanique CSS :** rayons concentriques (`R_ext = R_int + padding`), grain SVG très faible (`opacity <= 0.04`), décélération douce.
- **Idéal pour :** artisanat, alimentation locale, culture, santé/bien-être apaisé (hors néons verts).
- **Brief prêt à copier :** *« Direction Organique & Papier (Warm Craft) : palette chaude papier/encre naturelle, coins arrondis concentriques généreux, respiration ample, micro-grain discret. »*

## DA-09 · Terminal / Monospace Technique
- **Termes IA :** `Technical Monospace`, `CLI Precision`, `Observability Console`
- **Signature visuelle :** alignement sur grille monospace nette, crochets/repères structurels, statuts horodatés, zéro effet « matrice verte » cliché (`S1`).
- **Mécanique CSS :** `JetBrains Mono` / chasse fixe pour métriques, identifiants et horodatages, haut contraste sur noir charbon ou papier technique.
- **Idéal pour :** console DevOps, journal d'audit, documentation d'API, suivi d'incidents.
- **Brief prêt à copier :** *« Direction Technique Monospace (Technical Precision) : repères structurés par crochets, valeurs en monospace tabulaire, contraste net sans néon vert cliché ni fausse fenêtre terminal décorative. »*

## DA-10 · Cinétique / Typo-First
- **Termes IA :** `Kinetic Typography`, `Motion-Led Editorial`, `Choreographed Display`
- **Signature visuelle :** la typographie porte à elle seule la hiérarchie et le rythme ; les mots s'animent par masque/rotation mesurée sans jamais sauter de largeur ni gêner la lecture.
- **Mécanique CSS / JS :** transformations GPU (`transform`, `clip-path`, `opacity`), transitions fluides entre vues (`fluid screen transitions`), révélation circulaire ancrée au geste, coupe totale en `prefers-reduced-motion`.
- **Idéal pour :** lancement produit, page d'accueil startup, portfolio interactif, soutenance HTML.
- **Brief prêt à copier :** *« Direction Cinétique Typo-First (Motion-Led) : typographie d'affichage monumentale sans saut de mise en page, transitions fluides entre écrans (soft fade + slight slide, easing cubic-bezier(0.22, 1, 0.36, 1)), fallback immobile complet. »*
