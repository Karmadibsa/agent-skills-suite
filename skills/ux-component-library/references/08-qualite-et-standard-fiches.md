---
title: Cadre qualité des composants et standard de fiche universelle
issues: "#181, #186"
---

# 08 — Cadre qualité des composants (`CQF`) & standard de fiche (`CDS`)

Complète `02-format-et-recette.md` avec la grille d'audit qualité par composant (`#181`) et le standard de documentation universel adaptable selon niveau d'objet (`#186`).

## 1. Component Quality Framework — 12 critères (`[CQF-01..02]`, `#181`)

- **[CQF-01] Séparer bloquant, recommandé et appréciation contextuelle** [N1, N3, N5] : aucune note esthétique ne compense un échec bloquant d'accessibilité, de perte de donnée ou d'incompréhension.

| Critère | Exigence vérifiable | Contre-exemple bloquant / majeur |
|---|---|---|
| 1. Utilité | Répond à une tâche précise (`question` explicite) | Bloc posé uniquement pour remplir la grille |
| 2. Compréhension | Rôle identifiable en `<= 5 s` sans jargon | Icône ou abréviation ambiguë |
| 3. Affordance | Ce qui agit montre son interaction (`MOD-02`) | Puce informative stylée comme un bouton |
| 4. Hiérarchie | Ordre de lecture net dès le premier regard | Tout au même poids et même couleur |
| 5. Cohérence | Mêmes conventions clavier/signes sur la suite | Double comportement pour un même contrôle |
| 6. Feedback | État réel en cours / réussi / échec confirmé | Faux succès optimiste sans gestion d'erreur |
| 7. Accessibilité `[N1]` | Clavier, focus visible, ARIA, `>= 4,5:1`, tactile `>= 44 px` | Piège clavier ou action au survol seul |
| 8. Robustesse | Texte 3× long, vide, erreur, `null`/zéro, hors ligne | Casse dès que le libellé dépasse 12 caractères |
| 9. Adaptabilité | `320 px` sans débordement, zoom `200 %`, thèmes clair/sombre | Largeur fixe ou défilement horizontal caché |
| 10. Performance | Zéro saut CLS, GPU-friendly, pause hors vue, zéro fuite RAM | Boucle d'animation continue ou fuite listener |
| 11. Esthétique | Proportions, rythme, rayons concentriques, matière adaptée | Préférence personnelle érigée en dogme |
| 12. Simplicité | Effort proportionné à la tâche | Retirer un repère utile au nom du minimalisme |

- **[CQF-02] Validation avant/après documentée** [N3] : accompagner chaque revue composant d'épreuves observables (captures états, clavier, 320/1440 px) et marquer explicitement l'absence de test utilisateur humain le cas échéant.

## 2. Component Documentation Standard (`[CDS-01..02]`, `#186`)

- **[CDS-01] Champs canoniques & règles conditionnelles** [N4] : toute fiche catalogue/design system précise : `Nom FR/EN`, `Catégorie & niveau` (*composant / pattern / bloc / écran / DA / animation*), `Définition & question résolue`, `Mécanisme d'efficacité`, `Quand utiliser / éviter & alternatives`, `Erreurs fréquentes avant/après`, `Anatomie & états pertinents`, `Clavier / tactile / accessibilité / responsive / données extrêmes`, `Tokens & dépendances`, `Démo / prompt / code`, `Sources & limites`, et **statut réel (`idea` | `prototype` | `ready`)**.
- **[CDS-02] Adaptation par niveau d'objet** [N4] : les champs conditionnels s'adaptent sans formalisme absurde — ex. une fiche **Direction Artistique** décrit lumière, matière, typo et contrastes plutôt que `hover/focus` d'un bouton ; une fiche **Mouvement** décrit courbe, interruptibilité et repli `reduced-motion`.

## 3. Sources & recette

- **Sources vérifiées** : WCAG 2.2 `[N1]`, WAI-ARIA APG `[N3]`, GOV.UK Service Manual Contribution Criteria (`design-system.service.gov.uk/community/contribution-criteria/`, notice `[N3]`).
- **Recette** : vérifier toute nouvelle fiche contre les 12 critères (`[CQF-01]`) et le statut honnête (`ready` uniquement avec recette exécutée).
