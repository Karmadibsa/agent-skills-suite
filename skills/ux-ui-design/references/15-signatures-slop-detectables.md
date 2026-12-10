# 15 — Signatures d'interface « générée par IA » : catalogue vérifiable

Règle [SLOP-02] du registre 00B. Complète la fiche 07 (anti-patterns d'ergonomie) : ici, chaque signature a un **critère de détection** — automatique avec `scripts/slop_check.mjs` (identifiant entre crochets), ou manuel avec un geste précis.

Principe de tri, avant tout le reste : la structure (espace, typographie, alignement) porte la hiérarchie ; un cadre, une ombre, une pastille, un dégradé ou une icône ne s'ajoute que s'il porte une information, un état ou une limite d'interaction, ou si la charte du projet le définit. Test manuel : retirer l'élément ; si rien n'est perdu, c'est du slop. Remplacer une décoration par une autre (une bordure par une ombre fine, une carte par un fond teinté) ne corrige rien.

Une signature n'est pas interdite si elle est **un choix écrit de la charte** du projet (profil `.agents/profile.md` ou brief de la fiche 16) ; le détecteur ne le sait pas, d'où l'option `--allow-gradients` et la mention « sauf style défini par la charte ».

## 1. Catalogue

| N° | Signature | Pourquoi ça se voit | À la place | Détection |
| --- | --- | --- | --- | --- |
| S1 | Colonne centrée étroite partout (conteneur 640–1200 px sur toutes les pages) | Toutes les pages ont la même silhouette, l'écran est à moitié vide à 1440 px et plus | Grille large, colonnes asymétriques, texte limité à 66 caractères dans sa colonne (fiche 14) | Auto `[largeur]`, `[colonne-etroite]` |
| S2 | Hero centré (titre, sous-titre, deux boutons) suivi de 3 cartes de fonctionnalités | C'est le gabarit statistiquement le plus fréquent des landing pages ; il ne dit rien du sujet | Hero asymétrique avec une vraie image ou une preuve du produit ; fonctionnalités en liste hiérarchisée ou démontrées | Auto `[hero-3-cartes]` |
| S3 | Grille de cartes identiques avec une icône dans un carré ou un rond coloré | Donne le même poids à tout, l'icône n'apporte rien au texte | Liste avec titres et une phrase, ou une fonctionnalité mise en avant et les autres en dessous ; icônes seulement si elles portent un sens défini | Auto `[grille-icones]` (fort), `[grille-uniforme]` (à vérifier). Exceptions : tarifs, options réellement équivalentes, étapes numérotées (`<ol>`) |
| S4 | Dégradés violet-indigo-cyan, halos flous en fond, lueurs colorées sous les cartes | Signature des gabarits SaaS génériques ; baisse le contraste | Fond uni ou matière tirée du sujet (photo, papier, plan, donnée) ; une couleur d'accent fonctionnelle | Auto `[halo]`, `[lueur]`, `[violet]`, `[degrades]` |
| S5 | Titre en dégradé (`background-clip: text`) | Effet sans propos, illisible en mode contraste élevé | Couleur pleine ; le caractère vient de la typographie | Auto `[titre-degrade]` |
| S6 | Verre dépoli (`backdrop-filter: blur`) uniforme sur cartes, barres et modales | Rendu « plastique IA » sans optique ni hiérarchie, baisse du contraste | Surface opaque par défaut ; si un effet verre est assumé sur fond riche, privilégier un vrai système optique contrasté et bordé (ex. *Liquid Glass*, `https://liquidglass.onemorethink.dev/docs`), jamais un flou gratuit partout | Auto `[verre]` (≥ 3 à vérifier, ≥ 6 fort) |
| S7 | Texte gris sur gris, descriptions systématiquement « atténuées » | Échoue WCAG 1.4.3 ; tout le secondaire devient illisible | Texte secondaire réservé aux métadonnées, à 4,5:1 au moins ; sur fond coloré, blanc ou noir avec opacité, jamais un gris | Auto `[contraste]` (dont « gris sur gris ») |
| S8 | Pilules et badges partout (« Nouveau », « IA », « Beta », tags décoratifs) | Bruit ; un badge qui ne signale pas un état n'informe pas | Badge seulement pour un état réel (statut, nombre non lu) | Auto `[pilules]` (≥ 10 à vérifier) |
| S9 | Ombre molle sur toutes les cartes et sections | Une ombre signale un calque au-dessus ; mise partout, elle ne signale plus rien | Filet de 1 px ou changement de fond ; ombre réservée aux menus, popovers, modales, éléments collants ou glissés | Auto `[ombres]` (≥ 50 % des surfaces) |
| S10 | Emoji en icônes (boutons, titres, listes, navigation, statuts) | Rendu différent selon le système, ne suit ni la couleur ni la taille du thème, lu à voix haute par le lecteur d'écran | Icônes SVG d'un seul jeu, même trait que le texte voisin ; emoji gardés pour le contenu (messages, réactions) | Auto `[emoji-icone]` |
| S11 | Sur-titre en capitales espacées au-dessus de chaque titre (« FONCTIONNALITÉS », « 01 / TARIFS ») | Répété partout, il devient un tic de gabarit | Titre seul ; un sur-titre seulement s'il est un style défini de la charte ou s'il marque une vraie séquence | Auto `[kicker]` (2 à vérifier, ≥ 3 fort) |
| S12 | Sections toutes construites pareil (titre centré, sous-titre, grille) | Rythme plat, rien ne ressort | Varier la composition selon le contenu : liste, tableau, image pleine largeur, citation, démonstration | Auto `[sections-identiques]` (≥ 3 consécutives) |
| S13 | Faux témoignages, logos clients, notes et chiffres inventés (« +10 000 équipes », « 99,9 % », « 4,9/5 ») | Malhonnête ; le lecteur le sent, et c'est une pratique commerciale trompeuse | Preuve réelle et sourcée, ou rien ; dans un gabarit, un état vide explicite (« aucun avis vérifié ») | Manuel : chaque chiffre, avis ou logo a une source écrite ; sinon le retirer |
| S14 | Police système ou Inter/Roboto/Arial partout, sans choix | Rien ne distingue la page d'un gabarit | Une famille choisie au moins pour les titres (auto-hébergée, ou pile locale assumée) ; la police système reste un choix valable pour un outil dense s'il est écrit dans le brief | Auto `[police-defaut]` (fort sur vitrine et produit, à vérifier ailleurs) |
| S15 | Logo inventé : une lettre blanche dans un carré coloré arrondi | Marque factice, reconnue comme placeholder | Le vrai logo, ou le nom composé en texte | Manuel : chaque logo a un fichier source de la marque |
| S16 | Étincelle, baguette magique ou pastille « IA » en dégradé pour une fonction d'IA | Dit seulement « il y a de l'IA », pas ce qui va se passer | Libellé d'action : « Résumer le fil », « Expliquer l'échec » | Manuel : lire chaque bouton d'IA icône masquée |
| S17 | Accroches creuses (« Votre espace intelligent », « Libérez votre potentiel », « Gérez facilement ») | Applicables à n'importe quel produit | Une phrase qui dit ce que fait le produit pour qui, avec un mot du métier | Manuel : la phrase reste-t-elle vraie pour un concurrent ? Si oui, la réécrire |
| S18 | Tout dans des cartes, cartes dans des cartes | Cadres redondants, densité faible | **1 niveau de conteneur bordé maximum ; jamais de carte dans une carte** ; créer la hiérarchie par le rythme (filets `1 px`, graduations renforcées tous les 5 pas, espace et typographie) plutôt qu'en ajoutant des cadres ou badges (Dinggao, `@VaneAILab`) | Manuel ; `[ombres]` donne un indice |
| S19 | Tout apparaît en fondu vers le haut, au même délai, à chaque chargement | Animation sans hiérarchie | Pas d'animation d'entrée par défaut ; une partition si l'entrée est voulue (skill `ux-motion-design` §5) | Manuel (le détecteur tourne en mouvement réduit) |
| S20 | Palette par défaut du framework (gris ardoise + indigo 500) | Reconnaissable entre mille | Neutres teintés par la couleur de marque, un accent choisi pour le sujet | Manuel ; `[violet]` couvre le cas des dégradés |
| S21 | Tout centré (titres, paragraphes, listes) | Lecture en zigzag, aucune ligne d'alignement | Aligné à gauche ; centrage réservé aux messages courts isolés | Indice : `[colonne-etroite]` ; manuel sinon |
| S22 | Chasse fixe (monospace) pour des libellés, des chiffres ou des titres | Effet « technique » plaqué | Chasse fixe réservée au code et aux commandes | Manuel |
| S23 | Gabarit « titre à gauche + carte arrondie à droite » dans le hero | Silhouette répétitive dès qu'on demande une vitrine avec démo | Intégrer l'objet du produit dans la composition (bandeau plein bord, simulateur ancré, asymétrie assumée) | Manuel ; indice si une seule carte isolée flotte à côté du `<h1>` |
| S24 | Logo inventé terminé par un point final (« Reste. », « Flow. ») | Tic de marque générée par IA | Vrai logo de la marque ou nom sans ponctuation décorative | Auto `[K29]` (dans `code_check.mjs`) |
| S25 | Couleur attendue de la catégorie choisie par automatisme (vert pour finance/écologie, bleu hôpital pour santé…) | Aucun monde propre ; la page se confond avec n'importe quel modèle | Construire le monde visuel du produit (skill `ux-art-direction`, fiche `07`) | Manuel + tirage `scripts/tirage_direction.mjs` |
| S26 | Police système sur les titres en mode `persuader` ou `exposer` | Manque de voix typographique sur une vitrine ou un portfolio | Une police de titre choisie pour le ton du produit (auto-hébergée) ; la police système reste valable en mode `opérer` dense si écrite dans le brief | Auto `[police-defaut]`, `[K28]` |
| S27 | Pilules textuelles longues pour des commandes utilitaires ou de transport (« Son activé », « Mettre en pause » dans un coin d'en-tête) | Encombre la barre supérieure, casse la ligne sur mobile et nuit à la lecture immédiate | Icône SVG sobre (`stroke="currentColor"`, `aria-label` explicite, `aria-pressed` si bascule) ; texte court réservé aux actions ambiguës | Manuel (en-tête et barre de contrôle mobile/desktop) |
| S28 | Squelette landing page IA par défaut : `[barre 3 liens] → [H1 + 2 lignes + 2 CTA | boîte texte] → [3 colonnes d'avantages identiques]` | Silhouette clonée à l'identique même après changement de couleurs ou de police ; donne 3 planches DA interchangeables | Choisir une des 6 grammaires de composition non interchangeables (`08-composition-matiere-et-critique-visuelle` de `ux-art-direction`) dictée par l'objet réel | Manuel (*Test du flou* à 25 % ou captures `1440`/`375` px) |
| S29 | Platitude stérile (sur-correction anti-slop) : boîtes blanches mortes bordées de `1 px` gris, aucune matière ni lumière, boîtes de résumé texte au lieu du vrai objet | Techniquement propre aux linters mais visuellement vide, froid et générique | Matière maîtrisée (micro-grain discret, élévation 2 couches calibrée, arête lumineuse `inset`), vraie typo d'affichage et **vrai objet manipulable** dès l'ouverture | Manuel (*Test du vrai objet* + *Test de référence réelle* sur captures) |
| S30 | Mot coupé en plein mot dans un titre d'affichage (`POLYGAM / E`, débordement de mot sur mobile ou titre rigide) | Casse la lecture dès la première seconde et révèle un dimensionnement non maîtrisé | Ajuster la taille fluide (`clamp()`), laisser envelopper entre mots et éviter `word-break: break-all` / `overflow-wrap: anywhere` sur `h1`–`h3` | Auto `[mot-coupe-titre]` (dans `slop_check.mjs`) |
| S31 | **Interface Potemkine** (*Fake-hero / Fake-dashboard mockup*) : faux mini-écran, faux tableau de bord ou fausse fenêtre navigateur bricolée en HTML statique | Promesse mensongère (« on voit que c'est du faux »), trompe sur la qualité réelle de la suite ou du produit | Vraie capture vérifiée d'un écran réel, vrai composant interactif issu de la bibliothèque ou rien ; **interdiction absolue d'inventer des écrans décoratifs** | Manuel (*Test du vrai objet* : l'écran montré existe-t-il vraiment ou tourne-t-il en direct ?) |
| S32 | Rayons de courbure imbriqués identiques sans compensation du `padding` | Coins pincés / écart visuel irrégulier qui trahit un assemblage amateur | Loi concentrique géométrique : `R_externe = R_interne + padding` (ex. enfant `12 px` + marge interne `8 px` → parent `20 px`) [N4] | Manuel + revue CSS (`border-radius` imbriqués) |
| S33 | Identités clichés IA & noms de palettes méta (*Sarah Chen*, *Marcus Chen*, *Elena Vance*, *Alex Rivera*, *John Doe* ; « Ink / Paper / Ember ») | Signal immédiat de texte ou thème généré à la chaîne sans ancrage réel | Noms locaux plausibles tirés du métier (`synthetic-data`, graine fixe) et jetons nommés par rôle fonctionnel | Manuel (relecture des jeux d'exemple et mentions) |

## 2. Utilisation pendant la génération

1. Avant de coder : remplir le brief (fiche 16) et partir du gabarit le plus proche (`assets/gabarits/`).
2. Pendant : pour chaque élément décoratif ajouté, se demander quelle information il porte.
3. Avant de livrer : lancer le détecteur, puis faire les contrôles manuels S13, S15, S16, S17.
4. Pour le code lui-même (couleurs et ombres en dur, mouvement, focus, tailles de texte, textes de remplissage) : `scripts/code_check.mjs` et les contrôles manuels de la fiche 17, qui donne aussi le format des plans de correction.

```bash
node scripts/slop_check.mjs index.html --mobile            # chemins relatifs au dossier du skill
node scripts/slop_check.mjs http://localhost:5173/ --type outil --json slop.json --shots captures/
```

Lecture du résultat : **fort** = à corriger, ou à justifier par écrit dans le compte rendu (charte, contrainte) ; **à vérifier** = un humain regarde la capture. Le code de sortie vaut 1 s'il reste un « fort » : on peut le brancher en intégration continue.

## 3. Limites du détecteur (à dire dans le compte rendu)

- Heuristiques calibrées sur les gabarits de ce skill et une page témoin : seuils [N5]/[N6], à ajuster par projet.
- Contraste : mesuré sur la couleur de fond calculée ; un texte posé sur une image ou un dégradé est compté « non mesurable », pas validé.
- Police : détecte la famille réellement disponible dans le navigateur de test, pas celle des visiteurs.
- Ne juge ni le contenu (S13, S16, S17), ni le mouvement (S19), ni la pertinence d'une icône.
- Résultat = statut « Exécuté » pour ce qui est mesuré, « Lu dans le code » ou « Non fait » pour les contrôles manuels.

## 4. Sources

- Registre 00B : [SLOP-01], [SLOP-02], [LAY-01], [LAY-02], [ACC-01].
- Retours terrain de la suite (recette de `presentation-html`, filtre de `ux-component-library`, fiche `ux-motion-design` §5).
- Inspiré, sans reprise du texte, du canon public UNSLOP par Oleg.Design (https://oleg.design/unslop, CC BY 4.0 ; crédits complets en fiche 17 §6), notamment les règles « structure avant décoration », « cartes », « ombres », « texte atténué », « sur-titres », « grilles d'icônes », « dégradés » et « emoji ».
