# Index des fiches de la suite

<!-- Généré par scripts/check_skills.py --fix à partir des tables de routage des SKILL.md. Ne pas modifier à la main. -->

Utilisation : repérer la ligne qui correspond à la tâche, charger le `SKILL.md` du skill indiqué, puis seulement la fiche citée. Chemins relatifs au dossier du skill (`<skill>/references/...`). Si le skill n'est pas installé, le signaler à l'utilisateur.

## academic-writing

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/01-cadrage-consignes-plan.md` | Matrice « exigence → section » tirée des consignes et de la grille, types d'écrits, problématique, question d… | Toujours, au démarrage d'un écrit ou à la reprise d'un brouillon |
| `references/02-recherche-litterature-sources.md` | Où chercher (Google Scholar, HAL, Cairn, Persée, OpenEdition, theses.fr, bases de l'école), équation de reche… | Avant d'écrire l'état de l'art, et à chaque nouvelle source citée |
| `references/03-citations-bibliographie-apa7.md` | APA 7 en français (citations dans le texte, bibliographie par type de document), citation directe ou paraphra… | À chaque citation, et à la relecture de la bibliographie |
| `references/04-gabarit-word-verification.md` | Gabarit Word ou équivalent (styles, sommaire, pagination par sections, légendes et renvois, annexes, export P… | À la mise en forme, et avant chaque envoi au tuteur ou dépôt |
| `references/05-retours-versions-groupe.md` | Tableau de suivi des retours du tuteur, versions datées, travail de groupe (répartition, traçabilité des cont… | Dès qu'un retour arrive, qu'une version part, ou que l'écrit est coll… |
| `references/06-integrite-ia-chiffres.md` | Plagiat et auto-plagiat, détecteurs de similarité et leurs limites, reformulation honnête, déclaration d'usag… | Toujours avant un dépôt ; dès qu'un chiffre, un extrait réutilisé ou… |

## api-data-architecture

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/00-index-persistance-preuves.md` | Taxonomie des preuves [N1] à [N6] · Principes ACID & fondements Local-First · Règles de cohérence stricte ave… | Toujours obligatoire dès l'activation du skill |
| `references/01-modelisation-indexation-migrations.md` | Normalisation relationnelle (3NF mesurée) · Typage strict (UUIDv7/v4, décimaux exacts, UTC ISO 8601) · Contra… | Dès qu'on crée ou modifie un schéma SQLite / PostgreSQL / IndexedDB |
| `references/02-contrats-api-erreurs-pagination.md` | Conception d'API REST/JSON claire · En-têtes d'idempotence (Idempotency-Key) · Pagination par curseur ou page… | Dès qu'on conçoit ou documente des endpoints ou échanges front/back |
| `references/03-privacy-chiffrement-sauvegardes-rgpd.md` | Privacy by Design (RGPD Art. 5 & 25) & minimisation · Chiffrement au repos et en transit · Anonymisation / So… | Dès que l'application stocke des données utilisateurs ou sensibles |
| `references/04-transactions-acid.md` | Garanties ACID, délimitation d'une transaction autour d'une opération métier, effets externes après validatio… | Toute écriture multi-tables, paiement, stock, réservation, accès conc… |
| `references/05-local-first-et-plans-bdd.md` | Plans d'exécution EXPLAIN, index composites ordonnés, zéro N+1 (#138), stockage Local-First durable, file hor… | Requête SQL critique, optimisation d'index, application hors ligne ou… |
| `references/06-pipelines-gouvernance-contrats-et-privacy.md` | Pipelines idempotents et lignage (#159), gouvernance & contrats de données/API (#141, #161), Privacy by Desig… | Import/ETL, API versionnée, dictionnaire de données ou cycle de vie R… |

## blind-journey-audit

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/01-gabarit-prompt.md` | Gabarit de prompt prêt à remplir, avec rôle, contexte, parcours, format de réponse | Toujours, pour rédiger |
| `references/02-exploiter-les-retours.md` | Tri des remarques, plan de corrections, validation protocole, limites | Quand les retours des IA sont reçus |

## brand-ui-redesign

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/01-methode-refonte-globale.md` | Protocole en 6 portes validées, livrables par phase et migration par lots | Toujours au démarrage d'une refonte globale |
| `references/02-identite-logo-et-semiotique.md` | Plateforme de marque courte, système de logo SVG (symbole + mot + favicon) et grammaire sémiotique | Portes 2 et 3 (identité, logo, signes et affordances) |

## clean-code-security

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/00-index-clean-code-preuves.md` | Taxonomie des niveaux de preuve [N1] à [N6], primauté du principe KISS sur la sur-abstraction, et règles de q… | Obligatoire (Toujours actif) |
| `references/01-architecture-modulaire-kiss-decouplage.md` | Séparation stricte Domaine Métier / Persistance / Interface UI, application pragmatique des principes SOLID,… | Structure, écriture ou refactoring de code métier ou UI |
| `references/02-securite-applicative-owasp-secrets.md` | Application des contrôles OWASP Top 10 et OWASP ASVS : validation stricte aux frontières, requêtes paramétrée… | Manipulation d'entrées utilisateur, auth, fichiers ou réseau |
| `references/03-hygiene-git-nettoyage-scripts-locaux.md` | Propreté du dépôt (absence de fichiers *_old, *_backup, *_v2 ou de code commenté), configuration strict du .g… | Création de dépôt, fin de lot ou phase de nettoyage |
| `references/04-solid-mesure.md` | Les cinq principes SOLID (responsabilité unique, ouvert/fermé, substitution de Liskov, ségrégation des interf… | Conception ou revue d'un module métier, d'une interface ou d'une hiér… |
| `references/05-agent-ia-en-production.md` | Compte IA connecté à la production : lecture seule par défaut, écriture temporaire, secrets chiffrés, textes… | Dès qu'un assistant IA reçoit un accès à une application en productio… |
| `references/06-etats-metier-et-precision-numerique.md` | Machines à états finis, transitions interdites, idempotence (#150) ; précision numérique, monnaie sans float… | Statuts métier critiques, paiements, facturation, mesures physiques,… |
| `references/07-securite-design-et-contrats.md` | Modèle de menaces léger, fail-closed, chaîne de dépendances (#135), préconditions aux frontières, erreurs typ… | Conception d'une fonction critique, gestion d'accès, dépendance ou co… |
| `references/08-ingenierie-ia-prompts-et-evals.md` | Séparation consignes/données, sorties structurées validées, jeu d'eval fixe avant retouche et validité des me… | Fonctionnalité LLM/agent, prompt applicatif, évaluation ou benchmark… |
| `references/09-architecture-graphes-et-resilience.md` | Monolithe modulaire d'abord, graphe de dépendances acyclique (DAG), SWEBOK pragmatique, timeouts, réessais id… | Décision d'architecture, découpage de modules, appels réseau ou tolér… |
| `references/10-ddd-complexite-algo-et-concurrence.md` | Exigences vérifiables (#130, #167), DDD pragmatique (#131, #132), complexité & structures adaptées (#137), co… | Modélisation métier complexe, goulet d'étranglement algorithmique ou… |

## decision-reporting

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/00-structure-pyramide-scqa.md` | Conclusion d'abord, principe de la pyramide (Minto), SCQA, titres qui affirment, un message par paragraphe, f… | Toujours, avant d'écrire la première ligne |
| `references/01-formats-modeles.md` | Modèles prêts à remplir : note de synthèse d'une page, mémo de décision (options, coûts, risques, décision de… | Dès que le format du document est connu |
| `references/02-chiffres-preuves-graphiques.md` | Statut observé / simulé / supposé, fourchettes plutôt que valeurs uniques, probabilités en mots calibrés, une… | Dès qu'un chiffre, un coût ou un graphique entre dans le document |
| `references/03-langage-anti-slop.md` | Liste noire de jargon par public, phrases courtes, verbes d'action, remplissage à supprimer (superlatifs creu… | Pendant la rédaction et à chaque relecture |
| `references/04-sorties-recette.md` | Sorties HTML A4, Word et PDF, cohérence avec la présentation (`presentation-html`), recette complète avec sta… | Avant de livrer |

## design-excellence-review

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/01-grille-excellence-maison.md` | Grille des 8 principes obligatoires, 9 piliers, critères observables, contre-exemples et format du verdict | Toujours, dès l'activation |

## full-project-audit

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/00-methodologie-audit-gravite.md` | Gravité P0–P3, règles d'honnêteté, lecture seule, KISS / Table Rase | Toujours (dès l'activation) |
| `references/01-grille-inspection-multi-domaine.md` | Profils d'audit et contrôles Blocs A à G (dont CHK-UX-01 à 08 et Bloc G) | Toujours (lors de l'inspection) |
| `references/02-template-rapport-remediation.md` | Format du rapport, correctifs P0/P1, Table Rase et lots de remédiation | Pour rédiger le rapport final |
| `references/03-audit-a-partir-d-une-adresse.md` | Audit d'un site par son adresse, seule ou avec le dépôt : profondeur, limites, relevé passif `assets/audit_ur… | Dès que la demande donne une adresse de site |

