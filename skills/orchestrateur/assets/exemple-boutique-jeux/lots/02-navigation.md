---
id: 02
titre: Navigation principale
skill: ux-forms-navigation
refs: [navigations/nav-classique]
depend_de: [01]
parallele: true
fichiers_ecrits: [src/partials/nav.html, src/styles/nav.css]
modele: petit
---
Objectif : intégrer la navigation classique avec menu mobile accessible au clavier.
Contexte minimal :
- Pages : accueil, sélection, horaires et accès.
- Jetons dans src/styles/tokens.css.
- Brique : navigations/nav-classique, à adapter, pas à reproduire telle quelle.
À lire : fiche navigation du skill.
Réussite :
- [ ] menu mobile ouvrable et fermable au clavier (Échap)
- [ ] lien de la page courante marqué aria-current
- [ ] `npm run verify` vert
Hors périmètre : hero, footer.
Si bloqué : écrire BLOQUE.md et s'arrêter.
