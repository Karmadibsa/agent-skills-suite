> 21 décembre 2026 · **Non validé** par le propriétaire : document de travail. Voir [HANDOFF](../HANDOFF.md) § 3.

# Refonte globale — Portes 1 & 2 (`brand-ui-redesign`)

Document préparatoire à valider **avant** toute modification de `website/`.

---

## Porte 1 — Diagnostic & table rase raisonnée

### 1.1 Inventaire de l'existant (`website/`)

| Élément | Ce qu'on garde (acquis métier & technique) | Ce qu'on refait de zéro (DA & mise en page) |
| --- | --- | --- |
| **Routes & SEO** | Les 4 URL (`/`, `/composants/`, `/connaissances/`, `/mentions-legales.html`), `robots.txt`, `sitemap.xml` | Architecture visuelle commune (`topbar`, `footer`, hiérarchie des titres et contrastes) |
| **Accueil (`/`)** | Preuve « même demande, deux assistants », `73` démos + `24` skills, configurateur `.agents/profile.md`, bloc d'installation rapide | Tunnel actuel de `920` lignes et `12` sections empilées ; ouverture trop sage ; liste de `24` accords-détails peu scannable → passer à **5–6 temps forts max** avec **simulateur/comparateur manipulable dès le 1er écran** et divulgation progressive |
| **Bibliothèque (`/composants/`)** | Catalogue de `73` composants autonomes branchés sur `tokens.css`, panneau `<dialog closedby="any">` avec transition d'élément partagé, bascule thème et `--ui-accent` | En-tête, barre de filtres et grille d'aperçus pour les aligner sur la nouvelle DA (`tokens.css` seul pilotera le relooking des `73` démos au Lot 1) |
| **Connaissances (`/connaissances/`)** | `13` fiches vulgarisées et sourcées (dont sémiotique `#92`), reliées aux vrais composants | Gabarit d'index `<details>` à muscler (rythme typo, repères visuels de niveau `[N1–N6]` et accès direct aux démos) |
| **Mentions légales** | Textes légaux et absence de cookies/traceurs | Coquille visuelle et grille typographique alignées sur le nouveau système |
| **Socle technique** | HTML/CSS/JS natifs sans dépendance, polices auto-hébergées (`Fraunces`, `Atkinson Hyperlegible`), WCAG 2.2 AA, `code_check.mjs`, `smoke_site.mjs` | Couleurs, typographie d'affichage, signature graphique et rythme vertical actuels (« papier beige éditorial sage ») |

### 1.2 Monde visuel, ornière & contraire prévisible (`ux-art-direction` fiche 07)

- **Mécanisme unique en une phrase** : *Transformer un assistant IA pressé qui produit des interfaces génériques en un coéquipier d'atelier qui cadre, choisit, vérifie sur preuves et livre du code propre sans dépendance.*
- **Scène réelle d'usage** : un développeur ou designer produit à son bureau ou en déplacement, éditeur de code ouvert à gauche, terminal ou navigateur de recette à droite — il veut juger la qualité d'un outil en 5 secondes, copier un prompt fiable et inspecter une preuve chiffrée.
- **Ornière du secteur (à fuir)** : thème sombre générique violet/cyan, halos « aurore », cartes à bordures lumineuses et slogans creux (« Révolutionnez votre workflow »).
- **Contraire prévisible (également un cliché quand il reste trop sage)** : beige éditorial monotone + filets timides, qui finit par paraître scolaire ou mou malgré un bon fond.
- **Références du public (hors sites web)** : établi d'atelier calibré, réglet typographique en laiton/acier, fiche bristol d'épreuve annotée au crayon rouge, appareil de mesure mécanique Dieter Rams / Teenage Engineering, affiche sérigraphiée suisse, carnet de recette horodaté.

---

## Porte 2 — Plateforme de marque, grammaire sémiotique & pistes de logo

### 2.1 Plateforme de marque courte

1. **Mécanisme singulier** : Donne à votre IA des règles vérifiables (`[N1–N6]`), un contrôle visuel mesuré et `73` composants autonomes prêts à copier plutôt que du code d'apparence jetable.
2. **Public & contexte réel** : Développeurs produit, créateurs indépendants et petites équipes qui travaillent avec Claude Code, Antigravity ou Cursor et veulent éviter le rendu « IA générique » (`slop`) et les régressions silencieuses.
3. **Ton de voix** : **Franc · Outillé · Sans blabla** (preuves exécutées avant promesses ; exemples réels).
   - **5 mots interdits** : *révolutionnaire*, *magique*, *booster*, *tout-en-un*, *sans effort*.
