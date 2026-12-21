# Reprise autonome, audit orienté transformation & refonte sans régression (`#239`)

Objectif : reprendre un dépôt déjà développé sans repartir aveuglément de zéro ni imposer de questionnaire, distinguer strictement lecture seule, proposition et exécution, conserver ce qui fonctionne et migrer sans régression.

---

## 1. `REPRISE-01` · Routage par intention, périmètre et mandat

Le mot « refonte » ne justifie **ni table rase technique, ni rebranding automatique**. Identifier d'abord l'intention réelle ; avancer sur un périmètre réversible en cas d'ambiguïté mineure (en explicitant l'hypothèse), ou poser **un choix bref** uniquement quand une bifurcation lourde reste ambiguë.

| Intention demandée | Périmètre & action | Skills mobilisés (2–5 max selon palier) | Ce qu'on s'interdit |
| --- | --- | --- | --- |
| **Reprise simple / suite du dev** | Lire profil, `HANDOFF.md` et preuves, vérifier l'écart avec le code actuel, continuer la tâche | `start-here` → spécialiste de la tâche | Relancer la discovery ou auditer 360° sans demande |
| **Correction locale** *(Palier 1)* | Diagnostic minimal sur l'écran/module concerné et correctif direct | Spécialiste (`ux-ui-design`, `ux-forms-navigation`, `clean-code-security`…) | Imposer un audit complet ou un nouveau profil complet |
| **Audit technique du code seul** | Architecture, sécurité, dette, API/données, tests, performance, maintenabilité | `full-project-audit` (+ `clean-code-security`, `api-data-architecture`, `qa-perf-observability`) | Proposer une refonte visuelle ou toucher à la DA |
| **Audit UX/UI seul** | Parcours, architecture de l'info, DA, composition, composants, accessibilité, motion, états | `ux-fundamentals-audit`, `design-excellence-review` (+ `ux-ui-design` / `ux-art-direction`) | Auditer tout le backend hors contrats nécessaires aux preuves UI |
| **Audit global 360° + orientation** | Code + UX/UI + DA + interactions + opportunité réelle de refonte | `full-project-audit` + `ux-fundamentals-audit` + `design-excellence-review` | Échantillonner en silence si « exhaustif » demandé ; modifier sans mandat |
| **Refonte visuelle / UX** *(fonctions & marque conservées)* | Archéologie → matrice de conservation (`REDESIGN-01`) → maquettes/design system → migration | `start-here` + `ux-art-direction` + `ux-ui-design` + `ux-component-library` (+ `ux-motion-design`) | Changer logo, positionnement, routes API ou schéma de données sans accord |
| **Refonte globale marque + UI** | Uniquement si explicitement demandée (ou recommandée puis validée) | `brand-ui-redesign` + `ux-art-direction` + `design-excellence-review` | Repartir de zéro sur les règles métier/données validées |
| **Refactorisation / réarchitecture** | Arbitrage coûts/risques/alternatives avant transformation ciblée | `clean-code-security`, `api-data-architecture`, `qa-perf-observability` | Réécriture big-bang automatique |

---

## 2. `REPRISE-02` · Archéologie logicielle et reconstruction sans questionnaire

Avant toute proposition de transformation, reconstituer le produit en **lecture seule initiale** (aucun appel réseau, aucune installation, migration, production, push ou modification de droits sans autorisation ; préserver intactes les modifications locales concurrentes) :

