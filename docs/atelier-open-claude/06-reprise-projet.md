# Reprendre un projet existant

Statut : proposition. Pour tes 36 dépôts : les remettre au niveau sans tout refaire, avec la même grille que les projets neufs (voir `05-portes-et-checklists.md`).

## Le parcours

| Étape | Qui | Ce qui se passe | Ce qui en sort |
| --- | --- | --- | --- |
| 1. Ouverture | Claude | Lit le dépôt, son historique et sa documentation (skill `start-here`) | `.agents/profile.md` à jour |
| 2. Mesures | Script | Lighthouse, EcoIndex, mentions légales, tests existants, build | Chiffres de départ dans `.portes/depart.json` |
| 3. Audit | Claude, en lecture seule | Audit 360° (`full-project-audit`) : sécurité, code, accessibilité, performance, juridique. Chaque constat classé P0 à P3, avec sa preuve | `AUDIT.md` |
| 4. État des portes | Claude | Les portes 1 à 5 remplies avec l'état actuel : vert, rouge, ou inconnu | `PORTES.md` |
| 5. Décision | **Axel** | Tu choisis : corriger, garder ou refaire, et dans quel ordre | Périmètre validé (porte 0 verte) |
| 6. Mise à niveau | Agents | Ajout de ce qui manque du kit de départ : `site.config.json`, mentions légales générées, `verify`, CI, et le socle si l'interface en a besoin | Le projet a les mêmes outils qu'un projet neuf |
| 7. Correction par lots | OpenCode + Claude | Les constats deviennent des lots (P0 d'abord), une issue par lot, porte 3 après chaque lot | Constats corrigés un par un |
| 8. Remise en ligne | Comme un projet neuf | Portes 4, 5 et 6 | Projet à niveau, en ligne |

## Gravité des constats (reprise de la suite)

- **P0** : danger immédiat (faille, données exposées, site en panne, obligation légale manquante). Corrigé avant tout le reste.
- **P1** : problème sérieux (accessibilité bloquante, performance très basse, mentions légales incomplètes).
- **P2** : à améliorer (dette, lenteurs modérées).
- **P3** : confort.

## Ce que la reprise ne fait pas

- Aucune modification pendant les étapes 1 à 4 : on observe et on mesure.
- Aucune refonte complète sans ta décision à l'étape 5.
- Aucun déploiement tant que la porte 5 n'est pas verte.

## Ordre conseillé pour tes projets

1. Un projet **déjà en ligne avec du trafic** et des mentions légales probablement incomplètes : c'est là que le risque est le plus grand.
2. Un projet **actif**, pour tester le parcours sur du réel.
3. Les autres au fil de l'eau, quand on y retouche.

## Ce qui existe déjà dans la suite

`start-here` (ouverture et profil), `start-here/references/reprise-audit-refonte.md` (reprise sans régression, conservation de l'existant, migration progressive) et `full-project-audit` (audit P0–P3 en lecture seule). Le nouveau, ce sont les étapes 2, 4 et 6 : des mesures chiffrées, la même grille de portes que les projets neufs et la mise à niveau vers le kit.
