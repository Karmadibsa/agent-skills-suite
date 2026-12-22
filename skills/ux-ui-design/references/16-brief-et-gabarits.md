# 16 — Faire vite et bien : brief en 5 lignes et gabarits

Objectif : sortir une première version qui ne fait pas « générée », sans partir d'une page blanche. Ordre : mode → monde/brief → gabarit → contenu réel → détecteur → corrections.

## 0. Quatre modes selon la surface

Avant d'écrire le brief, fixer le mode dominant de l'écran : il détermine le niveau d'audace visuel autorisé [N5] :

| Mode | Surfaces | Audace attendue | Priorité |
| --- | --- | --- | --- |
| `persuader` | Vitrine, accueil, tarifs, lancement | **Franche** : monde visuel assumé, démonstration en ouverture, contraste fort, une seule audace mémorable | Faire comprendre et ressentir la singularité du produit |
| `opérer` | Outil métier, dashboard, back-office, éditeur | **Retenue et précision** : densité utile, repères stables, zéro distraction gratuite, hiérarchie par alignement et filets | Vitesse et sûreté d'exécution sur des tâches répétées |
| `lire` | Documentation, article, mémoire, rapport | **Calme typographique** : 45–75 car./ligne, marges actives (sommaire, notes), contraste confortable | Confort et continuité de lecture |
| `exposer` | Portfolio, galerie, étude de cas, vitrine éditoriale | **Franche et rythmée** : composition asymétrique, place aux pièces montrées, texte minimal et exact | Mettre l'œuvre au premier plan sans bruit de décor |

Sur une même application, l'accueil est souvent en mode `persuader` et l'espace connecté en mode `opérer` : ne jamais appliquer le niveau d'audace d'une vitrine à un formulaire critique ni l'austérité d'un tableau à une page d'accueil.

## 1. Le brief de direction (à remplir avant de coder)

Cinq lignes, écrites dans la réponse ou dans `docs/spec/`, avant la première ligne de code. Si une ligne reste vide, la poser comme question (au plus 3 questions), sinon choisir et l'annoncer.

```text
1. Mode et tâche n° 1 : <persuader | opérer | lire | exposer> (<vitrine | produit | outil | dashboard | lecture | formulaire>) — l'utilisateur vient pour <action principale>.
2. Matière du sujet : <ce qui est propre à ce produit : photos réelles, données, vocabulaire du métier, objet physique> → la signature visuelle vient de là.
3. Grille à 1440 px : <ex. 12 colonnes, conteneur 1680 px, hero 7/5 | nav 240 + liste 380 + détail fluide> ; part de largeur visée <≥ 75 % | ≥ 90 %>.
4. Typo et couleur : titres <famille>, texte <famille>, accent <une couleur, son rôle>, neutres teintés, clair + sombre.
5. Interdits et preuves : <signatures S1–S35 à éviter en priorité> ; preuves disponibles <réelles et sourcées, ou aucune> ; recette : slop_check 0 « fort » à 1280/1440/1920 + contrôles manuels S13, S15–S17.
```

Exemple rempli :

```text
1. Opérer (outil) — le technicien traite la demande la plus urgente sans quitter la liste.
2. Matière : vocabulaire de l'atelier (cahiers, couture, devis), photos des pièces jointes aux demandes.
3. Grille : nav 232 | liste 380 | détail fluide | infos 300 à partir de 1600 px ; ≥ 90 % de largeur.
4. Titres Bahnschrift (pile locale), texte police système assumée ; accent vert sapin = action et sélection ; clair + sombre.
5. Éviter S3, S8, S9, S18 ; aucune donnée inventée (étiquette « données d'exemple ») ; recette slop_check + clavier.
```

### 1.0 Compter la matière avant de dessiner [N5]

Trois listes courtes, avant la grille. La forme de la page en découle, jamais l'inverse :

- **Réel** : ce que la demande et le projet fournissent (nom, prix, lieux, dates, chiffres sourcés, photos).
- **À montrer** : chaque image et son origine (photo du client, capture du produit qui tourne, composant réel). Une page riche en images ouvre par elles ; une page de mots s'appuie sur la typographie et les faits.
- **Absent** : les preuves qu'on n'a pas (avis, logos, résultats). Elles n'apparaissent nulle part, et aucune section vide ne les attend.