## legal-compliance

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/00-cadre-qualification-sources.md` | Qualification du projet (éditeur, public, données, vente), matrice des obligations, sources officielles, nive… | Toujours, avant toute rédaction |
| `references/01-mentions-legales.md` | Contenu obligatoire des mentions légales selon le type d'éditeur, hébergeur, cas du particulier, modèle | Tout site ou application publiée |
| `references/02-rgpd-confidentialite-cookies.md` | Politique de confidentialité, bases légales, durées, droits, registre, sous-traitants, transferts, violations… | Dès qu'une donnée personnelle est collectée ou qu'un traceur non exem… |
| `references/03-cgu-cgv.md` | CGU, CGV B2C (information précontractuelle, rétractation, garanties, médiation) et B2B (paiement, pénalités),… | Compte utilisateur, contenu publié par des utilisateurs, vente ou abo… |
| `references/04-mise-en-oeuvre-verification.md` | Intégration dans le produit (pages, liens, bandeau cookies sans dark pattern, formulaires, tunnel de commande… | Au moment d'intégrer les documents et avant la mise en ligne |
| `references/05-droit-a-l-image.md` | Droit à l'image : autorisation écrite ou modèle « faible friction » avec ses limites, règles pour les mineurs… | Dès que le site publie des photos de personnes reconnaissables |
| `references/06-recette-cookies-et-traceurs.md` | Inventaire des traceurs, situations à jouer (avant, refus, accord, retrait), relevé `assets/recette-cookies.m… | Vérifier un bandeau ou un site existant |