4. **Concept visuel source** : L'épreuve contrôlée — tout ce qui s'affiche porte une marque de fabrication vérifiée (coordonnée, preuve, état explicite, zéro décoration gratuite).
5. **Palette hors cliché (`S25`)** : Aucun violet néon, aucun bleu SaaS par défaut ni beige+terracotta de réflexe IA. Trois directions à **grammaires de composition distinctes** dans `docs/da/planches.html` (polices OFL auto-hébergées + vrais objets live) :
   - **Direction 1 — Établi Usiné** (`Space Grotesk` + `Atkinson Hyperlegible` + `JetBrains Mono`, aluminium brossé `#F1F2F4`, rail carbone `#15171C` `60 px`, cobalt `#1D4ED8`, démo iframe commutée en direct) — *écartée pour l'accueil (rendu trop « application » pour une vitrine) ; précision matérielle réutilisable sur `/composants/`*.
   - **Direction 2 — Presse d'Atelier** (`Bricolage Grotesque` + `Fraunces` italique + `Atkinson Hyperlegible`, papier coton grainé `#F4EDE0`, bandes riso ocre `#E8AC28` et vermillon `#B83A1C`, comparateur Avant/Après sur vraies captures + tirages contact) — *écartée pour la DA globale (évoque trop la restauration) ; comparateur Avant/Après conservé comme brique de preuve dans l'accueil*.
   - **Direction 3 — Galerie d'Épreuve [RETENUE — Porte 3 validée]** (`Fraunces` variable + `Atkinson Hyperlegible` + `JetBrains Mono`, mur sombre architectural ardoise-forêt `#0E1518` avec lumière zénithale chaude + scène ivoire surélevée `#FBF9F5` + accent rouge signal `#B91C1C`, tonalité tech/code). **Cadrage Porte 4–5 retenu avec le propriétaire :** ouverture plein écran **centrée et ultra-impactante autour d'une grosse phrase forte**, puis déploiement progressif du contenu, du comparateur et des démos vivantes au scroll.

### 2.2 Grammaire sémiotique (`Signe → Sens unique → Emplacement`)

| Signe | Sens unique dans tout le site | Emplacement type |
| --- | --- | --- |
| **Crochets `[ ]` ou encoche d'atelier** | Encadrement / périmètre borné avant d'agir | Logo, ouverture d'accueil, blocs d'extraits |
| **Pastille pleine + libellé `Exécuté`** | Vérification réellement lancée avec preuve mesurée | Banc de recette, preuves, démos |
| **Badge `[N1]`–`[N6]`** | Force de preuve (norme officielle → hypothèse à tester) | Fiches `connaissances/`, manifesto, tableau de preuves |
| **Bouton segmenté / curseur sans contour flou** | Choix actif immédiat qui transforme l'écran sur place | Comparateur d'accueil, filtres de `/composants/` |
| **Bloc `<details>` avec flèche rotative `90°`** | Niveau 2 dépliable à la demande (divulgation progressive) | Fiches de compétences (`24` skills), fiches connaissances (`13`) |
| **Icône SVG mono (`aria-label`)** (`S27`) | Action utilitaire directe (copier, thème, fermer, menu, filtrer) | Barre haute, modale `<dialog>`, blocs de prompt |

### 2.3 Trois pistes de logo SVG (`docs/da/logo/`)

Tous construits sur une grille `32×32`, `<= 5` primitives géométriques nettes, lisibles à `16 px` (favicon) et `48 px` (en-tête), compatibles `currentColor` (clair/sombre/monochrome) :

1. **`logo-a-etabli.svg` — Crochets calibrés `[■]`** (Direction 1 — Établi Usiné) : évolution affûtée du symbole existant — crochets architecturaux tendus et cœur carré calibré en accent, incarnant « cadrer avant de produire ».
2. **`logo-b-cahier.svg` — Trois strates en escalier** (Direction 2 — Presse d'Atelier) : trois barres horizontales nettes d'épaisseur égale, la deuxième décalée en accent — représente directement les 3 étages de divulgation progressive et les fiches empilées de la suite.
3. **`logo-c-instrument.svg` — Viseur de mesure** (Direction 3 — Galerie d'Épreuve **[RETENUE]**) : cadre ouvert aux coins à 90° avec index diagonal calibré en accent — incarne l'audit, le contrôle d'écarts et la précision technique.
