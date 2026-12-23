# 06 — Cadre d'une direction artistique, logo et références

Une bonne direction se reconnaît sans logo et reste lisible dans tous les états. Elle vient du sujet, pas d'une liste d'effets « premium ». Trouver l'idée : fiche 07. Composer et critiquer : fiche 08. Styles précis : fiches 10 et 12.

Les valeurs ci-dessous sont des points de départ [N5]. La charte du projet passe avant. L'accessibilité [N1] passe avant tout.

## 1. Ce que la charte doit fixer

| Sujet | Décision à écrire | Erreur courante |
| --- | --- | --- |
| Idée | Un mot, un objet ou un geste du métier, et le procédé visuel qui en vient | Un adjectif : « moderne », « premium » |
| Typographie | Une voix pour les titres, une pour la lecture, avec un vrai exemple | Choisir la police à la mode |
| Couleur | Rôle de chaque teinte, neutres, états, thèmes | Accent vif partout |
| Forme | Angles, traits, découpes, et la raison | Même arrondi sur tout |
| Matière et lumière | D'où vient la lumière, quels objets flottent | Ombre et verre sans calque |
| Image | Sujet, cadrage, lumière, traitement, droits | Banque d'images interchangeable |
| Densité | Aérée, normale ou serrée selon l'usage | Grand vide dans un outil de travail |
| Mouvement | Ce qui bouge, pourquoi, version immobile | Tout apparaît au défilement |
| Ton | Mots choisis, mots évités | Phrases de publicité |

## 2. Rendre l'ensemble cohérent

- **Espacement** : une échelle courte et régulière. Une base de 4 ou 8 px aide, mais un ajustement optique d'un pixel est permis et parfois nécessaire.
- **Rayons imbriqués** : rayon intérieur = rayon extérieur moins la marge, sans passer sous zéro. Des angles droits partout sont aussi un choix.
- **Surfaces** : deux niveaux au plus dans la page. Ajouter une ombre seulement à ce qui passe au-dessus : menu, fenêtre, objet déplacé.
- **Ombre** : une seule source de lumière, une ombre de contact courte et une plus large, teintées par le fond.
- **Verre** : réservé à une couche mobile au-dessus d'un contenu. Vérifier le texte sur le pire fond possible, et prévoir un fond plein si l'effet est absent.
- **Superposition** : nommer les niveaux (`page`, `collant`, `menu`, `fenêtre`, `message`) dans des variables. Préférer `<dialog>` et l'attribut `popover`, gérés par le navigateur, à une course aux grands `z-index`.
- **Texte** : pas d'opacité pour faire du texte secondaire. Choisir une vraie couleur et mesurer son contraste.
- **Grands titres** : resserrer légèrement, à l'œil. Petites capitales : desserrer un peu, et rester rare.

## 3. Logo

### Avant de dessiner

Demander si la marque a déjà un logo, un nom déposé ou des couleurs imposées. **Ne jamais inventer un logo pour une marque réelle existante.** Une recherche d'antériorité relève du propriétaire ou d'un professionnel.

### Dessiner

1. Écrire l'idée en une phrase, sans parler de forme.
2. Chercher plusieurs principes : lettre, objet, vide entre deux formes, geste. Pas dix variantes du même.
3. Commencer en noir. La couleur ne sauve pas une forme faible.
4. Corriger à l'œil : un rond doit dépasser légèrement un carré pour paraître de la même taille.
5. Un nom bien dessiné peut suffire. Un symbole n'est pas obligatoire.

Une grille ou le nombre d'or ne rendent pas un logo bon. Les utiliser pour régler, pas pour justifier.

### Éprouver

| Essai | Réussi si |
| --- | --- |
| 16 et 32 px | La forme se reconnaît sans bavure |
| Une seule couleur | Le sens reste, sans dégradé |
| Fond clair, fond sombre, photo | Le poids visuel reste proche |
| Voisins du secteur | On ne le confond pas |
| Souvenir | Quelqu'un en redessine l'idée après quelques secondes. Sans personne : « Non fait » |

### Livrer

Symbole, nom seul, version horizontale, version compacte, une couleur, icône de site. En SVG propre, avec la zone libre autour et la taille minimale. Dire ce qui est interdit : étirer, recolorer, encadrer.

## 4. Références : prendre le principe, pas l'apparence

Un produit connu sert à nommer un comportement. **Copier son apparence donne un clone.** Les produits changent : regarder la version actuelle avant de la citer.

| On cherche | Regarder du côté de | Principe à reprendre | À ne pas copier |
| --- | --- | --- | --- |
| Un travail rapide au clavier | Outils de suivi, lanceurs de commandes | Raccourcis visibles, réponse immédiate | Fond sombre et filets par réflexe |
| Des montants fiables | Outils de paiement et de comptabilité | Alignement, détail accessible depuis le total | Le bleu bancaire |
| Une saisie calme au téléphone | Listes de tâches, carnets | Un geste, une confirmation discrète | Grands arrondis et pastels |
| Un espace de création | Dessin, montage, partition | L'objet d'abord, outils selon la sélection | Barre flottante copiée |
| Une surveillance | Supervision, tableaux de départ | L'écart avant la moyenne | Mur de courbes |
| Une lecture longue | Livre, revue, catalogue | Rythme, notes, respiration | Fond crème et serif automatiques |

Chercher au moins une référence **hors du numérique** : signalétique, emballage, outil, architecture, formulaire papier.

## 5. Portfolio de candidat

Un portfolio pour un recruteur ou une école n'est pas une page de freelance [N3].

- **Actions selon la situation.** Emploi ou alternance : « Télécharger le CV », « Voir mon parcours », « Me contacter pour une alternance ». « Demander un devis » seulement pour une activité indépendante réelle.
- **CV accessible en haut et en bas.** Même chose pour le contact et les profils.
- **Mots de la personne gardés** (`ux-ui-design`, fiche 16).
- **Projets racontés** : problème, rôle exact, difficulté, résultat, ce qui serait refait autrement.
- **Travail d'équipe** : dire sa propre part.

## 6. Contrôle

1. La charte tient-elle en une page, avec une raison par choix ?
2. Logo et nom cachés, reconnaît-on encore ce projet ?
3. La direction tient-elle sur un formulaire, une erreur et une liste vide, pas seulement sur l'accueil ?
4. Contrastes mesurés, thèmes prévus, licences connues ?
5. Les tests visuels éliminatoires de la fiche 08 sont-ils passés sur captures ?
6. Une personne a-t-elle choisi, ou le choix lui a-t-il été clairement délégué ?
