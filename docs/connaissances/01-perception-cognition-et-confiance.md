# Cahier 01 · Perception, cognition, ergonomie et confiance calibrée

Comment l'œil humain organise l'écran, lit du texte, vit l'attente et décide de faire confiance à une interface. Sources principales : fiches `ux-ui-design` (`00B`, `20`, `21`, `23`, `24`) et `ux-art-direction` (`09`).

---

## 1. Comment l'œil regroupe et hiérarchise (`[PER-01..06]`)

- **L'espace regroupe mieux que les boîtes (`[PER-01]` `[N2]`/`[N3]`)** : d'après la psychologie de la Gestalt (Wagemans et al., 2012, `PMC3482144`), deux éléments séparés de `8 px` sont spontanément vus comme liés face à un groupe voisin séparé de `24 px` — inutile d'enfermer chaque bloc dans une carte bordée.
- **Un maximum de 2 variables de saillance (`[PER-02]`)** : attirer l'œil sur l'action n° 1 via *taille + graisse* ou *contraste + position*. Ne jamais inventer ou croire une « carte de chaleur » générée par IA comme mesure d'attention (`[N6]`).
- **Ne pas transformer la psychophysique en ratios CSS universels (`[PER-04]` `[N2]`)** : les lois de Weber-Fechner ou de Stevens dépendent de la distance de lecture, de l'écran et du contexte ; elles servent à comparer des ordres de grandeur, jamais à décréter « un titre doit faire exactement 1,618× le corps ».
- **Comparaison graphique exacte (`[PER-05]` `[N2]`)** : Heer & Bostock (2010, répliquant Cleveland & McGill) confirment que la position sur une échelle commune et la longueur permettent les estimations les plus précises, devant l'aire, l'angle ou la couleur.

## 2. Typographie cognitive & piège fréquent sur WCAG `1.4.12` (`[TYP-R01..06]`, `[ACC-04]`)

- **Ce qu'on mesure vraiment (`[TYP-R01]` `[N2]`)** : Legge & Bigelow (2011, `PMC3428264`) rappellent que deux polices déclarées à `16 px` n'ont ni la même **hauteur d'x** ni la même **taille angulaire** sur téléphone vs desktop. Choisir la taille au rendu réel plutôt qu'à un pixel théorique.
- **Rejeter les dogmes (`[TYP-R02]` `[N2]`/`[N3]`)** : il n'existe ni supériorité absolue « sans-serif > serif » sur écran ni police miracle universelle pour la dyslexie ; séparer reconnaissance de glyphes (`0/O`, `1/l/I` en formulaires), fluidité de lecture longue (`55–75 ch`, `max-width: 65ch`), et chiffres tabulaires (`font-variant-numeric: tabular-nums`) pour tableaux et compteurs (`[TYP-R03]`).
- **Erreur classique sur WCAG `1.4.12` (`[ACC-04]`, `[TYP-R04]` `[N1]`)** : le critère `1.4.12` (niveau AA) n'oblige **pas** un site à utiliser par défaut un interligne de `1.5×` ou un espacement de lettres de `0.12×`. Il exige que **si l'utilisateur force** ces espacements (`1.5×` interligne, `2×` paragraphes, `0.12×` lettres, `0.16×` mots), aucun texte ni bouton ne soit coupé ou masqué.
- **Chargement des fontes sans saut (`[TYP-R05]` `[N4]`)** : polices `WOFF2` auto-hébergées, sous-ensembles utiles, `font-display: swap` et police de repli ajustée (`size-adjust`) pour limiter FOIT (texte invisible) et CLS.

## 3. Ergonomie temporelle : 5 temps à ne jamais confondre (`[TIME-01..06]`, `[LOAD-01]`)