Nommer ensuite ce que le visiteur vient faire (réserver, comparer, s'inscrire, venir sur place) : les sections répondent à ce geste. La suite « ouverture, trois cartes, étapes, bandeau e-mail » n'est pas un plan.

### 1.1 Relire le brief avant de coder : le test du choix par défaut

Une comparaison menée en décembre 2026 (même demande, avec et sans skill de design) a montré qu'un brief rempli trop vite donne une page propre mais interchangeable. Avant de coder, relire chaque ligne du brief et se demander : « aurais-je écrit la même chose pour n'importe quel produit du même type ? » Si oui, la remplacer par un choix tiré de la ligne 2 (matière du sujet), et dire dans la réponse ce qui a changé.

Règles pour que la page ait un caractère :

- **Ouvrir par la chose la plus parlante du sujet.** Le haut de la page montre ce qui n'appartient qu'à ce produit : un petit simulateur, une donnée réelle, un objet du métier. Exemples : pour un service de vélos en libre-service, la disponibilité des stations les plus proches ; pour un outil de devis, un devis qui se calcule pendant qu'on tape. Plutôt qu'un gros chiffre et une grille de cartes de fonctionnalités.
- **Un premier écran léger.** Une idée, une preuve, une action ; le reste descend. Choisir la famille d'ouverture en fiche 25 et garder la signature que le propriétaire aime déjà.
- **Une seule audace.** Un seul élément mémorable (typographie, couleur franche, interaction) ; tout le reste discret.
- **Verrouiller les mots du propriétaire.** Les textes d'identité fournis par le propriétaire (accroche, bio, citations, appels à l'action personnels) restent verrouillés : ne jamais les reformuler silencieusement pour les « rendre plus marketing » (ex. transformer une accroche personnelle en tournure freelance). Toute suggestion doit être marquée **`proposée`** et montrée en **avant / après** pour validation explicite `[N3]`.
- **Se méfier des styles « IA à la mode ».** En plus des signatures de la fiche 15, les rendus générés se regroupent aujourd'hui autour de quelques looks : fond crème + titre à empattements + accent terre cuite ; fond presque noir + un seul accent vert acide ou vermillon ; mise en page façon journal à filets fins ; kit de cartes SaaS identiques à ombre grise ; étiquette en capitales espacées au-dessus de chaque titre. Chacun peut convenir à un brief qui le demande ; il ne doit jamais être un choix par défaut.

## 2. Gabarits prêts à l'emploi (`assets/gabarits/`)

HTML et CSS sans dépendance, un fichier par gabarit, thème clair et sombre (préférence système + bouton qui force `data-theme`), adaptatifs de 320 à 1920 px et au-delà. Les règles d'adaptation sont écrites en tête de chaque fichier. Contenu fictif et photos à remplacer, aucun témoignage ni chiffre de preuve inventé.

