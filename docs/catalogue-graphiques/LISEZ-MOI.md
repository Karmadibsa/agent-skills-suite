# Catalogue des graphiques

Index « quelle question pose-t-on ? → quel graphique ? ». Source machine : `graphiques.jsonl` (une ligne par besoin). Les 29 besoins sont couverts par des composants de `website/composants/` (famille « Comprendre une donnée »). Carte : version « en tuiles » (schématique), pas de frontières réelles. Liste extensible : ajouter une ligne, puis lancer `python scripts/check_graphiques.py`.

## Règles d'accessibilité communes (à exiger de chaque graphique)
1. **Alternative textuelle** : un résumé d'une phrase (`aria-label` ou légende) donnant le message, pas seulement le type.
2. **Données en tableau** : chaque graphique a une vue tableau (ou `<table>` masquée visuellement) avec les mêmes valeurs.
3. **Jamais la couleur seule** : formes, motifs ou étiquettes directes ; contraste ≥ 3:1 pour les marques, 4,5:1 pour le texte.
4. **Clavier** : tout élément interactif atteignable et décrit ; l'infobulle apparaît aussi au focus.
5. **Mouvement réduit** : animations coupées avec `prefers-reduced-motion`.
6. **Téléphone** : lisible à 360 px, cibles tactiles ≥ 44 px, sinon bascule vers le tableau.
7. **Axe de départ honnête** : barres à zéro, échelles annoncées, source et date visibles.

## Pour étoffer
Ajouter une ligne dans `graphiques.jsonl` (statut `a-creer` tant que le composant n'existe pas), puis créer le composant dans `website/composants/` selon le format du catalogue et les 7 règles ci-dessus. Pistes restantes : carte aux frontières réelles, diagramme radar, graphique en bulles, cartes de chaleur croisées.
