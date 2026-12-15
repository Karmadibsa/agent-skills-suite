# Cahier 05 · Méthode, excellence, marque, gouvernance et collaboration IA

Comment passer de « zéro bug visible » à un produit singulier, mesurable avec de vrais humains et gouverné proprement avec des agents IA. Sources : `design-excellence-review` (`01`), `ux-art-direction` (`08`), `project-discovery-validation` (`08`), `brand-ui-redesign` (`02`), `ux-component-library` (`06`, `08`) et `start-here`.

---

## 1. Socle positif, évaluation & finition visuelle (`[EXC-01]`, `[POS-01..03]`)

- **Les 8 principes internes maison (`[EXC-01]` `[N5]`)** : inspirés d'Apple HIG (*Purpose, Agency, Responsibility, Familiarity, Flexibility, Simplicity, Craft, Delight*), transposés à toute plateforme sans imposer le style Apple ; toujours subordonnés aux exigences `[N1]` (accessibilité WCAG, sécurité, vie privée).
- **Refuser les fausses notes globales (`[POS-01..02]` `[N3]`/`[N4]`)** : aucune UI n'est notée « 91/100 ». Séparer :
  1. **Seuils bloquants `[N1]`** (sécurité, clavier/contraste, perte de données) ;
  2. **Qualité contextuelle `[N3]`/`[N5]`** (adéquation au mode `opérer` vs `persuader`, originalité `[ORI-01]`, finition) ;
  3. **Goûts artistiques `[N5]`** (arbitrés par le propriétaire).
- **Cadre `HEART` sans manipulation (`[POS-03]` `[N3]`)** : Rodden, Hutchinson & Fu (2010, CHI) — *Happiness, Engagement, Adoption, Retention, Task success* utilisés pour vérifier utilité et réussite de tâche, jamais pour doper artificiellement le temps passé.
- **3 tests visuels éliminatoires + passe de finition (`#66`)** : *Test du flou* (échapper au squelette IA `S28`), *Test du vrai objet* (éviter platitude `S29`), *Test de référence réelle* sur captures `1440×900` et `375×812` + contrôle des états limites, zoom `200 %` et `forced-colors`.

## 2. Processus créatif, marque & recherche humaine honnête (`[PROC]`, `[DBA]`, `[UXR]`, `[CODES]`, `[VAL]`)

- **Processus créatif proportionné (`[PROC-01..02]` `[N3]`/`[N5]`)** : Double Diamond (divergence `2–3` concepts à grammaires structurellement différentes → convergence argumentée → maquette HTML rapide avec vraies données) uniquement sur création/refonte (`0` cérémonie sur retouche locale).
- ***Distinctive Brand Assets* (`[DBA-01..03]` `[N2]`/`[N5]`)** : Ward, Yang, Romaniuk & Beal (2020, `10.1057/S41262-020-00187-6`) montrent qu'originalité subjective ≠ reconnaissance réelle. Le test interne du logo caché (`ORI-01`) reste une **heuristique**, pas une mesure publique ; travailler `2–3` marqueurs durables (SVG lisible à `16×16 px` + monochrome `currentColor`, typo/grammaire de formes, voix déclinée par contexte, motion branding sobre) sur au moins 3 points de contact (app, e-mail/PDF, doc).
- **Preuves humaines vs simulations IA (`[UXR-01..03]`, `[CODES-01..02]`, `[VAL-01..02]`)** : classer à part **5 vrais participants sur tâche** ou **ateliers réels de tri de cartes / croquis comparés**, vs **personas simulés par LLM** (simples hypothèses `[N6]`) ; relier toute grande fonctionnalité à une métrique agrégée sans PII + seuil de décision à 30 jours.

## 3. Atlas 4 couches & gouvernance scientifique (`[ATLAS-01..03]`, `[KNOW-01..05]`)

