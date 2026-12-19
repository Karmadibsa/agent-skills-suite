---
id: 05
titre: Tests locaux et commande verify
skill: qa-perf-observability
refs: []
depend_de: [02, 03, 04]
parallele: false
fichiers_ecrits: [tests/smoke.test.mjs, package.json]
modele: petit
---
Objectif : une commande `npm run verify` qui lance les tests locaux.
Contexte minimal :
- tests en local d'abord, commande documentée.
- Vérifier : nav, hero et footer présents, liens valides, pages légales présentes.
À lire : fiche tests de fumée du skill.
Réussite :
- [ ] `npm run verify` vert en local
- [ ] un test échoue si un lien légal manque
Hors périmètre : CI, déploiement.
Si bloqué : écrire BLOQUE.md et s'arrêter.
