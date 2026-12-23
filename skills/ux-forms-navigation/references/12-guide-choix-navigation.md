---
title: Guide de décision navigation
issue: "#4"
---

# Arbre de décision : choisir la bonne navigation

Une interface échoue rarement par manque de boutons, mais souvent par empilement de niveaux de navigation redondants. Ce guide tranche quel patron utiliser selon la structure du produit, l'appareil et le nombre de destinations.

## Matrice de choix

Les noms de la dernière colonne désignent des démos de `website/composants/` dans le dépôt de la suite ; hors du dépôt, les ignorer.

| Patron | Quand l'utiliser | Seuils & limites | Composant de référence |
|---|---|---|---|
| **Barre latérale fixe (`app-shell`)** | Application de travail desktop ou back-office avec 4 à 9 sections persistantes de même rang | Max 2 niveaux ; repliable sous 768 px ; éviter un second menu latéral interne | `collapsible-sidebar` |
| **Barre haute horizontale (topbar)** | Site éditorial, outil simple à 3–5 entrées ou compagnon d'une vue plein écran | 5 à 7 items max ; pas de libellés sur 2 lignes | `mega-menu` si beaucoup de pages, sinon aucun |
| **Barre basse mobile (`bottom-tab-bar`)** | Application mobile ou PWA à usage fréquent à une main | 3 à 5 destinations max ; icône + label lisible ; >= 44×44 px ; pas de menu hamburger pour les vues principales | `bottom-tab-bar` |
| **Onglets (`tabs`)** | Sous-vues d'un même objet ou dossier, sans changement de contexte global | 2 à 5 onglets max ; 1 ligne ; conserver le titre parent visible | `sliding-tab-indicator` |
| **Contrôle segmenté (`segmented-control`)** | Bascule exclusive entre 2 à 4 modes d'affichage d'un même jeu de données (ex. Jour / Semaine / Mois, Liste / Grille) | 2 à 4 options courtes (1–2 mots) ; jamais pour naviguer vers une autre page | `segmented-control` |
| **Fil d'Ariane (`breadcrumbs`)** | Arborescence profonde (>= 3 niveaux : catalogue, paramètres imbriqués, dossiers) | Toujours cliquable sauf le nœud courant ; complète la navigation, ne la remplace pas | aucun, liens natifs dans une liste ordonnée |
| **Palette de commandes (`command-palette`)** | Outil expert ou dense avec > 15 actions/pages récurrentes au clavier (`Cmd/Ctrl+K`) | Accélérateur uniquement : toute action critique doit rester accessible à la souris/tactile | `command-palette` |
| **Stepper (`stepper-progress`)** | Parcours linéaire ordonné (inscription, checkout, configuration en étapes dépendantes) | 3 à 6 étapes ; afficher étape courante et retour arrière sans perte de saisie | `stepper` |

## Règles de tranche rapide

1. **Ne jamais empiler 3 barres fixes** : barre latérale, barre haute et rangée d'onglets repoussent le travail et se concurrencent. Deux niveaux visibles au plus.
2. **Ne pas confondre `tabs` et `segmented-control`** : un onglet découpe un écran ou un objet en sections ; un contrôle segmenté bascule la vue ou le filtre d'un bloc précis sans recharger l'écran.
3. **Mobile ≠ desktop rétréci** : si l'usage est quotidien sur téléphone, remplacer la barre latérale par une `bottom-tab-bar` de 3–5 entrées et placer l'action primaire dans la zone du pouce (fiche 05).
4. **Pagination vs flux continu (`pagination`)** : préférer une pagination explicite pour les tables de gestion et résultats retrouvables (permet de mémoriser une position et d'atteindre le pied de page).

## Erreurs fréquentes et contre-exemples

- **Menu hamburger sur desktop** : masque la structure de l'outil alors que la largeur est disponible ; coûte 1 clic + repérage à chaque changement de section.
- **Tiroir latéral + onglets + filtres empilés** : crée un « écran dans l'écran » étroit ; déplacer les filtres secondaires dans la barre d'outils du contenu.
- **Contrôle segmenté à 6 options** : déborde sur 375 px et devient illisible ; au-delà de 4 options, passer à un `select` ou des filtres en puces.
- **Stepper utilisé pour un simple formulaire court** : en dessous de 5 champs, un écran unique bien groupé est plus rapide que 3 étapes artificielles.