| Gabarit | Type déclaré | Structure à 1440 px | Largeur mesurée (1280 / 1440 / 1920) |
| --- | --- | --- | --- |
| `vitrine-editoriale.html` | vitrine | Hero 7/5 avec image débordante, services en liste sous titre collant, étapes sur 4 colonnes, bandeau d'images bord à bord, tableau de tarifs, contact + formulaire | 92 % / 91 % / 88 % |
| `outil-metier.html` | outil | Navigation 232 + liste 380 + détail fluide (+ panneau d'infos 300 dès 1600 px) ; liste seule + onglets en bas sous 760 px | 99 % / 93 % / 100 % |
| `dashboard.html` | dashboard | Résumé sur une ligne d'en-tête, « à traiter » 4 + tendance 8, répartition, tableau pleine largeur ; 3 zones sur une rangée dès 1680 px | 96 % / 96 % / 97 % |
| `page-produit.html` | produit | Galerie 7 colonnes qui déborde à gauche + panneau d'achat collant 5 colonnes, caractéristiques sur 2 colonnes, avis en état vide, produits liés | 90 % / 88 % / 73 % |
| `article-lecture.html` | lecture | Sommaire collant 220 + texte 68 caractères + notes en marge 260, figures qui débordent sur les notes | 66 % / 68 % / 56 % (légitime : type lecture) |
| `page-liens-rencontre.html` | mobile | Colonne unique de liens : deux actions principales en tuiles, QR code plein écran (fiche 21 §5) | pensée pour 375 px, non mesurée |

Résultat du détecteur sur ces gabarits (Exécuté, décembre 2026) : 0 signal « fort », 0 « à vérifier », en clair et en sombre, avec passe mobile à 390 px.

## 3. Utiliser un gabarit

1. Choisir les parties utiles au geste du brief. Si la grille impose une composition interchangeable, garder les fondations techniques et redessiner la structure (fiche 22).
2. Remplacer les jetons `:root` : neutres teintés vers la couleur de marque, un accent, les deux piles de polices (ligne 4). Garder la structure clair/sombre.
3. Remplacer le contenu par le vrai : textes du métier, vraies photos, vraies données. Garder les états vides tant qu'une donnée manque.
4. Adapter la grille (ligne 3) sans repasser sous les seuils de la fiche 14.
5. Supprimer ce qui ne sert pas plutôt que d'ajouter ; ne pas rajouter de cartes, d'ombres, de badges ou d'icônes décoratives.
6. Lancer `node scripts/slop_check.mjs page.html --mobile` puis les contrôles manuels de la fiche 15.
7. Dans un framework (React, Vue, Svelte…), reprendre les jetons et la grille dans le système existant du projet ; ne pas importer le fichier tel quel.

## 4. Règles communes aux gabarits

- Jetons de couleur en OKLCH sur `:root`, redéfinis pour le sombre sous `@media (prefers-color-scheme: dark)` (garde `:root:not([data-theme="light"])`) et sous `:root[data-theme="dark"]`.
- Deux niveaux de surface au plus ; filets de 1 px ; aucune ombre hors calque réel.
- Contraste texte ≥ 4,5:1 dans les deux thèmes (vérifié par le détecteur).
- Cibles d'au moins 40–44 px, focus visible 2 px, lien d'évitement, régions nommées.
- `font-variant-numeric: tabular-nums` seulement dans les colonnes de chiffres et les heures alignées, pas dans le texte courant.
- Pas d'animation d'entrée ; retour d'appui `scale(0.97)` désactivé en mouvement réduit.
- Jamais de carte imbriquée dans une carte (`S18`) ni de double menu en deux colonnes : 1 seul niveau bordé au maximum, 1 à 2 zones lisibles par défaut en mode `opérer` (3 colonnes réservées aux outils experts liste+détail+inspecteur >= 1440 px).
- Sur un écran mobile d'action (minuteur, lecteur, séance en cours) comme sur une vue de suivi personnel, faire tenir l'information vitale et l'action n° 1 au-dessus de la ligne de flottaison (`100dvh` sur mobile) sans scroll imposé.
- Utiliser des icônes SVG inline + `aria-label` pour les commandes utilitaires d'en-tête et de transport (`Passer`, `Suivant`, `Pause`, `Lecture`, `Son`, `Fermer`, `S27`).
- Contrôler le contenu long à 320 et 375 px. Corriger sa largeur intrinsèque ou ses retours à la ligne. Ne jamais masquer un débordement fonctionnel sur `body`.

## Sources et crédits

- §0 (quatre modes de surface) et principe du simulateur en haut de page : idées reformulées d'Impeccable (Paul Bakaus, https://github.com/pbakaus/impeccable, licence Apache 2.0) lors de la comparaison du 6 décembre 2026 ; aucun texte ni code repris.
- §1.1 : inspiré du skill `frontend-design` d'Anthropic (dépôt public `anthropics/skills`, licence Apache 2.0) : relecture du plan contre le choix par défaut, ouverture par l'élément caractéristique du sujet, une seule audace, liste des looks générés fréquents. Idées reformulées en français, aucun texte repris.
