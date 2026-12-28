# Historique des versions

Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/). Depuis la 1.0.0, la suite a une version globale, celle du plugin ; chaque skill garde aussi la sienne dans `metadata.version` (SemVer). Les entrées plus anciennes sont regroupées par date. Détail complet : `git log`.

## Non publié

## 1.1.1 — 2026-12-28

- **Question trompeuse corrigée** (`start-here` 1.16.1) : ajouter un fichier privé ou enregistrer la liste ne demande plus rien. La question ne vient que si une protection disparaît, et dit laquelle.
- **Site** : une scène montre ce que le plugin bloque, et l'installation propose le plugin pour Claude Code et Codex. Le prompt à copier choisit la bonne méthode selon l'outil.

## 1.1.0 — 2026-12-28

- **Deux agents relecteurs** dans le plugin Claude Code : `relecteur-interface` et `relecteur-code` relisent un travail terminé avec un regard neuf, en lecture seule. `ux-ui-design` 3.22.0 et `clean-code-security` 2.8.0 les lancent avant de livrer un travail important.

## 1.0.0 — 2026-12-28

- **Plugin** pour Claude Code et Codex : toute la suite s'installe et se met à jour d'un coup. Dans Claude Code, il active les garde-fous (fuites, mise en ligne, accords), propose la protection Git dans un dépôt qui ne l'a pas et met à jour celle déjà acceptée.
- **Sécurité par défaut** (`start-here` 1.15.0) : `hook_envoi.py --installer` pose le contrôle des clés et fichiers privés dans Git, donc pour tous les outils et le terminal ; `start-here` le propose dès le début d'un projet. Les hooks de mise en ligne et d'accords bloquent aussi quand leur contrôle échoue, et `git push > journal` n'échappe plus au premier.
- **Hook contre les fuites** (`start-here` 1.14.0) : `hook_envoi.py`, facultatif, bloque dans Claude Code un commit ou un `git push` qui contient une clé secrète reconnaissable ou un fichier privé, même effacé depuis dans l'historique non envoyé. Activé sur ce dépôt (`.claude/settings.json`, `.claude/prive.txt`).
- **Installation des hooks** : un script absent ne bloque plus toutes les commandes.
- **Hook contre les fuites sur un gros projet** (`start-here` 1.14.2) : images et archives ne sont plus lues ; si le temps manque, une confirmation est demandée au lieu de laisser passer. Une redirection (`2>&1`) ne déclenche plus cette question pour rien.
- **Vérification impossible : bloqué, sans question** (`start-here` 1.14.3) : le hook contre les fuites demande à l'IA de relancer la commande autrement, au lieu de faire trancher le responsable.

- **Sécurité du dépôt** :
  - `SECURITY.md` : comment signaler une faille en privé ;
  - actions GitHub figées par SHA, mises à jour proposées une fois par mois par Dependabot ;
  - `qualite-apercu.yml` : l'adresse saisie ne peut plus exécuter de commande, et seules les prévisualisations Netlify sont acceptées ;
  - `qualite-apercu.yml` : EcoIndex donne une vraie note, et le contrôle échoue s'il n'y en a pas ;
  - `scripts/check_actions.py` refuse le retour d'une action non figée, d'une valeur externe dans une commande ou d'un paquet sans version exacte.

- **Portes : verts qui périment et blocage des mises en ligne** (`start-here` 1.13.0) :
  - `porte.py sceller` lie chaque vert au contenu des fichiers ; s'ils changent, le point redevient « à revérifier » ;
  - porte 6 : ML34 à ML39 se prouvent après la publication ; `check --avant-publication` ne les exige plus avant ;
  - `hook_deploiement.py`, facultatif, bloque une mise en production dans Claude Code tant que la porte 6 n'est pas franchie ;
  - `hook_validation.py`, facultatif, demande confirmation avant qu'une validation ou une dérogation soit notée au nom d'une personne.

- **Lot 13 : site vitrine refait de zéro** (branche `feat/vitrine-refonte`) :
  - accueil « l'équipe de nuit » : six personnages en relief sous un projecteur (WebGL2 dans un Worker, image fixe sans carte graphique ou en économie de données) ; Composants, Connaissances et Mentions légales dans le même style ;
  - les 109 composants et 48 fiches d’origine et leurs adresses conservés ; catalogue et fiches chargés au premier geste ;
  - `scripts/build_site.py` écrit et vérifie les listes des pages ;
  - retirés : `website/atelier-demo/`, `website/brand/`, tri des composants, aperçu du site dans les six styles ; module « Bug ou idée ? » gardé mais non relié.

- **Lot 14 : retours d'Axel sur le site** (branche `feat/vitrine-refonte`, [audit](docs/audit/2026-12-22-audit-site.md)) :
  - Composants : chaque composant s'essaie dans la grille et s'agrandit ; filtres, croix d'effacement, réglages propres à chacun, noms français et anglais des parties ;
  - 50 squelettes nouveaux (heros, navigations, barres latérales, barres mobiles, pieds de page) et un assistant de configuration ;
  - six styles retravaillés, à appliquer à toute la page ou à copier ;
  - Connaissances : entrée par situation, demande à copier pour chaque notion, trois fiches nouvelles (onboarding, assistant de configuration, nommer les parties), 39 titres réécrits en mots simples avec le nom de métier gardé dans la fiche, notes internes retirées ;
  - logo « 04. Le Vérificateur à l'œil fort » intégré ; personnages du pied de page et des bandeaux vivants ;
  - [Ajouter au site](docs/AJOUTER_AU_SITE.md) : guide pour un composant, un squelette, une fiche ou un style ; nombres du site calculés par `build_site.py` ;
  - corrigé : Échap ignoré pendant l'ouverture d'une fiche, deux liens de sources morts, contrastes des démos sous chaque style.

