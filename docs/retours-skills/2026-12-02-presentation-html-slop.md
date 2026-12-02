# Retour d'expérience — `presentation-html` 1.0.0 → 1.1.0 (aspect « slop IA »)

Date : 2 décembre 2026 · Statut : **appliqué** dans `presentation-html` 1.1.0.

## Contexte

Une soutenance réelle de 13 diapos, faite en suivant strictement le skill et `assets/starter.html`. Le résultat était techniquement irréprochable : 0 débordement, 0 erreur console, PDF et mode présentateur fonctionnels. Mais il ressemblait visuellement à un gabarit générique généré par IA. Cause principale : le starter imposait sa propre direction artistique (« dark SaaS »), et l'agent se contentait d'en changer les couleurs.

## Les 6 manques et leur traitement

| # | Manque | Décision | Où |
| --- | --- | --- | --- |
| 1 | Le starter mêle moteur et thème (grille de points, fausses fenêtres macOS, kicker, pilules) | Starter réduit au moteur ; thème neutre marqué `data-theme="a-remplacer"` ; panneau présentateur avec ses propres couleurs | `assets/starter.html`, `SKILL.md` §1 |
| 2 | 12 diapos sur 13 sur le même gabarit ; un mot coloré dans chaque titre | Brief DA avant le premier CSS, liste des clichés interdits, archétypes de composition, rythme spatial (seuils [N6]) | fiche `01` §1-3, fiche `00` §2 |
| 3 | Figures A4 collées en PNG | Schémas redessinés en SVG, 3 à 5 blocs, focus progressif `data-f` ; exception pour la figure qui est elle-même la preuve | fiches `00` §4b et `01` §7, moteur |
| 4 | Aucun vrai morphing | Patron « Magic Move » ; morphing dans un bloc, coupe franche entre blocs (géré par le moteur) ; boucles infinies interdites | fiche `01` §5-6, moteur |
| 5 | Barres « blocs », frise sur une courbe montante | Tableau « encodage selon la donnée », barres horizontales triées, frise sur une ligne droite proportionnelle au temps | fiche `01` §8, starter diapos 04 et 08 |
| 6 | La recette passait malgré 120 mots par diapo | `deckAudit()` intégré au moteur (mots, tailles rendues, débordements, rythme, accents, boucles, ressources) et relecture critique des captures | fiche `03` §3 |

## Nuances apportées par rapport à la proposition

- Seuils de mots harmonisés : la proposition disait 35 puis 45, la fiche 00 disait 30. Retenu : alerte au-delà de 30, échec au-delà de 45, 60 en annexe.
- Les quotas chiffrés (compositions, raccords, titres colorés) sont des heuristiques marquées [N6], pas des résultats d'études.
- Taille minimale dans les schémas : 28 px pour les nœuds, 24 px pour les libellés (et non 22 px), pour rester cohérent avec la règle du projecteur.
- Anti-chartjunk nuancé : un habillage peut aider la mémorisation (Bateman 2010, Borkin 2013). Ce qui est interdit, c'est l'habillage qui déforme les données.
- Les annexes sont exclues du contrôle de rythme.

## Vérifications faites

- `node --check` sur le script du starter ; `deckAudit()` à `ok: true` sur le starter ; tous les défauts injectés dans une copie de test sont détectés.
- Parcours navigateur à 1920 × 1080 : rendu des 10 diapos, morphing, focus, sommaire, mode présentateur, 0 rejet de promesse non intercepté sur 50 appuis rapides.
- Non vérifiés dans le navigateur : l'export PDF et l'émulation du mouvement réduit (CSS adapté).
- Bibliographie de la fiche 01 vérifiée en ligne le 2 décembre 2026 : 3 corrections (Few retiré, phrase sur Kosslyn reformulée, DOI pour Piepenbrock).
- `python scripts/check_skills.py` : 0 erreur ; `scripts/test_check_skills.py` : 3 tests réussis.
