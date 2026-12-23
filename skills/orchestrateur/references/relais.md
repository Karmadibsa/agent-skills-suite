# Relais petit modèle vers modèle fort, et communication

## Style

- Entre agents, dans les journaux et les comptes rendus : télégraphique. Pas de politesse, pas de reformulation de la consigne, seulement ce qui a changé, ce qui bloque, ce qui reste.
- Ce style ne s'applique jamais au contenu du site (textes, pages légales) ni au code.
- Vers le responsable : une fiche de décision complète, en phrases claires.

## Compte rendu de fin de lot

```
Lot 04 fini. nav.html, nav.css. Tests 12/12 verts.
Bloque : aucun.
Doute : Échap ferme menu mobile, pas testé lecteur d'écran.
Suite : lot 05.
```

## BLOQUE.md (petit modèle, après 2 essais au plus)

```
Lot : 04
Objectif : <1 ligne>
Fichiers : <chemins>
Essais : 1) … 2) …
Erreur : <message exact, 10 lignes max>
Question : <1 seule>
```

Le petit modèle s'arrête là. Il ne contourne pas, ne désactive aucun test, ne baisse aucun critère.

## DEBLOCAGE.md (modèle fort)

Résumé ciblé, 10 lignes au plus : cause probable, correction ou piste, fichier et ligne, critère à revérifier. Pas de cours. Le petit modèle reprend avec ce seul ajout. Après un 2e blocage sur le même lot, le lot passe en `modele: fort`.

## Fiche de décision pour le responsable

Seulement pour goût, budget, client, juridique, risque.

```
DÉCISION : <sujet en une ligne>

Contexte : <2-3 phrases>

Options :
A. <option> : avantage / inconvénient / coût ou délai
B. <option> : avantage / inconvénient / coût ou délai

Je recommande : <A ou B>, parce que <raison>.
Si tu ne réponds pas : <ce qui reste bloqué ou ce qui se fera par défaut>.
```

Une décision par fiche, toujours une recommandation.

## Relecture

Celui qui fait ne vérifie pas : le relecteur (modèle fort, contexte neuf) reprend chaque lot terminé, rejoue les critères « Réussite » et compare les fichiers modifiés à `fichiers_ecrits`. Il lit les comptes rendus et les sorties de commandes, puis seulement le code que les doutes désignent. Verdict par lot : accepté, ou renvoyé avec `DEBLOCAGE.md`. Ne pas annoncer d'économie de tokens sans l'avoir mesurée.