- **Lot 15 : des écrans qui répondent vraiment** (branche `feat/vitrine-refonte`) :
  - `scripts/test_vivant.mjs` touche chaque commande des 160 démos ; 198 ne faisaient rien, toutes agissent ou ont une suite (`website/composants/suite.js`) ;
  - vingt écrans mobiles refaits, montrés dans un téléphone au bon format ; la partie dont on parle est éclairée, et chaque nom la montre ;
  - la page ne défile plus derrière une fenêtre ouverte ;
  - accueil : le faux écran devient un formulaire de réservation cassé, à essayer puis à faire réparer par l'équipe ;
  - Connaissances : la carte grandit et devient une page de lecture, puis reprend sa place ; une colonne, la règle en grand, le détail replié, fiches voisines.

- **Lot 11 : retour d'une vraie refonte** ([détail](docs/retours-skills/2026-12-22-refonte-cartes-et-caractere.md)) :
  - `slop_check.mjs` mesure les cartes imbriquées et les pages tout en cadres (S18) ;
  - `code_check.mjs` regroupe les constats par cause, cinq au plus (`--tout` pour chaque ligne) ; moins de fausses alertes sur le focus, les commentaires et les formulaires masqués ;
  - « Cet écran est-il mémorable, et pourquoi ? » devient obligatoire ; `ux-art-direction` traite le cas « charte existante, rendu banal » ;
  - introduction commune des 28 skills raccourcie d'environ 40 %.
- **Lot 12 : nettoyage** :
  - modèle de planches d'ambiance refait : un même contenu dans trois compositions différentes (l'ancien montrait trois fois la même) ;
  - mémo A4 (`decision-reporting`) lisible sur téléphone, impression toujours sur une page ;
  - numéros d'issues internes retirés du texte des fiches (la trace reste dans l'en-tête `issues:`) ;
  - tests visuels annoncés partout de la même façon, renvois du registre `00B` précisés ;
  - `slop_check.mjs` ne prend plus une ombre très foncée pour une lueur.

- **Lot 10 : sources de design et nettoyage (`#32` à `#35`)** :
  - `code_check.mjs` repère six obstacles de plus (K31 à K36) : zoom ou collage bloqué, clic sur un élément neutre, bouton-icône sans nom, champ sans étiquette, image sans dimensions ; testés sur le défaut et sur la forme correcte ;
  - `ux-ui-design` : inventaire de la matière avant la grille (fiche 16), réglages natifs souvent oubliés (fiche 18) ;
  - `ux-art-direction` : couleurs relevées sur le terrain, marque existante jamais citée de mémoire (fiche 07), comparaison qui commence par la vue la plus faible (fiche 08), six questions pour relire un dessin (fiche 11) ;
  - `docs/sources-design-externes.md` : ce qui est repris ou écarté de sept sources, avec leur licence ;
  - `docs/HANDOFF.md` réécrit autour de l'état actuel ; profil corrigé : aucune direction artistique n'est validée.
  - supprimés : maquettes et logos non validés (`docs/da/`), formulaire de licence commerciale devenu inutile en CC BY-SA ;

- **Lot 9 : skills relus à l'usage, bibliothèque à 109 composants, README** :
  - les 28 skills relus à partir de demandes réelles : voies courtes pour les petites demandes, contradictions levées, exemples « faible / juste » ;
  - nouvelle fiche de sauvegarde et restauration testée ; marches à suivre pour un secret exposé, une page lente et un retour arrière par hébergeur ;
  - fonction de rétractation en ligne (depuis le 19 juin 2026) dans `legal-compliance` et la porte juridique ;
  - vingt composants : dix de saisie, dix écrans, états et navigation ;
  - critère de mouvement réduit corrigé (`playState === 'running'`) ; affichage des contrôles réparé sous Windows ;
  - README raccourci et illustré, consignes de contribution dans `CONTRIBUTING.md`.

