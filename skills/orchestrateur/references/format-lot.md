# Format d'un lot (`lots/NN-nom.md`)

Un lot doit se comprendre seul : le petit modèle n'a que ce fichier, le skill nommé et les fiches citées.

```
---
id: 04
titre: Navigation principale
skill: ux-forms-navigation
refs: []
depend_de: [01]
parallele: true
fichiers_ecrits: [src/partials/nav.html, src/styles/nav.css]
modele: petit
---
Objectif : <1 à 2 phrases>
Contexte minimal : <extraits copiés de spec.md, 5 à 15 lignes>
À lire : <fiches nommées du skill, 3 au plus>
Réussite :
- [ ] <critère vérifiable>
- [ ] <commande de contrôle du projet, ex. `npm test`> sans erreur
Hors périmètre : <ce que le lot ne touche pas>
Si bloqué : écrire BLOQUE.md et s'arrêter.
```

## Champs

| Champ | Règle |
| --- | --- |
| `id` | Deux chiffres, unique, croissant |
| `skill` | Un seul, nom d'un dossier de `skills/` ; `AUCUN` si rien ne convient (remonte au modèle fort) |
| `refs` | 3 briques au plus d'un catalogue de composants du projet (identifiants, sans chemin absolu) ; `[]` s'il n'y en a pas |
| `depend_de` | Liste d'`id`, vide si le lot peut démarrer ; pas de cycle |
| `parallele` | `true` = marque `[P]`, le lot peut tourner en même temps qu'un autre |
| `fichiers_ecrits` | 1 à 5 chemins relatifs ; sert à détecter les collisions |
| `modele` | `petit` par défaut ; `fort` pour goût, juridique, risque, ou si le petit modèle a déjà échoué |

## Règles de découpage

1. Un livrable, un skill. Si deux skills se disputent, couper en deux lots.
2. Deux lots sans lien de dépendance ne doivent pas écrire le même fichier. Sinon, ajouter une dépendance ou fusionner.
3. Le contexte est copié, pas pointé. Le petit modèle ne lit ni la suite entière ni le brief.
4. Les critères sont exécutables quand c'est possible : commande, test, mesure.
5. Un lot qui touche à la production ou à un paiement n'est jamais confié seul à un petit modèle.
6. Ordonner par story, pas par couche : finir une story visible avant d'en ouvrir une autre. Citer ses critères (`US-01.AC2`) dans « Réussite ». Le dernier lot d'une story dépend des autres et les vérifie ensemble, en général avec `qa-perf-observability`.
7. `INDEX.md` résume : vague, id, titre, skill, modèle, `[P]`. Il est généré par `check_lots.py --index`.
