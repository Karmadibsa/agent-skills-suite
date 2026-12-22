---
title: Guide question → graphique → composant
issue: "#5"
---

# Arbre de décision : de la question métier au graphique

Ne jamais choisir un graphique pour sa variété visuelle. Partir de la question que l'utilisateur doit résoudre d'un coup d'œil, puis sélectionner l'encodage visuel le plus fidèle (Cleveland & McGill : position sur échelle commune > longueur > pente/angle > aire).

## Tableau question → graphique → composant

C'est la matrice unique du skill. La colonne « composant » désigne des démos de `website/composants/` dans le dépôt de la suite ; hors du dépôt, l'ignorer.

| Question métier de l'utilisateur | Visualisation adaptée | Piège à éviter | Composant de référence |
|---|---|---|---|
| **« Combien sommes-nous aujourd'hui et dans quel sens ça bouge ? »** | Tuile KPI (`kpi-tile`) : valeur nette, unité, delta, période de référence et contexte | Chiffre isolé sans période ni référence (« +12 % » par rapport à quoi ?) | `website/composants/kpi-tile/` |
| **« Sommes-nous dans la cible ou en zone critique ? »** | Graphique en balle (`bullet-chart`) : valeur vs cible + plages qualitatives en fond | Jauge demi-cercle encombrante et pauvre en comparaison multi-lignes | `website/composants/bullet-chart/` |
| **« Qui pèse le plus dans le classement ? »** | Barres horizontales ou verticales (`bar-chart`) avec ligne de base à zéro | Camembert / donut dès > 3–4 catégories ou écarts faibles | `website/composants/bar-chart/` |
| **« Quelle est la tendance dans le temps ? »** | Courbe temporelle (`line-chart`) à pas régulier et axes datés lisibles | Courbe sur des catégories non ordonnées ou échelle Y tronquée sans marque | `website/composants/line-chart/` |
| **« Où part l'argent, l'énergie ou le trafic entre deux étapes ? »** | Diagramme de flux (`sankey-diagram`) ou cascade (fiche 10) | Tableau croisé illisible quand le volume compte autant que les étapes | `website/composants/sankey-diagram/` |
| **« Quelle part d'un objectif individuel est accomplie ? »** | Anneau de progression (`progress-rings`) limité à 1–3 anneaux avec valeur chiffrée au centre | Plus de 3 anneaux concentriques ou absence de valeur textuelle | `website/composants/progress-rings/` |
| **« Le service a-t-il été fiable ces dernières semaines ? »** | Frise d'historique d'état (`status-history`) : états discrets horodatés + détail au focus | Moyenne « 99,9 % » seule qui cache trois pannes longues | `website/composants/status-history/` |
| **« Que se passe-t-il si je fais varier ce paramètre ? »** | Curseur de simulation (`what-if-slider`) avec recalcul immédiat et scénario de base visible | Formulaire figé avec bouton « Calculer » sans point de comparaison | `website/composants/what-if-slider/` |
| **« Quelle valeur exacte, ou plusieurs mesures par ligne ? »** | Tableau (fiche 09 §4) | Graphique choisi alors qu'on vient lire ou chercher une ligne | — |
| **« Comment les valeurs se répartissent-elles ? »** | Histogramme (tranches annoncées) ou boîte à moustaches | Moyenne seule | — |
| **« Deux mesures vont-elles ensemble ? »** | Nuage de points, effectif annoncé | Présenter un lien comme une cause (fiche 13) | — |
| **« De quoi est fait le total, et comment change-t-il ? »** | Barres empilées (peu de segments) | Comparer des segments sans base commune : préférer des petits graphiques | — |
| **« Où perd-on des gens entre les étapes ? »** | Barres par étape avec taux de passage | Étapes qui ne portent pas sur les mêmes personnes | — |
| **« Les chiffres affichés sont-ils à jour ? »** | Témoin de fraîcheur (`data-freshness`) : horodatage exact, statut et action de rafraîchissement | Laisser croire à du temps réel sur un export vieux de 6 heures | `website/composants/data-freshness/` |

## Règles transversales de lecture

1. **Ligne de base à zéro pour les barres** : toute longueur encodée en barre doit démarrer à `0` ; si les écarts sont serrés autour d'une valeur élevée, basculer sur une courbe ou une cascade annotée (fiche 10).
2. **Direct-labeling avant légende déportée** : quand il y a 1 à 3 séries, placer l'étiquette au bout de la courbe ou sur la barre pour supprimer les allers-retours oculaires.
3. **Triple codage des états** : dans une frise ou un seuil critique, ne jamais compter uniquement sur vert/rouge (ajouter icône, motif ou texte d'état).
4. **Formatage cohérent des unités** : aligner les nombres à droite en tableau (`tabular-nums`), afficher explicitement l'unité (`€`, `%`, `ms`) et borner la précision à ce qui change la décision.

## Erreurs fréquentes des agents

- **Chiffres non questionnés avant affichage [N6]** : avant de retenir une statistique ou un KPI, écrire pour chacun « **compare quoi / comparaison juste ou biaisée / à quoi ça sert** ». Écarter les moyennes qui mélangent des activités ou versions différentes ; pour un suivi temporel d'épreuve ou de tâche, afficher l'écart réel en minutes et secondes (`mm:ss`) plutôt qu'un pourcentage trompeur.
- **Camembert à 8 parts** : impossible à comparer à l'œil ; convertir en barres horizontales triées par valeur décroissante.
- **Double axe Y sans justification** : crée des croisements visuels trompeurs ; séparer en deux graphiques empilés partageant le même axe X.
- **Dégradés décoratifs et ombres sur les barres SVG** : nuisent à la lecture nette du sommet de barre et à la lisibilité sur fond clair/sombre.
- **Absence d'état vide ou de fraîcheur** : un graphique vide sans explication ressemble à un bogue réseau (associer `empty-state` et `data-freshness`).
