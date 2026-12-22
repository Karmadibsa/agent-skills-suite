# 07 — Motifs génériques et mauvaises réponses courantes

Une page « fait IA » quand elle répète des solutions toutes faites sans lien avec le sujet. **Un motif n'est pas mauvais en soi : il devient un défaut quand rien ne le justifie.** Signatures visibles et seuils : fiche 15. Largeur : fiche 14. Code : fiche 17.

## 1. Quatre questions avant de retirer quoi que ce soit

1. Que cherche la personne ici ?
2. Cet élément l'aide-t-il à comprendre, choisir, agir ou revenir ?
3. La charte du projet l'a-t-elle voulu ?
4. Si je l'enlève, par quoi la fonction est-elle portée ?

Sans la quatrième réponse, on obtient une page vide au lieu d'une page juste.

## 2. Structure et parcours

| Motif | Problème | Mieux | Exception |
| --- | --- | --- | --- |
| Cartes partout, cartes dans des cartes | Tout a le même poids | Espace, alignement, filets ; deux niveaux de surface au plus | Objets différents que l'on compare ou déplace |
| Grille de grandes tuiles pour une liste | Peu d'information, lecture en zigzag | Liste ou tableau | Le visuel sert à choisir |
| Rangée d'indicateurs en haut par habitude | Aucune décision derrière | Ce qui demande une action, puis les chiffres utiles | Surveillance dont ces chiffres sont le sujet |
| Colonne étroite centrée sur grand écran | Vide sans fonction | Composition sur la largeur, texte limité dans sa colonne | Lecture longue, formulaire court |
| Grand bandeau de bienvenue dans un outil | Le travail commence plus bas | Titre compact et état du travail | Première visite sans aucune donnée |
| Visite guidée bloquante | On oublie avant d'en avoir besoin | Aide au moment utile, exemple prêt | Risque réel à expliquer avant d'agir |
| Fenêtre sur fenêtre | On ne sait plus où l'on est | Page, étape ou panneau unique | Alerte critique courte |
| Même modèle pour tous les métiers | Le produit pourrait être un autre | Partir de l'objet et du geste du métier (fiche 22) | Aucune |

## 3. Actions et retours

| Motif | Mieux | Exception |
| --- | --- | --- |
| « Êtes-vous sûr ? » à chaque geste | Agir, puis permettre d'annuler | Suppression définitive, argent, santé : confirmer en nommant l'objet |
| Bouton désactivé sans explication | Bouton actif et erreurs claires, ou raison visible à côté | Aucune |
| Icône seule ambiguë, action visible au survol seulement | Mot visible, accès au doigt et au clavier | Convention connue, avec un nom accessible (fiche 13) |
| Faux succès, faux lien, faux chargement | Dire l'état réel | Aucune |
| Liste vide sans issue | Dire pourquoi, proposer la suite | Aucune |
| Contenu qui saute au chargement | Réserver la place | Aucune |
| Défilement détourné | Défilement natif | Scène courte, réversible, qui ne bloque pas |
| Urgence inventée, refus caché | Choix équitables | Aucune |

## 4. Apparence

- Palette violet, indigo ou cyan sans raison de marque ; halos et taches floues ; titre en dégradé.
- Verre dépoli sur des panneaux qui ne flottent sur rien.
- Petit sur-titre en capitales au-dessus de chaque titre.
- Trois cartes avec une icône dans un carré arrondi.
- Ombre et contour sur chaque bloc.
- Capsules identiques pour les actions, les filtres et les états.
- Fond sombre et police à chasse fixe pour « faire technique ».

Corriger une palette ne suffit pas si la structure reste celle du modèle.

## 5. Textes et données

- Remplacer « Boostez votre productivité » par ce que la personne pourra faire.
- Supprimer un sous-titre qui répète son titre.
- Pas d'emoji à la place d'une icône d'interface.
- Aucun avis, logo, chiffre ou client inventé. Donnée d'exemple : la dire fictive.
- Essayer des contenus réels : nom très long, zéro, une seule ligne, mille lignes, donnée manquante.
- Garder les mots du propriétaire. Une tournure personnelle vaut mieux qu'une phrase lisse.

## 6. Retirer les cartes sans aplatir

**Par défaut, pas de carte.** Un cadre se mérite : l'objet se déplace, se sélectionne, se compare à ses voisins ou flotte au-dessus du reste. Pour chaque cadre, se demander ce qu'on perd en l'enlevant. Rien : l'enlever.

| Contenu | Au lieu d'une carte |
| --- | --- |
| Suite d'éléments du même genre | Liste à filets, l'information clé alignée à droite |
| Chiffres clés | Une ligne de chiffres sans cadre, le principal nettement plus grand |
| Section d'une page | Titre, espace au-dessus deux fois plus grand qu'en dessous |
| Réglages | Rangées libellé et contrôle, groupées sous un titre |
| Message ou aide | Texte à sa place, trait à gauche si besoin |
| Élément le plus important | Taille et place, pas un cadre de plus |


Retour terrain LunAndRun, novembre 2026 [N3]. Quand on retire des cartes : un fond légèrement teinté, des zones claires avec un titre et un filet, jamais une zone dans une zone, une barre latérale sur son propre fond. Sur une capture réduite à 25 %, chaque zone doit se repérer.

## 7. Bloc court pour les règles d'un projet

À adapter, puis coller dans `AGENTS.md` ou `CLAUDE.md`. Retirer les lignes que la charte contredit.

```markdown
## Interface
- Partir de la tâche et d'un contenu réel. Structure avant décoration.
- Suivre la charte du projet : <chemin>. Aucune couleur ni taille en dur.
- Espace et alignement avant cadres. Ombre seulement pour ce qui flotte.
- Prévoir vide, chargement, erreur, contenu long et retour.
- Annuler plutôt que confirmer quand l'action est réversible.
- WCAG 2.2 AA, clavier, zoom 200 %, mouvement réduit.
- Aucun avis, chiffre, logo ou résultat inventé.
- Avant livraison : captures 1440 et 375 px regardées en entier, détecteurs lancés.
```

## 8. Auditer une interface existante

1. Essayer le parcours avant de juger l'apparence.
2. Lancer `code_check.mjs` et `slop_check.mjs`. Un signal demande un regard, pas une correction automatique.
3. Pour chaque constat : endroit, preuve, effet sur la personne, gravité, correction la plus petite.
4. Dire aussi ce qui est réussi et doit rester.
5. **Pas de note sur 100.** Elle cache un défaut grave derrière une moyenne.
