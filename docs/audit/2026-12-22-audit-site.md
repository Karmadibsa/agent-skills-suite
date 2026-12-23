# Audit du site vitrine, avant mise en ligne

22 décembre 2026, branche `feat/vitrine-refonte`, travail non commité au-dessus de `46d00a4`. Périmètre : `website/` (4 pages, 110 composants, 50 squelettes, 51 fiches). Corrections comprises. Méthode : `full-project-audit`, avec la grille de `ux-fundamentals-audit` et les détecteurs de `ux-ui-design`. Fiches lues : 00 et 01.

## Constats

| N° | Gravité | Constat | État |
| --- | --- | --- | --- |
| AUD-01 | P2 | Échap ignoré pendant l'ouverture d'une fiche de composant | Corrigé, rejoué |
| AUD-02 | P2 | Deux liens de sources morts dans les fiches | Corrigé |
| AUD-03 | P2 | Fiches citant des éléments de l'ancien accueil, un nombre faux (« 75 composants ») et des notes internes | Corrigé, 44 lignes réécrites |
| AUD-04 | P2 | Personnage des mentions légales posé sur le menu à 1440 px | Corrigé, vu |
| AUD-05 | P3 | Menu à 13,5 px sur téléphone | Corrigé, 14 px |
| AUD-06 | P3 | Pas de Content-Security-Policy : 177 pages ont un petit script en ligne | Ouvert, déjà noté dans `netlify.toml` |
| AUD-07 | P3 | Kanban et Sankey demandent un défilement latéral sur téléphone ; petites cibles dans l'historique de statut | Ouvert |
| AUD-08 | P3 | Échap frappé avant le tout premier chargement de la fiche : elle s'ouvre quand même | Ouvert |

Aucun P0 ni P1 trouvé dans ce périmètre.

## Signaux des détecteurs laissés en place

- Accueil, « page interchangeable » et « halo » : le fond sombre et la lumière sont la scène des six personnages, choix accepté par Axel.
- Connaissances, « tout en cadres » : 51 fiches à ouvrir, chaque cadre est un bouton. Demande d'Axel (cartes plus lisibles).
- Mentions légales, largeur à 1920 px : colonne de lecture volontairement courte.

## Couverture

| Contrôle | Sujet | Statut | Preuve ou raison |
| --- | --- | --- | --- |
| CHK-GOV-01 | README, démarrage | Exécuté | nombres comparés au dépôt (0 écart), serveur local et site ouverts |
| CHK-GOV-02 | Mémoire du projet | Exécuté | CHANGELOG, HANDOFF et guide d'ajout mis à jour |
| CHK-GOV-03 | Propreté | Exécuté | vignettes et script inutiles retirés ; 21 anciens prototypes non affichés laissés en place |
| CHK-GOV-04 | Vocabulaire | Lu dans le code | mêmes mots sur les pages, le catalogue et les demandes à copier |
| CHK-SEC-01 | Secrets | Exécuté | recherche par motif dans `website/` et `scripts/`, aucun résultat ; historique Git non fouillé |
| CHK-SEC-02 | Entrées | Exécuté | recherche et adresse inconnue essayées ; stockage local abîmé : protection lue dans le code, non essayée |
| CHK-SEC-03 | Injections, dépendances | Lu dans le code | aucune dépendance en ligne, aucun `innerHTML` dans les pages ; en-tête CSP absent (AUD-06) |
| CHK-ARC-01 | Séparation données et affichage | Lu dans le code | catalogues en données, listes écrites par `build_site.py` |
| CHK-ARC-02 | Simplicité | Lu dans le code | pages statiques, sans étape de construction |
| CHK-DAT-01 | Types et base | Sans objet | aucune base ni montant réel |
| CHK-DAT-02 | Migrations | Sans objet | aucune donnée à migrer |
| CHK-DAT-03 | Données personnelles | Exécuté | aucun appel à un domaine tiers dans l'accueil ; sélection gardée dans le navigateur, écrite dans les mentions légales |
| CHK-QA-01 | Tests | Exécuté | 28 contrôles rapides sur 28 ; 730 chargements, 0 échec ; parcours et réglages verts |
| CHK-QA-02 | Performance | Exécuté | Lighthouse local 100 sur 4 pages, téléphone et ordinateur ; EcoIndex local de 81 à 91 (A) |
| CHK-QA-03 | Journaux | Sans objet | le site n'écrit aucun journal |
| CHK-PRD-01 | Utilité | Lu dans le code | chaque page mène à un texte à copier dans son IA |
| CHK-UX-01 | Action claire | Exécuté | captures 1280, 1440, 1920 et 390 px relues |
| CHK-UX-02 | États | Exécuté | recherche vide et adresse inconnue essayées ; chargement impossible : message lu dans le code, non essayé |
| CHK-UX-03 | Clavier, contrastes | Exécuté | axe-core : 7 états de pages et 320 contrôles de démos, 0 défaut ; 160 démos sous 6 styles, 0 défaut de contraste |
| CHK-UX-04 | Téléphone | Simulé | 375 px dans Chrome, aucun débordement ; pas de vrai téléphone |
| CHK-UX-05 | Sécurité de l'action | Sans objet | aucune action irréversible ni envoi |
| CHK-UX-06 | Divulgation progressive | Exécuté | fiches et réglages dépliables, adresse directe vers une fiche |
| CHK-UX-07 | Continuité | Exécuté | fiche ouverte puis fermée : même position, même filtre, focus rendu |
| CHK-UX-08 | Interruption, mouvement réduit | Exécuté | Échap à 0, 40, 120 et 250 ms de l'ouverture, avec et sans mouvement réduit |
| CHK-NAV-01 | Inventaire | Exécuté | L'équipe, Composants, Connaissances, GitHub ; pied : GitHub, Composants, Connaissances, Mentions légales |
| CHK-NAV-02 | Doublons, orphelines | Exécuté | 4 pages, toutes reliées |
| CHK-NAV-03 | Coût des tâches | Exécuté | copier l'installation : 1 geste ; copier une demande de composant : 3 ; ouvrir une fiche : 2 |
| CHK-NAV-04 | Regroupement | Lu dans le code | 4 entrées au premier niveau |
| CHK-NAV-05 | Proposition | Lu dans le code | garder 4 entrées (recommandé), ou ajouter « Squelettes » (5) si les visites le justifient |

29 contrôles, 29 lignes.

## Garder, améliorer ou refaire

Garder. Le site est statique, sans dépendance, et ses listes se vérifient seules. Rien ne justifie une réécriture.

## Reste à faire et limites

1. Vrai téléphone et lecteur d'écran : non faits.
2. Lighthouse et EcoIndex en ligne : après la mise en ligne. Les notes locales ne les garantissent pas.
3. Politique CSP : sortir les petits scripts en ligne, puis l'activer.
4. Quatre articles scientifiques (doi.org) refusent la lecture automatique : liens à ouvrir à la main.
5. Mouvement interrompu, stockage abîmé et réseau coupé : seuls les cas cités ci-dessus sont essayés.
6. Défilement et adaptation au téléphone : simulés dans Chrome.
7. Historique Git non fouillé pour les secrets dans cet audit.
