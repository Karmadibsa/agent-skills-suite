---
title: Méthode de refonte globale en 6 portes
---

# Protocole de refonte globale de zéro

Une refonte globale échoue quand on commence par modifier les fichiers CSS de l'application avant d'avoir arrêté l'identité, les planches et les maquettes. Ces 6 portes cadrent la progression sans tunnel ni refonte cassante.

## Tableau des 6 portes et critères de passage

| Porte | Livrable principal | Critère d'acceptation | Garde-fou |
|---|---|---|---|
| **1. Table rase raisonnée** | Note courte (`docs/da/diagnostic-refonte.md`) | Liste claire « on garde (métier/données) » vs « on refait de zéro (DA/UI) » + ornière nommée | Ne pas réinventer les routes ni casser les données existantes |
| **2. Marque, sémiotique & logo** | Plateforme + `docs/da/logo/` (`.svg`) + table des signes | Logo lisible à `16 px` et `48 px`, clair/sombre/mono, grammaire d'icônes et d'états fixée | Zéro lettre blanche dans un carré arrondi (`S15`), zéro point final factice (`S24`) |
| **3. Planches d'ambiance** | `docs/da/planches.html` (3 directions distinctes) | Relecture des décisions déjà validées ; 3 **grammaires de composition non interchangeables** (jamais `S28`) couvrant **toutes les entrées du cadrage** (ou mention explicite des manques), vraie typo d'affichage, matière maîtrisée, logo, vrai objet manipulable (`S29`), outil de retours à **1 champ libre + anciennes séries repliées + copie de la dernière série**, et tests visuels passés (3 par planche, plus l'anti-variante entre planches) sur captures page entière `1440`/`375 px` | L'utilisateur choisit ou combine avant la porte 4 ; toute variante qui s'écarte d'une décision validée le déclare en tête ; relire les captures complètes à l'œil avant de soumettre |
| **4. Design system** | `docs/da/design-system.md` (ou `DESIGN.md` lisible par agents IA) + `tokens.css` | Jetons nommés par rôle, contrastes WCAG >= 4,5:1, règle 1 carte max (`S18`), divulgation progressive | Pas d'effet verre/ombre gratuite, icônes SVG utilitaires (`S27`), jamais de marque tierce copiée (`awesome-design-md` sert uniquement à étudier la structure de spec, jamais à copier un thème) |
| **5. Maquettes HTML** | 2 à 4 fichiers dans `docs/da/maquettes/*.html` | Rendu `1440 px` et `375 px` vérifié sur captures (0 débordement, `100dvh` d'action si mobile, 3 tests visuels éliminatoires), `0` fort `code_check` | Ne toucher aucun composant applicatif avant validation des maquettes |
| **6. Migration par lots** | Plan `docs/da/migration-lots.md` + lots appliqués | Lot 1 jetons → Lot 2 coquille/nav → Lot 3 écrans → Lot 4 revue `design-excellence-review` | Chaque lot garde l'application compilable et testable |

## Détail par porte

- **Porte 1** : séparer ce qui survit (logique métier, données, contraintes [N1], adresses, invariants) de ce qu'on refait (image, architecture des écrans, hiérarchie). Sur un outil complexe (palier 3), écrire d'abord un court référentiel d'excellence (fiche `contextualisation-autonome` de `start-here`).
- **Porte 3** : relire avant chaque série les décisions déjà validées (accroches, mots exacts du propriétaire, composants retenus) ; toute planche qui s'en écarte le déclare en tête. Chaque planche annonce sa grammaire de composition (fiche `08` de `ux-art-direction`, §1), avec typographie auto-hébergée, logo intégré et vrai objet manipulable. Retours : un seul champ libre (dictée possible), anciennes séries repliées, copie limitée à la dernière. Les trois tests de la fiche `design-excellence-review` s'appliquent à chaque planche ; à plusieurs planches s'ajoute l'anti-variante cosmétique (fiche `08` de `ux-art-direction`).
- **Porte 4** : un niveau de carte au plus (`S18`), 5 choix visibles par défaut au plus, icônes utilitaires en SVG (`S27`).
- **Porte 6** : écrire les tests des comportements existants avant de modifier ; finir par la revue `design-excellence-review` et la mise à jour de `docs/HANDOFF.md`.

## Règles de migration sans casse

- **Séparer les chantiers** : ne jamais mélanger refonte de schéma de données et refonte graphique dans le même lot.
- **Basculer par couche** : installer d'abord les nouveaux tokens en parallèle si l'ancien style reste actif sur les routes non migrées, puis retirer l'ancien CSS route par route.
- **Vérifier après chaque lot** : test visuel `1440` + `375 px` + parcours clavier complet.