Jakob Nielsen distingue trois ordres d'attente (`<= 100 ms` instantané, `100 ms–1 s` pensée maintenue, `> 1 s / 10 s` rupture d'attention `[N3]`). En ingénierie moderne (`web.dev/articles/inp`, `[N4]`), il faut **séparer 5 mesures** :
1. Retour immédiat au clic/touche (`:active`) ;
2. Prochain rendu visuel (`INP <= 200 ms` au 75e percentile terrain — l'INP ne mesure **ni** la durée d'une requête métier lente **ni** la durée d'une animation de sortie) ;
3. Réponse serveur ;
4. Achèvement métier confirmé ;
5. Animation de présentation.

- **Anti-scintillement (`[LOAD-01]` `[N3]`)** : attendre `150–300 ms` avant de montrer un indicateur de chargement, puis le maintenir au moins `300–500 ms` (évite le flash blanc plus fatigant qu'une micro-attente) ; **ne jamais bloquer le collage (`paste`)** dans un champ.
- **Optimistic UI (`[TIME-04]` `[N3]`)** : uniquement sur actions réversibles à faible risque avec mécanisme explicite de retour arrière (*rollback*), jamais pour un paiement ou acte critique (aucun seuil arbitraire type « > 99 % »).

## 4. Modèles mentaux, erreurs humaines & inclusion (`[MOD-01..03]`, `[ERR-01..03]`, `[ERG-01..02]`, `[INCL-01..02]`)

D'après Don Norman (*The Design of Everyday Things*, `[N2]`/`[N3]`) : l'utilisateur ne voit jamais l'architecture du code — il déduit son **modèle mental** uniquement de l'**image du système** affichée à l'écran.

- **Réduire les deux gouffres (`[MOD-03]`)** :
  - *Gouffre d'exécution* *(que puis-je faire ?)* → signifiants clairs sans survol (ce qui informe ne mime jamais un bouton `[MOD-02]`), proximité physique entre commande et cible (*mapping*).
  - *Gouffre d'évaluation* *(que vient-il de se passer ?)* → retour immédiat, lisible et honnête.
- ***Slips* vs *Mistakes* (`[ERR-01..03]` `[N2]`/`[N4]`)** :
  - Un *slip* (geste accidentel) se prévient en éloignant `Supprimer` d'`Enregistrer`, avec des cibles tactiles `>= 44 px` et sans réutiliser la même touche pour valider 2 étapes critiques.
  - Une habituation (*confirmation fatigue*) se combat en remplaçant les popups « Êtes-vous sûr ? » par **Exécuter + Toast *Annuler*** (`5–8 s`) sur tout ce qui est réversible, réservant la confirmation nommée aux actes irréversibles.
- **Usage prolongé & Universal Design (`[ERG-01]`, `[INCL-01..02]` `[N3]`)** : éviter `#FFFFFF` pur sur `#000000` pur en lecture longue ; concevoir un seul tronc commun utilisable à une main, sous plein soleil, son coupé (`[SENS-01]`), au clavier et au zoom `200 %` — plutôt qu'un « mode handicapé » séparé.
- **Limite esthétique-utilisabilité (`[MOTV-01]` `[N2]`)** : une belle interface suscite plus d'indulgence initiale (Kurosu & Kashimura ; Tractinsky), mais ne compense **jamais** une erreur bloquante ni un contraste insuffisant.

## 5. Confiance calibrée & vérité sur la couleur (`[TRUST-01..04]`, `[COL-01..04]`)

- **Calibrer la confiance, pas l'aveugler (`[TRUST-01..02]` `[N2]`)** : Lee & See (2004, `Human Factors`) montrent que la sur-confiance (valider une IA erronée sans relire) est aussi dangereuse que le rejet injustifié. Toujours séparer **observé** (source + fraîcheur), **estimé** (intervalle) et **généré par IA** (à relire), tout en exposant ce que le système **ne peut pas vérifier**.
- **Zéro loi universelle sur les couleurs (`[COL-01]` `[N2]`)** : Elliot & Maier (2014) et Jonauskaite et al. (2020, `10.1177/0956797620948810`) montrent que les associations couleur-émotion dépendent du contexte de tâche, de la langue et de la géographie ; de même « 60-30-10 » est un choix `[N5]`, pas une règle scientifique.
- **Règle pratique (`[COL-03..04]` `[N1]`/`[N4]`)** : séparer tokens de marque, sémantique et surface ; calibrer en `oklch()` avec repli sRGB ; toujours doubler la couleur par icône/texte (`WCAG 1.4.1`) et vérifier contrastes (`>= 4,5:1` / `>= 3:1`) + simulation de daltonisme.