1. **État technique** : commit/branche, arbre Git (`clean`/`dirty`), modifications locales en cours, environnement, versions, stack, commandes documentées et blocages réels.
2. **Recoupement doc × code** : lire `README*`, `.agents/profile.md`, `docs/HANDOFF.md`, `AGENTS.md`/`CLAUDE.md`, `docs/adr/`, specs, tickets, historique Git récent, manifestes, configuration sans secret (`SEC-AUDIT-REDACT`), routeur, modèles, migrations, tests, composants, styles et assets. Séparer systématiquement : **état documenté**, **état observé**, **comportement vérifié**, **hypothèses `[N6]`** et **inconnues**.
3. **Cartographie proportionnée (`#225`)** : `pages / routes / états → fonctionnalités → règles et invariants métier → composants / API / données → tests → documentation`, en relevant éléments partagés, orphelins, duplication, dette réelle et dépendances. Ne jamais inventer d'utilisateurs réels ni de règles non vérifiées, et ne jamais écraser une décision validée du propriétaire.
4. **Dépôt sans profil** : proposer une ébauche sourcée de `.agents/profile.md` (< 60 lignes : faits observés / inférences / inconnues), sans bloquer un correctif ponctuel pour l'exiger.
5. **Environnement non lançable** : isoler le blocage exact, exploiter les preuves statiques et marquer les vérifications navigateur/runtime **`Non fait`** (ne jamais prétendre avoir testé l'UI).

---

## 3. `AUDIT-REPRISE` & `AUDIT-TRANSFO` · Périmètre × Profondeur × Mandat

Distinguer strictement trois axes orthogonaux :
- **Périmètre** : `technique/code` | `interface UX/UI` | `global 360°`.
- **Profondeur** : `ciblé` | `exploratoire` | `exhaustif` (ne jamais confondre *global* et *exhaustif* ; `#81`, conserver les unités bloquées dans le dénominateur).
- **Mandat** : `diagnostic lecture seule` | `audit + propositions de transformation` | `audit + exécution autorisée`. Un audit seul n'autorise **jamais** de modification.

Si une demande d'audit global complet est claire, démarrer l'inspection sans questionnaire. Si périmètre ou mandat restent réellement ambigus, proposer un choix bref : *(1) audit global code + UX/UI avec proposition de refonte recommandée*, *(2) technique uniquement*, *(3) interface uniquement*.

**Exigence sur tout audit global avec UI (`AUDIT-TRANSFO`) :**
- Analyser aussi la **DA et la qualité positive** (`design-excellence-review`) — utilité, identité, hiérarchie, composition, typographie, ergonomie, états et motion — pas seulement bugs CSS et WCAG.
- Séparer nettement : **défaut prouvé (`P0–P3`)**, **risque**, **préférence**, **hypothèse `[N6]`** et **opportunité de transformation**. Aucun score esthétique ni gain chiffré inventé.
- Comparer **statu quo** / **corrections ciblées** / **modernisation incrémentale** / **refonte majeure** : proposer une orientation concrète (architecture de l'information, composition, design system, pas un simple recoloris), ou **motiver la conservation** si l'interface est déjà excellente.

---

## 4. `REDESIGN-01` · Matrice de conservation & conception contextualisée

Avant toute maquette ou refonte, établir cette matrice (statut de **proposition** jusqu'à validation selon mandat) :

| Élément existant | Décision (`Conserver` / `Améliorer` / `Remplacer` / `Retirer`) | Raison & preuve | Invariants & dépendances à protéger | Risque | Critère de recette |
| --- | --- | --- | --- | --- | --- |
| *Ex. Routes `/factures/*`, contrat API* | `Conserver` | Contrats clients et liens publics (`[N4]`) | Liens externes, exports PDF, tests contrat | Élevé si cassé | 100 % des routes et schémas passent |
| *Ex. Navigation latérale surchargée* | `Remplacer` *(proposé)* | 14 entrées au 1er niveau (`CHK-NAV-04`) | Rôles/permissions, raccourcis clavier | Moyen | Tâches fréquentes ≤ 3 actions, focus intact |

- Distinguer **contraintes immuables** (règles métier, permissions, contrats/API, données, obligations légales, URLs publiques), **conventions utiles**, **dette réelle** et **choix esthétiques ouverts**.
- Zéro questionnaire design par défaut (`#126`). Sur nouvelle DA / refonte majeure : conserver les moodboards `#112` distincts ; sur retouche : réutiliser la DA existante. Produire maquettes interactives avant/après sur données synthétiques à contenu comparable. *Design Brief Studio* reste strictement facultatif.

---

## 5. `MIG-01` · Migration incrémentale & non-régression

1. **Baseline avant édition autorisée** : état Git propre ou modifications locales identifiées et préservées, capture écran/état de référence, et **tests de caractérisation** sur les comportements à préserver (contrats/API, permissions, filtres/tri, navigation aller/retour, erreurs, données, focus). Ne jamais modifier une attente de test uniquement pour faire passer une nouvelle UI.
2. **Lots atomiques réversibles** : `tokens → coquille/navigation → composants partagés → écrans → finitions`, chacun avec dépendances, critères de recette et plan de rollback (coexistence / feature flags uniquement si risque production le justifie).
3. **Preuve avant/après & passation** : rejouer les mêmes scénarios avant/après (les captures seules ne prouvent jamais l'équivalence fonctionnelle), passer `design-excellence-review` + `ux-fundamentals-audit`, puis mettre à jour `.agents/profile.md`, `CHANGELOG.md`, ADR et `docs/HANDOFF.md` (`#225`).

---

## 6. Recette canonique de routage (`#239` §7)

| Demande type | Comportement attendu |
| --- | --- |
| « Fais un audit complet » *(projet avec UI)* | Global 360° (code + UX/UI + DA) + orientation statu quo/modernisation/refonte, lecture seule sauf mandat |
| « Fais un audit complet du code » | Technique pur, aucune refonte visuelle proposée |
| « Fais un audit UX/UI » | Interface et parcours uniquement |
| « Audit et refonds tout le design » | Inspection puis conception et implémentation dans le périmètre autorisé (sans rebranding sauf demande) |
| « Audit et corrige le code, garde la DA » | Remédiation technique sans modification visuelle non nécessaire |

---

## 7. `REPRISE-03` · Porte 0 : état de reprise suivi par script

Quand la reprise est suivie par étapes (projet à remettre en ligne, refonte, passation), la checklist de la porte 0 (`assets/portes/07-reprise-projet.md` de ce skill, copie de `docs/atelier-open-claude/checklists/`) devient un fichier d'état. Sans cette demande, ne pas l'imposer : un correctif ponctuel n'en a pas besoin.

1. `python scripts/porte.py init <skills>/start-here/assets/portes/07-reprise-projet.md --etat .portes/reprise.json` crée l'état, tous les points `non_verifiable`.
2. Remplir en **lecture seule** : un point passe `vert` seulement avec une `preuve` (fichier:ligne, sortie de commande, mesure). Un point non vérifié reste `non_verifiable` avec la raison (« Non fait : projet non lançable »). Un point `[Responsable]` ne passe vert qu'avec `"par": "<nom de la personne>"`.
3. Une dérogation est écrite par le responsable : `{"raison", "date", "par": "<nom de la personne>"}`.
4. `python scripts/porte.py check .portes/reprise.json` liste ce qui bloque encore ; `resume` compte par type. Annoncer au retour : verts prouvés, bloquants restants, `Non fait`.

Les autres portes suivent la même méthode : voir `portes-par-etape.md`. Si `scripts/porte.py` est absent du projet repris, copier celui de `assets/portes/porte.py`, ou à défaut le dire et tenir le même tableau à la main dans `.portes/reprise.md`, sans l'inventer.