- **Lot 8 : audit de fond des skills (`#257`, `#258`)** :
  - les sept checklists d'étape réécrites, points lisibles par `porte.py`, qui signale désormais un point illisible ;
  - catalogue de squelettes dans `ux-ui-design` : 24 types de sites et d'applications, 91 pages, parcours et états, avec l'outil `squelettes.py` (chercher, comparer, dessiner une maquette, assembler) et ses tests ; fiche `27` « du besoin aux pages » ;
  - douze anciennes fiches d'interface et d'audit raccourcies : chiffres sans source, formules, hauteurs imposées et notes sur 100 retirés, redites remplacées par des renvois ;
  - skills techniques, produit et rédaction nettoyés, avec faits corrigés à la source (OWASP 2025, RGPD, licences, épinglage des actions, limites des hébergeurs) ;
  - documentation classée dans `docs/README.md` (à jour, historique, dépassé) ; 87 cas d'essai relus ;
  - bibliothèque alignée à 89 composants sur le site et dans l'index du skill : épreuve deux encres, pesée par fournée, plan de salle et marge de correspondance repris de `dev`, neuf graphiques ajoutés à l'index ;
  - huit documents dépassés supprimés de `docs/` (toujours lisibles dans l'historique Git) ;
  - `run_local_checks.py --jobs N` lance plusieurs contrôles à la fois ;
  - cas d'essai `WEB-7` et `WEB-8` écrits, non joués ; banc d'essai corrigé : le juge lit des fichiers plus longs et sait quand ils sont coupés, une session arrêtée par un plafond est « non concluante », les questions citées ne comptent plus, le rapport est gardé après chaque cas, alerte si le budget total est trop bas.

- **Lot 7 : skills du site complet (`#242` à `#247`, `#249`, `#257`)** : arborescence construite et testée (`ux-forms-navigation` fiche 14 et gabarit) ; écrans et états à prévoir (`ux-ui-design` fiche 26) ; audit d'un site par son adresse avec relevé passif `audit_url.py` (`full-project-audit` fiche 03) ; choix et lecture des outils de mesure et d'écoconception (`qa-perf-observability` fiche 05) ; recette des cookies jouée dans un navigateur, `recette-cookies.mjs` (`legal-compliance` fiche 06) ; indexable et indexé distingués (`seo-geo`), HTTPS précisé (`clean-code-security`), inventaire des transitions (`ux-motion-design`). Cas `WEB-1` à `WEB-6` écrits, non joués.

- **Lot 6 : consolidation du cahier des charges (`#260`)** : cinq gabarits d'une page dans `product-spec-docs/assets/gabarits/` (brief, exigence, story, page, changement) ; fiches 01, 02 et 04 allégées, exemples marqués « fictif », seuils d'entreprise remplacés par des exigences à choisir avec protocole ; corrections (FID remplacé par INP, Tokyo UTC+9, blocs mal fermés, code Google Docs). La porte 1 devient la seule liste de contrôle, avec trois niveaux, un prototype permis avant le vert et des cas couverts selon le risque au lieu de quotas. `porte.py` : statut `differe` et option `--niveau module`. Une story est la tranche complète, découpée en lots d'un seul skill. Priorité MoSCoW motivée ; RICE seulement avec des données réelles. Questions posées une par une avec recommandation (idée d'`interview-me`, Addy Osmani, licence MIT, reformulée). Anciens noms « Skill 0 » à « Skill 5 » remplacés par les vrais noms. Huit cas `CDC-1` à `CDC-8` écrits avant la modification.

