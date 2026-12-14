# 05 — Trouver un composant à partir d’une question

Pour une demande de conseil, nommer le geste qui lève l’incertitude et la solution la plus simple. Ces repères restent utilisables si le site de la suite n’est pas installé. Dans le dépôt, ouvrir la fiche correspondante dans `website/composants/catalog.js` puis le dossier portant son identifiant. Sur le site, utiliser `/composants/#identifiant`. Les démos utilisent des données d’exemple.

| Question de l’utilisateur | Point de départ | Si la contrainte change |
| --- | --- | --- |
| Ces deux places sont-elles voisines ? | `seat-map` conserve rangées et allée, y compris au toucher. | Si seul le nombre compte, un sélecteur de quantité suffit. Pour une salle immense, commencer par la zone et proposer une liste équivalente. |
| Quelles quantités pour huit personnes ? | `batch-scale` recalcule chaque ligne depuis la quantité unitaire et annonce le total. | Si une valeur varie par seuil, expliciter la règle. Pour une projection dans le temps, voir `what-if-slider`. |
| Est-ce que j’arrive à temps ? | `transfer-margin` expose le temps incompressible et la marge après simulation. | Pour des dizaines d’étapes non simulées, explorer `project-timeline`. Garder les heures accessibles en texte. |
| Quel calque produit cette forme ? | `ink-proof` active les passes séparément avec des boutons à état. | Pour des versions successives d’un texte, `version-diff` conserve les lignes. Pour une image unique, une légende suffit. |
| Que reste-t-il à traiter ? | `filter-chips` réduit une liste, `kanban-board` montre les passages entre statuts. | Si l’utilisateur revient souvent sur un dossier, conserver filtres et position de retour. Une action par menu doit remplacer le glissement sur mobile. |
| Pourquoi ce montant ? | `total-breakdown` détaille les parts, `waterfall-chart` explique le passage d’un solde à l’autre. | Une seule contribution gagne à être écrite directement avec son signe et son unité. |
| Puis-je me fier à cette valeur ? | `data-freshness` situe la dernière mesure. `status-history` montre les changements de statut. | Si l’heure est inconnue, l’indiquer. Une couleur verte seule ne démontre rien. |
| Comment revenir à mon passage ? | `reading-map` relie les parties du texte. `reading-progress` situe l’avancement. | Pour un texte court, garder les titres. Sur mobile, le sommaire doit pouvoir rendre le focus au passage choisi. |
| Comment réparer une fausse manipulation ? | `snackbar-undo` si la restauration est réelle et disponible. | Si l’action est irréversible, présenter sa conséquence avant validation. Garder les erreurs bloquantes dans la page. |

## Sélection avant intégration

Depuis le dossier du skill, `python scripts/chercher.py "objectif trimestriel" --limite 2` renvoie des candidats, leurs usages et leurs limites. Ajouter `--famille "Comprendre une donnée"` pour restreindre le périmètre et `--json` pour voir notamment les interactions clavier, le mouvement réduit et les synonymes. Sans Python, rechercher le nom ou le geste dans `assets/catalogue.jsonl`, une fiche par ligne. L’index est généré depuis le catalogue de la suite. Il ne contient pas les sources exécutables des composants.

La recherche rapproche des mots et quelques synonymes. Les résultats marqués `atelier` proviennent de `assets/scenes.json`. Ils indiquent une démonstration locale, à distinguer d’un composant publié. Essayer « liquid glass » pour la lentille qui courbe une image et « metaballs » pour le menu dont les boutons fusionnent. Vérifier la décision réelle, les contre-indications et les données nécessaires avant de recommander le résultat. Si rien ne correspond, proposer une solution native ou une piste de la fiche 06 clairement désignée comme telle.

- Essayer d’abord la solution native. Si le composant n’ajoute aucune information ou capacité, l’écarter.
- Garder le contrat du projet. Distinguer une sélection locale d’une réservation confirmée, une simulation d’une mesure et une préférence visuelle d’une contrainte métier.
- Tester l’état opposé à la démo, par exemple salle complète, dernière place désélectionnée, quantité minimale, marge nulle ou papier nu. Vérifier ce qui reste lisible sur petit écran et annoncé au clavier.
- Pour une nouvelle entrée, décrire la différence avec sa voisine la plus proche en termes de décision. Une nouvelle palette se règle dans le studio de styles.