## maintenance-incident

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/00-triage-runbooks-sauvegardes.md` | Matrice de triage P0–P3, runbooks d'urgence, sauvegardes et restauration | Toujours dès l'activation |

## orchestrateur

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/format-spec.md` | Gabarit de `spec.md`, limite de 3 questions, champs « À FOURNIR », exemple | Étape 1, dès qu'il faut écrire ou relire un cahier des charges |
| `references/format-lot.md` | Gabarit d'un lot, règles de découpage, parallélisme `[P]`, contexte copié, modèle petit ou fort | Étape 3, à chaque création de lot |
| `references/choix-du-skill.md` | Table de routage livrable vers skill, ordre de décision, cas de conflit ou d'absence | Étape 3, pour remplir le champ `skill` |
| `references/relais.md` | `BLOQUE.md`, `DEBLOCAGE.md`, compte rendu de lot télégraphique, fiche de décision pour le responsable | Étapes 5 à 7, dès qu'un lot bloque ou se termine |
| `references/compat-opencode.md` | Utilisation avec OpenCode, Claude Code, Spec Kit ; ce qui reste à vérifier au pilote | Quand on lance les lots avec un outil précis |

## oss-governance

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/00-licences-sca-security-codeowners.md` | Licences SPDX, compatibilité dépendances, audit SCA, SECURITY.md et CODEOWNERS | Toujours dès l'activation |

## presentation-html

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/00-narration-structure.md` | Fiche par public et liste noire de mots, matrice « exigence → diapo », scène phare, structure assertion-preuv… | Toujours, avant d'écrire la première diapo |
| `references/01-direction-artistique-animations.md` | Brief DA, identité tirée du sujet, clichés « slop » interdits, rythme et échelle des compositions, projecteur… | Dès qu'on conçoit le visuel ou les animations |
| `references/02-mode-presentateur-regie.md` | Mode présentateur invisible, deuxième écran synchronisé et sécurisé, script par étapes, questions du jury, ch… | Pour une présentation orale, une soutenance, une répétition, ou quand… |
| `references/03-technique-verification.md` | Fichier unique hors ligne, licences de polices, sauvegarde avant réécriture, plusieurs decks un seul moteur,… | À chaque modification du fichier et avant de livrer |
| `references/04-mode-motion-design.md` | Question du registre au démarrage (sobre, éditorial motion, spectaculaire), effets des registres animés (`dat… | Au cadrage (la question du registre), puis dès qu'un registre animé e… |

## product-spec-docs

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/00-index-hierarchie-sources.md` | Point d'entrée 00, hiérarchie des 6 sources, statuts, identifiants (EX, RM, US, AC, CH) et traçabilité. | Spécification complète. |
| `references/01-personas-user-stories-bdd.md` | Utilisateurs et preuves, stories, critères selon le risque, parcours et pages. | Lors de la définition des besoins et scénarios utilisateurs. |
| `references/02-regles-metier-donnees-edge-cases.md` | Règles métier déterministes (RM-XX avec exemple chiffré + contre-exemple), exigences de qualité avec protocol… | Lors du verrouillage de la logique métier, des données et des cas lim… |
| `references/03-adr-changelog-memoire-projet.md` | Carnet de décisions (ADR immuables), Glossaire Métier Unique (Ubiquitous Language), gestion des baselines doc… | Pour la gouvernance long terme et la continuité inter-sessions IA. |
| `references/04-lots-atomiques-git-readme.md` | De la story aux lots, Definition of Ready / Done, matrice de traçabilité (US ↔ RM ↔ BDD ↔ LOT ↔ Test), README… | Lors de la préparation du dépôt Git et du plan d'exécution développeu… |
| `references/05-documentation-vivante.md` | Profils, manifeste, modèles par public, preuve de couverture et audit. | Documentation humaine ou aide intégrée. |
| `references/06-portail-contrats-exports.md` | Recherche française, API, droits, erreur, exports et pilote hors ligne. | Centre d’aide, référence API, catalogue d’erreurs ou portabilité. |
| `references/07-reprise-humaine.md` | Vues d’architecture, maintenance, recette sans assistance et mesures. | Passation, diagnostic, diagrammes ou première modification. |

## project-discovery-validation

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/00-index-anti-complaisance.md` | Taxonomie des preuves [N1] à [N6], règles anti-complaisance proportionnelles et index maître. | Toujours obligatoire à l'activation du Skill. |
| `references/01-analyse-existant-terrain.md` | Méthodologie d'exploration GitHub (dépôts, issues), Reddit, forums spécialisés, bricolages utilisateurs et ma… | Dès le démarrage d'un projet ou l'évaluation d'une fonctionnalité maj… |
| `references/02-sens-features-validation-scientifique.md` | JTBD (3 dimensions), modèle de Kano (5 catégories), SDT, Sweller/Cowan, Popper, priorisation (MoSCoW, RICE si… | Pour chaque fonctionnalité ou sous-ensemble fonctionnel proposé. |
| `references/03-construction-roadmap.md` | Découpage en 5 jalons (Jalon 0 → Jalon 4+), jalons discovery (Gates 0 à 4, distincts des Portes projet 0–6 su… | Dès la structuration globale d'un projet ou la planification de versi… |
| `references/04-protocole-recherche-scientifique.md` | Hiérarchie de fiabilité des sources, protocole en 4 étapes inspiré de PRISMA, bases gratuites (Google Scholar… | Dès qu'on évalue la validité psychologique, ergonomique ou comporteme… |
| `references/05-arbitrage-technique-stack-couts.md` | Local-First vs Cloud, coût total (TCO à 0 €/mois), dépendances externes, portabilité des données, hébergement… | Lors du choix de la stack ou de l'évaluation de faisabilité technique. |
| `references/06-validation-terrain-prototypes-html.md` | Protocole de maquettes HTML interactives réalistes avec module « Bug ou idée ? » embarqué et tests utilisateu… | Avant de passer au développement complet (Gate 2). |
| `references/07-anti-patterns-produit-et-cas.md` | Catalogue des 8 anti-patterns produit, 3 études de cas Avant/Après, prompt maître et protocole de benchmark (… | Lors de tout arbitrage de périmètre MVP ou revue d'idées. |
| `references/08-recherche-utilisateur-et-mesure-valeur.md` | Hiérarchie stricte des preuves UX (terrain vs simulation IA), protocole test d'utilisabilité léger, Service B… | Avant/après lancement, préparation de tests avec de vraies personnes… |

## qa-perf-observability

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/00-index-pyramide-tests-preuves.md` | Taxonomie des preuves [N1]–[N6], Pyramide des tests (Mike Cohn) et stratégie de validation proportionnelle | Toujours obligatoire dès l'activation du skill |
| `references/01-tests-e2e-accessibles-recette.md` | Rédaction de tests E2E résilients (Playwright / Testing Library : ciblage par rôles ARIA getByRole / getByLab… | Dès qu'on écrit ou exécute des tests fonctionnels ou E2E |
| `references/02-performance-cwv-sobriete-rgesn.md` | Optimisation Core Web Vitals (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 au 75e percentile), budgets JS/CSS/images… | Dès qu'on optimise les temps de chargement, la consommation mémoire/r… |
| `references/03-observabilite-logs-sans-pii.md` | Journalisation structurée JSON, niveaux de logs (INFO, WARN, ERROR), masquage strict des données personnelles… | Dès qu'on instrumente une application ou qu'on prépare la mise en pro… |
| `references/04-tests-proprietes-et-contrats.md` | Tests par propriétés/invariants, mutation ciblée contre assertions factices (#134), quatre signaux utiles et… | Tests de calculs critiques/parseurs/automates, revue de qualité de te… |
| `references/05-choisir-et-lire-les-outils-de-mesure.md` | Quel outil pour quelle question (Lighthouse, PageSpeed, CrUX, WebPageTest, axe, EcoIndex, Website Carbon, RGE… | Mesurer une page, comparer deux versions, choisir un outil |

## release-deployment

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/00-builds-semver-ci-rollback.md` | SemVer 2.0.0, CI/CD, hébergement 0 €/mois, smoke check et rollback | Toujours dès l'activation |
| `references/01-builds-reproductibles-et-config.md` | Builds reproductibles, validation fail-fast de config et feature flags (#144, #155) | Lors de la préparation du build ou de la configuration |

## seo-geo

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/00-cadre-et-limites-preuves.md` | Qualification du site, paliers d'intervention, séparation `[N3]`/`[N4]` vs `[N6]` et interdiction des promess… | Toujours, avant un audit ou une conception complète |
| `references/01-socle-technique-indexation.md` | Rendu HTML/SSR indexable, hiérarchie Hn, `<title>`, meta, Open Graph, `canonical`, `hreflang`, statuts HTTP,… | Création ou audit des pages publiques et de l'indexation |
| `references/02-donnees-structurees-schema.md` | Balisage `Schema.org` en JSON-LD (`Person`, `WebSite`, `SoftwareApplication`, `Article`, `BreadcrumbList`) et… | Dès qu'on veut décrire explicitement les entités d'une page |
| `references/03-geo-citabilite-et-crawlers-ia.md` | Politique bots IA (recherche vs entraînement) dans `robots.txt`, structure citable, entités `sameAs`, statut… | Quand l'utilisateur demande visibilité IA / GEO / ChatGPT / Perplexit… |
| `references/04-audit-recette-et-anti-slop.md` | Liste noire anti-slop SEO (pages satellites, stuffing, cloaking, faux avis) et protocole de recette exécutabl… | En fin de chantier ou lors d'un audit d'un site existant |

## synthetic-data

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/01-principes-coherence-reproductibilite.md` | Plausibilité (lois log-normale, Poisson, Zipf, saisonnalité, jours de semaine, heures ouvrées, calendrier fra… | Toujours, avant de générer la première ligne |
| `references/02-identite-vie-privee.md` | Aucune vraie personne, pseudonymiser n'est pas anonymiser (RGPD considérant 26, avis 05/2014), réidentificati… | Toujours ; obligatoire dès qu'on part de données réelles ou qu'on gén… |
| `references/03-outils-validation.md` | Faker `fr_FR`, Mimesis, génération maison sans dépendance, synthèse depuis des données réelles (SDV) et ses r… | Au choix de l'outil, puis avant de livrer le jeu |
| `references/04-recettes-domaines.md` | Recettes complètes : foyers et budget, commerce (clients, commandes, lignes, retours, stocks), ventes de maga… | Dès que le domaine correspond à une recette |
| `references/05-jeu-evaluation-ia.md` | Jeu de questions étiqueté pour évaluer un assistant IA : couverture, réponses attendues figées avant la mesur… | Pour construire ou auditer un jeu d'évaluation |

## ux-art-direction

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/06-direction-artistique-logos-refs.md` | Ce qui fait une DA premium, lumière et élévation, bordures, ombres, typographie, logos, archétypes produits e… | Identité visuelle, charte graphique, refonte esthétique, brief visuel |
| `references/07-monde-visuel-et-planches.md` | Monde visuel avant le brief, planches d'ambiance obligatoires (`docs/da/planches.html`), créativité sans copi… | Nouvelle DA, refonte graphique majeure, sortir d'un rendu générique |
| `references/08-composition-matiere-et-critique-visuelle.md` | Six grammaires de composition hors squelette IA (`S28`), matière maîtrisée vs platitude stérile (`S29`), vrai… | Toute vitrine, planche DA (`planches.html`) ou revue visuelle sur cap… |
| `references/09-sens-des-couleurs.md` | Associations culturelles par famille chromatique (bordeaux, rouge signal, ocre, indigo, vert…), niveaux de pr… | Question sur le sens ou l'effet d'une couleur, choix de teinte identi… |
| `references/10-repertoire-styles-et-da.md` | Répertoire approfondi des 6 directions artistiques majeures (Liquid Glass Apple, Liquid Design / Metaballs, N… | Nommer une DA précise dès le brief, comparer plusieurs esthétiques ou… |
| `references/11-illustrations-objets-et-metaphores.md` | Illustrations d'objets (silhouette 48 px, registre adulte vs enfantin, planche côte à côte) et règle « métaph… | Illustrations, autocollants, badges dessinés, terminal factice ou écr… |
| `references/12-grammaires-lumiere-matieres-et-generatif.md` | Grammaires graphiques (#59, #73, #113), matières optiques verre dépoli/Acrylic/Mica (#58), direction photo/lu… | Explorer d'autres styles, appliquer un effet verre sûr, cadrer des mé… |

## ux-component-library

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/01-capture-vers-composant.md` | Lire une capture ou une vidéo, décomposer l'effet, le nommer, écrire sa fiche, limites juridiques de la repro… | Mode B ou C, dès qu'une capture, une vidéo ou une URL d'exemple est f… |
| `references/02-format-et-recette.md` | Format d'une fiche et d'une démo, conventions de code, matrice de tests, modèle de prompt, filtre anti-slop | Mode C, et pour vérifier un composant réalisé en mode B ou D |
| `references/03-lexique-effets.md` | Noms français et anglais des effets courants, mots-clés de recherche, pièges de confusion | Pour nommer un effet, en mode A, B, C ou D |
| `references/04-refonte-et-adaptation-composant.md` | Auditer un composant existant ou issu d'un autre skill/kit, garder le contrat d'API, supprimer le slop, rebra… | Mode D : refonte d'un composant existant ou adaptation depuis un autr… |
| `references/05-choisir-par-usage.md` | Besoin → geste → composant, limites et version mobile | Choisir sans connaître le nom, explorer une alternative ou éviter un… |
| `references/06-repertoire-de-compositions.md` | Navigation, édition, comparaison, configuration, coordination, fins de page. Du plus simple au plus expressif | Mode E, recherche de diversité, de blocs originaux ou de variantes d’… |
| `references/07-demonstration-en-contexte.md` | Scénarios interactifs, alternatives, contrat du composant et preuves | Démontrer une interaction, combiner des composants, documenter ou éva… |
| `references/08-qualite-et-standard-fiches.md` | Cadre qualité 12 critères CQF (#181) et standard universel de fiche CDS (#186) | Auditer la qualité d'un composant ou normaliser une nouvelle fiche ca… |

## ux-dataviz-admin

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/09-admin-dataviz-performance-scroll.md` | Grammaire des graphiques (Cleveland & McGill), back-office et dashboards, limitation du scroll, Core Web Vita… | Graphique, dashboard, tableau de données, back-office, performance pe… |
| `references/10-graphiques-decisionnels.md` | Quatre recettes SVG générées depuis les données : cascade, barres de fourchette bas–central–haut, droite de s… | Graphique qui aide à décider (coût, options, incertitude, seuil), dan… |
| `references/11-mesures-kpi-et-qualite-donnees.md` | Échelles statistiques ([STAT-01..03]), contrats KPI liés à une décision et garde-fou ([KPI-01..05], dictionna… | Choix des KPI d'un dashboard, agrégations statistiques, contrôle qual… |
| `references/12-guide-question-graphique.md` | Arbre question métier → graphique → composant (`kpi-tile`, `bullet-chart`, `bar-chart`, `line-chart`, `sankey… | Choix de visualisation pour un tableau de bord ou une donnée métier |
| `references/13-causalite-incertitude-et-bi.md` | Couche sémantique unique, grain explicite (#158), causalité vs corrélation et biais de sélection (#164), comm… | Définition de métriques BI, analyse comparative ou narration d'un tab… |
| `references/14-series-temporelles-optimisation-et-risques.md` | Séries temporelles & prévisions (#162), optimisation sous contraintes (#163), risques sans fausse précision (… | Prévisions, simulateur budgétaire/planning, analyse de risques ou com… |

## ux-feedback-module

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/08-bug-ou-idee-feedback-contextuel.md` | Fondements, spécification minimisée (`PRIV-FEEDBACK`), filtrage allowlist, opt-in diagnostics, matrice QA (18… | À chaque ajout, modification ou audit du module |

## ux-forms-navigation

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/05-desktop-et-mobile-une-main.md` | Zone du pouce, cibles tactiles, navigation basse sur mobile ; densité, raccourcis clavier et focus sur desktop | Dès que l'écran doit fonctionner sur mobile, desktop ou les deux |
| `references/10-navigation-listes-kanban-statuts.md` | Sidebar ou topbar, éviter les écrans dans les écrans, listes et kanban accessibles, statuts triple-codés, int… | Navigation d'application, vues de gestion, listes, tableaux, statuts |
| `references/11-formulaires-modales-espace.md` | Modales stables, matrice de choix des champs, validation « tôt pour récompenser, tard pour punir », navigatio… | Formulaire, assistant multi-étapes, modale, tiroir, écran dense |
| `references/12-guide-choix-navigation.md` | Arbre de décision entre sidebar, topbar, barre basse mobile, onglets, contrôle segmenté, fil d'Ariane, palett… | Choix d'architecture de navigation ou doute entre deux patrons de bas… |
| `references/13-architecture-info-wayfinding-et-voix.md` | Architecture de l'information (#103, #106), wayfinding (#118), cohérence systémique & Dieter Rams (#104, #105… | Menus profonds, recherche, repères de navigation multi-écrans ou réda… |
| `references/14-construire-et-tester-une-arborescence.md` | Inventaire, besoins, noms, comparaison de structures, tri de cartes et test d'arborescence, pages orphelines,… | Organiser les pages d'un site, refaire un menu ou préparer une refonte |

## ux-fundamentals-audit

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/01-parcours-et-preuves.md` | Contrôles F01 à F10, essais contradictoires, gravité et preuves | Toute vérification des fondamentaux |

## ux-motion-design

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/01-principes-systeme-choregraphie.md` | Les 3 profils (Sobre / Équilibré / Expressif), 16 notions techniques, 10 paramètres du Motion Design System,… | Toujours, avant le premier effet : choisir le profil et poser les 10… |
| `references/02-techniques-recettes.md` | Recettes sans dépendance : typographie cinétique, masques, tracés SVG, morphing (`view-transition-name` trans… | Au moment de réaliser un effet |
| `references/03-accessibilite-performance-recette.md` | Mouvement réduit (`*, *::before, *::after, ::backdrop`), troubles vestibulaires, WCAG 2.2/2.3, 3D vs 2D, rece… | Avant de livrer, et pour auditer des animations existantes |
| `references/04-principes-animation-cinema-et-espace.md` | Transposition des 12 principes d'animation (#115), raccords cinématographiques (#114), profondeur et confort… | Chorégraphie expressive, transition spatiale entre vues ou présentati… |
| `references/05-moteurs-interpolation-et-selection-outils.md` | Moteur hybride WAAPI/rAF, continuité de vélocité à l'interruption (Hermite), séparation steps/actions, scope… | Choix entre natif, Motion/Anime, Canvas/Konva/Two, Lottie/3D/vidéo ou… |

## ux-ui-design

| Fiche | Contenu | Quand la charger |
| --- | --- | --- |
| `references/00B-registre-central-regles.md` | Source unique de vérité, matrice des 6 niveaux de preuve ([N1] à [N6]), mécanismes d'arbitrage et résolution… | Conflit de règles, revue formelle ou niveau de preuve à justifier |
| `references/01-fondamentaux-cognitifs.md` | Psychologie cognitive appliquée : Lois de Fitts, Hick-Hyman, Cowan (4±1), Jakob, Tesler, Gestalt, Effet Doher… | Charge cognitive, choix ou cible difficile |
| `references/02-architecture-info-divulgation.md` | Divulgation progressive (3 niveaux), patterns de balayage visuel (F, Z, Layer-cake), microcopy fonctionnelle,… | Architecture ou hiérarchie à revoir |
| `references/03-onboarding-icones-feedback.md` | Minimisation du Time-to-First-Value (TTFV), Empty States constructifs, grammaire d'icônes, pattern Toast avec… | Dès qu'il y a un parcours utilisateur, des formulaires ou des actions… |
| `references/04-accessibilite-typo-couleurs-motion.md` | Conformité WCAG 2.2 (AA/AAA), échelles typographiques fluides, palettes perceptuelles OKLCH, animations à val… | Dès qu'on définit ou audite le Design System, les variables CSS ou l'… |
| `references/07-anti-patterns-et-anti-slop.md` | Liste noire des anti-patterns d'interfaces IA, règles strictes d'éradication du slop visuel/structurel/textue… | Diagnostic de motifs génériques ou de surcharge |
| `references/12-coga-humain-ia-ethique-i18n.md` | Recommandations cognitives W3C COGA, guidage des interactions Humain-IA, prévention des Dark Patterns, intern… | Interfaces intégrant de l'IA, applications internationales ou public… |
| `references/13-conventions-icones-visionneuse.md` | Table de conventions d'icônes à fixer en début de projet (quand une icône seule est acceptable), modèle de vi… | Dès qu'un écran utilise des actions en icône ou affiche des photos en… |
| `references/14-largeur-et-mise-en-page.md` | Usage de la largeur d'écran : part de largeur, marges et colonnes attendues à 1280, 1440, 1920 px par type de… | Toute page web ou écran desktop, avant de fixer la grille ; dès qu'un… |
| `references/15-signatures-slop-detectables.md` | Catalogue S1–S35 des signatures d'interface générée par IA (dont squelette `S28`, platitude stérile `S29` et… | Audit « ça fait IA » ou vérification d’un signal sur le rendu |
| `references/16-brief-et-gabarits.md` | Brief de direction en 5 lignes à remplir avant de coder, quatre modes de surface (`persuader`, `opérer`, `lir… | Nouvelle page ou nouvel écran à produire vite ; refonte d'une page qu… |
| `references/17-audit-code-et-plans.md` | Audit du code d'une interface : méthode (système de design d'abord, détecteur puis jugement puis contre-vérif… | Audit « ça fait IA » d'un dépôt existant, revue de code front avant l… |
| `references/18-socle-excellence-et-actions.md` | Socle positif d'excellence ([EXC-01] : 8 principes Apple transposés, 9 piliers, ISO 9241-210) et quatre comma… | Viser l'excellence au-delà de l'anti-slop ; demande d'ajustement (« p… |
| `references/19-profils-sectoriels-socle.md` | Architecture 4 couches, packs sectoriels pilotes (santé/finance #84, sport/IoT #85) et approfondissement auto… | Dès qu'un produit touche un secteur spécifique, un outil métier compl… |
| `references/20-perception-gestalt-typo-latence.md` | Lois de Gestalt (proximité avant bordures, similitude, continuité), typographie cognitive (`55–75ch`, `tabula… | Travail fin sur le groupement visuel, la lecture longue, les chiffres… |
| `references/21-semiotique-et-affordances.md` | Triade sémiotique (icône, indice, symbole), affordances perçues, grammaire de signes unique et divulgation pr… | Dès qu'un écran mêle icônes, états, étiquettes et actions, ou risque… |
| `references/22-composer-par-le-geste.md` | Pistes de design par métier, variantes structurelles et tests de singularité | Page interchangeable, recherche d’idées, nouvelle composition sans ch… |
| `references/23-confiance-calibree-et-credibilite.md` | Confiance calibrée (Lee & See 2004), provenance/fraîcheur/incertitude, limites explicites, zéro preuve social… | Aide à la décision, fonction IA, scores, données sensibles ou parcour… |
| `references/24-facteurs-humains-ergonomie-et-inclusion.md` | Ergonomie prolongée (#90), slips vs mistakes (#96), conception universelle (#120), plaisir sans manipulation… | Usage long, prévention d'erreurs critiques, inclusion élargie ou régl… |
| `references/25-heros-familles-et-premier-ecran.md` | Seize familles de hero (quand choisir, pièce maîtresse, mobile, échec typique), règle du premier écran « une… | Ouverture d’une vitrine à créer ou refaire ; « le hero est moche », «… |
| `references/26-ecrans-et-etats-a-prevoir.md` | Liste de couverture (vide, erreur, hors ligne, accès refusé, session expirée, 404, destruction, succès, repri… |  |
| `references/27-du-besoin-aux-pages.md` | Chemin complet en dix étapes, du besoin au contrôle ; 24 squelettes neutres de sites et d'applications à cher… | Nouveau produit, module ou écran relié à des données |

## Compléments externes (facultatifs)

Skills tiers qui complètent la suite sur des points précis. Ils ne font pas partie de la suite, ne sont pas vérifiés par elle et peuvent changer : les proposer seulement si la tâche le justifie, et laisser l'utilisateur décider de les installer.

| Complément | Apport | Quand le proposer | Installation |
| --- | --- | --- | --- |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | Animation d'interface : courbes, durées, entrées et sorties, revue des animations | Travail fin sur le mouvement, en plus de `ux-ui-design` et `ux-art-direction` | `npx skills add emilkowalski/skills` |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | Goût visuel pour les pages marketing : mises en page de hero, un ou deux moments forts par page | Site vitrine ou landing page, en plus de `ux-art-direction` | `npx skills add https://github.com/Leonxlnx/taste-skill --skill design-taste-frontend` |
| [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) | Liste de contrôle d'interface web : interactions, animation, mise en page, contenu | Revue finale d'une interface web | Lire le README du dépôt |