- **Lot 5 — Heros, détecteur et cadrage (`#241`, `#260`)** : nouvelle fiche `25` de `ux-ui-design` (`3.15.0`) avec les seize familles de hero validées, la règle du premier écran « une idée, une preuve, une action » et le respect de la signature aimée par le propriétaire ; signatures `S34` (page interchangeable) et `S35` (premier écran surchargé) et chasse fixe `S22` mesurées par `slop_check.mjs`, sur-titres mieux repérés ; `code_check.mjs` compte les constats tus par `slop-ok` ; tests `scripts/test_slop_check.mjs` ajoutés à `--full` ; cas `HE-1`.
- **Cadrage aligné (`#260`)** : mêmes repères partout (1 à 3 personas, 1 à 5 fichiers par lot), seules les questions bloquantes empêchent de passer, Spec Kit facultatif, seuils Lighthouse et EcoIndex choisis par projet. Les portes et l'`orchestrateur` parlent du « responsable » : `porte.py` accepte le nom de toute personne, refuse celui d'une IA et lit encore les anciens états `[Axel]`. `SG-3` accepte les formulations équivalentes du contrôle d'accès.
- **Consolidation skills (`#259`, anti-variante cosmétique, évals de déclenchement & sync locale)** : ajout de `KPI-04` (pas de score global composite masquant un défaut critique, *avancé* / *retardé*), `KPI-05` (comparaison historique à périmètre constant et statut **Observé** / **Simulé** / **Non mesuré**) et du **Dictionnaire KPI canonique** dans `ux-dataviz-admin` (`1.7.0`, fiche `11`) ; ajout du 4ᵉ test éliminatoire *anti-variante cosmétique* dans `ux-art-direction` (`1.14.0`, fiche `08`), `brand-ui-redesign` (`1.5.0`) et `00B` (`MB-01`, propagé aux 4 copies) ; lot d'évals de déclenchement `--sans-juge` (`20261221-215633`, `2,53 USD`) → **11/11 triggers exacts**, `10/11` cas verts (`SG-3` : faux négatif lexical du regex sur « connexion côté serveur ») ; resynchronisation SHA-256 de `C:\Users\mompe\.claude\skills\` (**28/28 identiques**).
- **Lot 2 — Consolidation des 28 skills & Token Efficiency (`#260`, `#53`, `#54`)** : résolution des contradictions du trio `start-here` / `product-spec-docs` / `orchestrateur` (règle des 3 questions harmonisée avec `REPRISE-02`, `orchestrateur` ajouté à l'aiguillage, `.portes/` autorisé dans le garde-fou `start-here`, `passation-et-changement-outil.md` référencé), distinction explicite des Portes projet 0–6 (`porte.py`) face aux jalons discovery et aux 6 portes internes `brand-ui-redesign`, alignement des 4 skills d'audit sur les 4 statuts du bloc commun ; ajout des tables de routage manquantes (`maintenance-incident`, `oss-governance`, `release-deployment`) et support des chemins entre backticks dans `build_index` (couverture `index-fiches.md` **23/27 → 27/27**) ; compactage du budget **Tier 1 (~2 691 → ~1 784 tok, −33,7 %)** et de **`index-fiches.md` (~8 416 → ~6 130 tok, −27,2 %)** avec seuil d'alerte à `600` car. dans `check_skills.py`.
- **Lot 1 — Réconciliation `main`/`dev`, outils locaux & licence `CC BY-SA 4.0`** : rapatriement chirurgical depuis `dev` (`website/connaissances/` 48 fiches + `selection.js` + `mouvement.js` + panier, pont panier connaissances ↔ 85 composants, correctif `#237`, scripts `index_components.py`, `test_knowledge.mjs`, `test_component_flows.mjs`, `test_charts.mjs`, flags `--knowledge`/`--flows`/`--charts` dans `smoke_site.mjs` en conservant `.island-nav` et le hero rotatif de `main`) ; correctif mobile `.tm-mob-fill` (`display: block;`) dans `treemap-drill/treemap.css` ; unification de `scripts/run_local_checks.py` (23 étapes rapides hors-ligne + 7 Playwright `--full`), nouveau `scripts/check_counts.py` (alignement `24`/`27`/`73`/`76` → `28`/`85`), extension de `check_skills.py --budget` (Tier 1 + `index-fiches.md`), fiabilisation de `start.bat` (test TCP du port + repli `npx --no-install serve` hors-ligne) ; passage des contenus de `CC BY-NC-SA 4.0` à **`CC BY-SA 4.0`** (`LICENSE-DOCS`, 28 `SKILL.md`, `README.md`, `website/mentions-legales.html`, FAQ/meta/pieds de page du site, code conservé sous `MIT`, historique complété).
- **Documentation & passation** : création de `AGENTS.md` court en racine et réécriture de `docs/HANDOFF.md` au format « Reprendre ici » ; mise en pause volontaire de la refonte DA/vitrine (`chore/lot3-prototype-da-abc`) pour finaliser d'abord les skills.
- Portes 1 à 6 branchées comme la porte 0 : fiche `start-here/references/portes-par-etape.md`, checklists et `porte.py` livrés avec `start-here` (`assets/portes/`, copies vérifiées par `check_skills.py`), pointeur dans les 6 skills porteurs, extraction des puces et des identifiants à points dans `porte.py`, cas PT-1.
- `scripts/porte.py` : suivi des portes (checklist par étape) : `init` extrait les points d'une checklist, `check` refuse un vert sans preuve, un point [Axel] sans validation d'Axel, une dérogation incomplète, et liste ce qui bloque encore. Tests : `scripts/test_porte.py`.
- Skill `blind-journey-audit` 1.0.0 : prompt d'audit UX à l'aveugle d'un parcours, gabarit prêt à remplir, exploitation des retours ; entrée dans l'orchestrateur et `start-here`, cas de déclenchement AB-1. Contrôle automatique du nombre de skills et de la table de l'orchestrateur.
- Skill `orchestrateur` 0.1.0 : brief vers `spec.md`, `plan.md` et lots (un skill, un contexte copié, critères vérifiables, dépendances et `[P]`), relais `BLOQUE.md` / `DEBLOCAGE.md`, compatibilité Spec Kit et OpenCode sans dépendance. Contrôleur local `scripts/check_lots.py` (+ tests, branché dans `run_local_checks.py`), exemple fictif `assets/exemple-boutique-jeux/`, cas d'évaluation `ORC-1/2`.
- Consolidation & audit final 26 skills (`#121`, `#232`) : ajout du 4e exemple autonome exécutable (`skills/ux-component-library/assets/exemples/trace-waterfall.html` en variante expressive et `-clean`, testé au clavier à 320 px dans `test_exemples.mjs`), branchement CI de `test_feedback_security.mjs`, mise à jour `docs/roadmap-consolidation.md` & `docs/HANDOFF.md`, et rapport critique `docs/audit/2026-12-15-audit-consolidation-26-skills.md`.
- Reprise autonome, audit orienté transformation & refonte sans régression (`#239`) : nouvelle fiche `skills/start-here/references/reprise-audit-refonte.md` (`REPRISE-01/02`, `AUDIT-REPRISE`, `AUDIT-TRANSFO`, `REDESIGN-01`, `MIG-01`), harmonisation de `start-here`, `full-project-audit` (`2.7.0`), `ux-fundamentals-audit` (`1.2.0`), `brand-ui-redesign` (`1.4.0`), `design-excellence-review` (`1.3.0`), cahier `05`, et 6 cas d'éval automatisés (`RP-1..6` dans `evals/cases/reprise-refonte.yaml`).
- Sécurité des skills (`#240`) : expurgation stricte des secrets sur toute la chaîne d'audit (`SEC-AUDIT-REDACT`), minimisation allowlist et opt-in diagnostique du module « Bug ou idée ? » (`PRIV-FEEDBACK`, `ux-feedback-module` `2.0.0` et `website/feedback/feedback.js`), durcissement `TRUST-INPUT` contre les sources externes non fiables, tests déterministes (`test_feedback_security.mjs`), évals hostiles (`SEC-1..3`) et inventaire `docs/audit/2026-12-15-securite-skills-snyk.md`.
- Documentation vivante dans `product-spec-docs` avec pilote de reprise hors ligne, vérification des contrats et tests de diffusion par public (#225).
- Contrôle strict des liens et ancres Markdown des skills, guides et scénarios (#230).
- Revue de `seo-geo`, séparation entre visibilité et confidentialité, politique par éditeur et cas de recette sur les PDF privés (#233 à #236).

### Vitrine et contexte du 14 décembre 2026

- Volume 3D manipulable, encres superposables et composition typographique réglable remplacent l’introduction chronométrée.
- Nouvelle direction éditoriale. Le Studio mélange six styles avec des choix indépendants de typographie et de formes. Le réglage est local au navigateur.
- Le format compact de la sélection conserve les composants, personnalisations, limites, conseils cochés et contraintes d’accessibilité. Comparaison en caractères avec la version détaillée.
- Bloc commun des 25 skills ramené de 3 135 à 1 685 caractères. Lecture ciblée des références et réutilisation des décisions du projet.
- Correction d’un événement de fermeture tardif qui effaçait l’adresse de la nouvelle fiche lors d’un aller-retour rapide.

### Mouvement et connaissances du 14 décembre 2026

- `ux-ui-design` 3.13.0 et `ux-motion-design` 1.5.0 examinent la transition de vue et l’entrée en cascade dès la conception. Le profil distingue les deux décisions, y compris pour un affichage immédiat.
- La vitrine propose deux expériences sur des estampes avec retour, ralenti et version immobile. Le manuel filtre aussi le sommaire, mémorise une sélection et permet la copie manuelle de la consigne.
- Le catalogue assemble le style courant, les composants et les conseils cochés dans une consigne consultable avant copie. Les éléments peuvent être retirés individuellement.

### Atelier et choix des composants du 14 décembre 2026

- `ux-component-library` 1.3.0 compare des composants par usage, avec une recherche locale, 30 pistes de composition, huit fins de page et trois démonstrations manipulables. La lentille, le chargement du relevé et le cahier se consultent sans serveur.
- `ux-motion-design` 1.4.0 nomme les mouvements en français et anglais et décrit comment les composer et les observer au ralenti. Trois scénarios supplémentaires vérifient le routage attendu.
- Le squelette de factures partage un reflet entre six zones. La vérification du catalogue rejette les clés dupliquées. La CI contrôle aussi l’index isolé et les interactions de l’atelier.

### Ajouté

- **76ᵉ composant prêt (`gooey-menu` *Liquid Design / Metaballs*), Studio live des 10 Styles & DA dans `website/composants/` & barre de navigation fondue/liquide** : déplacement et approfondissement du répertoire des 10 Directions Artistiques (`ux-art-direction/references/10-repertoire-styles-et-da.md` `1.8.1`) vers l'onglet **« 10 Styles & DA (site live) »** (`#styles-da` / `#da-<id>`) montrant le **vrai site vitrine** restylé en direct via `website/da-themes.css` (`?da=<id>`), accompagné des rubriques *Pourquoi ça fonctionne*, *Ce qui le rend spécial*, *Comment c'est construit* et *Limites* ; nouveau menu goutte `#76` (`gooey-menu`) ; transitions fluides entre écrans (`ux-motion-design` `1.2.0` + `@view-transition`) ; barre de navigation centrée à contraste inversé, libellés au survol et calque liquide *gooey* (`#site-dock-goo`) reliant goutte active et goutte survolée.
- 75ᵉ composant prêt (`corner-cutout-card`) & **refonte du dock du site en Encoche + Bulle satellite** : carte à découpe d'angle concave C¹-continue épousant une coche `✓` ou une croix `×` ; personnalisation désormais strictement contextuelle dans `website/composants/` (affichée uniquement avec les réglages propres du composant) ; refonte de la navigation globale du site en **encoche architecturale soudée au bord bas** (épaules concaves + pastille liquide + effet loupe en cloche) + **bulle satellite** pour la bascule clair ↔ sombre ; ajout du Principe `11` (**Interface Potemkine S31**) et nommage de la **Révélation circulaire ancrée au geste** dans `website/connaissances/` et `ux-motion-design`.
- 74ᵉ composant prêt (`notch-dock`) & **personnaliseur en direct dans `website/composants/`** : nouveau composant **Dock latéral en encoche** (*edge-docked side dock*, encoche soudée au bord, arrondis inversés en S, bulle détachée et effet loupe en courbe en cloche avec repli mobile en bas) ; panneau de personnalisation en direct dans la modale détail (accent + sélecteur libre avec contraste WCAG, rayons des coins, rythme d'animation et leviers propres par composant sur les démos phares) injectant automatiquement les réglages choisis dans le prompt IA.
- Refonte du site vitrine en DA **Galerie Startup** (`website/`) : thème sombre par défaut avec bascule clair/sombre, navigation flottante **Dynamic Island** (`.island-nav`), ouverture courte sans bouton passer, mot rotatif mesuré (`[penser / vérifier / chercher / structurer / douter]`), section Avant/Après avec courbe SVG animée, barre segmentée `175 000 mots`, sélecteur `.agents/profile.md`, échelle de preuve `N1 → N6` sur une ligne, accordéon des 24 skills et 2 packs d'installation ciblés (*Interface & Anti-slop*, *Code, Qualité & Ingénierie*).
- Multi-DA et animations obligatoires sur `website/composants/` : 6 directions artistiques (`galerie`, `editorial`, `clinique`, `terminal`, `atelier`, `botanique`, mix par défaut) dans `tokens.css` et `demo.css`, vitrine contextuelle à 4 graphiques, aperçus live en `<iframe>` paresseux (`IntersectionObserver`, plafond 14 actifs) et animations d'entrée progressives sur les 24 composants de données/graphiques ; ajout de `/composants/` à `sitemap.xml` et balises `canonical` / `og:*`.
- Évolutions `website/connaissances/` : séparation en 10 **Principes fondamentaux** (`01`–`10`) et 3 **Conseils pratiques** (`C1`–`C3`), filtres dédiés, modale `<dialog>` d'inspection des sources cliquables et bouton « Copier pour mon IA » sur chaque fiche.
- Symétrie des deux piliers maîtres (`ux-ui-design` `3.10.0` et `clean-code-security` `2.3.0`) avec tables de routage dédiées, 12 retours terrain portfolio (`S30` titre coupé en plein mot et correctifs trame/position dans `slop_check.mjs`, sens des couleurs, modèle portfolio candidat, 3 intensités, axe commun de frise, règle d'animation progressive des graphiques dans `ux-dataviz-admin` `1.4.1`, `ux-motion-design` `1.1.1` et `ux-component-library` `1.1.1`).

- Contextualisation autonome en 3 paliers, préambule compressé & banc 4 bras *Archiflux* / *Gestia* (`#54`, `#70`, `#78`, `#79`, `#82`, `#83`, `#121`, `#8`) : réduction de ~55 % du bloc commun `shared/skill-preamble.md` dans les 24 skills (`-12 000+` tokens cumulés) ; nouvelle fiche `skills/start-here/references/contextualisation-autonome.md` (carte compacte des disciplines `< 450 mots`, gating 3 paliers et protocole d'approfondissement métier autonome) ; enrichissement de `ux-ui-design` (`3.8.0`, fiche `19` §4), `start-here` (`1.4.0`), `project-discovery-validation` (`2.1.0`) et `brand-ui-redesign` (`1.1.0`) ; plan de consolidation des `111` issues ouvertes dans `docs/roadmap-consolidation.md` ; scénarios `CX-1..CX-3` et banc `compare_skills.py` à 4 bras (`aucun`, `actuels`, `prompt-expert`, `suite`) avec métriques tokens/coût sur `archiflux` et `gestia`.
- 6 derniers composants prêts — bibliothèque complète (`#22`, `#25`, `#29`, `#30`, `#45`, `#49`, `73` démos sur `73`) : `data-table`, `kanban-board`, `settings-page`, `map-list-split`, `overview-detail` et `semantic-zoom-timeline` branchés sur `tokens.css`.
- 6 nouveaux composants prêts (`#16`, `#42`, `#43`, `#46`, `#47`, `#48`, `67` démos sur `73`) : `intensity-zones`, `total-breakdown`, `percentile-strip`, `small-multiples`, `annotated-story` et `treemap-drill` branchés sur `tokens.css`.
- 6 nouveaux composants prêts (`#26`, `#31`, `#39`, `#40`, `#41`, `#50`, `61` démos sur `73`) : `notification-inbox`, `mega-menu`, `waffle-chart`, `diverging-bars`, `quota-forecast` et `version-diff` branchés sur `tokens.css`.
- Mode D dans `ux-component-library` 1.1.0 & 6 nouveaux composants (`#12`, `#14`, `#24`, `#27`, `#37`, `#52`, `55` démos) : nouvelle fiche `04-refonte-et-adaptation-composant.md` et scénario/cas YAML `CL-6` pour refondre un composant existant ou recréer un composant issu d'un autre skill/kit sur les jetons du projet ; démos `stacked-bars`, `funnel-chart`, `date-range-picker`, `onboarding-checklist`, `inline-sparkline` et `reading-map` branchées sur `tokens.css`.
- Écosystème outils IA, patrons visuels & 3 nouveaux composants (`#10`, `#11`, `#17`, `49` démos) : `calendar-heatmap`, `range-bar` et `project-timeline` branchés sur `tokens.css` ; guide curaté `docs/ecosysteme-outils-externes.md` (Modern Web Guidance, Chrome DevTools MCP, `design.md` / `awesome-design-md`, `stitch-skills`, `a2ui`, `harness2`, `elephant-goldfish-model`, `langextract`, `timesfm`, `ai-edge`) ; patrons archétype artisanal et rail d'icônes étroit dans `ux-art-direction` 1.5.0 (avec annonce obligatoire du mode de surface dès la ligne 1, fix `AS-9`) ; règle gestuelle par type de widget dans `ux-motion-design`.
- Vague `M3` Ingénierie & Data/IA (`#134`, `#135`, `#138`, `#140`, `#142`, `#143`, `#158`, `#164`, `#168`, `#174`, `#175`, `#177`) : 5 fiches opérationnelles (`clean-code-security` 2.2.0 fiches `07` et `08`, `api-data-architecture` 2.1.0 fiche `05`, `qa-perf-observability` 2.2.0 fiche `04`, `ux-dataviz-admin` 1.3.0 fiche `13`), scénarios et cas YAML automatisés `VP-13` à `VP-17` (`evals/cases/ingenierie-data.yaml`).
- Sémiotique sur le site (`#92`), 4 ressources intégrées & correctifs passe 1 bis : 13e fiche `Sémiotique & affordances` sur `website/connaissances/` reliée à `status-history` ; crédits et principes reformulés de Keyline Icons (`13-conventions-icones-visionneuse.md`, `brand-ui-redesign`), *Dinggao* / `@VaneAILab` (hiérarchie par le rythme, amorti physique, prompt anti-slop dans `library.js`), *Liquid Glass* (verre optique vs slop `S6`, contraste sur fond mouvant) et *VoltAgent/awesome-design-md* (format `DESIGN.md`) ; `ux-ui-design` 3.7.0 (1–2 zones sans double menu, essentiel sans scroll `100dvh`, icône `Passer` en SVG).
- Nouveau skill autonome `brand-ui-redesign` 1.0.0 (24e skill), divulgation progressive & sémiotique : protocole de refonte globale de zéro en 6 portes (diagnostic, plateforme de marque, système de logo SVG, grammaire sémiotique, planches d'ambiance, design system, maquettes HTML `1440`/`375 px` et migration par lots) ; fiche `ux-ui-design` `21-semiotique-et-affordances.md` (3.6.0 : triade de Peirce, affordances perçues, divulgation progressive par défaut) ; correctifs post-comparaison (`S18` 1 carte max, `S27` icônes SVG utilitaires, mobile `100dvh`, `0 px` à `375 px`, déclenchement automatique `ux-art-direction` 1.4.0) ; scénarios `VP-11` et `VP-12`.

- Composants prêts, panneau morphing & refonte Connaissances (`#9`, `#13`, `#15`, `#18`, `#19`, `#20`, `#21`, `#23`, `#28`, `#38`, `#44`, `#51`, `#123`) : 12 nouveaux composants fonctionnels et branchés sur `tokens.css` (portant la bibliothèque à 46 composants en démo sur 73) ; ouverture directe des fiches en panneau `<dialog>` avec transition d'élément partagé dans `website/composants/` ; refonte éditoriale de `website/connaissances/` en index dépliable (`<details>`) relié aux 12 démos réelles ; correction du passage à la ligne du menu principal dans `styles.css`/`menu.js`.
- Guides décisionnels & vague 2 cognition/latence (`#4`, `#5`, `#88`, `#98`, `#99`, `#102`) : fiche `ux-forms-navigation` `12-guide-choix-navigation.md` (1.2.0), fiche `ux-dataviz-admin` `12-guide-question-graphique.md` (1.2.0), fiche `ux-ui-design` `20-perception-gestalt-typo-latence.md` (3.4.0 : Gestalt, typographie cognitive `55–75ch` / `tabular-nums`, seuils de réactivité de Nielsen), scénarios `VP-8` à `VP-10`.
- Plan UI niveau Impeccable + `#112` + `#128` + `#70` : quatre modes de surface (`persuader`, `opérer`, `lire`, `exposer`) dans `ux-ui-design` fiche `16`, fiche `ux-art-direction` `07` (monde visuel, planches d'ambiance `docs/da/planches.html` `[MB-01]`, créativité sans copie `[ORI-01]`), gabarit `assets/planches.html`, script `scripts/tirage_direction.mjs`, motifs `S23–S26` et contrôles `K27–K30` dans `code_check.mjs`, fiche `18` (`[EXC-01]` : 8 principes Apple transposés en décision interne + 9 piliers + 4 commandes d'action), scénarios `AS-9` à `AS-11`.
- Moteur transverse (`#53`, `#54`, `#56`, `#81`, `#97`, `#121`, `#80`) : niveau de détail indépendant de la rigueur dans le profil et le bloc commun ; protocole de reprise à froid et passations multi-agents ; extraction des tokens dans `run_evals.py` et contrôle `--budget` + doublons `00B` dans `check_skills.py` ; modes `ciblé`/`exploratoire`/`exhaustif` et matrice unités × contrôles dans `full-project-audit` 2.4.0 ; fiche `gouvernance-connaissances.md` ; consolidation `docs/roadmap-consolidation.md` et nouveau skill autonome `design-excellence-review` 1.0.0 (23e skill).
- Bibliothèque de composants & site (`#1`, `#2`, `#6`, `#123`) : socle `website/composants/tokens.css` branché sur les 34 composants prêts (avec valeurs de secours), `check_components.py` étendu, correction de tous les constats `code_check.mjs` (0 fort, 0 à vérifier), bascule clair/sombre et sélecteur `--ui-accent` sur la bibliothèque, et pilote `website/connaissances/` (12 fiches vulgarisées et sourcées).
- Vague pilote d'intégration des fondements (`#83`, `#84`, `#85`, `#146`, `#147`, `#148`, `#150`, `#152`, `#160`, `#175`) : fiche `ux-ui-design` `19-profils-sectoriels-socle.md` (architecture 4 couches + packs Santé/Finance et Sport/IoT), fiche `clean-code-security` `06-etats-metier-et-precision-numerique.md` (`STATE-01..04`, `NUM-01..04`) et garde-fous agents `05`, fiche `ux-dataviz-admin` `11-mesures-kpi-et-qualite-donnees.md` (`STAT-01..03`, `KPI-01..03`, 6 dimensions qualité), protocole de validité dans `evals/README.md` et scénarios `VP-1` à `VP-7`.
- Premières évaluations réelles (issue n° 8) : 21 cas joués avec Claude Code, et comparaison sur 4 demandes (page d'accueil, dashboard, formulaire, audit) entre aucun skill, la suite, `frontend-design` d'Anthropic, Impeccable et les règles de Vercel. Corrigé : descriptions de 6 skills pour qu'ils se déclenchent sur des demandes courtes, consigne suspecte signalée par tous les skills, « on continue » dans start-here. `ux-ui-design` fiche 16 §1.1 : test du choix par défaut, ouverture par l'élément propre au sujet, une seule audace (idées reformulées d'Anthropic et d'Impeccable, Apache 2.0).
- Bibliothèque de composants refaite : index rangé par intention (comprendre une donnée, se repérer, agir, état, caractère, écrans), cartes avec aperçu ou question à laquelle le composant répond, page détaillée par composant avec versions ordinateur et téléphone côte à côte ; 16 composants innovants ajoutés en idée (issues n° 37 à 52) ; critères d'un très bon composant sourcés (Cleveland et McGill, Borkin et al., Shneiderman, loi de Jakob, WCAG 1.4.10) dans `ux-component-library` fiche 02 ; script `scripts/component_previews.mjs`.
- `ux-ui-design` 3.2.0 : audit du code d'interface (issue n° 3). Fiche 17 (méthode « système de design d'abord », détecteur puis jugement puis contre-vérification, plans de correction exécutables par un autre agent avec drapeaux DÉCISION et TOUCHE-DS, contrôles manuels) et détecteur sans dépendance `scripts/code_check.mjs` (26 contrôles K1–K26 sur CSS, HTML, JSX, Vue, Svelte). Méthode et règles adaptées d'UNSLOP par Oleg.Design (CC BY 4.0), reformulées ; code écrit pour la suite. Scénarios AS-7 et AS-8.
- Bibliothèque de composants : anneaux de progression, interface de conversation, barres, courbe, diagramme de Sankey ; 23 composants et graphiques à venir listés dans le catalogue, chacun suivi par une issue GitHub.
- Skill `decision-reporting` : documents pour un décideur (note d'une page, mémo de décision, rapport d'avancement, version direction d'un audit), gabarit A4 imprimable et recette.
- Skill `academic-writing` : mémoires et livrables académiques (consignes, plan, sources vérifiées, APA 7, gabarit Word, script de vérification du livrable, intégrité).
- Skill `synthetic-data` : fausses données cohérentes et reproductibles, générateur foyers et budget qui vérifie ses invariants.
- `ux-ui-design` 3.1.0 : anti-slop vérifiable. Fiches 14 (usage de la largeur d'écran), 15 (22 signatures « générée par IA » et leur détection), 16 (brief et gabarits), cinq gabarits sans dépendance (vitrine, outil métier, dashboard, produit, article) et détecteur `scripts/slop_check.mjs` à 1280, 1440 et 1920 px.
- Banc d'évaluation automatique (`evals/cases/`, `scripts/run_evals.py`) : contrôle de format gratuit en CI, lancement réel à la main.
- Bibliothèque de composants : neuf composants mobile, PWA et navigation (barre d'onglets, palette de commandes, indicateur d'étapes…).
- `presentation-html` 1.3.0 (deux retours d'expérience de soutenance et l'analyse de la meilleure présentation du propriétaire) :
  - cadrage : fiche par public avec liste noire de mots, matrice « exigence → diapo », scène phare, décision demandée et fin sans « Merci » seul ;
  - chiffres : statut observé / simulé / supposé, source unique, valeurs provisoires `.fictif` gérées par le moteur ;
  - trois registres (sobre, éditorial motion, spectaculaire) et une identité tirée du sujet (palette, personnage, captures réelles) ;
  - moteur : transitions en Web Animations sans View Transitions ni balayage (aucun flash noir), morphing FLIP `data-morph`, vignettes sans id ni contrôle actif, messages entre fenêtres vérifiés, sommaire opaque, règles de base à spécificité nulle ;
  - script modifiable par toute l'équipe dans le prompteur, « Copier mes retours » avec consigne prête pour l'IA ;
  - recette plus stricte (blanc mort, étiquettes sporadiques, halos, police système, canvas, liste noire, ids en double) et script `assets/recette.mjs` (captures, planche contact, transitions, mouvement réduit, mode présentateur, temps de parole sur toute la séance).
- `ux-dataviz-admin` : fiche `10` de graphiques décisionnels (cascade, fourchette, sensibilité et point de bascule, rupture d'axe), générés depuis les données.
- Skill `ux-motion-design` : principes et recettes du motion design pour le web et les présentations (courbes, durées, chorégraphie, défilement, transitions, typographie animée), avec garde-fous d'accessibilité et liste des clichés à éviter.
- Test de fumée dans un navigateur (`scripts/smoke_site.mjs`, en CI) : accueil, bibliothèque et toutes les démos, à 1280 et 375 px, avec et sans mouvement réduit.
- Menu mobile sur le site (sous 680 px), `robots.txt`, `sitemap.xml`, en-têtes de sécurité Netlify.
- Ce fichier.

### Modifié

- Nettoyage de `website/` et documentation : suppression du script mort `website/menu.js` (remplacé par `.island-nav`), contrôle `.island-nav` dans `scripts/smoke_site.mjs`, mise à jour de `README.md` (24 skills, `brand-ui-redesign`, 2 packs CLI) et de `docs/HANDOFF.md`.
- `presentation-html` : choix de style au démarrage (sobre et classique, ou start-up et motion design) et mode « motion » appuyé sur `ux-motion-design`.
- Module « Bug ou idée ? » : boutons en icônes sur téléphone, `?retours=0` pour voir le site comme le public, liste « Mes retours » construite sans HTML interpolé.
- README : structure du dépôt, bibliothèque de composants et vérifications.

### Corrigé

- Débordement horizontal de la barre du haut à 375 px.

## 2026-12-02

### Ajouté

- Skill `ux-component-library` 1.0.0 et bibliothèque de composants (`website/composants/`) : 20 composants avec démo, code, prompt, lot de prompts et copie en un seul fichier ; `scripts/check_components.py` et ses tests.
- Module « Bug ou idée ? » sur le site, actif seulement en local.
- Statut obligatoire de chaque vérification (Exécuté, Lu dans le code, Simulé, Non fait) dans le bloc commun ; vérification de l'installation dans `start-here` 1.2.0 ; table de couverture dans `full-project-audit` 2.3.0 ; porte de sortie dans `qa-perf-observability` 2.1.0.
- Scénarios de test pour ces règles et pour la bibliothèque (`evals/scenarios.md`).
- Rapport d'audit complet (`docs/audit/2026-12-02-rapport.md`).

### Modifié

- `presentation-html` 1.1.0 : moteur sans thème imposé, règles anti-slop, recette automatique `deckAudit()`.
- `release-deployment` 1.1.0 : Markdown réparé, aucun tag poussé sans accord.

## 2026-11-30

### Ajouté

- Skill `presentation-html` avec son moteur de présentation prêt à l'emploi.
- Retour d'expérience de fin de chantier sur les skills.
- Icônes SVG à la place des emoji ; maquette HTML avant toute nouvelle interface.

## 2026-11-29

### Ajouté

- Fiches SOLID et ACID ; retours terrain LunAndRun appliqués (6 lots).
- Prompts de veille et de correction pour l'étude des skills populaires.

## 2026-11-26

### Ajouté

- Import des skills depuis Drive, point d'entrée `start-here`, bloc commun partagé, index généré des fiches.
- Skill `legal-compliance` ; découpage de `ux-ui-design` en cinq skills.
- Vitrine : identité éditoriale claire, polices hébergées, démo avant/après réelle, prompt par skill, `start.bat`.
- CI : vérificateur des skills, scénarios de test manuels.

### Modifié

- Licence des contenus : CC BY-NC-SA 4.0, licence commerciale sur demande.
