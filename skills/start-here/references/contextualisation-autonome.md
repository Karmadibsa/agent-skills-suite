# Contextualisation autonome en 3 paliers et carte des disciplines

Objectif : éviter les silos mono-skill sur les sujets complexes sans jamais imposer de cérémonie sur les petites tâches ni charger tout le corpus.

## 1. Gating automatique en 3 paliers

| Palier | Quand l'appliquer | Budget contexte | Livrable de cadrage |
| --- | --- | --- | --- |
| **Palier 1 — Ponctuel** | Bug isolé, bouton, micro-retouche dans une charte existante | 1 skill, 0–1 fiche | Aucun référentiel ; action directe et vérification |
| **Palier 2 — Module / Écran** | Nouvel écran, flux ou composant dense dans un produit connu | 2–3 disciplines, 2–3 fiches | Micro-cadrage en 6 lignes (but, risques, 2–3 règles, critères) |
| **Palier 3 — Système / Produit** | Produit neuf, refonte, outil métier complexe (flux, pannes, santé, finance, pilotage…) | 2–5 disciplines, 3–5 fiches max | **Référentiel d'excellence contextualisé** (section 4) avant code/maquette |

En cas de doute entre Palier 1 et 2, rester sobre ; dès que le sujet touche un **métier spécialisé**, des **données critiques** ou **plusieurs écrans interdépendants**, monter au **Palier 3** même si le prompt utilisateur est court (3–5 lignes).

## 2. Carte compacte des disciplines (chargement sélectif)

Ne jamais charger toutes les fiches : repérer 2 à 5 signaux ci-dessous et lire uniquement les fiches nommées.

| Signal dans le projet | Disciplines à croiser | Fiches cibles |
| --- | --- | --- |
| Interface neuve, parcours, lisibilité, excellence | Socle UX, cognition, Apple HIG `#70`, sémiotique, divulgation | `ux-ui-design` (`00B`, `18`, `20`, `21`) |
| Identité visuelle, ton, refus du slop | Monde visuel hors cliché, zéro gabarit imposé | `ux-art-direction` (`07`) ou `brand-ui-redesign` (`01`, `02`) |
| Saisie, filtres, navigation, mobile | Formulaires, navigation, états vides, 4 entrées | `ux-forms-navigation` (`12`) |
| Graphiques, indicateurs, graphes de flux, séries | Choix de représentation, qualité des données, séries/incertitude | `ux-dataviz-admin` (`11`, `12`, `13`) |
| Flux techniques, pannes, droits, données critiques | Automates d'états, fiabilité, tolérance aux pannes, RGPD/sécurité | `clean-code-security` (`06`, `07`, `08`), `api-data-architecture` (`04`, `05`) |
| Perf, latence, observabilité, revue finale | Core Web Vitals, seuils Nielsen, revue d'excellence | `qa-perf-observability` (`04`), `design-excellence-review` (`01`) |
| Reprise d'existant, audit orienté transformation ou refonte sans régression | Archéologie logicielle, périmètre/mandat, conservation, non-régression | `start-here` (`reprise-audit-refonte`), `full-project-audit`, `ux-fundamentals-audit`, `design-excellence-review` |
| Produit flou, arbitrage MVP, risques | JTBD, contre-argument, invalidation, TCO | `project-discovery-validation` (`00`, `02`) |

## 3. Protocole d'approfondissement autonome (en 4 temps)

1. **Décomposer le problème réel** depuis une demande même courte : qui décide, quelle action critique est en jeu, quels objets/flux circulent, où sont les erreurs coûteuses (donnée fausse, propagation de panne, surcharge cognitive, fuite privée), quel support d'usage (bureau dense, urgence, mobile terrain).
2. **Sélectionner 2 à 5 disciplines pertinentes** dans la carte ci-dessus et justifier chaque choix en 1 ligne (ce qu'elle apporte concrètement ici).
3. **Combler les angles morts métier** quand le domaine ne figure pas dans les packs de `ux-ui-design/references/19-profils-sectoriels-socle.md` (ex. ITSM/CMDB/GLPI, pilotage hospitalier, logistique, énergie) :
   - extraire 3 à 5 **invariants métier**, le **vocabulaire exact du terrain** et les **pièges statistiques/opérationnels** ;
   - vérifier sur sources primaires si la session dispose d'une documentation du dépôt ou d'un outil de recherche ; sinon formuler explicitement en `[N6] À CONFIRMER` et lister ce qui exige validation d'un expert métier ou réglementaire (sans diagnostic réglementaire automatique).
4. **Produire le Référentiel d'excellence contextualisé** (1 page dense, orientée décision, zéro blabla) avant maquette ou code, en gardant une **totale liberté artistique** adaptée au sujet.

## 4. Structure du Référentiel d'excellence contextualisé (Palier 3)

1. **Problème réel & décisions critiques** (enjeu, acteurs, fréquence, coût d'une erreur).
2. **Invariants métier & angles morts** (règles terrain vérifiées `[N1–N4]` vs hypothèses `[N6]` à faire confirmer).
3. **Principes design, cognition & excellence (`#70`)** (les 8 axes maison appliqués au cas concret + divulgation progressive + sémiotique).
4. **Exigences données, statistiques & systèmes** (qualité des sources, états/transitions, tolérance aux pannes, confidentialité/traçabilité).
5. **Cap direction artistique & interaction** (monde visuel propre au métier, liberté créative totale, zéro gabarit imposé, anti-slop).
6. **Critères d'évaluation mesurables** (ce que `design-excellence-review` et la recette terrain vérifieront en conditions réelles).
