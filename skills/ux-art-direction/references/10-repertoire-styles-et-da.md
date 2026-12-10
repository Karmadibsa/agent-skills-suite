# 10 — Répertoire des 6 styles et directions artistiques de référence

Objectif : donner à l'utilisateur et à l'assistant **6 Directions Artistiques complètes, sourcées et réellement différenciantes** — plutôt qu'une liste superficielle de palettes CSS — avec leurs **références réelles**, leur **anatomie matérielle/optique**, **pourquoi elles fonctionnent**, **où les utiliser** et **ce qu'il ne faut surtout pas bâcler** (le « faux CSS superficiel »).

Chaque direction reste soumise aux invariants `[N1]` (contrastes WCAG 2.2 AA, lisibilité, `prefers-reduced-motion`). Choisir **un style directeur** par produit et respecter toute son architecture (pas juste sa couleur).

---

## DA-01 · Liquid Glass (`liquid-glass`)
- **Références réelles :** Apple iOS 26 & macOS Tahoe (`.glassEffect`), visionOS (matière dynamique et arêtes spéculaires), barres et Control Center iOS 26.
- **Ce qui définit vraiment cette DA (anatomie) :**
  1. **Séparation stricte des couches fonctionnelles :** le verre ne couvre **que** les contrôles flottants (barres de navigation, docks, boutons d'action, onglets), jamais les grands blocs de texte ni les cartes de contenu.
  2. **Fond riche à réfracter dessous :** le verre a besoin d'un arrière-plan chromatique ou illustré contrasté qui passe dessous ; sur fond gris plat, il est invisible.
  3. **Optique en 3 couches :** flou saturé (`backdrop-filter: blur(20px) saturate(1.8)`), liseré spéculaire supérieur net (`inset 0 1px 1px`), et ombre profonde douce.
  4. **Géométrie concentrique :** tous les rayons emboîtés respectent `R_ext = R_int + padding` (`S32`).
- **Pourquoi ça fonctionne :** la séparation figure-fond se lit par **profondeur optique** plutôt que par bordure dure ; le cerveau sépare instantanément l'outil flottant du contenu qui défile derrière.
- **Où l'utiliser :** lecteurs média, barres d'outils HUD, interfaces superposées à une carte ou scène riche.
- **Ce qui ne suffit pas (piège anti-slop `S6`) :** coller `backdrop-filter: blur(8px)` sur toutes les cartes d'un fond gris plat sans reflet spéculaire ni tri des couches donne un brouillard terne et illisible.

## DA-02 · Liquid Design — Metaballs / Gooey Effect (`liquid-design`)
- **Références réelles :** Apple Dynamic Island (morphing fluide), Active Theory / Lusion, interfaces organiques à tension de surface.
- **Ce qui définit vraiment cette DA (anatomie) :** modèle physique de **tension de surface** — deux formes proches s'attirent, tendent un pont liquide visqueux puis fusionnent ou se détachent net grâce à un filtre SVG 2 passes (`<feGaussianBlur>` + `<feColorMatrix>` à seuil alpha serré) sur un calque de fond séparé, pendant que les icônes et libellés restent 100 % nets au-dessus.
- **Pourquoi ça fonctionne :** le pont élastique matérialise visuellement le lien et la continuité d'état sans aucune flèche ni texte explicatif.
- **Où l'utiliser :** exclusivement sur **1 ou 2 moments focaux** (menu principal ou mot d'ouverture), jamais dans des tableaux ou formulaires. Coupure totale sous `prefers-reduced-motion`.
- **Composant de référence :** `gooey-menu` (`website/composants/gooey-menu/`).

## DA-03 · Néo-Brutalisme (`neo-brutalism`)
- **Références réelles :** Gumroad (refonte 2022–2025), Figma Config, Poolsuite, Bloomberg Businessweek.
- **Ce qui définit vraiment cette DA (anatomie) :** structure imprimée hyper-visible : contours noirs pleins (`2 px`), ombres portées dures sans flou (`4px 4px 0 #111`), aplats francs limités à 2 teintes maximum sans dégradé, et **enfoncement mécanique physique** au clic (`:active translate(2px, 2px)` réduisant l'ombre).
- **Pourquoi ça fonctionne :** en 50 ms l'utilisateur distingue ce qui est cliquable de ce qui est statique et ressent un déclic physique de touche ou d'étiquette découpée.
- **Où l'utiliser :** outils créatifs, plateformes créateurs, produits communautaires ou événementiels à forte personnalité. À éviter en banque/santé critique.

## DA-04 · Style Suisse & Aplats (`swiss-flat`)
- **Références réelles :** Josef Müller-Brockmann (*Grid Systems*), signalétique SBB CFF FFS, Massimo Vignelli (NYC Subway), Bloomberg.
- **Ce qui définit vraiment cette DA (anatomie) :** zéro ombre, zéro bord arrondi (`0 px` partout), zéro dégradé. Grille modulaire asymétrique stricte, alignement net au fer à gauche, *blanc tournant* généreux, filets noirs `1–2 px`, sans-serif droit + `tabular-nums`, et **1 seule couleur signal** (rouge suisse).
- **Pourquoi ça fonctionne :** privée d'ornements, la page force une hiérarchie optique en ligne droite impossible à truquer ; le scan de données et titres est maximal.
- **Où l'utiliser :** analytics denses, tableaux financiers, documentation technique rigoureuse, architecture.

## DA-05 · Industriel / Instrument (`industrial`)
- **Références réelles :** Dieter Rams (Braun ET66, T3), Teenage Engineering OP-1 / OB-4, Nothing OS, matériel de studio.
- **Ce qui définit vraiment cette DA (anatomie) :** l'écran conçu comme une façade de matériel calibré : châssis aluminium mat (`#E3E3DD`), opposition nette entre **cuvettes encastrées** (écrans/champs sombres) et **touches biseautées en relief** (reflet supérieur 1 px + course physique au `:active`), typographie droite en `tabular-nums` avec unités écrites, et **1 seul orange sécurité Braun (`#EA580C`)**.
- **Pourquoi ça fonctionne :** l'utilisateur transfère directement ses réflexes physiques d'appareils de mesure sans apprentissage ni ambiguïté ; chaque diode ou repère porte un vrai état.
- **Où l'utiliser :** audio/vidéo, simulateurs, monitoring matériel/IoT, consoles techniques de précision.

## DA-06 · Éditorial & Galerie (`editorial-galerie`)
- **Références réelles :** Stripe Press, Monocle, The New Yorker, catalogues d'exposition MoMA / Fondation Beyeler.
- **Ce qui définit vraiment cette DA (anatomie) :** papier ivoire d'archive (`#FAF6EE`), grand contraste d'échelle entre un `serif` expressif (`Fraunces`), un `sans-serif` neutre et du monospace muséal (`[01]`), colonnes calibrées `60–68 ch`, et filets d'imprimerie `1 px` remplaçant les cartes fermées.
- **Pourquoi ça fonctionne :** la lecture longue est reposée et crédible sans emprisonner chaque idée dans une boîte.
- **Où l'utiliser :** portfolios, médias longs, documentation vivante, vitrines éditoriales.