- **Atlas par spécialité sans copie (`[ATLAS-01..03]`)** : taille financière d'une entreprise ≠ preuve scientifique. Combiner **4 couches** au cadrage (socle maison + domaine(s) + support + projet) en tirant des apports ciblés (Stripe/Salt fintech, Cloudscape/Carbon/Primer/Blueprint/Siemens iX outils denses, Shopify/Baymard public e-commerce, Spotify/BBC/Garmin média/terrain, Microsoft HAX/Google PAIR IA) **sans cloner de charte ni de pile**.
- **Gouvernance canonique (`[KNOW-01..05]`)** : toute règle ajoutée porte ID unique (contrôlé par `check_skills.py`), portée/exceptions, source exacte + **statut d'accès réel** (`texte intégral / abstract / notice / repéré`), niveau `[N1]`–`[N6]` et critère de recette testable — zéro DOI, taux ou clause payante (`ISO`, `Baymard Pro`) inventé.

## 4. Qualité des composants & constructeur multicritères (`[CQF]`, `[CDS]`, `[AFB]`)

- **Component Quality Framework (`[CQF-01..02]`)** : 12 critères (Utilité, Compréhension, Affordance, Hiérarchie, Cohérence, Feedback, Accessibilité `[N1]`, Robustesse 3× texte/vide/erreur, Adaptabilité `320 px`/zoom `200 %`, Performance/RAM, Esthétique contextuelle, Simplicité), avec statut réel (`idea` | `prototype` | `ready` uniquement sur tests joués).
- **Constructeur de requêtes `AdvancedFilterBuilder` (`[AFB-01..03]`, `#178`)** : modèle de groupes non ambigu (*Toutes ET* / *Au moins une OU* / *Négation*), phrase récapitulative lisible, typage dynamique réinitialisant toute valeur incompatible si on change de champ, brouillon vs appliqué, schéma déclaratif pour entités liées et `AbortController`/debounce sur précomptage.

## 5. Collaboration humain-IA & capitalisation fermée (`[COOP-01..03]`, `[CAP-01..02]`, `[CRIT-01..02]`)

- **3 paliers d'autonomie (`[COOP-01]`)** : (1) lecture/diagnostic libres, (2) édition locale réversible sur branche dédiée en préservant toute modification hors session (`remotion-dev/skills`), (3) **blocage humain obligatoire** avant tout `push`, fusion `main`/`dev`, suppression ou dépense.
- **Autocontrôle sans théâtre (`[CRIT-01..02]`)** : un agent relit sa sortie avec au moins 1 scénario d'échec concret (pré-mortem) et 1 test exécutable, sans jamais simuler une « note de confiance 97 % ».
- **Capitalisation fermée (`[CAP-02]`)** : un retour terrain n'est bouclé que lorsqu'il produit (1) règle datée avec contre-exemple dans `references/` ou `.agents/profile.md` et (2) contrôle automatisé (`scripts/`) ou scénario (`evals/`).

---

## 6. Reprise d'existant, audit orienté transformation & refonte sans régression (`#239`)

- **Routage par intention (`[REPRISE-01]`)** : le mot « refonte » n'implique ni table rase technique ni rebranding automatique. Distinguer retouche locale (Palier 1), reprise simple, audit technique pur, audit UX/UI, audit global 360°, refonte visuelle/UX à marque conservée et refonte globale marque+UI (`brand-ui-redesign`).
- **Archéologie avant conception (`[REPRISE-02]`)** : recouper documentation, historique Git, routeur, API, tests et CSS en lecture seule initiale en préservant le travail concurrent ; si le serveur ne démarre pas, noter les essais dynamiques `Non fait`.
- **Périmètre × Profondeur × Mandat (`[AUDIT-TRANSFO]`)** : séparer *global 360°* et *exhaustif*, analyser aussi qualité positive et DA sur les interfaces, et arbitrer honnêtement entre statu quo, corrections ciblées, modernisation et refonte majeure.
- **Matrice de conservation & migration (`[REDESIGN-01]`, `[MIG-01]`)** : fixer avant maquette ce qui reste immuable (contrats, droits, données, marque), caractériser l'existant par tests avant modification, livrer par lots réversibles (`tokens → nav → composants → écrans`) et rejouer les mêmes scénarios avant/après.
