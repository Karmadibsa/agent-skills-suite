# Catalogue des graphiques

Index « quelle question pose-t-on ? → quel graphique ? ». Source machine : `graphiques.jsonl` (une ligne par besoin). 20 besoins sont déjà couverts par des composants de `website/composants/` (famille « Comprendre une donnée »), 9 restent à créer. Liste extensible : ajouter une ligne, puis lancer `python scripts/check_graphiques.py`.

## Règles d'accessibilité communes (à exiger de chaque graphique)
1. **Alternative textuelle** : un résumé d'une phrase (`aria-label` ou légende) donnant le message, pas seulement le type.
2. **Données en tableau** : chaque graphique a une vue tableau (ou `<table>` masquée visuellement) avec les mêmes valeurs.
3. **Jamais la couleur seule** : formes, motifs ou étiquettes directes ; contraste ≥ 3:1 pour les marques, 4,5:1 pour le texte.
4. **Clavier** : tout élément interactif atteignable et décrit ; l'infobulle apparaît aussi au focus.
5. **Mouvement réduit** : animations coupées avec `prefers-reduced-motion`.
6. **Téléphone** : lisible à 360 px, cibles tactiles ≥ 44 px, sinon bascule vers le tableau.
7. **Axe de départ honnête** : barres à zéro, échelles annoncées, source et date visibles.

## À créer (priorité suggérée)
Histogramme et nuage de points d'abord (les plus demandés dans les rapports), puis anneau, aire, jauge ; carte, Gantt et réseau en dernier (coût élevé). Chaque nouveau graphique suit le format de fiche de `website/composants/` et respecte les 7 règles ci-dessus.
