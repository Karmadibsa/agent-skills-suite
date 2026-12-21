# 27 — Du besoin aux pages : le chemin et les squelettes

À charger pour un site, une application ou un module neuf, ou pour revoir la structure d'un produit. Pas pour une retouche.

Un **squelette** dit quelles pages existent, à quoi elles servent et où va l'information. Il ne contient ni couleur, ni police, ni animation. C'est un point de départ à modifier, jamais un modèle à remplir.

## 1. L'ordre des étapes

| Étape | On décide | Où c'est expliqué | Fini quand |
| --- | --- | --- | --- |
| 1. Besoin | Qui, quelle situation, quel résultat | `project-discovery-validation` | Le problème est écrit sans parler de solution |
| 2. Règles | Ce qui est dedans, dehors, vérifiable | `product-spec-docs` | Les critères se contrôlent par oui ou non |
| 3. Arborescence | Les pages, leur parent, leur nom | `ux-forms-navigation`, fiche 14 | Chaque page sert un besoin et mène quelque part |
| 4. Squelette | Coquille, place de l'information, parcours | Cette fiche | Deux options comparées, une choisie avec sa raison |
| 5. États | Vide, erreur, hors ligne, refus, reprise | Fiche 26 | Chaque état est prévu ou écarté avec une raison |
| 6. Identité | Caractère, couleurs, typographie, matière | `ux-art-direction` | Une direction est choisie sur une vraie page |
| 7. Composition | Le geste propre à ce produit | Fiches 16, 22, 25 | La page ne conviendrait pas à un concurrent |
| 8. Pièces et mouvement | Composants, transitions | `ux-component-library`, `ux-motion-design` | Chaque pièce sert une action |
| 9. Réalisation | Petits lots, une story complète à la fois | `orchestrateur` | Le dernier lot de la story est vérifié |
| 10. Contrôle | Rendu, accessibilité, vitesse, droit, mise en ligne | Portes 2 à 6 de `start-here` | Les points bloquants ont une preuve |

**Entrer au bon endroit.** Une seule page demandée : étapes 4 à 8, en quelques minutes. Projet existant : partir de ce qui marche. Une étape déjà décidée n'est pas refaite.

**Revenir en arrière est normal.** Si la maquette montre qu'une page ne sert à rien, corriger l'arborescence.

## 2. Choisir un squelette

Le catalogue compte 24 squelettes : sites publics, administration, applications, mobile.

```bash
python scripts/squelettes.py chercher "réserver un créneau"
python scripts/squelettes.py comparer reservation calendrier
python scripts/squelettes.py montrer reservation
```

1. Chercher avec les mots du besoin, pas avec un type de site.
2. Lire la ligne « Éviter si ». Un squelette voisin convient souvent mieux.
3. En comparer **deux ou trois** sur la même tâche : nombre de gestes, retours, ce qui reste visible.
4. Donner une recommandation et sa raison, en une phrase.
5. Retirer les pages inutiles. Un petit site peut tenir sur une page.

Rien ne correspond ? Ne pas forcer. Partir des douze gabarits de page, comme `liste-detail`, `espace` ou `pilotage`.

Python absent : lire `assets/squelettes/catalogue.json`, en ouvrant seulement les entrées utiles.

## 3. Dessiner en gris, puis assembler

```bash
python scripts/squelettes.py maquette reservation --sortie docs/maquette-grise.html
python scripts/squelettes.py assembler reservation --sortie docs/projet.json
python scripts/squelettes.py couverture docs/projet.json
```

- La **maquette grise** montre chaque page sur ordinateur et téléphone. Y mettre les vrais titres avant de la faire regarder.
- `assembler` peut réunir plusieurs squelettes, par exemple `vitrine reservation`. Deux pages à la même adresse sont signalées : une personne décide laquelle garder.
- Le **manifeste** `projet.json` garde la raison du choix, les pages, les états et les parcours. Chaque état commence à `manquant`, puis devient `prevu` ou `sans_objet` avec une `raison`.
- Une page requise retirée se note dans `pages_retirees` : `{"vitrine/offre": "une seule offre, déjà sur l'accueil"}`.
- Un point réglé s'efface de `a_regler`.
- `couverture` liste ce qui manque encore. **Zéro manque ne prouve pas que l'interface est bonne**, seulement que rien n'a été oublié en silence.

Dans un projet existant, montrer d'abord ce qui changerait : pages ajoutées, déplacées, retirées. Attendre l'accord avant de supprimer ou de changer une adresse publique.

## 4. Ne pas transformer le squelette en style

- Les cadres gris montrent des zones, pas des cartes. À la réalisation, préférer l'alignement et l'espace.
- Le gabarit `recit` n'impose ni grand titre centré, ni trois colonnes, ni bandeau de logos. L'ouverture se choisit avec la fiche 25.
- Un menu latéral se justifie par le nombre d'espaces, pas parce que c'est « une application ».
- Deux projets peuvent partir du même squelette. Après les étapes 6 et 7, ils ne doivent plus se ressembler.

## 5. Ajouter un squelette

Seulement si aucun voisin ne couvre le besoin après retrait ou ajout d'une page. Copier une entrée du catalogue, garder les identifiants stables, puis lancer `python scripts/squelettes.py verifier`. Écrire soi-même : aucune reprise d'un kit sous licence incompatible.

Fiche de pratique [N5], issue des tickets #257 et #258. Les squelettes n'ont pas encore été essayés avec des utilisateurs.
