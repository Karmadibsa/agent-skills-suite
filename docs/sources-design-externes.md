# Sources de design externes : ce qu'on a repris, ce qu'on a écarté

Lecture du 22 décembre 2026 (issues #32 à #35). Dépôts lus comme des données, sans installer ni exécuter leur code. Aucun texte ni code repris : les idées sont réécrites et créditées dans les fiches. Lecture partielle : fichiers principaux et quelques références, pas l'ensemble de chaque dépôt.

| Source | Licence | Repris | Déjà couvert chez nous | Écarté, et pourquoi |
| --- | --- | --- | --- | --- |
| [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) (Vercel) | MIT | Contrôles K31 à K36 du détecteur ; réglages natifs (fiche 18 de `ux-ui-design`) | Focus, mouvement réduit, `transition: all`, annulation, états vides, coller autorisé | Majuscules à chaque mot des titres et `&` pour « et » : usages anglais |
| [Hallmark](https://github.com/Nutlope/hallmark) | MIT | Inventaire de matière avant la grille (fiche 16) ; couleurs d'une marque jamais citées de mémoire (fiche 07 de `ux-art-direction`) | Aucun chiffre inventé, trois directions éloignées, test du logo caché, ruptures avec la page type | Thèmes prêts distribués au hasard : la direction vient du produit |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | MIT | Grille de relecture d'un dessin (fiche 11) ; comparer d'abord la vue la plus faible (fiche 08) | Un sujet dominant, vue réduite à 25 %, pas de sur-titre | « Au moins huit sections » : un quota pousse au remplissage |
| [Interface Design](https://github.com/Dammyjay93/interface-design) | MIT | Couleurs relevées dans le monde du produit (fiche 07) | Direction gardée entre sessions (`.agents/profile.md`), un point fort par vue, densité choisie | Étiquettes de 11 px en capitales : sous notre seuil de lecture |
| [Superdesign](https://github.com/superdesigndev/superdesign) | AGPL v3, avec des fichiers sous licence commerciale | Rien | Maquette avant le code | Licence incompatible avec une reprise simple |
| [frontend-design](https://github.com/anthropics/skills) (Anthropic) | Apache 2.0 (`skills/frontend-design/LICENSE.txt`) | Voir fiche 16, §1.1 | Direction choisie avant le code | — |
| [Impeccable](https://github.com/pbakaus/impeccable) | Apache 2.0 | Monde visuel, ornière et tirage (fiche 07), commandes d'action (fiche 18) | Voir `docs/plans/2026-12-creation-ui-niveau-impeccable.md` | — |
