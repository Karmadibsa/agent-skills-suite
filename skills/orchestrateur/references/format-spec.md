# Format du cahier des charges (`spec.md`)

Une page au maximum. Si `product-spec-docs` a produit un brief, l'extraire ici sans le réécrire ; adapter les lignes propres aux sites (pages, registre, briques) ou les supprimer pour un module ou un outil. Écrit une seule fois par le modèle fort ; chaque lot en recopie seulement les extraits utiles.

```
# Spec : <nom du site ou du projet>
Brief : <1 à 3 lignes du responsable, telles quelles>
Objectif : <1 ligne>
Public : <1 ligne>
Pages : <liste>
Registre visuel : <choisi, pourquoi, 1 ligne>
Briques retenues : nav-… / hero-… / footer-… (identifiants du catalogue du projet, sinon « aucun »)
Données et légal : <formulaires, cookies, mentions : valeur ou « À FOURNIR »>
Contraintes : accessibilité AA, budget, hébergement, délai
Critères de réussite globaux : <3 à 6, mesurables>
Questions ouvertes : <3 au plus, chacune avec recommandation>
```

## Règles

- Déduire d'abord du dépôt ou d'une spécification existante ; au plus 3 questions au responsable (sans cumuler avec `start-here`), posées une par une, chacune en fiche de décision (voir `relais.md`). Ce que la documentation ou une checklist tranche n'est pas une question.
- Tout champ inconnu s'écrit « À FOURNIR ». On n'invente ni raison sociale, ni SIRET, ni avis clients, ni chiffre.
- Registre visuel : standardiser la méthode, pas le rendu. Pas de glassmorphism par défaut, pas de site générique ; le choix est motivé par le public et l'objectif.
- Critères mesurables : « réservation faite au clavier sans blocage », « 0 champ légal vide », pas « beau » ni « rapide ».
- `plan.md` (étape 2) liste seulement les décisions techniques et les briques ouvertes ensuite : pile, structure des dossiers, briques du catalogue, ordre des grandes parties.
